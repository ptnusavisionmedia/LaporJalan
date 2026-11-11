# Prompt Antigravity – Video iklan LaporJalan (30 detik)

## A. Aset (SUDAH SIAP di folder video-iklan/)

Buka folder `video-iklan/` di Antigravity sebagai workspace. Isinya:

```
video-iklan/
  assets/
    logo.png                  logo LaporJalan 512x512
    icons/                    30 ikon pin resmi (beranda, peta, buat-laporan, area-berbahaya, jalan-berlubang, ...)
    ikon.svg                  sprite ikon web admin
    brand/                    paket ikon & identitas resmi
    foto/                     5 ilustrasi jalan 1600x1200 (dibuat otomatis, BUKAN foto asli):
      jalan-berlubang.png  jalan-retak.png  trotoar-rusak.png  area-berbahaya.png  jalan-sesudah.png
      (jalan-berlubang -> jalan-sesudah = pasangan SEBELUM/SESUDAH, sudut kamera sama)
    screens/                  mockup layar 1080x2400 (HP) dan 1920x1080 (admin):
      01-beranda.png  02-buat-laporan.png  03-peta.png  04-detail-status.png  05-notifikasi.png
      06-admin-desktop.png  07-kartu-akhir.png (1080x1920)
    audio/                    kosong: taruh musik.mp3 / voiceover.mp3 bila ada
  src/                        sumber HTML tiap layar + jalan.mjs (generator ilustrasi); bisa diedit lalu dirender ulang
  naskah-voiceover.txt        naskah suara
```

Catatan jujur: layar di screens/ adalah **mockup yang meniru desain app** dengan data contoh fiktif (nama jalan, angka, jam), bukan tangkapan layar HP sungguhan.
Foto jalan adalah **ilustrasi vektor**, bukan foto. Untuk tampilan lebih nyata, ganti dengan foto/rekaman layar asli nanti dengan nama file yang sama.

## B. Prompt (tempel utuh ke Antigravity)

