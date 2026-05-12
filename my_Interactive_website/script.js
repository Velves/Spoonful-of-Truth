
//The Data from the Kaggle, 80 Cereasls Dataset
const cereals = [
  {name:"100% Bran",mfr:"N",calories:70,protein:4,fat:1,sodium:130,fiber:10,carbo:5,sugars:6,rating:68.40},
  {name:"100% Natural Bran",mfr:"Q",calories:120,protein:3,fat:5,sodium:15,fiber:2,carbo:8,sugars:8,rating:33.98},
  {name:"All-Bran",mfr:"K",calories:70,protein:4,fat:1,sodium:260,fiber:9,carbo:7,sugars:5,rating:59.43},
  {name:"All-Bran Extra Fiber",mfr:"K",calories:50,protein:4,fat:0,sodium:140,fiber:14,carbo:8,sugars:0,rating:93.70},
  {name:"Almond Delight",mfr:"R",calories:110,protein:2,fat:2,sodium:200,fiber:1,carbo:14,sugars:8,rating:34.38},
  {name:"Apple Cinn. Cheerios",mfr:"G",calories:110,protein:2,fat:2,sodium:180,fiber:1.5,carbo:10.5,sugars:10,rating:29.51},
  {name:"Apple Jacks",mfr:"K",calories:110,protein:2,fat:0,sodium:125,fiber:1,carbo:11,sugars:14,rating:33.17},
  {name:"Basic 4",mfr:"G",calories:130,protein:3,fat:2,sodium:210,fiber:2,carbo:18,sugars:8,rating:37.04},
  {name:"Bran Chex",mfr:"R",calories:90,protein:2,fat:1,sodium:200,fiber:4,carbo:15,sugars:6,rating:49.12},
  {name:"Bran Flakes",mfr:"P",calories:90,protein:3,fat:0,sodium:210,fiber:5,carbo:13,sugars:5,rating:53.31},
  {name:"Cap'n Crunch",mfr:"Q",calories:120,protein:1,fat:2,sodium:220,fiber:0,carbo:12,sugars:12,rating:18.04},
  {name:"Cheerios",mfr:"G",calories:110,protein:6,fat:2,sodium:290,fiber:2,carbo:17,sugars:1,rating:50.76},
  {name:"Cinn. Toast Crunch",mfr:"G",calories:120,protein:1,fat:3,sodium:210,fiber:0,carbo:13,sugars:9,rating:19.82},
  {name:"Clusters",mfr:"G",calories:110,protein:3,fat:2,sodium:140,fiber:2,carbo:13,sugars:7,rating:40.40},
  {name:"Cocoa Puffs",mfr:"G",calories:110,protein:1,fat:1,sodium:180,fiber:0,carbo:12,sugars:13,rating:22.74},
  {name:"Corn Chex",mfr:"R",calories:110,protein:2,fat:0,sodium:280,fiber:0,carbo:22,sugars:3,rating:41.45},
  {name:"Corn Flakes",mfr:"K",calories:100,protein:2,fat:0,sodium:290,fiber:1,carbo:21,sugars:2,rating:45.86},
  {name:"Corn Pops",mfr:"K",calories:110,protein:1,fat:0,sodium:90,fiber:1,carbo:13,sugars:12,rating:35.78},
  {name:"Count Chocula",mfr:"G",calories:110,protein:1,fat:1,sodium:180,fiber:0,carbo:12,sugars:13,rating:22.40},
  {name:"Cracklin' Oat Bran",mfr:"K",calories:110,protein:3,fat:3,sodium:140,fiber:4,carbo:10,sugars:7,rating:40.45},
  {name:"Crispix",mfr:"K",calories:110,protein:2,fat:0,sodium:220,fiber:1,carbo:21,sugars:3,rating:46.90},
  {name:"Crispy Wheat Raisins",mfr:"G",calories:100,protein:2,fat:1,sodium:140,fiber:2,carbo:11,sugars:10,rating:36.18},
  {name:"Double Chex",mfr:"R",calories:100,protein:2,fat:0,sodium:190,fiber:1,carbo:18,sugars:5,rating:44.33},
  {name:"Froot Loops",mfr:"K",calories:110,protein:2,fat:1,sodium:125,fiber:1,carbo:11,sugars:13,rating:32.21},
  {name:"Frosted Flakes",mfr:"K",calories:110,protein:1,fat:0,sodium:200,fiber:1,carbo:14,sugars:11,rating:31.44},
  {name:"Frosted Mini-Wheats",mfr:"K",calories:100,protein:3,fat:0,sodium:0,fiber:3,carbo:14,sugars:7,rating:58.35},
  {name:"Fruit & Fibre",mfr:"P",calories:120,protein:3,fat:2,sodium:160,fiber:5,carbo:12,sugars:10,rating:40.92},
  {name:"Fruitful Bran",mfr:"K",calories:120,protein:3,fat:0,sodium:240,fiber:5,carbo:14,sugars:12,rating:41.02},
  {name:"Fruity Pebbles",mfr:"P",calories:110,protein:1,fat:1,sodium:135,fiber:0,carbo:13,sugars:12,rating:28.03},
  {name:"Golden Crisp",mfr:"P",calories:100,protein:2,fat:0,sodium:45,fiber:0,carbo:11,sugars:15,rating:35.25},
  {name:"Golden Grahams",mfr:"G",calories:110,protein:1,fat:1,sodium:280,fiber:0,carbo:15,sugars:9,rating:23.80},
  {name:"Grape Nuts Flakes",mfr:"P",calories:100,protein:3,fat:1,sodium:140,fiber:3,carbo:15,sugars:5,rating:52.08},
  {name:"Grape-Nuts",mfr:"P",calories:110,protein:3,fat:0,sodium:170,fiber:3,carbo:17,sugars:3,rating:53.37},
  {name:"Great Grains Pecan",mfr:"P",calories:120,protein:3,fat:3,sodium:75,fiber:3,carbo:13,sugars:4,rating:45.81},
  {name:"Honey Graham Ohs",mfr:"Q",calories:120,protein:1,fat:2,sodium:220,fiber:1,carbo:12,sugars:11,rating:21.87},
  {name:"Honey Nut Cheerios",mfr:"G",calories:110,protein:3,fat:1,sodium:250,fiber:1.5,carbo:11.5,sugars:10,rating:31.07},
  {name:"Honey-comb",mfr:"P",calories:110,protein:1,fat:0,sodium:180,fiber:0,carbo:14,sugars:11,rating:28.74},
  {name:"Just Right Nuggets",mfr:"K",calories:110,protein:2,fat:1,sodium:170,fiber:1,carbo:17,sugars:6,rating:36.52},
  {name:"Just Right Fruit Nut",mfr:"K",calories:140,protein:3,fat:1,sodium:170,fiber:2,carbo:20,sugars:9,rating:36.47},
  {name:"Kix",mfr:"G",calories:110,protein:2,fat:1,sodium:260,fiber:0,carbo:21,sugars:3,rating:39.24},
  {name:"Life",mfr:"Q",calories:100,protein:4,fat:2,sodium:150,fiber:2,carbo:12,sugars:6,rating:45.33},
  {name:"Lucky Charms",mfr:"G",calories:110,protein:2,fat:1,sodium:180,fiber:0,carbo:12,sugars:12,rating:26.73},
  {name:"Muesli Raisins Dates",mfr:"R",calories:150,protein:4,fat:3,sodium:95,fiber:3,carbo:16,sugars:11,rating:37.14},
  {name:"Mueslix Crispy",mfr:"K",calories:160,protein:3,fat:2,sodium:150,fiber:3,carbo:17,sugars:13,rating:30.31},
  {name:"Multi-Grain Cheerios",mfr:"G",calories:100,protein:2,fat:1,sodium:220,fiber:2,carbo:15,sugars:6,rating:40.11},
  {name:"Nut&Honey Crunch",mfr:"K",calories:120,protein:2,fat:1,sodium:190,fiber:0,carbo:15,sugars:9,rating:29.92},
  {name:"Nutri-Grain Al-Raisin",mfr:"K",calories:140,protein:3,fat:2,sodium:220,fiber:3,carbo:21,sugars:7,rating:40.69},
  {name:"Nutri-grain Wheat",mfr:"K",calories:90,protein:3,fat:0,sodium:170,fiber:3,carbo:18,sugars:2,rating:59.64},
  {name:"Oatmeal Raisin Crisp",mfr:"G",calories:130,protein:3,fat:2,sodium:170,fiber:1.5,carbo:13.5,sugars:10,rating:30.45},
  {name:"Post Nat. Raisin Bran",mfr:"P",calories:120,protein:3,fat:1,sodium:200,fiber:6,carbo:11,sugars:14,rating:37.84},
  {name:"Product 19",mfr:"K",calories:100,protein:3,fat:0,sodium:320,fiber:1,carbo:20,sugars:3,rating:41.50},
  {name:"Puffed Rice",mfr:"Q",calories:50,protein:1,fat:0,sodium:0,fiber:0,carbo:13,sugars:0,rating:60.76},
  {name:"Puffed Wheat",mfr:"Q",calories:50,protein:2,fat:0,sodium:0,fiber:1,carbo:10,sugars:0,rating:63.01},
  {name:"Quaker Oat Squares",mfr:"Q",calories:100,protein:4,fat:1,sodium:135,fiber:2,carbo:14,sugars:6,rating:49.51},
  {name:"Raisin Bran",mfr:"K",calories:120,protein:3,fat:1,sodium:210,fiber:5,carbo:14,sugars:12,rating:39.26},
  {name:"Raisin Nut Bran",mfr:"G",calories:100,protein:3,fat:2,sodium:140,fiber:2.5,carbo:10.5,sugars:8,rating:39.70},
  {name:"Raisin Squares",mfr:"K",calories:90,protein:2,fat:0,sodium:0,fiber:2,carbo:15,sugars:6,rating:55.33},
  {name:"Rice Chex",mfr:"R",calories:110,protein:1,fat:0,sodium:240,fiber:0,carbo:23,sugars:2,rating:41.99},
  {name:"Rice Krispies",mfr:"K",calories:110,protein:2,fat:0,sodium:290,fiber:0,carbo:22,sugars:3,rating:40.56},
  {name:"Shredded Wheat",mfr:"N",calories:80,protein:2,fat:0,sodium:0,fiber:3,carbo:16,sugars:0,rating:68.24},
  {name:"Shredded Wheat n Bran",mfr:"N",calories:90,protein:3,fat:0,sodium:0,fiber:4,carbo:19,sugars:0,rating:74.47},
  {name:"Shredded Wheat Spoon",mfr:"N",calories:90,protein:3,fat:0,sodium:0,fiber:3,carbo:20,sugars:0,rating:72.80},
  {name:"Smacks",mfr:"K",calories:110,protein:2,fat:1,sodium:70,fiber:1,carbo:9,sugars:15,rating:31.23},
  {name:"Special K",mfr:"K",calories:110,protein:6,fat:0,sodium:230,fiber:1,carbo:16,sugars:3,rating:53.13},
  {name:"Strawberry Fruit Wheats",mfr:"N",calories:90,protein:2,fat:0,sodium:15,fiber:3,carbo:15,sugars:5,rating:59.36},
  {name:"Total Corn Flakes",mfr:"G",calories:110,protein:2,fat:1,sodium:200,fiber:0,carbo:21,sugars:3,rating:38.84},
  {name:"Total Raisin Bran",mfr:"G",calories:140,protein:3,fat:1,sodium:190,fiber:4,carbo:15,sugars:14,rating:28.59},
  {name:"Total Whole Grain",mfr:"G",calories:100,protein:3,fat:1,sodium:200,fiber:3,carbo:16,sugars:3,rating:46.66},
  {name:"Triples",mfr:"G",calories:110,protein:2,fat:1,sodium:250,fiber:0,carbo:21,sugars:3,rating:39.11},
  {name:"Trix",mfr:"G",calories:110,protein:1,fat:1,sodium:140,fiber:0,carbo:13,sugars:12,rating:27.75},
  {name:"Wheat Chex",mfr:"R",calories:100,protein:3,fat:1,sodium:230,fiber:3,carbo:17,sugars:3,rating:49.79},
  {name:"Wheaties",mfr:"G",calories:100,protein:3,fat:1,sodium:200,fiber:3,carbo:17,sugars:3,rating:51.59},
  {name:"Wheaties Honey Gold",mfr:"G",calories:110,protein:2,fat:1,sodium:200,fiber:1,carbo:16,sugars:8,rating:36.19},
];

