// Line 19 inline script
document.documentElement.classList.add('js');

// Lines 1409-1710+ - The complete inline script block
(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,io='IntersectionObserver' in window;

/* ── HERO CYBER MESH & RADAR CANVAS ── */
var cv=$('#net'),cx=cv.getContext('2d'),W=0,H=0,N=[],P=[],R=[],mx=-999,my=-999,run=false,hv=true,L=145;
function size(){
  var D=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect();
  W=r.width;H=r.height;
  cv.width=W*D;cv.height=H*D;
  cx.setTransform(D,0,0,D,0,0);
  var n=W<700?36:74;L=W<700?110:155;
  while(N.length<n){
    N.push({
      x:Math.random()*W,y:Math.random()*H,
      vx:(Math.random()-.5)*.34,vy:(Math.random()-.5)*.34,
      hub:Math.random()<.18,ph:Math.random()*6.28
    });
  }
  N.length=n;
  draw();
}
function draw(){
  cx.clearRect(0,0,W,H);
  var i,j,a,b,d;
  /* Edges + interactive pointer laser links */
  cx.lineWidth=1;
  for(i=0;i<N.length;i++){
    a=N[i];
    for(j=i+1;j<N.length;j++){
      b=N[j];
      d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<L){
        var al=.26*(1-d/L);
        cx.strokeStyle=(a.hub||b.hub)?'rgba(0,163,255,'+al+')':'rgba(0,229,160,'+al+')';
        cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
      }
    }
    if(mx>-500){
      d=Math.hypot(a.x-mx,a.y-my);
      if(d<195){
        cx.strokeStyle='rgba(0,229,160,'+(.58*(1-d/195))+')';
        cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mx,my);cx.stroke();
      }
    }
  }
  /* Subtle targeting circle around pointer in hero */
  if(mx>-500&&!rm){
    cx.strokeStyle='rgba(0,163,255,.14)';
    cx.beginPath();cx.arc(mx,my,48,0,6.283);cx.stroke();
  }
  /* Nodes */
  for(i=0;i<N.length;i++){
    a=N[i];
    var pulse=.55+.35*Math.sin(a.ph);
    if(a.hub){
      cx.strokeStyle='rgba(0,163,255,'+(pulse*.45)+')';
      cx.beginPath();cx.arc(a.x,a.y,5.5,0,6.283);cx.stroke();
      cx.fillStyle='rgba(0,163,255,.9)';
      cx.beginPath();cx.arc(a.x,a.y,2.2,0,6.283);cx.fill();
    }else{
      cx.fillStyle='rgba(0,229,160,'+(pulse*.85)+')';
      cx.beginPath();cx.arc(a.x,a.y,1.6,0,6.283);cx.fill();
    }
  }
  /* Traveling data packets with comet tails */
  for(i=0;i<P.length;i++){
    var p=P[i];
    a=N[p.a];b=N[p.b];
    if(!a||!b)continue;
    var px=a.x+(b.x-a.x)*p.t,py=a.y+(b.y-a.y)*p.t;
    var t0=Math.max(0,p.t-.16),tx=a.x+(b.x-a.x)*t0,ty=a.y+(b.y-a.y)*t0;
    var grad=cx.createLinearGradient(tx,ty,px,py);
    grad.addColorStop(0,'rgba(0,229,160,0)');
    grad.addColorStop(1,p.c);
    cx.strokeStyle=grad;cx.lineWidth=2;
    cx.beginPath();cx.moveTo(tx,ty);cx.lineTo(px,py);cx.stroke();
    cx.fillStyle=p.c;
    cx.beginPath();cx.arc(px,py,2.6,0,6.283);cx.fill();
  }
  /* Sonar radar waves on click */
  cx.lineWidth=1.4;
  for(i=0;i<R.length;i++){
    var rw=R[i];
    cx.strokeStyle='rgba(0,229,160,'+rw.a+')';
    cx.beginPath();cx.arc(rw.x,rw.y,rw.r,0,6.283);cx.stroke();
    cx.strokeStyle='rgba(0,163,255,'+(rw.a*.6)+')';
    cx.beginPath();cx.arc(rw.x,rw.y,rw.r*.65,0,6.283);cx.stroke();
  }
}
function step(){
  if(!run)return;
  var i,n,d,dx,dy;
  for(i=0;i<N.length;i++){
    n=N[i];
    n.x+=n.vx;n.y+=n.vy;n.ph+=.03;
    if(n.x<0||n.x>W)n.vx*=-1;
    if(n.y<0||n.y>H)n.vy*=-1;
    if(mx>-500){
      dx=n.x-mx;dy=n.y-my;d=Math.hypot(dx,dy);
      if(d>12&&d<140){
        n.x+=(dx/d)*.35;n.y+=(dy/d)*.35;
      }
    }
  }
  P=P.filter(function(p){
    p.t+=.016;
    return p.t<1&&N[p.a]&&N[p.b]&&Math.hypot(N[p.a].x-N[p.b].x,N[p.a].y-N[p.b].y)<L*1.15;
  });
  if(P.length<8&&Math.random()<.08){
    var a=Math.floor(Math.random()*N.length);
    var b=N.findIndex(function(node,k){return k!==a&&Math.hypot(node.x-N[a].x,node.y-N[a].y)<L*.95});
    if(b>-1)P.push({a:a,b:b,t:0,c:Math.random()<.35?'#00a3ff':'#00e5a0'});
  }
  R=R.filter(function(rw){rw.r+=4.5;rw.a*=.945;return rw.a>.02});
  draw();
  requestAnimationFrame(step);
}
function go(){
  var want=hv&&!document.hidden&&!rm;
  if(want&&!run){run=true;requestAnimationFrame(step)}
  else if(!want)run=false;
}
size();addEventListener('resize',size);
var hero=$('#home');
document.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY});
document.documentElement.addEventListener('pointerleave',function(){mx=my=-999});
document.addEventListener('pointerdown',function(e){
  if(rm)return;
  var cxp=e.clientX,cyp=e.clientY;
  R.push({x:cxp,y:cyp,r:8,a:.75});
  if(N.length>2){
    for(var k=0;k<3;k++){
      var a=Math.floor(Math.random()*N.length),b=N.findIndex(function(nd,idx){return idx!==a&&Math.hypot(nd.x-N[a].x,nd.y-N[a].y)<L});
      if(b>-1)P.push({a:a,b:b,t:0,c:'#00a3ff'});
    }
  }
});
document.addEventListener('visibilitychange',go);
hv=true;go();
if(io)new IntersectionObserver(function(es){
  const isIntersecting=es[0].isIntersecting;
  document.documentElement.classList.toggle('lens-on',isIntersecting);
  if(isIntersecting)document.querySelector('#cursor-wrap')?.classList.add('in-lens');
  else document.querySelector('#cursor-wrap')?.classList.remove('in-lens');
}).observe($('#photography'));

