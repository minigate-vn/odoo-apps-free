/** @odoo-module **/
// Weekend & Holiday Delivery Date Warning — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Delivery Date Warning Guide", vi: "Hướng dẫn cảnh báo ngày giao" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use the Delivery Date Warning", vi: "Cách dùng Cảnh báo ngày giao" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Sales › Delivery Date Warning Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Bán hàng › Hướng dẫn cảnh báo ngày giao]].",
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
        desc: { en: "Why the app was made and what it checks.", vi: "Ứng dụng sinh ra để làm gì, kiểm gì." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "A delivery is promised on a Sunday or a public holiday. The warehouse is closed, the customer waits, and somebody has to call to set a new date.",
                        vi: "Hẹn giao hàng đúng Chủ nhật hay ngày lễ. Kho nghỉ, khách chờ, lại phải gọi điện hẹn ngày khác.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["A warning on the sales order when the delivery date is a week-end or a public holiday.",
                             "The next working day is shown, with a button to move the date there.",
                             "Nothing is blocked and no date changes by itself."],
                        vi: ["Đơn bán hiện cảnh báo khi ngày giao rơi vào cuối tuần hoặc ngày lễ.",
                             "Hiện luôn ngày làm việc kế tiếp, có nút dời ngày giao sang đó.",
                             "Không chặn gì, không tự đổi ngày."],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "use", icon: "calendar-x", roles: ["user"],
        title: { en: "On the sales order", vi: "Trên đơn bán" },
        desc: { en: "What you see and what you can do.", vi: "Anh chị thấy gì, làm được gì." },
        sections: [
            {
                id: "warn", icon: "triangle-alert", title: { en: "The warning", vi: "Dòng cảnh báo" },
                blocks: [
                    { step: {
                        title: { en: "Read the warning", vi: "Đọc cảnh báo" },
                        t: {
                            en: "When the **Delivery Date** of a quotation or an order is a day off, a yellow line appears at the top ((1)) with the next working day. Click **Move to next working day** ((2)) to move the date there, same hour.",
                            vi: "Khi **Ngày giao hàng** của báo giá hay đơn bán rơi vào ngày nghỉ, một dòng vàng hiện trên cùng ((1)) kèm ngày làm việc kế tiếp. Bấm **Dời sang ngày làm việc kế tiếp** ((2)) để dời ngày giao sang đó, giữ nguyên giờ.",
                        },
                        img: "warning",
                        legend: [
                            { en: "Delivery on a day off", vi: "Ngày giao rơi vào ngày nghỉ" },
                            { en: "Move the date", vi: "Dời ngày giao" },
                        ],
                        tip: {
                            en: "If the customer really wants that day, keep it: the order can be confirmed as usual.",
                            vi: "Khách muốn đúng ngày đó thì cứ giữ: đơn vẫn xác nhận bình thường.",
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "settings", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "On or off, working hours, public holidays.", vi: "Bật tắt, giờ làm việc, ngày lễ." },
        sections: [
            {
                id: "switch", icon: "building-2", title: { en: "Switch on or off", vi: "Bật hoặc tắt" },
                blocks: [
                    { step: {
                        title: { en: "Open the settings", vi: "Mở cài đặt" },
                        t: {
                            en: "Open [[Sales › Configuration › Settings]], part **Quotations & Orders**. Tick or untick **Delivery date on a day off** ((1)). The working hours used are below ((2)). Click **Public holidays** to add the holidays of the year, then **Save**.",
                            vi: "Mở [[Bán hàng › Cấu hình › Cài đặt]], phần **Báo giá & đơn hàng**. Tích hoặc bỏ tích **Ngày giao rơi vào ngày nghỉ** ((1)). Giờ làm việc đang dùng ở ngay dưới ((2)). Bấm **Ngày lễ** để thêm ngày lễ trong năm, rồi **Lưu**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "On for this company", vi: "Bật cho công ty này" },
                            { en: "Working hours of the company", vi: "Giờ làm việc của công ty" },
                        ],
                        warn: {
                            en: "Without public holidays in the working hours, only week-ends are checked.",
                            vi: "Chưa nhập ngày lễ vào giờ làm việc thì chỉ kiểm cuối tuần.",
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
        desc: { en: "Why the warning shows, or not.", vi: "Vì sao có, vì sao không có cảnh báo." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions and answers", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [
                            ["Our warehouse works on Saturday.", "Add Saturday to the working hours of the company: Saturday is then a working day and no warning shows."],
                            ["Is the order blocked?", "No. The warning only informs; you can save, send and confirm as usual."],
                            ["Which time zone is used?", "Yours: the day is the one you see on the order."],
                            ["No warning on an order without a delivery date?", "Right. The app checks the Delivery Date only when it is filled in."],
                        ],
                        vi: [
                            ["Kho chúng tôi làm cả thứ Bảy.", "Thêm thứ Bảy vào giờ làm việc của công ty: thứ Bảy là ngày làm việc, không còn cảnh báo."],
                            ["Đơn có bị chặn không?", "Không. Cảnh báo chỉ để biết; vẫn lưu, gửi, xác nhận như bình thường."],
                            ["Dùng múi giờ nào?", "Múi giờ của anh chị: ngày tính đúng như ngày anh chị thấy trên đơn."],
                            ["Đơn chưa có ngày giao thì sao?", "Không cảnh báo. Ứng dụng chỉ kiểm khi đã có Ngày giao hàng."],
                        ],
                    } },
                ],
            },
        ],
    },
];
