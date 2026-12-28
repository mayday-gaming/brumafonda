// ===================== PROFONDITÀ: OCCLUSIONE, ABISSI, RIFLESSI, LUCE, PRIMO PIANO =====================
let camZ=1;
function camPunch(z){ camZ=Math.max(camZ,z); }

// ombre di contatto sul pavimento accanto a muri e rocce (cotte nella cache della stanza)
const AO_TALL='#HRZDF';
function applyAO(g){
 const tall=(x,y)=>{ const c=tileAt(x,y); return c!==null&&AO_TALL.includes(c); };
 for(let ty=0;ty<CH;ty++) for(let tx=0;tx<CW;tx++){
  const c=room.grid[ty][tx]; if(AO_TALL.includes(c)||c==='G'||c==='W') continue;
  const x=tx*TS, y=ty*TS;
  const band=(x0,y0,x1,y1,w,h,a)=>{ const gr=g.createLinearGradient(x0,y0,x1,y1); gr.addColorStop(0,`rgba(40,22,60,${a})`); gr.addColorStop(1,'rgba(40,22,60,0)'); g.fillStyle=gr; g.fillRect(x0<x1?x0:x1,y0<y1?y0:y1,w,h); };
  if(tall(tx,ty-1)) band(x,y,x,y+15,TS,15,0.34);
  if(tall(tx-1,ty)) band(x,y,x+9,y,9,TS,0.22);
  if(tall(tx+1,ty)) band(x+TS,y,x+TS-9,y,9,TS,0.22);
  if(tall(tx,ty+1)) band(x,y+TS,x,y+TS-5,TS,5,0.16);
 }
}

// abissi con parallasse: polvere e brillii che scorrono più lenti del giocatore
function drawPits(g){
 if(!room.pits){ room.pits=[]; for(let ty=0;ty<CH;ty++) for(let tx=0;tx<CW;tx++) if(room.grid[ty][tx]==='G') room.pits.push([tx,ty]);
  let s=7; for(const ch of room.key) s=(s*31+ch.charCodeAt(0))>>>0; const r=()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; };
  room.pitStars=Array.from({length:70},()=>({x:r()*VW*1.3-VW*0.15,y:r()*VH*1.3-VH*0.15,d:0.04+r()*0.14,s:0.6+r()*1.6,p:r()*6})); }
 if(!room.pits.length) return;
 g.save(); g.beginPath(); for(const [tx,ty] of room.pits) g.rect(tx*TS,ty*TS,TS,TS); g.clip();
 const ox=(P.x-VW/2), oy=(P.y-VH/2);
 const fog=g.createLinearGradient(0,0,0,VH); fog.addColorStop(0,'rgba(60,40,110,.18)'); fog.addColorStop(1,'rgba(20,10,40,.05)'); g.fillStyle=fog; g.fillRect(0,0,VW,VH);
 for(const st of room.pitStars){ const x=st.x-ox*st.d, y=st.y-oy*st.d+Math.sin(T*0.4+st.p)*3; const a=0.25+0.35*Math.sin(T*1.3+st.p)**2;
  g.fillStyle=st.d>0.12?`rgba(200,180,255,${a})`:`rgba(140,120,200,${a*0.7})`; circ(g,x,y,st.s*(st.d*5)); g.fill(); }
 // pareti interne in prospettiva: più si è lontani, più il bordo superiore "scende"
 for(const [tx,ty] of room.pits){ if(tileAt(tx,ty-1)==='G') continue; const x=tx*TS, y=ty*TS, k=clamp((P.y-y)/VH,-0.5,1);
  const h=14+k*6; const gr=g.createLinearGradient(0,y,0,y+h); gr.addColorStop(0,room.w==='ow'?'rgba(110,90,70,.9)':'rgba(90,70,110,.9)'); gr.addColorStop(1,'rgba(10,6,20,0)'); g.fillStyle=gr; g.fillRect(x,y,TS,h); }
 g.restore();
}

