// js/app.js
//implementasi

import {
  sampleUsers,
  sampleProducts,
  nestedAcademicProfile,
  sampleTransactions,
  nestedCategories
} from "./modules/data.js";
import {
  formatRupiah,
  capitalize,
  delay,
  hitungStatistik,
  groupBy,
  averageBy
} from "./modules/utils.js";

// _______________________________________________________
//1. Let, Const & Var 
export function demoVariables() {
  // mengubah nilai const dan menangkap error yang muncul
  const PI = 3.14159;
  let constError = "Tidak ada error";
  try {
    const reassign = () => {
      // coba memicu error untuk demonstrasi latihan
      PI = 3.15;
    };
    reassign();
  } catch (err) {
    constError = `${err.name}: ${err.message}`;
  }

  // objek const: referensi tetap, isi properti boleh diubah
  const user = { name: "Najwa", age: 20 };
  user.age = 21;

  // membandingkan behavior var vs let di dalam dan luar block
  var scopeVar = "Awal var (luar block)";
  let scopeLet = "Awal let (luar block)";
  let insideLetValue = "";

  if (true) {
    var scopeVar = "Diubah di dalam block (bocor keluar!)";
    let scopeLet = "Berbeda di dalam block (terisolasi)";
    insideLetValue = scopeLet;
  }

  return {
    PI,
    constError,
    mutatedConstObj: user,
    varAfterBlock: scopeVar,
    letInsideBlock: insideLetValue,
    letOutsideBlock: scopeLet
  };
}

//_______________________________________________________
// 2. Arrow Functions 
export function demoArrowFunctions() {
  function regularSum(a, b) {
    return a + b;
  }

  const arrowExplicit = (a, b) => {
    return a + b;
  };
  const arrowImplicit = (a, b) => a + b;
  const sayHello = () => "Hello ES6+!";
  const square = x => x * x;
  const createCardObject = (title, score) => ({ title, score });

  return {
    regularSum: regularSum(5, 3),
    arrowExplicit: arrowExplicit(5, 3),
    arrowImplicit: arrowImplicit(5, 3),
    noParam: sayHello(),
    singleParam: square(6),
    returnObject: createCardObject("Latihan ES6+", 95)
  };
}

//_______________________________________________________
// 3. Template Literals 
export function demoTemplateLiterals() {
  const nama = "Najwa Syahirah Rosyan";
  const nim = "123140178";
  const nilai = 92;

  const oldConcat = "Nama: " + nama + " (" + nim + "), Nilai: " + nilai;
  const modernTemplate = `Nama: ${nama} (${nim}), Nilai: ${nilai}`;
  const withExpression = `Status Kelulusan: ${nilai >= 75 ? "Lulus" : "Tidak Lulus"}`;

  const htmlString = `
    <div class="html-preview-card">
      <h3>${nama} (${nim})</h3>
      <p class="text-sm text-gray-600">Program Studi: Teknik Informatika ITERA</p>
      <p class="text-sm font-semibold text-green-700 mt-1">${withExpression} · Skor: ${nilai}</p>
    </div>
  `.trim();

  return {
    oldConcat,
    modernTemplate,
    withExpression,
    htmlString
  };
}

//_______________________________________________________
// 4. Destructuring Spread & Rest 
export function demoDestructuringAndOperators() {
  // 1) nested destructuring 
  const {
    nama,
    nim,
    kampus: {
      namaKampus,
      fakultas: {
        namaFakultas,
        prodi: { kode, namaProdi }
      }
    }
  } = nestedAcademicProfile;

  // 2) rest parameters untuk statistik 
  const statistik = hitungStatistik(12, 45, 7, 89, 23, 34);

  // 3) merge 3 objects dengan spread operator & override beberapa properties
  const baseConfig = { theme: "light", language: "id", timeout: 3000 };
  const userConfig = { theme: "dark", fontSize: 14 };
  const envConfig = { timeout: 5000, debug: true };
  const mergedConfig = {
    ...baseConfig,
    ...userConfig,
    ...envConfig,
    language: "en" // override tambahan
  };

  // 4) Destructuring di dalam loop for...of
  const activeSummary = [];
  for (const { name, role, active } of sampleUsers) {
    activeSummary.push(`${name} (${capitalize(role)}) - ${active ? "Aktif" : "Nonaktif"}`);
  }

  return {
    nested4Level: `${nama} (${nim}) | ${namaKampus} > ${namaFakultas} > ${namaProdi} (${kode})`,
    statistik,
    mergedConfig,
    forOfDestructuring: activeSummary
  };
}

//_______________________________________________________
// 5. Classes, Inheritance, Getter/Setter & Enhanced Object Literals
export class Product {
  constructor(name, price) {
    this.name = name;
    this._price = 0;
    this.price = price;
  }

  get price() {
    return this._price;
  }

  set price(value) {
    if (typeof value !== "number" || value < 0) {
      throw new Error("Harga produk harus berupa angka >= 0");
    }
    this._price = value;
  }

