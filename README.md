
# KuriReview — REST API Katalog, Rating, dan Review Anime

**Final Project Pengembangan Web Service (PWS)**

KuriReview adalah REST API untuk pengelolaan katalog anime, genre, studio, rating, review, watchlist, dan rekomendasi anime melalui chatbot KuriAI.

Sistem menggunakan autentikasi JWT dengan dua role, yaitu **ADMIN** dan **USER**.

## Identitas Mahasiswa

| Keterangan | Informasi |
|---|---|
| Nama | Resya Glamoda Suhendri |
| NIM | 20240140091 |
| Mata Kuliah | Pengembangan Web Service |
| Nama Project | KuriReview |


## Link Project

| Platform | Link |
|---|---|
| Vercel | [REST API Production](https://0091-kuri-review-pws.vercel.app) |
| Swagger | [Dokumentasi API Online](https://0091-kuri-review-pws.vercel.app/api-docs/) |
| Health Check | [Status Server dan Database](https://0091-kuri-review-pws.vercel.app/api/health) |
| Supabase | [Dashboard PostgreSQL](https://supabase.com/dashboard/project/wvxiorbjfkgontyczxmk) |

## Deskripsi Project

KuriReview dikembangkan untuk menyediakan layanan backend aplikasi katalog anime. Pengguna dapat melihat anime, memberikan rating, menulis review, mengelola watchlist, serta memperoleh rekomendasi anime.

Administrator bertugas mengelola katalog, pengguna, dan moderasi review.

REST API dikembangkan menggunakan Node.js dan Express.js, dengan PostgreSQL sebagai database. Database di-host melalui Supabase, sedangkan backend di-deploy melalui Vercel.

## Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | PostgreSQL |
| ORM | Sequelize |
| Database Hosting | Supabase |
| Deployment | Vercel |
| Authentication | JWT Access Token dan Refresh Token |
| Password Security | Bcrypt |
| Validation | Express Validator |
| Security Middleware | Helmet, CORS, Rate Limiting |
| API Documentation | Swagger / OpenAPI 3.0.3 |
| API Testing | Postman dan Automated Testing |

## Fitur Utama

### Fitur Publik

- Registrasi dan login pengguna.
- Melihat katalog anime.
- Mencari dan memfilter anime.
- Melihat detail anime.
- Melihat genre dan studio.
- Melihat review serta rating anime.

### Fitur USER

- Login dan logout.
- Melihat profil akun.
- Menambahkan, melihat, mengubah, menghapus, dan mencari review.
- Memberikan rating anime.
- Mengelola watchlist pribadi.
- Mencari anime dalam watchlist.
- Meminta rekomendasi anime melalui chatbot KuriAI.

### Fitur ADMIN

- Login sebagai Admin.
- Mengelola data genre.
- Mengelola data studio.
- Mengelola data anime.
- Melihat statistik dashboard.
- Mencari dan mengelola status akun pengguna.
- Memoderasi review pengguna.

## Modul CRUDS

CRUDS terdiri dari Create, Read, Update, Delete, dan Search.

| Modul | Create | Read | Update | Delete | Search |
|---|---|---|---|---|---|
| Genre | ✅ | ✅ | ✅ | ✅ | ✅ |
| Studio | ✅ | ✅ | ✅ | ✅ | ✅ |
| Anime | ✅ | ✅ | ✅ | ✅ | ✅ |
| Review | ✅ | ✅ | ✅ | ✅ | ✅ |
| Watchlist | ✅ | ✅ | ✅ | ✅ | ✅ |

## Struktur Database

Database KuriReview terdiri dari enam tabel:

1. `users` — menyimpan data akun dan role pengguna.
2. `genres` — menyimpan data genre anime.
3. `studios` — menyimpan data studio anime.
4. `anime` — menyimpan katalog anime.
5. `reviews` — menyimpan rating dan review pengguna.
6. `watchlist_items` — menyimpan watchlist pribadi pengguna.

**Relasi database:**

- Genre memiliki banyak anime.
- Studio memiliki banyak anime.
- User memiliki banyak review.
- Anime memiliki banyak review.
- User memiliki banyak item watchlist.
- Anime memiliki banyak item watchlist.

**Dataset awal:**

- 15 genre.
- 15 studio.
- 50 anime.

---

# Alur Pengerjaan Project

## Minggu 1 — Inisialisasi Backend dan Database

Pada tahap awal dilakukan pembuatan repository GitHub, inisialisasi Node.js, instalasi Express.js, dan penyusunan struktur folder backend.

Selanjutnya dibuat konfigurasi PostgreSQL, enam model Sequelize, relasi database, serta seeder genre, studio, dan anime.

**Pekerjaan yang dilakukan:**

- Membuat repository GitHub.
- Menginisialisasi backend Node.js.
- Menginstal dependencies.
- Membuat konfigurasi Express.js dan middleware.
- Membuat Root Endpoint dan Health Check.
- Menambahkan penanganan error 404.
- Menghubungkan PostgreSQL dengan Sequelize.
- Membuat enam model database.
- Menguji relasi antarmodel.
- Menambahkan 15 genre, 15 studio, dan 50 anime.

### Dokumentasi Minggu 1

**1. Pengujian Root Endpoint**

Endpoint utama berhasil memberikan respons HTTP 200.

![Root Endpoint](https://github.com/user-attachments/assets/bfeb8984-f437-4998-b141-bc48a78d8a00)

![Root Endpoint Tambahan](https://github.com/user-attachments/assets/d8628ba1-eccd-40fa-8386-5a2c329d5746)

**2. Pengujian Health Check**

Memastikan REST API dapat berjalan dan terhubung dengan database.

![Health Check](https://github.com/user-attachments/assets/98ad04f9-725c-439f-a1a6-f7bb0a933c40)

![Health Check Tambahan](https://github.com/user-attachments/assets/c1a0abbf-740f-470a-ab9b-a1c864eeafdd)

**3. Pengujian Not Found**

Endpoint yang tidak tersedia menghasilkan respons HTTP 404.

![Not Found](https://github.com/user-attachments/assets/2a112035-e689-4c29-bad2-684e8cce8806)

**4. Dataset Anime**

Seeder berhasil mengisi data katalog anime.

![Dataset Anime](https://github.com/user-attachments/assets/8cebaec1-c1c9-4663-8536-0ee999caa5e1)

---

## Minggu 2 — Implementasi Autentikasi dan REST API

Tahap kedua berfokus pada pengembangan autentikasi JWT, validasi request, pembatasan role, serta implementasi fitur CRUDS.

**Pekerjaan yang dilakukan:**

- Membuat registrasi dan login pengguna.
- Mengimplementasikan JWT Access Token dan Refresh Token.
- Mengimplementasikan role ADMIN dan USER.
- Menambahkan middleware authentication dan authorization.
- Membuat endpoint CRUDS Genre, Studio, dan Anime.
- Membuat endpoint Review dan Watchlist.
- Membuat fitur dashboard dan moderasi Admin.
- Membuat chatbot KuriAI.
- Menambahkan validasi input dan error handling.

### Dokumentasi Minggu 2

**1. Register User**

Pengguna dapat melakukan registrasi menggunakan data yang valid.

![Register User](https://github.com/user-attachments/assets/d6852fdb-16cf-45dc-87fe-170a3dfb353a)

**2. Register Email Duplikat**

Sistem menolak registrasi dengan email yang sudah digunakan.

![Email Duplikat](https://github.com/user-attachments/assets/5a9e1dd1-e0cd-4631-b28c-34e4562eb3d0)

**3. Register Invalid Data**

Sistem melakukan validasi terhadap data registrasi.

![Invalid Register](https://github.com/user-attachments/assets/7dfbcb98-8adb-4704-aa9e-922e80e6cd14)

**4. Validasi Role Admin**

Pengguna tidak dapat menentukan role ADMIN melalui registrasi publik.

![Validasi Role](https://github.com/user-attachments/assets/d3d91cb7-8596-4732-9dcf-251aa55a155e)

**5. Login Password Salah**

Sistem menolak login apabila password tidak sesuai.

![Password Salah](https://github.com/user-attachments/assets/244f1ad9-ab0f-43e8-9924-73111244a5c1)

**6. Get Profile Tanpa Token**

Endpoint profil dilindungi autentikasi JWT.

![Profil Tanpa Token](https://github.com/user-attachments/assets/e3aed0c7-3baf-4d1a-97e9-059e61cb3520)

**7. Get Profile dengan Token Invalid**

Token yang tidak valid ditolak oleh sistem.

![Token Invalid](https://github.com/user-attachments/assets/b42aa4de-409a-4b5a-8edc-4de6d85f3f9d)

**8. Refresh Token Lama Ditolak**

Refresh token yang sudah diganti tidak dapat digunakan kembali.

![Refresh Token Lama](https://github.com/user-attachments/assets/f06ca5ec-b625-4fb9-a534-c1af0f01ed0f)

**9. Logout User**

Pengguna berhasil melakukan logout.

![Logout User](https://github.com/user-attachments/assets/df3b2686-a4e7-4dd1-aac5-50c9a42dd6ac)

**10. Refresh Token Setelah Logout**

Refresh token yang sudah dicabut saat logout ditolak.

![Refresh Setelah Logout](https://github.com/user-attachments/assets/899b0a63-43bd-4fbe-96eb-19215012ae37)

**11. Health Check Setelah Implementasi**

Memastikan backend tetap berjalan setelah pengembangan fitur.

![Health Check](https://github.com/user-attachments/assets/8970781f-8a57-4823-89e4-36467d06a0b5)

---

## Minggu 3 — Pengujian Backend Lokal

Pada tahap ini dilakukan pengujian seluruh modul REST API menggunakan automated testing dan Postman Collection Runner.

Pengujian meliputi autentikasi, JWT, CRUDS, Admin, Review, Watchlist, dan chatbot KuriAI.

**Hasil pengujian:**

| Jenis Pengujian | Hasil |
|---|---|
| Automated API Testing | 85/85 PASS |
| Postman Collection Runner | 43 request |
| Total Assertions | 86 |
| Passed | 86 |
| Failed | 0 |
| Errors | 0 |

### Dokumentasi Postman Lokal

**1. Pengujian Collection Runner**

Seluruh endpoint diuji secara otomatis.

![Postman Lokal 1](https://github.com/user-attachments/assets/ac91150b-7f8a-4bd8-85ad-73b005b4d01e)

![Postman Lokal 2](https://github.com/user-attachments/assets/865371bd-bbba-445c-94ed-ad239151f907)

![Postman Lokal 3](https://github.com/user-attachments/assets/2686410a-a7bb-4939-8dfb-bc2457b30b6a)

**2. Dokumentasi Hasil Request**

Pengujian mencakup fitur autentikasi, katalog, review, watchlist, Admin, dan chatbot.

![Postman Lokal 4](https://github.com/user-attachments/assets/68216372-be0b-4f54-b0a9-1e8ecf45e3b2)

![Postman Lokal 5](https://github.com/user-attachments/assets/a3e13f3e-8f8d-4c1a-94ed-ad239151f907)

![Postman Lokal 6](https://github.com/user-attachments/assets/c64a854e-2e540aa5e1)

![Postman Lokal 7](https://github.com/user-attachments/assets/181aa7a8-ee9c-414e-a875-66c81ea0dc91)

![Postman Lokal 8](https://github.com/user-attachments/assets/d39ccdd6-1b94-4ff3-85e2-7aa4f6bbb9a9)

![Postman Lokal 9](https://github.com/user-attachments/assets/38673328-3b58-4976-820f-5e540aa22d7b)

![Postman Lokal 10](https://github.com/user-attachments/assets/d6db7c9d-10d1-4c53-b866-52b250c97e1b)

![Postman Lokal 11](https://github.com/user-attachments/assets/bf632a5e-8773-4056-b596-9c540b576b32)

![Postman Lokal 12](https://github.com/user-attachments/assets/414480cc-c6c2-4f16-b59f-1858bbc2d0d7)

---

## Minggu 4 — Integrasi Database Supabase

Backend kemudian dihubungkan ke PostgreSQL Supabase untuk menyimpan data secara online.

**Pekerjaan yang dilakukan:**

- Membuat project Supabase.
- Mengonfigurasi koneksi PostgreSQL.
- Mengatur SSL/TLS.
- Membuat enam tabel pada database cloud.
- Menjalankan seeder katalog anime.
- Membuat akun ADMIN.
- Menguji koneksi dan relasi database.
- Memeriksa pengaturan akses database.

### Dokumentasi Supabase

**1. Project Supabase**

Database cloud berhasil dibuat untuk KuriReview.

![Supabase 1](https://github.com/user-attachments/assets/919adf7d-f7e5-4c0c-bfbb-09579b56b223)

**2. Konfigurasi Database**

PostgreSQL digunakan sebagai penyimpanan utama backend online.

![Supabase 2](https://github.com/user-attachments/assets/1cef511e-2944-44dc-8949-2de092b82338)

**3. Pemeriksaan Database**

Database berhasil terhubung dengan backend KuriReview.

![Supabase 3](https://github.com/user-attachments/assets/a3f15f1d-559f-444c-a005-91936aee5081)

---

## Minggu 4 — Deployment Backend ke Vercel

Setelah database cloud siap, backend di-deploy melalui Vercel.

Konfigurasi deployment meliputi environment variables, SSL, driver PostgreSQL, dan penyesuaian runtime.

**Pekerjaan yang dilakukan:**

- Menghubungkan repository GitHub ke Vercel.
- Membuat konfigurasi `vercel.json`.
- Menambahkan environment variables.
- Mengatur koneksi Supabase.
- Memperbaiki bundling driver PostgreSQL.
- Menguji Root Endpoint dan Health Check online.
- Membuka Swagger Documentation online.

### Dokumentasi Deployment

**1. Katalog Anime Online**

REST API berhasil menampilkan katalog anime dari Supabase.

![Katalog Anime](https://github.com/user-attachments/assets/28e98382-3ee1-4d64-8754-8d84fc655ca5)

**2. Swagger Online**

Swagger menyediakan dokumentasi endpoint REST API.

![Swagger Online](https://github.com/user-attachments/assets/c260c225-6986-440b-a0cf-f6e7068f3b90)

**3. Health Check Production**

Postman berhasil mengakses Vercel dengan status server sehat dan database terhubung.

![Health Check Production](https://github.com/user-attachments/assets/4d89949e-1082-4efa-87f9-56627dd9f979)

---

## Minggu 4 — Pengujian Fitur REST API Online

Setelah deployment berhasil, dilakukan pengujian fitur REST API secara langsung melalui Postman Production.

Pengujian memastikan koneksi Vercel, Supabase, autentikasi JWT, serta operasi Review berjalan.

### Dokumentasi Pengujian Online

**1. Dashboard Admin**

Endpoint Admin berhasil menampilkan statistik sistem.

![Dashboard Admin](https://github.com/user-attachments/assets/744d8401-9fb8-4d5e-8bd4-b9f2d4618ddf)

**2. Registrasi USER Production**

Pengguna berhasil didaftarkan ke database cloud.

![Register USER](https://github.com/user-attachments/assets/1f64c048-78c0-44e2-bc69-4416d47fa0fe)

**3. Read Review Anime**

Review berhasil diambil berdasarkan ID.

![Read Review](https://github.com/user-attachments/assets/a32326b0-4767-426d-b66f-c834d04ee04f)

**4. Update Review Anime**

Rating dan teks review berhasil diperbarui.

![Update Review](https://github.com/user-attachments/assets/d9510a91-9667-4f6f-8e2a-f50ac7903f0b)

**5. Search Review Anime**

Pencarian review berhasil menampilkan data yang sesuai.

![Search Review](https://github.com/user-attachments/assets/84698c3b-c192-4c45-869f-872d6c3099c6)

---

## Minggu 4 — Pengujian Otomatis Production

Pengujian seluruh endpoint dilakukan melalui **KuriReview Production Automated Runner** dengan database Supabase dan backend Vercel.

Pengujian dilakukan satu kali menggunakan 43 request otomatis.

### Hasil Pengujian Production

| Pemeriksaan | Hasil |
|---|---|
| Environment | KuriReview Production |
| Total Request | 43 |
| Iterations | 1 |
| Total Assertions | 86 |
| Passed | 86 |
| Failed | 0 |
| Skipped | 0 |
| Errors | 0 |
| Durasi | 42,78 detik |

**Hasil akhir: 86/86 assertions PASS.**

### Dokumentasi Postman Production

**1. Ringkasan Hasil Pengujian**

Seluruh assertion berhasil tanpa failed atau errors.

![Production Runner Summary](https://github.com/user-attachments/assets/5f4982a7-043e-47d5-96af-dbe75bcf8b3d)

**2. Hasil Request Production**

Pengujian mencakup endpoint System, Authentication, Genre, Studio, Anime, Review, Watchlist, Admin, dan chatbot.

![Production Test 2](https://github.com/user-attachments/assets/e5c5a2a8-3e8a-4388-9b5d-db63aecc8bff)

![Production Test 3](https://github.com/user-attachments/assets/0f82ee51-39c2-46dd-98b1-1b4bbac60789)

![Production Test 4](https://github.com/user-attachments/assets/5999d8b7-6a8b-4322-81a4-0857fa04b04c)

![Production Test 5](https://github.com/user-attachments/assets/a7b755da-01af-4532-9140-b6e938842a0b)

![Production Test 6](https://github.com/user-attachments/assets/9cbb4767-2821-422d-9de4-782d0fb4d482)

![Production Test 7](https://github.com/user-attachments/assets/573c59e8-5b5b-4ba6-a4bb-5f01359568fb)

![Production Test 8](https://github.com/user-attachments/assets/e593b056-b391-4fd3-9155-199a0150e44d)

![Production Test 9](https://github.com/user-attachments/assets/de13ad9a-3414-4865-8432-4c90e0416823)

![Production Test 10](https://github.com/user-attachments/assets/0185f287-f131-436e-a415-80da646202b6)

![Production Test 11](https://github.com/user-attachments/assets/20d23ee3-6760-4371-9459-3ec8e9f328f1)

**Kesimpulan pengujian:** Semua assertion pada Collection Runner Production berhasil. Pengujian ini memverifikasi respons HTTP dan JSON serta alur request yang dijalankan, bukan seluruh kemungkinan skenario keamanan atau performa.

---

# Dokumentasi Endpoint REST API

KuriReview memiliki 40 operasi endpoint yang terdokumentasi pada 25 path Swagger.

| Modul | Prefix Endpoint | Keterangan |
|---|---|---|
| System | `/` dan `/api/health` | Informasi server |
| Authentication | `/api/auth` | Register, login, token, profil |
| Genres | `/api/genres` | CRUDS Genre |
| Studios | `/api/studios` | CRUDS Studio |
| Anime | `/api/anime` | CRUDS Anime |
| Reviews | `/api/reviews` | CRUDS Review dan rating |
| Watchlist | `/api/watchlist` | CRUDS Watchlist pribadi |
| Admin | `/api/admin` | Dashboard dan moderasi |
| Chatbot | `/api/chatbot` | Rekomendasi anime KuriAI |

Dokumentasi request, response, dan autentikasi tersedia melalui:

[Swagger KuriReview](https://0091-kuri-review-pws.vercel.app/api-docs/)

## Cara Menjalankan Backend Lokal

**1. Clone repository**

```bash
git clone https://github.com/resyaglamoda/0091_KuriReview_PWS.git
cd 0091_KuriReview_PWS
```

**2. Install dependencies**

```bash
npm install
```

**3. Konfigurasi database**

Salin `.env.example` menjadi `.env`, kemudian isi konfigurasi PostgreSQL dan JWT.

Jangan mengunggah `.env` atau credential ke GitHub.

**4. Jalankan backend**

```bash
npm run dev
```

Server lokal:

`http://localhost:3000`

Swagger lokal:

`http://localhost:3000/api-docs/`

## Dokumentasi Diagram

Dokumentasi sistem terdiri dari:

- **Entity Relationship Diagram (ERD)** — menggambarkan enam tabel dan relasinya.
- **Use Case Diagram** — menggambarkan fitur ADMIN dan USER.

*Gambar dan tautan diagram akan dilengkapi pada tahap dokumentasi perancangan.*

## Kesimpulan

KuriReview berhasil dikembangkan sebagai REST API menggunakan Node.js, Express.js, PostgreSQL, Sequelize, dan JWT.

Backend telah terintegrasi dengan Supabase dan berhasil di-deploy melalui Vercel.

Pengujian otomatis lokal menghasilkan **85/85 PASS**, sedangkan pengujian Postman lokal dan Production masing-masing menghasilkan **86/86 assertions PASS**.

---

**Resya Glamoda Suhendri**  
**20240140091**  
**Final Project Pengembangan Web Service**
