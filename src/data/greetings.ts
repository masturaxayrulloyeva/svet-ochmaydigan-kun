export type GreetingMode = 'student' | 'frontend' | 'backend' | 'ops';

export interface ModeContent {
  id: GreetingMode;
  label: string;
  badge: string;
  headline: string;
  realityLine: string;
  warmMessage: string[];
  closingToast: string;
  terminalHint: string;
}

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

export const DEFAULT_MODE: GreetingMode = 'student';

export const MODES_ORDER: GreetingMode[] = ['student', 'frontend', 'backend', 'ops'];

export const MODE_CONTENT: Record<GreetingMode, ModeContent> = {
  student: {
    id: 'student',
    label: 'Talaba',
    badge: 'Sessiya va konspekt',
    headline: '2027-yilda kurs ishingiz ham, quvvatingiz ham yarim yo‘lda o‘chmasin.',
    realityLine:
      'Yarim tunda Wi-Fi qotib qolmasin, Word hujjati Ctrl+S qilinmay yopilib ketmasin, stol ustidagi choy esa sovib qolmasin.',
    warmMessage: [
      'O‘qish, deadline va kelajak haqidagi o‘ylar ba’zan odamni qattiq charchatadi. Har kuni hamma narsaga ulgurishga urinish oson emas.',
      'Yangi 2027-yilda yaqinlaringiz sog‘-salomat bo‘lsin, mehnatingiz qadrlansin va o‘zingizga ham xotirjam nafas olish uchun vaqt yetsin.',
    ],
    closingToast: 'Yengil sessiya, tiniq fikr va iliq oqshomlar tilayman.',
    terminalHint: 'konspekt va kurs ishi zaxira nusxasi... saqlangan',
  },
  frontend: {
    id: 'frontend',
    label: 'Frontend',
    badge: 'Piksel va qulaylik',
    headline: '2027-yilda maket ham, kayfiyat ham hech bir ekranda buzilmasin.',
    realityLine:
      'Eng chiroyli komponentni tugatayotganda svet o‘chib, UPS "piip-piip" qilmasin; Safari va 300px ekranlar esa birinchi urinishda do‘stona chiqsin.',
    warmMessage: [
      'Mayda detallar, kechki tuzatishlar va cheksiz "mana shu joyini ozgina suraylik"lar ortida katta sabr va mehnat yotadi.',
      '2027-yilda ko‘zingiz toliqmasin, uyingizda tinchlik va mehr bo‘lsin, ishdan keyin noutbukni yopib yaqinlar bilan choy ichishga bemalol vaqt toping.',
    ],
    closingToast: 'Silliq animatsiyalar, sokin kechalar va barakali yil bo‘lsin.',
    terminalHint: 'css va komponentlar holati... ortiqcha siljish yo‘q',
  },
  backend: {
    id: 'backend',
    label: 'Backend',
    badge: 'API va barqarorlik',
    headline: '2027-yilda migratsiyalar ham, hayotingiz maromi ham xatosiz o‘tsin.',
    realityLine:
      'Juma oqshomida kutilmagan tok o‘chishi-yu qotib qolgan Wi-Fi asabingizni buzmasin, barcha so‘rovlar 200 OK bilan tinch qaytsin.',
    warmMessage: [
      'Ko‘pchilik ko‘rmaydigan tizimlarni ushlab turish mas’uliyatli va ba’zan jim charchatadigan ish. Sizning mehnatingiz tufayli ko‘p narsalar uzluksiz ishlaydi.',
      'Yangi yilda bosim kamaysin, ota-onangiz va yaqinlaringiz doimo salomat bo‘lsin, dam olish kunlaringiz esa haqiqatan ham dam olishga aylanib qolsin.',
    ],
    closingToast: 'Toza loglar, xotirjam uyqu va fayzli 2027-yil tilayman.',
    terminalHint: 'baza ulanishi va kesh... barqaror ishlayapti',
  },
  ops: {
    id: 'ops',
    label: 'Ops',
    badge: 'Server va tinch tun',
    headline: '2027-yilda na svet, na server, na tungi uyqungiz uzilsin.',
    realityLine:
      'UPS ovozi bilan uyg‘onadigan kechalar o‘tmishda qolsin; tungi soat ikkida Wi-Fi ham, alertlar ham jim bo‘lib, sizga faqat issiq choy va osoyishtalik qolsin.',
    warmMessage: [
      'Hamma narsa tinch ishlaganda sizning mehnatingiz sezilmaydi, lekin kichik uzilish bo‘lsa birinchi bo‘lib siz yelka tutasiz. Bu oson yuk emas.',
      '2027-yilda sog‘ligingiz mustahkam, asabingiz butun, oilangiz bag‘ri iliq bo‘lsin. O‘zingiz uchun ham "maintenance window" — sokin hordiq vaqti doim bo‘lsin.',
    ],
    closingToast: '100% ichki xotirjamlik va yorug‘ kunlar hamrohingiz bo‘lsin.',
    terminalHint: 'monitoring va alertlar... hammasi yashil, tun tinch',
  },
};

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

export function buildTerminalLogs(name: string, mode: GreetingMode): TerminalLogEntry[] {
  const displayName = name.trim() || 'qadrli do‘st';
  const modeData = MODE_CONTENT[mode];

  return [
    {
      time: '23:58',
      text: 'tarmoq kuchlanishi tekshirilmoqda... barqaror, UPS jim',
      tone: 'ok',
    },
    {
      time: '23:58',
      text: 'oxirgi fayllar Ctrl+S qilingan... yo‘qotish xavfi yo‘q',
      tone: 'muted',
    },
    {
      time: '23:59',
      text: `rejim: ${modeData.label.toLowerCase()} — ${modeData.terminalHint}`,
      tone: 'muted',
    },
    {
      time: '23:59',
      text: 'tungi Wi-Fi qotmayapti; choynakda issiq choy tayyor',
      tone: 'warm',
    },
    {
      time: '00:00',
      text: `2027-yil tabrigi tayyor → ${displayName} uchun ochilmoqda`,
      tone: 'ok',
    },
  ];
}
