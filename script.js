{
// =====================================================================
//  Carta de amor interactiva: tu foto hecha con miles de "te amo".
//  · 2 dedos: ampliar / mover      · 1 dedo (Mover): arrastrar, tocar = idioma
//  · Lupa: amplía las palabras     · Color: revela el color con brillo
//  · Doble toque: acercar/alejar   · Rueda del mouse: zoom
//  Para usar otra foto, reemplaza foto-bn.jpg y foto-color.jpg.
// =====================================================================
const WX0 = -160, WY0 = -78, WW = 1400, WH = 1850;   // el "mundo" (unidades = px del retrato a zoom 1)
const FS = 11, RH = 13, GAP = 4.5;                   // letra, renglón y espacio
const P = [540, 585];                                 // el "Te amo" protagonista
const CORE = [1080, 1170];                            // área que se ve completa en "Ver todo"
const ZMIN = 0.8, ZMAX = 30;
const FOTO_BN = 'foto-bn.jpg', FOTO_COLOR = 'foto-color.jpg';   // fotos (misma carpeta)
const YEL = [248, 228, 160], PINK = [246, 160, 202], LAV = [212, 182, 250], PAL = [YEL, PINK, LAV];

const LANGS = [
  ['es','ESPAÑOL','Te amo'],['en','INGLÉS','I love you'],['fr','FRANCÉS',"Je t'aime"],['it','ITALIANO','Ti amo'],
  ['pt','PORTUGUÉS','Eu te amo'],['de','ALEMÁN','Ich liebe dich'],['nl','NEERLANDÉS','Ik hou van jou'],['ro','RUMANO','Te iubesc'],
  ['ca','CATALÁN',"T'estimo"],['pl','POLACO','Kocham cię'],['cs','CHECO','Miluji tě'],['sk','ESLOVACO','Ľúbim ťa'],
  ['hu','HÚNGARO','Szeretlek'],['fi','FINÉS','Minä rakastan sinua'],['sv','SUECO','Jag älskar dig'],['no','NORUEGO','Jeg elsker deg'],
  ['da','DANÉS','Jeg elsker dig'],['is','ISLANDÉS','Ég elska þig'],['ga','IRLANDÉS','Is breá liom thú'],['cy','GALÉS',"Rwy'n dy garu di"],
  ['eu','EUSKERA','Maite zaitut'],['gl','GALLEGO','Quérote'],['tr','TURCO','Seni seviyorum'],['el','GRIEGO',"Σ' αγαπώ"],
  ['ru','RUSO','Я тебя люблю'],['uk','UCRANIANO','Я тебе кохаю'],['bg','BÚLGARO','Обичам те'],['sr','SERBIO','Волим те'],
  ['hr','CROATA','Volim te'],['lt','LITUANO','Aš tave myliu'],['lv','LETÓN','Es tevi mīlu'],['et','ESTONIO','Ma armastan sind'],
  ['mn','MONGOL','Би чамд хайртай'],['he','HEBREO','אני אוהב אותך'],['ar','ÁRABE','أحبك'],['fa','PERSA','دوستت دارم'],
  ['hi','HINDI','मैं तुमसे प्यार करता हूँ'],['mr','MARATÍ','मी तुझ्यावर प्रेम करतो'],['ne','NEPALÍ','म तिमीलाई माया गर्छु'],
  ['bn','BENGALÍ','আমি তোমাকে ভালোবাসি'],['gu','GUYARATI','હું તને પ્રેમ કરું છું'],['pa','PANYABÍ','ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ'],
  ['ta','TAMIL','நான் உன்னை காதலிக்கிறேன்'],['kn','CANARÉS','ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ'],['ml','MALAYALAM','ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു'],
  ['si','CINGALÉS','මම ඔයාට ආදරෙයි'],['th','TAILANDÉS','ฉันรักคุณ'],['ja','JAPONÉS','愛してる'],['zh','CHINO','我爱你'],['ko','COREANO','사랑해'],
  ['vi','VIETNAMITA','Anh yêu em'],['id','INDONESIO','Aku cinta kamu'],['ms','MALAYO','Saya cintakan awak'],['tl','TAGALO','Mahal kita'],
  ['sw','SUAJILI','Nakupenda'],['zu','ZULÚ','Ngiyakuthanda'],['af','AFRIKÁANS','Ek is lief vir jou'],['yo','YORUBA','Mo nífẹ̀ẹ́ rẹ'],
  ['am','AMÁRICO','እወድሃለሁ'],['hy','ARMENIO','Ես քեզ սիրում եմ'],['ka','GEORGIANO','მიყვარხარ'],['haw','HAWAIANO','Aloha wau iā ʻoe'],
  ['mi','MAORÍ','Kei te aroha au ki a koe'],['nah','NÁHUATL','Nimitztlazohtla'],['yua','MAYA','In yaabilmech'],['eo','ESPERANTO','Mi amas vin'],
];
const NL = LANGS.length;
const OTHER = new Set(['ar','fa','hi','mr','ne','bn','gu','pa','ta','kn','ml','si','th','am','hy','ka']);
const kindOf = c => c === 'ja' ? 2 : c === 'ko' ? 3 : c === 'zh' ? 4 : OTHER.has(c) ? 1 : 0;
const FAM = ['Tinos,"Times New Roman","Noto Serif",serif', '"Noto Serif","Times New Roman",serif',
  '"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif', '"Noto Serif KR",AppleMyungjo,Batang,serif', '"Noto Serif SC","Songti SC",SimSun,serif'];
const fontFor = (k, px) => k === 0 ? `700 ${px}px ${FAM[0]}` : k === 1 ? `500 ${px}px ${FAM[1]}` : `600 ${px * 0.9}px ${FAM[k]}`;

// ---------- utilidades ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const eio = u => { u = clamp(u); return 0.5 - 0.5 * Math.cos(Math.PI * u); };
const lerp = (a, b, u) => a + (b - a) * u;
const mix = (c, u) => `rgb(${c.map(v => Math.round(lerp(v, 255, u))).join(',')})`;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return c.getContext('2d'); };
let seed = 11;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const $ = id => document.getElementById(id);
const setText = (el, v) => { if (el.textContent !== v) el.textContent = v; };

