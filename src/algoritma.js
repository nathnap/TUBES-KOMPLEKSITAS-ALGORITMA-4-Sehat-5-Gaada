// =====================================================================
// TUGAS BESAR ANALISIS KOMPLEKSISTAS ALGORITMA
// Studi Kasus: Pencarian Data Mahasiswa Berdasarkan NIM
// Algoritma: Sequential Search, Iteratif vs Rekursif
// 
// Data yang dicari: NIM Mahasiswa
// Kondisi benchmark: NIM tidak ditemukan (worst case)
// =====================================================================

const NIM_DICARI = "NIM-TIDAK-DITEMUKAN";
// Versi ITERATIF
function versiIteratif(data) {
  for (let i = 0; i < data.length; i++) {
    if(data[i].nim === NIM_DICARI){
      return i;
    }
  }
  return -1;
}

// Versi REKURSIF (bagi dua supaya kedalaman rekursi hanya log n, aman dari stack overflow)
function versiRekursif(data, index = 0) {
  if (index >= data.length){
    return -1;
  }

  //Base case: NIM ditemukan
  if (data[index].nim === NIM_DICARI){
    return index;
  }

  //Recursive case: periksa elemen berikutnya
  return versiRekursif(data, index + 1);
}

// Membuat data uji berukuran n.
function buatData(n) {
  const data = new Array(n);

  for (let i = 0; i < n; i++){
    data[i] = {
      nim: "MHS" + String(i + 1).padStart(6, "0"),
      nama: "Mahasiswa " + (i + 1)
    };
  }
  return data;
}

// Ukuran masukan yang diuji
const UKURAN_N = [100, 500, 1000, 2000, 3000];
// Berapa kali tiap pengukuran diulang (diambil rata-ratanya)
const ULANG = 5;
