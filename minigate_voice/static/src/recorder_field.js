// Recording field: record a voice sample right in the form (or upload a file), listen to it, record again.
import { Component, onWillUnmount, proxy, useProps } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { BinaryField, binaryField, binaryFieldProps } from "@web/views/fields/binary/binary_field";

const MAX_SECONDS = 20;

export class VoiceRecorderField extends Component {
    static template = "minigate_voice.VoiceRecorderField";
    static components = { BinaryField };
    props = useProps(binaryFieldProps);

    setup() {
        this.notification = useService("notification");
        this.rec = proxy({ recording: false, seconds: 0, url: "", level: 0 });
        this.mic = null;
        onWillUnmount(() => {
            this.stop(true);
            if (this.rec.url) {
                URL.revokeObjectURL(this.rec.url);
            }
        });
    }

    get savedUrl() {
        const { record, name } = this.props;
        if (!record.resId || !record.data[name] || record.dirty) {
            return "";
        }
        return `/web/content?model=${record.resModel}&id=${record.resId}&field=${name}&unique=${encodeURIComponent(record.data.write_date || "")}`;
    }

    async start() {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
            this.notification.add(_t("Recording needs an https:// address and a recent browser. You can upload a file instead."), { type: "warning" });
            return;
        }
        let stream;
        try {
            // no echo cancelling or noise gate: the voice model needs the voice as it really sounds
            stream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true, channelCount: 1 },
            });
        } catch {
            this.notification.add(_t("The microphone is blocked. Allow it in the browser (lock icon next to the address)."), { type: "danger" });
            return;
        }
        const mime = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/mp4"].find((m) => MediaRecorder.isTypeSupported(m)) || "";
        const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 128000 } : undefined);
        const chunks = [];
        recorder.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
        recorder.onstop = () => this.done(new Blob(chunks, { type: recorder.mimeType || mime }));
        const ctx = new AudioContext();
        const analyser = ctx.createAnalyser();
        ctx.createMediaStreamSource(stream).connect(analyser);
        const buf = new Float32Array(analyser.fftSize);
        const started = Date.now();
        this.mic = { stream, recorder, ctx };
        this.mic.timer = setInterval(() => {
            analyser.getFloatTimeDomainData(buf);
            this.rec.level = Math.min(100, Math.round(Math.sqrt(buf.reduce((s, v) => s + v * v, 0) / buf.length) * 400));
            this.rec.seconds = Math.floor((Date.now() - started) / 1000);
            if (this.rec.seconds >= MAX_SECONDS) {
                this.stop();
            }
        }, 100);
        recorder.start();
        this.rec.recording = true;
        this.rec.seconds = 0;
    }

    stop(discard = false) {
        const m = this.mic;
        if (!m) {
            return;
        }
        this.mic = null;
        clearInterval(m.timer);
        if (discard) {
            m.recorder.onstop = null;
        }
        if (m.recorder.state !== "inactive") {
            m.recorder.stop();
        }
        m.stream.getTracks().forEach((t) => t.stop());
        m.ctx.close();
        this.rec.recording = false;
        this.rec.level = 0;
    }

    done(blob) {
        if (this.rec.seconds < 3) {
            this.notification.add(_t("Too short: read the whole text (8–15 seconds)."), { type: "warning" });
            return;
        }
        if (this.rec.url) {
            URL.revokeObjectURL(this.rec.url);
        }
        this.rec.url = URL.createObjectURL(blob);
        const ext = blob.type.includes("mp4") ? "m4a" : blob.type.includes("ogg") ? "ogg" : "webm";
        const reader = new FileReader();
        reader.onload = () => {
            const filename = `voice-sample-${new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-")}.${ext}`;
            const changes = { [this.props.name]: { filename, content: reader.result.split(",")[1] } };
            if (this.props.fileNameField) {
                changes[this.props.fileNameField] = filename;
            }
            this.props.record.update(changes);
        };
        reader.readAsDataURL(blob);
    }
}

registry.category("fields").add("mg_voice_recorder", {
    ...binaryField,
    component: VoiceRecorderField,
    displayName: _t("Voice recording"),
});
