/** @odoo-module **/
// Date Format with Year — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Date Format with Year Guide", vi: "Hướng dẫn Ngày luôn có năm" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Date Format with Year", vi: "Cách dùng Ngày luôn có năm" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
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
        desc: { en: "Why the app was made and what it does.", vi: "Ứng dụng sinh ra để làm gì và làm những gì." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "You open a list of invoices or contracts and one column says **Dec 9**. Is that this year or last year? Is the invoice overdue? Nothing on the screen tells you, so you open each form to find out. The history of a record has the same problem: «Dec 7, 2:30 PM» with no year.",
                        vi: "Bạn mở danh sách hoá đơn hay hợp đồng và một cột ghi **9 thg 12**. Năm nay hay năm ngoái? Hoá đơn đã quá hạn chưa? Trên màn hình không có gì cho biết, nên bạn phải mở từng phiếu ra xem. Lịch sử trao đổi của một phiếu cũng vậy: «7 thg 12, 14:30» mà không có năm.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "Every date shows **day, month and year** in the format of your own language, for example **09/12/2026**. Nothing else changes: the same lists, the same forms, the same colours.",
                        vi: "Mọi ngày đều hiện **đủ ngày, tháng, năm** theo kiểu của ngôn ngữ bạn đang dùng, ví dụ **09/12/2026**. Không có gì khác thay đổi: cùng danh sách, cùng phiếu, cùng màu sắc.",
                    } },
                    { h: { en: "Where you see it", vi: "Bạn thấy ở đâu" } },
                    { list: {
                        en: ["Date and date-time columns in lists, forms and cards (Odoo 19 and 20; earlier versions already show the year there).",
                             "The time of each message in the history of a form and in the discussion windows (Odoo 18, 19 and 20).",
                             "The text that appears when you hold the mouse over a message (Odoo 17 to 20)."],
                        vi: ["Cột ngày và cột ngày giờ trong danh sách, phiếu và thẻ (Odoo 19 và 20; các bản cũ hơn vốn đã có năm ở đó).",
                             "Giờ của từng tin nhắn trong lịch sử của phiếu và trong cửa sổ thảo luận (Odoo 18, 19 và 20).",
                             "Dòng chữ hiện ra khi rê chuột lên một tin nhắn (Odoo 17 đến 20)."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not change how dates are stored or exported, and charts, pivot tables and the calendar keep their own date labels.",
                        vi: "Những gì ứng dụng **không** làm: không đổi cách lưu hay xuất ngày, và biểu đồ, bảng pivot, lịch vẫn giữ cách ghi ngày riêng của chúng.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "users", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì" },
        desc: { en: "Where the year now appears.", vi: "Chỗ nào bây giờ có năm." },
        sections: [
            {
                id: "dates", icon: "calendar-days", title: { en: "Dates with the year", vi: "Ngày có năm" },
                tasks: [
                    {
                        id: "list", title: { en: "Read the date in a list", vi: "Đọc ngày trong danh sách" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open any list", vi: "Mở một danh sách bất kỳ" },
                                t: {
                                    en: "Open any list that has a date column, for example your tasks or invoices; here [[Settings]] › **Technical** › **Scheduled Actions**. The date ((1)) shows the whole date, **day/month/year**, in the format of your language.",
                                    vi: "Mở một danh sách có cột ngày, ví dụ danh sách công việc hay hoá đơn của bạn; ở đây là [[Cài đặt]] › **Kỹ thuật** › **Hành động theo lịch**. Ngày ((1)) hiện đủ ngày, **ngày/tháng/năm**, theo kiểu của ngôn ngữ bạn dùng.",
                                },
                                img: "list",
                                legend: [
                                    { en: "The date with the year", vi: "Ngày có năm" },
                                ],
                            } },
                            { tip: {
                                en: "The order of day and month follows your language: Vietnamese and British English write 09/12/2026, American English writes 12/09/2026.",
                                vi: "Thứ tự ngày và tháng theo ngôn ngữ của bạn: tiếng Việt và tiếng Anh-Anh viết 09/12/2026, tiếng Anh-Mỹ viết 12/09/2026.",
                            } },
                        ],
                    },
                    {
                        id: "message", title: { en: "Read the date of a message", vi: "Đọc ngày của một tin nhắn" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open the history of a form", vi: "Mở lịch sử của một phiếu" },
                                t: {
                                    en: "Open a form, for example a customer, and look at its history below the form. Messages older than yesterday show the full date and time ((1)). Messages from today and yesterday keep «Today at…» and «Yesterday at…».",
                                    vi: "Mở một phiếu, ví dụ một khách hàng, và nhìn phần lịch sử phía dưới. Tin nhắn cũ hơn hôm qua hiện đủ ngày và giờ ((1)). Tin nhắn hôm nay và hôm qua vẫn ghi «Hôm nay lúc…» và «Hôm qua lúc…».",
                                },
                                img: "message",
                                legend: [
                                    { en: "The date and time of the message, with the year", vi: "Ngày và giờ của tin nhắn, có năm" },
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
        id: "admin", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "Install, and switch it off if you wish.", vi: "Cài đặt, và tắt đi nếu muốn." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Date Format with Year** and press **Activate**. It works as soon as users reload their page. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Ngày luôn có năm** rồi bấm **Kích hoạt**. Ứng dụng chạy ngay khi mọi người tải lại trang. Không cần cài đặt gì thêm.",
                    } },
                ],
            },
            {
                id: "settings", icon: "sliders-horizontal", title: { en: "Switch it off", vi: "Tắt ứng dụng" },
                tasks: [
                    {
                        id: "opts", title: { en: "Open the setting", vi: "Mở cài đặt" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Find the option", vi: "Tìm lựa chọn" },
                                t: {
                                    en: "Open [[Settings]] and scroll to **Date Format with Year**. Untick **Always show the year in dates** ((1)) to go back to Odoo's short dates for everybody.",
                                    vi: "Mở [[Cài đặt]] và kéo tới **Ngày luôn có năm**. Bỏ tick **Luôn hiện năm trong ngày** ((1)) để quay về kiểu ngày rút gọn của Odoo cho mọi người.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "**Always show the year in dates**", vi: "**Luôn hiện năm trong ngày**" },
                                ],
                            } },
                            { ok: {
                                en: "Press **Save** in Settings. People see the change after they reload the page (F5).",
                                vi: "Bấm **Lưu** trong Cài đặt. Mọi người thấy thay đổi sau khi tải lại trang (F5).",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này" },
                blocks: [
                    { p: {
                        en: "In [[Settings]], open the menu **Users & Companies** and choose **Guide**.",
                        vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** rồi chọn **Hướng dẫn**.",
                    } },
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
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi" },
                blocks: [
                    { faq: {
                        en: [["Can I choose another date format, like 2026-12-09?", "No. The app uses the date format of each person's language, the same one you set in Settings › Translations › Languages. It only makes sure the year is shown."],
                             ["Some screens still show short dates.", "Charts, pivot tables, the calendar and some Enterprise screens use their own date labels; the app does not change them."],
                             ["Odoo 17 and 18 already show the year in lists. What changes there?", "Only the time of messages (Odoo 18) and the hover text of a message (Odoo 17 and 18). Lists are not touched there."],
                             ["Does it change my data?", "No. It changes only what is shown on the screen. Nothing is saved anywhere, and exports are unchanged."],
                             ["Does it need internet?", "No. Everything runs on your own Odoo."]],
                        vi: [["Tôi muốn kiểu ngày khác, như 2026-12-09, được không?", "Không. Ứng dụng dùng kiểu ngày của ngôn ngữ mỗi người, đúng cái bạn đặt ở Cài đặt › Dịch thuật › Ngôn ngữ. Ứng dụng chỉ bảo đảm có hiện năm."],
                             ["Vài màn hình vẫn hiện ngày rút gọn.", "Biểu đồ, bảng pivot, lịch và một số màn hình Enterprise có cách ghi ngày riêng; ứng dụng không đổi những chỗ đó."],
                             ["Odoo 17 và 18 vốn đã có năm ở danh sách. Vậy ở đó đổi gì?", "Chỉ giờ của tin nhắn (Odoo 18) và dòng chữ khi rê chuột lên tin nhắn (Odoo 17 và 18). Danh sách không bị đụng tới."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Chỉ đổi cách hiện trên màn hình. Không lưu gì ở đâu cả, và việc xuất file không đổi."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
