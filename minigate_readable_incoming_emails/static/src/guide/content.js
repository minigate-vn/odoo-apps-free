/** @odoo-module **/
// Readable Incoming Emails — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Readable Incoming Emails Guide", vi: "Hướng dẫn Thư đến dễ đọc" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Readable Incoming Emails", vi: "Cách dùng Thư đến dễ đọc" },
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
                        en: "A customer writes to you from Outlook, Gmail or Apple Mail in **dark mode**: white text on a black page. Odoo keeps the white text but not the black page, so in the history below the form the email looks **empty**. You have to select the text with the mouse to read it, or you think the customer sent nothing.",
                        vi: "Khách viết thư cho bạn từ Outlook, Gmail hay Apple Mail ở **chế độ tối**: chữ trắng trên nền đen. Odoo giữ chữ trắng nhưng bỏ nền đen, nên trong lịch sử của phiếu thư trông như **trống trơn**. Bạn phải bôi đen bằng chuột mới đọc được, hoặc tưởng khách không viết gì.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "When a message is shown, the app compares each piece of text with the colour really behind it. Text that is almost invisible is shown in a **readable colour**: dark on a light screen, light on a dark screen. Colours you can read, such as red, blue or a grey signature, stay as they are.",
                        vi: "Khi một tin nhắn hiện ra, ứng dụng so từng đoạn chữ với màu nền thật phía sau. Chữ gần như vô hình được hiện bằng **màu dễ đọc**: chữ tối trên màn hình sáng, chữ sáng trên màn hình tối. Màu đọc được như đỏ, xanh hay chữ ký màu xám vẫn giữ nguyên.",
                    } },
                    { ok: {
                        en: "The stored email is **not changed**. Old emails are readable too, and if you switch the app off everything looks exactly as before.",
                        vi: "Thư đã lưu **không bị sửa**. Thư cũ cũng đọc được ngay, và nếu tắt ứng dụng thì mọi thứ trở lại y như trước.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { p: {
                        en: "Everyone who reads customer emails in Odoo: sales, customer service, accounting. Most useful when you receive many emails from abroad.",
                        vi: "Mọi người đọc thư khách trong Odoo: bán hàng, chăm sóc khách hàng, kế toán. Có ích nhất khi bạn nhận nhiều thư từ nước ngoài.",
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not change text you are typing, emails you send, printed reports or the description fields of a form. Text over a picture and text hidden on purpose (tiny 1-pixel text in newsletters) are left alone.",
                        vi: "Những gì ứng dụng **không** làm: không đổi chữ bạn đang gõ, thư bạn gửi đi, báo cáo in hay ô mô tả của phiếu. Chữ nằm trên ảnh và chữ cố ý giấu (chữ cỡ 1 điểm ảnh trong bản tin) được để nguyên.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "users", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì" },
        desc: { en: "An email that looked empty, now readable.", vi: "Thư trông như trống, nay đọc được." },
        sections: [
            {
                id: "read", icon: "mail-open", title: { en: "Read a dark-mode email", vi: "Đọc thư viết ở chế độ tối" },
                tasks: [
                    {
                        id: "before", title: { en: "Without the app", vi: "Khi chưa có ứng dụng" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The email looks empty", vi: "Thư trông như trống" },
                                t: {
                                    en: "Open the customer, here **Sunrise Furniture Co.**, and look at the history below the form. In the email ((1)) only the red line can be read: the white text can hardly be seen on the light page.",
                                    vi: "Mở khách hàng, ở đây là **Sunrise Furniture Co.**, và nhìn phần lịch sử phía dưới. Trong thư ((1)) chỉ đọc được dòng chữ đỏ: chữ trắng gần như không thấy trên nền sáng.",
                                },
                                img: "before",
                                legend: [
                                    { en: "An email with white text: almost nothing to read", vi: "Thư chữ trắng: gần như không đọc được" },
                                ],
                            } },
                        ],
                    },
                    {
                        id: "after", title: { en: "With the app", vi: "Khi có ứng dụng" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The same email, readable", vi: "Cùng thư đó, đọc được" },
                                t: {
                                    en: "Open the same customer. The text of the email ((1)) is now shown in dark text. The red line ((2)) keeps its colour because it was readable already. You do not need to click anything.",
                                    vi: "Mở lại khách hàng đó. Chữ trong thư ((1)) giờ hiện màu tối. Dòng chữ đỏ ((2)) giữ màu vì vốn đã đọc được. Bạn không cần bấm gì cả.",
                                },
                                img: "after",
                                legend: [
                                    { en: "The text is readable", vi: "Chữ đã đọc được" },
                                    { en: "Readable colours are kept", vi: "Màu đọc được giữ nguyên" },
                                ],
                            } },
                            { tip: {
                                en: "The same happens in **Discuss** and in chat windows. If you use Odoo with a dark screen, dark text that you could not read is shown light.",
                                vi: "**Thảo luận** và cửa sổ chat cũng vậy. Nếu bạn dùng Odoo nền tối, chữ tối không đọc được sẽ hiện sáng.",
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
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Readable Incoming Emails** and press **Activate**. It works as soon as users reload their page. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Readable Incoming Emails** rồi bấm **Kích hoạt**. Ứng dụng chạy ngay khi mọi người tải lại trang. Không cần cài đặt gì thêm.",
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
                                    en: "Open [[Settings]] and scroll to **Readable Incoming Emails**. Untick **Make faint email text readable** ((1)) to show emails with their original colours for everybody.",
                                    vi: "Mở [[Cài đặt]] và kéo tới **Thư đến dễ đọc**. Bỏ tick **Làm rõ chữ mờ trong thư** ((1)) để mọi người thấy thư với màu gốc.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "**Make faint email text readable**", vi: "**Làm rõ chữ mờ trong thư**" },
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
                        en: [["Does it change the emails I received?", "No. Only what is shown on the screen changes. The email stored in Odoo stays exactly as it arrived, and switching the app off shows the original colours again."],
                             ["Which text is changed?", "Text whose colour is almost the same as the colour behind it (contrast below 2 to 1). Very light grey such as #bbbbbb on white is changed; the usual grey of signatures (#999999) is kept."],
                             ["Some text is still hard to read.", "Text over a picture is not changed, because the app cannot measure the picture. Description fields of a form and printed reports are not changed either."],
                             ["A newsletter now shows a strange line at the top.", "Some newsletters hide a short summary line in white text. Odoo already removed most of the hiding; the app shows it like the rest of the text. Tiny 1-pixel text stays hidden."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo, in the browser."]],
                        vi: [["Ứng dụng có sửa thư tôi đã nhận không?", "Không. Chỉ đổi cách hiện trên màn hình. Thư lưu trong Odoo giữ nguyên như lúc nhận, và tắt ứng dụng là thấy lại màu gốc."],
                             ["Chữ nào bị đổi màu?", "Chữ có màu gần giống màu nền phía sau (tương phản dưới 2:1). Xám rất nhạt như #bbbbbb trên nền trắng bị đổi; màu xám thường dùng cho chữ ký (#999999) được giữ."],
                             ["Vài chỗ vẫn khó đọc.", "Chữ nằm trên ảnh không được đổi vì ứng dụng không đo được ảnh. Ô mô tả của phiếu và báo cáo in cũng không đổi."],
                             ["Một bản tin giờ hiện thêm một dòng lạ ở đầu.", "Vài bản tin giấu một dòng tóm tắt bằng chữ trắng. Odoo vốn đã bỏ gần hết cách giấu đó; ứng dụng hiện dòng này như chữ thường. Chữ cỡ 1 điểm ảnh vẫn được giấu."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn, trong trình duyệt."]],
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
