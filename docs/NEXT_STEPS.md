# Next Steps – Integrasi Directus CMS

Template React (Next.js) sudah disambungkan ke Directus. Ikuti langkah berikut.

---

## 1. Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`: isi `NEXT_PUBLIC_DIRECTUS_URL` dan `NEXT_PUBLIC_DIRECTUS_TOKEN` sesuai Directus kamu.

---

## 2. Build dengan CMS (opsional)

Saat ini project pakai **static export** (`output: "export"` di `next.config.ts`).  
Untuk halaman dinamis dari Directus (fetch by permalink), kamu perlu **server**:

- Hapus atau comment baris `output: "export"` di `next.config.ts`, lalu jalankan `npm run build` dan `npm run start` (atau deploy ke Vercel/Node).
- Atau tetap static: halaman CMS hanya bisa di-render di client (bisa ditambah nanti dengan client-side fetch di `[[...slug]]`).

---

## 3. Homepage dari CMS

Sekarang **homepage** (`/`) di-render dari `app/page.tsx` (static: Hero, About, Menu, dll).

Agar **home dari Directus** (satu halaman dengan blocks yang sama):

- Hapus atau rename `app/page.tsx` → maka `app/[[...slug]]/page.tsx` yang handle `/` juga.
- Di Directus, buat halaman dengan **permalink** `"/"` dan isi blocks (hero, richtext, gallery, dll).

---

## 4. Gambar dari Directus

Di komponen block, URL gambar pakai helper:

```ts
import { getDirectusAssetUrl } from '@/lib/cms/directus';
// ...
const src = getDirectusAssetUrl(file.id);  // atau file.id dari directus_file
// dengan transform: getDirectusAssetUrl(file.id, { width: 800, height: 600, fit: 'cover' })
```

---

## 5. Form block – submit

`FormBlock` saat ini mengirim ke **`/api/contact`**. Sudah ada placeholder di `app/api/contact/route.ts`. Kamu bisa:

- Lengkapi route itu: simpan ke Directus (items) atau kirim ke webhook/email.
- Kalau pakai **static export** (`output: "export"`), API route tidak jalan; ganti URL di `FormBlock.tsx` ke endpoint eksternal (Formspree, Directus flow, dll).

---

## 6. Navigasi & footer dari Directus (opsional)

Di panduan asli ada `fetchNavigation('main')` / `fetchNavigation('footer')`.  
Struktur `lib/cms/fetchers.ts` sudah siap; collection di Directus mungkin bernama `navigation` dengan field `key` (main/footer) dan `items`.  
Sesuaikan nama collection di `fetchNavigation` lalu pakai di `Navbar` / `Footer` (ganti link hardcode dengan data dari CMS).

---

## 7. Checklist

- [ ] `.env.local` berisi `NEXT_PUBLIC_DIRECTUS_URL` dan `NEXT_PUBLIC_DIRECTUS_TOKEN`
- [ ] Directus punya collection `pages` + blocks (block_hero, block_richtext, dll) sesuai types di `lib/cms/types.ts`
- [ ] Halaman di Directus punya `permalink` (e.g. `/`, `/about`, `/contact`) dan `status: published`
- [ ] (Opsional) Nonaktifkan static export jika mau halaman dinamis penuh
- [ ] (Opsional) Home dari CMS: hapus/rename `app/page.tsx`
- [ ] (Opsional) Tambah `app/api/contact/route.ts` untuk form block
- [ ] (Opsional) Nav/Footer dari Directus pakai `fetchNavigation`

Setelah itu, akses `/about`, `/contact`, dll. Konten akan diambil dari Directus dan di-render pakai komponen block (Hero, RichText, Gallery, Pricing, Posts, Form).