// ---------- 1. acomodar las frases en renglones ----------
const meas = mk(8, 8), wc = {};
const pwidth = li => wc[li] ?? (meas.font = fontFor(kindOf(LANGS[li][0]), FS * 10), wc[li] = meas.measureText(LANGS[li][2]).width / 10);
const top0 = P[1] - RH / 2, KMIN = Math.floor((WY0 - top0) / RH), KMAX = Math.ceil((WY0 + WH - top0) / RH);
const SPECIAL = { 0: ['es', 0], '-1': ['bn', 9], 1: ['en', -7], '-2': ['gu', -5], 2: ['hi', 6], '-3': ['ja', 3], 3: ['ko', -4] };
const rows = [], phrases = [];
let CENTER;
function layout() {
  const idx = Object.fromEntries(LANGS.map((l, i) => [l[0], i]));
  const mkP = (li, x, yb, center = false) => ({ li, x, yb, w: pwidth(li), k: kindOf(LANGS[li][0]), text: LANGS[li][2], ci: Math.floor(rnd() * 3), a: center ? 1 : 0.72 + rnd() * 0.28, center });
  const pick = prev => { let i; do i = Math.floor(rnd() * NL); while (i === prev); return i; };
  for (let k = KMIN; k < KMAX; k++) {
    const yb = top0 + k * RH + RH * 0.8, row = [];
    if (SPECIAL[k]) {
      const li = idx[SPECIAL[k][0]], w = pwidth(li), xc = P[0] + SPECIAL[k][1] - w / 2;
      row.push(mkP(li, xc, yb, k === 0));
      let x = xc + w + GAP, prev = li;
      while (x < WX0 + WW + 10) { const l = pick(prev); row.push(mkP(l, x, yb)); x += pwidth(l) + GAP; prev = l; }
      x = xc - GAP; prev = li;
      while (x > WX0 - 10) { const l = pick(prev), w2 = pwidth(l); row.push(mkP(l, x - w2, yb)); x -= w2 + GAP; prev = l; }
    } else {
      let x = WX0 - rnd() * 90, prev = -1;
      while (x < WX0 + WW + 10) { const l = pick(prev); row.push(mkP(l, x, yb)); x += pwidth(l) + GAP; prev = l; }
    }
    row.sort((a, b) => a.x - b.x);
    rows.push(row); phrases.push(...row);
  }
  CENTER = phrases.find(p => p.center);
}
function phraseAt(wx, wy) {
  const row = rows[Math.floor((wy - top0) / RH) - KMIN];
  if (!row) return null;
  let best = null, bd = 1e9;
  for (const p of row) { const d = p.x <= wx && wx <= p.x + p.w ? 0 : Math.min(Math.abs(wx - p.x), Math.abs(wx - p.x - p.w)); if (d < bd) { best = p; bd = d; } }
  return bd < 30 ? best : null;
}

// ---------- 2. estado y vista ----------
const cv = $('cv'), M = cv.getContext('2d');
const st = { cx: P[0], cy: P[1], z: 1, tool: 'mover', style: 'auto', tbw: 1,
  lens: null, lensA: 0, spot: 0, down: false, tap: null, anim: null };
let W, H, dpr, b, scx, scy;                       // tamaño de pantalla, escala base y centro de la vista
let T, S, G1, G2, Lc, VIG;                        // lienzos de trabajo
let T1, COL1, BW1;                                // mosaico pre-dibujado (para zoom lejano)
let PG, PGB, PC, PCB;                             // foto: gris tenue, gris brillante, color, color brillante
const PPW = () => PG.width / WW;                  // px de foto por unidad de mundo
const HAS_FILTER = (() => { const c = mk(2, 2); if (typeof c.filter !== 'string') return false; c.filter = 'blur(2px)'; return c.filter === 'blur(2px)'; })();
let dirty = true;

