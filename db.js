/* ================================================================
   FLORES AGREGADOS — db.js v6
   Firebase ya enlazado — conecta automático en cualquier dispositivo
================================================================ */

const FIREBASE_URL = 'https://dbfloresagregados-default-rtdb.firebaseio.com';

const DB_STATUS = { online: false };

// ── REST helpers ─────────────────────────────────────────────────
const fbUrl = (table, id='') =>
  `${FIREBASE_URL}/${table}${id ? '/'+id : ''}.json`;

async function fbGet(table) {
  const res = await fetch(fbUrl(table));
  if (!res.ok) throw new Error('GET ' + res.status);
  const data = await res.json();
  if (!data) return [];
  return Object.values(data).filter(Boolean);
}

async function fbPut(table, record) {
  if (!record || record.id == null) return;
  const res = await fetch(fbUrl(table, record.id), {
    method: 'PUT',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(record),
  });
  if (!res.ok) throw new Error('PUT ' + res.status);
}

async function fbDel(table, id) {
  const res = await fetch(fbUrl(table, id), {method:'DELETE'});
  if (!res.ok) throw new Error('DEL ' + res.status);
}

// ── API pública ──────────────────────────────────────────────────
const DB = {

  async init() {
    try {
      const res = await fetch(fbUrl('config', 'settings'));
      DB_STATUS.online = res.ok || res.status === 404; // 404 = vacío pero accesible
      return DB_STATUS.online;
    } catch(e) {
      DB_STATUS.online = false;
      return false;
    }
  },

  // Todas estas funciones lanzan error si falla la conexión,
  // para que la app sepa que el cambio sigue pendiente.
  async fetchTable(table) { return fbGet(table); },

  async fetchConfig() {
    const res = await fetch(fbUrl('config','settings'));
    if (!res.ok) throw new Error('GET config ' + res.status);
    return (await res.json()) || null;
  },

  put(table, record) { return fbPut(table, record); },

  remove(table, id)  { return fbDel(table, id); },

  // Reemplaza toda una tabla (para importar o la primera subida)
  async replaceTable(table, records) {
    const obj = {};
    (records || []).forEach(r => { if (r && r.id != null) obj[r.id] = r; });
    const res = await fetch(fbUrl(table), {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(obj),
    });
    if (!res.ok) throw new Error('PUT ' + table + ' ' + res.status);
  },
};
