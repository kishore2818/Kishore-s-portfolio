/**
 * Animates the browser tab favicon using a 64x64 offscreen canvas
 * with a rotating cyber gradient ring around the KA monogram.
 */
export function startAnimatedFavicon(): void {
  const link = document.getElementById('favicon') as HTMLLinkElement | null;
  if (!link) return;

  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let angle = 0;

  const drawFrame = () => {
    if (document.hidden) return;

    ctx.clearRect(0, 0, 64, 64);

    // Dark cyber background
    ctx.fillStyle = '#0a0e17';
    ctx.beginPath();
    ctx.roundRect(0, 0, 64, 64, 16);
    ctx.fill();

    // Rotating neon gradient ring
    const grad = ctx.createLinearGradient(0, 0, 64, 64);
    grad.addColorStop(0, '#00ffff');
    grad.addColorStop(0.5, '#8b5cf6');
    grad.addColorStop(1, '#ec4899');

    ctx.save();
    ctx.translate(32, 32);
    ctx.rotate(angle);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 23, 0, Math.PI * 1.45);
    ctx.stroke();
    ctx.restore();

    // Subtle pulsing KA monogram
    const pulse = 0.75 + 0.25 * Math.sin(angle * 2);
    ctx.fillStyle = `rgba(0, 255, 255, ${pulse.toFixed(2)})`;
    ctx.font = '900 22px Orbitron, monospace, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KA', 32, 34);

    link.type = 'image/png';
    link.href = canvas.toDataURL('image/png');
    angle = (angle + 0.22) % (Math.PI * 2);
  };

  drawFrame();
  window.setInterval(drawFrame, 100);
}
