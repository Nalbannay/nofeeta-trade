{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const K='nofeeta-trade-v1';
let S={};try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){S={}}
S.inputs=S.inputs||{};S.journal=Array.isArray(S.journal)?S.journal:[];S.actual=Array.isArray(S.actual)?S.actual:[];
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const pf=s=>{const v=parseFloat(String(s??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.').replace(/[,\s]/g,''));return isFinite(v)?v:NaN};
const n=id=>pf($(id).value);
const f=(v,d=2)=>isFinite(v)?v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'—';
const usd=v=>(v<0?'-':'')+'$'+f(Math.abs(v));
const sgn=v=>(v>0?'+':'')+usd(v);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const empty=t=>`<div class="empty">${t}</div>`;
const N=v=>`<span class="num">${v}</span>`;
const kwNow=()=>{const d=new Date(Date.now()+180*60000);return d};
const todayKW=()=>kwNow().toISOString().slice(0,10);
const cs=()=>{const v=n('g-cs');return v>0?v:100};

/* ---------- icons ---------- */
const I={
calc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="2.5" width="14" height="19" rx="3"/><rect x="8" y="5.5" width="8" height="4" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" stroke-width="2.4" stroke-linecap="round"/></svg>',
levels:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 5h18M3 10h12M3 15h18M3 20h9"/><circle cx="18" cy="10" r="2"/></svg>',
coins:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="9" cy="6" rx="6" ry="2.5"/><path d="M3 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M3 10v4c0 1.4 2.7 2.5 6 2.5M3 14v4c0 1.4 2.7 2.5 6 2.5"/><path d="M17 21V12M14 15l3-3 3 3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3z"/><path d="M5 18a3 3 0 0 1 3-3h11M9 7h6M9 10.5h4"/></svg>',
chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3.5" width="19" height="17" rx="3"/><path d="M6 16l4-5 3 3 5-6"/></svg>',
cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4" stroke-linecap="round"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" stroke-width="2.4" stroke-linecap="round"/></svg>',
news:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v10a2 2 0 0 1-4 0M7.5 9h6M7.5 12.5h6M7.5 16h4" stroke-linecap="round"/></svg>',
school:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/></svg>',
dict:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14"/></svg>',
globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/></svg>',
dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M12 7v7M9 11.5l3 3 3-3"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke-linecap="round"/></svg>',
gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke-linecap="round"/></svg>',
bar:'<svg viewBox="0 0 40 40" width="30" height="30"><path d="M6 28 L16 22 L34 25 L24 31Z" fill="#7a5a1a"/><path d="M6 28 L16 22 L16 18 L6 24Z" fill="#e8bf62"/><path d="M16 22 L34 25 L34 21 L16 18Z" fill="#c99a3b"/><path d="M6 24 L16 18 L34 21 L24 27Z" fill="#f3d58e"/></svg>'
};

/* ---------- persistence of inputs ---------- */
const KEEP=['g-cs','l-cap','l-entry','l-sl','l-tp','l-amt','l-risk','b-com','b-swap','b-cur','s-eq','s-mg','s-buy','s-sell','s-cur','s-so','s-mc','r-loss','r-risk','r-rr','cp-cap','cp-ret','cp-n','cp-per','cp-target','v-h','v-l','v-o','v-c','v-p','v-ch','v-zf','v-zt','v-tol','v-note'];
KEEP.forEach(i=>{if(S.inputs[i]!=null&&$(i))$(i).value=S.inputs[i]});
if(S.inputs['g-cs']==null&&pf(S.cs)>0)$('g-cs').value=S.cs;

/* ---------- TradingView ---------- */
const tvDone={};let tickStale=false,hidAt=0;
// iPhone freezes the moving strip after the app sleeps or the tab is hidden, so rebuild it on return
document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();return}if(hidAt&&Date.now()-hidAt>5000){if(view==='home')tvTicker(true);else tickStale=true}});
addEventListener('pageshow',e=>{if(e.persisted&&view==='home')tvTicker(true)});
function tv(id,script,cfg,force){const el=$(id);if(!el||(tvDone[id]&&!force))return;tvDone[id]=1;
  const box=document.createElement('div');box.className='tradingview-widget-container';if(el.style.height)box.style.height='100%';
  box.innerHTML='<div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div>';el.replaceChildren(box);
  const s=document.createElement('script');s.src='https://s3.tradingview.com/external-embedding/embed-widget-'+script+'.js';s.async=true;s.text=JSON.stringify(cfg);box.appendChild(s)}
const TVB={colorTheme:'dark',isTransparent:true,locale:'ar_AE'};
const tvTicker=force=>tv('tv-ticker','ticker-tape',{...TVB,locale:'en',symbols:[{proName:'OANDA:XAUUSD',title:'الذهب'},{proName:'OANDA:XAGUSD',title:'الفضة'},{proName:'CAPITALCOM:DXY',title:'الدولار DXY'},{proName:'FX:EURUSD',title:'EUR/USD'},{proName:'FX:GBPUSD',title:'GBP/USD'},{proName:'BITSTAMP:BTCUSD',title:'بيتكوين'}],showSymbolLogo:true,displayMode:'adaptive'},force);
const tvMini=()=>tv('tv-mini','mini-symbol-overview',{...TVB,symbol:'OANDA:XAUUSD',width:'100%',height:'100%',dateRange:'1D',trendLineColor:'rgba(220,176,76,1)',underLineColor:'rgba(220,176,76,0.15)',underLineBottomColor:'rgba(220,176,76,0)',chartOnly:false,noTimeScale:false});
let chartSym='OANDA:XAUUSD';
const tvAdv=force=>tv('tv-adv','advanced-chart',{autosize:true,symbol:chartSym,interval:'15',timezone:'Asia/Kuwait',theme:'dark',style:'1',locale:'ar_AE',backgroundColor:'rgba(16,14,10,1)',gridColor:'rgba(49,43,32,0.6)',allow_symbol_change:true,hide_side_toolbar:false,calendar:false,support_host:'https://www.tradingview.com'},force);
let newsMode='gold';
const tvNews=force=>tv('tv-news','timeline',{...TVB,feedMode:newsMode==='gold'?'symbol':'all_symbols',symbol:'OANDA:XAUUSD',displayMode:'regular',width:'100%',height:'100%'},force);
const tvCal=()=>tv('tv-cal','events',{...TVB,width:'100%',height:'100%',importanceFilter:'0,1',countryFilter:'us,eu,gb,cn,jp'});
const tvMkt=()=>tv('tv-mkt','market-overview',{...TVB,dateRange:'1D',showChart:true,width:'100%',height:'100%',plotLineColorGrowing:'rgba(220,176,76,1)',plotLineColorFalling:'rgba(239,107,95,1)',belowLineFillColorGrowing:'rgba(220,176,76,0.12)',belowLineFillColorFalling:'rgba(239,107,95,0.12)',symbolActiveColor:'rgba(220,176,76,0.12)',
  tabs:[{title:'المعادن',symbols:[{s:'OANDA:XAUUSD',d:'الذهب'},{s:'OANDA:XAGUSD',d:'الفضة'},{s:'OANDA:XPTUSD',d:'البلاتين'}]},{title:'العملات',symbols:[{s:'FX:EURUSD'},{s:'FX:GBPUSD'},{s:'FX:USDJPY'},{s:'CAPITALCOM:DXY',d:'مؤشر الدولار'}]},{title:'المؤشرات',symbols:[{s:'FOREXCOM:SPXUSD',d:'S&P 500'},{s:'FOREXCOM:NSXUSD',d:'Nasdaq 100'},{s:'FOREXCOM:DJI',d:'Dow 30'}]},{title:'كريبتو',symbols:[{s:'BITSTAMP:BTCUSD',d:'بيتكوين'},{s:'BITSTAMP:ETHUSD',d:'إيثيريوم'}]}]});

