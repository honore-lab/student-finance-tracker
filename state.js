import { load, save } from './storage.js';

export let data = load();

export function generateId() {
  return 'rec_' + Math.random().toString(36).slice(2,9);
}

export function addRecord(rec) {
  rec.id = generateId();
  rec.createdAt = new Date().toISOString();
  rec.updatedAt = rec.createdAt;
  data.push(rec);
  save(data);
}

export function updateRecord(id, updates) {
  const r = data.find(x => x.id === id);
  if (!r) return false;
  Object.assign(r, updates);
  r.updatedAt = new Date().toISOString();
  save(data);
  return true;
}

export function deleteRecord(id) {
  data = data.filter(x => x.id !== id);
  save(data);
}
