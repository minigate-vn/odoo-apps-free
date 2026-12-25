/** @odoo-module **/
// Voice Input & Read Aloud — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Voice Input & Read Aloud Guide", vi: "Hướng dẫn Nói thành chữ & Đọc to", es: "Guía de Voice Input & Read Aloud", fr: "Guide de Voice Input & Read Aloud", ar: "دليل Voice Input & Read Aloud" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Voice Input & Read Aloud", vi: "Cách dùng Nói thành chữ & Đọc to", es: "Cómo usar Voice Input & Read Aloud", fr: "Comment utiliser Voice Input & Read Aloud", ar: "كيفية استخدام Voice Input & Read Aloud" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes; haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape, avec des images : cliquez sur une image pour l’agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلاً من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور — انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل**.",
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
        desc: { en: "Why the app was made and where its buttons are.", vi: "Ứng dụng sinh ra để làm gì và các nút nằm ở đâu.", es: "Por qué se creó la aplicación y dónde están sus botones.", fr: "Pourquoi l’application a été créée et où se trouvent ses boutons.", ar: "سبب صنع التطبيق وأين توجد أزراره." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا صُنع هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "After a call with a customer, a salesperson had to type a long note into Odoo. Typing on a phone or between two meetings is slow, so notes were short or forgotten. Long e-mails from customers had to be read word by word on a small screen.",
                        vi: "Gọi điện với khách xong, nhân viên kinh doanh phải gõ một ghi chú dài vào Odoo. Gõ trên điện thoại hay giữa hai cuộc họp rất chậm, nên ghi chú hay sơ sài hoặc bị quên. Thư dài của khách thì phải đọc từng chữ trên màn hình nhỏ.",
                        es: "Después de una llamada con un cliente, un vendedor tenía que escribir una nota larga en Odoo. Escribir en el teléfono o entre dos reuniones es lento, así que las notas eran cortas o se olvidaban. Los correos largos de los clientes había que leerlos palabra por palabra en una pantalla pequeña.",
                        fr: "Après un appel avec un client, un commercial devait taper une longue note dans Odoo. Taper sur un téléphone ou entre deux réunions est lent, donc les notes étaient courtes ou oubliées. Les longs e-mails des clients devaient être lus mot par mot sur un petit écran.",
                        ar: "بعد مكالمة مع عميل، كان على رجل المبيعات أن يكتب ملاحظة طويلة في Odoo. الكتابة على الهاتف أو بين اجتماعين بطيئة، لذلك كانت الملاحظات قصيرة أو تُنسى. وكان يجب قراءة رسائل البريد الطويلة من العملاء كلمة كلمة على شاشة صغيرة.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "Click in any text box in Odoo, press the microphone and speak: your words appear as text. Select any text and press the speaker: Odoo reads it aloud. A note that took five minutes to type now takes one minute to say.",
                        vi: "Bấm vào bất kỳ ô chữ nào trong Odoo, bấm micro rồi nói: lời anh chị hiện thành chữ. Bôi đen một đoạn chữ rồi bấm loa: Odoo đọc to cho nghe. Ghi chú trước gõ mất năm phút, giờ nói chỉ một phút.",
                        es: "Haga clic en cualquier cuadro de texto de Odoo, pulse el micrófono y hable: sus palabras aparecen como texto. Seleccione cualquier texto y pulse el altavoz: Odoo lo lee en voz alta. Una nota que antes tardaba cinco minutos en escribirse ahora tarda un minuto en decirse.",
                        fr: "Cliquez dans n’importe quel champ de texte d’Odoo, appuyez sur le microphone et parlez : vos mots apparaissent sous forme de texte. Sélectionnez un texte et appuyez sur le haut-parleur : Odoo le lit à voix haute. Une note qui prenait cinq minutes à taper ne prend plus qu’une minute à dire.",
                        ar: "انقر في أي مربع نص في Odoo، واضغط على الميكروفون وتكلم: تظهر كلماتك نصًا. حدّد أي نص واضغط على السماعة: يقرأه Odoo بصوت عالٍ. الملاحظة التي كانت تحتاج خمس دقائق للكتابة تحتاج الآن دقيقة واحدة للكلام.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "Pour qui", ar: "لمن هذا التطبيق" } },
                    { list: {
                        en: ["Salespeople and customer service who write many notes and messages.",
                             "Managers who read many messages on the go.",
                             "People who find typing hard, or who prefer to listen.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Nhân viên kinh doanh, chăm sóc khách hàng phải viết nhiều ghi chú, tin nhắn.",
                             "Quản lý cần đọc nhiều tin nhắn khi đang di chuyển.",
                             "Người gõ phím chậm, hoặc thích nghe hơn đọc.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                        es: ["Vendedores y personal de atención al cliente que escriben muchas notas y mensajes.","Gerentes que leen muchos mensajes sobre la marcha.","Personas a las que les cuesta escribir o que prefieren escuchar.","Cualquier empresa que use Odoo 17, 18, 19 o 20, Community o Enterprise."],
                        fr: ["Commerciaux et service client qui rédigent beaucoup de notes et de messages.","Responsables qui lisent beaucoup de messages en déplacement.","Personnes qui trouvent la saisie difficile, ou qui préfèrent écouter.","Toute entreprise utilisant Odoo 17, 18, 19 ou 20, Community ou Enterprise."],
                        ar: ["رجال المبيعات وخدمة العملاء الذين يكتبون ملاحظات ورسائل كثيرة.","المديرون الذين يقرؤون رسائل كثيرة أثناء التنقل.","الأشخاص الذين يجدون الكتابة صعبة، أو يفضلون الاستماع.","أي شركة تستخدم Odoo 17 أو 18 أو 19 أو 20، سواء Community أو Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not save your calls as sound, it does not write a summary for you, and it does not translate. It only turns your speech into text and reads text aloud.",
                        vi: "Những gì ứng dụng **không** làm: không ghi âm hay lưu cuộc gọi, không tự viết tóm tắt, không dịch. Ứng dụng chỉ đổi lời nói thành chữ và đọc chữ thành tiếng.",
                        es: "Lo que la aplicación **no** hace: no guarda sus llamadas como audio, no escribe un resumen por usted y no traduce. Solo convierte su voz en texto y lee el texto en voz alta.",
                        fr: "Ce que l’application ne fait **pas** : elle n’enregistre pas vos appels sous forme de son, elle ne rédige pas de résumé à votre place et elle ne traduit pas. Elle transforme seulement votre voix en texte et lit le texte à voix haute.",
                        ar: "ما **لا** يفعله التطبيق: لا يحفظ مكالماتك كملف صوتي، ولا يكتب ملخصًا عنها، ولا يترجم. كل ما يفعله أنه يحوّل كلامك إلى نص، ويقرأ النص بصوت عالٍ.",
                    } },
                    { tip: {
                        en: "Short videos of every task are listed in chapter 4, **Questions & help**.",
                        vi: "Video ngắn cho từng thao tác có ở chương 4, **Hỏi đáp & hỗ trợ**.",
                        es: "Hay videos cortos de cada tarea en el capítulo 4, **Preguntas y ayuda**.",
                        fr: "De courtes vidéos de chaque tâche sont listées au chapitre 4, **Questions et aide**.",
                        ar: "ستجد مقاطع فيديو قصيرة لكل مهمة في الفصل 4، **الأسئلة والمساعدة**.",
                    } },
                ],
            },
            {
                id: "where", icon: "map-pin", title: { en: "Where to find it", vi: "Các nút nằm ở đâu", es: "Dónde encontrarla", fr: "Où le trouver", ar: "أين تجده" },
                blocks: [
                    { step: {
                        title: { en: "Three buttons in the top bar", vi: "Ba nút trên thanh trên cùng", es: "Tres botones en la barra superior", fr: "Trois boutons dans la barre du haut", ar: "ثلاثة أزرار في الشريط العلوي" },
                        t: {
                            en: "On every Odoo screen, at the top right: the microphone ((1)) to speak, the speaker ((2)) to listen, and the voice settings button ((3)).",
                            vi: "Ở mọi màn hình Odoo, góc trên bên phải: nút micro ((1)) để nói, nút loa ((2)) để nghe, và nút cài đặt giọng nói ((3)).",
                            es: "En todas las pantallas de Odoo, arriba a la derecha: el micrófono ((1)) para hablar, el altavoz ((2)) para escuchar y el botón de ajustes de voz ((3)).",
                            fr: "Sur chaque écran Odoo, en haut à droite : le microphone ((1)) pour parler, le haut-parleur ((2)) pour écouter, et le bouton des paramètres de la voix ((3)).",
                            ar: "في كل شاشة من Odoo، في الزاوية العلوية: الميكروفون ((1)) للتحدث، والسماعة ((2)) للاستماع، وزر إعدادات الصوت ((3)).",
                        },
                        img: "topbar",
                        legend: [
                            { en: "Microphone: speak into the text box", vi: "Micro: nói vào ô chữ", es: "Micrófono: hable en el cuadro de texto", fr: "Microphone : parlez dans la zone de texte", ar: "الميكروفون: تحدث داخل مربع النص" },
                            { en: "Speaker: read the selected text aloud", vi: "Loa: đọc to đoạn đã bôi đen", es: "Altavoz: leer en voz alta el texto seleccionado", fr: "Haut-parleur : lit à voix haute le texte sélectionné", ar: "السماعة: اقرأ النص المحدد بصوت عالٍ" },
                            { en: "Voice settings: language, voice, speed", vi: "Cài đặt giọng nói: ngôn ngữ, giọng, tốc độ", es: "Ajustes de voz: idioma, voz, velocidad", fr: "Paramètres de la voix : langue, voix, vitesse", ar: "إعدادات الصوت: اللغة، والصوت، والسرعة" },
                        ],
                    } },
                    { step: {
                        title: { en: "This guide", vi: "Hướng dẫn này", es: "Esta guía", fr: "Ce guide", ar: "هذا الدليل" },
                        t: {
                            en: "Open the apps menu ((1)) and choose **Voice** ((2)) to open this guide at any time. You can also press **Open the guide** at the bottom of the voice settings.",
                            vi: "Mở menu ứng dụng ((1)) rồi chọn **Giọng nói** ((2)) để mở lại hướng dẫn này bất cứ lúc nào. Cũng có thể bấm **Mở hướng dẫn** ở cuối phần cài đặt giọng nói.",
                            es: "Abra el menú de aplicaciones ((1)) y elija **Voz** ((2)) para abrir esta guía en cualquier momento. También puede pulsar **Abra la guía** en la parte inferior de los ajustes de voz.",
                            fr: "Ouvrez le menu des applications ((1)) et choisissez **Voix** ((2)) pour ouvrir ce guide à tout moment. Vous pouvez aussi appuyer sur **Ouvrir le guide** en bas des paramètres de la voix.",
                            ar: "افتح قائمة التطبيقات ((1)) واختر **صوت** ((2)) لفتح هذا الدليل في أي وقت. يمكنك أيضًا الضغط على **افتح الدليل** في أسفل إعدادات الصوت.",
                        },
                        img: "home_app",
                        legend: [
                            { en: "The apps menu", vi: "Menu ứng dụng", es: "El menú de aplicaciones", fr: "Le menu des applications", ar: "قائمة التطبيقات" },
                            { en: "The **Voice** app", vi: "Ứng dụng **Giọng nói**", es: "La aplicación **Voz**", fr: "L’application **Voix**", ar: "تطبيق **صوت**" },
                        ],
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "sun", roles: ["user"],
        title: { en: "Every day", vi: "Dùng hằng ngày", es: "Todos los días", fr: "Au quotidien", ar: "كل يوم" },
        desc: { en: "Speak instead of typing, listen instead of reading.", vi: "Nói thay gõ, nghe thay đọc.", es: "Hable en lugar de escribir, escuche en lugar de leer.", fr: "Parlez au lieu d’écrire, écoutez au lieu de lire.", ar: "تحدث بدلًا من الكتابة، واستمع بدلًا من القراءة." },
        sections: [
            {
                id: "speak", icon: "mic", title: { en: "Speak instead of typing", vi: "Nói thay gõ", es: "Hable en lugar de escribir", fr: "Parler au lieu d’écrire", ar: "تحدث بدلًا من الكتابة" },
                tasks: [
                    {
                        id: "box", title: { en: "Speak into a text box", vi: "Nói vào một ô chữ", es: "Hable en un cuadro de texto", fr: "Parler dans une zone de texte", ar: "تحدث داخل مربع نص" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Click in the box, press the microphone, speak", vi: "Bấm vào ô, bấm micro, rồi nói", es: "Haga clic en el cuadro, pulse el micrófono y hable", fr: "Cliquez dans la zone, appuyez sur le microphone, parlez", ar: "انقر داخل المربع، واضغط الميكروفون، ثم تحدث" },
                                t: {
                                    en: "Click in the box where the text should go ((1)), for example the terms of a quotation. Press the microphone ((2)) and speak normally. What you say shows in the bubble ((3)), then goes into the box.",
                                    vi: "Bấm vào ô cần viết ((1)), ví dụ ô điều khoản của báo giá. Bấm micro ((2)) rồi nói bình thường. Lời anh chị hiện trong khung ((3)), rồi vào ô.",
                                    es: "Haga clic en el cuadro donde debe ir el texto ((1)), por ejemplo, en las condiciones de un presupuesto. Pulse el micrófono ((2)) y hable con normalidad. Lo que diga aparece en el globo ((3)) y después pasa al cuadro.",
                                    fr: "Cliquez dans la zone où le texte doit aller ((1)), par exemple les conditions d’un devis. Appuyez sur le microphone ((2)) et parlez normalement. Ce que vous dites s’affiche dans la bulle ((3)), puis passe dans la zone.",
                                    ar: "انقر داخل المربع الذي يجب أن يظهر فيه النص ((1))، مثلًا شروط عرض الأسعار. اضغط الميكروفون ((2)) وتحدث بشكل طبيعي. يظهر ما تقوله في الفقاعة ((3))، ثم ينتقل إلى المربع.",
                                },
                                img: "dictate",
                                legend: [
                                    { en: "The text box", vi: "Ô cần viết", es: "El cuadro de texto", fr: "La zone de texte", ar: "مربع النص" },
                                    { en: "The microphone turns red while it listens", vi: "Micro chuyển màu đỏ khi đang nghe", es: "El micrófono se pone rojo mientras escucha", fr: "Le microphone devient rouge pendant l’écoute", ar: "يتحول الميكروفون إلى اللون الأحمر أثناء الاستماع" },
                                    { en: "What you say, before it goes into the box", vi: "Lời anh chị nói, trước khi vào ô", es: "Lo que diga, antes de pasar al cuadro", fr: "Ce que vous dites, avant son insertion dans la zone", ar: "ما تقوله، قبل أن ينتقل إلى المربع" },
                                ],
                            } },
                            { step: {
                                title: { en: "Stop", vi: "Dừng", es: "Detener", fr: "Arrêter", ar: "إيقاف" },
                                t: {
                                    en: "Press the microphone again, or **Stop** in the bubble. Then check the text and save the page as usual.",
                                    vi: "Bấm micro lần nữa, hoặc bấm **Dừng** trong khung. Rồi đọc lại chữ và lưu như thường lệ.",
                                    es: "Vuelva a pulsar el micrófono o **Detener** en el globo. Después, revise el texto y guarde la página como de costumbre.",
                                    fr: "Appuyez à nouveau sur le microphone, ou sur **Arrêter** dans la bulle. Vérifiez ensuite le texte et enregistrez la page comme d’habitude.",
                                    ar: "اضغط الميكروفون مرة أخرى، أو **إيقاف** في الفقاعة. ثم راجع النص واحفظ الصفحة كالمعتاد.",
                                },
                            } },
                            { tip: {
                                en: "Say «comma», «period», «question mark» or «new line» to add punctuation. In Vietnamese: «dấu phẩy», «chấm câu», «dấu hỏi», «xuống dòng».",
                                vi: "Nói «dấu phẩy», «chấm câu», «dấu hỏi» hoặc «xuống dòng» để thêm dấu. Khi nói tiếng Anh: «comma», «period», «question mark», «new line».",
                                es: "Diga «coma», «punto», «signo de interrogación» o «nueva línea» para añadir puntuación. En vietnamita: «dấu phẩy», «chấm câu», «dấu hỏi», «xuống dòng».",
                                fr: "Dites « virgule », « point », « point d’interrogation » ou « à la ligne » pour ajouter la ponctuation. En vietnamien : « dấu phẩy », « chấm câu », « dấu hỏi », « xuống dòng ».",
                                ar: "قل «فاصلة»، أو «نقطة»، أو «علامة استفهام»، أو «سطر جديد» لإضافة علامات الترقيم. باللغة الفيتنامية: «dấu phẩy»، «chấm câu»، «dấu hỏi»، «xuống dòng».",
                            } },
                        ],
                    },
                    {
                        id: "message", title: { en: "Speak a message or a note", vi: "Nói một tin nhắn hay ghi chú", es: "Dicte un mensaje o una nota", fr: "Dictez un message ou une note", ar: "أملِ رسالة أو ملاحظة بصوتك" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Open the message box", vi: "Mở ô tin nhắn", es: "Abra el cuadro de mensaje", fr: "Ouvrez la zone de message", ar: "افتح مربع الرسالة" },
                                t: {
                                    en: "Under a quotation, a customer or a task, click **Send message** or **Log note**. The message box opens.",
                                    vi: "Dưới một báo giá, một khách hàng hay một công việc, bấm **Gửi tin** hoặc **Ghi chú**. Ô tin nhắn mở ra.",
                                    es: "En un presupuesto, un cliente o una tarea, haga clic en **Enviar mensaje** o **Registrar una nota**. Se abre el cuadro de mensaje.",
                                    fr: "Sous un devis, un client ou une tâche, cliquez sur **Envoyer message** ou **Note**. La zone de message s’ouvre.",
                                    ar: "أسفل عرض سعر أو عميل أو مهمة، انقر **إرسال رسالة** أو **ملاحظة**. يفتح مربع الرسالة.",
                                },
                            } },
                            { step: {
                                title: { en: "Press Voice typing and speak", vi: "Bấm Nói thay gõ rồi nói", es: "Pulse Escritura por voz y hable", fr: "Appuyez sur Saisie vocale et parlez", ar: "اضغط الكتابة بالصوت وتحدث" },
                                t: {
                                    en: "In the message box ((1)), press **Voice typing** ((2)) and speak. Press it again to stop, then send the message as usual.",
                                    vi: "Trong ô tin nhắn ((1)), bấm **Nói thay gõ** ((2)) rồi nói. Bấm lần nữa để dừng, rồi gửi tin như thường lệ.",
                                    es: "En el cuadro de mensaje ((1)), pulse **Escritura por voz** ((2)) y hable. Vuelva a pulsarlo para detenerlo y, después, envíe el mensaje como de costumbre.",
                                    fr: "Dans la zone de message ((1)), appuyez sur **Saisie vocale** ((2)) et parlez. Appuyez à nouveau pour arrêter, puis envoyez le message comme d’habitude.",
                                    ar: "في مربع الرسالة ((1))، اضغط **الكتابة بالصوت** ((2)) وتحدث. اضغطه مرة أخرى للإيقاف، ثم أرسل الرسالة كالمعتاد.",
                                },
                                img: "chatter",
                                legend: [
                                    { en: "The message box", vi: "Ô tin nhắn", es: "El cuadro de mensaje", fr: "La zone de message", ar: "مربع الرسالة" },
                                    { en: "**Voice typing**: speak into this box", vi: "**Nói thay gõ**: nói vào ô này", es: "**Escritura por voz**: hable en este cuadro", fr: "**Saisie vocale** : parlez dans cette zone", ar: "**الكتابة بالصوت**: تحدث داخل هذا المربع" },
                                ],
                            } },
                        ],
                    },
                ],
            },
            {
                id: "listen", icon: "speaker", title: { en: "Listen instead of reading", vi: "Nghe thay đọc", es: "Escuche en lugar de leer", fr: "Écouter au lieu de lire", ar: "استمع بدلًا من القراءة" },
                tasks: [
                    {
                        id: "selection", title: { en: "Read a piece of text aloud", vi: "Nghe đọc một đoạn chữ", es: "Lea un texto en voz alta", fr: "Lire un texte à voix haute", ar: "اقرأ جزءًا من النص بصوت عالٍ" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Select, then press the speaker", vi: "Bôi đen, rồi bấm loa", es: "Seleccione, luego pulse el altavoz", fr: "Sélectionnez, puis appuyez sur le haut-parleur", ar: "حدد النص، ثم اضغط على مكبر الصوت" },
                                t: {
                                    en: "Select the text you want to hear with the mouse ((1)), then press the speaker ((2)). Press the speaker again to stop.",
                                    vi: "Dùng chuột bôi đen đoạn muốn nghe ((1)), rồi bấm nút loa ((2)). Bấm loa lần nữa để dừng.",
                                    es: "Seleccione el texto que quiere escuchar con el ratón ((1)), luego pulse el altavoz ((2)). Vuelva a pulsar el altavoz para detenerlo.",
                                    fr: "Sélectionnez avec la souris le texte que vous voulez entendre ((1)), puis appuyez sur le haut-parleur ((2)). Appuyez de nouveau sur le haut-parleur pour arrêter.",
                                    ar: "حدد بالفأرة النص الذي تريد سماعه ((1))، ثم اضغط على مكبر الصوت ((2)). اضغط على مكبر الصوت مرة أخرى للإيقاف.",
                                },
                                img: "select_read",
                                legend: [
                                    { en: "The selected text", vi: "Đoạn chữ đã bôi đen", es: "El texto seleccionado", fr: "Le texte sélectionné", ar: "النص المحدد" },
                                    { en: "The speaker", vi: "Nút loa", es: "El altavoz", fr: "Le haut-parleur", ar: "مكبر الصوت" },
                                ],
                            } },
                            { tip: {
                                en: "Nothing selected? The speaker reads the text box you clicked in last.",
                                vi: "Không bôi đen gì? Nút loa đọc ô chữ anh chị vừa bấm vào.",
                                es: "¿No ha seleccionado nada? El altavoz lee el cuadro de texto en el que hizo clic por última vez.",
                                fr: "Rien de sélectionné ? Le haut-parleur lit la zone de texte où vous avez cliqué en dernier.",
                                ar: "لم تحدد شيئا؟ يقرأ مكبر الصوت حقل النص الذي نقرت فيه آخر مرة.",
                            } },
                        ],
                    },
                    {
                        id: "msg", title: { en: "Listen to a whole message", vi: "Nghe cả một tin nhắn", es: "Escuchar un mensaje completo", fr: "Écouter un message entier", ar: "استمع إلى رسالة كاملة" }, roles: ["all"],
                        blocks: [
                            { step: {
                                title: { en: "Read aloud from the message menu", vi: "Đọc to từ menu của tin nhắn", es: "Leer en voz alta desde el menú del mensaje", fr: "Lire à voix haute depuis le menu du message", ar: "القراءة بصوت عالٍ من قائمة الرسالة" },
                                t: {
                                    en: "Move the mouse over a message, open its menu with the three dots, then choose **Read aloud** ((1)).",
                                    vi: "Đưa chuột lên tin nhắn, mở menu bằng nút ba chấm, rồi chọn **Đọc to** ((1)).",
                                    es: "Mueva el ratón sobre un mensaje, abra su menú con los tres puntos y elija **Leer en voz alta** ((1)).",
                                    fr: "Placez la souris sur un message, ouvrez son menu avec les trois points, puis choisissez **Lire à voix haute** ((1)).",
                                    ar: "مرر الفأرة فوق رسالة، ثم افتح قائمتها بالنقاط الثلاث، واختر **القراءة بصوت عالٍ** ((1)).",
                                },
                                img: "message_read",
                                legend: [{ en: "**Read aloud**", vi: "**Đọc to**", es: "**Leer en voz alta**", fr: "**Lire à voix haute**", ar: "**القراءة بصوت عالٍ**" }],
                            } },
                        ],
                    },
                ],
            },
            {
                id: "panel", icon: "sliders-horizontal", title: { en: "Language, voice and speed", vi: "Ngôn ngữ, giọng đọc, tốc độ", es: "Idioma, voz y velocidad", fr: "Langue, voix et vitesse", ar: "اللغة والصوت والسرعة" },
                blocks: [
                    { step: {
                        title: { en: "Open the voice settings", vi: "Mở cài đặt giọng nói", es: "Abra los ajustes de voz", fr: "Ouvrir les paramètres de la voix", ar: "افتح إعدادات الصوت" },
                        t: {
                            en: "Press the settings button next to the speaker. Pick the language you speak ((1)), the reading voice ((2)) and the reading speed ((3)). Each person keeps their own choice on their own computer.",
                            vi: "Bấm nút cài đặt cạnh nút loa. Chọn ngôn ngữ anh chị nói ((1)), giọng đọc ((2)) và tốc độ đọc ((3)). Mỗi người giữ lựa chọn riêng trên máy của mình.",
                            es: "Pulse el botón de ajustes junto al altavoz. Elija el idioma que habla ((1)), la voz de lectura ((2)) y la velocidad de lectura ((3)). Cada persona conserva su propia elección en su propio ordenador.",
                            fr: "Appuyez sur le bouton des paramètres à côté du haut-parleur. Choisissez la langue que vous parlez ((1)), la voix de lecture ((2)) et la vitesse de lecture ((3)). Chaque personne garde son propre choix sur son propre ordinateur.",
                            ar: "اضغط على زر الإعدادات بجوار مكبر الصوت. اختر اللغة التي تتحدث بها ((1))، وصوت القراءة ((2))، وسرعة القراءة ((3)). يحتفظ كل شخص باختياره الخاص على حاسوبه.",
                        },
                        img: "panel",
                        legend: [
                            { en: "**Language**: the language you speak and hear", vi: "**Ngôn ngữ**: tiếng anh chị nói và nghe", es: "**Idioma**: el idioma que habla y escucha", fr: "**Langue** : la langue que vous parlez et entendez", ar: "**اللغة**: اللغة التي تتحدث بها وتسمعها" },
                            { en: "**Reading voice**: ★ marks the most natural voices", vi: "**Giọng đọc**: dấu ★ là giọng tự nhiên nhất", es: "**Voz de lectura**: ★ marca las voces más naturales", fr: "**Voix de lecture** : ★ marque les voix les plus naturelles", ar: "**صوت القراءة**: ★ يشير إلى أكثر الأصوات طبيعية" },
                            { en: "**Reading speed**: slower or faster", vi: "**Tốc độ đọc**: chậm hơn hay nhanh hơn", es: "**Velocidad de lectura**: más lenta o más rápida", fr: "**Vitesse de lecture** : plus lente ou plus rapide", ar: "**سرعة القراءة**: أبطأ أو أسرع" },
                        ],
                    } },
                    { tip: {
                        en: "For a voice that sounds like a real person, open Odoo in Microsoft Edge and pick a voice with ★.",
                        vi: "Muốn giọng đọc giống người thật, mở Odoo bằng Microsoft Edge và chọn giọng có dấu ★.",
                        es: "Para una voz que suene como una persona real, abra Odoo en Microsoft Edge y elija una voz con ★.",
                        fr: "Pour une voix qui ressemble à une vraie personne, ouvrez Odoo dans Microsoft Edge et choisissez une voix avec ★.",
                        ar: "للحصول على صوت يشبه صوت شخص حقيقي، افتح Odoo في Microsoft Edge واختر صوتا يحمل ★.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "setup", icon: "settings", roles: ["admin"],
        title: { en: "Settings (administrator)", vi: "Cài đặt (quản trị)", es: "Ajustes (administrador)", fr: "Paramètres (administrateur)", ar: "الإعدادات (للمسؤول)" },
        desc: { en: "Choose where speech is handled, make voices from a real person, set who may do what.", vi: "Chọn nơi xử lý giọng nói, tạo giọng từ người thật, đặt quyền.", es: "Elija dónde se procesa la voz, cree voces a partir de una persona real y defina quién puede hacer qué.", fr: "Choisissez où la voix est traitée, créez des voix à partir d'une vraie personne et définissez qui peut faire quoi.", ar: "اختر مكان معالجة الكلام، وأنشئ أصواتا من شخص حقيقي، وحدد من يمكنه فعل ماذا." },
        sections: [
            {
                id: "engine", icon: "server", title: { en: "Browser or your own speech server", vi: "Trình duyệt hay máy chủ giọng nói riêng", es: "Navegador o su propio servidor de voz", fr: "Navigateur ou votre propre serveur vocal", ar: "المتصفح أو خادم الكلام الخاص بك" },
                blocks: [
                    { table: {
                        head: { en: ["What", "Browser (default)", "Speech server"], vi: ["Mục", "Trình duyệt (mặc định)", "Máy chủ giọng nói"], es: ["Qué","Navegador (predeterminado)","Servidor de voz"], fr: ["Fonction","Navigateur (par défaut)","Serveur vocal"], ar: ["البند","المتصفح (الافتراضي)","خادم الكلام"] },
                        rows: {
                            en: [["Cost", "Free, nothing to install", "Free with your own server (folder voice_server of the app); a paid service is paid per use"],
                                 ["Where the sound goes", "Chrome and Edge send it to Google, Safari to Apple", "Stays on your own server; or goes to the paid service you choose"],
                                 ["Voices", "The voices of each computer", "The same natural voices for everyone, and voices made from a real person"]],
                            vi: [["Chi phí", "Miễn phí, không cài gì thêm", "Miễn phí nếu dùng máy chủ riêng (thư mục voice_server của ứng dụng); dịch vụ trả phí thì trả theo lượt"],
                                 ["Âm thanh đi đâu", "Chrome, Edge gửi cho Google; Safari gửi cho Apple", "Ở lại máy chủ của công ty; hoặc gửi tới dịch vụ trả phí anh chị chọn"],
                                 ["Giọng đọc", "Giọng có sẵn trên từng máy", "Mọi người cùng giọng tự nhiên, và giọng tạo từ người thật"]],
                            es: [["Coste","Gratis, no hay que instalar nada","Gratis con su propio servidor (carpeta voice_server de la aplicación); un servicio de pago se paga por uso"],["Adónde va el sonido","Chrome y Edge lo envían a Google, Safari a Apple","Se queda en su propio servidor; o va al servicio de pago que elija"],["Voces","Las voces de cada ordenador","Las mismas voces naturales para todos, y voces creadas a partir de una persona real"]],
                            fr: [["Coût","Gratuit, rien à installer","Gratuit avec votre propre serveur (dossier voice_server de l'application) ; un service payant se paie à l'usage"],["Où va le son","Chrome et Edge l'envoient à Google, Safari à Apple","Reste sur votre propre serveur ; ou part vers le service payant que vous choisissez"],["Voix","Les voix de chaque ordinateur","Les mêmes voix naturelles pour tout le monde, et des voix créées à partir d'une vraie personne"]],
                            ar: [["التكلفة","مجاني، ولا يلزم تثبيت أي شيء","مجاني مع خادمك الخاص (مجلد voice_server في التطبيق)؛ الخدمة المدفوعة تُدفع حسب الاستخدام"],["أين يذهب الصوت","يرسل Chrome وEdge الصوت إلى Google، ويرسله Safari إلى Apple","يبقى على خادمك الخاص، أو يذهب إلى الخدمة المدفوعة التي تختارها"],["الأصوات","أصوات كل حاسوب","الأصوات الطبيعية نفسها للجميع، وأصوات مأخوذة من شخص حقيقي"]],
                        },
                    } },
                    { step: {
                        title: { en: "Turn on the speech server", vi: "Bật máy chủ giọng nói", es: "Active el servidor de voz", fr: "Activer le serveur vocal", ar: "شغّل خادم الكلام" },
                        t: {
                            en: "Open [[Settings]] and find the **Voice Input & Read Aloud** block. Choose **Speech server** ((1)), type the address ((2)) and the key ((3)) of your server, then press **Test connection** ((4)) and **Save**.",
                            vi: "Mở [[Cài đặt]], tìm khối **Nói thành chữ & Đọc to**. Chọn **Máy chủ giọng nói** ((1)), gõ địa chỉ ((2)) và khoá ((3)) của máy chủ, rồi bấm **Kiểm tra kết nối** ((4)) và **Lưu**.",
                            es: "Abra [[Ajustes]] y busque el bloque **Voice Input & Read Aloud**. Elija **Servidor de voz** ((1)), escriba la dirección ((2)) y la clave ((3)) de su servidor, después pulse **Probar conexión** ((4)) y **Guardar**.",
                            fr: "Ouvrez [[Paramètres]] et trouvez le bloc **Voice Input & Read Aloud**. Choisissez **Serveur vocal** ((1)), saisissez l'adresse ((2)) et la clé ((3)) de votre serveur, puis appuyez sur **Tester la connexion** ((4)) et sur **Enregistrer**.",
                            ar: "افتح [[الإعدادات]] وابحث عن قسم **Voice Input & Read Aloud**. اختر **خادم الكلام** ((1))، واكتب عنوان خادمك ((2)) ومفتاحه ((3))، ثم اضغط على **اختبار الاتصال** ((4)) و**حفظ**.",
                        },
                        img: "settings",
                        legend: [
                            { en: "**Speech server**", vi: "**Máy chủ giọng nói**", es: "**Servidor de voz**", fr: "**Serveur vocal**", ar: "**خادم الكلام**" },
                            { en: "**Server Address**, ending with /v1", vi: "**Địa chỉ máy chủ**, kết thúc bằng /v1", es: "**Dirección del servidor**, que termina en /v1", fr: "**Adresse du serveur**, se terminant par /v1", ar: "**عنوان الخادم**، وينتهي بـ /v1" },
                            { en: "**API Key** of your server or service", vi: "**Khoá API** của máy chủ hoặc dịch vụ", es: "**Clave API** de su servidor o servicio", fr: "**Clé API** de votre serveur ou service", ar: "**مفتاح الواجهة البرمجية للتطبيق** الخاص بخادمك أو خدمتك" },
                            { en: "**Test connection**", vi: "**Kiểm tra kết nối**", es: "**Probar conexión**", fr: "**Tester la connexion**", ar: "**اختبار الاتصال**" },
                        ],
                    } },
                    { tip: {
                        en: "The app comes with a ready speech server (folder voice_server, started with one Docker command; see its README). Any OpenAI-compatible speech service also works.",
                        vi: "Ứng dụng có sẵn một máy chủ giọng nói (thư mục voice_server, chạy bằng một lệnh Docker; xem README trong thư mục). Mọi dịch vụ giọng nói theo chuẩn OpenAI cũng dùng được.",
                        es: "La aplicación incluye un servidor de voz listo (carpeta voice_server, se inicia con un comando de Docker; vea su README). También funciona cualquier servicio de voz compatible con OpenAI.",
                        fr: "L'application est livrée avec un serveur vocal prêt à l'emploi (dossier voice_server, démarré avec une seule commande Docker ; voir son README). Tout service vocal compatible OpenAI fonctionne aussi.",
                        ar: "يأتي التطبيق مع خادم كلام جاهز (المجلد voice_server، ويبدأ بأمر Docker واحد؛ راجع ملف README الخاص به). تعمل أيضًا أي خدمة كلام متوافقة مع OpenAI.",
                    } },
                ],
            },
            {
                id: "own-voice", icon: "audio-lines", title: { en: "A voice made from a real person", vi: "Giọng đọc từ một người thật", es: "Una voz creada a partir de una persona real", fr: "Une voix créée à partir d'une vraie personne", ar: "صوت مُنشأ من شخص حقيقي" },
                tasks: [
                    {
                        id: "make", title: { en: "Make a voice from a recording", vi: "Tạo giọng từ bản thu", es: "Cree una voz a partir de una grabación", fr: "Créer une voix à partir d'un enregistrement", ar: "إنشاء صوت من تسجيل" }, roles: ["admin"],
                        blocks: [
                            { p: {
                                en: "Only with the speech server. Record 8–15 seconds of an employee who agrees: every text can then be read with that voice.",
                                vi: "Chỉ dùng được với máy chủ giọng nói. Thu 8–15 giây giọng một nhân viên đồng ý: mọi đoạn chữ sau đó đọc bằng giọng người đó.",
                                es: "Solo con el servidor de voz. Grabe 8–15 segundos de un empleado que esté de acuerdo: después, cualquier texto podrá leerse con esa voz.",
                                fr: "Uniquement avec le serveur vocal. Enregistrez 8–15 secondes de la voix d'un employé qui est d'accord : chaque texte peut ensuite être lu avec cette voix.",
                                ar: "فقط مع خادم الكلام. سجّل 8–15 ثانية من صوت موظف موافق على ذلك، وعندها يمكن قراءة أي نص بهذا الصوت.",
                            } },
                            { step: {
                                title: { en: "Fill in and record", vi: "Điền và thu âm", es: "Complete los datos y grabe", fr: "Remplir et enregistrer", ar: "املأ الحقول وسجّل" },
                                t: {
                                    en: "Open [[Voice › Voices from recordings]] and click **New**. Type the voice name ((1)) and whose voice it is ((2)), tick **The person agreed** ((3)), record or upload the sample ((4)), then press **Make the voice** ((5)).",
                                    vi: "Mở [[Giọng nói › Giọng từ bản thu (người thật)]], bấm **Mới**. Gõ tên giọng ((1)) và giọng của ai ((2)), tick **Người này đã đồng ý** ((3)), thu âm hoặc tải file lên ((4)), rồi bấm **Tạo giọng** ((5)).",
                                    es: "Abra [[Voz › Voces de grabaciones]] y haga clic en **Nuevo**. Escriba el nombre de la voz ((1)) y de quién es la voz ((2)), marque **La persona dio su consentimiento** ((3)), grabe o suba la muestra ((4)) y luego pulse **Cree la voz** ((5)).",
                                    fr: "Ouvrez [[Voix › Voix issues d'enregistrements]] et cliquez sur **Nouveau**. Saisissez le nom de la voix ((1)) et indiquez à qui appartient la voix ((2)), cochez **La personne a donné son accord** ((3)), enregistrez ou importez l'échantillon ((4)), puis appuyez sur **Créer la voix** ((5)).",
                                    ar: "افتح [[صوت › أصوات من تسجيلات]] واضغط **جديد**. اكتب اسم الصوت ((1)) وصاحب الصوت ((2))، وحدد **وافق الشخص** ((3))، وسجّل العينة أو ارفعها ((4))، ثم اضغط **إنشاء الصوت** ((5)).",
                                },
                                img: "voice_form",
                                legend: [
                                    { en: "**Voice name**", vi: "**Tên giọng**", es: "**Nombre de la voz**", fr: "**Nom de la voix**", ar: "**اسم الصوت**" },
                                    { en: "**Whose voice**", vi: "**Giọng của ai**", es: "**De quién es la voz**", fr: "**Voix de qui**", ar: "**صاحب الصوت**" },
                                    { en: "**The person agreed**", vi: "**Người này đã đồng ý**", es: "**La persona dio su consentimiento**", fr: "**La personne a donné son accord**", ar: "**وافق الشخص**" },
                                    { en: "**Recording**: record here or upload a file", vi: "**Bản thu âm**: thu tại đây hoặc tải file lên", es: "**Grabación**: grabe aquí o suba un archivo", fr: "**Enregistrement** : enregistrez ici ou importez un fichier", ar: "**تسجيل**: سجّل هنا أو ارفع ملفًا" },
                                    { en: "**Make the voice**", vi: "**Tạo giọng**", es: "**Cree la voz**", fr: "**Créer la voix**", ar: "**إنشاء الصوت**" },
                                ],
                            } },
                            { warn: {
                                en: "Never make a voice without the person's consent. When the person leaves the company, delete the voice.",
                                vi: "Không bao giờ tạo giọng khi người đó chưa đồng ý. Khi người đó nghỉ việc, hãy xoá giọng.",
                                es: "Nunca cree una voz sin el consentimiento de la persona. Cuando la persona deje la empresa, elimine la voz.",
                                fr: "Ne créez jamais une voix sans le consentement de la personne. Lorsque la personne quitte l'entreprise, supprimez la voix.",
                                ar: "لا تنشئ صوتًا أبدًا دون موافقة الشخص. عندما يغادر الشخص الشركة، احذف الصوت.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "access", icon: "user-lock", title: { en: "Who may do what", vi: "Ai được làm gì", es: "Quién puede hacer qué", fr: "Qui peut faire quoi", ar: "من يحق له فعل ماذا" },
                blocks: [
                    { table: {
                        head: { en: ["Group", "Speak and listen", "See voices from recordings", "Make and delete voices", "Change the settings"],
                                vi: ["Nhóm", "Nói và nghe", "Xem giọng từ bản thu", "Tạo, xoá giọng", "Đổi cài đặt"], es: ["Grupo","Hablar y escuchar","Ver voces de grabaciones","Crear y eliminar voces","Cambiar los ajustes"], fr: ["Groupe","Parler et écouter","Voir les voix issues d'enregistrements","Créer et supprimer des voix","Modifier les paramètres"], ar: ["المجموعة","التحدث والاستماع","عرض أصوات من تسجيلات","إنشاء الأصوات وحذفها","تغيير الإعدادات"] },
                        rows: {
                            en: [["User: speak and listen (every employee)", "Yes", "Yes", "No", "No"],
                                 ["Manager: voices from recordings", "Yes", "Yes", "Yes", "No"],
                                 ["Settings administrator", "Yes", "Yes", "Yes", "Yes"]],
                            vi: [["Người dùng: nói và nghe (mọi nhân viên)", "Có", "Có", "Không", "Không"],
                                 ["Quản lý: giọng từ bản thu", "Có", "Có", "Có", "Không"],
                                 ["Quản trị cài đặt", "Có", "Có", "Có", "Có"]],
                            es: [["Usuario: hablar y escuchar (todos los empleados)","Sí","Sí","No","No"],["Gestor: voces a partir de grabaciones","Sí","Sí","Sí","No"],["Administrador de ajustes","Sí","Sí","Sí","Sí"]],
                            fr: [["Utilisateur : parler et écouter (chaque employé)","Oui","Oui","Non","Non"],["Gestionnaire : voix à partir d’enregistrements","Oui","Oui","Oui","Non"],["Administrateur des paramètres","Oui","Oui","Oui","Oui"]],
                            ar: [["المستخدم: يتحدث ويستمع (كل موظف)","نعم","نعم","لا","لا"],["المدير: أصوات من التسجيلات","نعم","نعم","نعم","لا"],["مدير الإعدادات","نعم","نعم","نعم","نعم"]],
                        },
                    } },
                    { p: {
                        en: "Give the manager group in [[Settings › Users]], open a user, section **Voice Input & Read Aloud**.",
                        vi: "Cấp nhóm quản lý ở [[Cài đặt › Người dùng]], mở một người dùng, phần **Nói thành chữ & Đọc to**.",
                        es: "Asigne el grupo de gerente en [[Ajustes › Usuarios]], abra un usuario, sección **Voice Input & Read Aloud**.",
                        fr: "Attribuez le groupe de responsables dans [[Paramètres › Utilisateurs]], ouvrez un utilisateur, section **Voice Input & Read Aloud**.",
                        ar: "امنح مجموعة المدير في [[الإعدادات › المستخدمون]]: افتح مستخدمًا، ثم انتقل إلى قسم **Voice Input & Read Aloud**.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "When the microphone does not work, short videos, and how to contact MINIGATE.", vi: "Khi micro không chạy, video ngắn, và cách liên hệ MINIGATE.", es: "Cuando el micrófono no funciona, vídeos cortos y cómo contactar con MINIGATE.", fr: "Que faire quand le microphone ne fonctionne pas, de courtes vidéos et comment contacter MINIGATE.", ar: "عندما لا يعمل الميكروفون، ومقاطع فيديو قصيرة، وكيفية الاتصال بـ MINIGATE." },
        sections: [
            {
                id: "mic", icon: "circle-help", title: { en: "The microphone does not work", vi: "Micro không chạy", es: "El micrófono no funciona", fr: "Le microphone ne fonctionne pas", ar: "الميكروفون لا يعمل" },
                blocks: [
                    { faq: {
                        en: [["A message says the microphone is blocked", "Click the lock icon left of the web address, allow the **Microphone**, then reload the page."],
                             ["A message says the page must be secure", "The browser only allows the microphone on pages that start with https://. Ask your administrator to open Odoo with an https:// address."],
                             ["A message says no microphone was found", "Plug in a headset or check that the computer's microphone is turned on in the system settings."],
                             ["A message says it needs an internet connection", "With the browser, speech is turned into text online. Check the internet, or ask your administrator to use the company speech server."],
                             ["Nothing happens when I press the microphone", "Click in a text box first, then press the microphone. Firefox cannot turn speech into text: use Chrome, Edge or Safari."]],
                        vi: [["Báo micro bị chặn", "Bấm biểu tượng ổ khoá bên trái địa chỉ trang, cho phép **Micro**, rồi tải lại trang."],
                             ["Báo trang phải an toàn", "Trình duyệt chỉ cho dùng micro trên trang bắt đầu bằng https://. Nhờ người quản trị mở Odoo bằng địa chỉ https://."],
                             ["Báo không tìm thấy micro", "Cắm tai nghe có micro, hoặc kiểm tra micro của máy đã bật trong phần cài đặt của máy."],
                             ["Báo cần có mạng internet", "Khi dùng trình duyệt, việc đổi giọng nói thành chữ làm qua mạng. Kiểm tra mạng, hoặc nhờ người quản trị bật máy giọng nói của công ty."],
                             ["Bấm micro mà không có gì xảy ra", "Bấm vào một ô chữ trước, rồi bấm micro. Firefox không đổi giọng nói thành chữ được: dùng Chrome, Edge hoặc Safari."]],
                        es: [["Un mensaje dice que el micrófono está bloqueado","Haga clic en el icono de candado a la izquierda de la dirección web, permita el **Micrófono** y luego recargue la página."],["Un mensaje dice que la página debe ser segura","El navegador solo permite el micrófono en páginas que empiezan por https://. Pida a su administrador que abra Odoo usando https:// en la dirección."],["Un mensaje dice que no se encontró ningún micrófono","Conecte unos auriculares o compruebe que el micrófono del equipo está activado en los ajustes del sistema."],["Un mensaje dice que necesita una conexión a internet","Con el navegador, la voz se convierte en texto en línea. Compruebe la conexión a internet o pida a su administrador que use el servidor de voz de la empresa."],["No pasa nada al pulsar el micrófono","Haga clic primero en un cuadro de texto y luego pulse el micrófono. Firefox no puede convertir la voz en texto: use Chrome, Edge o Safari."]],
                        fr: [["Un message indique que le microphone est bloqué","Cliquez sur l'icône en forme de cadenas à gauche de l'adresse web, autorisez le **Microphone**, puis rechargez la page."],["Un message indique que la page doit être sécurisée","Le navigateur n'autorise le microphone que sur les pages dont l'adresse commence par https://. Demandez à votre administrateur d'ouvrir Odoo avec une adresse « https:// »."],["Un message indique qu'aucun microphone n'a été trouvé","Branchez un casque ou vérifiez que le microphone de l'ordinateur est activé dans les paramètres système."],["Un message indique qu'une connexion internet est nécessaire","Avec le navigateur, la parole est convertie en texte en ligne. Vérifiez votre connexion internet, ou demandez à votre administrateur d'utiliser le serveur de reconnaissance vocale de l'entreprise."],["Rien ne se passe quand j'appuie sur le microphone","Cliquez d'abord dans un champ de texte, puis appuyez sur le microphone. Firefox ne peut pas transformer la parole en texte : utilisez Chrome, Edge ou Safari."]],
                        ar: [["تظهر رسالة تفيد بأن الميكروفون محظور","اضغط على أيقونة القفل يسار عنوان الموقع، واسمح بـ **الميكروفون**، ثم أعد تحميل الصفحة."],["تظهر رسالة تفيد بأن الصفحة يجب أن تكون آمنة","يسمح المتصفح بالميكروفون فقط في الصفحات التي تبدأ بـ https://. اطلب من المسؤول فتح Odoo بعنوان https:// ."],["تظهر رسالة تفيد بأنه لم يتم العثور على ميكروفون","وصّل سماعة رأس، أو تأكد من تشغيل ميكروفون الحاسوب في إعدادات النظام."],["تظهر رسالة تفيد بأنه يحتاج إلى اتصال بالإنترنت","مع المتصفح، يتم تحويل الكلام إلى نص عبر الإنترنت. تحقق من الاتصال بالإنترنت، أو اطلب من المسؤول استخدام خادم التعرف على الكلام الخاص بالشركة."],["لا يحدث شيء عندما أضغط على الميكروفون","انقر أولا في حقل النص، ثم اضغط على الميكروفون. لا يستطيع Firefox تحويل الكلام إلى نص: استخدم Chrome أو Edge أو Safari."]],
                    } },
                ],
            },
            {
                id: "faq", icon: "message-square", title: { en: "Other questions", vi: "Câu hỏi khác", es: "Otras preguntas", fr: "Autres questions", ar: "أسئلة أخرى" },
                blocks: [
                    { faq: {
                        en: [["The voice reads Vietnamese with a wrong accent", "The computer has no voice for that language. Use Microsoft Edge, or add the language voice in the computer's settings."],
                             ["Is what I say kept somewhere?", "The app keeps no sound. With the browser, the sound is sent to Google or Apple to be turned into text. With the company speech server, it stays inside the company."],
                             ["Does it work on a phone?", "Yes, in the Odoo web page on the phone's browser (Chrome on Android, Safari on iPhone)."],
                             ["Which languages?", "About 100 languages for speaking. Pick the language in the voice settings."]],
                        vi: [["Giọng đọc tiếng Việt sai giọng", "Máy chưa có giọng đọc của tiếng đó. Dùng Microsoft Edge, hoặc thêm giọng của tiếng đó trong phần cài đặt của máy."],
                             ["Lời tôi nói có bị lưu lại không?", "Ứng dụng không lưu âm thanh. Khi dùng trình duyệt, âm thanh được gửi cho Google hoặc Apple để đổi thành chữ. Khi dùng máy giọng nói của công ty, âm thanh ở lại trong công ty."],
                             ["Dùng trên điện thoại được không?", "Được, trong trang Odoo mở bằng trình duyệt của điện thoại (Chrome trên Android, Safari trên iPhone)."],
                             ["Nói được những tiếng nào?", "Khoảng 100 thứ tiếng. Chọn tiếng trong phần cài đặt giọng nói."]],
                        es: [["La voz lee el vietnamita con un acento incorrecto","El equipo no tiene voz para ese idioma. Use Microsoft Edge o añada la voz del idioma en los ajustes del equipo."],["¿Se guarda en algún sitio lo que digo?","La aplicación no guarda el sonido. Con el navegador, el sonido se envía a Google o Apple para convertirlo en texto. Con el servidor de voz de la empresa, se queda dentro de la empresa."],["¿Funciona en un teléfono?","Sí, en la página web de Odoo del navegador del teléfono (Chrome en Android, Safari en iPhone)."],["¿Qué idiomas?","Unos 100 idiomas para hablar. Elija el idioma en los ajustes de voz."]],
                        fr: [["La voix lit le vietnamien avec un mauvais accent","L'ordinateur n'a pas de voix pour cette langue. Utilisez Microsoft Edge, ou ajoutez la voix de la langue dans les paramètres de l'ordinateur."],["Ce que je dis est-il conservé quelque part ?","L'application ne conserve aucun son. Avec le navigateur, le son est envoyé à Google ou Apple pour être transformé en texte. Avec le serveur de reconnaissance vocale de l'entreprise, il reste dans l'entreprise."],["Cela fonctionne-t-il sur un téléphone ?","Oui, dans la page web d'Odoo sur le navigateur du téléphone (Chrome sur Android, Safari sur iPhone)."],["Quelles langues ?","Environ 100 langues pour la parole. Choisissez la langue dans les paramètres de la voix."]],
                        ar: [["يقرأ الصوت الفيتنامية بلفظ غير صحيح","لا يوجد لدى الكمبيوتر صوت لتلك اللغة. استخدم Microsoft Edge، أو أضف صوت اللغة من إعدادات الكمبيوتر."],["هل يُحفظ ما أقوله في مكان ما؟","لا يحفظ التطبيق أي صوت. مع المتصفح، يُرسل الصوت إلى Google أو Apple ليُحوَّل إلى نص. مع خادم التعرف على الكلام الخاص بالشركة، يبقى الصوت داخل الشركة."],["هل يعمل على الهاتف؟","نعم، من صفحة Odoo على متصفح الهاتف (Chrome على Android، أو Safari على iPhone)."],["أي اللغات؟","نحو 100 لغة للتحدث. اختر اللغة من إعدادات الصوت."]],
                    } },
                ],
            },
            {
                id: "videos", icon: "video", title: { en: "Short videos", vi: "Video ngắn", es: "Vídeos cortos", fr: "Courtes vidéos", ar: "مقاطع فيديو قصيرة" },
                blocks: [
                    { list: {
                        en: ["Introduction: speak instead of typing, listen instead of reading (30 seconds)",
                             "Install the app (1 minute)",
                             "Speak a customer call note (40 seconds)",
                             "Let Odoo read a long e-mail (35 seconds)",
                             "Language, voice and speed (30 seconds)",
                             "The microphone does not work: 4 things to check (45 seconds)"],
                        vi: ["Giới thiệu: nói thay gõ, nghe thay đọc (30 giây)",
                             "Cài ứng dụng (1 phút)",
                             "Nói ghi chú cuộc gọi khách (40 giây)",
                             "Để Odoo đọc một thư dài (35 giây)",
                             "Ngôn ngữ, giọng đọc, tốc độ (30 giây)",
                             "Micro không chạy: 4 việc cần xem (45 giây)"],
                        es: ["Introducción: hable en lugar de escribir, escuche en lugar de leer (30 segundos)","Instalar la aplicación (1 minuto)","Dictar una nota de una llamada con un cliente (40 segundos)","Haga que Odoo lea un correo electrónico largo (35 segundos)","Idioma, voz y velocidad (30 segundos)","El micrófono no funciona: 4 cosas que revisar (45 segundos)"],
                        fr: ["Introduction : parlez au lieu de taper, écoutez au lieu de lire (30 secondes)","Installer l'application (1 minute)","Dicter une note d'appel client (40 secondes)","Laisser Odoo lire un long e-mail (35 secondes)","Langue, voix et vitesse (30 secondes)","Le microphone ne fonctionne pas : 4 points à vérifier (45 secondes)"],
                        ar: ["مقدمة: تحدث بدلا من الكتابة، واستمع بدلا من القراءة (30 ث)","تثبيت التطبيق (1 دقيقة)","أملِ ملاحظة عن مكالمة مع عميل (40 ث)","اجعل Odoo يقرأ بريدا إلكترونيا طويلا (35 ث)","اللغة والصوت والسرعة (30 ث)","الميكروفون لا يعمل: 4 أشياء يجب التحقق منها (45 ث)"],
                    } },
                    { p: {
                        en: "Watch them on the MINIGATE YouTube channel or on the app page in the Odoo Apps store. All of them in one video (4 minutes): **youtu.be/SO6EGXoc9wY**.",
                        vi: "Xem trên kênh YouTube của MINIGATE hoặc trên trang của ứng dụng ở kho Odoo Apps. Tất cả trong một video (4 phút): **youtu.be/SO6EGXoc9wY**.",
                        es: "Véalos en el canal de YouTube de MINIGATE o en la página de la aplicación en la tienda de aplicaciones de Odoo. Todos en un solo vídeo (4 minutos): **youtu.be/SO6EGXoc9wY**.",
                        fr: "Regardez-les sur la chaîne YouTube de MINIGATE ou sur la page de l'application dans la boutique Apps d'Odoo. Toutes en une seule vidéo (4 minutes) : **youtu.be/SO6EGXoc9wY**.",
                        ar: "شاهدها على قناة MINIGATE على YouTube أو في صفحة التطبيق في متجر Odoo Apps. جميعها في فيديو واحد (4 دقائق): **youtu.be/SO6EGXoc9wY**.",
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contacte con MINIGATE", fr: "Contacter MINIGATE", ar: "اتصل بـ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin solucionarlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en 2 días laborables.", fr: "Toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème précisément : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s'est passé à la place, le message d'erreur exact (une capture d'écran aide) et votre version et édition d'Odoo. Nous n'avons pas accès à votre Odoo ; merci donc de ne pas envoyer de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت متعثرا؟ راسل **lienhe@minigate.com.vn** وصف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلا من ذلك، ورسالة الخطأ بالنص الكامل (تفيد لقطة الشاشة)، وإصدار Odoo ونوعه. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
