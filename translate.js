'use strict';

const translations = {
  ar: {
    // Brand / Logo
    "brand.ar": "فرناس للطيران",
    "brand.en": "FIRNAS AIRLINES",

    // Navigation
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.business": "نموذج الأعمال",
    "nav.fleet": "الأسطول والشبكة",
    "nav.ourFleet": "أسطولنا",
    "nav.safety": "السلامة",
    "nav.experience": "تجربة العملاء",
    "nav.values": "القيم",
    "nav.contact": "تواصل معنا",

    // Buttons & UI
    "btn.book": "احجز رحلتك",
    "btn.discover": "تعرّف علينا",
    "scroll": 'scroll',

    // Home — Hero
    "home.badge": "الناقل العراقي الجديد",
    "home.hero.title": "فرناس للطيران.. بوابتك من بغداد إلى العالم",
    "home.hero.subtitle": "نربط العراق بالمنطقة وما بعدها برؤية عصرية تضع القيمة والراحة في مقدمة أولوياتها.",

    // Home — Story section
    "home.story.badge": "قصتنا",
    "home.story.title": "شركة طيران عراقية من نوع جديد",
    "home.intro": "فرناس شركة طيران عراقية واعدة، انطلقت من قلب بغداد لتعيد تعريف مفهوم السفر الجوي الإقليمي. نجمع بين الكفاءة التشغيلية وأعلى معايير السلامة لنقدم لك تجربة سفر موثوقة وبأسعار تنافسية.",
    "home.story.btn": "اقرأ قصتنا",
    "home.airport.label": "مطار بغداد الدولي",

    // Home — Why
    "home.why.badge": "لماذا فرناس؟",
    "home.why.title": "لماذا تختار فرناس للطيران؟",
    "home.why.fares.title": "أسعار تنافسية",
    "home.why.fares.text": "سفر ذكي بتكاليف مدروسة دون المساومة على الجودة.",
    "home.why.time.title": "دقة المواعيد",
    "home.why.time.text": "نلتزم بوقتك كالتزامنا بسلامتك.",
    "home.why.fleet.title": "أسطول حديث",
    "home.why.fleet.text": "طائرات متطورة توفر لك الراحة وتقلل من الأثر البيئي.",
    "home.why.hub.title": "مركزنا بغداد",
    "home.why.hub.text": "موقع استراتيجي يربط الشرق بالغرب.",

    // Home — Stats
    "home.stats.badge": "بالأرقام",
    "home.stats.title": "طموحاتنا في أرقام",
    "home.stat.dest": "وجهة مستهدفة",
    "home.stat.fleet": "طائرة في الأسطول",
    "home.stat.safety": "التزام بالسلامة",
    "home.stat.hub": "مركز رئيسي — بغداد",

    // Home — CTA
    "home.cta.title": "جاهز للانطلاق؟",
    "home.cta.text": "تواصل معنا اليوم لمعرفة المزيد عن رحلاتنا وخططنا المستقبلية.",

    // About — Hero
    "about.hero.badge": "قصتنا",
    "about.title": "قصة فرناس: طموح عراقي يحلق في الآفاق",
    "about.hero.sub": "من قلب بغداد نحو آفاق بلا حدود",

    // About — Foundation
    "about.found.badge": "التأسيس",
    "about.found.title": "من أين انطلقنا؟",
    "about.text": "تأسست شركة فرناس للطيران لتكون الناقل الوطني الذي يجمع بين الحداثة والقيمة. انطلاقاً من مقرنا الرئيسي في بغداد، نسعى لأن نكون الجسر الذي يربط المسافر العراقي بأبرز الوجهات الإقليمية والدولية عبر نموذج عمل مرن يركز على احتياجات المسافر المعاصر.",
    "about.text2": "الاسم \"فرناس\" مستوحى من عباس بن فرناس، العالم والمخترع العربي الأندلسي الذي كان رائداً في الطيران قبل قرون — تكريماً لإرث الحضارة العربية في الابتكار والريادة.",
    "about.hub.label": "بغداد — نقطة الانطلاق",

    // About — Vision & Mission
    "about.id.badge": "هويتنا المؤسسية",
    "about.vm.title": "رؤيتنا ورسالتنا",
    "about.vision.title": "رؤيتنا",
    "about.vision.text": "أن نتبوأ مكانة رائدة كأفضل شركة طيران اقتصادية في العراق، واضعين معايير جديدة للسلامة والموثوقية ورضا المسافرين.",
    "about.mission.title": "رسالتنا",
    "about.mission.text": "تقديم رحلات جوية آمنة، دقيقة، وبأسعار في متناول الجميع، مع المساهمة الفعالة في دعم الاقتصاد الوطني وقطاع السياحة والأعمال في العراق.",

    // About — Stats
    "about.stat.launch": "سنة التأسيس المستهدفة",
    "about.stat.dest": "وجهة مستهدفة",
    "about.stat.hub": "رمز مركزنا — بغداد",

    // About — Team
    "about.team.icon": "فريق عراقي محترف",
    "about.team.badge": "فريقنا",
    "about.team.title": "الكفاءة العراقية في صدارة المشهد",
    "about.team.text": "يتكون فريق فرناس من كفاءات عراقية مدربة على أعلى المستويات الدولية في الطيران والإدارة والخدمة، متحدين بشغف واحد: تقديم أفضل تجربة طيران للمسافر العراقي.",
    "about.team.btn": "انضم إلى الفريق",

    // Business — Hero
    "services.hero.badge": "نموذجنا",
    "business.title": "مفهوم الطيران القائم على القيمة",
    "services.hero.sub": "الشفافية والكفاءة في كل رحلة",

    // Business — Philosophy
    "services.phil.badge": "فلسفتنا",
    "services.phil.title": "السفر الجوي للجميع",
    "services.phil.text": "في فرناس للطيران، نؤمن أن السفر الجوي يجب أن يكون متاحاً للجميع. لذلك نعتمد نموذجاً تشغيلياً ذكياً يمنحك الشفافية والمرونة التي تحتاجها.",

    // Business — Offer
    "services.offer.title": "ما نقدمه لك",
    "business.text": "في فرناس للطيران، نؤمن أن السفر الجوي يجب أن يكون متاحاً للجميع. لذلك نعتمد نموذجاً تشغيلياً ذكياً يمنحك:",
    "business.price.title": "شفافية الأسعار",
    "business.price.text": "ادفع مقابل ما تحتاجه فقط مع خيارات تذاكر متنوعة. لا رسوم خفية، ولا مفاجآت عند الحجز.",
    "business.efficiency.title": "كفاءة التشغيل",
    "business.efficiency.text": "عمليات مبسطة تضمن تقليل التكاليف والالتزام التام بجدول الرحلات لضمان وصولك في الوقت المحدد.",
    "business.optional.title": "خدمات اختيارية",
    "business.optional.text": "خصص رحلتك عبر إضافة خدمات الطعام، الوزن الزائد، أو اختيار المقاعد حسب رغبتك.",
    "business.digital.title": "حجز رقمي سلس",
    "business.digital.text": "منصة إلكترونية سهلة الاستخدام تتيح لك إتمام حجزك في دقائق من أي مكان في العالم.",
    "business.sustain.title": "الاستدامة",
    "business.sustain.text": "نلتزم بتقليل بصمتنا الكربونية عبر استخدام طائرات حديثة وتحسين كفاءة المسارات الجوية.",
    "business.partner.title": "شراكات استراتيجية",
    "business.partner.text": "نبني شراكات محلية ودولية لتوسيع شبكتنا وتعزيز تجربة مسافرينا على أرض الواقع.",

    // Business — Intel
    "services.biz.badge": "نموذج العمل",
    "business.intel.title": "ذكاء تشغيلي يخدم المسافر",
    "business.intel.text": "نعتمد على أسطول موحد يقلل تكاليف الصيانة، ومسارات محسوبة بدقة، وتكنولوجيا حديثة لإدارة العمليات — كل ذلك يُترجم إلى أسعار أقل وخدمة أفضل لك.",
    "services.model.label": "نموذج ذكي ومستدام",

    // Fleet — Hero
    "fleet.hero.badge": "الأسطول",
    "fleet.title": "أسطولنا: حداثة وكفاءة",
    "fleet.hero.sub": "طائرات متطورة لرحلات مريحة وموثوقة",

    // Fleet — Aircraft
    "fleet.text": "نعتمد في فرناس للطيران على أسطول حديث من الطائرات ذات البدن الضيق المصممة للرحلات قصيرة ومتوسطة المدى، مما يضمن أعلى مستويات الكفاءة والراحة لمسافرينا.",
    "fleet.main.title": "الطائرة الرئيسية للأسطول",
    "fleet.main.desc": "طائرات متطورة من الجيل الجديد مزودة بمحركات عالية الكفاءة لتقليل استهلاك الوقود وتوفير تجربة سفر هادئة ومريحة على المسارات الإقليمية.",
    "fleet.seats": "مقعد",
    "fleet.range": "كم مدى التشغيل",
    "fleet.speed": "كم/سا سرعة",
    "fleet.rating": "تقييم الكفاءة",
    "fleet.comfort.title": "راحة الركاب",
    "fleet.comfort.text": "تصميم داخلي يوفر مساحة مريحة للجلوس مع إضاءة ذكية وتهوية محسّنة لرحلة أكثر راحة.",
    "fleet.sustainability.title": "الاستدامة",
    "fleet.sustainability.text": "تقنيات حديثة لتقليل استهلاك الوقود والانبعاثات الكربونية بما يتماشى مع معايير البيئة العالمية.",
    "fleet.reliability.title": "الموثوقية",
    "fleet.reliability.text": "برامج صيانة دورية صارمة وفق أعلى المعايير الدولية لضمان أعلى مستويات الأداء والأمان في كل رحلة.",

    // Network
    "network.badge": "الشبكة",
    "network.title": "وجهاتنا: نصلك بما تحب",
    "network.text": "انطلاقاً من مركزنا في بغداد، نهدف إلى بناء شبكة خطوط قوية تشمل أبرز الوجهات الإقليمية والدولية.",
    "network.item1": "المدن الكبرى في الشرق الأوسط.",
    "network.item2": "دول مجلس التعاون الخليجي.",
    "network.item3": "مراكز الأعمال الإقليمية.",
    "network.item4": "وجهات مختارة في أوروبا وآسيا قريباً.",
    "fleet.network.label": "شبكة خطوط متنامية",

    // Safety — Hero
    "safety.hero.badge": "الأولوية القصوى",
    "safety.title": "السلامة أولاً.. ودائماً",
    "safety.hero.sub": "في فرناس للطيران، السلامة ليست مجرد إجراء — بل هي ثقافة عمل.",

    // Safety — Philosophy
    "safety.phil.badge": "فلسفة السلامة",
    "safety.phil.title": "السلامة ثقافة، لا مجرد إجراء",
    "safety.phil.text": "نؤمن في فرناس للطيران أن السلامة تبدأ من القرار الأول وتمتد إلى آخر لحظة في الرحلة. نعمل وفق أعلى المعايير الدولية ونضع سلامة مسافرينا وطاقمنا فوق كل اعتبار.",
    "safety.sms.label": "نظام إدارة السلامة SMS",
    "safety.text": "في فرناس للطيران، السلامة ليست مجرد إجراء، بل هي ثقافة عمل. نحن نلتزم بالآتي:",

    // Safety — Pillars
    "safety.pillars.title": "ركائز السلامة لدينا",
    "safety.compliance.title": "الامتثال الكامل",
    "safety.compliance.text": "نعمل وفق لوائح سلطة الطيران المدني العراقي والمعايير الدولية لمنظمة الطيران المدني الدولي (إيكاو) واتحاد النقل الجوي الدولي (إياتا).",
    "safety.training.title": "التدريب المستمر",
    "safety.training.text": "أطقم طيران مدربة وفق أحدث البرامج العالمية، مع تقييمات دورية منتظمة لضمان أعلى مستوى من الجاهزية التشغيلية.",
    "safety.transparency.title": "الشفافية",
    "safety.transparency.text": "نظام إدارة سلامة متكامل يضمن المساءلة والتحسين المستمر، مع ثقافة الإبلاغ المفتوح عن أي مخاوف تشغيلية.",
    "safety.prev.title": "الصيانة الوقائية",
    "safety.prev.text": "برامج صيانة وقائية صارمة تتجاوز الحد الأدنى من المتطلبات لضمان أن كل طائرة في أسطولنا في أعلى حالة تشغيلية.",

    // Safety — Cycle
    "safety.cycle.badge": "منهجيتنا",
    "safety.cycle.title": "دورة السلامة في فرناس",
    "safety.t1.title": "١. التقييم والرصد المستمر",
    "safety.t1.text": "رصد ومراقبة مستمرة لجميع العمليات الجوية والأرضية لتحديد أي مخاطر محتملة قبل حدوثها.",
    "safety.t2.title": "٢. إدارة المخاطر",
    "safety.t2.text": "تحليل شامل للمخاطر وتطبيق إجراءات التخفيف المناسبة لضمان سلامة كل رحلة.",
    "safety.t3.title": "٣. ضمان الجودة",
    "safety.t3.text": "تدقيق داخلي وخارجي دوري للتحقق من الامتثال لجميع المعايير والإجراءات المعتمدة.",
    "safety.t4.title": "٤. التحسين المستمر",
    "safety.t4.text": "تطوير مستمر للأنظمة والإجراءات بناءً على أحدث البيانات والمستجدات الدولية في مجال سلامة الطيران.",

    // Experience — Hero
    "exp.hero.badge": "تجربتك تهمنا",
    "experience.title": "رحلة سلسة من الحجز إلى الوصول",
    "exp.hero.sub": "نضع المسافر في قلب كل ما نفعله",
    "experience.text": "نحن هنا لنجعل سفرك أكثر سهولة عبر:",

    // Experience — Journey
    "exp.journey.badge": "رحلتك معنا",
    "experience.journey.title": "كل لحظة في رحلتك مصممة لك",
    "experience.step1.title": "الحجز الرقمي",
    "experience.step1.text": "احجز رحلتك في دقائق عبر منصتنا الإلكترونية السهلة والآمنة.",
    "experience.step2.title": "تسجيل الوصول",
    "experience.step2.text": "تسجيل وصول إلكتروني أو في المطار بسهولة وسرعة دون انتظار طويل.",
    "experience.step3.title": "على متن الطائرة",
    "experience.step3.text": "ضيافة عراقية أصيلة وطاقم محترف يرعاك طوال رحلتك.",
    "experience.step4.title": "الوصول",
    "experience.step4.text": "نصلك إلى وجهتك في الوقت المحدد مع إجراءات وصول سلسة وفعّالة.",

    // Experience — Features
    "experience.features.title": "ما يميز تجربتك مع فرناس",
    "experience.booking.title": "حجز ذكي",
    "experience.booking.text": "منصة إلكترونية بسيطة وسريعة لإتمام حجزك في دقائق مع خيارات دفع متعددة وآمنة.",
    "experience.hospitality.title": "ضيافة عراقية",
    "experience.hospitality.text": "طاقم طيران محترف يستقبلك بابتسامة وخدمة راقية تعكس أصالة الضيافة العراقية الشهيرة.",
    "experience.ground.title": "إجراءات أرضية فعالة",
    "experience.ground.text": "تسريع عمليات تسجيل الوصول والمغادرة لضمان راحتك وتقليل وقت الانتظار في المطار إلى أدنى مستوى.",

    // Experience — CTA
    "experience.cta.title": "جاهز لتجربة فرناس؟",
    "experience.cta.text": "تواصل معنا للحصول على أحدث المعلومات عن رحلاتنا وخدماتنا.",

    // Values — Hero
    "values.hero.badge": "ما نؤمن به",
    "values.title": "القيم المؤسسية",
    "values.hero.sub": "المبادئ التي تُشكّل هويتنا وتوجّه قراراتنا في كل يوم",

    // Values — Cards
    "values.intro": "في فرناس للطيران، قيمنا ليست كلمات على ورق — بل هي المعيار الذي نحكم به على كل قرار نتخذه، ومرساة هويتنا كشركة طيران عراقية تطمح للريادة الإقليمية.",
    "values.safety.title": "السلامة",
    "values.safety.text": "الأولوية المطلقة في كل قرار نتخذه. لا مساومة على سلامة ركابنا وطاقمنا وطائراتنا.",
    "values.reliability.title": "الموثوقية",
    "values.reliability.text": "نفي بوعودنا تجاه مسافرينا وشركائنا. الالتزام بالمواعيد والجودة ليس خياراً بل التزام راسخ.",
    "values.integrity.title": "النزاهة",
    "values.integrity.text": "الوضوح والشفافية في كافة تعاملاتنا. نتصرف بصدق مع عملائنا وشركائنا وموظفينا والمجتمع.",
    "values.efficiency.title": "الكفاءة",
    "values.efficiency.text": "استغلال الموارد بأفضل طريقة لتقديم أفضل قيمة. الكفاءة التشغيلية تنعكس مباشرة على أسعار تذاكرنا.",
    "values.customer.title": "التركيز على العميل",
    "values.customer.text": "المسافر هو محور اهتمامنا دائماً. كل قرار نتخذه يبدأ بسؤال: كيف يخدم هذا مسافرينا؟",
    "values.national.title": "الفخر الوطني",
    "values.national.text": "نحمل اسم العراق بفخر في كل رحلة، ونسعى لأن نكون سفراء حضارته وتطلعاته أينما حللنا.",

    // Values — Commitment
    "values.commit.icon": "التزام حقيقي بالتميز",
    "values.commit.badge": "التزامنا",
    "values.commit.title": "قيم تتجلى في كل تفصيل",
    "values.commit.text": "قيمنا ليست شعارات معلّقة على جدران مكاتبنا. إنها المعيار الذي نحاسب به أنفسنا يومياً، ونرحب بأن يحاسبنا به مسافرونا وشركاؤنا.",
    "values.commit.btn": "تعرف أكثر على قصتنا",

    // Contact — Hero
    "contact.hero.badge": "نسعد بتواصلك",
    "contact.hero.h1": "تواصل مع فرناس",
    "contact.hero.sub": "فريقنا جاهز للإجابة على استفساراتك وتقديم المساعدة",

    // Contact — Info
    "contact.info.badge": "معلومات التواصل",
    "contact.title": "تواصل معنا",
    "contact.info.title": "كيف تصل إلينا؟",
    "contact.text": "يسعدنا استقبال استفساراتكم والتواصل معكم.",
    "contact.loc.label": "الموقع",
    "contact.location": "بغداد، جمهورية العراق",
    "contact.email.label": "البريد الإلكتروني",
    "contact.phone.label": "الهاتف",
    "contact.hours.label": "ساعات العمل",
    "contact.hours": "السبت – الخميس: 9 صباحاً – 5 مساءً",
    "contact.follow": "تابعنا",

    // Contact — Form
    "contact.form.title": "أرسل لنا رسالة",
    "contact.name": "الاسم الكامل",
    "contact.email": "البريد الإلكتروني",
    "contact.phone": "رقم الهاتف",
    "contact.message": "رسالتك",
    "contact.submit": "إرسال الرسالة",
    "contact.name.ph": "أدخل اسمك الكامل",
    "contact.email.ph": "بريدك الإلكتروني",
    "contact.phone.ph": "+964 000 000 0000",
    "contact.msg.ph": "اكتب رسالتك هنا...",

    // Contact — Map
    "contact.map.city": "بغداد، جمهورية العراق",
    "contact.map.airport": "مطار بغداد الدولي — BGW",

    // Our Fleet page
    "ourfleet.badge": "الأسطول",
    "ourfleet.title": "أسطولنا",
    "ourfleet.hero.sub": "طائرات حديثة مصممة لتقديم تجربة سفر آمنة ومريحة.",
    "ourfleet.aircraft.badge": "الطائرة",
    "ourfleet.a320.desc": "طائرة ضيقة البدن من الجيل الجديد، تمثل العمود الفقري لأسطول فرناس على مسارات الشرق الأوسط والخليج. تتميز بمقصورة هادئة ومحركات فائقة الكفاءة، مما يتيح لفرناس تقديم رحلات مريحة ومنضبطة بأعلى معايير الدقة والالتزام.",
    "ourfleet.a320.typeVal": "ضيقة البدن",
    "ourfleet.a320.rangeVal": "6,150 كم",
    "ourfleet.a320.comfortVal": "اقتصادي راقٍ",
    "ourfleet.a320.routeVal": "قصير ومتوسط",
    "ourfleet.a320.effVal": "عالية الكفاءة",
    "ourfleet.a340.desc": "طائرة عريضة البدن فائقة المدى، تمثل ركيزة فرناس في الرحلات الدولية البعيدة. بمداها الاستثنائي الذي يتجاوز 16,000 كيلومتر ومقصورتها الواسعة المتعددة الدرجات، تفتح أبواب العالم لمسافري فرناس نحو الوجهات الأوروبية والآسيوية وما بعدها.",
    "ourfleet.a340.typeVal": "عريضة البدن",
    "ourfleet.a340.rangeVal": "16,670 كم",
    "ourfleet.a340.comfortVal": "متعدد الدرجات",
    "ourfleet.a340.routeVal": "بعيد المدى",
    "ourfleet.a340.effVal": "مدى استثنائي",
    "spec.type": "نوع الطائرة",
    "spec.range": "المدى",
    "spec.comfort": "المقصورة",
    "spec.route": "نوع الرحلة",
    "spec.efficiency": "الكفاءة",
    "acDetail.a320.tagline": "مدى ذكي. راحة فائقة الكفاءة.",
    "acDetail.a320.p1": "يمثل إيرباص A320 القلب التشغيلي لشبكة فرناس الإقليمية، إذ يربط بغداد بدول الخليج والشام وعواصم الشرق الأوسط الرئيسية بموثوقية عالية وأناقة لافتة. تتيح محركاته الفائقة الكفاءة تقليل التكاليف التشغيلية مع الحفاظ على الانضباط في المواعيد.",
    "acDetail.a320.p2": "صُممت مقصورة الطائرة لتحقيق أقصى درجات الراحة في رحلات فرناس التي تتراوح بين ساعة ونصف وثلاث ساعات، بمقاعد مريحة ومساحات تخزين علوية سخية وخدمة متميزة على متنها تعكس أسلوب فرناس في رعاية المسافر.",
    "acDetail.a340.tagline": "مدى لا نظير له. وصول استثنائي.",
    "acDetail.a340.p1": "يُعدّ إيرباص A340-500 بوابة فرناس إلى العالم — طائرة عريضة البدن رباعية المحركات بمدى استثنائي، تحمل مسافرينا مباشرةً من بغداد إلى وجهات في أوروبا وشرق آسيا وما وراءها. بحد أقصى للمدى يتجاوز 16,000 كيلومتر، لا توجد وجهة خارج نطاق طموحاتنا.",
    "acDetail.a340.p2": "تضمن مقصورتها الواسعة المتعددة الدرجات — المصممة بعناية لمتطلبات السفر بعيد المدى — وصول كل راكب منتعشاً ومستعداً. إن موثوقية A340-500 المُثبتة واحتياطي وقودها الاستثنائي يجعلانها الطائرة المثالية لأكثر مسارات فرناس طموحاً وبُعداً.",
    "accord.dims": "أبعاد الطائرة",
    "accord.tech": "المواصفات التقنية",
    "accord.cabin": "تهيئة المقصورة",
    "accord.crew": "متطلبات الطاقم",

    // Footer
    "footer.desc": "فرناس للطيران شركة طيران عراقية واعدة تنطلق من بغداد نحو شبكة إقليمية ودولية حديثة.",
    "footer.links": "روابط سريعة",
    "footer.company": "الشركة",
    "footer.info": "معلومات",
    "footer.copy": "© 2026 فرناس للطيران. جميع الحقوق محفوظة.",
    "footer.about": "من نحن",
    "footer.business": "نموذج الأعمال",
    "footer.fleet": "الأسطول",
    "footer.ourFleet": "أسطولنا",
    "footer.safety": "السلامة",
    "footer.experience": "تجربة العملاء",
    "footer.values": "القيم",
    "footer.contact": "تواصل معنا",
    "footer.careers": "الوظائف",
    "footer.press": "الصحافة",
    "footer.legal": "الشروط القانونية",

    // Form feedback
    "form.success": "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.",
    "form.error": "الرجاء ملء جميع الحقول."
  },

  en: {
    // Brand / Logo
    "brand.ar": "Fernass Airlines",
    "brand.en": "FERNASS AIRLINES",

    // Navigation
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.business": "Business Model",
    "nav.fleet": "Fleet & Network",
    "nav.ourFleet": "Our Fleet",
    "nav.safety": "Safety",
    "nav.experience": "Experience",
    "nav.values": "Values",
    "nav.contact": "Contact",

    // Buttons & UI
    "btn.book": "Book Your Journey",
    "btn.discover": "Discover More",
    "scroll": "Scroll",

    // Home — Hero
    "home.badge": "The New Iraqi Carrier",
    "home.hero.title": "Fernass Airlines… Your Gateway from Baghdad to the World",
    "home.hero.subtitle": "Connecting Iraq to the region and beyond with a modern vision that prioritizes value and comfort.",

    // Home — Story section
    "home.story.badge": "Our Story",
    "home.story.title": "An Iraqi Airline of a New Kind",
    "home.intro": "Fernass is a promising Iraqi airline, launched from the heart of Baghdad to redefine regional air travel. We combine operational efficiency with the highest safety standards to provide you with a reliable travel experience at competitive prices.",
    "home.story.btn": "Read Our Story",
    "home.airport.label": "Baghdad International Airport",

    // Home — Why
    "home.why.badge": "Why Fernass?",
    "home.why.title": "Why Choose Fernass Airlines?",
    "home.why.fares.title": "Competitive Fares",
    "home.why.fares.text": "Smart travel with well-studied costs without compromising on quality.",
    "home.why.time.title": "Punctuality",
    "home.why.time.text": "We are as committed to your time as we are to your safety.",
    "home.why.fleet.title": "Modern Fleet",
    "home.why.fleet.text": "Advanced aircraft designed for your comfort and a reduced environmental footprint.",
    "home.why.hub.title": "Our Hub, Baghdad",
    "home.why.hub.text": "A strategic location perfectly positioned to bridge the East and the West.",

    // Home — Stats
    "home.stats.badge": "By the Numbers",
    "home.stats.title": "Our Ambitions in Numbers",
    "home.stat.dest": "Target Destinations",
    "home.stat.fleet": "Fleet Aircraft",
    "home.stat.safety": "Safety Commitment",
    "home.stat.hub": "Main Hub — Baghdad",

    // Home — CTA
    "home.cta.title": "Ready to Take Off?",
    "home.cta.text": "Contact us today to learn more about our flights and future plans.",

    // About — Hero
    "about.hero.badge": "Our Story",
    "about.title": "The Fernass Story: Iraqi Ambition Soaring High",
    "about.hero.sub": "From the heart of Baghdad toward boundless horizons",

    // About — Foundation
    "about.found.badge": "Foundation",
    "about.found.title": "Where Did We Begin?",
    "about.text": "Fernass Airlines was established to be a national carrier that blends modernity with value. From our headquarters in Baghdad, we strive to be the bridge connecting Iraqi travelers to key regional and international destinations through a flexible business model tailored to the needs of the modern traveler.",
    "about.text2": "The name \"Fernass\" is inspired by Abbas ibn Firnas, the Arab Andalusian scholar and inventor who pioneered flight centuries ago — a tribute to the Arab civilisation's legacy of innovation and pioneering spirit.",
    "about.hub.label": "Baghdad — Point of Departure",

    // About — Vision & Mission
    "about.id.badge": "Our Identity",
    "about.vm.title": "Vision & Mission",
    "about.vision.title": "Our Vision",
    "about.vision.text": "To become the leading value-based airline in Iraq, setting new benchmarks for safety, reliability, and passenger satisfaction.",
    "about.mission.title": "Our Mission",
    "about.mission.text": "To deliver safe, punctual, and affordable flights while actively contributing to the growth of the national economy, tourism, and business sectors in Iraq.",

    // About — Stats
    "about.stat.launch": "Target Launch Year",
    "about.stat.dest": "Target Destinations",
    "about.stat.hub": "Hub Code — Baghdad",

    // About — Team
    "about.team.icon": "Professional Iraqi Team",
    "about.team.badge": "Our Team",
    "about.team.title": "Iraqi Expertise at the Forefront",
    "about.team.text": "The Fernass team comprises Iraqi professionals trained to the highest international standards in aviation, management, and service — united by one passion: delivering the best flying experience to the Iraqi traveler.",
    "about.team.btn": "Join the Team",

    // Business — Hero
    "services.hero.badge": "Our Model",
    "business.title": "The Concept of Value-Based Aviation",
    "services.hero.sub": "Transparency and efficiency in every flight",

    // Business — Philosophy
    "services.phil.badge": "Our Philosophy",
    "services.phil.title": "Air Travel for Everyone",
    "services.phil.text": "At Fernass Airlines, we believe air travel should be accessible to everyone. That's why we adopt a smart operational model that gives you the transparency and flexibility you need.",

    // Business — Offer
    "services.offer.title": "What We Offer You",
    "business.text": "At Fernass Airlines, we believe that air travel should be accessible to everyone. Therefore, we adopt a smart operational model that offers:",
    "business.price.title": "Pricing Transparency",
    "business.price.text": "Pay only for what you need with a variety of ticket options. No hidden fees, no surprises at booking.",
    "business.efficiency.title": "Operational Efficiency",
    "business.efficiency.text": "Streamlined operations that ensure cost reduction and total commitment to the flight schedule so you arrive on time, every time.",
    "business.optional.title": "Optional Services",
    "business.optional.text": "Customize your journey by adding meal services, extra baggage, or seat selection according to your preference.",
    "business.digital.title": "Seamless Digital Booking",
    "business.digital.text": "A user-friendly digital platform lets you complete your booking in minutes from anywhere in the world.",
    "business.sustain.title": "Sustainability",
    "business.sustain.text": "We are committed to reducing our carbon footprint through modern aircraft and optimised flight routing.",
    "business.partner.title": "Strategic Partnerships",
    "business.partner.text": "We build local and international partnerships to expand our network and enhance the on-ground experience for our passengers.",

    // Business — Intel
    "services.biz.badge": "Business Model",
    "business.intel.title": "Operational Intelligence Serving the Traveller",
    "business.intel.text": "We rely on a unified fleet that reduces maintenance costs, precisely calculated routes, and modern operations management technology — all of which translates into lower prices and better service for you.",
    "services.model.label": "Smart & Sustainable Model",

    // Fleet — Hero
    "fleet.hero.badge": "The Fleet",
    "fleet.title": "Our Fleet: Modernity and Efficiency",
    "fleet.hero.sub": "Advanced aircraft for comfortable and reliable journeys",

    // Fleet — Aircraft
    "fleet.text": "Fernass Airlines operates a modern fleet of narrow-body aircraft optimized for short and medium-haul routes, ensuring the highest levels of efficiency and comfort for our passengers.",
    "fleet.main.title": "Main Fleet Aircraft",
    "fleet.main.desc": "Next-generation advanced aircraft equipped with high-efficiency engines to reduce fuel consumption and provide a quiet, comfortable travel experience on regional routes.",
    "fleet.seats": "Seats",
    "fleet.range": "km Range",
    "fleet.speed": "km/h Speed",
    "fleet.rating": "Efficiency Rating",
    "fleet.comfort.title": "Passenger Comfort",
    "fleet.comfort.text": "Interior design providing ample legroom with smart lighting and enhanced ventilation for a more comfortable journey.",
    "fleet.sustainability.title": "Sustainability",
    "fleet.sustainability.text": "Modern technologies to reduce fuel consumption and carbon emissions in line with global environmental standards.",
    "fleet.reliability.title": "Reliability",
    "fleet.reliability.text": "Rigorous periodic maintenance programmes per the highest international standards to ensure peak performance and safety on every flight.",

    // Network
    "network.badge": "Network",
    "network.title": "Our Destinations: Connecting You to What You Love",
    "network.text": "Operating from our hub in Baghdad, we aim to build a robust route network covering the most prominent regional and international destinations.",
    "network.item1": "Major cities across the Middle East.",
    "network.item2": "GCC destinations.",
    "network.item3": "Regional business hubs.",
    "network.item4": "Select destinations in Europe and Asia, coming soon.",
    "fleet.network.label": "Growing Route Network",

    // Safety — Hero
    "safety.hero.badge": "Top Priority",
    "safety.title": "Safety First… Always",
    "safety.hero.sub": "At Fernass Airlines, safety is not just a procedure — it is a work culture.",

    // Safety — Philosophy
    "safety.phil.badge": "Safety Philosophy",
    "safety.phil.title": "Safety is a Culture, Not Just Procedure",
    "safety.phil.text": "At Fernass Airlines, we believe that safety begins with the very first decision and extends to the last moment of every journey. We operate to the highest international standards and place the safety of our passengers and crew above all considerations.",
    "safety.sms.label": "Safety Management System",
    "safety.text": "At Fernass Airlines, safety is not just a procedure; it is our corporate culture. We are committed to:",

    // Safety — Pillars
    "safety.pillars.title": "Our Safety Pillars",
    "safety.compliance.title": "Full Compliance",
    "safety.compliance.text": "We operate in accordance with Iraqi Civil Aviation Authority regulations and international standards of ICAO and IATA.",
    "safety.training.title": "Continuous Training",
    "safety.training.text": "Flight crews trained on the latest global programmes, with regular periodic evaluations to ensure the highest level of operational readiness.",
    "safety.transparency.title": "Transparency",
    "safety.transparency.text": "An integrated Safety Management System ensuring accountability and continuous improvement, with an open reporting culture for any operational concerns.",
    "safety.prev.title": "Preventive Maintenance",
    "safety.prev.text": "Rigorous preventive maintenance programmes exceeding minimum requirements to ensure every aircraft in our fleet is in peak operating condition.",

    // Safety — Cycle
    "safety.cycle.badge": "Our Methodology",
    "safety.cycle.title": "Fernass Safety Cycle",
    "safety.t1.title": "1. Continuous Assessment & Monitoring",
    "safety.t1.text": "Continuous monitoring of all flight and ground operations to identify any potential risks before they materialise.",
    "safety.t2.title": "2. Risk Management",
    "safety.t2.text": "Comprehensive risk analysis and application of appropriate mitigation procedures to ensure the safety of every flight.",
    "safety.t3.title": "3. Quality Assurance",
    "safety.t3.text": "Regular internal and external audits to verify compliance with all approved standards and procedures.",
    "safety.t4.title": "4. Continuous Improvement",
    "safety.t4.text": "Ongoing development of systems and procedures based on the latest data and international developments in aviation safety.",

    // Experience — Hero
    "exp.hero.badge": "Your Experience Matters",
    "experience.title": "A Seamless Journey from Booking to Arrival",
    "exp.hero.sub": "We place the traveller at the heart of everything we do",
    "experience.text": "We are here to make your travel easier through:",

    // Experience — Journey
    "exp.journey.badge": "Your Journey with Us",
    "experience.journey.title": "Every Moment of Your Journey Designed for You",
    "experience.step1.title": "Digital Booking",
    "experience.step1.text": "Book your flight in minutes via our easy and secure online platform.",
    "experience.step2.title": "Check-In",
    "experience.step2.text": "Online or airport check-in with ease and speed, without long waiting times.",
    "experience.step3.title": "On Board",
    "experience.step3.text": "Authentic Iraqi hospitality and a professional crew caring for you throughout your flight.",
    "experience.step4.title": "Arrival",
    "experience.step4.text": "We deliver you to your destination on time with smooth and efficient arrival procedures.",

    // Experience — Features
    "experience.features.title": "What Makes Your Fernass Experience Special",
    "experience.booking.title": "Smart Booking",
    "experience.booking.text": "A simple and fast digital platform to complete your booking in minutes with multiple secure payment options.",
    "experience.hospitality.title": "Iraqi Hospitality",
    "experience.hospitality.text": "A professional flight crew welcoming you with a smile and elevated service that reflects the renowned tradition of Iraqi hospitality.",
    "experience.ground.title": "Efficient Ground Operations",
    "experience.ground.text": "Accelerated check-in and departure processes to ensure your comfort and minimise airport waiting time.",

    // Experience — CTA
    "experience.cta.title": "Ready for the Fernass Experience?",
    "experience.cta.text": "Contact us for the latest information on our flights and services.",

    // Values — Hero
    "values.hero.badge": "What We Believe In",
    "values.title": "Corporate Values",
    "values.hero.sub": "The principles that shape our identity and guide our decisions every day",

    // Values — Cards
    "values.intro": "At Fernass Airlines, our values are not words on paper — they are the standard by which we judge every decision we make, and the anchor of our identity as an Iraqi airline aspiring to regional leadership.",
    "values.safety.title": "Safety",
    "values.safety.text": "The absolute priority in every decision we make. No compromise on the safety of our passengers, crew, and aircraft.",
    "values.reliability.title": "Reliability",
    "values.reliability.text": "We honour our commitments to passengers and partners. Adhering to schedules and quality is not an option but a firm commitment.",
    "values.integrity.title": "Integrity",
    "values.integrity.text": "Clarity and transparency in all our dealings. We act honestly with our customers, partners, employees, and the community.",
    "values.efficiency.title": "Efficiency",
    "values.efficiency.text": "Using resources in the best way to deliver the best value. Operational efficiency translates directly into our ticket prices.",
    "values.customer.title": "Customer Focus",
    "values.customer.text": "The traveller is always at the centre of our attention. Every decision we make starts with the question: how does this serve our passengers?",
    "values.national.title": "National Pride",
    "values.national.text": "We carry Iraq's name with pride on every flight, striving to be ambassadors of its civilisation and aspirations wherever we land.",

    // Values — Commitment
    "values.commit.icon": "A Genuine Commitment to Excellence",
    "values.commit.badge": "Our Commitment",
    "values.commit.title": "Values Reflected in Every Detail",
    "values.commit.text": "Our values are not slogans hanging on office walls. They are the standard by which we hold ourselves accountable daily, and we welcome being held to them by our passengers and partners.",
    "values.commit.btn": "Learn More About Our Story",

    // Contact — Hero
    "contact.hero.badge": "We'd Love to Hear from You",
    "contact.hero.h1": "Get in Touch with Fernass",
    "contact.hero.sub": "Our team is ready to answer your inquiries and provide assistance",

    // Contact — Info
    "contact.info.badge": "Contact Information",
    "contact.title": "Contact Us",
    "contact.info.title": "How to Reach Us",
    "contact.text": "We are happy to receive your inquiries and connect with you.",
    "contact.loc.label": "Location",
    "contact.location": "Baghdad, Republic of Iraq",
    "contact.email.label": "Email",
    "contact.phone.label": "Phone",
    "contact.hours.label": "Working Hours",
    "contact.hours": "Saturday – Thursday: 9AM – 5PM",
    "contact.follow": "Follow Us",

    // Contact — Form
    "contact.form.title": "Send Us a Message",
    "contact.name": "Full Name",
    "contact.email": "Email Address",
    "contact.phone": "Phone Number",
    "contact.message": "Your Message",
    "contact.submit": "Send Message",
    "contact.name.ph": "Enter your full name",
    "contact.email.ph": "Your email address",
    "contact.phone.ph": "+964 000 000 0000",
    "contact.msg.ph": "Write your message here...",

    // Contact — Map
    "contact.map.city": "Baghdad, Republic of Iraq",
    "contact.map.airport": "Baghdad International Airport — BGW",

    // Our Fleet page
    "ourfleet.badge": "Fleet",
    "ourfleet.title": "Our Fleet",
    "ourfleet.hero.sub": "Modern aircraft designed to deliver a safe and comfortable travel experience.",
    "ourfleet.aircraft.badge": "AIRCRAFT",
    "ourfleet.a320.desc": "A next-generation narrow-body aircraft forming the backbone of Firnas' regional network. Known for its quiet cabin and fuel-efficient engines, the A320 enables Firnas to deliver punctual and comfortable short and medium-haul flights across the Middle East and the Gulf.",
    "ourfleet.a320.typeVal": "Narrow-Body",
    "ourfleet.a320.rangeVal": "6,150 km",
    "ourfleet.a320.comfortVal": "Premium Economy",
    "ourfleet.a320.routeVal": "Short–Medium Haul",
    "ourfleet.a320.effVal": "High Efficiency",
    "ourfleet.a340.desc": "An ultra-long-range wide-body aircraft and the cornerstone of Firnas' international ambitions. With a range exceeding 16,000 km and a spacious multi-class cabin, the A340-500 connects Firnas passengers to destinations across Europe, Asia, and beyond in unmatched comfort.",
    "ourfleet.a340.typeVal": "Wide-Body",
    "ourfleet.a340.rangeVal": "16,670 km",
    "ourfleet.a340.comfortVal": "Multi-Class",
    "ourfleet.a340.routeVal": "Long Haul",
    "ourfleet.a340.effVal": "Ultra-Long Range",
    "spec.type": "Aircraft Type",
    "spec.range": "Range",
    "spec.comfort": "Cabin",
    "spec.route": "Route Type",
    "spec.efficiency": "Efficiency",
    "acDetail.a320.tagline": "SMART RANGE. EFFICIENT COMFORT.",
    "acDetail.a320.p1": "The Airbus A320 forms the operational core of Firnas Airlines' regional network, connecting Baghdad to Gulf destinations, the Levant, and key Middle Eastern capitals with high reliability. Its fuel-efficient engines enable lower operating costs while preserving the schedule precision our passengers expect.",
    "acDetail.a320.p2": "The cabin is designed to maximize passenger comfort across Firnas' one-and-a-half to three-hour routes — ergonomic seating, generous overhead storage, and attentive onboard service define every journey on our A320 fleet.",
    "acDetail.a340.tagline": "ULTRA RANGE. UNMATCHED REACH.",
    "acDetail.a340.p1": "The Airbus A340-500 is Firnas Airlines' gateway to the world — a four-engine, ultra-long-range wide-body that carries our passengers non-stop from Baghdad to destinations across Europe, East Asia, and beyond. With a maximum range exceeding 16,000 km, no destination lies beyond the reach of Firnas.",
    "acDetail.a340.p2": "Its spacious multi-class cabin — thoughtfully configured for long-haul travel — ensures every passenger arrives refreshed and ready. The A340-500's proven reliability and exceptional fuel endurance make it the ideal aircraft for Firnas' most ambitious and far-reaching routes.",
    "accord.dims": "Aircraft Dimensions",
    "accord.tech": "Technical Specifications",
    "accord.cabin": "Cabin Configuration",
    "accord.crew": "Crew Requirements",

    // Footer
    "footer.desc": "Fernass Airlines is a promising Iraqi airline launched from Baghdad toward a modern regional and international network.",
    "footer.links": "Quick Links",
    "footer.company": "Company",
    "footer.info": "Information",
    "footer.copy": "© 2026 Fernass Airlines. All rights reserved.",
    "footer.about": "About Us",
    "footer.business": "Business Model",
    "footer.fleet": "Fleet",
    "footer.ourFleet": "Our Fleet",
    "footer.safety": "Safety",
    "footer.experience": "Experience",
    "footer.values": "Values",
    "footer.contact": "Contact",
    "footer.careers": "Careers",
    "footer.press": "Press",
    "footer.legal": "Legal",

    // Form feedback
    "form.success": "Message sent successfully! We'll be in touch soon.",
    "form.error": "Please fill in all fields."
  }
};

