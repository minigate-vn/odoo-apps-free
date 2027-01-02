/** @odoo-module **/
// Readable Incoming Emails — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Readable Incoming Emails Guide", vi: "Hướng dẫn Thư đến dễ đọc", es: "Guía de Readable Incoming Emails", fr: "Guide de Readable Incoming Emails", ar: "Readable Incoming Emails - دليل الاستخدام" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Readable Incoming Emails", vi: "Cách dùng Thư đến dễ đọc", es: "Cómo usar Readable Incoming Emails", fr: "Comment utiliser Readable Incoming Emails", ar: "كيفية استخدام Readable Incoming Emails" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes — haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape avec des images — cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلاً من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور — انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **دليل الاستخدام**.",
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
        desc: { en: "Why the app was made and what it does.", vi: "Ứng dụng sinh ra để làm gì và làm những gì.", es: "Por qué se creó la aplicación y qué hace.", fr: "Pourquoi l'application a été créée et ce qu'elle fait.", ar: "سبب إنشاء التطبيق وما الذي يفعله." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا أُنشئ هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "A customer writes to you from Outlook, Gmail or Apple Mail in **dark mode**: white text on a black page. Odoo keeps the white text but not the black page, so in the history below the form the email looks **empty**. You have to select the text with the mouse to read it, or you think the customer sent nothing.",
                        vi: "Khách viết thư cho bạn từ Outlook, Gmail hay Apple Mail ở **chế độ tối**: chữ trắng trên nền đen. Odoo giữ chữ trắng nhưng bỏ nền đen, nên trong lịch sử của phiếu thư trông như **trống trơn**. Bạn phải bôi đen bằng chuột mới đọc được, hoặc tưởng khách không viết gì.",
                        es: "Un cliente le escribe desde Outlook, Gmail o Apple Mail en **modo oscuro**: texto blanco sobre una página negra. Odoo mantiene el texto blanco, pero no la página negra, así que en el historial debajo del formulario el correo se ve **vacío**. Tiene que seleccionar el texto con el ratón para leerlo, o cree que el cliente no envió nada.",
                        fr: "Un client vous écrit depuis Outlook, Gmail ou Apple Mail en **mode sombre** : texte blanc sur fond noir. Odoo conserve le texte blanc mais pas le fond noir, donc dans l'historique sous le formulaire, l'e-mail apparaît **vide**. Vous devez sélectionner le texte à la souris pour le lire, sinon vous pensez que le client n'a rien envoyé.",
                        ar: "يكتب لك عميل من Outlook أو Gmail أو Apple Mail في **الوضع الداكن**: نص أبيض على صفحة سوداء. يُبقي Odoo النص الأبيض لكن لا يُبقي الصفحة السوداء، لذلك يبدو البريد في سجل المراسلات أسفل النموذج **فارغاً**. عليك تحديد النص بالفأرة لقراءته، وإلا تظن أن العميل لم يرسل شيئاً.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "When a message is shown, the app compares each piece of text with the colour really behind it. Text that is almost invisible is shown in a **readable colour**: dark on a light screen, light on a dark screen. Colours you can read, such as red, blue or a grey signature, stay as they are.",
                        vi: "Khi một tin nhắn hiện ra, ứng dụng so từng đoạn chữ với màu nền thật phía sau. Chữ gần như vô hình được hiện bằng **màu dễ đọc**: chữ tối trên màn hình sáng, chữ sáng trên màn hình tối. Màu đọc được như đỏ, xanh hay chữ ký màu xám vẫn giữ nguyên.",
                        es: "Cuando se muestra un mensaje, la aplicación compara cada texto con el color que tiene realmente detrás. El texto casi invisible se muestra en un **color legible**: oscuro sobre una pantalla clara, claro sobre una pantalla oscura. Los colores que se leen bien, como el rojo, el azul o una firma gris, se mantienen como están.",
                        fr: "Lorsqu'un message s'affiche, l'application compare chaque texte avec la couleur réellement affichée derrière lui. Un texte presque invisible est affiché dans une **couleur lisible** : foncée sur fond clair, claire sur fond sombre. Les couleurs lisibles, comme le rouge, le bleu ou une signature grise, restent inchangées.",
                        ar: "عند عرض رسالة، يقارن التطبيق كل جزء من النص باللون الفعلي الموجود خلفه. النص شبه غير المرئي يُعرض بـ**لون مقروء**: داكن على شاشة فاتحة، وفاتح على شاشة داكنة. الألوان المقروءة، مثل الأحمر أو الأزرق أو توقيع رمادي، تبقى كما هي.",
                    } },
                    { ok: {
                        en: "The stored email is **not changed**. Old emails are readable too, and if you switch the app off everything looks exactly as before.",
                        vi: "Thư đã lưu **không bị sửa**. Thư cũ cũng đọc được ngay, và nếu tắt ứng dụng thì mọi thứ trở lại y như trước.",
                        es: "El correo guardado **no se modifica**. Los correos antiguos también se leen bien, y si desactiva la aplicación, todo se ve exactamente igual que antes.",
                        fr: "L'e-mail enregistré n'est **pas modifié**. Les anciens e-mails sont aussi lisibles, et si vous désactivez l'application, tout apparaît exactement comme avant.",
                        ar: "البريد المحفوظ **لا يتغيّر**. رسائل البريد القديمة مقروءة أيضاً، وإذا أوقفت التطبيق يبدو كل شيء تماماً كما كان من قبل.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "À qui s'adresse l'application", ar: "لمن هو التطبيق" } },
                    { p: {
                        en: "Everyone who reads customer emails in Odoo: sales, customer service, accounting. Most useful when you receive many emails from abroad.",
                        vi: "Mọi người đọc thư khách trong Odoo: bán hàng, chăm sóc khách hàng, kế toán. Có ích nhất khi bạn nhận nhiều thư từ nước ngoài.",
                        es: "Para todos los que leen correos de clientes en Odoo: ventas, atención al cliente, contabilidad. Es más útil cuando recibe muchos correos del extranjero.",
                        fr: "À toute personne qui lit des e-mails de clients dans Odoo : ventes, service client, comptabilité. Particulièrement utile si vous recevez beaucoup d'e-mails de l'étranger.",
                        ar: "كل من يقرأ رسائل العملاء في Odoo: المبيعات وخدمة العملاء والمحاسبة. يكون مفيداً أكثر عندما تستقبل رسائل كثيرة من الخارج.",
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not change text you are typing, emails you send, printed reports or the description fields of a form. Text over a picture and text hidden on purpose (tiny 1-pixel text in newsletters) are left alone.",
                        vi: "Những gì ứng dụng **không** làm: không đổi chữ bạn đang gõ, thư bạn gửi đi, báo cáo in hay ô mô tả của phiếu. Chữ nằm trên ảnh và chữ cố ý giấu (chữ cỡ 1 điểm ảnh trong bản tin) được để nguyên.",
                        es: "Lo que la aplicación **no** hace: no cambia el texto que usted escribe, los correos que envía, los informes impresos ni los campos de descripción de un formulario. El texto sobre una imagen y el texto oculto a propósito (texto diminuto de 1 píxel en boletines) no se tocan.",
                        fr: "Ce que l'application **ne fait pas** : elle ne modifie pas le texte que vous saisissez, les e-mails que vous envoyez, les rapports imprimés ni les champs de description d'un formulaire. Le texte placé sur une image et le texte masqué volontairement (texte minuscule de 1 pixel dans les lettres d'information) ne sont pas modifiés.",
                        ar: "ما **لا** يفعله التطبيق: لا يغيّر النص الذي تكتبه، ولا الرسائل التي ترسلها، ولا التقارير المطبوعة، ولا حقول الوصف في النموذج. أما النص الموجود فوق صورة والنص المخفي عمداً (نص صغير جداً بحجم 1 بكسل في النشرات البريدية) فيبقيان كما هما.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "users", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì", es: "Lo que ven los empleados", fr: "Ce que voit l'équipe", ar: "ما يراه الموظفون" },
        desc: { en: "An email that looked empty, now readable.", vi: "Thư trông như trống, nay đọc được.", es: "Un correo que parecía vacío, ahora legible.", fr: "Un e-mail qui semblait vide, désormais lisible.", ar: "بريد إلكتروني كان يبدو فارغا، وأصبح واضحا للقراءة." },
        sections: [
            {
                id: "read", icon: "mail-open", title: { en: "Read a dark-mode email", vi: "Đọc thư viết ở chế độ tối", es: "Leer un correo en modo oscuro", fr: "Lire un e-mail en mode sombre", ar: "قراءة بريد إلكتروني في الوضع الداكن" },
                tasks: [
                    {
                        id: "before", title: { en: "Without the app", vi: "Khi chưa có ứng dụng", es: "Sin la aplicación", fr: "Sans l'application", ar: "بدون التطبيق" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The email looks empty", vi: "Thư trông như trống", es: "El correo parece vacío", fr: "L'e-mail semble vide", ar: "البريد الإلكتروني يبدو فارغا" },
                                t: {
                                    en: "Open the customer, here **Sunrise Furniture Co.**, and look at the history below the form. In the email ((1)) only the red line can be read: the white text can hardly be seen on the light page.",
                                    vi: "Mở khách hàng, ở đây là **Sunrise Furniture Co.**, và nhìn phần lịch sử phía dưới. Trong thư ((1)) chỉ đọc được dòng chữ đỏ: chữ trắng gần như không thấy trên nền sáng.",
                                    es: "Abra el cliente, aquí **Sunrise Furniture Co.**, y mire el historial debajo del formulario. En el correo ((1)) solo se puede leer la línea roja: el texto blanco apenas se ve sobre la página clara.",
                                    fr: "Ouvrez le client, ici **Sunrise Furniture Co.**, et regardez l'historique sous le formulaire. Dans l'e-mail ((1)), seule la ligne rouge est lisible : le texte blanc est à peine visible sur la page claire.",
                                    ar: "افتح العميل، وهو **Sunrise Furniture Co.** هنا، وانظر إلى السجل أسفل النموذج. في البريد الإلكتروني ((1)) لا يمكن قراءة إلا السطر الأحمر: يكاد النص الأبيض لا يُرى على الصفحة الفاتحة.",
                                },
                                img: "before",
                                legend: [
                                    { en: "An email with white text: almost nothing to read", vi: "Thư chữ trắng: gần như không đọc được", es: "Un correo con texto blanco: casi nada que leer", fr: "Un e-mail au texte blanc : presque rien à lire", ar: "بريد إلكتروني بنص أبيض: لا يكاد يوجد ما يُقرأ" },
                                ],
                            } },
                        ],
                    },
                    {
                        id: "after", title: { en: "With the app", vi: "Khi có ứng dụng", es: "Con la aplicación", fr: "Avec l'application", ar: "مع التطبيق" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The same email, readable", vi: "Cùng thư đó, đọc được", es: "El mismo correo, legible", fr: "Le même e-mail, lisible", ar: "البريد الإلكتروني نفسه، واضح للقراءة" },
                                t: {
                                    en: "Open the same customer. The text of the email ((1)) is now shown in dark text. The red line ((2)) keeps its colour because it was readable already. You do not need to click anything.",
                                    vi: "Mở lại khách hàng đó. Chữ trong thư ((1)) giờ hiện màu tối. Dòng chữ đỏ ((2)) giữ màu vì vốn đã đọc được. Bạn không cần bấm gì cả.",
                                    es: "Abra el mismo cliente. El texto del correo ((1)) se muestra ahora en color oscuro. La línea roja ((2)) mantiene su color porque ya era legible. No necesita hacer clic en nada.",
                                    fr: "Ouvrez le même client. Le texte de l'e-mail ((1)) s'affiche maintenant en couleur sombre. La ligne rouge ((2)) garde sa couleur, car elle était déjà lisible. Aucun clic n'est nécessaire.",
                                    ar: "افتح العميل نفسه. يظهر نص البريد الإلكتروني ((1)) الآن بلون داكن. يحتفظ السطر الأحمر ((2)) بلونه لأنه كان واضحا من قبل. لا حاجة إلى النقر على أي شيء.",
                                },
                                img: "after",
                                legend: [
                                    { en: "The text is readable", vi: "Chữ đã đọc được", es: "El texto es legible", fr: "Le texte est lisible", ar: "النص واضح للقراءة" },
                                    { en: "Readable colours are kept", vi: "Màu đọc được giữ nguyên", es: "Los colores legibles se mantienen", fr: "Les couleurs lisibles sont conservées", ar: "تبقى الألوان الواضحة كما هي" },
                                ],
                            } },
                            { tip: {
                                en: "The same happens in **Discuss** and in chat windows. If you use Odoo with a dark screen, dark text that you could not read is shown light.",
                                vi: "**Thảo luận** và cửa sổ chat cũng vậy. Nếu bạn dùng Odoo nền tối, chữ tối không đọc được sẽ hiện sáng.",
                                es: "Lo mismo ocurre en **Conversaciones** y en las ventanas de chat. Si usa Odoo con una pantalla oscura, el texto oscuro que no podía leer se muestra en claro.",
                                fr: "Il en va de même dans **Discussion** et dans les fenêtres de discussion. Si vous utilisez Odoo avec un écran sombre, le texte foncé que vous ne pouviez pas lire s'affiche en clair.",
                                ar: "يحدث الشيء نفسه في **المناقشة** وفي نوافذ المحادثة. إذا كنت تستخدم Odoo على شاشة داكنة، يظهر النص الداكن الذي لم تكن تستطيع قراءته بلون فاتح.",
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
        desc: { en: "Install, and switch it off if you wish.", vi: "Cài đặt, và tắt đi nếu muốn.", es: "Instálela y, si lo desea, desactívela.", fr: "Installez-la, et désactivez-la si vous le souhaitez.", ar: "ثبّته، وأوقفه إذا أردت." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Readable Incoming Emails** and press **Activate**. It works as soon as users reload their page. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Readable Incoming Emails** rồi bấm **Kích hoạt**. Ứng dụng chạy ngay khi mọi người tải lại trang. Không cần cài đặt gì thêm.",
                        es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Readable Incoming Emails** y pulse **Activar**. Funciona en cuanto los usuarios recarguen su página. No hay nada que configurar.",
                        fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Readable Incoming Emails** et cliquez sur **Activer**. Cela fonctionne dès que les utilisateurs rechargent leur page. Rien à configurer.",
                        ar: "افتح [[التطبيقات]]، وأزل عامل التصفية **التطبيقات**، ثم ابحث عن **Readable Incoming Emails** واضغط على **تفعيل**. يعمل التطبيق بمجرد أن يعيد المستخدمون تحميل صفحتهم. لا يحتاج إلى أي إعداد.",
                    } },
                ],
            },
            {
                id: "settings", icon: "sliders-horizontal", title: { en: "Switch it off", vi: "Tắt ứng dụng", es: "Desactivarla", fr: "La désactiver", ar: "إيقاف التطبيق" },
                tasks: [
                    {
                        id: "opts", title: { en: "Open the setting", vi: "Mở cài đặt", es: "Abra el ajuste", fr: "Ouvrir le paramètre", ar: "افتح الإعداد" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Find the option", vi: "Tìm lựa chọn", es: "Busque la opción", fr: "Trouver l'option", ar: "ابحث عن الخيار" },
                                t: {
                                    en: "Open [[Settings]] and scroll to **Readable Incoming Emails**. Untick **Make faint email text readable** ((1)) to show emails with their original colours for everybody.",
                                    vi: "Mở [[Cài đặt]] và kéo tới **Thư đến dễ đọc**. Bỏ tick **Làm rõ chữ mờ trong thư** ((1)) để mọi người thấy thư với màu gốc.",
                                    es: "Abra [[Ajustes]] y desplácese hasta **Readable Incoming Emails**. Desmarque **Hacer legible el texto tenue de los correos** ((1)) para mostrar los correos con sus colores originales a todos.",
                                    fr: "Ouvrez [[Paramètres]] et faites défiler jusqu'à **Readable Incoming Emails**. Décochez **Rendre lisible le texte pâle des e-mails** ((1)) pour afficher les e-mails avec leurs couleurs d'origine pour tout le monde.",
                                    ar: "افتح [[الإعدادات]] وانتقل إلى **Readable Incoming Emails**. ألغِ تحديد **اجعل نص البريد الإلكتروني الباهت واضحا للقراءة** ((1)) لإظهار رسائل البريد بألوانها الأصلية للجميع.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "**Make faint email text readable**", vi: "**Làm rõ chữ mờ trong thư**", es: "**Hacer legible el texto tenue de los correos**", fr: "**Rendre lisible le texte pâle des e-mails**", ar: "**اجعل نص البريد الإلكتروني الباهت واضحا للقراءة**" },
                                ],
                            } },
                            { ok: {
                                en: "Press **Save** in Settings. People see the change after they reload the page (F5).",
                                vi: "Bấm **Lưu** trong Cài đặt. Mọi người thấy thay đổi sau khi tải lại trang (F5).",
                                es: "Pulse **Guardar** en Ajustes. Las personas ven el cambio después de recargar la página (F5).",
                                fr: "Cliquez sur **Enregistrer** dans les Paramètres. Les utilisateurs voient le changement après avoir rechargé la page (F5).",
                                ar: "اضغط **حفظ** في الإعدادات. يرى الأشخاص التغيير بعد إعادة تحميل الصفحة (F5).",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "guide", icon: "book-open", title: { en: "Open this guide again", vi: "Mở lại hướng dẫn này", es: "Abra de nuevo esta guía", fr: "Rouvrir ce guide", ar: "افتح هذا الدليل مرة أخرى" },
                blocks: [
                    { p: {
                        en: "In [[Settings]], open the menu **Users & Companies** and choose **Guide**.",
                        vi: "Trong [[Cài đặt]], mở menu **Người dùng & Công ty** rồi chọn **Hướng dẫn**.",
                        es: "En [[Ajustes]], abra el menú **Usuarios y compañías** y elija **Guía**.",
                        fr: "Dans [[Paramètres]], ouvrez le menu **Utilisateurs & Sociétés** et choisissez **Guide**.",
                        ar: "من [[الإعدادات]]، افتح القائمة **المستخدمون والشركات** واختر **دليل الاستخدام**.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo contactar con MINIGATE.", fr: "Questions fréquentes et moyens de contacter MINIGATE.", ar: "الأسئلة الشائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["Does it change the emails I received?", "No. Only what is shown on the screen changes. The email stored in Odoo stays exactly as it arrived, and switching the app off shows the original colours again."],
                             ["Which text is changed?", "Text whose colour is almost the same as the colour behind it (contrast below 2 to 1). Very light grey such as #bbbbbb on white is changed; the usual grey of signatures (#999999) is kept."],
                             ["Some text is still hard to read.", "Text over a picture is not changed, because the app cannot measure the picture. Description fields of a form and printed reports are not changed either."],
                             ["A newsletter now shows a strange line at the top.", "Some newsletters hide a short summary line in white text. Odoo already removed most of the hiding; the app shows it like the rest of the text. Tiny 1-pixel text stays hidden."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo, in the browser."]],
                        vi: [["Ứng dụng có sửa thư tôi đã nhận không?", "Không. Chỉ đổi cách hiện trên màn hình. Thư lưu trong Odoo giữ nguyên như lúc nhận, và tắt ứng dụng là thấy lại màu gốc."],
                             ["Chữ nào bị đổi màu?", "Chữ có màu gần giống màu nền phía sau (tương phản dưới 2:1). Xám rất nhạt như #bbbbbb trên nền trắng bị đổi; màu xám thường dùng cho chữ ký (#999999) được giữ."],
                             ["Vài chỗ vẫn khó đọc.", "Chữ nằm trên ảnh không được đổi vì ứng dụng không đo được ảnh. Ô mô tả của phiếu và báo cáo in cũng không đổi."],
                             ["Một bản tin giờ hiện thêm một dòng lạ ở đầu.", "Vài bản tin giấu một dòng tóm tắt bằng chữ trắng. Odoo vốn đã bỏ gần hết cách giấu đó; ứng dụng hiện dòng này như chữ thường. Chữ cỡ 1 điểm ảnh vẫn được giấu."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn, trong trình duyệt."]],
                        es: [["¿Cambia los correos que he recibido?","No. Solo cambia lo que se muestra en la pantalla. El correo guardado en Odoo se mantiene exactamente como llegó, y al desactivar la aplicación se vuelven a mostrar los colores originales."],["¿Qué texto se cambia?","Texto cuyo color es casi igual al color de fondo (contraste inferior a 2 a 1). Se cambia el gris muy claro, como #bbbbbb sobre blanco; el gris habitual de las firmas (#999999) se mantiene."],["Algún texto sigue siendo difícil de leer.","El texto sobre una imagen no se cambia, porque la aplicación no puede medir la imagen. Los campos de descripción de un formulario y los informes impresos tampoco se cambian."],["Un boletín ahora muestra una línea extraña en la parte superior.","Algunos boletines ocultan una breve línea de resumen con texto blanco. Odoo ya eliminó casi todo lo que la ocultaba; la aplicación la muestra como el resto del texto. El texto diminuto de 1 píxel sigue oculto."],["¿Necesita internet?","No. Todo funciona en su propio Odoo, en el navegador."]],
                        fr: [["Cela modifie-t-il les e-mails que j'ai reçus ?","Non. Seul ce qui s'affiche à l'écran change. L'e-mail enregistré dans Odoo reste exactement tel qu'il est arrivé, et la désactivation de l'application rétablit les couleurs d'origine."],["Quel texte est modifié ?","Le texte dont la couleur est presque identique à celle du fond (contraste inférieur à 2 pour 1). Le gris très clair, comme #bbbbbb sur blanc, est modifié ; le gris habituel des signatures (#999999) est conservé."],["Certains textes restent difficiles à lire.","Le texte sur une image n’est pas modifié, car l’application ne peut pas mesurer l’image. Les champs de description d’un formulaire et les rapports imprimés ne sont pas modifiés non plus."],["Une infolettre affiche maintenant une ligne étrange en haut.","Certaines infolettres masquent une courte ligne de résumé en texte blanc. Odoo a déjà supprimé l’essentiel de ce masquage ; l’application affiche donc cette ligne comme le reste du texte. Le texte minuscule de 1 pixel reste masqué."],["Cela nécessite-t-il internet ?","Non. Tout fonctionne dans votre propre Odoo, dans le navigateur."]],
                        ar: [["هل يغيّر رسائل البريد الإلكتروني التي وصلتني؟","لا. يتغير فقط ما يظهر على الشاشة. يبقى البريد الإلكتروني المحفوظ في Odoo كما وصل تماما، وعند إيقاف التطبيق تظهر الألوان الأصلية مرة أخرى."],["أي نص يتم تغييره؟","النص الذي يكاد يكون لونه مطابقا للون الذي خلفه (تباين أقل من 2 إلى 1). يتم تغيير اللون الرمادي الفاتح جدا مثل #bbbbbb على الأبيض؛ ويبقى الرمادي المعتاد للتوقيعات (#999999) كما هو."],["ما زال بعض النص صعب القراءة.","لا يتغير النص الموجود فوق صورة، لأن التطبيق لا يستطيع قياس ألوان الصورة. ولا تتغير كذلك حقول الوصف في النماذج ولا التقارير المطبوعة."],["تُظهر النشرة الإخبارية الآن سطرًا غريبًا في الأعلى.","تُخفي بعض النشرات الإخبارية سطر ملخص قصيرًا بنص أبيض. أزالت Odoo معظم عمليات الإخفاء بالفعل؛ ويعرضه التطبيق مثل بقية النص. النص الصغير جدًا بحجم 1 بكسل يبقى مخفيًا."],["هل يحتاج إلى الإنترنت؟","لا. كل شيء يعمل داخل Odoo الخاص بك، في المتصفح."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contactar con MINIGATE", fr: "Contacter MINIGATE", ar: "تواصل مع MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue atascado? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué pasó en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en un plazo de 2 días laborables.", fr: "Vous avez toujours un problème ? Écrivez à **lienhe@minigate.com.vn** et décrivez précisément le problème : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s’est passé à la place, le message d’erreur exact (une capture d’écran aide) ainsi que votre version et votre édition d’Odoo. Nous n’avons pas accès à votre Odoo ; merci de ne pas envoyer de mots de passe ni les données de vos clients. Nous répondons dans un délai de 2 jours ouvrés.", ar: "ما زلت متعثرًا؟ اكتب إلى **lienhe@minigate.com.vn** وصِف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلًا من ذلك، ونص رسالة الخطأ بالضبط (تفيد لقطة الشاشة)، وإصدار Odoo ونسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
