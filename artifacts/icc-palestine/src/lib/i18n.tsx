import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'ar';

const en = {
  nav: { about: 'About', work: 'Our work', membership: 'Membership', resources: 'Global ICC', news: 'News', board: 'Board', toggle: 'العربية', menu: 'Menu', close: 'Close' },
  hero: {
    kicker: 'International Chamber of Commerce · Palestine',
    l1: 'Palestinian enterprise.',
    l2: 'Global terms.',
    body: 'ICC Palestine is the national gateway to the world business organization — bringing Palestinian companies into the rooms where the rules of international trade are written, tested and applied.',
    cta1: 'Explore membership', cta2: 'See what we do', scroll: 'Scroll',
  },
  marquee: ['Trade', 'Arbitration', 'Policy', 'Learning', 'Standards', 'Advocacy', 'Certificates of origin', 'Global networks'],
  about: {
    tag: '01 — Mission',
    title: 'A local voice inside a global system.',
    p1: 'Every Palestinian exporter, importer and investor works within international rules — Incoterms, documentary credits, arbitration clauses, customs standards. ICC Palestine exists so that those rules are understood here, used well here, and shaped with a Palestinian perspective.',
    p2: 'We act as a bridge in both directions: carrying the priorities of Palestinian business into the ICC network, and bringing ICC tools, expertise and standards home. Hosted under FPCCIA leadership with UNDP support, ICC Palestine officially began operations on 27 October 2026.',
    pillars: [
      { t: 'Connect', d: 'Link Palestinian companies with the ICC network of chambers, businesses and experts worldwide.' },
      { t: 'Equip', d: 'Make global trade tools and rules practical for firms of every size.' },
      { t: 'Represent', d: 'Bring the realities of Palestinian commerce into international policy dialogue.' },
    ],
  },
  global: {
    tag: 'Global ICC — not Palestine figures',
    title: 'The network behind the name.',
    note: 'Figures describe the International Chamber of Commerce worldwide, as published by ICC.',
    stats: [
      { v: '45M+', l: 'companies connected by ICC globally' },
      { v: '170+', l: 'countries in the ICC reach' },
      { v: '3', l: 'core focus areas: advocacy, solutions, standard setting' },
    ],
  },
  work: {
    tag: '02 — Our work',
    title: 'Four themes. One purpose: make trade work.',
    open: 'Read more',
    items: [
      { k: 'trade', t: 'Trade & standards', s: 'Rules that move goods.', d: 'Practical fluency in the instruments that underpin cross-border business.',
        more: ['Awareness of ICC rules such as Incoterms and the uniform rules for documentary credits.', 'Orientation on ICC trade documentation, including certificates of origin through ICC global services.', 'Connecting Palestinian firms to standards used by buyers, banks and insurers abroad.'] },
      { k: 'disputes', t: 'Dispute resolution', s: 'Certainty when deals strain.', d: 'Pointing businesses toward internationally recognised ways to resolve commercial disputes.',
        more: ['Introducing ICC arbitration and mediation services to the Palestinian business and legal community.', 'Encouraging sound dispute-resolution clauses in international contracts.', 'Building familiarity with procedures before they are needed.'] },
      { k: 'policy', t: 'Policy & advocacy', s: 'A seat where it counts.', d: 'Carrying Palestinian business priorities into ICC policy work.',
        more: ['Gathering member perspectives on trade, investment and digital commerce.', 'Contributing to ICC positions through the national committee channel.', 'Sharing global policy developments with the local business community.'] },
      { k: 'learning', t: 'Learning & capacity', s: 'Knowledge that compounds.', d: 'Opening access to ICC knowledge for professionals, firms and students.',
        more: ['Signposting ICC publications, guides and training resources.', 'Supporting professionals in banking, logistics, law and trade compliance.', 'Planned programmes will be announced through official ICC Palestine channels.'] },
    ],
  },
  progress: {
    tag: 'Progress · as of 12 November 2026',
    title: 'From first agreement to operations.',
    body: 'Established under the leadership of FPCCIA, in partnership with ICC and with UNDP support. Three workstreams are now moving.',
    status: { done: 'Completed', active: 'Active', scheduled: 'Scheduled' },
    timeline: [
      { d: '2024', t: 'Agreement signed with ICC to begin establishing ICC Palestine', s: 'done' },
      { d: 'Jan 2025', t: 'Palestine–OIC Single Market Initiative agreement signed with ICC', s: 'done' },
      { d: 'May 2025', t: 'WTO confirmation letter received regarding the initiative, following the Istanbul conference', s: 'done' },
      { d: 'Jul 2026', t: 'World Chambers Federation approval', s: 'done' },
      { d: 'Aug 2026', t: 'Public announcement of establishment', s: 'done' },
      { d: '27 Oct 2026', t: 'Formal ICC confirmation · operations officially start', s: 'done' },
    ],
    more: 'Details', less: 'Close details',
    streams: [
      { n: 'Palestine–OIC Single Market Access', s: 'active', sum: 'Targeting opportunities across the 57 OIC states, one market at a time.',
        hi: 'Achieved: recognition of PSI by Malaysia (JAKIM) as a Foreign Halal Certification Body.',
        pts: ['Engagement being pursued with Malaysia, Türkiye, Qatar, Bahrain, Iraq, Tunisia and Morocco.', 'This is targeted engagement, not blanket market access or approval across all OIC countries.'] },
      { n: 'PalConnect', s: 'active', sum: 'Platform established, hosted and powered by FPCCIA.',
        hi: 'Connects businesses and professionals in Palestine and the diaspora.',
        pts: ['Built for B2B links, trade, investment and market expansion.', 'Connecting businesses with investors, suppliers, customers and potential partners.'] },
      { n: 'Certificate of Origin Capacity-Building & Accreditation', s: 'scheduled', sum: 'Programme launched with ICC, WCF and FPCCIA. Training is scheduled; accreditation follows review.',
        hi: 'Training scheduled 23–26 November 2026, Amman: 13 West Bank chamber representatives, with Arabic interpretation.',
        pts: ['A subsequent online session is planned for about four Gaza chamber staff.', 'Five months of implementation, then review and a formal accreditation process.', 'Only chambers that are successfully accredited will issue ICC-labelled certificates.'] },
    ],
  },
  member: {
    tag: '03 — Membership',
    title: 'Join the network that sets the rules of trade.',
    body: 'Membership places your organization inside ICC’s global community. Here is how to begin — no forms on this page, just clear next steps.',
    who: 'Who it is for',
    whoList: ['Companies trading across borders', 'Banks, insurers and logistics providers', 'Law firms and professional services', 'Business associations and chambers'],
    steps: [
      { t: 'Learn the model', d: 'Review how ICC membership works through national committees and direct membership.' },
      { t: 'Review global benefits', d: 'Read ICC’s official overview of what members gain access to.' },
      { t: 'Connect with ICC Palestine', d: 'Contact details for membership enquiries will be published here by ICC Palestine.' },
    ],
    cta: 'ICC membership overview',
  },
  resources: {
    tag: '04 — Global ICC resources',
    title: 'Go straight to the source.',
    items: [
      { t: 'Become a member', d: 'ICC’s official guide to membership.', u: 'https://iccwbo.org/become-a-member/' },
      { t: 'News & publications', d: 'Policy, rules and insight from ICC.', u: 'https://iccwbo.org/news-publications/' },
      { t: 'World Chambers Federation', d: 'ICC’s global network of chambers.', u: 'https://iccwbo.org/world-chambers-federation/about-world-chambers-federation/' },
      { t: 'Certificates of origin', d: 'ICC trade certificate products.', u: 'https://2go.iccwbo.org/explore-our-products/certificates.html' },
    ],
    ext: 'External site · opens in new tab',
  },
  board: {
    tag: '05 — Board of directors',
    title: 'The people steering ICC Palestine.',
    body: 'Leaders from Palestinian chambers, federations, industry, finance, law and enterprise. Roles shown refer to each member’s own organisation.',
    count: 'Board members',
    member: 'Board member',
    pending: 'Photo forthcoming',
  },
  footer: {
    line: 'Palestinian ambition, in the language of global commerce.',
    rights: 'ICC Palestine',
    note: 'Official contact details will be published by ICC Palestine.',
    top: 'Back to top',
  },
  notFound: { title: 'This page does not exist.', back: 'Return home' },
};

