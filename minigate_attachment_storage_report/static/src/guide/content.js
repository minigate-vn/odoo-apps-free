/** @odoo-module **/
// Attachment Storage Report — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Attachment Storage Guide", vi: "Hướng dẫn dung lượng tệp" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use the Attachment Storage Report", vi: "Cách dùng Báo cáo dung lượng tệp" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu [[Settings › Attachment Storage › Guide]].",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu [[Cài đặt › Dung lượng tệp › Hướng dẫn]].",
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
        desc: { en: "Why the report was made and where to find it.", vi: "Báo cáo sinh ra để làm gì, mở ở đâu." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây" } },
                    { p: {
                        en: "The disk and the backups keep growing and nobody knows why. Odoo shows the size of one file at a time only.",
                        vi: "Ổ đĩa và bản sao lưu cứ to dần mà không ai biết vì sao. Odoo chỉ cho xem dung lượng từng tệp một.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này" } },
                    { list: {
                        en: ["See at a glance which documents, file types and months take the most space.",
                             "Find the largest files and open the document they belong to.",
                             "Read only: the report never deletes or changes a file."],
                        vi: ["Xem ngay loại phiếu, kiểu tệp và tháng nào chiếm nhiều chỗ nhất.",
                             "Tìm các tệp lớn nhất và mở phiếu chứa tệp đó.",
                             "Chỉ để xem: báo cáo không xoá, không đổi tệp nào."],
                    } },
                    { tip: {
                        en: "Administrators see the menu [[Settings › Attachment Storage]]. To let an IT person read the report without being administrator, give them the group **Attachment Storage: read the report**.",
                        vi: "Quản trị viên thấy menu [[Cài đặt › Dung lượng tệp]]. Muốn cho một người lo máy chủ xem báo cáo mà không làm quản trị, cấp cho họ nhóm **Dung lượng tệp: xem báo cáo**.",
                    } },
                ],
            },
            {
                id: "words", icon: "list-checks", title: { en: "What the columns mean", vi: "Các cột nghĩa là gì" },
                blocks: [
                    { table: {
                        head: { en: ["Column", "Meaning"], vi: ["Cột", "Nghĩa"] },
                        rows: {
                            en: [["Size (MB)", "Size of each attachment, added up"],
                                 ["Disk size (MB)", "Space really used: a file attached to several documents is counted once"],
                                 ["Document type", "Where the file is attached: Contact, Sales Order, Invoice..."],
                                 ["File type", "Images, PDF, office documents, video, archives..."],
                                 ["Stored in", "File store (folder on the server) or database"],
                                 ["Shared file", "The same file is attached to several documents"]],
                            vi: [["Dung lượng (MB)", "Dung lượng từng tệp đính kèm, cộng lại"],
                                 ["Dung lượng trên đĩa (MB)", "Chỗ thật sự dùng: một tệp gắn vào nhiều phiếu chỉ tính một lần"],
                                 ["Loại phiếu", "Tệp gắn vào đâu: Liên hệ, Đơn bán hàng, Hoá đơn..."],
                                 ["Kiểu tệp", "Hình ảnh, PDF, văn phòng, video, tệp nén..."],
                                 ["Nơi lưu", "Kho tệp (thư mục trên máy chủ) hoặc cơ sở dữ liệu"],
                                 ["Tệp dùng chung", "Cùng một tệp gắn vào nhiều phiếu"]],
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "report", icon: "chart-pie", roles: ["admin"],
        title: { en: "Where the space goes", vi: "Chỗ trống đi đâu" },
        desc: { en: "The report by document type, file type and month.", vi: "Báo cáo theo loại phiếu, kiểu tệp và tháng." },
        sections: [
            {
                id: "pivot", icon: "table", title: { en: "By document type and file type", vi: "Theo loại phiếu và kiểu tệp" },
                tasks: [
                    {
                        id: "open", title: { en: "Open the report", vi: "Mở báo cáo" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Read the table", vi: "Đọc bảng" },
                                t: {
                                    en: "Open [[Settings › Attachment Storage › Storage Report]]. Each line is a document type ((1)), each column a file type ((2)). The numbers are the disk size in MB.",
                                    vi: "Mở [[Cài đặt › Dung lượng tệp › Báo cáo dung lượng]]. Mỗi dòng là một loại phiếu ((1)), mỗi cột là một kiểu tệp ((2)). Con số là dung lượng trên đĩa, tính bằng MB.",
                                },
                                img: "pivot",
                                legend: [
                                    { en: "Document types", vi: "Loại phiếu" },
                                    { en: "File types", vi: "Kiểu tệp" },
                                ],
                                tip: {
                                    en: "Click a number to see the files behind it.",
                                    vi: "Bấm vào một con số để xem các tệp làm nên con số đó.",
                                },
                            } },
                        ],
                    },
                    {
                        id: "month", title: { en: "See it month by month", vi: "Xem theo từng tháng" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the chart", vi: "Mở biểu đồ" },
                                t: {
                                    en: "Click the chart button ((1)). Each bar is a month, split by file type: a month that jumps shows when the space was used.",
                                    vi: "Bấm nút biểu đồ ((1)). Mỗi cột là một tháng, chia theo kiểu tệp: tháng nào vọt lên là lúc chỗ trống bị dùng.",
                                },
                                img: "graph",
                                legend: [
                                    { en: "Chart button", vi: "Nút biểu đồ" },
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
        id: "largest", icon: "file-search", roles: ["admin"],
        title: { en: "Largest files", vi: "Tệp lớn nhất" },
        desc: { en: "Find the biggest files and their documents.", vi: "Tìm tệp to nhất và phiếu chứa nó." },
        sections: [
            {
                id: "list", icon: "list", title: { en: "List of the largest files", vi: "Danh sách tệp lớn nhất" },
                blocks: [
                    { step: {
                        title: { en: "Open the list", vi: "Mở danh sách" },
                        t: {
                            en: "Open [[Settings › Attachment Storage › Largest Files]]. The biggest files come first ((1)). Click **Open document** ((2)) to see where the file is attached.",
                            vi: "Mở [[Cài đặt › Dung lượng tệp › Tệp lớn nhất]]. Tệp to nhất nằm trên cùng ((1)). Bấm **Mở phiếu** ((2)) để xem tệp đang gắn vào đâu.",
                        },
                        img: "largest",
                        legend: [
                            { en: "Size of each file", vi: "Dung lượng từng tệp" },
                            { en: "Open the document", vi: "Mở phiếu chứa tệp" },
                        ],
                        warn: {
                            en: "The report deletes nothing. Before removing a file from its document, check that nobody needs it.",
                            vi: "Báo cáo không xoá gì. Trước khi gỡ một tệp khỏi phiếu, hỏi lại xem còn ai cần không.",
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
        desc: { en: "Why the numbers are what they are.", vi: "Vì sao số liệu như vậy." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions and answers", vi: "Câu hỏi thường gặp" },
                blocks: [
                    { faq: {
                        en: [
                            ["Why is Disk size smaller than Size?", "The same file attached to several documents is stored once. Disk size counts it once, Size counts every attachment."],
                            ["Some files have no document.", "They are files of Odoo itself (pictures of the web pages, reports kept for later...). Use the filter \"Not attached to a document\"."],
                            ["Does the report slow Odoo down?", "No. It reads the list of attachments only when you open it and stores nothing."],
                            ["Are links counted?", "No. Only real files are counted; links to web pages take no space."],
                        ],
                        vi: [
                            ["Vì sao dung lượng trên đĩa nhỏ hơn dung lượng?", "Cùng một tệp gắn vào nhiều phiếu chỉ lưu một lần. Dung lượng trên đĩa tính một lần, dung lượng tính mỗi lần gắn."],
                            ["Có tệp không thuộc phiếu nào.", "Đó là tệp của chính Odoo (hình trang web, báo cáo lưu sẵn...). Dùng bộ lọc «Không gắn vào phiếu nào»."],
                            ["Báo cáo có làm Odoo chậm không?", "Không. Báo cáo chỉ đọc danh sách tệp lúc anh chị mở và không lưu gì thêm."],
                            ["Đường dẫn có được tính không?", "Không. Chỉ tính tệp thật; đường dẫn tới trang web không chiếm chỗ."],
                        ],
                    } },
                ],
            },
        ],
    },
];
