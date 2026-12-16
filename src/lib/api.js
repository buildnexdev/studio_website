const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function registerStudio(payload) {
  const url = `${API_BASE}/api/public/companies/register-studio`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `Request failed (${res.status})`);
  }
  return json;
}
