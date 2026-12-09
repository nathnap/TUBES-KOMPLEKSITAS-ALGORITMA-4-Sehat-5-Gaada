# Sistem Pencarian Data Mahasiswa Berdasarkan NIM dengan Sequential Search Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026  
> Nomor studi kasus (Bank Referensi Tubes): **[1]**

## 1. Judul

**Sistem Pencarian Data Mahasiswa Berdasarkan NIM Menggunakan Algoritma Sequential Search Iteratif vs Rekursif**

Studi kasus ini membahas implementasi dan perbandingan algoritma Sequential Search dengan pendekatan iteratif dan rekursif untuk mencari data mahasiswa berdasarkan Nomor Induk Mahasiswa (NIM).

## 2. Anggota Kelompok

| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
| 108082500010 | Nathania Okna Pariyanto | Perancangan dan implementasi Sequential Search iteratif, pengujian, serta analisis kompleksitas. |
| 108082500027 | Muhammad Zidane | Perancangan dan implementasi Sequential Search rekursif, pengujian, serta analisis kompleksitas. |
| 108082530005 | Zefanya Pijar Manullang | Perancangan struktur data, implementasi pengelolaan data mahasiswa, serta pengujian aplikasi. |
| 108082500014 | Tirmidzy Arthesis Sulaeman | Perancangan antarmuka console, integrasi program, pengukuran running time, serta dokumentasi hasil. |

## 3. Deskripsi Studi Kasus

Studi kasus yang diangkat adalah sistem pencarian data mahasiswa berdasarkan Nomor Induk Mahasiswa (NIM). Program ini merupakan aplikasi sederhana berbasis terminal atau console yang memungkinkan pengguna memasukkan NIM untuk mencari identitas mahasiswa yang tersimpan dalam kumpulan data.

Proses pencarian dilakukan dengan memeriksa setiap elemen pada array secara berurutan, dimulai dari elemen pertama hingga NIM yang dicari ditemukan atau seluruh elemen telah diperiksa.

**Dataset yang digunakan:**
- Sumber data: [Isi sumber dataset yang digunakan].
- Jumlah data: [Isi jumlah data mahasiswa].
- Struktur penyimpanan: Array.
- Kolom data: NIM dan nama mahasiswa.

**Fitur aplikasi:**
1. Menampilkan data mahasiswa yang tersedia.
2. Menerima input NIM dari pengguna.
3. Melakukan pencarian NIM menggunakan Sequential Search iteratif.
4. Melakukan pencarian NIM menggunakan Sequential Search rekursif.
5. Menampilkan identitas mahasiswa apabila NIM ditemukan.
6. Menampilkan informasi apabila NIM tidak ditemukan.
7. Mengukur dan membandingkan running time kedua algoritma.

Aplikasi ini dikembangkan menggunakan bahasa pemrograman Java dengan pendekatan berbasis console.

## 4. Deskripsi Dua Algoritma

### 4.1 Versi Iteratif

Sequential Search iteratif merupakan metode pencarian data yang memeriksa setiap elemen pada array secara berurutan menggunakan perulangan. Pencarian dimulai dari indeks pertama hingga elemen yang dicari ditemukan atau seluruh elemen selesai diperiksa.

Pada implementasinya, program membandingkan NIM mahasiswa pada setiap elemen dengan NIM yang dimasukkan pengguna. Apabila ditemukan kecocokan, program mengembalikan indeks data tersebut. Apabila seluruh elemen telah diperiksa dan tidak ditemukan kecocokan, program mengembalikan nilai `-1`.

**Pseudocode:**

```text
SequentialSearchIteratif(data, nimDicari):
    for i = 0 sampai panjang(data) - 1:
        if data[i].NIM == nimDicari:
            return i

    return -1
```

**Karakteristik:**
- Menggunakan perulangan untuk memeriksa elemen array.
- Tidak membutuhkan pemanggilan fungsi secara berulang.
- Proses pencarian berhenti ketika data ditemukan.
- Menggunakan ruang tambahan yang konstan.

### 4.2 Versi Rekursif

Sequential Search rekursif merupakan metode pencarian data yang menggunakan fungsi untuk memanggil dirinya sendiri dalam memeriksa elemen array secara berurutan.

Proses pencarian dimulai dari indeks pertama. Fungsi akan membandingkan NIM pada indeks saat ini dengan NIM yang dicari. Apabila ditemukan kecocokan, fungsi mengembalikan indeks data tersebut. Namun, apabila belum ditemukan, fungsi akan memanggil dirinya kembali dengan indeks berikutnya hingga data ditemukan atau mencapai akhir array.

**Pseudocode:**

