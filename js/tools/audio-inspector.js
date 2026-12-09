document.addEventListener('DOMContentLoaded', () => {
  const file = document.getElementById('file');
  const player = document.getElementById('player');
  const info = document.getElementById('info');
  file.addEventListener('change', () => {
    const f = file.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    player.innerHTML = `<audio src="${url}" controls style="width:100%;"></audio>`;
    const a = player.querySelector('audio');
    a.addEventListener('loadedmetadata', () => {
      info.style.display = 'block';
      info.innerHTML = `
        <p><strong>Name:</strong> ${f.name}</p>
        <p><strong>Size:</strong> ${(f.size/1024/1024).toFixed(2)} MB</p>
        <p><strong>Type:</strong> ${f.type || 'unknown'}</p>
        <p><strong>Duration:</strong> ${isFinite(a.duration) ? a.duration.toFixed(2) + ' s' : 'unknown'}</p>
      `;
    });
    a.addEventListener('error', () => {
      info.style.display = 'block';
      info.innerHTML = `<p class="status error">Unsupported or unreadable audio file.</p>`;
    });
  });
});
