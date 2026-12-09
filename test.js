import { filterProduk, urutkanProduk, PRODUK } from './app.js';

let gagal = 0;
function check(label, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (!ok) gagal++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${ok ? '' : `\n      expected: ${JSON.stringify(expected)}\n      actual:   ${JSON.stringify(actual)}`}`);
}

const nama = (list) => list.map((p) => p.nama);

check(
  'cari "tas" di semua kategori',
  ['Tas Ransel'],
  nama(filterProduk(PRODUK, 'tas', 'semua')),
);

check(
  'cari case-insensitive "TAS"',
  ['Tas Ransel'],
  nama(filterProduk(PRODUK, 'TAS', 'semua')),
);

check(
  'filter olahraga + urut termurah',
  ['Botol Minum', 'Matras Yoga', 'Sepatu Lari'],
  nama(urutkanProduk(filterProduk(PRODUK, '', 'olahraga'), 'murah')),
);

check(
  'filter fashion + urut termahal',
  ['Tas Ransel', 'Kemeja Flanel', 'Kaos Polos'],
  nama(urutkanProduk(filterProduk(PRODUK, '', 'fashion'), 'mahal')),
);

check(
  'rating tertinggi di semua',
  'Sepatu Lari',
  urutkanProduk(PRODUK, 'rating')[0].nama,
);

check(
  'gabungan: cari "a" + fashion + termurah',
  ['Kaos Polos', 'Kemeja Flanel', 'Tas Ransel'],
  nama(urutkanProduk(filterProduk(PRODUK, 'a', 'fashion'), 'murah')),
);

check(
  'tidak ada hasil -> array kosong',
  [],
  filterProduk(PRODUK, 'zzz', 'semua'),
);

check(
  'urut default tidak mengubah urutan',
  nama(PRODUK),
  nama(urutkanProduk(PRODUK, '')),
);

console.log(gagal === 0 ? '\nSEMUA TEST LULUS' : `\n${gagal} TEST GAGAL`);
process.exit(gagal === 0 ? 0 : 1);
