// js/main.js

import {
  demoVariables,
  demoArrowFunctions,
  demoTemplateLiterals,
  demoDestructuringAndOperators,
  demoClassesAndObjectLiterals,
  demoArrayMethods,
  demoPromises,
  demoAsyncAwait,
  fetchPaginatedProducts,
  createDebouncedSearch
} from "./app.js";
import { formatRupiah } from "./modules/utils.js";

// fungsi helper untuk merender kartu demo
export function addOutput(title, subtitle, content) {
  const outputEl = document.getElementById("output");
  if (!outputEl) return;

  const card = document.createElement("div");
  card.className = "output-item bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm";
  card.innerHTML = `
    <h4 class="font-bold text-blue-600 text-base mb-1">${title}</h4>
    <p class="text-xs text-gray-500 mb-2">${subtitle}</p>
    <pre class="bg-gray-800 text-green-400 p-3 rounded text-xs font-mono whitespace-pre-wrap overflow-x-auto result">${content}</pre>
  `;
  outputEl.appendChild(card);
}

// helper untuk merender elemen DOM / HTML 
function addCustomOutput(title, subtitle, elementOrHtml, isHtmlString = false) {
  addOutput(title, subtitle, "");
  const lastResult = document.querySelector("#output .output-item:last-child .result");
  if (!lastResult) return;

  if (isHtmlString) {
    lastResult.innerHTML = elementOrHtml;
  } else {
    lastResult.appendChild(elementOrHtml);
  }
}

// fungsi untuk menjalankan semua demo pada latihan 2
function runAllDemos() {
  const varRes = demoVariables();
  addOutput(
    "1. Let, Const & Var",
    "Error re-assign const, mutasi properti objek const, dan perbandingan scope var vs let",
    `const PI: ${varRes.PI}
Ubah const error: ${varRes.constError}
Mutasi properti objek const: ${JSON.stringify(varRes.mutatedConstObj)}
var di luar block (bocor): ${varRes.varAfterBlock}
let di dalam block: ${varRes.letInsideBlock}
let di luar block: ${varRes.letOutsideBlock}`
  );

  const arrowRes = demoArrowFunctions();
  addOutput(
    "2. Arrow Functions",
    "Perbandingan fungsi reguler dan berbagai sintaks arrow function",
    `Regular sum: ${arrowRes.regularSum}
Arrow explicit return: ${arrowRes.arrowExplicit}
Arrow implicit return: ${arrowRes.arrowImplicit}
Tanpa parameter: ${arrowRes.noParam}
Satu parameter: ${arrowRes.singleParam}
Return object literal: ${JSON.stringify(arrowRes.returnObject)}`
  );

  const tplRes = demoTemplateLiterals();
  addOutput(
    "3. Template Literals",
    "Interpolasi variabel, ekspresi, dan pembuatan HTML string",
    `Old concat: ${tplRes.oldConcat}
Template literal: ${tplRes.modernTemplate}
Ekspresi: ${tplRes.withExpression}
HTML String:\n${tplRes.htmlString}`
  );
  addCustomOutput(
    "3B. Preview HTML Card (Template Literals)",
    "Hasil render HTML string dari template literals",
    tplRes.htmlString,
    true
  );

  const destRes = demoDestructuringAndOperators();
  addOutput(
    "4. Destructuring & Spread/Rest",
    "Nested destructuring 4 level, rest parameter statistik, merge 3 objects, dan for...of",
    `Nested destructuring: ${destRes.nested4Level}
Rest statistik (min/max/avg): ${JSON.stringify(destRes.statistik)}
Merge 3 objects + override: ${JSON.stringify(destRes.mergedConfig)}
for...of destructuring:\n- ${destRes.forOfDestructuring.join("\n- ")}`
  );

  const classRes = demoClassesAndObjectLiterals();
  addOutput(
    "5. Classes, Inheritance & Object Literals",
    "Product -> DigitalProduct & PhysicalProduct, getter/setter, computed props, default + destructuring",
    `DigitalProduct: ${classRes.digitalInfo}
PhysicalProduct: ${classRes.physicalInfo}
instanceof Product: digital=${classRes.isDigitalInstanceOfProduct}, physical=${classRes.isPhysicalInstanceOfProduct}
Computed property names: ${JSON.stringify(classRes.dynamicObject)}
Default + destructuring (kosong): ${JSON.stringify(classRes.defaultDestructuredEmpty)}
Default + destructuring (parsial): ${JSON.stringify(classRes.defaultDestructuredPartial)}`
  );

  const arrRes = demoArrayMethods();
  addOutput(
    "6. Modern Array Methods",
    "groupBy dengan reduce, rata-rata array of objects, flatten nested array, dan filter-map-reduce",
    `groupBy kategori: ${arrRes.groupedSummary.join(" | ")}
Rata-rata harga produk: ${arrRes.avgProductPrice}
Flatten nested array: ${JSON.stringify(arrRes.flattenedMateri)}
Total pemasukan lunas (filter -> map -> reduce): ${arrRes.totalRevenuePaid}`
  );

  addCustomOutput(
    "7. Promises",
    "Promise dasar, chaining, Promise.all, dan Promise.race",
    demoPromises()
  );

  addCustomOutput(
    "8. Async/Await & Latihan Lanjutan",
    "Multi-endpoint, retry exponential backoff, loading state, error boundary, dan pagination",
    demoAsyncAwait()
  );
}

