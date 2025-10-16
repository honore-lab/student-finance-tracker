import { data } from './state.js';
import { highlight } from './search.js';
import { safeCompile } from './search.js';

export function renderTable(re, caseInsensitive=true) {
  const tbody = document.querySelector('#recordsTable tbody');
  tbody.innerHTML = '';
  const pattern = re;
  data.slice().forEach(rec => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${rec.date}</td>
      <td>${pattern ? highlight(rec.description, pattern) : rec.description}</td>
      <td>${rec.amount}</td>
      <td>${rec.category}</td>
      <td>
        <button class="edit" data-id="${rec.id}">Edit</button>
        <button class="delete" data-id="${rec.id}">Delete</button>
      </td>`;
    tbody.appendChild(tr);
  });
}
