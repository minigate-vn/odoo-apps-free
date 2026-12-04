/** @odoo-module **/
// Speech server engine: dictation and reading through the company's speech server (via Odoo, so keys stay on the server).
// Dictation: the microphone is recorded in short pieces cut at each pause; every piece is turned into text as
// soon as it ends, so the words appear while you keep speaking.
import { _t } from "@web/core/l10n/translation";
import { jsonrpc as rpc } from "@web/core/network/rpc_service";
import { registry } from "@web/core/registry";

const PAUSE_MS = 700; // a pause this long ends a piece
const MAX_PIECE_MS = 20000;
const STOP_AFTER_SILENCE_MS = 12000; // nothing said for this long: stop listening

function pickMime() {
    for (const type of ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/mp4", "audio/webm"]) {
        if (window.MediaRecorder?.isTypeSupported?.(type)) {
            return type;
        }
    }
    return "";
}

async function post(url, fields, signal) {
    const form = new FormData();
    form.append("csrf_token", odoo.csrf_token);
    for (const [key, value] of Object.entries(fields)) {
        if (value instanceof Blob) {
            form.append(key, value, key + (value.type.includes("mp4") ? ".mp4" : value.type.includes("ogg") ? ".ogg" : ".webm"));
        } else {
            form.append(key, value ?? "");
        }
    }
    return fetch(url, { method: "POST", body: form, credentials: "same-origin", signal });
}

