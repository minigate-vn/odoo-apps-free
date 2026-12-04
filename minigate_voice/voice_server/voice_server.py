#!/usr/bin/env python3
# Copyright 2026 MINIGATE Technology Co., Ltd.
# License LGPL-3, part of the free Odoo app "Voice Input & Read Aloud" (minigate_voice).
"""Private speech server for the Odoo app "Voice Input & Read Aloud": speech to text and text to speech on your own machine.

It speaks the same API as OpenAI's audio endpoints, so the Odoo app talks to it, to OpenAI, or to any
compatible service in the same way:

    POST /v1/audio/transcriptions   multipart: file=<audio>, language=vi (optional)  -> {"text": "..."}
    POST /v1/audio/speech           json: {"input": "...", "voice": "Ngọc Huyền", "language": "vi"} -> audio/wav
    GET  /v1/voices                 voices this server can speak
    POST /v1/voices                 multipart: name=..., file=<8-15 s recording of one person> -> a new voice
    DELETE /v1/voices/{name}        remove a voice made from a recording
    GET  /v1/models, GET /health    for the "Test connection" button and monitoring

Engines (all free for commercial use, no internet needed after the first download of the models):
    speech to text : faster-whisper (MIT), Whisper models (MIT) — about 100 languages
    Vietnamese voice: VieNeu-TTS (Apache-2.0) — 24 preset voices
    other languages: Kokoro (Apache-2.0), optional — English, French, Spanish, Italian, Portuguese, Hindi

Settings (environment variables):
    VOICE_KEY      key the Odoo app must send (Authorization: Bearer ...). Empty = no key (only on a private network)
    STT_MODEL      Whisper model: small (fast), medium (default on CPU), large-v3-turbo (default on a GPU)
    STT_DEVICE     auto (default), cpu or cuda
    STT_THREADS    CPU threads for speech to text (default 8)
    TTS_VOICE      default Vietnamese voice (default "Ngọc Huyền")
    KOKORO_DIR     folder with kokoro-v1.0.onnx and voices-v1.0.bin (optional, other languages)
    VOICES_DIR     where voices made from recordings are kept (default /models/custom_voices)
    HOST, PORT     where to listen (default 0.0.0.0:9300)
"""
import io
import logging
import os
import re
import threading
import time

import numpy as np
import soundfile as sf
import soxr
from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import JSONResponse, Response

log = logging.getLogger("voice-server")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")

VOICE_KEY = os.environ.get("VOICE_KEY", "")
STT_DEVICE = os.environ.get("STT_DEVICE", "auto")
STT_MODEL = os.environ.get("STT_MODEL", "")
STT_THREADS = int(os.environ.get("STT_THREADS", "8"))
TTS_VOICE = os.environ.get("TTS_VOICE", "Ngọc Huyền")
KOKORO_DIR = os.environ.get("KOKORO_DIR", "")
VOICES_DIR = os.environ.get("VOICES_DIR", "/models/custom_voices")
CLONE_RATE = 44100
CLONE_SECONDS = (3.0, 8.0)      # the voice model uses at most 8 s of the recording
MAX_AUDIO_MB = 25
MAX_TEXT = 4000
OUT_RATE = 24000
VI_CHARS = re.compile(r"[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]", re.I)
KOKORO = {"en": ("en-us", "af_heart", "en-US"), "fr": ("fr-fr", "ff_siwis", "fr-FR"), "es": ("es", "ef_dora", "es-ES"),
          "it": ("it", "if_sara", "it-IT"), "pt": ("pt-br", "pf_dora", "pt-BR"), "hi": ("hi", "hf_alpha", "hi-IN")}
# phrases Whisper invents from silence or noise (subtitles of online videos), never dictated by a user
HALLUCINATIONS = re.compile(r"subscribe|đăng ký kênh|ghiền mì gõ|like và share|cảm ơn các bạn đã (xem|theo dõi)|"
                            r"hẹn gặp lại các bạn|thanks for watching|please subscribe|amara\.org|vietsub", re.I)


URL = re.compile(r"https?://\S+|www\.\S+")
EMAIL = re.compile(r"[\w.+-]+@[\w-]+(\.[\w-]+)+")
NOT_SPOKEN = re.compile(r"[^\w\s.,;:!?…()'\"%/&+\-–—\n]")  # emoji, arrows, bullets, decorations