function resize() {
  W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const barH = $('bar').offsetHeight, topH = 52, ah = H - topH - barH;
  b = Math.min(W / CORE[0], ah / CORE[1]) * 0.97;
  scx = W / 2; scy = topH + ah / 2;
  T = mk(cv.width, cv.height); S = mk(cv.width, cv.height);
  G1 = mk(cv.width / 4, cv.height / 4); G2 = mk(cv.width / 8, cv.height / 8);
  VIG = vignette(cv.width, cv.height);
  $('hint').style.bottom = barH + 14 + 'px';
  dirty = true;
}
const sc = () => b * st.z;                                        // px (css) por unidad de mundo
const w2s = (wx, wy) => [(wx - st.cx) * sc() + scx, (wy - st.cy) * sc() + scy];
const s2w = (x, y) => [(x - scx) / sc() + st.cx, (y - scy) / sc() + st.cy];
function clampView() {
  st.z = clamp(st.z, ZMIN, ZMAX);
  st.cx = clamp(st.cx, WX0 + 40, WX0 + WW - 40); st.cy = clamp(st.cy, WY0 + 40, WY0 + WH - 40);
}
function zoomAt(x, y, nz) {                                       // zoom manteniendo fijo el punto (x, y) de la pantalla
  const [wx, wy] = s2w(x, y);
  st.z = clamp(nz, ZMIN, ZMAX);
  st.cx = wx - (x - scx) / sc(); st.cy = wy - (y - scy) / sc();
  clampView(); dirty = true;
}
function flyTo(cx, cy, z, dur = 0.9) {
  st.anim = { a: [st.cx, st.cy, Math.log(st.z)], b: [cx, cy, Math.log(clamp(z, ZMIN, ZMAX))], t0: performance.now(), dur: dur * 1000 };
}
const bwAuto = z => smooth((Math.log(14) - Math.log(z)) / (Math.log(14) - Math.log(4)));   // lejos: foto · muy cerca: colores
const bwTarget = () => st.style === 'bn' ? 1 : st.style === 'col' ? 0 : bwAuto(st.z);

