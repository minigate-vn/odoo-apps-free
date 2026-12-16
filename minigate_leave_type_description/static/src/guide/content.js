/** @odoo-module **/
// Leave Type Description — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Leave Type Description Guide", vi: "Hướng dẫn Mô tả loại ngày nghỉ" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Leave Type Description", vi: "Cách dùng Mô tả loại ngày nghỉ" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide** of the Time Off app.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn** của ứng dụng Ngày nghỉ.",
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
                        en: "A time off type in Odoo has only a name: «Paid Time Off», «Sick Time Off», «Unpaid». Staff do not know when to use which one, what paper to bring or how many days before they must ask. They ask HR again, or choose the wrong type and the request comes back.",
                        vi: "Loại ngày nghỉ trong Odoo chỉ có tên: «Nghỉ phép năm», «Nghỉ ốm», «Nghỉ không lương». Nhân viên không biết khi nào dùng loại nào, cần giấy tờ gì, phải xin trước mấy ngày. Họ hỏi lại Nhân sự, hoặc chọn sai loại và đơn bị trả về.",
                    } },
                    { p: {
                        en: "And when a manager approves a request that falls on a public holiday, Odoo only says «The following employees are not supposed to work during that period» — without the dates, the working schedule or the reason.",
                        vi: "Còn khi quản lý duyệt một đơn rơi vào ngày lễ, Odoo chỉ báo «The following employees are not supposed to work during that period» — không nói ngày nào, lịch làm việc nào, vì sao.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["HR writes a **detailed description** for each time off type.",
                             "When an employee chooses the type on a request, the description is **shown on the request** at once.",
                             "The page **Time Off Rules** shows the general instructions of the company and every time off type with its description, for everybody.",
                             "When a request has no working day, the error says **who, which dates, which working schedule and why** (public holiday, other approved time off, or days off of the schedule)."],
                        vi: ["Nhân sự viết **mô tả chi tiết** cho từng loại ngày nghỉ.",
                             "Khi nhân viên chọn loại trên đơn, mô tả **hiện ngay trên đơn**.",
                             "Trang **Quy định nghỉ** gom hướng dẫn chung của công ty và mọi loại nghỉ kèm mô tả, ai cũng xem được.",
                             "Khi đơn không có ngày làm việc nào, câu báo lỗi nói rõ **ai, ngày nào, lịch làm việc nào và vì sao** (trùng ngày lễ, trùng đơn nghỉ khác đã duyệt, hay rơi vào ngày nghỉ của lịch)."],
                    } },
                    { ok: {
                        en: "Nothing else changes: the number of days, the approval steps and the allocations work exactly as before.",
                        vi: "Ngoài ra không đổi gì: cách tính số ngày, các bước duyệt và việc cấp ngày nghỉ vẫn như cũ.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { p: {
                        en: "HR, the managers who approve time off, and every employee who asks for time off.",
                        vi: "Nhân sự, quản lý duyệt nghỉ và mọi nhân viên xin nghỉ.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "write", icon: "pencil", roles: ["manager"],
        title: { en: "Write the descriptions", vi: "Viết mô tả" },
        desc: { en: "For each time off type, and the general instructions.", vi: "Cho từng loại nghỉ và hướng dẫn chung." },
        sections: [
            {
                id: "type", icon: "tag", title: { en: "Describe a time off type", vi: "Mô tả một loại nghỉ" },
                tasks: [
                    {
                        id: "type_form", title: { en: "Write the description", vi: "Viết mô tả" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Open the time off type", vi: "Mở loại ngày nghỉ" },
                                t: {
                                    en: "Open [[Time Off › Configuration › Time Off Types]] (in Odoo 20: **Time Types**) and open a type, here **Wedding Leave**. At the bottom, in **Detailed Description** ((1)), write when to use it, the papers to bring and how many days before to ask. You can use bold text, lists and links. Press **Save**.",
                                    vi: "Mở [[Ngày nghỉ › Cấu hình › Loại ngày nghỉ]] (Odoo 20: **Time Types**) rồi mở một loại, ở đây là **Wedding Leave**. Ở cuối phiếu, trong **Mô tả chi tiết** ((1)), viết khi nào dùng, cần giấy tờ gì, xin trước mấy ngày. Có thể in đậm, gạch đầu dòng, chèn liên kết. Bấm **Lưu**.",
                                },
                                img: "type_form",
                                legend: [
                                    { en: "**Detailed Description**", vi: "**Mô tả chi tiết**" },
                                ],
                            } },
                            { tip: {
                                en: "Your Odoo has several languages? Write the description in each language with its language button, like any other text of Odoo.",
                                vi: "Odoo của bạn dùng nhiều ngôn ngữ? Viết mô tả cho từng ngôn ngữ bằng nút ngôn ngữ của ô, giống mọi chữ khác của Odoo.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "rules", icon: "book-open", title: { en: "General instructions", vi: "Hướng dẫn chung" },
                tasks: [
                    {
                        id: "rules_edit", title: { en: "Write the general instructions", vi: "Viết hướng dẫn chung" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Open Time Off Rules", vi: "Mở Quy định nghỉ" },
                                t: {
                                    en: "Open [[Time Off › My Time › Time Off Rules]]. Time Off managers can write in **General instructions** ((1)): who approves, how to ask when you are sick, who to call. Press **Save instructions** ((2)). Below, every time off type is listed with its description ((3)).",
                                    vi: "Mở [[Ngày nghỉ › Không gian của tôi › Quy định nghỉ]]. Quản lý Ngày nghỉ viết được vào **Hướng dẫn chung** ((1)): ai duyệt, ốm đột xuất thì báo thế nào, gọi ai. Bấm **Lưu hướng dẫn** ((2)). Bên dưới là mọi loại nghỉ kèm mô tả ((3)).",
                                },
                                img: "rules",
                                legend: [
                                    { en: "**General instructions**", vi: "**Hướng dẫn chung**" },
                                    { en: "**Save instructions**", vi: "**Lưu hướng dẫn**" },
                                    { en: "Every time off type with its description", vi: "Mọi loại nghỉ kèm mô tả" },
                                ],
                            } },
                            { ok: {
                                en: "Employees see the same page, but they cannot change it.",
                                vi: "Nhân viên thấy cùng trang này nhưng không sửa được.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "staff", icon: "users", roles: ["user"],
        title: { en: "What employees see", vi: "Nhân viên thấy gì" },
        desc: { en: "The description on the request.", vi: "Mô tả hiện trên đơn." },
        sections: [
            {
                id: "request", icon: "calendar", title: { en: "Ask for time off", vi: "Xin nghỉ" },
                tasks: [
                    {
                        id: "request_new", title: { en: "Choose the type", vi: "Chọn loại nghỉ" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The description appears", vi: "Mô tả hiện ra" },
                                t: {
                                    en: "Create a time off request as usual, for example from [[Time Off › My Time]]. Choose the type ((1)): its description is shown at once at the top of the request ((2)). Read it, then fill in the dates and submit.",
                                    vi: "Tạo đơn nghỉ như thường lệ, ví dụ từ [[Ngày nghỉ › Không gian của tôi]]. Chọn loại nghỉ ((1)): mô tả của loại đó hiện ngay ở đầu đơn ((2)). Đọc xong thì chọn ngày và gửi đơn.",
                                },
                                img: "request",
                                legend: [
                                    { en: "The time off type", vi: "Loại ngày nghỉ" },
                                    { en: "Its description", vi: "Mô tả của loại đó" },
                                ],
                            } },
                            { tip: {
                                en: "A type without a description shows nothing extra.",
                                vi: "Loại chưa có mô tả thì không hiện gì thêm.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "approve", icon: "circle-check", roles: ["manager"],
        title: { en: "Clear approval errors", vi: "Lỗi duyệt rõ ràng" },
        desc: { en: "Know why a request cannot be approved.", vi: "Biết vì sao đơn không duyệt được." },
        sections: [
            {
                id: "error", icon: "triangle-alert", title: { en: "A request with no working day", vi: "Đơn không có ngày làm việc" },
                tasks: [
                    {
                        id: "error_dialog", title: { en: "Read the message", vi: "Đọc câu báo lỗi" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Approve, and read why it is blocked", vi: "Bấm duyệt và đọc lý do" },
                                t: {
                                    en: "Here **Mai Nguyen** asked for a day that is a public holiday. When you press **Approve** or **Validate**, the message ((1)) says who, the dates, the working schedule and the reason: the public holiday **Founding Day**.",
                                    vi: "Ở đây **Mai Nguyen** xin nghỉ đúng ngày lễ. Khi bấm **Phê duyệt** hoặc **Xác thực**, câu báo lỗi ((1)) nói rõ ai, ngày nào, lịch làm việc nào và lý do: trùng ngày lễ **Founding Day**.",
                                },
                                img: "error",
                                legend: [
                                    { en: "Who, which dates, which schedule, why", vi: "Ai, ngày nào, lịch nào, vì sao" },
                                ],
                            } },
                            { p: {
                                en: "Other reasons it can give: **other approved time off** of the same employee on those days, or **days off in the working schedule** (for example Saturday and Sunday).",
                                vi: "Các lý do khác có thể gặp: **trùng đơn nghỉ khác đã duyệt** của chính nhân viên đó, hoặc **các ngày này là ngày nghỉ trong lịch làm việc** (ví dụ thứ Bảy, Chủ nhật).",
                            } },
                            { ok: {
                                en: "Change the dates of the request, or refuse it. Requests with working days are approved as usual.",
                                vi: "Hãy đổi ngày của đơn hoặc từ chối đơn. Đơn có ngày làm việc vẫn duyệt bình thường.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 5
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Leave Type Description** and press **Activate**. The Time Off app is needed. Nothing else to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Leave Type Description** rồi bấm **Kích hoạt**. Cần có ứng dụng Ngày nghỉ. Không phải cài đặt gì thêm.",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi" },
                blocks: [
                    { faq: {
                        en: [["Does it change how days are counted?", "No. It only adds text and a clearer message. Days, allocations and approval steps work as before."],
                             ["Who can change the general instructions?", "Time Off managers. Everybody else can read the page."],
                             ["Which errors are made clearer?", "The error when a request has no working day (public holiday, other time off, days off of the schedule). Other errors of Odoo already give the names and dates and are not changed."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo."]],
                        vi: [["Ứng dụng có đổi cách tính ngày nghỉ không?", "Không. Chỉ thêm chữ mô tả và câu báo lỗi rõ hơn. Số ngày, cấp phép và các bước duyệt vẫn như cũ."],
                             ["Ai sửa được hướng dẫn chung?", "Quản lý Ngày nghỉ. Mọi người khác chỉ xem."],
                             ["Lỗi nào được nói rõ hơn?", "Lỗi khi đơn không có ngày làm việc nào (trùng ngày lễ, trùng đơn nghỉ khác, rơi vào ngày nghỉ của lịch). Các lỗi khác của Odoo vốn đã nêu tên và ngày nên giữ nguyên."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your employees’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu nhân viên. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
