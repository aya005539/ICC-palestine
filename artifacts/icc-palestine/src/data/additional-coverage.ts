import type { Article } from './news';

// Publication dates and subject matter checked against the linked articles.
export const additionalCoverage: Article[] = [
  {
    id: 'alquds', publisher: { en: 'Al-Quds', ar: 'القدس' }, date: '2026-08-14', originalLang: 'en',
    title: { en: 'International Chamber of Commerce in Palestine.. A New Gateway to Connect the National Economy with Global Markets', ar: 'غرفة التجارة الدولية في فلسطين.. بوابة جديدة لربط الاقتصاد الوطني بالأسواق العالمية' },
    summary: { en: 'An extended account of the launch, including remarks and interviews on exports, international networks, training and the steps toward establishing the national committee.', ar: 'تغطية موسعة للإطلاق تشمل تصريحات ومقابلات حول الصادرات والشبكات الدولية والتدريب وخطوات تأسيس اللجنة الوطنية.' },
    url: 'https://www.alquds.com/en/posts/253859-international-chamber-of-commerce-in-palestine-a-new-gateway-to-connect-the',
  },
  {
    id: 'bnews', publisher: { en: 'Business News', ar: 'أخبار المال والأعمال' }, date: '2026-08-12', originalLang: 'ar',
    title: { en: 'Announcement of the establishment of the International Chamber of Commerce in Palestine', ar: 'الإعلان عن تأسيس غرفة التجارة الدولية في فلسطين' },
    summary: { en: 'Launch coverage covering the Prime Minister’s remarks, ICC network support, dispute-resolution tools and the PalConnect initiative.', ar: 'تغطية للإطلاق تتناول كلمة رئيس الوزراء ودعم شبكة غرفة التجارة الدولية وأدوات تسوية النزاعات ومبادرة PalConnect.' },
    url: 'https://www.bnews.ps/index.php/ar/node/28149',
  },
  {
    id: 'nablus-media', publisher: { en: 'Nablus Media', ar: 'موقع نابلس الإخباري' }, date: '2026-08-12', originalLang: 'ar',
    title: { en: 'Under the patronage and presence of the Prime Minister: announcing the establishment of ICC – Palestine', ar: 'برعاية وحضور رئيس الوزراء: الإعلان عن تأسيس غرفة التجارة الدولية – فلسطين' },
    summary: { en: 'Carries the launch statement, describing participation from Gaza by video, international partners and the programme’s trade and diaspora initiatives.', ar: 'ينشر بيان الإطلاق، بما يشمل مشاركة ممثلي غزة عبر الاتصال المرئي والشركاء الدوليين ومبادرات التجارة والتواصل مع الشتات.' },
    url: 'https://www.nablus.media/archives/5016',
  },
  {
    id: 'dar-alhilal', publisher: { en: 'Dar Al-Hilal', ar: 'دار الهلال' }, date: '2026-08-12', originalLang: 'ar',
    title: { en: 'Announcement of the establishment of the International Chamber of Commerce in Palestine', ar: 'الإعلان عن تأسيس غرفة التجارة الدولية في فلسطين' },
    summary: { en: 'Egyptian media coverage citing WAFA, highlighting the launch and the Prime Minister’s priorities for trade, investment and economic recovery.', ar: 'تغطية مصرية نقلاً عن وفا، تبرز الإطلاق وأولويات رئيس الوزراء للتجارة والاستثمار والتعافي الاقتصادي.' },
    url: 'https://darelhilal.com/News/3285109.aspx',
  },
  {
    id: 'alfajr-launch', publisher: { en: 'Al-Fajr TV', ar: 'تلفزيون الفجر' }, date: '2026-08-12', originalLang: 'ar',
    title: { en: 'Under the patronage and presence of the Prime Minister: announcing the establishment of ICC – Palestine', ar: 'برعاية وحضور رئيس الوزراء: الإعلان عن تأسيس غرفة التجارة الدولية – فلسطين' },
    summary: { en: 'Carries the launch statement with details of the Masarat programme, ICC participation and the invitation for Palestinian businesses to help shape the institution.', ar: 'ينشر بيان الإطلاق وتفاصيل برنامج مسارات ومشاركة غرفة التجارة الدولية ودعوة الشركات الفلسطينية للمساهمة في بناء المؤسسة.' },
    url: 'https://alfajertv.com/cocktail/economy/738574.html',
  },
  {
    id: 'alfajr-pm', publisher: { en: 'Al-Fajr TV', ar: 'تلفزيون الفجر' }, date: '2026-08-12', originalLang: 'ar',
    title: { en: 'Under the Prime Minister’s patronage: announcing the establishment of the International Chamber of Commerce in Palestine', ar: 'برعاية رئيس الوزراء: الإعلان عن تأسيس غرفة التجارة الدولية في فلسطين' },
    summary: { en: 'A separate report focusing on the Prime Minister’s economic priorities and statements from ICC and UNDP representatives at the launch.', ar: 'تقرير منفصل يركز على الأولويات الاقتصادية لرئيس الوزراء وتصريحات ممثلي غرفة التجارة الدولية وبرنامج الأمم المتحدة الإنمائي خلال الإطلاق.' },
    url: 'https://alfajertv.com/cocktail/economy/738571.html',
  },
  {
    id: 'bethlehem-2000', publisher: { en: 'Radio Bethlehem 2000', ar: 'راديو بيت لحم 2000' }, date: '2026-08-12', originalLang: 'ar',
    title: { en: 'Under the patronage and presence of the Prime Minister: announcing the establishment of ICC – Palestine', ar: 'برعاية وحضور رئيس الوزراء.. الإعلان عن تأسيس غرفة التجارة الدولية – فلسطين' },
    summary: { en: 'Reports the founding announcement, contributions from ICC leaders and the PalConnect and market-access initiatives presented at the event.', ar: 'يغطي إعلان التأسيس ومساهمات قيادات غرفة التجارة الدولية ومبادرتي PalConnect والوصول إلى الأسواق اللتين عُرضتا خلال الفعالية.' },
    url: 'https://rb2000.ps/2026/08/12/برعاية-وحضور-رئيس-الوزراء-الإعلان-عن-ت',
  },
];
