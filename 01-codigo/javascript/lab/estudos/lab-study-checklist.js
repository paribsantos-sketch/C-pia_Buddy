(() => {
 'use strict';
 const shell = document.getElementById('labStudyChecklist');
 if (!shell) return;
 const storage = window.pbSafeStorage;
 const key = 'pombuddy_lab_study_checklist_v1';
 const starter = { id: 'starter', text: 'Revisar anotações', done: false };
 let items = [{...starter}];
 try {
  const data = JSON.parse(storage?.getItem(key) ?? 'null');
  if (Array.isArray(data)) items = data.filter(i => i && typeof i.id === 'string' && typeof i.text === 'string' && i.text.trim())
   .map(i => ({ id: i.id, text: i.text.trim().slice(0, 120), done: i.done === true }));
 } catch {}
 const make = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
 };
 const button = (label, labelFull) => {
  const b = make('button', 'lab-study-checklist-button', label);
  b.type = 'button';
  if (labelFull) b.setAttribute('aria-label', labelFull);
  return b;
 };
 const persist = () => { try { storage?.setItem(key, JSON.stringify(items)); } catch {} };
 const component = make('div', 'lab-study-checklist');
 const list = make('ul', 'lab-study-checklist-list');
 list.setAttribute('aria-label', 'Itens de estudo');
 const empty = make('p', 'lab-study-checklist-empty', 'Nenhum item ainda. Adicione algo para estudar.');
 const status = make('span', 'lab-study-checklist-status');
 status.setAttribute('role', 'status');
 const add = make('form', 'lab-study-checklist-add');
 const input = make('input');
 input.type = 'text';
 input.maxLength = 120;
 input.required = true;
 input.placeholder = 'Nova tarefa';
 input.setAttribute('aria-label', 'Nova tarefa de estudo');
 const submit = button('Adicionar');
 submit.type = 'submit';
 add.append(input, submit);
 component.append(list, empty, add, status);
 const summary = shell.querySelector('summary');
 if (!summary) return;
 shell.replaceChildren(summary, component);

 function editItem(item, row, opener) {
  const form = make('form', 'lab-study-checklist-edit');
  const field = make('input');
  field.type = 'text';
  field.required = true;
  field.maxLength = 120;
  field.value = item.text;
  field.setAttribute('aria-label', 'Editar tarefa: ' + item.text);
  const save = button('Salvar');
  save.type = 'submit';
  const cancel = button('Cancelar');
  const previous = [...row.children];
  row.replaceChildren(form);
  const stop = () => { row.replaceChildren(...previous); opener.focus(); };
  cancel.onclick = stop;
  form.addEventListener('keydown', e => {
   if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); }
  });
  form.addEventListener('submit', e => {
   e.preventDefault();
   const text = field.value.trim();
   if (!text) { field.setCustomValidity('Escreva o nome da tarefa.'); field.reportValidity(); return; }
   item.text = text;
   persist();
   render();
   focusEdit(item.id);
   status.textContent = 'Tarefa atualizada.';
  });
  field.addEventListener('input', () => field.setCustomValidity(''));
  form.append(field, save, cancel);
  field.focus();
  field.select();
 }

 function focusEdit(id) {
  [...list.children].find(row => row.dataset.checklistId === id)?.querySelector('[data-edit]')?.focus();
 }

 function render() {
  const rows = items.map((item, index) => {
   const row = make('li', 'lab-study-checklist-row');
   row.dataset.checklistId = item.id;
   const label = make('label', 'lab-study-checklist-label');
   const check = make('input');
   check.type = 'checkbox';
   check.checked = item.done;
   const text = make('span', '', item.text);
   check.addEventListener('change', () => {
    item.done = check.checked;
    persist();
   });
   label.append(check, text);
   const controls = make('div', 'lab-study-checklist-controls');
   const edit = button('Editar', 'Editar ' + item.text);
   edit.dataset.edit = '';
   edit.onclick = () => editItem(item, row, edit);
   const remove = button('Remover', 'Remover ' + item.text);
   remove.onclick = () => {
    items = items.filter(i => i !== item);
    persist();
    render();
    const neighbor = items[Math.min(index, items.length - 1)];
    if (neighbor) focusEdit(neighbor.id); else input.focus();
    status.textContent = 'Tarefa removida.';
   };
   controls.append(edit, remove);
   row.append(label, controls);
   return row;
  });
  list.replaceChildren(...rows);
  empty.hidden = rows.length > 0;
 }

 add.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) { input.setCustomValidity('Escreva o nome da tarefa.'); input.reportValidity(); return; }
  const id = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
  items.push({ id, text, done: false });
  persist();
  render();
  input.value = '';
  input.focus();
  status.textContent = 'Tarefa adicionada.';
 });
 input.addEventListener('input', () => input.setCustomValidity(''));
 render();
})();