/* ── SCROLL PROGRESS & PARALLAX ── */
var hin=$('#hin'),tk=false;
addEventListener('scroll',function(){
  if(tk)return;tk=true;
  requestAnimationFrame(function(){
    tk=false;
    var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    $('#pg').style.transform='scaleX('+(h>0?y/h:0)+')';
    if(!rm&&y<innerHeight*1.2)hin.style.transform='translateY('+y*.12+'px)';
  });
},{passive:true});

/* ── REVEAL OBSERVER ── */
var rvs=$$('.rv');
if(io){
  rvs.forEach(function(el){
    var s=$$('.rv',el.parentNode).filter(function(n){return n.parentNode===el.parentNode});
    el.style.transitionDelay=(s.indexOf(el)%3)*90+'ms';
  });
  var ro=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('show');ro.unobserve(e.target)}
    });
  },{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  rvs.forEach(function(el){ro.observe(el)});
}else rvs.forEach(function(el){el.classList.add('show')});

/* ── NAV + PHOTOGRAPHY ATMOSPHERE ── */
var nav=$('#nav'),bg=$('.burger');
function menu(o){
  nav.classList.toggle('open',o);
  bg.setAttribute('aria-expanded',String(!!o));
  bg.textContent=o?'Close':'Menu';
}
bg.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
var links=$$('a',nav),map={};
links.forEach(function(a){
  map[a.getAttribute('href').slice(1)]=a;
  a.addEventListener('click',function(){menu(false)});
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&nav.classList.contains('open'))menu(false);
});
if(io){
  var so=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        var id=e.target.id;if(!id)return;
        links.forEach(function(a){a.classList.remove('on');a.removeAttribute('aria-current')});
        var a=map[id];
        if(a){a.classList.add('on');a.setAttribute('aria-current','true')}
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  $$('main section').forEach(function(s){so.observe(s)});
  new IntersectionObserver(function(es){
    document.body.classList.toggle('warm',es[0].isIntersecting);
  },{rootMargin:'-38% 0px -38% 0px'}).observe($('#photography'));
}
/* ── PHISHSHIELD INTERACTIVE WORKFLOW ── */
var S=[
  ['Submit a URL','You paste a link into the web form. Every check below starts from that one string.'],
  ['Read the address','URL length, suspicious keywords, special characters, and whether the link uses HTTPS.'],
  ['Follow the trail','Redirects, plus IP and domain information, including how old the domain is.'],
  ['Check the certificate','SSL certificate analysis, which surfaces the certificate details behind the site.'],
  ['Ask reputation sources','VirusTotal results, WHOIS lookup and blacklist indicators.'],
  ['Report the risk','The signals are combined into a phishing-risk assessment.']
];
var sl=$('#stg'),sp=$('#stp'),fbar=$('#flow-bar');
S.forEach(function(s,i){
  var b=document.createElement('button');
  b.setAttribute('role','tab');
  var ic=document.createElement('i');
  b.appendChild(ic);
  b.appendChild(document.createTextNode(s[0]));
  b.addEventListener('click',function(){sel(i,false)});
  b.addEventListener('keydown',function(e){
    var k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
    if(k){e.preventDefault();sel((i+k+S.length)%S.length,true)}
  });
  sl.appendChild(b);
});
function sel(i,f){
  $$('[role=tab]',sl).forEach(function(b,k){
    b.setAttribute('aria-selected',k===i?'true':'false');
    b.tabIndex=k===i?0:-1;
    if(k===i&&f)b.focus();
  });
  var H=[['s','h','p'],['s','p'],['h'],['s','h'],['h'],['s','h','p']][i];
  $$('.url span').forEach(function(s){s.classList.toggle('hl',H.indexOf(s.getAttribute('data-k'))>-1)});
  if(fbar)fbar.style.width=((i+1)/S.length*100)+'%';
  sp.replaceChildren();
  var stg=document.createElement('span');stg.className='mono acc';stg.textContent='STAGE '+String(i+1).padStart(2,'0')+' / '+String(S.length).padStart(2,'0');
  var h4=document.createElement('h4');h4.textContent=S[i][0];
  var p=document.createElement('p');p.textContent=S[i][1];
  sp.appendChild(stg);sp.appendChild(h4);sp.appendChild(p);
}
sel(0,false);

