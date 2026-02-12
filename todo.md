# DALA NAZORATI - Qishloq Xo'jaligi Monitoring Tizimi

## Dizayn Ko'rsatmalari

### Dizayn Referenslari
- **Asosiy ilhom**: Zamonaviy dashboard dizaynlari (Tailwind UI, shadcn/ui)
- **Stil**: Minimalist + Yashil ranglar (qishloq xo'jaligi temalari) + Professional

### Rang Palitra
- Primary: #10B981 (Yashil - asosiy rang, qishloq xo'jaligi)
- Secondary: #F3F4F6 (Och kulrang - fon)
- Accent: #3B82F6 (Moviy - tugmalar va havolalar)
- Success: #22C55E (Yashil - muvaffaqiyat)
- Warning: #F59E0B (Sariq - ogohlantirish)
- Danger: #EF4444 (Qizil - xavfli holatlar)
- Text: #1F2937 (Qora kulrang), #6B7280 (Kulrang - ikkilamchi matn)

### Tipografiya
- Heading1: Inter font-weight 700 (32px)
- Heading2: Inter font-weight 600 (24px)
- Heading3: Inter font-weight 600 (18px)
- Body/Normal: Inter font-weight 400 (14px)
- Body/Emphasis: Inter font-weight 600 (14px)
- Navigation: Inter font-weight 500 (14px)

### Asosiy Komponent Stillari
- **Tugmalar**: Yashil fon (#10B981), oq matn, 6px rounded, hover: quyuqroq
- **Kartalar**: Oq fon, 1px border (#E5E7EB), 8px rounded, shadow-sm
- **Jadvallar**: Oq fon, alternativ qatorlar (#F9FAFB)
- **Sidebar**: Oq fon, 64px kenglik, icon + matn

### Layout & Spacing
- Sidebar: 240px kenglik, fixed position
- Header: 64px balandlik, sticky position
- Content padding: 24px
- Card spacing: 16px gap
- Card hover: shadow-md, 200ms transition

### Rasmlar Ro'yxati
1. **logo-dala.png** - DALA NAZORATI logotipi, yashil rangda, bug'doy yoki dala elementi bilan (Style: minimalist, vector-style)
2. **hero-farm-field.jpg** - Yashil dala, bug'doy maydoni, osmon (Style: photorealistic, bright daylight)
3. **dashboard-bg.jpg** - Ochiq yashil gradient fon (Style: abstract, soft gradient)
4. **admin-icon.png** - Admin panel ikonkasi (Style: minimalist icon)

---

## Ishlab Chiqish Vazifalari

1. **Shablon sozlash** - Dependencies o'rnatish, asosiy struktura
2. **Rasmlar yaratish** - Barcha 4 ta rasmni ImageCreator.generate_images orqali yaratish
3. **Layout komponentlari** - Sidebar, Header, Layout wrapper
4. **Dashboard sahifasi** - Statistika kartochkalari, monitoring kartochkalari
5. **Monitoring jadval sahifasi** - To'liq jadval bilan
6. **Admin panel** - Fermerlar va inspektorlar boshqaruvi
7. **Mock data** - Demo ma'lumotlar yaratish
8. **Styling va responsivlik** - Mobil va desktop uchun optimizatsiya
9. **Test va lint** - Xatolarni tekshirish