/* ---------- router ---------- */
const VIEWS=['home','journal','analysis','learn','more'];
let view='home',asub=S.asub||'brief',csub=S.csub||'lot';
function go(path,replace){const [v,sub]=String(path).split('/');
  if(!VIEWS.includes(v))return;
  view=v;$$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));$$('.tabbar button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  $('top').classList.remove('sub');
  if(v==='home'){tvTicker(tickStale);tickStale=false;tvMini()}else tickStale=true
  if(v==='analysis'){if(['brief','calc','compound','chart'].includes(sub))asub=sub;showA()}
  if(v==='more')showPage(sub||'menu');
  if(v==='learn'&&['basics','dict','guide'].includes(sub))showL(sub);
  if(v==='journal'&&sub==='new'){openSheet()}
  const h='#'+v+(v==='analysis'?'-'+asub:v==='more'&&sub&&sub!=='menu'?'-'+sub:'');
  if(location.hash!==h)history[replace?'replaceState':'pushState'](null,'',h);
  window.scrollTo(0,0)}
function fromHash(){const h=location.hash.slice(1);if(!h)return 'home';const [v,s]=h.split('-');return v+(s?'/'+s:'')}
window.addEventListener('popstate',()=>go(fromHash(),true));

function showA(){$$('#atabs .chip').forEach(b=>b.classList.toggle('on',b.dataset.a===asub));$$('#v-analysis .subpanel').forEach(p=>p.classList.toggle('on',p.id==='a-'+asub));S.asub=asub;save();
  if(asub==='chart')tvAdv();if(asub==='compound')requestAnimationFrame(draw);if(asub==='calc')showC()}
function showC(){$$('#ctabs .chip').forEach(b=>b.classList.toggle('on',b.dataset.c===csub));$$('.cpanel').forEach(p=>p.classList.toggle('on',p.id==='c-'+csub));S.csub=csub;save()}

/* ---------- HOME ---------- */
function greet(){const h=kwNow().getUTCHours();$('greet').textContent=(h<12?'صباح الخير، ':'مساء الخير، ')+(S.name||'Nofeeta');$('brandName').textContent=S.name||'Nofeeta';
  $('today').textContent=new Date().toLocaleDateString('ar-KW-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuwait'})}
const SES=[{n:'سيدني',tz:'Australia/Sydney',o:7,c:16},{n:'طوكيو',tz:'Asia/Tokyo',o:9,c:18},{n:'لندن',tz:'Europe/London',o:8,c:17},{n:'نيويورك',tz:'America/New_York',o:8,c:17}];
function tzOff(tz,d){try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(d).map(x=>[x.type,x.value]));
  return Math.round((Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute)-Math.floor(d.getTime()/60000)*60000)/60000)}catch(e){return 0}}
const hm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const dur=m=>m>=1440?`${Math.floor(m/1440)} يوم و${Math.floor(m%1440/60)} س`:`${Math.floor(m/60)} س ${m%60} د`;
function sessions(){const now=new Date(),kw=(now.getUTCHours()*60+now.getUTCMinutes()+180)%1440;
  const st=SES.map(s=>{const off=tzOff(s.tz,now),loc=new Date(now.getTime()+off*60000),wd=loc.getUTCDay(),mins=loc.getUTCHours()*60+loc.getUTCMinutes();
    const open=wd>=1&&wd<=5&&mins>=s.o*60&&mins<s.c*60,kO=((s.o*60-off+180)%1440+1440)%1440,kC=((s.c*60-off+180)%1440+1440)%1440;
    let nx=0;if(!open)for(let m=1;m<=8*1440;m++){const t=new Date(loc.getTime()+m*60000),w=t.getUTCDay();if(w>=1&&w<=5&&t.getUTCHours()*60+t.getUTCMinutes()===s.o*60){nx=m;break}}
    const left=open?s.c*60-mins:0;return {...s,open,kO,kC,nx,left,prog:open?(mins-s.o*60)/((s.c-s.o)*60):0}});
  const inR=(m,a,b)=>a<b?m>=a&&m<b:m>=a||m<b,L=st[2],Y=st[3];let ov=[];for(let m=0;m<1440;m++)if(inR(m,L.kO,L.kC)&&inR(m,Y.kO,Y.kC))ov.push(m);
  let hot='';if(ov.length){let a=ov[0],b=ov[0];for(const m of ov){if(m===b+1||m===a)b=m}hot=`${hm(a)} – ${hm(b+1)}`}
  const seg=(a,b)=>a<b?[[a,b]]:[[a,1440],[0,b]];
  const rows=st.map(s=>`<div class="row ${s.open?'open':''}"><span>${s.n}</span>${seg(s.kO,s.kC).map(([a,b])=>`<i style="left:${a/14.4}%;width:${(b-a)/14.4}%"></i>`).join('')}</div>`).join('');
  const openN=st.filter(s=>s.open).map(s=>s.n),next=st.filter(s=>!s.open).sort((a,b)=>a.nx-b.nx)[0];
  $('sessions').innerHTML=`<div class="ses-now"><div><h2 style="font-size:20px">جلسات الأسواق</h2><small>بتوقيت الكويت</small></div><span class="clock num">${hm(kw)}</span></div>
  <div class="tl"><div class="now" style="left:${kw/14.4}%" data-t="الحين"></div>${rows}<div class="ax"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>
  <div class="ses-g">${st.map(s=>`<div><b>${s.n}</b><span class="st ${s.open?'ok':'mute'}">${s.open?'مفتوحة الحين · باقي '+dur(s.left):'مسكرة · تفتح بعد '+dur(s.nx)}</span><div class="hr num">${hm(s.kO)} – ${hm(s.kC)}</div></div>`).join('')}</div>
  ${hot?`<div class="warn gold-hot">أقوى حركة للذهب لما لندن ونيويورك مفتوحين مع بعض: <b class="num" style="color:var(--gold)">${hot}</b> بتوقيت الكويت.</div>`:''}
  <p class="note" style="margin-top:10px">${openN.length?'مفتوح الحين: '+openN.join('، '):'كل الجلسات مسكرة الحين'}${next?` · الجاية: ${next.n} بعد ${dur(next.nx)}`:''}</p>`}
const TILES=[['حجم العقد','analysis/calc','calc','lot'],['إحاطتي اليومية','analysis/brief','levels'],['سجلّي','journal','book'],['الربح التراكمي','analysis/compound','coins'],['الشارت','analysis/chart','chart'],['التقويم الاقتصادي','more/cal','cal'],['الأخبار','more/news','news'],['الأسواق','more/markets','globe'],['تعلّم','learn','school']];
$('tiles').innerHTML=TILES.map(t=>`<button class="tile" data-go="${t[1]}"${t[3]?` data-c="${t[3]}"`:''}><span class="ic">${I[t[2]]}</span>${t[0]}</button>`).join('');

