import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

/*
 * Bu ilova asli Claude.ai "artifact" muhiti uchun yozilgan bo'lib, u yerda
 * ma'lumotlarni saqlash uchun window.storage nomli maxsus API mavjud.
 * Oddiy brauzerda ishlatish uchun shu yerda window.storage'ni
 * localStorage asosida qayta yaratib qo'ydik — like'lar, sharhlar,
 * til/mavzu tanlovi va ism xuddi asl ilovadagidek saqlanib qoladi.
 */
window.storage = {
  async get(key, shared = false) {
    const storeKey = shared ? `shared:${key}` : `personal:${key}`;
    const value = localStorage.getItem(storeKey);
    if (value === null) return null;
    return { key, value, shared };
  },
  async set(key, value, shared = false) {
    const storeKey = shared ? `shared:${key}` : `personal:${key}`;
    localStorage.setItem(storeKey, value);
    return { key, value, shared };
  },
  async delete(key, shared = false) {
    const storeKey = shared ? `shared:${key}` : `personal:${key}`;
    const existed = localStorage.getItem(storeKey) !== null;
    localStorage.removeItem(storeKey);
    return { key, deleted: existed, shared };
  },
  async list(prefix = '', shared = false) {
    const tag = shared ? 'shared:' : 'personal:';
    const keys = Object.keys(localStorage)
      .filter((k) => k.startsWith(tag + prefix))
      .map((k) => k.slice(tag.length));
    return { keys, prefix, shared };
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
