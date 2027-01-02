# Nama Project

MovieMeter adalah aplikasi web berbasis katalog film yang memungkinkan pengguna menjelajahi, mencari, dan melihat informasi detail film. Pengguna juga dapat memberikan rating dan ulasan terhadap film, sementara admin dapat mengelola data fim dan genre melalui dashboard.

- Tim : Bismillah.exe
- Live : https://prakweb2026-moviemeter.vercel.app
- Mentor : ...

## Anggota & pembagian fitur

| Nama                       | NPM       | Peran   | Fitur yang dipegang               |
| -------------------------- | --------- | ------- | --------------------------------- |
| Almira Alfia Suparya Putri | 243040097 | Ketua   | Rating System & Review            |
| Afsal Prima Maula          | 243040092 | Anggota | Authentication & User Access      |
| Ghryshvi Taushiyah Dzickra | 243040086 | Anggota | Admin Dashboard & Film Management |
| Muhammad Fatur Rahman      | 243040094 | Anggota | Film Discovery & Public Catalog   |
| Rizky Putra Prayoga        | 243040066 | Anggota | Film Detail & Relasi Data         |

## Akun demo (khusus demo, bukan password pribadi)

- Admin : admin@demo.id / ...
- User : user@demo.id / ...

## ERD

![ERD](docs/erd.png)

## Tech stack & API publik

## Cara menjalankan di lokal

## AI Log (lihat Bagian 5)
## AI Log
| Tanggal | Anggota | Tool | Untuk apa | File / fitur |
|------------|---------|---------|-------------------------------|-----------------------|
| 2026-12-14 | Rina | Gemini | Route Handler PATCH buku | app/api/buku/[id] |
| 2026-12-16 | Dimas | Copilot | Seed 20 data buku | prisma/seed.js |
| 2026-12-22 | Muhammad Fatur Rahman | Gemini | Styling layout bingkai retro, navbar menu popup, & penyesuaian warna tema      | `components/layout/RetroFrameShell.jsx`, `app/globals.css`          |
| 2026-12-27 | Muhammad Fatur Rahman | Gemini | Integrasi TMDB API & komponen Homepage Discovery (Populer, Segera Tayang, Top 10) | `lib/tmdb.js`, `components/home/HomepageDiscovery.jsx`              |
| 2026-12-27 | Muhammad Fatur Rahman | Gemini | Live search, filter genre, urutkan (sort by), & paginasi halaman Cari Film     | `components/catalog/KatalogFilmClient.jsx`, `app/api/movies/discover/route.js` |
| 2026-12-27 | Muhammad Fatur Rahman | Gemini | Tampilan detail film, pemutar trailer, & tombol bookmark watchlist pada poster | `components/film/DetailFilmClient.jsx`, `components/ui/WatchlistPosterButton.jsx` |

## Fitur eksplorasi yang diklaim (lihat Bagian 4)

- Upload gambar: app/api/upload/route.js
