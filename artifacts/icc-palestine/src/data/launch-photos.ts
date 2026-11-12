import type { Bi } from './news';

export type LaunchPhoto = { id: string; file: string; w: number; h: number; alt: Bi; caption: Bi; label: Bi };

const m = (n: number) => `api/media/launch/${n}.webp`;

export const launchPhotos: LaunchPhoto[] = [
  {
    id: '71', file: m(71), w: 1800, h: 1200,
    label: { en: 'The room', ar: 'القاعة' },
    alt: { en: 'A large group of attendees in formal dress standing in rows across a wood-floored auditorium, with seated guests and ceiling projectors behind them.', ar: 'مجموعة كبيرة من الحضور بلباس رسمي يقفون في صفوف داخل قاعة ذات أرضية خشبية، وخلفهم ضيوف جالسون وأجهزة عرض في السقف.' },
    caption: { en: 'Attendees standing together across the auditorium floor.', ar: 'الحضور يقفون معاً في أرجاء القاعة.' },
  },
  {
    id: '72', file: m(72), w: 1800, h: 1200,
    label: { en: 'The announcement', ar: 'الإعلان' },
    alt: { en: 'A speaker at a lectern beside a Palestinian flag, in front of a large backdrop reading The Announcement of the Establishment of ICC Palestine, 12 August 2026.', ar: 'متحدث على المنصة بجانب العلم الفلسطيني، أمام خلفية كبيرة كُتب عليها إعلان تأسيس غرفة التجارة الدولية – فلسطين، 12 آب 2026.' },
    caption: { en: 'The lectern and event backdrop, in Arabic and English.', ar: 'المنصة وخلفية الفعالية باللغتين العربية والإنجليزية.' },
  },
  {
    id: '73', file: m(73), w: 1800, h: 1012,
    label: { en: 'At the lectern', ar: 'على المنصة' },
    alt: { en: 'A speaker addressing the room from a lectern crowded with broadcast microphones, the Palestinian flag behind.', ar: 'متحدث يخاطب القاعة من منصة تزدحم بميكروفونات وسائل الإعلام، وخلفه العلم الفلسطيني.' },
    caption: { en: 'Broadcast microphones line the lectern.', ar: 'ميكروفونات وسائل الإعلام تصطف على المنصة.' },
  },
  {
    id: '74', file: m(74), w: 1800, h: 2700,
    label: { en: 'At the backdrop', ar: 'أمام الخلفية' },
    alt: { en: 'Three attendees posing together on stage in front of the launch backdrop.', ar: 'ثلاثة من الحضور يقفون معاً على المسرح أمام خلفية الإطلاق.' },
    caption: { en: 'Three attendees pose in front of the launch backdrop.', ar: 'ثلاثة من الحضور أمام خلفية الإطلاق.' },
  },
  {
    id: '75', file: m(75), w: 1800, h: 1012,
    label: { en: 'From the network', ar: 'من الشبكة' },
    alt: { en: 'A projected video message on an ICC-branded blue background, with Arabic subtitles.', ar: 'رسالة مصوّرة معروضة على شاشة بخلفية زرقاء تحمل شعار غرفة التجارة الدولية، مع ترجمة عربية.' },
    caption: { en: 'A recorded ICC video message, projected with Arabic subtitles.', ar: 'رسالة مصوّرة من غرفة التجارة الدولية، معروضة مع ترجمة عربية.' },
  },
];
