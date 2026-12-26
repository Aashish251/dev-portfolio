export function paintSpace(c, state) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  let W,H,stars=[],nebulae=[],shooters=[],raf=null,mx=0,my=0,tmx=0,tmy=0,skip=false;

  // low-power: render into a smaller backing store (CSS upscales it)
  function size(){ const s = state.perf ? .6 : 1; W=c.width=innerWidth*s; H=c.height=innerHeight*s; }
  function build(){
    stars=[]; nebulae=[]; shooters=[];
    // layered starfield: depth drives size, brightness, parallax
    const count = state.perf ? 170 : 520;
    for(let i=0;i<count;i++){
      const d = Math.random();
      stars.push({
        x:Math.random()*W, y:Math.random()*H,
        r:.4 + d*1.6,
        depth:.2 + d*.8,
        tw:Math.random()*Math.PI*2,
        twSpeed:.002 + Math.random()*.004,
        hue:Math.random()>.85 ? 'violet' : (Math.random()>.6 ? 'cyan' : 'white')
      });
    }
    // nebula clouds — deep electric blue + subtle cyan with faint violet accents
    nebulae = [
      {x:.38, y:.46, r:.52, col:[47,107,255],  a:.11, pulse:Math.random()*6, drift:.00016, phase:0},
      {x:.46, y:.60, r:.34, col:[69,200,240],  a:.08, pulse:Math.random()*6, drift:.00022, phase:2},
      {x:.60, y:.38, r:.30, col:[124,58,237],  a:.08, pulse:Math.random()*6, drift:.00018, phase:4},
      {x:.20, y:.75, r:.26, col:[0,120,255],   a:.07, pulse:Math.random()*6, drift:.00025, phase:1}
    ];
  }
  function nebulaBlob(n, t, light){
    const px = n.x*W + Math.sin(t*n.drift + n.phase)*W*.02 + mx*24*n.r;
    const py = n.y*H + Math.cos(t*n.drift*.8 + n.phase)*H*.02 + my*18*n.r;
    const rad = n.r*Math.min(W,H) * (1 + .05*Math.sin(t*.0006 + n.pulse));
    const pulse = .8 + .2*Math.sin(t*.0009 + n.pulse);
    const al = light ? n.a*.45 : n.a;
    const g = ctx.createRadialGradient(px,py,0, px,py,rad);
    const [r,gc,b] = n.col;
    g.addColorStop(0, `rgba(${r},${gc},${b},${al*pulse})`);
    g.addColorStop(.45, `rgba(${r},${gc},${b},${al*.45*pulse})`);
    g.addColorStop(1, `rgba(${r},${gc},${b},0)`);
    ctx.fillStyle=g;
    ctx.beginPath(); ctx.arc(px,py,rad,0,7); ctx.fill();
  }
  function draw(){
    const t = performance.now();
    const light = !!state.light;
    // sky fill
    if(light){
      const g = ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,'#f9f3fd'); g.addColorStop(1,'#eaddf5');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    } else {
      // deep space fill
      const g = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W,H)*.85);
      g.addColorStop(0,'#130618'); g.addColorStop(1,'#09030a');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    }
    // smooth parallax
    mx += (tmx-mx)*.04; my += (tmy-my)*.04;
    // nebulae (additive glow in dark, soft tint in light)
    ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
    for(const n of nebulae) nebulaBlob(n,t,light);
    ctx.globalCompositeOperation='source-over';
    // stars
    for(const s of stars){
      s.tw += s.twSpeed*16;
      const tw = .55 + .45*Math.sin(s.tw);
      const x = s.x + mx*30*s.depth, y = s.y + my*22*s.depth;
      ctx.beginPath(); ctx.arc(x,y,s.r,0,7);
      if(light){ ctx.fillStyle=`rgba(116,70,150,${.5*tw})`; ctx.fill(); continue; }
      if(s.hue==='violet') ctx.fillStyle=`rgba(250,139,233,${.75*tw})`;
      else if(s.hue==='cyan') ctx.fillStyle=`rgba(140,255,190,${.85*tw})`;
      else ctx.fillStyle=`rgba(255,255,255,${.9*tw})`;
      if(s.r>1.4 && !state.perf){ ctx.shadowColor='rgba(0,255,102,.9)'; ctx.shadowBlur=6*tw; }
      ctx.fill(); ctx.shadowBlur=0;
    }
    // occasional shooting star
    if(!state.perf && shooters.length<2 && Math.random()>.996){
      shooters.push({x:Math.random()*W*.8+W*.1, y:Math.random()*H*.3,
        vx:-(4+Math.random()*4), vy:2+Math.random()*2, life:1});
    }
    for(let i=shooters.length-1;i>=0;i--){
      const s = shooters[i];
      s.x+=s.vx; s.y+=s.vy; s.life-=.02;
      if(s.life<=0){ shooters.splice(i,1); continue; }
      const tl = ctx.createLinearGradient(s.x,s.y, s.x-s.vx*10, s.y-s.vy*10);
      const sc = light ? '0,110,170' : '0,229,255';
      tl.addColorStop(0,`rgba(${sc},${(light?.5:.8)*s.life})`);
      tl.addColorStop(1,`rgba(${sc},0)`);
      ctx.strokeStyle=tl; ctx.lineWidth=1.4;
      ctx.beginPath(); ctx.moveTo(s.x,s.y); ctx.lineTo(s.x-s.vx*10, s.y-s.vy*10); ctx.stroke();
    }
  }
  function loop() {
    if (document.hidden) return;
    if (state.rm || !state.perf || !skip) draw();
    skip = !skip;
    if (!state.rm) raf = requestAnimationFrame(loop);
  }
  function restart() {
    cancelAnimationFrame(raf);
    size();
    build();
    loop();
  }
  function move(event) {
    tmx = (event.clientX / innerWidth - .5) * state.motion;
    tmy = (event.clientY / innerHeight - .5) * state.motion;
  }
  restart();
  window.addEventListener('resize', restart);
  document.addEventListener('visibilitychange', restart);
  if (!state.rm) window.addEventListener('pointermove', move);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', restart);
    document.removeEventListener('visibilitychange', restart);
    window.removeEventListener('pointermove', move);
  };
}
