// eslint-disable-next-line @typescript-eslint/no-var-requires
const { createCanvas } = require('canvas') as any;
import * as fs from 'fs';
import * as path from 'path';

const W = 1920;
const H = 1080;
const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');

function hexAlpha(color: string, alpha: number): string {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function radialGlow(cx: number, cy: number, r: number, color: string, alpha: number) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, hexAlpha(color, alpha));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function roundRect(x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ── BACKGROUND ──────────────────────────────────────────────────────────────
const bgGrad = ctx.createLinearGradient(0, 0, W, H);
bgGrad.addColorStop(0,   '#010a1a');
bgGrad.addColorStop(0.4, '#020d22');
bgGrad.addColorStop(0.7, '#030f28');
bgGrad.addColorStop(1,   '#010812');
ctx.fillStyle = bgGrad;
ctx.fillRect(0, 0, W, H);

radialGlow(300,  200,  550, '#1a56ff', 0.12);
radialGlow(1650, 900,  480, '#0038ff', 0.09);
radialGlow(960,  540,  720, '#003080', 0.07);
radialGlow(180,  900,  380, '#00d4ff', 0.06);
radialGlow(1780, 140,  320, '#00d4ff', 0.06);

// ── GRID ────────────────────────────────────────────────────────────────────
ctx.save();
ctx.strokeStyle = 'rgba(26,86,255,0.06)';
ctx.lineWidth = 1;
for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
ctx.restore();

// ── PARTICLES ───────────────────────────────────────────────────────────────
for (let i = 0; i < 130; i++) {
  const px = Math.random() * W;
  const py = Math.random() * H;
  const pr = Math.random() * 2.2 + 0.4;
  const pa = Math.random() * 0.5 + 0.1;
  ctx.beginPath();
  ctx.arc(px, py, pr, 0, Math.PI * 2);
  ctx.fillStyle = Math.random() > 0.4 ? `rgba(26,86,255,${pa})` : `rgba(0,212,255,${pa})`;
  ctx.fill();
}

// ── LIGHT STREAKS ───────────────────────────────────────────────────────────
[[175, 0.06], [540, 0.04], [895, 0.07], [1020, 0.03]].forEach(([y, a]) => {
  const sg = ctx.createLinearGradient(0, 0, W, 0);
  sg.addColorStop(0,   'rgba(0,0,0,0)');
  sg.addColorStop(0.3, `rgba(26,86,255,${a})`);
  sg.addColorStop(0.7, `rgba(0,212,255,${a})`);
  sg.addColorStop(1,   'rgba(0,0,0,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, (y as number) - 1, W, 2);
});

// ── LOGO ────────────────────────────────────────────────────────────────────
ctx.save();
ctx.translate(82, 54);
ctx.rotate(Math.PI / 4);
ctx.shadowColor = '#1a56ff';
ctx.shadowBlur = 16;
ctx.strokeStyle = 'rgba(26,86,255,0.95)';
ctx.lineWidth = 2;
ctx.strokeRect(-14, -14, 28, 28);
ctx.fillStyle = '#1a56ff';
ctx.fillRect(-8, -8, 16, 16);
ctx.restore();

ctx.save();
ctx.font = 'bold 22px Arial';
ctx.fillStyle = '#ffffff';
ctx.fillText('AEROX', 108, 48);
ctx.font = '10px Courier New';
ctx.fillStyle = '#00d4ff';
ctx.fillText('INFRA', 110, 65);
ctx.restore();

// ── SECTION TAG ─────────────────────────────────────────────────────────────
const tagLabel = '  INDUSTRIAL SHOWCASE  ';
ctx.font = '11px Courier New';
const tagW = ctx.measureText(tagLabel).width + 24;
const tagX = (W - tagW) / 2;
const tagY = 108;
ctx.save();
roundRect(tagX, tagY, tagW, 28, 3);
ctx.fillStyle = 'rgba(0,212,255,0.07)';
ctx.fill();
ctx.strokeStyle = 'rgba(0,212,255,0.35)';
ctx.lineWidth = 1;
ctx.stroke();
ctx.fillStyle = '#00d4ff';
ctx.textAlign = 'center';
ctx.fillText(tagLabel, tagX + tagW / 2, tagY + 18);
ctx.restore();

// ── HEADING ─────────────────────────────────────────────────────────────────
ctx.save();
ctx.textAlign = 'center';
ctx.font = 'bold 74px Arial';
ctx.fillStyle = '#ffffff';
ctx.shadowColor = 'rgba(255,255,255,0.12)';
ctx.shadowBlur = 22;
ctx.fillText('Industries we', W / 2, 232);

const hg = ctx.createLinearGradient(W / 2 - 340, 0, W / 2 + 340, 0);
hg.addColorStop(0,   '#4d7fff');
hg.addColorStop(0.5, '#1a56ff');
hg.addColorStop(1,   '#00d4ff');
ctx.fillStyle = hg;
ctx.shadowColor = '#1a56ff';
ctx.shadowBlur = 32;
ctx.fillText('proudly serve', W / 2, 322);
ctx.restore();

// underline glow
const ulg = ctx.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0);
ulg.addColorStop(0,   'rgba(0,0,0,0)');
ulg.addColorStop(0.2, 'rgba(26,86,255,0.9)');
ulg.addColorStop(0.5, 'rgba(0,212,255,1)');
ulg.addColorStop(0.8, 'rgba(26,86,255,0.9)');
ulg.addColorStop(1,   'rgba(0,0,0,0)');
ctx.save();
ctx.shadowColor = '#00d4ff';
ctx.shadowBlur = 20;
ctx.fillStyle = ulg;
ctx.fillRect(W / 2 - 300, 334, 600, 2);
ctx.restore();

// subtitle
ctx.save();
ctx.textAlign = 'center';
ctx.font = '18px Arial';
ctx.fillStyle = 'rgba(136,153,170,0.85)';
ctx.fillText("Precision lifting solutions across India's most demanding industrial sectors", W / 2, 374);
ctx.restore();

// ── CARDS ────────────────────────────────────────────────────────────────────
interface CardDef {
  title: string; subtitle: string; tag: string;
  color: string; accent: string; icon: string;
  lines: string[]; bgTop: string; bgBot: string; stat: string;
}

const CARDS: CardDef[] = [
  { title: 'Energy', subtitle: 'Oil & Gas', tag: 'HEAVY LIFT', color: '#1a56ff', accent: '#4d7fff',
    icon: '🛢️', lines: ['Refinery Construction', 'Pipeline Installation', 'Offshore Lifting', '500T Crane Capacity'],
    bgTop: '#0a1535', bgBot: '#060d28', stat: '80+ Projects Completed' },
  { title: 'Aviation', subtitle: 'Airports', tag: 'AERIAL ACCESS', color: '#00d4ff', accent: '#33e0ff',
    icon: '✈️', lines: ['Runway Maintenance', 'Terminal Construction', 'Boom Lift Operations', '60m Working Height'],
    bgTop: '#071520', bgBot: '#040e18', stat: '40+ Projects Completed' },
  { title: 'Industrial', subtitle: 'Solutions', tag: 'PLATFORM', color: '#1a56ff', accent: '#7aa3ff',
    icon: '🏭', lines: ['Scissor Lift Fleet', 'Warehouse Operations', 'Plant Installation', '1000kg Capacity'],
    bgTop: '#0a1535', bgBot: '#060d28', stat: '90+ Projects Completed' },
  { title: 'Construction', subtitle: 'Infrastructure', tag: 'CRANE OPS', color: '#00d4ff', accent: '#00b8e0',
    icon: '🏗️', lines: ['Truck Mounted Cranes', 'High-Rise Projects', 'Bridge Construction', '200T Capacity'],
    bgTop: '#071520', bgBot: '#040e18', stat: '150+ Projects Completed' },
];

const cardW = 388;
const cardH = 582;
const cardGap = 28;
const totalW = CARDS.length * cardW + (CARDS.length - 1) * cardGap;
const startX = (W - totalW) / 2;
const cardY = 418;
const cardR = 18;

CARDS.forEach((card, i) => {
  const cx = startX + i * (cardW + cardGap);
  const cy = cardY;

  // outer glow
  ctx.save();
  ctx.shadowColor = card.color;
  ctx.shadowBlur = 45;
  roundRect(cx, cy, cardW, cardH, cardR);
  ctx.strokeStyle = hexAlpha(card.color, 0.5);
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // card bg
  ctx.save();
  const cbg = ctx.createLinearGradient(cx, cy, cx, cy + cardH);
  cbg.addColorStop(0, card.bgTop);
  cbg.addColorStop(1, card.bgBot);
  roundRect(cx, cy, cardW, cardH, cardR);
  ctx.fillStyle = cbg;
  ctx.fill();
  ctx.restore();

  // glass highlight
  ctx.save();
  const glg = ctx.createLinearGradient(cx, cy, cx, cy + cardH * 0.45);
  glg.addColorStop(0, 'rgba(255,255,255,0.065)');
  glg.addColorStop(1, 'rgba(255,255,255,0)');
  roundRect(cx, cy, cardW, cardH, cardR);
  ctx.fillStyle = glg;
  ctx.fill();
  ctx.restore();

  // top color band
  ctx.save();
  const tbg = ctx.createLinearGradient(cx, cy, cx + cardW, cy);
  tbg.addColorStop(0, hexAlpha(card.color, 0.22));
  tbg.addColorStop(1, hexAlpha(card.accent, 0.06));
  roundRect(cx, cy, cardW, 6, cardR);
  ctx.fillStyle = tbg;
  ctx.fill();
  ctx.restore();

  // image area
  const imgH = 258;
  ctx.save();
  roundRect(cx + 16, cy + 16, cardW - 32, imgH, 12);
  ctx.clip();

  // image bg
  ctx.fillStyle = card.bgTop;
  ctx.fillRect(cx + 16, cy + 16, cardW - 32, imgH);

  // radial glow inside image
  const ig = ctx.createRadialGradient(cx + cardW / 2, cy + 16 + imgH / 2, 10, cx + cardW / 2, cy + 16 + imgH / 2, 190);
  ig.addColorStop(0, hexAlpha(card.color, 0.22));
  ig.addColorStop(0.6, hexAlpha(card.color, 0.07));
  ig.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = ig;
  ctx.fillRect(cx + 16, cy + 16, cardW - 32, imgH);

  // grid inside image
  ctx.strokeStyle = hexAlpha(card.color, 0.09);
  ctx.lineWidth = 1;
  for (let gx = cx + 16; gx < cx + cardW - 16; gx += 28) {
    ctx.beginPath(); ctx.moveTo(gx, cy + 16); ctx.lineTo(gx, cy + 16 + imgH); ctx.stroke();
  }
  for (let gy = cy + 16; gy < cy + 16 + imgH; gy += 28) {
    ctx.beginPath(); ctx.moveTo(cx + 16, gy); ctx.lineTo(cx + cardW - 16, gy); ctx.stroke();
  }

  // icon
  ctx.font = '88px serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = card.color;
  ctx.shadowBlur = 50;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(card.icon, cx + cardW / 2, cy + 16 + imgH / 2 + 34);
  ctx.shadowBlur = 0;

  // diagonal streak
  const dsg = ctx.createLinearGradient(cx + 16, cy + 16, cx + cardW - 16, cy + 16 + imgH);
  dsg.addColorStop(0,    'rgba(255,255,255,0)');
  dsg.addColorStop(0.44, 'rgba(255,255,255,0.03)');
  dsg.addColorStop(0.5,  'rgba(255,255,255,0.08)');
  dsg.addColorStop(0.56, 'rgba(255,255,255,0.03)');
  dsg.addColorStop(1,    'rgba(255,255,255,0)');
  ctx.fillStyle = dsg;
  ctx.fillRect(cx + 16, cy + 16, cardW - 32, imgH);

  // bottom fade
  const bfg = ctx.createLinearGradient(0, cy + 16 + imgH - 55, 0, cy + 16 + imgH);
  bfg.addColorStop(0, 'rgba(0,0,0,0)');
  bfg.addColorStop(1, card.bgTop);
  ctx.fillStyle = bfg;
  ctx.fillRect(cx + 16, cy + 16 + imgH - 55, cardW - 32, 55);
  ctx.restore();

  // tag badge
  ctx.save();
  ctx.font = 'bold 10px Courier New';
  const tw = ctx.measureText(card.tag).width + 22;
  const tx = cx + cardW - tw - 18;
  const ty = cy + 22;
  roundRect(tx, ty, tw, 22, 3);
  ctx.fillStyle = hexAlpha(card.color, 0.14);
  ctx.fill();
  ctx.strokeStyle = hexAlpha(card.color, 0.45);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = card.accent;
  ctx.textAlign = 'center';
  ctx.fillText(card.tag, tx + tw / 2, ty + 15);
  ctx.restore();

  // title
  const textY = cy + 16 + imgH + 30;
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 30px Arial';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(255,255,255,0.08)';
  ctx.shadowBlur = 10;
  ctx.fillText(card.title, cx + 22, textY);
  ctx.restore();

  // subtitle
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 12px Courier New';
  ctx.fillStyle = card.accent;
  ctx.shadowColor = card.color;
  ctx.shadowBlur = 14;
  ctx.fillText(card.subtitle.toUpperCase(), cx + 22, textY + 26);
  ctx.restore();

  // divider
  const dg = ctx.createLinearGradient(cx + 22, 0, cx + cardW - 22, 0);
  dg.addColorStop(0, hexAlpha(card.color, 0.9));
  dg.addColorStop(0.6, hexAlpha(card.color, 0.4));
  dg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.shadowColor = card.color;
  ctx.shadowBlur = 8;
  ctx.fillStyle = dg;
  ctx.fillRect(cx + 22, textY + 38, cardW - 44, 1);
  ctx.restore();

  // feature lines
  card.lines.forEach((line, li) => {
    const ly = textY + 58 + li * 27;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + 32, ly - 5, 3, 0, Math.PI * 2);
    ctx.fillStyle = card.color;
    ctx.shadowColor = card.color;
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.font = '13px Arial';
    ctx.fillStyle = 'rgba(170,187,204,0.9)';
    ctx.textAlign = 'left';
    ctx.fillText(line, cx + 46, ly);
    ctx.restore();
  });

  // stat badge
  const sbY = cy + cardH - 46;
  const sbW = cardW - 44;
  ctx.save();
  roundRect(cx + 22, sbY, sbW, 30, 6);
  const sbg = ctx.createLinearGradient(cx + 22, sbY, cx + 22 + sbW, sbY);
  sbg.addColorStop(0, hexAlpha(card.color, 0.18));
  sbg.addColorStop(1, hexAlpha(card.color, 0.05));
  ctx.fillStyle = sbg;
  ctx.fill();
  ctx.strokeStyle = hexAlpha(card.color, 0.35);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.font = 'bold 12px Courier New';
  ctx.fillStyle = card.accent;
  ctx.textAlign = 'center';
  ctx.shadowColor = card.color;
  ctx.shadowBlur = 12;
  ctx.fillText(card.stat, cx + cardW / 2, sbY + 20);
  ctx.restore();

  // neon border second pass
  ctx.save();
  ctx.shadowColor = card.color;
  ctx.shadowBlur = 28;
  roundRect(cx, cy, cardW, cardH, cardR);
  ctx.strokeStyle = hexAlpha(card.color, 0.32);
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
});

