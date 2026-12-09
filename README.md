# Katalog Produk

Halaman katalog produk dengan pencarian, filter kategori, dan pengurutan. HTML/CSS/JS murni, tanpa framework dan tanpa build step.

## Jalanin

Buka `index.html` langsung di browser, atau lewat server lokal (biar URL query-nya beneran jalan pas dibagikan):

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Isi di halaman:
- **Cari produk**: filter berdasarkan nama, langsung berubah tiap ngetik, nggak peduli huruf besar/kecil.
- **Kategori**: Semua, Fashion, Olahraga.
- **Urutkan**: harga termurah, harga termahal, rating tertinggi.

Ketiganya bisa dipakai bareng. Kalau nggak ada produk yang cocok, muncul pesan, bukan halaman kosong.

## Test

```bash
node test.js
```

Test-nya assert biasa, bukan framework. Kalau muncul `SEMUA TEST LULUS` berarti logika filter dan urutnya aman.

## Share link (bonus)

Pencarian, filter, dan urutan disimpan di URL. Contoh:

```
http://localhost:8000/?q=tas&kategori=fashion&urut=murah
```

Buka link itu, halamannya langsung tampil dengan hasil yang sama. Pas kamu ubah pencarian/filter, URL ikut update otomatis.

## Kenapa diputusin gini

Beberapa hal yang saya putusin sendiri pas ngerjain:

- Pencarian cuma ngecek nama produk (sesuai soal), di-trim dan di-lowercase dulu.
- Urutan default (nggak dipilih) = urutan data asli, nggak diacak.
- Filter kategori juga nggak peduli huruf besar/kecil.
- Harga diformat pakai `Intl.NumberFormat('id-ID')`, jadi keluar `Rp 80.000`.
- Rating ditampilkan satu angka di belakang koma (misal `4.5`).
- Logika filter dan urut dipisah jadi fungsi murni di `app.js`, biar bisa dites lewat `test.js` tanpa browser.
- URL pakai `replaceState`, jadi tiap ngetik nggak numpuk history browser.

## Isi folder

`index.html` halamannya, `styles.css` tampilannya (responsive, mobile sampai desktop), `app.js` data produk + logika + render, `test.js` buat ngetes logika, sama README ini.