// ---------- 3. dibujo ----------
function drawImgWorld(ctx, img, ppw) {           // dibuja una imagen que cubre el mundo, solo la parte visible
  const s = sc() * dpr, [vx0, vy0] = s2w(0, 0), [vx1, vy1] = s2w(W, H);
  const x0 = Math.max(vx0, WX0), y0 = Math.max(vy0, WY0), x1 = Math.min(vx1, WX0 + WW), y1 = Math.min(vy1, WY0 + WH);
  if (x1 <= x0 || y1 <= y0) return;
  const [dx, dy] = w2s(x0, y0);
  ctx.drawImage(img, (x0 - WX0) * ppw, (y0 - WY0) * ppw, (x1 - x0) * ppw, (y1 - y0) * ppw, dx * dpr, dy * dpr, (x1 - x0) * s, (y1 - y0) * s);
}
function drawText(ctx, box, tbw, ox, oy, s, fl) { // frases visibles dentro de box (px del lienzo)
  const toW = (X, Y) => [(X - ox) / s, (Y - oy) / s];
  const [wx0, wy0] = toW(box[0], box[1]), [wx1, wy1] = toW(box[2], box[3]);
  const r0 = Math.max(0, Math.floor((wy0 - top0) / RH) - KMIN - 1), r1 = Math.min(rows.length - 1, Math.ceil((wy1 - top0) / RH) - KMIN + 1);
  const bk = Array.from({ length: 15 }, () => []);
  for (let r = r0; r <= r1; r++) for (const p of rows[r]) {
    if (p.x + p.w < wx0 || p.x > wx1 || p.center) continue;
    let X = p.x * s + ox, Y = p.yb * s + oy;
    if (fl) {                                      // las palabras cerca del dedo flotan
      const d = Math.hypot(X + p.w * s / 2 - fl.x, Y - fl.y), w = Math.exp(-((d / fl.r) ** 2)) * fl.a;
      if (w > 0.01) { Y += 5 * dpr * Math.sin(fl.t * 2.6 + X * 0.03 / dpr) * w; X += 2.5 * dpr * Math.cos(fl.t * 2.1 + Y * 0.04 / dpr) * w; }
    }
    bk[p.k * 3 + p.ci].push(p.text, X, Y, p.a);
  }
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  for (let i = 0; i < 15; i++) {
    const B = bk[i]; if (!B.length) continue;
    ctx.font = fontFor(Math.floor(i / 3), FS * s); ctx.fillStyle = mix(PAL[i % 3], tbw);
    for (let j = 0; j < B.length; j += 4) { ctx.globalAlpha = B[j + 3]; ctx.fillText(B[j], B[j + 1], B[j + 2]); }
  }
  const c = CENTER, X = c.x * s + ox, Y = c.yb * s + oy;
  if (X < box[2] && X + c.w * s > box[0] && Y > box[1] - 20 && Y - RH * s < box[3]) {
    ctx.globalAlpha = 1; ctx.font = fontFor(0, FS * s);
    ctx.fillStyle = mix(YEL, tbw); ctx.fillText('Te ', X, Y);
    ctx.fillStyle = mix(PINK, tbw); ctx.fillText('amo', X + ctx.measureText('Te ').width, Y);
  }
  ctx.globalAlpha = 1;
}
function gauss(ctx, x, y, r, a, rgb) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4);
  for (let i = 0; i <= 12; i++) { const d = i / 12 * 2.4; g.addColorStop(i / 12, `rgba(${rgb},${(a * Math.exp(-d * d)).toFixed(4)})`); }
  return g;
}
function star(ctx, x, y, s, a) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, s / 2);
  g.addColorStop(0, 'rgba(255,250,235,1)'); g.addColorStop(0.1, 'rgba(255,245,225,.6)'); g.addColorStop(0.4, 'rgba(255,235,210,.14)'); g.addColorStop(1, 'rgba(255,235,210,0)');
  ctx.fillStyle = g; ctx.fillRect(x - s / 2, y - s / 2, s, s);
  for (const [a1, a2] of [[1, 0.045], [0.045, 1]]) {
    ctx.save(); ctx.translate(x, y); ctx.scale(a1, a2);
    const r = ctx.createRadialGradient(0, 0, 0, 0, 0, s / 2);
    r.addColorStop(0, 'rgba(255,250,240,1)'); r.addColorStop(0.5, 'rgba(255,240,220,.3)'); r.addColorStop(1, 'rgba(255,240,220,0)');
    ctx.fillStyle = r; ctx.beginPath(); ctx.arc(0, 0, s / 2, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
const ARROW = [[0, 0], [0, 30], [7.5, 23], [12.5, 34], [17, 32], [12, 21.5], [22, 21.5]];
function arrow(ctx, x, y, a) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(0.8 * dpr, 0.8 * dpr);
  ctx.beginPath(); ARROW.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 6; ctx.fillStyle = '#fff'; ctx.fill();
  ctx.shadowBlur = 0; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0f0f12'; ctx.stroke(); ctx.restore();
}
function tooltip(ctx, p, x, y, a, above) {         // etiqueta "IDIOMA · frase"
  const lab = LANGS[p.li][1] + '  ·  ', f1 = `600 ${13 * dpr}px Inter,system-ui,sans-serif`, f2 = fontFor(p.k, 19 * dpr);
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = f1; const wl = ctx.measureText(lab).width; ctx.font = f2; const wp = ctx.measureText(p.text).width;
  const w = wl + wp + 26 * dpr, h = 36 * dpr;
  x = clamp(x - (above ? w / 2 : 0), 8 * dpr, cv.width - w - 8 * dpr); y = clamp(above ? y - h : y, 60 * dpr, cv.height - h - 8 * dpr);
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, 9 * dpr) : ctx.rect(x, y, w, h);
  ctx.fillStyle = 'rgba(14,12,18,.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = dpr; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.font = f1; ctx.fillStyle = '#ffcde1'; ctx.fillText(lab, x + 13 * dpr, y + h / 2);
  ctx.textBaseline = 'alphabetic'; ctx.font = f2; ctx.fillStyle = '#fff'; ctx.fillText(p.text, x + 13 * dpr + wl, y + h / 2 + 6 * dpr);
  ctx.restore();
}

