/** @odoo-module **/
// Voice Input & Read Aloud — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
//
// Shape:  chapter { id, icon: "<icon>", roles, title, desc, sections: [
// icon = a name from module_chuan/bo_icon (open xem_bo_icon.html), e.g. "flag", "receipt", "users" — gan_huong_dan.py --icon copies it in.
//             section { id, icon, roles, title, desc?, blocks?: [...]               ← a page of its own
//                       tasks?: [ task { id, title, roles, blocks: [...] } ] }      ← or a list of task pages (number 2.3.1)
//         ]}
// Blocks: { step: { title, t, img, legend: [..], tip } }  ← «Step N» card with a picture and its numbered notes
//         p · h · tip · warn · ok · list · steps [{t, img, legend}] · img (+ legend) · table {head, rows} · faq [[q, a]]
// Inline: **bold**  `code`  [[Menu › Sub menu]]  ((1)) = the blue number 1 drawn on the picture
// Pictures: static/guide/<en|vi>/<img>.webp — made by module_chuan/huong_dan/chup_anh.sh (marks drawn in the same order as legend).
//
// WORDS: simple, no technical words (see module_chuan/huong_dan/LUAT_CHU.md). Button and menu names exactly as on the
// screen in that language (Odoo's own words: module_chuan/huong_dan/tu_dien_odoo20.json). EN and VI must say the same thing.

export const UI = {
    title: { en: "Voice Input & Read Aloud Guide", vi: "Hướng dẫn Nói thành chữ & Đọc to" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Voice Input & Read Aloud", vi: "Cách dùng Nói thành chữ & Đọc to" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
    },
    foot: { en: "This guide is part of the app and works without internet.", vi: "Hướng dẫn này nằm sẵn trong ứng dụng, không cần mạng." },
    results: { en: "results", vi: "kết quả" },
    who: { en: "Who:", vi: "Ai làm:" },
    inChapter: { en: "In this chapter", vi: "Trong chương này" },
    inTopic: { en: "Tasks in this topic", vi: "Các thao tác trong mục này" },
    prev: { en: "← Previous", vi: "← Trước" },
    next: { en: "Next →", vi: "Tiếp →" },
    noResult: { en: "Nothing found. Try a shorter word.", vi: "Không tìm thấy. Thử từ ngắn hơn." },
};

// Who does it — keep the same list in every MINIGATE module
export const ROLES = {
    all: { en: "Everyone", vi: "Mọi người" },
    user: { en: "Staff", vi: "Nhân viên" },
    manager: { en: "Manager", vi: "Quản lý" },
    admin: { en: "Administrator", vi: "Quản trị" },
};

