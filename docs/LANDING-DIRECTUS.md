# Landing Page dari Directus

Landing page (Hero, About, Menu, Featured Drinks, Gallery, Contact) **ambil data dari Directus dulu**. Sumber data (prioritas):

1. **Page "/" (Home)** di collection **Pages** — kalau di item itu ada field `hero`, `about`, `menu`, `featured_drinks`, `gallery`, `contact` (JSON), itu yang dipakai.
2. Collection **`landing`** (singleton) — kalau Page "/" tidak punya field tersebut.
3. Kalau keduanya kosong → tampil konten default (hardcoded).

## Opsi A: Pakai Page "/" (Home) yang sudah ada

1. Di Directus, buka **Content → Pages**, pilih item **Home** (permalink `/`).
2. Tambah field di collection **Pages** (Settings → Data Model → Pages → Create Field) dengan tipe **JSON**:
   - `hero`, `about`, `menu`, `featured_drinks`, `gallery`, `contact`
3. Isi JSON di item Home (lihat tabel di bawah untuk contoh struktur).

## Opsi B: Collection `landing` terpisah

1. Buat collection **`landing`** (bisa diset sebagai **Singleton**).
2. Tambah field berikut (semua tipe **JSON**):

| Field             | Isi JSON (contoh) |
|-------------------|-------------------|
| `hero`            | `{ "headline": "Brewed with Passion,<br />Served with Love", "tagline": "Experience the finest coffee...", "background_image_id": "uuid-file-directus", "buttons": [{"label": "Order Now", "url": "/order", "variant": "primary"}, {"label": "Visit Us", "url": "/visit", "variant": "secondary"}] }` |
| `about`           | `{ "title": "Our Story", "paragraphs": ["Paragraf 1...", "Paragraf 2..."], "image_id": "uuid-file", "features": [{"icon": "ri-cup-line", "title": "Premium Beans", "description": "Freshly roasted daily"}, ...] }` |
| `menu`            | `{ "title": "Our Menu", "subtitle": "Crafted with love", "categories": { "coffee": [{"name": "Espresso", "description": "...", "price": "$3.50"}, ...], "noncoffee": [...], "snacks": [...] } }` |
| `featured_drinks` | `{ "title": "Featured Drinks", "subtitle": "Customer favorites", "items": [{"name": "Signature Latte", "description": "...", "price": "$5.50", "image_id": "uuid-file"}, ...] }` |
| `gallery`         | `{ "title": "Gallery", "subtitle": "A glimpse...", "images": [{"file_id": "uuid-file", "alt": "Coffee Shop"}, ...] }` |
| `contact`         | `{ "title": "Visit Us", "subtitle": "We'd love to see you", "address": "123 Coffee Street...", "hours": "Mon–Fri: 7AM–8PM", "phone": "+1 555 123-4567", "whatsapp_url": "https://wa.me/...", "instagram_url": "https://instagram.com/...", "map_embed_url": "https://www.google.com/maps/embed?pb=..." }` |

3. Untuk gambar: pakai **File** di Directus, lalu isi `background_image_id`, `image_id`, `file_id` dengan **ID file** (UUID) dari Directus. Frontend akan resolve ke URL asset otomatis.

4. Simpan satu item di `landing`. Setelah itu, landing page di situs akan pakai data ini; kalau field kosong, section itu pakai fallback default.

## Catatan

- **icon** di `about.features`: nama class Remix Icon (mis. `ri-cup-line`, `ri-wifi-line`).
- **categories** di `menu`: key bebas (coffee, noncoffee, snacks, dll.); nama key jadi label tab (di-capitalize).
- Kalau collection `landing` belum dibuat, app tidak error — semua section tampil dengan konten default.
