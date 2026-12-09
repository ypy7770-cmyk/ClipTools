const SAMPLE = [
  {ext:'mp4', type:'combined', quality:'1080p', size:50, protocol:'https', vcodec:'h264', acodec:'aac'},
  {ext:'webm', type:'combined', quality:'720p', size:30, protocol:'https', vcodec:'vp9', acodec:'opus'},
  {ext:'mp4', type:'video', quality:'1080p', size:40, protocol:'https', vcodec:'h264', acodec:'none'},
  {ext:'m4a', type:'audio', quality:'128kbps', size:5, protocol:'https', vcodec:'none', acodec:'aac'},
  {ext:'mp3', type:'audio', quality:'192kbps', size:7, protocol:'https', vcodec:'none', acodec:'mp3'},
];
document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('list');
  function render() {
    const q = document.getElementById('search').value.toLowerCase();
    const f = document.getElementById('filter').value;
    const sort = document.getElementById('sort').value;
    let data = SAMPLE.filter(x => (f==='all' || x.type===f) && (x.ext.includes(q) || x.quality.includes(q)));
    if (sort === 'quality') data.sort((a,b)=> (b.size-a.size));
    else data.sort((a,b)=> (a.size-b.size));
    list.innerHTML = data.map(x => `<div class="card" style="margin-bottom:8px;">
      <strong>${x.ext.toUpperCase()}</strong> <span class="badge">${x.type}</span>
      <p class="muted">Quality: ${x.quality} · Size: ${x.size}MB · Protocol: ${x.protocol}</p>
      <p class="muted">Video: ${x.vcodec} · Audio: ${x.acodec}</p>
    </div>`).join('');
  }
  document.getElementById('search').addEventListener('input', render);
  document.getElementById('filter').addEventListener('change', render);
  document.getElementById('sort').addEventListener('change', render);
  render();
});
