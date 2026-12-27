/** @odoo-module **/
// Inactive Users Report — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Inactive Users Guide", vi: "Hướng dẫn người dùng lâu không đăng nhập" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use the Inactive Users Report", vi: "Cách dùng báo cáo Người dùng lâu không đăng nhập" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Settings › Users & Companies › Inactive Users Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Cài đặt › Người dùng & Công ty › Hướng dẫn người dùng lâu không đăng nhập]].",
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
        desc: { en: "Why the report was made and what it shows.", vi: "Báo cáo sinh ra để làm gì, cho xem gì." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "Accounts of people who left stay open for months. On Odoo Enterprise every user is paid for. Odoo shows the last login of one user at a time, but no list of who has not come back.",
                        vi: "Tài khoản của người đã nghỉ vẫn mở hàng tháng trời. Với Odoo Enterprise, mỗi người dùng đều tính tiền. Odoo chỉ cho xem lần đăng nhập gần nhất của từng người, không có danh sách ai lâu rồi không vào.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["One list of internal users, the longest without login first.",
                             "Filters for 30, 60 or 90 days, and for users who never logged in.",
                             "A weekly reminder to administrators inside Odoo.",
                             "Nobody is locked out: you decide what to do with each account."],
                        vi: ["Một danh sách người dùng nội bộ, ai lâu không đăng nhập nhất đứng đầu.",
                             "Bộ lọc 30, 60, 90 ngày và người chưa đăng nhập lần nào.",
                             "Mỗi tuần nhắc quản trị viên ngay trong Odoo.",
                             "Không khoá ai: anh chị tự quyết làm gì với từng tài khoản."],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "list", icon: "user-search", roles: ["admin"],
        title: { en: "Find inactive users", vi: "Tìm người lâu không đăng nhập" },
        desc: { en: "The list, its filters and what to do next.", vi: "Danh sách, bộ lọc và việc làm tiếp." },
        sections: [
            {
                id: "open", icon: "list", title: { en: "Open the list", vi: "Mở danh sách" },
                tasks: [
                    {
                        id: "read", title: { en: "Read the list", vi: "Đọc danh sách" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "See who has not logged in", vi: "Xem ai chưa đăng nhập" },
                                t: {
                                    en: "Open [[Settings › Users & Companies › Inactive Users]]. Each line shows the last login and the days without login ((1)). Users who never logged in count from the day their account was created. Red: 90 days or more.",
                                    vi: "Mở [[Cài đặt › Người dùng & Công ty › Người dùng lâu không đăng nhập]]. Mỗi dòng có lần đăng nhập gần nhất và số ngày không đăng nhập ((1)). Người chưa đăng nhập lần nào thì tính từ ngày tạo tài khoản. Màu đỏ: từ 90 ngày trở lên.",
                                },
                                img: "list",
                                legend: [
                                    { en: "Days without login", vi: "Số ngày không đăng nhập" },
                                ],
                                tip: {
                                    en: "The list opens with the filter \"No login for 30+ days\". Remove it to see everybody.",
                                    vi: "Danh sách mở sẵn bộ lọc «Không đăng nhập từ 30 ngày». Bỏ bộ lọc để xem mọi người.",
                                },
                            } },
                        ],
                    },
                    {
                        id: "act", title: { en: "Close an account you no longer need", vi: "Đóng tài khoản không còn cần" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the user", vi: "Mở người dùng" },
                                t: {
                                    en: "Click **Open user** ((1)) on the line. In the user form you can archive the account, as usual in Odoo.",
                                    vi: "Bấm **Mở người dùng** ((1)) trên dòng đó. Trong phiếu người dùng, anh chị lưu trữ tài khoản như bình thường trong Odoo.",
                                },
                                img: "open",
                                legend: [
                                    { en: "Open the user form", vi: "Mở phiếu người dùng" },
                                ],
                                warn: {
                                    en: "The app never locks or archives anybody by itself. Ask first: the person may be on leave.",
                                    vi: "Ứng dụng không bao giờ tự khoá hay lưu trữ ai. Hỏi lại trước: có thể người đó đang nghỉ phép.",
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
        title: { en: "Weekly reminder", vi: "Nhắc hằng tuần" },
        desc: { en: "Number of days, on or off.", vi: "Số ngày, bật hoặc tắt." },
        sections: [
            {
                id: "remind", icon: "bell", title: { en: "Set the reminder", vi: "Cài nhắc" },
                blocks: [
                    { step: {
                        title: { en: "Open the settings", vi: "Mở cài đặt" },
                        t: {
                            en: "Open [[Settings › Inactive Users]]. Tick the reminder ((1)) and choose after how many days a user counts as inactive ((2)). Click **Save**.",
                            vi: "Mở [[Cài đặt › Người dùng lâu không đăng nhập]]. Tích ô nhắc ((1)) và chọn bao nhiêu ngày thì tính là lâu không đăng nhập ((2)). Bấm **Lưu**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "Weekly reminder on", vi: "Bật nhắc hằng tuần" },
                            { en: "Number of days", vi: "Số ngày" },
                        ],
                        tip: {
                            en: "Every week, administrators get a message in Odoo with the list. If nobody is inactive, no message is sent.",
                            vi: "Mỗi tuần quản trị viên nhận một tin trong Odoo kèm danh sách. Không có ai thì không gửi tin.",
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "faq", icon: "circle-help", roles: ["admin"],
        title: { en: "Questions", vi: "Hỏi đáp" },
        desc: { en: "Who is listed, who is not.", vi: "Ai có trong danh sách, ai không." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions and answers", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [
                            ["Are portal users listed?", "No. Only internal users (the ones that count as paid users on Enterprise)."],
                            ["Archived users?", "No. They are already closed."],
                            ["Someone uses Odoo every day but shows many days.", "The date is the last time they typed their password. A user who stays logged in for weeks may show more days. Check with the person before closing anything."],
                            ["Who can see the list?", "Administrators. You can also give the group \"Inactive Users: read the report\" to a manager."],
                        ],
                        vi: [
                            ["Người dùng cổng thông tin có trong danh sách không?", "Không. Chỉ người dùng nội bộ (loại tính tiền trên Enterprise)."],
                            ["Người dùng đã lưu trữ thì sao?", "Không có. Họ đã được đóng rồi."],
                            ["Có người dùng Odoo hằng ngày mà vẫn hiện nhiều ngày.", "Ngày ghi là lần cuối họ gõ mật khẩu. Ai để đăng nhập sẵn nhiều tuần có thể hiện nhiều ngày hơn. Hỏi lại người đó trước khi đóng tài khoản."],
                            ["Ai xem được danh sách?", "Quản trị viên. Có thể cấp nhóm «Người dùng lâu không đăng nhập: xem báo cáo» cho một quản lý."],
                        ],
                    } },
                ],
            },
        ],
    },
];
