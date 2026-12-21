/** @odoo-module **/
// Access Error Fix Pack — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Access Error Fix Pack Guide", vi: "Hướng dẫn Gói sửa lỗi quyền" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Access Error Fix Pack", vi: "Cách dùng Gói sửa lỗi quyền" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from [[Settings › Users & Companies › Access Errors Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở [[Thiết lập › Người dùng & Công ty › Hướng dẫn lỗi quyền]].",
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
        id: "start", icon: "flag", roles: ["admin"],
        title: { en: "Getting started", vi: "Bắt đầu" },
        desc: { en: "Why the app was made and what it changes.", vi: "Ứng dụng sinh ra để làm gì và thay đổi những gì." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "Your company has several companies in Odoo, or salespeople who see only their own documents. Someone opens their OWN document and Odoo stops the whole screen with **Access Error**: “you don't have access to Contact” or “… to Lead”. They cannot go on and must call the administrator.",
                        vi: "Công ty anh chị có nhiều công ty trong Odoo, hoặc nhân viên bán hàng chỉ xem tài liệu của mình. Một người mở phiếu CỦA MÌNH mà Odoo chặn cả màn hình bằng hộp **Lỗi truy cập**: «bạn không có quyền truy cập Liên hệ» hay «… Cơ hội». Họ không làm tiếp được và phải gọi người quản trị.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["**Analytic account names** (Odoo 17–20): the name is shown without a customer the person may not see — no more error in expenses, invoices and analytic distribution.",
                             "**Chatter with a customer reply** (Odoo 19–20): the document opens even when a customer of another company replied by email; that customer is just not proposed as a recipient.",
                             "**Confirm a quotation linked to a colleague's opportunity** (Odoo 18–20, with Sales and CRM): the order is confirmed and the revenue of the opportunity is updated."],
                        vi: ["**Tên tài khoản phân tích** (Odoo 17–20): tên hiện không kèm khách mà người đó không được xem — hết lỗi ở chi phí, hoá đơn, phân bổ phân tích.",
                             "**Lịch sử có thư khách trả lời** (Odoo 19–20): phiếu mở được dù khách của công ty khác trả lời bằng thư; khách đó chỉ không được gợi ý làm người nhận.",
                             "**Xác nhận báo giá gắn cơ hội của đồng nghiệp** (Odoo 18–20, có Bán hàng và CRM): đơn được xác nhận, doanh thu dự kiến của cơ hội vẫn cập nhật."],
                    } },
                    { ok: {
                        en: "Nobody gets more rights. A customer or an opportunity the person could not see before stays hidden.",
                        vi: "Không ai được thêm quyền. Khách hay cơ hội trước đây người đó không được xem thì vẫn bị giấu.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Administrators of an Odoo with several companies", "Companies whose salespeople see only their own documents"],
                        vi: ["Người quản trị Odoo có nhiều công ty", "Công ty có nhân viên bán hàng chỉ xem tài liệu của mình"],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not fix every access error of Odoo, only these three, and it does not change who may see what.",
                        vi: "Những gì ứng dụng **không** làm: không sửa mọi lỗi quyền của Odoo, chỉ ba lỗi này, và không đổi ai được xem gì.",
                    } },
                ],
            },
            {
                id: "install", icon: "download", title: { en: "Install", vi: "Cài đặt" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Access Error Fix Pack** and press **Activate**. When Sales and CRM are installed, the part **Access Error Fix Pack - Sales & CRM** is added by itself. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Access Error Fix Pack** rồi bấm **Kích hoạt**. Khi có Bán hàng và CRM, phần **Access Error Fix Pack - Sales & CRM** tự cài theo. Không phải cài đặt gì thêm.",
                    } },
                    { table: {
                        head: { en: ["Fix", "Odoo 17", "Odoo 18", "Odoo 19", "Odoo 20"], vi: ["Lỗi được sửa", "Odoo 17", "Odoo 18", "Odoo 19", "Odoo 20"] },
                        rows: {
                            en: [["Analytic account names", "yes", "yes", "yes", "yes"],
                                 ["Chatter with a customer reply", "no error in Odoo", "no error in Odoo", "yes", "yes"],
                                 ["Confirm a quotation", "no error in Odoo", "yes", "yes", "yes"]],
                            vi: [["Tên tài khoản phân tích", "có", "có", "có", "có"],
                                 ["Lịch sử có thư khách trả lời", "Odoo không lỗi", "Odoo không lỗi", "có", "có"],
                                 ["Xác nhận báo giá", "Odoo không lỗi", "có", "có", "có"]],
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "fixes", icon: "shield-user", roles: ["user"],
        title: { en: "What your team sees now", vi: "Nhân viên thấy gì bây giờ" },
        desc: { en: "The three screens that do not stop any more.", vi: "Ba màn hình không còn bị chặn." },
        sections: [
            {
                id: "analytic", icon: "chart-pie", title: { en: "Analytic account names", vi: "Tên tài khoản phân tích" },
                blocks: [
                    { step: {
                        title: { en: "Open an analytic account", vi: "Mở một tài khoản phân tích" },
                        t: {
                            en: "A person of company A opens an analytic account linked to a customer of company B, or a screen that shows it (expense, invoice). The name is shown without that customer ((1)) and the screen works. The **Customer** box ((2)) is filled by Odoo itself, as in standard Odoo.",
                            vi: "Một người của công ty A mở tài khoản phân tích gắn khách của công ty B, hoặc màn hình có tài khoản đó (chi phí, hoá đơn). Tên hiện không kèm khách đó ((1)) và màn hình làm việc bình thường. Ô **Khách hàng** ((2)) do Odoo tự điền, như Odoo gốc.",
                        },
                        img: "analytic",
                        legend: [
                            { en: "Name without the hidden customer", vi: "Tên không kèm khách bị giấu" },
                            { en: "**Customer** — as in standard Odoo", vi: "**Khách hàng** — như Odoo gốc" },
                        ],
                        tip: {
                            en: "People who may see the customer still see the full name, for example “[WEB] Website rebuild - Bella Nguyen”.",
                            vi: "Người được xem khách đó vẫn thấy tên đầy đủ, ví dụ «[WEB] Website rebuild - Bella Nguyen».",
                        },
                    } },
                ],
            },
            {
                id: "chatter", icon: "mail", title: { en: "Chatter with a customer reply", vi: "Lịch sử có thư khách trả lời" },
                blocks: [
                    { step: {
                        title: { en: "Open the document", vi: "Mở phiếu" },
                        t: {
                            en: "A customer of another company replied by email ((1)). The document opens, and **Send message** works ((2)). That customer is not proposed as a recipient.",
                            vi: "Một khách của công ty khác đã trả lời bằng thư ((1)). Phiếu mở được, và **Gửi tin** dùng bình thường ((2)). Khách đó không được gợi ý làm người nhận.",
                        },
                        img: "chatter",
                        legend: [
                            { en: "The reply of the customer", vi: "Thư trả lời của khách" },
                            { en: "**Send message** — no hidden customer in **To**", vi: "**Gửi tin** — không có khách bị giấu ở ô **Đến**" },
                        ],
                        tip: {
                            en: "To answer that customer anyway, ask a colleague who may see the customer, or type the address yourself.",
                            vi: "Muốn trả lời khách đó, nhờ đồng nghiệp được xem khách, hoặc tự gõ địa chỉ thư.",
                        },
                    } },
                ],
            },
            {
                id: "quotation", icon: "receipt", title: { en: "Confirm a quotation", vi: "Xác nhận báo giá" },
                blocks: [
                    { step: {
                        title: { en: "Press Confirm", vi: "Bấm Xác nhận" },
                        t: {
                            en: "A salesperson opens their own quotation that is linked to a colleague's opportunity and presses **Confirm**. The quotation becomes a **Sales Order** ((1)).",
                            vi: "Nhân viên bán hàng mở báo giá của mình có gắn cơ hội của đồng nghiệp và bấm **Xác nhận**. Báo giá thành **Đơn bán hàng** ((1)).",
                        },
                        img: "quotation",
                        legend: [
                            { en: "**Sales Order**", vi: "**Đơn bán hàng**" },
                        ],
                        tip: {
                            en: "The revenue of the colleague's opportunity is updated as usual. It is only updated when the opportunity is of the same customer and company as the order.",
                            vi: "Doanh thu dự kiến của cơ hội đồng nghiệp vẫn cập nhật như thường. Chỉ cập nhật khi cơ hội cùng khách và cùng công ty với đơn.",
                        },
                    } },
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
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [["Does anybody get more rights?", "No. What a person could not see before stays hidden: the customer of another company, the opportunity of a colleague."],
                             ["Why do I still see the customer in the **Customer** box?", "That box is filled by Odoo itself, as in standard Odoo. The app only changes the name of the analytic account, which caused the error."],
                             ["Is there something to set up?", "No. Install it and the three screens work."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo."]],
                        vi: [["Có ai được thêm quyền không?", "Không. Cái gì trước đây người đó không được xem thì vẫn bị giấu: khách của công ty khác, cơ hội của đồng nghiệp."],
                             ["Sao vẫn thấy tên khách ở ô **Khách hàng**?", "Ô đó do Odoo tự điền, như Odoo gốc. Ứng dụng chỉ đổi tên tài khoản phân tích — chỗ gây lỗi."],
                             ["Có phải cài đặt gì không?", "Không. Cài vào là ba màn hình chạy được."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của anh chị."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