export function createProEngine(api) {
    const { state, notification } = api;
    let mic = null; // { stream, ctx, timer, recorder, chunks, ... }
    let queue = Promise.resolve();
    let pending = 0;
    let player = null;
    let reading = null; // { aborted }

    function showStatus() {
        if (!state.listening) {
            return;
        }
        state.interim = pending ? _t("Turning speech into text…") : "";
    }

    function send(blob) {
        if (blob.size < 2000) {
            return;
        }
        pending++;
        showStatus();
        const lang = api.lang();
        const job = post("/minigate_voice/stt", { audio: blob, lang }).then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.error) {
                throw new Error(data.error || res.statusText);
            }
            return data.text || "";
        });
        // keep the order of the pieces even when a later one comes back first
        queue = queue.then(async () => {
            try {
                const text = await job;
                if (text) {
                    api.insert(api.applyCommands(text));
                }
            } catch (err) {
                notification.add(_t("The speech server could not turn the speech into text: %s", err.message), {
                    type: "danger",
                });
            } finally {
                pending--;
                showStatus();
            }
        });
    }

    function newRecorder() {
        const recorder = new MediaRecorder(mic.stream, mic.mime ? { mimeType: mic.mime } : undefined);
        const chunks = [];
        recorder.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
        recorder.onstop = () => {
            if (recorder.hadSpeech) {
                send(new Blob(chunks, { type: recorder.mimeType || mic.mime }));
            }
        };
        recorder.hadSpeech = false;
        recorder.startedAt = Date.now();
        recorder.start();
        return recorder;
    }

    async function listen() {
        if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
            notification.add(_t("This browser cannot record the microphone."), { type: "warning" });
            return;
        }
        let stream;
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
            });
        } catch {
            notification.add(
                _t("The microphone is blocked. Allow it in the browser (lock icon next to the address)."),
                { type: "danger" }
            );
            return;
        }
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const buf = new Float32Array(analyser.fftSize);
        mic = { stream, ctx, mime: pickMime(), noise: 0.004, lastVoice: Date.now(), started: Date.now() };
        mic.recorder = newRecorder();
        state.listening = true;
        state.interim = "";
        mic.timer = setInterval(() => {
            analyser.getFloatTimeDomainData(buf);
            let sum = 0;
            for (const v of buf) {
                sum += v * v;
            }
            const rms = Math.sqrt(sum / buf.length);
            const now = Date.now();
            // follow the background noise slowly, speech is clearly above it
            if (now - mic.started < 400 || rms < mic.noise * 2) {
                mic.noise = mic.noise * 0.95 + rms * 0.05;
            }
            const speaking = rms > Math.max(0.012, mic.noise * 3);
            const rec = mic.recorder;
            if (speaking) {
                rec.hadSpeech = true;
                mic.lastVoice = now;
            }
            if (rec.hadSpeech && (now - mic.lastVoice > PAUSE_MS || now - rec.startedAt > MAX_PIECE_MS)) {
                rec.stop();
                mic.recorder = newRecorder();
            } else if (!rec.hadSpeech && now - rec.startedAt > 4000) {
                rec.onstop = null; // only silence: start a fresh piece to keep pieces short
                rec.stop();
                mic.recorder = newRecorder();
            }
            if (now - mic.lastVoice > STOP_AFTER_SILENCE_MS) {
                stopListening();
            }
        }, 100);
    }

    function stopListening() {
        if (!mic) {
            return;
        }
        const m = mic;
        mic = null;
        clearInterval(m.timer);
        if (m.recorder.state !== "inactive") {
            m.recorder.stop(); // sends the last piece if it holds speech
        }
        setTimeout(() => {
            m.stream.getTracks().forEach((t) => t.stop());
            m.ctx.close();
        }, 300);
        state.listening = false;
        queue.then(() => (state.interim = ""));
    }

    async function fetchAudio(text, lang, signal) {
        const res = await post("/minigate_voice/tts", { text, lang, voice: state.voiceURI }, signal);
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || res.statusText);
        }
        return URL.createObjectURL(await res.blob());
    }

    // The speech model reads a few sentences at once with natural pauses at commas and full stops, so pieces are
    // groups of sentences. On a CPU server a piece takes ~0.7 s per second of speech to make, and the next piece is
    // made while this one plays: the first piece is short (sound within ~3 s) and no piece is much longer than the
    // one before, otherwise the reading stops dead after a short sentence while a long one is being made.
    const FIRST_PIECE = 60;
    const MAX_PIECE = 220;

    // How long a text takes to say, in "letters": digits, codes in capitals and slashes are read as whole words
    // («01/2026/HĐDV» = «không một trên hai nghìn không trăm hai mươi sáu trên hát đê vê»), so they count more.
    function charWeight(text, i) {
        const c = text[i];
        if (/[0-9]/.test(c)) {
            return 4;
        }
        if (c === "/" || c === "%" || c === "&" || c === "+") {
            return 4;
        }
        if (/[A-ZĐ]/.test(c) && /[A-ZĐ]/.test(text[i - 1] || "") ) {
            return 3;
        }
        return 1;
    }
    function spoken(text) {
        let n = 0;
        for (let i = 0; i < text.length; i++) {
            n += charWeight(text, i);
        }
        return n;
    }
    // number of characters of ``text`` that fit in ``room`` letters of speech
    function fitting(text, room) {
        let n = 0;
        for (let i = 0; i < text.length; i++) {
            n += charWeight(text, i);
            if (n > room) {
                return i;
            }
        }
        return text.length;
    }

    // where to cut ``text`` to keep at most ``room`` letters of speech: after a comma/semicolon/colon, else (only
    // when ``anySpace``) between two words; -1 = no good place
    function cutAt(text, room, anySpace) {
        const end = fitting(text, room);
        const head = text.slice(0, end + 1);
        const comma = Math.max(head.lastIndexOf(", "), head.lastIndexOf("; "), head.lastIndexOf(": "));
        if (comma >= 20) {
            return comma + 1;
        }
        if (anySpace) {
            const space = head.lastIndexOf(" ");
            return space > 0 ? space : Math.max(1, end);
        }
        return -1;
    }

    function paragraphs(parts, raw) {
        const text = (raw || parts.join(" ")).replace(/[ \t]*\n[ \t]*/g, "\n").replace(/\n{2,}/g, "\n");
        const sentences = text.split(/(?<=[.?!…])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
        const out = [];
        let limit = FIRST_PIECE;
        while (sentences.length) {
            let cur = "";
            while (sentences.length) {
                const next = sentences[0];
                const used = spoken(cur);
                const room = limit - used - (cur ? 1 : 0);
                const size = spoken(next);
                // a short start («Dear Sir,»): take the whole next sentence rather than a piece of a few words
                if (size <= room || (used < limit / 2 && size <= room + limit / 2)) {
                    cur += (cur ? " " : "") + sentences.shift();
                    continue;
                }
                // fill the piece up to the limit with the start of the next sentence, cut at a comma; a piece of a
                // few words only (e.g. «Reminder of 02/12.») gives no time to make the next one: then cut anywhere
                const at = room >= 30 ? cutAt(next, room, used < 40) : -1;
                if (at > 0) {
                    cur += (cur ? " " : "") + next.slice(0, at).trim();
                    sentences[0] = next.slice(at).trim();
                    if (!sentences[0]) {
                        sentences.shift();
                    }
                }
                break;
            }
            if (!cur) {
                // nothing fitted (no comma near): cut between words
                const next = sentences.shift();
                const at = cutAt(next, limit, true);
                cur = next.slice(0, at).trim();
                const rest = next.slice(at).trim();
                if (rest) {
                    sentences.unshift(rest);
                }
            }
            out.push(cur);
            // the next piece is made while this one plays: at most ~1.4× longer
            limit = Math.min(MAX_PIECE, Math.max(FIRST_PIECE, Math.round(spoken(cur) * 1.4)));
        }
        return out;
    }

    async function speak(parts, lang, raw) {
        parts = paragraphs(parts, raw);
        const job = { aborted: false, ctrl: new AbortController() };
        reading = job;
        state.speaking = true;
        try {
            // ask for every piece one after the other right away (not only when the previous one starts
            // playing): the server keeps working ahead while the first pieces are being read
            let chain = Promise.resolve();
            const urls = parts.map((part) => {
                chain = chain.then(() => (job.aborted ? null : fetchAudio(part, lang, job.ctrl.signal)));
                return chain;
            });
            urls.forEach((p) => p.catch(() => {}));
            for (let i = 0; i < parts.length; i++) {
                const url = await urls[i];
                if (job.aborted || !url) {
                    if (url) {
                        URL.revokeObjectURL(url);
                    }
                    urls.slice(i + 1).forEach((p) => p.then((u) => u && URL.revokeObjectURL(u)));
                    return;
                }
                await new Promise((resolve) => {
                    player = new Audio(url);
                    player.playbackRate = state.rate;
                    player.onended = player.onerror = () => {
                        URL.revokeObjectURL(url);
                        resolve();
                    };
                    job.stop = resolve;
                    player.play().catch(resolve);
                });
                if (job.aborted) {
                    return;
                }
            }
        } catch (err) {
            if (job.aborted) {
                return;
            }
            notification.add(_t("The speech server could not read the text: %s", err.message), {
                type: "danger",
            });
        } finally {
            if (reading === job) {
                state.speaking = false;
                reading = null;
            }
        }
    }

    function stopSpeaking() {
        if (reading) {
            reading.aborted = true;
            reading.ctrl?.abort();
            reading.stop?.();
            reading = null;
        }
        player?.pause();
        state.speaking = false;
    }

    return { name: _t("Speech server"), listen, stopListening, speak, stopSpeaking };
}

registry.category("minigate_voice.engines").add("minigate_voice_server", {
    async setup(api) {
        const conf = await rpc("/minigate_voice/config", {}, { silent: true });
        if (!conf?.active) {
            return;
        }
        api.useEngine(createProEngine(api));
        api.state.voices = (conf.voices || []).map((v) => ({ uri: v.id, name: v.name, lang: v.language }));
        api.state.defaultVoice = conf.voice || "";
        // a voice remembered from the browser engine (or a removed one) is not a server voice: use the default
        if (api.state.voiceURI && !api.state.voices.some((v) => v.uri === api.state.voiceURI)) {
            api.state.voiceURI = "";
        }
    },
});
