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
6.  Semua request API dilakukan melalui folder services.

### assets
Logo, background, foto paslon, icon.

### components

Komponen yang digunakan ulang. Contoh: - BaseButton - BaseInput -
CandidateCard - VoteDialog - Loading

### layouts

-   UserLayout
-   AdminLayout

### pages

User - LoginView - ConfirmIdentityView - VoteView - SuccessView

Admin - LoginView - DashboardView

### router

Seluruh konfigurasi Vue Router.

### services

Semua komunikasi Axios. Contoh: - auth.service.js - vote.service.js -
api.js

### styles

-   reset.css
-   variables.css
-   main.css

### utils

Helper sederhana seperti formatter atau validator.

# User Flow

Login ↓ Konfirmasi Identitas ↓ Halaman Voting ↓ Popup Konfirmasi ↓ Vote
Berhasil ↓ Selesai

## Halaman Login

Input: - Nomor Identitas (NIS/NIP/Admin ID)

Tombol: - Lanjut

Frontend hanya mengirim nomor identitas ke backend.

## Halaman Konfirmasi

Menampilkan: - Nama Lengkap - Kelas (jika ada) - Tombol "Bukan Saya" -
Tombol "Ya, Lanjut"

## Halaman Voting

Menampilkan seluruh pasangan calon dalam bentuk card.

Setiap card berisi: - Foto Paslon - Nomor Urut - Nama Ketua - Nama Wakil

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

-   Jangan panggil axios langsung dari page.
-   Gunakan service.
-   Pisahkan UI dan logic.
-   Gunakan nama file yang konsisten.
-   Satu page untuk satu route.

## Development Roadmap

1.  Layout dasar
2.  Global CSS
3.  Login
4.  Confirm Identity
5.  Candidate Card
6.  Voting Page
7.  Vote Dialog
8.  Success Page
9.  Integrasi API
10. Testing
