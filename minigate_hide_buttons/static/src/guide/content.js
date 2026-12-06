/** @odoo-module **/
// Hide Delete, Print and Export Buttons per User — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Hide Delete, Print and Export Buttons per User Guide", vi: "Hướng dẫn Ẩn nút Xoá, In, Xuất theo người dùng" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Hide Delete, Print and Export Buttons per User", vi: "Cách dùng Ẩn nút Xoá, In, Xuất theo người dùng" },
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
        desc: { en: "Why the app was made and what it hides.", vi: "Ứng dụng sinh ra để làm gì và ẩn những gì." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "In Odoo every employee sees **Export**, **Print** and **Delete**. In a few seconds anyone can download the whole customer list or price list to Excel and take it away, print documents, or delete a customer or an order by mistake.",
                        vi: "Trong Odoo, nhân viên nào cũng thấy **Xuất**, **In** và **Xoá**. Chỉ vài giây là ai cũng tải được cả danh sách khách hàng hay bảng giá ra Excel mang đi, in tài liệu, hoặc lỡ tay xoá một khách hàng, một đơn hàng.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "The administrator ticks, person by person, which buttons to hide. That person no longer sees them in any app: data stays in the company, documents are printed only by the right people, and nothing is deleted by mistake.",
                        vi: "Người quản trị tick chọn, cho từng người, những nút cần ẩn. Người đó không còn thấy các nút này ở mọi ứng dụng: dữ liệu ở lại trong công ty, tài liệu chỉ do đúng người in, không còn xoá nhầm.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Companies that want to keep their customer list and prices inside the company.",
                             "Sales and shop staff who only need to enter and read data.",
                             "New employees and trainees, while they learn.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Công ty muốn giữ danh sách khách hàng và bảng giá ở lại trong công ty.",
                             "Nhân viên bán hàng, cửa hàng chỉ cần nhập và xem dữ liệu.",
                             "Nhân viên mới, thực tập sinh trong thời gian học việc.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it hides the buttons on the screen only. For very sensitive data, also remove the rights themselves (see chapter 3, **Forbid it for real**). Right after the install nothing is hidden for anybody.",
                        vi: "Những gì ứng dụng **không** làm: ứng dụng chỉ ẩn nút trên màn hình. Với dữ liệu rất quan trọng, bỏ luôn quyền (xem chương 3, **Cấm hẳn**). Ngay sau khi cài, chưa ẩn gì với ai.",
                    } },
                    { tip: {
                        en: "A short video is listed in chapter 4, **Questions & help**.",
                        vi: "Video ngắn có ở chương 4, **Hỏi đáp & hỗ trợ**.",
                    } },
                ],
            },
            {
                id: "what", icon: "eye-off", title: { en: "What can be hidden", vi: "Ẩn được những gì" },
                blocks: [
                    { table: {
                        head: { en: ["Box on the user", "What the person no longer sees"], vi: ["Ô trên người dùng", "Người đó không còn thấy"] },
                        rows: {
                            en: [["**Hide the Delete button**", "**Delete** in the **Actions** menu of lists and forms, and in the menu of kanban cards"],
                                 ["**Hide the Print menu**", "The **Print** menu (documents to print) of lists and forms"],
                                 ["**Hide the Export menu**", "**Export** in the **Actions** menu, and the export item of the gear menu of lists"]],
                            vi: [["**Ẩn nút Xoá**", "**Xoá** trong menu **Tác vụ** của danh sách và biểu mẫu, và trong menu của thẻ kanban"],
                                 ["**Ẩn menu In**", "Menu **In** (các mẫu in) của danh sách và biểu mẫu"],
                                 ["**Ẩn menu Xuất**", "**Xuất** trong menu **Tác vụ**, và mục xuất trong menu bánh răng của danh sách"]],
                        },
                    } },
                    { p: {
                        en: "It works in every app: Contacts, Sales, CRM, Inventory, Invoicing and the others.",
                        vi: "Ứng dụng áp dụng cho mọi phân hệ: Liên hệ, Bán hàng, CRM, Kho, Hoá đơn và các phân hệ khác.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "eye", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì" },
        desc: { en: "The same list before and after the buttons are hidden.", vi: "Cùng một danh sách, trước và sau khi ẩn nút." },
        sections: [
            {
                id: "before_after", icon: "list", title: { en: "Before and after", vi: "Trước và sau" },
                blocks: [
                    { step: {
                        title: { en: "Before: all buttons are there", vi: "Trước: đủ các nút" },
                        t: {
                            en: "In a list (here **Contacts**, two lines ticked) the person sees the **Print** menu ((1)) and, in **Actions**, **Export** ((2)) and **Delete** ((3)).",
                            vi: "Trong một danh sách (ở đây là **Liên hệ**, đã tick hai dòng), người đó thấy menu **In** ((1)) và, trong **Tác vụ**, có **Xuất** ((2)) và **Xoá** ((3)).",
                        },
                        img: "before",
                        legend: [
                            { en: "The **Print** menu", vi: "Menu **In**" },
                            { en: "**Export**", vi: "**Xuất**" },
                            { en: "**Delete**", vi: "**Xoá**" },
                        ],
                    } },
                    { step: {
                        title: { en: "After: the buttons are gone", vi: "Sau: các nút đã ẩn" },
                        t: {
                            en: "After the administrator ticks the three boxes, the person reloads the page. Only **Actions** is left ((1)) and its menu ((2)) has no **Export** and no **Delete**. The same in forms and in the menu of kanban cards.",
                            vi: "Sau khi người quản trị tick ba ô, người đó tải lại trang. Chỉ còn **Tác vụ** ((1)) và menu của nó ((2)) không còn **Xuất**, không còn **Xoá**. Ở biểu mẫu và menu của thẻ kanban cũng vậy.",
                        },
                        img: "after",
                        legend: [
                            { en: "No **Print** menu any more, only **Actions**", vi: "Không còn menu **In**, chỉ còn **Tác vụ**" },
                            { en: "No **Export**, no **Delete**", vi: "Không còn **Xuất**, không còn **Xoá**" },
                        ],
                    } },
                    { tip: {
                        en: "Need a file or a printout? Ask the administrator or a colleague who has the buttons.",
                        vi: "Cần một tệp hay một bản in? Nhờ người quản trị hoặc đồng nghiệp còn các nút này.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "admin", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "Install the app, choose what to hide for each person, forbid it for real.", vi: "Cài ứng dụng, chọn nút cần ẩn cho từng người, cấm hẳn." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                tasks: [
                    {
                        id: "apps", title: { en: "Install from the Apps menu", vi: "Cài từ menu Ứng dụng" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Search and install", vi: "Tìm và cài" },
                                t: {
                                    en: "Open [[Apps]], remove the **Apps** filter, search for **Hide Delete** ((1)) and press **Activate** on the app ((2)).",
                                    vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Ẩn nút Xoá** ((1)) rồi bấm **Kích hoạt** trên thẻ ứng dụng ((2)).",
                                },
                                img: "apps",
                                legend: [
                                    { en: "Search for the app", vi: "Tìm ứng dụng" },
                                    { en: "The app: press **Activate** on it (once installed it shows **Learn More**)", vi: "Ứng dụng: bấm **Kích hoạt** trên thẻ này (cài xong thẻ hiện **Tìm hiểu thêm**)" },
                                ],
                            } },
                            { tip: {
                                en: "Right after the install nothing is hidden for anybody. You choose person by person.",
                                vi: "Ngay sau khi cài, chưa ẩn gì với ai. Anh chị chọn cho từng người.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "hide", icon: "user-lock", title: { en: "Hide buttons for a person", vi: "Ẩn nút cho một người" },
                tasks: [
                    {
                        id: "tick", title: { en: "Tick the boxes on the user", vi: "Tick ô trên người dùng" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the list of users", vi: "Mở danh sách người dùng" },
                                t: {
                                    en: "In [[Settings]], open the menu **Users & Companies** ((1)) and choose **Users** ((2)). Open the person.",
                                    vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** ((1)) rồi chọn **Người dùng** ((2)). Mở người cần ẩn nút.",
                                },
                                img: "menu_users",
                                legend: [
                                    { en: "**Users & Companies**", vi: "**Người dùng & Công ty**" },
                                    { en: "**Users**", vi: "**Người dùng**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Tick what to hide", vi: "Tick nút cần ẩn" },
                                t: {
                                    en: "Open the **Hidden Buttons** tab ((1)). Tick **Hide the Delete button** ((2)), **Hide the Print menu** ((3)) and/or **Hide the Export menu** ((4)). The change is saved by itself (or press the cloud icon at the top).",
                                    vi: "Mở thẻ **Ẩn nút** ((1)). Tick **Ẩn nút Xoá** ((2)), **Ẩn menu In** ((3)) và/hoặc **Ẩn menu Xuất** ((4)). Thay đổi tự lưu (hoặc bấm hình đám mây ở trên cùng).",
                                },
                                img: "user_tab",
                                legend: [
                                    { en: "The **Hidden Buttons** tab", vi: "Thẻ **Ẩn nút**" },
                                    { en: "**Hide the Delete button**", vi: "**Ẩn nút Xoá**" },
                                    { en: "**Hide the Print menu**", vi: "**Ẩn menu In**" },
                                    { en: "**Hide the Export menu**", vi: "**Ẩn menu Xuất**" },
                                ],
                            } },
                            { ok: {
                                en: "The buttons disappear the next time the person reloads the page (F5) or logs in again.",
                                vi: "Các nút biến mất lần tới người đó tải lại trang (F5) hoặc đăng nhập lại.",
                            } },
                        ],
                    },
                    {
                        id: "untick", title: { en: "Show the buttons again", vi: "Hiện lại các nút" }, roles: ["admin"],
                        blocks: [
                            { p: {
                                en: "Open the person again, tab **Hidden Buttons**, and untick the box. The buttons come back at the person's next page reload.",
                                vi: "Mở lại người đó, thẻ **Ẩn nút**, bỏ tick ô. Các nút hiện lại lần tới người đó tải lại trang.",
                            } },
                            { tip: {
                                en: "For a whole team at once: turn on developer mode, open [[Settings › Users & Companies › Groups]], open the group with the same name as the box (for example **Hide the Export menu**) and add the people.",
                                vi: "Cho cả một nhóm cùng lúc: bật chế độ nhà phát triển, mở [[Cài đặt › Người dùng & Công ty › Nhóm]], mở nhóm cùng tên với ô (ví dụ **Ẩn menu Xuất**) rồi thêm người vào.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "forbid", icon: "lock", title: { en: "Forbid it for real", vi: "Cấm hẳn" },
                blocks: [
                    { warn: {
                        en: "The app hides the buttons on the screen. Odoo itself still allows the action, for example through another app connected to Odoo.",
                        vi: "Ứng dụng ẩn nút trên màn hình. Bản thân Odoo vẫn cho phép việc đó, ví dụ qua một phần mềm khác kết nối vào Odoo.",
                    } },
                    { list: {
                        en: ["**Export**: turn on developer mode, open the person, tab **Access Rights**, and remove the export right (called «Access to export feature» in Odoo 17–18, «Export» in Odoo 19–20).",
                             "**Delete**: give the person a role without the delete right (ask the person who set up your Odoo).",
                             "Keep the boxes of this app ticked as well: the person then does not even see the buttons."],
                        vi: ["**Xuất**: bật chế độ nhà phát triển, mở người đó, thẻ **Quyền truy cập**, bỏ quyền xuất (tên là «Truy cập tính năng xuất» ở Odoo 17–18, «Xuất» ở Odoo 19–20).",
                             "**Xoá**: cho người đó một vai trò không có quyền xoá (nhờ người đã cài đặt Odoo cho công ty).",
                             "Vẫn giữ tick các ô của ứng dụng này: người đó không thấy cả nút."],
                    } },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này" },
                blocks: [
                    { step: {
                        title: { en: "Settings › Users & Companies › Guide", vi: "Cài đặt › Người dùng & Công ty › Hướng dẫn" },
                        t: {
                            en: "In [[Settings]], open the menu **Users & Companies** ((1)) and choose **Guide** ((2)).",
                            vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** ((1)) rồi chọn **Hướng dẫn** ((2)).",
                        },
                        img: "guide_menu",
                        legend: [
                            { en: "**Users & Companies**", vi: "**Người dùng & Công ty**" },
                            { en: "**Guide**", vi: "**Hướng dẫn**" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions, a short video, and how to contact MINIGATE.", vi: "Câu hỏi thường gặp, video ngắn, và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi" },
                blocks: [
                    { faq: {
                        en: [["I ticked the boxes but the person still sees the buttons", "The person must reload the page (F5) or log in again."],
                             ["I do not see the Hidden Buttons tab", "Open the person from Settings › Users & Companies › Users (not from My Preferences), with the administrator right."],
                             ["Can I hide the buttons for myself?", "Yes. Untick the box to get them back."],
                             ["The Print button of an invoice is still there", "Buttons that an app puts at the top of a form (for example Print or Send & Print on an invoice) are not hidden. Only the Print menu is."],
                             ["Does it change my data?", "No. It only adds three boxes on the user. Uninstalling the app shows all buttons again."]],
                        vi: [["Đã tick ô mà người đó vẫn thấy nút", "Người đó cần tải lại trang (F5) hoặc đăng nhập lại."],
                             ["Không thấy thẻ Ẩn nút", "Mở người đó từ Cài đặt › Người dùng & Công ty › Người dùng (không phải từ Tùy chọn của tôi), bằng tài khoản quản trị."],
                             ["Có ẩn nút cho chính mình được không?", "Được. Bỏ tick ô để hiện lại."],
                             ["Nút In trên hoá đơn vẫn còn", "Các nút mà phân hệ đặt ở đầu biểu mẫu (ví dụ In hay Gửi & In trên hoá đơn) không bị ẩn. Chỉ menu In bị ẩn."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Ứng dụng chỉ thêm ba ô trên người dùng. Gỡ ứng dụng thì mọi nút hiện lại."]],
                    } },
                ],
            },
            {
                id: "videos", icon: "video", title: { en: "Short video", vi: "Video ngắn" },
                blocks: [
                    { list: {
                        en: ["Hide Delete, Print and Export per user: why, how to install, how to tick the boxes (1 minute 40)"],
                        vi: ["Ẩn nút Xoá, In, Xuất theo người dùng: để làm gì, cách cài, cách tick ô (1 phút 40)"],
                    } },
                    { p: {
                        en: "Watch it on YouTube: **youtu.be/0kK35-DPvgw**, or on the app page in the Odoo Apps store.",
                        vi: "Xem trên YouTube: **youtu.be/0kK35-DPvgw**, hoặc trên trang của ứng dụng ở kho Odoo Apps.",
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
