document.addEventListener('DOMContentLoaded', () => {
  const file = document.getElementById('file');
  const vid = document.getElementById('vid');
  const canvas = document.getElementById('canvas');
  const out = document.getElementById('out');
  const capture = document.getElementById('capture');
  file.addEventListener('change', () => {
    const f = file.files[0];
    if (!f) return;
    vid.src = URL.createObjectURL(f);
  });
  capture.addEventListener('click', () => {
    if (!vid.videoWidth) { alert('Load a video first'); return; }
    canvas.width = vid.videoWidth;
    canvas.height = vid.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
    const fmt = document.getElementById('fmt').value;
    const q = parseFloat(document.getElementById('quality').value);
    const data = canvas.toDataURL(fmt, q);
    const ext = fmt === 'image/png' ? 'png' : 'jpg';
    out.innerHTML = `<img src="${data}" style="max-width:100%;border-radius:8px;"><br><a class="btn primary" href="${data}" download="thumbnail.${ext}" style="margin-top:8px;">Download</a>`;
  });
});
