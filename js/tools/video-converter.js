document.addEventListener('DOMContentLoaded', () => {
  const status = document.getElementById('status');
  function show(m,t){ status.className='status '+(t||'info'); status.textContent=m; status.style.display='block'; }
  document.getElementById('convert').addEventListener('click', async () => {
    const f = document.getElementById('file').files[0];
    if (!f) { show('Select a file','error'); return; }
    show('FFmpeg.wasm not bundled; conversion unavailable in this build. Use a local FFmpeg or server-side converter.','warning');
    document.getElementById('out').innerHTML = `<p class="muted">Fallback: download the original file <a href="${URL.createObjectURL(f)}" download="${f.name}">here</a>.</p>`;
  });
});
