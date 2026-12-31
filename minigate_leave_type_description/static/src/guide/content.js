/** @odoo-module **/
// Leave Type Description — text of the in-app Guide, English and Vietnamese side by side (MINIGATE guide frame 1.0).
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
    title: { en: "Leave Type Description Guide", vi: "Hướng dẫn Mô tả loại ngày nghỉ", es: "Guía de Leave Type Description", fr: "Guide de Leave Type Description", ar: "Leave Type Description: الدليل" },
    sub: { en: "Chapter → Topic → Task", vi: "Chương → Mục → Thao tác" },
    search: { en: "Search: …", vi: "Tìm: …" },
    print: { en: "Print this page", vi: "In trang này" },
    langTip: { en: "Change the language of this guide", vi: "Đổi ngôn ngữ của hướng dẫn" },
    chapter: { en: "Chapter", vi: "Chương" },
    topic: { en: "Topic", vi: "Mục" },
    task: { en: "Task", vi: "Thao tác" },
    step: { en: "Step", vi: "Bước" },
    sections: { en: "topics", vi: "mục" },
    heroTitle: { en: "How to use Leave Type Description", vi: "Cách dùng Mô tả loại ngày nghỉ", es: "Cómo usar Leave Type Description", fr: "Comment utiliser Leave Type Description", ar: "كيفية استخدام Leave Type Description" },
    heroText: {
        en: "Pick a chapter below or in the list on the left. Every task is shown step by step with pictures — click a picture to make it bigger. You can come back to this guide at any time from the menu **Guide** of the Time Off app.",
        vi: "Chọn một chương bên dưới hoặc ở danh sách bên trái. Mỗi thao tác có từng bước kèm hình — bấm vào hình để phóng to. Bạn mở lại hướng dẫn này bất cứ lúc nào ở menu **Hướng dẫn** của ứng dụng Ngày nghỉ.",
        es: "Elija un capítulo abajo o en la lista de la izquierda. Cada tarea se muestra paso a paso con imágenes; haga clic en una imagen para verla más grande. Puede volver a esta guía en cualquier momento desde el menú **Guía** de la aplicación Ausencias.",
        fr: "Choisissez un chapitre ci-dessous ou dans la liste à gauche. Chaque tâche est présentée étape par étape avec des images — cliquez sur une image pour l'agrandir. Vous pouvez revenir à ce guide à tout moment depuis le menu **Guide** de l'application Congés.",
        ar: "اختر فصلاً من الأسفل أو من القائمة على اليمين. تُعرض كل مهمة خطوة بخطوة مع صور — انقر على الصورة لتكبيرها. يمكنك العودة إلى هذا الدليل في أي وقت من القائمة **الدليل** في تطبيق الإجازات.",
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
                        en: "A time off type in Odoo has only a name: «Paid Time Off», «Sick Time Off», «Unpaid». Staff do not know when to use which one, what paper to bring or how many days before they must ask. They ask HR again, or choose the wrong type and the request comes back.",
                        vi: "Loại ngày nghỉ trong Odoo chỉ có tên: «Nghỉ phép năm», «Nghỉ ốm», «Nghỉ không lương». Nhân viên không biết khi nào dùng loại nào, cần giấy tờ gì, phải xin trước mấy ngày. Họ hỏi lại Nhân sự, hoặc chọn sai loại và đơn bị trả về.",
                        es: "Un tipo de ausencia en Odoo solo tiene un nombre: «Paid Time Off», «Sick Time Off», «Unpaid». Los empleados no saben cuándo usar cada uno, qué papeles presentar ni con cuántos días de antelación deben pedir la ausencia. Vuelven a preguntar a Recursos Humanos o eligen el tipo equivocado y la solicitud se devuelve.",
                        fr: "Dans Odoo, un type de congé n'a qu'un nom : « Paid Time Off », « Sick Time Off », « Unpaid ». Le personnel ne sait pas quand utiliser lequel, quels documents apporter ni combien de jours à l'avance il doit faire la demande. Il faut alors reposer la question aux RH, ou bien le mauvais type est choisi et la demande revient.",
                        ar: "نوع الإجازة في Odoo له اسم فقط: «Paid Time Off»، «Sick Time Off»، «Unpaid». لا يعرف الموظفون متى يستخدمون كل نوع، ولا الورق الذي يجب إحضاره، ولا قبل كم يوم يجب عليهم تقديم الطلب. فيسألون الموارد البشرية مرة أخرى، أو يختارون النوع الخطأ فيعود الطلب.",
                    } },
                    { p: {
                        en: "And when a manager approves a request that falls on a public holiday, Odoo only says «The following employees are not supposed to work during that period» — without the dates, the working schedule or the reason.",
                        vi: "Còn khi quản lý duyệt một đơn rơi vào ngày lễ, Odoo chỉ báo «The following employees are not supposed to work during that period» — không nói ngày nào, lịch làm việc nào, vì sao.",
                        es: "Y cuando un responsable aprueba una solicitud que cae en un día festivo, Odoo solo dice «Los siguientes empleados no deberían trabajar durante ese periodo», sin las fechas, el horario de trabajo ni el motivo.",
                        fr: "Et lorsqu'un responsable approuve une demande qui tombe un jour férié, Odoo indique seulement « Les employés suivants ne sont pas censés travailler pendant cette période » — sans les dates, les horaires de travail ni la raison.",
                        ar: "وعندما يوافق المدير على طلب يقع في عطلة رسمية، لا تقول Odoo إلا «The following employees are not supposed to work during that period» — دون التواريخ أو جدول العمل أو السبب.",
                    } },
                    { h: { en: "With this app", vi: "Khi có ứng dụng này", es: "Con esta aplicación", fr: "Avec cette application", ar: "مع هذا التطبيق" } },
                    { list: {
                        en: ["HR writes a **detailed description** for each time off type.",
                             "When an employee chooses the type on a request, the description is **shown on the request** at once.",
                             "The page **Time Off Rules** shows the general instructions of the company and every time off type with its description, for everybody.",
                             "When a request has no working day, the error says **who, which dates, which working schedule and why** (public holiday, other approved time off, or days off of the schedule)."],
                        vi: ["Nhân sự viết **mô tả chi tiết** cho từng loại ngày nghỉ.",
                             "Khi nhân viên chọn loại trên đơn, mô tả **hiện ngay trên đơn**.",
                             "Trang **Quy định nghỉ** gom hướng dẫn chung của công ty và mọi loại nghỉ kèm mô tả, ai cũng xem được.",
                             "Khi đơn không có ngày làm việc nào, câu báo lỗi nói rõ **ai, ngày nào, lịch làm việc nào và vì sao** (trùng ngày lễ, trùng đơn nghỉ khác đã duyệt, hay rơi vào ngày nghỉ của lịch)."],
                        es: ["Recursos Humanos escribe una **descripción detallada** para cada tipo de ausencia.","Cuando un empleado elige el tipo en una solicitud, la descripción **se muestra en la solicitud** de inmediato.","La página **Reglas de ausencias** muestra las instrucciones generales de la empresa y cada tipo de ausencia con su descripción, para todos.","Cuando una solicitud no tiene ningún día laborable, el error indica **quién, qué fechas, qué horario de trabajo y por qué** (día festivo, otra ausencia aprobada o días libres del horario)."],
                        fr: ["Les RH rédigent une **description détaillée** pour chaque type de congé.","Lorsqu'un employé choisit le type sur une demande, la description est **affichée sur la demande** immédiatement.","La page **Règles des congés** présente les instructions générales de l'entreprise et chaque type de congé avec sa description, pour tout le monde.","Lorsqu'une demande ne comprend aucun jour ouvré, le message d'erreur indique **qui, quelles dates, quels horaires de travail et pourquoi** (jour férié, autre congé approuvé, ou jours de repos de l'horaire)."],
                        ar: ["تكتب الموارد البشرية **وصفاً مفصلاً** لكل نوع إجازة.","عندما يختار الموظف النوع في الطلب، يُعرض الوصف **على الطلب** فوراً.","تعرض صفحة **قواعد الإجازات** التعليمات العامة للشركة وكل نوع إجازة مع وصفه، للجميع.","عندما لا يحتوي الطلب على يوم عمل، يذكر الخطأ **من، وأي التواريخ، وأي جدول عمل، ولماذا** (عطلة رسمية، أو إجازة أخرى معتمدة، أو أيام راحة في جدول العمل)."],
                    } },
                    { ok: {
                        en: "Nothing else changes: the number of days, the approval steps and the allocations work exactly as before.",
                        vi: "Ngoài ra không đổi gì: cách tính số ngày, các bước duyệt và việc cấp ngày nghỉ vẫn như cũ.",
                        es: "Nada más cambia: el número de días, los pasos de aprobación y las asignaciones funcionan exactamente igual que antes.",
                        fr: "Rien d’autre ne change : le nombre de jours, les étapes d’approbation et les allocations fonctionnent exactement comme avant.",
                        ar: "لا يتغير شيء آخر: عدد الأيام وخطوات الموافقة والمخصصات تعمل تماماً كما كانت من قبل.",
                    } },
                    { h: { en: "Who it is for", vi: "Dành cho ai", es: "Para quién es", fr: "À qui cela s’adresse", ar: "لمن هذا التطبيق" } },
                    { p: {
                        en: "HR, the managers who approve time off, and every employee who asks for time off.",
                        vi: "Nhân sự, quản lý duyệt nghỉ và mọi nhân viên xin nghỉ.",
                        es: "RRHH, los responsables que aprueban las ausencias y todos los empleados que piden ausencias.",
                        fr: "Les RH, les responsables qui approuvent les congés et chaque employé qui demande un congé.",
                        ar: "الموارد البشرية، والمديرون الذين يوافقون على الإجازات، وكل موظف يطلب إجازة.",
                    } },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 2
    {
        id: "write", icon: "pencil", roles: ["manager"],
        title: { en: "Write the descriptions", vi: "Viết mô tả", es: "Escriba las descripciones", fr: "Rédiger les descriptions", ar: "اكتب الأوصاف" },
        desc: { en: "For each time off type, and the general instructions.", vi: "Cho từng loại nghỉ và hướng dẫn chung.", es: "Para cada tipo de ausencia y para las instrucciones generales.", fr: "Pour chaque type de congé, et pour les instructions générales.", ar: "لكل نوع إجازة، وللتعليمات العامة." },
        sections: [
            {
                id: "type", icon: "tag", title: { en: "Describe a time off type", vi: "Mô tả một loại nghỉ", es: "Describa un tipo de ausencia", fr: "Décrire un type de congé", ar: "صِف نوع إجازة" },
                tasks: [
                    {
                        id: "type_form", title: { en: "Write the description", vi: "Viết mô tả", es: "Escriba la descripción", fr: "Rédiger la description", ar: "اكتب الوصف" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Open the time off type", vi: "Mở loại ngày nghỉ", es: "Abra el tipo de ausencia", fr: "Ouvrir le type de congé", ar: "افتح نوع الإجازة" },
                                t: {
                                    en: "Open [[Time Off › Configuration › Time Off Types]] (in Odoo 20: **Time Types**) and open a type, here **Wedding Leave**. At the bottom, in **Detailed Description** ((1)), write when to use it, the papers to bring and how many days before to ask. You can use bold text, lists and links. Press **Save**.",
                                    vi: "Mở [[Ngày nghỉ › Cấu hình › Loại ngày nghỉ]] (Odoo 20: **Time Types**) rồi mở một loại, ở đây là **Wedding Leave**. Ở cuối phiếu, trong **Mô tả chi tiết** ((1)), viết khi nào dùng, cần giấy tờ gì, xin trước mấy ngày. Có thể in đậm, gạch đầu dòng, chèn liên kết. Bấm **Lưu**.",
                                    es: "Abra [[Ausencias › Configuración › Tipos de ausencia]] (en Odoo 20: **Tipos de tiempo**) y abra un tipo, aquí **Permiso por boda**. Al final, en **Descripción detallada** ((1)), escriba cuándo usarlo, los documentos que hay que presentar y con cuántos días de antelación pedirlo. Puede usar texto en negrita, listas y enlaces. Pulse **Guardar**.",
                                    fr: "Ouvrez [[Congés › Configuration › Types de congés]] (dans Odoo 20 : **Types d’entrée de travail**) et ouvrez un type, ici **Congé de mariage**. En bas, dans **Description détaillée** ((1)), indiquez quand l’utiliser, les documents à apporter et combien de jours avant le demander. Vous pouvez utiliser du texte en gras, des listes et des liens. Cliquez sur **Enregistrer**.",
                                    ar: "افتح [[الإجازات › التهيئة › أنواع الإجازات]] (في Odoo 20: **أنواع الوقت**) وافتح نوعاً، مثل **Wedding Leave**. في الأسفل، في **الوصف المفصّل** ((1))، اكتب متى يُستخدم النوع، والأوراق التي يجب إحضارها، وقبل كم يوم يجب تقديم الطلب. يمكنك استخدام النص العريض والقوائم والروابط. اضغط **حفظ**.",
                                },
                                img: "type_form",
                                legend: [
                                    { en: "**Detailed Description**", vi: "**Mô tả chi tiết**", es: "**Descripción detallada**", fr: "**Description détaillée**", ar: "**الوصف المفصّل**" },
                                ],
                            } },
                            { tip: {
                                en: "Your Odoo has several languages? Write the description in each language with its language button, like any other text of Odoo.",
                                vi: "Odoo của bạn dùng nhiều ngôn ngữ? Viết mô tả cho từng ngôn ngữ bằng nút ngôn ngữ của ô, giống mọi chữ khác của Odoo.",
                                es: "¿Su Odoo tiene varios idiomas? Escriba la descripción en cada idioma con su botón de idioma, como cualquier otro texto de Odoo.",
                                fr: "Votre Odoo utilise plusieurs langues ? Rédigez la description dans chaque langue avec son bouton de langue, comme pour tout autre texte d’Odoo.",
                                ar: "هل لديك عدة لغات في Odoo؟ اكتب الوصف بكل لغة من خلال زر اللغة الخاص بها، مثل أي نص آخر في Odoo.",
                            } },
                        ],
                    },
                ],
            },
            {
                id: "rules", icon: "book-open", title: { en: "General instructions", vi: "Hướng dẫn chung", es: "Instrucciones generales", fr: "Instructions générales", ar: "التعليمات العامة" },
                tasks: [
                    {
                        id: "rules_edit", title: { en: "Write the general instructions", vi: "Viết hướng dẫn chung", es: "Escriba las instrucciones generales", fr: "Rédiger les instructions générales", ar: "اكتب التعليمات العامة" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Open Time Off Rules", vi: "Mở Quy định nghỉ", es: "Abra Reglas de ausencias", fr: "Ouvrir les Règles des congés", ar: "افتح قواعد الإجازات" },
                                t: {
                                    en: "Open [[Time Off › My Time › Time Off Rules]]. Time Off managers can write in **General instructions** ((1)): who approves, how to ask when you are sick, who to call. Press **Save instructions** ((2)). Below, every time off type is listed with its description ((3)).",
                                    vi: "Mở [[Ngày nghỉ › Không gian của tôi › Quy định nghỉ]]. Quản lý Ngày nghỉ viết được vào **Hướng dẫn chung** ((1)): ai duyệt, ốm đột xuất thì báo thế nào, gọi ai. Bấm **Lưu hướng dẫn** ((2)). Bên dưới là mọi loại nghỉ kèm mô tả ((3)).",
                                    es: "Abra [[Ausencias › Mi tiempo › Reglas de ausencias]]. Los responsables de ausencias pueden escribir en **Instrucciones generales** ((1)): quién aprueba, cómo pedir ausencia cuando está enfermo y a quién llamar. Pulse **Guardar instrucciones** ((2)). Debajo aparece cada tipo de ausencia con su descripción ((3)).",
                                    fr: "Ouvrez [[Congés › Mon temps › Règles des congés]]. Les responsables des congés peuvent écrire dans **Instructions générales** ((1)) : qui approuve, comment demander un congé en cas de maladie, qui appeler. Cliquez sur **Enregistrer les instructions** ((2)). En dessous, chaque type de congé est listé avec sa description ((3)).",
                                    ar: "افتح [[الإجازات › وقتي › قواعد الإجازات]]. يستطيع مديرو الإجازات الكتابة في **التعليمات العامة** ((1)): من يوافق، وكيف تطلب الإجازة عند المرض، ومن تتصل به. اضغط **حفظ التعليمات** ((2)). وفي الأسفل، تظهر كل أنواع الإجازات مع أوصافها ((3)).",
                                },
                                img: "rules",
                                legend: [
                                    { en: "**General instructions**", vi: "**Hướng dẫn chung**", es: "**Instrucciones generales**", fr: "**Instructions générales**", ar: "**التعليمات العامة**" },
                                    { en: "**Save instructions**", vi: "**Lưu hướng dẫn**", es: "**Guardar instrucciones**", fr: "**Enregistrer les instructions**", ar: "**حفظ التعليمات**" },
                                    { en: "Every time off type with its description", vi: "Mọi loại nghỉ kèm mô tả", es: "Cada tipo de ausencia con su descripción", fr: "Chaque type de congé avec sa description", ar: "كل نوع إجازة مع وصفه" },
                                ],
                            } },
                            { ok: {
                                en: "Employees see the same page, but they cannot change it.",
                                vi: "Nhân viên thấy cùng trang này nhưng không sửa được.",
                                es: "Los empleados ven la misma página, pero no pueden cambiarla.",
                                fr: "Les employés voient la même page, mais ils ne peuvent pas la modifier.",
                                ar: "يرى الموظفون الصفحة نفسها، لكنهم لا يستطيعون تغييرها.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 3
    {
        id: "staff", icon: "users", roles: ["user"],
        title: { en: "What employees see", vi: "Nhân viên thấy gì", es: "Lo que ven los empleados", fr: "Ce que voient les employés", ar: "ما يراه الموظفون" },
        desc: { en: "The description on the request.", vi: "Mô tả hiện trên đơn.", es: "La descripción en la solicitud.", fr: "La description sur la demande.", ar: "الوصف الظاهر في الطلب." },
        sections: [
            {
                id: "request", icon: "calendar", title: { en: "Ask for time off", vi: "Xin nghỉ", es: "Pedir una ausencia", fr: "Demander un congé", ar: "طلب إجازة" },
                tasks: [
                    {
                        id: "request_new", title: { en: "Choose the type", vi: "Chọn loại nghỉ", es: "Elija el tipo", fr: "Choisir le type", ar: "اختر النوع" }, roles: ["user"],
                        blocks: [
                            { step: {
                                title: { en: "The description appears", vi: "Mô tả hiện ra", es: "Aparece la descripción", fr: "La description s’affiche", ar: "يظهر الوصف" },
                                t: {
                                    en: "Create a time off request as usual, for example from [[Time Off › My Time]]. Choose the type ((1)): its description is shown at once at the top of the request ((2)). Read it, then fill in the dates and submit.",
                                    vi: "Tạo đơn nghỉ như thường lệ, ví dụ từ [[Ngày nghỉ › Không gian của tôi]]. Chọn loại nghỉ ((1)): mô tả của loại đó hiện ngay ở đầu đơn ((2)). Đọc xong thì chọn ngày và gửi đơn.",
                                    es: "Cree una solicitud de ausencia como de costumbre, por ejemplo desde [[Ausencias › Mi tiempo]]. Elija el tipo ((1)): su descripción se muestra enseguida en la parte superior de la solicitud ((2)). Léala, luego rellene las fechas y envíe la solicitud.",
                                    fr: "Créez une demande de congé comme d’habitude, par exemple depuis [[Congés › Mon temps]]. Choisissez le type ((1)) : sa description s’affiche tout de suite en haut de la demande ((2)). Lisez-la, puis indiquez les dates et envoyez la demande.",
                                    ar: "أنشئ طلب إجازة كالمعتاد، مثلاً من [[الإجازات › وقتي]]. اختر النوع ((1)): يظهر وصفه فوراً في أعلى الطلب ((2)). اقرأه، ثم املأ التواريخ وأرسل الطلب.",
                                },
                                img: "request",
                                legend: [
                                    { en: "The time off type", vi: "Loại ngày nghỉ", es: "El tipo de ausencia", fr: "Le type de congé", ar: "نوع الإجازة" },
                                    { en: "Its description", vi: "Mô tả của loại đó", es: "Su descripción", fr: "Sa description", ar: "وصفه" },
                                ],
                            } },
                            { tip: {
                                en: "A type without a description shows nothing extra.",
                                vi: "Loại chưa có mô tả thì không hiện gì thêm.",
                                es: "Un tipo sin descripción no muestra nada adicional.",
                                fr: "Un type sans description n’affiche rien de plus.",
                                ar: "النوع الذي لا يحمل وصفاً لا يظهر فيه أي شيء إضافي.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 4
    {
        id: "approve", icon: "circle-check", roles: ["manager"],
        title: { en: "Clear approval errors", vi: "Lỗi duyệt rõ ràng", es: "Errores de aprobación claros", fr: "Des erreurs d’approbation claires", ar: "توضيح أخطاء الموافقة" },
        desc: { en: "Know why a request cannot be approved.", vi: "Biết vì sao đơn không duyệt được.", es: "Sepa por qué no se puede aprobar una solicitud.", fr: "Comprendre pourquoi une demande ne peut pas être approuvée.", ar: "اعرف سبب تعذر الموافقة على الطلب." },
        sections: [
            {
                id: "error", icon: "triangle-alert", title: { en: "A request with no working day", vi: "Đơn không có ngày làm việc", es: "Una solicitud sin día laborable", fr: "Une demande sans jour ouvré", ar: "طلب بلا يوم عمل" },
                tasks: [
                    {
                        id: "error_dialog", title: { en: "Read the message", vi: "Đọc câu báo lỗi", es: "Lea el mensaje", fr: "Lisez le message", ar: "اقرأ الرسالة" }, roles: ["manager"],
                        blocks: [
                            { step: {
                                title: { en: "Approve, and read why it is blocked", vi: "Bấm duyệt và đọc lý do", es: "Apruebe y lea por qué está bloqueada", fr: "Approuvez, et lisez pourquoi c’est bloqué", ar: "اضغط موافقة، واقرأ سبب الحظر" },
                                t: {
                                    en: "Here **Mai Nguyen** asked for a day that is a public holiday. When you press **Approve** or **Validate**, the message ((1)) says who, the dates, the working schedule and the reason: the public holiday **Founding Day**.",
                                    vi: "Ở đây **Mai Nguyen** xin nghỉ đúng ngày lễ. Khi bấm **Phê duyệt** hoặc **Xác thực**, câu báo lỗi ((1)) nói rõ ai, ngày nào, lịch làm việc nào và lý do: trùng ngày lễ **Founding Day**.",
                                    es: "Aquí **Mai Nguyen** pidió un día que es festivo. Al pulsar **Aprobar** o **Validar**, el mensaje ((1)) indica quién es, las fechas, el horario de trabajo y el motivo: el festivo **Día de la Fundación**.",
                                    fr: "Ici **Mai Nguyen** a demandé un congé pour un jour férié. Quand vous cliquez sur **Approuver** ou **Valider**, le message ((1)) indique qui, les dates, les horaires de travail et la raison : le jour férié **Founding Day**.",
                                    ar: "هنا طلبت **Mai Nguyen** إجازة في يوم هو عطلة رسمية. عندما تضغط **موافقة** أو **تصديق**، تذكر الرسالة ((1)) الموظف والتواريخ وجدول العمل والسبب: العطلة الرسمية **Founding Day**.",
                                },
                                img: "error",
                                legend: [
                                    { en: "Who, which dates, which schedule, why", vi: "Ai, ngày nào, lịch nào, vì sao", es: "Quién, qué fechas, qué horario y por qué", fr: "Qui, quelles dates, quel horaire, pourquoi", ar: "من، وأي تواريخ، وأي جدول، ولماذا" },
                                ],
                            } },
                            { p: {
                                en: "Other reasons it can give: **other approved time off** of the same employee on those days, or **days off in the working schedule** (for example Saturday and Sunday).",
                                vi: "Các lý do khác có thể gặp: **trùng đơn nghỉ khác đã duyệt** của chính nhân viên đó, hoặc **các ngày này là ngày nghỉ trong lịch làm việc** (ví dụ thứ Bảy, Chủ nhật).",
                                es: "Otros motivos que puede dar: **otras ausencias aprobadas** del mismo empleado en esos días, o **días libres en el horario de trabajo** (por ejemplo, sábado y domingo).",
                                fr: "Autres raisons possibles : **autres congés approuvés** du même employé ces jours-là, ou **jours de repos de l'horaire de travail** (par exemple samedi et dimanche).",
                                ar: "أسباب أخرى قد يعرضها: **إجازة معتمدة أخرى** للموظف نفسه في تلك الأيام، أو **أيام عطلة في جدول العمل** (مثل السبت والأحد).",
                            } },
                            { ok: {
                                en: "Change the dates of the request, or refuse it. Requests with working days are approved as usual.",
                                vi: "Hãy đổi ngày của đơn hoặc từ chối đơn. Đơn có ngày làm việc vẫn duyệt bình thường.",
                                es: "Cambie las fechas de la solicitud o rechácela. Las solicitudes con días laborables se aprueban como de costumbre.",
                                fr: "Modifiez les dates de la demande, ou refusez-la. Les demandes avec des jours ouvrés sont approuvées comme d'habitude.",
                                ar: "غيّر تواريخ الطلب، أو ارفضه. تُعتمد الطلبات التي تحتوي على أيام عمل كالمعتاد.",
                            } },
                        ],
                    },
                ],
            },
        ],
    },
    // ------------------------------------------------------------------------------------------------ 5
    {
        id: "help", icon: "life-buoy", roles: ["all"],
        title: { en: "Questions & help", vi: "Hỏi đáp & hỗ trợ", es: "Preguntas y ayuda", fr: "Questions et aide", ar: "الأسئلة والمساعدة" },
        desc: { en: "Common questions and how to contact MINIGATE.", vi: "Câu hỏi thường gặp và cách liên hệ MINIGATE.", es: "Preguntas frecuentes y cómo contactar con MINIGATE.", fr: "Questions fréquentes et comment contacter MINIGATE.", ar: "الأسئلة الشائعة وكيفية التواصل مع MINIGATE." },
        sections: [
            {
                id: "install", icon: "download", title: { en: "Install the app", vi: "Cài ứng dụng", es: "Instalar la aplicación", fr: "Installer l'application", ar: "تثبيت التطبيق" },
                blocks: [
                    { p: {
                        en: "Open [[Apps]], remove the **Apps** filter, search for **Leave Type Description** and press **Activate**. The Time Off app is needed. Nothing else to set up.",
                        vi: "Mở [[Ứng dụng]], bỏ bộ lọc **Ứng dụng**, tìm **Leave Type Description** rồi bấm **Kích hoạt**. Cần có ứng dụng Ngày nghỉ. Không phải cài đặt gì thêm.",
                        es: "Abra [[Aplicaciones]], quite el filtro **Aplicaciones**, busque **Leave Type Description** y pulse **Activar**. Se necesita la aplicación Ausencias. No hay que configurar nada más.",
                        fr: "Ouvrez [[Apps]], retirez le filtre **Apps**, recherchez **Leave Type Description** et cliquez sur **Activer**. L'application Congés est nécessaire. Rien d'autre à configurer.",
                        ar: "افتح [[التطبيقات]]، وأزل فلتر **التطبيقات**، وابحث عن **Leave Type Description**، ثم اضغط **تفعيل**. يلزم تطبيق الإجازات. لا يوجد شيء آخر للإعداد.",
                    } },
                ],
            },
            {
                id: "faq", icon: "circle-help", title: { en: "Questions", vi: "Câu hỏi", es: "Preguntas", fr: "Questions", ar: "الأسئلة" },
                blocks: [
                    { faq: {
                        en: [["Does it change how days are counted?", "No. It only adds text and a clearer message. Days, allocations and approval steps work as before."],
                             ["Who can change the general instructions?", "Time Off managers. Everybody else can read the page."],
                             ["Which errors are made clearer?", "The error when a request has no working day (public holiday, other time off, days off of the schedule). Other errors of Odoo already give the names and dates and are not changed."],
                             ["Does it need internet?", "No. Everything runs in your own Odoo."]],
                        vi: [["Ứng dụng có đổi cách tính ngày nghỉ không?", "Không. Chỉ thêm chữ mô tả và câu báo lỗi rõ hơn. Số ngày, cấp phép và các bước duyệt vẫn như cũ."],
                             ["Ai sửa được hướng dẫn chung?", "Quản lý Ngày nghỉ. Mọi người khác chỉ xem."],
                             ["Lỗi nào được nói rõ hơn?", "Lỗi khi đơn không có ngày làm việc nào (trùng ngày lễ, trùng đơn nghỉ khác, rơi vào ngày nghỉ của lịch). Các lỗi khác của Odoo vốn đã nêu tên và ngày nên giữ nguyên."],
                             ["Có cần mạng không?", "Không. Mọi thứ chạy ngay trên Odoo của bạn."]],
                        es: [["¿Cambia la forma de contar los días?","No. Solo añade texto y un mensaje más claro. Los días, las asignaciones y los pasos de aprobación funcionan como antes."],["¿Quién puede cambiar las instrucciones generales?","Los responsables de Ausencias. Los demás pueden leer la página."],["¿Qué errores se aclaran?","El error cuando una solicitud no tiene ningún día laborable (festivo, otra ausencia, días libres del horario). Otros errores de Odoo ya muestran los nombres y las fechas y no se cambian."],["¿Necesita internet?","No. Todo funciona en su propio Odoo."]],
                        fr: [["Cela change-t-il le calcul des jours ?","Non. L'application ajoute seulement du texte et un message plus clair. Les jours, les allocations et les étapes d'approbation fonctionnent comme avant."],["Qui peut modifier les instructions générales ?","Les responsables des Congés. Les autres utilisateurs peuvent seulement lire la page."],["Quelles erreurs sont rendues plus claires ?","L'erreur lorsqu'une demande ne comporte aucun jour ouvré (jour férié, autre congé, jours de repos de l'horaire). Les autres erreurs d'Odoo indiquent déjà les noms et les dates et ne sont pas modifiées."],["Faut-il une connexion internet ?","Non. Tout fonctionne dans votre propre Odoo."]],
                        ar: [["هل يغيّر طريقة احتساب الأيام؟","لا. يضيف نصًا ورسالة أوضح فقط. تعمل الأيام والمخصصات وخطوات الاعتماد كما كانت من قبل."],["من يستطيع تغيير التعليمات العامة؟","مديرو الإجازات. يستطيع الجميع قراءة الصفحة."],["ما الأخطاء التي تصبح أوضح؟","الخطأ الذي يظهر عندما لا يحتوي الطلب على يوم عمل (عطلة رسمية، أو إجازة أخرى، أو أيام عطلة في الجدول). أخطاء Odoo الأخرى تعرض بالفعل الأسماء والتواريخ ولا تتغير."],["هل يحتاج إلى إنترنت؟","لا. كل شيء يعمل داخل Odoo الخاص بك."]],
                    } },
                ],
            },
            {
                id: "contact", icon: "life-buoy", title: { en: "Contact MINIGATE", vi: "Liên hệ MINIGATE", es: "Contactar con MINIGATE", fr: "Contacter MINIGATE", ar: "التواصل مع MINIGATE" },
                blocks: [
                    { ok: { en: "Still stuck? Write to **lienhe@minigate.com.vn** and describe the problem precisely: what you did (menu and buttons, step by step), what you expected, what happened instead, the exact error message (a screenshot helps) and your Odoo version and edition. We have no access to your Odoo, so please do not send passwords or your employees’ data. We reply within 2 working days.", vi: "Vẫn chưa được? Gửi thư cho **lienhe@minigate.com.vn** và mô tả lỗi cụ thể: bạn đã làm gì (menu, nút bấm, từng bước), mong đợi điều gì, thực tế xảy ra thế nào, câu báo lỗi nguyên văn (kèm ảnh chụp màn hình càng tốt) và bản Odoo đang dùng (Community/Enterprise, số bản). Bên mình không truy cập vào Odoo của bạn, nên vui lòng không gửi mật khẩu hay dữ liệu nhân viên. MINIGATE trả lời trong 2 ngày làm việc.", es: "¿Sigue sin funcionar? Escriba a **lienhe@minigate.com.vn** y describa el problema con precisión: qué hizo (menú y botones, paso a paso), qué esperaba, qué ocurrió en su lugar, el mensaje de error exacto (una captura de pantalla ayuda) y su versión y edición de Odoo. No tenemos acceso a su Odoo, así que no envíe contraseñas ni datos de sus empleados. Respondemos en 2 días laborables.", fr: "Vous êtes toujours bloqué ? Écrivez à **lienhe@minigate.com.vn** et décrivez précisément le problème : ce que vous avez fait (menu et boutons, étape par étape), ce que vous attendiez, ce qui s'est passé à la place, le message d'erreur exact (une capture d'écran aide) et votre version et édition d'Odoo. Nous n'avons pas accès à votre Odoo, merci donc de ne pas envoyer de mots de passe ni les données de vos employés. Nous répondons sous 2 jours ouvrés.", ar: "ما زلت عالقًا؟ اكتب إلى **lienhe@minigate.com.vn** وصف المشكلة بدقة: ما الذي فعلته (القائمة والأزرار، خطوة بخطوة)، وما الذي توقعته، وما الذي حدث بدلاً من ذلك، ونص رسالة الخطأ بالضبط (لقطة الشاشة تساعد)، ونسخة Odoo وإصدارها. ليس لدينا وصول إلى Odoo الخاص بك، لذا لا ترسل كلمات المرور أو بيانات موظفيك. نرد خلال 2 من أيام العمل." } },
                ],
            },
        ],
    },
];
