(function(){
const S=window.SCENARIOS, N=S.length, MAX=N*10;
const BASE='https://inunanba.github.io/call-back-first/';
const $=id=>document.getElementById(id);
let order=[],i=0,pts=0,log=[];
const RANKS=[
 [110,"Family Firewall 🛡️","You'd stop a deepfake in its tracks. Send this to someone you love."],
 [90,"Scam Spotter 🔍","Sharp instincts. A couple of tricks still got close."],
 [70,"Careful Caller 📞","Good habits forming. Remember: call back on a number you already have."],
 [40,"Almost Fooled 😬","AI scams are convincing. Play again: the habits stick fast."],
 [0,"Scam Bait 🎣","Don't worry, that's why we practise here and not with real money."]];
const rankOf=p=>RANKS.find(r=>p>=r[0]);
const ICON={call:"📞",sms:"💬",video:"🎥",app:"🏦",chat:"💬",social:"📱",web:"🌐"};
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0)}
function shuffle(a){a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function start(){
  // keep one real message early so players learn not everything is a scam
  const real=S.filter(s=>!s.scam), fake=S.filter(s=>s.scam);
  order=shuffle(fake); const r=shuffle(real);
  order.splice(2,0,r[0]); order.splice(6,0,r[1]); order.splice(10,0,r[2]);
  order=order.concat(r.slice(3));
  i=0;pts=0;log=[];render();show('play');
}
function render(){
  const s=order[i];
  $('round').textContent=(i+1)+' / '+N; $('pts').textContent=pts+' pts';
  $('barfill').style.width=(i/N*100)+'%';
  $('papp').textContent=(ICON[s.kind]||'📱')+' '+s.app;
  $('pfrom').textContent=s.from; $('psub').textContent=s.sub;
  $('pavatar').textContent=(s.from.match(/[A-Za-z]/)||['?'])[0].toUpperCase();
  $('pbody').innerHTML=s.body;
  const box=$('choices'); box.innerHTML='';
  shuffle(s.choices).forEach(c=>{const b=document.createElement('button');b.className='choice';b.textContent=c.t;b.onclick=()=>answer(s,c);box.appendChild(b)});
}
function answer(s,c){
  const gain=c.s==='best'?10:c.s==='ok'?5:0; pts+=gain; log.push({s,c});
  const v=$('verdict');
  v.className='verdict v-'+c.s;
  const label=s.scam?'This was a SCAM':'This one was REAL';
  v.innerHTML=(c.s==='best'?'Perfect move! +10':c.s==='ok'?'Close, +5':'Ouch, 0 points')+'<small>'+label+'</small>';
  $('fbtitle').textContent=c.s==='best'?'Why that works':'What happened';
  const best=s.choices.find(x=>x.s==='best');
  $('fbwhy').innerHTML=c.s==='best'?'You chose: <b>'+c.t+'</b>.':(c.why||(s.scam?'That gives the scammer exactly what they want.':'This message was genuine.'))+'<br><br>Best move: <b>'+best.t+'</b>.';
  $('tells').innerHTML=s.tells.map(t=>'<li>'+t+'</li>').join('');
  $('move').innerHTML=s.move;
  $('next').textContent=i+1<N?'Next situation →':'See my score';
  if(navigator.vibrate&&c.s==='bad')navigator.vibrate(120);
  show('feedback');
}
function next(){i++; if(i<N){render();show('play')}else end()}
function bucket(p){return Math.round(p/5)*5}
function end(){
  const r=rankOf(pts), b=bucket(pts);
  $('final').textContent=pts; $('rank').textContent=r[1]; $('rankline').textContent=r[2];
  $('shareimg').src='og/score-'+b+'.png';
  const url=BASE+'s/'+b+'.html';
  const text=`I scored ${pts}/120 on Call Back First, a 3-minute AI scam drill (voice clones, deepfake calls, fake bank texts). Rank: ${r[1]}. Can you beat me?`;
  $('sharex').href='https://x.com/intent/post?text='+encodeURIComponent(text)+'&url='+encodeURIComponent(url);
  $('sharefc').href='https://farcaster.xyz/~/compose?text='+encodeURIComponent(text)+'&embeds[]='+encodeURIComponent(url);
  $('share').onclick=async()=>{if(navigator.share){try{await navigator.share({title:'Call Back First',text,url})}catch(e){}}else{copy(text+' '+url)}};
  $('copy').onclick=()=>copy(url);
  $('reviewlist').innerHTML=log.map(({s,c})=>`<li class="r-${c.s}">${c.s==='best'?'✅':c.s==='ok'?'🟡':'❌'} ${s.from} — ${s.scam?'scam':'real'}</li>`).join('');
  try{localStorage.setItem('cbf-best',Math.max(pts,+localStorage.getItem('cbf-best')||0))}catch(e){}
  show('end');
}
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{$('copy').textContent='Copied!'},()=>prompt('Copy this link:',t))}
const W1=["purple","sleepy","giant","dancing","rusty","fuzzy","secret","tiny","golden","grumpy"],W2=["pancake","walrus","teapot","pickle","banjo","noodle","penguin","cactus","meatball","kazoo"];
function reroll(){$('word').textContent=W1[Math.random()*10|0]+' '+W2[Math.random()*10|0]}
$('start').onclick=start;$('next').onclick=next;$('again').onclick=start;$('reroll').onclick=reroll;
$('textsize').onclick=e=>{const on=document.body.classList.toggle('big');e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'A− Normal text':'A+ Bigger text';try{localStorage.setItem('cbf-big',on?'1':'')}catch(_){}}
try{if(localStorage.getItem('cbf-big')){document.body.classList.add('big');$('textsize').textContent='A− Normal text'}}catch(_){}
if(location.hash==='#play')start();
})();
