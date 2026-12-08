const api = "/api/v1/tasks";
const byId = (id) => document.getElementById(id);
const list = byId("tasks");
const feedback = byId("feedback");
const retry = byId("retry");
const search = byId("search");
const filter = byId("filter");
const editor = byId("editor");
const form = byId("task-form");
const deletion = byId("delete-dialog");
const deleteForm = byId("delete-form");
const priorities = new Map([["low", "Düşük"], ["medium", "Orta"], ["high", "Yüksek"]]);
let tasks = [];
let loaded = false;
let editingId = null;
let deletingId = null;

const request = (method, id, fields) => {
  const options = { method };
  if (fields) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(fields);
  }

  const url = id == null ? api : api + "/" + encodeURIComponent(id);
  return fetch(url, options)
    .catch(() => { throw new Error("Sunucuya bağlanılamadı."); })
    .then((response) => {
      if (response.status === 204) return null;
      return response.json().catch(() => null).then((data) => {
        if (!response.ok || data == null) {
          const detail = data && (data.error || data);
          throw new Error((detail && detail.message) || "İşlem tamamlanamadı.");
        }
        return data;
      });
    });
};

const taskTitle = (task) => task.title || "Başlıksız görev";
const element = (tag, className, content) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
};

const openEditor = (task) => {
  editingId = task ? task.id : null;
  form.reset();
  byId("editor-title").textContent = task ? "Görevi düzenle" : "Yeni görev";
  byId("form-error").textContent = "";
  if (task) {
    form.elements.title.value = task.title || "";
    form.elements.description.value = task.description || "";
    form.elements.priority.value = priorities.has(task.priority) ? task.priority : "medium";
    form.elements.city.value = task.city || "";
  }
  editor.showModal();
};

const openDeletion = (task) => {
  deletingId = task.id;
  byId("delete-message").textContent = '“' + taskTitle(task) + '” silinsin mi?';
  byId("delete-error").textContent = "";
  deletion.showModal();
};

const renderRow = (task) => {
  const row = element("li", task.completed === true ? "row completed" : "row");
  const check = element("input");
  check.type = "checkbox";
  check.checked = task.completed === true;
  check.setAttribute("aria-label", taskTitle(task) + " tamamlandı");
  check.addEventListener("change", () => {
    check.disabled = true;
    request("PATCH", task.id, { completed: check.checked })
      .then(replaceTask)
      .catch((error) => {
        check.checked = task.completed === true;
        feedback.textContent = error.message;
      })
      .finally(() => { check.disabled = false; });
  });

  const content = element("div", "task-content");
  content.append(element("strong", "task-title", taskTitle(task)));
  if (task.description) content.append(element("p", "", task.description));
  if (priorities.has(task.priority) || task.city) {
    const meta = element("div", "task-meta");
    if (priorities.has(task.priority)) {
      meta.append(element("span", "badge " + task.priority, priorities.get(task.priority)));
    }
    if (task.city) meta.append(element("span", "", task.city));
    content.append(meta);
  }

  const actions = element("div", "actions");
  const edit = element("button", "", "Düzenle");
  const remove = element("button", "", "Sil");
  edit.addEventListener("click", () => openEditor(task));
  remove.addEventListener("click", () => openDeletion(task));
  actions.append(edit, remove);
  row.append(check, content, actions);
  return row;
};

const normalize = (value) => String(value || "").toLocaleLowerCase("tr");
const render = () => {
  if (!loaded) return;
  const completedCount = tasks.filter((task) => task.completed === true).length;
  byId("total").textContent = tasks.length;
  byId("open").textContent = tasks.length - completedCount;
  byId("done").textContent = completedCount;
  const query = normalize(search.value.trim());
  const visible = tasks.filter((task) => {
    const status = task.completed === true ? "done" : "open";
    const matchesStatus = filter.value === "all" || filter.value === status;
    return matchesStatus && [task.title, task.description, task.city]
      .some((field) => normalize(field).indexOf(query) !== -1);
  });
  list.textContent = "";
  visible.forEach((task) => list.append(renderRow(task)));
  feedback.textContent = tasks.length === 0 ? "Henüz görev yok. Yeni görev ekleyerek başla." : "";
  if (tasks.length && !visible.length) feedback.textContent = "Aramana uygun görev bulunamadı.";
};

const replaceTask = (saved) => {
  tasks = tasks.map((task) => task.id === saved.id ? saved : task);
  render();
};

const load = () => {
  byId("new-task").disabled = true;
  retry.hidden = true;
  feedback.textContent = "Görevler yükleniyor…";
  request("GET").then((data) => {
    if (!Array.isArray(data)) throw new Error("Görev listesi alınamadı.");
    tasks = data;
    loaded = true;
    byId("new-task").disabled = false;
    render();
  }).catch((error) => {
    feedback.textContent = error.message;
    retry.hidden = false;
  });
};

const submit = (dialog, activeForm, errorId, save) => {
  const buttons = Array.from(activeForm.querySelectorAll("button"));
  const error = byId(errorId);
  error.textContent = "";
  buttons.forEach((button) => { button.disabled = true; });
  dialog.setAttribute("aria-busy", "true");
  save().then(() => dialog.close()).catch((failure) => {
    error.textContent = failure.message;
  }).finally(() => {
    dialog.removeAttribute("aria-busy");
    buttons.forEach((button) => { button.disabled = false; });
  });
};

byId("new-task").addEventListener("click", () => openEditor());
byId("cancel").addEventListener("click", () => editor.close());
byId("cancel-delete").addEventListener("click", () => deletion.close());
retry.addEventListener("click", load);
search.addEventListener("input", render);
filter.addEventListener("change", render);
[editor, deletion].forEach((dialog) => {
  dialog.addEventListener("cancel", (event) => {
    if (dialog.hasAttribute("aria-busy")) event.preventDefault();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const title = fields.get("title").trim();
  if (!title) {
    byId("form-error").textContent = "Bir görev başlığı gir.";
    form.elements.title.focus();
    return;
  }
  const data = {
    title,
    description: fields.get("description").trim(),
    priority: fields.get("priority"),
    city: fields.get("city").trim(),
  };

  const id = editingId;
  submit(editor, form, "form-error", () => {
    if (id !== null) return request("PATCH", id, data).then(replaceTask);
    return request("POST", null, data).then((task) => {
      tasks.push(task);
      search.value = "";
      filter.value = "all";
      render();
    });
  });
});

deleteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = deletingId;
  submit(deletion, deleteForm, "delete-error", () => {
    return request("DELETE", id).then(() => {
      tasks = tasks.filter((task) => task.id !== id);
      render();
    });
  });
});

load();