// ── BOTTOM LINE ─────────────────────────────────────────────────────────────
const blg = ctx.createLinearGradient(0, 0, W, 0);
blg.addColorStop(0,    'rgba(0,0,0,0)');
blg.addColorStop(0.15, 'rgba(26,86,255,0.55)');
blg.addColorStop(0.5,  'rgba(0,212,255,0.75)');
blg.addColorStop(0.85, 'rgba(26,86,255,0.55)');
blg.addColorStop(1,    'rgba(0,0,0,0)');
ctx.save();
ctx.shadowColor = '#00d4ff';
ctx.shadowBlur = 14;
ctx.fillStyle = blg;
ctx.fillRect(0, H - 60, W, 1);
ctx.restore();

ctx.save();
ctx.font = '12px Courier New';
ctx.fillStyle = 'rgba(136,153,170,0.45)';
ctx.textAlign = 'left';
ctx.fillText('© 2024 AEROX INFRA PVT. LTD.  |  PAN INDIA OPERATIONS  |  ISO 9001:2015 CERTIFIED', 80, H - 22);
ctx.textAlign = 'right';
ctx.fillStyle = 'rgba(0,212,255,0.65)';
ctx.fillText('aeroxinfra.com', W - 80, H - 22);
ctx.restore();

// ── VIGNETTE ────────────────────────────────────────────────────────────────
const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.88);
vig.addColorStop(0, 'rgba(0,0,0,0)');
vig.addColorStop(1, 'rgba(0,0,0,0.58)');
ctx.fillStyle = vig;
ctx.fillRect(0, 0, W, H);

// ── SAVE ────────────────────────────────────────────────────────────────────
const outDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'aerox-banner.jpg');
const buffer = canvas.toBuffer('image/jpeg', { quality: 0.97 });
fs.writeFileSync(outPath, buffer);
console.log(`Banner saved → ${outPath}  (${(buffer.length / 1024).toFixed(0)} KB)`);
