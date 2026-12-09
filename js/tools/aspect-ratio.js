const PRESETS = { "16:9":[16,9],"9:16":[9,16],"1:1":[1,1],"4:3":[4,3],"21:9":[21,9] };
document.addEventListener('DOMContentLoaded', () => {
  const preset = document.getElementById('preset');
  const w = document.getElementById('w');
  const h = document.getElementById('h');
  preset.addEventListener('change', () => {
    if (preset.value !== 'custom') {
      const [a,b] = PRESETS[preset.value];
      // scale to width
      const width = parseInt(w.value) || 1920;
      h.value = Math.round(width * b / a);
    }
  });
  document.getElementById('calc').addEventListener('click', () => {
    const W = parseFloat(w.value), H = parseFloat(h.value);
    if (!W || !H) { alert('Invalid'); return; }
    const g = gcd(W,H);
    document.getElementById('result').innerHTML = `
      <p><strong>Ratio:</strong> ${(W/g)}:${(H/g)}</p>
      <p><strong>Decimal:</strong> ${(W/H).toFixed(4)}</p>
    `;
  });
});
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a||1;}
