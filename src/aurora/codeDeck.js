export function buildCodeDeck(root) {
  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // token helper: [class, text]
  const L = (...toks) => toks.map(t => t[0] ? `<span class="${t[0]}">${esc(t[1])}</span>` : esc(t[1])).join('');

  const MAIN = [
    L(['c','// src/main/java/dev/aashish/OrderService.java']),
    L(['k','import '],['t','org.springframework.web.bind.annotation'],['p','.*;']),
    L(['k','import '],['t','reactor.core.publisher'],['p','.Mono;']),
    '',
    L(['p','@'],['t','RestController']),
    L(['p','@'],['t','RequestMapping'],['p','('],['s','"/api/v1/orders"'],['p',')']),
    L(['k','public class '],['t','OrderService'],['p',' {']),
    L(['p','  @'],['t','Autowired'],['p',' '],['t','KafkaTemplate'],['p','<'],['t','String'],['p',', '],['t','Order'],['p','> bus;']),
    '',
    L(['p','  @'],['t','PostMapping']),
    L(['k','  public '],['t','Mono'],['p','<'],['t','Order'],['p','> '],['f','place'],['p','('],['t','Order'],['p',' o) {']),
    L(['n','    cache'],['p','.'],['f','put'],['p','(o.'],['f','id'],['p','(), o, '],['num','300'],['p',');']),
    L(['k','    return '],['n','repo'],['p','.'],['f','save'],['p','(o).'],['f','doOnNext'],['p','(bus::'],['f','emit'],['p',');']),
    L(['p','  }']),
    L(['p','}'])
  ];

  const SIDE = [
    L(['c','# infra/deploy.yaml']),
    L(['n','replicas'],['p',': '],['num','6']),
    L(['n','image'],['p',': '],['s','ghcr.io/aashish/orders:2.4']),
    L(['n','p99_latency'],['p',': '],['s','"48ms"']),
    L(['n','uptime'],['p',': '],['s','"99.98%"'])
  ];

  const WINDOWS = [
    { cls:'main', path:'<b>OrderService</b>.java', lang:'java', lines:MAIN,
      x:'74%', y:'40%', w:'min(40vw,540px)', z:'40px', ry:'-19deg', rx:'7deg', rz:'-1.4deg', fs:'10.5px', dur:'9.4s', delay:'0s', op:1,
      vh:'232px', sdur:'26s' },
    { cls:'side', path:'<b>deploy</b>.yaml', lang:'yaml', lines:SIDE,
      x:'79%', y:'76%', w:'min(23vw,290px)', z:'110px', ry:'-24deg', rx:'9deg', rz:'2deg', fs:'9.5px', dur:'7.6s', delay:'.9s', op:.97,
      vh:'92px', sdur:'17s' }
  ];

  const CHIPS = [
    {t:'kafka · 1.2M events/day', c:'255,77,225', x:'55%', y:'17%', z:'90px',  ry:'-12deg', dur:'6.8s', delay:'.4s'},
    {t:'k8s · 24 pods',           c:'69,172,240', x:'56%', y:'67%', z:'120px', ry:'-10deg', dur:'7.4s', delay:'1.3s'},
    {t:'redis · 98% hit-rate',    c:'69,240,160', x:'90%', y:'14%', z:'70px',  ry:'-26deg', dur:'8.2s', delay:'.7s'}
  ];

  root.innerHTML = '';

  const glow = document.createElement('div');
  glow.className = 'deck-glow';
  root.appendChild(glow);

  WINDOWS.forEach(w=>{
    const el = document.createElement('div');
    el.className = 'code-win ' + w.cls;
    el.style.cssText = `--x:${w.x};--y:${w.y};--w:${w.w};--z:${w.z};--ry:${w.ry};--rx:${w.rx};--rz:${w.rz};--fs:${w.fs};--dur:${w.dur};--delay:${w.delay};--op:${w.op};--vh:${w.vh};--sdur:${w.sdur};width:var(--w)`;
    // one continuously scrolling stream: the block is duplicated so the loop is seamless
    const rows = w.lines.map((ln,i)=>
      `<div class="cw-row cw-code"><span class="ln">${i+1}</span><span class="tx">${ln || '&nbsp;'}`+
      `${i===w.lines.length-1?'<i class="cw-caret"></i>':''}</span></div>`).join('');
    el.innerHTML =
      `<div class="cw-bar"><i class="cw-dot"></i><i class="cw-dot y"></i><i class="cw-dot g"></i>`+
      `<span class="cw-path">${w.path}</span><span class="cw-lang">${w.lang}</span></div>`+
      `<div class="cw-body"><div class="cw-view"><div class="cw-stream">${rows}${rows}</div></div></div>`+
      `<div class="cw-scan"></div><div class="cw-edge"></div>`;
    root.appendChild(el);
  });


  CHIPS.forEach(c=>{
    const el = document.createElement('div');
    el.className = 'code-chip';
    el.style.cssText = `--x:${c.x};--y:${c.y};--z:${c.z};--ry:${c.ry};--dur:${c.dur};--delay:${c.delay};--c-rgb:${c.c}`;
    el.textContent = c.t;
    root.appendChild(el);
  });
}
