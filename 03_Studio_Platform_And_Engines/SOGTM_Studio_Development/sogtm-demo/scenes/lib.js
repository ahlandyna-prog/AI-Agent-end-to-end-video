// Shared by the SOGTM showcase scenes: 1920x1080 canvas (?scale=), SOGTM Studio brand tokens, and page contract.
const q = new URLSearchParams(location.search), S = parseFloat(q.get('scale') || '1'), W = 1920, H = 1080;
const cv = document.getElementById('c'); cv.width = W * S; cv.height = H * S;
const ctx = cv.getContext('2d');

// Load Poppins from Google Fonts (with graceful fallback offline)
if (!document.getElementById('sogtm-fonts')) {
  const lk = document.createElement('link');
  lk.id = 'sogtm-fonts';
  lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap';
  document.head.appendChild(lk);
}

// Official SOGTM Studio Brand Identity Tokens
const NAVY = '#15254E';
const NAVY_MID = '#1F2855';
const TEAL = '#057A7C';
const TEAL_BRIGHT = '#2796A3';
const CYAN = '#5CE1E6';
const WHITE = '#FDFEFE';
const SLATE = '#DCE6F2';
const FONT = '"Poppins", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
const easeIO = x => { const p = clamp(x); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const backOut = (x, ov = 1.28) => { const p = clamp(x) - 1; return 1 + (ov + 1) * p * p * p + ov * p * p; };
const prog = (t, a, b) => clamp((t - a) / (b - a));

// Atmospheric dot grid inside 10% safe area
function drawDotGrid(alpha = 0.08, color = '#FFFFFF', driftX = 0) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  const step = 64;
  for (let gx = 192; gx <= W - 192; gx += step) {
    for (let gy = 120; gy <= H - 220; gy += step) {
      ctx.beginPath();
      ctx.arc(gx + driftX, gy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// SOGTM Top-Left Progress Stepper (1..3) inside 10% safe margin (x >= 192, y >= 108)
function drawStepper(activeStep, alpha = 1, lightOnTeal = false) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const x0 = 196, cy = 136, gap = 58;
  for (let i = 1; i <= 3; i++) {
    const cx = x0 + (i - 1) * gap;
    if (i < 3) {
      ctx.strokeStyle = i < activeStep ? CYAN : 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + 18, cy);
      ctx.lineTo(cx + gap - 18, cy);
      ctx.stroke();
    }
    const isAct = i === activeStep, isDone = i < activeStep;
    ctx.fillStyle = isAct ? (lightOnTeal ? WHITE : TEAL_BRIGHT) : isDone ? CYAN : 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = (isAct && lightOnTeal) || isDone ? NAVY : WHITE;
    ctx.font = `600 16px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i), cx, cy + 1);
  }
  ctx.restore();
}

// Official SOGTM CapCut Subtitle Pill (#057A7C 55% opacity, or Navy 48% on Teal backgrounds, Poppins SemiBold, cy = 934.5)
function drawCapCutSubtitle(text, alpha = 1, onTeal = false) {
  if (window.__sogtmCaptions === false || q.get('cc') === '0') return;
  if (!text || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `600 25.5px ${FONT}`;
  const tw = ctx.measureText(text).width;
  const pw = tw + 44, ph = 71.4, cx = W / 2, cy = 934.5;
  ctx.fillStyle = onTeal ? 'rgba(21, 37, 78, 0.48)' : 'rgba(5, 122, 124, 0.55)';
  ctx.beginPath();
  ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, 14.3);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
}

function scene(total, draw) {
  window.TOTAL = total;
  window.renderAt = t => { ctx.setTransform(S, 0, 0, S, 0, 0); ctx.globalAlpha = 1; draw(t); };
  const fontWait = Promise.race([
    document.fonts.ready.then(() => document.fonts.load(`600 48px ${FONT}`).catch(() => {})),
    new Promise(r => setTimeout(r, 1200)),
  ]);
  window.ready = fontWait.then(() => window.renderAt(parseFloat(q.get('t') || '0')));
}