function render(now) {
  const t = now / 1000, s = sc() * dpr, CW = cv.width, CH = cv.height;
  const ox = (-st.cx * sc() + scx) * dpr, oy = (-st.cy * sc() + scy) * dpr;   // lienzo = mundo * s + o
  const tbw = st.tbw, sp = st.spot;
  const L = st.lens ? [st.lens[0] * dpr, st.lens[1] * dpr] : null;
  const fl = L && sp > 0.01 ? { x: L[0], y: L[1], r: 190 * dpr, a: sp, t } : null;
  M.setTransform(1, 0, 0, 1, 0, 0); M.imageSmoothingEnabled = true; M.imageSmoothingQuality = 'high';
  M.globalCompositeOperation = 'source-over'; M.globalAlpha = 1; M.fillStyle = '#000'; M.fillRect(0, 0, CW, CH);
  const far = s <= 1.25;                          // lejos: mosaico pre-dibujado; cerca: texto vectorial nítido
  if (far) {
    if (tbw > 0.001) drawImgWorld(M, BW1, 1);
    if (tbw < 0.999) { M.globalAlpha = 1 - tbw; drawImgWorld(M, COL1, 1); M.globalAlpha = 1; }
  } else {
    T.globalCompositeOperation = 'source-over'; T.globalAlpha = 1; T.fillStyle = '#000'; T.fillRect(0, 0, CW, CH);
    drawText(T, [0, 0, CW, CH], tbw, ox, oy, s, fl);
    if (tbw > 0.001) { T.globalCompositeOperation = 'multiply'; T.globalAlpha = tbw; drawImgWorld(T, PGB, PPW()); T.globalAlpha = 1; }
    if (tbw > 0.001) { M.globalAlpha = 0.4 * tbw; drawImgWorld(M, PG, PPW()); M.globalAlpha = 1; }
    M.globalCompositeOperation = 'lighter'; M.drawImage(T.canvas, 0, 0); M.globalCompositeOperation = 'source-over';
  }
  // color alrededor del dedo
  if (L && sp > 0.001) {
    const R = 150 * dpr, e = R * 2.4, bx = Math.max(0, L[0] - e), by = Math.max(0, L[1] - e), bw = Math.min(CW, L[0] + e) - bx, bh = Math.min(CH, L[1] + e) - by;
    if (bw > 1 && bh > 1) {
      S.save(); S.globalCompositeOperation = 'source-over'; S.globalAlpha = 1; S.fillStyle = '#000'; S.fillRect(bx, by, bw, bh);
      S.beginPath(); S.rect(bx, by, bw, bh); S.clip();
      if (far) drawImgWorld(S, T1, 1); else drawText(S, [bx, by, bx + bw, by + bh], 1, ox, oy, s, fl);
      S.globalCompositeOperation = 'multiply'; drawImgWorld(S, PCB, PPW());
      S.globalCompositeOperation = 'lighter'; S.globalAlpha = 0.22; drawImgWorld(S, PC, PPW()); S.globalAlpha = 1;
      S.globalCompositeOperation = 'destination-in'; S.fillStyle = gauss(S, L[0], L[1], R, sp, '255,255,255'); S.fillRect(bx, by, bw, bh);
      S.restore();
      M.fillStyle = gauss(M, L[0], L[1], R, sp, '0,0,0'); M.fillRect(bx, by, bw, bh);
      M.globalCompositeOperation = 'lighter'; M.drawImage(S.canvas, bx, by, bw, bh, bx, by, bw, bh);
      M.fillStyle = gauss(M, L[0], L[1], R * 0.4, 0.3 * sp, '255,184,128'); M.fillRect(bx, by, bw, bh);
      M.globalCompositeOperation = 'source-over';
    }
  }
  // destellos sobre el "Te amo" cuando estás muy cerca
  const sa = smooth((st.z - 5) / 6);
  if (sa > 0.01) {
    const c = CENTER;
    [[c.x + c.w * 0.12, c.yb - 8.5, 0], [c.x + c.w * 0.86, c.yb - 6, 1.7], [c.x - 18, c.yb - RH - 7, 3.1], [c.x + c.w + 22, c.yb + RH - 9, 4.4]].forEach(([wx, wy, ph]) => {
      const k = sa * (0.5 + 0.5 * Math.sin(t * 2.4 + ph)) ** 2;
      if (k > 0.02) star(M, wx * s + ox, wy * s + oy, clamp(6 * s, 20 * dpr, 120 * dpr), k * 1.4);
    });
  }
  // brillo
  const glow = 0.8 * (1 - tbw) + 0.22 * tbw + 0.35 * sp;
  M.globalCompositeOperation = 'lighter';
  if (HAS_FILTER) {
    G1.filter = 'blur(3px)'; G1.clearRect(0, 0, G1.canvas.width, G1.canvas.height); G1.drawImage(cv, 0, 0, G1.canvas.width, G1.canvas.height);
    M.globalAlpha = Math.min(1, glow * 0.6); M.drawImage(G1.canvas, 0, 0, CW, CH);
    G2.filter = 'blur(5px)'; G2.clearRect(0, 0, G2.canvas.width, G2.canvas.height); G2.drawImage(cv, 0, 0, G2.canvas.width, G2.canvas.height);
    M.globalAlpha = Math.min(1, glow * 0.55); M.drawImage(G2.canvas, 0, 0, CW, CH);
  } else {
    G1.imageSmoothingQuality = G2.imageSmoothingQuality = 'high';
    G1.drawImage(cv, 0, 0, G1.canvas.width, G1.canvas.height); G2.drawImage(G1.canvas, 0, 0, G2.canvas.width, G2.canvas.height);
    M.globalAlpha = Math.min(1, glow * 0.25); M.drawImage(G1.canvas, 0, 0, CW, CH);
    M.globalAlpha = Math.min(1, glow * 0.45); M.drawImage(G2.canvas, 0, 0, CW, CH);
  }
  M.globalAlpha = 1;
  M.globalCompositeOperation = 'multiply'; M.drawImage(VIG, 0, 0); M.globalCompositeOperation = 'source-over';
  // frase tocada (modo Mover)
  if (st.tap && !L) {
    const p = st.tap.p, a = clamp((st.tap.until - now) / 400);
    const X = p.x * s + ox, Y = p.yb * s + oy;
    M.save(); M.globalAlpha = a; M.strokeStyle = '#f6a0ca'; M.lineWidth = 1.5 * dpr;
    M.beginPath(); M.roundRect ? M.roundRect(X - 4 * dpr, Y - FS * s - 2 * dpr, p.w * s + 8 * dpr, RH * s + 4 * dpr, 5 * dpr) : M.rect(X - 4 * dpr, Y - FS * s - 2 * dpr, p.w * s + 8 * dpr, RH * s + 4 * dpr); M.stroke(); M.restore();
    tooltip(M, p, X + p.w * s / 2, Y - FS * s - 10 * dpr, a, true);
  }
  // lupa
  if (L && st.lensA > 0.01) {
    const R = 105 * dpr, D = Math.ceil(2 * R + 4);
    if (!Lc || Lc.canvas.width !== D) Lc = mk(D, D);
    Lc.fillStyle = '#000'; Lc.fillRect(0, 0, D, D);
    Lc.drawImage(cv, L[0] - D / 2, L[1] - D / 2, D, D, 0, 0, D, D);
    const mag = 1 + 0.9 * st.lensA, N = 14;
    for (let i = 0; i < N; i++) {
      const r = R * (1 - i / N), rm = R * (1 - (i + 0.5) / N), m = 1 + (mag - 1) * (1 - (rm / R) ** 2) ** 2;
      M.save(); M.beginPath(); M.arc(L[0], L[1], r, 0, 7); M.clip();
      M.drawImage(Lc.canvas, L[0] - D / 2 * m, L[1] - D / 2 * m, D * m, D * m); M.restore();
    }
    M.save(); M.globalAlpha = 0.25 * st.lensA; M.strokeStyle = '#fff'; M.lineWidth = dpr; M.beginPath(); M.arc(L[0], L[1], R, 0, 7); M.stroke(); M.restore();
    const [wx, wy] = s2w(st.lens[0], st.lens[1]), p = phraseAt(wx, wy);
    if (p) tooltip(M, p, L[0], L[1] - R - 10 * dpr, st.lensA, true);
    arrow(M, L[0], L[1], st.lensA);
  }
  hud();
}

