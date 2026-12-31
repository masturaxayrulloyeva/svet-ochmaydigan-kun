# Svet o‘chmaydigan kun — 2027

Dasturchilar va talabalar uchun 2027-yilgi iliq Yangi yil tabrik veb-ilovasi.  
Stek: **React 19 + TypeScript + Vite + Tailwind CSS**.

## Imkoniyatlar

- **URL & Share State:** `?name=Aziz&mode=frontend` (`student`, `frontend`, `backend`, `ops`) parametrlarini o‘qiydi, ulashiladigan havolani jonli yangilaydi va Web Share API (bo‘lmasa clipboard) orqali ulashadi.
- **Terminal + Kartochka rejimi:** Tabiiy tungi terminal logi bilan ochiladi; `Skip`, `Enter` yoki `Esc` orqali darhol tabrik kartasiga o‘tish mumkin.
- **"Svet o‘chsa rezerv" paneli:** Tabrikni 1 bosishda nusxalash, 3 qadamli tezkor checklist (`localStorage`) va 2027-yil uchun 1 ta "kamaytirish niyati"ni tanlash/saqlash.
- **Dark/Light tema va qulaylik:** `T` tugmasi bilan tema almashadi, 300px mobil ekranda ham toza ishlaydi, qor/uchqun animatsiyasi `prefers-reduced-motion` va `visibilitychange` ni hurmat qiladi.

## Mahalliy ishga tushirish

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

> `vite.config.ts` da `base` sukut bo‘yicha `/svet-ochmaydigan-kun/` qilib sozlangan (zarur bo‘lsa `VITE_BASE_PATH` muhit o‘zgaruvchisi orqali o‘zgartirish mumkin).

## GitHub’ga yuklash va GitHub Pages’ni yoqish

1. GitHub’da `svet-ochmaydigan-kun` nomli yangi bo‘sh repository yarating.
2. Loyiha papkasida quyidagi buyruqlarni bajaring:

```bash
git init
git add .
git commit -m "Initial commit: Svet o'chmaydigan kun 2027"
git branch -M main
git remote add origin https://github.com/<USERNAME>/svet-ochmaydigan-kun.git
git push -u origin main
```

3. GitHub repository sahifasida **Settings → Pages** bo‘limiga kiring.
4. **Build and deployment → Source** qismidan **GitHub Actions** ni tanlang.
5. `.github/workflows/deploy.yml` avtomatik ravishda loyihani build qiladi va bir necha daqiqada `https://<USERNAME>.github.io/svet-ochmaydigan-kun/` manzilida e’lon qiladi.
