/** @odoo-module **/
// Menu Badges for web_responsive — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Menu Badges for web_responsive — Guide", vi: "Hướng dẫn Số việc mới cho web_responsive" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Menu Badges for web_responsive", vi: "Cách dùng Số việc mới cho web_responsive" },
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
    {
        id: "start", icon: "flag", roles: ["all"],
        title: { en: "Getting started", vi: "Bắt đầu" },
        desc: { en: "Why this small add-on exists and what it changes.", vi: "Phần gắn thêm này để làm gì và đổi gì trên màn hình." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "Many Odoo Community companies use the free app **web_responsive** from OCA: a full screen of big app icons. Without this add-on, the numbers of **Menu Badges** sit in a corner of each icon and can be hidden by the icon's own shape.",
                        vi: "Nhiều công ty dùng Odoo Community cài ứng dụng miễn phí **web_responsive** của OCA: một màn hình đầy biểu tượng ứng dụng to. Không có phần gắn thêm này, con số của **Số việc mới trên menu** nằm lệch, có thể bị biểu tượng che.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "Each number sits clearly on the top right corner of its app icon ((1)), the same as on Odoo Enterprise. You do nothing: the add-on installs by itself when both **Menu Badges** and **web_responsive** are installed.",
                        vi: "Mỗi con số nằm gọn ở góc trên bên phải biểu tượng ứng dụng ((1)), giống Odoo Enterprise. Anh chị không phải làm gì: phần gắn thêm tự cài khi đã có cả **Số việc mới trên menu** và **web_responsive**.",
                    } },
                    { img: "wr_home", legend: [
                        { en: "The number of things waiting for you in this app", vi: "Số việc đang chờ anh chị trong ứng dụng này" },
                    ] },
                    { step: {
                        title: { en: "Click the number", vi: "Bấm vào con số" },
                        t: { en: "The window **What's new in ...** lists each kind of work ((1)). Click **Open** ((2)) to see only the items behind the number.", vi: "Cửa sổ **Có gì mới ở ...** liệt kê từng loại việc ((1)). Bấm **Mở** ((2)) để chỉ xem các phiếu nằm sau con số." },
                        img: "wr_popup",
                        legend: [
                            { en: "One kind of work and the menu where it is", vi: "Một loại việc và menu chứa nó" },
                            { en: "**Open**: show exactly these items", vi: "**Mở**: hiện đúng các phiếu này" },
                        ],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Companies that use **Menu Badges** together with OCA **web_responsive** on Odoo 17, 18, 19 or 20."],
                        vi: ["Công ty dùng **Số việc mới trên menu** cùng **web_responsive** của OCA trên Odoo 17, 18, 19 hoặc 20."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it counts nothing by itself and adds no setting. Everything else (popup, bell, red numbers on menus, settings) comes from **Menu Badges** — see the menu [[Settings › Menu Badges Guide]].",
                        vi: "Những gì ứng dụng **không** làm: không tự đếm gì, không thêm cài đặt. Mọi phần khác (bảng chi tiết, chuông, số đỏ trên menu, cài đặt) thuộc **Số việc mới trên menu** — xem menu [[Cài đặt › Hướng dẫn Menu Badges]].",
                    } },
                ],
            },
        ],
    },
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [["Do I need to install it?", "No. Odoo installs it by itself when both apps are there. If you remove web_responsive, it goes away too."],
                             ["I see no number on the icons.", "Then nothing is waiting for you, or the counting is turned off in [[Settings › Menu Badges]]. Reload the page once after installing."]],
                        vi: [["Tôi có phải tự cài không?", "Không. Odoo tự cài khi đã có cả hai ứng dụng. Gỡ web_responsive thì phần này cũng tự gỡ theo."],
                             ["Không thấy số trên biểu tượng.", "Nghĩa là không có việc nào chờ anh chị, hoặc loại việc đó đang tắt ở [[Cài đặt › Menu Badges]]. Sau khi cài, tải lại trang một lần."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