const ar: typeof en = {
  nav: { about: 'من نحن', work: 'مجالات عملنا', membership: 'العضوية', resources: 'غرفة التجارة الدولية', news: 'الأخبار', board: 'مجلس الإدارة', toggle: 'English', menu: 'القائمة', close: 'إغلاق' },
  hero: {
    kicker: 'غرفة التجارة الدولية · فلسطين',
    l1: 'مؤسسات فلسطينية.',
    l2: 'بمعايير عالمية.',
    body: 'غرفة التجارة الدولية – فلسطين هي البوابة الوطنية إلى منظمة الأعمال العالمية، تُدخل الشركات الفلسطينية إلى حيث تُكتب قواعد التجارة الدولية وتُختبر وتُطبَّق.',
    cta1: 'تعرّف على العضوية', cta2: 'اكتشف عملنا', scroll: 'مرّر',
  },
  marquee: ['التجارة', 'التحكيم', 'السياسات', 'التعلّم', 'المعايير', 'المناصرة', 'شهادات المنشأ', 'شبكات عالمية'],
  about: {
    tag: '٠١ — الرسالة',
    title: 'صوت محلي داخل منظومة عالمية.',
    p1: 'يعمل كل مصدّر ومستورد ومستثمر فلسطيني ضمن قواعد دولية: مصطلحات التجارة (إنكوترمز)، والاعتمادات المستندية، وشروط التحكيم، والمعايير الجمركية. وُجدت الغرفة كي تُفهم هذه القواعد هنا، وتُستخدم بإتقان، وتُصاغ بمنظور فلسطيني.',
    p2: 'نحن جسر في الاتجاهين: ننقل أولويات القطاع الخاص الفلسطيني إلى شبكة غرفة التجارة الدولية، ونعيد أدواتها وخبراتها ومعاييرها إلى الداخل. تعمل الغرفة تحت مظلة اتحاد الغرف الفلسطينية وبدعم من برنامج الأمم المتحدة الإنمائي، وبدأت عملها رسمياً في 27 تشرين الأول 2026.',
    pillars: [
      { t: 'نربط', d: 'نصل الشركات الفلسطينية بشبكة الغرفة من غرف وشركات وخبراء حول العالم.' },
      { t: 'نُمكّن', d: 'نجعل أدوات التجارة العالمية وقواعدها عملية للشركات بمختلف أحجامها.' },
      { t: 'نمثّل', d: 'نحمل واقع التجارة الفلسطينية إلى حوار السياسات الدولي.' },
    ],
  },
  global: {
    tag: 'أرقام غرفة التجارة الدولية عالمياً — وليست أرقام فلسطين',
    title: 'الشبكة التي يقف خلفها الاسم.',
    note: 'تصف هذه الأرقام غرفة التجارة الدولية على المستوى العالمي كما تنشرها الغرفة.',
    stats: [
      { v: '+45 مليون', l: 'شركة تربطها غرفة التجارة الدولية عالمياً' },
      { v: '+170', l: 'دولة ضمن نطاق الغرفة' },
      { v: '3', l: 'محاور رئيسية: المناصرة، والحلول، ووضع المعايير' },
    ],
  },
  work: {
    tag: '٠٢ — مجالات عملنا',
    title: 'أربعة محاور. غاية واحدة: تجارة تعمل.',
    open: 'اقرأ المزيد',
    items: [
      { k: 'trade', t: 'التجارة والمعايير', s: 'قواعد تحرّك البضائع.', d: 'إلمام عملي بالأدوات التي تقوم عليها الأعمال عبر الحدود.',
        more: ['التوعية بقواعد الغرفة مثل إنكوترمز والقواعد الموحدة للاعتمادات المستندية.', 'التعريف بوثائق التجارة، بما فيها شهادات المنشأ عبر الخدمات العالمية للغرفة.', 'ربط الشركات الفلسطينية بالمعايير التي يعتمدها المشترون والبنوك وشركات التأمين في الخارج.'] },
      { k: 'disputes', t: 'تسوية النزاعات', s: 'يقين حين تتعثر الصفقات.', d: 'توجيه الشركات إلى وسائل معترف بها دولياً لحل النزاعات التجارية.',
        more: ['التعريف بخدمات التحكيم والوساطة لدى الغرفة لمجتمع الأعمال والقانون الفلسطيني.', 'تشجيع صياغة شروط سليمة لتسوية النزاعات في العقود الدولية.', 'بناء الإلمام بالإجراءات قبل الحاجة إليها.'] },
      { k: 'policy', t: 'السياسات والمناصرة', s: 'مقعد حيث يهم الأمر.', d: 'نقل أولويات القطاع الخاص الفلسطيني إلى عمل الغرفة في السياسات.',
        more: ['جمع آراء الأعضاء حول التجارة والاستثمار والتجارة الرقمية.', 'المساهمة في مواقف الغرفة عبر قناة اللجنة الوطنية.', 'إطلاع مجتمع الأعمال المحلي على تطورات السياسات العالمية.'] },
      { k: 'learning', t: 'التعلّم وبناء القدرات', s: 'معرفة تتراكم.', d: 'فتح المجال أمام المهنيين والشركات والطلبة للوصول إلى معارف الغرفة.',
        more: ['الإرشاد إلى منشورات الغرفة وأدلتها ومواردها التدريبية.', 'دعم المهنيين في المصارف والخدمات اللوجستية والقانون والامتثال التجاري.', 'سيُعلن عن البرامج المخطط لها عبر القنوات الرسمية للغرفة.'] },
    ],
  },
  progress: {
    tag: 'التقدّم · حتى 12 تشرين الثاني 2026',
    title: 'من الاتفاق الأول إلى بدء العمل.',
    body: 'تأسست الغرفة تحت مظلة وقيادة اتحاد الغرف التجارية الصناعية الزراعية الفلسطينية، بالشراكة مع غرفة التجارة الدولية وبدعم من برنامج الأمم المتحدة الإنمائي. ثلاثة مسارات قيد التنفيذ.',
    status: { done: 'مُنجز', active: 'نشط', scheduled: 'مُجدول' },
    timeline: [
      { d: '2024', t: 'توقيع اتفاق مع غرفة التجارة الدولية لبدء تأسيس غرفة التجارة الدولية – فلسطين', s: 'done' },
      { d: 'كانون الثاني 2025', t: 'توقيع اتفاق مبادرة السوق الموحدة لفلسطين ودول منظمة التعاون الإسلامي مع غرفة التجارة الدولية', s: 'done' },
      { d: 'أيار 2025', t: 'استلام رسالة تأكيد من منظمة التجارة العالمية بشأن المبادرة، عقب مؤتمر إسطنبول', s: 'done' },
      { d: 'تموز 2026', t: 'موافقة الاتحاد العالمي للغرف', s: 'done' },
      { d: 'آب 2026', t: 'الإعلان العام عن التأسيس', s: 'done' },
      { d: '27 تشرين الأول 2026', t: 'التأكيد الرسمي من غرفة التجارة الدولية · البدء الرسمي للعمل', s: 'done' },
    ],
    more: 'التفاصيل', less: 'إغلاق التفاصيل',
    streams: [
      { n: 'النفاذ إلى السوق الموحدة لدول منظمة التعاون الإسلامي', s: 'active', sum: 'استهداف الفرص في 57 دولة عضواً في المنظمة، سوقاً تلو الأخرى.',
        hi: 'إنجاز: اعتراف ماليزيا (جاكيم) بمؤسسة المواصفات والمقاييس الفلسطينية جهةً أجنبية لإصدار شهادات الحلال.',
        pts: ['يجري العمل على التواصل مع ماليزيا وتركيا وقطر والبحرين والعراق وتونس والمغرب.', 'هذا تواصل موجّه، وليس نفاذاً شاملاً أو موافقة من جميع دول المنظمة.'] },
      { n: 'بال كونكت', s: 'active', sum: 'منصة أُنشئت وتستضيفها ويشغّلها اتحاد الغرف الفلسطينية.',
        hi: 'تربط الشركات والمهنيين في فلسطين والشتات.',
        pts: ['لعلاقات الأعمال والتجارة والاستثمار والتوسع في الأسواق.', 'ربط الشركات بالمستثمرين والموردين والعملاء وشركاء الأعمال المحتملين.'] },
      { n: 'بناء القدرات واعتماد شهادات المنشأ', s: 'scheduled', sum: 'أُطلق البرنامج مع غرفة التجارة الدولية والاتحاد العالمي للغرف واتحاد الغرف الفلسطينية. التدريب مُجدول، والاعتماد يلي المراجعة.',
        hi: 'التدريب مُجدول بين 23 و26 تشرين الثاني 2026 في عمّان: 13 ممثلاً عن غرف الضفة الغربية، مع ترجمة إلى العربية.',
        pts: ['جلسة لاحقة عبر الإنترنت مخطط لها لنحو أربعة موظفين من غرف غزة.', 'خمسة أشهر من التنفيذ، ثم مراجعة وعملية اعتماد رسمية.', 'لن تُصدر شهادات تحمل علامة غرفة التجارة الدولية إلا الغرف المعتمدة بنجاح.'] },
    ],
  },
  member: {
    tag: '٠٣ — العضوية',
    title: 'انضم إلى الشبكة التي تضع قواعد التجارة.',
    body: 'تضع العضوية مؤسستك داخل المجتمع العالمي لغرفة التجارة الدولية. إليك طريقة البدء — بلا نماذج في هذه الصفحة، بل خطوات واضحة.',
    who: 'لمن العضوية',
    whoList: ['الشركات العاملة في التجارة عبر الحدود', 'المصارف وشركات التأمين والخدمات اللوجستية', 'مكاتب المحاماة والخدمات المهنية', 'الاتحادات والغرف التجارية'],
    steps: [
      { t: 'تعرّف على النموذج', d: 'اطّلع على آلية العضوية عبر اللجان الوطنية والعضوية المباشرة.' },
      { t: 'راجع المزايا العالمية', d: 'اقرأ العرض الرسمي للغرفة حول ما يحصل عليه الأعضاء.' },
      { t: 'تواصل مع الغرفة في فلسطين', d: 'ستنشر الغرفة هنا بيانات التواصل الخاصة باستفسارات العضوية.' },
    ],
    cta: 'دليل العضوية الرسمي',
  },
  resources: {
    tag: '٠٤ — موارد غرفة التجارة الدولية',
    title: 'اذهب مباشرة إلى المصدر.',
    items: [
      { t: 'كن عضواً', d: 'الدليل الرسمي للعضوية في الغرفة.', u: 'https://iccwbo.org/become-a-member/' },
      { t: 'الأخبار والمنشورات', d: 'سياسات وقواعد ورؤى من الغرفة.', u: 'https://iccwbo.org/news-publications/' },
      { t: 'الاتحاد العالمي للغرف', d: 'شبكة الغرفة العالمية من الغرف التجارية.', u: 'https://iccwbo.org/world-chambers-federation/about-world-chambers-federation/' },
      { t: 'شهادات المنشأ', d: 'منتجات الشهادات التجارية لدى الغرفة.', u: 'https://2go.iccwbo.org/explore-our-products/certificates.html' },
    ],
    ext: 'موقع خارجي · يفتح في نافذة جديدة',
  },
  board: {
    tag: '٠٥ — مجلس الإدارة',
    title: 'القيادات التي توجّه الغرفة.',
    body: 'قيادات من الغرف التجارية والاتحادات والصناعة والقطاع المالي والقانون وريادة الأعمال الفلسطينية. تشير المناصب المذكورة إلى مؤسسة كل عضو.',
    count: 'عضواً في مجلس الإدارة',
    member: 'عضو مجلس الإدارة',
    pending: 'الصورة قريباً',
  },
  footer: {
    line: 'طموح فلسطيني، بلغة التجارة العالمية.',
    rights: 'غرفة التجارة الدولية – فلسطين',
    note: 'ستنشر الغرفة بيانات التواصل الرسمية لاحقاً.',
    top: 'العودة للأعلى',
  },
  notFound: { title: 'هذه الصفحة غير موجودة.', back: 'العودة للرئيسية' },
};

const dict = { en, ar };
type Ctx = { lang: Lang; t: typeof en; toggle: () => void };
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem('iccps-lang') === 'ar' ? 'ar' : 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'غرفة التجارة الدولية – فلسطين' : 'ICC Palestine | Palestinian business, global commerce';
    try { localStorage.setItem('iccps-lang', lang); } catch { /* ignore */ }
  }, [lang]);
  return (
    <LangCtx.Provider value={{ lang, t: dict[lang], toggle: () => setLang((l) => (l === 'en' ? 'ar' : 'en')) }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error('useLang outside provider');
  return c;
}
