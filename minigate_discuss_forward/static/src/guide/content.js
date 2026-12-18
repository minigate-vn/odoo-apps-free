/** @odoo-module **/
// Forward Discuss Messages — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Forward Discuss Messages Guide", vi: "Hướng dẫn Chuyển tiếp tin nhắn Thảo luận" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Forward Discuss Messages", vi: "Cách dùng Chuyển tiếp tin nhắn Thảo luận" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide** of the Discuss app.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn** của ứng dụng Thảo luận.",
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
        desc: { en: "Why the app was made and where it works.", vi: "Ứng dụng sinh ra để làm gì và dùng ở đâu." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "Discuss has no Forward button. To pass a message and its files from one channel to a colleague or to another channel, you had to copy the text, download the files and send everything again — and the receiver did not know who wrote it first.",
                        vi: "Thảo luận không có nút Chuyển tiếp. Muốn đưa một tin kèm tệp từ kênh này sang đồng nghiệp hay kênh khác, anh chị phải chép chữ, tải tệp về rồi gửi lại — và người nhận không biết tin gốc của ai.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["Hover a message and press **Forward**.",
                             "Tick more messages of the same conversation if needed (up to 50).",
                             "Choose a colleague or a channel you are in, and press **Forward**.",
                             "The receiver sees **Forwarded from** the author, with the text and a copy of the files."],
                        vi: ["Rê chuột vào tin rồi bấm **Chuyển tiếp**.",
                             "Tích thêm các tin khác trong cùng cuộc trò chuyện nếu cần (tối đa 50).",
                             "Chọn một đồng nghiệp hoặc một kênh anh chị đang ở, rồi bấm **Chuyển tiếp**.",
                             "Người nhận thấy dòng **Chuyển tiếp từ** người viết, kèm nội dung và bản sao các tệp."],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: { en: ["Every user who works in Discuss"], vi: ["Mọi người dùng làm việc trong Thảo luận"] } },
                    { warn: {
                        en: "What the app does **not** do: it does not send emails to people outside, and you can only forward to colleagues who use Odoo and to channels you are a member of.",
                        vi: "Những gì ứng dụng **không** làm: không gửi thư ra ngoài; chỉ chuyển tiếp được cho đồng nghiệp có dùng Odoo và vào kênh mà anh chị là thành viên.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "use", icon: "share", roles: ["user"],
        title: { en: "Forward messages", vi: "Chuyển tiếp tin nhắn" },
        desc: { en: "From any channel or chat of Discuss.", vi: "Từ bất kỳ kênh hay cuộc trò chuyện nào của Thảo luận." },
        sections: [
            {
                id: "forward", icon: "send", title: { en: "Forward", vi: "Chuyển tiếp" },
                tasks: [
                    {
                        id: "forward_messages", title: { en: "Forward one or several messages", vi: "Chuyển tiếp một hoặc nhiều tin" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open the actions of the message", vi: "Mở các thao tác của tin" },
                                t: {
                                    en: "In Discuss, hover the message. Press **Forward** ((1)) — on some versions of Odoo it is in the **⋯** menu of the message.",
                                    vi: "Trong Thảo luận, rê chuột vào tin. Bấm **Chuyển tiếp** ((1)) — ở một số bản Odoo, nút nằm trong menu **⋯** của tin.",
                                },
                                img: "action",
                                legend: [
                                    { en: "**Forward**", vi: "**Chuyển tiếp**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Choose the messages and the receiver", vi: "Chọn tin và người nhận" },
                                t: {
                                    en: "The message you clicked is ticked already. Tick more messages if needed ((1)). Search and choose a colleague or a channel ((2)), then press **Forward** ((3)).",
                                    vi: "Tin anh chị vừa bấm đã được tích sẵn. Tích thêm tin nếu cần ((1)). Tìm và chọn một đồng nghiệp hoặc một kênh ((2)), rồi bấm **Chuyển tiếp** ((3)).",
                                },
                                img: "dialog",
                                legend: [
                                    { en: "The messages to forward", vi: "Các tin cần chuyển tiếp" },
                                    { en: "The colleague or channel", vi: "Đồng nghiệp hoặc kênh nhận" },
                                    { en: "**Forward**", vi: "**Chuyển tiếp**" },
                                ],
                                tip: {
                                    en: "Choose a colleague: a private chat with them is opened if you do not have one yet.",
                                    vi: "Chọn một đồng nghiệp: nếu chưa có cuộc trò chuyện riêng với người đó, Odoo tự mở.",
                                },
                            } },
                            { step: {
                                title: { en: "What the receiver sees", vi: "Người nhận thấy gì" },
                                t: {
                                    en: "Each message arrives with the line **Forwarded from** the author and the date ((1)), the text, and a copy of the files.",
                                    vi: "Mỗi tin đến kèm dòng **Chuyển tiếp từ** người viết và ngày giờ ((1)), nội dung và bản sao các tệp.",
                                },
                                img: "result",
                                legend: [
                                    { en: "**Forwarded from** …", vi: "**Chuyển tiếp từ** …" },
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
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Forward Discuss Messages** and press **Activate**. Nothing else to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Forward Discuss Messages** rồi bấm **Kích hoạt**. Không phải cài đặt gì thêm.",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [["Is the original message changed?", "No. A new message is posted in the other conversation; the original stays as it is."],
                             ["Are the files moved?", "No. The receiver gets a copy of each file."],
                             ["Can I forward to a channel I am not in?", "No. Only to channels you are a member of, and to colleagues who use Odoo."],
                             ["How many messages at once?", "Up to 50, from the same conversation."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo."]],
                        vi: [["Tin gốc có bị đổi không?", "Không. Một tin mới được đăng trong cuộc trò chuyện kia; tin gốc giữ nguyên."],
                             ["Tệp có bị chuyển đi không?", "Không. Người nhận được một bản sao của mỗi tệp."],
                             ["Có chuyển tiếp vào kênh mình không ở được không?", "Không. Chỉ vào kênh anh chị là thành viên, và cho đồng nghiệp có dùng Odoo."],
                             ["Mỗi lần được bao nhiêu tin?", "Tối đa 50 tin, trong cùng một cuộc trò chuyện."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của anh chị."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
