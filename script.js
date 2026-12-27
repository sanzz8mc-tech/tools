const $ = id => document.getElementById(id);

function buka(id) {
  $('menu').hidden = true;
  $(id).hidden = false;
}

function kembali() {
  document.querySelectorAll('.halaman').forEach(h => h.hidden = true);
  $('menu').hidden = false;
}

function tekan(k) {
  let isi = $('layar').value;
  if (isi === 'Error') isi = '0';
  if (isi === '0' && !'+-*/.'.includes(k)) isi = '';
  if ('+-*/'.includes(k) && '+-*/'.includes(isi.slice(-1))) isi = isi.slice(0, -1);
  $('layar').value = isi + k;
}

function hapus() {
  const isi = $('layar').value;
  $('layar').value = isi === 'Error' ? '0' : isi.slice(0, -1) || '0';
}

function hapusSemua() {
  $('layar').value = '0';
}

function hitung() {
  try {
    const rumus = $('layar').value.replace(/(^|[+\-*/])0+(?=\d)/g, '$1');
    const hasil = Function('return ' + rumus)();
    $('layar').value = Number.isFinite(hasil) ? Number(hasil.toFixed(10)) : 'Error';
  } catch {
    $('layar').value = 'Error';
  }
}

function buatSandi() {
  const huruf = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';
  let n = Number($('panjang').value) || 12;
  n = Math.min(32, Math.max(6, Math.floor(n)));
  const acak = crypto.getRandomValues(new Uint32Array(n));
  $('sandi').textContent = Array.from(acak, x => huruf[x % huruf.length]).join('');
}

function salinSandi() {
  const teks = $('sandi').textContent;
  if (teks === '-') return;
  navigator.clipboard.writeText(teks)
    .then(() => alert('Password disalin'))
    .catch(() => alert('Gagal salin, tahan teksnya buat salin manual'));
}

async function ambilTiktok() {
  const link = $('link').value.trim();
  const box = $('unduhan');
  if (!link) { box.textContent = 'Isi link dulu'; return; }
  box.textContent = 'Loading...';
  try {
    const res = await fetch('https://www.tikwm.com/api/?url=' + encodeURIComponent(link));
    const json = await res.json();
    if (json.code !== 0) throw new Error();
    const d = json.data;
    box.textContent = '';
    const tambah = (teks, url) => {
      const a = document.createElement('a');
      a.textContent = teks;
      a.href = new URL(url, 'https://www.tikwm.com').href;
      a.target = '_blank';
      box.appendChild(a);
    };
    if (d.images) d.images.forEach((u, i) => tambah('⬇ Foto ' + (i + 1), u));
    else if (d.play) tambah('⬇ Video MP4 (tanpa watermark)', d.play);
    if (d.music) tambah('⬇ Audio MP3', d.music);
  } catch {
    box.textContent = 'Gagal. Cek link-nya atau coba lagi.';
  }
}

function kirimSaran() {
  const nomor = '6285119263428';
  const nama = $('nama').value.trim() || 'Anonim';
  const pesan = $('pesan').value.trim();
  if (!pesan) { alert('Tulis sarannya dulu'); return; }
  const teks = 'Saran dari ' + nama + ':\n' + pesan;
  window.open('https://wa.me/' + nomor + '?text=' + encodeURIComponent(teks), '_blank');
}
