(function(){
  // ---- mobile nav ----
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});}
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();

  // ---- broken-image fallbacks ----
  document.querySelectorAll('img').forEach(function(i){var f=function(){
    if(i.closest('.person')){var d=document.createElement('div');d.className='avatar';d.textContent=(i.alt||'?').split(' ').map(function(w){return w[0]}).join('').slice(0,2);i.replaceWith(d);}
    else if(i.closest('.brand')){i.replaceWith(Object.assign(document.createElement('span'),{textContent:'THSJ',style:'font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-size:1.6rem;color:#630303'}));}
    else {i.style.visibility='hidden';}
  }; i.addEventListener('error',f); if(i.complete&&i.naturalWidth===0) f();});

  // ---- masthead bios: clamp long ones with a Read more toggle ----
  document.querySelectorAll('.person .bio').forEach(function(b){
    if(b.scrollHeight<190) return;
    b.classList.add('clamped');
    var btn=document.createElement('button');btn.className='more';btn.type='button';btn.textContent='Read more';btn.setAttribute('aria-expanded','false');
    btn.addEventListener('click',function(){var c=b.classList.toggle('clamped');btn.textContent=c?'Read more':'Show less';btn.setAttribute('aria-expanded',!c)});
    b.after(btn);
  });

  // ---- lined paper: draw one rule under every text line ----
  function rule(){
    document.querySelectorAll('.lined').forEach(function(box){
      box.querySelectorAll('.rule').forEach(function(r){r.remove()});
      var lh=parseFloat(getComputedStyle(box).lineHeight)||36, h=box.scrollHeight;
      for(var yy=lh-2; yy<h; yy+=lh){var r=document.createElement('div');r.className='rule';r.style.top=yy+'px';box.appendChild(r);}
    });
  }
  rule(); window.addEventListener('resize',rule); if(document.fonts) document.fonts.ready.then(rule);

  // ---- moving solid shapes (palette hex codes only) ----
  var C={amber:'#f0a548',orange:'#d57b3f',sage:'#86b272',peach:'#e3a886',maroon:'#630303',cream:'#fff7e2'};
  function burstPts(n,r1,r2){var p=[];for(var k=0;k<n*2;k++){var r=k%2?r2:r1,a=Math.PI*k/n-Math.PI/2;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1));}return p.join(' ');}
  function flower(){var d='';for(var k=0;k<=120;k++){var a=2*Math.PI*k/120,r=30+12*Math.cos(5*a);d+=(k?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1);}return d+'Z';}
  function spiral(){var d='';for(var k=0;k<=150;k++){var a=k/150*Math.PI*5,r=4+a*2.6;d+=(k?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1);}return d;}
  var S={
    burst:function(c){return '<polygon fill="'+c+'" points="'+burstPts(24,48,40)+'"/>'},
    spark:function(c){var s='';for(var k=0;k<5;k++){var a=Math.PI*k/5;s+='<line x1="'+(50+44*Math.cos(a))+'" y1="'+(50+44*Math.sin(a))+'" x2="'+(50-44*Math.cos(a))+'" y2="'+(50-44*Math.sin(a))+'"/>';}return '<g stroke="'+c+'" stroke-width="9" stroke-linecap="round">'+s+'</g>'},
    asterisk:function(c){var s='';for(var k=0;k<3;k++){var a=Math.PI*k/3+.3;s+='<line x1="'+(50+38*Math.cos(a))+'" y1="'+(50+38*Math.sin(a))+'" x2="'+(50-38*Math.cos(a))+'" y2="'+(50-38*Math.sin(a))+'"/>';}return '<g stroke="'+c+'" stroke-width="18" stroke-linecap="round">'+s+'</g>'},
    flower:function(c){return '<path d="'+flower()+'" fill="none" stroke="'+c+'" stroke-width="10" stroke-linejoin="round"/>'},
    spiral:function(c){return '<path d="'+spiral()+'" fill="none" stroke="'+c+'" stroke-width="10" stroke-linecap="round"/>'},
    zigzag:function(c){return '<polyline points="18,14 70,28 26,52 78,70 34,88" fill="none" stroke="'+c+'" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'},
    ring:function(c){return '<circle cx="50" cy="50" r="31" fill="none" stroke="'+c+'" stroke-width="16"/>'},
    rings:function(c){return '<circle cx="38" cy="40" r="24" fill="none" stroke="'+c+'" stroke-width="11"/><circle cx="62" cy="60" r="24" fill="none" stroke="'+c+'" stroke-width="11"/>'},
    sphere:function(c){return '<circle cx="50" cy="50" r="44" fill="'+c+'"/><ellipse cx="36" cy="32" rx="12" ry="8" fill="'+C.cream+'" transform="rotate(-30 36 32)"/><circle cx="56" cy="24" r="4" fill="'+C.cream+'"/>'},
    pill:function(c){return '<g transform="rotate(-25 50 50)"><rect x="8" y="32" width="84" height="36" rx="18" fill="'+c+'"/><rect x="18" y="39" width="30" height="7" rx="3.5" fill="'+C.cream+'"/></g>'},
    tube:function(c){return '<g transform="rotate(20 50 50)"><rect x="30" y="16" width="40" height="70" fill="'+c+'"/><ellipse cx="50" cy="86" rx="20" ry="8" fill="'+c+'"/><ellipse cx="50" cy="16" rx="20" ry="8" fill="'+C.maroon+'"/><ellipse cx="50" cy="16" rx="11" ry="4.5" fill="'+C.orange+'"/><rect x="36" y="26" width="6" height="52" rx="3" fill="'+C.cream+'"/></g>'},
    pebble:function(c){return '<path d="M30 12 C48 4 80 22 86 46 C92 72 70 92 46 88 C20 84 8 62 12 40 C14 26 20 16 30 12Z" fill="'+c+'"/><path d="M34 22 C44 18 56 22 60 28" fill="none" stroke="'+C.cream+'" stroke-width="5" stroke-linecap="round"/>'}
  };
  function make(o){
    var el=document.createElement('div');el.className='shape'+(o.keep?' keep':'');
    el.style.cssText='--s:'+o.s+'px;left:'+o.x+';top:'+o.y+';--d:'+(o.d||14)+'s;--dl:'+(o.dl||0)+'s;--spin:'+(o.spin||'turn')+';--sd:'+(o.sd||30)+'s';
    var inner=o.k==='cube'?'<div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>':'<svg viewBox="0 0 100 100">'+S[o.k](C[o.c])+'</svg>';
    el.innerHTML='<div class="spin">'+inner+'</div>';return el;
  }
  var HOME=[
    {k:'burst',c:'amber',s:170,x:'66%',y:'10%',spin:'turn',sd:40,keep:1},
    {k:'cube',s:90,x:'86%',y:'14%',spin:'tumble',sd:18},
    {k:'sphere',c:'sage',s:120,x:'78%',y:'52%',d:11,spin:'flipY',sd:26},
    {k:'spiral',c:'orange',s:110,x:'60%',y:'60%',d:16,dl:-4},
    {k:'rings',c:'peach',s:120,x:'90%',y:'64%',spin:'flipX',sd:20},
    {k:'asterisk',c:'sage',s:70,x:'56%',y:'22%',d:12,dl:-2,spin:'flipY',sd:16},
    {k:'pill',c:'orange',s:96,x:'72%',y:'82%',d:13,dl:-6}
  ];
  var SETS=[
    [{k:'burst',c:'sage',s:110,x:'74%',y:'14%',sd:36,keep:1},{k:'cube',s:64,x:'88%',y:'56%',spin:'tumble',sd:16},{k:'spiral',c:'amber',s:90,x:'62%',y:'52%',d:15},{k:'pill',c:'peach',s:80,x:'90%',y:'8%',spin:'flipX',sd:22}],
    [{k:'flower',c:'orange',s:120,x:'72%',y:'12%',sd:40,keep:1},{k:'sphere',c:'amber',s:84,x:'88%',y:'50%',spin:'flipY',sd:24},{k:'zigzag',c:'sage',s:90,x:'62%',y:'56%',d:12},{k:'cube',s:56,x:'92%',y:'10%',spin:'tumble',sd:14}],
    [{k:'rings',c:'amber',s:120,x:'70%',y:'16%',spin:'flipX',sd:22,keep:1},{k:'tube',c:'sage',s:90,x:'88%',y:'40%',d:13},{k:'asterisk',c:'orange',s:70,x:'62%',y:'60%',spin:'flipY',sd:18},{k:'burst',c:'peach',s:70,x:'92%',y:'8%',sd:30}]
  ];
  var hh=document.querySelector('.home-hero .wrap, .page-hero .wrap');
  if(hh){
    var box=document.createElement('div');box.className='hero-shapes';box.setAttribute('aria-hidden','true');
    var list=document.querySelector('.home-hero')?HOME:SETS[(location.pathname.length)%3];
    list.forEach(function(o){box.appendChild(make(o))});
    hh.closest('section').insertBefore(box,hh);
  }
  var GUT=[
    {k:'burst',c:'amber',s:72,x:'1.2%',y:'28%',sd:34},{k:'pill',c:'sage',s:70,x:'1.5%',y:'62%',d:16,spin:'flipX',sd:22},
    {k:'cube',s:52,x:'2.2%',y:'86%',spin:'tumble',sd:18},{k:'spiral',c:'orange',s:70,x:'94.5%',y:'34%',d:15},
    {k:'sphere',c:'peach',s:66,x:'95%',y:'66%',spin:'flipY',sd:26},{k:'asterisk',c:'sage',s:56,x:'95.5%',y:'90%',d:12,spin:'flipY',sd:16}
  ];
  var bg=document.querySelector('.bg-shapes'); if(bg) GUT.forEach(function(o){bg.appendChild(make(o))});
})();