const mfrNames = {G:"General Mills",K:"Kellogg's",P:"Post",Q:"Quaker",R:"Ralston",N:"Nabisco",A:"American"};

//Box colors
const boxColors = [
  "#E8352A","#F97316","#3B82F6","#22c55e","#8B5CF6", "#EC4899","#EAB308","#06B6D4","#F43F5E","#10B981", "#6366F1","#84CC16","#F59E0B","#0EA5E9","#D946EF"
];

function sugarColor(s) {
  if (s >= 10) return "#E8352A";
  if (s >= 5)  return "#F97316";
  return "#22c55e";
}

//The shelf
function buildShelf() {
  const rows = [
    document.getElementById('shelf-row-1'),
    document.getElementById('shelf-row-2'),
    document.getElementById('shelf-row-3'),
  ];
  const chunk = Math.ceil(cereals.length / 3);
  cereals.forEach((c, i) => {
    const row = rows[Math.min(Math.floor(i / chunk), 2)];
    const color = boxColors[i % boxColors.length];
    const el = document.createElement('div');
    el.className = 'cereal-item';
    const sc = sugarColor(c.sugars);

    el.innerHTML = `
      <div class="cereal-box" style="background:${color}">
        ${c.name.slice(0,18)}
      </div>
      <div class="cereal-name-label">${c.name}</div>
      <div class="cereal-tooltip">
        <div class="tooltip-name">${c.name}</div>
        <div class="tooltip-stat"><span>Sugar</span><span style="color:${sc}">${c.sugars}g</span></div>
        <div class="tooltip-stat"><span>Calories</span><span>${c.calories}</span></div>
        <div class="tooltip-stat"><span>Fiber</span><span style="color:#22c55e">${c.fiber}g</span></div>
        <div class="tooltip-stat"><span>Protein</span><span style="color:#3B82F6">${c.protein}g</span></div>
        <div class="tooltip-stat"><span>Rating</span><span>${c.rating.toFixed(1)}</span></div>
        <div class="tooltip-stat"><span>Brand</span><span>${mfrNames[c.mfr]||c.mfr}</span></div>
      </div>`;
    row.appendChild(el);
  });
}

