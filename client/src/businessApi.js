const base = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/,'');
export const session = {
  get: () => { try { return localStorage.getItem('sernite_token'); } catch { return null; } },
  set: token => { try { localStorage.setItem('sernite_token', token); } catch { /* storage blocked */ } },
  clear: () => { try { localStorage.removeItem('sernite_token'); } catch { /* storage blocked */ } },
};
export async function request(path, options = {}) {
  const token = session.get();
  const response = await fetch(base + path, {...options, headers:{'Content-Type':'application/json', ...(token && {Authorization:'Bearer '+token}), ...options.headers}});
  const body = await response.json().catch(()=>({}));
  if (response.status === 401 && token) {
    session.clear();
    window.dispatchEvent(new Event('session-expired'));
  }
  if (!response.ok) throw new Error(body.message || 'Request failed. Please try again.');
  return body.data ?? body;
}
export const submit = (path, data) => request(path, {method:'POST',body:JSON.stringify(data)});
