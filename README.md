# Kitob Olami — kitob do'koni sayti

## Ishga tushirish

1. Node.js (18+) o'rnatilgan bo'lishi kerak.
2. Terminalda shu papkaga kiring va kerakli paketlarni o'rnating:

   ```bash
   npm install
   ```

3. Saytni lokal serverda ishga tushiring:

   ```bash
   npm run dev
   ```

4. Terminalda chiqqan manzilni (odatda `http://localhost:5173`) brauzerda oching.

## Ishlab chiqarish (production) versiyasini yig'ish

```bash
npm run build
```

Natija `dist/` papkasida hosil bo'ladi — uni istalgan hosting (Netlify, Vercel, oddiy statik server va h.k.) ga joylashtirish mumkin.

## Fayllar tuzilishi

- `src/App.jsx` — saytning asosiy komponenti (barcha UI, tarjimalar, kitoblar ro'yxati)
- `src/main.jsx` — ilovani ishga tushiruvchi fayl, shu yerda `window.storage` brauzerning `localStorage`'i asosida qayta yaratilgan (like'lar, sharhlar, til/mavzu va ism sahifa yangilanganda saqlanib qoladi)
- `index.html` — asosiy HTML fayli

## Eslatma

Masofani hisoblash (geolokatsiya) funksiyasi ishlashi uchun brauzer joylashuvga ruxsat berishi kerak.