```text
SequentialSearchRekursif(data, nimDicari, indeks):

    if indeks >= panjang(data):
        return -1

    if data[indeks].NIM == nimDicari:
        return indeks

    return SequentialSearchRekursif(
        data, nimDicari, indeks + 1
    )
```

**Kondisi penghentian (Base Case):**
1. Indeks telah mencapai atau melewati panjang array. Artinya, seluruh elemen sudah diperiksa dan data tidak ditemukan.
2. NIM pada indeks saat ini sama dengan NIM yang dicari. Artinya, data berhasil ditemukan.

**Kondisi rekursif (Recursive Case):**

Apabila NIM pada indeks saat ini tidak cocok dan indeks belum mencapai akhir array, fungsi memanggil dirinya sendiri dengan indeks berikutnya (`indeks + 1`).

**Karakteristik:**
- Menggunakan pemanggilan fungsi terhadap dirinya sendiri.
- Memeriksa elemen array secara berurutan.
- Memiliki base case sebagai kondisi penghentian.
- Membutuhkan ruang tambahan pada call stack untuk setiap pemanggilan fungsi.

### 4.3 Alasan Pemilihan

Algoritma Sequential Search dipilih karena sesuai dengan kebutuhan sistem pencarian data mahasiswa berdasarkan NIM. Adapun alasan pemilihannya adalah:

1. **Relevan dengan kehidupan mahasiswa:** Pencarian data berdasarkan NIM merupakan salah satu proses yang umum dijumpai dalam lingkungan akademik.
2. **Struktur data sederhana:** Data mahasiswa dapat disimpan menggunakan array tanpa membutuhkan struktur data yang kompleks.
3. **Tidak membutuhkan data terurut:** Sequential Search dapat melakukan pencarian tanpa harus mengurutkan data terlebih dahulu.
4. **Mudah dibandingkan:** Pendekatan iteratif dan rekursif dapat digunakan untuk menyelesaikan permasalahan pencarian yang sama sehingga perbandingan lebih terarah.
5. **Mudah diuji dengan berbagai ukuran input:** Pengujian dapat dilakukan menggunakan jumlah data yang berbeda, misalnya 100, 500, 1.000, hingga 10.000 data mahasiswa.

Dengan demikian, studi kasus ini dapat digunakan untuk menganalisis perbedaan kompleksitas waktu, penggunaan memori, serta performa kedua pendekatan.

## 5. Cara Menjalankan Aplikasi

Aplikasi dikembangkan menggunakan bahasa pemrograman Java dan dijalankan melalui terminal atau console.

**Kebutuhan instalasi:**
- Java Development Kit (JDK).
- IDE seperti NetBeans atau Visual Studio Code (opsional).
- Terminal atau Command Prompt.
1. Clone repository GitHub kelompok.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Pastikan file program berada pada struktur folder yang sesuai.
4. Buka file src/index.html menggunakan Live Server.
5. Masukkan NIM yang ingin dicari pada aplikasi.
6. Jalankan pencarian menggunakan pendekatan iteratif dan rekursif.
7. Amati hasil pencarian yang ditampilkan.

*Langkah menjalankan pengukuran running time:*

1. Buka file src/algoritma.js.
2. Pastikan implementasi iteratif dan rekursif telah sesuai dengan algoritma Sequential Search.
3. Buka halaman pengukur running time melalui Live Server.
4. Klik tombol Jalankan pengukuran.
5. Amati hasil pengukuran pada tabel dan grafik.
6. Gunakan tombol Salin tabel (Markdown) untuk menyalin hasil pengujian ke README.

**Dataset yang digunakan:**
*Langkah menjalankan aplikasi:*
1. Clone repository GitHub kelompok.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Pastikan file program berada pada struktur folder yang sesuai.
4. Buka file src/index.html menggunakan Live Server.
5. Masukkan NIM yang ingin dicari pada aplikasi.
6. Jalankan pencarian menggunakan pendekatan iteratif dan rekursif.
7. Amati hasil pencarian yang ditampilkan.

*Langkah menjalankan pengukuran running time:*
1. Buka file src/algoritma.js.
2. Pastikan implementasi iteratif dan rekursif telah sesuai dengan algoritma Sequential Search.
3. Buka halaman pengukur running time melalui Live Server.
4. Klik tombol Jalankan pengukuran.
5. Amati hasil pengukuran pada tabel dan grafik.
6. Gunakan tombol Salin tabel (Markdown) untuk menyalin hasil pengujian ke README.

