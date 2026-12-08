// js/app/DashboardApp.js

import { TaskItem } from "../models/TaskItem.js";
import {
  fetchIteraWeather,
  fetchDailyQuote,
  fetchSampleTodos
} from "../services/apiService.js";

const STORAGE_KEY = "paw_p2_dashboard_tasks_123140178";

const PRIORITY_BADGE = {
  Tinggi: "bg-rose-100 text-rose-700 border-rose-200",
  Sedang: "bg-amber-100 text-amber-700 border-amber-200",
  Rendah: "bg-emerald-100 text-emerald-700 border-emerald-200"
};

const CATEGORY_BADGE = {
  "Tugas Kuliah": "bg-blue-100 text-blue-700",
  "Jadwal Kuliah": "bg-indigo-100 text-indigo-700",
  Catatan: "bg-purple-100 text-purple-700",
  Organisasi: "bg-teal-100 text-teal-700"
};

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export class DashboardApp {
  constructor() {
    this.tasks = this.loadFromStorage();
    this.filters = {
      search: "",
      category: "Semua",
      status: "Semua"
    };
  }

  //  data dari localStorage; jika belum ada, isi contoh awal mahasiswa
  loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = [
          new TaskItem({
            title: "Kumpulkan Tugas Praktikum PAW Pertemuan 2",
            category: "Tugas Kuliah",
            priority: "Tinggi",
            dueDate: new Date().toISOString().slice(0, 10),
            notes: "Push ke GitHub pemrograman_web_itera_123140178"
          }),
          new TaskItem({
            title: "Kuliah Pengembangan Aplikasi Web",
            category: "Jadwal Kuliah",
            priority: "Sedang",
            notes: "Materi lanjutan: React Basics (Pertemuan 3)"
          })
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return parsed.map((item) => new TaskItem(item));
    } catch {
      return [];
    }
  }

  saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
  }

  // menambahkan item baru secara immutable menggunakan spread operator
  addTask({ title, category, priority, dueDate, notes }) {
    const newItem = new TaskItem({ title, category, priority, dueDate, notes });
    this.tasks = [newItem, ...this.tasks];
    this.saveToStorage();
    return newItem;
  }

  // edit item berdasarkan id
  updateTask(id, { title, category, priority, dueDate, notes }) {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? task.update({ title, category, priority, dueDate, notes }) : task
    );
    this.saveToStorage();
  }

  // Toggle status selesai/aktif
  toggleTask(id) {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? task.toggleCompleted() : task
    );
    this.saveToStorage();
  }

  // menghapus satu item
  deleteTask(id) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveToStorage();
  }

  // menghapus seluruh item yang sudah selesai
  clearCompleted() {
    const beforeCount = this.tasks.length;
    this.tasks = this.tasks.filter((task) => !task.completed);
    this.saveToStorage();
    return beforeCount - this.tasks.length;
  }

  setFilters(newFilters) {
    this.filters = { ...this.filters, ...newFilters };
  }

  getFilteredTasks() {
    const keyword = this.filters.search.trim().toLowerCase();
    return this.tasks.filter(({ title, notes, category, completed }) => {
      const matchSearch =
        !keyword ||
        title.toLowerCase().includes(keyword) ||
        notes.toLowerCase().includes(keyword);
      const matchCategory =
        this.filters.category === "Semua" || category === this.filters.category;
      const matchStatus =
        this.filters.status === "Semua" ||
        (this.filters.status === "Selesai" ? completed : !completed);
      return matchSearch && matchCategory && matchStatus;
    });
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((t) => t.completed).length;
    const active = total - completed;
    return { total, active, completed };
  }

  findTaskById(id) {
    return this.tasks.find((task) => task.id === id) || null;
  }

  // Render daftar tugas menggunakan template literals
  renderTasks(containerEl) {
    if (!containerEl) return;
    const items = this.getFilteredTasks();

    if (items.length === 0) {
      containerEl.innerHTML = `
        <div class="text-center py-10 text-slate-400 border border-dashed border-slate-300 rounded-xl">
          <p class="text-sm font-medium">Belum ada agenda atau catatan yang sesuai filter.</p>
          <p class="text-xs mt-1">Tambahkan item baru di atas atau impor contoh dari API.</p>
        </div>
      `;
      return;
    }

    containerEl.innerHTML = items
      .map(({ id, title, category, priority, dueDate, notes, completed }) => {
        const prioClass = PRIORITY_BADGE[priority] || PRIORITY_BADGE.Sedang;
        const catClass = CATEGORY_BADGE[category] || "bg-slate-100 text-slate-700";

        return `
          <article
            data-id="${escapeHtml(id)}"
            class="task-card ${completed ? "task-completed bg-slate-50" : "bg-white"} border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div class="flex items-start gap-3 flex-1">
              <input
                type="checkbox"
                data-action="toggle"
                ${completed ? "checked" : ""}
                aria-label="Tandai selesai"
                class="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <div class="space-y-1 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="task-title font-semibold text-slate-800 text-sm md:text-base">
                    ${escapeHtml(title)}
                  </h3>
                  <span class="text-[11px] font-medium px-2 py-0.5 rounded-full ${catClass}">
                    ${escapeHtml(category)}
                  </span>
                  <span class="text-[11px] font-medium px-2 py-0.5 rounded-full border ${prioClass}">
                    ${escapeHtml(priority)}
                  </span>
                </div>
                ${notes
            ? `<p class="text-xs text-slate-600">${escapeHtml(notes)}</p>`
            : ""
          }
                ${dueDate
            ? `<p class="text-[11px] text-slate-400">Tenggat: ${escapeHtml(dueDate)}</p>`
            : ""
          }
              </div>
            </div>

            <div class="flex items-center gap-2 self-end sm:self-center">
              <button
                data-action="edit"
                class="px-3 py-1 text-xs font-medium rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                Edit
              </button>
              <button
                data-action="delete"
                class="px-3 py-1 text-xs font-medium rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition"
              >
                Hapus
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render statistik ringkas
  renderStats({ totalEl, activeEl, completedEl }) {
    const { total, active, completed } = this.getStats();
    if (totalEl) totalEl.textContent = total;
    if (activeEl) activeEl.textContent = active;
    if (completedEl) completedEl.textContent = completed;
  }

  // Operasi Asinkron
  async loadWeather(widgetEl) {
    if (!widgetEl) return;
    widgetEl.innerHTML = `<p class="text-xs text-slate-400 italic">Mengambil data Open-Meteo...</p>`;
    const weather = await fetchIteraWeather();

    if (!weather.ok) {
      widgetEl.innerHTML = `<p class="text-xs text-rose-600">Gagal memuat cuaca: ${escapeHtml(
        weather.error
      )}</p>`;
      return;
    }

    widgetEl.innerHTML = `
      <div class="flex items-center justify-between">
        <div>
          <p class="text-2xl font-bold text-blue-700">${weather.temperature}°C</p>
          <p class="text-xs text-slate-600 mt-0.5">${escapeHtml(weather.condition)} · ITERA Lampung Selatan</p>
        </div>
        <div class="text-right text-xs text-slate-500">
          <p>Angin: <strong>${weather.windspeed} km/jam</strong></p>
          <p class="text-[11px] text-slate-400 mt-0.5">Update: ${escapeHtml(weather.time)}</p>
        </div>
      </div>
    `;
  }

  // Operasi Asinkron
  async loadQuote(widgetEl) {
    if (!widgetEl) return;
    widgetEl.innerHTML = `<p class="text-xs text-slate-400 italic">Mengambil kutipan inspiratif...</p>`;
    const { quote, author } = await fetchDailyQuote();

    widgetEl.innerHTML = `
      <blockquote class="italic text-slate-700 text-sm leading-relaxed">
        "${escapeHtml(quote)}"
      </blockquote>
      <p class="text-xs font-semibold text-indigo-600 mt-2 text-right">— ${escapeHtml(author)}</p>
    `;
  }

  async importTodosFromApi() {
    const { ok, todos, error } = await fetchSampleTodos();
    if (!ok) {
      return { ok: false, count: 0, error };
    }

    const imported = todos.map(
      ({ title, completed }) =>
        new TaskItem({
          title: title.charAt(0).toUpperCase() + title.slice(1),
          category: "Tugas Kuliah",
          priority: completed ? "Rendah" : "Sedang",
          notes: "Diimpor dari JSONPlaceholder API",
          completed
        })
    );

    this.tasks = [...imported, ...this.tasks];
    this.saveToStorage();
    return { ok: true, count: imported.length };
  }
}
