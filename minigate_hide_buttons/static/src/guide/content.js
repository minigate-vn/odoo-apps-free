/** @odoo-module **/
// Hide Delete, Print and Export Buttons per User — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Hide Delete, Print and Export Buttons per User Guide", vi: "Hướng dẫn Ẩn nút Xoá, In, Xuất theo người dùng", es: "Guía de Hide Delete, Print and Export Buttons per User", fr: "Guide de Hide Delete, Print and Export Buttons per User", ar: "Hide Delete, Print and Export Buttons per User - الدليل" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Hide Delete, Print and Export Buttons per User", vi: "Cách dùng Ẩn nút Xoá, In, Xuất theo người dùng", es: "Cómo usar Hide Delete, Print and Export Buttons per User", fr: "Comment utiliser Hide Delete, Print and Export Buttons per User", ar: "كيفية استخدام Hide Delete, Print and Export Buttons per User" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes: haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape, avec des images : cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلاً من الأسفل أو من القائمة على اليمين. تظهر كل مهمة خطوة بخطوة مع صور، انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل**.",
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
        desc: { en: "Why the app was made and what it hides.", vi: "Ứng dụng sinh ra để làm gì và ẩn những gì.", es: "Por qué se creó la aplicación y qué oculta.", fr: "Pourquoi l'application a été créée et ce qu'elle masque.", ar: "سبب إنشاء التطبيق وما الذي يخفيه." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا أُنشئ هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "In Odoo every employee sees **Export**, **Print** and **Delete**. In a few seconds anyone can download the whole customer list or price list to Excel and take it away, print documents, or delete a customer or an order by mistake.",
                        vi: "Trong Odoo, nhân viên nào cũng thấy **Xuất**, **In** và **Xoá**. Chỉ vài giây là ai cũng tải được cả danh sách khách hàng hay bảng giá ra Excel mang đi, in tài liệu, hoặc lỡ tay xoá một khách hàng, một đơn hàng.",
                        es: "En Odoo, cada empleado ve **Exportar**, **Imprimir** y **Eliminar**. En pocos segundos, cualquiera puede descargar a Excel toda la lista de clientes o la lista de precios y llevársela, imprimir documentos, o eliminar un cliente o un pedido por error.",
                        fr: "Dans Odoo, chaque employé voit **Exporter**, **Imprimer** et **Supprimer**. En quelques secondes, n'importe qui peut télécharger toute la liste des clients ou le tarif vers Excel et l'emporter, imprimer des documents, ou supprimer un client ou une commande par erreur.",
                        ar: "في Odoo يرى كل موظف **تصدير** و**طباعة** و**حذف**. وخلال ثوانٍ يستطيع أي شخص تنزيل قائمة العملاء كاملة أو قائمة الأسعار إلى Excel وأخذها، أو طباعة المستندات، أو حذف عميل أو طلب بالخطأ.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "The administrator ticks, person by person, which buttons to hide. That person no longer sees them in any app: data stays in the company, documents are printed only by the right people, and nothing is deleted by mistake.",
                        vi: "Người quản trị tick chọn, cho từng người, những nút cần ẩn. Người đó không còn thấy các nút này ở mọi ứng dụng: dữ liệu ở lại trong công ty, tài liệu chỉ do đúng người in, không còn xoá nhầm.",
                        es: "El administrador marca, persona por persona, qué botones ocultar. Esa persona ya no los ve en ninguna aplicación: los datos se quedan en la empresa, los documentos solo los imprimen las personas adecuadas, y nada se elimina por error.",
                        fr: "L'administrateur coche, personne par personne, les boutons à masquer. Cette personne ne les voit plus dans aucune application : les données restent dans l'entreprise, les documents ne sont imprimés que par les bonnes personnes, et rien n'est supprimé par erreur.",
                        ar: "يحدد المسؤول، لكل شخص على حدة، الأزرار التي يجب إخفاؤها. ولن يرى ذلك الشخص هذه الأزرار بعد الآن في أي تطبيق: تبقى البيانات داخل الشركة، ولا يطبع المستندات إلا الأشخاص المناسبون، ولا يُحذف شيء بالخطأ.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "Pour qui", ar: "لمن هو مناسب" } },
                    { list: {
                        en: ["Companies that want to keep their customer list and prices inside the company.",
                             "Sales and shop staff who only need to enter and read data.",
                             "New employees and trainees, while they learn.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Công ty muốn giữ danh sách khách hàng và bảng giá ở lại trong công ty.",
                             "Nhân viên bán hàng, cửa hàng chỉ cần nhập và xem dữ liệu.",
                             "Nhân viên mới, thực tập sinh trong thời gian học việc.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                        es: ["Empresas que quieren mantener su lista de clientes y sus precios dentro de la empresa.","Personal de ventas y de tienda que solo necesita introducir y consultar datos.","Empleados nuevos y becarios, mientras aprenden.","Cualquier empresa que use Odoo 17, 18, 19 o 20, Community o Enterprise."],
                        fr: ["Entreprises qui veulent garder leur liste de clients et leurs prix à l'intérieur de l'entreprise.","Personnel des ventes et de la boutique qui a seulement besoin de saisir et de lire des données.","Nouveaux employés et stagiaires, pendant qu'ils apprennent.","Toute entreprise utilisant Odoo 17, 18, 19 ou 20, Community ou Enterprise."],
                        ar: ["الشركات التي تريد إبقاء قائمة عملائها وأسعارها داخل الشركة.","موظفو المبيعات والمتاجر الذين يحتاجون فقط إلى إدخال البيانات وقراءتها.","الموظفون الجدد والمتدربون، أثناء تعلمهم.","أي شركة تستخدم Odoo 17 أو 18 أو 19 أو 20، سواء Community أو Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it hides the buttons on the screen only. For very sensitive data, also remove the rights themselves (see chapter 3, **Forbid it for real**). Right after the install nothing is hidden for anybody.",
                        vi: "Những gì ứng dụng **không** làm: ứng dụng chỉ ẩn nút trên màn hình. Với dữ liệu rất quan trọng, bỏ luôn quyền (xem chương 3, **Cấm hẳn**). Ngay sau khi cài, chưa ẩn gì với ai.",
                        es: "Lo que la aplicación **no** hace: solo oculta los botones en la pantalla. Para datos muy sensibles, quite también los permisos (vea el capítulo 3, **Prohibirlo de verdad**). Justo después de la instalación no se oculta nada para nadie.",
                        fr: "Ce que l'application ne fait **pas** : elle masque seulement les boutons à l'écran. Pour les données très sensibles, retirez aussi les droits eux-mêmes (voir le chapitre 3, **Interdire réellement**). Juste après l'installation, rien n'est masqué pour personne.",
                        ar: "ما **ليس** من وظائف التطبيق: فهو يُخفي الأزرار على الشاشة فقط. للبيانات الحساسة جدًا، أزِل الصلاحيات نفسها أيضًا (انظر الفصل 3، **امنعه فعلياً**). بعد التثبيت مباشرة لا يُخفى شيء عن أي شخص.",
                    } },
                    { tip: {
                        en: "A short video is listed in chapter 4, **Questions & help**.",
                        vi: "Video ngắn có ở chương 4, **Hỏi đáp & hỗ trợ**.",
                        es: "Un video breve aparece en el capítulo 4, **Preguntas y ayuda**.",
                        fr: "Une courte vidéo est indiquée au chapitre 4, **Questions & aide**.",
                        ar: "يوجد فيديو قصير مدرج في الفصل 4، **الأسئلة والمساعدة**.",
                    } },
                ],
            },
            {
                id: "what", icon: "eye-off", title: { en: "What can be hidden", vi: "Ẩn được những gì", es: "Qué se puede ocultar", fr: "Ce qui peut être masqué", ar: "ما الذي يمكن إخفاؤه" },
                blocks: [
                    { table: {
                        head: { en: ["Box on the user", "What the person no longer sees"], vi: ["Ô trên người dùng", "Người đó không còn thấy"], es: ["Casilla del usuario","Lo que la persona ya no ve"], fr: ["Case de l'utilisateur","Ce que la personne ne voit plus"], ar: ["خانة الاختيار لدى المستخدم","ما لم يعد الشخص يراه"] },
                        rows: {
                            en: [["**Hide the Delete button**", "**Delete** in the **Actions** menu of lists and forms, and in the menu of kanban cards"],
                                 ["**Hide the Print menu**", "The **Print** menu (documents to print) of lists and forms"],
                                 ["**Hide the Export menu**", "**Export** in the **Actions** menu, and the export item of the gear menu of lists"]],
                            vi: [["**Ẩn nút Xoá**", "**Xoá** trong menu **Tác vụ** của danh sách và biểu mẫu, và trong menu của thẻ kanban"],
                                 ["**Ẩn menu In**", "Menu **In** (các mẫu in) của danh sách và biểu mẫu"],
                                 ["**Ẩn menu Xuất**", "**Xuất** trong menu **Tác vụ**, và mục xuất trong menu bánh răng của danh sách"]],
                            es: [["**Ocultar el botón Eliminar**","**Eliminar** en el menú **Acciones** de listas y formularios, y en el menú de las tarjetas kanban"],["**Ocultar el menú Imprimir**","El menú **Imprimir** (documentos para imprimir) de listas y formularios"],["**Ocultar el menú Exportar**","**Exportar** en el menú **Acciones**, y la opción de exportar del menú de engranaje de las listas"]],
                            fr: [["**Masquer le bouton Supprimer**","**Supprimer** dans le menu **Actions** des listes et des formulaires, et dans le menu des cartes kanban"],["**Masquer le menu Imprimer**","Le menu **Imprimer** (documents à imprimer) des listes et des formulaires"],["**Masquer le menu Exporter**","**Exporter** dans le menu **Actions**, et l'élément d'export du menu en forme d'engrenage des listes"]],
                            ar: [["**إخفاء زر الحذف**","**حذف** في قائمة **الإجراءات** للقوائم والنماذج، وفي قائمة بطاقات كانبان"],["**إخفاء قائمة الطباعة**","قائمة **الطباعة** (المستندات المراد طباعتها) للقوائم والنماذج"],["**إخفاء قائمة التصدير**","**تصدير** في قائمة **الإجراءات**، وعنصر التصدير في قائمة الترس الخاصة بالقوائم"]],
                        },
                    } },
                    { p: {
                        en: "It works in every app: Contacts, Sales, CRM, Inventory, Invoicing and the others.",
                        vi: "Ứng dụng áp dụng cho mọi phân hệ: Liên hệ, Bán hàng, CRM, Kho, Hoá đơn và các phân hệ khác.",
                        es: "Funciona en todas las aplicaciones: Contactos, Ventas, CRM, Inventario, Facturación y las demás.",
                        fr: "Cela fonctionne dans toutes les applications : Contacts, Ventes, CRM, Inventaire, Facturation et les autres.",
                        ar: "يعمل في كل تطبيق: جهات الاتصال، والمبيعات، وCRM، والمخزون، والفوترة، وغيرها.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "eye", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì", es: "Lo que ve el personal", fr: "Ce que voit le personnel", ar: "ما يراه الموظفون" },
        desc: { en: "The same list before and after the buttons are hidden.", vi: "Cùng một danh sách, trước và sau khi ẩn nút.", es: "La misma lista antes y después de ocultar los botones.", fr: "La même liste avant et après le masquage des boutons.", ar: "القائمة نفسها قبل إخفاء الأزرار وبعدها." },
        sections: [
            {
                id: "before_after", icon: "list", title: { en: "Before and after", vi: "Trước và sau", es: "Antes y después", fr: "Avant et après", ar: "قبل وبعد" },
                blocks: [
                    { step: {
                        title: { en: "Before: all buttons are there", vi: "Trước: đủ các nút", es: "Antes: están todos los botones", fr: "Avant : tous les boutons sont là", ar: "قبل: كل الأزرار موجودة" },
                        t: {
                            en: "In a list (here **Contacts**, two lines ticked) the person sees the **Print** menu ((1)) and, in **Actions**, **Export** ((2)) and **Delete** ((3)).",
                            vi: "Trong một danh sách (ở đây là **Liên hệ**, đã tick hai dòng), người đó thấy menu **In** ((1)) và, trong **Tác vụ**, có **Xuất** ((2)) và **Xoá** ((3)).",
                            es: "En una lista (aquí **Contactos**, con dos líneas marcadas) la persona ve el menú **Imprimir** ((1)) y, en **Acciones**, **Exportar** ((2)) y **Eliminar** ((3)).",
                            fr: "Dans une liste (ici **Contacts**, deux lignes cochées), la personne voit le menu **Imprimer** ((1)) et, dans **Actions**, **Exporter** ((2)) et **Supprimer** ((3)).",
                            ar: "في قائمة (هنا **جهات الاتصال**، مع تحديد سطرين) يرى الشخص قائمة **الطباعة** ((1))، وفي **الإجراءات**، **تصدير** ((2)) و**حذف** ((3)).",
                        },
                        img: "before",
                        legend: [
                            { en: "The **Print** menu", vi: "Menu **In**", es: "El menú **Imprimir**", fr: "Le menu **Imprimer**", ar: "قائمة **الطباعة**" },
                            { en: "**Export**", vi: "**Xuất**", es: "**Exportar**", fr: "**Exporter**", ar: "**تصدير**" },
                            { en: "**Delete**", vi: "**Xoá**", es: "**Eliminar**", fr: "**Supprimer**", ar: "**حذف**" },
                        ],
                    } },
                    { step: {
                        title: { en: "After: the buttons are gone", vi: "Sau: các nút đã ẩn", es: "Después: los botones han desaparecido", fr: "Après : les boutons ont disparu", ar: "بعد: اختفت الأزرار" },
                        t: {
                            en: "After the administrator ticks the three boxes, the person reloads the page. Only **Actions** is left ((1)) and its menu ((2)) has no **Export** and no **Delete**. The same in forms and in the menu of kanban cards.",
                            vi: "Sau khi người quản trị tick ba ô, người đó tải lại trang. Chỉ còn **Tác vụ** ((1)) và menu của nó ((2)) không còn **Xuất**, không còn **Xoá**. Ở biểu mẫu và menu của thẻ kanban cũng vậy.",
                            es: "Cuando el administrador marca las tres casillas, la persona recarga la página. Solo queda **Acciones** ((1)) y su menú ((2)) no tiene **Exportar** ni **Eliminar**. Lo mismo en los formularios y en el menú de las tarjetas kanban.",
                            fr: "Une fois que l'administrateur a coché les trois cases, la personne recharge la page. Seul **Actions** reste ((1)) et son menu ((2)) ne contient ni **Exporter** ni **Supprimer**. Il en va de même dans les formulaires et dans le menu des cartes kanban.",
                            ar: "بعد أن يحدد المسؤول المربعات الثلاثة، يعيد الشخص تحميل الصفحة. لا يبقى سوى **الإجراءات** ((1))، وقائمتها ((2)) لا تحتوي على **تصدير** ولا على **حذف**. الأمر نفسه في النماذج وفي قائمة بطاقات كانبان.",
                        },
                        img: "after",
                        legend: [
                            { en: "No **Print** menu any more, only **Actions**", vi: "Không còn menu **In**, chỉ còn **Tác vụ**", es: "Ya no hay menú **Imprimir**, solo **Acciones**", fr: "Plus de menu **Imprimer**, seulement **Actions**", ar: "لم تعد توجد قائمة **الطباعة**، بل **الإجراءات** فقط" },
                            { en: "No **Export**, no **Delete**", vi: "Không còn **Xuất**, không còn **Xoá**", es: "Sin **Exportar**, sin **Eliminar**", fr: "Ni **Exporter**, ni **Supprimer**", ar: "لا **تصدير**، ولا **حذف**" },
                        ],
                    } },
                    { tip: {
                        en: "Need a file or a printout? Ask the administrator or a colleague who has the buttons.",
                        vi: "Cần một tệp hay một bản in? Nhờ người quản trị hoặc đồng nghiệp còn các nút này.",
                        es: "¿Necesita un archivo o una impresión? Pida ayuda al administrador o a un compañero que tenga los botones.",
                        fr: "Besoin d'un fichier ou d'une impression ? Demandez à l'administrateur ou à un collègue qui a accès aux boutons.",
                        ar: "هل تحتاج إلى ملف أو نسخة مطبوعة؟ اطلب ذلك من المسؤول أو من زميل لديه الأزرار.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "admin", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt", es: "Ajustes", fr: "Paramètres", ar: "الإعدادات" },
        desc: { en: "Install the app, choose what to hide for each person, forbid it for real.", vi: "Cài ứng dụng, chọn nút cần ẩn cho từng người, cấm hẳn.", es: "Instale la aplicación, elija qué ocultar a cada persona y prohíbalo de verdad.", fr: "Installez l'application, choisissez ce qu'il faut masquer pour chaque personne, puis interdisez-le réellement.", ar: "ثبّت التطبيق، واختر ما يُخفى لكل شخص، وامنعه فعليًا." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                tasks: [
                    {
                        id: "apps", title: { en: "Install from the Apps menu", vi: "Cài từ menu Ứng dụng", es: "Instalar desde el menú Aplicaciones", fr: "Installer depuis le menu Apps", ar: "ثبّته من قائمة التطبيقات" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Search and install", vi: "Tìm và cài", es: "Buscar e instalar", fr: "Rechercher et installer", ar: "البحث والتثبيت" },
                                t: {
                                    en: "Open [[Apps]], remove the **Apps** filter, search for **Hide Delete** ((1)) and press **Activate** on the app ((2)).",
                                    vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Ẩn nút Xoá** ((1)) rồi bấm **Kích hoạt** trên thẻ ứng dụng ((2)).",
                                    es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Hide Delete** ((1)) y pulse **Activar** en la aplicación ((2)).",
                                    fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Hide Delete** ((1)) et cliquez sur **Activer** pour l'application ((2)).",
                                    ar: "افتح [[التطبيقات]]، أزل فلتر **التطبيقات**، ابحث عن **Hide Delete** ((1))، واضغط **تفعيل** على التطبيق ((2)).",
                                },
                                img: "apps",
                                legend: [
                                    { en: "Search for the app", vi: "Tìm ứng dụng", es: "Buscar la aplicación", fr: "Rechercher l'application", ar: "ابحث عن التطبيق" },
                                    { en: "The app: press **Activate** on it (once installed it shows **Learn More**)", vi: "Ứng dụng: bấm **Kích hoạt** trên thẻ này (cài xong thẻ hiện **Tìm hiểu thêm**)", es: "La aplicación: pulse **Activar** (una vez instalada muestra **Más información**)", fr: "L'application : cliquez sur **Activer** (une fois installée, elle affiche **En savoir plus**)", ar: "التطبيق: اضغط **تفعيل** عليه (بعد تثبيته يظهر **معرفة المزيد**)" },
                                ],
                            } },
                            { tip: {
                                en: "Right after the install nothing is hidden for anybody. You choose person by person.",
                                vi: "Ngay sau khi cài, chưa ẩn gì với ai. Anh chị chọn cho từng người.",
                                es: "Justo después de la instalación no se oculta nada para nadie. Usted elige persona por persona.",
                                fr: "Juste après l'installation, rien n'est masqué pour personne. Vous choisissez personne par personne.",
                                ar: "مباشرة بعد التثبيت لا يُخفى شيء عن أي شخص. أنت تختار شخصًا بشخص.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "hide", icon: "user-lock", title: { en: "Hide buttons for a person", vi: "Ẩn nút cho một người", es: "Ocultar botones de una persona", fr: "Masquer des boutons pour une personne", ar: "إخفاء الأزرار عن شخص" },
                tasks: [
                    {
                        id: "tick", title: { en: "Tick the boxes on the user", vi: "Tick ô trên người dùng", es: "Marque las casillas del usuario", fr: "Cochez les cases sur l'utilisateur", ar: "ضع علامة على المربعات في سجل المستخدم" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Open the list of users", vi: "Mở danh sách người dùng", es: "Abra la lista de usuarios", fr: "Ouvrez la liste des utilisateurs", ar: "افتح قائمة المستخدمين" },
                                t: {
                                    en: "In [[Settings]], open the menu **Users & Companies** ((1)) and choose **Users** ((2)). Open the person.",
                                    vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** ((1)) rồi chọn **Người dùng** ((2)). Mở người cần ẩn nút.",
                                    es: "En [[Ajustes]], abra el menú **Usuarios y compañías** ((1)) y elija **Usuarios** ((2)). Abra la ficha de la persona.",
                                    fr: "Dans [[Paramètres]], ouvrez le menu **Utilisateurs & Sociétés** ((1)) et choisissez **Utilisateurs** ((2)). Ouvrez la fiche de la personne.",
                                    ar: "في [[الإعدادات]]، افتح القائمة **المستخدمون والشركات** ((1)) واختر **المستخدمون** ((2)). افتح الشخص.",
                                },
                                img: "menu_users",
                                legend: [
                                    { en: "**Users & Companies**", vi: "**Người dùng & Công ty**", es: "**Usuarios y compañías**", fr: "**Utilisateurs & Sociétés**", ar: "**المستخدمون والشركات**" },
                                    { en: "**Users**", vi: "**Người dùng**", es: "**Usuarios**", fr: "**Utilisateurs**", ar: "**المستخدمون**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Tick what to hide", vi: "Tick nút cần ẩn", es: "Marque lo que quiere ocultar", fr: "Cochez ce qu'il faut masquer", ar: "ضع علامة على ما تريد إخفاءه" },
                                t: {
                                    en: "Open the **Hidden Buttons** tab ((1)). Tick **Hide the Delete button** ((2)), **Hide the Print menu** ((3)) and/or **Hide the Export menu** ((4)). The change is saved by itself (or press the cloud icon at the top).",
                                    vi: "Mở thẻ **Ẩn nút** ((1)). Tick **Ẩn nút Xoá** ((2)), **Ẩn menu In** ((3)) và/hoặc **Ẩn menu Xuất** ((4)). Thay đổi tự lưu (hoặc bấm hình đám mây ở trên cùng).",
                                    es: "Abra la pestaña **Botones ocultos** ((1)). Marque **Ocultar el botón Eliminar** ((2)), **Ocultar el menú Imprimir** ((3)) y/o **Ocultar el menú Exportar** ((4)). El cambio se guarda solo (o pulse el icono de la nube arriba).",
                                    fr: "Ouvrez l'onglet **Boutons masqués** ((1)). Cochez **Masquer le bouton Supprimer** ((2)), **Masquer le menu Imprimer** ((3)) et/ou **Masquer le menu Exporter** ((4)). La modification est enregistrée automatiquement (ou appuyez sur l'icône du nuage en haut).",
                                    ar: "افتح تبويب **الأزرار المخفية** ((1)). ضع علامة على **إخفاء زر الحذف** ((2))، و**إخفاء قائمة الطباعة** ((3)) و/أو **إخفاء قائمة التصدير** ((4)). يُحفظ التغيير تلقائياً (أو اضغط أيقونة السحابة في الأعلى).",
                                },
                                img: "user_tab",
                                legend: [
                                    { en: "The **Hidden Buttons** tab", vi: "Thẻ **Ẩn nút**", es: "La pestaña **Botones ocultos**", fr: "L'onglet **Boutons masqués**", ar: "تبويب **الأزرار المخفية**" },
                                    { en: "**Hide the Delete button**", vi: "**Ẩn nút Xoá**", es: "**Ocultar el botón Eliminar**", fr: "**Masquer le bouton Supprimer**", ar: "**إخفاء زر الحذف**" },
                                    { en: "**Hide the Print menu**", vi: "**Ẩn menu In**", es: "**Ocultar el menú Imprimir**", fr: "**Masquer le menu Imprimer**", ar: "**إخفاء قائمة الطباعة**" },
                                    { en: "**Hide the Export menu**", vi: "**Ẩn menu Xuất**", es: "**Ocultar el menú Exportar**", fr: "**Masquer le menu Exporter**", ar: "**إخفاء قائمة التصدير**" },
                                ],
                            } },
                            { ok: {
                                en: "The buttons disappear the next time the person reloads the page (F5) or logs in again.",
                                vi: "Các nút biến mất lần tới người đó tải lại trang (F5) hoặc đăng nhập lại.",
                                es: "Los botones desaparecen la próxima vez que la persona recargue la página (F5) o vuelva a iniciar sesión.",
                                fr: "Les boutons disparaissent la prochaine fois que la personne recharge la page (F5) ou se reconnecte.",
                                ar: "تختفي الأزرار في المرة التالية التي يعيد فيها الشخص تحميل الصفحة (F5) أو يسجل الدخول مرة أخرى.",
                            } },
                        ],
                    },
                    {
                        id: "untick", title: { en: "Show the buttons again", vi: "Hiện lại các nút", es: "Mostrar los botones de nuevo", fr: "Réafficher les boutons", ar: "إعادة إظهار الأزرار" }, roles: ["admin"],
                        blocks: [
                            { p: {
                                en: "Open the person again, tab **Hidden Buttons**, and untick the box. The buttons come back at the person's next page reload.",
                                vi: "Mở lại người đó, thẻ **Ẩn nút**, bỏ tick ô. Các nút hiện lại lần tới người đó tải lại trang.",
                                es: "Vuelva a abrir la ficha de la persona, pestaña **Botones ocultos**, y desmarque la casilla. Los botones volverán la próxima vez que la persona recargue la página.",
                                fr: "Ouvrez de nouveau la fiche de la personne, onglet **Boutons masqués**, et décochez la case. Les boutons réapparaissent la prochaine fois que la personne recharge la page.",
                                ar: "افتح الشخص مرة أخرى، ثم تبويب **الأزرار المخفية**، وأزل العلامة من المربع. تعود الأزرار عندما يعيد الشخص تحميل الصفحة في المرة التالية.",
                            } },
                            { tip: {
                                en: "For a whole team at once: turn on developer mode, open [[Settings › Users & Companies › Groups]], open the group with the same name as the box (for example **Hide the Export menu**) and add the people.",
                                vi: "Cho cả một nhóm cùng lúc: bật chế độ nhà phát triển, mở [[Cài đặt › Người dùng & Công ty › Nhóm]], mở nhóm cùng tên với ô (ví dụ **Ẩn menu Xuất**) rồi thêm người vào.",
                                es: "Para todo un equipo a la vez: active el modo desarrollador, abra [[Ajustes › Usuarios y compañías › Grupos]], abra el grupo con el mismo nombre que la casilla (por ejemplo **Ocultar el menú Exportar**) y añada a las personas.",
                                fr: "Pour toute une équipe à la fois : activez le mode développeur, ouvrez [[Paramètres › Utilisateurs & Sociétés › Groupes]], ouvrez le groupe portant le même nom que la case (par exemple **Masquer le menu Exporter**) et ajoutez les personnes.",
                                ar: "لفريق كامل دفعة واحدة: فعّل وضع المطور، وافتح [[الإعدادات › المستخدمون والشركات › المجموعات]]، وافتح المجموعة التي لها نفس اسم المربع (مثلاً **إخفاء قائمة التصدير**)، ثم أضف الأشخاص.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "forbid", icon: "lock", title: { en: "Forbid it for real", vi: "Cấm hẳn", es: "Prohibirlo de verdad", fr: "Interdire réellement", ar: "امنعه فعلياً" },
                blocks: [
                    { warn: {
                        en: "The app hides the buttons on the screen. Odoo itself still allows the action, for example through another app connected to Odoo.",
                        vi: "Ứng dụng ẩn nút trên màn hình. Bản thân Odoo vẫn cho phép việc đó, ví dụ qua một phần mềm khác kết nối vào Odoo.",
                        es: "La aplicación oculta los botones en la pantalla. Odoo sigue permitiendo la acción, por ejemplo a través de otra aplicación conectada a Odoo.",
                        fr: "L'application masque les boutons à l'écran. Odoo lui-même autorise toujours l'action, par exemple via une autre application connectée à Odoo.",
                        ar: "يُخفي التطبيق الأزرار على الشاشة فقط. لكن Odoo نفسه ما زال يسمح بالإجراء، مثلاً من خلال تطبيق آخر متصل بـ Odoo.",
                    } },
                    { list: {
                        en: ["**Export**: turn on developer mode, open the person, tab **Access Rights**, and remove the export right (called «Access to export feature» in Odoo 17–18, «Export» in Odoo 19–20).",
                             "**Delete**: give the person a role without the delete right (ask the person who set up your Odoo).",
                             "Keep the boxes of this app ticked as well: the person then does not even see the buttons."],
                        vi: ["**Xuất**: bật chế độ nhà phát triển, mở người đó, thẻ **Quyền truy cập**, bỏ quyền xuất (tên là «Truy cập tính năng xuất» ở Odoo 17–18, «Xuất» ở Odoo 19–20).",
                             "**Xoá**: cho người đó một vai trò không có quyền xoá (nhờ người đã cài đặt Odoo cho công ty).",
                             "Vẫn giữ tick các ô của ứng dụng này: người đó không thấy cả nút."],
                        es: ["**Exportar**: active el modo desarrollador, abra la ficha de la persona, pestaña **Permisos de acceso**, y quite el permiso de exportación (llamado «Access to export feature» en Odoo 17–18, «Export» en Odoo 19–20).","**Eliminar**: asigne a la persona un rol sin el permiso de eliminar (pida ayuda a quien configuró su Odoo).","Deje también marcadas las casillas de esta aplicación: así la persona ni siquiera ve los botones."],
                        fr: ["**Exporter** : activez le mode développeur, ouvrez la fiche de la personne, onglet **Droits d'accès**, et retirez le droit d'export (appelé « Accès à la fonction d'export » dans Odoo 17–18, « Exporter » dans Odoo 19–20).","**Supprimer** : donnez à la personne un rôle sans droit de suppression (demandez à la personne qui a configuré votre Odoo).","Gardez aussi les cases de cette application cochées : la personne ne voit alors même pas les boutons."],
                        ar: ["**التصدير**: فعّل وضع المطور، وافتح الشخص، وتبويب **صلاحيات الوصول**، وأزل صلاحية التصدير (وتسمى «Access to export feature» في Odoo 17–18، و«Export» في Odoo 19–20).","**الحذف**: امنح الشخص دوراً بدون صلاحية الحذف (اسأل الشخص الذي أعدّ Odoo لديك).","أبقِ مربعات هذا التطبيق مُعلّمة أيضاً: عندها لن يرى الشخص الأزرار أصلاً."],
                    } },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này", es: "Volver a abrir esta guía", fr: "Ouvrir de nouveau ce guide", ar: "افتح هذا الدليل مرة أخرى" },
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
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions & aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions, a short video, and how to contact MINIGATE.", vi: "Câu hỏi thường gặp, video ngắn, và cách liên hệ MINIGATE.", es: "Preguntas frecuentes, un vídeo corto y cómo contactar con MINIGATE.", fr: "Questions fréquentes, une courte vidéo, et comment contacter MINIGATE.", ar: "أسئلة شائعة، وفيديو قصير، وطريقة التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["I ticked the boxes but the person still sees the buttons", "The person must reload the page (F5) or log in again."],
                             ["I do not see the Hidden Buttons tab", "Open the person from Settings › Users & Companies › Users (not from My Preferences), with the administrator right."],
                             ["Can I hide the buttons for myself?", "Yes. Untick the box to get them back."],
                             ["The Print button of an invoice is still there", "Buttons that an app puts at the top of a form (for example Print or Send & Print on an invoice) are not hidden. Only the Print menu is."],
                             ["Does it change my data?", "No. It only adds three boxes on the user. Uninstalling the app shows all buttons again."]],
                        vi: [["Đã tick ô mà người đó vẫn thấy nút", "Người đó cần tải lại trang (F5) hoặc đăng nhập lại."],
                             ["Không thấy thẻ Ẩn nút", "Mở người đó từ Cài đặt › Người dùng & Công ty › Người dùng (không phải từ Tùy chọn của tôi), bằng tài khoản quản trị."],
                             ["Có ẩn nút cho chính mình được không?", "Được. Bỏ tick ô để hiện lại."],
                             ["Nút In trên hoá đơn vẫn còn", "Các nút mà phân hệ đặt ở đầu biểu mẫu (ví dụ In hay Gửi & In trên hoá đơn) không bị ẩn. Chỉ menu In bị ẩn."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Ứng dụng chỉ thêm ba ô trên người dùng. Gỡ ứng dụng thì mọi nút hiện lại."]],
                        es: [["Marqué las casillas, pero la persona sigue viendo los botones","La persona debe recargar la página (F5) o volver a iniciar sesión."],["No veo la pestaña Botones ocultos","Abra la ficha de la persona desde Ajustes › Usuarios y compañías › Usuarios (no desde Mis preferencias), con el permiso de administrador."],["¿Puedo ocultar los botones para mí?","Sí. Desmarque la casilla para volver a verlos."],["El botón Imprimir de una factura sigue ahí","Los botones que una aplicación añade en la parte superior de un formulario (por ejemplo Imprimir o Enviar e imprimir en una factura) no se ocultan. Solo se oculta el menú Imprimir."],["¿Cambia mis datos?","No. Solo añade tres casillas en el usuario. Al desinstalar la aplicación, vuelven a mostrarse todos los botones."]],
                        fr: [["J'ai coché les cases mais la personne voit toujours les boutons","La personne doit recharger la page (F5) ou se reconnecter."],["Je ne vois pas l'onglet Boutons masqués","Ouvrez la fiche de la personne depuis Paramètres › Utilisateurs & Sociétés › Utilisateurs (et non depuis Mes préférences), avec les droits d'administrateur."],["Puis-je masquer les boutons pour moi-même ?","Oui. Décochez la case pour les retrouver."],["Le bouton Imprimer d’une facture est toujours là","Les boutons qu’une application place en haut d’un formulaire (par exemple Imprimer ou Envoyer et imprimer sur une facture) ne sont pas masqués. Seul le menu Imprimer est masqué."],["Cela modifie-t-il mes données ?","Non. Il ajoute seulement trois cases pour chaque utilisateur. Désinstaller l’application affiche de nouveau tous les boutons."]],
                        ar: [["وضعت العلامات على المربعات لكن الشخص ما زال يرى الأزرار","يجب على الشخص إعادة تحميل الصفحة (F5) أو تسجيل الدخول مرة أخرى."],["لا أرى تبويب الأزرار المخفية","افتح الشخص من الإعدادات › المستخدمون والشركات › المستخدمون (وليس من تفضيلاتي)، بصلاحية المسؤول."],["هل يمكنني إخفاء الأزرار لنفسي؟","نعم. ألغِ تحديد المربع لاستعادتها."],["زر الطباعة في الفاتورة ما زال موجودًا","الأزرار التي يضيفها تطبيق أعلى النموذج (مثلاً طباعة أو إرسال وطباعة في الفاتورة) لا تُخفى. فقط قائمة الطباعة هي التي تُخفى."],["هل يغيّر بياناتي؟","لا. هو يضيف ثلاثة مربعات فقط على المستخدم. إلغاء تثبيت التطبيق يُظهر جميع الأزرار من جديد."]],
                    } },
                ],
            },
            {
                id: "videos", icon: "video", title: { en: "Short video", vi: "Video ngắn", es: "Vídeo breve", fr: "Courte vidéo", ar: "فيديو قصير" },
                blocks: [
                    { list: {
                        en: ["Hide Delete, Print and Export per user: why, how to install, how to tick the boxes (1 minute 40)"],
                        vi: ["Ẩn nút Xoá, In, Xuất theo người dùng: để làm gì, cách cài, cách tick ô (1 phút 40)"],
                        es: ["Ocultar Eliminar, Imprimir y Exportar por usuario: por qué, cómo instalar, cómo marcar las casillas (1 minuto 40)"],
                        fr: ["Masquer les boutons Supprimer, Imprimer et Exporter par utilisateur : pourquoi, comment installer, comment cocher les cases (1 minute 40)"],
                        ar: ["Hide Delete, Print and Export لكل مستخدم: لماذا، وكيفية التثبيت، وكيفية تحديد المربعات (1 دقيقة و40 ثانية)"],
                    } },
                    { p: {
                        en: "Watch it on YouTube: **youtu.be/0kK35-DPvgw**, or on the app page in the Odoo Apps store.",
                        vi: "Xem trên YouTube: **youtu.be/0kK35-DPvgw**, hoặc trên trang của ứng dụng ở kho Odoo Apps.",
                        es: "Véalo en YouTube: **youtu.be/0kK35-DPvgw**, o en la página de la aplicación en la tienda de aplicaciones de Odoo.",
                        fr: "Regardez-la sur YouTube : **youtu.be/0kK35-DPvgw**, ou sur la page de l’application dans la boutique Odoo Apps.",
                        ar: "شاهده على YouTube: **youtu.be/0kK35-DPvgw**، أو في صفحة التطبيق في متجر تطبيقات Odoo.",
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contactar con MINIGATE", fr: "Contacter MINIGATE", ar: "تواصل مع MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin poder resolverlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué pasó en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en un plazo de 2 días laborables.", fr: "Vous êtes toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème avec précision : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s’est passé à la place, le message d’erreur exact (une capture d’écran aide) et votre version et édition d’Odoo. Nous n’avons pas accès à votre Odoo, merci donc de ne pas envoyer de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت متعثرًا؟ اكتب إلى **lienhe@minigate.com.vn** وصف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلاً من ذلك، ونص رسالة الخطأ بالضبط (لقطة الشاشة تساعد)، وإصدار Odoo ونسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 يوم عمل." } },
                ],
            },
        ],
    },
];
