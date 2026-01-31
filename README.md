# Library System with Geolocation

Backend sederhana untuk manajemen perpustakaan dengan fitur peminjaman berbasis lokasi, menggunakan Node.js, Express.js, dan Sequelize (MySQL).

## 📋 Prasyarat

- Node.js
- MySQL Database

## ⚙️ Instalasi

1.  Clone atau download repository ini.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Buat file `.env` berdasarkan `.env.example`:
    ```bash
    cp .env.example .env
    ```
4.  Sesuaikan konfigurasi database di file `.env`. (Pastikan database dengan nama yang sesuai sudah dibuat di MySQL, misal: `library_db`)

## 🚀 Cara Menjalankan

Jalankan server dengan perintah:

```bash
node app.js
```

Server akan berjalan di `http://localhost:3000`.

## 🧪 Testing API

Gunakan Postman atau curl untuk menguji endpoint berikut.

### Header Simulasi Authentication

Untuk mengakses fitur, tambahkan header berikut pada request:

*   **Admin**: `x-user-role: admin`
*   **User**: `x-user-role: user` dan `x-user-id: 1` (ganti 1 dengan ID user simulasi)

### Endpoints

#### Public
*   **GET /api/books**
    *   Melihat semua buku.
*   **GET /api/books/:id**
    *   Melihat detail buku.

#### Admin Mode (Header `x-user-role: admin`)
*   **POST /api/books**
    *   Body:
        ```json
        {
          "title": "Buku Baru",
          "author": "Penulis",
          "stock": 10
        }
        ```
*   **PUT /api/books/:id**
    *   Body:
        ```json
        {
          "title": "Update Judul",
          "author": "Update Penulis",
          "stock": 15
        }
        ```
*   **DELETE /api/books/:id**
    *   Menghapus buku.

#### User Mode (Header `x-user-role: user`, `x-user-id: 1`)
*   **POST /api/borrow**
    *   Body:
        ```json
        {
          "bookId": 1,
          "latitude": -6.2088,
          "longitude": 106.8456
        }
        ```
    *   *Note: Pastikan bookId valid dan stock > 0.*

## 📂 Struktur Database

Sequelize akan otomatis membuat tabel berikut saat aplikasi dijalankan:

1.  **Books**: `id`, `title`, `author`, `stock`, `createdAt`, `updatedAt`
2.  **BorrowLogs**: `id`, `userId`, `bookId`, `borrowDate`, `latitude`, `longitude`, `createdAt`, `updatedAt`

