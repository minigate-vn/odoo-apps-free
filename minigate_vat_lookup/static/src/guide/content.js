/** @odoo-module **/
// Tax Code Lookup — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Tax Code Lookup Guide", vi: "Hướng dẫn Tra mã số thuế" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: tax code, duplicate, branch…", vi: "Tìm: mã số thuế, trùng, chi nhánh…" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Tax Code Lookup", vi: "Cách dùng Tra mã số thuế" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from **Contacts › Tax Code Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở **Liên hệ › Hướng dẫn tra MST**.",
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
    // ------------------------------------------------------------------ 1
    {
        id: "start", icon: "flag", roles: ["all"],
        title: { en: "Getting started", vi: "Bắt đầu" },
        desc: { en: "Why the app was made and where to find it.", vi: "Ứng dụng sinh ra để làm gì và nằm ở đâu." },
        sections: [
            {
                // Nguyên tắc mục 0 — cùng nội dung với du_an/321_ba_module_chuan_moi/tra_mst/GIOI_THIEU.md, trang Odoo Apps, video MST-0
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "When a new customer comes in, staff open the tax authority or company register website, copy the company name, copy the address, pick the province and paste it all into Odoo. Typing by hand often gets a letter or an accent wrong. When two people enter the same customer, you end up with two cards, and quotes and invoices are split between them.",
                        vi: "Có khách mới, nhân viên phải mở trang tra cứu của cơ quan thuế hay cơ quan đăng ký doanh nghiệp, chép tên công ty, chép địa chỉ, chọn tỉnh rồi dán vào Odoo. Gõ tay thì hay sai một chữ, sai dấu. Hai người cùng nhập một khách là thành hai thẻ, báo giá và hoá đơn nằm lẫn hai nơi.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { p: {
                        en: "Type the tax code on the contact card: Odoo asks the register of that country (for Vietnam, the private service Casso) and fills in the registered name, address and status. If the tax code already exists, Odoo tells you at once and does not let you save a second card. If the email or phone number is already on another card, Odoo warns you.",
                        vi: "Gõ mã số thuế vào thẻ liên hệ: Odoo hỏi nơi đăng ký của nước đó (với Việt Nam là dịch vụ tư nhân Casso) rồi tự điền tên đã đăng ký, địa chỉ và tình trạng. Mã số thuế đã có thì Odoo báo ngay và không cho lưu thẻ thứ hai. Email hoặc số điện thoại đã có ở thẻ khác thì Odoo nhắc.",
                    } },
                    { ok: { en: "Less typing, fewer mistakes, one card per customer.", vi: "Ít gõ tay hơn, ít sai hơn, mỗi khách chỉ một thẻ." } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Sales, accounting and customer service staff who add companies (customers or suppliers).",
                             "Companies with customers or suppliers in Vietnam, the European Union, the United Kingdom, Norway, Switzerland, Taiwan, Japan or Australia."],
                        vi: ["Nhân viên bán hàng, kế toán, chăm sóc khách hàng — ai thêm công ty (khách hàng hay nhà cung cấp).",
                             "Công ty có khách hàng hay nhà cung cấp ở Việt Nam, Liên minh châu Âu, Anh, Na Uy, Thuỵ Sĩ, Đài Loan, Nhật Bản hoặc Úc."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not file tax returns or check e-invoices, and it does not check personal tax codes. Countries not in the list: duplicate check only. The details come from the registers (for Vietnam, the private service Casso), so it needs internet. If a register is down, you can still type by hand as before.",
                        vi: "Những gì ứng dụng **không** làm: không nộp tờ khai, không kiểm tra hoá đơn điện tử, không tra mã số thuế cá nhân. Nước không có trong danh sách: chỉ chặn trùng. Thông tin lấy từ nơi đăng ký (với Việt Nam là dịch vụ tư nhân Casso) nên cần có mạng. Nơi đó ngừng thì anh chị vẫn gõ tay được như cũ.",
                    } },
                ],
            },
            {
                id: "where", icon: "map-pin", title: { en: "Where to find it", vi: "Nằm ở đâu" },
                blocks: [
                    { p: {
                        en: "Nothing new to learn: the app works inside the contact card you already use.",
                        vi: "Không có màn hình mới phải học: ứng dụng chạy ngay trong thẻ liên hệ anh chị vẫn dùng.",
                    } },
                    { img: "where", legend: [
                        { en: "The **Tax ID** box: type the tax code here", vi: "Ô **Mã số thuế**: gõ mã số thuế vào đây" },
                        { en: "This guide: **Contacts › Tax Code Guide**", vi: "Hướng dẫn này: **Liên hệ › Hướng dẫn tra MST**" },
                    ] },
                    { tip: {
                        en: "The same box is on customers and suppliers opened from Sales, Purchase or Invoicing.",
                        vi: "Ô này cũng có ở khách hàng, nhà cung cấp mở từ Bán hàng, Mua hàng hay Hoá đơn.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------ 2
    {
        id: "daily", icon: "sun", roles: ["user"],
        title: { en: "Every day", vi: "Dùng hằng ngày" },
        desc: { en: "Add a company from its tax code, and what to do when Odoo says it already exists.", vi: "Thêm công ty bằng mã số thuế, và làm gì khi Odoo báo đã có." },
        sections: [
            {
                id: "add", icon: "building-2", title: { en: "Add a company", vi: "Thêm một công ty" },
                tasks: [
                    {
                        id: "new", title: { en: "Add a company from its tax code", vi: "Thêm công ty bằng mã số thuế" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open a new contact", vi: "Mở một liên hệ mới" },
                                t: { en: "Open **Contacts** and click **New** ((1)).", vi: "Mở **Liên hệ** rồi bấm **Mới** ((1))." },
                                img: "new_open",
                                legend: [{ en: "**New**", vi: "**Mới**" }],
                            } },
                            { step: {
                                title: { en: "Type the tax code", vi: "Gõ mã số thuế" },
                                t: { en: "Type the 10 digits in **Tax ID** ((1)) and move to the next box. Usually within a few seconds, Odoo fills in the name ((2)), the address and province ((3)) and the taxpayer status ((4)).",
                                     vi: "Gõ 10 số vào ô **Mã số thuế** ((1)) rồi sang ô khác. Thường chỉ vài giây là Odoo tự điền tên ((2)), địa chỉ và tỉnh/thành ((3)), tình trạng người nộp thuế ((4))." },
                                img: "new_type",
                                legend: [
                                    { en: "**Tax ID**: the 10 digits", vi: "**Mã số thuế**: 10 số" },
                                    { en: "Company name, filled in", vi: "Tên công ty, tự điền" },
                                    { en: "Address and province, filled in", vi: "Địa chỉ và tỉnh/thành, tự điền" },
                                    { en: "**Tax ID Status**", vi: "**Tình trạng MST**" },
                                ],
                                tip: { en: "Spaces and the letters VN do not matter: «VN 0319 717 320» works too.", vi: "Có dấu cách hay chữ VN cũng được: gõ «VN 0319 717 320» vẫn tra được." },
                            } },
                            { tip: {
                                en: "Odoo waits for the lookup service for about 4 seconds at most, then lets you go on: a small message says it did not answer. Fill in the form by hand, or type a name and click **Look up tax ID** to try again.",
                                vi: "Odoo chờ dịch vụ tra cứu tối đa khoảng 4 giây rồi để anh chị làm tiếp: có thông báo nhỏ là dịch vụ không trả lời. Anh chị gõ tay, hoặc gõ tên rồi bấm **Tra MST** để thử lại.",
                            } },
                            { step: {
                                title: { en: "Check and save", vi: "Xem lại rồi lưu" },
                                t: { en: "Add the email and phone, then click the save icon ((1)).", vi: "Thêm email, số điện thoại rồi bấm nút lưu ((1))." },
                                img: "new_save",
                                legend: [{ en: "Save", vi: "Lưu" }],
                            } },
                            { warn: {
                                en: "If the status is shown in red, the company is no longer active (stopped or closed). Check before you sell on credit.",
                                vi: "Tình trạng hiện màu đỏ là công ty không còn hoạt động (tạm ngừng hoặc đã đóng). Kiểm tra lại trước khi bán chịu.",
                            } },
                        ],
                    },
                    {
                        id: "refresh", title: { en: "Get the latest details again", vi: "Lấy lại thông tin mới nhất" }, roles: ["user"],
                        blocks: [
                            { p: {
                                en: "Companies move or change their name. Open the contact and click **Look up tax ID** ((1)): the name, address and status are replaced by the latest details, and the date ((2)) is updated.",
                                vi: "Công ty có thể chuyển địa chỉ hay đổi tên. Mở liên hệ rồi bấm **Tra MST** ((1)): tên, địa chỉ và tình trạng được thay bằng thông tin mới nhất, ngày tra ((2)) được cập nhật.",
                            } },
                            { img: "lookup", legend: [
                                { en: "**Look up tax ID**", vi: "**Tra MST**" },
                                { en: "**Tax ID Checked On**", vi: "**Tra MST lúc**" },
                            ] },
                            { p: {
                                en: "While you type a tax code in a new contact, Odoo may use an answer it received in the last 24 hours (10 minutes when the number was unknown). This button always asks the service again and can take longer: up to about 10 seconds for each request.",
                                vi: "Khi anh chị gõ mã số thuế ở liên hệ mới, Odoo có thể dùng lại kết quả đã nhận trong 24 giờ gần nhất (10 phút nếu lúc đó không tìm thấy mã). Nút này luôn hỏi lại dịch vụ nên có thể lâu hơn: tối đa khoảng 10 giây cho mỗi lần gọi.",
                            } },
                            { warn: {
                                en: "This button writes over the name and address you typed. Use it only when you want the official details.",
                                vi: "Nút này ghi đè tên và địa chỉ anh chị đã gõ. Chỉ bấm khi muốn lấy đúng thông tin đã đăng ký.",
                            } },
                        ],
                    },
                    {
                        id: "branch", title: { en: "Branches", vi: "Chi nhánh" }, roles: ["user"],
                        blocks: [
                            { p: {
                                en: "A branch has its own tax code: the company's 10 digits, a dash and 3 more digits, for example **0319717320-001**. Type it the same way. A branch is a separate company in Odoo, so it is not counted as a duplicate.",
                                vi: "Chi nhánh có mã số thuế riêng: 10 số của công ty, gạch ngang và thêm 3 số, ví dụ **0319717320-001**. Gõ giống như trên. Chi nhánh là một công ty riêng trong Odoo nên không bị tính là trùng.",
                            } },
                            { tip: {
                                en: "People who work at a company (added under **Contacts** in the company card) share its tax code. They are never counted as duplicates.",
                                vi: "Người làm ở công ty (thêm trong thẻ công ty, ở thẻ **Liên hệ**) dùng chung mã số thuế của công ty. Họ không bao giờ bị tính là trùng.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "dupes", icon: "shield-alert", title: { en: "When Odoo says «already exists»", vi: "Khi Odoo báo «đã có»" },
                tasks: [
                    {
                        id: "same-code", title: { en: "The tax code is already used", vi: "Mã số thuế đã có" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Read the message", vi: "Đọc thông báo" },
                                t: { en: "As soon as you type the tax code, Odoo shows the card that already has it ((1)). Click **Close** ((2)).",
                                     vi: "Vừa gõ mã số thuế, Odoo báo thẻ nào đã có mã này ((1)). Bấm **Đóng** ((2))." },
                                img: "dup_vat",
                                legend: [
                                    { en: "The card that already has this tax code", vi: "Thẻ đã có mã số thuế này" },
                                    { en: "**Close**", vi: "**Đóng**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Open the existing card", vi: "Mở thẻ đã có" },
                                t: { en: "Click **Discard** to drop the new card, then search for the company in **Contacts** and work on that card.",
                                     vi: "Bấm **Huỷ bỏ** để bỏ thẻ mới, rồi tìm công ty đó trong **Liên hệ** và làm tiếp trên thẻ cũ." },
                            } },
                            { step: {
                                title: { en: "If you still click save", vi: "Nếu vẫn bấm lưu" },
                                t: { en: "Odoo refuses and tells you again which card to open ((1)). Nothing is saved.",
                                     vi: "Odoo không cho lưu và nhắc lại thẻ nào cần mở ((1)). Không có gì được lưu." },
                                img: "dup_block",
                                legend: [{ en: "The message: open that card instead", vi: "Thông báo: mở thẻ đó thay vì tạo mới" }],
                            } },
                        ],
                    },
                    {
                        id: "same-email", title: { en: "The email or phone is already used", vi: "Email hoặc số điện thoại đã có" }, roles: ["user"],
                        blocks: [
                            { p: {
                                en: "When the email ((1)) or phone number of a new contact is already on another card, Odoo shows a warning ((2)). This is only a reminder: two people may really share an office phone. Check, then click **Close** and carry on, or open the other card.",
                                vi: "Email ((1)) hoặc số điện thoại của liên hệ mới đã có ở thẻ khác thì Odoo nhắc ((2)). Đây chỉ là lời nhắc: hai người có thể dùng chung điện thoại văn phòng. Xem lại rồi bấm **Đóng** để làm tiếp, hoặc mở thẻ kia.",
                            } },
                            { img: "dup_email", legend: [
                                { en: "Email typed", vi: "Email vừa gõ" },
                                { en: "The card that already uses it", vi: "Thẻ đã dùng email này" },
                            ] },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------ 3
    {
        id: "settings", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt" },
        desc: { en: "For the administrator: countries, keys and what is sent.", vi: "Cho Quản trị: các nước, khoá và những gì gửi đi." },
        sections: [
            {
                id: "countries", icon: "globe", title: { en: "Countries and keys", vi: "Các nước và khoá" },
                blocks: [
                    { p: {
                        en: "Most countries have their own official register; Vietnam uses Casso, a private service that is not a tax authority. Open **Contacts › Configuration › Tax ID Sources** to see them, turn one off, or type your key.",
                        vi: "Hầu hết các nước có nơi đăng ký chính thức riêng; Việt Nam dùng Casso, một dịch vụ tư nhân, không phải cơ quan thuế. Mở **Liên hệ › Cấu hình › Nguồn tra MST** để xem, tắt một nguồn hoặc nhập khoá."
                    } },
                    { table: {
                        head: { en: ["Country", "Fills in", "Key"], vi: ["Nước", "Tự điền", "Khoá"] },
                        rows: {
                            en: [["Vietnam", "Name, address, province, status", "Free key (Casso, a private service). The old VietQR service (no key) is off when installed and may stop at any time"],
                                 ["27 EU countries + Northern Ireland", "Valid or not; name and address where the country shares them (not Germany, Spain)", "No key"],
                                 ["United Kingdom", "Name, address", "Free key (HMRC)"],
                                 ["Norway", "Name, address, status", "No key"],
                                 ["Switzerland", "Name, address, canton", "No key. Off when installed: read the register's terms before you switch it on"],
                                 ["Taiwan", "Name, address, status", "No key"],
                                 ["Japan", "Name, address, prefecture", "Free application ID (National Tax Agency)"],
                                 ["Australia", "Name, state, postcode", "Free GUID (ABN Lookup)"],
                                 ["Other countries", "Nothing (duplicate check only)", "—"]],
                            vi: [["Việt Nam", "Tên, địa chỉ, tỉnh, tình trạng", "Khoá miễn phí (Casso, dịch vụ tư nhân). Dịch vụ VietQR cũ (không cần khoá) tắt sẵn khi cài và có thể ngừng bất cứ lúc nào"],
                                 ["27 nước EU + Bắc Ireland", "Hợp lệ hay không; tên, địa chỉ nếu nước đó cho (Đức, Tây Ban Nha không cho)", "Không cần khoá"],
                                 ["Anh", "Tên, địa chỉ", "Khoá miễn phí (HMRC)"],
                                 ["Na Uy", "Tên, địa chỉ, tình trạng", "Không cần khoá"],
                                 ["Thuỵ Sĩ", "Tên, địa chỉ, bang", "Không cần khoá. Tắt sẵn khi cài: đọc điều khoản của nơi đăng ký trước khi bật"],
                                 ["Đài Loan", "Tên, địa chỉ, tình trạng", "Không cần khoá"],
                                 ["Nhật Bản", "Tên, địa chỉ, tỉnh", "Mã ứng dụng miễn phí (Cục Thuế Nhật)"],
                                 ["Úc", "Tên, bang, mã bưu chính", "GUID miễn phí (ABN Lookup)"],
                                 ["Nước khác", "Không điền (chỉ chặn trùng)", "—"]],
                        },
                    } },
                    { img: "sources", legend: [
                        { en: "Turn a source on or off", vi: "Bật hoặc tắt một nguồn" },
                        { en: "Column **Key**: ticked = type your own key before it works", vi: "Cột **Khoá**: có dấu = phải nhập khoá riêng mới chạy" },
                    ] },
                    { h: { en: "Type a key", vi: "Nhập khoá" } },
                    { steps: [
                        { t: { en: "Ask the register for a key (free). The note of each source says where. MINIGATE does not give keys: each company uses its own.", vi: "Xin khoá ở nơi đăng ký (miễn phí). Ghi chú của từng nguồn cho biết xin ở đâu. MINIGATE không cấp khoá: mỗi công ty dùng khoá của mình." } },
                        { t: { en: "Open the source, type the key ((1)), then click **Test** ((2)). A green message with a company name means it works.", vi: "Mở nguồn, nhập khoá ((1)), rồi bấm **Thử** ((2)). Hiện thông báo xanh có tên công ty là chạy được." }, img: "source_form",
                          legend: [{ en: "The key", vi: "Khoá" }, { en: "**Test**", vi: "**Thử**" }] },
                    ] },
                    { ok: {
                        en: "Only the tax code is sent to the register. Names, emails, phone numbers and the rest of your contacts never leave your Odoo. It does not copy the separate owner, director or representative fields of a register. For a sole trader, the registered business name may be the person's own name.",
                        vi: "Chỉ mã số thuế được gửi đi. Tên, email, số điện thoại và các thông tin khác của khách không ra khỏi Odoo của anh chị. Ứng dụng không chép các ô riêng về chủ sở hữu, giám đốc hay người đại diện mà nơi đăng ký trả về. Với hộ hay cá nhân kinh doanh, tên đã đăng ký có thể chính là tên người."
                    } },
                    { h: { en: "Required credits", vi: "Câu ghi nguồn bắt buộc" } },
                    { p: {
                        en: "The data of Norway, Taiwan and Japan comes with a licence that asks you to show a credit wherever you use it. Open the source: the box **Required Credit** gives the exact text. Copy it, word for word, to documents or pages you build from that data.",
                        vi: "Dữ liệu của Na Uy, Đài Loan và Nhật Bản đi kèm giấy phép yêu cầu ghi nguồn ở mọi nơi dùng dữ liệu. Mở nguồn: ô **Câu ghi nguồn bắt buộc** có câu chính xác. Chép nguyên văn câu đó vào tài liệu hay trang làm từ dữ liệu này."
                    } },
                    { table: {
                        head: { en: ["Country", "Credit to show"], vi: ["Nước", "Câu phải ghi"] },
                        rows: {
                            en: [["Norway", "Contains data under the Norwegian licence for Open Government data (NLOD) distributed by the Brønnøysund Register Centre (Brønnøysundregistrene)."],
                                 ["Taiwan", "經濟部商業發展署 2026 公司登記基本資料-應用一 — 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license"],
                                 ["Japan", "このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、サービスの内容は国税庁によって保証されたものではない (This service uses the NTA Corporate Number System Web-API, but its content is not guaranteed by the National Tax Agency.)"]],
                            vi: [["Na Uy", "Contains data under the Norwegian licence for Open Government data (NLOD) distributed by the Brønnøysund Register Centre (Brønnøysundregistrene)."],
                                 ["Đài Loan", "經濟部商業發展署 2026 公司登記基本資料-應用一 — 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license"],
                                 ["Nhật Bản", "このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、サービスの内容は国税庁によって保証されたものではない (Dịch vụ này dùng Web-API Hệ thống mã số pháp nhân của Cục Thuế Nhật, nội dung không được Cục Thuế Nhật bảo đảm.)"]],
                        },
                    } },
                    { warn: {
                        en: "The registers do not endorse this app or guarantee their data. Check important data before you rely on it. Do not use the app to look up private individuals or to build marketing lists.",
                        vi: "Các nơi đăng ký không bảo trợ ứng dụng này và không bảo đảm dữ liệu của họ. Kiểm tra lại dữ liệu quan trọng trước khi dùng. Không dùng ứng dụng để tra cá nhân hay lập danh sách tiếp thị."
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [
                            ["I typed the tax code but nothing was filled in.", "Check the country of the contact (or write the country letters before the number, e.g. BE0477472701), that the number is complete (Vietnam: 10 digits, branches 10 digits - 3 digits) and that the name box was empty — Odoo does not overwrite a name you already typed. If it still does not work, the lookup service may be slow or your Odoo has no internet: wait a minute, type a name and click **Look up tax ID**, or type the details by hand."],
                            ["The message says «Could not look up tax code».", "The service did not answer or does not know this tax code (a new company may take a few days to appear). Check the number on the paper from the customer."],
                            ["Odoo used to suggest companies in the Tax ID box. Where did that go?", "On a contact, the Tax ID box now uses only the registers of this app, so the registered name is never replaced. Odoo’s own suggestions (**Partner Autocomplete**) are still there in the **Name** box. Picking one of them saves the contact with Odoo’s details."],
                            ["Two old cards already have the same tax code. What now?", "The app does not change old cards. Merge them with Odoo's own tool: select both in **Contacts**, then **Actions › Merge**."],
                            ["Does it work for people (personal tax codes)?", "No. It looks up companies and branches only. A Vietnamese 12-digit number (a person or a household business) is refused before anything is sent: type those details by hand. In other countries a sole trader can have a tax ID too, and the registered name may be the person's own name."],
                            ["Which countries does it look up?", "Vietnam, the 27 EU countries and Northern Ireland, the United Kingdom, Norway, Switzerland, Taiwan, Japan and Australia (see **Countries and keys**). For other countries the tax code is saved as you type it and only the duplicate check works."],
                            ["A German or Spanish company: only «Valid VAT number», no name?", "These countries confirm the number but do not share the name. Type the name by hand."],
                            ["Does it cost anything?", "No. The app is free and the registers are free; some ask you to request a free key."],
                        ],
                        vi: [
                            ["Tôi gõ mã số thuế mà không thấy tự điền.", "Kiểm tra nước của liên hệ (hoặc ghi chữ nước trước số, ví dụ BE0477472701), mã đủ số (Việt Nam: 10 số, chi nhánh 10 số - 3 số) và ô tên đang trống — Odoo không ghi đè tên anh chị đã gõ. Vẫn không được thì có thể dịch vụ tra cứu đang chậm hoặc Odoo không có mạng: đợi một phút, gõ tên rồi bấm **Tra MST**, hoặc gõ tay hết."],
                            ["Thông báo «Không tra được MST».", "Dịch vụ không trả lời hoặc chưa có mã số thuế này (công ty mới lập có thể vài ngày sau mới có). Kiểm tra lại số trên giấy khách gửi."],
                            ["Trước đây Odoo gợi ý công ty ở ô Mã số thuế. Giờ gợi ý ở đâu?", "Trên thẻ liên hệ, ô Mã số thuế chỉ dùng nguồn tra cứu của ứng dụng này, nên tên đã đăng ký không bị thay. Gợi ý của Odoo (**Partner Autocomplete**) vẫn có ở ô **Tên**. Chọn một gợi ý ở đó thì thẻ được lưu theo thông tin của Odoo."],
                            ["Hai thẻ cũ đã trùng mã số thuế. Làm sao?", "Ứng dụng không sửa thẻ cũ. Gộp bằng công cụ có sẵn của Odoo: chọn cả hai trong **Liên hệ**, rồi **Tác vụ › Gộp**."],
                            ["Có tra được mã số thuế cá nhân không?", "Không. Chỉ tra công ty và chi nhánh. Mã 12 số (cá nhân, hộ kinh doanh) bị từ chối ngay, không gửi đi đâu: anh chị gõ tay thông tin. Ở nước khác, hộ cá thể cũng có thể có mã số thuế và tên đã đăng ký có thể mang tên người."],
                            ["Tra được những nước nào?", "Việt Nam, 27 nước EU và Bắc Ireland, Anh, Na Uy, Thuỵ Sĩ, Đài Loan, Nhật Bản và Úc (xem **Các nước và khoá**). Nước khác: mã số thuế vẫn lưu như anh chị gõ, chỉ có chặn trùng."],
                            ["Công ty Đức, Tây Ban Nha: chỉ hiện «Valid VAT number», không có tên?", "Các nước này chỉ xác nhận số hợp lệ, không cho tên. Anh chị gõ tên bằng tay."],
                            ["Có tốn tiền không?", "Không. Ứng dụng miễn phí, các nơi tra cứu cũng miễn phí; vài nơi yêu cầu xin khoá miễn phí."],
                        ],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