  get formattedPrice() {
    return formatRupiah(this._price);
  }

  getInfo() {
    return `${this.name} (${this.formattedPrice})`;
  }
}

export class DigitalProduct extends Product {
  constructor(name, price, fileSizeMB, downloadUrl) {
    super(name, price);
    this.fileSizeMB = fileSizeMB;
    this.downloadUrl = downloadUrl;
  }

  getInfo() {
    return `[Digital] ${super.getInfo()} · ${this.fileSizeMB} MB · ${this.downloadUrl}`;
  }
}

export class PhysicalProduct extends Product {
  constructor(name, price, weightGram, shippingCost) {
    super(name, price);
    this.weightGram = weightGram;
    this.shippingCost = shippingCost;
  }

  get totalWithShipping() {
    return this.price + this.shippingCost;
  }

  getInfo() {
    return `[Fisik] ${super.getInfo()} · ${this.weightGram}g · Total+Ongkir: ${formatRupiah(
      this.totalWithShipping
    )}`;
  }
}

export function demoClassesAndObjectLiterals() {
  const ebook = new DigitalProduct("E-Book ES6+", 75000, 14, "https://example.com/ebook");
  const keyboard = new PhysicalProduct("Mechanical Keyboard", 850000, 900, 25000);

  // menguji setter untuk mengubah harga
  ebook.price = 60000;

  const prefix = "mhs";
  const id = 178;
  const dynamicObject = {
    [`${prefix}_id`]: id,
    [`${prefix}_nama`]: "Najwa Syahirah Rosyan",
    [`created_${new Date().getFullYear()}`]: true
  };

  // Kombinasi default parameters + destructuring di parameter fungsi
  function createStudentProfile({
    nama = "Anonim",
    role = "Praktikan",
    aktif = true
  } = {}) {
    return { nama, role, aktif };
  }

  return {
    digitalInfo: ebook.getInfo(),
    physicalInfo: keyboard.getInfo(),
    isDigitalInstanceOfProduct: ebook instanceof Product,
    isPhysicalInstanceOfProduct: keyboard instanceof Product,
    dynamicObject,
    defaultDestructuredEmpty: createStudentProfile(),
    defaultDestructuredPartial: createStudentProfile({ nama: "Najwa" })
  };
}

//_______________________________________________________
// 6. Modern Array Methods
export function demoArrayMethods() {
  // 1) groupBy menggunakan reduce()
  const groupedTransactions = groupBy(sampleTransactions, "kategori");

  // 2) Rata-rata dari array of objects
  const avgProductPrice = averageBy(sampleProducts, "price");

  // 3) Transform struktur array bersarang menjadi flat
  const flattenedMateri = nestedCategories.flatMap((cat) => cat.materi.flat(Infinity));

  // 4) Gabungkan filter, map, dan reduce untuk analisis data kompleks
  const totalRevenuePaid = sampleTransactions
    .filter((trx) => trx.lunas)
    .map((trx) => ({ nama: trx.nama, subtotal: trx.harga * trx.qty }))
    .reduce((total, item) => total + item.subtotal, 0);

  const groupedSummary = Object.entries(groupedTransactions).map(
    ([kategori, items]) => `${kategori}: ${items.length} item`
  );

  return {
    groupedSummary,
    avgProductPrice: formatRupiah(avgProductPrice),
    flattenedMateri,
    totalRevenuePaid: formatRupiah(totalRevenuePaid)
  };
}

//_______________________________________________________
// 7. Async Programming (Promises + Latihan Async/Await)

async function mockEndpoint(endpoint) {
  await delay(180);
  const endpoints = {
    "/user": { id: 178, nama: "Najwa Syahirah Rosyan" },
    "/courses": ["PAW", "Basis Data", "Jaringan Komputer"],
    "/notifications": [{ id: 1, pesan: "Modul Pertemuan 2 selesai dipelajari" }]
  };
  if (!endpoints[endpoint]) {
    throw new Error(`Endpoint ${endpoint} tidak ditemukan`);
  }
  return endpoints[endpoint];
}

// Latihan: 
// Fetch beberapa endpoint dan gabungkan hasilnya
export async function fetchCombinedEndpoints() {
  const [user, courses, notifications] = await Promise.all([
    mockEndpoint("/user"),
    mockEndpoint("/courses"),
    mockEndpoint("/notifications")
  ]);
  return { user, courses, notifications };
}

// Latihan: 
// Mekanisme retry dengan exponential backoff
export async function fetchWithRetry(asyncFn, maxRetries = 3, baseDelayMs = 100) {
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await asyncFn(attempt);
    } catch (error) {
      lastError = error;
      if (attempt === maxRetries) break;
      await delay(baseDelayMs * 2 ** attempt);
    }
  }
  throw lastError;
}

// Latihan: 
// Error boundary untuk error async
export async function asyncErrorBoundary(asyncFn, fallbackValue = null) {
  try {
    const data = await asyncFn();
    return { ok: true, data, error: null };
  } catch (error) {
    return { ok: false, data: fallbackValue, error: error.message };
  }
}

