/** @odoo-module **/
// Voice Input & Read Aloud: one service shared by the systray, the chatter/Discuss composer and message actions.
// Speech to text: browser SpeechRecognition (Chrome, Edge, Safari). Text to speech: browser speechSynthesis.
import { reactive } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { session } from "@web/session";

const STORE_KEY = "minigate_voice.settings";
const VI_CHARS = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;

export const LANGUAGES = [
    ["vi-VN", "Tiếng Việt"],
    ["en-US", "English (US)"],
    ["en-GB", "English (UK)"],
    ["fr-FR", "Français"],
    ["de-DE", "Deutsch"],
    ["es-ES", "Español"],
    ["it-IT", "Italiano"],
    ["pt-BR", "Português (Brasil)"],
    ["nl-NL", "Nederlands"],
    ["pl-PL", "Polski"],
    ["ru-RU", "Русский"],
    ["tr-TR", "Türkçe"],
    ["ar-SA", "العربية"],
    ["hi-IN", "हिन्दी"],
    ["th-TH", "ไทย"],
    ["id-ID", "Bahasa Indonesia"],
    ["ms-MY", "Bahasa Melayu"],
    ["ja-JP", "日本語"],
    ["ko-KR", "한국어"],
    ["zh-CN", "中文 (简体)"],
    ["zh-TW", "中文 (繁體)"],
];

// Spoken punctuation, matched as whole words at any place in a final result.
const COMMANDS = [
    [/\s*\b(xuống dòng|new line)\b\s*/gi, "\n"],
    [/\s*\b(dấu chấm than|chấm than|exclamation mark)\b/gi, "!"],
    [/\s*\b(dấu chấm hỏi|chấm hỏi|dấu hỏi|question mark)\b/gi, "?"],
    [/\s*\b(hai chấm|colon)\b/gi, ":"],
    [/\s*\b(chấm câu|dấu chấm|full stop|period)\b/gi, "."],
    [/\s*\b(dấu phẩy|comma)\b/gi, ","],
];

export function applyCommands(text) {
    let out = text;
    for (const [re, sign] of COMMANDS) {
        out = out.replace(re, sign);
    }
    // capitalise after a sentence end or new line
    return out.replace(/([.?!]\s+|\n)(\p{Ll})/gu, (m, a, b) => a + b.toUpperCase());
}

function isEditable(el) {
    if (!el || el.disabled || el.readOnly) {
        return false;
    }
    if (el.isContentEditable) {
        return true;
    }
    if (el.tagName === "TEXTAREA") {
        return true;
    }
    return el.tagName === "INPUT" && /^(text|search|email|url|tel|)$/.test(el.type || "");
}

// Selected text of the page or of a same-origin frame (e-mail bodies are shown in an iframe).
export function selectedText(win = window, depth = 0) {
    let text = "";
    try {
        text = win.getSelection()?.toString() || "";
    } catch {
        text = "";
    }
    if (text.trim() || depth > 3) {
        return text;
    }
    for (const frame of win.document.querySelectorAll("iframe")) {
        try {
            text = selectedText(frame.contentWindow, depth + 1);
        } catch {
            text = ""; // other origin: not readable
        }
        if (text.trim()) {
            return text;
        }
    }
    return "";
}

export function htmlToText(html) {
    const div = document.createElement("div");
    div.innerHTML = String(html || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "</p>\n");
    return (div.textContent || "").replace(/\n{3,}/g, "\n\n").trim();
}

// Long texts are cut into sentences: some browsers stop speaking after ~15 seconds of one utterance.
export function splitForSpeech(text, max = 180) {
    const parts = [];
    for (const sentence of text.split(/(?<=[.?!…;:\n])\s+/)) {
        let rest = sentence.trim();
        while (rest.length > max) {
            let cut = rest.lastIndexOf(" ", max);
            if (cut < max / 2) {
                cut = max;
            }
            parts.push(rest.slice(0, cut));
            rest = rest.slice(cut).trim();
        }
        if (rest) {
            parts.push(rest);
        }
    }
    return parts;
}