// ---------- 4. HUD ----------
function hud() {
  const [x0, y0] = s2w(0, 0), [x1, y1] = s2w(W, H);
  const r0 = Math.max(0, Math.floor((y0 - top0) / RH) - KMIN), r1 = Math.min(rows.length - 1, Math.ceil((y1 - top0) / RH) - KMIN);
  let n = 0;
  for (let r = r0; r <= r1; r++) for (const p of rows[r]) if (p.x + p.w > x0 && p.x < x1) n++;
  setText($('nv'), n.toLocaleString('es-MX'));
  setText($('zm'), 'zoom ' + st.z.toFixed(1) + '×');
  let lab = st.tool.toUpperCase();
  const lp = st.lens && st.lensA > 0.5 ? phraseAt(...s2w(st.lens[0], st.lens[1])) : st.tap ? st.tap.p : null;
  if (lp) lab += ' · ' + LANGS[lp.li][1].toLowerCase();
  setText($('st'), lab);
}

// ---------- 5. animación (solo cuando algo cambia) ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  let active = false;
  if (st.anim) {
    const u = eio((now - st.anim.t0) / st.anim.dur), A = st.anim.a, B = st.anim.b;
    st.cx = lerp(A[0], B[0], u); st.cy = lerp(A[1], B[1], u); st.z = Math.exp(lerp(A[2], B[2], u));
    if (u >= 1) st.anim = null;
    active = true;
  }
  const tb = bwTarget(), want = st.tool !== 'mover' && st.down;
  if (Math.abs(st.tbw - tb) > 0.002) { st.tbw += (tb - st.tbw) * Math.min(1, dt * 9); active = true; } else st.tbw = tb;
  const la = want || (st.tool !== 'mover' && st.hover) ? 1 : 0, sa = (want || st.hover) && st.tool === 'color' ? 1 : 0;
  if (Math.abs(st.lensA - la) > 0.003) { st.lensA += (la - st.lensA) * Math.min(1, dt * 10); active = true; } else st.lensA = la;
  if (Math.abs(st.spot - sa) > 0.003) { st.spot += (sa - st.spot) * Math.min(1, dt * (sa ? 5 : 4)); active = true; } else st.spot = sa;
  if (st.spot > 0.01) active = true;                               // las palabras flotan
  if (st.lensA < 0.003 && st.spot < 0.003 && !want && !st.hover) st.lens = null;
  if (st.tap) { active = true; if (now > st.tap.until) { st.tap = null; } }
  if (st.z > 5 && CENTER) { const [x, y] = w2s(CENTER.x + CENTER.w / 2, CENTER.yb); if (x > -200 && x < W + 200 && y > -200 && y < H + 200) active = true; }
  if ((dirty || active) && PG) { render(now); dirty = false; }
  requestAnimationFrame(frame);
}

