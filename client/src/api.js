// All communication with the Express backend lives here.
const BASE = (import.meta.env.VITE_API_URL || '') + '/api/students';

async function request(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed.');
  return data;
}

export const getStudents = (search = '') =>
  request(`${BASE}?search=${encodeURIComponent(search)}`);

export const createStudent = (student) =>
  request(BASE, { method: 'POST', body: JSON.stringify(student) });

export const updateStudent = (id, student) =>
  request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(student) });

export const deleteStudent = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
