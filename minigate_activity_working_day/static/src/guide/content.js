/** @odoo-module **/
// Activity Deadlines on Working Days — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Activity Deadlines on Working Days Guide", vi: "Hướng dẫn Hạn việc rơi vào ngày làm việc" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Activity Deadlines on Working Days", vi: "Cách dùng Hạn việc rơi vào ngày làm việc" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Discuss › Working Day Deadlines Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Thảo luận › Hướng dẫn Hạn việc rơi vào ngày làm việc]].",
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
        desc: { en: "Why the app was made, and which deadlines move.", vi: "Ứng dụng sinh ra để làm gì, hạn nào được dời." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "An activity type says \"due in 1 day\". Created on Friday, the activity is due on Saturday. Nobody works on Saturday, so on Monday morning it is already red and overdue. The same happens with plans and automation rules.",
                        vi: "Loại việc ghi «hạn sau 1 ngày». Tạo vào thứ Sáu thì hạn là thứ Bảy. Thứ Bảy không ai làm, nên sáng thứ Hai việc đã đỏ, quá hạn. Kế hoạch và quy tắc tự động cũng vậy.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["A deadline that Odoo computes by itself and that falls on a day off moves to the next working day.",
                             "Working days and public holidays come from the working hours of your company.",
                             "Dates you pick yourself are never changed."],
                        vi: ["Hạn do Odoo tự tính mà rơi vào ngày nghỉ được dời sang ngày làm việc kế tiếp.",
                             "Ngày làm việc và ngày lễ lấy từ giờ làm việc của công ty.",
                             "Ngày anh chị tự chọn thì không bao giờ bị đổi."],
                    } },
                ],
            },
            {
                id: "which", icon: "list-checks", title: { en: "Which deadlines move", vi: "Hạn nào được dời" },
                blocks: [
                    { table: {
                        head: { en: ["Deadline", "Moves to a working day?"], vi: ["Hạn", "Có dời sang ngày làm việc?"] },
                        rows: {
                            en: [["Proposed by an activity type (\"due in 3 days\")", "Yes"],
                                 ["Next activity of a chain", "Yes"],
                                 ["Activity of a plan, after the plan date", "Yes, to the next working day"],
                                 ["Activity of a plan, before the plan date", "Yes, to the working day before"],
                                 ["Automation rule \"Schedule activity\" in N days", "Yes"],
                                 ["A date you pick in the calendar", "No, never"],
                                 ["\"Due today\" (0 days)", "No: today stays today"]],
                            vi: [["Do loại việc đề xuất («hạn sau 3 ngày»)", "Có"],
                                 ["Việc kế tiếp trong chuỗi", "Có"],
                                 ["Việc của kế hoạch, sau ngày kế hoạch", "Có, sang ngày làm việc kế tiếp"],
                                 ["Việc của kế hoạch, trước ngày kế hoạch", "Có, về ngày làm việc liền trước"],
                                 ["Quy tắc tự động «Lên lịch hoạt động» sau N ngày", "Có"],
                                 ["Ngày anh chị tự chọn trên lịch", "Không bao giờ"],
                                 ["«Hạn hôm nay» (0 ngày)", "Không: hôm nay vẫn là hôm nay"]],
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "use", icon: "calendar-sync", roles: ["user"],
        title: { en: "Schedule an activity", vi: "Lên lịch hoạt động" },
        desc: { en: "What you see when the deadline moves.", vi: "Anh chị thấy gì khi hạn được dời." },
        sections: [
            {
                id: "schedule", icon: "calendar-check-2", title: { en: "The deadline lands on a working day", vi: "Hạn rơi vào ngày làm việc" },
                tasks: [
                    {
                        id: "type", title: { en: "Choose an activity type", vi: "Chọn loại hoạt động" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Schedule the activity", vi: "Lên lịch hoạt động" },
                                t: {
                                    en: "Under a document, click **Activity** and choose an activity type ((1)). The **Due Date** ((2)) is computed from the type and moved off the week-end or public holiday.",
                                    vi: "Dưới một phiếu, bấm **Hoạt động** và chọn loại hoạt động ((1)). **Ngày đến hạn** ((2)) được tính theo loại việc và đã dời khỏi cuối tuần, ngày lễ.",
                                },
                                img: "schedule",
                                legend: [
                                    { en: "Activity type with a delay", vi: "Loại hoạt động có số ngày hạn" },
                                    { en: "Deadline on a working day", vi: "Hạn rơi vào ngày làm việc" },
                                ],
                                tip: {
                                    en: "You can still pick any other date yourself: the app does not change it.",
                                    vi: "Anh chị vẫn chọn được ngày khác: ứng dụng không đổi ngày anh chị chọn.",
                                },
                            } },
                        ],
                    },
                    {
                        id: "delay", title: { en: "Where the delay is set", vi: "Số ngày hạn đặt ở đâu" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the activity type", vi: "Mở loại hoạt động" },
                                t: {
                                    en: "The delay is set on each activity type ((1)), in [[Settings › Technical › Activity Types]] or in the configuration menu of an app.",
                                    vi: "Số ngày hạn đặt trên từng loại hoạt động ((1)), ở [[Cài đặt › Kỹ thuật › Loại hoạt động]] hoặc trong menu cấu hình của từng ứng dụng.",
                                },
                                img: "type",
                                legend: [
                                    { en: "Due in N days", vi: "Hạn sau N ngày" },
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
        id: "settings", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "Switch on or off, working hours, public holidays.", vi: "Bật tắt, giờ làm việc, ngày lễ." },
        sections: [
            {
                id: "switch", icon: "building-2", title: { en: "Switch on or off", vi: "Bật hoặc tắt" },
                blocks: [
                    { step: {
                        title: { en: "Open the settings", vi: "Mở cài đặt" },
                        t: {
                            en: "Open [[Settings › Activity Deadlines on Working Days]]. Tick or untick the box ((1)). The working hours used are shown below it ((2)). Click **Save**.",
                            vi: "Mở [[Cài đặt › Hạn việc rơi vào ngày làm việc]]. Tích hoặc bỏ tích ô ((1)). Giờ làm việc đang dùng hiện ngay bên dưới ((2)). Bấm **Lưu**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "On for this company", vi: "Bật cho công ty này" },
                            { en: "Working hours of the company", vi: "Giờ làm việc của công ty" },
                        ],
                        tip: { en: "With several companies, each company has its own setting and working hours.", vi: "Có nhiều công ty thì mỗi công ty cài riêng, giờ làm việc riêng." },
                    } },
                ],
            },
            {
                id: "holidays", icon: "calendar-x", title: { en: "Public holidays", vi: "Ngày lễ" },
                blocks: [
                    { step: {
                        title: { en: "Add the public holidays", vi: "Thêm ngày lễ" },
                        t: {
                            en: "In [[Settings › Activity Deadlines on Working Days]], click **Public holidays**. Add each public holiday ((1)), leave **Resource** empty and save. Deadlines then skip those days too.",
                            vi: "Ở [[Cài đặt › Hạn việc rơi vào ngày làm việc]], bấm **Ngày lễ**. Thêm từng ngày lễ ((1)), để trống **Nhân lực** rồi lưu. Hạn sẽ bỏ qua cả những ngày này.",
                        },
                        img: "holiday",
                        legend: [
                            { en: "Public holidays of the company working hours", vi: "Ngày lễ theo giờ làm việc của công ty" },
                        ],
                        warn: {
                            en: "Without public holidays in the working hours, only week-ends are skipped.",
                            vi: "Chưa nhập ngày lễ vào giờ làm việc thì chỉ bỏ qua cuối tuần.",
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "faq", icon: "circle-help", roles: ["all"],
        title: { en: "Questions", vi: "Hỏi đáp" },
        desc: { en: "Why did it move, why not.", vi: "Vì sao dời, vì sao không." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions and answers", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [
                            ["I picked a Sunday on purpose.", "Dates you pick are never changed. Only the deadline Odoo proposes or computes by itself moves."],
                            ["Our office also works on Saturday.", "Add Saturday to the working hours of the company (the link next to the working hours in Settings): Saturday is then a working day."],
                            ["Activities already created before installing the app?", "They keep their date. The app only acts when a deadline is computed."],
                            ["Does it use the working hours of each employee?", "No, the working hours of the company. Each company can have its own."],
                        ],
                        vi: [
                            ["Tôi cố ý chọn Chủ nhật.", "Ngày anh chị chọn không bao giờ bị đổi. Chỉ hạn do Odoo đề xuất hoặc tự tính mới được dời."],
                            ["Văn phòng chúng tôi làm cả thứ Bảy.", "Thêm thứ Bảy vào giờ làm việc của công ty: thứ Bảy sẽ là ngày làm việc."],
                            ["Hoạt động tạo trước khi cài ứng dụng thì sao?", "Giữ nguyên ngày. Ứng dụng chỉ chạy khi hạn được tính."],
                            ["Có dùng giờ làm việc của từng nhân viên không?", "Không, dùng giờ làm việc của công ty. Mỗi công ty có giờ riêng."],
                        ],
                    } },
                ],
            },
        ],
    },
];