export const GUIDE = [
    // ------------------------------------------------------------------------------------------------ 1
    {
        id: "start", icon: "flag", roles: ["all"],
        title: { en: "Getting started", vi: "Bắt đầu" },
        desc: { en: "Why the app was made and where its buttons are.", vi: "Ứng dụng sinh ra để làm gì và các nút nằm ở đâu." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "After a call with a customer, a salesperson had to type a long note into Odoo. Typing on a phone or between two meetings is slow, so notes were short or forgotten. Long e-mails from customers had to be read word by word on a small screen.",
                        vi: "Gọi điện với khách xong, nhân viên kinh doanh phải gõ một ghi chú dài vào Odoo. Gõ trên điện thoại hay giữa hai cuộc họp rất chậm, nên ghi chú hay sơ sài hoặc bị quên. Thư dài của khách thì phải đọc từng chữ trên màn hình nhỏ.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "Click in any text box in Odoo, press the microphone and speak: your words appear as text. Select any text and press the speaker: Odoo reads it aloud. A note that took five minutes to type now takes one minute to say.",
                        vi: "Bấm vào bất kỳ ô chữ nào trong Odoo, bấm micro rồi nói: lời anh chị hiện thành chữ. Bôi đen một đoạn chữ rồi bấm loa: Odoo đọc to cho nghe. Ghi chú trước gõ mất năm phút, giờ nói chỉ một phút.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Salespeople and customer service who write many notes and messages.",
                             "Managers who read many messages on the go.",
                             "People who find typing hard, or who prefer to listen.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Nhân viên kinh doanh, chăm sóc khách hàng phải viết nhiều ghi chú, tin nhắn.",
                             "Quản lý cần đọc nhiều tin nhắn khi đang di chuyển.",
                             "Người gõ phím chậm, hoặc thích nghe hơn đọc.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not save your calls as sound, it does not write a summary for you, and it does not translate. It only turns your speech into text and reads text aloud.",
                        vi: "Những gì ứng dụng **không** làm: không ghi âm hay lưu cuộc gọi, không tự viết tóm tắt, không dịch. Ứng dụng chỉ đổi lời nói thành chữ và đọc chữ thành tiếng.",
                    } },
                    { tip: {
                        en: "Short videos of every task are listed in chapter 4, **Questions & help**.",
                        vi: "Video ngắn cho từng thao tác có ở chương 4, **Hỏi đáp & hỗ trợ**.",
                    } },
                ],
            },
            {
                id: "where", icon: "map-pin", title: { en: "Where to find it", vi: "Các nút nằm ở đâu" },
                blocks: [
                    { step: {
                        title: { en: "Three buttons in the top bar", vi: "Ba nút trên thanh trên cùng" },
                        t: {
                            en: "On every Odoo screen, at the top right: the microphone ((1)) to speak, the speaker ((2)) to listen, and the voice settings button ((3)).",
                            vi: "Ở mọi màn hình Odoo, góc trên bên phải: nút micro ((1)) để nói, nút loa ((2)) để nghe, và nút cài đặt giọng nói ((3)).",
                        },
                        img: "topbar",
                        legend: [
                            { en: "Microphone: speak into the text box", vi: "Micro: nói vào ô chữ" },
                            { en: "Speaker: read the selected text aloud", vi: "Loa: đọc to đoạn đã bôi đen" },
                            { en: "Voice settings: language, voice, speed", vi: "Cài đặt giọng nói: ngôn ngữ, giọng, tốc độ" },
                        ],
                    } },
                    { step: {
                        title: { en: "This guide", vi: "Hướng dẫn này" },
                        t: {
                            en: "Open the apps menu ((1)) and choose **Voice** ((2)) to open this guide at any time. You can also press **Open the guide** at the bottom of the voice settings.",
                            vi: "Mở menu ứng dụng ((1)) rồi chọn **Giọng nói** ((2)) để mở lại hướng dẫn này bất cứ lúc nào. Cũng có thể bấm **Mở hướng dẫn** ở cuối phần cài đặt giọng nói.",
                        },
                        img: "home_app",
                        legend: [
                            { en: "The apps menu", vi: "Menu ứng dụng" },
                            { en: "The **Voice** app", vi: "Ứng dụng **Giọng nói**" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "sun", roles: ["user"],
        title: { en: "Every day", vi: "Dùng hằng ngày" },
        desc: { en: "Speak instead of typing, listen instead of reading.", vi: "Nói thay gõ, nghe thay đọc." },
        sections: [
            {
                id: "speak", icon: "mic", title: { en: "Speak instead of typing", vi: "Nói thay gõ" },
                tasks: [
                    {
                        id: "box", title: { en: "Speak into a text box", vi: "Nói vào một ô chữ" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Click in the box, press the microphone, speak", vi: "Bấm vào ô, bấm micro, rồi nói" },
                                t: {
                                    en: "Click in the box where the text should go ((1)), for example the terms of a quotation. Press the microphone ((2)) and speak normally. What you say shows in the bubble ((3)), then goes into the box.",
                                    vi: "Bấm vào ô cần viết ((1)), ví dụ ô điều khoản của báo giá. Bấm micro ((2)) rồi nói bình thường. Lời anh chị hiện trong khung ((3)), rồi vào ô.",
                                },
                                img: "dictate",
                                legend: [
                                    { en: "The text box", vi: "Ô cần viết" },
                                    { en: "The microphone turns red while it listens", vi: "Micro chuyển màu đỏ khi đang nghe" },
                                    { en: "What you say, before it goes into the box", vi: "Lời anh chị nói, trước khi vào ô" },
                                ],
                            } },
                            { step: {
                                title: { en: "Stop", vi: "Dừng" },
                                t: {
                                    en: "Press the microphone again, or **Stop** in the bubble. Then check the text and save the page as usual.",
                                    vi: "Bấm micro lần nữa, hoặc bấm **Dừng** trong khung. Rồi đọc lại chữ và lưu như thường lệ.",
                                },
                            } },
                            { tip: {
                                en: "Say «comma», «period», «question mark» or «new line» to add punctuation. In Vietnamese: «dấu phẩy», «chấm câu», «dấu hỏi», «xuống dòng».",
                                vi: "Nói «dấu phẩy», «chấm câu», «dấu hỏi» hoặc «xuống dòng» để thêm dấu. Khi nói tiếng Anh: «comma», «period», «question mark», «new line».",
                            } },
                        ],
                    },
                    {
                        id: "message", title: { en: "Speak a message or a note", vi: "Nói một tin nhắn hay ghi chú" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Open the message box", vi: "Mở ô tin nhắn" },
                                t: {
                                    en: "Under a quotation, a customer or a task, click **Send message** or **Log note**. The message box opens.",
                                    vi: "Dưới một báo giá, một khách hàng hay một công việc, bấm **Gửi tin** hoặc **Ghi chú**. Ô tin nhắn mở ra.",
                                },
                            } },
                            { step: {
                                title: { en: "Press Voice typing and speak", vi: "Bấm Nói thay gõ rồi nói" },
                                t: {
                                    en: "In the message box ((1)), press **Voice typing** ((2)) and speak. Press it again to stop, then send the message as usual.",
                                    vi: "Trong ô tin nhắn ((1)), bấm **Nói thay gõ** ((2)) rồi nói. Bấm lần nữa để dừng, rồi gửi tin như thường lệ.",
                                },
                                img: "chatter",
                                legend: [
                                    { en: "The message box", vi: "Ô tin nhắn" },
                                    { en: "**Voice typing**: speak into this box", vi: "**Nói thay gõ**: nói vào ô này" },
                                ],
                            } },
                        ],
                    },
                ],
            },
            {
                id: "listen", icon: "speaker", title: { en: "Listen instead of reading", vi: "Nghe thay đọc" },
                tasks: [
                    {
                        id: "selection", title: { en: "Read a piece of text aloud", vi: "Nghe đọc một đoạn chữ" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Select, then press the speaker", vi: "Bôi đen, rồi bấm loa" },
                                t: {
                                    en: "Select the text you want to hear with the mouse ((1)), then press the speaker ((2)). Press the speaker again to stop.",
                                    vi: "Dùng chuột bôi đen đoạn muốn nghe ((1)), rồi bấm nút loa ((2)). Bấm loa lần nữa để dừng.",
                                },
                                img: "select_read",
                                legend: [
                                    { en: "The selected text", vi: "Đoạn chữ đã bôi đen" },
                                    { en: "The speaker", vi: "Nút loa" },
                                ],
                            } },
                            { tip: {
                                en: "Nothing selected? The speaker reads the text box you clicked in last.",
                                vi: "Không bôi đen gì? Nút loa đọc ô chữ anh chị vừa bấm vào.",
                            } },
                        ],
                    },
                    {
                        id: "msg", title: { en: "Listen to a whole message", vi: "Nghe cả một tin nhắn" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Read aloud from the message menu", vi: "Đọc to từ menu của tin nhắn" },
                                t: {
                                    en: "Move the mouse over a message, open its menu with the three dots, then choose **Read aloud** ((1)).",
                                    vi: "Đưa chuột lên tin nhắn, mở menu bằng nút ba chấm, rồi chọn **Đọc to** ((1)).",
                                },
                                img: "message_read",
                                legend: [{ en: "**Read aloud**", vi: "**Đọc to**" }],
                            } },
                        ],
                    },
                ],
            },
            {
                id: "panel", icon: "sliders-horizontal", title: { en: "Language, voice and speed", vi: "Ngôn ngữ, giọng đọc, tốc độ" },
                blocks: [
                    { step: {
                        title: { en: "Open the voice settings", vi: "Mở cài đặt giọng nói" },
                        t: {
                            en: "Press the settings button next to the speaker. Pick the language you speak ((1)), the reading voice ((2)) and the reading speed ((3)). Each person keeps their own choice on their own computer.",
                            vi: "Bấm nút cài đặt cạnh nút loa. Chọn ngôn ngữ anh chị nói ((1)), giọng đọc ((2)) và tốc độ đọc ((3)). Mỗi người giữ lựa chọn riêng trên máy của mình.",
                        },
                        img: "panel",
                        legend: [
                            { en: "**Language**: the language you speak and hear", vi: "**Ngôn ngữ**: tiếng anh chị nói và nghe" },
                            { en: "**Reading voice**: ★ marks the most natural voices", vi: "**Giọng đọc**: dấu ★ là giọng tự nhiên nhất" },
                            { en: "**Reading speed**: slower or faster", vi: "**Tốc độ đọc**: chậm hơn hay nhanh hơn" },
                        ],
                    } },
                    { tip: {
                        en: "For a voice that sounds like a real person, open Odoo in Microsoft Edge and pick a voice with ★.",
                        vi: "Muốn giọng đọc giống người thật, mở Odoo bằng Microsoft Edge và chọn giọng có dấu ★.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "setup", icon: "settings", roles: ["admin"],
        title: { en: "Settings (administrator)", vi: "Cài đặt (quản trị)" },
        desc: { en: "Choose where speech is handled, make voices from a real person, set who may do what.", vi: "Chọn nơi xử lý giọng nói, tạo giọng từ người thật, đặt quyền." },
        sections: [
            {
                id: "engine", icon: "server", title: { en: "Browser or your own speech server", vi: "Trình duyệt hay máy chủ giọng nói riêng" },
                blocks: [
                    { table: {
                        head: { en: ["What", "Browser (default)", "Speech server"], vi: ["Mục", "Trình duyệt (mặc định)", "Máy chủ giọng nói"] },
                        rows: {
                            en: [["Cost", "Free, nothing to install", "Free with your own server (folder voice_server of the app); a paid service is paid per use"],
                                 ["Where the sound goes", "Chrome and Edge send it to Google, Safari to Apple", "Stays on your own server; or goes to the paid service you choose"],
                                 ["Voices", "The voices of each computer", "The same natural voices for everyone, and voices made from a real person"]],
                            vi: [["Chi phí", "Miễn phí, không cài gì thêm", "Miễn phí nếu dùng máy chủ riêng (thư mục voice_server của ứng dụng); dịch vụ trả phí thì trả theo lượt"],
                                 ["Âm thanh đi đâu", "Chrome, Edge gửi cho Google; Safari gửi cho Apple", "Ở lại máy chủ của công ty; hoặc gửi tới dịch vụ trả phí anh chị chọn"],
                                 ["Giọng đọc", "Giọng có sẵn trên từng máy", "Mọi người cùng giọng tự nhiên, và giọng tạo từ người thật"]],
                        },
                    } },
                    { step: {
                        title: { en: "Turn on the speech server", vi: "Bật máy chủ giọng nói" },
                        t: {
                            en: "Open [[Settings]] and find the **Voice Input & Read Aloud** block. Choose **Speech server** ((1)), type the address ((2)) and the key ((3)) of your server, then press **Test connection** ((4)) and **Save**.",
                            vi: "Mở [[Cài đặt]], tìm khối **Nói thành chữ & Đọc to**. Chọn **Máy chủ giọng nói** ((1)), gõ địa chỉ ((2)) và khoá ((3)) của máy chủ, rồi bấm **Kiểm tra kết nối** ((4)) và **Lưu**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "**Speech server**", vi: "**Máy chủ giọng nói**" },
                            { en: "**Server Address**, ending with /v1", vi: "**Địa chỉ máy chủ**, kết thúc bằng /v1" },
                            { en: "**API Key** of your server or service", vi: "**Khoá API** của máy chủ hoặc dịch vụ" },
                            { en: "**Test connection**", vi: "**Kiểm tra kết nối**" },
                        ],
                    } },
                    { tip: {
                        en: "The app comes with a ready speech server (folder voice_server, started with one Docker command; see its README). Any OpenAI-compatible speech service also works.",
                        vi: "Ứng dụng có sẵn một máy chủ giọng nói (thư mục voice_server, chạy bằng một lệnh Docker; xem README trong thư mục). Mọi dịch vụ giọng nói theo chuẩn OpenAI cũng dùng được.",
                    } },
                ],
            },
            {
                id: "own-voice", icon: "audio-lines", title: { en: "A voice made from a real person", vi: "Giọng đọc từ một người thật" },
                tasks: [
                    {
                        id: "make", title: { en: "Make a voice from a recording", vi: "Tạo giọng từ bản thu" }, roles: ["admin"],
                        blocks: [
                            { p: {
                                en: "Only with the speech server. Record 8–15 seconds of an employee who agrees: every text can then be read with that voice.",
                                vi: "Chỉ dùng được với máy chủ giọng nói. Thu 8–15 giây giọng một nhân viên đồng ý: mọi đoạn chữ sau đó đọc bằng giọng người đó.",
                            } },
                            { step: {
                                title: { en: "Fill in and record", vi: "Điền và thu âm" },
                                t: {
                                    en: "Open [[Voice › Voices from recordings]] and click **New**. Type the voice name ((1)) and whose voice it is ((2)), tick **The person agreed** ((3)), record or upload the sample ((4)), then press **Make the voice** ((5)).",
                                    vi: "Mở [[Giọng nói › Giọng từ bản thu (người thật)]], bấm **Mới**. Gõ tên giọng ((1)) và giọng của ai ((2)), tick **Người này đã đồng ý** ((3)), thu âm hoặc tải file lên ((4)), rồi bấm **Tạo giọng** ((5)).",
                                },
                                img: "voice_form",
                                legend: [
                                    { en: "**Voice name**", vi: "**Tên giọng**" },
                                    { en: "**Whose voice**", vi: "**Giọng của ai**" },
                                    { en: "**The person agreed**", vi: "**Người này đã đồng ý**" },
                                    { en: "**Recording**: record here or upload a file", vi: "**Bản thu âm**: thu tại đây hoặc tải file lên" },
                                    { en: "**Make the voice**", vi: "**Tạo giọng**" },
                                ],
                            } },
                            { warn: {
                                en: "Never make a voice without the person's consent. When the person leaves the company, delete the voice.",
                                vi: "Không bao giờ tạo giọng khi người đó chưa đồng ý. Khi người đó nghỉ việc, hãy xoá giọng.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "access", icon: "user-lock", title: { en: "Who may do what", vi: "Ai được làm gì" },
                blocks: [
                    { table: {
                        head: { en: ["Group", "Speak and listen", "See voices from recordings", "Make and delete voices", "Change the settings"],
                                vi: ["Nhóm", "Nói và nghe", "Xem giọng từ bản thu", "Tạo, xoá giọng", "Đổi cài đặt"] },
                        rows: {
                            en: [["User: speak and listen (every employee)", "Yes", "Yes", "No", "No"],
                                 ["Manager: voices from recordings", "Yes", "Yes", "Yes", "No"],
                                 ["Settings administrator", "Yes", "Yes", "Yes", "Yes"]],
                            vi: [["Người dùng: nói và nghe (mọi nhân viên)", "Có", "Có", "Không", "Không"],
                                 ["Quản lý: giọng từ bản thu", "Có", "Có", "Có", "Không"],
                                 ["Quản trị cài đặt", "Có", "Có", "Có", "Có"]],
                        },
                    } },
                    { p: {
                        en: "Give the manager group in [[Settings › Users]], open a user, section **Voice Input & Read Aloud**.",
                        vi: "Cấp nhóm quản lý ở [[Cài đặt › Người dùng]], mở một người dùng, phần **Nói thành chữ & Đọc to**.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "When the microphone does not work, short videos, and how to contact MINIGATE.", vi: "Khi micro không chạy, video ngắn, và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "mic", icon: "circle-help", title: { en: "The microphone does not work", vi: "Micro không chạy" },
                blocks: [
                    { faq: {
                        en: [["A message says the microphone is blocked", "Click the lock icon left of the web address, allow the **Microphone**, then reload the page."],
                             ["A message says the page must be secure", "The browser only allows the microphone on pages that start with https://. Ask your administrator to open Odoo with an https:// address."],
                             ["A message says no microphone was found", "Plug in a headset or check that the computer's microphone is turned on in the system settings."],
                             ["A message says it needs an internet connection", "With the browser, speech is turned into text online. Check the internet, or ask your administrator to use the company speech server."],
                             ["Nothing happens when I press the microphone", "Click in a text box first, then press the microphone. Firefox cannot turn speech into text: use Chrome, Edge or Safari."]],
                        vi: [["Báo micro bị chặn", "Bấm biểu tượng ổ khoá bên trái địa chỉ trang, cho phép **Micro**, rồi tải lại trang."],
                             ["Báo trang phải an toàn", "Trình duyệt chỉ cho dùng micro trên trang bắt đầu bằng https://. Nhờ người quản trị mở Odoo bằng địa chỉ https://."],
                             ["Báo không tìm thấy micro", "Cắm tai nghe có micro, hoặc kiểm tra micro của máy đã bật trong phần cài đặt của máy."],
                             ["Báo cần có mạng internet", "Khi dùng trình duyệt, việc đổi giọng nói thành chữ làm qua mạng. Kiểm tra mạng, hoặc nhờ người quản trị bật máy giọng nói của công ty."],
                             ["Bấm micro mà không có gì xảy ra", "Bấm vào một ô chữ trước, rồi bấm micro. Firefox không đổi giọng nói thành chữ được: dùng Chrome, Edge hoặc Safari."]],
                    } },
                ],
            },
            {
                id: "faq", icon: "message-square", title: { en: "Other questions", vi: "Câu hỏi khác" },
                blocks: [
                    { faq: {
                        en: [["The voice reads Vietnamese with a wrong accent", "The computer has no voice for that language. Use Microsoft Edge, or add the language voice in the computer's settings."],
                             ["Is what I say kept somewhere?", "The app keeps no sound. With the browser, the sound is sent to Google or Apple to be turned into text. With the company speech server, it stays inside the company."],
                             ["Does it work on a phone?", "Yes, in the Odoo web page on the phone's browser (Chrome on Android, Safari on iPhone)."],
                             ["Which languages?", "About 100 languages for speaking. Pick the language in the voice settings."]],
                        vi: [["Giọng đọc tiếng Việt sai giọng", "Máy chưa có giọng đọc của tiếng đó. Dùng Microsoft Edge, hoặc thêm giọng của tiếng đó trong phần cài đặt của máy."],
                             ["Lời tôi nói có bị lưu lại không?", "Ứng dụng không lưu âm thanh. Khi dùng trình duyệt, âm thanh được gửi cho Google hoặc Apple để đổi thành chữ. Khi dùng máy giọng nói của công ty, âm thanh ở lại trong công ty."],
                             ["Dùng trên điện thoại được không?", "Được, trong trang Odoo mở bằng trình duyệt của điện thoại (Chrome trên Android, Safari trên iPhone)."],
                             ["Nói được những tiếng nào?", "Khoảng 100 thứ tiếng. Chọn tiếng trong phần cài đặt giọng nói."]],
                    } },
                ],
            },
            {
                id: "videos", icon: "video", title: { en: "Short videos", vi: "Video ngắn" },
                blocks: [
                    { list: {
                        en: ["Introduction: speak instead of typing, listen instead of reading (30 seconds)",
                             "Install the app (1 minute)",
                             "Speak a customer call note (40 seconds)",
                             "Let Odoo read a long e-mail (35 seconds)",
                             "Language, voice and speed (30 seconds)",
                             "The microphone does not work: 4 things to check (45 seconds)"],
                        vi: ["Giới thiệu: nói thay gõ, nghe thay đọc (30 giây)",
                             "Cài ứng dụng (1 phút)",
                             "Nói ghi chú cuộc gọi khách (40 giây)",
                             "Để Odoo đọc một thư dài (35 giây)",
                             "Ngôn ngữ, giọng đọc, tốc độ (30 giây)",
                             "Micro không chạy: 4 việc cần xem (45 giây)"],
                    } },
                    { p: {
                        en: "Watch them on the MINIGATE YouTube channel or on the app page in the Odoo Apps store. All of them in one video (4 minutes): **youtu.be/SO6EGXoc9wY**.",
                        vi: "Xem trên kênh YouTube của MINIGATE hoặc trên trang của ứng dụng ở kho Odoo Apps. Tất cả trong một video (4 phút): **youtu.be/SO6EGXoc9wY**.",
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