//Barchart
function buildBarChart() {
  const sorted = [...cereals].filter(c => c.sugars >= 0).sort((a,b) => b.sugars - a.sugars).slice(0,20);
  const max = sorted[0].sugars;
  const container = document.getElementById('bar-chart');
  sorted.forEach(c => {
    const pct = (c.sugars / max) * 100;
    const color = sugarColor(c.sugars);
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `
      <div class="bar-label">${c.name}</div>
      <div class="bar-track">
        <div class="bar-fill" data-pct="${pct}" style="background:${color};width:0%">
          <span class="bar-value">${c.sugars}g</span>
        </div>
      </div>`;
    container.appendChild(row);
  });
}

//lil bubbles
function buildBubbles() {
  const grid = document.getElementById('bubble-grid');
  const validCereals = cereals.filter(c => c.sugars >= 0);
  const maxS = Math.max(...validCereals.map(c => c.sugars));
  const minSize = 60, maxSize = 130;

  validCereals.sort((a,b) => b.sugars - a.sugars).slice(0, 30).forEach(c => {
    const ratio = c.sugars / maxS;
    const size  = minSize + ratio * (maxSize - minSize);
    const color = sugarColor(c.sugars);
    const fontSize = size * 0.22;

    const item = document.createElement('div');
    item.className = 'bubble-item';
    item.title = c.name;
    item.innerHTML = `
      <div class="bubble-circle" style="width:${size}px;height:${size}px;background:${color}">
        <div class="bubble-sugar-text" style="font-size:${fontSize}px">${c.sugars}g</div>
        <div class="bubble-unit">sugar</div>
      </div>
      <div class="bubble-label">${c.name}</div>`;
    grid.appendChild(item);
  });
}


