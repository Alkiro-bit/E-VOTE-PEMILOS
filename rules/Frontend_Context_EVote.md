# Frontend Context - E-Vote System

## Project Goal

Frontend dibangun untuk memberikan pengalaman voting yang sederhana,
cepat, dan minim kebingungan. Frontend hanya bertanggung jawab pada
tampilan, interaksi pengguna, dan komunikasi dengan API. Seluruh
keputusan bisnis berada di backend.

## Tech Stack

-   Vue
-   Vue Router
-   Axios
-   CSS (Global)
-   Figma Assets

## Frontend Principles

1.  Frontend bukan sumber kebenaran data.
2.  Jangan hardcode data user.
3.  Semua data user berasal dari backend.
4.  UI harus ringan dan mudah dipahami.
5.  Komponen dibuat reusable jika dipakai lebih dari satu halaman.

### assets
Logo, background, foto paslon, icon.

### components

Komponen yang digunakan ulang. Contoh: - BaseButton - BaseInput -
CandidateCard - VoteDialog - Loading

### layouts

-   UserLayout
-   AdminLayout

### pages

User - LoginView - VoteView - SuccessView

Admin - LoginView - DashboardView

### router

Seluruh konfigurasi Vue Router.

### styles

-   reset.css
-   variables.css
-   main.css

### utils

Helper sederhana seperti formatter atau validator.

# User Flow

Login ↓ Halaman Voting ↓ Popup Konfirmasi ↓ Vote Berhasil ↓ Selesai

## Halaman Login

Input: - Nomor Identitas (NIS/NIP/Admin ID)

Tombol: - Lanjut

Frontend hanya mengirim nomor identitas ke backend.

## Halaman Voting

Menampilkan seluruh pasangan calon dalam bentuk card.

Every card berisi: - Foto Paslon - Nomor Urut - Nama Ketua - Nama Wakil

Klik card membuka dialog konfirmasi vote.

## Dialog Konfirmasi

Menampilkan: - Foto Paslon - Nomor Urut - Nama Paslon - Tombol Vote

## Success

Menampilkan ucapan terima kasih dan informasi bahwa suara telah direkam.

## UI Rules

-   Layout bersih.
-   Font Inter sebagai default.
-   Poppins hanya untuk heading bila diperlukan.
-   Hindari animasi berlebihan.
-   Konsisten menggunakan card.
-   Responsive untuk desktop dan mobile.

## Responsive

Desktop: Semua kandidat tampil dalam satu baris bila memungkinkan.

Mobile: Card ditampilkan vertikal dengan lebar penuh.

## API Responsibility

Frontend hanya: - GET data user - GET kandidat - POST vote

Tidak melakukan validasi bisnis.

## Coding Rules

-   Gunakan nama file yang konsisten.
-   Satu page untuk satu route.

## Development Roadmap

1.  Layout dasar
2.  Global CSS
3.  Login
4.  Candidate Card
5.  Voting Page
6.  Vote Dialog
7.  Success Page
8.  Integrasi API
9.  Testing