def tidy_for_speech(text):
    """Text as a person would read it aloud: no links, symbols or emoji; line breaks become pauses."""
    text = URL.sub(" ", text)
    text = EMAIL.sub(lambda m: m.group(0).replace("@", " a còng ").replace(".", " chấm "), text)
    text = NOT_SPOKEN.sub(" ", text)
    text = text.replace("_", " ")                            # file and field names: read the words
    lines = [ln.strip(" -–—•*") for ln in text.splitlines()]
    out = []
    for ln in lines:
        if not ln:
            continue
        if out and not re.search(r"[.?!…:;,]$", out[-1]):
            out[-1] += "."                                  # a line without an ending is still a pause
        out.append(ln)
    return re.sub(r"[ \t]+", " ", "\n".join(out)).strip()


def loudness(audio, target_rms=0.08, ceiling=0.95):
    """Same loudness for every piece of a long text (peak normalising made each sentence a different level)."""
    rms = float(np.sqrt(np.mean(audio ** 2))) if audio.size else 0.0
    if rms > 0:
        audio = audio * (target_rms / rms)
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    if peak > ceiling:
        audio = audio * (ceiling / peak)
    return audio


def edge_pauses(audio, text, rate=OUT_RATE):
    """Same pause at the start and end of every piece of a long reading, whatever the model left there.

    The Odoo app plays a long text as several pieces one after the other: the silence between two pieces has to
    sound like the punctuation there (short after a comma, longer after a full stop), not like a stall.
    """
    if not audio.size:
        return audio
    frame = rate // 100                                       # 10 ms
    n = audio.size // frame
    if n < 3:
        return audio
    energy = np.sqrt(np.mean(audio[: n * frame].reshape(n, frame) ** 2, axis=1))
    voiced = np.flatnonzero(energy > max(0.004, float(energy.max()) * 0.03))
    if not voiced.size:
        return audio
    start = max(0, (voiced[0] - 2) * frame)                   # keep 20 ms before the first sound
    end = min(audio.size, (voiced[-1] + 6) * frame)           # and 60 ms after the last one (word endings fade)
    tail = text.rstrip()[-1:] if text.strip() else ""
    after = 0.38 if tail in ".?!…" else 0.16 if tail in ",;:" else 0.08
    return np.concatenate([np.zeros(int(0.03 * rate), np.float32), audio[start:end],
                           np.zeros(int(after * rate), np.float32)])


def clean(text):
    text = re.sub(r"\s+", " ", text or "").strip()
    return "" if HALLUCINATIONS.search(text) else text


