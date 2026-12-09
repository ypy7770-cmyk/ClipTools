document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('tool-search');
  if (!input) return;
  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.tool-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(q) ? '' : 'none';
    });
  });
});
function showStatus(el, msg, type) {
  if (!el) return;
  el.className = 'status ' + (type || 'info');
  el.textContent = msg;
  el.style.display = 'block';
}
window.showStatus = showStatus;
