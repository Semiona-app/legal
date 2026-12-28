/**
 * Semiona legal — long-form document content, both languages.
 *
 * Each document is an ordered list of sections; each section is an ordered
 * list of blocks. The <LegalDoc> component renders these and auto-builds the
 * table of contents from section ids + headings. Keep AR and EN section ids
 * identical and in the same order so the shared TOC and deep-links line up.
 *
 * NOTE: This is a thorough, product-specific template written to reflect how
 * the Semiona app actually works. It is not a substitute for review by a
 * qualified lawyer before publication in a specific jurisdiction.
 */
import type { Lang } from "@/lib/i18n";

export type DocSlug = "privacy" | "terms" | "account-deletion";

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "h3"; text: string }
  | { type: "note"; text: string }
  | { type: "steps"; items: string[] };

export type Section = { id: string; heading: string; blocks: Block[] };

export type LegalDocument = {
  slug: DocSlug;
  title: string;
  intro: string;
  sections: Section[];
};

/* ════════════════════════════════════════════════════════════════════
   PRIVACY POLICY
   ════════════════════════════════════════════════════════════════════ */

const privacyAr: LegalDocument = {
  slug: "privacy",
  title: "سياسة الخصوصية",
  intro:
    "خصوصيتك مسؤولية بنأخذها على محمل الجد. توضح هذه السياسة أنواع البيانات التي يجمعها تطبيق سيميونا («التطبيق»، «الخدمة»، «نحن»)، وكيف نستخدمها ونحميها، وما هي حقوقك في التحكم بها. باستخدامك للتطبيق فأنت توافق على الممارسات الموضحة هنا.",
  sections: [
    {
      id: "who-we-are",
      heading: "1. من نحن",
      blocks: [
        {
          type: "p",
          text: "سيميونا منصة تجمع بين الشبكة الاجتماعية والسوق الإلكتروني: منشورات وتفاعل، متاجر ومنتجات وإعلانات مبوّبة، محادثات فورية، مسابقات وجوائز، ومحفظة مدمجة بنقاط ومكافآت. مطوّر التطبيق ومشغّل الخدمة هو الجهة المسؤولة عن معالجة بياناتك («المتحكّم في البيانات»).",
        },
        {
          type: "p",
          text: "تسري هذه السياسة على تطبيقات سيميونا لأنظمة iOS و Android وأي مواقع أو خدمات مرتبطة بها.",
        },
      ],
    },
    {
      id: "data-we-collect",
      heading: "2. البيانات التي نجمعها",
      blocks: [
        {
          type: "h3",
          text: "أ. بيانات تقدّمها أنت",
        },
        {
          type: "ul",
          items: [
            "بيانات الحساب: الاسم، البريد الإلكتروني، رقم الهاتف، كلمة المرور (مُشفّرة)، صورة الملف الشخصي، والدولة.",
            "بيانات التحقق من الهوية (KYC): صورة وثيقة هوية رسمية، الاسم الكامل، وتاريخ الميلاد — تُطلب فقط عند الاشتراك في الميزات التي تتطلب توثيقًا.",
            "المحتوى الذي تنشئه: المنشورات، الصور والفيديوهات، المنتجات وإعلانات البيع، التعليقات، والمشاركات في المسابقات.",
            "الرسائل: محتوى المحادثات الفورية مع المستخدمين الآخرين والمتاجر.",
            "بيانات المعاملات: عمليات الشحن والشراء عبر المحفظة، والنقاط والمكافآت.",
          ],
        },
        {
          type: "h3",
          text: "ب. بيانات تُجمع تلقائيًا",
        },
        {
          type: "ul",
          items: [
            "بيانات الجهاز: نوع الجهاز ونظام التشغيل، مُعرّف الجهاز، ولغة النظام.",
            "بيانات الاستخدام: الصفحات والميزات التي تتفاعل معها، ومقاييس أداء التطبيق.",
            "رمز الإشعارات (Push Token) لإرسال إشعارات فورية عبر Firebase Cloud Messaging.",
            "الدولة والمنطقة العامة — تُستخدم لتخصيص المحتوى واستهداف الإعلانات؛ لا نتتبّع موقعك الجغرافي الدقيق في الخلفية.",
          ],
        },
        {
          type: "h3",
          text: "ج. بيانات من أطراف ثالثة",
        },
        {
          type: "p",
          text: "عند تسجيل الدخول عبر Google أو Apple، نستلم منهم اسمك وبريدك الإلكتروني ومُعرّفًا فريدًا لإنشاء حسابك. وعند ربط حساب Discord، نستلم مُعرّف حسابك لمنحك الأدوار المرتبطة باشتراكك.",
        },
      ],
    },
    {
      id: "how-we-use",
      heading: "3. كيف نستخدم بياناتك",
      blocks: [
        {
          type: "ul",
          items: [
            "تشغيل التطبيق وإنشاء حسابك وتسجيل دخولك وحفظ تفضيلاتك.",
            "عرض المنشورات والمنتجات والمحادثات، وتمكين البيع والشراء والدفع عبر المحفظة.",
            "التحقق من هويتك عند الحاجة لمنع الاحتيال وحماية المعاملات.",
            "تخصيص المحتوى والاقتراحات والإعلانات بناءً على اهتماماتك ودولتك والفئة العمرية.",
            "إرسال الإشعارات التشغيلية (رسائل، طلبات، تحديثات الطلبات، تذكيرات الاشتراك).",
            "قياس الأداء وتحسين التطبيق واكتشاف الأعطال ومنع إساءة الاستخدام.",
            "مراجعة البلاغات وتطبيق شروط الاستخدام، بما في ذلك مراجعة المحادثات المُبلَّغ عنها بالذكاء الاصطناعي وحظر الأجهزة (راجع البند 4).",
            "الامتثال للالتزامات القانونية والاستجابة للطلبات المشروعة من الجهات المختصة.",
          ],
        },
      ],
    },
    {
      id: "moderation",
      heading: "4. السلامة والإشراف ومنع الاحتيال",
      blocks: [
        {
          type: "p",
          text: "للحفاظ على أمان مستخدمي سيميونا وتطبيق شروط الاستخدام، نستخدم الإجراءات الموضّحة أدناه، استنادًا إلى مصلحتنا المشروعة في حماية المستخدمين وتطبيق الشروط.",
        },
        {
          type: "h3",
          text: "أ. مراجعة المحادثات المُبلَّغ عنها بالذكاء الاصطناعي",
        },
        {
          type: "p",
          text: "عندما يُبلِّغ شخصان مختلفان على الأقل عن الحساب نفسه خلال 7 أيام (تحدّد إدارة سيميونا هذا العدد وهذه المدة)، أو عندما يطلب ذلك أحد مشرفي سيميونا في بلاغ محدّد، قد تُجرى مراجعة آلية بالذكاء الاصطناعي لهذا البلاغ.",
        },
        {
          type: "ul",
          items: [
            "ما الذي يُقرأ: الرسائل المتبادلة بين صاحب البلاغ والحساب المُبلَّغ عنه فقط، في محادثة مباشرة أو محادثة متجر بينهما. لا تُقرأ المحادثات الجماعية مطلقًا، ولا رسائل أي شخص آخر.",
            "اكتشاف الرسائل المزعجة (Spam): تستخدم المراجعة أيضًا عددَ المحادثات الأخرى التي أرسل إليها الحساب المُبلَّغ عنه الرسالة نفسها حرفيًا. لا تُقرأ تلك المحادثات ولا تُعرض؛ يُستخدم العدد فقط.",
            "من يُجري المراجعة: مزوّد خدمات ذكاء اصطناعي (Anthropic) يعمل معالجًا للبيانات لصالحنا ووفق تعليماتنا. لا تُرسَل الأسماء ولا أسماء المستخدمين ولا أرقام الهواتف ولا عناوين البريد الإلكتروني، ويظهر الطرفان فقط بوصفهما «المُبلِّغ» و«المُبلَّغ عنه». وبموجب اتفاقنا مع المزوّد، لا يستخدم هذه البيانات لتدريب نماذجه.",
            "النتيجة: تنتهي المراجعة إلى واحدة من: سليم، أو رسائل مزعجة، أو مخالفة، أو غير مؤكَّد، مع تحديد الرسائل التي استندت إليها.",
            "ما قد يترتّب عليها: قد تؤدي الرسائل المزعجة الواضحة أو المخالفة الواضحة إلى تعليق مؤقت تلقائي للحساب، أما الحظر الدائم فيقرّره دائمًا شخص من فريقنا. وتُحال إلى مشرف بشري الحالاتُ غير المؤكَّدة، والحسابات الموثَّقة أو المشتركة، والبلاغات المتعلقة بالتهديد أو إيذاء النفس.",
            "السجلات: تُسجَّل كل مراجعة (من طلبها، وسببها، والقرار المتّخذ). وتُخزَّن الرسائل المقتبسة مشفّرةً، ولا يُحتفظ بها إلا بالقدر اللازم لمعالجة الحالة وأي تظلّم بشأنها — لمدة أقصاها 12 شهرًا، أو أقل.",
            "التظلّم: إذا عُلّق حسابك أو حُظر، يمكنك تقديم تظلّم من داخل التطبيق، ويتولّى مراجعته شخص من فريقنا. وتُتجاهل أي رسائل موجّهة إلى الذكاء الاصطناعي بقصد التأثير على نتيجة المراجعة.",
          ],
        },
        {
          type: "h3",
          text: "ب. الحظر على مستوى الجهاز",
        },
        {
          type: "p",
          text: "إذا حظر أحد المشرفين حسابًا بسبب مخالفة جسيمة، فيجوز له أيضًا حظر الجهاز، لمنع عودة الشخص نفسه بحساب جديد.",
        },
        {
          type: "ul",
          items: [
            "آلية العمل: نستخدم Google Play Integrity (ميزة Device Recall) على Android، و Apple DeviceCheck على iOS. تتيح لنا هاتان الخدمتان حفظ علامة صغيرة خاصة بالجهاز لدى Google أو Apple تبقى حتى بعد إعادة تثبيت التطبيق أو إعادة ضبط الجهاز. ولا نجمع لهذا الغرض رقم IMEI ولا عنوان MAC ولا الرقم التسلسلي ولا المُعرّف الإعلاني.",
            "الأثر: لا يمكن من الجهاز المحظور إنشاء حسابات أو تسجيل الدخول إليها، ويظهر للشخص سبب الحظر وطريقة التظلّم.",
            "قرار بشري: لا يحظر الجهازَ إلا شخص من فريقنا، ولا تحظره المراجعة الآلية أبدًا، ويمكن رفع الحظر عن الجهاز من لوحة الإدارة.",
            "الحدّ من تكرار التسجيل: بشكل منفصل، يستخدم التطبيق مُعرّفًا للجهاز خاصًا بالتطبيق وحده للحدّ من تكرار إنشاء الحسابات من الجهاز نفسه، ويُخزَّن على خوادمنا بعد تحويله إلى قيمة مُعمّاة (Hash).",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      heading: "5. الأساس القانوني للمعالجة",
      blocks: [
        {
          type: "p",
          text: "نعالج بياناتك بناءً على: تنفيذ العقد بيننا (تقديم الخدمة)، وموافقتك (مثل الإشعارات والإعلانات المخصّصة)، والمصلحة المشروعة (تحسين الخدمة ومنع الاحتيال وحماية المستخدمين وتطبيق الشروط)، والامتثال للالتزامات القانونية. يمكنك سحب موافقتك في أي وقت من إعدادات التطبيق.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "6. مشاركة البيانات",
      blocks: [
        {
          type: "p",
          text: "لا نبيع بياناتك الشخصية. نشارك حدًّا أدنى منها فقط في الحالات التالية:",
        },
        {
          type: "ul",
          items: [
            "مع مستخدمين آخرين: يظهر ملفك العام ومنشوراتك ومنتجاتك للآخرين حسب إعداداتك؛ وتصل رسائلك للطرف الذي تراسله.",
            "مع مزوّدي الخدمة: استضافة وبنية تحتية، Firebase (المصادقة والإشعارات)، Pusher (المحادثات الفورية)، ومعالج المدفوعات (Stripe) لإتمام عمليات الدفع، ومزوّد ذكاء اصطناعي (Anthropic) لمراجعة البلاغات، و Google Play Integrity و Apple DeviceCheck لحظر الأجهزة (راجع البند 4).",
            "لأسباب قانونية: عند وجود التزام قانوني أو طلب رسمي، أو لحماية حقوقنا وسلامة المستخدمين.",
            "في حالات نقل الملكية: كجزء من اندماج أو استحواذ مع إخطارك مسبقًا.",
          ],
        },
        {
          type: "note",
          text: "لا يطّلع معالج المدفوعات على تخزيننا لبيانات بطاقتك الكاملة؛ تُعالَج بيانات الدفع بشكل آمن لدى المزوّد المتخصص.",
        },
      ],
    },
    {
      id: "security",
      heading: "7. حماية البيانات",
      blocks: [
        {
          type: "ul",
          items: [
            "تُنقل جميع الاتصالات عبر قنوات مشفّرة (HTTPS/TLS) مع التحقق من سلسلة الثقة في إصدارات النشر.",
            "تُخزَّن الرموز والبيانات الحساسة عبر التخزين الآمن للنظام (Keychain / Keystore).",
            "نطبّق ضوابط وصول ومراجعات أمنية دورية وفق أفضل الممارسات.",
          ],
        },
        {
          type: "p",
          text: "رغم ذلك، لا توجد وسيلة نقل أو تخزين آمنة بنسبة 100٪؛ ونعمل باستمرار على تقليل المخاطر إلى أدنى حد.",
        },
      ],
    },
    {
      id: "retention",
      heading: "8. مدة الاحتفاظ بالبيانات",
      blocks: [
        {
          type: "p",
          text: "نحتفظ ببياناتك طالما كان حسابك نشطًا أو بالقدر اللازم لتقديم الخدمة. عند حذف الحساب تُحذف بياناتك خلال فترة السماح المذكورة في صفحة حذف الحساب، باستثناء ما يلزم الاحتفاظ به قانونيًا (مثل سجلات المعاملات المالية للامتثال الضريبي والمحاسبي). ويُحتفظ بسجلات مراجعات الإشراف والرسائل المقتبسة فيها وفق ما هو موضّح في البند 4.",
        },
      ],
    },
    {
      id: "your-rights",
      heading: "9. حقوقك",
      blocks: [
        {
          type: "ul",
          items: [
            "الوصول إلى بياناتك وطلب نسخة منها.",
            "تصحيح البيانات غير الدقيقة أو تحديثها من إعدادات الملف الشخصي.",
            "حذف حسابك وبياناتك (راجع صفحة حذف الحساب).",
            "الاعتراض على معالجة معيّنة أو تقييدها، وسحب الموافقة عن الإشعارات والإعلانات المخصّصة.",
            "نقل بياناتك بصيغة قابلة للقراءة آليًا عند الاقتضاء.",
          ],
        },
        {
          type: "p",
          text: "لممارسة أي من هذه الحقوق، استخدم الإعدادات داخل التطبيق أو تواصل معنا عبر البريد الموضّح أدناه.",
        },
      ],
    },
    {
      id: "children",
      heading: "10. خصوصية القاصرين",
      blocks: [
        {
          type: "p",
          text: "التطبيق غير موجّه للأطفال دون سن 13 عامًا، ولا نجمع بياناتهم عن قصد. تتطلب ميزات البيع والمحفظة والتحقق من الهوية بلوغ سن الرشد القانوني في بلدك. إذا علمنا بجمع بيانات قاصر دون السن المسموح، نحذفها فورًا.",
        },
      ],
    },
    {
      id: "international",
      heading: "11. نقل البيانات دوليًا",
      blocks: [
        {
          type: "p",
          text: "قد تُعالَج بياناتك أو تُخزَّن على خوادم خارج بلد إقامتك لدى مزوّدي خدمات موثوقين. نتّخذ ضمانات مناسبة لحماية بياناتك أينما عولجت.",
        },
      ],
    },
    {
      id: "changes",
      heading: "12. تحديثات هذه السياسة",
      blocks: [
        {
          type: "p",
          text: "قد نحدّث هذه السياسة من وقت لآخر. سننشر النسخة المحدّثة هنا مع تعديل تاريخ «آخر تحديث»، ونخطرك داخل التطبيق عند حدوث تغييرات جوهرية.",
        },
      ],
    },
    {
      id: "contact",
      heading: "13. تواصل معنا",
      blocks: [
        {
          type: "p",
          text: "لأي استفسار حول الخصوصية أو لممارسة حقوقك، تواصل معنا عبر البريد الإلكتروني المخصّص للخصوصية الموضّح في نهاية هذه الصفحة.",
        },
      ],
    },
  ],
};

const privacyEn: LegalDocument = {
  slug: "privacy",
  title: "Privacy Policy",
  intro:
    "Your privacy is a responsibility we take seriously. This policy explains what data the Semiona app (the \"App\", the \"Service\", \"we\") collects, how we use and protect it, and the rights you have to control it. By using the App, you agree to the practices described here.",
  sections: [
    {
      id: "who-we-are",
      heading: "1. Who we are",
      blocks: [
        {
          type: "p",
          text: "Semiona is a platform that combines a social network with a marketplace: posts and engagement, stores, products and classified ads, real-time chats, giveaways and prizes, and a built-in wallet with points and rewards. The developer and operator of the Service is the party responsible for processing your data (the \"data controller\").",
        },
        {
          type: "p",
          text: "This policy applies to the Semiona apps for iOS and Android and any related websites or services.",
        },
      ],
    },
    {
      id: "data-we-collect",
      heading: "2. Data we collect",
      blocks: [
        { type: "h3", text: "a. Data you provide" },
        {
          type: "ul",
          items: [
            "Account data: name, email, phone number, password (hashed), profile photo, and country.",
            "Identity verification (KYC): a photo of an official ID document, full name, and date of birth — requested only when you opt into features that require verification.",
            "Content you create: posts, photos and videos, products and listings, comments, and contest entries.",
            "Messages: the content of real-time chats with other users and stores.",
            "Transaction data: wallet top-ups and purchases, points, and rewards.",
          ],
        },
        { type: "h3", text: "b. Data collected automatically" },
        {
          type: "ul",
          items: [
            "Device data: device type and OS, device identifier, and system language.",
            "Usage data: the screens and features you interact with, and app performance metrics.",
            "A push token to deliver notifications via Firebase Cloud Messaging.",
            "Country and general region — used to tailor content and ad targeting; we do not track your precise location in the background.",
          ],
        },
        { type: "h3", text: "c. Data from third parties" },
        {
          type: "p",
          text: "When you sign in with Google or Apple, we receive your name, email, and a unique identifier to create your account. When you link a Discord account, we receive your account identifier to grant the roles tied to your subscription.",
        },
      ],
    },
    {
      id: "how-we-use",
      heading: "3. How we use your data",
      blocks: [
        {
          type: "ul",
          items: [
            "Operate the App: create your account, sign you in, and save your preferences.",
            "Display posts, products and chats, and enable buying, selling, and wallet payments.",
            "Verify your identity where needed to prevent fraud and protect transactions.",
            "Personalize content, suggestions, and ads based on your interests, country, and age band.",
            "Send operational notifications (messages, requests, order updates, subscription reminders).",
            "Measure performance, improve the App, detect crashes, and prevent abuse.",
            "Review reports and enforce the Terms of Service, including the AI review of reported chats and device-level bans (see section 4).",
            "Comply with legal obligations and respond to lawful requests from authorities.",
          ],
        },
      ],
    },
    {
      id: "moderation",
      heading: "4. Safety, moderation and fraud prevention",
      blocks: [
        {
          type: "p",
          text: "To keep Semiona users safe and enforce the Terms of Service, we use the measures described below, on the basis of our legitimate interest in keeping users safe and enforcing the Terms.",
        },
        { type: "h3", text: "a. AI review of reported chats" },
        {
          type: "p",
          text: "When an account is reported by at least two different people within 7 days (the number and period are set by Semiona's administrators), or when a Semiona moderator requests it for a specific report, an automated review using artificial intelligence (AI) may be run on that report.",
        },
        {
          type: "ul",
          items: [
            "What is read: only the messages exchanged between the person who made the report and the reported account, in a direct chat or a store chat between the two of them. Group chats are never read, and neither are messages with anyone else.",
            "Spam detection: the review also uses a count of how many other chats the reported account sent the exact same message to. Those other chats are not read or shown; only the count is used.",
            "Who carries it out: an AI provider (Anthropic) acting as our processor, on our instructions. Names, usernames, phone numbers and email addresses are not sent, and the two people appear only as \"reporter\" and \"reported\". Under our agreement with the provider, it does not use this data to train its models.",
            "The outcome: the review concludes with one of clean, spam, violation, or unsure, together with the specific messages it relied on.",
            "What can follow: clear spam or a clear violation can lead to an automatic temporary suspension of the account; a permanent ban is always decided by a person. Unsure results, verified or subscribed accounts, and reports involving threats or self-harm are passed to a human moderator.",
            "Records: every review is logged (who requested it, why, and the decision). The quoted messages are stored encrypted and kept only as long as needed to handle the case and any appeal — up to 12 months, or less.",
            "Appeals: if your account is suspended or banned, you can appeal from within the App, and appeals are handled by a person. Messages addressed to the AI in an attempt to influence the review are ignored.",
          ],
        },
        { type: "h3", text: "b. Device-level bans" },
        {
          type: "p",
          text: "If a moderator bans an account for a serious violation, they may also block the device, to stop the same person returning with a new account.",
        },
        {
          type: "ul",
          items: [
            "How it works: we use Google Play Integrity (Device Recall) on Android and Apple DeviceCheck on iOS. These let us store a small flag for the device with Google or Apple that survives reinstalling the App or resetting the device. We do not collect the IMEI, MAC address, serial number or advertising ID for this.",
            "Effect: a blocked device cannot be used to create accounts or sign in to them, and the person sees the reason and how to appeal.",
            "Human decision: only a person can block a device — never the automated review — and a device can be unblocked from our admin dashboard.",
            "Limiting repeat sign-ups: separately, the App uses a device identifier scoped to the App alone to limit repeated sign-ups from the same device; it is stored on our servers in hashed form.",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      heading: "5. Legal basis for processing",
      blocks: [
        {
          type: "p",
          text: "We process your data on the basis of: performance of our contract (providing the Service), your consent (e.g. notifications and personalized ads), legitimate interests (improving the Service, preventing fraud, keeping users safe and enforcing our Terms), and compliance with legal obligations. You can withdraw consent at any time in the App settings.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "6. Sharing your data",
      blocks: [
        {
          type: "p",
          text: "We do not sell your personal data. We share the minimum necessary only in these cases:",
        },
        {
          type: "ul",
          items: [
            "With other users: your public profile, posts, and products are visible to others per your settings; your messages reach the party you write to.",
            "With service providers: hosting and infrastructure, Firebase (authentication and notifications), Pusher (real-time chat), our payment processor (Stripe) to complete payments, an AI provider (Anthropic) to review reports, and Google Play Integrity and Apple DeviceCheck for device-level bans (see section 4).",
            "For legal reasons: where required by law or an official request, or to protect our rights and the safety of users.",
            "In a business transfer: as part of a merger or acquisition, with prior notice to you.",
          ],
        },
        {
          type: "note",
          text: "We do not store your full card details; payment data is handled securely by the specialized provider.",
        },
      ],
    },
    {
      id: "security",
      heading: "7. How we protect your data",
      blocks: [
        {
          type: "ul",
          items: [
            "All communication travels over encrypted channels (HTTPS/TLS) with full trust-chain validation in release builds.",
            "Tokens and sensitive data are stored via the OS secure storage (Keychain / Keystore).",
            "We apply access controls and periodic security reviews following best practices.",
          ],
        },
        {
          type: "p",
          text: "That said, no method of transmission or storage is 100% secure; we continuously work to minimize risk.",
        },
      ],
    },
    {
      id: "retention",
      heading: "8. Data retention",
      blocks: [
        {
          type: "p",
          text: "We keep your data for as long as your account is active or as needed to provide the Service. When you delete your account, your data is removed within the grace period described on the Account Deletion page, except for what we are legally required to retain (e.g. financial transaction records for tax and accounting compliance). Moderation review records and the messages quoted in them are kept as described in section 4.",
        },
      ],
    },
    {
      id: "your-rights",
      heading: "9. Your rights",
      blocks: [
        {
          type: "ul",
          items: [
            "Access your data and request a copy of it.",
            "Correct inaccurate data or update it from your profile settings.",
            "Delete your account and data (see the Account Deletion page).",
            "Object to or restrict certain processing, and withdraw consent for notifications and personalized ads.",
            "Port your data in a machine-readable format where applicable.",
          ],
        },
        {
          type: "p",
          text: "To exercise any of these rights, use the in-app settings or contact us at the email shown below.",
        },
      ],
    },
    {
      id: "children",
      heading: "10. Children's privacy",
      blocks: [
        {
          type: "p",
          text: "The App is not directed to children under 13, and we do not knowingly collect their data. Selling, wallet, and identity-verification features require you to have reached the legal age of majority in your country. If we learn we have collected data from an underage child, we delete it promptly.",
        },
      ],
    },
    {
      id: "international",
      heading: "11. International data transfers",
      blocks: [
        {
          type: "p",
          text: "Your data may be processed or stored on servers outside your country of residence with trusted service providers. We apply appropriate safeguards to protect your data wherever it is processed.",
        },
      ],
    },
    {
      id: "changes",
      heading: "12. Updates to this policy",
      blocks: [
        {
          type: "p",
          text: "We may update this policy from time to time. We will post the updated version here with a revised \"last updated\" date, and notify you in the App of any material changes.",
        },
      ],
    },
    {
      id: "contact",
      heading: "13. Contact us",
      blocks: [
        {
          type: "p",
          text: "For any privacy question or to exercise your rights, contact us at the dedicated privacy email shown at the bottom of this page.",
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   TERMS OF SERVICE
   ════════════════════════════════════════════════════════════════════ */

const termsAr: LegalDocument = {
  slug: "terms",
  title: "شروط الاستخدام",
  intro:
    "تحكم هذه الشروط استخدامك لتطبيق سيميونا وخدماته. بتنزيلك أو استخدامك للتطبيق فأنت توافق على الالتزام بهذه الشروط. إذا لم توافق عليها، برجاء عدم استخدام الخدمة.",
  sections: [
    {
      id: "eligibility",
      heading: "1. الأهلية والحساب",
      blocks: [
        {
          type: "ul",
          items: [
            "يجب ألا يقل عمرك عن 13 عامًا لاستخدام التطبيق، وأن تبلغ سن الرشد القانوني لاستخدام ميزات البيع والمحفظة والمعاملات المالية.",
            "أنت مسؤول عن دقة بيانات حسابك وعن الحفاظ على سرية بيانات الدخول.",
            "أنت مسؤول عن كل النشاط الذي يحدث عبر حسابك، وعليك إبلاغنا فورًا بأي استخدام غير مصرّح به.",
            "قد نطلب توثيق هويتك (KYC) لتفعيل ميزات معيّنة، والامتناع عن التوثيق قد يقيّد الوصول لتلك الميزات.",
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      heading: "2. الاستخدام المقبول",
      blocks: [
        { type: "p", text: "توافق على عدم القيام بأي مما يلي:" },
        {
          type: "ul",
          items: [
            "نشر محتوى غير قانوني أو مسيء أو احتيالي أو ينتهك حقوق الآخرين أو الملكية الفكرية.",
            "انتحال شخصية أي فرد أو جهة، أو تقديم بيانات مضلّلة.",
            "التلاعب بالنقاط أو المكافآت أو المسابقات، أو إنشاء حسابات وهمية.",
            "محاولة اختراق الخدمة أو تعطيلها أو الوصول غير المصرّح به لبيانات الآخرين.",
            "استخدام الخدمة لأي غرض تجاري غير مصرّح به خارج نطاق المتاجر والإعلانات المتاحة.",
          ],
        },
        {
          type: "note",
          text: "نحتفظ بحق إزالة أي محتوى مخالف وتعليق أو إنهاء الحسابات التي تنتهك هذه الشروط.",
        },
      ],
    },
    {
      id: "content",
      heading: "3. المحتوى والملكية",
      blocks: [
        {
          type: "p",
          text: "تحتفظ بملكية المحتوى الذي تنشره. وبنشرك له، تمنحنا ترخيصًا غير حصري وعالميًا لعرضه وتوزيعه داخل الخدمة بغرض تشغيلها فقط. أنت وحدك المسؤول عن المحتوى الذي تنشره وعن امتلاكك للحقوق اللازمة لنشره.",
        },
        {
          type: "p",
          text: "تظل جميع حقوق العلامة التجارية «سيميونا» وشعارها وتصميم التطبيق مملوكة لنا، ولا يجوز استخدامها دون إذن كتابي.",
        },
      ],
    },
    {
      id: "marketplace",
      heading: "4. البيع والشراء والمتاجر",
      blocks: [
        {
          type: "ul",
          items: [
            "سيميونا منصة تربط البائعين بالمشترين؛ العقد على أي منتج يكون بين البائع والمشتري مباشرةً.",
            "البائع مسؤول عن دقة وصف المنتج وسعره وتوافره وتسليمه ومطابقته للقوانين.",
            "قد تخضع بعض الميزات (فتح متجر، عدد المنتجات، الإعلانات) لحدود أو لاشتراك مدفوع.",
            "المنتجات المحظورة أو غير القانونية ممنوعة، ونحتفظ بحق إزالتها وتعليق البائع.",
          ],
        },
      ],
    },
    {
      id: "wallet",
      heading: "5. المحفظة والنقاط والمدفوعات",
      blocks: [
        {
          type: "ul",
          items: [
            "المحفظة أداة لتسهيل المدفوعات داخل التطبيق، والنقاط والمكافآت لها قيمة داخل الخدمة فقط ولا تُعدّ عملة قانونية.",
            "تُعالَج المدفوعات عبر مزوّد دفع خارجي آمن، وتخضع لشروطه أيضًا.",
            "قد تخضع عمليات الشحن والاسترداد لسياسات محددة تُعرض عند الشراء؛ وقد لا تكون بعض الرسوم قابلة للاسترداد.",
            "يُمنع استخدام المحفظة أو النقاط في أي نشاط احتيالي أو غسل أموال.",
          ],
        },
      ],
    },
    {
      id: "subscriptions",
      heading: "6. الاشتراكات والمزايا",
      blocks: [
        {
          type: "p",
          text: "قد نقدّم اشتراكات مدفوعة تمنح مزايا إضافية (حدود أعلى، ميزات حصرية). تتجدد الاشتراكات تلقائيًا ما لم تُلغِها قبل نهاية الدورة، ويمكنك إدارتها من إعدادات المتجر (App Store / Google Play) أو داخل التطبيق حسب طريقة الشراء. عند انتهاء الاشتراك قد تُقيَّد المزايا المرتبطة به.",
        },
      ],
    },
    {
      id: "giveaways",
      heading: "7. المسابقات والجوائز",
      blocks: [
        {
          type: "p",
          text: "تخضع المسابقات («التحديات») وشروط الجوائز للقواعد المعروضة داخل كل مسابقة. قد يتطلب بعضها شروطًا للانضمام (مثل المتابعة أو إثبات مهمة). نحتفظ بحق استبعاد أي مشاركة مخالفة أو احتيالية، والجوائز المضمونة تخضع لآلية ضمان موضّحة داخل التطبيق.",
        },
      ],
    },
    {
      id: "termination",
      heading: "8. التعليق والإنهاء",
      blocks: [
        {
          type: "p",
          text: "يمكنك التوقف عن استخدام الخدمة وحذف حسابك في أي وقت. ويحق لنا تعليق أو إنهاء حسابك إذا انتهكت هذه الشروط أو القوانين المعمول بها أو عرّضت المستخدمين أو الخدمة للخطر. عند الإنهاء تسقط الحقوق الممنوحة لك بموجب هذه الشروط.",
        },
      ],
    },
    {
      id: "disclaimer",
      heading: "9. إخلاء المسؤولية وحدودها",
      blocks: [
        {
          type: "p",
          text: "تُقدَّم الخدمة «كما هي» دون ضمانات صريحة أو ضمنية. لا نضمن خلوّها من الأعطال أو الانقطاع، ولا نتحمّل مسؤولية المعاملات بين المستخدمين أو المحتوى الذي ينشره الغير. في حدود ما يسمح به القانون، لا نُسأل عن أي أضرار غير مباشرة أو تبعية ناتجة عن استخدام الخدمة.",
        },
      ],
    },
    {
      id: "changes-law",
      heading: "10. التعديلات والقانون الحاكم",
      blocks: [
        {
          type: "p",
          text: "قد نُعدّل هذه الشروط، وسننشر النسخة المحدّثة هنا. استمرارك في استخدام الخدمة بعد التحديث يُعدّ قبولًا لها. تخضع هذه الشروط للقوانين المعمول بها في نطاق تشغيل الخدمة، وتُحال أي نزاعات إلى الجهات القضائية المختصة.",
        },
      ],
    },
    {
      id: "contact",
      heading: "11. تواصل معنا",
      blocks: [
        {
          type: "p",
          text: "لأي استفسار حول هذه الشروط، تواصل معنا عبر البريد الموضّح في نهاية هذه الصفحة.",
        },
      ],
    },
  ],
};

const termsEn: LegalDocument = {
  slug: "terms",
  title: "Terms of Service",
  intro:
    "These terms govern your use of the Semiona app and its services. By downloading or using the App, you agree to be bound by these terms. If you do not agree, please do not use the Service.",
  sections: [
    {
      id: "eligibility",
      heading: "1. Eligibility & account",
      blocks: [
        {
          type: "ul",
          items: [
            "You must be at least 13 to use the App, and of legal age of majority to use selling, wallet, and financial features.",
            "You are responsible for the accuracy of your account data and for keeping your credentials confidential.",
            "You are responsible for all activity on your account and must notify us immediately of any unauthorized use.",
            "We may require identity verification (KYC) to enable certain features; declining may restrict access to them.",
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      heading: "2. Acceptable use",
      blocks: [
        { type: "p", text: "You agree not to:" },
        {
          type: "ul",
          items: [
            "Post unlawful, abusive, fraudulent, or infringing content, or content that violates others' rights or intellectual property.",
            "Impersonate any person or entity, or provide misleading information.",
            "Manipulate points, rewards, or contests, or create fake accounts.",
            "Attempt to hack, disrupt, or gain unauthorized access to the Service or other users' data.",
            "Use the Service for any unauthorized commercial purpose outside the available stores and ads.",
          ],
        },
        {
          type: "note",
          text: "We reserve the right to remove any violating content and to suspend or terminate accounts that breach these terms.",
        },
      ],
    },
    {
      id: "content",
      heading: "3. Content & ownership",
      blocks: [
        {
          type: "p",
          text: "You retain ownership of the content you post. By posting it, you grant us a non-exclusive, worldwide license to display and distribute it within the Service solely to operate it. You are solely responsible for your content and for holding the rights needed to post it.",
        },
        {
          type: "p",
          text: "All rights to the \"Semiona\" trademark, logo, and app design remain ours and may not be used without written permission.",
        },
      ],
    },
    {
      id: "marketplace",
      heading: "4. Buying, selling & stores",
      blocks: [
        {
          type: "ul",
          items: [
            "Semiona is a platform that connects sellers with buyers; the contract for any product is directly between the seller and the buyer.",
            "The seller is responsible for the accuracy of the product's description, price, availability, delivery, and legal compliance.",
            "Some features (opening a store, number of products, ads) may be subject to limits or a paid subscription.",
            "Prohibited or illegal products are not allowed, and we reserve the right to remove them and suspend the seller.",
          ],
        },
      ],
    },
    {
      id: "wallet",
      heading: "5. Wallet, points & payments",
      blocks: [
        {
          type: "ul",
          items: [
            "The wallet is a tool to facilitate in-app payments; points and rewards have value only within the Service and are not legal tender.",
            "Payments are processed by a secure external payment provider and are also subject to its terms.",
            "Top-ups and refunds may be subject to specific policies shown at checkout; some fees may be non-refundable.",
            "Using the wallet or points for any fraudulent activity or money laundering is prohibited.",
          ],
        },
      ],
    },
    {
      id: "subscriptions",
      heading: "6. Subscriptions & benefits",
      blocks: [
        {
          type: "p",
          text: "We may offer paid subscriptions that grant extra benefits (higher limits, exclusive features). Subscriptions renew automatically unless canceled before the end of the cycle, and can be managed from your store settings (App Store / Google Play) or in-app depending on the purchase method. When a subscription ends, its associated benefits may be restricted.",
        },
      ],
    },
    {
      id: "giveaways",
      heading: "7. Giveaways & prizes",
      blocks: [
        {
          type: "p",
          text: "Giveaways (\"challenges\") and prize terms are subject to the rules shown inside each contest. Some may require join conditions (such as following or task proof). We reserve the right to disqualify any violating or fraudulent entry, and guaranteed prizes are subject to an escrow mechanism described in the App.",
        },
      ],
    },
    {
      id: "termination",
      heading: "8. Suspension & termination",
      blocks: [
        {
          type: "p",
          text: "You may stop using the Service and delete your account at any time. We may suspend or terminate your account if you breach these terms or applicable law, or endanger users or the Service. On termination, the rights granted to you under these terms end.",
        },
      ],
    },
    {
      id: "disclaimer",
      heading: "9. Disclaimer & limitation of liability",
      blocks: [
        {
          type: "p",
          text: "The Service is provided \"as is\" without express or implied warranties. We do not guarantee it will be error-free or uninterrupted, and we are not responsible for transactions between users or content posted by others. To the extent permitted by law, we are not liable for any indirect or consequential damages arising from use of the Service.",
        },
      ],
    },
    {
      id: "changes-law",
      heading: "10. Changes & governing law",
      blocks: [
        {
          type: "p",
          text: "We may amend these terms and will post the updated version here. Continued use of the Service after an update constitutes acceptance. These terms are governed by the laws applicable in the Service's operating region, and any disputes are referred to the competent courts.",
        },
      ],
    },
    {
      id: "contact",
      heading: "11. Contact us",
      blocks: [
        {
          type: "p",
          text: "For any question about these terms, contact us at the email shown at the bottom of this page.",
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   ACCOUNT & DATA DELETION
   ════════════════════════════════════════════════════════════════════ */

const deletionAr: LegalDocument = {
  slug: "account-deletion",
  title: "حذف الحساب والبيانات",
  intro:
    "أنت تملك بياناتك ولك الحق في حذفها في أي وقت. توضح هذه الصفحة كيف تحذف حسابك وبياناتك من تطبيق سيميونا، وماذا يُحذف، وماذا قد نحتفظ به بموجب القانون.",
  sections: [
    {
      id: "in-app",
      heading: "1. الحذف من داخل التطبيق (الأسرع)",
      blocks: [
        {
          type: "p",
          text: "أسهل طريقة لحذف حسابك هي من داخل التطبيق مباشرةً:",
        },
        {
          type: "steps",
          items: [
            "افتح تطبيق سيميونا وسجّل الدخول لحسابك.",
            "اذهب إلى «الإعدادات».",
            "اختر «الحساب» ثم «حذف الحساب».",
            "أكّد الحذف باتباع التعليمات على الشاشة.",
          ],
        },
      ],
    },
    {
      id: "remote",
      heading: "2. الحذف عن بُعد (بالبريد)",
      blocks: [
        {
          type: "p",
          text: "إذا تعذّر عليك الوصول للتطبيق، أرسل طلبًا من البريد الإلكتروني المرتبط بحسابك إلى بريد الدعم الموضّح في نهاية الصفحة، بعنوان «طلب حذف حساب»، متضمنًا اسم المستخدم أو البريد المسجّل. قد نتحقق من هويتك قبل تنفيذ الطلب حمايةً لحسابك.",
        },
      ],
    },
    {
      id: "grace-period",
      heading: "3. فترة السماح والاستعادة",
      blocks: [
        {
          type: "p",
          text: "بعد طلب الحذف، يدخل الحساب فترة سماح مدتها 7 أيام يُعطَّل خلالها الوصول إليه. إذا سجّلت الدخول خلال هذه الفترة يمكنك استعادة الحساب وإلغاء الحذف. بعد انتهاء المهلة تبدأ عملية الحذف النهائي ولا يمكن التراجع عنها.",
        },
      ],
    },
    {
      id: "what-deleted",
      heading: "4. ما الذي يُحذف",
      blocks: [
        {
          type: "ul",
          items: [
            "بيانات ملفك الشخصي: الاسم، البريد، الهاتف، صورة الملف، والدولة.",
            "المحتوى الذي أنشأته: المنشورات، المنتجات، التعليقات، ومشاركات المسابقات.",
            "رسائل المحادثات المرتبطة بحسابك.",
            "بيانات التحقق من الهوية (وثائق KYC) بعد انتهاء أي التزام قانوني بحفظها.",
            "تفضيلاتك وإعداداتك ورموز الإشعارات.",
          ],
        },
      ],
    },
    {
      id: "what-retained",
      heading: "5. ما الذي قد نحتفظ به",
      blocks: [
        {
          type: "p",
          text: "قد نحتفظ بحدٍّ أدنى من البيانات للمدة التي يفرضها القانون فقط، مثل:",
        },
        {
          type: "ul",
          items: [
            "سجلات المعاملات المالية اللازمة للامتثال الضريبي والمحاسبي.",
            "بيانات ضرورية لحل النزاعات أو منع الاحتيال أو الاستجابة لطلبات قانونية.",
          ],
        },
        {
          type: "note",
          text: "تُحفظ هذه البيانات بشكل مقيّد الوصول وتُحذف تلقائيًا بانتهاء المدة القانونية.",
        },
      ],
    },
    {
      id: "subscriptions-note",
      heading: "6. ملاحظة حول الاشتراكات والمحفظة",
      blocks: [
        {
          type: "p",
          text: "حذف الحساب لا يُلغي تلقائيًا الاشتراكات المُدارة عبر App Store أو Google Play — يجب إلغاؤها من إعدادات المتجر. ننصح كذلك باستخدام أو تصفية رصيد المحفظة والنقاط قبل الحذف، إذ لا يمكن استرجاعها بعد الحذف النهائي.",
        },
      ],
    },
    {
      id: "timeline",
      heading: "7. الجدول الزمني للحذف",
      blocks: [
        {
          type: "ul",
          items: [
            "فورًا: تعطيل الوصول للحساب بمجرد تأكيد الطلب.",
            "خلال 7 أيام: نافذة استعادة الحساب بتسجيل الدخول.",
            "بعد فترة السماح: حذف نهائي للبيانات من أنظمتنا التشغيلية.",
            "قد يستغرق حذف النسخ الاحتياطية دورة إضافية قصيرة قبل استبدالها بالكامل.",
          ],
        },
      ],
    },
    {
      id: "contact",
      heading: "8. تحتاج مساعدة؟",
      blocks: [
        {
          type: "p",
          text: "لأي استفسار حول حذف حسابك أو بياناتك، تواصل معنا عبر بريد الدعم الموضّح في نهاية هذه الصفحة وسنساعدك.",
        },
      ],
    },
  ],
};

const deletionEn: LegalDocument = {
  slug: "account-deletion",
  title: "Account & Data Deletion",
  intro:
    "You own your data and have the right to delete it at any time. This page explains how to delete your account and data from the Semiona app, what gets deleted, and what we may retain as required by law.",
  sections: [
    {
      id: "in-app",
      heading: "1. Delete in-app (fastest)",
      blocks: [
        {
          type: "p",
          text: "The easiest way to delete your account is directly inside the app:",
        },
        {
          type: "steps",
          items: [
            "Open the Semiona app and sign in to your account.",
            "Go to \"Settings\".",
            "Choose \"Account\", then \"Delete Account\".",
            "Confirm the deletion by following the on-screen instructions.",
          ],
        },
      ],
    },
    {
      id: "remote",
      heading: "2. Delete remotely (by email)",
      blocks: [
        {
          type: "p",
          text: "If you can't access the app, send a request from the email linked to your account to the support email shown at the bottom of this page, with the subject \"Account deletion request\", including your username or registered email. We may verify your identity before acting on the request to protect your account.",
        },
      ],
    },
    {
      id: "grace-period",
      heading: "3. Grace period & restore",
      blocks: [
        {
          type: "p",
          text: "After a deletion request, the account enters a 7-day grace period during which access is disabled. If you sign in within this period, you can restore the account and cancel the deletion. After the window closes, permanent deletion begins and cannot be undone.",
        },
      ],
    },
    {
      id: "what-deleted",
      heading: "4. What gets deleted",
      blocks: [
        {
          type: "ul",
          items: [
            "Your profile data: name, email, phone, profile photo, and country.",
            "Content you created: posts, products, comments, and contest entries.",
            "Chat messages associated with your account.",
            "Identity verification data (KYC documents) after any legal retention obligation ends.",
            "Your preferences, settings, and notification tokens.",
          ],
        },
      ],
    },
    {
      id: "what-retained",
      heading: "5. What we may retain",
      blocks: [
        {
          type: "p",
          text: "We may retain a minimum of data only for the period required by law, such as:",
        },
        {
          type: "ul",
          items: [
            "Financial transaction records required for tax and accounting compliance.",
            "Data necessary to resolve disputes, prevent fraud, or respond to legal requests.",
          ],
        },
        {
          type: "note",
          text: "This data is kept with restricted access and is deleted automatically once the legal period ends.",
        },
      ],
    },
    {
      id: "subscriptions-note",
      heading: "6. A note on subscriptions & wallet",
      blocks: [
        {
          type: "p",
          text: "Deleting your account does not automatically cancel subscriptions managed via the App Store or Google Play — those must be canceled from your store settings. We also recommend using or clearing your wallet balance and points before deletion, as they cannot be recovered after permanent deletion.",
        },
      ],
    },
    {
      id: "timeline",
      heading: "7. Deletion timeline",
      blocks: [
        {
          type: "ul",
          items: [
            "Immediately: account access is disabled once the request is confirmed.",
            "Within 7 days: a restore window by signing back in.",
            "After the grace period: permanent deletion of data from our operational systems.",
            "Backups may take one additional short cycle to be fully rotated out.",
          ],
        },
      ],
    },
    {
      id: "contact",
      heading: "8. Need help?",
      blocks: [
        {
          type: "p",
          text: "For any question about deleting your account or data, contact us at the support email shown at the bottom of this page and we'll help.",
        },
      ],
    },
  ],
};

/* ════════════════════════════════════════════════════════════════════
   REGISTRY
   ════════════════════════════════════════════════════════════════════ */

const DOCS: Record<Lang, Record<DocSlug, LegalDocument>> = {
  ar: { privacy: privacyAr, terms: termsAr, "account-deletion": deletionAr },
  en: { privacy: privacyEn, terms: termsEn, "account-deletion": deletionEn },
};

export const getDoc = (lang: Lang, slug: DocSlug): LegalDocument =>
  DOCS[lang][slug];

/** Which email each document points visitors to for follow-up. */
export const DOC_CONTACT: Record<DocSlug, "privacyEmail" | "legalEmail" | "supportEmail"> = {
  privacy: "privacyEmail",
  terms: "legalEmail",
  "account-deletion": "supportEmail",
};