// ---------- 6. gestos ----------
const ptrs = new Map();
let pinch = null, drag = null, lastTap = null;
const lensPoint = (e) => [e.clientX, e.clientY - (e.pointerType === 'touch' ? 80 : 0)];   // con el dedo, la lupa va arriba
function hideHint() { $('hint').style.opacity = 0; }
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); hideHint(); st.anim = null;
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) {
    const [a, c] = [...ptrs.values()], mx = (a.x + c.x) / 2, my = (a.y + c.y) / 2;
    pinch = { d0: Math.hypot(a.x - c.x, a.y - c.y), z0: st.z, w: s2w(mx, my) };
    drag = null; st.down = false; return;
  }
  drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false, type: e.pointerType };
  st.down = true; st.tap = null;
  if (st.tool !== 'mover') st.lens = lensPoint(e);
  dirty = true;
});
cv.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) {                                      // mouse sin presionar: la lupa sigue al puntero
    if (e.pointerType === 'mouse' && st.tool !== 'mover') { st.hover = true; st.lens = lensPoint(e); dirty = true; }
    return;
  }
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && ptrs.size >= 2) {
    const [a, c] = [...ptrs.values()], mx = (a.x + c.x) / 2, my = (a.y + c.y) / 2, d = Math.hypot(a.x - c.x, a.y - c.y);
    st.z = clamp(pinch.z0 * d / pinch.d0, ZMIN, ZMAX);
    st.cx = pinch.w[0] - (mx - scx) / sc(); st.cy = pinch.w[1] - (my - scy) / sc();
    clampView(); dirty = true; return;
  }
  if (!drag) return;
  if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 8) drag.moved = true;
  if (st.tool === 'mover') { st.cx -= (e.clientX - drag.x) / sc(); st.cy -= (e.clientY - drag.y) / sc(); clampView(); }
  else st.lens = lensPoint(e);
  drag.x = e.clientX; drag.y = e.clientY; dirty = true;
});
function endPtr(e) {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId);
  if (pinch) {
    if (ptrs.size < 2) pinch = null;
    if (ptrs.size === 1) { const [p] = [...ptrs.values()]; drag = { x: p.x, y: p.y, x0: p.x, y0: p.y, t0: 0, moved: true }; }
    return;
  }
  const d = drag; drag = null; st.down = false;
  if (!d || d.moved || performance.now() - d.t0 > 350) return;
  const now = performance.now();
  if (lastTap && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) {   // doble toque
    lastTap = null; st.tap = null;
    if (st.z < 12) { const [wx, wy] = s2w(e.clientX, e.clientY); flyTo(wx, wy, st.z * 3, 0.5); } else flyTo(P[0], P[1], 1, 0.7);
    return;
  }
  lastTap = { t: now, x: e.clientX, y: e.clientY };
  if (st.tool === 'mover') {
    const p = phraseAt(...s2w(e.clientX, e.clientY));
    st.tap = p ? { p, until: now + 2600 } : null; dirty = true;
  }
}
cv.addEventListener('pointerup', endPtr);
cv.addEventListener('pointercancel', endPtr);
cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { st.hover = false; dirty = true; } });
cv.addEventListener('wheel', e => { e.preventDefault(); hideHint(); st.anim = null; zoomAt(e.clientX, e.clientY, st.z * Math.exp(-e.deltaY * 0.0018)); }, { passive: false });
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());

// ---------- 7. botones ----------
document.querySelectorAll('[data-tool]').forEach(btn => btn.addEventListener('click', () => {
  st.tool = btn.dataset.tool; st.tap = null;
  document.querySelectorAll('[data-tool]').forEach(x => x.setAttribute('aria-pressed', x === btn));
  cv.classList.toggle('lens', st.tool !== 'mover'); dirty = true;
}));
const STYLES = [['auto', 'Auto'], ['bn', 'B/N'], ['col', 'Colores']];
$('bStyle').addEventListener('click', () => {
  const i = (STYLES.findIndex(s => s[0] === st.style) + 1) % STYLES.length;
  st.style = STYLES[i][0]; $('styleLab').textContent = STYLES[i][1]; dirty = true;
});
$('bTe').addEventListener('click', () => { hideHint(); flyTo(CENTER.x + CENTER.w / 2, CENTER.yb - RH * 0.35, 26, 1.4); });
$('bAll').addEventListener('click', () => { hideHint(); flyTo(P[0], P[1], 1, 1.1); });
$('file').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const img = await loadImg(URL.createObjectURL(f)); usePhoto(img); hideHint(); flyTo(P[0], P[1], 1, 0.6); } catch (err) { }
  e.target.value = '';
});

