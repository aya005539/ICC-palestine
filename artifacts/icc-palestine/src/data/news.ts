import { additionalCoverage } from './additional-coverage';

export type Bi = { en: string; ar: string };

export type Article = {
  id: string;
  publisher: Bi;
  date: string; // ISO
  originalLang: 'en' | 'ar';
  title: Bi; // original title in its own language; other is a translation
  summary: Bi;
  url: string;
};

export type NewsEvent = {
  id: string;
  date: string;
  title: Bi;
  place: Bi;
  summary: Bi;
  image?: string;
  coverage: Article[];
};

export const events: NewsEvent[] = [
  {
    id: 'launch-2026',
    date: '2026-08-12',
    title: {
      en: 'Launch of the International Chamber of Commerce – Palestine',
      ar: 'إطلاق غرفة التجارة الدولية – فلسطين',
    },
    place: { en: 'Ramallah', ar: 'رام الله' },
    summary: {
      en: 'The establishment of ICC Palestine was announced at an event in Ramallah under the patronage and in the presence of Prime Minister Mohammad Mustafa. Organised by the Federation of Palestinian Chambers with UNDP and the Swiss Agency for Development and Cooperation, it focused on connecting Palestinian business to global trade, investment, standards and dispute resolution, and concluded with networking.',
      ar: 'أُعلن عن تأسيس غرفة التجارة الدولية – فلسطين في فعالية برام الله برعاية وحضور رئيس الوزراء محمد مصطفى. نظّمها اتحاد الغرف التجارية الفلسطينية بالتعاون مع برنامج الأمم المتحدة الإنمائي والوكالة السويسرية للتنمية والتعاون، وركّزت على ربط القطاع الخاص الفلسطيني بالتجارة والاستثمار والمعايير وتسوية النزاعات عالمياً، واختُتمت بلقاءات تشبيك.',
    },
    image: 'api/media/launch/72.webp',
    coverage: [
      ...additionalCoverage,
      {
        id: 'sada-1', publisher: { en: 'SadaNews', ar: 'صدى نيوز' }, date: '2026-08-12', originalLang: 'en',
        title: {
          en: 'Under the Patronage of the Prime Minister: Announcing the Establishment of the International Chamber of Commerce in Palestine',
          ar: 'برعاية رئيس الوزراء: الإعلان عن تأسيس غرفة التجارة الدولية في فلسطين',
        },
        summary: {
          en: 'Reports the announcement of ICC Palestine under the Prime Minister’s patronage.',
          ar: 'يغطي الإعلان عن تأسيس الغرفة برعاية رئيس الوزراء.',
        },
        url: 'https://www.sadanews.ps/en/business/325421.html',
      },
      {
        id: 'sada-2', publisher: { en: 'SadaNews', ar: 'صدى نيوز' }, date: '2026-08-12', originalLang: 'en',
        title: {
          en: 'Announcement of the Establishment of the International Chamber of Commerce',
          ar: 'الإعلان عن تأسيس غرفة التجارة الدولية',
        },
        summary: {
          en: 'A second report on the establishment announcement.',
          ar: 'تقرير ثانٍ حول إعلان التأسيس.',
        },
        url: 'https://www.sadanews.ps/en/business/325437.html',
      },
      {
        id: 'wafa', publisher: { en: 'WAFA', ar: 'وفا' }, date: '2026-08-12', originalLang: 'en',
        title: {
          en: 'Prime Minister Mustafa attends launch of International Chamber of Commerce in Palestine',
          ar: 'رئيس الوزراء مصطفى يحضر إطلاق غرفة التجارة الدولية في فلسطين',
        },
        summary: {
          en: 'Covers the Ramallah launch attended by PM Mohammad Mustafa, organised by the Federation of Palestinian Chambers with UNDP and the Swiss Agency for Development and Cooperation.',
          ar: 'يغطي حفل الإطلاق في رام الله بحضور رئيس الوزراء محمد مصطفى، بتنظيم اتحاد الغرف التجارية مع برنامج الأمم المتحدة الإنمائي والوكالة السويسرية للتنمية والتعاون.',
        },
        url: 'https://english.wafa.ps/Pages/Details/173557',
      },
      {
        id: 'ajyal', publisher: { en: 'Ajyal News', ar: 'أجيال' }, date: '2026-08-12', originalLang: 'ar',
        title: {
          ar: 'الإعلان عن تأسيس غرفة التجارة الدولية في فلسطين',
          en: 'Announcement of the establishment of the International Chamber of Commerce in Palestine',
        },
        summary: {
          en: 'Reports the launch and its focus on linking Palestinian business with global trade, investment, standards and dispute resolution.',
          ar: 'يغطي الإطلاق وتركيزه على ربط القطاع الخاص الفلسطيني بالتجارة والاستثمار والمعايير وتسوية النزاعات عالمياً.',
        },
        url: 'https://arn.ps/post/305129.html',
      },
      {
        id: 'shafa', publisher: { en: 'Shafa News', ar: 'شفا' }, date: '2026-08-13', originalLang: 'ar',
        title: {
          ar: 'الإعلان رسمياً عن تأسيس ‘غرفة التجارة الدولية – فلسطين’ برعاية رئيس الوزراء',
          en: 'Official announcement of the establishment of ‘ICC – Palestine’ under the patronage of the Prime Minister',
        },
        summary: {
          en: 'Confirms the official launch and highlights goals around exports and global partnerships.',
          ar: 'يؤكد الإطلاق الرسمي ويبرز أهداف دعم الصادرات والشراكات العالمية.',
        },
        url: 'https://www.shfanews.net/post/314633',
      },
    ],
  },
];
