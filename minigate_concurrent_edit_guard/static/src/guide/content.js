/** @odoo-module **/
// Concurrent Edit Guard — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Concurrent Edit Guard Guide", vi: "Hướng dẫn Chặn ghi đè khi hai người cùng sửa" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Concurrent Edit Guard", vi: "Cách dùng Chặn ghi đè khi hai người cùng sửa" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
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
                        en: "Two colleagues open the same customer. One changes the phone number and saves. The other still sees the old phone number, changes the address and saves a minute later. The new phone number is **lost** and nobody is told.",
                        vi: "Hai đồng nghiệp cùng mở một khách hàng. Một người sửa số điện thoại rồi lưu. Người kia vẫn thấy số cũ, sửa địa chỉ và lưu sau đó một phút. Số điện thoại mới bị **mất** mà không ai được báo.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "When you press **Save**, the app checks whether somebody else saved the same form after you opened it. If so, **nothing is saved**, a message tells you who and when, and the other person's work stays safe. If not, saving works as always.",
                        vi: "Khi bạn bấm **Lưu**, ứng dụng kiểm tra xem có ai khác đã lưu cùng phiếu đó sau lúc bạn mở không. Nếu có, **không lưu gì**, một thông báo cho biết ai và lúc nào, công sức của người kia vẫn còn nguyên. Nếu không, việc lưu diễn ra như bình thường.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Teams where several people edit the same customers, orders or products.",
                             "Companies that lost data to «last save wins» and want it to stop.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Nhóm có nhiều người cùng sửa một khách hàng, đơn hàng, sản phẩm.",
                             "Công ty từng mất dữ liệu vì «ai lưu sau thì đè lên» và muốn chấm dứt.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not merge two sets of changes, and it does not lock the form while somebody edits. It only stops the second save and tells you.",
                        vi: "Những gì ứng dụng **không** làm: không tự gộp hai phần sửa, và không khoá phiếu khi có người đang sửa. Ứng dụng chỉ chặn lần lưu thứ hai và báo cho bạn.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "users", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì" },
        desc: { en: "The message you get and what to do next.", vi: "Thông báo hiện ra và việc cần làm tiếp." },
        sections: [
            {
                id: "blocked", icon: "triangle-alert", title: { en: "When saving is stopped", vi: "Khi việc lưu bị chặn" },
                tasks: [
                    {
                        id: "msg", title: { en: "Read the message and save again", vi: "Đọc thông báo và lưu lại" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "A message appears", vi: "Thông báo hiện ra" },
                                t: {
                                    en: "You press **Save** and a window opens ((1)). It names the colleague who changed the form and the time. **Nothing of yours was saved** and their changes are safe.",
                                    vi: "Bạn bấm **Lưu** và một cửa sổ hiện ra ((1)). Cửa sổ cho biết đồng nghiệp nào đã sửa phiếu và vào lúc nào. **Chưa lưu gì của bạn** và thay đổi của người đó vẫn còn nguyên.",
                                },
                                img: "conflict",
                                legend: [
                                    { en: "Who changed the form, and when. Nothing was saved.", vi: "Ai đã sửa phiếu và lúc nào. Chưa lưu gì." },
                                ],
                            } },
                            { step: {
                                title: { en: "Keep what you typed", vi: "Giữ lại phần bạn đã gõ" },
                                t: {
                                    en: "Close the window. The text you typed is still on the screen ((1)): **copy it** before anything else.",
                                    vi: "Đóng cửa sổ. Chữ bạn vừa gõ vẫn còn trên màn hình ((1)): hãy **sao chép** trước khi làm gì khác.",
                                },
                                img: "kept",
                                legend: [
                                    { en: "What you typed is still here — copy it", vi: "Phần bạn đã gõ vẫn còn đây — hãy sao chép" },
                                ],
                            } },
                            { step: {
                                title: { en: "Reload, paste and save", vi: "Tải lại, dán và lưu" },
                                t: {
                                    en: "Reload the page (F5). You now see your colleague's changes. Type yours again ((1)) and press **Save**.",
                                    vi: "Tải lại trang (F5). Bạn sẽ thấy thay đổi của đồng nghiệp. Gõ lại phần của bạn ((1)) rồi bấm **Lưu**.",
                                },
                                img: "saved",
                                legend: [
                                    { en: "Your change is saved next to your colleague's", vi: "Thay đổi của bạn được lưu cùng với thay đổi của đồng nghiệp" },
                                ],
                            } },
                            { tip: {
                                en: "Not sure which of you is right? Call your colleague before saving — the message shows who it was.",
                                vi: "Chưa chắc ai đúng? Gọi đồng nghiệp trước khi lưu — thông báo cho biết đó là ai.",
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
        desc: { en: "Switch it off, or skip some kinds of forms.", vi: "Tắt đi, hoặc bỏ qua một số loại phiếu." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Concurrent Edit Guard** and press **Activate**. It works at once on every form of every app. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Chặn ghi đè** rồi bấm **Kích hoạt**. Ứng dụng chạy ngay trên mọi phiếu của mọi phân hệ. Không cần cài đặt gì thêm.",
                    } },
                ],
            },
            {
                id: "settings", icon: "sliders-horizontal", title: { en: "Switch off or skip forms", vi: "Tắt hoặc bỏ qua phiếu" },
                tasks: [
                    {
                        id: "opts", title: { en: "Open the settings", vi: "Mở cài đặt" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Find the two options", vi: "Tìm hai lựa chọn" },
                                t: {
                                    en: "Open [[Settings]] and scroll to **Concurrent Edit Guard**. Untick **Warn before overwriting** ((1)) to switch the app off for everybody. In **Skip these models** ((2)) type the technical names of the forms to leave alone, separated by commas.",
                                    vi: "Mở [[Cài đặt]] và kéo tới **Chặn ghi đè khi hai người cùng sửa**. Bỏ tick **Cảnh báo trước khi ghi đè** ((1)) để tắt ứng dụng cho mọi người. Ở **Bỏ qua các loại phiếu này** ((2)) gõ tên kỹ thuật của các loại phiếu cần bỏ qua, cách nhau bằng dấu phẩy.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "**Warn before overwriting**", vi: "**Cảnh báo trước khi ghi đè**" },
                                    { en: "**Skip these models**, for example `sale.order,res.partner`", vi: "**Bỏ qua các loại phiếu này**, ví dụ `sale.order,res.partner`" },
                                ],
                            } },
                            { ok: {
                                en: "Press **Save** in Settings. The change is immediate, nobody needs to reload.",
                                vi: "Bấm **Lưu** trong Cài đặt. Có hiệu lực ngay, không ai phải tải lại trang.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này" },
                blocks: [
                    { p: {
                        en: "In [[Settings]], open the menu **Users & Companies** and choose **Guide**.",
                        vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** rồi chọn **Hướng dẫn**.",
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
                        en: [["I got the message but nobody else was editing", "Someone or something saved the form after you opened it, for example an automatic action or an import. Reload the page and try again."],
                             ["Does it work if I open the same form in two tabs?", "No. Your own saves are never blocked, only saves that follow somebody else's."],
                             ["Does it slow Odoo down?", "No. It adds one small check when you press Save."],
                             ["Does it change my data?", "No. It adds no table and no box. Uninstalling the app removes the check."],
                             ["Does it need internet?", "No. Everything runs on your own Odoo."]],
                        vi: [["Tôi nhận thông báo mà không ai đang sửa", "Có người hoặc có việc tự động đã lưu phiếu sau lúc bạn mở, ví dụ một thao tác tự động hay nhập dữ liệu. Tải lại trang rồi thử lại."],
                             ["Mở cùng một phiếu ở hai thẻ trình duyệt thì sao?", "Ứng dụng không chặn. Lần lưu của chính bạn không bao giờ bị chặn, chỉ chặn khi sau lần lưu của người khác."],
                             ["Có làm Odoo chậm đi không?", "Không. Chỉ thêm một lần kiểm tra nhỏ khi bấm Lưu."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Không thêm bảng, không thêm ô. Gỡ ứng dụng là hết kiểm tra."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
