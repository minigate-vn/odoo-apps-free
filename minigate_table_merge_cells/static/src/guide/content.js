/** @odoo-module **/
// Merge & Split Table Cells — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Merge & Split Table Cells Guide", vi: "Hướng dẫn Gộp và tách ô bảng" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Merge & Split Table Cells", vi: "Cách dùng Gộp và tách ô bảng" },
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
        desc: { en: "Why the app was made and where it works.", vi: "Ứng dụng sinh ra để làm gì và dùng ở đâu." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "Tables in the text editor of Odoo (notes, product descriptions, quotation terms, Knowledge, emails) cannot merge cells. A title over three columns, or one cell two lines high, had to be copied from Word or Google Docs — and once in Odoo it could not be split again.",
                        vi: "Bảng trong trình soạn thảo của Odoo (ghi chú, mô tả sản phẩm, điều khoản báo giá, Kiến thức, thư) không gộp được ô. Muốn một tiêu đề trải qua ba cột, hay một ô cao hai dòng, phải chép từ Word hoặc Google Docs sang — và vào Odoo rồi thì không tách lại được.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["Select a block of cells, then press **Merge cells** in the toolbar: they become one cell.",
                             "Put the cursor in a merged cell, then press **Split cell**: it is split back into single cells.",
                             "The text of every cell is kept, in the first cell. **Ctrl+Z** undoes it."],
                        vi: ["Bôi chọn một khối ô rồi bấm **Gộp ô** trên thanh công cụ: các ô thành một ô.",
                             "Đặt con trỏ trong ô đã gộp rồi bấm **Tách ô**: ô trở lại thành các ô rời.",
                             "Chữ của mọi ô được giữ lại, gom vào ô đầu. **Ctrl+Z** để hoàn tác."],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai" } },
                    { list: {
                        en: ["Sales people who write price tables and terms in quotations", "Anyone who writes notes, product descriptions or internal documents with tables"],
                        vi: ["Bán hàng viết bảng giá, điều khoản trong báo giá", "Ai viết ghi chú, mô tả sản phẩm hay tài liệu nội bộ có bảng"],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it adds no other table tools (colours, borders…). Odoo 20 already has merge and split, so this app is for Odoo 17, 18 and 19.",
                        vi: "Những gì ứng dụng **không** làm: không thêm công cụ bảng khác (tô màu, kẻ viền…). Odoo 20 đã có sẵn gộp và tách ô, nên ứng dụng này dành cho Odoo 17, 18 và 19.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "use", icon: "table-2", roles: ["user"],
        title: { en: "Merge and split cells", vi: "Gộp và tách ô" },
        desc: { en: "Two buttons in the toolbar of the text editor.", vi: "Hai nút trên thanh công cụ của trình soạn thảo." },
        sections: [
            {
                id: "merge", icon: "git-merge", title: { en: "Merge cells", vi: "Gộp ô" },
                tasks: [
                    {
                        id: "merge_cells", title: { en: "Merge a block of cells", vi: "Gộp một khối ô" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Select the cells", vi: "Chọn các ô" },
                                t: {
                                    en: "In any text with a table — here the **Notes** of a contact — drag the mouse from the first cell to the last one. The cells turn blue ((1)). Press **Merge cells** ((2)) in the toolbar.",
                                    vi: "Trong bất kỳ ô soạn thảo nào có bảng — ở đây là **Ghi chú** của một liên hệ — kéo chuột từ ô đầu đến ô cuối. Các ô được tô xanh ((1)). Bấm **Gộp ô** ((2)) trên thanh công cụ.",
                                },
                                img: "merge_select",
                                legend: [
                                    { en: "The selected cells", vi: "Các ô đã chọn" },
                                    { en: "**Merge cells**", vi: "**Gộp ô**" },
                                ],
                                tip: {
                                    en: "The cells must make a full rectangle (2 × 2, 1 × 3…). If not, the button does not appear.",
                                    vi: "Các ô phải thành một hình chữ nhật đủ (2 × 2, 1 × 3…). Nếu không, nút không hiện.",
                                },
                            } },
                            { step: {
                                title: { en: "One cell", vi: "Thành một ô" },
                                t: {
                                    en: "The cells are now one cell ((1)) and the text of each cell is kept inside it. Save as usual.",
                                    vi: "Các ô đã thành một ô ((1)), chữ của từng ô vẫn còn trong đó. Lưu phiếu như thường lệ.",
                                },
                                img: "merge_done",
                                legend: [
                                    { en: "The merged cell", vi: "Ô đã gộp" },
                                ],
                            } },
                            { tip: { en: "Wrong cells? Press **Ctrl+Z** to undo.", vi: "Gộp nhầm? Bấm **Ctrl+Z** để hoàn tác." } },
                        ],
                    },
                ],
            },
            {
                id: "split", icon: "columns-3", title: { en: "Split a cell", vi: "Tách ô" },
                tasks: [
                    {
                        id: "split_cell", title: { en: "Split a merged cell", vi: "Tách một ô đã gộp" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Put the cursor in the merged cell", vi: "Đặt con trỏ vào ô đã gộp" },
                                t: {
                                    en: "Select a word in the merged cell ((1)). Press **Split cell** ((2)) in the toolbar. The cell becomes single cells again; the text stays in the first one.",
                                    vi: "Bôi chọn một chữ trong ô đã gộp ((1)). Bấm **Tách ô** ((2)) trên thanh công cụ. Ô trở lại thành các ô rời; chữ nằm ở ô đầu.",
                                },
                                img: "split",
                                legend: [
                                    { en: "The merged cell", vi: "Ô đã gộp" },
                                    { en: "**Split cell**", vi: "**Tách ô**" },
                                ],
                            } },
                            { tip: {
                                en: "In Odoo 18 and 19 you can also type **/** in the merged cell and choose **Split cell**.",
                                vi: "Ở Odoo 18 và 19 cũng có thể gõ **/** trong ô đã gộp rồi chọn **Tách ô**.",
                            } },
                            { warn: {
                                en: "Adding or removing rows and columns does not know about merged cells. On a table with merged cells, **split the cells first**, add or remove the rows or columns, then merge again.",
                                vi: "Việc thêm hoặc xoá dòng, cột không tính đến ô đã gộp. Với bảng có ô gộp, hãy **tách ô trước**, thêm hoặc xoá dòng, cột, rồi gộp lại.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Merge & Split Table Cells** and press **Activate**. Nothing else to set up: the buttons appear in every text editor of Odoo. This guide is in [[Settings › Users & Companies › Guide]].",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Merge & Split Table Cells** rồi bấm **Kích hoạt**. Không phải cài đặt gì thêm: hai nút có ở mọi ô soạn thảo của Odoo. Hướng dẫn này ở [[Thiết lập › Người dùng & Công ty › Hướng dẫn]].",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [["Where does it work?", "In every text editor of Odoo that can hold a table: notes, descriptions, quotation terms, Knowledge, emails."],
                             ["Is the text of the merged cells lost?", "No. It is moved into the first cell, one cell after the other."],
                             ["Can I merge cells that are not side by side?", "No. The cells must make a full rectangle."],
                             ["Do I need it on Odoo 20?", "No. Odoo 20 already has merge and split."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo."]],
                        vi: [["Dùng được ở đâu?", "Ở mọi ô soạn thảo của Odoo có thể chèn bảng: ghi chú, mô tả, điều khoản báo giá, Kiến thức, thư."],
                             ["Chữ trong các ô gộp có mất không?", "Không. Chữ được dồn vào ô đầu, lần lượt từng ô."],
                             ["Gộp được các ô không liền nhau không?", "Không. Các ô phải thành một hình chữ nhật đủ."],
                             ["Odoo 20 có cần không?", "Không. Odoo 20 đã có sẵn gộp và tách ô."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của anh chị."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc." } },
                ],
            },
        ],
    },
];