//panel Interaktif (debounced search & pagination)
let currentPage = 1;

async function loadPaginatedPage(page) {
  const listEl = document.getElementById("paginatedList");
  const indicatorEl = document.getElementById("pageIndicator");
  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  if (!listEl || !indicatorEl || !prevBtn || !nextBtn) return;

  listEl.innerHTML = `<li class="text-gray-400 italic">Memuat halaman ${page}...</li>`;
  const res = await fetchPaginatedProducts(page, 3);
  currentPage = res.page;

  indicatorEl.textContent = `Halaman ${res.page} / ${res.totalPages}`;
  prevBtn.disabled = !res.hasPrev;
  nextBtn.disabled = !res.hasNext;

  listEl.innerHTML = res.data
    .map(
      (item) =>
        `<li class="bg-white px-2 py-1 rounded border border-gray-200 flex justify-between">
          <span>${item.name}</span>
          <span class="font-semibold text-blue-700">${formatRupiah(item.price)}</span>
        </li>`
    )
    .join("");
}

const debouncedSearch = createDebouncedSearch(300);

document.getElementById("searchInput")?.addEventListener("input", (e) => {
  const query = e.target.value;
  const statusEl = document.getElementById("searchStatus");
  const resultsEl = document.getElementById("searchResults");
  if (!statusEl || !resultsEl) return;

  debouncedSearch(
    query,
    (isLoading) => {
      statusEl.textContent = isLoading ? "Mencari secara asinkron..." : "Hasil ditemukan:";
    },
    (items) => {
      if (items.length === 0) {
        resultsEl.innerHTML = `<li class="text-red-500">Produk tidak ditemukan.</li>`;
        return;
      }
      resultsEl.innerHTML = items
        .map(
          (item) =>
            `<li class="bg-white px-2 py-1 rounded border border-gray-200 flex justify-between">
              <span>${item.name} <em class="text-gray-400">(${item.category})</em></span>
              <span class="font-semibold text-blue-700">${formatRupiah(item.price)}</span>
            </li>`
        )
        .join("");
    }
  );
});

document.getElementById("prevPageBtn")?.addEventListener("click", () => {
  if (currentPage > 1) loadPaginatedPage(currentPage - 1);
});

document.getElementById("nextPageBtn")?.addEventListener("click", () => {
  loadPaginatedPage(currentPage + 1);
});

document.getElementById("runBtn")?.addEventListener("click", () => {
  const outputEl = document.getElementById("output");
  if (outputEl) outputEl.innerHTML = "";
  runAllDemos();
});

document.getElementById("clearBtn")?.addEventListener("click", () => {
  const outputEl = document.getElementById("output");
  if (outputEl) outputEl.innerHTML = "";
});

// memuat halaman pertama pagination saat inisialisasi
loadPaginatedPage(1);