// ---------- 8. preparar foto y mosaico ----------
const loadImg = src => new Promise((ok, err) => { const im = new Image(); im.onload = () => ok(im); im.onerror = err; im.src = src; });
function pixels(img, w, h, fn) {
  const c = mk(w, h); c.drawImage(img, 0, 0, w, h);
  const d = c.getImageData(0, 0, w, h); fn(d.data); c.putImageData(d, 0, 0); return c.canvas;
}
function setPhoto(gray, color) {
  const w = gray.width, h = gray.height;
  PG = pixels(gray, w, h, a => { for (let i = 0; i < a.length; i += 4) a[i] = a[i + 1] = a[i + 2] = 255 * Math.pow(a[i] / 255, 1.25); });
  PGB = pixels(gray, w, h, a => { for (let i = 0; i < a.length; i += 4) a[i] = a[i + 1] = a[i + 2] = Math.min(255, 318 * Math.pow(a[i] / 255, 1.25)); });
  PC = pixels(color, w, h, () => 0);
  PCB = pixels(color, w, h, a => { for (let i = 0; i < a.length; i += 4) { a[i] = Math.min(255, a[i] * 1.7); a[i + 1] = Math.min(255, a[i + 1] * 1.7); a[i + 2] = Math.min(255, a[i + 2] * 1.7); } });
  // retrato pre-dibujado a 1 px por unidad: foto tenue + frases × foto
  BW1 = mk(WW, WH); BW1.fillStyle = '#000'; BW1.fillRect(0, 0, WW, WH);
  BW1.globalAlpha = 0.4; BW1.drawImage(PG, 0, 0, WW, WH); BW1.globalAlpha = 1;
  const tmp = mk(WW, WH); tmp.drawImage(T1, 0, 0); tmp.globalCompositeOperation = 'multiply'; tmp.drawImage(PGB, 0, 0, WW, WH);
  BW1.globalCompositeOperation = 'lighter'; BW1.drawImage(tmp.canvas, 0, 0);
  BW1 = BW1.canvas; dirty = true;
}
function usePhoto(img) {                          // "Otra foto": recorte que llena el mundo + contraste automático
  const w = 907, h = 1199, c = mk(w, h), r = Math.max(w / img.width, h / img.height);
  c.drawImage(img, (w - img.width * r) / 2, (h - img.height * r) / 2.6, img.width * r, img.height * r);
  const d = c.getImageData(0, 0, w, h).data, hist = new Uint32Array(256), lum = new Float32Array(w * h);
  for (let i = 0, j = 0; i < d.length; i += 4, j++) { lum[j] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; hist[lum[j] | 0]++; }
  let lo = 0, hi = 255, acc = 0;
  for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc < w * h * 0.02) lo = v; if (acc < w * h * 0.985) hi = v; }
  const g = mk(w, h), gd = g.createImageData(w, h);
  for (let j = 0; j < lum.length; j++) { const v = 255 * clamp((lum[j] - lo) / Math.max(1, hi - lo)); gd.data[j * 4] = gd.data[j * 4 + 1] = gd.data[j * 4 + 2] = v; gd.data[j * 4 + 3] = 255; }
  g.putImageData(gd, 0, 0);
  setPhoto(g.canvas, c.canvas);
}
function buildMosaic() {
  T1 = mk(WW, WH); COL1 = mk(WW, WH);
  for (const [ctx, tbw] of [[T1, 1], [COL1, 0]]) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, WW, WH); drawText(ctx, [0, 0, WW, WH], tbw, -WX0, -WY0, 1, null); }
  COL1 = COL1.canvas; T1 = T1.canvas;
}
function vignette(w, h) {
  const c = mk(w, h), d = c.createImageData(w, h), a = d.data, line = Math.max(2, Math.round(3 * dpr / 2));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (x - w / 2) / (w * 0.62), dy = (y - h * 0.48) / (h * 0.62), i = (y * w + x) * 4;
    a[i] = a[i + 1] = a[i + 2] = clamp(1 - 0.5 * (dx * dx + dy * dy), 0.4, 1) * (y % line === 0 ? 0.88 : 1) * 255; a[i + 3] = 255;
  }
  c.putImageData(d, 0, 0); return c.canvas;
}

async function init() {
  $('nl').textContent = NL;
  addEventListener('resize', resize);
  resize();
  const fonts = [['700 20px Tinos', 'Te amo'], ['600 20px "Noto Serif JP"', '愛してる'], ['600 20px "Noto Serif KR"', '사랑해'], ['600 20px "Noto Serif SC"', '我爱你'], ['600 13px Inter', 'A']]
    .map(([f, s]) => document.fonts ? document.fonts.load(f, s).catch(() => 0) : 0);
  await Promise.race([Promise.all(fonts), new Promise(r => setTimeout(r, 3000))]);
  layout(); buildMosaic();
  const [g, c] = await Promise.all([loadImg(FOTO_BN), loadImg(FOTO_COLOR)]);
  setPhoto(g, c);
  requestAnimationFrame(frame);
}
addEventListener('DOMContentLoaded', init);
}
