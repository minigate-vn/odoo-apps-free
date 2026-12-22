/** @odoo-module **/
// Attachment Reminder — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Attachment Reminder Guide", vi: "Hướng dẫn Nhắc quên đính kèm" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Attachment Reminder", vi: "Cách dùng Nhắc quên đính kèm" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Discuss › Attachment Reminder Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Thảo luận › Hướng dẫn Nhắc quên đính kèm]].",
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
        desc: { en: "Why the app was made and when it asks.", vi: "Ứng dụng sinh ra để làm gì và khi nào hỏi." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "You write \"please find the quotation attached\", press **Send** and forget the file. The customer has to ask for it, and you send a second email.",
                        vi: "Anh chị viết «em gửi báo giá đính kèm», bấm **Gửi** mà quên tệp. Khách phải hỏi lại, mình gửi thêm thư thứ hai.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["When you press **Send**, Odoo looks for words such as *attached*, *enclosed*, *đính kèm* in what you wrote.",
                             "If such a word is there and no file is attached, Odoo asks: **Go back** to attach the file, or **Send anyway**.",
                             "If a file is attached, or no such word is there, the email goes out as usual, without any question."],
                        vi: ["Khi anh chị bấm **Gửi**, Odoo tìm các chữ như *attached*, *enclosed*, *đính kèm* trong phần anh chị viết.",
                             "Có chữ đó mà chưa có tệp, Odoo hỏi: **Quay lại** để đính kèm, hoặc **Vẫn gửi**.",
                             "Đã có tệp, hoặc không có chữ đó, thư đi như bình thường, không hỏi gì."],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: { en: ["Sales, purchase, accounting and customer service: everyone who emails customers or suppliers from Odoo"],
                              vi: ["Bán hàng, mua hàng, kế toán, chăm sóc khách: mọi người gửi thư cho khách hoặc nhà cung cấp từ Odoo"] } },
                    { warn: {
                        en: "What the app does **not** do: it does not open your files or check that it is the right file, and it does not check log notes, Discuss, mass emails or emails sent automatically by Odoo.",
                        vi: "Những gì ứng dụng **không** làm: không mở tệp, không kiểm có đúng tệp hay không; không kiểm ghi chú nội bộ, Thảo luận, thư gửi hàng loạt và thư Odoo tự gửi.",
                    } },
                ],
            },
            {
                id: "when", icon: "search", title: { en: "When does it ask?", vi: "Khi nào ứng dụng hỏi?" },
                blocks: [
                    { table: {
                        head: { en: ["You press", "Odoo asks?"], vi: ["Anh chị bấm", "Odoo có hỏi?"] },
                        rows: {
                            en: [["**Send** under a document (contact, quotation, invoice…), text says *attached*, no file", "Yes"],
                                 ["**Send** in the full email window (Send by email on a quotation, an invoice…), text says *attached*, no file", "Yes"],
                                 ["The same, with a file, or with the PDF added by the email template", "No"],
                                 ["**Log note**", "No"],
                                 ["A message in Discuss", "No"]],
                            vi: [["**Gửi** dưới một phiếu, có chữ *đính kèm*, chưa có tệp", "Có"],
                                 ["**Gửi** trong cửa sổ soạn thư đầy đủ (Gửi email ở báo giá, hoá đơn…), có chữ *đính kèm*, chưa có tệp", "Có"],
                                 ["Như trên nhưng đã có tệp, hoặc có tệp PDF do mẫu thư tự thêm", "Không"],
                                 ["**Ghi chú**", "Không"],
                                 ["Tin nhắn trong Thảo luận", "Không"]],
                        },
                    } },
                    { tip: {
                        en: "Older emails quoted below your text and your signature are not read: only the new text you wrote counts.",
                        vi: "Phần thư cũ được trích bên dưới và chữ ký không được đọc: chỉ tính phần chữ anh chị mới viết.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "send", icon: "send", roles: ["user"],
        title: { en: "Send an email", vi: "Gửi thư" },
        desc: { en: "What to do when Odoo asks.", vi: "Làm gì khi Odoo hỏi." },
        sections: [
            {
                id: "asked", icon: "file-stack", title: { en: "Odoo asks about the file", vi: "Odoo hỏi về tệp" },
                tasks: [
                    {
                        id: "chatter", title: { en: "Under a document", vi: "Dưới một phiếu" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Write and send", vi: "Viết và gửi" },
                                t: {
                                    en: "Under the document (a contact, a quotation, an invoice…), click **Send message**, write your text and press **Send**. If the text mentions a file and none is attached, Odoo asks ((1)) and you choose ((2)).",
                                    vi: "Dưới phiếu, bấm **Gửi tin**, viết nội dung rồi bấm **Gửi**. Nội dung nhắc tới tệp mà chưa có tệp thì Odoo hỏi ((1)), anh chị chọn ((2)).",
                                },
                                img: "chatter",
                                legend: [
                                    { en: "The word that was found", vi: "Chữ Odoo tìm thấy" },
                                    { en: "**Send anyway**: sent once, as it is. **Go back**: nothing is sent, your text stays", vi: "**Vẫn gửi**: gửi một lần, đúng như đã viết. **Quay lại**: chưa gửi gì, chữ còn nguyên" },
                                ],
                            } },
                            { step: {
                                title: { en: "Attach the file", vi: "Đính kèm tệp" },
                                t: {
                                    en: "After **Go back**, click the paper clip of the message box, choose the file, then press **Send** again. With a file attached, Odoo does not ask.",
                                    vi: "Sau khi bấm **Quay lại**, bấm hình kẹp giấy của ô soạn, chọn tệp rồi bấm **Gửi** lại. Đã có tệp thì Odoo không hỏi nữa.",
                                },
                            } },
                        ],
                    },
                    {
                        id: "window", title: { en: "In the full email window", vi: "Trong cửa sổ soạn thư đầy đủ" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Send from the email window", vi: "Gửi từ cửa sổ soạn thư" },
                                t: {
                                    en: "The same question appears in the full email window, for example after **Send by Email** on a quotation or an invoice. **Go back** ((2)) keeps the window open so you can add the file.",
                                    vi: "Cửa sổ soạn thư đầy đủ cũng hỏi như vậy, ví dụ sau khi bấm **Gửi email** ở báo giá hay hoá đơn. **Quay lại** ((2)) giữ nguyên cửa sổ để anh chị thêm tệp.",
                                },
                                img: "window",
                                legend: [
                                    { en: "The word that was found", vi: "Chữ Odoo tìm thấy" },
                                    { en: "**Send anyway** or **Go back**", vi: "**Vẫn gửi** hoặc **Quay lại**" },
                                ],
                                tip: {
                                    en: "The PDF that the email template adds by itself (quotation, invoice) counts as a file: Odoo does not ask.",
                                    vi: "Tệp PDF do mẫu thư tự thêm (báo giá, hoá đơn) được tính là đã có tệp: Odoo không hỏi.",
                                },
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "settings", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "Switch the question off, or change the words.", vi: "Tắt câu hỏi, hoặc đổi danh sách chữ." },
        sections: [
            {
                id: "words", icon: "list", title: { en: "Words that mean a file is attached", vi: "Các chữ báo có tệp đính kèm" },
                tasks: [
                    {
                        id: "change", title: { en: "Switch off or change the words", vi: "Tắt hoặc đổi danh sách chữ" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the settings", vi: "Mở cài đặt" },
                                t: {
                                    en: "Open [[Settings › Attachment Reminder]]. Untick the box ((1)) to stop the question for everyone. Write one word or phrase per line ((2)), then click **Save**.",
                                    vi: "Mở [[Cài đặt › Nhắc quên đính kèm]]. Bỏ tích ô ((1)) để không hỏi ai nữa. Mỗi dòng một chữ hoặc một cụm chữ ((2)), rồi bấm **Lưu**.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "Ask before sending without the file", vi: "Hỏi trước khi gửi mà chưa có tệp" },
                                    { en: "The words, one per line", vi: "Các chữ, mỗi dòng một chữ" },
                                ],
                                tip: {
                                    en: "Upper or lower case does not matter, and only whole words count: *attached* does not match *detached*. Leave the list empty to go back to the default words (English and Vietnamese).",
                                    vi: "Không phân biệt chữ hoa chữ thường, và chỉ tính cả từ: *attached* không khớp với *detached*. Để trống danh sách là quay về các chữ mặc định (tiếng Anh và tiếng Việt).",
                                },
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
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Attachment Reminder** and press **Activate**. It works at once, for every user.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Attachment Reminder** rồi bấm **Kích hoạt**. Dùng được ngay, cho mọi người dùng.",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [["I wrote \"no attachment needed\" and Odoo still asks. Why?", "The app only looks for the words, it does not understand the sentence. Press **Send anyway**."],
                             ["I attached a file and Odoo did not ask. Is that right?", "Yes. The app only asks when no file is attached at all."],
                             ["Why does it not ask in a log note?", "Log notes stay inside the company: nobody outside receives them."],
                             ["Can I add words in another language?", "Yes, an administrator adds them in [[Settings › Attachment Reminder]]."],
                             ["Is my text sent outside?", "No. The text is checked by your own Odoo and is not stored."]],
                        vi: [["Tôi viết «không cần đính kèm» mà Odoo vẫn hỏi, sao vậy?", "Ứng dụng chỉ tìm chữ, không hiểu cả câu. Anh chị bấm **Vẫn gửi**."],
                             ["Tôi đã đính kèm tệp và Odoo không hỏi, có đúng không?", "Đúng. Ứng dụng chỉ hỏi khi chưa có tệp nào."],
                             ["Sao ghi chú nội bộ không hỏi?", "Ghi chú chỉ ở trong công ty, không ai bên ngoài nhận."],
                             ["Thêm chữ tiếng khác được không?", "Được, người quản trị thêm ở [[Cài đặt › Nhắc quên đính kèm]]."],
                             ["Nội dung thư có bị gửi ra ngoài không?", "Không. Chính Odoo của anh chị kiểm chữ, và không lưu lại."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
