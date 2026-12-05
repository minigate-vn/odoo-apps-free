/** @odoo-module **/
// Show User Name in Top Bar — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Show User Name in Top Bar Guide", vi: "Hướng dẫn Hiện tên người dùng trên thanh trên cùng" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Show User Name in Top Bar", vi: "Cách dùng Hiện tên người dùng trên thanh trên cùng" },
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
        desc: { en: "Why the app was made and where the name is shown.", vi: "Ứng dụng sinh ra để làm gì và tên hiện ở đâu." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "Odoo shows only a small round picture at the top right. When one person has two accounts (for example the administrator account and their own), or when several people share a computer, it is easy to work in the wrong account: a quotation is sent or data is changed under someone else's name.",
                        vi: "Odoo chỉ hiện một hình tròn nhỏ ở góc trên bên phải. Khi một người có hai tài khoản (ví dụ tài khoản quản trị và tài khoản của mình), hoặc nhiều người dùng chung một máy, rất dễ làm nhầm tài khoản: báo giá gửi đi hay dữ liệu bị sửa dưới tên người khác.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "The name of the person who is logged in is always shown next to the picture, on every screen. One look at the top bar is enough to know which account you are using.",
                        vi: "Tên người đang đăng nhập luôn hiện cạnh hình tròn, ở mọi màn hình. Nhìn thanh trên cùng một lần là biết mình đang dùng tài khoản nào.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Administrators who switch between their own account and the administrator account.",
                             "Teams that share a computer at a counter, a shop or a warehouse.",
                             "Anyone who opens Odoo in several browser tabs or windows.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Người quản trị hay chuyển giữa tài khoản của mình và tài khoản quản trị.",
                             "Nhóm dùng chung một máy ở quầy, cửa hàng hay kho.",
                             "Người mở Odoo ở nhiều thẻ hoặc nhiều cửa sổ trình duyệt.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it adds no menu, no setting and no data. It only shows the name that Odoo already knows. On a narrow screen, such as a phone, the name is hidden to keep room for the menu.",
                        vi: "Những gì ứng dụng **không** làm: không thêm menu làm việc, không thêm cài đặt, không lưu dữ liệu nào. Ứng dụng chỉ hiện cái tên Odoo đã biết sẵn. Trên màn hình hẹp như điện thoại, tên được ẩn để nhường chỗ cho menu.",
                    } },
                    { tip: {
                        en: "A short video is listed in chapter 3, **Questions & help**.",
                        vi: "Video ngắn có ở chương 3, **Hỏi đáp & hỗ trợ**.",
                    } },
                ],
            },
            {
                id: "where", icon: "map-pin", title: { en: "Where the name is shown", vi: "Tên hiện ở đâu" },
                blocks: [
                    { step: {
                        title: { en: "Next to your picture, top right", vi: "Cạnh hình của anh chị, góc trên bên phải" },
                        t: {
                            en: "On every Odoo screen, at the top right, your name ((1)) is shown next to your picture. Nothing to press: it is always there.",
                            vi: "Ở mọi màn hình Odoo, góc trên bên phải, tên anh chị ((1)) hiện cạnh hình tròn. Không cần bấm gì: tên luôn nằm đó.",
                        },
                        img: "topbar",
                        legend: [
                            { en: "The name of the person who is logged in", vi: "Tên người đang đăng nhập" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "admin", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "Install the app, find this guide, see the database name.", vi: "Cài ứng dụng, mở lại hướng dẫn, xem tên cơ sở dữ liệu." },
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
                                    en: "Open [[Apps]], remove the **Apps** filter, search for **Show User Name** ((1)) and press **Activate** on the app ((2)). The page reloads and the name appears in the top bar for every user.",
                                    vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Hiện tên người dùng** ((1)) rồi bấm **Kích hoạt** trên thẻ ứng dụng ((2)). Trang tải lại và tên hiện trên thanh trên cùng cho mọi người dùng.",
                                },
                                img: "apps",
                                legend: [
                                    { en: "Search for the app", vi: "Tìm ứng dụng" },
                                    { en: "The app: press **Activate** on it (once installed it shows **Learn More**)", vi: "Ứng dụng: bấm **Kích hoạt** trên thẻ này (cài xong thẻ hiện **Tìm hiểu thêm**)" },
                                ],
                            } },
                            { tip: {
                                en: "There is nothing to set up. To remove the name again, uninstall the app from the same screen.",
                                vi: "Không cần cài đặt gì thêm. Muốn bỏ tên đi thì gỡ ứng dụng ở cùng màn hình này.",
                            } },
                        ],
                    },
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
            {
                id: "debug", icon: "database", title: { en: "See the database name", vi: "Xem tên cơ sở dữ liệu" },
                blocks: [
                    { step: {
                        title: { en: "Only in developer mode", vi: "Chỉ khi bật chế độ nhà phát triển" },
                        t: {
                            en: "When developer mode is on, the database name ((1)) is shown after the user name, as in standard Odoo. In normal use only the name is shown.",
                            vi: "Khi bật chế độ nhà phát triển, tên cơ sở dữ liệu ((1)) hiện sau tên người dùng, giống Odoo gốc. Dùng bình thường thì chỉ hiện tên.",
                        },
                        img: "debug",
                        legend: [
                            { en: "The database name (developer mode only)", vi: "Tên cơ sở dữ liệu (chỉ ở chế độ nhà phát triển)" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions, a short video, and how to contact MINIGATE.", vi: "Câu hỏi thường gặp, video ngắn, và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi" },
                blocks: [
                    { faq: {
                        en: [["I installed the app but I do not see the name", "Reload the page. If the window is narrow, make it wider: on small screens the name is hidden to keep room for the menu."],
                             ["Can I choose who sees the name?", "No. Every user sees their own name. There is no setting."],
                             ["Does it work on a phone?", "On a phone the screen is narrow, so Odoo hides the name. Open the menu with your picture to see who is logged in."],
                             ["Does it change my data?", "No. The app adds nothing to your data and saves nothing. Uninstalling it leaves Odoo exactly as before."]],
                        vi: [["Đã cài mà không thấy tên", "Tải lại trang. Nếu cửa sổ hẹp, kéo rộng ra: trên màn hình nhỏ tên được ẩn để nhường chỗ cho menu."],
                             ["Có chọn được ai thấy tên không?", "Không. Mỗi người thấy tên của chính mình. Không có cài đặt nào."],
                             ["Dùng trên điện thoại được không?", "Màn hình điện thoại hẹp nên Odoo ẩn tên. Bấm vào hình của anh chị để xem ai đang đăng nhập."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Ứng dụng không thêm ô nào, không lưu gì. Gỡ ra thì Odoo trở lại y như cũ."]],
                    } },
                ],
            },
            {
                id: "videos", icon: "video", title: { en: "Short video", vi: "Video ngắn" },
                blocks: [
                    { list: {
                        en: ["Show the user name in the top bar: why and how to install (1 minute)"],
                        vi: ["Hiện tên người dùng trên thanh trên cùng: để làm gì và cách cài (1 phút)"],
                    } },
                    { p: {
                        en: "Watch it on the MINIGATE YouTube channel or on the app page in the Odoo Apps store.",
                        vi: "Xem trên kênh YouTube của MINIGATE hoặc trên trang của ứng dụng ở kho Odoo Apps.",
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** — we reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** — MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
