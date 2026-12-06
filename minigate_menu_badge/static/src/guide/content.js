/** @odoo-module **/
// Menu Badges — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Menu Badges Guide", vi: "Hướng dẫn Số việc mới trên menu" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Menu Badges", vi: "Cách dùng Số việc mới trên menu" },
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
        desc: { en: "Why the app was made and how to read the numbers.", vi: "Ứng dụng sinh ra để làm gì và cách đọc các con số." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "In the morning you open Odoo and cannot tell which app has work waiting for you. You click through Invoicing, Project, CRM… one by one. Overdue activities, late tasks and bills past their due date are missed because they sit deep inside each app.",
                        vi: "Sáng mở Odoo, không biết ứng dụng nào có việc đang chờ mình: phải mở lần lượt Kế toán, Dự án, CRM… để dò. Hoạt động quá hạn, nhiệm vụ trễ hạn, hoá đơn quá hạn bị sót vì nằm sâu trong từng ứng dụng.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "Every app shows a number: how many things are waiting for **you**. Click the number to see each kind, for example «3 overdue activities on 2 record(s)». Click a line and Odoo opens exactly those items, not the whole list.",
                        vi: "Mỗi ứng dụng hiện một con số: bao nhiêu việc đang chờ **chính anh chị**. Bấm vào số để xem từng loại, ví dụ «3 hoạt động quá hạn trên 2 phiếu». Bấm một dòng, Odoo mở đúng các phiếu đó, không phải cả danh sách.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Everyone who uses Odoo every day.",
                             "Most useful for managers, team leads and accountants, who get work from many apps.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Mọi người dùng Odoo hằng ngày.",
                             "Có ích nhất cho giám đốc, trưởng nhóm, kế toán — người nhận việc từ nhiều ứng dụng.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it sends no e-mail or phone notification, it does not count other people's work, and it changes no data. It only counts and shows.",
                        vi: "Những gì ứng dụng **không** làm: không gửi thư hay thông báo ra điện thoại, không đếm việc của người khác, không sửa dữ liệu. Ứng dụng chỉ đếm và hiện số.",
                    } },
                ],
            },
            {
                id: "read", icon: "eye", title: { en: "Read the numbers", vi: "Đọc các con số" },
                blocks: [
                    { step: {
                        title: { en: "A number on each app", vi: "Số trên mỗi ứng dụng" },
                        t: {
                            en: "Open the app menu. An app with work for you shows a number ((1)). **Red** means something is overdue or needs action now; **orange** means due today or new.",
                            vi: "Mở danh sách ứng dụng. Ứng dụng có việc của anh chị hiện một con số ((1)). **Đỏ**: có việc quá hạn hoặc cần làm ngay; **cam**: đến hạn hôm nay hoặc mới.",
                        },
                        img: "home_badges",
                        legend: [
                            { en: "The number of things waiting for you in this app", vi: "Số việc đang chờ anh chị trong ứng dụng này" },
                        ],
                    } },
                    { table: {
                        head: { en: ["App", "What is counted"], vi: ["Ứng dụng", "Đếm gì"] },
                        rows: {
                            en: [["Every app", "Your activities that are overdue or due today"],
                                 ["Discuss", "Unread notifications and unread messages"],
                                 ["Calendar", "Your meetings still to come today"],
                                 ["To-do", "Your to-dos that are not done"],
                                 ["Project", "Your tasks due today or late (not in a folded stage such as Done)"],
                                 ["CRM", "Leads and opportunities that have no salesperson"],
                                 ["Invoicing", "Customer invoices and vendor bills past their due date"],
                                 ["Time Off", "Requests waiting for approval (time off officers)"]],
                            vi: [["Mọi ứng dụng", "Hoạt động của anh chị quá hạn hoặc đến hạn hôm nay"],
                                 ["Thảo luận", "Thông báo và tin nhắn chưa đọc"],
                                 ["Lịch", "Cuộc hẹn của anh chị còn lại trong hôm nay"],
                                 ["Việc cần làm", "Việc cần làm của anh chị chưa xong"],
                                 ["Dự án", "Nhiệm vụ của anh chị đến hạn hôm nay hoặc trễ hạn (không tính cột gập như Xong)"],
                                 ["CRM", "Tiềm năng, cơ hội chưa có nhân viên phụ trách"],
                                 ["Hoá đơn", "Hoá đơn bán, hoá đơn mua quá hạn thanh toán"],
                                 ["Nghỉ phép", "Đơn nghỉ chờ duyệt (người duyệt nghỉ phép)"]],
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "mouse-pointer-click", roles: ["all"],
        title: { en: "Every day", vi: "Dùng hằng ngày" },
        desc: { en: "See what is new and open exactly those items.", vi: "Xem có gì mới và mở đúng các phiếu đó." },
        sections: [
            {
                id: "home", icon: "layout-grid", title: { en: "From the app menu", vi: "Từ danh sách ứng dụng" },
                tasks: [
                    {
                        id: "popup", title: { en: "See what is new in an app", vi: "Xem có gì mới trong một ứng dụng" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Click the number", vi: "Bấm vào con số" },
                                t: {
                                    en: "Click the number on an app. A window **What's new in …** lists each kind of work ((1)) with how many and where it is in the menus. Press **Open** ((2)) on a line.",
                                    vi: "Bấm vào con số trên một ứng dụng. Cửa sổ **Có gì mới ở …** liệt kê từng loại việc ((1)), bao nhiêu và nằm ở menu nào. Bấm **Mở** ((2)) trên một dòng.",
                                },
                                img: "popup",
                                legend: [
                                    { en: "One kind of work: how many, on how many items, in which menu", vi: "Một loại việc: bao nhiêu, trên bao nhiêu phiếu, ở menu nào" },
                                    { en: "**Open**: show exactly these items", vi: "**Mở**: hiện đúng các phiếu này" },
                                ],
                            } },
                            { step: {
                                title: { en: "Exactly the items that were counted", vi: "Đúng các phiếu đã đếm" },
                                t: {
                                    en: "Odoo opens a list with only those items ((1)). The title says what the list is. Open one and do the work as usual.",
                                    vi: "Odoo mở danh sách chỉ gồm các phiếu đó ((1)). Tiêu đề nói rõ danh sách này là gì. Mở phiếu và làm việc như bình thường.",
                                },
                                img: "filtered_list",
                                legend: [
                                    { en: "Only the items behind the number", vi: "Chỉ các phiếu nằm sau con số" },
                                ],
                            } },
                        ],
                    },
                ],
            },
            {
                id: "inapp", icon: "bell-ring", title: { en: "Inside an app", vi: "Trong một ứng dụng" },
                tasks: [
                    {
                        id: "submenu", title: { en: "Red number on a menu", vi: "Số đỏ trên menu" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "The menu that holds the work", vi: "Menu chứa việc" },
                                t: {
                                    en: "Inside the app, the menu that holds the work shows a red number ((1)). Click the **number** to open exactly those items. Click the menu **name** to open the menu as usual.",
                                    vi: "Trong ứng dụng, menu chứa việc hiện số đỏ ((1)). Bấm vào **con số** để mở đúng các phiếu đó. Bấm vào **tên menu** thì menu mở như bình thường.",
                                },
                                img: "in_app",
                                legend: [
                                    { en: "Red number on the menu: click it", vi: "Số đỏ trên menu: bấm vào đây" },
                                ],
                            } },
                            { step: {
                                title: { en: "The bell in the top bar", vi: "Nút chuông trên thanh trên cùng" },
                                t: {
                                    en: "While the app is open, the bell ((1)) shows the same number. Click it to see the same window **What's new in …**.",
                                    vi: "Khi đang ở trong ứng dụng, nút chuông ((1)) hiện cùng con số. Bấm vào để xem cùng cửa sổ **Có gì mới ở …**.",
                                },
                                img: "bell",
                                legend: [
                                    { en: "The bell with the number of this app", vi: "Nút chuông với số của ứng dụng này" },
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
        desc: { en: "Install the app, choose what is counted.", vi: "Cài ứng dụng, chọn đếm những gì." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { step: {
                        title: { en: "Search and install", vi: "Tìm và cài" },
                        t: {
                            en: "Open [[Apps]], remove the **Apps** filter, search for **Menu Badges** ((1)) and press **Activate** ((2)). The numbers appear for every user after the page reloads.",
                            vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Menu Badges** ((1)) rồi bấm **Kích hoạt** ((2)). Trang tải lại là mọi người dùng thấy số.",
                        },
                        img: "apps",
                        legend: [
                            { en: "Search for the app", vi: "Tìm ứng dụng" },
                            { en: "Press **Activate**", vi: "Bấm **Kích hoạt**" },
                        ],
                    } },
                    { tip: {
                        en: "If your database has the OCA app **web_responsive**, a small bridge module installs by itself so the numbers sit on the corner of each app icon. Without web_responsive, the numbers show in the standard app menu.",
                        vi: "Nếu Odoo của anh chị có ứng dụng OCA **web_responsive**, một module cầu nối nhỏ tự cài theo để số nằm ở góc mỗi biểu tượng ứng dụng. Không có web_responsive thì số hiện ở danh sách ứng dụng chuẩn.",
                    } },
                ],
            },
            {
                id: "choose", icon: "sliders-horizontal", title: { en: "Choose what is counted", vi: "Chọn đếm những gì" },
                blocks: [
                    { step: {
                        title: { en: "Settings › Menu Badges", vi: "Cài đặt › Menu Badges" },
                        t: {
                            en: "In [[Settings]], open **Menu Badges** ((1)). Untick what you do not want to count ((2)), choose how often the numbers refresh ((3)) and press **Save**.",
                            vi: "Trong [[Cài đặt]], mở **Menu Badges** ((1)). Bỏ chọn những gì không muốn đếm ((2)), chọn bao nhiêu phút tải lại số ((3)) rồi bấm **Lưu**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "**Menu Badges** in Settings", vi: "**Menu Badges** trong Cài đặt" },
                            { en: "One switch per kind of work", vi: "Mỗi loại việc một ô chọn" },
                            { en: "Refresh every … minutes", vi: "Tải lại sau … phút" },
                        ],
                    } },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này" },
                blocks: [
                    { p: {
                        en: "Everyone: press **Guide** at the bottom of the window **What's new in …**. Administrators: [[Settings › Menu Badges Guide]].",
                        vi: "Mọi người: bấm **Hướng dẫn** ở cuối cửa sổ **Có gì mới ở …**. Quản trị: [[Cài đặt › Hướng dẫn Menu Badges]].",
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
                        en: [["Why is the number different from the clock icon of Odoo?", "The clock of Odoo counts all your activities, also the ones due later. Menu Badges counts only overdue and today, and adds other kinds of work (late tasks, bills past due…), app by app."],
                             ["A task is finished but still counted", "Move it to a folded stage such as Done, or mark it done. Tasks in a folded stage are not counted."],
                             ["I do not see any number", "You only see numbers for apps you can open, and only for your own work. Reload the page; the numbers also refresh every few minutes."],
                             ["Does it change my data or send anything?", "No. It only counts. Nothing is saved and nothing leaves your Odoo."]],
                        vi: [["Vì sao số khác với biểu tượng đồng hồ của Odoo?", "Đồng hồ của Odoo đếm mọi hoạt động, cả việc chưa tới hạn. Menu Badges chỉ đếm quá hạn và hôm nay, và đếm thêm loại việc khác (nhiệm vụ trễ, hoá đơn quá hạn…), theo từng ứng dụng."],
                             ["Việc đã xong mà vẫn được đếm", "Kéo việc sang cột gập như Xong, hoặc đánh dấu hoàn thành. Việc ở cột gập không được đếm."],
                             ["Không thấy số nào", "Anh chị chỉ thấy số ở ứng dụng mình mở được, và chỉ việc của chính mình. Tải lại trang; số cũng tự tải lại sau vài phút."],
                             ["Ứng dụng có sửa dữ liệu hay gửi gì ra ngoài không?", "Không. Ứng dụng chỉ đếm. Không lưu gì, không gửi gì ra khỏi Odoo của anh chị."]],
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
