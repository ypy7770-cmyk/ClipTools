document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('calc').addEventListener('click', () => {
    const vb = parseFloat(document.getElementById('vb').value) * 1000;
    const ab = parseFloat(document.getElementById('ab').value) * 1000;
    const dur = parseFloat(document.getElementById('dur').value);
    if (isNaN(vb) || isNaN(ab) || isNaN(dur)) { alert('Invalid input'); return; }
    const bytes = (vb + ab) * dur / 8;
    const mb = bytes / (1024*1024);
    const gb = bytes / (1024*1024*1024);
    document.getElementById('result').innerHTML = `
      <p><strong>Bytes:</strong> ${Math.round(bytes).toLocaleString()}</p>
      <p><strong>MB:</strong> ${mb.toFixed(2)}</p>
      <p><strong>GB:</strong> ${gb.toFixed(3)}</p>
    `;
  });
});
