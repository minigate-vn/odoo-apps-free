/** @odoo-module **/
// Expired Quotation Guard — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Expired Quotation Guard Guide", vi: "Hướng dẫn Chặn xác nhận báo giá hết hạn" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Expired Quotation Guard", vi: "Cách dùng Chặn xác nhận báo giá hết hạn" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Sales › Expired Quotation Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Bán hàng › Hướng dẫn Chặn xác nhận báo giá hết hạn]].",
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
        desc: { en: "Why the app was made, and who can do what.", vi: "Ứng dụng sinh ra để làm gì, ai được làm gì." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "A quotation was valid for 30 days. Two months later the customer says yes, a salesperson presses **Confirm**, and the order goes out at the old price although costs went up. Odoo stops the customer from signing an expired quotation online, but not your own team from confirming it.",
                        vi: "Báo giá có hiệu lực 30 ngày. Hai tháng sau khách đồng ý, nhân viên bấm **Xác nhận**, đơn đi theo giá cũ dù giá vốn đã tăng. Odoo không cho khách ký báo giá hết hạn trên mạng, nhưng không chặn nhân viên của mình bấm xác nhận.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["An expired quotation shows a yellow line at the top.",
                             "A salesperson who presses **Confirm** is told why it is blocked and who can help.",
                             "A sales manager extends the expiration date, or confirms anyway with a reason. Both are written in the chatter with the manager's name."],
                        vi: ["Báo giá đã hết hạn có dòng vàng ở trên cùng.",
                             "Nhân viên bấm **Xác nhận** sẽ được báo lý do bị chặn và ai giúp được.",
                             "Quản lý bán hàng gia hạn ngày hết hạn, hoặc vẫn xác nhận kèm lý do. Cả hai được ghi vào phần trao đổi của phiếu, có tên người quản lý."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not change prices, it does not block online payments or the customer portal, and it does not touch orders that are already confirmed.",
                        vi: "Những gì ứng dụng **không** làm: không đổi giá, không chặn thanh toán trực tuyến hay cổng khách hàng, không đụng tới đơn đã xác nhận.",
                    } },
                ],
            },
            {
                id: "who", icon: "users", title: { en: "Who can do what", vi: "Ai được làm gì" },
                blocks: [
                    { table: {
                        head: { en: ["Person", "On an expired quotation"], vi: ["Người", "Với báo giá đã hết hạn"] },
                        rows: {
                            en: [["Salesperson", "Sees why it is blocked. Cannot confirm it and cannot change its expiration date."],
                                 ["Sales manager (Sales: **Administrator**)", "**Extend and confirm**, or **Confirm anyway** with a reason."],
                                 ["Customer, online payment", "Not blocked by this app."]],
                            vi: [["Nhân viên bán hàng", "Thấy lý do bị chặn. Không xác nhận được, không đổi được ngày hết hạn."],
                                 ["Quản lý bán hàng (Bán hàng: **Quản trị viên**)", "**Gia hạn và xác nhận**, hoặc **Vẫn xác nhận** kèm lý do."],
                                 ["Khách hàng, thanh toán trực tuyến", "Ứng dụng này không chặn."]],
                        },
                    } },
                    { tip: {
                        en: "A quotation is expired from the day after its expiration date. On the expiration date itself it can still be confirmed.",
                        vi: "Báo giá hết hạn từ ngày sau ngày hết hạn. Đúng ngày hết hạn vẫn xác nhận được.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "confirm", icon: "file-check", roles: ["user", "manager"],
        title: { en: "Confirm an expired quotation", vi: "Xác nhận báo giá đã hết hạn" },
        desc: { en: "What the salesperson sees, what the manager does.", vi: "Nhân viên thấy gì, quản lý làm gì." },
        sections: [
            {
                id: "seller", icon: "user-round", title: { en: "Salesperson", vi: "Nhân viên bán hàng" },
                tasks: [
                    {
                        id: "blocked", title: { en: "Confirm is blocked", vi: "Bấm Xác nhận bị chặn" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The yellow line", vi: "Dòng vàng" },
                                t: {
                                    en: "Open the quotation. A yellow line ((1)) says it has expired, and the expiration date ((2)) is in the past.",
                                    vi: "Mở báo giá. Dòng vàng ((1)) báo báo giá đã hết hạn, ngày hết hạn ((2)) đã qua.",
                                },
                                img: "expired",
                                legend: [
                                    { en: "This quotation has expired", vi: "Báo giá này đã hết hạn" },
                                    { en: "Expiration date", vi: "Ngày hết hạn" },
                                ],
                            } },
                            { step: {
                                title: { en: "Press Confirm", vi: "Bấm Xác nhận" },
                                t: {
                                    en: "Press **Confirm**. Odoo explains why the quotation cannot be confirmed ((1)). Nothing has changed: the quotation is still a quotation.",
                                    vi: "Bấm **Xác nhận**. Odoo giải thích vì sao không xác nhận được ((1)). Chưa có gì thay đổi: báo giá vẫn là báo giá.",
                                },
                                img: "blocked",
                                legend: [
                                    { en: "Which quotation, valid until when, who can help", vi: "Báo giá nào, hiệu lực tới ngày nào, ai giúp được" },
                                ],
                                tip: {
                                    en: "Ask your sales manager. If prices have changed, you can also make a new quotation.",
                                    vi: "Nhờ quản lý bán hàng. Nếu giá đã đổi, anh chị cũng có thể làm báo giá mới.",
                                },
                            } },
                        ],
                    },
                ],
            },
            {
                id: "boss", icon: "shield-check", title: { en: "Sales manager", vi: "Quản lý bán hàng" },
                tasks: [
                    {
                        id: "choose", title: { en: "Extend, or confirm anyway", vi: "Gia hạn, hoặc vẫn xác nhận" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Open the choice", vi: "Mở hộp chọn" },
                                t: {
                                    en: "Press **Confirm** on the quotation, then **Extend or approve** in the message. A window lists the quotation ((1)).",
                                    vi: "Bấm **Xác nhận** trên báo giá, rồi bấm **Gia hạn hoặc duyệt** trong thông báo. Cửa sổ hiện báo giá ((1)).",
                                },
                                img: "wizard",
                                legend: [
                                    { en: "The expired quotation", vi: "Báo giá đã hết hạn" },
                                    { en: "New expiration date, then **Extend and confirm**", vi: "Ngày hết hạn mới, rồi **Gia hạn và xác nhận**" },
                                    { en: "Or a reason, then **Confirm anyway**", vi: "Hoặc lý do, rồi **Vẫn xác nhận**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Choose", vi: "Chọn" },
                                t: {
                                    en: "**Extend and confirm**: the quotation gets the new expiration date, then it is confirmed. **Confirm anyway**: the date stays, the reason is required. Either way the chatter shows who did it and why ((1)).",
                                    vi: "**Gia hạn và xác nhận**: báo giá có ngày hết hạn mới rồi được xác nhận. **Vẫn xác nhận**: giữ ngày cũ, bắt buộc ghi lý do. Cách nào thì phần trao đổi cũng ghi ai làm và vì sao ((1)).",
                                },
                                img: "logged",
                                legend: [
                                    { en: "Written in the chatter: who, when, why", vi: "Ghi ở phần trao đổi: ai, lúc nào, vì sao" },
                                ],
                                tip: {
                                    en: "Prices are not recalculated. If costs went up, update the prices first, then confirm.",
                                    vi: "Giá không tự tính lại. Nếu giá vốn đã tăng, sửa giá trước rồi mới xác nhận.",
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
        id: "settings", icon: "settings", roles: ["admin", "manager"],
        title: { en: "Settings and follow-up", vi: "Cài đặt và theo dõi" },
        desc: { en: "Switch on or off, find orders confirmed after expiry.", vi: "Bật tắt, tìm đơn xác nhận sau khi hết hạn." },
        sections: [
            {
                id: "company", icon: "building-2", title: { en: "Switch on or off", vi: "Bật hoặc tắt" }, roles: ["admin"],
                blocks: [
                    { step: {
                        title: { en: "Open the settings", vi: "Mở cài đặt" },
                        t: {
                            en: "Open [[Settings › Sales]], part **Quotations & Orders**. Tick or untick **Expired Quotation Guard** ((1)) and click **Save**.",
                            vi: "Mở [[Cài đặt › Bán hàng]], phần **Báo giá & đơn hàng**. Tích hoặc bỏ tích **Chặn xác nhận báo giá hết hạn** ((1)) rồi bấm **Lưu**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "On for this company", vi: "Bật cho công ty này" },
                        ],
                        tip: { en: "With several companies, each company has its own setting. The app is on after install.", vi: "Có nhiều công ty thì mỗi công ty cài riêng. Cài xong là bật sẵn." },
                    } },
                ],
            },
            {
                id: "follow", icon: "list-filter", title: { en: "Orders confirmed after expiry", vi: "Đơn xác nhận sau khi hết hạn" }, roles: ["manager"],
                blocks: [
                    { step: {
                        title: { en: "Use the filter", vi: "Dùng bộ lọc" },
                        t: {
                            en: "In [[Sales › Orders]], open **Filters** and choose **Confirmed after expiry** ((1)). You see every order a manager confirmed with the old expiration date.",
                            vi: "Ở [[Bán hàng › Đơn hàng]], mở **Bộ lọc** và chọn **Xác nhận sau khi hết hạn** ((1)). Anh chị thấy mọi đơn được quản lý xác nhận khi đã quá ngày hết hạn.",
                        },
                        img: "filter",
                        legend: [
                            { en: "Confirmed after expiry", vi: "Xác nhận sau khi hết hạn" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "faq", icon: "circle-help", roles: ["all"],
        title: { en: "Questions", vi: "Hỏi đáp" },
        desc: { en: "Why was it blocked, why not.", vi: "Vì sao bị chặn, vì sao không." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions and answers", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [
                            ["I changed the expiration date and Odoo refused.", "On a quotation that has already expired, only a sales manager can change the expiration date. On a quotation that is still valid you can change it as before."],
                            ["The customer paid online after the expiration date.", "Payments and the customer portal are not blocked by this app, so the paid order is confirmed as usual."],
                            ["The quotation has no expiration date.", "Then it never expires and nothing is blocked."],
                            ["Can I switch it off for one person?", "No. It is on or off per company. Give that person the Sales **Administrator** right if they should decide."],
                        ],
                        vi: [
                            ["Tôi sửa ngày hết hạn mà Odoo không cho.", "Với báo giá đã hết hạn, chỉ quản lý bán hàng đổi được ngày hết hạn. Báo giá còn hiệu lực thì vẫn sửa như trước."],
                            ["Khách thanh toán trực tuyến sau ngày hết hạn.", "Ứng dụng không chặn thanh toán và cổng khách hàng, nên đơn đã trả tiền vẫn được xác nhận như thường."],
                            ["Báo giá không có ngày hết hạn.", "Vậy là không bao giờ hết hạn, không bị chặn."],
                            ["Tắt riêng cho một người được không?", "Không. Bật tắt theo công ty. Người cần quyết thì cấp quyền Bán hàng **Quản trị viên**."],
                        ],
                    } },
                ],
            },
        ],
    },
];
