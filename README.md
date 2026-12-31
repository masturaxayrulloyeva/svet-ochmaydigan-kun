# Svet o‘chmaydigan kun — 2027

Dasturchilar va uyga qaytgan talabalar uchun 2027-yilgi iliq Yangi yil tabrik veb-ilovasi.  
Stek: **React 19 + TypeScript + Vite + Tailwind CSS**.

## Imkoniyatlar

- **Bitta umumiy tabrik + `?name=`:** `?name=Aziz` parametrini o‘qiydi, ulashiladigan havolani jonli yangilaydi va Web Share API (bo‘lmasa clipboard) orqali ulashadi.
- **Terminal + Kartochka rejimi:** Qishloq interneti, sovuq, svet va choy haqidagi qisqa terminal logi bilan ochiladi; `Skip`, `Enter` yoki `Esc` orqali darhol kartaga o‘tadi.
- **"Yana bitta hazil":** Qisqa, real hayotiy punchline'larni bir bosishda almashtiradi.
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

### Muhit o‘zgaruvchilari (ixtiyoriy)

- `VITE_SHARE_URL` — ulashiladigan link uchun asosiy domen (masalan, `https://svet-ochmaydigan-kun.vercel.app`). Ko‘rsatilmasa `window.location.origin + import.meta.env.BASE_URL` ishlatiladi.
- `VITE_BASE_PATH` — build `base` yo‘li. Vercel’da va mahalliy buildda sukut bo‘yicha `'/'`, GitHub Actions Pages deploy’da esa `'/svet-ochmaydigan-kun/'` ishlatiladi.

## Vercel yoki GitHub Pages’ga deploy qilish

### Vercel
1. Repository’ni Vercel’ga ulang — `vite.config.ts` avtomatik `base: '/'` bilan yig‘adi.
2. Istasangiz `VITE_SHARE_URL` ga tayyor Vercel manzilingizni kiriting.

### GitHub Pages
1. GitHub’da `svet-ochmaydigan-kun` nomli repository yarating va kodni yuklang:

```bash
git init
git add .
git commit -m "Initial commit: Svet o'chmaydigan kun 2027"
git branch -M main
git remote add origin https://github.com/<USERNAME>/svet-ochmaydigan-kun.git
git push -u origin main
```

2. **Settings → Pages → Build and deployment → Source** dan **GitHub Actions** ni tanlang.
3. `.github/workflows/deploy.yml` loyihani avtomatik build qilib e’lon qiladi.
