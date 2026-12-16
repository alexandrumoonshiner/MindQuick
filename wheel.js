'use strict';
// Single radial SVG renderer for all five flowers. Adapted from the radial
// outline in MindFlow v1.1: no rings, dyads, zoom or navigation engine.
const MQ_NS='http://www.w3.org/2000/svg';
const MQ_LANDING=[{id:'S',label:'S',accessible:'Stimul',slot:0,color:'#FFEB3B'},{id:'P',label:'P',accessible:'Percepție',slot:1,color:'#66BB6A'},{id:'E',label:'E',accessible:'Emoție',slot:2,color:'#42A5F5'},{id:'R',label:'R',accessible:'Reacție',slot:3,color:'#EF5350'}];
function svgNode(parent,tag,attrs={}){const e=document.createElementNS(MQ_NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));parent.append(e);return e;}
function petalPath(slot,count){
  const a=-90+slot*360/count, half=180/count;
  // Broader middle of each petal improves primary-only label legibility.
  const samples=[[18,1],[60,1],[110,1],[150,1],[185,.91],[220,.68],[255,.35],[290,0]];
  const pt=(r,frac,sign)=>{const t=(a+half*frac*sign)*Math.PI/180;return [+(r*Math.cos(t)).toFixed(2),+(r*Math.sin(t)).toFixed(2)];};
  const dense=[];for(let i=1;i<samples.length;i++){const [r0,f0]=samples[i-1],[r1,f1]=samples[i];for(let j=0;j<12;j++){const t=j/12;dense.push([r0+(r1-r0)*t,f0+(f1-f0)*t]);}}dense.push(samples.at(-1));
  const pts=dense.map(([r,f])=>pt(r,f,-1)).concat(dense.slice(0,-1).reverse().map(([r,f])=>pt(r,f,1)));
  return 'M'+pts.map(p=>p.join(',')).join(' L')+' A18,18 0 0 0 '+pts[0].join(',')+' Z';
}
function contrast(hex){const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.179?'#000000':'#ffffff';}
function drawQuickFlower(host,items,{title,selected=[],onSelect,landing=false}={}){
  const svg=svgNode(host,'svg',{viewBox:'-306 -306 612 612',class:'flower',role:'group','aria-label':title});
  const count=items.length;
  let pointerValid=true;const verifyPoint=(cx,cy)=>{const p=svg.createSVGPoint();p.x=cx;p.y=cy;const q=p.matrixTransform(svg.getScreenCTM().inverse());pointerValid=Math.hypot(q.x,q.y)>=18&&Math.hypot(q.x,q.y)<=290&&!!document.elementFromPoint(cx,cy)?.closest('.petal');};
  svg.addEventListener('pointerdown',e=>verifyPoint(e.clientX,e.clientY),true);
  svg.addEventListener('touchstart',e=>{if(e.touches.length===1){const t=e.touches[0];verifyPoint(t.clientX,t.clientY);}else pointerValid=false;},{capture:true,passive:true});
  for(const item of [...items].sort((a,b)=>a.slot-b.slot)){
    const angle=-90+item.slot*360/count, a=angle*Math.PI/180, x=158*Math.cos(a),y=158*Math.sin(a),marked=selected.includes(item.id);
    const g=svgNode(svg,'g',{class:'petal'+(marked?' captured':''),role:'button',tabindex:'0','aria-label':(item.accessible||item.label)+(marked?', înregistrat':''),'data-id':item.id,'data-slot':item.slot});
    const path=svgNode(g,'path',{d:petalPath(item.slot,count),fill:item.color,stroke:marked?'var(--mark)':'var(--petal-edge)','stroke-width':marked?5:1.6,'stroke-linejoin':'round',class:'petal-shape'});
    // Labels are in the broad part of the petal, in the radial direction
    // for the two horizontal petals and horizontal elsewhere. Text never
    // forms a separate hit target. Long words shrink to the available width.
    const rows=landing?[item.label]:item.label.includes('-')?item.label.split(/(?<=-)/):item.label.split(' ');
    const width=landing?210:(item.slot===2||item.slot===6?175:item.slot%2?124:108);
    const size=landing?66:Math.min(26,width/(Math.max(...rows.map(s=>s.length))*.57));
    const text=svgNode(g,'text',{x,y,'text-anchor':'middle','font-size':size,'font-weight':700,fill:contrast(item.color),'aria-hidden':'true',class:'petal-label','pointer-events':'none'});
    rows.forEach((s,i)=>{const t=svgNode(text,'tspan',{x,y:y+(i-(rows.length-1)/2)*size*1.12+size*.33});t.textContent=s;});
    if(marked&&landing){const r=225,cx=r*Math.cos(a),cy=r*Math.sin(a);svgNode(g,'circle',{cx,cy,r:11,fill:'var(--mark)','pointer-events':'none'});const t=svgNode(g,'text',{x:cx,y:cy+5,'font-size':15,'font-weight':800,'text-anchor':'middle',fill:'var(--mark-text)','aria-hidden':'true','pointer-events':'none'});t.textContent='✓';}
    // SVG groups carry the accessible button role; the full filled path
    // is the pointer target. No action on gaps, tips outside, or centre.
    g.addEventListener('click',e=>{if(e.detail===0||pointerValid)onSelect(item);});
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)onSelect(item);}});
  }
  const center=svgNode(svg,'circle',{r:18,fill:'var(--bg)','pointer-events':'all','aria-hidden':'true'});center.addEventListener('click',e=>e.stopPropagation());
  return svg;
}
