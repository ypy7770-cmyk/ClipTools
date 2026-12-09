window.CLIPTOOLS_API_BASE = (localStorage.getItem('cliptools-api-base') || 'https://ytdlp-pro.vercel.app');

async function apiGet(path, params) {
  const base = window.CLIPTOOLS_API_BASE.replace(/\/$/, '');
  const qs = params ? '?' + new URLSearchParams(params).toString() : '';
  const res = await fetch(base + path + qs);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

function setApiBase(url) {
  window.CLIPTOOLS_API_BASE = url;
  localStorage.setItem('cliptools-api-base', url);
}
window.apiGet = apiGet;
window.setApiBase = setApiBase;
