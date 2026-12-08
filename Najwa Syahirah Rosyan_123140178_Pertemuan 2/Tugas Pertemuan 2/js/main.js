// js/main.js

import { DashboardApp } from "./app/DashboardApp.js";

const app = new DashboardApp();

// Referensi elemen DOM
const taskListEl = document.getElementById("taskList");
const weatherWidgetEl = document.getElementById("weatherWidget");
const quoteWidgetEl = document.getElementById("quoteWidget");
const statusToastEl = document.getElementById("statusToast");

const statEls = {
  totalEl: document.getElementById("statTotal"),
  activeEl: document.getElementById("statActive"),
  completedEl: document.getElementById("statCompleted")
};

// Elemen Modal Edit
const editModalEl = document.getElementById("editModal");
const editFormEl = document.getElementById("editForm");
const editIdEl = document.getElementById("editId");
const editTitleEl = document.getElementById("editTitle");
const editCategoryEl = document.getElementById("editCategory");
const editPriorityEl = document.getElementById("editPriority");
const editDueDateEl = document.getElementById("editDueDate");
const editNotesEl = document.getElementById("editNotes");

// Helper menampilkan notifikasi singkat
const showToast = (message, type = "success") => {
  if (!statusToastEl) return;
  const styles =
    type === "error"
      ? "bg-rose-50 text-rose-700 border border-rose-200"
      : "bg-emerald-50 text-emerald-700 border border-emerald-200";
  statusToastEl.className = `text-xs px-3 py-2 rounded-lg ${styles}`;
  statusToastEl.textContent = message;
  statusToastEl.classList.remove("hidden");
  setTimeout(() => statusToastEl.classList.add("hidden"), 3000);
};

// Render ulang daftar tugas & statistik
const refreshUI = () => {
  app.renderTasks(taskListEl);
  app.renderStats(statEls);
};

// Jam dan salam dinamis real-time
const updateClock = () => {
  const now = new Date();
  const clockEl = document.getElementById("clockDisplay");
  const dateEl = document.getElementById("dateDisplay");
  const greetingEl = document.getElementById("greetingTitle");

  if (clockEl) {
    clockEl.textContent = now.toLocaleTimeString("id-ID", { hour12: false });
  }
  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
  if (greetingEl) {
    const hour = now.getHours();
    const sapaan =
      hour < 11
        ? "Selamat Pagi"
        : hour < 15
          ? "Selamat Siang"
          : hour < 18
            ? "Selamat Sore"
            : "Selamat Malam";
    greetingEl.textContent = `${sapaan}, Najwa!`;
  }
};

// Modal Edit helpers
const openEditModal = ({ id, title, category, priority, dueDate, notes }) => {
  if (!editModalEl) return;
  editIdEl.value = id;
  editTitleEl.value = title;
  editCategoryEl.value = category;
  editPriorityEl.value = priority;
  editDueDateEl.value = dueDate;
  editNotesEl.value = notes;
  editModalEl.classList.add("modal-open");
};

const closeEditModal = () => {
  editModalEl?.classList.remove("modal-open");
};

// Event: Tambah item baru
document.getElementById("taskForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value;
  const category = document.getElementById("taskCategory").value;
  const priority = document.getElementById("taskPriority").value;
  const dueDate = document.getElementById("taskDueDate").value;
  const notes = document.getElementById("taskNotes").value;

  if (!title.trim()) return;
  app.addTask({ title, category, priority, dueDate, notes });
  e.target.reset();
  refreshUI();
  showToast("Agenda baru berhasil ditambahkan dan disimpan ke localStorage.");
});

// Event Delegation: Toggle, Edit, dan Hapus pada daftar tugas
taskListEl?.addEventListener("click", (e) => {
  const actionBtn = e.target.closest("[data-action]");
  if (!actionBtn) return;

  const cardEl = actionBtn.closest("[data-id]");
  const id = cardEl?.dataset.id;
  if (!id) return;

  const action = actionBtn.dataset.action;
  if (action === "toggle") {
    app.toggleTask(id);
    refreshUI();
  } else if (action === "edit") {
    const task = app.findTaskById(id);
    if (task) openEditModal(task);
  } else if (action === "delete") {
    app.deleteTask(id);
    refreshUI();
    showToast("Item berhasil dihapus.");
  }
});

// Event: Simpan perubahan dari Modal Edit
editFormEl?.addEventListener("submit", (e) => {
  e.preventDefault();
  app.updateTask(editIdEl.value, {
    title: editTitleEl.value,
    category: editCategoryEl.value,
    priority: editPriorityEl.value,
    dueDate: editDueDateEl.value,
    notes: editNotesEl.value
  });
  closeEditModal();
  refreshUI();
  showToast("Perubahan berhasil disimpan.");
});

document.getElementById("closeModalBtn")?.addEventListener("click", closeEditModal);
document.getElementById("cancelEditBtn")?.addEventListener("click", closeEditModal);

// Event: Filter pencarian, kategori, dan status
document.getElementById("filterSearch")?.addEventListener("input", (e) => {
  app.setFilters({ search: e.target.value });
  refreshUI();
});

document.getElementById("filterCategory")?.addEventListener("change", (e) => {
  app.setFilters({ category: e.target.value });
  refreshUI();
});

document.getElementById("filterStatus")?.addEventListener("change", (e) => {
  app.setFilters({ status: e.target.value });
  refreshUI();
});

// Event: Hapus seluruh item selesai
document.getElementById("clearCompletedBtn")?.addEventListener("click", () => {
  const removed = app.clearCompleted();
  refreshUI();
  showToast(
    removed > 0 ? `${removed} item selesai telah dihapus.` : "Tidak ada item selesai untuk dihapus."
  );
});

// Event: Impor contoh tugas dari JSONPlaceholder API
document.getElementById("importTodosBtn")?.addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  btn.disabled = true;
  btn.textContent = "Mengimpor...";

  const result = await app.importTodosFromApi();
  btn.disabled = false;
  btn.textContent = "Impor Contoh API";

  if (result.ok) {
    refreshUI();
    showToast(`Berhasil mengimpor ${result.count} tugas dari JSONPlaceholder API.`);
  } else {
    showToast(`Gagal mengimpor dari API: ${result.error}`, "error");
  }
});

// Event: Refresh widget cuaca & kutipan
document.getElementById("refreshWeatherBtn")?.addEventListener("click", () => {
  app.loadWeather(weatherWidgetEl);
});

document.getElementById("refreshQuoteBtn")?.addEventListener("click", () => {
  app.loadQuote(quoteWidgetEl);
});

// Inisialisasi aplikasi saat halaman dimuat
updateClock();
setInterval(updateClock, 1000);
refreshUI();
app.loadWeather(weatherWidgetEl);
app.loadQuote(quoteWidgetEl);
