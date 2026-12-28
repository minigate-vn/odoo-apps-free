/** @odoo-module **/
// Concurrent Edit Guard — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Concurrent Edit Guard Guide", vi: "Hướng dẫn Chặn ghi đè khi hai người cùng sửa", es: "Guía de Concurrent Edit Guard", fr: "Guide de Concurrent Edit Guard", ar: "دليل Concurrent Edit Guard" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Concurrent Edit Guard", vi: "Cách dùng Chặn ghi đè khi hai người cùng sửa", es: "Cómo usar Concurrent Edit Guard", fr: "Comment utiliser Concurrent Edit Guard", ar: "كيفية استخدام Concurrent Edit Guard" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes: haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape avec des images — cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide**.",
        ar: "اختر فصلًا من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور — اضغط على صورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل**.",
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
        desc: { en: "Why the app was made and what it does.", vi: "Ứng dụng sinh ra để làm gì và làm những gì.", es: "Por qué se creó la aplicación y qué hace.", fr: "Pourquoi l'application a été créée et ce qu'elle fait.", ar: "لماذا صُمّم التطبيق وماذا يفعل." },
        sections: [
            {
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا صُمّم هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل" } },
                    { p: {
                        en: "Two colleagues open the same customer. One changes the phone number and saves. The other still sees the old phone number, changes the address and saves a minute later. The new phone number is **lost** and nobody is told.",
                        vi: "Hai đồng nghiệp cùng mở một khách hàng. Một người sửa số điện thoại rồi lưu. Người kia vẫn thấy số cũ, sửa địa chỉ và lưu sau đó một phút. Số điện thoại mới bị **mất** mà không ai được báo.",
                        es: "Dos compañeros abren el mismo cliente. Uno cambia el número de teléfono y guarda. El otro todavía ve el número antiguo, cambia la dirección y guarda un minuto después. El nuevo número de teléfono se **pierde** y nadie es avisado.",
                        fr: "Deux collègues ouvrent le même client. L'un modifie le numéro de téléphone et enregistre. L'autre voit toujours l'ancien numéro, modifie l'adresse et enregistre une minute plus tard. Le nouveau numéro de téléphone est **perdu** et personne n'en est informé.",
                        ar: "يفتح زميلان العميل نفسه. يغيّر أحدهما رقم الهاتف ويحفظ. ما زال الآخر يرى رقم الهاتف القديم، فيغيّر العنوان ويحفظ بعد دقيقة. **يضيع** رقم الهاتف الجديد، ولا يُبلَّغ أحد بذلك.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "When you press **Save**, the app checks whether somebody else saved the same form after you opened it. If so, **nothing is saved**, a message tells you who and when, and the other person's work stays safe. If not, saving works as always.",
                        vi: "Khi bạn bấm **Lưu**, ứng dụng kiểm tra xem có ai khác đã lưu cùng phiếu đó sau lúc bạn mở không. Nếu có, **không lưu gì**, một thông báo cho biết ai và lúc nào, công sức của người kia vẫn còn nguyên. Nếu không, việc lưu diễn ra như bình thường.",
                        es: "Cuando pulsa **Guardar**, la aplicación comprueba si otra persona guardó el mismo formulario después de que usted lo abriera. Si es así, **no se guarda nada**, un mensaje le indica quién y cuándo, y el trabajo de la otra persona queda a salvo. Si no, guardar funciona como siempre.",
                        fr: "Quand vous appuyez sur **Enregistrer**, l'application vérifie si quelqu'un d'autre a enregistré le même formulaire après que vous l'avez ouvert. Si c'est le cas, **rien n'est enregistré**, un message indique qui et quand, et le travail de l'autre personne reste en sécurité. Sinon, l'enregistrement fonctionne comme d'habitude.",
                        ar: "عند الضغط على **حفظ**، يتحقق التطبيق مما إذا كان شخص آخر قد حفظ النموذج نفسه بعد أن فتحته. إذا حدث ذلك، فلن **يُحفظ شيء**، وتظهر رسالة تخبرك بمن حفظ ومتى، ويبقى عمل الشخص الآخر محفوظًا. وإذا لم يحدث ذلك، يعمل الحفظ كالمعتاد.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "Pour qui", ar: "لمن هذا التطبيق" } },
                    { list: {
                        en: ["Teams where several people edit the same customers, orders or products.",
                             "Companies that lost data to «last save wins» and want it to stop.",
                             "Any company using Odoo 17, 18, 19 or 20, Community or Enterprise."],
                        vi: ["Nhóm có nhiều người cùng sửa một khách hàng, đơn hàng, sản phẩm.",
                             "Công ty từng mất dữ liệu vì «ai lưu sau thì đè lên» và muốn chấm dứt.",
                             "Mọi công ty dùng Odoo 17, 18, 19 hoặc 20, bản Community hay Enterprise."],
                        es: ["Equipos en los que varias personas editan los mismos clientes, pedidos o productos.","Empresas que perdieron datos con «gana el último que guarda» y quieren que eso deje de pasar.","Cualquier empresa que use Odoo 17, 18, 19 o 20, Community o Enterprise."],
                        fr: ["Équipes où plusieurs personnes modifient les mêmes clients, commandes ou produits.","Entreprises qui ont perdu des données avec « le dernier enregistrement l'emporte » et veulent que cela cesse.","Toute entreprise utilisant Odoo 17, 18, 19 ou 20, Community ou Enterprise."],
                        ar: ["فرق يعمل فيها عدة أشخاص على تعديل العملاء أو الطلبات أو المنتجات نفسها.","شركات خسرت بيانات بسبب مبدأ «آخر حفظ هو الفائز» وتريد وقف ذلك.","أي شركة تستخدم Odoo 17 أو 18 أو 19 أو 20، سواء Community أو Enterprise."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not merge two sets of changes, and it does not lock the form while somebody edits. It only stops the second save and tells you.",
                        vi: "Những gì ứng dụng **không** làm: không tự gộp hai phần sửa, và không khoá phiếu khi có người đang sửa. Ứng dụng chỉ chặn lần lưu thứ hai và báo cho bạn.",
                        es: "Lo que la aplicación **no** hace: no combina dos conjuntos de cambios y no bloquea el formulario mientras alguien lo edita. Solo impide el segundo guardado y se lo indica.",
                        fr: "Ce que l'application ne fait **pas** : elle ne fusionne pas deux séries de modifications, et elle ne verrouille pas le formulaire pendant qu'une personne le modifie. Elle empêche seulement le second enregistrement et vous en informe.",
                        ar: "ما **ليس** من وظائف التطبيق: فهو لا يدمج مجموعتين من التغييرات، ولا يقفل النموذج أثناء قيام أحد بالتعديل. إنه يوقف الحفظ الثاني فقط ويخبرك بذلك.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "daily", icon: "users", roles: ["user"],
        title: { en: "What staff see", vi: "Nhân viên thấy gì", es: "Lo que ve el personal", fr: "Ce que voient les collaborateurs", ar: "ما يراه الموظفون" },
        desc: { en: "The message you get and what to do next.", vi: "Thông báo hiện ra và việc cần làm tiếp.", es: "El mensaje que recibe y qué hacer después.", fr: "Le message que vous recevez et la marche à suivre.", ar: "الرسالة التي تظهر لك وما عليك فعله بعدها." },
        sections: [
            {
                id: "blocked", icon: "triangle-alert", title: { en: "When saving is stopped", vi: "Khi việc lưu bị chặn", es: "Cuándo se detiene el guardado", fr: "Quand l'enregistrement est bloqué", ar: "متى يتوقف الحفظ" },
                tasks: [
                    {
                        id: "msg", title: { en: "Read the message and save again", vi: "Đọc thông báo và lưu lại", es: "Lea el mensaje y guarde de nuevo", fr: "Lisez le message, puis enregistrez de nouveau", ar: "اقرأ الرسالة ثم احفظ مرة أخرى" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "A message appears", vi: "Thông báo hiện ra", es: "Aparece un mensaje", fr: "Un message s'affiche", ar: "تظهر رسالة" },
                                t: {
                                    en: "You press **Save** and a window opens ((1)). It names the colleague who changed the form and the time. **Nothing of yours was saved** and their changes are safe.",
                                    vi: "Bạn bấm **Lưu** và một cửa sổ hiện ra ((1)). Cửa sổ cho biết đồng nghiệp nào đã sửa phiếu và vào lúc nào. **Chưa lưu gì của bạn** và thay đổi của người đó vẫn còn nguyên.",
                                    es: "Pulsa **Guardar** y se abre una ventana ((1)). En ella se indica qué compañero cambió el formulario y a qué hora. **Sus cambios no se han guardado** y los cambios de su compañero están a salvo.",
                                    fr: "Vous appuyez sur **Enregistrer** et une fenêtre s'ouvre ((1)). Elle indique le collègue qui a modifié le formulaire et l'heure. **Rien de ce que vous avez saisi n'a été enregistré**, et les modifications de votre collègue sont conservées.",
                                    ar: "تضغط على **حفظ** فتُفتح نافذة ((1)). تذكر اسم الزميل الذي غيّر النموذج والوقت. **لم يُحفظ أي شيء من تغييراتك** وتغييرات زميلك محفوظة.",
                                },
                                img: "conflict",
                                legend: [
                                    { en: "Who changed the form, and when. Nothing was saved.", vi: "Ai đã sửa phiếu và lúc nào. Chưa lưu gì.", es: "Quién cambió el formulario y cuándo. No se ha guardado nada.", fr: "Qui a modifié le formulaire, et quand. Rien n'a été enregistré.", ar: "من غيّر النموذج، ومتى. لم يُحفظ شيء." },
                                ],
                            } },
                            { step: {
                                title: { en: "Keep what you typed", vi: "Giữ lại phần bạn đã gõ", es: "Conserve lo que escribió", fr: "Conservez ce que vous avez saisi", ar: "احتفظ بما كتبته" },
                                t: {
                                    en: "Close the window. The text you typed is still on the screen ((1)): **copy it** before anything else.",
                                    vi: "Đóng cửa sổ. Chữ bạn vừa gõ vẫn còn trên màn hình ((1)): hãy **sao chép** trước khi làm gì khác.",
                                    es: "Cierre la ventana. El texto que escribió sigue en la pantalla ((1)): **cópielo** antes de hacer cualquier otra cosa.",
                                    fr: "Fermez la fenêtre. Le texte que vous avez saisi est toujours à l'écran ((1)) : **copiez-le** avant toute autre action.",
                                    ar: "أغلق النافذة. النص الذي كتبته ما زال على الشاشة ((1)): **انسخه** قبل أي شيء آخر.",
                                },
                                img: "kept",
                                legend: [
                                    { en: "What you typed is still here — copy it", vi: "Phần bạn đã gõ vẫn còn đây — hãy sao chép", es: "Lo que escribió sigue aquí: cópielo", fr: "Ce que vous avez saisi est toujours là : copiez-le", ar: "ما كتبته ما زال موجودا، انسخه" },
                                ],
                            } },
                            { step: {
                                title: { en: "Reload, paste and save", vi: "Tải lại, dán và lưu", es: "Recargue, pegue y guarde", fr: "Rechargez, collez et enregistrez", ar: "أعد التحميل، ثم الصق واحفظ" },
                                t: {
                                    en: "Reload the page (F5). You now see your colleague's changes. Type yours again ((1)) and press **Save**.",
                                    vi: "Tải lại trang (F5). Bạn sẽ thấy thay đổi của đồng nghiệp. Gõ lại phần của bạn ((1)) rồi bấm **Lưu**.",
                                    es: "Recargue la página (F5). Ahora verá los cambios de su compañero. Vuelva a escribir los suyos ((1)) y pulse **Guardar**.",
                                    fr: "Rechargez la page (F5). Vous voyez maintenant les modifications de votre collègue. Saisissez de nouveau les vôtres ((1)) et appuyez sur **Enregistrer**.",
                                    ar: "أعد تحميل الصفحة (F5). سترى الآن تغييرات زميلك. اكتب تغييراتك مرة أخرى ((1)) واضغط على **حفظ**.",
                                },
                                img: "saved",
                                legend: [
                                    { en: "Your change is saved next to your colleague's", vi: "Thay đổi của bạn được lưu cùng với thay đổi của đồng nghiệp", es: "Su cambio se guarda junto al de su compañero", fr: "Votre modification est enregistrée à côté de celle de votre collègue", ar: "تم حفظ تغييرك بجانب تغييرات زميلك" },
                                ],
                            } },
                            { tip: {
                                en: "Not sure which of you is right? Call your colleague before saving — the message shows who it was.",
                                vi: "Chưa chắc ai đúng? Gọi đồng nghiệp trước khi lưu — thông báo cho biết đó là ai.",
                                es: "¿No está seguro de cuál de los dos tiene razón? Llame a su compañero antes de guardar: el mensaje indica quién fue.",
                                fr: "Vous ne savez pas lequel de vous deux a raison ? Appelez votre collègue avant d'enregistrer — le message indique qui c'était.",
                                ar: "لست متأكدًا أيّكما على صواب؟ اتصل بزميلك قبل الحفظ، فالرسالة تُظهر من هو.",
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
        desc: { en: "Switch it off, or skip some kinds of forms.", vi: "Tắt đi, hoặc bỏ qua một số loại phiếu.", es: "Desactívela o excluya algunos tipos de formularios.", fr: "Désactivez-la, ou ignorez certains types de formulaires.", ar: "أوقفه، أو تجاهل بعض أنواع النماذج." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Concurrent Edit Guard** and press **Activate**. It works at once on every form of every app. Nothing to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Chặn ghi đè** rồi bấm **Kích hoạt**. Ứng dụng chạy ngay trên mọi phiếu của mọi phân hệ. Không cần cài đặt gì thêm.",
                        es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Concurrent Edit Guard** y pulse **Activar**. Funciona de inmediato en todos los formularios de todas las aplicaciones. No hay que configurar nada.",
                        fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Concurrent Edit Guard** et appuyez sur **Activer**. Elle fonctionne immédiatement sur tous les formulaires de toutes les applications. Rien à configurer.",
                        ar: "افتح [[التطبيقات]]، واحذف فلتر **التطبيقات**، وابحث عن **Concurrent Edit Guard** واضغط **تفعيل**. يعمل التطبيق فورا على كل نموذج في كل تطبيق. لا يحتاج إلى أي إعداد.",
                    } },
                ],
            },
            {
                id: "settings", icon: "sliders-horizontal", title: { en: "Switch off or skip forms", vi: "Tắt hoặc bỏ qua phiếu", es: "Desactivar u omitir formularios", fr: "Désactiver ou ignorer des formulaires", ar: "إيقاف التطبيق أو تجاهل بعض النماذج" },
                tasks: [
                    {
                        id: "opts", title: { en: "Open the settings", vi: "Mở cài đặt", es: "Abrir los ajustes", fr: "Ouvrir les paramètres", ar: "افتح الإعدادات" }, roles: ["admin"],
                        blocks: [
                            { step: {
                                title: { en: "Find the two options", vi: "Tìm hai lựa chọn", es: "Buscar las dos opciones", fr: "Trouver les deux options", ar: "ابحث عن الخيارين" },
                                t: {
                                    en: "Open [[Settings]] and scroll to **Concurrent Edit Guard**. Untick **Warn before overwriting** ((1)) to switch the app off for everybody. In **Skip these models** ((2)) type the technical names of the forms to leave alone, separated by commas.",
                                    vi: "Mở [[Cài đặt]] và kéo tới **Chặn ghi đè khi hai người cùng sửa**. Bỏ tick **Cảnh báo trước khi ghi đè** ((1)) để tắt ứng dụng cho mọi người. Ở **Bỏ qua các loại phiếu này** ((2)) gõ tên kỹ thuật của các loại phiếu cần bỏ qua, cách nhau bằng dấu phẩy.",
                                    es: "Abra [[Ajustes]] y desplácese hasta **Concurrent Edit Guard**. Desmarque **Avisar antes de sobrescribir** ((1)) para desactivar la aplicación para todos. En **Omitir estos modelos** ((2)) escriba los nombres técnicos de los formularios que no deben revisarse, separados por comas.",
                                    fr: "Ouvrez [[Paramètres]] et faites défiler jusqu'à **Concurrent Edit Guard**. Décochez **Avertir avant d'écraser** ((1)) pour désactiver l'application pour tout le monde. Dans **Ignorer ces modèles** ((2)), saisissez les noms techniques des formulaires à laisser de côté, séparés par des virgules.",
                                    ar: "افتح [[الإعدادات]] وانتقل إلى **Concurrent Edit Guard**. ألغِ تحديد **التحذير قبل الكتابة فوق البيانات** ((1)) لإيقاف التطبيق عند الجميع. في **تجاهل هذه النماذج** ((2)) اكتب الأسماء التقنية للنماذج التي تريد تركها، مفصولة بفواصل.",
                                },
                                img: "settings",
                                legend: [
                                    { en: "**Warn before overwriting**", vi: "**Cảnh báo trước khi ghi đè**", es: "**Avisar antes de sobrescribir**", fr: "**Avertir avant d'écraser**", ar: "**التحذير قبل الكتابة فوق البيانات**" },
                                    { en: "**Skip these models**, for example `sale.order,res.partner`", vi: "**Bỏ qua các loại phiếu này**, ví dụ `sale.order,res.partner`", es: "**Omitir estos modelos**, por ejemplo `sale.order,res.partner`", fr: "**Ignorer ces modèles**, par exemple `sale.order,res.partner`", ar: "**تجاهل هذه النماذج**، على سبيل المثال `sale.order,res.partner`" },
                                ],
                            } },
                            { ok: {
                                en: "Press **Save** in Settings. The change is immediate, nobody needs to reload.",
                                vi: "Bấm **Lưu** trong Cài đặt. Có hiệu lực ngay, không ai phải tải lại trang.",
                                es: "Pulse **Guardar** en Ajustes. El cambio es inmediato y nadie necesita recargar la página.",
                                fr: "Appuyez sur **Enregistrer** dans les Paramètres. Le changement est immédiat, personne n'a besoin de recharger la page.",
                                ar: "اضغط **حفظ** في الإعدادات. يتم التغيير فورا، ولا يحتاج أحد إلى إعادة التحميل.",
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
                        ar: "في [[الإعدادات]]، افتح القائمة **المستخدمون والشركات** واختر **الدليل**.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo ponerse en contacto con MINIGATE.", fr: "Questions fréquentes et moyens de contacter MINIGATE.", ar: "أسئلة شائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["I got the message but nobody else was editing", "Someone or something saved the form after you opened it, for example an automatic action or an import. Reload the page and try again."],
                             ["Does it work if I open the same form in two tabs?", "No. Your own saves are never blocked, only saves that follow somebody else's."],
                             ["Does it slow Odoo down?", "No. It adds one small check when you press Save."],
                             ["Does it change my data?", "No. It adds no table and no box. Uninstalling the app removes the check."],
                             ["Does it need internet?", "No. Everything runs on your own Odoo."]],
                        vi: [["Tôi nhận thông báo mà không ai đang sửa", "Có người hoặc có việc tự động đã lưu phiếu sau lúc bạn mở, ví dụ một thao tác tự động hay nhập dữ liệu. Tải lại trang rồi thử lại."],
                             ["Mở cùng một phiếu ở hai thẻ trình duyệt thì sao?", "Ứng dụng không chặn. Lần lưu của chính bạn không bao giờ bị chặn, chỉ chặn khi sau lần lưu của người khác."],
                             ["Có làm Odoo chậm đi không?", "Không. Chỉ thêm một lần kiểm tra nhỏ khi bấm Lưu."],
                             ["Ứng dụng có sửa dữ liệu không?", "Không. Không thêm bảng, không thêm ô. Gỡ ứng dụng là hết kiểm tra."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn."]],
                        es: [["Recibí el mensaje pero nadie más estaba editando","Alguien o algo guardó el formulario después de que lo abriera, por ejemplo una acción automática o una importación. Recargue la página e inténtelo de nuevo."],["¿Funciona si abro el mismo formulario en dos pestañas?","No. Sus propios guardados nunca se bloquean, solo los que siguen a los de otra persona."],["¿Ralentiza Odoo?","No. Añade una pequeña comprobación cuando pulsa Guardar."],["¿Cambia mis datos?","No. No añade ninguna tabla ni ningún cuadro. Al desinstalar la aplicación, se elimina la comprobación."],["¿Necesita internet?","No. Todo funciona en su propio Odoo."]],
                        fr: [["J'ai reçu le message mais personne d'autre ne modifiait le formulaire","Quelqu'un ou un processus a enregistré le formulaire après son ouverture, par exemple une action automatique ou un import. Rechargez la page et réessayez."],["Est-ce que cela fonctionne si j’ouvre le même formulaire dans deux onglets ?","Non. Vos propres enregistrements ne sont jamais bloqués, seuls ceux qui suivent un enregistrement d’une autre personne le sont."],["Est-ce que cela ralentit Odoo ?","Non. Cela ajoute une petite vérification lorsque vous appuyez sur Enregistrer."],["Est-ce que cela modifie mes données ?","Non. Cela n’ajoute ni table ni case. La désinstallation de l’application supprime la vérification."],["Est-ce que cela nécessite une connexion internet ?","Non. Tout fonctionne sur votre propre Odoo."]],
                        ar: [["وصلتني الرسالة لكن لم يكن أحد يعدل","قام شخص أو أمر ما بحفظ النموذج بعد أن فتحته، مثل إجراء تلقائي أو استيراد. أعد تحميل الصفحة وحاول مرة أخرى."],["هل يعمل الأمر إذا فتحت النموذج نفسه في علامتي تبويب؟","لا. لا يُمنع حفظك لبياناتك أبدًا، بل يُمنع فقط الحفظ الذي يتبع تعديلًا قام به شخص آخر."],["هل يُبطئ Odoo؟","لا. يضيف فحصًا صغيرًا واحدًا عند الضغط على حفظ."],["هل يغيّر بياناتي؟","لا. لا يضيف أي جدول ولا أي مربع. إلغاء تثبيت التطبيق يزيل الفحص."],["هل يحتاج إلى إنترنت؟","لا. كل شيء يعمل على Odoo الخاص بك."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contacte con MINIGATE", fr: "Contacter MINIGATE", ar: "اتصل بـ MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin solucionarlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menús y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en un plazo de 2 días laborables.", fr: "Vous avez toujours un problème ? Écrivez à **lienhe@minigate.com.vn** et décrivez le problème précisément : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s’est passé à la place, le message d’erreur exact (une capture d’écran aide) et votre version et édition d’Odoo. Nous n’avons pas accès à votre Odoo, donc n’envoyez pas de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت عالقًا؟ اكتب إلى **lienhe@minigate.com.vn** وصف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلًا منه، ونص رسالة الخطأ بالضبط (تفيد لقطة الشاشة)، وإصدار Odoo ونسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