function drawScatter(filter) {
  const canvas = document.getElementById('scatter-canvas');
  const W = canvas.offsetWidth;
  const H = 420;
  canvas.width  = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const pad = {top:30, right:30, bottom:50, left:50};
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top  - pad.bottom;

  ctx.clearRect(0,0,W,H);
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,W,H);

  const valid = cereals.filter(c => c.sugars >= 0 && c.rating > 0);
  const maxSugar  = Math.max(...valid.map(c => c.sugars));
  const maxRating = Math.max(...valid.map(c => c.rating));

  //Grid lines
  ctx.strokeStyle = '#eee';
  ctx.lineWidth = 1;
  for (let i=0; i<=5; i++) {
    const y = pad.top + plotH - (i/5)*plotH;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left+plotW, y); ctx.stroke();
    ctx.fillStyle = '#bbb';
    ctx.font = '10px DM Sans, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round((i/5)*maxRating), pad.left-6, y+4);
  }
  for (let i=0; i<=5; i++) {
    const x = pad.left + (i/5)*plotW;
    ctx.beginPath(); ctx.moveTo(x, pad.top); ctx.lineTo(x, pad.top+plotH); ctx.stroke();
    ctx.fillStyle = '#bbb';
    ctx.font = '10px DM Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(Math.round((i/5)*maxSugar)+'g', x, pad.top+plotH+18);
  }

  //Axis labels
  ctx.fillStyle = '#888';
  ctx.font = '11px DM Sans, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Sugar (g per serving)', pad.left + plotW/2, H-6);
  ctx.save();
  ctx.translate(12, pad.top + plotH/2);
  ctx.rotate(-Math.PI/2);
  ctx.fillText('Rating', 0, 0);
  ctx.restore();

  //dots
  valid.forEach(c => {
    const active = filter === 'ALL' || c.mfr === filter;
    const x = pad.left + (c.sugars / maxSugar) * plotW;
    const y = pad.top + plotH - (c.rating / maxRating) * plotH;
    const color = sugarColor(c.sugars);

    ctx.beginPath();
    ctx.arc(x, y, active ? 7 : 4, 0, Math.PI*2);
    ctx.fillStyle = active ? color : 'rgba(200,200,200,0.4)';
    ctx.fill();
    if (active) {
      ctx.strokeStyle = 'rgba(0,0,0,0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  });

  //hovering
  canvas._plotData = {valid, maxSugar, maxRating, pad, plotW, plotH, filter};
}

function initScatterHover() {
  const canvas = document.getElementById('scatter-canvas');
  const tooltip = document.getElementById('scatter-tooltip');

  canvas.addEventListener('mousemove', (e) => {
    const d = canvas._plotData;
    if (!d) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top)  * (canvas.height / rect.height);

    let hit = null;
    d.valid.forEach(c => {
      if (d.filter !== 'ALL' && c.mfr !== d.filter) return;
      const x = d.pad.left + (c.sugars / d.maxSugar) * d.plotW;
      const y = d.pad.top + d.plotH - (c.rating / d.maxRating) * d.plotH;
      if (Math.hypot(mx-x, my-y) < 12) hit = {c, x, y};
    });

    if (hit) {
      tooltip.style.opacity = '1';
      tooltip.style.left = (hit.x / canvas.width * 100) + '%';
      tooltip.style.top  = (hit.y / canvas.height * 100) + '%';
      tooltip.innerHTML = `<strong>${hit.c.name}</strong><br>Sugar: ${hit.c.sugars}g &nbsp;|&nbsp; Rating: ${hit.c.rating.toFixed(1)}`;
    } else {
      tooltip.style.opacity = '0';
    }
  });

  canvas.addEventListener('mouseleave', () => { tooltip.style.opacity = '0'; });
}

//buidling insights
function buildInsights() {
  const valid = cereals.filter(c => c.sugars >= 0);
  const avgSugar = valid.reduce((a,c) => a + c.sugars, 0) / valid.length;
  const highSugar = valid.filter(c => c.sugars >= 10);
  const lowSugar  = valid.filter(c => c.sugars < 5);
  const avgHigh = highSugar.reduce((a,c) => a + c.rating, 0) / highSugar.length;
  const avgLow  = lowSugar.reduce((a,c) => a + c.rating, 0) / lowSugar.length;
  const maxC = valid.reduce((a,c) => c.sugars > a.sugars ? c : a);

  document.getElementById('stat-avg-sugar').textContent    = avgSugar.toFixed(1) + 'g';
  document.getElementById('stat-high-sugar-rating').textContent = avgHigh.toFixed(1);
  document.getElementById('stat-low-sugar-rating').textContent  = avgLow.toFixed(1);
  document.getElementById('stat-most-sugar-name').textContent   = maxC.name;
}

//An interaction type thing, I hope this counts (fade-in + bar trigger)
let barsAnimated = false;
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');

      //Lil animation, trigger
      if (!barsAnimated && e.target.closest('#sugar-section')) {
        barsAnimated = true;
        setTimeout(() => {
          document.querySelectorAll('.bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.pct + '%';
          });
        }, 200);
      }

    }
  });
}, {threshold: 0.15});

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

//hmm
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMfr = btn.dataset.mfr;
    drawScatter(currentMfr);
  });
});


// idk if i should keep that scatter hover
buildShelf();
buildBarChart();
buildBubbles();
buildInsights();
initScatterHover();