/* ---------- JOURNAL ---------- */
const csFor=s=>/XAU/.test(s)?cs():/XAG/.test(s)?5000:/\/(USD|JPY)/.test(s)&&!/BTC/.test(s)?100000:1;
const pnlOf=t=>{const m=pf(t.pnl);if(isFinite(m))return m;const e=pf(t.entry),x=pf(t.exit),l=pf(t.lots);if(e>0&&x>0&&l>0){let v=(x-e)*(t.side==='buy'?1:-1)*l*csFor(t.sym);if(/JPY/.test(t.sym))v/=x;return v}return NaN};
const rOf=t=>{const e=pf(t.entry),x=pf(t.exit),sl=pf(t.sl);if(e>0&&x>0&&sl>0&&e!==sl)return (x-e)*(t.side==='buy'?1:-1)/Math.abs(e-sl);return NaN};
const STL={open:['info','مفتوحة'],win:['ok','رابحة ✓'],loss:['bad','خاسرة'],be:['mid','تعادل']};
function card(t){const tps=(t.tp||[]).map(pf),has=tps.some(isFinite),p=pnlOf(t),r=rOf(t),stl=STL[t.status]||STL.open,hit=+t.hit||0;
  const d=t.date?new Date(t.date+'T12:00:00').toLocaleDateString('ar-KW-u-nu-latn',{day:'numeric',month:'long',year:'numeric'}):'';
  return `<div class="tc ${t.side}"><div class="tc-h"><div class="coin">${I.bar}</div><div><h3>${esc(t.sym)}</h3><div class="sub">${d}${pf(t.lots)>0?' · '+f(pf(t.lots))+' لوت':''}</div></div><span class="badge side ${t.side}">${t.side==='buy'?'شراء ▲':'بيع ▼'}</span></div>
  <div class="tc-m"><span class="badge ${stl[0]}">${stl[1]}</span>${isFinite(p)?`<span class="badge ${p>=0?'ok':'bad'}"><span class="num">${sgn(p)}</span></span>`:''}${isFinite(r)?`<span class="badge mid"><span class="num">${(r>0?'+':'')+f(r,1)}R</span></span>`:''}</div>
  <div class="boxes"><div><span>الدخول</span><b>${f(pf(t.entry))}</b></div><div class="sl"><span>وقف الخسارة</span><b>${isFinite(pf(t.sl))?f(pf(t.sl)):'—'}</b></div></div>
  ${has?`<div class="tps">${tps.map((v,i)=>`<div class="t ${i<hit?'hit':''}"><span class="d">${i<hit?'✓':i+1}</span>الهدف ${i+1}<b>${isFinite(v)?f(v):'—'}</b></div>`).join('')}</div>`:''}
  ${isFinite(pf(t.exit))?`<p class="tc-n">سعر الخروج: <span class="num">${f(pf(t.exit))}</span></p>`:''}
  ${t.notes?`<p class="tc-n">${esc(t.notes)}</p>`:''}
  <div class="tc-a"><button data-edit="${t.id}">تعديل</button><button data-delt="${t.id}">حذف</button></div></div>`}
let jf='all';
function journal(){const J=S.journal.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.id>a.id?1:-1));
  const closed=J.filter(t=>t.status!=='open'),w=closed.filter(t=>t.status==='win').length,l=closed.filter(t=>t.status==='loss').length;
  const net=closed.map(pnlOf).filter(isFinite).reduce((a,b)=>a+b,0),rs=closed.map(rOf).filter(isFinite),avgR=rs.length?rs.reduce((a,b)=>a+b,0)/rs.length:NaN;
  $('jstats').innerHTML=`<div><span>الصفقات</span><b>${J.length}</b></div><div><span>نسبة النجاح</span><b>${w+l?f(w/(w+l)*100,0)+'%':'—'}</b></div><div><span>صافي الربح</span><b class="${net<0?'neg':net>0?'pos':''}">${closed.length?sgn(net):'—'}</b></div><div><span>متوسط R</span><b>${isFinite(avgR)?f(avgR,2):'—'}</b></div>`;
  const L=J.filter(t=>jf==='all'||t.status===jf);
  $('jlist').innerHTML=L.length?L.map(card).join(''):empty(J.length?'ما فيه صفقات بهالفلتر':'ما سجلتي ولا صفقة للحين.<br>اضغطي «+ صفقة» وسجلي أول وحدة.');
  const last=J[0];$('home-last').innerHTML=last?card(last):`<div class="card">${empty('سجلج فاضي. أول صفقة تسجلينها تطلع هني.')}<button class="btn wide" data-go="journal/new">+ سجلي أول صفقة</button></div>`}
let editing=null,stAuto=true;
function autoStatus(){if(!stAuto)return;const e=pf($('t-entry').value),x=pf($('t-exit').value),m=pf($('t-pnl').value);
  const v=isFinite(m)?m:e>0&&x>0?(x-e)*(segVal('t-side')==='sell'?-1:1):NaN;
  $('t-status').value=!isFinite(v)?'open':v>0?'win':v<0?'loss':'be'}
const setSeg=(id,v)=>$$('#'+id+' button').forEach(b=>b.classList.toggle('on',b.dataset.v===String(v)));
const segVal=id=>($$('#'+id+' button.on')[0]||{}).dataset?.v;
function openSheet(id){const t=S.journal.find(x=>x.id===id);editing=t?t.id:null;
  $('tsheet-h').textContent=t?'تعديل الصفقة':'صفقة جديدة';
  setSeg('t-side',t?t.side:'buy');$('t-sym').value=t?t.sym:'XAU/USD';$('t-date').value=t?t.date:todayKW();
  ['entry','sl','lots','exit','pnl','notes'].forEach(k=>$('t-'+k).value=t?t[k]??'':'');
  for(let i=0;i<4;i++)$('t-tp'+(i+1)).value=t&&t.tp?t.tp[i]??'':'';
  $('t-status').value=t?t.status:'open';setSeg('t-hit',t?+t.hit||0:0);stAuto=!t||t.man===false||(t.man==null&&t.status==='open');autoStatus();
  $('tsheet').classList.add('on');document.body.style.overflow='hidden';setTimeout(()=>{const ae=document.activeElement;if(!ae||!$('tsheet').contains(ae)||ae.tagName==='BUTTON')$('t-entry').focus()},50)}
function closeSheet(){$('tsheet').classList.remove('on');document.body.style.overflow=''}
function saveTrade(){const e=pf($('t-entry').value);if(!(e>0)){$('t-entry').focus();$('t-entry').style.borderColor='var(--red)';return}
  const t={id:editing||Date.now().toString(36),side:segVal('t-side')||'buy',sym:$('t-sym').value,date:$('t-date').value||todayKW(),entry:$('t-entry').value,sl:$('t-sl').value,tp:[1,2,3,4].map(i=>$('t-tp'+i).value),lots:$('t-lots').value,status:$('t-status').value,man:!stAuto,exit:$('t-exit').value,pnl:$('t-pnl').value,hit:+segVal('t-hit')||0,notes:$('t-notes').value.slice(0,2000)};
  const i=S.journal.findIndex(x=>x.id===t.id);if(i>=0)S.journal[i]=t;else S.journal.push(t);save();closeSheet();$('t-entry').style.borderColor='';journal();if(view!=='journal')go('journal')}

