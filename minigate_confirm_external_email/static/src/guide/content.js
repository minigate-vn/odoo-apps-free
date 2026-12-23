/** @odoo-module **/
// Confirm Before Emailing Customers — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Confirm Before Emailing Customers Guide", vi: "Hướng dẫn Hỏi lại trước khi gửi cho khách" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Confirm Before Emailing Customers", vi: "Cách dùng Hỏi lại trước khi gửi cho khách" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Discuss › Confirm Before Emailing Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Thảo luận › Hướng dẫn Hỏi lại trước khi gửi cho khách]].",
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
        desc: { en: "Why the app was made, and Send message compared with Log note.", vi: "Ứng dụng sinh ra để làm gì, và Gửi tin khác Ghi chú thế nào." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "**Send message** and **Log note** sit side by side under every document. Someone writes \"this customer always pays late\" in the wrong box and presses **Send**. The customer follows the quotation, so they receive it by email, and an email cannot be taken back.",
                        vi: "**Gửi tin** và **Ghi chú** nằm cạnh nhau dưới mọi phiếu. Có người viết «khách này hay trả chậm» vào nhầm ô rồi bấm **Gửi**. Khách đang theo dõi báo giá nên nhận được email, mà email thì không thu hồi được.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["When you press **Send** and people outside your company will receive the message by email, Odoo shows their names and email addresses.",
                             "You choose **Send**, or **Go back**: nothing is sent and your text stays.",
                             "Only colleagues will receive it? Nothing changes, no question."],
                        vi: ["Khi anh chị bấm **Gửi** mà có người ngoài công ty sẽ nhận tin qua email, Odoo hiện tên và địa chỉ email của họ.",
                             "Anh chị chọn **Gửi**, hoặc **Quay lại**: chưa gửi gì, chữ còn nguyên.",
                             "Chỉ đồng nghiệp nhận? Không có gì thay đổi, không hỏi."],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: { en: ["Every company whose customers or suppliers follow quotations, orders, tickets or contacts in Odoo"],
                              vi: ["Mọi công ty có khách hoặc nhà cung cấp theo dõi báo giá, đơn hàng, phiếu hỗ trợ hay liên hệ trong Odoo"] } },
                    { warn: {
                        en: "What the app does **not** do: it does not block sending, it cannot take back an email already sent, and it does not check log notes, Discuss, mass emails or emails that Odoo sends by itself.",
                        vi: "Những gì ứng dụng **không** làm: không chặn hẳn việc gửi, không thu hồi được thư đã gửi, không kiểm ghi chú, Thảo luận, thư gửi hàng loạt và thư Odoo tự gửi.",
                    } },
                ],
            },
            {
                id: "who", icon: "users", title: { en: "Who receives a message?", vi: "Ai nhận một tin?" },
                blocks: [
                    { table: {
                        head: { en: ["You press", "Who receives it"], vi: ["Anh chị bấm", "Ai nhận"] },
                        rows: {
                            en: [["**Send message**", "The followers of the document (customers too), the people you mention, and the people shown after **To:**. People outside get an email."],
                                 ["**Log note**", "Only colleagues inside the company. Nobody outside is emailed."]],
                            vi: [["**Gửi tin**", "Những người theo dõi phiếu (kể cả khách), người được nhắc tên và người ở dòng **Đến:**. Người ngoài công ty nhận email."],
                                 ["**Ghi chú**", "Chỉ đồng nghiệp trong công ty. Không ai bên ngoài nhận email."]],
                        },
                    } },
                    { tip: {
                        en: "The list in the question is made by Odoo's own rule, the same one that sends the emails.",
                        vi: "Danh sách trong câu hỏi do chính luật của Odoo tính, cũng là luật dùng để gửi email.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "send", icon: "send", roles: ["user"],
        title: { en: "Send a message", vi: "Gửi tin" },
        desc: { en: "What to do when Odoo asks.", vi: "Làm gì khi Odoo hỏi." },
        sections: [
            {
                id: "asked", icon: "mail-check", title: { en: "Odoo shows who is outside", vi: "Odoo cho biết ai ở bên ngoài" },
                tasks: [
                    {
                        id: "chatter", title: { en: "Under a document", vi: "Dưới một phiếu" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Read the list", vi: "Đọc danh sách" },
                                t: {
                                    en: "Under the document, click **Send message**, write and press **Send**. Odoo lists the people outside your company who will get the email ((1)). Choose ((2)).",
                                    vi: "Dưới phiếu, bấm **Gửi tin**, viết rồi bấm **Gửi**. Odoo liệt kê những người ngoài công ty sẽ nhận email ((1)). Anh chị chọn ((2)).",
                                },
                                img: "ask",
                                legend: [
                                    { en: "Name and email of each person outside", vi: "Tên và email từng người bên ngoài" },
                                    { en: "**Send**: the message goes out. **Go back**: nothing is sent, your text stays", vi: "**Gửi**: tin được gửi. **Quay lại**: chưa gửi gì, chữ còn nguyên" },
                                ],
                                tip: {
                                    en: "Meant for colleagues only? Press **Go back**, then **Log note**, and send your text from there.",
                                    vi: "Chỉ muốn đồng nghiệp đọc? Bấm **Quay lại**, chọn **Ghi chú** rồi gửi chữ của anh chị ở đó.",
                                },
                            } },
                        ],
                    },
                    {
                        id: "window", title: { en: "In the full email window", vi: "Trong cửa sổ soạn thư đầy đủ" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The yellow line", vi: "Dòng vàng" },
                                t: {
                                    en: "In the full email window (for example **Send by Email** on a quotation), a yellow line ((1)) shows who outside your company will receive the email. There is no extra question: you see it before you press **Send**.",
                                    vi: "Trong cửa sổ soạn thư đầy đủ (ví dụ **Gửi email** ở báo giá), dòng vàng ((1)) cho biết ai ngoài công ty sẽ nhận email. Không hỏi thêm: anh chị thấy trước khi bấm **Gửi**.",
                                },
                                img: "window",
                                legend: [
                                    { en: "People outside who will receive it", vi: "Người bên ngoài sẽ nhận" },
                                ],
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "settings", icon: "settings", roles: ["admin", "user"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "For the company, or for yourself only.", vi: "Cho cả công ty, hoặc cho riêng mình." },
        sections: [
            {
                id: "company", icon: "building-2", title: { en: "For the company", vi: "Cho cả công ty" },
                tasks: [
                    {
                        id: "company_switch", title: { en: "Switch off, or ask only from a number of people", vi: "Tắt, hoặc chỉ hỏi khi đủ số người" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the settings", vi: "Mở cài đặt" },
                                t: {
                                    en: "Open [[Settings › Confirm Before Emailing Customers]]. Untick the box ((1)) to stop the question in this company, or write from how many outside people Odoo asks ((2)). Click **Save**.",
                                    vi: "Mở [[Cài đặt › Hỏi lại trước khi gửi cho khách]]. Bỏ tích ô ((1)) để không hỏi trong công ty này, hoặc ghi từ bao nhiêu người bên ngoài thì Odoo mới hỏi ((2)). Bấm **Lưu**.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "Ask before emailing people outside the company", vi: "Hỏi trước khi gửi email cho người ngoài công ty" },
                                    { en: "From how many outside people", vi: "Từ bao nhiêu người bên ngoài" },
                                ],
                                tip: { en: "With several companies, each company has its own setting.", vi: "Có nhiều công ty thì mỗi công ty cài riêng." },
                            } },
                        ],
                    },
                ],
            },
            {
                id: "me", icon: "user-round", title: { en: "For yourself only", vi: "Cho riêng mình" },
                tasks: [
                    {
                        id: "me_switch", title: { en: "Stop the question for me", vi: "Không hỏi tôi nữa" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open your preferences", vi: "Mở tuỳ chọn của mình" },
                                t: {
                                    en: "Click your picture at the top right, then **My Preferences** (or **Preferences**). Tick **Do not ask me before emailing outside people** ((1)) and save.",
                                    vi: "Bấm ảnh của anh chị ở góc trên bên phải, chọn **Tùy chọn của tôi** (hoặc **Tùy chọn**). Tích **Không hỏi tôi trước khi gửi email cho người bên ngoài** ((1)) rồi lưu.",
                                },
                                img: "prefs",
                                legend: [
                                    { en: "Do not ask me before emailing outside people", vi: "Không hỏi tôi trước khi gửi email cho người bên ngoài" },
                                ],
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Confirm Before Emailing Customers** and press **Activate**. It works at once, for every user.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Confirm Before Emailing Customers** rồi bấm **Kích hoạt**. Dùng được ngay, cho mọi người dùng.",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [["Why is this customer in the list?", "They follow the document, or you mentioned them, or they are shown after **To:**. To stop a customer from receiving messages of this document, remove them from the followers (the person icon at the top right of the messages)."],
                             ["Why does Odoo not ask for a colleague?", "Colleagues who use Odoo are inside the company: the app only lists people outside."],
                             ["Can the app take back an email?", "No. It asks before sending; an email already sent cannot be taken back."],
                             ["Does it slow down sending?", "One short question to your own Odoo when you press Send: about 50 milliseconds with 200 followers in our test."],
                             ["Is anything sent outside?", "No. Everything is checked by your own Odoo and nothing is stored."]],
                        vi: [["Sao khách này có trong danh sách?", "Họ đang theo dõi phiếu, hoặc anh chị nhắc tên họ, hoặc họ ở dòng **Đến:**. Muốn khách không nhận tin của phiếu này nữa, gỡ họ khỏi danh sách người theo dõi (hình người ở góc trên bên phải phần tin nhắn)."],
                             ["Sao đồng nghiệp thì không hỏi?", "Đồng nghiệp dùng Odoo là người trong công ty: ứng dụng chỉ liệt kê người bên ngoài."],
                             ["Ứng dụng có thu hồi email được không?", "Không. Ứng dụng hỏi trước khi gửi; thư đã gửi thì không thu hồi được."],
                             ["Có làm gửi chậm hơn không?", "Một lượt hỏi ngắn tới chính Odoo của anh chị khi bấm Gửi: khoảng 50 mili giây với 200 người theo dõi trong bài thử của bên em."],
                             ["Có gửi gì ra ngoài không?", "Không. Chính Odoo của anh chị kiểm, và không lưu lại gì."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
