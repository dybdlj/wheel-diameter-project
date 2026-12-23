// Offline figure generated from examples/synthetic-wheel.csv with parse_csv
// (exclude=true) and inference.forecast. Distances in km, diameters in mm.
const observed = [
  [100000,840.4], [102000,840.31], [104000,840.19], [106000,840.09], [108000,840.02], [110000,839.9], [112000,839.8],
  [116000,839.58], [118000,839.51], [120000,839.39], [124000,839.21]
];
const fit = [
  840.17789, 840.15281, 840.12766, 840.10244, 840.07717, 840.05185, 840.02648,
  840.00107, 839.97563, 839.95016, 839.92468, 839.89919, 839.87369, 839.8482,
  839.82271, 839.79724, 839.7718, 839.74638, 839.721, 839.69566, 839.67037,
  839.64514, 839.61997, 839.59488, 839.56985, 839.54492, 839.52007, 839.49532,
  839.47067, 839.44614, 839.42172, 839.39742, 839.37326, 839.34923, 839.32535,
  839.30162, 839.27805, 839.25464, 839.2314, 839.20834
];
const cnn = [
  839.19244, 839.16199, 839.15686, 839.1311, 839.11761, 839.08557, 839.0719,
  839.05737, 839.02911, 839.01459, 839.00116, 838.97485, 838.95789, 838.95288,
  838.91858, 838.91766, 838.89929, 838.87012, 838.86115, 838.84607, 838.85376,
  838.82892, 838.79932, 838.80798, 838.78479, 838.76849, 838.78021, 838.77142,
  838.76685, 838.74597, 838.758, 838.72595, 838.73926, 838.74182, 838.73547
];
const dsc = [
  839.18646, 839.17859, 839.16156, 839.16077, 839.14471, 839.1369, 839.13556,
  839.1308, 839.13818, 839.07159, 839.08575, 839.09534, 839.07819, 839.06561,
  839.06439, 839.04205, 839.02679, 839.05872, 839.0011, 839.00836, 838.97675,
  838.96692, 838.96375, 838.94385, 838.93695, 838.9234, 838.90503, 838.9021,
  838.86871, 838.86554, 838.83514, 838.82666, 838.81561, 838.81787, 838.80475
];

const step = 500;
const cutoff = observed.at(-1)[0];
const end = cutoff + cnn.length * step;
const fitStart = cutoff - (fit.length - 1) * step;
const chart = document.getElementById('chart');
const context = chart.getContext('2d');
const reading = document.getElementById('reading');
const full = document.getElementById('full');
const future = document.getElementById('future');
const css = getComputedStyle(document.documentElement);
const color = key => css.getPropertyValue('--' + key).trim();
const km = value => value.toLocaleString('en-US');
let zoomed = false;
let cursor = null;
let coordinates;
let samples;

function setRange(focusForecast) {
  zoomed = focusForecast;
  full.setAttribute('aria-pressed', String(!zoomed));
  future.setAttribute('aria-pressed', String(zoomed));
  document.querySelectorAll('.history').forEach(item => { item.hidden = zoomed; });
  const grid = [...fit, ...cnn].map((_, i) => fitStart + i * step);
  samples = [...new Set([...observed.map(p => p[0]), ...grid])]
    .filter(m => !zoomed || m >= cutoff).sort((a,b) => a-b);
  cursor = null;
  draw();
}

