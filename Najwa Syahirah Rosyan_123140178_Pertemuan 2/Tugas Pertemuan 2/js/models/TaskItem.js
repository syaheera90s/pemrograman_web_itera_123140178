// js/models/TaskItem.js

export class TaskItem {
  constructor({
    id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title = "",
    category = "Tugas Kuliah",
    priority = "Sedang",
    dueDate = "",
    notes = "",
    completed = false,
    createdAt = new Date().toISOString()
  } = {}) {
    this.id = String(id);
    this.title = title.trim();
    this.category = category;
    this.priority = priority;
    this.dueDate = dueDate;
    this.notes = notes.trim();
    this.completed = Boolean(completed);
    this.createdAt = createdAt;
  }

  toggleCompleted() {
    return new TaskItem({ ...this, completed: !this.completed });
  }

  update({ title, category, priority, dueDate, notes }) {
    return new TaskItem({
      ...this,
      title: title !== undefined ? title : this.title,
      category: category !== undefined ? category : this.category,
      priority: priority !== undefined ? priority : this.priority,
      dueDate: dueDate !== undefined ? dueDate : this.dueDate,
      notes: notes !== undefined ? notes : this.notes
    });
  }
}