class Engines:
    def __init__(self):
        self.stt = self.tts = self.kokoro = None
        self.device = "cpu"
        self.stt_model = ""
        self.voices = {}
        self.custom = set()
        self.ready = False
        self.error = ""
        self.stt_lock = threading.Lock()
        self.tts_lock = threading.Lock()

    def load(self):
        try:
            started = time.time()
            from faster_whisper import WhisperModel
            device = STT_DEVICE
            if device == "auto":
                try:
                    import ctranslate2
                    device = "cuda" if ctranslate2.get_cuda_device_count() > 0 else "cpu"
                except Exception:  # noqa: BLE001
                    device = "cpu"
            self.device = device
            self.stt_model = STT_MODEL or ("large-v3-turbo" if device == "cuda" else "medium")
            self.stt = WhisperModel(self.stt_model, device=device, compute_type="int8_float16" if device == "cuda" else "int8",
                                    cpu_threads=STT_THREADS)
            from vieneu import Vieneu
            self.tts = Vieneu()
            for _label, name in self.tts.list_preset_voices():
                if "bựa" not in name:
                    self.voices[name] = None
            self.voice(TTS_VOICE)
            self.load_custom()
            if KOKORO_DIR:
                try:
                    from kokoro_onnx import Kokoro
                    self.kokoro = Kokoro(os.path.join(KOKORO_DIR, "kokoro-v1.0.onnx"),
                                         os.path.join(KOKORO_DIR, "voices-v1.0.bin"))
                except Exception:  # noqa: BLE001
                    log.exception("international voices not loaded: only Vietnamese is spoken")
            self.ready = True
            log.info("ready in %.1fs: speech to text %s on %s, %d Vietnamese voices, international voices: %s",
                     time.time() - started, self.stt_model, device, len(self.voices), "yes" if self.kokoro else "no")
        except Exception as exc:  # noqa: BLE001
            self.error = str(exc)
            log.exception("models could not be loaded")

    def load_custom(self):
        if not os.path.isdir(VOICES_DIR):
            return
        for fname in sorted(os.listdir(VOICES_DIR)):
            if fname.endswith(".wav"):
                name = fname[:-4]
                try:
                    self.tts.add_voice(name, os.path.join(VOICES_DIR, fname), denoise=False)
                    self.voices[name] = None
                    self.custom.add(name)
                except Exception:  # noqa: BLE001
                    log.exception("voice %s could not be loaded", name)

    def add_custom(self, name, audio):
        """A new voice from one person's recording (44.1 kHz mono float32)."""
        os.makedirs(VOICES_DIR, exist_ok=True)
        path = os.path.join(VOICES_DIR, name + ".wav")
        tmp = path + ".tmp.wav"
        sf.write(tmp, audio, CLONE_RATE, subtype="PCM_16")
        with self.tts_lock:
            try:
                self.tts.add_voice(name, tmp, denoise=True)
            except Exception:
                os.remove(tmp)
                raise
            # keep the cleaned clip the model learned from (it is reloaded at the next start without denoising)
            try:
                clean, _sr = self.tts.denoise(tmp, out_path=path, max_seconds=CLONE_SECONDS[1] + 4)
            except Exception:  # noqa: BLE001
                os.replace(tmp, path)
            else:
                os.remove(tmp)
            self.voices[name] = None
            self.custom.add(name)

    def remove_custom(self, name):
        with self.tts_lock:
            self.tts.remove_voice(name)
            self.voices.pop(name, None)
            self.custom.discard(name)
            path = os.path.join(VOICES_DIR, name + ".wav")
            if os.path.exists(path):
                os.remove(path)

    def voice(self, name):
        name = name if name in self.voices else TTS_VOICE
        if self.voices.get(name) is None:
            self.voices[name] = self.tts.get_preset_voice(name)
        return self.voices[name]

    def transcribe(self, audio, language=None, prompt=None):
        with self.stt_lock:
            pad = np.zeros(8000, dtype=np.float32)       # a clip that starts right on a word is heard better
            segments, info = self.stt.transcribe(np.concatenate([pad, audio, pad]), language=language or None,
                                                 beam_size=1, vad_filter=True, condition_on_previous_text=False,
                                                 initial_prompt=prompt or None)
            text = " ".join(s.text.strip() for s in segments if s.no_speech_prob < 0.6)
            return clean(text), info.language

    def speak(self, text, voice="", language=""):
        text = tidy_for_speech(text)
        lang = (language or "").split("-")[0].lower()
        if not lang:
            lang = "vi" if VI_CHARS.search(text) else "en"
        with self.tts_lock:
            if lang != "vi" and self.kokoro and lang in KOKORO:
                code, default, _ = KOKORO[lang]
                kvoice = voice if voice and voice[:2] in ("af", "am", "bf", "bm", "ff", "ef", "em", "if", "im",
                                                           "pf", "pm", "hf", "hm") else default
                audio, rate = self.kokoro.create(text, voice=kvoice, speed=1.0, lang=code)
            else:
                audio = self.tts.infer(text, voice=self.voice(voice))
                rate = int(getattr(self.tts, "sample_rate", 0) or 48000)
        audio = loudness(soxr.resample(np.asarray(audio, dtype=np.float32).reshape(-1), rate, OUT_RATE))
        audio = edge_pauses(audio, text)
        out = io.BytesIO()
        sf.write(out, audio, OUT_RATE, format="WAV", subtype="PCM_16")
        return out.getvalue()


def decode(data, rate=16000):
    """Any browser recording (webm/opus, mp4/aac, ogg, wav, mp3, m4a) -> mono float32 at ``rate``."""
    import av
    chunks = []
    with av.open(io.BytesIO(data)) as container:
        resampler = av.AudioResampler(format="flt", layout="mono", rate=rate)
        for frame in container.decode(audio=0):
            for out in resampler.resample(frame):
                chunks.append(out.to_ndarray().reshape(-1))
        for out in resampler.resample(None):
            chunks.append(out.to_ndarray().reshape(-1))
    return np.concatenate(chunks).astype(np.float32) if chunks else np.zeros(0, dtype=np.float32)


engines = Engines()
app = FastAPI(title="Voice Input & Read Aloud speech server", docs_url=None, redoc_url=None)


@app.on_event("startup")
def startup():
    threading.Thread(target=engines.load, daemon=True).start()


@app.middleware("http")
async def check_key(request: Request, call_next):
    if VOICE_KEY and request.url.path != "/health":
        if request.headers.get("authorization", "") != f"Bearer {VOICE_KEY}":
            return JSONResponse({"error": {"message": "wrong or missing key"}}, status_code=401)
    return await call_next(request)


def need_ready():
    if not engines.ready:
        raise HTTPException(503, engines.error or "the models are still loading, try again in a minute")


@app.get("/health")
def health():
    return {"ready": engines.ready, "error": engines.error, "stt_model": engines.stt_model,
            "device": engines.device, "voices": len(engines.voices), "international": bool(engines.kokoro)}


