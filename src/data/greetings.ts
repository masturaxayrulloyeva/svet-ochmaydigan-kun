export interface ChecklistItem {
  id: 'save-files' | 'hotspot-battery' | 'ten-min-break';
  title: string;
  detail: string;
}

export interface TerminalLogEntry {
  time: string;
  text: string;
  tone?: 'muted' | 'ok' | 'warm';
}

export const GREETING_CONTENT = {
  headline: '2027-yilda svet ham, kayfiyat ham eng qiziq joyda o‘chmasin.',
  warmWishes: [
    'Tashqarida dekabr sovug‘i qo‘lni muzlatsa ham, uydagi choy issiq, yaqinlaringiz sog‘-salomat bo‘lsin.',
    'Yangi yilda charchoq kamroq, xotirjam va yorug‘ kunlar ko‘proq bo‘lsin.',
  ],
  closingLine: 'Bayramingiz muborak, issiq choy va tinch kechalar tilayman.',
} as const;

export const PUNCHLINES: string[] = [
  'Eng qiziq joyga kelganda svet "xayr" demasin.',
  'Qishloqda bitta tabrik yuborish uchun tomga chiqishga yaqin qolmang.',
  'Xabar 99% da qotib, yangi yilga kechikib bormasin.',
  'Ctrl+S bosishga ulgurmay qolgan kunlar 2026-yilda qolib ketsin.',
  'Yarim tunda Wi-Fi qotib, router bilan tikilishib o‘tirmang.',
  'Stoldagi choy ichilmay turib sovub qolmasin.',
  'Tashqari qanchalik sovuq bo‘lmasin, ichki kayfiyat va tilaklar iliq tursin.',
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'save-files',
    title: 'Faylni saqlash',
    detail: 'Ctrl+S bosib, muhim ishlarni git yoki bulutga saqlab qo‘yish.',
  },
  {
    id: 'hotspot-battery',
    title: 'Hotspot va batareya',
    detail: 'Telefon quvvatini tekshirish va kerak bo‘lsa internet rezervini tayyorlash.',
  },
  {
    id: 'ten-min-break',
    title: '10 daqiqa tanaffus',
    detail: 'Ekrandan biroz uzoqlashib, issiq choy ichish va elkangizni bo‘sh qo‘yish.',
  },
];

export const REDUCTION_INTENTIONS: string[] = [
  'Ortiqcha ochiq tab‘larni yopib yurish',
  'Yarim tunda "yana 5 daqiqa" demaslik',
  'Har bildirishnomaga darhol chalg‘imaslik',
  'Tushlik va tanaffusni keyinga surmaslik',
  'Mukammal bo‘lishga urinaverib charchamaslik',
];

export function buildTerminalLogs(name: string): TerminalLogEntry[] {
  const displayName = name.trim() || 'qadrli do‘st';

  return [
    {
      time: '23:57',
      text: 'tashqarida sovuq — qo‘llar muzlagan, choynak qaynamoqda',
      tone: 'muted',
    },
    {
      time: '23:58',
      text: 'qishloq interneti: 99% da bir oz o‘ylandi... o‘tdi',
      tone: 'warm',
    },
    {
      time: '23:58',
      text: 'svet yonib turibdi; Ctrl+S o‘z vaqtida bosildi',
      tone: 'ok',
    },
    {
      time: '23:59',
      text: 'stoldagi choy hali sovumadi — ulgurdik',
      tone: 'warm',
    },
    {
      time: '00:00',
      text: `2027 tabrigi tayyor → ${displayName}`,
      tone: 'ok',
    },
  ];
}
