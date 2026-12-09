window.CLIPTOOLS_API_BASE = (localStorage.getItem('cliptools-api-base') || 'https://ytdlp-pro.vercel.app');

async function apiGet(path, params) {
  const base = window.CLIPTOOLS_API_BASE.replace(/\/$/, '');
  const qs = params ? '?' + new URLSearchParams(params).toString() : '';
  const url = base + path + qs;
  let res;
  try {
    res = await fetch(url);
  } catch (e) {
    throw new Error('Network error: could not reach the API. Please check your connection or try again later.');
  }
  if (!res.ok) {
    if (res.status === 404) throw new Error('The requested resource was not found on the server.');
    if (res.status === 429) throw new Error('Too many requests. Please wait a moment and try again.');
    if (res.status >= 500) throw new Error('The API server encountered an error. Please try again later.');
    throw new Error('HTTP ' + res.status + ' — the request failed.');
  }
  try {
    return await res.json();
  } catch (e) {
    throw new Error('The server returned an invalid response. Please try again later.');
  }
}

function setApiBase(url) {
  window.CLIPTOOLS_API_BASE = url;
  localStorage.setItem('cliptools-api-base', url);
}
window.apiGet = apiGet;
window.setApiBase = setApiBase;
