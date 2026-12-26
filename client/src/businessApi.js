const base = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/,'');
export async function request(path, options = {}) {
  const response = await fetch(base + path, {...options, headers:{'Content-Type':'application/json', ...options.headers}});
  const body = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(body.message || 'Request failed. Please try again.');
  return body.data ?? body;
}
export const submit = (path, data) => request(path, {method:'POST',body:JSON.stringify(data)});
