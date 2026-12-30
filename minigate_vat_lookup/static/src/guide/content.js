/** @odoo-module **/
// Tax Code Lookup — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Tax Code Lookup Guide", vi: "Hướng dẫn Tra mã số thuế", es: "Guía de Tax Code Lookup", fr: "Guide de Tax Code Lookup", ar: "دليل Tax Code Lookup" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: tax code, duplicate, branch…", vi: "Tìm: mã số thuế, trùng, chi nhánh…" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Tax Code Lookup", vi: "Cách dùng Tra mã số thuế", es: "Cómo usar Tax Code Lookup", fr: "Comment utiliser Tax Code Lookup", ar: "كيفية استخدام Tax Code Lookup" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from **Contacts › Tax Code Guide**.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Anh chị mở lại hướng dẫn này bất cứ lúc nào ở **Liên hệ › Hướng dẫn tra MST**.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes; haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde **Contactos › Guía de códigos fiscales**.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape, avec des images : cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis **Contacts › Guide du code fiscal**.",
        ar: "اختر فصلاً من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور — انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من **جهات الاتصال › دليل رمز الضريبة**.",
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
    // ------------------------------------------------------------------ 1
    {
        id: "start", icon: "flag", roles: ["all"],
        title: { en: "Getting started", vi: "Bắt đầu", es: "Primeros pasos", fr: "Pour commencer", ar: "البداية" },
        desc: { en: "Why the app was made and where to find it.", vi: "Ứng dụng sinh ra để làm gì và nằm ở đâu.", es: "Por qué se creó la aplicación y dónde encontrarla.", fr: "Pourquoi l'application a été créée et où la trouver.", ar: "لماذا صُنع التطبيق وأين تجده." },
        sections: [
            {
                // Nguyên tắc mục 0 — cùng nội dung với du_an/321_ba_module_chuan_moi/tra_mst/GIOI_THIEU.md, trang Odoo Apps, video MST-0
                id: "why", icon: "info", title: { en: "Why this app was made", vi: "Ứng dụng sinh ra để làm gì", es: "Por qué se creó esta aplicación", fr: "Pourquoi cette application a été créée", ar: "لماذا صُنع هذا التطبيق" },
                blocks: [
                    { h: { en: "Before", vi: "Trước đây", es: "Antes", fr: "Avant", ar: "قبل التطبيق" } },
                    { p: {
                        en: "When a new customer comes in, staff open the tax authority or company register website, copy the company name, copy the address, pick the province and paste it all into Odoo. Typing by hand often gets a letter or an accent wrong. When two people enter the same customer, you end up with two cards, and quotes and invoices are split between them.",
                        vi: "Có khách mới, nhân viên phải mở trang tra cứu của cơ quan thuế hay cơ quan đăng ký doanh nghiệp, chép tên công ty, chép địa chỉ, chọn tỉnh rồi dán vào Odoo. Gõ tay thì hay sai một chữ, sai dấu. Hai người cùng nhập một khách là thành hai thẻ, báo giá và hoá đơn nằm lẫn hai nơi.",
                        es: "Cuando llega un cliente nuevo, el personal abre el sitio web de la autoridad fiscal o del registro mercantil, copia el nombre de la empresa, copia la dirección, elige la provincia y lo pega todo en Odoo. Escribir a mano suele provocar errores en una letra o en un acento. Cuando dos personas registran al mismo cliente, terminan con dos fichas, y los presupuestos y las facturas quedan repartidos entre ambas.",
                        fr: "Quand un nouveau client se présente, le personnel ouvre le site de l'administration fiscale ou du registre des entreprises, copie le nom de l'entreprise, copie l'adresse, choisit la province et colle le tout dans Odoo. Saisir à la main provoque souvent une erreur de lettre ou d'accent. Quand deux personnes saisissent le même client, il y a deux fiches, et les devis et factures sont répartis entre elles.",
                        ar: "عند وصول عميل جديد، يفتح الموظفون موقع هيئة الضرائب أو سجل الشركات، وينسخون اسم الشركة، وينسخون العنوان، ويختارون المحافظة، ثم يلصقون كل ذلك في Odoo. الكتابة يدوياً كثيراً ما تُخطئ في حرف أو في همزة. وعندما يُدخل شخصان العميل نفسه، ينتهي الأمر ببطاقتين، وتتوزع عروض الأسعار والفواتير بينهما.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { p: {
                        en: "Type the tax code on the contact card: Odoo asks the register of that country (for Vietnam, the private service Casso) and fills in the registered name, address and status. If the tax code already exists, Odoo tells you at once and does not let you save a second card. If the email or phone number is already on another card, Odoo warns you.",
                        vi: "Gõ mã số thuế vào thẻ liên hệ: Odoo hỏi nơi đăng ký của nước đó (với Việt Nam là dịch vụ tư nhân Casso) rồi tự điền tên đã đăng ký, địa chỉ và tình trạng. Mã số thuế đã có thì Odoo báo ngay và không cho lưu thẻ thứ hai. Email hoặc số điện thoại đã có ở thẻ khác thì Odoo nhắc.",
                        es: "Escriba el código fiscal en la ficha del contacto: Odoo consulta el registro de ese país (para Vietnam, el servicio privado Casso) y completa el nombre registrado, la dirección y el estado. Si el código fiscal ya existe, Odoo se lo indica de inmediato y no le deja guardar una segunda ficha. Si el correo electrónico o el número de teléfono ya está en otra ficha, Odoo le avisa.",
                        fr: "Saisissez le code fiscal sur la fiche du contact : Odoo interroge le registre de ce pays (pour le Vietnam, le service privé Casso) et remplit le nom enregistré, l'adresse et le statut. Si le code fiscal existe déjà, Odoo vous le signale immédiatement et ne vous laisse pas enregistrer une seconde fiche. Si l'e-mail ou le numéro de téléphone figure déjà sur une autre fiche, Odoo vous en avertit.",
                        ar: "اكتب رمز الضريبة في بطاقة جهة الاتصال: يسأل Odoo السجل الرسمي لذلك البلد (لفيتنام، الخدمة الخاصة Casso) ويملأ الاسم المسجل والعنوان والحالة. إذا كان رمز الضريبة موجوداً من قبل، يخبرك Odoo فوراً ولا يسمح لك بحفظ بطاقة ثانية. وإذا كان البريد الإلكتروني أو رقم الهاتف موجوداً في بطاقة أخرى، يحذرك Odoo.",
                    } },
                    { ok: { en: "Less typing, fewer mistakes, one card per customer.", vi: "Ít gõ tay hơn, ít sai hơn, mỗi khách chỉ một thẻ.", es: "Menos escritura, menos errores, una ficha por cliente.", fr: "Moins de saisie, moins d'erreurs, une seule fiche par client.", ar: "كتابة أقل، أخطاء أقل، بطاقة واحدة لكل عميل." } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "Public visé", ar: "لمن هو موجه" } },
                    { list: {
                        en: ["Sales, accounting and customer service staff who add companies (customers or suppliers).",
                             "Companies with customers or suppliers in Vietnam, the European Union, the United Kingdom, Norway, Switzerland, Taiwan, Japan or Australia."],
                        vi: ["Nhân viên bán hàng, kế toán, chăm sóc khách hàng — ai thêm công ty (khách hàng hay nhà cung cấp).",
                             "Công ty có khách hàng hay nhà cung cấp ở Việt Nam, Liên minh châu Âu, Anh, Na Uy, Thuỵ Sĩ, Đài Loan, Nhật Bản hoặc Úc."],
                        es: ["Personal de ventas, contabilidad y atención al cliente que añade empresas (clientes o proveedores).","Empresas con clientes o proveedores en Vietnam, la Unión Europea, el Reino Unido, Noruega, Suiza, Taiwán, Japón o Australia."],
                        fr: ["Les équipes commerciales, comptables et du service client qui ajoutent des entreprises (clients ou fournisseurs).","Entreprises ayant des clients ou fournisseurs au Vietnam, dans l'Union européenne, au Royaume-Uni, en Norvège, en Suisse, à Taïwan, au Japon ou en Australie."],
                        ar: ["موظفو المبيعات والمحاسبة وخدمة العملاء الذين يضيفون الشركات (العملاء أو الموردين).","الشركات التي لها عملاء أو موردون في فيتنام، والاتحاد الأوروبي، والمملكة المتحدة، والنرويج، وسويسرا، وتايوان، واليابان، أو أستراليا."],
                    } },
                    { warn: {
                        en: "What the app does **not** do: it does not file tax returns or check e-invoices, and it does not check personal tax codes. Countries not in the list: duplicate check only. The details come from the registers (for Vietnam, the private service Casso), so it needs internet. If a register is down, you can still type by hand as before.",
                        vi: "Những gì ứng dụng **không** làm: không nộp tờ khai, không kiểm tra hoá đơn điện tử, không tra mã số thuế cá nhân. Nước không có trong danh sách: chỉ chặn trùng. Thông tin lấy từ nơi đăng ký (với Việt Nam là dịch vụ tư nhân Casso) nên cần có mạng. Nơi đó ngừng thì anh chị vẫn gõ tay được như cũ.",
                        es: "Lo que la aplicación **no** hace: no presenta declaraciones de impuestos ni comprueba facturas electrónicas, y no comprueba códigos fiscales personales. Países que no aparecen en la lista: solo comprobación de duplicados. Los datos proceden de los registros (para Vietnam, el servicio privado Casso), por lo que necesita internet. Si un registro no está disponible, puede seguir escribiendo a mano como antes.",
                        fr: "Ce que l'app **ne fait pas** : elle ne dépose pas de déclarations fiscales ni ne contrôle les factures électroniques, et elle ne vérifie pas les codes fiscaux des particuliers. Pays absents de la liste : vérification des doublons uniquement. Les détails proviennent des registres (pour le Vietnam, du service privé Casso), donc une connexion internet est nécessaire. Si un registre est indisponible, vous pouvez toujours saisir les informations à la main, comme avant.",
                        ar: "ما **ليس** من مهام التطبيق: تقديم الإقرارات الضريبية أو فحص الفواتير الإلكترونية، ولا فحص رموز الضرائب الشخصية. الدول غير الموجودة في القائمة: فحص التكرار فقط. تأتي التفاصيل من السجلات (لفيتنام، من خدمة خاصة اسمها Casso)، لذلك يحتاج التطبيق إلى الإنترنت. إذا كان أحد السجلات غير متاح، يمكنك كتابة البيانات يدويًا كما في السابق.",
                    } },
                ],
            },
            {
                id: "where", icon: "map-pin", title: { en: "Where to find it", vi: "Nằm ở đâu", es: "Dónde encontrarlo", fr: "Où le trouver", ar: "أين تجده" },
                blocks: [
                    { p: {
                        en: "Nothing new to learn: the app works inside the contact card you already use.",
                        vi: "Không có màn hình mới phải học: ứng dụng chạy ngay trong thẻ liên hệ anh chị vẫn dùng.",
                        es: "No hay nada nuevo que aprender: la aplicación funciona dentro de la ficha de contacto que ya usa.",
                        fr: "Rien de nouveau à apprendre : l'app fonctionne dans la fiche de contact que vous utilisez déjà.",
                        ar: "لا يوجد شيء جديد تتعلمه: التطبيق يعمل داخل بطاقة جهة الاتصال التي تستخدمها بالفعل.",
                    } },
                    { img: "where", legend: [
                        { en: "The **Tax ID** box: type the tax code here", vi: "Ô **Mã số thuế**: gõ mã số thuế vào đây", es: "El cuadro **NIF**: escriba aquí el código fiscal", fr: "Le champ **N° TVA** : saisissez le code fiscal ici", ar: "حقل **معرف الضريبة**: اكتب رمز الضريبة هنا" },
                        { en: "This guide: **Contacts › Tax Code Guide**", vi: "Hướng dẫn này: **Liên hệ › Hướng dẫn tra MST**", es: "Esta guía: **Contactos › Guía de códigos fiscales**", fr: "Ce guide : **Contacts › Guide Tax Code**", ar: "هذا الدليل: **جهات الاتصال › دليل رمز الضريبة**" },
                    ] },
                    { tip: {
                        en: "The same box is on customers and suppliers opened from Sales, Purchase or Invoicing.",
                        vi: "Ô này cũng có ở khách hàng, nhà cung cấp mở từ Bán hàng, Mua hàng hay Hoá đơn.",
                        es: "El mismo cuadro está en los clientes y proveedores abiertos desde Ventas, Compras o Facturación.",
                        fr: "Le même champ se trouve sur les clients et fournisseurs ouverts depuis Ventes, Achats ou Facturation.",
                        ar: "الحقل نفسه موجود لدى العملاء والموردين الذين تفتحهم من المبيعات أو المشتريات أو الفوترة.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------ 2
    {
        id: "daily", icon: "sun", roles: ["user"],
        title: { en: "Every day", vi: "Dùng hằng ngày", es: "Cada día", fr: "Au quotidien", ar: "كل يوم" },
        desc: { en: "Add a company from its tax code, and what to do when Odoo says it already exists.", vi: "Thêm công ty bằng mã số thuế, và làm gì khi Odoo báo đã có.", es: "Cómo añadir una empresa a partir de su código fiscal y qué hacer cuando Odoo indica que ya existe.", fr: "Ajouter une entreprise à partir de son code fiscal, et que faire quand Odoo indique qu'elle existe déjà.", ar: "إضافة شركة من رمز الضريبة الخاص بها، وما تفعله عندما يخبرك Odoo بأنها موجودة بالفعل." },
        sections: [
            {
                id: "add", icon: "building-2", title: { en: "Add a company", vi: "Thêm một công ty", es: "Añadir una empresa", fr: "Ajouter une entreprise", ar: "إضافة شركة" },
                tasks: [
                    {
                        id: "new", title: { en: "Add a company from its tax code", vi: "Thêm công ty bằng mã số thuế", es: "Añadir una empresa a partir de su código fiscal", fr: "Ajouter une entreprise à partir de son code fiscal", ar: "إضافة شركة من رمز الضريبة" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Open a new contact", vi: "Mở một liên hệ mới", es: "Abrir un contacto nuevo", fr: "Ouvrir un nouveau contact", ar: "فتح جهة اتصال جديدة" },
                                t: { en: "Open **Contacts** and click **New** ((1)).", vi: "Mở **Liên hệ** rồi bấm **Mới** ((1)).", es: "Abra **Contactos** y haga clic en **Nuevo** ((1)).", fr: "Ouvrez **Contacts** et cliquez sur **Nouveau** ((1)).", ar: "افتح **جهات الاتصال** واضغط على **جديد** ((1))." },
                                img: "new_open",
                                legend: [{ en: "**New**", vi: "**Mới**", es: "**Nuevo**", fr: "**Nouveau**", ar: "**جديد**" }],
                            } },
                            { step: {
                                title: { en: "Type the tax code", vi: "Gõ mã số thuế", es: "Escriba el código fiscal", fr: "Saisir le code fiscal", ar: "اكتب رمز الضريبة" },
                                t: { en: "Type the 10 digits in **Tax ID** ((1)) and move to the next box. Usually within a few seconds, Odoo fills in the name ((2)), the address and province ((3)) and the taxpayer status ((4)).",
                                     vi: "Gõ 10 số vào ô **Mã số thuế** ((1)) rồi sang ô khác. Thường chỉ vài giây là Odoo tự điền tên ((2)), địa chỉ và tỉnh/thành ((3)), tình trạng người nộp thuế ((4)).", es: "Escriba los 10 dígitos en **NIF** ((1)) y pase al siguiente campo. Normalmente, en pocos segundos, Odoo rellena el nombre ((2)), la dirección y la provincia ((3)) y la situación del contribuyente ((4)).", fr: "Saisissez les 10 chiffres dans **N° TVA** ((1)) et passez au champ suivant. En général, en quelques secondes, Odoo complète le nom ((2)), l'adresse et la province ((3)), ainsi que le statut fiscal ((4)).", ar: "اكتب الأرقام الـ10 في **معرف الضريبة** ((1)) وانتقل إلى الحقل التالي. عادةً خلال بضع ثوانٍ، يملأ Odoo الاسم ((2))، والعنوان والمحافظة ((3))، وحالة دافع الضريبة ((4))." },
                                img: "new_type",
                                legend: [
                                    { en: "**Tax ID**: the 10 digits", vi: "**Mã số thuế**: 10 số", es: "**NIF**: los 10 dígitos", fr: "**N° TVA** : les 10 chiffres", ar: "**معرف الضريبة**: الأرقام الـ10" },
                                    { en: "Company name, filled in", vi: "Tên công ty, tự điền", es: "Nombre de la empresa, rellenado", fr: "Nom de l'entreprise, complété", ar: "اسم الشركة، تمت تعبئته" },
                                    { en: "Address and province, filled in", vi: "Địa chỉ và tỉnh/thành, tự điền", es: "Dirección y provincia, rellenadas", fr: "Adresse et province, complétées", ar: "العنوان والمحافظة، تمت تعبئتهما" },
                                    { en: "**Tax ID Status**", vi: "**Tình trạng MST**", es: "**Estado del ID fiscal**", fr: "**Statut de l'identifiant fiscal**", ar: "**حالة المعرف الضريبي**" },
                                ],
                                tip: { en: "Spaces and the letters VN do not matter: «VN 0319 717 320» works too.", vi: "Có dấu cách hay chữ VN cũng được: gõ «VN 0319 717 320» vẫn tra được.", es: "Los espacios y las letras VN no importan: «VN 0319 717 320» también funciona.", fr: "Les espaces et les lettres VN ne comptent pas : « VN 0319 717 320 » fonctionne aussi.", ar: "المسافات والحرفان VN لا يهمان: «VN 0319 717 320» يعمل أيضًا." },
                            } },
                            { tip: {
                                en: "Odoo waits for the lookup service for about 4 seconds at most, then lets you go on: a small message says it did not answer. Fill in the form by hand, or type a name and click **Look up tax ID** to try again.",
                                vi: "Odoo chờ dịch vụ tra cứu tối đa khoảng 4 giây rồi để anh chị làm tiếp: có thông báo nhỏ là dịch vụ không trả lời. Anh chị gõ tay, hoặc gõ tên rồi bấm **Tra MST** để thử lại.",
                                es: "Odoo espera al servicio de consulta unos 4 segundos como máximo y después le deja continuar: aparece un mensaje breve que indica que no respondió. Rellene el formulario a mano, o escriba un nombre y haga clic en **Buscar ID fiscal** para intentarlo de nuevo.",
                                fr: "Odoo attend le service de recherche pendant 4 secondes au maximum, puis vous laisse continuer : un petit message indique qu'il n'a pas répondu. Remplissez le formulaire à la main, ou saisissez un nom et cliquez sur **Rechercher l'identifiant fiscal** pour réessayer.",
                                ar: "ينتظر Odoo خدمة البحث لمدة نحو 4 ثوانٍ كحد أقصى، ثم يسمح لك بالمتابعة: تظهر رسالة صغيرة تفيد بأن الخدمة لم ترد. املأ النموذج يدويًا، أو اكتب اسمًا واضغط **البحث عن المعرف الضريبي** للمحاولة مرة أخرى.",
                            } },
                            { step: {
                                title: { en: "Check and save", vi: "Xem lại rồi lưu", es: "Comprobar y guardar", fr: "Vérifier et enregistrer", ar: "التحقق والحفظ" },
                                t: { en: "Add the email and phone, then click the save icon ((1)).", vi: "Thêm email, số điện thoại rồi bấm nút lưu ((1)).", es: "Añada el correo electrónico y el teléfono, y luego haga clic en el icono de guardar ((1)).", fr: "Ajoutez l'e-mail et le téléphone, puis cliquez sur l'icône d'enregistrement ((1)).", ar: "أضف البريد الإلكتروني والهاتف، ثم اضغط على أيقونة الحفظ ((1))." },
                                img: "new_save",
                                legend: [{ en: "Save", vi: "Lưu", es: "Guardar", fr: "Enregistrer", ar: "حفظ" }],
                            } },
                            { warn: {
                                en: "If the status is shown in red, the company is no longer active (stopped or closed). Check before you sell on credit.",
                                vi: "Tình trạng hiện màu đỏ là công ty không còn hoạt động (tạm ngừng hoặc đã đóng). Kiểm tra lại trước khi bán chịu.",
                                es: "Si el estado aparece en rojo, la empresa ya no está activa (suspendida o cerrada). Compruébelo antes de vender a crédito.",
                                fr: "Si le statut s'affiche en rouge, l'entreprise n'est plus active (arrêtée ou fermée). Vérifiez avant de vendre à crédit.",
                                ar: "إذا ظهرت الحالة باللون الأحمر، فهذا يعني أن الشركة لم تعد نشطة (توقفت أو أغلقت). تحقق قبل البيع بالأجل.",
                            } },
                        ],
                    },
                    {
                        id: "refresh", title: { en: "Get the latest details again", vi: "Lấy lại thông tin mới nhất", es: "Obtener de nuevo los datos más recientes", fr: "Mettre à jour les informations", ar: "الحصول على آخر البيانات مرة أخرى" }, roles: ["user"],
                        blocks: [
                            { p: {
                                en: "Companies move or change their name. Open the contact and click **Look up tax ID** ((1)): the name, address and status are replaced by the latest details, and the date ((2)) is updated.",
                                vi: "Công ty có thể chuyển địa chỉ hay đổi tên. Mở liên hệ rồi bấm **Tra MST** ((1)): tên, địa chỉ và tình trạng được thay bằng thông tin mới nhất, ngày tra ((2)) được cập nhật.",
                                es: "Las empresas cambian de domicilio o de nombre. Abra el contacto y haga clic en **Buscar ID fiscal** ((1)): el nombre, la dirección y el estado se sustituyen por los datos más recientes, y la fecha ((2)) se actualiza.",
                                fr: "Les entreprises déménagent ou changent de nom. Ouvrez le contact et cliquez sur **Rechercher l'identifiant fiscal** ((1)) : le nom, l'adresse et le statut sont remplacés par les dernières informations, et la date ((2)) est mise à jour.",
                                ar: "تنتقل الشركات أو تغيّر أسماءها. افتح جهة الاتصال واضغط **البحث عن المعرف الضريبي** ((1)): يتم استبدال الاسم والعنوان والحالة بأحدث البيانات، ويتم تحديث التاريخ ((2)).",
                            } },
                            { img: "lookup", legend: [
                                { en: "**Look up tax ID**", vi: "**Tra MST**", es: "**Buscar ID fiscal**", fr: "**Rechercher l'identifiant fiscal**", ar: "**البحث عن المعرف الضريبي**" },
                                { en: "**Tax ID Checked On**", vi: "**Tra MST lúc**", es: "**ID fiscal verificado el**", fr: "**Identifiant fiscal vérifié le**", ar: "**تاريخ فحص المعرف الضريبي**" },
                            ] },
                            { p: {
                                en: "While you type a tax code in a new contact, Odoo may use an answer it received in the last 24 hours (10 minutes when the number was unknown). This button always asks the service again and can take longer: up to about 10 seconds for each request.",
                                vi: "Khi anh chị gõ mã số thuế ở liên hệ mới, Odoo có thể dùng lại kết quả đã nhận trong 24 giờ gần nhất (10 phút nếu lúc đó không tìm thấy mã). Nút này luôn hỏi lại dịch vụ nên có thể lâu hơn: tối đa khoảng 10 giây cho mỗi lần gọi.",
                                es: "Mientras escribe un código fiscal en un contacto nuevo, Odoo puede usar una respuesta que recibió en las últimas 24 horas (10 minutos cuando el número era desconocido). Este botón siempre vuelve a consultar al servicio y puede tardar más: hasta unos 10 segundos por cada consulta.",
                                fr: "Pendant que vous saisissez un code fiscal dans un nouveau contact, Odoo peut utiliser une réponse reçue au cours des 24 dernières heures (10 minutes lorsque le numéro était inconnu). Ce bouton demande toujours de nouveau l'information au service et peut prendre plus de temps : jusqu'à environ 10 secondes par demande.",
                                ar: "أثناء كتابتك رمزًا ضريبيًا في جهة اتصال جديدة، قد يستخدم Odoo ردًا تلقّاه خلال آخر 24 ساعة (10 دقائق إذا كان الرقم غير معروف). يستعلم هذا الزر من الخدمة من جديد دائمًا، وقد يستغرق وقتًا أطول: حتى نحو 10 ثوانٍ لكل طلب.",
                            } },
                            { warn: {
                                en: "This button writes over the name and address you typed. Use it only when you want the official details.",
                                vi: "Nút này ghi đè tên và địa chỉ anh chị đã gõ. Chỉ bấm khi muốn lấy đúng thông tin đã đăng ký.",
                                es: "Este botón reemplaza el nombre y la dirección que escribió. Úselo solo cuando quiera los datos oficiales.",
                                fr: "Ce bouton remplace le nom et l'adresse que vous avez saisis. Utilisez-le uniquement si vous voulez les informations officielles.",
                                ar: "يكتب هذا الزر فوق الاسم والعنوان اللذين كتبتهما. استخدمه فقط عندما تريد التفاصيل الرسمية.",
                            } },
                        ],
                    },
                    {
                        id: "branch", title: { en: "Branches", vi: "Chi nhánh", es: "Sucursales", fr: "Succursales", ar: "الفروع" }, roles: ["user"],
                        blocks: [
                            { p: {
                                en: "A branch has its own tax code: the company's 10 digits, a dash and 3 more digits, for example **0319717320-001**. Type it the same way. A branch is a separate company in Odoo, so it is not counted as a duplicate.",
                                vi: "Chi nhánh có mã số thuế riêng: 10 số của công ty, gạch ngang và thêm 3 số, ví dụ **0319717320-001**. Gõ giống như trên. Chi nhánh là một công ty riêng trong Odoo nên không bị tính là trùng.",
                                es: "Una sucursal tiene su propio código fiscal: los 10 dígitos de la empresa, un guion y 3 dígitos más, por ejemplo **0319717320-001**. Escríbalo de la misma forma. Una sucursal es una empresa aparte en Odoo, así que no se cuenta como duplicado.",
                                fr: "Une succursale a son propre code fiscal : les 10 chiffres de l'entreprise, un tiret et 3 chiffres supplémentaires, par exemple **0319717320-001**. Saisissez-le de la même façon. Une succursale est une entreprise distincte dans Odoo, elle n'est donc pas comptée comme un doublon.",
                                ar: "للفرع رمز ضريبي خاص به: 10 أرقام للشركة، ثم شرطة، ثم 3 أرقام إضافية، مثل **0319717320-001**. اكتبه بالطريقة نفسها. الفرع شركة منفصلة في Odoo، لذلك لا يُحسب مكررًا.",
                            } },
                            { tip: {
                                en: "People who work at a company (added under **Contacts** in the company card) share its tax code. They are never counted as duplicates.",
                                vi: "Người làm ở công ty (thêm trong thẻ công ty, ở thẻ **Liên hệ**) dùng chung mã số thuế của công ty. Họ không bao giờ bị tính là trùng.",
                                es: "Las personas que trabajan en una empresa (añadidas en **Contactos** en la ficha de la empresa) comparten su código fiscal. Nunca se cuentan como duplicados.",
                                fr: "Les personnes qui travaillent dans une entreprise (ajoutées sous **Contacts** dans la fiche de l'entreprise) partagent son code fiscal. Elles ne sont jamais comptées comme des doublons.",
                                ar: "الأشخاص الذين يعملون في شركة (يُضافون تحت **جهات الاتصال** في بطاقة الشركة) يشاركونها رمزها الضريبي. لا يُحسبون مكررين أبدًا.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "dupes", icon: "shield-alert", title: { en: "When Odoo says «already exists»", vi: "Khi Odoo báo «đã có»", es: "Cuando Odoo dice «ya existe»", fr: "Quand Odoo affiche « existe déjà »", ar: "عندما يقول Odoo «موجود بالفعل»" },
                tasks: [
                    {
                        id: "same-code", title: { en: "The tax code is already used", vi: "Mã số thuế đã có", es: "El código fiscal ya está en uso", fr: "Le code fiscal est déjà utilisé", ar: "رمز الضريبة مستخدم بالفعل" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "Read the message", vi: "Đọc thông báo", es: "Lea el mensaje", fr: "Lisez le message", ar: "اقرأ الرسالة" },
                                t: { en: "As soon as you type the tax code, Odoo shows the card that already has it ((1)). Click **Close** ((2)).",
                                     vi: "Vừa gõ mã số thuế, Odoo báo thẻ nào đã có mã này ((1)). Bấm **Đóng** ((2)).", es: "En cuanto escribe el código fiscal, Odoo muestra la ficha que ya lo tiene ((1)). Haga clic en **Cerrar** ((2)).", fr: "Dès que vous saisissez le code fiscal, Odoo affiche la fiche qui le contient déjà ((1)). Cliquez sur **Clôturer** ((2)).", ar: "بمجرد أن تكتب الرمز الضريبي، يعرض Odoo البطاقة التي تحمله بالفعل ((1)). انقر **إغلاق** ((2))." },
                                img: "dup_vat",
                                legend: [
                                    { en: "The card that already has this tax code", vi: "Thẻ đã có mã số thuế này", es: "La ficha que ya tiene este código fiscal", fr: "La fiche qui contient déjà ce code fiscal", ar: "البطاقة التي تحمل هذا الرمز الضريبي" },
                                    { en: "**Close**", vi: "**Đóng**", es: "**Cerrar**", fr: "**Clôturer**", ar: "**إغلاق**" },
                                ],
                            } },
                            { step: {
                                title: { en: "Open the existing card", vi: "Mở thẻ đã có", es: "Abra la ficha existente", fr: "Ouvrir la fiche existante", ar: "افتح البطاقة الموجودة" },
                                t: { en: "Click **Discard** to drop the new card, then search for the company in **Contacts** and work on that card.",
                                     vi: "Bấm **Huỷ bỏ** để bỏ thẻ mới, rồi tìm công ty đó trong **Liên hệ** và làm tiếp trên thẻ cũ.", es: "Haga clic en **Descartar** para eliminar la ficha nueva, después busque la empresa en **Contactos** y trabaje en esa ficha.", fr: "Cliquez sur **Ignorer** pour supprimer la nouvelle fiche, puis recherchez l'entreprise dans **Contacts** et travaillez sur cette fiche.", ar: "انقر **إهمال** لتجاهل البطاقة الجديدة، ثم ابحث عن الشركة في **جهات الاتصال** واعمل على تلك البطاقة." },
                            } },
                            { step: {
                                title: { en: "If you still click save", vi: "Nếu vẫn bấm lưu", es: "Si aun así hace clic en guardar", fr: "Si vous cliquez quand même sur Enregistrer", ar: "إذا ضغطت حفظ مع ذلك" },
                                t: { en: "Odoo refuses and tells you again which card to open ((1)). Nothing is saved.",
                                     vi: "Odoo không cho lưu và nhắc lại thẻ nào cần mở ((1)). Không có gì được lưu.", es: "Odoo no lo permite y le vuelve a indicar qué ficha debe abrir ((1)). No se guarda nada.", fr: "Odoo refuse et vous indique de nouveau quelle fiche ouvrir ((1)). Rien n'est enregistré.", ar: "يرفض Odoo، ويخبرك مرة أخرى بالبطاقة التي يجب فتحها ((1)). لا يُحفظ أي شيء." },
                                img: "dup_block",
                                legend: [{ en: "The message: open that card instead", vi: "Thông báo: mở thẻ đó thay vì tạo mới", es: "El mensaje: abra esa ficha en su lugar", fr: "Le message : ouvrez plutôt cette fiche", ar: "الرسالة: افتح تلك البطاقة بدلًا من ذلك" }],
                            } },
                        ],
                    },
                    {
                        id: "same-email", title: { en: "The email or phone is already used", vi: "Email hoặc số điện thoại đã có", es: "Ya se usa el correo electrónico o el teléfono", fr: "L'e-mail ou le téléphone est déjà utilisé", ar: "البريد الإلكتروني أو الهاتف مستخدم بالفعل" }, roles: ["user"],
                        blocks: [
                            { p: {
                                en: "When the email ((1)) or phone number of a new contact is already on another card, Odoo shows a warning ((2)). This is only a reminder: two people may really share an office phone. Check, then click **Close** and carry on, or open the other card.",
                                vi: "Email ((1)) hoặc số điện thoại của liên hệ mới đã có ở thẻ khác thì Odoo nhắc ((2)). Đây chỉ là lời nhắc: hai người có thể dùng chung điện thoại văn phòng. Xem lại rồi bấm **Đóng** để làm tiếp, hoặc mở thẻ kia.",
                                es: "Cuando el correo electrónico ((1)) o el número de teléfono de un contacto nuevo ya está en otra ficha, Odoo muestra una advertencia ((2)). Es solo un recordatorio: dos personas pueden compartir de verdad un teléfono de oficina. Compruébelo y haga clic en **Cerrar** para seguir, o abra la otra ficha.",
                                fr: "Quand l'e-mail ((1)) ou le numéro de téléphone d'un nouveau contact est déjà sur une autre fiche, Odoo affiche un avertissement ((2)). Il s'agit seulement d'un rappel : deux personnes peuvent vraiment partager un téléphone de bureau. Vérifiez, puis cliquez sur **Clôturer** et poursuivez, ou ouvrez l'autre fiche.",
                                ar: "عندما يكون البريد الإلكتروني ((1)) أو رقم الهاتف لجهة اتصال جديدة موجودًا بالفعل على بطاقة أخرى، يعرض Odoo تحذيرًا ((2)). هذا مجرد تذكير: قد يشترك شخصان فعلًا في هاتف مكتب. تحقّق، ثم انقر **إغلاق** وتابع، أو افتح البطاقة الأخرى.",
                            } },
                            { img: "dup_email", legend: [
                                { en: "Email typed", vi: "Email vừa gõ", es: "Correo electrónico escrito", fr: "E-mail saisi", ar: "البريد الإلكتروني المكتوب" },
                                { en: "The card that already uses it", vi: "Thẻ đã dùng email này", es: "La ficha que ya lo usa", fr: "La fiche qui l'utilise déjà", ar: "البطاقة التي تستخدمه بالفعل" },
                            ] },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------ 3
    {
        id: "settings", icon: "settings", roles: ["admin"],
        title: { en: "Settings", vi: "Cài đặt", es: "Ajustes", fr: "Paramètres", ar: "الإعدادات" },
        desc: { en: "For the administrator: countries, keys and what is sent.", vi: "Cho Quản trị: các nước, khoá và những gì gửi đi.", es: "Para el administrador: países, claves y qué se envía.", fr: "Pour l'administrateur : pays, clés et données envoyées.", ar: "للمسؤول: الدول والمفاتيح وما يُرسل." },
        sections: [
            {
                id: "countries", icon: "globe", title: { en: "Countries and keys", vi: "Các nước và khoá", es: "Países y claves", fr: "Pays et clés", ar: "الدول والمفاتيح" },
                blocks: [
                    { p: {
                        en: "Most countries have their own official register; Vietnam uses Casso, a private service that is not a tax authority. Open **Contacts › Configuration › Tax ID Sources** to see them, turn one off, or type your key.",
                        vi: "Hầu hết các nước có nơi đăng ký chính thức riêng; Việt Nam dùng Casso, một dịch vụ tư nhân, không phải cơ quan thuế. Mở **Liên hệ › Cấu hình › Nguồn tra MST** để xem, tắt một nguồn hoặc nhập khoá.",
                        es: "La mayoría de países tienen su propio registro oficial; Vietnam usa Casso, un servicio privado que no es una autoridad fiscal. Abra **Contactos › Configuración › Fuentes de ID fiscal** para verlas, desactivar una o escribir su clave.",
                        fr: "La plupart des pays ont leur propre registre officiel ; le Vietnam utilise Casso, un service privé qui n'est pas une administration fiscale. Ouvrez **Contacts › Configuration › Sources d'identifiants fiscaux** pour les voir, en désactiver une ou saisir votre clé.",
                        ar: "تملك معظم الدول سجلًا رسميًا خاصًا بها، أما فيتنام فتستخدم Casso، وهي خدمة خاصة وليست جهة ضريبية. افتح **جهات الاتصال › الإعدادات › مصادر المعرف الضريبي** لرؤيتها، أو لإيقاف أحدها، أو لكتابة مفتاحك."
                    } },
                    { table: {
                        head: { en: ["Country", "Fills in", "Key"], vi: ["Nước", "Tự điền", "Khoá"], es: ["País","Completa","Clave"], fr: ["Pays","Remplit","Clé"], ar: ["الدولة","يملأ","المفتاح"] },
                        rows: {
                            en: [["Vietnam", "Name, address, province, status", "Free key (Casso, a private service). The old VietQR service (no key) is off when installed and may stop at any time"],
                                 ["27 EU countries + Northern Ireland", "Valid or not; name and address where the country shares them (not Germany, Spain)", "No key"],
                                 ["United Kingdom", "Name, address", "Free key (HMRC)"],
                                 ["Norway", "Name, address, status", "No key"],
                                 ["Switzerland", "Name, address, canton", "No key. Off when installed: read the register's terms before you switch it on"],
                                 ["Taiwan", "Name, address, status", "No key"],
                                 ["Japan", "Name, address, prefecture", "Free application ID (National Tax Agency)"],
                                 ["Australia", "Name, state, postcode", "Free GUID (ABN Lookup)"],
                                 ["Other countries", "Nothing (duplicate check only)", "—"]],
                            vi: [["Việt Nam", "Tên, địa chỉ, tỉnh, tình trạng", "Khoá miễn phí (Casso, dịch vụ tư nhân). Dịch vụ VietQR cũ (không cần khoá) tắt sẵn khi cài và có thể ngừng bất cứ lúc nào"],
                                 ["27 nước EU + Bắc Ireland", "Hợp lệ hay không; tên, địa chỉ nếu nước đó cho (Đức, Tây Ban Nha không cho)", "Không cần khoá"],
                                 ["Anh", "Tên, địa chỉ", "Khoá miễn phí (HMRC)"],
                                 ["Na Uy", "Tên, địa chỉ, tình trạng", "Không cần khoá"],
                                 ["Thuỵ Sĩ", "Tên, địa chỉ, bang", "Không cần khoá. Tắt sẵn khi cài: đọc điều khoản của nơi đăng ký trước khi bật"],
                                 ["Đài Loan", "Tên, địa chỉ, tình trạng", "Không cần khoá"],
                                 ["Nhật Bản", "Tên, địa chỉ, tỉnh", "Mã ứng dụng miễn phí (Cục Thuế Nhật)"],
                                 ["Úc", "Tên, bang, mã bưu chính", "GUID miễn phí (ABN Lookup)"],
                                 ["Nước khác", "Không điền (chỉ chặn trùng)", "—"]],
                            es: [["Vietnam","Nombre, dirección, provincia, estado","Clave gratuita (Casso, un servicio privado). El antiguo servicio VietQR (sin clave) viene desactivado al instalarse y puede dejar de funcionar en cualquier momento."],["27 países de la UE + Irlanda del Norte","Válido o no; nombre y dirección cuando el país los comparte (excepto Alemania y España)","Sin clave"],["Reino Unido","Nombre, dirección","Clave gratuita (HMRC)"],["Noruega","Nombre, dirección, estado","Sin clave"],["Suiza","Nombre, dirección, cantón","Sin clave. Desactivado al instalarse: lea las condiciones del registro antes de activarlo."],["Taiwán","Nombre, dirección, estado","Sin clave"],["Japón","Nombre, dirección, prefectura","ID de aplicación gratuito (Agencia Tributaria Nacional)"],["Australia","Nombre, estado, código postal","GUID gratuito (ABN Lookup)"],["Otros países","Nada (solo comprobación de duplicados)","—"]],
                            fr: [["Vietnam","Nom, adresse, province, statut","Clé gratuite (Casso, un service privé). L'ancien service VietQR (sans clé) est désactivé à l'installation et peut s'arrêter à tout moment."],["27 pays de l'UE + Irlande du Nord","Valide ou non ; nom et adresse lorsque le pays les communique (pas l'Allemagne ni l'Espagne)","Sans clé"],["Royaume-Uni","Nom, adresse","Clé gratuite (HMRC)"],["Norvège","Nom, adresse, statut","Sans clé"],["Suisse","Nom, adresse, canton","Sans clé. Désactivé à l'installation : lisez les conditions du registre avant de l'activer."],["Taïwan","Nom, adresse, statut","Sans clé"],["Japon","Nom, adresse, préfecture","ID d'application gratuit (National Tax Agency)"],["Australie","Nom, État, code postal","GUID gratuit (ABN Lookup)"],["Autres pays","Rien (vérification des doublons uniquement)","—"]],
                            ar: [["فيتنام","الاسم، والعنوان، والمحافظة، والحالة","مفتاح مجاني (Casso، خدمة خاصة). خدمة VietQR القديمة (بدون مفتاح) معطّلة عند التثبيت وقد تتوقف في أي وقت"],["27 دولة في الاتحاد الأوروبي + أيرلندا الشمالية","صالح أو غير صالح؛ الاسم والعنوان حيث تشاركهما الدولة (باستثناء ألمانيا وإسبانيا)","بدون مفتاح"],["المملكة المتحدة","الاسم، العنوان","مفتاح مجاني (HMRC)"],["النرويج","الاسم، العنوان، الحالة","بدون مفتاح"],["سويسرا","الاسم، العنوان، الكانتون","بدون مفتاح. معطّل عند التثبيت: اقرأ شروط السجل قبل تشغيله"],["تايوان","الاسم، العنوان، الحالة","بدون مفتاح"],["اليابان","الاسم، العنوان، المحافظة","معرّف تطبيق مجاني (هيئة الضرائب الوطنية)"],["أستراليا","الاسم، الولاية، الرمز البريدي","GUID مجاني (ABN Lookup)"],["دول أخرى","لا شيء (فحص التكرار فقط)","—"]],
                        },
                    } },
                    { img: "sources", legend: [
                        { en: "Turn a source on or off", vi: "Bật hoặc tắt một nguồn", es: "Activar o desactivar una fuente", fr: "Activer ou désactiver une source", ar: "تشغيل مصدر أو إيقافه" },
                        { en: "Column **Key**: ticked = type your own key before it works", vi: "Cột **Khoá**: có dấu = phải nhập khoá riêng mới chạy", es: "Columna **Clave**: marcada = escriba su propia clave antes de que funcione", fr: "Colonne **Clé** : coché = saisissez votre propre clé avant utilisation.", ar: "العمود **المفتاح**: عند التحديد، اكتب مفتاحك الخاص قبل أن يعمل" },
                    ] },
                    { h: { en: "Type a key", vi: "Nhập khoá", es: "Escriba una clave", fr: "Saisir une clé", ar: "اكتب مفتاحًا" } },
                    { steps: [
                        { t: { en: "Ask the register for a key (free). The note of each source says where. MINIGATE does not give keys: each company uses its own.", vi: "Xin khoá ở nơi đăng ký (miễn phí). Ghi chú của từng nguồn cho biết xin ở đâu. MINIGATE không cấp khoá: mỗi công ty dùng khoá của mình.", es: "Pida una clave al registro (es gratuita). La nota de cada fuente indica dónde. MINIGATE no proporciona claves: cada empresa usa la suya.", fr: "Demandez une clé au registre (gratuite). La note de chaque source indique où. MINIGATE ne fournit pas de clés : chaque entreprise utilise la sienne.", ar: "اطلب مفتاحًا من السجل (مجاني). توضّح ملاحظة كل مصدر أين تطلبه. لا يوفّر MINIGATE مفاتيح: كل شركة تستخدم مفتاحها الخاص." } },
                        { t: { en: "Open the source, type the key ((1)), then click **Test** ((2)). A green message with a company name means it works.", vi: "Mở nguồn, nhập khoá ((1)), rồi bấm **Thử** ((2)). Hiện thông báo xanh có tên công ty là chạy được.", es: "Abra la fuente, escriba la clave ((1)) y haga clic en **Prueba** ((2)). Un mensaje verde con un nombre de empresa significa que funciona.", fr: "Ouvrez la source, saisissez la clé ((1)), puis cliquez sur **Tester** ((2)). Un message vert avec un nom d'entreprise signifie que cela fonctionne.", ar: "افتح المصدر، واكتب المفتاح ((1))، ثم انقر **اختبار** ((2)). تعني الرسالة الخضراء مع اسم الشركة أنه يعمل." }, img: "source_form",
                          legend: [{ en: "The key", vi: "Khoá", es: "La clave", fr: "La clé", ar: "المفتاح" }, { en: "**Test**", vi: "**Thử**", es: "**Prueba**", fr: "**Tester**", ar: "**اختبار**" }] },
                    ] },
                    { ok: {
                        en: "Only the tax code is sent to the register. Names, emails, phone numbers and the rest of your contacts never leave your Odoo. It does not copy the separate owner, director or representative fields of a register. For a sole trader, the registered business name may be the person's own name.",
                        vi: "Chỉ mã số thuế được gửi đi. Tên, email, số điện thoại và các thông tin khác của khách không ra khỏi Odoo của anh chị. Ứng dụng không chép các ô riêng về chủ sở hữu, giám đốc hay người đại diện mà nơi đăng ký trả về. Với hộ hay cá nhân kinh doanh, tên đã đăng ký có thể chính là tên người.",
                        es: "Solo se envía el código fiscal al registro. Los nombres, correos electrónicos, números de teléfono y el resto de sus contactos nunca salen de su Odoo. No copia los campos separados de propietario, director o representante de un registro. En el caso de un autónomo, el nombre comercial registrado puede ser su propio nombre.",
                        fr: "Seul le code fiscal est envoyé au registre. Les noms, e-mails, numéros de téléphone et le reste de vos contacts ne quittent jamais votre Odoo. Les champs distincts du propriétaire, du dirigeant ou du représentant d'un registre ne sont pas copiés. Pour un entrepreneur individuel, la dénomination enregistrée peut être le nom de la personne.",
                        ar: "يُرسل الرقم الضريبي فقط إلى السجل. لا تغادر Odoo الخاص بك أبدًا الأسماء وعناوين البريد الإلكتروني وأرقام الهاتف وبقية جهات الاتصال. لا ينسخ حقول المالك أو المدير أو الممثل المنفصلة في السجل. بالنسبة إلى التاجر الفرد، قد يكون اسم النشاط المسجل هو اسم الشخص نفسه."
                    } },
                    { h: { en: "Required credits", vi: "Câu ghi nguồn bắt buộc", es: "Atribuciones obligatorias", fr: "Mentions obligatoires", ar: "الإشادات المطلوبة" } },
                    { p: {
                        en: "The data of Norway, Taiwan and Japan comes with a licence that asks you to show a credit wherever you use it. Open the source: the box **Required Credit** gives the exact text. Copy it, word for word, to documents or pages you build from that data.",
                        vi: "Dữ liệu của Na Uy, Đài Loan và Nhật Bản đi kèm giấy phép yêu cầu ghi nguồn ở mọi nơi dùng dữ liệu. Mở nguồn: ô **Câu ghi nguồn bắt buộc** có câu chính xác. Chép nguyên văn câu đó vào tài liệu hay trang làm từ dữ liệu này.",
                        es: "Los datos de Noruega, Taiwán y Japón tienen una licencia que le exige mostrar una atribución donde los use. Abra la fuente: el cuadro **Atribución obligatoria** indica el texto exacto. Cópielo, palabra por palabra, en los documentos o páginas que cree a partir de esos datos.",
                        fr: "Les données de la Norvège, de Taïwan et du Japon sont soumises à une licence qui vous demande d'afficher une mention partout où vous les utilisez. Ouvrez la source : la zone **Mention obligatoire** indique le texte exact. Copiez-le mot pour mot dans les documents ou pages que vous créez à partir de ces données.",
                        ar: "تأتي بيانات النرويج وتايوان واليابان مع ترخيص يطلب منك عرض إشادة أينما استخدمتها. افتح المصدر: يعرض المربع **الإشادة المطلوبة** النص الدقيق. انسخه كما هو حرفًا بحرف إلى المستندات أو الصفحات التي تُنشئها من تلك البيانات."
                    } },
                    { table: {
                        head: { en: ["Country", "Credit to show"], vi: ["Nước", "Câu phải ghi"], es: ["País","Atribución que debe mostrarse"], fr: ["Pays","Mention à afficher"], ar: ["الدولة","الإشادة التي يجب عرضها"] },
                        rows: {
                            en: [["Norway", "Contains data under the Norwegian licence for Open Government data (NLOD) distributed by the Brønnøysund Register Centre (Brønnøysundregistrene)."],
                                 ["Taiwan", "經濟部商業發展署 2026 公司登記基本資料-應用一 — 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license"],
                                 ["Japan", "このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、サービスの内容は国税庁によって保証されたものではない (This service uses the NTA Corporate Number System Web-API, but its content is not guaranteed by the National Tax Agency.)"]],
                            vi: [["Na Uy", "Contains data under the Norwegian licence for Open Government data (NLOD) distributed by the Brønnøysund Register Centre (Brønnøysundregistrene)."],
                                 ["Đài Loan", "經濟部商業發展署 2026 公司登記基本資料-應用一 — 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license"],
                                 ["Nhật Bản", "このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、サービスの内容は国税庁によって保証されたものではない (Dịch vụ này dùng Web-API Hệ thống mã số pháp nhân của Cục Thuế Nhật, nội dung không được Cục Thuế Nhật bảo đảm.)"]],
                            es: [["Noruega","Contiene datos bajo la licencia noruega para datos abiertos del Gobierno (NLOD), distribuidos por el Brønnøysund Register Centre (Brønnøysundregistrene)."],["Taiwán","經濟部商業發展署 2026 公司登記基本資料-應用一 — 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license"],["Japón","このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、サービスの内容は国税庁によって保証されたものではない (Este servicio usa la API web del Sistema de Número de Persona Jurídica de la Agencia Tributaria Nacional, pero el contenido del servicio no está garantizado por la Agencia Tributaria Nacional.)"]],
                            fr: [["Norvège","Contient des données sous la licence norvégienne Open Government data (NLOD) diffusées par le Brønnøysund Register Centre (Brønnøysundregistrene)."],["Taïwan","經濟部商業發展署 2026 公司登記基本資料-應用一 — 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license"],["Japon","このサービスは、国税庁法人番号システムWeb-API機能を利用して取得した情報をもとに作成しているが、サービスの内容は国税庁によって保証されたものではない (This service uses the NTA Corporate Number System Web-API, but its content is not guaranteed by the National Tax Agency.)"]],
                            ar: [["النرويج","يحتوي على بيانات بموجب الترخيص النرويجي للبيانات الحكومية المفتوحة (NLOD) الذي توزعه مركز سجل Brønnøysund (Brønnøysundregistrene)."],["تايوان","بيانات التسجيل الأساسية للشركات 2026 لإدارة تطوير الأعمال التجارية بوزارة الشؤون الاقتصادية - التطبيق الأول — تُنشر هذه البيانات المفتوحة بموجب Open Government Data License، ويجوز للمستخدم الاستفادة منها بشرط الالتزام بجميع أحكام هذا الترخيص. ترخيص البيانات الحكومية المفتوحة: https://data.gov.tw/license"],["اليابان","أُعدّت هذه الخدمة استناداً إلى معلومات مأخوذة من خلال ميزة Web-API في نظام الأرقام التعريفية للشركات التابع لوكالة الضرائب الوطنية (NTA)، إلا أن محتوى الخدمة غير مضمون من قبل وكالة الضرائب الوطنية."]],
                        },
                    } },
                    { warn: {
                        en: "The registers do not endorse this app or guarantee their data. Check important data before you rely on it. Do not use the app to look up private individuals or to build marketing lists.",
                        vi: "Các nơi đăng ký không bảo trợ ứng dụng này và không bảo đảm dữ liệu của họ. Kiểm tra lại dữ liệu quan trọng trước khi dùng. Không dùng ứng dụng để tra cá nhân hay lập danh sách tiếp thị.",
                        es: "Los registros no respaldan esta aplicación ni garantizan sus datos. Compruebe los datos importantes antes de confiar en ellos. No use la aplicación para buscar particulares ni para crear listas de marketing.",
                        fr: "Les registres ne cautionnent pas cette application et ne garantissent pas leurs données. Vérifiez les données importantes avant de vous y fier. N'utilisez pas l'application pour rechercher des particuliers ni pour constituer des listes marketing.",
                        ar: "لا تزكي السجلات هذا التطبيق ولا تضمن بياناتها. تحقق من البيانات المهمة قبل الاعتماد عليها. لا تستخدم التطبيق للبحث عن الأفراد أو لإعداد قوائم تسويقية."
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------ 4
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo ponerse en contacto con MINIGATE.", fr: "Questions fréquentes et moyens de contacter MINIGATE.", ar: "الأسئلة الشائعة وكيفية الاتصال بـ MINIGATE." },
        sections: [
            {
                id: "faq", icon: "circle-help", title: { en: "Common questions", vi: "Câu hỏi thường gặp", es: "Preguntas frecuentes", fr: "Questions fréquentes", ar: "الأسئلة الشائعة" },
                blocks: [
                    { faq: {
                        en: [
                            ["I typed the tax code but nothing was filled in.", "Check the country of the contact (or write the country letters before the number, e.g. BE0477472701), that the number is complete (Vietnam: 10 digits, branches 10 digits - 3 digits) and that the name box was empty — Odoo does not overwrite a name you already typed. If it still does not work, the lookup service may be slow or your Odoo has no internet: wait a minute, type a name and click **Look up tax ID**, or type the details by hand."],
                            ["The message says «Could not look up tax code».", "The service did not answer or does not know this tax code (a new company may take a few days to appear). Check the number on the paper from the customer."],
                            ["Odoo used to suggest companies in the Tax ID box. Where did that go?", "On a contact, the Tax ID box now uses only the registers of this app, so the registered name is never replaced. Odoo’s own suggestions (**Partner Autocomplete**) are still there in the **Name** box. Picking one of them saves the contact with Odoo’s details."],
                            ["Two old cards already have the same tax code. What now?", "The app does not change old cards. Merge them with Odoo's own tool: select both in **Contacts**, then **Actions › Merge**."],
                            ["Does it work for people (personal tax codes)?", "No. It looks up companies and branches only. A Vietnamese 12-digit number (a person or a household business) is refused before anything is sent: type those details by hand. In other countries a sole trader can have a tax ID too, and the registered name may be the person's own name."],
                            ["Which countries does it look up?", "Vietnam, the 27 EU countries and Northern Ireland, the United Kingdom, Norway, Switzerland, Taiwan, Japan and Australia (see **Countries and keys**). For other countries the tax code is saved as you type it and only the duplicate check works."],
                            ["A German or Spanish company: only «Valid VAT number», no name?", "These countries confirm the number but do not share the name. Type the name by hand."],
                            ["Does it cost anything?", "No. The app is free and the registers are free; some ask you to request a free key."],
                        ],
                        vi: [
                            ["Tôi gõ mã số thuế mà không thấy tự điền.", "Kiểm tra nước của liên hệ (hoặc ghi chữ nước trước số, ví dụ BE0477472701), mã đủ số (Việt Nam: 10 số, chi nhánh 10 số - 3 số) và ô tên đang trống — Odoo không ghi đè tên anh chị đã gõ. Vẫn không được thì có thể dịch vụ tra cứu đang chậm hoặc Odoo không có mạng: đợi một phút, gõ tên rồi bấm **Tra MST**, hoặc gõ tay hết."],
                            ["Thông báo «Không tra được MST».", "Dịch vụ không trả lời hoặc chưa có mã số thuế này (công ty mới lập có thể vài ngày sau mới có). Kiểm tra lại số trên giấy khách gửi."],
                            ["Trước đây Odoo gợi ý công ty ở ô Mã số thuế. Giờ gợi ý ở đâu?", "Trên thẻ liên hệ, ô Mã số thuế chỉ dùng nguồn tra cứu của ứng dụng này, nên tên đã đăng ký không bị thay. Gợi ý của Odoo (**Partner Autocomplete**) vẫn có ở ô **Tên**. Chọn một gợi ý ở đó thì thẻ được lưu theo thông tin của Odoo."],
                            ["Hai thẻ cũ đã trùng mã số thuế. Làm sao?", "Ứng dụng không sửa thẻ cũ. Gộp bằng công cụ có sẵn của Odoo: chọn cả hai trong **Liên hệ**, rồi **Tác vụ › Gộp**."],
                            ["Có tra được mã số thuế cá nhân không?", "Không. Chỉ tra công ty và chi nhánh. Mã 12 số (cá nhân, hộ kinh doanh) bị từ chối ngay, không gửi đi đâu: anh chị gõ tay thông tin. Ở nước khác, hộ cá thể cũng có thể có mã số thuế và tên đã đăng ký có thể mang tên người."],
                            ["Tra được những nước nào?", "Việt Nam, 27 nước EU và Bắc Ireland, Anh, Na Uy, Thuỵ Sĩ, Đài Loan, Nhật Bản và Úc (xem **Các nước và khoá**). Nước khác: mã số thuế vẫn lưu như anh chị gõ, chỉ có chặn trùng."],
                            ["Công ty Đức, Tây Ban Nha: chỉ hiện «Valid VAT number», không có tên?", "Các nước này chỉ xác nhận số hợp lệ, không cho tên. Anh chị gõ tên bằng tay."],
                            ["Có tốn tiền không?", "Không. Ứng dụng miễn phí, các nơi tra cứu cũng miễn phí; vài nơi yêu cầu xin khoá miễn phí."],
                        ],
                        es: [["Escribí el código fiscal, pero no se rellenó nada.","Compruebe el país del contacto (o escriba las letras del país antes del número, p. ej. BE0477472701), que el número esté completo (Vietnam: 10 dígitos; sucursales: 10 dígitos - 3 dígitos) y que el campo Nombre estuviera vacío: Odoo no sobrescribe un nombre que ya haya escrito. Si sigue sin funcionar, es posible que el servicio de búsqueda vaya lento o que su Odoo no tenga internet: espere un minuto, escriba un nombre y haga clic en **Buscar ID fiscal**, o escriba los datos a mano."],["El mensaje dice «No se pudo buscar el código fiscal».","El servicio no respondió o no conoce este código fiscal (una empresa nueva puede tardar unos días en aparecer). Compruebe el número en el papel del cliente."],["Odoo solía sugerir empresas en el campo ID fiscal. ¿Adónde fue a parar?","En un contacto, el campo ID fiscal ahora usa solo los registros de esta aplicación, así que el nombre registrado nunca se reemplaza. Las sugerencias de Odoo (**Autocompletar contacto**) siguen estando en el campo **Nombre**. Si elige una de ellas, el contacto se guarda con los datos de Odoo."],["Dos fichas antiguas ya tienen el mismo código fiscal. ¿Qué hago?","La aplicación no cambia las fichas antiguas. Combínelas con la herramienta de Odoo: seleccione ambas en **Contactos** y luego **Acciones › Combinar**."],["¿Funciona para personas (códigos fiscales personales)?","No. Solo busca empresas y sucursales. Un número vietnamita de 12 dígitos (una persona o un negocio familiar) se rechaza antes de enviar nada: escriba esos datos a mano. En otros países, un autónomo también puede tener ID fiscal, y el nombre registrado puede ser el nombre de la persona."],["¿En qué países busca?","Vietnam, los 27 países de la UE e Irlanda del Norte, Reino Unido, Noruega, Suiza, Taiwán, Japón y Australia (vea **Países y claves**). Para otros países, el código fiscal se guarda tal como lo escribe y solo funciona la comprobación de duplicados."],["¿Una empresa alemana o española: solo aparece «Número de IVA válido», sin nombre?","Estos países confirman el número, pero no comparten el nombre. Escriba el nombre a mano."],["¿Cuesta algo?","No. La aplicación es gratuita y los registros también; en algunos hay que solicitar una clave gratuita."]],
                        fr: [["J’ai saisi le numéro fiscal, mais rien n’a été rempli.","Vérifiez le pays du contact (ou saisissez les lettres du pays avant le numéro, par ex. BE0477472701), que le numéro est complet (Vietnam : 10 chiffres, succursales 10 chiffres - 3 chiffres) et que le champ Nom était vide — Odoo ne remplace pas un nom que vous avez déjà saisi. Si cela ne fonctionne toujours pas, le service de recherche est peut-être lent ou votre Odoo n'a pas accès à Internet : attendez une minute, saisissez un nom et cliquez sur **Rechercher l'identifiant fiscal**, ou saisissez les informations à la main."],["Le message indique « Impossible de rechercher le code fiscal ».","Le service n’a pas répondu ou ne connaît pas ce numéro fiscal (une société récente peut mettre quelques jours à apparaître). Vérifiez le numéro sur le document papier du client."],["Odoo suggérait autrefois des sociétés dans le champ Identifiant fiscal. Où sont-elles passées ?","Sur un contact, le champ Identifiant fiscal n’utilise désormais que les registres de cette application, de sorte que le nom enregistré n’est jamais remplacé. Les suggestions propres à Odoo (**Partner Autocomplete**) sont toujours disponibles dans le champ **Nom**. Choisir l’une d’elles enregistre le contact avec les données d’Odoo."],["Deux anciennes fiches ont déjà le même numéro fiscal. Que faire ?","L’application ne modifie pas les anciennes fiches. Fusionnez-les avec l’outil d’Odoo : sélectionnez les deux dans **Contacts**, puis **Actions › Fusionner**."],["Est-ce que cela fonctionne pour les personnes (numéros fiscaux personnels) ?","Non. Il recherche uniquement les entreprises et les succursales. Un numéro vietnamien à 12 chiffres (une personne ou une entreprise familiale) est refusé avant tout envoi : saisissez ces informations à la main. Dans d'autres pays, un entrepreneur individuel peut aussi avoir un identifiant fiscal, et le nom enregistré peut être le nom de la personne."],["Pour quels pays la recherche fonctionne-t-elle ?","Le Vietnam, les 27 pays de l’UE et l’Irlande du Nord, le Royaume-Uni, la Norvège, la Suisse, Taïwan, le Japon et l’Australie (voir **Pays et clés**). Pour les autres pays, le numéro fiscal est enregistré tel que vous le saisissez et seule la vérification des doublons fonctionne."],["Une société allemande ou espagnole : seulement « Numéro de TVA valide », sans nom ?","Ces pays confirment le numéro mais ne partagent pas le nom. Saisissez le nom à la main."],["Cela coûte-t-il quelque chose ?","Non. L’application est gratuite et les registres sont gratuits ; pour certains, il faut demander une clé gratuite."]],
                        ar: [["كتبت الرمز الضريبي ولكن لم يتم ملء أي حقل.","تحقق من دولة جهة الاتصال (أو اكتب أحرف الدولة قبل الرقم، مثل BE0477472701)، ومن أن الرقم كامل (فيتنام: 10 أرقام، والفروع: 10 أرقام - 3 أرقام)، ومن أن حقل الاسم كان فارغًا، لأن Odoo لا يستبدل اسمًا كتبته من قبل. إذا لم ينجح الأمر، فقد تكون خدمة البحث بطيئة أو لا يتوفر اتصال بالإنترنت في Odoo: انتظر دقيقة، ثم اكتب اسمًا واضغط **البحث عن المعرف الضريبي**، أو أدخل التفاصيل يدويًا."],["تقول الرسالة «تعذر البحث عن الرمز الضريبي».","لم ترد الخدمة، أو لا تعرف هذا الرمز الضريبي (قد تحتاج الشركة الجديدة إلى بضعة أيام حتى تظهر). تحقق من الرقم في الورقة التي أعطاك إياها العميل."],["كان Odoo يقترح الشركات في حقل المعرف الضريبي. أين ذهب ذلك؟","في بطاقة جهة الاتصال، يستخدم حقل المعرف الضريبي الآن سجلات هذا التطبيق فقط، لذلك لا يُستبدل الاسم المسجل أبدًا. اقتراحات Odoo نفسها (**الإكمال التلقائي للشريك**) ما زالت موجودة في حقل **الاسم**. عند اختيار أحدها، تُحفظ جهة الاتصال بتفاصيل Odoo."],["توجد بطاقتان قديمتان لهما الرمز الضريبي نفسه. ماذا أفعل الآن؟","لا يغيّر التطبيق البطاقات القديمة. ادمجها بأداة Odoo الخاصة: حدد البطاقتين في **جهات الاتصال**، ثم **الإجراءات › دمج**."],["هل يعمل التطبيق مع الأشخاص (الرموز الضريبية الشخصية)؟","لا. يبحث فقط عن الشركات والفروع. يتم رفض رقم فيتنامي من 12 خانة (لشخص أو لنشاط تجاري منزلي) قبل إرسال أي شيء: أدخل هذه البيانات يدويًا. وفي بلدان أخرى، قد يكون للتاجر الفردي المعرف الضريبي أيضًا، وقد يكون الاسم المسجل هو اسم الشخص نفسه."],["ما الدول التي يبحث فيها التطبيق؟","فيتنام، والدول الـ27 في الاتحاد الأوروبي وأيرلندا الشمالية، والمملكة المتحدة، والنرويج، وسويسرا، وتايوان، واليابان، وأستراليا (انظر **الدول والمفاتيح**). بالنسبة للدول الأخرى، يُحفظ الرمز الضريبي كما تكتبه، ولا يعمل إلا فحص التكرار."],["شركة ألمانية أو إسبانية: هل تظهر فقط «Valid VAT number» دون اسم؟","تؤكد هذه الدول الرقم، لكنها لا تشارك الاسم. اكتب الاسم يدويًا."],["هل يكلّف أي شيء؟","لا. التطبيق مجاني والسجلات مجانية؛ بعضها يشترط الحصول على مفتاح مجاني."]],
                    } },
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your customers’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: anh chị đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên em không truy cập vào Odoo của anh chị, nên vui lòng không gửi mật khẩu hay dữ liệu khách hàng. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin poder resolverlo? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus clientes. Respondemos en un plazo de 2 días laborables.", fr: "Vous êtes toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez précisément le problème : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s’est passé à la place, le message d’erreur exact (une capture d’écran aide) et votre version et édition d’Odoo. Nous n’avons pas accès à votre Odoo ; merci de ne pas envoyer de mots de passe ni les données de vos clients. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت عالقًا؟ اكتب إلى **lienhe@minigate.com.vn** وصِف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلًا من ذلك، ورسالة الخطأ بالضبط (تفيد لقطة الشاشة)، وإصدار Odoo ونسخته. ليس لدينا وصول إلى Odoo الخاص بك، لذا يُرجى عدم إرسال كلمات المرور أو بيانات عملائك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
