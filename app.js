export const PRODUK = [
  { id: 1, nama: 'Kemeja Flanel', kategori: 'fashion', harga: 150000, rating: 4.5 },
  { id: 2, nama: 'Sepatu Lari', kategori: 'olahraga', harga: 450000, rating: 4.8 },
  { id: 3, nama: 'Botol Minum', kategori: 'olahraga', harga: 80000, rating: 4.2 },
  { id: 4, nama: 'Kaos Polos', kategori: 'fashion', harga: 60000, rating: 4.0 },
  { id: 5, nama: 'Tas Ransel', kategori: 'fashion', harga: 250000, rating: 4.6 },
  { id: 6, nama: 'Matras Yoga', kategori: 'olahraga', harga: 120000, rating: 4.7 },
];

export function filterProduk(produk, q = '', kategori = 'semua') {
  const kata = q.trim().toLowerCase();
  const kat = kategori.toLowerCase();
  return produk.filter((p) => {
    const cocokNama = p.nama.toLowerCase().includes(kata);
    const cocokKategori = kat === 'semua' || p.kategori.toLowerCase() === kat;
    return cocokNama && cocokKategori;
  });
}

export function urutkanProduk(list, urut = '') {
  const hasil = [...list];
  if (urut === 'murah') hasil.sort((a, b) => a.harga - b.harga);
  else if (urut === 'mahal') hasil.sort((a, b) => b.harga - a.harga);
  else if (urut === 'rating') hasil.sort((a, b) => b.rating - a.rating);
  return hasil;
}

if (typeof document !== 'undefined') {
  const state = { q: '', kategori: 'semua', urut: '' };

  const elCari = document.getElementById('cari');
  const elKategori = document.getElementById('kategori');
  const elUrut = document.getElementById('urut');
  const elGrid = document.getElementById('grid');
  const elKosong = document.getElementById('kosong');
  const elJumlah = document.getElementById('jumlah');

  const formatRupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  });

  function bacaUrl() {
    const p = new URLSearchParams(location.search);
    state.q = p.get('q') ?? '';
    state.kategori = p.get('kategori') ?? 'semua';
    state.urut = p.get('urut') ?? '';
    elCari.value = state.q;
    elKategori.value = state.kategori;
    elUrut.value = state.urut;
  }

  function tulisUrl() {
    const p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.kategori !== 'semua') p.set('kategori', state.kategori);
    if (state.urut) p.set('urut', state.urut);
    const qs = p.toString();
    history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
  }

  function kartu(p) {
    const div = document.createElement('article');
    div.className = 'kartu';
    div.innerHTML = `
      <span class="badge">${p.kategori}</span>
      <h2>${p.nama}</h2>
      <p class="harga">${formatRupiah.format(p.harga)}</p>
      <p class="rating" aria-label="Rating ${p.rating} dari 5">★ ${p.rating.toFixed(1)}</p>
    `;
    return div;
  }

  function render() {
    const hasil = urutkanProduk(filterProduk(PRODUK, state.q, state.kategori), state.urut);
    elGrid.replaceChildren(...hasil.map(kartu));
    elKosong.hidden = hasil.length !== 0;
    elJumlah.textContent = `${hasil.length} produk ditemukan`;
    tulisUrl();
  }

  elCari.addEventListener('input', (e) => {
    state.q = e.target.value;
    render();
  });
  elKategori.addEventListener('change', (e) => {
    state.kategori = e.target.value;
    render();
  });
  elUrut.addEventListener('change', (e) => {
    state.urut = e.target.value;
    render();
  });

  bacaUrl();
  render();
}