***Dataset yang digunakan:**
- Sumber data: Data dummy yang dibuat secara otomatis melalui program.
- Jumlah data: Bervariasi berdasarkan ukuran input yang diuji.
- Struktur penyimpanan: Array objek mahasiswa.
- Atribut data: NIM dan nama mahasiswa.

Data mahasiswa dibangkitkan secara otomatis untuk mempermudah pengujian dengan berbagai ukuran input. Setiap data memiliki NIM yang berbeda dan digunakan secara konsisten oleh algoritma iteratif maupun rekursif.

## 6. Screenshot Aplikasi

## 7. Grafik Perbandingan Running Time

Pengujian running time dilakukan untuk mengetahui perbedaan waktu eksekusi antara Sequential Search iteratif dan rekursif berdasarkan ukuran input yang berbeda.

**Grafik perbandingan running time:**


**Tabel hasil pengukuran:**

| n (Jumlah Data) | Iteratif (ms) | Rekursif (ms) |
|---:|---:|---:|
| 100 | [Hasil] | [Hasil] |
| 500 | [Hasil] | [Hasil] |
| 1.000 | [Hasil] | [Hasil] |
| 5.000 | [Hasil] | [Hasil] |
| 10.000 | [Hasil] | [Hasil] |

### 7.1 Konfigurasi Pengujian

Pengukuran dilakukan menggunakan website pengukur running time yang disediakan pada Toolkit Praktik AKA.

Konfigurasi pengujian:
- Bahasa pemrograman benchmark: JavaScript.
- Metode pengukuran: `performance.now()`.
- Ukuran input: 100, 500, 1.000, 2.000, dan 3.000 data mahasiswa.
- Kondisi pencarian: Worst case (NIM tidak ditemukan).
- Jumlah pengulangan: 5 kali untuk setiap ukuran input.
- Dataset: Data dummy yang dibuat secara otomatis.
- Data yang digunakan: Dataset yang sama untuk algoritma iteratif dan rekursif.

Pengukuran dilakukan pada proses algoritma pencarian, tanpa memasukkan proses pembuatan dataset dan tampilan output ke dalam waktu eksekusi.

### 7.2 Tabel Hasil Pengukuran

[Tempelkan tabel hasil pengukuran dari website penguji running time di sini.]

### 7.3 Grafik Perbandingan

![Grafik perbandingan running time](screenshots/grafik-running-time.png)

Grafik ini menunjukkan perbandingan rata-rata waktu eksekusi Sequential Search iteratif dan rekursif berdasarkan ukuran input yang diuji.

Langkah pengukuran:
1. Menyiapkan dataset dengan ukuran input yang berbeda.
2. Menjalankan algoritma iteratif dan mencatat waktu eksekusinya.
3. Menjalankan algoritma rekursif dan mencatat waktu eksekusinya.
4. Mengulangi pengujian beberapa kali untuk memperoleh hasil yang lebih representatif.
5. Menghitung rata-rata waktu eksekusi dari setiap pengujian.
6. Mengubah hasil pengukuran ke dalam satuan milidetik.

### 7.1 Konfigurasi Pengujian

Pengukuran dilakukan menggunakan website pengukur running time yang disediakan pada Toolkit Praktik AKA.

Konfigurasi pengujian:
- Bahasa pemrograman benchmark: JavaScript.
- Metode pengukuran: `performance.now()`.
- Ukuran input: 100, 500, 1.000, 2.000, dan 3.000 data mahasiswa.
- Kondisi pencarian: Worst case (NIM tidak ditemukan).
- Jumlah pengulangan: 5 kali untuk setiap ukuran input.
- Dataset: Data dummy yang dibuat secara otomatis.
- Data yang digunakan: Dataset yang sama untuk algoritma iteratif dan rekursif.

Pengukuran dilakukan pada proses algoritma pencarian, tanpa memasukkan proses pembuatan dataset dan tampilan output ke dalam waktu eksekusi.

### 7.2 Tabel Hasil Pengukuran

[Tempelkan tabel hasil pengukuran dari website penguji running time di sini.]

### 7.3 Grafik Perbandingan

![Grafik perbandingan running time](screenshots/grafik-running-time.png)

Grafik ini menunjukkan perbandingan rata-rata waktu eksekusi Sequential Search iteratif dan rekursif berdasarkan ukuran input yang diuji.
## 8. Tabel Kelas Kompleksitas

Analisis kompleksitas dilakukan untuk mengetahui pertumbuhan jumlah operasi yang dibutuhkan oleh masing-masing algoritma berdasarkan ukuran input.

### 8.1 Sequential Search Iteratif

### 8.2 Sequential Search Rekursif

### 8.3 Ringkasan Kelas Kompleksitas

## 9. Analisis Perbandingan

## 10. Referensi
