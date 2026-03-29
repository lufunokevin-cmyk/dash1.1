
const DATA = window.DASHBOARD_DATA;
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));
const money = v => `R${Number(v).toFixed(1)}m`;
const percent = v => `${Number(v).toFixed(0)}%`;
function profileLink(bank){ return `bank-${bank.id}.html`; }
function setActiveNav(){ const page=document.body.dataset.page; qsa('.menu a').forEach(a=>{ if(a.dataset.page===page) a.classList.add('active'); }); }
function buildNav(){
  const nav=qs('#site-nav'); if(!nav) return;
  nav.innerHTML=`<div class="topbar"><div class="container nav"><a class="brand" href="index.html">Energy Savings Dashboard</a>
  <nav class="menu"><a data-page="home" href="index.html">Home</a><a data-page="benchmark" href="benchmark.html">Benchmark</a><a data-page="esg" href="esg-scorecards.html">ESG Scorecards</a><a data-page="technology" href="technology-enablers.html">Technology Enablers</a><a data-page="decision" href="decision-case.html">Decision Case</a><a data-page="profiles" href="profiles.html">Profiles</a></nav></div></div>`;
  setActiveNav();
}
function renderFooter(){ const f=qs('#site-footer'); if(!f) return; f.innerHTML=`<div class="container footer"><div><strong>Energy Savings and ESG Performance Dashboard</strong></div><div>Comparative Gauteng banking benchmark scenario</div></div>`; }
function topInsights(){ const banks=[...DATA.banks]; return { highestSavings:banks.reduce((a,b)=>a.savings_total>b.savings_total?a:b), bestPayback:banks.reduce((a,b)=>a.payback<b.payback?a:b), bestUplift:banks.reduce((a,b)=>(a.esg_after-a.esg_before)>(b.esg_after-b.esg_before)?a:b), lowestCapex:banks.reduce((a,b)=>a.capex<b.capex?a:b)}; }
function maxValue(values){ return Math.max(...values, 0); }
function buildBarsSVG(opts){
  const labels=opts.labels, series=opts.series, colors=opts.colors, height=opts.height||300, moneyAxis=opts.moneyAxis||false, maxOverride=opts.maxOverride||null;
  const w=720, h=height, pad={t:24,r:22,b:58,l:52}; const plotW=w-pad.l-pad.r, plotH=h-pad.t-pad.b; const n=labels.length, groups=series.length, max=maxOverride || maxValue(series.flatMap(s=>s.values)); const groupW=plotW/n, barW=Math.min(40, (groupW*0.72)/groups);
  let svg=`<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" role="img" aria-label="chart">`;
  for(let i=0;i<=4;i++){ const y=pad.t+plotH-(plotH*i/4); const val=max*i/4; svg += `<line x1="${pad.l}" y1="${y}" x2="${w-pad.r}" y2="${y}" stroke="#dfe8ee" />`; svg += `<text x="${pad.l-10}" y="${y+4}" text-anchor="end" fill="#6d7c89" font-size="12">${moneyAxis?('R'+val.toFixed(1)+'m'):Math.round(val)}</text>`; }
  labels.forEach((lab,idx)=>{ const x0=pad.l+idx*groupW + (groupW - groups*barW)/2; series.forEach((s,si)=>{ const v=s.values[idx], bh=max? (v/max)*plotH : 0; const x=x0+si*barW, y=pad.t+plotH-bh; svg += `<rect x="${x}" y="${y}" width="${barW-4}" height="${bh}" rx="6" fill="${colors[si]}" />`; svg += `<text x="${x+(barW-4)/2}" y="${y-6}" text-anchor="middle" fill="#4f6477" font-size="11">${moneyAxis?('R'+v.toFixed(1)):v}</text>`; }); svg += `<text x="${pad.l+idx*groupW+groupW/2}" y="${h-22}" text-anchor="middle" fill="#53697c" font-size="12">${lab}</text>`; });
  return svg + `</svg>`;
}
function buildHorizontalBarsSVG(opts){
  const pairs=opts.pairs, color=opts.color||"#2a7b5f", height=opts.height||320, moneyAxis=opts.moneyAxis||false;
  const w=720,h=height,pad={t:18,r:18,b:26,l:160}; const plotW=w-pad.l-pad.r,plotH=h-pad.t-pad.b; const max=maxValue(pairs.map(p=>p.value)); const rowH=plotH/pairs.length; let svg=`<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" role="img">`;
  pairs.forEach((p,i)=>{ const y=pad.t+i*rowH+8; const bw=max? (p.value/max)*plotW : 0; svg += `<text x="${pad.l-10}" y="${y+14}" text-anchor="end" fill="#53697c" font-size="12">${p.label}</text>`; svg += `<rect x="${pad.l}" y="${y}" width="${plotW}" height="18" rx="9" fill="#edf3f6"></rect>`; svg += `<rect x="${pad.l}" y="${y}" width="${bw}" height="18" rx="9" fill="${color}"></rect>`; svg += `<text x="${pad.l+bw+8}" y="${y+14}" fill="#4f6477" font-size="12">${moneyAxis?('R'+p.value.toFixed(1)+'m'):p.value}</text>`; });
  return svg + `</svg>`;
}
function buildStackedPill(label,before,after,max=100){
  return `<div class="metric-box"><div class="label">${label}</div><div style="margin-top:10px"><div style="display:flex;justify-content:space-between;font-size:12px;color:#6d7c89"><span>Before ${before}</span><span>After ${after}</span></div><div style="margin-top:8px;background:#ecf2f6;border-radius:999px;height:10px;position:relative"><div style="width:${before/max*100}%;background:#9db0bf;height:10px;border-radius:999px;position:absolute"></div><div style="width:${after/max*100}%;background:#2a7b5f;height:10px;border-radius:999px;position:absolute;opacity:.88"></div></div></div></div>`;
}
document.addEventListener('DOMContentLoaded',()=>{ buildNav(); renderFooter(); });