// riflessi nell'acqua sotto chi sta sulla riva
function hasWaterNear(x,y){ if(!room.hasWater) return false; const tx=Math.floor(x/TS), ty=Math.floor((y+4)/TS); for(let dy=0;dy<=2;dy++) for(let dx=-1;dx<=1;dx++) if(tileAt(tx+dx,ty+dy)==='W') return true; return false; }
function drawReflection(g,x,y,fn){
 if(!hasWaterNear(x,y)) return;
 const tx=Math.floor(x/TS), ty=Math.floor((y+4)/TS);
 g.save(); g.beginPath(); for(let dy=0;dy<=2;dy++) for(let dx=-1;dx<=1;dx++) if(tileAt(tx+dx,ty+dy)==='W') g.rect((tx+dx)*TS,(ty+dy)*TS,TS,TS); g.clip();
 g.globalAlpha=0.28; g.translate(Math.sin(T*2.4+y*0.1)*1.3,0); g.translate(0,y+3); g.scale(1,-0.72); g.translate(0,-(y+3));
 personNoShadow=true; try{ fn(); }finally{ personNoShadow=false; }
 g.restore(); g.globalAlpha=1;
}

// raggi di luce volumetrici
function drawGodRays(g){
 const w=room.w; let col=null, n=0;
 if(w==='ow'&&room.dark<0.4){ col='255,244,210'; n=4; } else if(w==='d3'){ col='255,230,180'; n=3; } else if(w==='d4'){ col='220,255,220'; n=4; } else if(w==='d2'){ col='170,230,255'; n=2; }
 if(!n) return;
 g.save(); g.globalCompositeOperation='screen';
 for(let i=0;i<n;i++){ const x0=((i*157+T*6)%(VW+200))-120, wdt=28+i*14, a=(0.05+0.035*Math.sin(T*0.7+i*1.9))*(w==='ow'?1:1.3);
  const gr=g.createLinearGradient(x0,0,x0+110,VH); gr.addColorStop(0,`rgba(${col},${a*1.6})`); gr.addColorStop(0.7,`rgba(${col},${a*0.6})`); gr.addColorStop(1,`rgba(${col},0)`);
  g.fillStyle=gr; g.beginPath(); g.moveTo(x0,-10); g.lineTo(x0+wdt,-10); g.lineTo(x0+wdt+150,VH+10); g.lineTo(x0+150,VH+10); g.closePath(); g.fill(); }
 g.restore();
}

// primo piano: rami e radici in controluce + bokeh sfocato, con parallasse inversa
const BOKEH=Array.from({length:7},(_,i)=>({x:Math.random()*VW,y:Math.random()*VH,r:14+Math.random()*26,s:4+Math.random()*8,p:Math.random()*6}));
function drawForeground(g){
 const w=room.w, ox=-(P.x-VW/2)*0.05, oy=-(P.y-VH/2)*0.04;
 const leafy=w==='ow'&&(room.trees||[]).length>6, vines=w==='d1'||w==='d4';
 g.save();
 if(leafy||vines){ g.translate(ox,oy);
  const col=w==='d1'?'rgba(40,24,50,.55)':w==='d4'?'rgba(20,50,30,.5)':'rgba(18,40,26,.5)';
  g.fillStyle=col;
  for(const [cx,dir] of [[-6,1],[VW+6,-1]]){ const sw=Math.sin(T*0.9+cx)*3;
   g.strokeStyle=col; g.lineWidth=4; g.beginPath(); g.moveTo(cx,-4); g.quadraticCurveTo(cx+dir*60,18+sw,cx+dir*120,6+sw*1.5); g.stroke();
   for(let i=0;i<22;i++){ const t=i/22, bx=cx+dir*(t*120), by=-4+Math.sin(t*3.1)*20*t+sw*t*1.5+(i%2?6:-4), a=dir*(0.6+Math.sin(T*1.6+i)*0.15)+(i%2?0.9:-0.9);
    g.save(); g.translate(bx,by); g.rotate(a); g.beginPath(); g.ellipse(9,0,10-t*4,4.2-t*1.2,0,0,6.28); g.fill(); g.restore(); } }
  if(vines){ g.strokeStyle=col; g.lineWidth=3; for(let i=0;i<6;i++){ const x=40+i*86+Math.sin(i*3)*20, len=24+((i*37)%30)+Math.sin(T*1.2+i)*4; g.beginPath(); g.moveTo(x,-4); g.quadraticCurveTo(x+Math.sin(T+i)*6,len*0.6,x+Math.sin(T*1.3+i)*3,len); g.stroke(); circ(g,x+Math.sin(T*1.3+i)*3,len,3.5); g.fill(); } }
  g.translate(-ox,-oy); }
 // bokeh: macchie di luce fuori fuoco davanti alla scena
 g.globalCompositeOperation='screen';
 const bc=w==='ow'?'255,250,220':w==='d1'?'220,170,255':w==='d2'?'160,230,255':w==='d4'?'200,255,200':'255,220,170';
 for(const b of BOKEH){ const x=((b.x+T*b.s+ox*3)%(VW+80)+VW+80)%(VW+80)-40, y=b.y+Math.sin(T*0.5+b.p)*12+oy*3; const a=0.05+0.04*Math.sin(T*0.8+b.p);
  const gr=g.createRadialGradient(x,y,0,x,y,b.r); gr.addColorStop(0,`rgba(${bc},${a})`); gr.addColorStop(0.7,`rgba(${bc},${a*0.8})`); gr.addColorStop(1,`rgba(${bc},0)`); g.fillStyle=gr; circ(g,x,y,b.r); g.fill(); }
 g.restore();
}

