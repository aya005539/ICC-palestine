/**
 * ICC Palestine — Board members (source: NC Staff and Board spreadsheet).
 * Public fields only: names, roles, affiliations. No contact details.
 * Roles refer to each member's own organisation unless stated otherwise.
 *
 * To add a photo: drop a file in public/board/ and set `photo` to its filename
 * (e.g. 'abdo-idrees.jpg'). Leave null to show initials + "Photo forthcoming".
 */
export type Bi = { en: string; ar: string };
export type BoardMember = {
  id: string;
  name: Bi;
  initials: Bi;
  roles: { role: Bi; org?: Bi }[];
  photo: string | null;
};

export const BOARD: BoardMember[] = [
  { id: 'abdo-idrees', photo: 'abdo-idrees.jpg',
    name: { en: 'Abdo Idrees', ar: 'عبده إدريس' }, initials: { en: 'AI', ar: 'ع إ' },
    roles: [{ role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Federation of Palestinian Chambers of Commerce, Industry and Agriculture (FPCCIA)', ar: 'اتحاد الغرف التجارية الصناعية الزراعية الفلسطينية' } }] },
  { id: 'shireen-shelleh', photo: 'shireen-shelleh-upload.jpg',
    name: { en: 'Shireen Shelleh', ar: 'شيرين شلّة' }, initials: { en: 'SS', ar: 'ش ش' },
    roles: [{ role: { en: 'Partner and Managing Director', ar: 'شريكة ومديرة عامة' }, org: { en: 'Center for Engineering and Planning (CEP)', ar: 'مركز الهندسة والتخطيط' } }] },
  { id: 'haitham-kayali', photo: 'haitham-kayali.jpg',
    name: { en: 'Haitham Kayali, PhD', ar: 'هيثم كيالي، PhD' }, initials: { en: 'HK', ar: 'هـ ك' },
    roles: [{ role: { en: 'Founder and Chairman', ar: 'مؤسس ورئيس مجلس الإدارة' }, org: { en: 'Palolea', ar: 'بالوليا' } }] },
  { id: 'taj-al-deen-jumaa', photo: null,
    name: { en: 'Taj-Al Deen Jumaa', ar: 'تاج الدين جمعة' }, initials: { en: 'TJ', ar: 'ت ج' },
    roles: [{ role: { en: 'Representative', ar: 'ممثل' }, org: { en: 'Palestinian Contractors Union', ar: 'اتحاد المقاولين الفلسطينيين' } }] },
  { id: 'basel-al-qadi', photo: 'basel-al-qadi.jpg',
    name: { en: 'Basel Al Qadi', ar: 'باسل القاضي' }, initials: { en: 'BQ', ar: 'ب ق' },
    roles: [
      { role: { en: 'Chief Executive Officer & Board Member', ar: 'الرئيس التنفيذي وعضو مجلس الإدارة' }, org: { en: 'Izdehar Palestine', ar: 'ازدهار فلسطين' } },
      { role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Iztech Valley, Hebron', ar: 'وادي إزتك، الخليل' } }] },
  { id: 'samir-hazboun', photo: 'samir-hazboun.jpg',
    name: { en: 'Samir Hazboun', ar: 'سمير حزبون' }, initials: { en: 'SH', ar: 'س ح' },
    roles: [{ role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Bethlehem Chamber of Commerce, Industry and Agriculture', ar: 'غرفة تجارة وصناعة وزراعة محافظة بيت لحم' } }] },
  { id: 'mona-demaidi', photo: 'mona-demaidi.jpg',
    name: { en: 'Mona Demaidi, PhD', ar: 'منى الدميدي، PhD' }, initials: { en: 'MD', ar: 'م د' },
    roles: [{ role: { en: 'Founder & CEO', ar: 'المؤسسة والرئيسة التنفيذية' }, org: { en: 'STEMpire (PALMEC International)', ar: 'ستيمباير (بالمك إنترناشونال)' } }] },
  { id: 'bassem-khoury', photo: 'bassem-khoury.jpg',
    name: { en: 'Bassem Khoury', ar: 'باسم خوري' }, initials: { en: 'BK', ar: 'ب خ' },
    roles: [
      { role: { en: 'Founder', ar: 'مؤسس' }, org: { en: 'Pharmacare Ltd.', ar: 'شركة فارماكير' } },
      { role: { en: 'Former Minister of National Economy, Palestine', ar: 'وزير الاقتصاد الوطني الفلسطيني الأسبق' } }] },
  { id: 'abdelghani-attari', photo: null,
    name: { en: 'Abdelghani Attari', ar: 'عبد الغني العطاري' }, initials: { en: 'AA', ar: 'ع ع' },
    roles: [
      { role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Ramallah and Al-Bireh Chamber of Commerce, Industry and Agriculture', ar: 'غرفة تجارة وصناعة وزراعة محافظة رام الله والبيرة' } },
      { role: { en: 'Chairman', ar: 'رئيس مجلس الإدارة' }, org: { en: 'Bayt Al-Maqdes Insurance', ar: 'شركة بيت المقدس للتأمين' } },
      { role: { en: 'Chief Executive Officer & Board Member', ar: 'الرئيس التنفيذي وعضو مجلس الإدارة' }, org: { en: 'Al-Atari & Olayan Fuel Company', ar: 'شركة العطاري وعليان للمحروقات' } }] },
  { id: 'joseph-nsnas', photo: 'joseph-nsnas.jpg',
    name: { en: 'Joseph Nsnas', ar: 'جوزيف نسناس' }, initials: { en: 'JN', ar: 'ج ن' },
    roles: [{ role: { en: 'Representative', ar: 'ممثل' }, org: { en: 'Association of Banks', ar: 'جمعية البنوك' } }] },
  { id: 'khairi-al-masri', photo: null,
    name: { en: 'Khairi Al-Masri', ar: 'خيري المصري' }, initials: { en: 'KM', ar: 'خ م' },
    roles: [{ role: { en: 'Board Member', ar: 'عضو مجلس الإدارة' }, org: { en: 'Khan Younes Chamber of Commerce, Industry and Agriculture, Gaza', ar: 'غرفة تجارة وصناعة وزراعة خانيونس، غزة' } }] },
  { id: 'rassem-kamal', photo: 'rassem-kamal.jpg',
    name: { en: 'Rassem Kamal', ar: 'راسم كمال' }, initials: { en: 'RK', ar: 'ر ك' },
    roles: [
      { role: { en: 'International Lawyer', ar: 'محامٍ دولي' } },
      { role: { en: 'Member, ICC International Court of Arbitration (2024–2027)', ar: 'عضو محكمة التحكيم الدولية لدى غرفة التجارة الدولية (2024–2027)' } }] },
  { id: 'hussein-hijaz', photo: 'hussein-hijaz.jpg',
    name: { en: 'Hussein Hijaz', ar: 'حسين حجاز' }, initials: { en: 'HH', ar: 'ح ح' },
    roles: [{ role: { en: 'Chairman', ar: 'رئيس مجلس الإدارة' }, org: { en: 'PalTrade', ar: 'مركز التجارة الفلسطيني (بال تريد)' } }] },
  { id: 'sameh-al-masri', photo: 'sameh-al-masri.jpg',
    name: { en: 'Sameh Al-Masri', ar: 'سامح المصري' }, initials: { en: 'SM', ar: 'س م' },
    roles: [{ role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Nablus Chamber of Commerce, Industry and Agriculture', ar: 'غرفة تجارة وصناعة نابلس' } }] },
  { id: 'bassam-walwil', photo: 'bassam-walwil.jpg',
    name: { en: 'Bassam Walwil', ar: 'بسام ولويل' }, initials: { en: 'BW', ar: 'ب و' },
    roles: [{ role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Palestinian Food Industries Union', ar: 'اتحاد الصناعات الغذائية الفلسطينية' } }] },
  { id: 'saed-abu-al-ouf', photo: 'saed-abu-al-ouf.png',
    name: { en: 'Saed Abu Al-Ouf', ar: 'سائد أبو العوف' }, initials: { en: 'SA', ar: 'س ع' },
    roles: [{ role: { en: 'Board Member', ar: 'عضو مجلس الإدارة' }, org: { en: 'Gaza Chamber of Commerce, Industry and Agriculture', ar: 'غرفة تجارة وصناعة وزراعة غزة' } }] },
  { id: 'hani-qurt', photo: null,
    name: { en: 'Hani Qurt', ar: 'هاني قرط' }, initials: { en: 'HQ', ar: 'هـ ق' },
    roles: [{ role: { en: 'Chairman', ar: 'رئيس' }, org: { en: 'Shippers’ Union', ar: 'مجلس الشاحنين الفلسطيني' } }] },
  { id: 'jamal-jawbrah', photo: null,
    name: { en: 'Jamal Jawbrah', ar: 'جمال جوابرة' }, initials: { en: 'JJ', ar: 'ج ج' },
    roles: [{ role: { en: 'Secretary General', ar: 'الأمين العام' }, org: { en: 'Federation of Palestinian Chambers of Commerce, Industry and Agriculture (FPCCIA)', ar: 'اتحاد الغرف التجارية الصناعية الزراعية الفلسطينية' } }] },
];