// Latihan: 
// Pagination dengan async/await
export async function fetchPaginatedProducts(page = 1, limit = 3) {
  await delay(120);
  const totalItems = sampleProducts.length;
  const totalPages = Math.ceil(totalItems / limit);
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * limit;
  return {
    page: safePage,
    limit,
    totalItems,
    totalPages,
    hasPrev: safePage > 1,
    hasNext: safePage < totalPages,
    data: sampleProducts.slice(start, start + limit)
  };
}

// Latihan: 
// Debounced search dengan async API calls
export function createDebouncedSearch(waitMs = 300) {
  let timerId = null;

  return (query, onLoading, onResult) => {
    if (timerId) clearTimeout(timerId);
    onLoading(true);
    timerId = setTimeout(async () => {
      await delay(120);
      const q = query.trim().toLowerCase();
      const matched = q
        ? sampleProducts.filter(
          (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
        )
        : sampleProducts.slice(0, 4);
      onLoading(false);
      onResult(matched);
    }, waitMs);
  };
}

export function demoPromises() {
  const fetchSim = (id) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id > 0) resolve({ id, name: `User ${id}` });
        else reject(new Error("ID tidak valid"));
      }, 300);
    });

  const outputDiv = document.createElement("div");
  outputDiv.className = "promise-outputs";

  const createRow = (id, label) => {
    const el = document.createElement("div");
    el.className = "promise-result";
    el.innerHTML = `<strong>${label}:</strong> <span id="${id}">Memuat...</span>`;
    outputDiv.appendChild(el);
  };

  createRow("promise-basic", "Promise Dasar");
  createRow("promise-chain", "Promise Chain");
  createRow("promise-all", "Promise.all");
  createRow("promise-race", "Promise.race");

  fetchSim(1)
    .then((u) => {
      const el = document.getElementById("promise-basic");
      if (el) el.textContent = `Sukses: ${JSON.stringify(u)}`;
    })
    .catch((err) => {
      const el = document.getElementById("promise-basic");
      if (el) el.textContent = `Error: ${err.message}`;
    });

  fetchSim(2)
    .then(async (u1) => {
      const u2 = await fetchSim(3);
      const el = document.getElementById("promise-chain");
      if (el) el.textContent = `${u1.name} -> ${u2.name}`;
    })
    .catch((err) => {
      const el = document.getElementById("promise-chain");
      if (el) el.textContent = `Error: ${err.message}`;
    });

  Promise.all([fetchSim(4), fetchSim(5), fetchSim(6)]).then((res) => {
    const el = document.getElementById("promise-all");
    if (el) el.textContent = res.map((r) => r.name).join(", ");
  });

  Promise.race([
    fetchSim(7),
    new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 500))
  ])
    .then((winner) => {
      const el = document.getElementById("promise-race");
      if (el) el.textContent = `Pemenang: ${winner.name}`;
    })
    .catch((err) => {
      const el = document.getElementById("promise-race");
      if (el) el.textContent = `Error: ${err.message}`;
    });

  return outputDiv;
}

export function demoAsyncAwait() {
  const outputDiv = document.createElement("div");
  outputDiv.className = "async-outputs";

  const addAsyncRow = (label, initial = "Memuat (loading state aktif)...") => {
    const el = document.createElement("div");
    el.className = "async-result";
    el.innerHTML = `<strong>${label}:</strong> <span>${initial}</span>`;
    outputDiv.appendChild(el);
    return el.querySelector("span");
  };

  const combinedSpan = addAsyncRow("1. Gabungan Multi-Endpoint");
  const retrySpan = addAsyncRow("2. Retry Exponential Backoff");
  const boundarySpan = addAsyncRow("3. Async Error Boundary");
  const pageSpan = addAsyncRow("4. Async Pagination (Page 2)");

  // 1. Multi-endpoint
  fetchCombinedEndpoints().then((res) => {
    combinedSpan.textContent = `${res.user.nama} | Mata Kuliah: ${res.courses.join(", ")}`;
  });

  // 2. Retry exponential backoff
  let tries = 0;
  fetchWithRetry(async () => {
    tries++;
    if (tries < 3) throw new Error(`Gagal percobaan #${tries}`);
    return `Berhasil pada percobaan ke-${tries}!`;
  }, 3, 80).then((msg) => {
    retrySpan.textContent = msg;
  });

  // 3. Error boundary
  asyncErrorBoundary(() => mockEndpoint("/endpoint-tidak-ada"), []).then((res) => {
    boundarySpan.textContent = `ok=${res.ok}, error="${res.error}", fallback=${JSON.stringify(
      res.data
    )}`;
  });

  // 4. Pagination
  fetchPaginatedProducts(2, 3).then((pg) => {
    pageSpan.textContent = `Halaman ${pg.page}/${pg.totalPages} -> ${pg.data
      .map((p) => p.name)
      .join(", ")}`;
  });

  return outputDiv;
}
