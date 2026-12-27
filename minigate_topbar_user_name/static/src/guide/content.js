/** @odoo-module **/
// Show User Name in Top Bar — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Show User Name in Top Bar Guide", vi: "Hướng dẫn Hiện tên người dùng trên thanh trên cùng", es: "Guía de Show User Name in Top Bar", fr: "Guide de Show User Name in Top Bar", ar: "دليل Show User Name in Top Bar" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Show User Name in Top Bar", vi: "Cách dùng Hiện tên người dùng trên thanh trên cùng", es: "Cómo usar Show User Name in Top Bar", fr: "Comment utiliser Show User Name in Top Bar", ar: "كيفية استخدام Show User Name in Top Bar" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes; haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape, avec des images — cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلًا من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور — انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل**.",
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
        title: { en: "Getting started", vi: "Bắt đầu", es: "Primeros pasos", fr: "Premiers pas", ar: "البدء" },
        desc: { en: "Why the app was made and where the name is shown.", vi: "Ứng dụng sinh ra để làm gì và tên hiện ở đâu.", es: "Por qué se creó la aplicación y dónde se muestra el nombre.", fr: "Pourquoi l'application a été créée et où le nom est affiché.", ar: "لماذا أُنشئ التطبيق وأين يظهر الاسم." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا أُنشئ هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "Odoo shows only a small round picture at the top right. When one person has two accounts (for example the administrator account and their own), or when several people share a computer, it is easy to work in the wrong account: a quotation is sent or data is changed under someone else's name.",
                        vi: "Odoo chỉ hiện một hình tròn nhỏ ở góc trên bên phải. Khi một người có hai tài khoản (ví dụ tài khoản quản trị và tài khoản của mình), hoặc nhiều người dùng chung một máy, rất dễ làm nhầm tài khoản: báo giá gửi đi hay dữ liệu bị sửa dưới tên người khác.",
                        es: "Odoo solo muestra una pequeña imagen redonda en la parte superior derecha. Cuando una persona tiene dos cuentas (por ejemplo, la cuenta de administrador y la suya propia), o cuando varias personas comparten un ordenador, es fácil trabajar en la cuenta equivocada: se envía un presupuesto o se cambian datos con el nombre de otra persona.",
                        fr: "Odoo affiche seulement une petite image ronde en haut à droite. Lorsqu'une personne possède deux comptes (par exemple le compte administrateur et son propre compte), ou lorsque plusieurs personnes partagent un ordinateur, il est facile de travailler dans le mauvais compte : un devis est envoyé ou des données sont modifiées au nom de quelqu'un d'autre.",
                        ar: "يعرض Odoo صورة صغيرة دائرية فقط في الزاوية العلوية. عندما يملك الشخص حسابين (مثلاً حساب المسؤول وحسابه الشخصي)، أو عندما يشترك عدة أشخاص في جهاز واحد، يسهل العمل بالحساب الخطأ: يُرسل عرض أسعار أو تُغيَّر بيانات باسم شخص آخر.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "The name of the person who is logged in is always shown next to the picture, on every screen. One look at the top bar is enough to know which account you are using.",
                        vi: "Tên người đang đăng nhập luôn hiện cạnh hình tròn, ở mọi màn hình. Nhìn thanh trên cùng một lần là biết mình đang dùng tài khoản nào.",
                        es: "El nombre de la persona que ha iniciado sesión se muestra siempre junto a la imagen, en todas las pantallas. Basta con mirar la barra superior para saber qué cuenta está usando.",
                        fr: "Le nom de la personne connectée est toujours affiché à côté de l'image, sur chaque écran. Un coup d'œil à la barre supérieure suffit pour savoir quel compte vous utilisez.",
                        ar: "يظهر اسم الشخص المسجّل دخوله دائمًا بجانب الصورة، في كل شاشة. نظرة واحدة إلى الشريط العلوي تكفي لمعرفة الحساب الذي تستخدمه.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "À qui s'adresse l'application", ar: "لمن هو" } },
                    { list: {
                        en: ["Administrators who switch between their own account and the administrator account.",
                             "Teams that share a computer at a counter, a shop or a warehouse.",
                             "Anyone who opens Odoo in several browser tabs or windows.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Người quản trị hay chuyển giữa tài khoản của mình và tài khoản quản trị.",
                             "Nhóm dùng chung một máy ở quầy, cửa hàng hay kho.",
                             "Người mở Odoo ở nhiều thẻ hoặc nhiều cửa sổ trình duyệt.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                        es: ["Administradores que cambian entre su propia cuenta y la cuenta de administrador.","Equipos que comparten una computadora en un mostrador, una tienda o un almacén.","Cualquier persona que abra Odoo en varias pestañas o ventanas del navegador.","Cualquier compañía que use Odoo 17, 18, 19 o 20, Community o Enterprise."],
                        fr: ["Les administrateurs qui passent de leur propre compte au compte administrateur.","Les équipes qui partagent un ordinateur à un comptoir, dans une boutique ou un entrepôt.","Toute personne qui ouvre Odoo dans plusieurs onglets ou fenêtres du navigateur.","Toute société utilisant Odoo 17, 18, 19 ou 20, Community ou Enterprise."],
                        ar: ["المسؤولون الذين يتنقلون بين حسابهم الشخصي وحساب المسؤول.","الفرق التي تشترك في جهاز واحد عند منضدة أو في متجر أو مستودع.","أي شخص يفتح Odoo في عدة علامات تبويب أو نوافذ للمتصفح.","أي شركة تستخدم Odoo 17 أو 18 أو 19 أو 20، النسخة Community أو Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it adds no menu, no setting and no data. It only shows the name that Odoo already knows. On a narrow screen, such as a phone, the name is hidden to keep room for the menu.",
                        vi: "Những gì ứng dụng **không** làm: không thêm menu làm việc, không thêm cài đặt, không lưu dữ liệu nào. Ứng dụng chỉ hiện cái tên Odoo đã biết sẵn. Trên màn hình hẹp như điện thoại, tên được ẩn để nhường chỗ cho menu.",
                        es: "Lo que la aplicación **no** hace: no añade ningún menú, ningún ajuste ni ningún dato. Solo muestra el nombre que Odoo ya conoce. En una pantalla estrecha, como la de un teléfono, el nombre se oculta para dejar espacio al menú.",
                        fr: "Ce que l'application ne fait **pas** : elle n'ajoute ni menu, ni paramètre, ni donnée. Elle affiche seulement le nom qu'Odoo connaît déjà. Sur un petit écran, comme un téléphone, le nom est masqué pour laisser de la place au menu.",
                        ar: "ما **ليس** من وظائف التطبيق: لا يضيف أي قائمة أو إعداد أو بيانات. يعرض فقط الاسم الذي يعرفه Odoo أصلاً. على شاشة ضيقة، مثل الهاتف، يُخفى الاسم لإفساح المجال للقائمة.",
                    } },
                    { tip: {
                        en: "A short video is listed in chapter 3, **Questions & help**.",
                        vi: "Video ngắn có ở chương 3, **Hỏi đáp & hỗ trợ**.",
                        es: "Un vídeo corto aparece en el capítulo 3, **Preguntas y ayuda**.",
                        fr: "Une courte vidéo est indiquée au chapitre 3, **Questions & aide**.",
                        ar: "يوجد فيديو قصير مذكور في الفصل 3، **الأسئلة والمساعدة**.",
                    } },
                ],
            },
            {
                id: "where", icon: "map-pin", title: { en: "Where the name is shown", vi: "Tên hiện ở đâu", es: "Dónde se muestra el nombre", fr: "Où le nom est affiché", ar: "أين يظهر الاسم" },
                blocks: [
                    { step: {
                        title: { en: "Next to your picture, top right", vi: "Cạnh hình của anh chị, góc trên bên phải", es: "Junto a su foto, arriba a la derecha", fr: "À côté de votre photo, en haut à droite", ar: "بجوار صورتك، في الزاوية العلوية" },
                        t: {
                            en: "On every Odoo screen, at the top right, your name ((1)) is shown next to your picture. Nothing to press: it is always there.",
                            vi: "Ở mọi màn hình Odoo, góc trên bên phải, tên anh chị ((1)) hiện cạnh hình tròn. Không cần bấm gì: tên luôn nằm đó.",
                            es: "En todas las pantallas de Odoo, arriba a la derecha, su nombre ((1)) aparece junto a su foto. No hay nada que pulsar: siempre está visible.",
                            fr: "Sur chaque écran d'Odoo, en haut à droite, votre nom ((1)) s'affiche à côté de votre photo. Rien à cliquer : il est toujours là.",
                            ar: "يظهر في كل شاشة من Odoo، في الزاوية العلوية، اسمك ((1)) بجوار صورتك. لا حاجة للضغط على أي شيء: يظهر دائماً.",
                        },
                        img: "topbar",
                        legend: [
                            { en: "The name of the person who is logged in", vi: "Tên người đang đăng nhập", es: "El nombre de la persona que ha iniciado sesión", fr: "Le nom de la personne connectée", ar: "اسم الشخص الذي سجّل الدخول" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "admin", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt", es: "Ajustes", fr: "Paramètres", ar: "الإعدادات" },
        desc: { en: "Install the app, find this guide, see the database name.", vi: "Cài ứng dụng, mở lại hướng dẫn, xem tên cơ sở dữ liệu.", es: "Instale la aplicación, encuentre esta guía y vea el nombre de la base de datos.", fr: "Installer l'application, trouver ce guide, voir le nom de la base de données.", ar: "ثبّت التطبيق، واعثر على هذا الدليل، وشاهد اسم قاعدة البيانات." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                tasks: [
                    {
                        id: "apps", title: { en: "Install from the Apps menu", vi: "Cài từ menu Ứng dụng", es: "Instalar desde el menú Aplicaciones", fr: "Installer depuis le menu Apps", ar: "ثبّت من قائمة التطبيقات" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Search and install", vi: "Tìm và cài", es: "Buscar e instalar", fr: "Rechercher et installer", ar: "ابحث ثم ثبّت" },
                                t: {
                                    en: "Open [[Apps]], remove the **Apps** filter, search for **Show User Name** ((1)) and press **Activate** on the app ((2)). The page reloads and the name appears in the top bar for every user.",
                                    vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Hiện tên người dùng** ((1)) rồi bấm **Kích hoạt** trên thẻ ứng dụng ((2)). Trang tải lại và tên hiện trên thanh trên cùng cho mọi người dùng.",
                                    es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Show User Name** ((1)) y pulse **Activar** en la aplicación ((2)). La página se recarga y el nombre aparece en la barra superior para todos los usuarios.",
                                    fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Show User Name** ((1)) et cliquez sur **Activer** sur l'application ((2)). La page se recharge et le nom apparaît dans la barre supérieure pour chaque utilisateur.",
                                    ar: "افتح [[التطبيقات]]، وأزل فلتر **التطبيقات**، وابحث عن **Show User Name** ((1)) واضغط **تفعيل** على التطبيق ((2)). يُعاد تحميل الصفحة ويظهر الاسم في الشريط العلوي لكل مستخدم.",
                                },
                                img: "apps",
                                legend: [
                                    { en: "Search for the app", vi: "Tìm ứng dụng", es: "Buscar la aplicación", fr: "Rechercher l'application", ar: "ابحث عن التطبيق" },
                                    { en: "The app: press **Activate** on it (once installed it shows **Learn More**)", vi: "Ứng dụng: bấm **Kích hoạt** trên thẻ này (cài xong thẻ hiện **Tìm hiểu thêm**)", es: "La aplicación: pulse **Activar** en ella (una vez instalada muestra **Más información**)", fr: "L'application : cliquez sur **Activer** (une fois installée, elle affiche **En savoir plus**)", ar: "التطبيق: اضغط **تفعيل** عليه (بعد التثبيت يظهر **معرفة المزيد**)" },
                                ],
                            } },
                            { tip: {
                                en: "There is nothing to set up. To remove the name again, uninstall the app from the same screen.",
                                vi: "Không cần cài đặt gì thêm. Muốn bỏ tên đi thì gỡ ứng dụng ở cùng màn hình này.",
                                es: "No hay nada que configurar. Para quitar el nombre de nuevo, desinstale la aplicación desde la misma pantalla.",
                                fr: "Il n'y a rien à configurer. Pour retirer le nom, désinstallez l'application depuis le même écran.",
                                ar: "لا يوجد ما يلزم ضبطه. لإزالة الاسم مرة أخرى، ألغِ تثبيت التطبيق من الشاشة نفسها.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này", es: "Volver a abrir esta guía", fr: "Ouvrir à nouveau ce guide", ar: "افتح هذا الدليل مرة أخرى" },
                blocks: [
                    { step: {
                        title: { en: "Settings › Users & Companies › Guide", vi: "Cài đặt › Người dùng & Công ty › Hướng dẫn", es: "Ajustes › Usuarios y compañías › Guía", fr: "Paramètres › Utilisateurs & Sociétés › Guide", ar: "الإعدادات › المستخدمون والشركات › الدليل" },
                        t: {
                            en: "In [[Settings]], open the menu **Users & Companies** ((1)) and choose **Guide** ((2)).",
                            vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** ((1)) rồi chọn **Hướng dẫn** ((2)).",
                            es: "En [[Ajustes]], abra el menú **Usuarios y compañías** ((1)) y elija **Guía** ((2)).",
                            fr: "Dans [[Paramètres]], ouvrez le menu **Utilisateurs & Sociétés** ((1)) et choisissez **Guide** ((2)).",
                            ar: "في [[الإعدادات]]، افتح القائمة **المستخدمون والشركات** ((1)) واختر **الدليل** ((2)).",
                        },
                        img: "guide_menu",
                        legend: [
                            { en: "**Users & Companies**", vi: "**Người dùng & Công ty**", es: "**Usuarios y compañías**", fr: "**Utilisateurs & Sociétés**", ar: "**المستخدمون والشركات**" },
                            { en: "**Guide**", vi: "**Hướng dẫn**", es: "**Guía**", fr: "**Guide**", ar: "**الدليل**" },
                        ],
                    } },
                ],
            },
            {
                id: "debug", icon: "database", title: { en: "See the database name", vi: "Xem tên cơ sở dữ liệu", es: "Ver el nombre de la base de datos", fr: "Voir le nom de la base de données", ar: "شاهد اسم قاعدة البيانات" },
                blocks: [
                    { step: {
                        title: { en: "Only in developer mode", vi: "Chỉ khi bật chế độ nhà phát triển", es: "Solo en modo desarrollador", fr: "Uniquement en mode développeur", ar: "فقط في وضع المطور" },
                        t: {
                            en: "When developer mode is on, the database name ((1)) is shown after the user name, as in standard Odoo. In normal use only the name is shown.",
                            vi: "Khi bật chế độ nhà phát triển, tên cơ sở dữ liệu ((1)) hiện sau tên người dùng, giống Odoo gốc. Dùng bình thường thì chỉ hiện tên.",
                            es: "Con el modo desarrollador activado, el nombre de la base de datos ((1)) se muestra después del nombre de usuario, como en Odoo estándar. En el uso normal solo se muestra el nombre.",
                            fr: "Quand le mode développeur est activé, le nom de la base de données ((1)) s'affiche après le nom de l'utilisateur, comme dans Odoo standard. En usage normal, seul le nom est affiché.",
                            ar: "عند تشغيل وضع المطور، يظهر اسم قاعدة البيانات ((1)) بعد اسم المستخدم، كما في Odoo العادي. في الاستخدام العادي يظهر الاسم فقط.",
                        },
                        img: "debug",
                        legend: [
                            { en: "The database name (developer mode only)", vi: "Tên cơ sở dữ liệu (chỉ ở chế độ nhà phát triển)", es: "El nombre de la base de datos (solo modo desarrollador)", fr: "Le nom de la base de données (mode développeur uniquement)", ar: "اسم قاعدة البيانات (في وضع المطور فقط)" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions & aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions, a short video, and how to contact MINIGATE.", vi: "Câu hỏi thường gặp, video ngắn, và cách liên hệ MINIGATE.", es: "Preguntas frecuentes, un vídeo corto y cómo contactar con MINIGATE.", fr: "Questions fréquentes, une courte vidéo et comment contacter MINIGATE.", ar: "الأسئلة الشائعة، وفيديو قصير، وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["I installed the app but I do not see the name", "Reload the page. If the window is narrow, make it wider: on small screens the name is hidden to keep room for the menu."],
                             ["Can I choose who sees the name?", "No. Every user sees their own name. There is no setting."],
                             ["Does it work on a phone?", "On a phone the screen is narrow, so Odoo hides the name. Open the menu with your picture to see who is logged in."],
                             ["Does it change my data?", "No. The app adds nothing to your data and saves nothing. Uninstalling it leaves Odoo exactly as before."]],
                        vi: [["Đã cài mà không thấy tên", "Tải lại trang. Nếu cửa sổ hẹp, kéo rộng ra: trên màn hình nhỏ tên được ẩn để nhường chỗ cho menu."],
                             ["Có chọn được ai thấy tên không?", "Không. Mỗi người thấy tên của chính mình. Không có cài đặt nào."],
                             ["Dùng trên điện thoại được không?", "Màn hình điện thoại hẹp nên Odoo ẩn tên. Bấm vào hình của anh chị để xem ai đang đăng nhập."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Ứng dụng không thêm ô nào, không lưu gì. Gỡ ra thì Odoo trở lại y như cũ."]],
                        es: [["He instalado la aplicación, pero no veo el nombre","Recargue la página. Si la ventana es estrecha, amplíela: en pantallas pequeñas el nombre se oculta para dejar espacio al menú."],["¿Puedo elegir quién ve el nombre?","No. Cada usuario ve su propio nombre. No hay ningún ajuste."],["¿Funciona en un teléfono?","En un teléfono la pantalla es estrecha, así que Odoo oculta el nombre. Abra el menú con su foto para ver quién ha iniciado sesión."],["¿Cambia mis datos?","No. La aplicación no añade nada a sus datos ni guarda nada. Al desinstalarla, Odoo queda exactamente como estaba antes."]],
                        fr: [["J'ai installé l'application mais je ne vois pas le nom","Rechargez la page. Si la fenêtre est étroite, élargissez-la : sur les petits écrans, le nom est masqué pour laisser de la place au menu."],["Puis-je choisir qui voit le nom ?","Non. Chaque utilisateur voit son propre nom. Il n'y a pas de paramètre."],["Cela fonctionne-t-il sur un téléphone ?","Sur téléphone, l’écran est étroit : Odoo masque donc le nom. Ouvrez le menu avec votre photo pour voir qui est connecté."],["Cela modifie-t-il mes données ?","Non. L’application n’ajoute rien à vos données et n’enregistre rien. La désinstallation laisse Odoo exactement comme avant."]],
                        ar: [["ثبّتُّ التطبيق لكنني لا أرى الاسم","أعد تحميل الصفحة. إذا كانت النافذة ضيقة، فوسّعها: على الشاشات الصغيرة يُخفى الاسم لإفساح المجال للقائمة."],["هل يمكنني اختيار من يرى الاسم؟","لا. يرى كل مستخدم اسمه الخاص. لا يوجد إعداد لذلك."],["هل يعمل على الهاتف؟","على الهاتف تكون الشاشة ضيقة، لذلك يخفي Odoo الاسم. افتح القائمة بصورتك لترى من سجّل الدخول."],["هل يغيّر بياناتي؟","لا. لا يضيف التطبيق أي شيء إلى بياناتك ولا يحفظ شيئًا. إلغاء تثبيته يترك Odoo كما كان تمامًا."]],
                    } },
                ],
            },
            {
                id: "videos", icon: "video", title: { en: "Short video", vi: "Video ngắn", es: "Vídeo corto", fr: "Courte vidéo", ar: "فيديو قصير" },
                blocks: [
                    { list: {
                        en: ["Show the user name in the top bar: why and how to install (1 minute)"],
                        vi: ["Hiện tên người dùng trên thanh trên cùng: để làm gì và cách cài (1 phút)"],
                        es: ["Mostrar el nombre de usuario en la barra superior: por qué y cómo instalarlo (1 minuto)"],
                        fr: ["Afficher le nom de l’utilisateur dans la barre supérieure : pourquoi et comment l’installer (1 minute)"],
                        ar: ["إظهار اسم المستخدم في الشريط العلوي: سبب استخدامه وطريقة تثبيته (المدة: 1 دقيقة)"],
                    } },
                    { p: {
                        en: "Watch it on the MINIGATE YouTube channel or on the app page in the Odoo Apps store.",
                        vi: "Xem trên kênh YouTube của MINIGATE hoặc trên trang của ứng dụng ở kho Odoo Apps.",
                        es: "Véalo en el canal de YouTube de MINIGATE o en la página de la aplicación en la tienda Odoo Apps.",
                        fr: "Regardez-la sur la chaîne YouTube de MINIGATE ou sur la page de l’application dans la boutique Odoo Apps.",
                        ar: "شاهده على قناة MINIGATE على YouTube أو في صفحة التطبيق في متجر Odoo Apps.",
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contacte con MINIGATE", fr: "Contacter MINIGATE", ar: "تواصل مع MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** — we reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** — MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue teniendo problemas? Escriba a **lienhe@minigate.com.vn**; le respondemos en un plazo de 2 días laborables.", fr: "Vous êtes toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** — nous répondons sous 2 jours ouvrés.", ar: "ما زلت عالقًا؟ اكتب إلى **lienhe@minigate.com.vn** — نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