@app.get("/v1/models")
def models():
    return {"object": "list", "data": [{"id": "voice-server", "object": "model", "owned_by": "minigate",
                                         "ready": engines.ready}]}


@app.get("/v1/voices")
def voices():
    out = [{"id": name, "name": name, "language": "vi-VN", "custom": name in engines.custom}
           for name in sorted(engines.voices, key=lambda n: n not in engines.custom)]
    if engines.kokoro:
        out += [{"id": v, "name": f"{v} ({tag})", "language": tag} for _code, v, tag in KOKORO.values()]
    return {"voices": out}


VOICE_NAME = re.compile(r"^[\w À-ỹ.'-]{1,40}$")


@app.post("/v1/voices")
async def add_voice(name: str = Form(...), file: UploadFile = File(...)):
    """New voice from a recording of one person (who agreed to it): 8-15 s, quiet room, natural reading."""
    need_ready()
    name = re.sub(r"\s+", " ", name).strip()
    if not VOICE_NAME.match(name) or name.startswith("."):
        raise HTTPException(400, "the voice name may only hold letters, digits, spaces and . ' - (at most 40)")
    if name in engines.voices and name not in engines.custom:
        raise HTTPException(409, "a built-in voice already has this name")
    data = await file.read(MAX_AUDIO_MB * 1024 * 1024 + 1)
    if len(data) > MAX_AUDIO_MB * 1024 * 1024:
        raise HTTPException(413, f"audio larger than {MAX_AUDIO_MB} MB")
    try:
        audio = decode(data, CLONE_RATE)
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(400, f"audio could not be read: {exc}") from exc
    voiced = np.flatnonzero(np.abs(audio) > 0.02)
    seconds = (voiced[-1] - voiced[0]) / CLONE_RATE if voiced.size else 0
    if seconds < CLONE_SECONDS[0]:
        raise HTTPException(400, f"the recording holds only {seconds:.1f} s of speech: read 2-3 sentences (8-15 s)")
    audio = audio[max(0, voiced[0] - CLONE_RATE // 10): voiced[-1] + CLONE_RATE // 5]
    audio = loudness(audio)
    if name in engines.custom:
        await _run(engines.remove_custom, name)
    started = time.time()
    try:
        await _run(engines.add_custom, name, audio)
    except Exception as exc:  # noqa: BLE001
        log.exception("voice %s could not be made", name)
        raise HTTPException(500, f"the voice could not be made: {exc}") from exc
    log.info("custom voice %s from %.1fs in %.1fs", name, seconds, time.time() - started)
    return {"id": name, "name": name, "language": "vi-VN", "custom": True, "seconds": round(float(seconds), 1)}


@app.delete("/v1/voices/{name}")
async def remove_voice(name: str):
    need_ready()
    if name not in engines.custom:
        raise HTTPException(404, "no voice made from a recording has this name")
    await _run(engines.remove_custom, name)
    return {"deleted": name}


@app.post("/v1/audio/transcriptions")
def transcriptions(file: UploadFile = File(...), language: str = Form(""), prompt: str = Form(""),
                   model: str = Form(""), response_format: str = Form("json")):
    need_ready()
    data = file.file.read(MAX_AUDIO_MB * 1024 * 1024 + 1)
    if len(data) > MAX_AUDIO_MB * 1024 * 1024:
        raise HTTPException(413, f"audio larger than {MAX_AUDIO_MB} MB")
    try:
        audio = decode(data)
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(400, f"audio could not be read: {exc}") from exc
    if audio.size < 1600:                                   # under 0.1 s
        return {"text": ""}
    started = time.time()
    text, detected = engines.transcribe(audio, (language or "").split("-")[0].lower() or None, prompt)
    log.info("stt %.1fs audio in %.2fs (%s): %s", audio.size / 16000, time.time() - started, detected, text[:80])
    if response_format == "text":
        return Response(text, media_type="text/plain")
    return {"text": text, "language": detected, "duration": round(audio.size / 16000, 2)}


@app.post("/v1/audio/speech")
async def speech(request: Request):
    need_ready()
    body = await request.json()
    text = (body.get("input") or "").strip()[:MAX_TEXT]
    if not text:
        raise HTTPException(400, "input is empty")
    started = time.time()
    wav = await _run(engines.speak, text, body.get("voice") or "", body.get("language") or "")
    log.info("tts %d chars in %.2fs", len(text), time.time() - started)
    return Response(wav, media_type="audio/wav")


async def _run(fn, *args):
    import anyio
    return await anyio.to_thread.run_sync(lambda: fn(*args))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=os.environ.get("HOST", "0.0.0.0"), port=int(os.environ.get("PORT", "9300")))
