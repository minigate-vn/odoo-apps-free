/** @odoo-module **/
// Date Format with Year — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Date Format with Year Guide", vi: "Hướng dẫn Ngày luôn có năm", es: "Guía de Date Format with Year", fr: "Guide de Date Format with Year", ar: "دليل Date Format with Year" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Date Format with Year", vi: "Cách dùng Ngày luôn có năm", es: "Cómo usar Date Format with Year", fr: "Comment utiliser Date Format with Year", ar: "كيفية استخدام Date Format with Year" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo más abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes; haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape, avec des images — cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلاً من الأسفل أو من القائمة على اليمين. تظهر كل مهمة خطوة بخطوة مع صور — انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **دليل**.",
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
        title: { en: "Getting started", vi: "Bắt đầu", es: "Primeros pasos", fr: "Premiers pas", ar: "البداية" },
        desc: { en: "Why the app was made and what it does.", vi: "Ứng dụng sinh ra để làm gì và làm những gì.", es: "Por qué se creó la aplicación y qué hace.", fr: "Pourquoi l'application a été créée et ce qu'elle fait.", ar: "سبب إنشاء التطبيق وما يفعله." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا أُنشئ هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "You open a list of invoices or contracts and one column says **Dec 9**. Is that this year or last year? Is the invoice overdue? Nothing on the screen tells you, so you open each form to find out. The history of a record has the same problem: «Dec 7, 2:30 PM» with no year.",
                        vi: "Bạn mở danh sách hoá đơn hay hợp đồng và một cột ghi **9 thg 12**. Năm nay hay năm ngoái? Hoá đơn đã quá hạn chưa? Trên màn hình không có gì cho biết, nên bạn phải mở từng phiếu ra xem. Lịch sử trao đổi của một phiếu cũng vậy: «7 thg 12, 14:30» mà không có năm.",
                        es: "Usted abre una lista de facturas o contratos y una columna dice **Dec 9**. ¿Es de este año o del año pasado? ¿La factura está vencida? Nada en la pantalla lo indica, así que abre cada formulario para averiguarlo. El historial de un registro tiene el mismo problema: «Dec 7, 2:30 PM» sin año.",
                        fr: "Vous ouvrez une liste de factures ou de contrats et une colonne indique **Dec 9**. Est-ce cette année ou l'année dernière ? La facture est-elle en retard ? Rien à l'écran ne vous le dit, alors vous ouvrez chaque fiche pour le savoir. L'historique d'un enregistrement pose le même problème : «Dec 7, 2:30 PM» sans année.",
                        ar: "تفتح قائمة فواتير أو عقود فيظهر في أحد الأعمدة **Dec 9**. هل هذا التاريخ للسنة الحالية أم للسنة الماضية؟ هل الفاتورة متأخرة؟ لا شيء على الشاشة يخبرك بذلك، لذلك تفتح كل نموذج لتعرف. وتوجد المشكلة نفسها في سجل الرسائل الخاص بأي مستند: «Dec 7, 2:30 PM» بدون سنة.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "Every date shows **day, month and year** in the format of your own language, for example **09/12/2026**. Nothing else changes: the same lists, the same forms, the same colours.",
                        vi: "Mọi ngày đều hiện **đủ ngày, tháng, năm** theo kiểu của ngôn ngữ bạn đang dùng, ví dụ **09/12/2026**. Không có gì khác thay đổi: cùng danh sách, cùng phiếu, cùng màu sắc.",
                        es: "Cada fecha muestra **día, mes y año** en el formato de su propio idioma, por ejemplo **09/12/2026**. Nada más cambia: las mismas listas, los mismos formularios, los mismos colores.",
                        fr: "Chaque date affiche **jour, mois et année** dans le format de votre langue, par exemple **09/12/2026**. Rien d'autre ne change : mêmes listes, mêmes fiches, mêmes couleurs.",
                        ar: "يعرض كل تاريخ **اليوم والشهر والسنة** بتنسيق لغتك، على سبيل المثال **09/12/2026**. لا يتغير أي شيء آخر: القوائم نفسها، والنماذج نفسها، والألوان نفسها.",
                    } },
                    { h: { en: "Where you see it", vi: "Bạn thấy ở đâu", es: "Dónde lo verá", fr: "Où vous le voyez", ar: "أين تراه" } },
                    { list: {
                        en: ["Date and date-time columns in lists, forms and cards (Odoo 19 and 20; earlier versions already show the year there).",
                             "The time of each message in the history of a form and in the discussion windows (Odoo 18, 19 and 20).",
                             "The text that appears when you hold the mouse over a message (Odoo 17 to 20)."],
                        vi: ["Cột ngày và cột ngày giờ trong danh sách, phiếu và thẻ (Odoo 19 và 20; các bản cũ hơn vốn đã có năm ở đó).",
                             "Giờ của từng tin nhắn trong lịch sử của phiếu và trong cửa sổ thảo luận (Odoo 18, 19 và 20).",
                             "Dòng chữ hiện ra khi rê chuột lên một tin nhắn (Odoo 17 đến 20)."],
                        es: ["Columnas de fecha y de fecha y hora en listas, formularios y tarjetas (Odoo 19 y 20; las versiones anteriores ya muestran el año allí).","La hora de cada mensaje en el historial de un formulario y en las ventanas de discusión (Odoo 18, 19 y 20).","El texto que aparece al pasar el ratón sobre un mensaje (Odoo 17 a 20)."],
                        fr: ["Colonnes de date et de date et heure dans les listes, les fiches et les cartes (Odoo 19 et 20 ; les versions antérieures affichent déjà l'année à cet endroit).","L'heure de chaque message dans l'historique d'une fiche et dans les fenêtres de discussion (Odoo 18, 19 et 20).","Le texte qui apparaît lorsque vous survolez un message avec la souris (Odoo 17 à 20)."],
                        ar: ["أعمدة التاريخ والتاريخ مع الوقت في القوائم والنماذج والبطاقات (Odoo 19 و20؛ الإصدارات الأقدم تعرض السنة هناك بالفعل).","وقت كل رسالة في سجل النموذج ونوافذ النقاش (Odoo 18 و19 و20).","النص الذي يظهر عند تمرير الفأرة فوق رسالة (Odoo 17 إلى 20)."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not change how dates are stored or exported, and charts, pivot tables and the calendar keep their own date labels.",
                        vi: "Những gì ứng dụng **không** làm: không đổi cách lưu hay xuất ngày, và biểu đồ, bảng pivot, lịch vẫn giữ cách ghi ngày riêng của chúng.",
                        es: "Lo que la aplicación **no** hace: no cambia cómo se guardan o exportan las fechas, y los gráficos, las tablas dinámicas y el calendario conservan sus propias etiquetas de fecha.",
                        fr: "Ce que l'application **ne fait pas** : elle ne modifie pas la façon dont les dates sont enregistrées ou exportées, et les graphiques, les tableaux croisés et le calendrier gardent leurs propres libellés de date.",
                        ar: "ما **لا** يفعله التطبيق: لا يغيّر طريقة حفظ التواريخ أو تصديرها، وتحتفظ الرسوم البيانية والجداول المحورية والتقويم بتسميات التواريخ الخاصة بها.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "users", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì", es: "Lo que ve el personal", fr: "Ce que voit le personnel", ar: "ما يراه الموظفون" },
        desc: { en: "Where the year now appears.", vi: "Chỗ nào bây giờ có năm.", es: "Dónde aparece ahora el año.", fr: "Où l'année apparaît désormais.", ar: "أين تظهر السنة الآن." },
        sections: [
            {
                id: "dates", icon: "calendar-days", title: { en: "Dates with the year", vi: "Ngày có năm", es: "Fechas con el año", fr: "Dates avec l'année", ar: "التواريخ مع السنة" },
                tasks: [
                    {
                        id: "list", title: { en: "Read the date in a list", vi: "Đọc ngày trong danh sách", es: "Leer la fecha en una lista", fr: "Lire la date dans une liste", ar: "اقرأ التاريخ في القائمة" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open any list", vi: "Mở một danh sách bất kỳ", es: "Abrir cualquier lista", fr: "Ouvrir n'importe quelle liste", ar: "افتح أي قائمة" },
                                t: {
                                    en: "Open any list that has a date column, for example your tasks or invoices; here [[Settings]] › **Technical** › **Scheduled Actions**. The date ((1)) shows the whole date, **day/month/year**, in the format of your language.",
                                    vi: "Mở một danh sách có cột ngày, ví dụ danh sách công việc hay hoá đơn của bạn; ở đây là [[Cài đặt]] › **Kỹ thuật** › **Hành động theo lịch**. Ngày ((1)) hiện đủ ngày, **ngày/tháng/năm**, theo kiểu của ngôn ngữ bạn dùng.",
                                    es: "Abra cualquier lista que tenga una columna de fecha, por ejemplo sus tareas o facturas; aquí [[Ajustes]] › **Técnico** › **Acciones planificadas**. La fecha ((1)) muestra la fecha completa, **día/mes/año**, con el formato de su idioma.",
                                    fr: "Ouvrez n'importe quelle liste contenant une colonne de dates, par exemple vos tâches ou vos factures ; ici [[Paramètres]] › **Technique** › **Actions planifiées**. La date ((1)) affiche la date complète, **jour/mois/année**, selon le format de votre langue.",
                                    ar: "افتح أي قائمة فيها عمود تاريخ، مثل مهامك أو فواتيرك؛ هنا [[الإعدادات]] › **تقني** › **الإجراءات المجدولة**. يعرض التاريخ ((1)) كاملًا، **يوم/شهر/سنة**، بالصيغة المعتمدة في لغتك.",
                                },
                                img: "list",
                                legend: [
                                    { en: "The date with the year", vi: "Ngày có năm", es: "La fecha con el año", fr: "La date avec l'année", ar: "التاريخ مع السنة" },
                                ],
                            } },
                            { tip: {
                                en: "The order of day and month follows your language: Vietnamese and British English write 09/12/2026, American English writes 12/09/2026.",
                                vi: "Thứ tự ngày và tháng theo ngôn ngữ của bạn: tiếng Việt và tiếng Anh-Anh viết 09/12/2026, tiếng Anh-Mỹ viết 12/09/2026.",
                                es: "El orden de día y mes depende de su idioma: el vietnamita y el inglés británico escriben 09/12/2026; el inglés americano escribe 12/09/2026.",
                                fr: "L'ordre du jour et du mois suit votre langue : le vietnamien et l'anglais britannique écrivent 09/12/2026, l'anglais américain écrit 12/09/2026.",
                                ar: "ترتيب اليوم والشهر يتبع لغتك: الفيتنامية والإنجليزية البريطانية تكتبان 09/12/2026، أما الإنجليزية الأمريكية فتكتب 12/09/2026.",
                            } },
                        ],
                    },
                    {
                        id: "message", title: { en: "Read the date of a message", vi: "Đọc ngày của một tin nhắn", es: "Leer la fecha de un mensaje", fr: "Lire la date d'un message", ar: "اقرأ تاريخ الرسالة" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open the history of a form", vi: "Mở lịch sử của một phiếu", es: "Abrir el historial de un formulario", fr: "Ouvrir l'historique d'un formulaire", ar: "افتح سجل النموذج" },
                                t: {
                                    en: "Open a form, for example a customer, and look at its history below the form. Messages older than yesterday show the full date and time ((1)). Messages from today and yesterday keep «Today at…» and «Yesterday at…».",
                                    vi: "Mở một phiếu, ví dụ một khách hàng, và nhìn phần lịch sử phía dưới. Tin nhắn cũ hơn hôm qua hiện đủ ngày và giờ ((1)). Tin nhắn hôm nay và hôm qua vẫn ghi «Hôm nay lúc…» và «Hôm qua lúc…».",
                                    es: "Abra un formulario, por ejemplo el de un cliente, y mire su historial debajo del formulario. Los mensajes anteriores a ayer muestran la fecha y la hora completas ((1)). Los mensajes de hoy y de ayer mantienen «Hoy a las…» y «Ayer a las…».",
                                    fr: "Ouvrez un formulaire, par exemple un client, et regardez son historique sous le formulaire. Les messages antérieurs à hier affichent la date et l'heure complètes ((1)). Les messages d'aujourd'hui et d'hier gardent « Aujourd'hui à… » et « Hier à… ».",
                                    ar: "افتح نموذجًا، مثل نموذج عميل، وانظر إلى سجله أسفل النموذج. الرسائل الأقدم من أمس تعرض التاريخ والوقت الكاملين ((1)). أما رسائل اليوم والأمس فتظل تعرض «اليوم في…» و«أمس في…».",
                                },
                                img: "message",
                                legend: [
                                    { en: "The date and time of the message, with the year", vi: "Ngày và giờ của tin nhắn, có năm", es: "La fecha y la hora del mensaje, con el año", fr: "La date et l'heure du message, avec l'année", ar: "تاريخ الرسالة ووقتها، مع السنة" },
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
        id: "admin", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt", es: "Ajustes", fr: "Paramètres", ar: "الإعدادات" },
        desc: { en: "Install, and switch it off if you wish.", vi: "Cài đặt, và tắt đi nếu muốn.", es: "Instálela y desactívela si lo desea.", fr: "Installer l'application, et la désactiver si vous le souhaitez.", ar: "ثبّته، وأوقفه إن أردت." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Date Format with Year** and press **Activate**. It works as soon as users reload their page. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Ngày luôn có năm** rồi bấm **Kích hoạt**. Ứng dụng chạy ngay khi mọi người tải lại trang. Không cần cài đặt gì thêm.",
                        es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Date Format with Year** y pulse **Activar**. Funciona en cuanto los usuarios recarguen su página. No hay nada que configurar.",
                        fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Date Format with Year** et appuyez sur **Activer**. L'application fonctionne dès que les utilisateurs rechargent leur page. Aucune configuration n'est nécessaire.",
                        ar: "افتح [[التطبيقات]]، وأزل فلتر **التطبيقات**، وابحث عن **Date Format with Year**، ثم اضغط **تفعيل**. يعمل التطبيق فور أن يعيد المستخدمون تحميل صفحتهم. لا يحتاج إلى أي إعداد.",
                    } },
                ],
            },
            {
                id: "settings", icon: "sliders-horizontal", title: { en: "Switch it off", vi: "Tắt ứng dụng", es: "Desactivarla", fr: "La désactiver", ar: "إيقاف التطبيق" },
                tasks: [
                    {
                        id: "opts", title: { en: "Open the setting", vi: "Mở cài đặt", es: "Abrir el ajuste", fr: "Ouvrir le paramètre", ar: "افتح الإعداد" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Find the option", vi: "Tìm lựa chọn", es: "Buscar la opción", fr: "Trouver l'option", ar: "ابحث عن الخيار" },
                                t: {
                                    en: "Open [[Settings]] and scroll to **Date Format with Year**. Untick **Always show the year in dates** ((1)) to go back to Odoo's short dates for everybody.",
                                    vi: "Mở [[Cài đặt]] và kéo tới **Ngày luôn có năm**. Bỏ tick **Luôn hiện năm trong ngày** ((1)) để quay về kiểu ngày rút gọn của Odoo cho mọi người.",
                                    es: "Abra [[Ajustes]] y desplácese hasta **Date Format with Year**. Desmarque **Mostrar siempre el año en las fechas** ((1)) para volver a las fechas cortas de Odoo para todos.",
                                    fr: "Ouvrez [[Paramètres]] et faites défiler jusqu'à **Date Format with Year**. Décochez **Toujours afficher l'année dans les dates** ((1)) pour revenir aux dates courtes d'Odoo pour tout le monde.",
                                    ar: "افتح [[الإعدادات]] وانتقل إلى **Date Format with Year**. ألغِ تحديد **أظهر السنة دائمًا في التواريخ** ((1)) للعودة إلى التواريخ القصيرة الافتراضية في Odoo للجميع.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "**Always show the year in dates**", vi: "**Luôn hiện năm trong ngày**", es: "**Mostrar siempre el año en las fechas**", fr: "**Toujours afficher l'année dans les dates**", ar: "**أظهر السنة دائمًا في التواريخ**" },
                                ],
                            } },
                            { ok: {
                                en: "Press **Save** in Settings. People see the change after they reload the page (F5).",
                                vi: "Bấm **Lưu** trong Cài đặt. Mọi người thấy thay đổi sau khi tải lại trang (F5).",
                                es: "Pulse **Guardar** en Ajustes. Las personas verán el cambio después de recargar la página (F5).",
                                fr: "Appuyez sur **Enregistrer** dans Paramètres. Les utilisateurs voient le changement après avoir rechargé la page (F5).",
                                ar: "اضغط **حفظ** في الإعدادات. يرى الناس التغيير بعد إعادة تحميل الصفحة (F5).",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này", es: "Volver a abrir esta guía", fr: "Rouvrir ce guide", ar: "افتح هذا الدليل مرة أخرى" },
                blocks: [
                    { p: {
                        en: "In [[Settings]], open the menu **Users & Companies** and choose **Guide**.",
                        vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** rồi chọn **Hướng dẫn**.",
                        es: "En [[Ajustes]], abra el menú **Usuarios y compañías** y elija **Guía**.",
                        fr: "Dans [[Paramètres]], ouvrez le menu **Utilisateurs & Sociétés** et choisissez **Guide**.",
                        ar: "في [[الإعدادات]]، افتح القائمة **المستخدمون والشركات** واختر **دليل**.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo contactar con MINIGATE.", fr: "Questions fréquentes et comment contacter MINIGATE.", ar: "أسئلة شائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["Can I choose another date format, like 2026-12-09?", "No. The app uses the date format of each person's language, the same one you set in Settings › Translations › Languages. It only makes sure the year is shown."],
                             ["Some screens still show short dates.", "Charts, pivot tables, the calendar and some Enterprise screens use their own date labels; the app does not change them."],
                             ["Odoo 17 and 18 already show the year in lists. What changes there?", "Only the time of messages (Odoo 18) and the hover text of a message (Odoo 17 and 18). Lists are not touched there."],
                             ["Does it change my data?", "No. It changes only what is shown on the screen. Nothing is saved anywhere, and exports are unchanged."],
                             ["Does it need internet?", "No. Everything runs on your own Odoo."]],
                        vi: [["Tôi muốn kiểu ngày khác, như 2026-12-09, được không?", "Không. Ứng dụng dùng kiểu ngày của ngôn ngữ mỗi người, đúng cái bạn đặt ở Cài đặt › Dịch thuật › Ngôn ngữ. Ứng dụng chỉ bảo đảm có hiện năm."],
                             ["Vài màn hình vẫn hiện ngày rút gọn.", "Biểu đồ, bảng pivot, lịch và một số màn hình Enterprise có cách ghi ngày riêng; ứng dụng không đổi những chỗ đó."],
                             ["Odoo 17 và 18 vốn đã có năm ở danh sách. Vậy ở đó đổi gì?", "Chỉ giờ của tin nhắn (Odoo 18) và dòng chữ khi rê chuột lên tin nhắn (Odoo 17 và 18). Danh sách không bị đụng tới."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Chỉ đổi cách hiện trên màn hình. Không lưu gì ở đâu cả, và việc xuất file không đổi."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn."]],
                        es: [["¿Puedo elegir otro formato de fecha, como 2026-12-09?","No. La aplicación usa el formato de fecha del idioma de cada persona, el mismo que configura en Ajustes › Traducciones › Idiomas. Solo se encarga de que el año se muestre."],["Algunas pantallas siguen mostrando fechas cortas.","Los gráficos, las tablas dinámicas, el calendario y algunas pantallas de Enterprise usan sus propias etiquetas de fecha; la aplicación no las cambia."],["Odoo 17 y 18 ya muestran el año en las listas. ¿Qué cambia allí?","Solo la hora de los mensajes (Odoo 18) y el texto emergente al pasar el ratón sobre un mensaje (Odoo 17 y 18). Las listas no se modifican allí."],["¿Modifica mis datos?","No. Solo cambia lo que se muestra en la pantalla. No se guarda nada en ningún sitio, y las exportaciones no cambian."],["¿Necesita internet?","No. Todo funciona en su propio Odoo."]],
                        fr: [["Puis-je choisir un autre format de date, comme 2026-12-09 ?","Non. L'application utilise le format de date de la langue de chaque personne, celui que vous définissez dans Paramètres › Traductions › Langues. Elle s'assure seulement que l'année est affichée."],["Certains écrans affichent encore des dates courtes.","Les graphiques, les tableaux croisés dynamiques, le calendrier et certains écrans Enterprise utilisent leurs propres libellés de date ; l’application ne les modifie pas."],["Odoo 17 et 18 affichent déjà l’année dans les listes. Qu’est-ce qui change ?","Seulement l’heure des messages (Odoo 18) et le texte affiché au survol d’un message (Odoo 17 et 18). Les listes ne sont pas modifiées dans ces versions."],["Cela modifie-t-il mes données ?","Non. Cela modifie seulement ce qui est affiché à l’écran. Rien n’est enregistré nulle part, et les exports ne changent pas."],["Faut-il une connexion internet ?","Non. Tout fonctionne sur votre propre Odoo."]],
                        ar: [["هل يمكنني اختيار صيغة تاريخ أخرى، مثل 2026-12-09؟","لا. يستخدم التطبيق صيغة التاريخ الخاصة بلغة كل شخص، وهي نفسها التي تضبطها في الإعدادات › الترجمات › اللغات. ويتأكد فقط من ظهور السنة."],["بعض الشاشات ما زالت تعرض التواريخ القصيرة.","الرسوم البيانية والجداول المحورية والتقويم وبعض شاشات Enterprise تستخدم تسميات التاريخ الخاصة بها؛ التطبيق لا يغيّرها."],["يعرض Odoo 17 و18 السنة بالفعل في القوائم. ما الذي يتغير هناك؟","فقط وقت الرسائل (Odoo 18) والنص الذي يظهر عند تمرير المؤشر فوق الرسالة (Odoo 17 و18). ولا تتغير القوائم هناك."],["هل يغيّر بياناتي؟","لا. يغيّر فقط ما يظهر على الشاشة. لا يُحفظ شيء في أي مكان، والتصدير لا يتغير."],["هل يحتاج إلى إنترنت؟","لا. كل شيء يعمل على Odoo الخاص بك."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contacte con MINIGATE", fr: "Contacter MINIGATE", ar: "تواصل مع MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin poder resolverlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que por favor no envíe contraseñas ni datos de sus clientes. Respondemos en 2 días laborables.", fr: "Toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème précisément : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s’est passé à la place, le message d’erreur exact (une capture d’écran aide) et votre version et édition d’Odoo. Nous n’avons pas accès à votre Odoo, donc n’envoyez pas de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زالت المشكلة قائمة؟ اكتب إلى **lienhe@minigate.com.vn** وصف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلاً من ذلك، ورسالة الخطأ بالنص الكامل (لقطة الشاشة تساعد)، وإصدار Odoo ونسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