function draw() {
  const width = chart.clientWidth;
  const height = chart.clientHeight;
  if (!width || !height) return;
  const ratio = window.devicePixelRatio || 1;
  chart.width = Math.round(width * ratio);
  chart.height = Math.round(height * ratio);
  context.scale(ratio, ratio);
  const mobile = width < 535;
  const left = mobile ? 41 : 56;
  const right = width - (mobile ? 24 : 36);
  const top = 30;
  const bottom = height - 36;
  const start = samples[0];
  const low = zoomed ? 838.7 : 838.5;
  const high = zoomed ? 839.3 : 840.5;
  const x = m => left + (m - start) / (end - start) * (right - left);
  const y = value => bottom - (value - low) / (high - low) * (bottom - top);
  coordinates = {left, right, start};
  context.font = (mobile ? '11px' : '12px') + ' "Segoe UI", "Microsoft YaHei", sans-serif';
  context.textBaseline = 'middle';
  function label(text, px, py, align='center', ink='muted') {
    context.fillStyle = color(ink);
    context.textAlign = align;
    context.fillText(text,px,py);
  }
  function line(points, ink, weight=1, dash=[]) {
    context.beginPath();
    points.forEach(([px,py], i) => i ? context.lineTo(px,py) : context.moveTo(px,py));
    context.strokeStyle = color(ink);
    context.lineWidth = weight;
    context.setLineDash(dash);
    context.stroke();
  }
  function circle(px, py, ink, radius=3) {
    context.beginPath();
    context.arc(px,py,radius,0,Math.PI*2);
    context.setLineDash([]);
    context.fillStyle = 'white';
    context.fill();
    context.lineWidth = 2;
    context.strokeStyle = color(ink);
    context.stroke();
  }

  context.fillStyle = '#edf7f7';
  context.fillRect(x(cutoff),top,right-x(cutoff),bottom-top);
  label('轮径 (mm)',0,12,'left');
  label('累计里程 (km)',width,12,'right');
  const ticks = zoomed ? 6 : 4;
  for (let i=0; i<=ticks; i++) {
    const value = low + i * (high-low) / ticks;
    line([[left,y(value)],[right,y(value)]],'line');
    label(value.toFixed(1),left-7,y(value),'right');
  }
  const interval = zoomed ? (mobile ? 10000 : 5000) : (mobile ? 12000 : 6000);
  const marks = [start];
  for (let m=start+interval; x(end)-x(m)>66; m+=interval) marks.push(m);
  marks.push(end);
  for (const m of marks) label(km(m),x(m),bottom+18);
  if (!zoomed) {
    line([[x(cutoff),top],[x(cutoff),bottom]],'muted',1,[4,4]);
    if (!mobile) label('预测起点  124,000 km',x(cutoff),12);
    line(fit.map((d,i)=>[x(fitStart+i*step),y(d)]),'blue',2.5);
    for (const [m,d] of observed) circle(x(m),y(d),'ink',mobile ? 2.3 : 3.4);
  }
  const values = [];
  for (const [name, series, ink] of [['CNN-LSTM',cnn,'orange'],['DSC-Transformer',dsc,'teal']]) {
    const points = [fit.at(-1), ...series];
    line(points.map((d,i)=>[x(cutoff+i*step),y(d)]),ink,2.5,ink==='orange'?[6,4]:[]);
    circle(right,y(series.at(-1)),ink,3.5);
    if (cursor !== null && cursor >= cutoff) values.push([name,points[(cursor-cutoff)/step],ink]);
  }
  reading.hidden = cursor === null;
  if (cursor === null) return;
  if (cursor <= cutoff) {
    values.length = 0;
    const point = observed.find(p => p[0] === cursor);
    if (point) values.push(['合成检测点',point[1],'ink']);
    if (cursor >= fitStart) values.push(['三阶拟合',fit[(cursor-fitStart)/step],'blue']);
  }
  const px = x(cursor);
  line([[px,top],[px,bottom]],'muted',1,[2,3]);
  for (const [,value,ink] of values) circle(px,y(value),ink,4);
  reading.textContent = [km(cursor) + ' km',...values.map(([name,d]) => name + '  ' + d.toFixed(3) + ' mm')].join('\n');
  const offset = px + 12 + reading.offsetWidth < width ? px + 12 : px - reading.offsetWidth - 12;
  reading.style.left = Math.max(0,offset) + 'px';
  reading.style.top = mobile && values[0][1] > (low+high)/2 ? bottom - reading.offsetHeight + 'px' : '30px';
}

function inspect(event) {
  const {left,right,start} = coordinates;
  const target = start + (event.offsetX-left) / (right-left) * (end-start);
  const next = samples.reduce((a,b) => Math.abs(a-target) <= Math.abs(b-target) ? a : b);
  if (cursor !== next) { cursor = next; draw(); }
}
chart.addEventListener('pointermove',inspect);
chart.addEventListener('pointerdown',inspect);
chart.addEventListener('pointerleave',event => {
  if (event.pointerType === 'mouse') { cursor=null; draw(); }
});
chart.addEventListener('blur',()=>{ cursor=null; draw(); });
chart.addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight','Home','End','Escape'].includes(event.key)) return;
  event.preventDefault();
  const i = cursor === null ? samples.indexOf(cutoff) : samples.indexOf(cursor);
  if (event.key === 'ArrowLeft') cursor=samples[Math.max(0,i-1)];
  if (event.key === 'ArrowRight') cursor=samples[Math.min(samples.length-1,i+1)];
  if (event.key === 'Home') cursor=samples[0];
  if (event.key === 'End') cursor=end;
  if (event.key === 'Escape') cursor=null;
  draw();
});
full.onclick = () => setRange(false);
future.onclick = () => setRange(true);
setRange(false);
new ResizeObserver(draw).observe(chart);

const preview = document.getElementById('preview');
const zoom = document.getElementById('zoom');
const dialog = document.querySelector('dialog');
const caption = document.getElementById('slideText');
const slides = {
  trend: [preview.getAttribute('src'),preview.alt,caption.textContent],
  records: ['project-records.png','合成样例的预测明细表','35 条预测记录按里程倒序展示，表中列出轮径值和相邻预测点之间的轮径变化量。']
};
const controls = document.querySelectorAll('[data-slide]');
for (const control of controls) {
  control.onclick = () => {
    for (const item of controls) item.setAttribute('aria-pressed',String(item===control));
    [preview.src,preview.alt,caption.textContent] = slides[control.dataset.slide];
  };
}
document.querySelector('.preview').onclick = () => {
  zoom.src = preview.src;
  zoom.alt = preview.alt;
  dialog.showModal();
};
