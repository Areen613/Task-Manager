
const API_BASE = `${window.location.protocol}//${window.location.hostname}:3000/api`;

const $ = (sel) => document.querySelector(sel);
const list = $("#list");
const form = $("#new-task-form");
const titleInput = $("#title");

async function api(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.status === 204 ? null : res.json();
}

function itemTemplate(t) {
  const li = document.createElement("li");
  li.className = `item ${t.done ? "done" : ""}`;
  li.innerHTML = `
    <span class="title">${t.title}</span>
    <button class="icon" data-action="toggle">${t.done ? "↩️" : "✅"}</button>
    <button class="icon" data-action="delete">🗑️</button>
    <div class="small" style="grid-column: 1 / -1;">id: ${t.id} • updated: ${new Date(t.updatedAt).toLocaleString()}</div>
  `;
  li.dataset.id = t.id;
  return li;
}

async function load() {
  const tasks = await api("/tasks");
  list.innerHTML = "";
  tasks.forEach(t => list.appendChild(itemTemplate(t)));
}

list.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const li = btn.closest(".item");
  const id = li.dataset.id;
  const action = btn.dataset.action;
  if (action === "toggle") {
    const isDone = li.classList.contains("done");
    const t = await api(`/tasks/${id}`, { method: "PUT", body: JSON.stringify({ done: !isDone }) });
    li.replaceWith(itemTemplate(t));
  }
  if (action === "delete") {
    await api(`/tasks/${id}`, { method: "DELETE" });
    li.remove();
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  const t = await api("/tasks", { method: "POST", body: JSON.stringify({ title }) });
  list.prepend(itemTemplate(t));
  titleInput.value = "";
  titleInput.focus();
});

load();
