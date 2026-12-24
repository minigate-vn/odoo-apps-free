/** @odoo-module **/
// Menu Badges — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Menu Badges Guide", vi: "Hướng dẫn Số việc mới trên menu", es: "Guía de Menu Badges", fr: "Guide de Menu Badges", ar: "دليل Menu Badges" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Menu Badges", vi: "Cách dùng Số việc mới trên menu", es: "Cómo usar Menu Badges", fr: "Comment utiliser Menu Badges", ar: "كيفية استخدام Menu Badges" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes: haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape avec des images — cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلا من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور، انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل**.",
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
        title: { en: "Getting started", vi: "Bắt đầu", es: "Primeros pasos", fr: "Pour bien commencer", ar: "البداية" },
        desc: { en: "Why the app was made and how to read the numbers.", vi: "Ứng dụng sinh ra để làm gì và cách đọc các con số.", es: "Por qué se creó la aplicación y cómo leer los números.", fr: "Pourquoi l'application a été créée et comment lire les chiffres.", ar: "سبب إنشاء التطبيق وكيفية قراءة الأرقام." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا أُنشئ هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل التطبيق" } },
                    { p: {
                        en: "In the morning you open Odoo and cannot tell which app has work waiting for you. You click through Invoicing, Project, CRM… one by one. Overdue activities, late tasks and bills past their due date are missed because they sit deep inside each app.",
                        vi: "Sáng mở Odoo, không biết ứng dụng nào có việc đang chờ mình: phải mở lần lượt Kế toán, Dự án, CRM… để dò. Hoạt động quá hạn, nhiệm vụ trễ hạn, hoá đơn quá hạn bị sót vì nằm sâu trong từng ứng dụng.",
                        es: "Por la mañana abre Odoo y no puede saber qué aplicación tiene trabajo pendiente para usted. Va haciendo clic en Facturación, Proyecto, CRM… una por una. Las actividades vencidas, las tareas atrasadas y las facturas pasadas de su fecha de vencimiento se pasan por alto porque están escondidas dentro de cada aplicación.",
                        fr: "Le matin, vous ouvrez Odoo et vous ne savez pas quelle application a du travail en attente. Vous passez de Facturation à Projet, puis à CRM… un par un. Les activités en retard, les tâches en retard et les factures dont l'échéance est dépassée passent inaperçues, car elles sont cachées au cœur de chaque application.",
                        ar: "في الصباح تفتح Odoo ولا تعرف أي تطبيق فيه عمل ينتظرك. تنقر على الفوترة والمشروع وCRM… واحدا تلو الآخر. تفوتك الأنشطة المتأخرة والمهام المتأخرة والفواتير التي تجاوزت تاريخ استحقاقها، لأنها مدفونة داخل كل تطبيق.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "Every app shows a number: how many things are waiting for **you**. Click the number to see each kind, for example «3 overdue activities on 2 record(s)». Click a line and Odoo opens exactly those items, not the whole list.",
                        vi: "Mỗi ứng dụng hiện một con số: bao nhiêu việc đang chờ **chính anh chị**. Bấm vào số để xem từng loại, ví dụ «3 hoạt động quá hạn trên 2 phiếu». Bấm một dòng, Odoo mở đúng các phiếu đó, không phải cả danh sách.",
                        es: "Cada aplicación muestra un número: cuántas cosas le esperan a **usted**. Haga clic en el número para ver cada tipo, por ejemplo «3 actividades vencidas en 2 registro(s)». Haga clic en una línea y Odoo abre exactamente esos elementos, no la lista completa.",
                        fr: "Chaque application affiche un nombre : le nombre d'éléments qui sont en attente pour **vous**. Cliquez sur le nombre pour voir chaque type, par exemple « 3 activités en retard sur 2 enregistrement(s) ». Cliquez sur une ligne et Odoo ouvre exactement ces éléments, et non toute la liste.",
                        ar: "يعرض كل تطبيق رقما: عدد الأشياء المنتظرة **منك**. انقر على الرقم لرؤية كل نوع، مثلا «3 أنشطة متأخرة على 2 سجل(ات)». انقر على سطر فتفتح Odoo هذه العناصر بالتحديد، لا القائمة كاملة.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "Pour qui", ar: "لمن هو التطبيق" } },
                    { list: {
                        en: ["Everyone who uses Odoo every day.",
                             "Most useful for managers, team leads and accountants, who get work from many apps.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Mọi người dùng Odoo hằng ngày.",
                             "Có ích nhất cho giám đốc, trưởng nhóm, kế toán — người nhận việc từ nhiều ứng dụng.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                        es: ["Para todos los que usan Odoo a diario.","Especialmente útil para gerentes, jefes de equipo y contadores, que reciben trabajo de muchas aplicaciones.","Para cualquier empresa que use Odoo 17, 18, 19 o 20, Community o Enterprise."],
                        fr: ["Toute personne qui utilise Odoo chaque jour.","Surtout utile aux responsables, chefs d'équipe et comptables, qui reçoivent du travail de nombreuses applications.","Toute entreprise qui utilise Odoo 17, 18, 19 ou 20, Community ou Enterprise."],
                        ar: ["كل من يستخدم Odoo يوميا.","مفيد بشكل خاص للمديرين وقادة الفرق والمحاسبين، الذين يستلمون مهاما من تطبيقات كثيرة.","أي شركة تستخدم Odoo 17 أو 18 أو 19 أو 20، سواء Community أو Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it sends no e-mail or phone notification, it does not count other people's work, and it changes no data. It only counts and shows.",
                        vi: "Những gì ứng dụng **không** làm: không gửi thư hay thông báo ra điện thoại, không đếm việc của người khác, không sửa dữ liệu. Ứng dụng chỉ đếm và hiện số.",
                        es: "Lo que la aplicación **no** hace: no envía notificaciones por correo electrónico ni por teléfono, no cuenta el trabajo de otras personas y no cambia ningún dato. Solo cuenta y muestra.",
                        fr: "Ce que l'application **ne fait pas** : elle n'envoie aucune notification par e-mail ou téléphone, elle ne compte pas le travail des autres, et elle ne modifie aucune donnée. Elle compte et affiche seulement.",
                        ar: "ما **ليس** من وظائف هذا التطبيق: إرسال أي بريد إلكتروني أو إشعار هاتف، أو احتساب عمل الآخرين، أو تغيير أي بيانات. فهو يحسب ويعرض فقط.",
                    } },
                ],
            },
            {
                id: "read", icon: "eye", title: { en: "Read the numbers", vi: "Đọc các con số", es: "Lea los números", fr: "Lire les chiffres", ar: "اقرأ الأرقام" },
                blocks: [
                    { step: {
                        title: { en: "A number on each app", vi: "Số trên mỗi ứng dụng", es: "Un número en cada aplicación", fr: "Un chiffre sur chaque application", ar: "رقم على كل تطبيق" },
                        t: {
                            en: "Open the app menu. An app with work for you shows a number ((1)). **Red** means something is overdue or needs action now; **orange** means due today or new.",
                            vi: "Mở danh sách ứng dụng. Ứng dụng có việc của anh chị hiện một con số ((1)). **Đỏ**: có việc quá hạn hoặc cần làm ngay; **cam**: đến hạn hôm nay hoặc mới.",
                            es: "Abra el menú de aplicaciones. Una aplicación con trabajo para usted muestra un número ((1)). **Rojo** significa que algo está vencido o necesita una acción ahora; **naranja** significa que vence hoy o que es nuevo.",
                            fr: "Ouvrez le menu des applications. Une application avec du travail pour vous affiche un chiffre ((1)). **Rouge** signifie qu’une chose est en retard ou demande une action immédiate ; **orange** signifie qu’elle est à traiter aujourd’hui ou qu’elle est nouvelle.",
                            ar: "افتح قائمة التطبيقات. يعرض التطبيق الذي فيه عمل لك رقمًا ((1)). **أحمر** يعني أن شيئًا متأخر أو يحتاج إجراءً الآن؛ و**برتقالي** يعني أن العمل مستحق اليوم أو جديد.",
                        },
                        img: "home_badges",
                        legend: [
                            { en: "The number of things waiting for you in this app", vi: "Số việc đang chờ anh chị trong ứng dụng này", es: "El número de elementos que le esperan en esta aplicación", fr: "Le nombre d’éléments qui vous attendent dans cette application", ar: "عدد الأشياء التي تنتظرك في هذا التطبيق" },
                        ],
                    } },
                    { table: {
                        head: { en: ["App", "What is counted"], vi: ["Ứng dụng", "Đếm gì"], es: ["Aplicación","Qué se cuenta"], fr: ["Application","Ce qui est compté"], ar: ["التطبيق","ما الذي يُحتسب"] },
                        rows: {
                            en: [["Every app", "Your activities that are overdue or due today"],
                                 ["Discuss", "Unread notifications and unread messages"],
                                 ["Calendar", "Your meetings still to come today"],
                                 ["To-do", "Your to-dos that are not done"],
                                 ["Project", "Your tasks due today or late (not in a folded stage such as Done)"],
                                 ["CRM", "Leads and opportunities that have no salesperson"],
                                 ["Invoicing", "Customer invoices and vendor bills past their due date"],
                                 ["Time Off", "Requests waiting for approval (time off officers)"]],
                            vi: [["Mọi ứng dụng", "Hoạt động của anh chị quá hạn hoặc đến hạn hôm nay"],
                                 ["Thảo luận", "Thông báo và tin nhắn chưa đọc"],
                                 ["Lịch", "Cuộc hẹn của anh chị còn lại trong hôm nay"],
                                 ["Việc cần làm", "Việc cần làm của anh chị chưa xong"],
                                 ["Dự án", "Nhiệm vụ của anh chị đến hạn hôm nay hoặc trễ hạn (không tính cột gập như Xong)"],
                                 ["CRM", "Tiềm năng, cơ hội chưa có nhân viên phụ trách"],
                                 ["Hoá đơn", "Hoá đơn bán, hoá đơn mua quá hạn thanh toán"],
                                 ["Nghỉ phép", "Đơn nghỉ chờ duyệt (người duyệt nghỉ phép)"]],
                            es: [["Todas las aplicaciones","Sus actividades vencidas o que vencen hoy"],["Conversaciones","Notificaciones no leídas y mensajes no leídos"],["Calendario","Sus reuniones pendientes de hoy"],["Por hacer","Sus tareas pendientes que no están terminadas"],["Proyecto","Sus tareas que vencen hoy o están atrasadas (no en una etapa plegada como Hecho)"],["CRM","Clientes potenciales y oportunidades que no tienen vendedor asignado"],["Facturación","Facturas de cliente y facturas de proveedor vencidas"],["Ausencias","Solicitudes pendientes de aprobación (responsables de ausencias)"]],
                            fr: [["Toutes les applications","Vos activités en retard ou prévues aujourd’hui"],["Discussion","Notifications non lues et messages non lus"],["Calendrier","Vos réunions encore à venir aujourd’hui"],["À faire","Vos éléments à faire qui ne sont pas terminés"],["Projet","Vos tâches prévues aujourd’hui ou en retard (hors étapes repliées telles que Terminé)"],["CRM","Pistes et opportunités sans commercial"],["Facturation","Factures clients et factures fournisseurs dépassant leur date d’échéance"],["Congés","Demandes en attente d’approbation (responsables des congés)"]],
                            ar: [["كل تطبيق","أنشطتك المتأخرة أو المستحقة اليوم"],["المناقشة","الإشعارات غير المقروءة والرسائل غير المقروءة"],["التقويم","اجتماعاتك التي لم تبدأ بعد اليوم"],["المهام","مهامك التي ليست مكتملة"],["المشروع","مهامك المستحقة اليوم أو المتأخرة (ليست في مرحلة مطوية مثل Done)"],["CRM","العملاء المحتملون والفرص التي ليس لها مندوب مبيعات"],["الفوترة","فواتير العملاء وفواتير الموردين التي تجاوزت تاريخ استحقاقها"],["الإجازات","طلبات بانتظار الموافقة (موظفو الإجازات)"]],
                        },
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "mouse-pointer-click", roles: ["all"],
        title: { en: "Every day", vi: "Dùng hằng ngày", es: "Cada día", fr: "Chaque jour", ar: "كل يوم" },
        desc: { en: "See what is new and open exactly those items.", vi: "Xem có gì mới và mở đúng các phiếu đó.", es: "Vea lo que es nuevo y abra exactamente esos elementos.", fr: "Voyez ce qui est nouveau et ouvrez exactement ces éléments.", ar: "اطلع على ما هو جديد وافتح تلك العناصر فقط." },
        sections: [
            {
                id: "home", icon: "layout-grid", title: { en: "From the app menu", vi: "Từ danh sách ứng dụng", es: "Desde el menú de aplicaciones", fr: "Depuis le menu des applications", ar: "من قائمة التطبيقات" },
                tasks: [
                    {
                        id: "popup", title: { en: "See what is new in an app", vi: "Xem có gì mới trong một ứng dụng", es: "Vea lo nuevo en una aplicación", fr: "Voir les nouveautés d’une application", ar: "اطلع على ما هو جديد في تطبيق" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Click the number", vi: "Bấm vào con số", es: "Haga clic en el número", fr: "Cliquez sur le chiffre", ar: "انقر على الرقم" },
                                t: {
                                    en: "Click the number on an app. A window **What's new in …** lists each kind of work ((1)) with how many and where it is in the menus. Press **Open** ((2)) on a line.",
                                    vi: "Bấm vào con số trên một ứng dụng. Cửa sổ **Có gì mới ở …** liệt kê từng loại việc ((1)), bao nhiêu và nằm ở menu nào. Bấm **Mở** ((2)) trên một dòng.",
                                    es: "Haga clic en el número de una aplicación. Una ventana **Novedades en …** muestra cada tipo de trabajo ((1)) con cuántos hay y dónde está en los menús. Haga clic en **Abrir** ((2)) en una línea.",
                                    fr: "Cliquez sur le chiffre d’une application. Une fenêtre **Nouveautés dans …** répertorie chaque type de travail ((1)) avec leur nombre et leur emplacement dans les menus. Appuyez sur **Ouvert** ((2)) sur une ligne.",
                                    ar: "انقر على الرقم في أي تطبيق. تعرض نافذة **ما الجديد في …** كل نوع من العمل ((1)) مع عدده ومكانه في القوائم. اضغط **فتح** ((2)) في أي سطر.",
                                },
                                img: "popup",
                                legend: [
                                    { en: "One kind of work: how many, on how many items, in which menu", vi: "Một loại việc: bao nhiêu, trên bao nhiêu phiếu, ở menu nào", es: "Un tipo de trabajo: cuántos, sobre cuántos elementos, en qué menú", fr: "Un type de travail : combien, sur combien d’éléments, dans quel menu", ar: "نوع واحد من العمل: عدده، وعدد العناصر، وفي أي قائمة" },
                                    { en: "**Open**: show exactly these items", vi: "**Mở**: hiện đúng các phiếu này", es: "**Abrir**: muestra exactamente estos elementos", fr: "**Ouvert** : afficher exactement ces éléments", ar: "**فتح**: اعرض هذه العناصر فقط" },
                                ],
                            } },
                            { step: {
                                title: { en: "Exactly the items that were counted", vi: "Đúng các phiếu đã đếm", es: "Exactamente los elementos que se contaron", fr: "Exactement les éléments qui ont été comptés", ar: "العناصر نفسها التي تم احتسابها" },
                                t: {
                                    en: "Odoo opens a list with only those items ((1)). The title says what the list is. Open one and do the work as usual.",
                                    vi: "Odoo mở danh sách chỉ gồm các phiếu đó ((1)). Tiêu đề nói rõ danh sách này là gì. Mở phiếu và làm việc như bình thường.",
                                    es: "Odoo abre una lista solo con esos elementos ((1)). El título indica qué es la lista. Abra uno y haga el trabajo como de costumbre.",
                                    fr: "Odoo ouvre une liste avec uniquement ces éléments ((1)). Le titre indique de quelle liste il s’agit. Ouvrez-en un et effectuez le travail comme d’habitude.",
                                    ar: "تفتح Odoo قائمة بهذه العناصر فقط ((1)). يوضح العنوان ما هي القائمة. افتح أحدها ونفّذ العمل كالمعتاد.",
                                },
                                img: "filtered_list",
                                legend: [
                                    { en: "Only the items behind the number", vi: "Chỉ các phiếu nằm sau con số", es: "Solo los elementos detrás del número", fr: "Uniquement les éléments derrière le chiffre", ar: "فقط العناصر التي يمثلها الرقم" },
                                ],
                            } },
                        ],
                    },
                ],
            },
            {
                id: "inapp", icon: "bell-ring", title: { en: "Inside an app", vi: "Trong một ứng dụng", es: "Dentro de una aplicación", fr: "Dans une application", ar: "داخل التطبيق" },
                tasks: [
                    {
                        id: "submenu", title: { en: "Red number on a menu", vi: "Số đỏ trên menu", es: "Número en rojo en un menú", fr: "Chiffre rouge sur un menu", ar: "رقم أحمر على قائمة" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "The menu that holds the work", vi: "Menu chứa việc", es: "El menú que contiene el trabajo", fr: "Le menu qui contient le travail", ar: "القائمة التي تحتوي على العمل" },
                                t: {
                                    en: "Inside the app, the menu that holds the work shows a red number ((1)). Click the **number** to open exactly those items. Click the menu **name** to open the menu as usual.",
                                    vi: "Trong ứng dụng, menu chứa việc hiện số đỏ ((1)). Bấm vào **con số** để mở đúng các phiếu đó. Bấm vào **tên menu** thì menu mở như bình thường.",
                                    es: "Dentro de la aplicación, el menú que contiene el trabajo muestra un número rojo ((1)). Haga clic en el **número** para abrir exactamente esos elementos. Haga clic en el **nombre** del menú para abrir el menú como de costumbre.",
                                    fr: "Dans l'application, le menu qui regroupe le travail affiche un chiffre rouge ((1)). Cliquez sur le **chiffre** pour ouvrir exactement ces éléments. Cliquez sur le **nom** du menu pour l'ouvrir comme d'habitude.",
                                    ar: "داخل التطبيق، تعرض القائمة التي تحتوي على العمل رقمًا أحمر ((1)). انقر على **الرقم** لفتح تلك العناصر بالضبط. انقر على **اسم** القائمة لفتح القائمة كالمعتاد.",
                                },
                                img: "in_app",
                                legend: [
                                    { en: "Red number on the menu: click it", vi: "Số đỏ trên menu: bấm vào đây", es: "Número rojo en el menú: haga clic en él", fr: "Nombre rouge sur le menu : cliquez dessus", ar: "الرقم الأحمر على القائمة: انقر عليه" },
                                ],
                            } },
                            { step: {
                                title: { en: "The bell in the top bar", vi: "Nút chuông trên thanh trên cùng", es: "La campana en la barra superior", fr: "La cloche dans la barre supérieure", ar: "الجرس في الشريط العلوي" },
                                t: {
                                    en: "While the app is open, the bell ((1)) shows the same number. Click it to see the same window **What's new in …**.",
                                    vi: "Khi đang ở trong ứng dụng, nút chuông ((1)) hiện cùng con số. Bấm vào để xem cùng cửa sổ **Có gì mới ở …**.",
                                    es: "Mientras la aplicación está abierta, la campana ((1)) muestra el mismo número. Haga clic en ella para ver la misma ventana **Novedades en …**.",
                                    fr: "Pendant que l'application est ouverte, la cloche ((1)) affiche le même nombre. Cliquez dessus pour voir la même fenêtre **Quoi de neuf dans …**.",
                                    ar: "عندما يكون التطبيق مفتوحًا، يعرض الجرس ((1)) الرقم نفسه. انقر عليه لرؤية النافذة نفسها **ما الجديد في …**.",
                                },
                                img: "bell",
                                legend: [
                                    { en: "The bell with the number of this app", vi: "Nút chuông với số của ứng dụng này", es: "La campana con el número de esta aplicación", fr: "La cloche avec le nombre de cette application", ar: "الجرس مع رقم هذا التطبيق" },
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
        desc: { en: "Install the app, choose what is counted.", vi: "Cài ứng dụng, chọn đếm những gì.", es: "Instale la aplicación y elija qué se cuenta.", fr: "Installez l'application, puis choisissez ce qui est compté.", ar: "ثبّت التطبيق، واختر ما يُحتسب." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                blocks: [
                    { step: {
                        title: { en: "Search and install", vi: "Tìm và cài", es: "Buscar e instalar", fr: "Rechercher et installer", ar: "ابحث وثبّت" },
                        t: {
                            en: "Open [[Apps]], remove the **Apps** filter, search for **Menu Badges** ((1)) and press **Activate** ((2)). The numbers appear for every user after the page reloads.",
                            vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Menu Badges** ((1)) rồi bấm **Kích hoạt** ((2)). Trang tải lại là mọi người dùng thấy số.",
                            es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Menu Badges** ((1)) y pulse **Activar** ((2)). Los números aparecen para todos los usuarios después de recargar la página.",
                            fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Menu Badges** ((1)) et appuyez sur **Activer** ((2)). Les chiffres apparaissent pour tous les utilisateurs après le rechargement de la page.",
                            ar: "افتح [[التطبيقات]]، واحذف فلتر **التطبيقات**، وابحث عن **Menu Badges** ((1))، واضغط **تفعيل** ((2)). تظهر الأرقام لكل مستخدم بعد إعادة تحميل الصفحة.",
                        },
                        img: "apps",
                        legend: [
                            { en: "Search for the app", vi: "Tìm ứng dụng", es: "Buscar la aplicación", fr: "Rechercher l'application", ar: "ابحث عن التطبيق" },
                            { en: "Press **Activate**", vi: "Bấm **Kích hoạt**", es: "Pulse **Activar**", fr: "Appuyez sur **Activer**", ar: "اضغط **تفعيل**" },
                        ],
                    } },
                    { tip: {
                        en: "If your database has the OCA app **web_responsive**, a small bridge module installs by itself so the numbers sit on the corner of each app icon. Without web_responsive, the numbers show in the standard app menu.",
                        vi: "Nếu Odoo của anh chị có ứng dụng OCA **web_responsive**, một module cầu nối nhỏ tự cài theo để số nằm ở góc mỗi biểu tượng ứng dụng. Không có web_responsive thì số hiện ở danh sách ứng dụng chuẩn.",
                        es: "Si su base de datos tiene la aplicación OCA **web_responsive**, se instala sola un pequeño módulo puente para que los números aparezcan en la esquina de cada icono de aplicación. Sin web_responsive, los números se muestran en el menú estándar de aplicaciones.",
                        fr: "Si votre base de données contient l'application OCA **web_responsive**, un petit module de liaison s'installe automatiquement afin que les nombres apparaissent dans le coin de chaque icône d'application. Sans web_responsive, les nombres s'affichent dans le menu standard des applications.",
                        ar: "إذا كانت قاعدة بياناتك تحتوي على تطبيق OCA **web_responsive**، فستُثبَّت وحدة وصل صغيرة تلقائيًا، فتظهر الأرقام في زاوية أيقونة كل تطبيق. بدون web_responsive، تظهر الأرقام في قائمة التطبيقات العادية.",
                    } },
                ],
            },
            {
                id: "choose", icon: "sliders-horizontal", title: { en: "Choose what is counted", vi: "Chọn đếm những gì", es: "Elija qué se cuenta", fr: "Choisir ce qui est compté", ar: "اختر ما يُحتسب" },
                blocks: [
                    { step: {
                        title: { en: "Settings › Menu Badges", vi: "Cài đặt › Menu Badges", es: "Ajustes › Menu Badges", fr: "Paramètres › Menu Badges", ar: "الإعدادات › Menu Badges" },
                        t: {
                            en: "In [[Settings]], open **Menu Badges** ((1)). Untick what you do not want to count ((2)), choose how often the numbers refresh ((3)) and press **Save**.",
                            vi: "Trong [[Cài đặt]], mở **Menu Badges** ((1)). Bỏ chọn những gì không muốn đếm ((2)), chọn bao nhiêu phút tải lại số ((3)) rồi bấm **Lưu**.",
                            es: "En [[Ajustes]], abra **Menu Badges** ((1)). Desmarque lo que no quiere contar ((2)), elija cada cuánto se actualizan los números ((3)) y pulse **Guardar**.",
                            fr: "Dans [[Paramètres]], ouvrez **Menu Badges** ((1)). Décochez ce que vous ne voulez pas compter ((2)), choisissez à quelle fréquence les chiffres se mettent à jour ((3)) et appuyez sur **Enregistrer**.",
                            ar: "في [[الإعدادات]]، افتح **Menu Badges** ((1)). ألغِ تحديد ما ليس مطلوبًا احتسابه ((2))، واختر عدد مرات تحديث الأرقام ((3))، واضغط **حفظ**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "**Menu Badges** in Settings", vi: "**Menu Badges** trong Cài đặt", es: "**Menu Badges** en Ajustes", fr: "**Menu Badges** dans Paramètres", ar: "**Menu Badges** في الإعدادات" },
                            { en: "One switch per kind of work", vi: "Mỗi loại việc một ô chọn", es: "Un interruptor por cada tipo de trabajo", fr: "Un interrupteur par type de travail", ar: "مفتاح واحد لكل نوع من العمل" },
                            { en: "Refresh every … minutes", vi: "Tải lại sau … phút", es: "Actualizar cada … minutos", fr: "Actualiser toutes les … minutes", ar: "تحديث كل … دقيقة" },
                        ],
                    } },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này", es: "Volver a abrir esta guía", fr: "Rouvrir ce guide", ar: "افتح هذا الدليل مرة أخرى" },
                blocks: [
                    { p: {
                        en: "Everyone: press **Guide** at the bottom of the window **What's new in …**. Administrators: [[Settings › Menu Badges Guide]].",
                        vi: "Mọi người: bấm **Hướng dẫn** ở cuối cửa sổ **Có gì mới ở …**. Quản trị: [[Cài đặt › Hướng dẫn Menu Badges]].",
                        es: "Todos: pulse **Guía** en la parte inferior de la ventana **Novedades en …**. Administradores: [[Ajustes › Guía de Menu Badges]].",
                        fr: "Tous les utilisateurs : appuyez sur **Guide** en bas de la fenêtre **Quoi de neuf dans …**. Administrateurs : [[Paramètres › Guide de Menu Badges]].",
                        ar: "للجميع: اضغط **الدليل** في أسفل النافذة **ما الجديد في …**. المسؤولون: [[الإعدادات › دليل Menu Badges]].",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo ponerse en contacto con MINIGATE.", fr: "Questions fréquentes et comment contacter MINIGATE.", ar: "الأسئلة الشائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["Why is the number different from the clock icon of Odoo?", "The clock of Odoo counts all your activities, also the ones due later. Menu Badges counts only overdue and today, and adds other kinds of work (late tasks, bills past due…), app by app."],
                             ["A task is finished but still counted", "Move it to a folded stage such as Done, or mark it done. Tasks in a folded stage are not counted."],
                             ["I do not see any number", "You only see numbers for apps you can open, and only for your own work. Reload the page; the numbers also refresh every few minutes."],
                             ["Does it change my data or send anything?", "No. It only counts. Nothing is saved and nothing leaves your Odoo."]],
                        vi: [["Vì sao số khác với biểu tượng đồng hồ của Odoo?", "Đồng hồ của Odoo đếm mọi hoạt động, cả việc chưa tới hạn. Menu Badges chỉ đếm quá hạn và hôm nay, và đếm thêm loại việc khác (nhiệm vụ trễ, hoá đơn quá hạn…), theo từng ứng dụng."],
                             ["Việc đã xong mà vẫn được đếm", "Kéo việc sang cột gập như Xong, hoặc đánh dấu hoàn thành. Việc ở cột gập không được đếm."],
                             ["Không thấy số nào", "Anh chị chỉ thấy số ở ứng dụng mình mở được, và chỉ việc của chính mình. Tải lại trang; số cũng tự tải lại sau vài phút."],
                             ["Ứng dụng có sửa dữ liệu hay gửi gì ra ngoài không?", "Không. Ứng dụng chỉ đếm. Không lưu gì, không gửi gì ra khỏi Odoo của anh chị."]],
                        es: [["¿Por qué el número es distinto del icono de reloj de Odoo?","El reloj de Odoo cuenta todas sus actividades, también las que vencen más adelante. Menu Badges cuenta solo las vencidas y las de hoy, y añade otros tipos de trabajo (tareas atrasadas, facturas vencidas…), aplicación por aplicación."],["Una tarea está terminada pero sigue contando","Muévala a una etapa plegada, como Hecho, o márquela como hecha. Las tareas en una etapa plegada no se cuentan."],["No veo ningún número","Solo ve números de las aplicaciones a las que puede acceder, y solo de su propio trabajo. Recargue la página; los números también se actualizan cada pocos minutos."],["¿Cambia mis datos o envía algo?","No. Solo cuenta. No se guarda nada y nada sale de su Odoo."]],
                        fr: [["Pourquoi le nombre est-il différent de l'icône horloge d'Odoo ?","L'horloge d'Odoo compte toutes vos activités, y compris celles prévues plus tard. Menu Badges compte uniquement celles en retard et celles du jour, et ajoute d'autres types de travail (tâches en retard, factures échues…), application par application."],["Une tâche est terminée mais elle est toujours comptée","Déplacez-la vers une étape repliée, comme Terminé, ou marquez-la comme terminée. Les tâches dans une étape repliée ne sont pas comptées."],["Je ne vois aucun nombre","Vous ne voyez les nombres que pour les applications que vous pouvez ouvrir, et seulement pour votre propre travail. Rechargez la page ; les nombres s'actualisent aussi toutes les quelques minutes."],["Cela modifie-t-il mes données ou envoie-t-il quoi que ce soit ?","Non. Cela ne fait que compter. Rien n’est enregistré et rien ne quitte votre Odoo."]],
                        ar: [["لماذا يختلف الرقم عن أيقونة الساعة في Odoo؟","تحسب ساعة Odoo كل أنشطتك، ومنها التي موعدها لاحقًا. يحسب Menu Badges المتأخرة والمستحقة اليوم فقط، ويضيف أنواعًا أخرى من العمل (المهام المتأخرة، والفواتير منتهية السداد…)، لكل تطبيق على حدة."],["المهمة منتهية لكنها ما زالت محتسبة","انقلها إلى مرحلة مطوية مثل «تم»، أو حدد أنها منتهية. لا تُحتسب المهام الموجودة في مرحلة مطوية."],["لا أرى أي رقم","لا تظهر لك إلا الأرقام الخاصة بالتطبيقات التي يمكنك فتحها، وبعملك أنت فقط. أعد تحميل الصفحة؛ وتتحدث الأرقام أيضًا كل بضع دقائق."],["هل يغيّر بياناتي أو يرسل أي شيء؟","لا. يقوم التطبيق بالعدّ فقط. لا يتم حفظ أي شيء، ولا يُرسل أي شيء خارج Odoo الخاص بك."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contactar con MINIGATE", fr: "Contacter MINIGATE", ar: "اتصل بـ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin resolverlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que por favor no envíe contraseñas ni datos de sus clientes. Respondemos en un plazo de 2 días laborables.", fr: "Toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème précisément : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s’est passé à la place, le message d’erreur exact (une capture d’écran aide) et votre version et édition d’Odoo. Nous n’avons pas accès à votre Odoo, donc ne transmettez pas de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت عالقًا؟ اكتب إلى **lienhe@minigate.com.vn** وصِف المشكلة بدقة: ماذا فعلت (القائمة والأزرار، خطوة بخطوة)، وماذا كنت تتوقع، وماذا حدث بدلًا من ذلك، ونص رسالة الخطأ بالضبط (تفيد لقطة الشاشة)، وإصدار Odoo ونسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