/* ── SECURITY LAB TERMINAL NOTES ── */
var T={
  'Cybersecurity fundamentals':['the core ideas: confidentiality, integrity and availability, common threats, and how defenses layer together.','the base every lab and project builds on.'],
  'Networking':['how data moves: IP addresses, ports, TCP handshakes and DNS lookups.','goal: read network traffic instead of guessing at it.'],
  'Linux and shell':['moving around files, permissions and processes from the command line.','used during my Codways internship and in Kali Linux.'],
  'Phishing and URLs':['look-alike domains, risky keywords, very young domains, mismatched certificates.','applied in: PhishShield.'],
  'SSL/TLS and DNS':['certificates tie a domain to a key; DNS and WHOIS show what a name points to and who registered it.','studying how both get abused, and what defenders look for.'],
  'Traffic and scanning tools':['Wireshark for reading packets, Nmap for discovering hosts and open ports.','practice rule: only on labs and systems I am allowed to test.'],
  'Web security':['SQL injection: how unsafe queries leak data, and how safer query handling prevents it.','also earned a certificate in SQL Injection Attack.']
};
var tl=$('#topics'),tp=$('#tp'),tTitle=$('#term-title');
function show(k,btn){
  $$('button',tl).forEach(function(b){b.setAttribute('aria-pressed',b===btn?'true':'false')});
  tp.replaceChildren();
  if(tTitle)tTitle.textContent='notes@kali:~/lab/'+k.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  var cmdSpan=document.createElement('span');
  var promptB=document.createElement('b');promptB.textContent='$';
  cmdSpan.appendChild(promptB);
  cmdSpan.appendChild(document.createTextNode(' notes --topic "'+k.toLowerCase()+'"'));
  tp.appendChild(cmdSpan);
  T[k].forEach(function(line,idx){
    var s=document.createElement('span');
    s.textContent='> '+line;
    s.style.animationDelay=(rm?0:(idx+1)*360)+'ms';
    if(idx===T[k].length-1){
      var curEl=document.createElement('i');curEl.className='term-cursor';curEl.setAttribute('aria-hidden','true');
      s.appendChild(curEl);
    }
    tp.appendChild(s);
  });
}
Object.keys(T).forEach(function(k,i){
  var b=document.createElement('button');
  b.textContent=k;b.setAttribute('aria-pressed','false');
  b.addEventListener('click',function(){show(k,b)});
  tl.appendChild(b);
  if(i===0)show(k,b);
});