function applyTranslations(lang) {
  const selectedLang = translations[lang] ? lang : "ar";

  document.documentElement.lang = selectedLang;
  document.documentElement.dir = selectedLang === "ar" ? "rtl" : "ltr";
  document.body.dir = selectedLang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("english-mode", selectedLang === "en");

  document.querySelectorAll("[data-i18n]").forEach(function(el) {
    var key = el.getAttribute("data-i18n");
    var value = translations[selectedLang][key];
    if (value !== undefined && value !== null && value !== "") {
      el.textContent = value;
    } else {
      console.warn("Missing translation key:", selectedLang, key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el) {
    var key = el.getAttribute("data-i18n-placeholder");
    var value = translations[selectedLang][key];
    if (value !== undefined && value !== null && value !== "") {
      el.setAttribute("placeholder", value);
    } else {
      console.warn("Missing placeholder key:", selectedLang, key);
    }
  });

  document.querySelectorAll("[data-lang-toggle]").forEach(function(btn) {
    btn.textContent = selectedLang === "ar" ? "EN" : "AR";
  });

  localStorage.setItem("siteLang", selectedLang);
}

document.addEventListener("DOMContentLoaded", function() {
  var savedLang = localStorage.getItem("siteLang") || "ar";
  applyTranslations(savedLang);

  document.querySelectorAll("[data-lang-toggle]").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var currentLang = localStorage.getItem("siteLang") || "ar";
      var nextLang = currentLang === "ar" ? "en" : "ar";
      applyTranslations(nextLang);
    });
  });
});
