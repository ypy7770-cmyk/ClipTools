document.addEventListener('DOMContentLoaded', () => {
  const analyze = document.getElementById('analyze');
  const urlInput = document.getElementById('url');
  const result = document.getElementById('result');
  const status = document.getElementById('status');
  analyze.addEventListener('click', async () => {
    const url = urlInput.value.trim();
    if (!url) { showStatus(status,'Please enter a video URL.','error'); return; }
    showStatus(status,'Analyzing...','info');
    result.innerHTML = '';
    try {
      const info = await apiGet('/api/info', {url});
      const formats = await apiGet('/api/formats', {url});
      const title = info.title || (info.raw && info.raw.title) || 'Untitled';
      const thumb = info.thumbnail || '';
      const channel = info.channel || '';
      const duration = info.duration || '';
      let html = `<div class="card">
        ${thumb ? `<img src="${thumb}" style="max-width:100%;border-radius:8px;margin-bottom:8px;">` : ''}
        <h3>${title}</h3>
        ${channel ? `<p class="muted">Channel: ${channel}</p>` : ''}
        ${duration ? `<p class="muted">Duration: ${duration}s</p>` : ''}
      </div>`;
      const fmts = (formats.formats || []);
      if (fmts.length) {
        html += `<h3 style="margin-top:12px;">Formats</h3>`;
        fmts.forEach(f => {
          const size = f.filesize ? (f.filesize/1024/1024).toFixed(2)+' MB' : 'unknown';
          html += `<div class="card" style="margin-bottom:8px;">
            <strong>${(f.ext||'').toUpperCase()}</strong> <span class="badge">${f.type||''}</span>
            <p class="muted">Quality: ${f.quality||'n/a'} · Size: ${size}</p>
            ${f.url ? `<a class="btn primary" href="${f.url}" target="_blank" rel="noopener">Download</a>` : ''}
          </div>`;
        });
      } else {
        html += `<p class="muted">No formats returned. The video may be restricted or unavailable.</p>`;
      }
      result.innerHTML = html;
      showStatus(status,'Analysis complete.','success');
    } catch (e) {
      showStatus(status, e.message, 'error');
      result.innerHTML = `<div class="card"><p class="muted">The video downloader requires a working backend API. If the service is unavailable, please try again later or use the other tools that work entirely in your browser.</p></div>`;
    }
  });
});
