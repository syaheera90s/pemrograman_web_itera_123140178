// js/modules/data.js
// sumber data awal 

export const sampleUsers = [
  { id: 1, name: "John Doe", role: "admin", active: true, age: 28 },
  { id: 2, name: "Jane Smith", role: "user", active: false, age: 24 },
  { id: 3, name: "Alice Johnson", role: "user", active: true, age: 31 },
  { id: 4, name: "Bob Martin", role: "admin", active: true, age: 22 }
];

export const sampleProducts = [
  { id: "P01", name: "Laptop Gaming", price: 15000000, category: "tech" },
  { id: "P02", name: "Mechanical Keyboard", price: 850000, category: "tech" },
  { id: "P03", name: "Ergonomic Chair", price: 2200000, category: "furniture" },
  { id: "P04", name: "Buku JavaScript ES6+", price: 120000, category: "buku" },
  { id: "P05", name: "Buku React Modern", price: 145000, category: "buku" },
  { id: "P06", name: "USB-C Hub Multiport", price: 250000, category: "tech" },
  { id: "P07", name: "Standing Desk", price: 3200000, category: "furniture" },
  { id: "P08", name: "Mouse Wireless", price: 180000, category: "tech" }
];

export const nestedAcademicProfile = {
  nama: "Najwa Syahirah Rosyan",
  nim: "123140178",
  kampus: {
    namaKampus: "ITERA",
    lokasi: "Lampung Selatan",
    fakultas: {
      namaFakultas: "Fakultas Teknologi Industri",
      prodi: {
        kode: "IF",
        namaProdi: "Teknik Informatika",
        jenjang: "S1"
      }
    }
  }
};

export const sampleTransactions = [
  { id: 1, kategori: "tech", nama: "Mouse Wireless", harga: 180000, qty: 2, lunas: true },
  { id: 2, kategori: "buku", nama: "Buku JavaScript ES6+", harga: 120000, qty: 1, lunas: true },
  { id: 3, kategori: "tech", nama: "USB-C Hub Multiport", harga: 250000, qty: 3, lunas: false },
  { id: 4, kategori: "buku", nama: "Buku React Modern", harga: 145000, qty: 2, lunas: true },
  { id: 5, kategori: "furniture", nama: "Ergonomic Chair", harga: 2200000, qty: 1, lunas: true }
];

export const nestedCategories = [
  { kategori: "Frontend", materi: ["HTML", "CSS", ["JS ES6+", "React"]] },
  { kategori: "Backend", materi: ["Python", ["Pyramid", "SQLAlchemy"]] }
];
