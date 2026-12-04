# Speech server for «Voice Input & Read Aloud»

Private speech-to-text and text-to-speech for the free Odoo app **Voice Input & Read Aloud** (minigate_voice). Runs on your own machine: the audio
never leaves your company and there is no fee per minute.

## Start (Docker, any x86-64 server, no graphics card needed)

```bash
cd voice_server
echo "VOICE_KEY=$(openssl rand -hex 16)" > .env      # the same key goes into Odoo
docker compose up -d                                 # first start downloads ~2.5 GB of models
docker logs -f voice-server                             # wait for "ready in ..."
```

Odoo › Settings › **Voice Input & Read Aloud** › Speech engine = *Speech server*, Server address = `http://<server>:9300/v1`
(or `http://voice-server:9300/v1` when Odoo runs in the same Docker network), API Key = the key above,
then **Test connection**.

## Hardware (measured on a 20-core CPU, 8 threads, no GPU)

| Task | Time |
|---|---|
| 5 seconds of speech → text (model `medium`) | about 3.5 s |
| 5 seconds of speech → text (model `small`, `STT_MODEL=small`) | about 1.5 s |
| one sentence read aloud | about 2 s for 3 s of speech |

Needs about 3 GB of RAM and 3 GB of disk. With an NVIDIA GPU, run `voice_server.py` directly
(`pip install -r requirements.txt`, `STT_DEVICE=cuda`) for near-instant dictation with `large-v3-turbo`.

## Engines and licences

- Speech to text: faster-whisper (MIT) with OpenAI Whisper models (MIT): about 100 languages.
- Vietnamese voices: VieNeu-TTS (Apache-2.0): 24 voices (North, Central, South accents).
- Other languages (optional, `KOKORO_DIR`): Kokoro (Apache-2.0): English, French, Spanish, Italian, Portuguese, Hindi.

The API is the same as OpenAI's audio API, so the Odoo app can also use OpenAI or any compatible service.

## Voices from a real person's recording

In Odoo: Settings › Voice Input & Read Aloud › «Voices from recordings». Record 8–15 seconds of one person reading the text
shown (or upload a file), tick that the person agreed, press «Make the voice». The server keeps the cleaned clip in
`/models/custom_voices/<name>.wav` (inside the models volume, so it survives restarts and upgrades) and the voice
appears in every voice list. Deleting the record in Odoo deletes the voice on the server.

Only make a voice of someone who agreed to it, and never present the voice as the person speaking live.