// vasi nei dungeon: si rompono con la pertica e lasciano cadere premi
function placePots(){
 if(room.w==='ow') return;
 const isWall=(x,y)=>{ const c=tileAt(x,y); return c==='#'||c===null; };
 const busy=new Set(ents.map(e=>Math.floor(e.x/TS)+','+Math.floor((e.y-6)/TS)));
 let n=0;
 for(let ty=1;ty<CH-1&&n<4;ty++) for(let tx=1;tx<CW-1&&n<4;tx++){
  if(room.grid[ty][tx]!==room.floor) continue;
  if(!((isWall(tx,ty-1)||isWall(tx,ty+1))&&(isWall(tx-1,ty)||isWall(tx+1,ty)))) continue;
  let bad=false; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ const c=tileAt(tx+dx,ty+dy); if(c&&'EJDCKpOXYG[]ZsQvV'.includes(c)) bad=true; }
  if(bad||busy.has(tx+','+ty)||blockAt(tx,ty)||hash(tx,ty,99)<0.3) continue;
  room.grid[ty][tx]='v'; n++;
 }
}
function drawPot(g,x,y,tx,ty){ const h=hash(tx,ty,7), col=room.w==='d2'?['#4f8a9a','#7ab8c4']:room.w==='d4'?['#6a9a5a','#9cc884']:room.w==='d3'?['#a07040','#d0a060']:['#8a5a6a','#b88a9a'];
 g.fillStyle='rgba(40,22,60,.35)'; ell(g,x+17,y+27,11,4); g.fill();
 g.fillStyle=col[0]; g.beginPath(); g.moveTo(x+10,y+9); g.quadraticCurveTo(x+3,y+18,x+8,y+26); g.lineTo(x+24,y+26); g.quadraticCurveTo(x+29,y+18,x+22,y+9); g.closePath(); g.fill(); g.strokeStyle=OL; g.lineWidth=1.2; g.stroke();
 g.fillStyle=col[1]; g.beginPath(); g.ellipse(x+16,y+9,7,2.6,0,0,6.28); g.fill(); g.stroke(); g.fillStyle='#2a1a2a'; g.beginPath(); g.ellipse(x+16,y+9,4.5,1.5,0,0,6.28); g.fill();
 g.strokeStyle='rgba(255,255,255,.3)'; g.lineWidth=2; g.beginPath(); g.moveTo(x+10,y+13); g.quadraticCurveTo(x+8,y+18,x+10,y+23); g.stroke();
 g.strokeStyle='rgba(0,0,0,.2)'; g.lineWidth=1; g.beginPath(); g.moveTo(x+8,y+17+h*4); g.lineTo(x+24,y+17+h*4); g.stroke(); }
function breakPot(tx,ty){
 room.grid[ty][tx]=room.floor; AU.sfx('shatter'); camPunch(1.012);
 const col=room.w==='d2'?'#4f8a9a':room.w==='d4'?'#6a9a5a':room.w==='d3'?'#a07040':'#8a5a6a';
 for(let i=0;i<14;i++) addPart({x:tx*TS+16,y:ty*TS+18,vx:rand(-120,120),vy:rand(-170,-30),life:rand(0.5,0.9),col:pick([col,'#2a1a2a','#e8d8c8']),size:rand(2,4.5),type:'glass',g:420});
 addPart({x:tx*TS+16,y:ty*TS+18,vx:0,vy:0,life:0.6,col:'rgba(220,200,180,.7)',size:10,type:'splat'});
 const r=Math.random(); if(r<0.4) ents.push(mkEnt('shell',tx*TS+16,ty*TS+22,{val:r<0.06?5:1})); else if(r<0.6&&S.hp<S.maxhp) ents.push(mkEnt('heart',tx*TS+16,ty*TS+22));
}
