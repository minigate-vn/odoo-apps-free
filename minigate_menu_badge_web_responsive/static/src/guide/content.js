/** @odoo-module **/
// Menu Badges for web_responsive — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Menu Badges for web_responsive — Guide", vi: "Hướng dẫn Số việc mới cho web_responsive", es: "Menu Badges for web_responsive — Guía", fr: "Menu Badges for web_responsive — Guide", ar: "Menu Badges for web_responsive — دليل" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Menu Badges for web_responsive", vi: "Cách dùng Số việc mới cho web_responsive", es: "Cómo usar Menu Badges for web_responsive", fr: "Comment utiliser Menu Badges for web_responsive", ar: "كيفية استخدام Menu Badges for web_responsive" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes; haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape, avec des images : cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلا أدناه أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور، انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **دليل**.",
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
    {
        id: "start", icon: "flag", roles: ["all"],
        title: { en: "Getting started", vi: "Bắt đầu", es: "Primeros pasos", fr: "Bien démarrer", ar: "البدء" },
        desc: { en: "Why this small add-on exists and what it changes.", vi: "Phần gắn thêm này để làm gì và đổi gì trên màn hình.", es: "Por qué existe este pequeño complemento y qué cambia.", fr: "Pourquoi ce petit module existe et ce qu'il change.", ar: "لماذا يوجد هذا الملحق الصغير وما الذي يغيّره." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا أُنشئ هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "Many Odoo Community companies use the free app **web_responsive** from OCA: a full screen of big app icons. Without this add-on, the numbers of **Menu Badges** sit in a corner of each icon and can be hidden by the icon's own shape.",
                        vi: "Nhiều công ty dùng Odoo Community cài ứng dụng miễn phí **web_responsive** của OCA: một màn hình đầy biểu tượng ứng dụng to. Không có phần gắn thêm này, con số của **Số việc mới trên menu** nằm lệch, có thể bị biểu tượng che.",
                        es: "Muchas empresas que usan Odoo Community utilizan la aplicación gratuita **web_responsive** de OCA: una pantalla completa con iconos grandes de aplicaciones. Sin este complemento, los números de **Menu Badges** aparecen en una esquina de cada icono y pueden quedar ocultos por la forma del propio icono.",
                        fr: "Beaucoup d'entreprises utilisant Odoo Community emploient l'application gratuite **web_responsive** de l'OCA : un écran plein de grandes icônes d'applications. Sans ce module, les chiffres de **Menu Badges** se trouvent dans un coin de chaque icône et peuvent être masqués par la forme de l'icône.",
                        ar: "تستخدم شركات كثيرة تعمل على Odoo Community التطبيق المجاني **web_responsive** من OCA: شاشة كاملة من أيقونات التطبيقات الكبيرة. بدون هذا الملحق، تقع أرقام **Menu Badges** في زاوية كل أيقونة، وقد يخفيها شكل الأيقونة نفسها.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "Each number sits clearly on the top right corner of its app icon ((1)), the same as on Odoo Enterprise. You do nothing: the add-on installs by itself when both **Menu Badges** and **web_responsive** are installed.",
                        vi: "Mỗi con số nằm gọn ở góc trên bên phải biểu tượng ứng dụng ((1)), giống Odoo Enterprise. Anh chị không phải làm gì: phần gắn thêm tự cài khi đã có cả **Số việc mới trên menu** và **web_responsive**.",
                        es: "Cada número se ve claramente en la esquina superior derecha de su icono de aplicación ((1)), igual que en Odoo Enterprise. Usted no tiene que hacer nada: el complemento se instala solo cuando **Menu Badges** y **web_responsive** están instalados.",
                        fr: "Chaque chiffre apparaît bien visible dans le coin supérieur droit de son icône d'application ((1)), comme dans Odoo Enterprise. Vous n'avez rien à faire : le module s'installe tout seul lorsque **Menu Badges** et **web_responsive** sont installés.",
                        ar: "يظهر كل رقم بوضوح في الزاوية العلوية من أيقونة تطبيقه ((1))، مثل Odoo Enterprise. لا تحتاج إلى فعل شيء: يُثبَّت الملحق تلقائيا عند تثبيت **Menu Badges** و**web_responsive** معا.",
                    } },
                    { img: "wr_home", legend: [
                        { en: "The number of things waiting for you in this app", vi: "Số việc đang chờ anh chị trong ứng dụng này", es: "La cantidad de asuntos pendientes para usted en esta aplicación", fr: "Le nombre d'éléments qui vous attendent dans cette application", ar: "عدد الأشياء التي تنتظرك في هذا التطبيق" },
                    ] },
                    { step: {
                        title: { en: "Click the number", vi: "Bấm vào con số", es: "Haga clic en el número", fr: "Cliquez sur le nombre", ar: "انقر على الرقم" },
                        t: { en: "The window **What's new in ...** lists each kind of work ((1)). Click **Open** ((2)) to see only the items behind the number.", vi: "Cửa sổ **Có gì mới ở ...** liệt kê từng loại việc ((1)). Bấm **Mở** ((2)) để chỉ xem các phiếu nằm sau con số.", es: "La ventana **Novedades en ...** muestra cada tipo de trabajo ((1)). Haga clic en **Abrir** ((2)) para ver solo los elementos detrás del número.", fr: "La fenêtre **Quoi de neuf dans ...** répertorie chaque type de travail ((1)). Cliquez sur **Ouvert** ((2)) pour voir uniquement les éléments derrière le nombre.", ar: "تعرض النافذة **ما الجديد في ...** كل نوع من العمل ((1)). انقر على **فتح** ((2)) لرؤية العناصر التي يمثلها الرقم فقط." },
                        img: "wr_popup",
                        legend: [
                            { en: "One kind of work and the menu where it is", vi: "Một loại việc và menu chứa nó", es: "Un tipo de trabajo y el menú donde se encuentra", fr: "Un type de travail et le menu où il se trouve", ar: "نوع واحد من العمل والقائمة الموجود فيها" },
                            { en: "**Open**: show exactly these items", vi: "**Mở**: hiện đúng các phiếu này", es: "**Abrir**: mostrar exactamente estos elementos", fr: "**Ouvert** : affiche exactement ces éléments", ar: "**فتح**: اعرض هذه العناصر بالضبط" },
                        ],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "Pour qui", ar: "لمن هذا التطبيق" } },
                    { list: {
                        en: ["Companies that use **Menu Badges** together with OCA **web_responsive** on Odoo 17, 18, 19 or 20."],
                        vi: ["Công ty dùng **Số việc mới trên menu** cùng **web_responsive** của OCA trên Odoo 17, 18, 19 hoặc 20."],
                        es: ["Empresas que usan **Menu Badges** junto con OCA **web_responsive** en Odoo 17, 18, 19 o 20."],
                        fr: ["Entreprises qui utilisent **Menu Badges** avec OCA **web_responsive** sur Odoo 17, 18, 19 ou 20."],
                        ar: ["الشركات التي تستخدم **Menu Badges** مع OCA **web_responsive** على Odoo 17 أو 18 أو 19 أو 20."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it counts nothing by itself and adds no setting. Everything else (popup, bell, red numbers on menus, settings) comes from **Menu Badges** — see the menu [[Settings › Menu Badges Guide]].",
                        vi: "Những gì ứng dụng **không** làm: không tự đếm gì, không thêm cài đặt. Mọi phần khác (bảng chi tiết, chuông, số đỏ trên menu, cài đặt) thuộc **Số việc mới trên menu** — xem menu [[Cài đặt › Hướng dẫn Menu Badges]].",
                        es: "Lo que la aplicación **no** hace: no cuenta nada por sí sola y no añade ningún ajuste. Todo lo demás (ventana emergente, campana, números rojos en los menús, ajustes) viene de **Menu Badges**. Consulte el menú [[Ajustes › Menu Badges Guide]].",
                        fr: "Ce que l'application **ne fait pas** : elle ne compte rien par elle-même et n'ajoute aucun paramètre. Tout le reste (fenêtre contextuelle, cloche, chiffres rouges sur les menus, paramètres) vient de **Menu Badges** — voir le menu [[Paramètres › Menu Badges Guide]].",
                        ar: "ما **ليس** من مهام التطبيق: إنه لا يحسب شيئا بنفسه ولا يضيف أي إعداد. كل شيء آخر (النافذة المنبثقة، الجرس، الأرقام الحمراء على القوائم، الإعدادات) يأتي من **Menu Badges** — انظر القائمة [[الإعدادات › Menu Badges Guide]].",
                    } },
                ],
            },
        ],
    },
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo contactar con MINIGATE.", fr: "Questions fréquentes et comment contacter MINIGATE.", ar: "أسئلة شائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp", es: "Preguntas frecuentes", fr: "Questions fréquentes", ar: "الأسئلة الشائعة" },
                blocks: [
                    { faq: {
                        en: [["Do I need to install it?", "No. Odoo installs it by itself when both apps are there. If you remove web_responsive, it goes away too."],
                             ["I see no number on the icons.", "Then nothing is waiting for you, or the counting is turned off in [[Settings › Menu Badges]]. Reload the page once after installing."]],
                        vi: [["Tôi có phải tự cài không?", "Không. Odoo tự cài khi đã có cả hai ứng dụng. Gỡ web_responsive thì phần này cũng tự gỡ theo."],
                             ["Không thấy số trên biểu tượng.", "Nghĩa là không có việc nào chờ anh chị, hoặc loại việc đó đang tắt ở [[Cài đặt › Menu Badges]]. Sau khi cài, tải lại trang một lần."]],
                        es: [["¿Necesito instalarla?","No. Odoo la instala por sí sola cuando ambas aplicaciones están disponibles. Si elimina web_responsive, también desaparece."],["No veo ningún número en los iconos.","Entonces no hay nada pendiente para usted, o el recuento está desactivado en [[Ajustes › Menu Badges]]. Recargue la página una vez después de instalar."]],
                        fr: [["Faut-il l'installer ?","Non. Odoo l'installe automatiquement lorsque les deux applications sont présentes. Si vous supprimez web_responsive, elle disparaît aussi."],["Je ne vois aucun chiffre sur les icônes.","Dans ce cas, rien ne vous attend, ou le comptage est désactivé dans [[Paramètres › Menu Badges]]. Rechargez la page une fois après l'installation."]],
                        ar: [["هل أحتاج إلى تثبيته؟","لا. يقوم Odoo بتثبيته تلقائيا عند وجود التطبيقين معا. إذا أزلت web_responsive، سيُزال هو أيضا."],["لا أرى أي رقم على الأيقونات.","عندها لا يوجد شيء في انتظارك، أو أن العد متوقف في [[الإعدادات › Menu Badges]]. أعد تحميل الصفحة مرة واحدة بعد التثبيت."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin solucionarlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en un plazo de 2 días laborables.", fr: "Vous avez encore besoin d'aide ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème précisément : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s'est passé à la place, le message d'erreur exact (une capture d'écran aide) et votre version et édition d'Odoo. Nous n'avons pas accès à votre Odoo ; merci de ne pas envoyer de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت عالقا؟ اكتب إلى **lienhe@minigate.com.vn** وصف المشكلة بدقة: ماذا فعلت (القائمة والأزرار، خطوة بخطوة)، وماذا توقعت، وماذا حدث بدلا من ذلك، ونص رسالة الخطأ بالضبط (وتفيد لقطة الشاشة)، ورقم إصدار Odoo ونوع نسختك منه. ليس لدينا وصول إلى Odoo لديك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
