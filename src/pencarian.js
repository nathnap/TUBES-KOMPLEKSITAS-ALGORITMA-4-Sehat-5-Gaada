/*
 * TUGAS BESAR ANALISIS KOMPLEKSITAS ALGORITMA
 * Sistem Pencarian Data Mahasiswa Berdasarkan NIM
 * Sequential Search Iteratif vs Rekursif
 */

// ============================================
// 1. DATA MAHASISWA
// ============================================

const dataMahasiswa = [
    { nim: "MHS000001", nama: "Andi Pratama" },
    { nim: "MHS000002", nama: "Budi Santoso" },
    { nim: "MHS000003", nama: "Citra Lestari" },
    { nim: "MHS000004", nama: "Dinda Putri" },
    { nim: "MHS000005", nama: "Eka Saputra" }
];


// ============================================
// 2. SEQUENTIAL SEARCH ITERATIF
// ============================================

function sequentialSearchIteratif(data, nimDicari) {

    for (let i = 0; i < data.length; i++) {

        if (data[i].nim === nimDicari) {
            return i;
        }

    }

    return -1;
}


// ============================================
// 3. SEQUENTIAL SEARCH REKURSIF
// ============================================

function sequentialSearchRekursif(
    data, nimDicari, indeks = 0
) {

    // Base Case: Seluruh elemen sudah diperiksa
    if (indeks >= data.length) {
        return -1;
    }

    // Base Case: NIM ditemukan
    if (data[indeks].nim === nimDicari) {
        return indeks;
    }

    // Recursive Case: Periksa elemen berikutnya
    return sequentialSearchRekursif(
        data,
        nimDicari,
        indeks + 1
    );
}


// ============================================
// 4. PROSES PENCARIAN
// ============================================

const form = document.getElementById("searchForm");
const inputNim = document.getElementById("nimInput");
const hasil = document.getElementById("hasil");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nimDicari = inputNim.value.trim();

    // Validasi input kosong
    if (nimDicari === "") {
        hasil.textContent = "Silakan masukkan NIM terlebih dahulu.";
        return;
    }

    // Menjalankan kedua algoritma
    const hasilIteratif = sequentialSearchIteratif(
        dataMahasiswa, nimDicari
    );

    const hasilRekursif = sequentialSearchRekursif(
        dataMahasiswa, nimDicari
    );

    // Menampilkan hasil iteratif
    let teksIteratif = "";

    if (hasilIteratif !== -1) {
        teksIteratif =
            "Data ditemukan!\n" +
            "NIM: " + dataMahasiswa[hasilIteratif].nim + "\n" +
            "Nama: " + dataMahasiswa[hasilIteratif].nama + "\n" +
            "Posisi: " + (hasilIteratif + 1);
    } else {
        teksIteratif = "Data tidak ditemukan.";
    }

    // Menampilkan hasil rekursif
    let teksRekursif = "";

    if (hasilRekursif !== -1) {
        teksRekursif =
            "Data ditemukan!\n" +
            "NIM: " + dataMahasiswa[hasilRekursif].nim + "\n" +
            "Nama: " + dataMahasiswa[hasilRekursif].nama + "\n" +
            "Posisi: " + (hasilRekursif + 1);
    } else {
        teksRekursif = "Data tidak ditemukan.";
    }

    // Membandingkan hasil kedua algoritma
    const status = hasilIteratif === hasilRekursif
        ? "KEDUA HASIL SAMA"
        : "KEDUA HASIL BERBEDA";

    // Menampilkan seluruh hasil ke halaman
    hasil.textContent =
        "NIM YANG DICARI: " + nimDicari + "\n\n" +

        "=== SEQUENTIAL SEARCH ITERATIF ===\n" +
        teksIteratif + "\n\n" +

        "=== SEQUENTIAL SEARCH REKURSIF ===\n" +
        teksRekursif + "\n\n" +

        "STATUS PERBANDINGAN: " + status;

});