export const voiceService = {
    dependencies: ["notification"],
    start(env, { notification }) {
        const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const synth = window.speechSynthesis;
        let saved = {};
        try {
            saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
        } catch {
            saved = {};
        }
        const state = reactive({
            canListen: Boolean(Recognition),
            canSpeak: Boolean(synth),
            listening: false,
            speaking: false,
            interim: "",
            lang: saved.lang || "", // "" = follow the Odoo user language
            voiceURI: saved.voiceURI || "",
            rate: saved.rate || 1,
            voices: [],
            browserVoices: [], // voices of this browser/device (always listed, also when an engine is in use)
            readWith: saved.readWith || "", // "" = the engine when there is one, "browser" = this browser's voices
            browserVoiceURI: saved.browserVoiceURI || "", // browser voice chosen while an engine is in use
            defaultVoice: "", // voice an engine uses when "Automatic" is chosen
            engine: "", // name of an add-on speech engine in use ("" = the browser)
        });
        // Add-on modules (e.g. a private speech server) register an engine in this registry: see README.
        const engines = registry.category("minigate_voice.engines");
        let engine = null;

        // --- remember the last text box the user typed in (focus moves to our button when it is clicked)
        let target = null;
        let range = null;
        document.addEventListener(
            "focusin",
            (ev) => {
                const el = ev.target.closest?.("[contenteditable='true']") || ev.target;
                if (isEditable(el)) {
                    target = el;
                }
            },
            true
        );
        document.addEventListener("selectionchange", () => {
            const sel = document.getSelection();
            if (target?.isContentEditable && sel.rangeCount && target.contains(sel.anchorNode)) {
                range = sel.getRangeAt(0).cloneRange();
            }
        });

        function save() {
            localStorage.setItem(
                STORE_KEY,
                JSON.stringify({
                    lang: state.lang,
                    voiceURI: state.voiceURI,
                    rate: state.rate,
                    readWith: state.readWith,
                    browserVoiceURI: state.browserVoiceURI,
                })
            );
        }
        function lang() {
            return state.lang || session.user_context?.lang?.replace("_", "-") || document.documentElement.lang || "en-US";
        }
        // the most human voices first: Edge's «Online (Natural)», then other online voices, then local ones
        const quality = (v) => (/natural/i.test(v.name) ? 0 : !v.localService ? 1 : 2);
        function loadVoices() {
            state.browserVoices = (synth?.getVoices() || [])
                .map((v) => ({
                    uri: v.voiceURI,
                    name: v.name,
                    lang: v.lang,
                    local: v.localService,
                    natural: /natural/i.test(v.name),
                    q: quality(v),
                }))
                .sort((a, b) => a.q - b.q);
            if (!engine) {
                state.voices = state.browserVoices;
            }
        }
        /** True when the text is read by this browser (no engine, or the user chose the browser voices). */
        function readsWithBrowser() {
            return !engine?.speak || state.readWith === "browser";
        }
        if (synth) {
            loadVoices();
            synth.addEventListener?.("voiceschanged", loadVoices);
        }

        function insert(text) {
            const el = target && document.contains(target) ? target : null;
            if (!el) {
                notification.add(_t("Click in a text box first, then press the microphone."), {
                    type: "warning",
                });
                return false;
            }
            if (el.isContentEditable) {
                el.focus();
                if (range) {
                    const sel = document.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                }
                const before = range ? range.startContainer.textContent.slice(0, range.startOffset) : "";
                const lead = before && !/\s$/.test(before) && !/^[.,?!:\n]/.test(text) ? " " : "";
                document.execCommand("insertText", false, lead + text);
                const sel = document.getSelection();
                range = sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
            } else {
                const start = el.selectionStart ?? el.value.length;
                const end = el.selectionEnd ?? el.value.length;
                const before = el.value.slice(0, start);
                const lead = before && !/\s$/.test(before) && !/^[.,?!:\n]/.test(text) ? " " : "";
                el.focus();
                el.setRangeText(lead + text, start, end, "end");
                el.dispatchEvent(new Event("input", { bubbles: true }));
            }
            return true;
        }

        // --- speech to text
        let recognition = null;
        function startListening(el) {
            if (el) {
                target = el;
            }
            if (!window.isSecureContext) {
                notification.add(
                    _t("The browser only allows the microphone on secure pages. Open Odoo with an https:// address (or on this computer at localhost)."),
                    { type: "warning" }
                );
                return;
            }
            if (!target || !document.contains(target)) {
                notification.add(_t("Click in a text box first, then press the microphone."), {
                    type: "warning",
                });
                return;
            }
            stopSpeaking();
            if (engine?.listen) {
                return engine.listen();
            }
            if (!Recognition) {
                notification.add(
                    _t("This browser cannot turn speech into text. Use Chrome, Edge or Safari."),
                    { type: "warning" }
                );
                return;
            }
            recognition = new Recognition();
            recognition.lang = lang();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.onresult = (ev) => {
                let interim = "";
                for (let i = ev.resultIndex; i < ev.results.length; i++) {
                    const res = ev.results[i];
                    if (res.isFinal) {
                        insert(applyCommands(res[0].transcript.trim()));
                    } else {
                        interim += res[0].transcript;
                    }
                }
                state.interim = interim;
            };
            recognition.onerror = (ev) => {
                const why = {
                    "not-allowed": _t("The microphone is blocked. Allow it in the browser (lock icon next to the address)."),
                    "service-not-allowed": _t("The microphone is blocked. Allow it in the browser (lock icon next to the address)."),
                    "audio-capture": _t("No microphone found."),
                    network: _t("Speech recognition needs an internet connection."),
                    "language-not-supported": _t("This language is not supported by the browser."),
                }[ev.error];
                if (why) {
                    notification.add(why, { type: "danger" });
                }
            };
            recognition.onend = () => {
                state.listening = false;
                state.interim = "";
                recognition = null;
            };
            try {
                recognition.start();
                state.listening = true;
            } catch {
                state.listening = false;
            }
        }
        function stopListening() {
            engine?.stopListening?.();
            recognition?.stop();
        }
        function toggleListening(el) {
            if (state.listening) {
                stopListening();
            } else {
                startListening(el);
            }
        }

        // --- text to speech
        function pickVoice(code) {
            const voices = [...synth.getVoices()].sort((a, b) => quality(a) - quality(b));
            const wanted = engine ? state.browserVoiceURI : state.voiceURI;
            if (wanted) {
                const chosen = voices.find((v) => v.voiceURI === wanted);
                if (chosen && chosen.lang.slice(0, 2) === code.slice(0, 2)) {
                    return chosen;
                }
            }
            const norm = (l) => l.replace("_", "-").toLowerCase();
            return (
                voices.find((v) => norm(v.lang) === code.toLowerCase()) ||
                voices.find((v) => norm(v.lang).startsWith(code.slice(0, 2).toLowerCase()))
            );
        }
        function speak(text) {
            text = (text || "").trim();
            if (!text) {
                notification.add(_t("Select the text to read, or click in a text box."), {
                    type: "info",
                });
                return;
            }
            const code = VI_CHARS.test(text) ? "vi-VN" : lang();
            if (!readsWithBrowser()) {
                stopListening();
                stopSpeaking();
                return engine.speak(splitForSpeech(text), code, text);
            }
            if (!synth) {
                notification.add(_t("This browser cannot read text aloud."), { type: "warning" });
                return;
            }
            stopListening();
            synth.cancel();
            const voice = pickVoice(code);
            if (!voice && synth.getVoices().length) {
                notification.add(
                    _t("No %s voice on this device: the text may sound wrong. Add the language voice in your system settings.", code),
                    { type: "warning" }
                );
            }
            const parts = splitForSpeech(text);
            state.speaking = true;
            parts.forEach((part, i) => {
                const u = new SpeechSynthesisUtterance(part);
                u.lang = voice?.lang || code;
                if (voice) {
                    u.voice = voice;
                }
                u.rate = state.rate;
                if (i === parts.length - 1) {
                    u.onend = () => (state.speaking = false);
                }
                u.onerror = () => (state.speaking = false);
                synth.speak(u);
            });
        }
        function stopSpeaking() {
            engine?.stopSpeaking?.();
            synth?.cancel();
            state.speaking = false;
        }
        function readSelectionOrField() {
            if (state.speaking) {
                stopSpeaking();
                return;
            }
            let text = selectedText();
            if (!text && target && document.contains(target)) {
                text = target.isContentEditable ? target.innerText : target.value;
            }
            if (!text) {
                // a protected frame (sandbox) cannot be read from outside: read its whole content instead
                const frame = [...document.querySelectorAll("iframe[srcdoc]")].find((f) => f.getClientRects().length);
                if (frame) {
                    text = htmlToText(frame.getAttribute("srcdoc").replace(/<(style|script)[\s\S]*?<\/\1>/gi, ""));
                }
            }
            speak(text);
        }

        const api = {
            state,
            LANGUAGES,
            notification,
            insert,
            applyCommands,
            /** Called by an engine when it is ready (or with null to go back to the browser). */
            useEngine(next) {
                engine = next;
                state.engine = next?.name || "";
                if (!next) {
                    loadVoices();
                }
            },
            lang,
            setLang(code) {
                state.lang = code;
                save();
            },
            setVoice(uri) {
                if (engine && state.readWith === "browser") {
                    state.browserVoiceURI = uri;
                } else {
                    state.voiceURI = uri;
                }
                save();
            },
            setReadWith(value) {
                state.readWith = value === "browser" ? "browser" : "";
                stopSpeaking();
                save();
            },
            readsWithBrowser,
            setRate(rate) {
                state.rate = Number(rate) || 1;
                save();
            },
            toggleListening,
            stopListening,
            speak,
            speakHtml: (html) => speak(htmlToText(html)),
            stopSpeaking,
            readSelectionOrField,
        };
        for (const item of engines.getAll()) {
            Promise.resolve(item.setup(api, env)).catch(() => {});
        }
        return api;
    },
};

registry.category("services").add("minigate_voice", voiceService);