/* ---------- ANALYSIS: brief ---------- */
const ladder=(m,ttl)=>{m=m.filter(x=>isFinite(x.v)).sort((a,b)=>b.v-a.v);let h='';m.forEach((x,i)=>{if(i)h+=`<div class="gap">فرق ${f(m[i-1].v-x.v)}$</div>`;h+=`<div class="rung ${x.c||''}"><i></i><span>${x.t}</span><b>${f(x.v)}</b></div>`});return `<div class="ladder"><div class="lt">${ttl}</div>${h}</div>`};
function brief(){const H=n('v-h'),L=n('v-l'),O=n('v-o'),C=n('v-c'),el=$('brief-res');S.bias=segVal('v-bias')||'side';
  if(!(H>0&&L>0&&C>0&&H>=L)){el.innerHTML=empty('اكتبي قمة وقاع وإغلاق أمس (القمة أكبر من القاع)');return}
  const P=n('v-p')>0?n('v-p'):C,tol=n('v-tol')>0?n('v-tol'):3,R=H-L,cur={v:P,t:n('v-p')>0?'السعر الحالي':'إغلاق أمس',c:'cur'};
  const PP=(H+L+C)/3,classic=[{v:H+2*(PP-L),t:'R3'},{v:PP+R,t:'R2'},{v:2*PP-L,t:'R1'},{v:PP,t:'المحور P'},{v:2*PP-H,t:'S1'},{v:PP-R,t:'S2'},{v:L-2*(H-PP),t:'S3'}];
  const Rg=R*1.1,cam=[[2,'R4 · اختراق'],[4,'R3 · ارتداد'],[6,'R2'],[12,'R1']].map(([d,t])=>({v:C+Rg/d,t})).concat([[12,'S1'],[6,'S2'],[4,'S3 · ارتداد'],[2,'S4 · كسر']].map(([d,t])=>({v:C-Rg/d,t})));
  const q=Math.sqrt(C),gan=[[1,'180°'],[.75,'135°'],[.5,'90°'],[.25,'45°']].flatMap(([k,a])=>[{v:(q+k)**2,t:'+'+a},{v:(q-k)**2,t:'−'+a}]);
  let dm=[];if(O>0){const X=C<O?H+2*L+C:C>O?2*H+L+C:H+L+2*C;dm=[{v:X/2-L,t:'القمة المتوقعة'},{v:X/4,t:'المحور'},{v:X/2-H,t:'القاع المتوقع'}]}
  const ch=n('v-ch'),zf=n('v-zf'),zt=n('v-zt');
  const all=[...classic.map(x=>({...x,src:'المحور الكلاسيكي'})),...cam.map(x=>({...x,src:'كاماريلا'})),...gan.map(x=>({...x,src:'جان'})),...dm.map(x=>({...x,src:'ديمارك'}))];
  if(ch>0)all.push({v:ch,t:'BOS/CHoCH',src:'الهيكل'});
  const s=all.slice().sort((a,b)=>a.v-b.v),groups=[];let g=[];for(const x of s){if(g.length&&x.v-g[0].v>tol){groups.push(g);g=[]}g.push(x)}if(g.length)groups.push(g);
  const conf=groups.filter(g=>new Set(g.map(x=>x.src)).size>=2).map(g=>({v:g.reduce((a,x)=>a+x.v,0)/g.length,lo:g[0].v,hi:g[g.length-1].v,parts:g})).sort((a,b)=>Math.abs(a.v-P)-Math.abs(b.v-P)).slice(0,4);
  const uniq=a=>a.filter((x,i)=>!i||Math.abs(x-a[i-1])>.5);
  const res=uniq(all.filter(x=>x.v>P+.01).map(x=>x.v).sort((a,b)=>a-b)).slice(0,3),sup=uniq(all.filter(x=>x.v<P-.01).map(x=>x.v).sort((a,b)=>b-a)).slice(0,3);
  const bias=S.bias,bb=bias==='up'?['ok','صاعد ▲']:bias==='down'?['bad','هابط ▼']:['mid','عرضي'];
  const ds=new Date().toLocaleDateString('ar-KW-u-nu-latn',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Kuwait'});
  el.innerHTML=`<div class="rh"><div><h2 style="font-size:20px">إحاطتي اليومية</h2><small>${ds}</small></div><span class="badge ${bb[0]}">${bb[1]}</span></div>
  <div class="big-l">${cur.t}</div><div class="big sm">${f(P)}</div><p class="mute c">مدى أمس ${N(f(R)+'$')}${ch>0?` · آخر BOS/CHoCH عند ${N(f(ch))}`:''}</p>
  ${zf>0&&zt>0?`<div class="zone"><span>منطقة المراقبة</span><b>${f(Math.min(zf,zt))} – ${f(Math.max(zf,zt))}</b></div>`:''}
  <div style="margin-top:14px"><small>أقرب مقاومات</small><div class="pills">${res.map(v=>`<span class="pill r">${f(v)}</span>`).join('')||'<span class="mute">—</span>'}</div></div>
  <div style="margin-top:12px"><small>أقرب دعوم</small><div class="pills">${sup.map(v=>`<span class="pill s">${f(v)}</span>`).join('')||'<span class="mute">—</span>'}</div></div>
  ${conf.length?`<div style="margin-top:12px"><small>مناطق توافق (أكثر من طريقة على نفس المستوى، ضمن ${f(tol,1)}$)</small>${conf.map(c=>`<div class="zone" style="margin-top:8px;display:block"><div class="rh"><b>${f(c.lo)}${c.hi-c.lo>.01?' – '+f(c.hi):''}</b><span class="badge ${c.v>P?'bad':'ok'}">${c.v>P?'فوق السعر':'تحت السعر'}</span></div><small>${c.parts.map(x=>x.src+' '+x.t).join(' · ')}</small></div>`).join('')}</div>`:''}
  ${$('v-note').value.trim()?`<p class="tc-n" style="margin-top:14px;color:var(--ink)">${esc($('v-note').value.trim())}</p>`:''}
  <details class="more"><summary>كل المستويات بالتفصيل</summary>
  ${ladder(classic.map(x=>({...x,c:x.t.startsWith('R')?'r':x.t.startsWith('S')?'s':'p'})).concat([cur]),'المحور الكلاسيكي')}
  ${ladder(cam.map(x=>({...x,c:x.t.startsWith('R')?'r':'s'})).concat([cur]),'كاماريلا')}
  ${ladder(gan.map(x=>({...x,t:(x.t[0]==='+'?'مقاومة ':'دعم ')+x.t.slice(1),c:x.t[0]==='+'?'r':'s'})).concat([cur]),'جان · مربع التسعة')}
  ${dm.length?ladder(dm.map((x,i)=>({...x,c:['r','p','s'][i]})).concat([cur]),'ديمارك'):'<p class="note">اكتبي الافتتاح عشان تطلع مستويات ديمارك.</p>'}
  </details><p class="note">مستويات للمراقبة، مو توصية. القرار وإدارة المخاطرة عليج.</p>`}

/* ---------- ANALYSIS: calculators ---------- */
const oldEx='[{"side":"buy","price":"4200","lots":"1"},{"side":"buy","price":"4100","lots":"1"}]';
let trades=Array.isArray(S.calcTrades)&&S.calcTrades.length&&JSON.stringify(S.calcTrades)!==oldEx?S.calcTrades:[{side:'buy',price:'3578',lots:'0.01'},{side:'buy',price:'3568',lots:'0.01'}];
let lotPlan=null;
function lot(){const cap=n('l-cap'),en=n('l-entry'),sl=n('l-sl'),tp=n('l-tp'),c=cs(),side=segVal('l-side')||'buy',amtMode=segVal('l-mode')==='amt',d=side==='buy'?1:-1,el=$('lot-res'),more=$('lot-more');
  $('l-pctbox').hidden=amtMode;$('l-amtbox').hidden=!amtMode;lotPlan=null;
  const rp=n('l-risk');$$('#l-pre .chip').forEach(b=>b.classList.toggle('on',pf(b.dataset.r)===rp));if(isFinite(rp))$('l-riskr').value=Math.min(5,Math.max(.1,rp));
  const risk=amtMode?n('l-amt'):cap*rp/100,r=cap>0?risk/cap*100:NaN;
  const head=(big,sm,pls,msg,cls)=>{el.innerHTML=`<div class="lr"><div><span class="mute">حجم العقد (لوت)</span><div class="big${sm?' sm':''}">${big}</div></div><div class="pls">${pls}</div></div>${msg?`<p class="${cls||'mute'}" style="margin:4px 0 0;font-size:13px">${msg}</p>`:''}`};
  const wait=(m,cls)=>{head('—',0,'',m,cls);more.style.display='none'};
  if(!(en>0))return wait('اكتبي سعر الدخول');if(!(sl>0))return wait('اكتبي سعر الوقف');
  if((en-sl)*d<=0)return wait(side==='buy'?'بالشراء لازم الوقف يكون تحت سعر الدخول':'بالبيع لازم الوقف يكون فوق سعر الدخول','bad');
  if(!(risk>0))return wait(amtMode?'اكتبي مبلغ المخاطرة':'اكتبي رأس المال ونسبة المخاطرة');
  if(tp>0&&(tp-en)*d<=0)return wait(side==='buy'?'بالشراء لازم الهدف يكون فوق سعر الدخول':'بالبيع لازم الهدف يكون تحت سعر الدخول','bad');
  const stop=Math.abs(en-sl),exact=risk/(stop*c),lots=Math.floor(exact*100+1e-6)/100,low=lots<.01,L=low?.01:lots,loss=L*stop*c,mxs=Math.floor(risk/(.01*c)*100+1e-6)/100;
  const win=tp>0?L*Math.abs(tp-en)*c:NaN,rr=tp>0?Math.abs(tp-en)/stop:NaN;
  const pls=low?'':`<span class="neg">تخسرين ${N(usd(loss))}</span>${isFinite(win)?`<span class="pos">تربحين ${N(usd(win))}</span>`:''}`;
  head(low?'أقل من 0.01':f(lots),low,pls,low?`أصغر عقد (0.01) يخسرج ${N(usd(loss))}${cap>0?`، يعني ${N(f(loss/cap*100,1)+'%')} من حسابج`:''}. أبعد وقف يناسبج ${N(usd(mxs))}.`:'',low?'bad':'');
  const bd=low?['bad','الوقف بعيد']:!isFinite(r)?null:r<=1?['ok','مخاطرة صحية']:r<=2?['mid','مخاطرة مقبولة']:['bad','مخاطرة عالية'];
  const rb=isFinite(rr)?(rr<1?['bad','الهدف أقرب من الوقف']:['ok','الهدف أبعد من الوقف']):null;
  more.style.display='';
  more.innerHTML=`<div class="rh">${bd?`<span class="badge ${bd[0]}">${bd[1]}${isFinite(r)?` · <span class="num">${f(r,1)}%</span>`:''}</span>`:''}${rb&&!low?`<span class="badge ${rb[0]}">${rb[1]}</span>`:''}</div>
  <div class="stats"><div><span>مسافة الوقف</span><b>${usd(stop)}</b></div><div><span>الربح مقابل كل 1$ خسارة</span><b>${isFinite(rr)?usd(rr):'—'}</b></div><div><span>${low?'خسارة 0.01 لوت':'الخسارة لو ضرب الوقف'}</span><b class="neg">${usd(loss)}</b></div><div><span>كل دولار حركة</span><b>${usd(L*c)}</b></div></div>
  ${cap>0&&r<100?`<p class="note">لو خسرتي 5 صفقات ورا بعض بهالمخاطرة يبقى ${N(usd(cap*(1-r/100)**5))}، وبعد 10 يبقى ${N(usd(cap*(1-r/100)**10))}.</p>`:''}
  ${low?'':'<button class="btn wide" id="l-log" style="margin-top:14px">سجليها بسجلّي</button>'}`;
  if(!low)lotPlan={side,entry:$('l-entry').value,sl:$('l-sl').value,tp:tp>0?$('l-tp').value:'',lots:lots.toFixed(2)}}
function renderTrades(){$('trades').innerHTML=trades.map((t,i)=>`<div class="trade" data-i="${i}"><div class="trow"><b>الصفقة ${i+1}</b><div class="seg"><button data-tside="buy" class="${t.side==='buy'?'on':''}" ${t.side==='buy'?'style="color:var(--green)"':''}>شراء</button><button data-tside="sell" class="${t.side==='sell'?'on':''}" ${t.side==='sell'?'style="color:var(--red)"':''}>بيع</button></div>${trades.length>1?`<button class="x" data-del="${i}" aria-label="حذف الصفقة ${i+1}">×</button>`:''}</div>
  <div class="two"><div class="f"><label>سعر الدخول</label><input data-k="price" inputmode="decimal" aria-label="سعر دخول الصفقة ${i+1}"></div><div class="f"><label>حجم اللوت</label><input data-k="lots" inputmode="decimal" aria-label="لوت الصفقة ${i+1}"></div></div></div>`).join('');
  $$('.trade').forEach(d=>{const t=trades[+d.dataset.i];d.querySelector('[data-k=price]').value=t.price??'';d.querySelector('[data-k=lots]').value=t.lots??''})}
function be(){const c=cs(),com=n('b-com')||0,sw=n('b-swap')||0,cur=n('b-cur'),el=$('be-res');let buy=0,sell=0,sumS=0,sumB=0,sumSe=0;const marks=[];
  trades.forEach(t=>{const p=pf(t.price),l=pf(t.lots);if(!(p>0&&l>0))return;const s=t.side==='buy'?1:-1;if(s>0){buy+=l;sumB+=l*p}else{sell+=l;sumSe+=l*p}sumS+=s*l*p;marks.push({v:p,t:`${s>0?'شراء':'بيع'} ${f(l)} لوت`,c:t.side})});
  if(!(buy+sell)){el.innerHTML=empty('أضيفي صفقة وحدة على الأقل بسعر وحجم');return}
  const net=buy-sell,cost=com*(buy+sell)-sw,pl=isFinite(cur)?(net*cur-sumS)*c-cost:NaN;let main='—',sub;
  if(Math.abs(net)<1e-9)sub='صفقاتج متقابلة (الشراء = البيع)، فالربح والخسارة ثابتين وما فيه سعر تعادل.';
  else{const b=(sumS*c+cost)/(net*c);main=f(b);marks.push({v:b,t:'سعر التعادل',c:'p'});sub=isFinite(cur)?(Math.abs(b-cur)<.005?'السعر الحين على التعادل':`يحتاج السعر ${b>cur?'يطلع':'ينزل'} ${N(f(Math.abs(b-cur))+'$')} عشان تتعادلين`):'اكتبي السعر الحالي'}
  if(isFinite(cur))marks.push({v:cur,t:'السعر الحالي',c:'cur'});
  el.innerHTML=`<div class="rh"><span class="badge mid">${net>1e-9?`صافي شراء ${f(net)} لوت`:net<-1e-9?`صافي بيع ${f(-net)} لوت`:'مغطاة'}</span></div><div class="big-l">سعر التعادل</div><div class="big">${main}</div><p class="mute c">${sub}</p>
  <div class="stats"><div><span>إجمالي الشراء</span><b>${f(buy)}</b><span>${buy?'متوسط '+f(sumB/buy):'—'}</span></div><div><span>إجمالي البيع</span><b>${f(sell)}</b><span>${sell?'متوسط '+f(sumSe/sell):'—'}</span></div><div><span>العمولة والسواب</span><b class="${cost>0?'neg':''}">${usd(-cost)}</b></div></div>
  ${isFinite(pl)?`<div class="pl"><span>الربح/الخسارة الحالية</span><b class="${pl<0?'neg':'pos'}">${sgn(pl)}</b></div>`:''}${ladder(marks,'سلّم الأسعار')}`}
function so(){const c=cs(),eq=n('s-eq'),mg=n('s-mg'),b=n('s-buy')||0,s=n('s-sell')||0,cur=n('s-cur'),sop=n('s-so');let mcp=n('s-mc');const el=$('so-res');
  if(!(eq>0&&mg>0&&cur>0&&sop>0)){el.innerHTML=empty('اكتبي صافي القيمة والهامش والسعر الحالي ومستوى الستوب آوت');return}
  if(!(mcp>sop))mcp=NaN;const net=b-s,lvl=eq/mg*100,bd=lvl<=sop?['bad','وصلتي الستوب آوت']:isFinite(mcp)&&lvl<=mcp?['mid','تحت نداء الهامش']:['ok','بأمان حالياً'];
  const head=`<div class="rh"><span class="badge ${bd[0]}">${bd[1]}</span><span class="mute">مستوى الهامش ${f(lvl,0)}%</span></div>`;
  if(Math.abs(net)<1e-9){el.innerHTML=head+`<div class="big-l">سعر المرجنة</div><div class="big">—</div><p class="mute c">ما عندج صافي مركز، فحركة السعر ما تقربج من المرجنة.</p>`;return}
  const at=p=>cur+(p/100*mg-eq)/(net*c),pso=at(sop),pmc=isFinite(mcp)?at(mcp):NaN,d=Math.abs(cur-pso);
  const sub=lvl<=sop?'مستوى الهامش الحين تحت الستوب آوت':pso<=0?'السعر لازم ينزل تحت الصفر، يعني ما يوصل':`يحتاج السعر ${net>0?'ينزل':'يطلع'} ${N(f(d)+'$')} (${f(d/cur*100)}%) عشان يبدأ الوسيط يسكّر`;
  const marks=[{v:cur,t:'السعر الحالي',c:'cur'},{v:pso>0?pso:NaN,t:`Stop Out ${f(sop,0)}%`,c:'so'}];if(pmc>0&&lvl>mcp)marks.push({v:pmc,t:`Margin Call ${f(mcp,0)}%`,c:'mc'});
  el.innerHTML=head+`<div class="big-l">السعر اللي يسكّر عنده الوسيط</div><div class="big">${pso>0?f(pso):'ما يوصل'}</div><p class="mute c">${sub}</p>
  <div class="stats"><div><span>صافي المركز</span><b>${f(Math.abs(net))}</b><span>${net>0?'شراء':'بيع'}</span></div><div><span>كل دولار حركة</span><b>${usd(Math.abs(net)*c)}</b></div><div><span>نداء الهامش</span><b>${pmc>0?f(pmc):'—'}</b></div></div>${ladder(marks,'سلّم الأسعار')}`}
function rec(){const L=n('r-loss'),r=n('r-risk'),rr=n('r-rr'),el=$('rec-res'),rows=[5,10,20,30,40,50,75];if(L>0&&L<100&&!rows.includes(L)){rows.push(L);rows.sort((a,b)=>a-b)}
  const need=x=>x/(100-x)*100,mx=Math.max(300,...rows.map(need));
  $('r-table').innerHTML=`<div class="lt" style="margin:4px 0 8px">الخسارة مقابل الربح المطلوب</div>`+rows.map(x=>`<div class="rrow ${x===L?'hl':''}"><span class="neg num">−${f(x,x%1?1:0)}%</span><div class="bars"><i class="l" style="width:${x/mx*100}%"></i><i class="g" style="width:${Math.min(100,need(x)/mx*100)}%"></i></div><b>+${f(need(x),1)}%</b></div>`).join('');
  if(!(L>0&&L<100)){el.innerHTML=empty('اكتبي نسبة خسارة بين 0 و 100');return}
  const bd=L<=10?['ok','تتعوض بسهولة']:L<=30?['mid','تحتاج صبر']:['bad','صعبة التعويض'];let w='';
  if(r>0&&rr>0){const k=Math.ceil(Math.log(100/(100-L))/Math.log(1+r/100*rr)-1e-9);w=`<p class="note">لو تخاطرين ${f(r,1)}% وتربحين ${f(rr,1)} أضعاف المخاطرة، تحتاجين تقريباً <b>${k}</b> صفقة رابحة صافية عشان ترجعين.</p>`}
  el.innerHTML=`<div class="rh"><span class="badge ${bd[0]}">${bd[1]}</span></div><div class="big-l">الربح المطلوب عشان ترجعين</div><div class="big">+${f(need(L),1)}%</div><p class="mute c">خسرتي ${f(L,1)}%، فلازم تربحين ${f(need(L),1)}% من اللي باقي.</p>${w}`}

/* ---------- ANALYSIS: compound ---------- */
let plan=[],P=null,cmpKey='',start=typeof S.start==='string'?S.start:'';
const sv=$('c-svg');
function draw(){const W=sv.clientWidth,H=sv.clientHeight;if(!W||!H||!plan.length){sv.innerHTML='';return}
  const M=plan.length,act=plan.map((_,i)=>i?pf(S.actual[i]):NaN),vals=plan.concat(act.filter(isFinite)),mn=Math.min(...vals),mx=Math.max(...vals),pl=6,pr=6,pt=22,pb=24;
  const X=i=>pl+(W-pl-pr)*(M>1?i/(M-1):0),Y=v=>pt+(H-pt-pb)*(mx===mn?.5:1-(v-mn)/(mx-mn));
  const line=plan.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+','+Y(v).toFixed(1)).join('');
  sv.innerHTML=`<path d="${line}L${X(M-1)},${H-pb}L${X(0)},${H-pb}Z" style="fill:#2b2314"/><path d="${line}" style="fill:none;stroke:#dcb04c;stroke-width:2.5"/>${act.map((v,i)=>isFinite(v)?`<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" style="fill:${v>=plan[i]?'#4cc38a':'#ef6b5f'}"/>`:'').join('')}<text x="${pl}" y="${H-6}">${f(plan[0],0)}</text><text x="${W-pr}" y="14" text-anchor="end">${f(plan[M-1],0)}</text>`}
const ro=new ResizeObserver(draw);ro.observe(sv);
const diff=i=>{const a=pf(S.actual[i]);if(!isFinite(a)||!plan[i])return '';const d=a-plan[i];return `<span class="num ${d<0?'neg':'pos'}">${sgn(d)}</span>`};
function renderPlan(){const el=$('c-plan');if(!P||plan.length<2){el.innerHTML='';el.style.display='none';return}el.style.display='';
  const M=plan.length-1,rec=[];for(let i=1;i<=M;i++)if(isFinite(pf(S.actual[i])))rec.push(i);
  const last=rec.length?rec[rec.length-1]:0,bal=last?pf(S.actual[last]):plan[0],nx=last<M?last+1:0,need=nx?plan[nx]-bal:0;
  let ds='';if(/^\d{4}-\d{2}-\d{2}$/.test(start)){const [y,m,d]=start.split('-').map(Number);ds=' · بدأت '+new Date(y,m-1,d).toLocaleDateString('ar-KW-u-nu-latn',{day:'numeric',month:'long',year:'numeric'})}
  el.innerHTML=`<div class="rh"><h3>خطتي</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${start?'':'<button class="chip" id="c-start">ابدئي الخطة اليوم</button>'}<button class="chip" id="c-clear">مسح أرقامي</button></div></div>
  <p class="mute" style="margin:8px 0 0">رأس المال ${N(usd(P.cap))} · ${f(P.r,1)}% كل ${P.u} · ${M} ${M>=3&&M<=10?'فترات':'فترة'}${ds}</p>
  <div class="cbar"><i style="width:${rec.length/M*100}%"></i></div>
  <div class="stats" style="margin-top:0"><div><span>الفترات المسجلة</span><b>${rec.length} من ${M}</b></div><div><span>رصيدج الفعلي</span><b>${usd(bal)}</b></div><div><span>المخطط للفترة ${last}</span><b>${usd(plan[last])}</b></div></div>
  ${nx?`<p class="nxt">الفترة ${nx}: ${need>0?`تحتاجين ربح ${N(usd(need))} عشان توصلين ${N(usd(plan[nx]))}`:`انتي فوق الخطة بـ ${N(usd(-need))}، هدف الفترة ${N(usd(plan[nx]))}`}</p>`:`<p class="nxt">خلصت الخطة: ${bal>=plan[M]?'وصلتي الهدف':'باقي '+N(usd(plan[M]-bal))+' عن الهدف'}</p>`}`;
  $$('#c-table tbody tr').forEach((tr,i)=>tr.classList.toggle('nx',nx>0&&i===nx))}
function cmp(){const cap=n('cp-cap'),r=n('cp-ret'),nn=n('cp-n'),per=$('cp-per').value,tg=n('cp-target'),el=$('cmp-res');
  const nm={day:['يوم','أيام',252],week:['أسبوع','أسابيع',52],month:['شهر','أشهر',12]}[per]||['أسبوع','أسابيع',52],unit=k=>k>=3&&k<=10?nm[1]:nm[0];
  if(!(cap>0&&r>-100&&nn>=1)){el.innerHTML=empty('اكتبي رأس المال والعائد وعدد الفترات');plan=[];P=null;$('c-table').innerHTML='';cmpKey='';renderPlan();draw();return}
  const M=Math.min(520,Math.round(nn));plan=[cap];for(let i=1;i<=M;i++)plan.push(plan[i-1]*(1+r/100));
  const fin=plan[M],prof=fin-cap,ann=((1+r/100)**nm[2]-1)*100;let tgt='';
  if(tg>cap&&r>0){const k=Math.ceil(Math.log(tg/cap)/Math.log(1+r/100)-1e-9);tgt=`<p class="note">توصلين ${N(usd(tg))} نظرياً بعد <b>${k}</b> ${unit(k)}.</p>`}
  const warn=ann>100?`<p class="note">الأرقام نظرية: ربح ثابت كل ${nm[0]} بلا ولا خسارة. ${f(r,1)}% كل ${nm[0]} يعادل تقريباً ${N(f(ann,0)+'%')} بالسنة.</p>`:'';
  el.innerHTML=`<div class="big-l">الرصيد المتوقع بعد ${M} ${unit(M)}</div><div class="big${f(fin).length>10?' sm':''}">${f(fin)}</div>
  <div class="stats"><div><span>صافي الربح</span><b class="${prof<0?'neg':'pos'}">${usd(prof)}</b></div><div><span>العائد الكلي</span><b>${f((fin/cap-1)*100)}%</b></div><div><span>يعادل بالسنة</span><b>${f(ann,0)}%</b></div></div>${tgt}${warn}`;
  const key=plan.join(',');if(key!==cmpKey){cmpKey=key;
    $('c-table').innerHTML=`<thead><tr><th>الفترة</th><th>المخطط</th><th class="cg">ربح الفترة</th><th>رصيدج الفعلي</th><th>الفرق</th></tr></thead><tbody>`+plan.map((v,i)=>`<tr><td>${i}</td><td>${f(v)}</td><td class="pos cg">${i?f(v-plan[i-1]):'—'}</td><td>${i?`<input data-a="${i}" inputmode="decimal" aria-label="رصيدج الفعلي بعد الفترة ${i}">`:''}</td><td id="cd${i}">${diff(i)}</td></tr>`).join('')+'</tbody>';
    $$('[data-a]').forEach(x=>x.value=S.actual[+x.dataset.a]??'')}
  P={cap,r,u:nm[0]};renderPlan();draw()}

/* ---------- LEARN ---------- */
const LBL=(arr,open)=>arr.map((l,i)=>`<details class="lesson"${i||!open?'':' open'}><summary><span class="n">${i+1}</span>${l.t}<span class="chev">⌄</span></summary><div class="b">${l.b}</div></details>`).join('');
$('l-guide').innerHTML=LBL(window.GUIDE||[],true);
$('l-basics').innerHTML=(window.LESSONS||[]).map((l,i)=>`<details class="lesson"${i?'':' open'}><summary><span class="n">${i+1}</span>${l.t}<span class="chev">⌄</span></summary><div class="b">${l.b}</div></details>`).join('');
function dict(){const q=$('dq').value.trim().toLowerCase(),D=(window.DICT||[]).filter(d=>!q||d.join(' ').toLowerCase().includes(q));
  $('dlist').innerHTML=D.length?D.map(d=>`<div class="term"><b>${esc(d[0])}</b><span class="en">${esc(d[1])}</span><p>${esc(d[2])}</p></div>`).join(''):empty('ما لقيت هالمصطلح')}

/* ---------- MORE ---------- */
const MENU=[['guide','دليل التطبيق','شرح كل قسم وروتين يومي','book'],['news','الأخبار','عناوين الذهب والأسواق','news'],['cal','التقويم الاقتصادي','الأخبار المؤثرة ومواعيدها','cal'],['markets','الأسواق','نظرة على المعادن والعملات والمؤشرات','globe'],['install','تثبيت التطبيق','حطيه على شاشة الآيفون','dl'],['backup','نسخة احتياطية','نزلي بياناتج أو رجعيها','shield'],['settings','الإعدادات','اسمج وحجم اللوت','gear']];
$('menu').innerHTML=MENU.map(m=>`<button class="rowbtn" data-go="${m[0]==='guide'?'learn/guide':'more/'+m[0]}"><span class="ic">${I[m[3]]}</span><span>${m[1]}<small class="mute">${m[2]}</small></span><span class="ar">←</span></button>`).join('');
function showL(l){$$('#ltabs .chip').forEach(c=>c.classList.toggle('on',c.dataset.l===l));$$('#v-learn .subpanel').forEach(p=>p.classList.toggle('on',p.id==='l-'+l));if(l==='dict')dict()}
function showPage(p){const ok=['menu','news','cal','markets','install','backup','settings'];if(!ok.includes(p))p='menu';
  $$('#v-more .page').forEach(e=>e.classList.toggle('on',e.id==='p-'+p));$('top').classList.toggle('sub',p!=='menu');
  if(p==='news')tvNews();if(p==='cal')tvCal();if(p==='markets')tvMkt();
  if(p==='install'){const st=window.navigator.standalone||matchMedia('(display-mode: standalone)').matches;$('inst-state').textContent=st?'التطبيق مثبت عندج ✓':''}
  if(p==='settings'){$('set-name').value=S.name||'Nofeeta';$('set-cs').value=$('g-cs').value}}
function backupData(){return JSON.stringify({app:'nofeeta-trade',v:1,at:new Date().toISOString(),data:S})}

/* ---------- events ---------- */
function all(){lot();be();so();rec();cmp();brief();journal()}
document.addEventListener('input',e=>{const x=e.target;
  if(x.dataset.a){const i=+x.dataset.a;S.actual[i]=x.value;$('cd'+i).innerHTML=diff(i);draw();renderPlan();save();return}
  if(x.dataset.k){trades[+x.closest('.trade').dataset.i][x.dataset.k]=x.value;S.calcTrades=trades;save();be();return}
  if(x.id==='dq'){dict();return}
  if(x.id==='l-riskr')$('l-risk').value=x.value;
  if(x.id==='set-name'){S.name=x.value.trim().slice(0,30);save();greet();return}
  if(x.id==='set-cs'){$('g-cs').value=x.value;S.inputs['g-cs']=x.value}
  if(x.id==='g-cs')$$('[data-cs]').forEach(b=>b.classList.toggle('on',pf(b.dataset.cs)===cs()));
  if(x.id&&KEEP.includes(x.id)){S.inputs[x.id]=x.value;save()}
  if(x.closest('#tsheet')){if(x.id==='t-status')stAuto=false;else if(/^t-(entry|exit|pnl)$/.test(x.id))autoStatus();return}
  if(x.id==='l-riskr'){S.inputs['l-risk']=x.value;save()}
  if(/^(l-|g-cs|set-cs)/.test(x.id)){lot();be();so()}else if(/^b-/.test(x.id))be();else if(/^s-/.test(x.id))so();else if(/^r-/.test(x.id))rec();else if(/^cp-/.test(x.id))cmp();else if(/^v-/.test(x.id))brief();
  if(/^(g-cs|set-cs)/.test(x.id))journal()});
document.addEventListener('change',e=>{if(e.target.id==='cp-per'){S.inputs['cp-per']=e.target.value;save();cmp()}
  if(e.target.id==='bk-file'){const fl=e.target.files[0];if(!fl)return;const rd=new FileReader();rd.onload=()=>{try{const o=JSON.parse(rd.result);if(!o||o.app!=='nofeeta-trade'||typeof o.data!=='object')throw 0;S=o.data;save();$('bk-msg').textContent='رجعت بياناتج ✓ لحظة…';setTimeout(()=>location.reload(),700)}catch(err){$('bk-msg').textContent='هالملف مو نسخة من Nofeeta'}};rd.readAsText(fl)}});
document.addEventListener('click',e=>{const b=e.target.closest('button');
  if(e.target===$('tsheet')){closeSheet();return}
  if(!b)return;
  if(b.dataset.go){if(b.dataset.c)csub=b.dataset.c;go(b.dataset.go);return}
  if(b.dataset.v&&b.closest('.tabbar')){go(b.dataset.v);return}
  if(b.id==='backBtn'){go('more');return}
  if(b.dataset.a&&b.closest('#atabs')){asub=b.dataset.a;go('analysis/'+asub,true);return}
  if(b.dataset.c&&b.closest('#ctabs')){csub=b.dataset.c;showC();return}
  if(b.dataset.l){showL(b.dataset.l);return}
  if(b.dataset.s){chartSym=b.dataset.s;$$('#chsym .chip').forEach(c=>c.classList.toggle('on',c===b));tvAdv(true);return}
  if(b.dataset.n){newsMode=b.dataset.n;$$('#nmode .chip').forEach(c=>c.classList.toggle('on',c===b));tvNews(true);return}
  if(b.dataset.cs){$('g-cs').value=b.dataset.cs;S.inputs['g-cs']=b.dataset.cs;save();$$('[data-cs]').forEach(c=>c.classList.toggle('on',c===b));lot();be();so();journal();return}
  if(b.dataset.r){$('l-risk').value=b.dataset.r;S.inputs['l-risk']=b.dataset.r;save();lot();return}
  if(b.dataset.tside){trades[+b.closest('.trade').dataset.i].side=b.dataset.tside;S.calcTrades=trades;save();renderTrades();be();return}
  if(b.dataset.del){trades.splice(+b.dataset.del,1);S.calcTrades=trades;save();renderTrades();be();return}
  if(b.id==='add'){const l=trades[trades.length-1]||{side:'buy'};trades.push({side:l.side,price:'',lots:''});renderTrades();be();const q=$$('[data-k=price]');q[q.length-1].focus();return}
  if(b.closest('.seg')&&b.dataset.v!=null){$$('button',b.closest('.seg')).forEach(c=>c.classList.toggle('on',c===b));if(b.closest('#v-bias'))brief();if(b.closest('#t-side'))autoStatus();
    if(b.closest('#l-side')){S.lside=b.dataset.v;save();lot()}
    if(b.closest('#l-mode')){S.lmode=b.dataset.v;if(b.dataset.v==='amt'&&!(n('l-amt')>0)){const v=n('l-cap')*n('l-risk')/100;if(v>0){$('l-amt').value=String(Math.round(v*100)/100);S.inputs['l-amt']=$('l-amt').value}}save();lot()}return}
  if(b.id==='l-log'){if(!lotPlan)return;const q=lotPlan;openSheet();setSeg('t-side',q.side);$('t-sym').value='XAU/USD';$('t-entry').value=q.entry;$('t-sl').value=q.sl;$('t-tp1').value=q.tp;$('t-lots').value=q.lots;return}
  if(b.dataset.f){jf=b.dataset.f;$$('#jfilter .chip').forEach(c=>c.classList.toggle('on',c===b));journal();return}
  if(b.id==='jnew'){openSheet();return}
  if(b.id==='tclose'){closeSheet();return}
  if(b.id==='tsave'){saveTrade();return}
  if(b.dataset.edit){openSheet(b.dataset.edit);return}
  if(b.dataset.delt){if(b.dataset.ok){S.journal=S.journal.filter(t=>t.id!==b.dataset.delt);save();journal()}else{b.dataset.ok='1';b.textContent='متأكدة؟ اضغطي مرة ثانية';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='حذف'}},3000)}return}
  if(b.id==='c-start'){const d=kwNow();start=d.toISOString().slice(0,10);S.start=start;save();renderPlan();return}
  if(b.id==='c-clear'){if(b.dataset.ok){S.actual=[];start='';S.start='';save();cmpKey='';cmp()}else{b.dataset.ok='1';b.textContent='متأكدة؟ اضغطي مرة ثانية';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='مسح أرقامي'}},3000)}return}
  if(b.id==='c-copy'){const t=['الفترة\tالمخطط\tالفعلي'].concat(plan.map((v,i)=>`${i}\t${v.toFixed(2)}\t${S.actual[i]??''}`)).join('\n');Promise.resolve().then(()=>navigator.clipboard.writeText(t)).then(()=>{b.textContent='انتسخ ✓'},()=>{b.textContent='ما قدرت أنسخ'});setTimeout(()=>b.textContent='نسخ الجدول',1800);return}
  if(b.id==='bk-dl'){const blob=new Blob([backupData()],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='nofeeta-backup-'+todayKW()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);$('bk-msg').textContent='نزلت النسخة ✓ احفظيها بالملفات';return}
  if(b.id==='bk-copy'){Promise.resolve().then(()=>navigator.clipboard.writeText(backupData())).then(()=>{$('bk-msg').textContent='انتسخت البيانات ✓'},()=>{$('bk-msg').textContent='ما قدرت أنسخ'});return}
  if(b.id==='set-wipe'){if(b.dataset.ok){try{localStorage.removeItem(K)}catch(err){}location.reload()}else{b.dataset.ok='1';b.textContent='متأكدة؟ كل السجل بينمسح. اضغطي مرة ثانية';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='مسح كل بياناتي من هالجهاز'}},4000)}return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('tsheet').classList.contains('on'))closeSheet()});

/* ---------- init ---------- */
if(S.bias)setSeg('v-bias',S.bias);if(S.lside)setSeg('l-side',S.lside);if(S.lmode)setSeg('l-mode',S.lmode);
const th=()=>document.documentElement.style.setProperty('--th',$('top').offsetHeight+'px');th();addEventListener('resize',th);
$$('[data-cs]').forEach(b=>b.classList.toggle('on',pf(b.dataset.cs)===cs()));
renderTrades();greet();sessions();setInterval(()=>{sessions();greet()},30000);
all();go(fromHash(),true);
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;let done=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done&&!$('tsheet').classList.contains('on')){done=true;location.reload()}});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{})}
}
