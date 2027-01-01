/** @odoo-module **/
// Forward Discuss Messages — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Forward Discuss Messages Guide", vi: "Hướng dẫn Chuyển tiếp tin nhắn Thảo luận", es: "Guía de Forward Discuss Messages", fr: "Guide de Forward Discuss Messages", ar: "دليل Forward Discuss Messages" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Forward Discuss Messages", vi: "Cách dùng Chuyển tiếp tin nhắn Thảo luận", es: "Cómo usar Forward Discuss Messages", fr: "Comment utiliser Forward Discuss Messages", ar: "كيفية استخدام Forward Discuss Messages" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide** of the Discuss app.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn** của ứng dụng Thảo luận.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes: haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía** de la aplicación Conversaciones.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape avec des images : cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide** de l'application Discussion.",
        ar: "اختر فصلاً أدناه أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور، انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل** في تطبيق المناقشة.",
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
        desc: { en: "Why the app was made and where it works.", vi: "Ứng dụng sinh ra để làm gì và dùng ở đâu.", es: "Por qué se creó la aplicación y dónde funciona.", fr: "Pourquoi l'application a été créée et où elle fonctionne.", ar: "سبب إنشاء التطبيق وأين يعمل." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "سبب إنشاء هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "سابقًا" } },
                    { p: {
                        en: "Discuss has no Forward button. To pass a message and its files from one channel to a colleague or to another channel, you had to copy the text, download the files and send everything again — and the receiver did not know who wrote it first.",
                        vi: "Thảo luận không có nút Chuyển tiếp. Muốn đưa một tin kèm tệp từ kênh này sang đồng nghiệp hay kênh khác, anh chị phải chép chữ, tải tệp về rồi gửi lại — và người nhận không biết tin gốc của ai.",
                        es: "Conversaciones no tiene botón Reenviar. Para pasar un mensaje y sus archivos de un canal a un compañero o a otro canal, había que copiar el texto, descargar los archivos y volver a enviarlo todo, y el destinatario no sabía quién lo había escrito primero.",
                        fr: "Discussion n'a pas de bouton Transférer. Pour faire passer un message et ses fichiers d'un canal à un collègue ou à un autre canal, il fallait copier le texte, télécharger les fichiers et tout renvoyer, et le destinataire ne savait pas qui l'avait écrit en premier.",
                        ar: "ليس في المناقشة زر إعادة توجيه. لإعادة توجيه رسالة وملفاتها من قناة إلى زميل أو إلى قناة أخرى، كان عليك نسخ النص وتنزيل الملفات وإرسال كل شيء من جديد — ولم يكن المستلم يعرف من كتبها أولاً.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { list: {
                        en: ["Hover a message and press **Forward**.",
                             "Tick more messages of the same conversation if needed (up to 50).",
                             "Choose a colleague or a channel you are in, and press **Forward**.",
                             "The receiver sees **Forwarded from** the author, with the text and a copy of the files."],
                        vi: ["Rê chuột vào tin rồi bấm **Chuyển tiếp**.",
                             "Tích thêm các tin khác trong cùng cuộc trò chuyện nếu cần (tối đa 50).",
                             "Chọn một đồng nghiệp hoặc một kênh anh chị đang ở, rồi bấm **Chuyển tiếp**.",
                             "Người nhận thấy dòng **Chuyển tiếp từ** người viết, kèm nội dung và bản sao các tệp."],
                        es: ["Pase el cursor sobre un mensaje y pulse **Reenviar**.","Marque más mensajes de la misma conversación si lo necesita (hasta 50).","Elija un compañero o un canal en el que esté, y pulse **Reenviar**.","El destinatario ve **Reenviado de** seguido del autor, con el texto y una copia de los archivos."],
                        fr: ["Survolez un message et appuyez sur **Transférer**.","Sélectionnez d'autres messages de la même conversation si nécessaire (jusqu'à 50).","Choisissez un collègue ou un canal dont vous faites partie, puis appuyez sur **Transférer**.","Le destinataire voit **Transféré de** l'auteur, avec le texte et une copie des fichiers."],
                        ar: ["مرّر المؤشر فوق الرسالة واضغط **إعادة توجيه**.","حدد رسائل أخرى من المحادثة نفسها عند الحاجة (حتى 50).","اختر زميلاً أو قناة أنت عضو فيها، ثم اضغط **إعادة توجيه**.","يرى المستلم **Forwarded from** يليها اسم الكاتب، مع النص ونسخة من الملفات."],
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "À qui s'adresse l'application ?", ar: "لمن هذا التطبيق" } },
                    { list: { en: ["Every user who works in Discuss"], vi: ["Mọi người dùng làm việc trong Thảo luận"], es: ["Todo usuario que trabaje en Conversaciones"], fr: ["Chaque utilisateur qui travaille dans Discussion"], ar: ["كل مستخدم يعمل في المناقشة"] } },
                    { warn: {
                        en: "What the app does **not** do: it does not send emails to people outside, and you can only forward to colleagues who use Odoo and to channels you are a member of.",
                        vi: "Những gì ứng dụng **không** làm: không gửi thư ra ngoài; chỉ chuyển tiếp được cho đồng nghiệp có dùng Odoo và vào kênh mà anh chị là thành viên.",
                        es: "Lo que la aplicación **no** hace: no envía correos a personas externas, y solo puede reenviar a compañeros que usan Odoo y a canales de los que usted es miembro.",
                        fr: "Ce que l'application **ne fait pas** : elle n'envoie pas de courriels à des personnes extérieures, et vous ne pouvez transférer qu'à des collègues qui utilisent Odoo et vers des canaux dont vous êtes membre.",
                        ar: "ما **ليس** من مهام التطبيق: لا يرسل رسائل بريد إلكتروني إلى أشخاص من خارج الشركة، ولا يمكنك إعادة التوجيه إلا إلى الزملاء الذين يستخدمون Odoo وإلى القنوات التي أنت عضو فيها.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "use", icon: "share", roles: ["user"],
        title: { en: "Forward messages", vi: "Chuyển tiếp tin nhắn", es: "Reenviar mensajes", fr: "Transférer des messages", ar: "إعادة توجيه الرسائل" },
        desc: { en: "From any channel or chat of Discuss.", vi: "Từ bất kỳ kênh hay cuộc trò chuyện nào của Thảo luận.", es: "Desde cualquier canal o chat de Conversaciones.", fr: "Depuis n'importe quel canal ou toute conversation de Discussion.", ar: "من أي قناة أو محادثة في المناقشة." },
        sections: [
            {
                id: "forward", icon: "send", title: { en: "Forward", vi: "Chuyển tiếp", es: "Reenviar", fr: "Transférer", ar: "إعادة توجيه" },
                tasks: [
                    {
                        id: "forward_messages", title: { en: "Forward one or several messages", vi: "Chuyển tiếp một hoặc nhiều tin", es: "Reenviar uno o varios mensajes", fr: "Transférer un ou plusieurs messages", ar: "إعادة توجيه رسالة واحدة أو عدة رسائل" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open the actions of the message", vi: "Mở các thao tác của tin", es: "Abrir las acciones del mensaje", fr: "Ouvrir les actions du message", ar: "افتح إجراءات الرسالة" },
                                t: {
                                    en: "In Discuss, hover the message. Press **Forward** ((1)) — on some versions of Odoo it is in the **⋯** menu of the message.",
                                    vi: "Trong Thảo luận, rê chuột vào tin. Bấm **Chuyển tiếp** ((1)) — ở một số bản Odoo, nút nằm trong menu **⋯** của tin.",
                                    es: "En Conversaciones, pase el ratón sobre el mensaje. Pulse **Reenviar** ((1)); en algunas versiones de Odoo está en el menú **⋯** del mensaje.",
                                    fr: "Dans Discussion, survolez le message. Cliquez sur **Transférer** ((1)) : sur certaines versions d'Odoo, il se trouve dans le menu **⋯** du message.",
                                    ar: "في المناقشة، مرّر المؤشر فوق الرسالة. اضغط **إعادة توجيه** ((1)) — في بعض إصدارات Odoo يكون الزر في قائمة **⋯** الخاصة بالرسالة.",
                                },
                                img: "action",
                                legend: [
                                    { en: "**Forward**", vi: "**Chuyển tiếp**", es: "**Reenviar**", fr: "**Transférer**", ar: "**إعادة توجيه**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Choose the messages and the receiver", vi: "Chọn tin và người nhận", es: "Elegir los mensajes y el destinatario", fr: "Choisir les messages et le destinataire", ar: "اختر الرسائل والمستلم" },
                                t: {
                                    en: "The message you clicked is ticked already. Tick more messages if needed ((1)). Search and choose a colleague or a channel ((2)), then press **Forward** ((3)).",
                                    vi: "Tin anh chị vừa bấm đã được tích sẵn. Tích thêm tin nếu cần ((1)). Tìm và chọn một đồng nghiệp hoặc một kênh ((2)), rồi bấm **Chuyển tiếp** ((3)).",
                                    es: "El mensaje en el que hizo clic ya está marcado. Marque más mensajes si es necesario ((1)). Busque y elija un compañero o un canal ((2)), y después pulse **Reenviar** ((3)).",
                                    fr: "Le message sur lequel vous avez cliqué est déjà coché. Cochez d'autres messages si nécessaire ((1)). Recherchez et choisissez un collègue ou un canal ((2)), puis cliquez sur **Transférer** ((3)).",
                                    ar: "الرسالة التي نقرت عليها محددة مسبقاً. حدّد رسائل أخرى عند الحاجة ((1)). ابحث عن زميل أو قناة واختره ((2))، ثم اضغط **إعادة توجيه** ((3)).",
                                },
                                img: "dialog",
                                legend: [
                                    { en: "The messages to forward", vi: "Các tin cần chuyển tiếp", es: "Los mensajes que se van a reenviar", fr: "Les messages à transférer", ar: "الرسائل المراد إعادة توجيهها" },
                                    { en: "The colleague or channel", vi: "Đồng nghiệp hoặc kênh nhận", es: "El compañero o el canal", fr: "Le collègue ou le canal", ar: "الزميل أو القناة" },
                                    { en: "**Forward**", vi: "**Chuyển tiếp**", es: "**Reenviar**", fr: "**Transférer**", ar: "**إعادة توجيه**" },
                                ],
                                tip: {
                                    en: "Choose a colleague: a private chat with them is opened if you do not have one yet.",
                                    vi: "Chọn một đồng nghiệp: nếu chưa có cuộc trò chuyện riêng với người đó, Odoo tự mở.",
                                    es: "Elija un compañero: se abre un chat privado con él si todavía no tiene uno.",
                                    fr: "Choisissez un collègue : une conversation privée avec lui s'ouvre si vous n'en avez pas encore.",
                                    ar: "اختر زميلا: تُفتح دردشة خاصة معه إذا لم يكن لديك واحدة بعد.",
                                },
                            } },
                            { step: {
                                title: { en: "What the receiver sees", vi: "Người nhận thấy gì", es: "Lo que ve el destinatario", fr: "Ce que voit le destinataire", ar: "ما الذي يراه المستلم" },
                                t: {
                                    en: "Each message arrives with the line **Forwarded from** the author and the date ((1)), the text, and a copy of the files.",
                                    vi: "Mỗi tin đến kèm dòng **Chuyển tiếp từ** người viết và ngày giờ ((1)), nội dung và bản sao các tệp.",
                                    es: "Cada mensaje llega con la línea **Reenviado de** seguido del autor y la fecha ((1)), el texto y una copia de los archivos.",
                                    fr: "Chaque message arrive avec la ligne **Transféré de** l'auteur et la date ((1)), le texte, et une copie des fichiers.",
                                    ar: "تصل كل رسالة مع السطر **Forwarded from** يليه اسم الكاتب والتاريخ ((1))، والنص، ونسخة من الملفات.",
                                },
                                img: "result",
                                legend: [
                                    { en: "**Forwarded from** …", vi: "**Chuyển tiếp từ** …", es: "**Reenviado de** …", fr: "**Transféré de** …", ar: "**Forwarded from** …" },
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
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo contactar con MINIGATE.", fr: "Questions fréquentes et comment contacter MINIGATE.", ar: "الأسئلة الشائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Forward Discuss Messages** and press **Activate**. Nothing else to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Forward Discuss Messages** rồi bấm **Kích hoạt**. Không phải cài đặt gì thêm.",
                        es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Forward Discuss Messages** y pulse **Activar**. No hay nada más que configurar.",
                        fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Forward Discuss Messages** et cliquez sur **Activer**. Rien d'autre à configurer.",
                        ar: "افتح [[التطبيقات]]، أزل الفلتر **التطبيقات**، ابحث عن **Forward Discuss Messages** واضغط **تفعيل**. لا يلزم أي إعداد آخر.",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp", es: "Preguntas frecuentes", fr: "Questions fréquentes", ar: "الأسئلة الشائعة" },
                blocks: [
                    { faq: {
                        en: [["Is the original message changed?", "No. A new message is posted in the other conversation; the original stays as it is."],
                             ["Are the files moved?", "No. The receiver gets a copy of each file."],
                             ["Can I forward to a channel I am not in?", "No. Only to channels you are a member of, and to colleagues who use Odoo."],
                             ["How many messages at once?", "Up to 50, from the same conversation."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo."]],
                        vi: [["Tin gốc có bị đổi không?", "Không. Một tin mới được đăng trong cuộc trò chuyện kia; tin gốc giữ nguyên."],
                             ["Tệp có bị chuyển đi không?", "Không. Người nhận được một bản sao của mỗi tệp."],
                             ["Có chuyển tiếp vào kênh mình không ở được không?", "Không. Chỉ vào kênh anh chị là thành viên, và cho đồng nghiệp có dùng Odoo."],
                             ["Mỗi lần được bao nhiêu tin?", "Tối đa 50 tin, trong cùng một cuộc trò chuyện."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của anh chị."]],
                        es: [["¿Se modifica el mensaje original?","No. Se publica un mensaje nuevo en la otra conversación; el original queda tal cual."],["¿Se mueven los archivos?","No. El destinatario recibe una copia de cada archivo."],["¿Puedo reenviar a un canal en el que no estoy?","No. Solo a canales de los que usted es miembro, y a compañeros que usan Odoo."],["¿Cuántos mensajes a la vez?","Hasta 50, de la misma conversación."],["¿Necesita internet?","No. Todo funciona en su propio Odoo."]],
                        fr: [["Le message d'origine est-il modifié ?","Non. Un nouveau message est publié dans l'autre conversation ; l'original reste tel quel."],["Les fichiers sont-ils déplacés ?","Non. Le destinataire reçoit une copie de chaque fichier."],["Puis-je transférer vers un canal dont je ne suis pas membre ?","Non. Seulement vers les canaux dont vous êtes membre, et vers les collègues qui utilisent Odoo."],["Combien de messages à la fois ?","Jusqu'à 50, provenant de la même conversation."],["Faut-il une connexion Internet ?","Non. Tout fonctionne dans votre propre Odoo."]],
                        ar: [["هل تتغير الرسالة الأصلية؟","لا. تُنشر رسالة جديدة في المحادثة الأخرى، وتبقى الرسالة الأصلية كما هي."],["هل تُنقل الملفات؟","لا. يحصل المستلم على نسخة من كل ملف."],["هل يمكنني إعادة التوجيه إلى قناة لست عضوا فيها؟","لا. فقط إلى القنوات التي أنت عضو فيها، وإلى الزملاء الذين يستخدمون Odoo."],["كم عدد الرسائل في المرة الواحدة؟","حتى 50 رسالة، من المحادثة نفسها."],["هل يحتاج إلى الإنترنت؟","لا. كل شيء يعمل داخل Odoo الخاص بك."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue con problemas? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué pasó en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en 2 días laborables.", fr: "Toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème précisément : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s'est passé à la place, le message d'erreur exact (une capture d'écran aide) ainsi que votre version et votre édition d'Odoo. Nous n'avons pas accès à votre Odoo : merci de ne pas envoyer de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت بحاجة إلى مساعدة؟ اكتب إلى **lienhe@minigate.com.vn** وصِف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلا من ذلك، ونص رسالة الخطأ بالضبط (تفيد لقطة الشاشة)، ورقم إصدار Odoo ونوع نسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