/* ── TRYHACKME STREAK MATRIX + COUNTER ── */
var sk=$('#streak'),thmCount=$('#thm-count');
for(var q=0;q<200;q++){
  var c=document.createElement('i');
  c.style.transitionDelay=(rm?0:q*6)+'ms';
  c.style.setProperty('--lv',(.58+((q*37)%42)/100).toFixed(2));
  c.title='Day '+(q+1);
  sk.appendChild(c);
}
var pl=document.createElement('i');pl.className='plus';pl.title='Ongoing streak';sk.appendChild(pl);
function animCount(){
  if(!thmCount||rm)return;
  var start=null,dur=1150;
  function frame(ts){
    if(!start)start=ts;
    var p=Math.min((ts-start)/dur,1),e=1-Math.pow(1-p,3);
    thmCount.textContent=Math.round(e*200)+'+';
    if(p<1)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ── PROJECT CARDS HOVER EFFECT ── */
var cards=$$('.project-card');
cards.forEach(function(card){
  card.addEventListener('mouseenter',function(){
    card.style.boxShadow='0 0 25px rgba(0,229,160,0.4)';
  });
  card.addEventListener('mouseleave',function(){
    card.style.boxShadow='';
  });
});

/* ── SOCIAL LINKS HOVER ── */
var socials=$$('.social-link');
socials.forEach(function(link){
  link.addEventListener('mouseenter',function(){
    link.style.paddingRight='12px';
    link.style.transition='padding-right 0.3s';
  });
  link.addEventListener('mouseleave',function(){
    link.style.paddingRight='';
  });
});

// ── CYBER TACTICAL CURSOR & TRAIL ──
const html=document.documentElement;
const cursorFx=document.getElementById('cursor-fx');
const cursorWrap=document.getElementById('cursor-wrap');
let curOn=false;
function initCursor(){
  if(!cursorFx||!cursorWrap)return;
  curOn=true;
  html.classList.add('cur-active');
  cursorFx.classList.add('cur-on');
  cursorWrap.classList.add('cur-on');
  document.addEventListener('pointermove',function(e){
    cursorWrap.style.left=e.clientX+'px';
    cursorWrap.style.top=e.clientY+'px';
  });
}
initCursor();
})();
