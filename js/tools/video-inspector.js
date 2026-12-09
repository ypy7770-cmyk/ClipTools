document.addEventListener('DOMContentLoaded', () => {
  const file = document.getElementById('file');
  const preview = document.getElementById('preview');
  const info = document.getElementById('info');
  file.addEventListener('change', () => {
    const f = file.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    preview.innerHTML = `<video src="${url}" controls style="max-width:100%;border-radius:8px;"></video>`;
    const v = preview.querySelector('video');
    v.addEventListener('loadedmetadata', () => {
      const ratio = (v.videoWidth / v.videoHeight).toFixed(3);
      info.style.display = 'block';
      info.innerHTML = `
        <p><strong>Name:</strong> ${f.name}</p>
        <p><strong>Size:</strong> ${(f.size/1024/1024).toFixed(2)} MB</p>
        <p><strong>Type:</strong> ${f.type}</p>
        <p><strong>Duration:</strong> ${v.duration.toFixed(2)} s</p>
        <p><strong>Resolution:</strong> ${v.videoWidth} x ${v.videoHeight}</p>
        <p><strong>Aspect Ratio:</strong> ${ratio}</p>
      `;
    });
  });
});
