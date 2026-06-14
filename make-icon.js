const { createCanvas } = require('canvas');
const fs = require('fs');

function drawIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const s = size / 680;

  // Background rounded square
  ctx.fillStyle = '#C8502A';
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, 120 * s);
  ctx.fill();

  // Left page
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(150 * s, 210 * s);
  ctx.quadraticCurveTo(240 * s, 195 * s, 335 * s, 200 * s);
  ctx.lineTo(335 * s, 490 * s);
  ctx.quadraticCurveTo(240 * s, 495 * s, 150 * s, 480 * s);
  ctx.closePath();
  ctx.fill();

  // Right page
  ctx.fillStyle = 'rgba(250,236,231,0.95)';
  ctx.beginPath();
  ctx.moveTo(530 * s, 210 * s);
  ctx.quadraticCurveTo(440 * s, 195 * s, 345 * s, 200 * s);
  ctx.lineTo(345 * s, 490 * s);
  ctx.quadraticCurveTo(440 * s, 495 * s, 530 * s, 480 * s);
  ctx.closePath();
  ctx.fill();

  // Spine
  ctx.strokeStyle = '#C8502A';
  ctx.lineWidth = 5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(340 * s, 196 * s);
  ctx.lineTo(340 * s, 494 * s);
  ctx.stroke();

  // Left page orange bar
  ctx.fillStyle = '#C8502A';
  ctx.beginPath();
  ctx.roundRect(175 * s, 245 * s, 60 * s, 6 * s, 3 * s);
  ctx.fill();

  // Left page lines
  ctx.fillStyle = '#EDE8E4';
  [[175,265,130],[175,278,110],[175,291,125]].forEach(([x,y,w]) => {
    ctx.beginPath();
    ctx.roundRect(x*s, y*s, w*s, 4*s, 2*s);
    ctx.fill();
  });

  // Bullet points
  [[182,332],[182,352],[182,372],[182,392]].forEach(([x,y]) => {
    ctx.fillStyle = '#C8502A';
    ctx.beginPath();
    ctx.arc(x*s, y*s, 4*s, 0, Math.PI*2);
    ctx.fill();
  });

  [[194,329,115],[194,349,100],[194,369,120],[194,389,108]].forEach(([x,y,w]) => {
    ctx.fillStyle = '#EDE8E4';
    ctx.beginPath();
    ctx.roundRect(x*s, y*s, w*s, 4*s, 2*s);
    ctx.fill();
  });

  // Gold accent
  ctx.fillStyle = '#C9A84C';
  ctx.beginPath();
  ctx.roundRect(175*s, 435*s, 40*s, 6*s, 3*s);
  ctx.fill();

  // Right page heading
  ctx.fillStyle = 'rgba(200,80,42,0.7)';
  ctx.beginPath();
  ctx.roundRect(358*s, 245*s, 80*s, 6*s, 3*s);
  ctx.fill();

  // Right page lines
  ctx.fillStyle = '#DDD5CC';
  [[358,265,140],[358,278,120],[358,291,135]].forEach(([x,y,w]) => {
    ctx.beginPath();
    ctx.roundRect(x*s, y*s, w*s, 4*s, 2*s);
    ctx.fill();
  });

  // Right cards
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.roundRect(358*s, 328*s, 68*s, 68*s, 12*s);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(436*s, 328*s, 68*s, 68*s, 12*s);
  ctx.fill();

  // Star
  ctx.fillStyle = '#C9A84C';
  const cx = 470*s, cy = 353*s, r = 14*s;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  // Binding dots
  ctx.fillStyle = '#C8502A';
  [212, 232, 252].forEach(y => {
    ctx.beginPath();
    ctx.arc(340*s, y*s, 5*s, 0, Math.PI*2);
    ctx.fill();
  });

  // RM text
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = `700 ${28*s}px serif`;
  ctx.textAlign = 'center';
  ctx.fillText('RM', 340*s, 548*s);

  return canvas;
}

// Generate all sizes
const sizes = [1024, 512, 192, 48];
sizes.forEach(size => {
  const canvas = drawIcon(size);
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(`icon-${size}.png`, buffer);
  console.log(`Created icon-${size}.png`);
});

// Copy main icon
const main = drawIcon(1024);
fs.writeFileSync('assets/icon.png', main.toBuffer('image/png'));
fs.writeFileSync('assets/adaptive-icon.png', main.toBuffer('image/png'));
fs.writeFileSync('assets/splash-icon.png', main.toBuffer('image/png'));
console.log('All icons saved to assets folder!');