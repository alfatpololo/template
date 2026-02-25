# Project Ini = Template buat Directus Visual Editor

Web di project ini **emang dipake sebagai template** di Directus yang udah jalan (mis. http://192.168.0.25:8055). Pas lu buka **Visual Editor** di Directus, yang tampil di dalam iframe itu **website dari project ini** — jadi komponen (Hero, About, Gallery, Menu, FeaturedDrinks, Contact, dll.) itu yang keliatan dan bisa diedit di sana.

---

## Alur singkat

```
[Directus di 192.168.0.25:8055]
    → buka modul "Visual Editor"
    → isi URL website template (project ini)
    → Directus nampilin URL itu di iframe
    → yang di-load = web ini (komponen dari sini)
    → user edit konten in-place, simpan ke Directus
```

Jadi:
- **Template** = project ini (Next.js + komponen React di sini).
- **Tampil di Visual Editor** = URL yang lu set di Directus harus nunjuk ke web ini (jalan di mana aja: lokal, ngrok, atau server).

---

## 1. Jalanin web ini di URL yang bisa diakses Directus

Directus Visual Editor bakal load **URL website** di iframe. Directus jalan di `http://192.168.0.25:8055`, jadi:

- **Opsi A – satu jaringan:** Jalanin project ini di PC/server yang **satu jaringan** sama 192.168.0.25, terus pakai URL itu. Contoh: `http://192.168.1.100:3000` (ganti dengan IP/host PC yang jalanin `npm run dev`).
- **Opsi B – ngrok:** Di PC yang jalanin project ini: `ngrok http 3000` → dapet URL publik (mis. `https://abc123.ngrok.io`). URL itu yang nanti lu isi di Directus.

---

## 2. Set URL template di Directus (Visual Editor)

### A. Tambah URL di Settings

1. Login Directus → http://192.168.0.25:8055  
2. Buka **Settings** (ikon gerigi) → **Visual Editor**.  
3. Di bagian **URL** tambah URL web project ini, mis.:
   - `http://192.168.70.110:3000` (IP Mac yang jalanin `npm run dev` — cek pakai `ifconfig`)
   - `http://localhost:3000` (kalau Directus & browser di mesin yang sama)
   - `https://abc123.ngrok.io` (kalau pakai ngrok)  
4. Simpan.

### B. Aktifkan Visual Editor di Modules

5. Buka **Settings** → **Modules**.  
6. Pastikan **Visual Editor** dicentang / aktif biar muncul di sidebar.

### C. Content Security Policy (penting — sering bikin iframe kosong)

Directus wajib allow URL template di iframe. Kalau gak di-set, iframe bisa kosong / blocked.

7. Di **server tempat Directus jalan** (bukan di project ini), edit env Directus (`.env` atau env vars):
   ```env
   CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC="http://192.168.70.110:3000 http://localhost:3000"
   ```
   Ganti `192.168.70.110` dengan IP yang jalanin project ini.  
8. Restart Directus.

Pas buka modul **Visual Editor** di sidebar, URL yang lu tambah bakal ke-load di iframe. Pastikan **.env.local** punya `NEXT_PUBLIC_DIRECTUS_URL=http://192.168.0.25:8055` biar edit in-place jalan.

---

## 3. Edit in-place (sudah diset di project ini)

Agar elemen di template bisa **diklik dan diedit** langsung di Visual Editor, project ini udah pakai **@directus/visual-editing**:

- **VisualEditorBridge** (di layout) manggil `apply({ directusUrl })` pas halaman di-load di dalam iframe → nyambung ke Directus.
- Di **HeroBlock** (contoh) ada **data-directus** yang nge-link ke collection `block_hero` + field `tagline`, `headline`, `description`, `image`. Pas dibuka di Visual Editor, klik area Hero → panel edit Directus muncul.
- Nama **collection** (`block_hero`) harus sama dengan nama collection di Directus. Kalau di Directus lu namanya beda (mis. `hero_blocks`), ubah di `components/blocks/HeroBlock.tsx` di `setAttr({ collection: '...' })`.
- Block lain (RichText, Gallery, Pricing, dll.) bisa ditambah `data-directus` dengan pola yang sama: `setAttr({ collection: 'nama_collection_di_directus', item: data.id, fields: [...] })`.

---

## 4. Web belum muncul di Visual Editor? Cek ini

### Di Directus

| Langkah | Yang dicek |
|---------|------------|
| 1 | **Settings** → **Visual Editor** → tambah URL `http://192.168.70.110:3000` |
| 2 | **Settings** → **Modules** → Visual Editor di-enable |
| 3 | **CSP di Directus** — di server Directus, edit `.env` lalu restart: |
| | `CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC="'self' blob: http://192.168.0.25:3000 http://192.168.70.110:3000 http://localhost:3000"` |
| | `CONTENT_SECURITY_POLICY_DIRECTIVES__CHILD_SRC="'self' blob: http://192.168.0.25:3000 http://192.168.70.110:3000 http://localhost:3000"` |

### Di project ini (sudah di-set)

Header **frame-ancestors** di `next.config.ts` sudah ditambah supaya web ini boleh di-embed di iframe Directus.

### Debug

1. Buka **DevTools** (F12) → tab **Console**
2. Buka Visual Editor di Directus
3. Cek error di Console — kalau ada "blocked by Content Security Policy" atau "Refused to frame", berarti CSP/embed blok
4. Pastikan **Directus sudah direstart** setelah ubah env

---

## Ringkas

| Yang | Keterangan |
|------|------------|
| **Template** | Project ini (web + komponen React). |
| **Directus** | CMS di http://192.168.0.25:8055, ada modul Visual Editor. |
| **Cara tampil di editor** | Set URL website = URL tempat project ini dijalankan (lokal/ngrok/server). |
| **Komponen yang tampil** | Semua yang di-render di route yang di-load (Hero, About, Gallery, dll.). |

Jadi: **web ini emang bahan template Directus** — jalanin di satu URL, masukin URL itu ke Visual Editor, nanti pas buka Visual Editor yang tampil dan bisa dibikin/diedit ya komponen dari web ini.