```
Peran: kamu motion designer + developer. Buatkan VIDEO IKLAN 30 detik untuk aplikasi "LaporJalan" dan render jadi file MP4.

PRODUK
LaporJalan = aplikasi warga untuk melaporkan jalan/trotoar rusak (foto + lokasi otomatis), memantau status laporan di peta
(Menunggu → Diverifikasi → Diproses → Selesai), dan memberi peringatan saat pengguna dekat area berbahaya (radius 200 m).
Petugas instansi mengelola laporan lewat web admin. Tagline: "Laporkan. Pantau. Sampai diperbaiki."
Audiens: warga umum Indonesia, 18–45 tahun. Nada: hangat, tegas, optimistis. Jangan menyebut angka/statistik yang tidak ada.

FORMAT
- Utama: vertikal 1080x1920, 30 fps, 30 detik (±0,5). Render juga versi 1920x1080 dari komposisi yang sama bila memungkinkan.
- Output: out/laporjalan-iklan-9x16.mp4 (H.264, AAC 192 kbps), dan file sumber yang bisa dijalankan ulang.
- Teknologi: Remotion (React + TypeScript). Bila tidak bisa, HTML/CSS/GSAP + Puppeteer/ffmpeg.

IDENTITAS VISUAL
- Warna: hijau #0B5D4B (utama), hijau tua #06372D, krem #FFF9EB, latar #F2F4F3, kuning #F2B705 (aksen/peringatan), merah #C8362B (bahaya).
- Huruf: Barlow Semi Condensed (judul, tebal 600–700) + Public Sans (isi). Muat dari Google Fonts atau paket @fontsource.
- Gaya: papan rambu jalan Indonesia: panel hijau dengan garis putih di dalam (outline 2px putih, offset -10px), garis putus-putus putih
  seperti marka jalan sebagai pemisah. Pin LaporJalan sebagai motif utama. Sudut membulat 16–24 px. Tanpa gradasi ungu/biru, tanpa stok "tech" generik.
- Pakai ASET ASLI di assets/ (logo, ikon pin, screenshot). Jangan menggambar ulang logo.

STORYBOARD (waktu = detik)
0–4   Hook. Foto jalan berlubang, kamera menekan pelan (zoom 1.0→1.08). Efek getar ringan saat roda lewat.
      Teks besar kiri-bawah, muncul per kata: "Sudah berapa lama?" (krem di atas bar hijau transparan).
4–7   Layar hijau #0B5D4B dengan garis putih di dalam. Pin logo jatuh dari atas, memantul sekali, lalu wordmark "LaporJalan" ketik masuk.
      Garis marka putus-putus menyapu di bawahnya.
7–13  Mockup HP (bezel tipis hitam) menampilkan 02-buat-laporan: foto masuk, pin lokasi menempel otomatis, tombol "Kirim" ditekan
      (lingkaran sentuh kuning). Callout bergantian di samping HP: "Foto." "Lokasi otomatis." "Kirim."
13–19 Ganti ke 03-peta lalu 04-detail-status. Pin jalan berlubang di peta membesar; chip status berganti
      Menunggu → Diverifikasi → Diproses → Selesai dengan warna status (kuning, ungu, biru, hijau). Teks: "Pantau sampai selesai."
19–25 Layar HP di tangan orang berjalan (siluet/ilustrasi, tanpa wajah). Notifikasi merah turun dari atas:
      "Hati-hati! Area berbahaya ±120 m". Ikon area-berbahaya berdenyut 2x. Orang bergeser menghindar. Teks: "Peringatan area berbahaya."
25–30 Pasangan foto sebelum/sesudah (slider wipe dari kiri ke kanan), lalu panel hijau berisi logo + tagline
      "Laporkan. Pantau. Sampai diperbaiki." dan "Unduh LaporJalan". Tahan 1,5 dtk di kartu akhir.

GERAK
Gunakan easing halus (cubic-bezier 0.22,1,0.36,1), durasi transisi 0,3–0,5 dtk, potongan tegas di beat musik. Maksimal satu gerak besar per adegan.
Teks layar min. 64 px di versi vertikal, kontras ≥ 4.5:1, berada di area aman (margin 120 px atas/bawah).

SUARA (wajib ada)
1. Voice-over bahasa Indonesia, satu suara wanita hangat, tempo ±150 kata/menit. Buat dengan edge-tts (Python):
   suara "id-ID-GadisNeural", rate "-3%". Teks:
   "Jalan berlubang di depan rumahmu… sudah berapa lama dibiarkan? Sekarang ada LaporJalan. Foto kerusakannya, lokasi terisi otomatis, kirim.
    Lihat semua laporan di peta, dan pantau sampai petugas memperbaikinya. Lewat dekat area berbahaya? Kamu langsung diberi tahu.
    LaporJalan. Laporkan. Pantau. Sampai diperbaiki."
   Sinkronkan kemunculan teks layar dengan timestamp kata (pakai subtitle/word-boundary dari edge-tts).
2. Musik latar: pakai assets/audio/musik.mp3 bila ada; jika tidak, sintesis loop instrumental sederhana ±110 BPM.
   Turunkan musik 8 dB saat suara berbicara (ducking), fade-in 1 dtk, fade-out 1,5 dtk.
3. Efek: derit ban (0–1 dtk), klik kamera (±9 dtk), "pop" tiap chip status, nada notifikasi (±20 dtk).
4. Normalisasi akhir ke -14 LUFS, puncak maks -1 dBTP.

KUALITAS & BATASAN
- Tidak boleh ada teks terpotong, logo terdistorsi, atau elemen di luar bingkai.
- Jangan menampilkan data pribadi atau wajah orang.
- Ekspor juga: poster.png (frame 3 dtk) dan subtitle.srt.
- Setelah render, buka MP4 hasilnya, periksa frame tiap 2 detik, perbaiki masalah, lalu ringkas apa yang kamu ubah.

Kerjakan bertahap: (1) rencana + struktur proyek, (2) adegan 1–6 tanpa suara, (3) voice-over + sinkron, (4) mixing audio, (5) render + QA.
Tampilkan rencana dulu dan tunggu persetujuanku sebelum merender versi akhir.
```

## C. Catatan

- Antigravity membangun video lewat kode, jadi kualitasnya sangat bergantung pada screenshot dan foto asli. Siapkan itu dulu.
- Untuk suara yang lebih natural, ganti langkah suara dengan rekaman sendiri atau layanan suara AI pilihanmu, lalu taruh sebagai `assets/audio/voiceover.mp3`.
- Musik harus bebas hak cipta atau berlisensi jelas sebelum diunggah ke iklan berbayar.
