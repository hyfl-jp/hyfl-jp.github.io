/* 다른 사이트가 이 화면을 몰래 끼워 넣어 누르게 만드는 것을 막음 */
if(self!==top){document.documentElement.textContent='';throw new Error('framed')}
/* 글꼴은 화면을 먼저 보여준 뒤에 받음. 와이파이가 글꼴 주소를 막아도 화면은 바로 나오고 기기 글꼴로 보임 */
for(const h of['https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css','https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700;800&display=swap']){const l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.append(l)}
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const pd=s=>{const m=/^(\d+)-(\d+)-(\d+)/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const today=()=>new Date(new Date().setHours(0,0,0,0));
const dday=s=>{const d=pd(s);if(!d)return'';const n=Math.round((d-today())/864e5);return n?n>0?'D-'+n:'D+'+-n:'D-DAY'};
const fd=s=>{const d=pd(s);return d?`${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`:'날짜 미정'};
const ft=t=>{if(!t)return'';const d=new Date(t);return d>=today()?`${pad(d.getHours())}:${pad(d.getMinutes())}`:`${d.getMonth()+1}. ${d.getDate()}.`};
const fdm=t=>{const d=new Date(t);return `${d.getMonth()+1}. ${d.getDate()}.`};
const ftl=t=>{const d=new Date(t);return `${d.getMonth()+1}월 ${d.getDate()}일 ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),Math.max(2400,String(m).length*85))};
/* 구글에서 돌아왔을 때 주소에 붙은 로그인 정보는 읽자마자 지움 */
const hx=b=>b.toString(16).padStart(2,'0');let BACK=/^#(.*&)?(id_token|state)=/.test(location.hash)?new URLSearchParams(location.hash.slice(1)):null;if(BACK)history.replaceState(null,'',location.pathname);
/* 로그인 유지를 켠 기기만 창을 닫아도 로그인이 남음. 로그아웃하면 다시 꺼짐 */
const shared=()=>{try{return localStorage.getItem('keep')!=='1'}catch{return true}},ST=()=>shared()?sessionStorage:localStorage;
const KEEP={getItem:k=>{try{return ST().getItem(k)}catch{return null}},setItem:(k,v)=>{try{ST().setItem(k,v)}catch{}},removeItem:k=>{try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch{}}};
if(shared())try{Object.keys(localStorage).filter(k=>/^sb-|^photo-urls$/.test(k)).forEach(k=>localStorage.removeItem(k))}catch{}
const URLS=(()=>{try{return JSON.parse(KEEP.getItem('photo-urls'))||{}}catch{return{}}})();
const src=(f,small)=>{const p=f&&(small&&f.t||f.id),u=p&&URLS[p];return u?u.u:''};
const yt=u=>(/^https:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/.exec(u||'')||[])[1]||'';
const nid=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>(b%36).toString(36)).join('');
const byAt=(a,b)=>(b.at||0)-(a.at||0),byO=(a,b)=>(a.order||0)-(b.order||0);
const IC={ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',bell:'<path d="M6 10a6 6 0 0112 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20a2 2 0 004 0"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',cal:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',vote:'<path d="M5 4h14v16H5zM9 12l2 2 4-5"/>',board:'<path d="M4 5h16v12h-9l-4 3v-3H4zM8 9h8M8 13h5"/>',more:'<path d="M4 7h16M4 12h16M4 17h16"/>',mail:'<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',open:'<path d="M3 10l9-6 9 6v10H3zM3 10l9 6 9-6"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',gear:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',talk:'<path d="M12 4c5 0 9 3.200 9 7.500S17 19 12 19c-1 0-2-.1-2.900-.4L4 20.500l1.300-3.700C3.900 15.400 3 13.600 3 11.500 3 7.200 7 4 12 4z"/>',heart:'<path d="M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z"/>',pic:'<path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5"/>',play:'<path d="M8 5l11 7-11 7z"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',l:'<path d="M15 5l-7 7 7 7"/>',r:'<path d="M9 5l7 7-7 7"/>',big:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* 로고: 벚꽃 */
const petal=(r)=>`M0 0C${-r*.55} ${-r*.35} ${-r*.5} ${-r*.95} ${-r*.14} ${-r}L0 ${-r*.82}L${r*.14} ${-r}C${r*.5} ${-r*.95} ${r*.55} ${-r*.35} 0 0`;
$('#mark').innerHTML=[0,72,144,216,288].map(a=>`<path transform="translate(16 17) rotate(${a})" d="${petal(14)}"/>`).join('')+'<circle cx="16" cy="17" r="2.2" fill="#fff"/>';

/* 메인 그림. 하나로 고정하려면 config.js 에 scene: 0~3 을 넣음 */
const SCN=[['fuji',3200,994,'붉은 해와 눈 덮인 후지산','후지산'],['torii',2400,1400,'물 위에 선 붉은 도리이','도리이'],['hanabi',0,0,'밤하늘의 불꽃놀이','마츠리 불꽃놀이'],['sakura',2400,1400,'활짝 핀 벚꽃 가지','벚꽃']],SI=(window.SITE_CONFIG||{}).scene;let SC=SCN[0],BGK='';
const ART=()=>SC[0]==='hanabi'?`<div class="hbw" role="img" aria-label="${SC[3]}"></div><div class="fj hanabi"></div>`:`<div class="fj ${SC[0]}">${SC[0]==='fuji'?'<i></i>':''}<img src="${SC[0]}.webp" width="${SC[1]}" height="${SC[2]}" alt="${SC[3]}"></div><canvas class="fx" aria-hidden="true"></canvas>`;
/* 그림을 불러오지 못하면 깨진 그림 표시(파란 물음표)를 감추고 몇 번 다시 불러옴 */
const erN=new WeakMap();document.addEventListener('error',e=>{const i=e.target;if(i.nodeName!=='IMG'||!i.getAttribute('src')||/ytimg/.test(i.src)||i.closest('.hero .bpf'))return;i.dataset.er='';if(/^(blob|data):/.test(i.src))return;const v=i.getAttribute('src'),u=v.replace(/[?&]again=\d$/,''),o=erN.get(i),n=o&&o.u===u?o.n+1:1;erN.set(i,{u,n});/* 같은 주소는 사파리가 다시 요청하지 않으므로 번호를 붙임 */if(n<4)setTimeout(()=>{if(i.isConnected&&i.getAttribute('src')===v)i.src=u+(u.includes('?')?'&':'?')+'again='+n},n*1500)},true);document.addEventListener('load',e=>{const i=e.target;if(i.nodeName==='IMG'&&i.dataset.er!=null)delete i.dataset.er},true);
/* 주소창이 위에 있는 기기는 배경을 화면 아래쪽에 맞추고, 아래에 있는 아이폰 세로 화면만 위쪽에 맞춤 */
if(/iPhone|iPod/.test(navigator.userAgent))document.documentElement.classList.add('ip');
const SAY='체육대회의 함성도, 문화제의 무대도. 일본어과의 모든 순간이 이곳에 모입니다.';
/* 흩날리는 꽃잎과 불꽃놀이: 화면에 보일 때만 움직임 */
const FX=(()=>{const mk=(w,f)=>{const c=document.createElement('canvas');c.width=c.height=w;f(c.getContext('2d'));return c},rnd=(a,b)=>a+Math.random()*(b-a);
const leaf=(w,notch,back,blur)=>mk(128,g=>{if(blur&&'filter'in g)g.filter=`blur(${blur}px)`;g.translate(64,66);g.scale(96,96);const p=new Path2D();p.moveTo(-.035,.49);p.bezierCurveTo(-.09,.33,-w*.98,.20,-w,-.10);p.bezierCurveTo(-w,-.31,-w*.66,-.45,-.13,-.485);p.quadraticCurveTo(-.05,-.50,-.012,-.485+notch);p.quadraticCurveTo(.05,-.515,.15,-.47);p.bezierCurveTo(w*.74,-.42,w*1.04,-.27,w,-.06);p.bezierCurveTo(w*.95,.21,.10,.32,.035,.49);p.quadraticCurveTo(0,.515,-.035,.49);
const a=g.createLinearGradient(.05,.5,-.05,-.5);(back?['#d98298','#edb4c1','#f4cdd6','#f0bfcb']:['#e27f98','#f6c0cc','#fce3e8','#fbd5dd']).forEach((c,i)=>a.addColorStop([0,.30,.72,1][i],c));g.fillStyle=a;g.fill(p);g.save();g.clip(p);
const b=g.createLinearGradient(-w,-.2,w,.2);b.addColorStop(0,'#d56e8a2e');b.addColorStop(.30,'#ffffff66');b.addColorStop(.62,'#ffffff00');b.addColorStop(1,'#c4506f38');g.fillStyle=b;g.fillRect(-1,-1,2,2);
g.lineWidth=.007;g.strokeStyle='#cf5f7c24';for(let i=-3;i<4;i++){g.beginPath();g.moveTo(0,.48);g.quadraticCurveTo(i*w*.30,.1,i*w*.29,-.40+Math.abs(i)*.05);g.stroke()}g.restore()});
let SP,P=[],B=[],last=0,next=0,on=0,W=0,H=0,cv,g,D;
const seed=(p,top)=>Object.assign(p,{z:rnd(.55,1.55),x:rnd(-.15,1.05),y:top?-.08:rnd(-.05,1),k:Math.random()*3|0,i:Math.random()<.35,a:rnd(0,6.3),b:rnd(0,6.3),c:rnd(0,6.3),va:rnd(.5,1.2)*(Math.random()<.5?-1:1),vb:rnd(.7,1.6),vc:rnd(.25,.7)*(Math.random()<.5?-1:1),ph:rnd(0,6.3)});
function petals(t,dt){const n=Math.max(14,Math.min(26,W*H/46000|0));while(P.length<n)P.push(seed({}));P.length=n;const wind=20+12*Math.sin(t*.23)+7*Math.sin(t*.61+1);
for(const p of P){p.a+=p.va*dt;p.b+=p.vb*dt;p.c+=p.vc*dt;const fl=Math.cos(p.b);p.x+=(wind+22*Math.sin(t*.9+p.ph)+16*fl)*p.z*dt/W;p.y+=(30+15*Math.abs(fl)+5*Math.sin(t*1.3+p.ph))*p.z*dt/H;if(p.y>1.06||p.x>1.15)seed(p,1);
const A=.98*Math.sin(p.a),Q=1.08*Math.sin(p.b),ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(Q),sb=Math.sin(Q),cc=Math.cos(p.c),sc=Math.sin(p.c),near=p.z>1.32,s=(near?1.25:1)*p.z*17/96;
g.setTransform(D*s*(cc*cb-sc*sa*sb),D*s*(sc*cb+cc*sa*sb),-D*s*sc*ca,D*s*cc*ca,D*p.x*W,D*p.y*H);g.globalAlpha=near?.72:p.z<.8?.62:.95;g.drawImage(SP[(p.i?3:0)+(near?6:0)+p.k],-64,-66)}}
function step(ms){const c=$('#v .fx');if(!c||RM.matches||document.hidden){on=0;return}requestAnimationFrame(step);if(c===cv&&(busy()||fast()&&c.closest('.hero'))){last=ms;return}const r=c.getBoundingClientRect();if(r.bottom<0||!r.width){last=ms;return}
const t=ms/1e3,dt=Math.min(.05,(ms-last)/1e3);last=ms;D=Math.min(2,devicePixelRatio||1,Math.sqrt(1.8e6/(r.width*r.height)));const w=Math.round(r.width*D),h=Math.round(r.height*D);if(c!==cv||c.width!==w||c.height!==h){cv=c;c.width=w;c.height=h;g=c.getContext('2d')}W=r.width;H=r.height;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(D,0,0,D,0,0);
{SP=SP||[0,1].flatMap(b=>[0,1].flatMap(k=>[[.35,.075],[.39,.055],[.32,.09]].map(q=>leaf(q[0],q[1],k,b*3))));petals(t,dt)}}
const go=()=>{if(!on&&!RM.matches){on=1;last=performance.now();requestAnimationFrame(step)}};document.addEventListener('visibilitychange',go);return go})();
{const e=(window.SITE_CONFIG||{}).emblem;if(e){const l=$('.top .logo'),i=document.createElement('i');l.classList.add('em');i.style.webkitMaskImage=i.style.maskImage=`url("${encodeURI(e)}")`;l.append(i);l.insertAdjacentHTML('beforeend','<s></s><svg class="jp" viewBox="0 0 33 22" aria-hidden="true"><rect x=".5" y=".5" width="32" height="21"/><circle cx="16.5" cy="11" r="6.3"/></svg>')}}
/* 상태: 모든 내용은 load() 한 번으로 받아 옴. 권한은 저장소 쪽에서 검사함 */
const COLS=['site','notices','events','sports','songs','polls','pledges','albums','media','answers'];
const S={r:null,uid:null,admin:false,pick:new Set(),ao:'',draft:{},dirty:false,bc:'전체'};
const d={members:[]};COLS.forEach(c=>d[c]=[]);d.duty=[];
const me=()=>S.r?S.r.me:{},mem=id=>d.members.find(m=>m.id===id);
/* 직책: 관리자가 학생 관리에서 정한 값. 정하지 않았으면 연락처에 적은 과대, 부과대 이름과 같은 한 사람에게 붙임 */
const RK=m=>{if(!m)return'';const x=site(),r=x.rk||{};if(typeof r[m.id]==='string')return r[m.id];for(const[k,t]of[['p1name','과대'],['p2name','부과대']])if(x[k]&&m.name===x[k]&&d.members.filter(z=>z.name===m.name).length===1)return t;return''};
const rkB=t=>t?`<i class="rk${t==='과대'?' f':''}">${esc(t)}</i>`:'',who=(m,z='')=>rkB(RK(m)||z)+esc(nm(m));
/* 과대단은 익명 분류에서 익명과 실명을 고를 수 있음 */
const pick=()=>!!(S.r&&S.r.an&&S.r.an.pick),segH=(r,a='')=>`<span>표시 이름</span><div role="group" aria-label="표시 이름"><button type="button" ${a&&`data-a="${a}:0"`} aria-pressed="${!r}">익명</button><button type="button" ${a&&`data-a="${a}:1"`} aria-pressed="${r}">실명</button></div>`;
/* 글 하나에서 댓글이 익명인지. 새 서버에서는 익명 분류에 있는 예전 글의 댓글도 익명 */
const v12=()=>!!(S.r&&S.r.an&&'pick' in S.r.an),canon=()=>v12()&&Array.isArray(site().canon)?site().canon.filter(c=>cats().includes(c)):null,cAn=p=>!!p&&(canon()?canon().includes(p.cat):!!p.nick||v12()&&anon().includes(p.cat)),flN=()=>isA()&&v12()?+S.r.an.fl||0:0,cRe=p=>pick()&&S.cr===p.id;
/* 익명 글과 댓글은 서버가 작성자를 보내지 않고 닉네임만 보냄 */
/* 익명 닉네임: 단어, 뜻, 그림. 사이트/설정/닉네임단어.txt 에서 고침 */
const NKW=new Map(`桜|벚꽃|🌸|さくら
夜桜|밤 벚꽃|🌸|よざくら
花見|꽃구경|🌸|はなみ
花吹雪|꽃보라|🌸|はなふぶき
梅|매화|🌸|うめ
椿|동백꽃|🌺|つばき
藤|등나무꽃|🪻|ふじ
菫|제비꽃|🪻|すみれ
菊|국화|🌼|きく
紫陽花|수국|💠|あじさい
向日葵|해바라기|🌻|ひまわり
朝顔|나팔꽃|🌺|あさがお
秋桜|코스모스|🌸|コスモス
蓮|연꽃|🪷|はす
薔薇|장미|🌹|ばら
鈴蘭|은방울꽃|💐|すずらん
花束|꽃다발|💐|はなたば
花火|불꽃놀이|🎆|はなび
線香花火|손에 드는 작은 불꽃|🎇|せんこうはなび
若葉|새잎|🌱|わかば
新緑|신록|🌿|しんりょく
四つ葉|네잎클로버|🍀|よつば
木漏れ日|나뭇잎 사이로 비치는 햇살|🌳|こもれび
森|숲|🌲|もり
竹林|대나무 숲|🎋|ちくりん
紅葉|단풍|🍁|もみじ
銀杏|은행나무|🍂|いちょう
落ち葉|낙엽|🍂|おちば
どんぐり|도토리|🌰
松ぼっくり|솔방울|🌲|まつぼっくり
春風|봄바람|🍃|はるかぜ
そよ風|산들바람|🍃|そよかぜ
風鈴|풍경, 바람에 울리는 종|🎐|ふうりん
風車|바람개비|🎏|かざぐるま
追い風|순풍|⛵|おいかぜ
青空|파란 하늘|☀️|あおぞら
朝日|아침 해|🌅|あさひ
夕日|석양|🌇|ゆうひ
夕焼け|저녁노을|🌇|ゆうやけ
朝焼け|아침노을|🌅|あさやけ
夜明け|새벽녘|🌄|よあけ
日向|양지|☀️|ひなた
日向ぼっこ|햇볕 쬐기|☀️|ひなたぼっこ
晴れ|맑음|☀️|はれ
快晴|구름 한 점 없는 맑음|🌞|かいせい
お日様|해님|🌞|おひさま
雲|구름|☁️|くも
入道雲|뭉게구름|⛅|にゅうどうぐも
雨上がり|비 갠 뒤|🌈|あめあがり
虹|무지개|🌈|にじ
雨音|빗소리|🌧️|あまおと
夕立|여름 소나기|🌦️|ゆうだち
梅雨|장마|☔|つゆ
傘|우산|☂️|かさ
雫|물방울|💧|しずく
霧|안개|🌫️|きり
初雪|첫눈|❄️|はつゆき
粉雪|가루눈|❄️|こなゆき
雪だるま|눈사람|⛄|ゆきだるま
雪景色|설경|🏔️|ゆきげしき
氷|얼음|🧊|こおり
月|달|🌙|つき
三日月|초승달|🌙|みかづき
満月|보름달|🌕|まんげつ
月見|달구경|🎑|つきみ
月明かり|달빛|🌙|つきあかり
星|별|⭐|ほし
星空|별이 빛나는 하늘|🌌|ほしぞら
流れ星|별똥별|🌠|ながれぼし
天の川|은하수|🌌|あまのがわ
星座|별자리|✨|せいざ
宇宙|우주|🪐|うちゅう
銀河|은하|🌌|ぎんが
惑星|행성|🪐|わくせい
彗星|혜성|☄️|すいせい
地球|지구|🌍|ちきゅう
海|바다|🌊|うみ
波|파도|🌊|なみ
波音|파도 소리|🌊|なみおと
砂浜|모래사장|🏖️|すなはま
貝殻|조개껍데기|🐚|かいがら
灯台|등대|🗼|とうだい
島|섬|🏝️|しま
港|항구|⚓|みなと
湖|호수|🏞️|みずうみ
川|강|🏞️|かわ
滝|폭포|💦|たき
泉|샘|⛲|いずみ
温泉|온천|♨️|おんせん
山|산|⛰️|やま
富士山|후지산|🗻|ふじさん
春|봄|🌷|はる
夏|여름|🍉|なつ
秋|가을|🍁|あき
冬|겨울|⛄|ふゆ
夏休み|여름방학|🏄|なつやすみ
冬休み|겨울방학|🎿|ふゆやすみ
春休み|봄방학|🌷|はるやすみ
七夕|칠석|🎋|たなばた
お正月|설날|🎍|おしょうがつ
祭り|축제|🏮|まつり
縁日|축제날 노점|🏮|えんにち
盆踊り|여름 축제 춤|🪭|ぼんおどり
提灯|등롱|🏮|ちょうちん
浴衣|유카타|👘|ゆかた
着物|기모노|👘|きもの
扇子|부채|🪭|せんす
鳥居|신사 입구의 기둥문|⛩️|とりい
お守り|부적|🧿|おまもり
招き猫|복고양이|🐱|まねきねこ
折り紙|종이접기|🕊️|おりがみ
こいのぼり|잉어 깃발|🎏
けん玉|죽방울 놀이|🪀|けんだま
おにぎり|주먹밥|🍙
お寿司|초밥|🍣|おすし
味噌汁|된장국|🥣|みそしる
うどん|우동|🍜
そば|메밀국수|🍜
ラーメン|라멘|🍜
天ぷら|튀김|🍤|てんぷら
お弁当|도시락|🍱|おべんとう
焼き芋|군고구마|🍠|やきいも
枝豆|풋콩|🫛|えだまめ
カレー|카레|🍛
オムライス|오므라이스|🍳
目玉焼き|달걀 프라이|🍳|めだまやき
焼きそば|볶음면|🍝|やきそば
食パン|식빵|🍞|しょくパン
メロンパン|멜론빵|🍈
お団子|경단|🍡|おだんご
お餅|떡|🍡|おもち
大福|찹쌀떡|🍡|だいふく
どら焼き|팥소를 넣은 팬케이크|🥞|どらやき
たい焼き|붕어빵|🐟|たいやき
羊羹|양갱|🍫|ようかん
煎餅|쌀과자|🍘|せんべい
かき氷|빙수|🍧|かきごおり
綿あめ|솜사탕|🍭|わたあめ
りんご飴|사과 사탕|🍎|りんごあめ
金平糖|별사탕|🍬|こんぺいとう
ソフトクリーム|소프트아이스크림|🍦
ケーキ|케이크|🍰
プリン|푸딩|🍮
ドーナツ|도넛|🍩
クッキー|쿠키|🍪
チョコレート|초콜릿|🍫
飴玉|알사탕|🍬|あめだま
蜂蜜|꿀|🍯|はちみつ
抹茶|말차|🍵|まっちゃ
緑茶|녹차|🍵|りょくちゃ
麦茶|보리차|🫖|むぎちゃ
紅茶|홍차|☕|こうちゃ
牛乳|우유|🥛|ぎゅうにゅう
炭酸水|탄산수|🫧|たんさんすい
ココア|코코아|☕
珈琲|커피|☕|コーヒー
苺|딸기|🍓|いちご
林檎|사과|🍎|りんご
蜜柑|귤|🍊|みかん
葡萄|포도|🍇|ぶどう
西瓜|수박|🍉|すいか
さくらんぼ|체리|🍒
レモン|레몬|🍋
桃|복숭아|🍑|もも
柿|감|🟠|かき
梨|배|🍐|なし
音楽|음악|🎵|おんがく
歌声|노랫소리|🎤|うたごえ
鼻歌|콧노래|🎶|はなうた
子守唄|자장가|🎶|こもりうた
太鼓|북|🥁|たいこ
笛|피리|🪈|ふえ
鈴|방울|🔔|すず
鐘|종|🔔|かね
絵本|그림책|📖|えほん
手紙|편지|💌|てがみ
日記|일기|📔|にっき
本棚|책장|📚|ほんだな
図書館|도서관|📚|としょかん
辞書|사전|📖|じしょ
鉛筆|연필|✏️|えんぴつ
万年筆|만년필|🖋️|まんねんひつ
消しゴム|지우개|✏️|けしゴム
絵の具|물감|🎨|えのぐ
色鉛筆|색연필|🖍️|いろえんぴつ
黒板|칠판|🏫|こくばん
放課後|방과 후|🎒|ほうかご
教室|교실|🏫|きょうしつ
窓際|창가|🪟|まどぎわ
昼休み|점심시간|🍱|ひるやすみ
部活|동아리 활동|🎾|ぶかつ
文化祭|문화제|🎉|ぶんかさい
修学旅行|수학여행|🚌|しゅうがくりょこう
時計|시계|⏰|とけい
砂時計|모래시계|⏳|すなどけい
鍵|열쇠|🔑|かぎ
鏡|거울|🪞|かがみ
宝箱|보물 상자|🎁|たからばこ
宝石|보석|💎|ほうせき
指輪|반지|💍|ゆびわ
硝子|유리|🫙|ガラス
ビー玉|유리구슬|🔮|ビーだま
風船|풍선|🎈|ふうせん
気球|열기구|🎈|ききゅう
紙飛行機|종이비행기|🛩️|かみひこうき
しゃぼん玉|비눗방울|🫧|しゃぼんだま
凧|연|🪁|たこ
地図|지도|🗺️|ちず
旅|여행|🧳|たび
切符|표|🎫|きっぷ
電車|전철|🚃|でんしゃ
新幹線|신칸센|🚅|しんかんせん
自転車|자전거|🚲|じてんしゃ
飛行機|비행기|✈️|ひこうき
船|배, 타는 것|🚢|ふね
駅|역|🚉|えき
橋|다리, 건너는 것|🌉|はし
坂道|언덕길|🛤️|さかみち
近道|지름길|🛤️|ちかみち
路地裏|골목 안쪽|🏘️|ろじうら
散歩|산책|👟|さんぽ
寄り道|딴 길로 새기|🚶|よりみち
昼寝|낮잠|💤|ひるね
朝寝坊|늦잠|⏰|あさねぼう
夢|꿈|💭|ゆめ
初夢|새해 첫 꿈|💭|はつゆめ
空想|공상|💭|くうそう
魔法|마법|🪄|まほう
奇跡|기적|✨|きせき
秘密|비밀|🤫|ひみつ
謎|수수께끼|❓|なぞ
冒険|모험|🧭|ぼうけん
物語|이야기|📖|ものがたり
伝説|전설|🐉|でんせつ
希望|희망|🕯️|きぼう
勇気|용기|🦁|ゆうき
元気|기운, 활기|💪|げんき
笑顔|웃는 얼굴|😊|えがお
幸せ|행복|🍀|しあわせ
友情|우정|🤝|ゆうじょう
約束|약속|🤙|やくそく
応援|응원|📣|おうえん
挑戦|도전|🚀|ちょうせん
努力|노력|🔥|どりょく
情熱|열정|🔥|じょうねつ
自由|자유|🕊️|じゆう
平和|평화|🕊️|へいわ
感謝|감사|🙏|かんしゃ
思い出|추억|📷|おもいで
青春|청춘|🏃|せいしゅん
初恋|첫사랑|💘|はつこい
憧れ|동경|🌟|あこがれ
永遠|영원|♾️|えいえん
瞬間|순간|📸|しゅんかん
未来|미래|🚀|みらい
始まり|시작|🎬|はじまり
乾杯|건배|🥂|かんぱい
拍手|박수|👏|はくしゅ
内緒話|귓속말|🤫|ないしょばなし
のんびり|느긋하게|🛋️
わくわく|두근두근 설렘|💓
きらきら|반짝반짝|✨
ふわふわ|폭신폭신|☁️
もふもふ|복슬복슬|🧸
ぽかぽか|따끈따끈|☀️
にこにこ|방긋방긋|😊`.split('\n').map(x=>{const[w,m,e,y]=x.split('|');return[w,[m,e,y]]})),nkw=n=>NKW.get(String(n||'').replace(/\d+$/,''));
/* 후리가나: 한자 위에만 붙임 */
const rby=n=>{const y=(nkw(n)||[])[2],w=n.replace(/\d+$/,'');if(!y)return esc(n);const K=/^[一-龠々]/,P=w.match(/[一-龠々]+|[^一-龠々]+/g),m=y.match(new RegExp('^'+P.map(p=>K.test(p)?'(.+?)':p).join('')+'$'));if(!m)return esc(n);let i=1;return P.map(p=>K.test(p)?`<ruby>${esc(p)}<rt>${esc(m[i++])}</rt></ruby>`:esc(p)).join('')+esc(n.slice(w.length))};
const wh=x=>x.nick?`<span lang="ja">${rby(x.nick)}</span>${nkw(x.nick)?` <small class="nk">${esc(nkw(x.nick)[0])}</small>`:''}${x.by===S.uid?' (나)':''}`:who(mem(x.by)),anon=()=>S.r&&S.r.an?(site().anon||[]).filter(c=>cats().includes(c)):[];
const nm=m=>m&&m.name?(m.grade?m.grade+'학년 ':'')+m.name:'알 수 없음';
const named=()=>d.members,site=()=>d.site.find(x=>x.id==='main')||{};
const posts=()=>S.r?S.r.posts:[],cms=pid=>S.r.comments.filter(c=>c.post===pid);
const cnt=(k,id)=>(S.r.n[k]||{})[id]||0,likes=id=>cnt('likes',id);
const did=(k,id)=>new Set(((S.r.by||{})[k]||{})[id]||[]),notYet=(k,id)=>{const s=did(k,id);return d.members.filter(m=>!s.has(m.id))};
const inS=(s,l)=>S.r.entries.filter(e=>e.s===s&&e.l===l).map(e=>mem(e.m)).filter(Boolean);
const thr=L=>(L||[]).map(t=>{const ms=t.msgs,last=f=>Math.max(0,...ms.filter(x=>x.f===f).map(x=>x.at));return{...t,ms,at:ms.length?ms[ms.length-1].at:0,uu:last('s')>t.seenU,us:last('u')>t.seenS}}).sort(byAt);
const myT=()=>thr(S.r&&S.r.mine),allT=()=>thr(S.r&&S.r.inbox);

/* 저장소 */
// 저장소가 보내는 안내도 같은 말투로 바꿔서 보여줌
const pol=t=>String(t).replace(/줘(?!요)|세요(?![가-힣])/g,x=>x==='줘'?'주십시오':'십시오').replace(/(이에요|예요)(?![가-힣])/g,'입니다').replace(/아니에요/g,'아닙니다').replace(/해요(?![가-힣])/g,'합니다').replace(/([가-힣])[어아]요(?![가-힣])/g,(m,c)=>(c.charCodeAt()-44032)%28?c+'습니다':m);
const say=m=>{throw{say:pol(m)}};
const errMsg=e=>e&&e.say?e.say:!navigator.onLine||/fetch|network|load failed|timed? ?out/i.test(e&&e.message||'')?'인터넷에 연결하지 못했습니다. 연결을 확인하고 다시 시도해주십시오':'처리하지 못했습니다. 잠시 후 다시 시도해주십시오';
let sb=null;
async function rpc(fn,args){const{data,error:e}=await sb.rpc(fn,args||{});if(!e)return data;
if(e.code==='P0005'){await unlock();return rpc(fn,args)}
if(e.code==='P0002'||e.code==='PGRST301'||e.code==='PGRST303'||e.code==='42501'){signedOut();if(e.code==='P0002'&&await status()&&S.st)say(S.st.state==='wait'?'과대단의 승인을 기다리고 있습니다':'가입 신청이 필요합니다');say('다시 로그인해주십시오')}if(e.code==='P0001')say(e.message);throw e}
async function status(){try{const{data,error}=await sb.rpc('my_status');if(error)return false;S.au=((await sb.auth.getSession()).data.session?.user||{}).id;if(data.state==='gone')await sb.auth.signOut({scope:'local'}).catch(()=>{});S.st=['code','ok','gone'].includes(data.state)?null:data;render();return data.state==='ok'?false:true}catch{return false}}
const act=async(fn,args)=>{const r=await rpc(fn,args);await pull();return r};
const PATH=/"((?:board|doc|anon)\/[\w-]+(?:\/[\w-]+)?\.(?:jpg|mp4))"/g,paths=o=>[...new Set([...JSON.stringify(o||null).matchAll(PATH)].map(m=>m[1]))];
const isV=p=>p.endsWith('.mp4');
async function sign(){const now=Date.now();for(const p in URLS)if(URLS[p].x<now)delete URLS[p];const need=paths(S.r).filter(p=>!isV(p)).filter(p=>!URLS[p]||URLS[p].x<now+36e5);/* 사진 주소는 12시간만 열림 */
for(let i=0;i<need.length;i+=200){const{data}=await sb.storage.from('photos').createSignedUrls(need.slice(i,i+200),43200);(data||[]).forEach(x=>{if(x.signedUrl)URLS[x.path]={u:x.signedUrl,x:now+432e5}})}
if(need.length){try{KEEP.setItem('photo-urls',JSON.stringify(URLS))}catch{}return true}}
const rmFiles=async L=>{const v=L.filter(isV),p=L.filter(x=>!isV(x));if(p.length)await sb.storage.from('photos').remove(p);if(v.length)await sb.storage.from('videos').remove(v)};
const rmAll=async id=>{for(const k of['videos','photos'])for(let i=0;i<5;i++){const{data}=await sb.storage.from(k).list('board/'+id,{limit:500});if(!data||!data.length)break;await rmFiles(data.map(f=>`board/${id}/${f.name}`))}if(id===me().id&&apic()){const L=await rpc('pic_mine');for(let i=0;i<L.length;i+=100)await rmFiles(L.slice(i,i+100))}};
/* 다른 화면에 쓰일 글자와 배경 그림을 한가할 때 미리 받아 두어 화면을 옮길 때 글자가 바뀌거나 멈추지 않게 함 */
let WU=0,WI=null;const warm=()=>{if(WU||!S.r)return;WU=1;setTimeout(()=>{try{const t=[...new Set(JSON.stringify([S.r.docs,S.r.posts,S.r.comments,S.r.members])+Object.values(V).join('')+subs)].join('');document.fonts.load('400 17px "Pretendard Variable"',t).catch(()=>{});document.fonts.load('700 17px "Pretendard Variable"',t).catch(()=>{});if(SC[1]){WI=new Image;WI.src=SC[0]+'.webp';WI.decode().catch(()=>{})}}catch(e){console.error(e)}},1800)};
function take(r){S.r=r;setTimeout(warm);setTimeout(live);setTimeout(psGo);S.lock=Date.now()+(r.me.left||0);S.st=null;S.uid=r.me.id;COLS.forEach(c=>d[c]=r.docs[c]||[]);d.duty=r.duty||[];d.members=r.members}
let pn=0;async function pull(){const n=++pn,r=await rpc('load');if(n!==pn)return;{const o=S.r&&flN();take(r);if(o!==null&&o!==undefined&&flN()>o)toast('확인이 필요한 글이 올라왔습니다. 관리자 > 게시판에서 확인해주십시오')}later();if(await sign().catch(()=>false))later()}
const put=async(p,x)=>{const[c,id]=p.split('/'),old=d[c].find(z=>z.id===id),y=JSON.parse(JSON.stringify(x));await act('doc_save',{p_col:c,p_id:id,p_data:y});const k=new Set(paths(y));await rmFiles(paths(old).filter(f=>!k.has(f)))};
const del=async p=>{const[c,id]=p.split('/'),old=d[c].find(z=>z.id===id);await act('doc_del',{p_col:c,p_id:id});await rmFiles(paths(old))};

/* 메뉴 */
const IG=/^(?=.*[A-Za-z0-9_])[A-Za-z0-9._]{1,30}$/,EM=/^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,}$/,igN=v=>v.replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i,'').replace(/^@/,'').split(/[/?#]/)[0];
const NAV=[['home','홈','home'],['notice','공지','bell'],['events','행사','cal'],['vote','투표','vote'],['board','게시판','board'],['gallery','갤러리','pic'],['voice','건의함','mail'],['pledge','공약','heart']];
const navs=()=>NAV.filter(n=>!(site().off||[]).includes(n[0])),vis=k=>!(site().off||[]).includes(k);
/* #events/아이디, #pledge/아이디 는 하나만 보는 페이지. 없는 아이디면 전체 목록 */
const subI=()=>location.hash.split('/')[1]||'',evH=id=>'#events'+(d.events.some(e=>e.id===id)?'/'+id:'');
const route=()=>{const h=location.hash.slice(1).split('/')[0];return[...navs().map(n=>n[0]),'me','admin'].includes(h)?h:'home'};
function chrome(){$('footer').hidden=!S.r;document.documentElement.classList.toggle('lg',!S.r);if(!S.r){$('#tabs').innerHTML=$('#ic').innerHTML='';return}const r=route(),u=myT().filter(t=>t.uu).length,s=(un()?allT().filter(t=>t.us).length+waits().length:0)+flN();const bd=n=>n?`<i class="bdg" style="font-style:normal">${n}</i>`:'';
const tb=navs().map(([k,l])=>`<a href="#${k}" class="${r===k?'on':''}" ${r===k?'aria-current="page"':''}>${l}</a>`).join('');morph($('#tabs'),tb);
morph($('#ic'),`<a href="#voice" aria-label="우편함${u?', 새 답장 '+u:''}">${ic('mail')}${bd(u)}</a><a href="#me" class="${r==='me'?'on':''}" aria-label="내 정보">${ic('me')}</a>${isA()?`<a href="#admin" class="${r==='admin'?'on':''}" aria-label="관리자">${ic('gear')}${bd(s)}</a>`:''}<button id="ham" aria-label="메뉴" aria-expanded="${HD.classList.contains('fo')}"><i></i><i></i></button>`);
const x=site(),ct=(v)=>{v=v||'';return /^https:\/\//.test(v)?`<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v.replace(/^https:\/\/(www\.)?/,''))}</a>`:/^[\d-]{9,14}$/.test(v)?`<a href="tel:${v}" style="text-decoration:none">${v}</a>`:esc(v||'준비 중')};
const mr=n=>{const g=x[`p${n}ig`],m=x[`p${n}em`],L=[x['p'+n]||!g&&!m?ct(x['p'+n]):'',g&&IG.test(g)?`<a href="https://www.instagram.com/${esc(g)}/" target="_blank" rel="noopener noreferrer" aria-label="인스타그램 ${esc(g)}"><small>인스타그램</small>@${esc(g)}</a>`:'',m&&EM.test(m)?`<a href="mailto:${esc(m)}" aria-label="이메일 ${esc(m)}"><small>이메일</small>${esc(m).replace('@','<wbr>@')}</a>`:''];return L.filter(Boolean).map(h=>`<b>${h}</b>`).join('')};
$('#ft').innerHTML=`<a href="#voice"><span>${esc((x.hm||{}).f1||'하고 싶은 말이 있다면')}</span><b>건의함</b></a><div><span>과대 연락처${x.p1name?' · '+esc(x.p1name):''}</span>${mr(1)}</div><div><span>부과대 연락처${x.p2name?' · '+esc(x.p2name):''}</span>${mr(2)}</div><div class="jpf"><span>${esc((x.hm||{}).f2||'한영외국어고등학교 일본어과')}</span></div>`}

/* 조각 */
const sec=(h,sub,body,act='')=>`<section><div class="w"><div class="sh"><div><h2>${h}</h2>${sub?`<p>${sub}</p>`:''}</div><div class="row">${act}</div></div>${body}</div></section>`;
const no=t=>`<div class="no">${t}</div>`;
/* 학생 기능 허용과 차단: 화면에서 감추기만 하는 것이 아니라 서버도 거절함 */
const PERM={photo:['갤러리 사진 올리기','학생이 앨범에 직접 사진을 올립니다. 올린 사람의 이름이 함께 표시됩니다.'],video:['갤러리 영상 올리기','학생이 앨범에 30초까지의 영상을 직접 올립니다. 많이 볼수록 서버 사용량이 늘어납니다.'],post:['게시판 글쓰기','새 글 작성과 수정'],pimg:['게시판 사진 첨부','이름이 표시되는 글에 새 사진을 첨부합니다'],aimg:['익명 글 사진 첨부','익명 글에 새 사진을 첨부합니다. 올린 사람은 과대단에게도 표시되지 않습니다'],comment:['게시판 댓글','댓글 작성'],like:['게시판 좋아요','좋아요 누르기'],vote:['투표 참여','차단하면 모든 투표가 멈추고, 이미 한 투표도 변경할 수 없습니다'],sport:['종목 신청','차단하면 신청과 취소가 모두 멈춥니다. 과대단은 명단을 직접 변경할 수 있습니다'],letter:['건의함 쪽지','학생이 새 쪽지와 답장을 보냅니다'],join:['가입 신청','새로운 학생의 가입 신청']};
const may=k=>(d.site.find(x=>x.id==='allow')||{})[k]??!['photo','video'].includes(k),shut=t=>`<p class="m shut">${t}</p>`;
const pmB=L=>`<div class="pm">${L.filter(k=>k!=='aimg'||apic()).map(k=>`<label class="sw"><span><b>${PERM[k][0]}</b><small>${PERM[k][1]}</small></span><em>${may(k)?'허용':'차단'}</em><input type="checkbox" role="switch" data-a="perm:${k}" ${may(k)?'checked':''}></label>`).join('')}</div>`;
const ab=(a,l,c='b s')=>S.admin?`<button class="${c}" data-a="${a}">${l}</button>`:'';
const evn=id=>(d.events.find(e=>e.id===id)||{}).name||'';
const RED={'#d7263d':'#a80f2a','#1d3557':'#1d3557','#e9a8b1':'#c25468','#1f7a4d':'#2b5d4b'};
const pat=(c,i)=>`class="k${i%3} `+'%"'+` style="--k:${RED[c]||(/^#[0-9a-f]{6}$/i.test(c||'')?c:'#8f0c22')}"`;
const pt=(c,i,cls)=>pat(c,i).replace('%',cls);
const closed=p=>!!(p.closed||p.closesAt&&new Date(p.closesAt)<new Date());
const sortE=()=>[...d.events].sort((a,b)=>(pd(a.date)||9e15)-(pd(b.date)||9e15)),upE=()=>sortE().filter(e=>!pd(e.date)||pd(e.date)>=today());
const srtN=()=>[...d.notices].sort((a,b)=>!!b.pinned-!!a.pinned||byAt(a,b));
/* noack: 확인 버튼이 없는 공지. 안 읽음 표시와 확인 인원에서도 뺌. by: 작성한 과대단, ed: 작성자가 아닌데 수정한 과대단. 둘 다 서버가 로그인한 계정으로 기록함 */
const isR=n=>!!n.noack||!!(me().reads||{})[n.id],ackN=()=>d.notices.filter(n=>!n.noack),nBy=n=>{const m=n.by&&mem(n.by);const e=m&&n.ed&&n.ed!==n.by&&mem(n.ed);return m?[RK(m),m.name].filter(Boolean).join(' ')+(e?` (${e.name} 수정)`:''):''};

const cno=no=>/^[1-3]\d{4}$/.test(no||'')?no.slice(0,3):'',cnm=c=>c[0]+'학년 '+(+c.slice(1))+'반',CL=['103','104','203','204','303','304'];
const can=(p,m)=>p.only?p.only.includes(m.id):p.cls?p.cls.includes(cno(m.no)):p.grades?p.grades.includes(m.grade):true;
/* 비밀 투표는 결과가 중간에 보이면 참여한 이름을 볼 수 없음 */
const seeV=p=>p.named||p.show==='end';
const tgt=p=>p.only?'지정된 학생':p.cls?p.cls.map(cnm).join(', '):p.grades?p.grades.join('·')+'학년':'우리 과 전체';
function pollC(p){const el=can(p,me()),en=p.onlyN??d.members.filter(m=>can(p,m)).length;const v=(me().votes||{})[p.id],c=closed(p),ta=S.r.tally[p.id]||{},n=S.r.voted[p.id]||0;
const sh=c||p.show==='always'||v&&p.show!=='end',mx=Math.max(1,...Object.values(ta)),nv=S.admin&&seeV(p)?notYet('votes',p.id).filter(m=>can(p,m)):[],pk=S.admin&&p.named&&(S.r.picks||{})[p.id];
return `<article class="c"><div class="row"><span class="t ${c?'':'r'}">${c?'마감':'진행 중'}</span>${evn(p.eventId)?`<span class="m">${esc(evn(p.eventId))}</span>`:''}<span class="sp"></span>${ab('ed:poll:'+p.id,'수정','lnk')}</div>
<h3 style="margin:12px 0 4px">${esc(p.q)}</h3><p class="m" style="margin-bottom:14px">${p.closesAt?(c?'투표가 끝났습니다':ftl(p.closesAt)+' 마감'):'마감 없음'}<br>대상: ${tgt(p)} ${en}명 중 ${n}명 참여</p>
${p.img?`<button class="zi" data-a="zimg:polls:${p.id}" aria-label="투표 후보 사진 크게 보기"><img src="${esc(src(p.img))}" alt="투표 후보 사진" style="width:100%;border-radius:14px;max-height:340px;object-fit:contain;background:var(--bg)"></button>`:''}${p.named?'<p class="m">과대단이 누가 무엇을 골랐는지 볼 수 있는 투표입니다.</p>':c&&n?'<p class="m">비밀 투표라서 누가 무엇을 골랐는지는 마감할 때 지웠습니다.</p>':''}
${p.options.map(o=>{const k=ta[o]||0,pc=n?Math.round(k/n*100):0;return `<button class="op ${v===o?'me':''}" data-a="vote:${p.id}" data-v="${esc(o)}" aria-pressed="${v===o}" ${c||!el||!may('vote')?'disabled':''}>${sh?`<i style="width:${pc}%"></i>`:''}<span><span style="font-weight:${sh&&k===mx?700:500}">${esc(o)}</span>${sh?`<span class="m num">${k}표</span>`:''}</span></button>`}).join('')}
${!c&&!may('vote')?shut('현재 투표가 차단되어 있습니다.'):!el&&!c?'<p class="m" style="margin-top:12px">이 투표의 대상자가 아니라서 투표할 수 없습니다. 결과는 마감 뒤에 볼 수 있습니다.</p>':sh?'':`<p class="m" style="margin-top:12px">${p.show==='end'?'결과는 마감 뒤에 볼 수 있습니다.':'투표하면 결과가 보입니다.'} 마감 전까지 바꿀 수 있습니다.</p>`}${S.admin&&!c&&nv.length?`<div class="who">아직 투표 안 한 친구 ${nv.length}명: ${nv.map(x=>esc(nm(x))).join(', ')}</div>`:''}${pk?`<div class="who">${p.options.map(o=>`<b>${esc(o)}</b>: ${Object.keys(pk).filter(m=>pk[m]===o).map(m=>esc(nm(mem(m)))).join(', ')||'없음'}`).join('<br>')}</div>`:''}</article>`}

function sportC(s){const v=(me().sports||{})[s.id];return `<article class="c"><div class="row"><h3>${esc(s.name)}</h3><span class="sp"></span>${ab('ed:sport:'+s.id,'수정','lnk')}</div>${s.note?`<p class="m">${esc(s.note)}</p>`:''}<div style="margin-top:14px">
${(s.slots||[]).map(l=>{const w=inS(s.id,l.label),on=v===l.label,f=w.length>=l.n;return `<div class="sl"><div style="flex:1"><b>${esc(l.label)}</b> <span class="m num">${w.length}/${l.n}</span><div class="dots">${Array.from({length:Math.min(40,Math.max(l.n,w.length))},(_,i)=>`<i class="${i<w.length?'f':''}"></i>`).join('')}</div>${w.length?`<p class="m" style="margin-top:5px">${w.map(x=>esc(nm(x))).join(', ')}</p>`:''}</div><button class="b s ${on?'on':''}" data-a="sport:${s.id}" data-v="${esc(l.label)}" ${f&&!on||!may('sport')?'disabled':''}>${on?'신청함':f?'마감':may('sport')?'신청':'차단됨'}</button></div>`}).join('')}</div></article>`}

const lyr=t=>String(t||'').split('\n').map(l=>l.trim()?`<div class="ln">${l.split('|').slice(0,3).map((x,i)=>x.trim()?`<${['q','span','small'][i]} ${i?'':'lang="ja"'}>${esc(x.trim())}</${['q','span','small'][i]}>`:'').join('')}</div>`:'<div style="height:18px"></div>').join('');
function songs(L){const g=L.find(x=>x.id===S.sng)||L[0],my=me().songs||{},n=named(),ok=cnt('songs',g.id),nt=S.admin?notYet('songs',g.id):[];const u=/^https:\/\//.test(g.url||'')?g.url:'';
return `<div class="sg"><nav aria-label="응원가 목록">${L.map(x=>`<button class="${x===g?'on':''}" data-a="sng:${x.id}"><b>${esc(x.title)}</b><span class="m">${my[x.id]?'외움':''}</span></button>`).join('')}</nav>
<div class="ly ${S.hs?'hs':''} ${S.hm?'hm':''}"><div class="row"><h3 style="flex:1 1 200px">${esc(g.title)}</h3>${ab('ed:song:'+g.id,'가사 · 정보 수정','lnk')}</div>${g.memo?`<p class="m" style="margin-top:6px">${esc(g.memo)}</p>`:''}
${g.lyrics?`<div class="row" style="margin:20px 0 10px"><button class="b s ${S.hs?'':'on'}" data-a="tg:hs" aria-pressed="${!S.hs}">발음</button><button class="b s ${S.hm?'':'on'}" data-a="tg:hm" aria-pressed="${!S.hm}">뜻</button><button class="b s" data-a="big:${g.id}">${ic('big')}크게 보기</button></div>${lyr(g.lyrics)}`:`<div class="no" style="margin:22px 0">아직 가사가 없습니다${S.admin?`<br><button class="b p s" style="margin-top:14px" data-a="ed:song:${g.id}">가사 넣기</button>`:''}</div>`}
${yt(g.url)&&S.vid===g.id?`<iframe src="https://www.youtube-nocookie.com/embed/${yt(g.url)}" title="응원가 영상" allow="fullscreen" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;border-radius:14px;margin-top:14px"></iframe>`:''}
<div class="row" style="margin-top:24px"><button class="b ${my[g.id]?'on':'p'}" data-a="song:${g.id}">${my[g.id]?'다 외웠습니다':'외웠으면 누르기'}</button>${yt(u)?`<button class="b" data-a="vid:${g.id}">${ic('play')}${S.vid===g.id?'영상 닫기':'영상 보기'}</button>`:u?`<a class="b" href="${esc(u)}" target="_blank" rel="noopener">${ic('play')}영상 보기</a>`:''}<span class="sp"></span><span class="m num">${n.length}명 중 ${ok}명이 외웠습니다</span></div><div class="pg" style="margin-top:12px"><i style="width:${n.length?ok/n.length*100:0}%"></i></div>${S.admin&&nt.length?`<div class="who">아직 외우는 중: ${nt.map(x=>esc(nm(x))).join(', ')}</div>`:''}</div></div>`}

const inR=a=>d.media.filter(m=>a==='_'?!d.albums.some(x=>x.id===m.albumId):m.albumId===a);
/* 갤러리 순서: 날짜 최신순(기본), 오래된순, 직접 배열. 날짜는 직접 입력한 날짜, 관련 행사 날짜, 등록한 날 순서로 사용 */
const DY=/^\d{4}-\d\d-\d\d$/,aDay=a=>DY.test(a.date||'')?a.date:(e=>e&&DY.test(e.date||'')?e.date:'')(a.eventId&&d.events.find(e=>e.id===a.eventId)),kDay=a=>aDay(a)||(t=>`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`)(new Date(a.at||0)),yDay=a=>aDay(a).split('-').filter(Boolean).map(n=>+n+'.').join(' ');
const arr=(L,o)=>{const R=L.map(a=>[kDay(a),a]).sort((p,q)=>p[0]<q[0]?1:p[0]>q[0]?-1:byAt(p[1],q[1])).map(z=>z[1]),m=o&&o.m;if(m==='old')R.reverse();if(m==='hand'){const I=new Map((o.ids||[]).map((k,i)=>[k,i]));R.sort((a,b)=>(I.get(a.id)??-1)-(I.get(b.id)??-1))}return R};
const inA=(a,o)=>arr(inR(a),o||(d.albums.find(x=>x.id===a)||{}).so);
const albs=()=>{const C=new Map([...d.albums].sort(byAt).map((a,i)=>[a.id,i])),L=arr(d.albums,site().ao).map(a=>({...a,i:C.get(a.id)}));if(inA('_').length)L.push({id:'_',name:'기타',i:9});return L};
const albG=L=>`<div class="al">${L.map(a=>{const m=inA(a.id);return `<button data-a="alb:${a.id}">${cvH(a)}<b>${esc(a.name)}</b><span class="m">${[yDay(a),m.length?m.length+'개':yDay(a)?'0개':'아직 비어 있습니다'].filter(Boolean).join(' · ')}</span></button>`}).join('')}</div>`;
const thumb=x=>x.loc?x.loc:x.kind==='video'&&!x.file?`https://i.ytimg.com/vi/${yt(x.url)}/mqdefault.jpg`:src(x.file,1);
/* 영상 미리보기는 자르지 않고 전체를 보여주고, 남는 자리는 같은 그림을 흐리게 채움. 큰 그림이 없는 유튜브 영상은 작은 그림으로 바꿈 */
const thI=(x,alt='',o={})=>{const v=x.kind==='video',t=thumb(x),b=x.loc||(x.file?(o.big?src(x.file):t):t.replace('mqdefault','hq720'));return (o.fit||(v?'full':'fill'))==='full'?`<i class="vf"><img src="${esc(t)}" alt="" aria-hidden="true" loading="lazy"><img src="${esc(b)}" alt="${esc(alt)}" loading="lazy"></i>`:`<img src="${esc(b)}" alt="${esc(alt)}" loading="lazy"${o.x==null?'':` style="object-position:${+o.x}% ${+o.y}%"`}>`};
/* 앨범마다 관리자가 정한 모습(vw): cv 표지, own 따로 올린 표지, cf 표지 맞춤, x·y 위치, sz 사진 크기, pf 사진 맞춤 */
const cvO=(a,v,m)=>v.cv==='none'?null:v.cv==='own'&&v.own?{kind:'image',file:v.own,loc:v.loc}:m.find(x=>x.id===v.cv)||m.find(x=>x.kind!=='video')||m[0];
/* 사진이 없는 앨범의 기본 표지: 일본 전통 무늬(청해파, 마엽, 칠보, 귀갑)를 금색 선으로 그림 */
const WA=[
()=>{let s='';for(let r=0;r<=4;r++)for(let x=-1;x<=2;x++)for(const q of[24,17.5,11,4.5])s+=`<circle cx="${x*48+(r%2?24:0)}" cy="${r*12}" r="${q}" fill="var(--k)"/>`;return[48,24,s]},
()=>{const S=44,h=S*Math.sqrt(3)/2;let s='';const T=(p)=>{const g=[(p[0][0]+p[1][0]+p[2][0])/3,(p[0][1]+p[1][1]+p[2][1])/3];s+=`<path d="M${p.map(q=>q.map(n=>n.toFixed(2)).join(' ')).join('L')}Z${p.map(q=>`M${g.map(n=>n.toFixed(2)).join(' ')}L${q.map(n=>n.toFixed(2)).join(' ')}`).join('')}"/>`};for(let r=0;r<2;r++)for(let i=-1;i<2;i++){const o=r?S/2:0,x=i*S+o,y=r*h;T([[x,y],[x+S,y],[x+S/2,y+h]]);T([[x+S,y],[x+S*1.5,y+h],[x+S/2,y+h]])}return[S,2*h,s]},
()=>{let s='';for(const[x,y]of[[0,0],[46,0],[0,46],[46,46],[23,23]])s+=`<circle cx="${x}" cy="${y}" r="23"/>`;for(const[x,y]of[[23,0],[0,23],[46,23],[23,46]])s+=`<path d="M${x-3} ${y}l3-3 3 3-3 3z" fill="#ecd3a0" stroke="none" opacity=".75"/>`;return[46,46,s]},
()=>{const R=26,w=R*Math.sqrt(3),X=(x,y,r)=>`<path d="M${[...Array(6)].map((_,k)=>{const t=Math.PI/3*k+Math.PI/6;return(x+r*Math.cos(t)).toFixed(2)+' '+(y+r*Math.sin(t)).toFixed(2)}).join('L')}Z"/>`;let s='';for(const[x,y]of[[0,0],[w,0],[w/2,R*1.5],[0,R*3],[w,R*3]])s+=X(x,y,R)+X(x,y,R*.72)+`<g transform="translate(${x} ${y}) scale(.62)" stroke-width="1.5">${[0,72,144,216,288].map(q=>`<path transform="rotate(${q})" d="${petal(13)}"/>`).join('')}</g>`;return[w,R*3,s]}];
let waN=0;const waH=i=>{const n=(i||0)%4,[w,h,g]=WA[n](),id='wa'+waN++;return `<svg class="wa" aria-hidden="true"><defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><g fill="none" stroke="#ecd3a0" stroke-opacity=".62">${g}</g></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg><em><svg viewBox="-16 -16 32 32" width="66" height="66" fill="#f7e6c4" aria-hidden="true">${[0,72,144,216,288].map(q=>`<path transform="rotate(${q})" d="${petal(13)}"/>`).join('')}</svg></em>`};
const cvH=(a,v=a.vw||{},m=inA(a.id))=>{const c=cvO(a,v,m),e=d.events.find(x=>x.id===a.eventId);return `<span ${pt(e&&e.color,a.i,'cv')}>${c?thI(c,'',{fit:v.cf,x:v.x??50,y:v.y??50}):waH(a.i)}</span>`};
const ytF=e=>{const i=e.target;if(i.tagName==='IMG'&&/ytimg.*hq720/.test(i.src)&&(e.type==='error'||i.naturalWidth<=120))i.src=i.src.replace('hq720','mqdefault')};document.addEventListener('load',ytF,true);document.addEventListener('error',ytF,true);
const phs=(L,k,v={})=>`<div class="ph${v.sz==='l'?' l':v.sz==='w'?' l wd':''}">${L.map((x,i)=>`<button data-a="lb:${k}:${i}" aria-label="${esc(x.cap||'사진 크게 보기')}">${thI(x,x.cap||'',{fit:v.pf,big:v.sz==='w'})}${x.kind==='video'?ic('play')+(x.cap?`<span class="vt">${esc(x.cap)}</span>`:''):''}</button>`).join('')}</div>`;
const plS=t=>{if(!vis('pledge'))return'';const P=[...d.pledges].sort(byO);if(!P.length)return'';return `<div class="ps"><span class="m">${t}</span><span class="seg">${P.map(p=>`<i class="${p.status==='done'?'d':p.status==='doing'?'w1':''}"></i>`).join('')}</span><span class="m">${P.length}개 중 ${P.filter(p=>p.status==='done').length}개 완료</span><span class="sp"></span><a class="lnk" href="#pledge">인증 보기</a></div>`};
/* 게시판 프로필: 익명은 닉네임의 동물, 이름이 있는 글은 이름 두 글자. 색은 닉네임마다 정해져 있음 */
const ANI={'きつね':'🦊','たぬき':'🦝','うさぎ':'🐰','ねこ':'🐱','しばいぬ':'🐶','ペンギン':'🐧','パンダ':'🐼','くま':'🐻','ふくろう':'🦉','つばめ':'🐦','すずめ':'🐤','金魚':'🐠','くじら':'🐳','いるか':'🐬','かめ':'🐢','かえる':'🐸','りす':'🐿️','はりねずみ':'🦔','ひつじ':'🐑','しか':'🦌','ラッコ':'🦦','かわうそ':'🦦','アルパカ':'🦙','ハムスター':'🐹'},ANK=Object.keys(ANI).sort((a,b)=>b.length-a.length);
const hue=k=>{let h=0;for(const c of k||'')h=(Math.imul(h,31)+c.codePointAt(0))>>>0;return h%24*15};
/* 한 글 안에서는 사람마다 색이 겹치지 않게 함. 글쓴이부터 원래 색을 갖고, 비슷한 색이 있으면 다음 색으로 */
const who1=x=>x.nick||x.by||'',hues=(p,C)=>{const M={};for(const x of[p,...C]){const k=who1(x);if(k in M)continue;const U=Object.values(M),g=U.length<6?45:U.length<11?30:15;let h=hue(k);for(let i=0;i<24&&U.some(u=>Math.min(Math.abs(u-h),360-Math.abs(u-h))<g);i++)h=(h+15)%360;M[k]=h}return x=>M[who1(x)]};
const av=(x,H)=>{const k=x.nick;if(!k)return `<span class="av nm" style="--h:${H??hue(x.by)}" aria-hidden="true">${esc(((mem(x.by)||{}).name||'?').slice(-2))}</span>`;const h=H??hue(k),b=k.replace(/\d+$/,''),a=ANK.find(n=>b.endsWith(n));return `<span class="av an" aria-hidden="true" style="background:linear-gradient(135deg,hsl(${h} 62% 58%),hsl(${(h+48)%360} 62% 42%))">${nkw(k)?nkw(k)[1]:a?ANI[a]:'🌸'}</span>`};
const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'방금':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':m<10080?Math.floor(m/1440)+'일 전':ft(t)};
const poR=p=>{const c=cms(p.id).length,l=likes(p.id),me1=(me().likes||{})[p.id];return `<article class="po"><button class="pbx" data-a="post:${p.id}"><span class="pfh">${av(p)}<span class="pn"><b>${wh(p)}</b><span class="m">${ago(p.at)} · ${esc(p.cat)}${p.done?' · 해결됨':''}</span></span></span><strong>${esc(p.title)}</strong><span class="ex">${esc(p.text)}</span>${p.img?`<img src="${esc(src(p.img,1))}" alt="첨부 사진">`:''}</button><div class="pa"><button class="${me1?'on':''}" ${may('like')||me1?'':'disabled'} data-a="like:${p.id}" aria-pressed="${!!me1}" aria-label="좋아요 ${l||0}">${ic('heart')}${l||''}</button><button data-a="post:${p.id}" aria-label="댓글 ${c}">${ic('talk')}${c||''}</button></div></article>`};
/* 쪽지 */
function box(L,side){const sel=side==='s'?S.sth:S.th,t=L.find(x=>x.id===sel),un=x=>side==='s'?x.us:x.uu;
return `<div class="mb ${t?'op1':''}"><aside>${L.length?L.map(x=>`<button class="en ${x===t?'on':''} ${un(x)?'u':''}" data-a="th:${side}" data-v="${esc(x.id)}">${ic(un(x)?'mail':'open')}<span class="x"><span class="row"><b>${esc(x.cat)}</b><span class="sp"></span><span class="m num">${ft(x.at)}</span></span><p class="m">${esc((x.ms[x.ms.length-1]||{}).t)}</p>${un(x)?`<span class="t f">${side==='s'?'새 건의':'새 답장'}</span>`:x.ms.some(z=>z.f==='s')?'<span class="t">답장 완료</span>':`<span class="t">${side==='s'?'답장 필요':'답장 기다리는 중'}</span>`}</span></button>`).join(''):`<p class="m" style="padding:40px 24px;text-align:center">${side==='s'?'들어온 건의가 없습니다':'아직 보낸 쪽지가 없습니다'}</p>`}</aside>
<div class="cv2">${t?`<div class="row"><button class="b s bk" data-a="th:${side}" data-v="">${ic('l')}목록</button><h3>${esc(t.cat)}</h3><span class="sp"></span>${side==='s'?`<button class="lnk" data-a="pub" data-v="${esc(sel)}">질문 모음에 공개</button><button class="lnk" data-a="tdel" data-v="${esc(sel)}">삭제</button>`:''}</div><div class="msgs">${t.ms.map(m=>{const r=m.f===(side==='s'?'s':'u');return `<div class="bu pre ${r?'r':''}">${esc(m.t)}</div><p class="bt ${r?'r':''}">${m.f==='s'?(mem(m.by)?who(mem(m.by),'과대단'):'과대단'):side==='s'?'익명':'나'}, ${ftl(m.at)}</p>`}).join('')}</div>
${side==='s'||may('letter')?`<form class="rp" data-f="reply:${side}" data-v="${esc(sel)}"><textarea id="rp_${side}" aria-label="답장" placeholder="${side==='s'?'답장 작성':'이어서 작성'}" maxlength="1000" required></textarea><button class="b p">보내기</button></form>`:shut('현재 쪽지를 보낼 수 없습니다.')}`:`<div class="m" style="margin:auto;text-align:center">${ic('open')}<br>쪽지를 고르면 여기에서 볼 수 있습니다</div>`}</div></div>`}

/* 로그인 화면 문구: 로그인 전에는 front() 가 주는 문구만 읽을 수 있음. 못 읽으면 지난번 문구나 기본 문구 */
const LD={t:'HYFL 일본어과',p:'공지, 행사 일정, 투표, 사진을 한곳에서 보는 일본어과 학생용 웹사이트입니다.\n우리 과 학생만 들어올 수 있습니다.',g:'개인 구글 계정(지메일)으로 로그인해주십시오. 학교 계정은 학교에서 제한하고 있어 사용할 수 없습니다.\n처음이신 경우에도 이 버튼을 이용해주십시오. 학번과 이름으로 가입을 신청하면 과대단이 승인합니다.'};
let LT={};try{LT=JSON.parse(localStorage.front)||{}}catch{}
const lt=k=>{const v=typeof LT[k]==='string'&&LT[k].trim();return v?esc(v).replace(/\n/g,'<br>'):esc(LD[k]).replace(/\n/g,'<br>').replace('개인 구글 계정(지메일)','<b>$&</b>')};
const front=async()=>{try{const{data:z,error}=await sb.rpc('front');if(error)return;const j=JSON.stringify(z||{}),o=JSON.stringify(LT);LT=z||{};try{localStorage.front=j;localStorage.bg=JSON.stringify(LT.bg||[])}catch{}if(j!==o&&!S.r&&!S.st&&$('.login.in')&&!$('.login.in details[open]'))render()}catch{}};

/* 화면 */
const V={
login(){const t=S.st,k=t&&t.state,H=(h,p,b)=>`<div class="w"><div class="login${k?'':' in'}">${k?`<svg viewBox="0 0 32 32">${$('#mark').outerHTML.replace('id="mark"','')}</svg>`:''}<h1>${h}</h1><p class="m">${p}</p>${k?'':(bgPick(),ART())}${b}</div></div>`,o=`<p class="m" style="margin-top:22px">${t?esc(t.email||''):''}<br><button class="lnk" data-a="out" style="text-decoration:underline">다른 계정으로 로그인</button></p>`;
if(k==='wait')return H('승인을 기다리고 있습니다',`${esc(t.no)} ${esc(t.name)} (${esc(t.grade)}학년)<br>과대단이 확인하면 이 화면이 자동으로 바뀝니다.`,`${S.au?`<p class="m" style="margin-top:18px">확인 번호 <b class="num" style="color:var(--ink)">${pin(S.au)}</b><br>따로 하실 일은 없습니다. 과대단이 물어볼 때만 보여주십시오.</p>`:''}<button class="b" style="margin-top:22px" data-a="redo">신청 내용 고치기</button>${o}`);
if(k==='block')return H('들어올 수 없는 계정입니다','잘못된 것 같으면 과대단에게 직접 문의해주십시오.',o);
if(k==='new'||k==='no'){const gn=[t.gname,String(t.email).split('@')[0]].map(x=>(/(?:^|\D)(\d{5})(?!\d)/.exec(x||'')||[])[1]).find(Boolean)||'';
const lk=`<form data-f="link" class="c" style="margin-top:26px"><b>이미 다른 계정으로 가입하셨습니까?</b><p class="m">그 계정의 "내 정보"에서 연결 코드를 만들어 입력하면 같은 사람으로 묶입니다. 승인을 다시 기다리지 않아도 됩니다.</p><label for="lk">연결 코드</label><input id="lk" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="8" required><button class="b p">연결하기</button></form>`;
return H('가입 신청',k==='no'?'<b style="color:var(--rt)">신청이 거절됐습니다.</b><br>학번과 이름을 확인하고 다시 보내주십시오.':'우리 과 학생인지 과대단이 확인한 뒤에 들어올 수 있습니다.',`<form data-f="join"><label for="jn">학번 다섯 자리</label><input id="jn" placeholder="1학년 3반 5번이면 10305" inputmode="numeric" maxlength="10" value="${esc(t.no||(t.school?gn:''))}" required><label for="jm">이름</label><input id="jm" maxlength="20" autocomplete="name" value="${esc(t.name)}" required><label for="jg">학년</label><select id="jg" required><option value="">고르기</option>${[1,2,3].map(g=>`<option value="${g}" ${t.grade===g?'selected':''}>${g}학년</option>`).join('')}</select><p class="m" style="margin-top:10px">본인의 학번과 이름을 정확히 입력해주십시오. 다른 사람의 학번으로 신청하면 계정이 막힙니다.</p><label class="tk" style="align-items:flex-start;border:0"><input type="checkbox" id="ja" required><span>학번, 이름, 학년, 구글 이메일을 과대단이 우리 과 학생 확인과 투표에 사용하는 데 동의합니다. <button type="button" class="lnk" data-a="priv" style="text-decoration:underline;min-height:0">자세히</button></span></label><button class="b p" style="margin-top:10px">신청하기</button></form>${lk}${o}`);}
const ua=navigator.userAgent,app=/KAKAOTALK|Instagram|NAVER\(|Line\//i.test(ua),kko=/KAKAOTALK/i.test(ua),ext='kakaotalk://web/openExternal?url='+encodeURIComponent(location.origin+location.pathname);
/* 안드로이드에는 사파리가 없으므로 크롬을 바로 열어줌. 크롬이 없으면 휴대폰의 기본 브라우저로 */
const inA=()=>/Android/i.test(ua)?`<p style="margin-top:22px">이 앱 안에서는 구글 로그인을 사용할 수 없습니다. 크롬이나 삼성 인터넷으로 열어주십시오.</p><a class="b p" style="margin-top:14px;width:100%;min-height:52px" href="intent://${esc(location.host+location.pathname)}#Intent;scheme=https;package=com.android.chrome;end">크롬으로 열기</a>${kko?`<a class="b" style="margin-top:10px;width:100%;min-height:52px" href="${ext}">기본 브라우저로 열기</a><p class="m" style="margin-top:12px">열리지 않으면 카카오톡 화면의 메뉴(⋮)에서 "다른 브라우저로 열기"를 선택해주십시오.</p>`:''}`:`<p style="margin-top:22px">이 앱 안에서는 구글 로그인을 사용할 수 없습니다. 사파리나 크롬으로 열어주십시오.</p>${kko?`<a class="b p" style="margin-top:14px" href="${ext}">사파리나 크롬으로 열기</a>`:''}`;
return H(lt('t'),lt('p'),`${app?inA():`<button class="b" style="width:100%;margin-top:28px;min-height:52px" data-a="google"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.600c0-1.600-.2-3.100-.4-4.600H24v9h12.900c-.6 3-2.200 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.600z"/><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 010-9.200l-8-6.200a24 24 0 000 21.600z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.400-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>구글 계정으로 로그인</button><p class="m" style="margin-top:12px">${lt('g')}</p>`}${(window.SITE_CONFIG||{}).codes?`<details class="cd" ${S.cd==='pw'?'open':''}><summary class="b">학번으로 로그인</summary><form data-f="login:pw"><label for="ln">학번</label><input id="ln" name="username" inputmode="numeric" autocomplete="username" maxlength="10" required><label for="lc">비밀번호</label><input id="lc" type="password" name="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="64" required><label class="tk eye"><input type="checkbox" data-a="eye"><span>비밀번호 보기</span></label><button class="b p" style="margin-top:16px;width:100%">로그인</button><p class="m" style="margin-top:12px">비밀번호를 잊으신 경우 과대단에게 새 개인 코드를 받아 아래의 "개인 코드 등록"을 이용해주십시오.</p></form></details>`:''}<label class="tk" style="justify-content:center;border:0"><input type="checkbox" data-a="shr" ${shared()?'':'checked'}><span>로그인 유지 (개인 기기에서만 켜주십시오)</span></label>${(window.SITE_CONFIG||{}).codes?`<details class="cd k" ${S.cd==='first'?'open':''}><summary><span>개인 코드를 받으셨습니까?</span> <b>개인 코드 등록</b></summary><form data-f="login:first"><p class="m">과대단에게 개인 코드를 받은 학생만 이용합니다. 코드를 등록하고 비밀번호를 설정하면 다음부터 학번으로 로그인할 수 있습니다.<br><b>코드가 없으시면 위의 "구글 계정으로 로그인"을 이용해주십시오.</b></p><label for="fn">학번</label><input id="fn" inputmode="numeric" autocomplete="off" maxlength="10" required><label for="fc">개인 코드 8자리</label><input id="fc" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="12" required style="letter-spacing:.12em"><button class="b p" style="margin-top:16px;width:100%">등록하기</button></form></details>`:''}
<p class="m" style="margin-top:22px">구글 계정의 이름과 이메일은 본인 확인과 계정 관리에만 사용합니다.<br><a class="lnk" href="privacy.html" style="text-decoration:underline">개인정보처리방침</a></p>`)},
home(){const bg=bgPick(),E=upE(),e=E[0],N=srtN().slice(0,hmC('no')),h=HM(),PA=vis('vote')?d.polls.filter(p=>!closed(p)).sort(byAt):[],P=PA.slice(0,hmC('vote')),m=me(),sg=d.songs.filter(g=>m.songs&&m.songs[g.id]).length,sp=d.sports.filter(s=>m.sports&&m.sports[s.id]),B=posts().slice(0,hmC('board')),un=d.notices.filter(n=>!isR(n)).length,al=(k,t='전체 보기')=>`<a class="lnk" href="#${k}">${t}</a>`,hd=(k,l,z='')=>`<div class="hd"><h2>${hmN(k)}${z}</h2>${l}</div>`;
const Q={ev:()=>vis('events')?`<div class="tile k">${hd('ev',al('events'))}${e?`<a class="big" href="${evH(e.id)}"><b>${esc(e.name)}</b><span class="m">${fd(e.date)}</span><span class="dd">${dday(e.date)}</span></a>${E.slice(1,hmC('ev')).map(z=>`<a class="li" href="${evH(z.id)}"><span class="ti">${esc(z.name)}</span><span class="m">${fd(z.date)}</span><b class="num" style="min-width:58px;text-align:right">${dday(z.date)}</b></a>`).join('')}`:no('예정된 행사가 없습니다')}</div>`:'',
no:()=>vis('notice')?`<div class="tile">${hd('no',al('notice'),un?` <span class="t f" style="vertical-align:3px">안 읽음 ${un}</span>`:'')}${N.length?N.map(n=>`<a class="li" href="#notice" data-n="${esc(n.id)}">${isR(n)?'':'<i class="new"></i>'}<span class="ti" style="${isR(n)?'font-weight:400':''}">${esc(n.title)}</span>${n.pinned?'<span class="t r">중요</span>':''}<span class="m num">${ft(n.at)}</span></a>`).join(''):no('공지가 아직 없습니다')}</div>`:'',
say:()=>{const t=h.say||SAY;return `<div class="w"><p class="say">${t.split(/\s+/).map(w=>`<i>${esc(w)}</i>`).join(' ')}</p></div>`},
vote:()=>P.length?sec(hmN('vote'),'',`<div class="g">${P.map(pollC).join('')}</div>`,al('vote')):'',
board:()=>vis('board')?`<div>${hd('board',al('board'))}${B.length?B.map(poR).join(''):no('첫 글을 남겨주십시오')}</div>`:'',
my:()=>`<div>${hd('my','<span class="lnk"></span>')}<a class="li" style="padding:20px 0" href="${evH((d.songs[0]||{}).eventId)}"><span style="flex:1"><b>응원가 외우기</b><span class="pg" style="display:block;margin-top:9px"><i style="width:${d.songs.length?sg/d.songs.length*100:0}%"></i></span></span><b class="num">${sg}/${d.songs.length}</b></a><a class="li" style="padding:20px 0" href="${evH((d.sports[0]||{}).eventId)}"><b style="flex:1">나가는 종목</b><span class="m">${sp.length?sp.map(s=>esc(s.name)).join(', '):'신청하러 가기'}</span></a><a class="li" style="padding:20px 0;border-bottom:1px solid var(--line)" href="#voice"><b style="flex:1">건의 우편함</b><span class="${myT().some(t=>t.uu)?'t f':'m'}">${myT().some(t=>t.uu)?'새 답장이 왔습니다':'쪽지 보내기'}</span></a></div>`,
gal:()=>d.albums.length&&vis('gallery')?sec(hmN('gal'),'',albG(albs().slice(0,hmC('gal'))),al('gallery')):'',
ps:()=>`<div class="w">${plS(hmN('ps'))}</div>`},G=[];
/* 행사와 공지, 게시판과 나의 준비는 나란히 있으면 한 줄에 둘씩 */
{const kd=k=>k==='ev'||k==='no'?1:k==='board'||k==='my'?2:0,L=h.o.filter(k=>!h.x.includes(k)).map(k=>[kd(k),Q[k]()]).filter(z=>z[1]);for(let i=0;i<L.length;i++){const[t,a]=L[i],b=t&&L[i+1]&&L[i+1][0]===t?L[++i][1]:'';G.push(!t?a:t===1?`<div class="tiles${b?'':' one'}">${a}${b}</div>`:`<section><div class="w${b?' two':''}">${a}${b}</div></section>`)}}
return `<div class="hero ${bg?'ph1':SC[0]==='hanabi'?'ph1 nt':'s-'+SC[0]}${S.hs?' seen':''}">${bg?pfH(bg):''}<div class="w">${two()}<div class="row">${hmB(PA.length)}</div></div>${bg?'':ART()}</div>
${G.join('')}`},
notice(){const L=srtN();return sec('공지','"필수 확인" 표시가 있는 공지는 반드시 확인 버튼을 눌러야 합니다.',L.length?L.map(n=>{const o=S.no===n.id,ak=!n.noack,by=nBy(n),nr=S.admin&&ak?notYet('reads',n.id):[],c=cnt('reads',n.id);return `<article class="nt"><button data-a="nt:${n.id}" aria-expanded="${o}">${isR(n)?'':'<i class="new"></i>'}<b style="${isR(n)?'font-weight:500':''}">${esc(n.title)}</b>${isR(n)?'':'<span class="t r">필수 확인</span>'}${n.pinned?'<span class="t r">중요</span>':''}<span class="m num">${by?esc(by)+' · ':''}${ft(n.at)}</span></button>${o?`<div class="bd"><p class="m" style="margin-bottom:10px">${esc(n.cat||'공지')}</p><div class="pre">${esc(n.body)}</div>${ak&&!isR(n)?'<p class="ackp"><b>필수 확인 공지입니다.</b> 내용을 모두 읽은 후 반드시 아래의 "확인했습니다" 버튼을 눌러야 합니다.</p>':''}<div class="row" style="margin-top:20px">${ak?`${isR(n)?`<span class="rdd">${ic('ok')}확인 완료</span>`:`<button class="b p" data-a="read:${n.id}">확인했습니다</button>`}<span class="m">${c}명이 확인했습니다</span>`:''}<span class="sp"></span>${ab('ed:notice:'+n.id,'수정','lnk')}</div>${S.admin&&nr.length?`<div class="who">아직 확인 안 한 친구 ${nr.length}명: ${nr.map(x=>esc(nm(x))).join(', ')}</div>`:''}</div>`:''}</article>`}).join(''):no('공지가 아직 없습니다'),ab('ed:notice','공지 작성','b p'))
+sec('자주 묻는 질문','',d.answers.length?`<div class="g">${[...d.answers].sort(byAt).map(a=>`<div class="c"><h3 style="font-size:18px">${esc(a.q)}</h3><p class="pre" style="margin-top:10px">${esc(a.a)}</p>${ab('ed:answer:'+a.id,'수정','lnk')}</div>`).join('')}</div>`:no('아직 등록된 질문이 없습니다'),ab('ed:answer','질문 추가'))},
events(){const E=sortE(),e=E.find(x=>x.id===subI());if(!e){const U=upE(),D=E.filter(x=>!U.includes(x)).reverse(),L=(h,X)=>X.length?`${h?`<h3 class="evs">${h}</h3>`:''}<div class="evl">${X.map(x=>`<a ${pt(x.color,E.indexOf(x),'evc')} href="#events/${esc(x.id)}"><span>${fd(x.date)}</span><b>${esc(x.name)}</b><span class="ds">${esc(ln(x.desc)[0]||'')}</span><em>${dday(x.date)||'자세히 보기'}</em></a>`).join('')}</div>`:'';return sec('행사','행사를 선택하면 일정과 응원가, 종목 신청을 볼 수 있습니다.',L('',U)+L(U.length?'지난 행사':'',D)||no('등록된 행사가 없습니다'),ab('ed:event','행사 추가','b p'))}
S.ev=e.id;const i=E.indexOf(e),f=k=>d[k].filter(x=>x.eventId===e.id),sp=f('sports'),sn=f('songs').sort(byO),po=f('polls').sort(byAt),al=albs().filter(a=>a.eventId===e.id),t=e.tasks||[],dn=t.filter(x=>x.done).length;
return `<section style="padding-top:28px"><div class="w"><a class="lnk bkl" href="#events">${ic('l')}행사 목록</a>
<div ${pt(e.color,i,'eh')}><div><p style="margin:0 0 6px">${fd(e.date)}</p><h2>${esc(e.name)}</h2>${e.desc?`<p class="pre">${esc(e.desc)}</p>`:''}${S.admin?`<button class="b s" style="margin-top:18px;background:transparent;border-color:#fff8;color:#fff" data-a="ed:event:${e.id}">행사 수정</button>`:''}</div><div class="dd">${dday(e.date)}</div></div>
<div class="two" style="margin-top:44px"><div><h3>진행 일정</h3>${(e.schedule||[]).length?`<ul class="tl">${e.schedule.map(s=>`<li><b>${esc(s.t)}</b><span>${esc(s.label)}</span></li>`).join('')}</ul>`:'<p class="m" style="margin-top:12px">아직 정해진 일정이 없습니다</p>'}</div><div><div class="row"><h3>준비 현황</h3><span class="sp"></span><span class="m num">${t.length}개 중 ${dn}개 완료</span></div><div style="margin-top:14px">${t.map((x,j)=>`<label class="tk ${x.done?'d':''}"><input type="checkbox" id="tk${j}" ${x.done?'checked':''} ${S.admin?'':'disabled'} data-a="task:${e.id}:${j}"><span>${esc(x.label)}</span></label>`).join('')}</div></div></div></div></section>
${sn.length||S.admin&&sp.length?sec('응원가','',sn.length?songs(sn):no('응원가가 아직 없습니다'),ab('ed:song','응원가 추가')):''}
${sp.length||S.admin?sec('종목 신청','나가고 싶은 자리를 선택해주십시오. 종목마다 한 자리씩 신청할 수 있습니다.',sp.length?`<div class="g">${sp.map(sportC).join('')}</div>`:no('등록된 종목이 없습니다'),ab('ed:sport','종목 추가')+(sp.length?ab('roster:'+e.id,'명단 복사'):'')):''}
${po.length?sec('관련 투표','',`<div class="g">${po.map(pollC).join('')}</div>`):''}${al.length?sec('앨범','',albG(al)):''}`},
vote(){const L=[...d.polls].sort((a,b)=>closed(a)-closed(b)||byAt(a,b));return sec('투표','우리 과의 일은 다 같이 정합니다.',L.length?`<div class="g">${L.map(pollC).join('')}</div>`:no('투표가 아직 없습니다'),ab('ed:poll','투표 만들기','b p'))},
board(){const p=posts().find(x=>x.id===S.po);if(p){const C=cms(p.id),l=(me().likes||{})[p.id],my=p.by===S.uid,hu=hues(p,C);
return `<section style="padding-top:28px"><div class="w"><button class="lnk" data-a="post:">${ic('l')}목록으로</button><article class="art"><div style="margin-top:14px"><span class="t r">${esc(p.cat)}</span>${p.done?' <span class="t">해결됨</span>':''}</div><div class="pfh lg">${av(p)}<span class="pn"><b>${wh(p)}</b><span class="m">${ftl(p.at)}</span></span></div><h2>${esc(p.title)}</h2><div class="pre" style="margin:26px 0;font-size:17px">${esc(p.text)}</div>${p.img?`<button class="zi" data-a="zimg:posts:${p.id}" aria-label="첨부 사진 크게 보기" style="margin-bottom:22px"><img src="${esc(src(p.img))}" alt="첨부 사진" style="max-width:100%;border-radius:20px"></button>`:''}
<div class="row"><button class="b s ${l?'on':''}" ${may('like')||l?'':'disabled'} data-a="like:${p.id}" aria-pressed="${!!l}">${ic('heart')}좋아요 ${likes(p.id)||''}</button><span class="sp"></span>${my?`<button class="lnk" data-a="pe:${p.id}">수정</button>`:''}${(my||S.admin)&&p.cat==='분실물'?`<button class="lnk" data-a="pdone:${p.id}">${p.done?'다시 열기':'해결됨으로 표시'}</button>`:''}${my||S.admin?`<button class="lnk" data-a="pdel:${p.id}">삭제</button>`:''}</div>
<h3 style="margin:38px 0 14px">댓글 ${C.length}</h3>${C.map(c=>`<div class="cb">${av(c,hu(c))}<div><b class="cn" style="--h:${hu(c)}">${wh(c)}${(p.nick||c.nick?c.nick===p.nick:c.by&&c.by===p.by)?'<i>작성자</i>':''}</b><div class="bb"><p class="pre">${esc(c.text)}</p></div><div class="cf"><span class="m num">${ago(c.at)}</span>${c.by===S.uid||S.admin?`<button class="lnk" data-a="cdel:${c.id}" data-v="${esc(c.by||'')}">삭제</button>`:''}</div></div></div>`).join('')}${may('comment')||un()?`<form class="rp" style="margin-top:14px" data-f="cm" data-v="${esc(p.id)}"><textarea id="cm_${esc(p.id)}" aria-label="댓글" placeholder="댓글 작성" maxlength="500" required></textarea><button class="b p">등록</button></form>${cAn(p)&&pick()?`<div class="nmc">${segH(cRe(p),'cr:'+p.id)}</div>`:''}${cAn(p)?'<p class="m" style="margin-top:10px">'+(cRe(p)?'댓글에 실명이 표시됩니다.':'댓글에는 이름 대신 익명 닉네임이 표시됩니다.')+' <b>특정인을 비방, 저격, 조롱하거나 허위 사실을 유포하는 댓글은 엄격히 금지합니다.</b> 위반한 댓글은 사전 통보 없이 삭제되며, 게시판 이용이 제한될 수 있습니다. 작성한 내용에 대한 책임은 작성자 본인에게 있습니다.</p>':''}`:shut('현재 댓글을 작성할 수 없습니다.')}</article></div></section>`}
const L=posts().filter(x=>S.bc==='전체'||x.cat===S.bc);const al=S.bc==='전체';/* 분류는 메뉴에서만 고름 */return sec(al?'게시판':esc(S.bc),al?'궁금한 것, 나누고 싶은 것, 잃어버린 물건까지 자유롭게 남겨주십시오.':'',`${L.length?L.slice(0,100).map(poR).join(''):no('아직 글이 없습니다. 첫 글을 남겨주십시오.')}`,may('post')||un()?'<button class="b p" data-a="pe">글쓰기</button>':shut('현재 글을 작성할 수 없습니다.'))},
gallery(){const a=albs().find(x=>x.id===S.al);if(a){const L=inA(a.id);return `<section style="padding-top:28px"><div class="w"><button class="lnk" data-a="alb:">${ic('l')}앨범 목록</button><div class="sh" style="margin-top:10px"><div><h2>${esc(a.name)}</h2><p>${[yDay(a),L.length?L.length+'개의 사진과 영상':'아직 비어 있습니다'].filter(Boolean).join(' · ')}</p></div><div class="row">${a.id==='_'?'':ab('ed:album:'+a.id,'앨범 수정')+(S.admin?ab('up:'+a.id,'사진 · 영상 올리기','b p'):may('photo')||may('video')?`<button class="b p" data-a="sup:${a.id}">${may('photo')&&may('video')?'사진 · 영상':may('video')?'영상':'사진'} 올리기</button>`:'')}</div></div>${L.length?phs(L,a.id,a.vw):no('이 앨범에는 아직 사진이 없습니다')}</div></section>`}
const L=albs();return sec('갤러리','행사별로 모은 우리 과의 사진과 영상.',L.length?albG(L):no('앨범이 아직 없습니다'),ab('ed:album','앨범 만들기','b p'))},
voice(){const L=myT();return sec('건의함','과대단에게 쪽지를 보내면 이 우편함으로 답장이 옵니다. 과대단 화면에는 이름이 보이지 않습니다.',box(L,'u'),may('letter')?'<button class="b p" data-a="letter">쪽지 작성</button>':shut('현재 쪽지를 보낼 수 없습니다.'))},
pledge(){const st={done:['완료','f'],doing:['진행 중','r'],todo:['준비 중','']},P=[...d.pledges].sort(byO),tg=p=>{const z=st[p.status]||st.todo;return `<span class="t ${z[1]}">${p.sn?esc(p.sn):z[0]}</span>`},p=P.find(x=>x.id===subI());
if(p){const F=p.proofs||[];return `<section style="padding-top:28px"><div class="w"><a class="lnk bkl" href="#pledge">${ic('l')}공약 목록</a><article class="pld"><div class="row"><span class="m num">공약 ${P.indexOf(p)+1}</span>${tg(p)}<span class="sp"></span>${ab('ed:pledge:'+p.id,'수정 · 인증','lnk')}</div><h2>${esc(p.title)}</h2>${ln(p.desc).map(l=>{const m=/^([^:]{1,16}): (.+)$/.exec(l);return `<p>${m?`<b>${esc(m[1])}</b>${esc(m[2])}`:esc(l)}</p>`}).join('')}<h3>인증 사진</h3>${F.length?`<div class="ph l">${F.map((f,j)=>`<button data-a="proof:${p.id}:${j}" aria-label="인증 사진 크게 보기"><img src="${esc(src(f,1))}" alt="인증 사진"></button>`).join('')}</div>`:no('아직 등록된 인증 사진이 없습니다')}</article></div></section>`}
return sec('공약','공약을 선택하면 자세한 내용과 인증 사진을 볼 수 있습니다.',`<div style="max-width:820px">${P.map((p,i)=>`<a class="pl" href="#pledge/${esc(p.id)}"><b>${i+1}</b><span class="x"><span class="row"><strong>${esc(p.title)}</strong>${tg(p)}</span><span class="m ds">${esc((ln(p.desc)[0]||'').replace(/^([^:]{1,16}): /,''))}</span></span>${ic('r')}</a>`).join('')||no('공약이 아직 없습니다')}</div>`,ab('ed:pledge','공약 추가','b p'))},
me(){const m=me();return sec('내 정보','투표와 종목 명단, 게시판에 이 이름으로 표시됩니다.',`<div style="max-width:560px">${[['학번',m.no],['이름',m.name],['학년',m.grade+'학년'],...(RK(mem(m.id))?[['직책',RK(mem(m.id))]]:[])].map(([a,b])=>`<div class="li"><span class="m" style="width:70px">${a}</span><b>${esc(b)}</b></div>`).join('')}${pushB()}<h3 style="margin:34px 0 6px">연결된 구글 계정</h3><p class="m" style="margin-bottom:10px">어느 계정으로 들어와도 같은 사람입니다. 투표와 신청은 한 번만 됩니다.</p>${m.accts.map(a=>`<div class="li"><span class="ti">${esc(a.email)}</span>${a.uid===m.uid?'<span class="m">현재 사용 중인 계정</span>':`<button class="lnk" data-a="unl:${a.uid}">빼기</button>`}</div>`).join('')}${m.accts.length<3?'<button class="b s" style="margin-top:14px" data-a="lcode">다른 구글 계정 연결하기</button>':''}<p class="m" style="margin:28px 0 20px">잘못된 내용이 있으면 과대단에게 알려주십시오. <button class="lnk" data-a="priv" style="text-decoration:underline;min-height:0">개인정보 안내</button></p><div class="row"><button class="b" data-a="out">로그아웃</button>${m.admin?'<a class="b" href="#admin">관리자 화면 열기</a>':''}${m.pin&&!m.key?'<button class="b" data-a="pinc">관리자 비밀번호 변경</button>':''}${m.pw?'<button class="b" data-a="pwc">비밀번호 변경</button>':''}<button class="b" data-a="others">다른 기기 모두 로그아웃</button></div><p style="margin-top:26px"><button class="lnk" data-a="leave">탈퇴하고 내 정보 모두 지우기</button></p></div>`)},
admin(){if(!isA())return sec('관리자','',no('과대단만 볼 수 있습니다'));if(!un())return `<div class="w"><div class="login"><svg viewBox="0 0 32 32">${$('#mark').outerHTML.replace('id="mark"','')}</svg><h1>관리자 화면이 잠겨 있습니다</h1><p class="m">${me().key?`관리자 화면은 비밀번호를 설정한 ${esc(me().key)} 계정으로 로그인해야 열립니다.`:me().pin?'학생 정보를 보호하기 위해 관리자 비밀번호를 입력해야 열립니다. 1시간이 지나면 다시 잠깁니다.':'학생 정보를 보호하기 위해 관리자 비밀번호를 먼저 설정해주십시오. 숫자 6자리이며, 다음부터 이 번호로 엽니다.'}</p>${me().key?'':'<button class="b p" style="margin-top:22px;width:100%" data-a="unlock">'+(me().pin?'비밀번호 입력':'비밀번호 설정')+'</button>'}<p style="margin-top:18px"><a class="lnk" href="#home">학생 화면으로</a></p></div></div>`;const k=AV[sub()]?sub():'dash',u=allT().filter(t=>t.us).length,L=AN.find(x=>x[0]===k);
return `<div class="aw"><aside class="as"><a class="logo" href="#admin"><svg viewBox="0 0 32 32">${$('#mark').outerHTML.replace('id="mark"','')}</svg><span>관리자</span></a><nav aria-label="관리 메뉴">${AN.filter(x=>x[0]!=='duty'||S.r.duty).map(([a,l,i])=>`<a href="#admin/${a}" class="${a===k?'on':''}" ${a===k?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${(n=>n?`<i class="bn">${n}</i>`:'')({inbox:u,join:waits().length,post:flN()}[a])}</a>`).join('')}</nav><a class="bkh" href="#home">${ic('l')}학생 화면으로</a></aside><div class="am"><div class="sh"><div><h2>${L[1]}</h2><p>${L[3]}</p></div><div class="row">${AB[k]?AB[k]():''}</div></div>${PMK[k]?pmB(PMK[k]):''}${AV[k]()}</div></div>`}};
/* 휴대폰 알림. 아이폰과 아이패드는 홈 화면에 추가한 뒤에만 사용할 수 있음 */
const psOK='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window,iosD=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1,hsA=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const psK=()=>S.r&&S.r.push&&S.r.push.k,psS=async()=>{if(!psOK)return null;const g=await navigator.serviceWorker.getRegistration();return g?g.pushManager.getSubscription():null};
const psKey=x=>{try{return btoa(String.fromCharCode(...new Uint8Array(x.options.applicationServerKey))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}catch{return''}};
/* 이미 켠 기기는 들어올 때마다 지금 로그인과 다시 연결 */
let psD=0;async function psGo(){if(psD||!psK()||!psOK)return;psD=1;try{const x=await psS();S.pon=!!x&&Notification.permission==='granted'&&psKey(x)===psK();if(S.pon)await rpc('push_on',{p_sub:x.toJSON()});if(route()==='me')render()}catch(e){console.warn(e)}}
async function psOff(){try{const x=await psS();if(x){await rpc('push_off',{p_endpoint:x.endpoint}).catch(()=>{});await x.unsubscribe()}}catch{}S.pon=false}
/* 알림 종류: 이름, 기본 제목, 기본 내용, 기본 자동 여부. 서버(app.nt)와 같은 값이어야 함 */
const NK={notice:['공지','새 공지','{제목}',1],poll:['투표','새 투표','{제목}',1],event:['행사','새 행사','{제목}',1],sport:['종목','종목 신청','{제목}',0],song:['응원가','새 응원가','{제목}',0],album:['앨범','새 앨범','{제목}',0],reply:['건의함 답장','건의함','답장이 도착했습니다.',0],flag:['확인이 필요한 글','확인이 필요한 글이 올라왔습니다','관리자 > 게시판에서 확인해주십시오.',1],letter:['새 건의','새 건의가 도착했습니다','관리자 > 건의함에서 확인해주십시오.',0],join:['가입 신청','새 가입 신청이 있습니다','관리자 > 가입 승인에서 확인해주십시오.',0]};
const nkS=()=>{const{id,...x}=d.site.find(z=>z.id==='push')||{};return x},nk=k=>({on:!!NK[k][3],t:NK[k][1],b:NK[k][2],...(nkS()[k]||{})}),nkF=(k,x)=>{const c=nk(k),n=x.title||x.q||x.name||'';return{title:c.t.replaceAll('{제목}',n).slice(0,60),body:c.b.replaceAll('{제목}',n).slice(0,140)}};
const nkP=c=>esc([c.t,c.b].filter(Boolean).join(' · ')),psB=(k,id)=>psK()?bt(`psend:${k}:${id}`,'알림 보내기'):'';
const pushB=()=>!psK()?'':`<h3 style="margin:34px 0 6px">휴대폰 알림</h3>${psOK&&!(iosD&&!hsA())?Notification.permission==='denied'?'<p class="m">이 기기에서 알림이 차단되어 있습니다. 기기의 설정에서 이 사이트의 알림을 허용한 후 다시 접속해주십시오.</p>':S.pon?'<p class="m" style="margin-bottom:12px">이 기기에서 알림을 받고 있습니다. 새로운 소식이 있으면 알려드립니다.</p><button class="b s" data-a="poff">알림 끄기</button>':'<p class="m" style="margin-bottom:12px">공지, 투표, 행사 등 새로운 소식을 이 기기로 알려드립니다.</p><button class="b p s" data-a="pon">알림 켜기</button>':iosD?'<p class="m">아이폰과 아이패드에서는 홈 화면에 추가한 후 알림을 켤 수 있습니다.</p><ol class="m" style="margin:10px 0 0;padding-left:20px;display:grid;gap:6px"><li>Safari로 접속하여 공유 버튼을 누르십시오.</li><li>"홈 화면에 추가"를 선택하십시오.</li><li>홈 화면에 생긴 日本語科 아이콘으로 접속하여 로그인하십시오.</li><li>내 정보에서 "알림 켜기"를 누르십시오.</li></ol>':'<p class="m">이 브라우저에서는 알림을 사용할 수 없습니다. Chrome이나 삼성 인터넷으로 접속해주십시오.</p>'}`;
/* 관리자 전용 화면 */
const isA=()=>!!(S.r&&S.r.me.admin),un=()=>isA()&&S.r.me.open,sub=()=>location.hash.slice(1).split('/')[1]||'dash';
const AN=[['dash','한눈에 보기','home','지금 챙겨야 할 일을 모았습니다.'],['join','가입 승인','open','구글로 로그인한 학생입니다. 우리 과 학생이 맞는지 확인하고 승인해주십시오.'],['allow','학생 권한','gear','학생이 사용할 수 있는 기능을 허용하거나 차단합니다. 바로 적용됩니다.'],['notice','공지','bell','누가 확인했는지까지 볼 수 있습니다.'],['event','행사','cal','일정과 준비할 일을 관리합니다.'],['duty','과대단 체크리스트','ok','과대단만 볼 수 있는 준비 목록입니다. 학생에게는 보이지 않습니다.'],['poll','투표','vote','대상자, 결과 공개 방식, 참여 현황을 관리합니다.'],['sport','종목 · 명단','me','학생을 직접 넣거나 뺄 수 있습니다.'],['song','응원가','play','가사와 순서, 외운 사람을 관리합니다.'],['post','게시판','board','글과 댓글을 살펴보고 지울 수 있습니다.'],['gallery','갤러리','pic','앨범과 사진, 영상을 정리합니다.'],['inbox','건의함','mail','보낸 사람의 이름은 표시되지 않습니다. 답장은 보낸 사람의 우편함으로 갑니다.'],['faq','자주 묻는 질문','open','공지 화면 아래에 보입니다.'],['pledge','공약','heart','진행 상태와 인증 사진을 관리합니다.'],['member','학생','me','명단과 권한을 관리합니다. 이름을 누르면 자세히 볼 수 있습니다.'],['push','알림','bell','자동으로 보낼 알림과 문구를 설정하고, 직접 작성하여 보낼 수 있습니다.'],['site','사이트 설정','gear','홈 화면, 배경, 연락처, 메뉴, 분류를 설정합니다.'],['log','활동 기록','big','과대단이 바꾼 내용을 최근 200개까지 보여줍니다.']];
const bt=(a,l,c='b s')=>`<button class="${c}" data-a="${a}">${l}</button>`,fl=h=>`<input class="flt" id="flt" type="search" placeholder="${h}" aria-label="${h}">`;
const nms=L=>L.length?L.map(m=>esc(nm(m))).join(', '):'없음';
const pb=(l,n,t,x='')=>`<div class="pb"><span>${esc(l)}</span><div class="pg"><i style="width:${t?Math.min(100,n/t*100):0}%"></i></div><b class="num">${n}${x}</b></div>`;
/* 펼치는 줄: 종류, id, 제목, 오른쪽 정보, 펼친 내용, 검색할 글 */
const ac=(k,id,t,m,b,q='')=>{const o=S.ao===k+':'+id;return `<article class="nt" data-q="${esc((t+' '+q).toLowerCase())}"><button data-a="ao:${k}:${id}" aria-expanded="${o}"><b>${esc(t)}</b><span class="m num">${m}</span></button>${o?`<div class="bd ad">${b()}</div>`:''}</article>`};
const acs=(L,f,e)=>L.length?`<div>${L.map(f).join('')}</div>`:no(e);
/* 욕설이나 학생 이름이 들어 있어 확인이 필요한 글과 댓글 */
const flB=()=>{const L=(S.r.flags||[]).map(f=>{const c=f.kind==='comment'?S.r.comments.find(x=>x.id===f.id):null,p=posts().find(x=>x.id===(c?c.post:f.id));return p&&(c||f.kind==='post')?{f,c,p,x:c||p}:null}).filter(Boolean);return L.length?`<div style="margin-bottom:34px"><h3 style="margin-bottom:14px">확인이 필요한 글과 댓글 ${L.length}</h3>${L.map(({f,c,p,x})=>`<article class="c" style="margin-bottom:12px"><div class="row"><b>${wh(x)}</b><span class="m">${c?'댓글':'글'}, ${ago(x.at)}</span></div><p style="margin:8px 0"><b style="color:var(--rt)">${esc(f.why)}</b></p>${c?`<p class="m">글: ${esc(p.title)}</p>`:`<b>${esc(p.title)}</b>`}<p class="pre">${esc(x.text)}</p><div class="row" style="margin-top:14px">${bt('flok:'+f.id,'확인 완료','b p s')}${bt('post:'+p.id,'게시판에서 보기')}${bt((c?'cdel:':'pdel:')+x.id,'삭제','lnk')}</div></article>`).join('')}</div>`:''};
const rmB=(c,id)=>bt(`rm:${c}:${id}`,'삭제','lnk');
const tag=(t,c='')=>`<span class="t ${c}">${t}</span>`;
/* 확인 번호: 학생 화면과 과대단 화면에 같은 번호가 나와야 본인. 계정마다 다름 */
const pin=u=>{let h=2166136261;for(const c of String(u))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return String((h>>>0)%9000+1000)};
const waits=()=>(S.r&&S.r.requests||[]).filter(q=>q.state==='wait');
const elig=p=>d.members.filter(m=>can(p,m));
const AB={notice:()=>ab('ed:notice','공지 작성','b p'),event:()=>ab('ed:event','행사 추가','b p'),duty:()=>S.r.duty?ab('ed:duty','목록 추가','b p'):'',poll:()=>ab('grp','대상 묶음')+ab('ed:poll','투표 만들기','b p'),post:()=>(S.r.bans?ab('bans','알림 단어'):'')+ab('cats','분류 추가 · 수정'),inbox:()=>ab('cats','분류 추가 · 수정'),sport:()=>ab('ed:sport','종목 추가','b p'),song:()=>ab('ed:song','응원가 추가','b p'),gallery:()=>ab('ord','앨범 순서')+ab('ed:album','앨범 만들기','b p'),faq:()=>ab('ed:answer','질문 추가','b p'),pledge:()=>ab('ed:pledge','공약 추가','b p'),member:()=>ab('csv:member','엑셀용 파일')+ab('madd','학생 추가','b p')};
const AV={
join(){const R=S.r.requests,W=waits(),KC=q=>CL.includes(cno(q.no))?cno(q.no):'x',KS=[...new Set(W.map(KC))].sort(),jc=KS.includes(S.jc)?S.jc:'',X=R.filter(q=>q.state!=='wait');return `${d.members.length>5?'':`<div class="no" style="margin-bottom:16px;color:var(--ink);background:var(--pale)">학생 명단을 먼저 등록해주십시오. 명단에 있는 학번만 승인할 수 있습니다.<br>${bt('madd','학생 추가','b p s')}</div>`}${KS.length>1?`<div class="chips">${[['','전체'],...KS.map(k=>[k,k==='x'?'반 확인 필요':cnm(k)])].map(([k,n])=>`<button class="b s ${k===jc?'on':''}" data-a="jc:${k}">${n} ${k?W.filter(q=>KC(q)===k).length:W.length}</button>`).join('')}</div>`:''}${W.length?W.filter(q=>!jc||KC(q)===jc).sort((a,b)=>a.no<b.no?-1:a.no>b.no?1:0).map(q=>{const m=d.members.find(z=>z.no===q.no),dup=W.filter(z=>z.no===q.no).length>1,sn=d.members.filter(z=>z.name===q.name&&z.no!==q.no),has=q.school&&(q.gname+' '+q.email.split('@')[0]).split(/\D+/).includes(q.no),bad=m&&(m.accts.length||m.role==='admin')||!m&&!q.school,k=cno(q.no),kb=!CL.includes(k)?'일본어과 3반, 4반 학번이 아닙니다. 본인에게 확인해주십시오':k[0]!==String(q.grade)?'학번의 학년과 신청한 학년이 다릅니다. "고쳐서 승인"에서 맞춰주십시오':'',gs=!q.school&&String(q.gname||'').replace(/\s/g,'').includes(q.name.replace(/\s/g,'')),wrn=kb||q.school&&!has||m&&m.name!==q.name||sn.length||dup,R_=x=>`<br><b style="color:var(--rt)">${x}</b>`;return `<article class="c" style="margin-bottom:14px"><div class="row"><h3>${esc(q.no)} ${esc(q.name)}</h3><span class="m">${k&&!kb?cnm(k):esc(q.grade)+'학년'}</span><span class="sp"></span><span class="m num">${ftl(q.at)}</span></div><p style="margin-top:6px">${q.school?tag('학교 계정')+' ':''}${esc(q.email)}${q.gname?`<br><span class="m">구글 이름: ${esc(q.gname)}</span>`:''}</p><p class="m" style="margin-top:4px">${q.school?has?'학교 계정에 적힌 학번과 같습니다<br>':'<b style="color:var(--rt)">학교 계정에 적힌 학번과 다릅니다. 구글 이름을 확인해주십시오</b><br>':''}${m?m.accts.length?`이미 ${m.accts.map(a=>esc(a.email)).join(', ')} 계정을 사용하는 ${esc(m.name)}의 학번입니다.${R_('먼저 가입한 사람이 가짜일 수도 있으니 본인에게 직접 확인해주십시오. 가짜였으면 학생 화면에서 그 계정의 연결을 풀고 다시 승인해주십시오. 본인이 계정을 하나 더 쓰려는 것이면 원래 계정의 내 정보에서 연결 코드를 만들어 넣게 해주십시오')}`:m.role==='admin'?`<b style="color:var(--rt)">관리자의 학번이라 승인할 수 없습니다. 본인이 아니면 막아주십시오</b>`:m.name===q.name?'명단에 있는 학번과 이름이 같습니다':`<b style="color:var(--rt)">명단에는 이 학번이 ${esc(m.name)}(으)로 되어 있습니다</b>`:q.school?'명단에 없는 학번이라 승인하면 새로 추가됩니다':'<b style="color:var(--rt)">명단에 없는 학번이라 승인할 수 없습니다. 우리 과 학생이면 학생 화면에서 먼저 추가해주십시오</b>'}${kb?R_(kb):''}${sn.length?R_(`이름이 같은 학생이 이미 있습니다: ${sn.map(z=>esc(z.no)).join(', ')}. 같은 사람이면 "고쳐서 승인"에서 그 학번으로 바꿔주십시오`):''}${dup?'<br><b style="color:var(--rt)">같은 학번으로 온 신청이 더 있습니다. 본인에게 직접 확인해주십시오</b>':''}</p>${q.school||bad?'':!wrn?`<p class="m" style="margin-top:4px">${gs?'구글 이름도 같습니다':'구글 이름이 달라서 누구인지 알 수 없으면 본인에게 물어봐주십시오'}. 확인 번호 ${pin(q.uid)}</p>`:`<div class="row" style="margin-top:14px;padding:12px 16px;border-radius:14px;background:var(--pale)"><b class="num" style="font-size:26px;letter-spacing:.06em">${pin(q.uid)}</b><span class="m" style="flex:1">${esc(q.name)} 본인의 휴대폰에 이 번호가 나오는지 직접 확인해주십시오</span></div>`}<div class="row" style="margin-top:16px">${bad?'':`<button class="b p s" data-a="jok:${q.uid}" data-v="${wrn?'w':''}">승인</button>`}${bt('jed:'+q.uid,'고쳐서 승인')}${bt('jno:'+q.uid+':no','거절')}${bt('jno:'+q.uid+':block','막기','lnk')}</div></article>`}).join(''):no('기다리는 신청이 없습니다')}${X.length?`<h3 class="ah">거절하거나 막은 계정</h3>${X.map(q=>`<div class="li"><span class="ti">${esc(q.no+' '+q.name)} <span class="m">${esc(q.email)}</span></span>${tag(q.state==='block'?'막음':'거절')}${bt('jno:'+q.uid+':clear','기록 지우기','lnk')}</div>`).join('')}`:''}`},
dash(){const M=d.members,P=d.polls.filter(p=>!closed(p)),T=allT().filter(t=>t.us),N=srtN().find(n=>!n.noack),E=upE()[0],nl=M.filter(m=>!m.on),todo=E?(E.tasks||[]).filter(t=>!t.done).length:0;
const J=[];if(flN())J.push(['post',`확인이 필요한 글과 댓글 ${flN()}개`]);if(waits().length)J.push(['join',`승인을 기다리는 학생 ${waits().length}명`]);if(T.length)J.push(['inbox',`답장을 기다리는 건의 ${T.length}개`]);P.forEach(p=>{const n=elig(p).length-(S.r.voted[p.id]||0);if(n<0)return;if(n)J.push(['poll',`"${p.q}" 투표를 안 한 학생 ${n}명`,'poll:'+p.id])});if(N){const n=notYet('reads',N.id).length;if(n)J.push(['notice',`"${N.title}" 공지를 확인 안 한 학생 ${n}명`,'notice:'+N.id])}if(todo)J.push(['event',`${E.name} 준비할 일 ${todo}개`,'event:'+E.id]);if(nl.length)J.push(['member',`아직 로그인 안 한 학생 ${nl.length}명`]);
return `<div class="kp">${[['학생',M.length],['진행 중인 투표',P.length],['새 건의',T.length],['게시글',posts().length]].map(([a,b])=>`<div><span class="m">${a}</span><b>${b}</b></div>`).join('')}</div><h3 class="ah">챙길 일</h3>${J.length?J.map(([k,t,o])=>`<a class="li" href="#admin/${k}" ${o?`data-o="${esc(o)}"`:''}><span class="ti">${esc(t)}</span>${ic('r')}</a>`).join(''):no('지금은 챙길 일이 없습니다')}
<h3 class="ah">새로 만들기</h3><div class="row">${[['notice','공지'],['poll','투표'],['event','행사'],['sport','종목'],['song','응원가'],['album','앨범'],['pledge','공약'],['answer','자주 묻는 질문']].map(([a,l])=>bt('ed:'+a,l,'b')).join('')}</div><h3 class="ah">최근 활동</h3>${logT(S.r.log.slice(0,6))}`},
notice:()=>acs(srtN(),n=>ac('notice',n.id,n.title,(n.pinned?tag('중요','r')+' ':'')+(n.noack?'확인 버튼 없음':`${cnt('reads',n.id)}/${d.members.length}명 확인`),()=>`<p class="m">${esc([n.cat||'공지',nBy(n),ftl(n.at)].filter(Boolean).join(', '))}</p><div class="pre">${esc(n.body)}</div>${n.noack?'':`${pb('확인한 학생',cnt('reads',n.id),d.members.length,'명')}<p class="m">아직 확인 안 함: ${nms(notYet('reads',n.id))}</p>`}<div class="row">${bt('ed:notice:'+n.id,'수정')}${psB('notice',n.id)}${bt(`tgl:notices:${n.id}:pinned`,n.pinned?'중요 표시 풀기':'중요 공지로')}${rmB('notices',n.id)}</div>`),'공지가 아직 없습니다'),
event:()=>acs(sortE(),e=>{const t=e.tasks||[],f=k=>d[k].filter(x=>x.eventId===e.id).length;return ac('event',e.id,e.name,[fd(e.date),dday(e.date)].filter(Boolean).join(', '),()=>`${e.desc?`<p class="pre">${esc(e.desc)}</p>`:''}<p class="m">연결된 내용: 종목 ${f('sports')}, 응원가 ${f('songs')}, 투표 ${f('polls')}, 앨범 ${f('albums')}</p><div class="two"><div><h3>진행 일정</h3><ul class="tl">${(e.schedule||[]).map(s=>`<li><b>${esc(s.t)}</b><span>${esc(s.label)}</span></li>`).join('')}</ul></div><div><h3>준비할 일 ${t.filter(x=>x.done).length}/${t.length}</h3><div style="margin-top:14px">${t.map((x,j)=>`<label class="tk ${x.done?'d':''}"><input type="checkbox" id="tk${j}" ${x.done?'checked':''} data-a="task:${e.id}:${j}"><span>${esc(x.label)}</span></label>`).join('')}</div></div></div><div class="row">${bt('ed:event:'+e.id,'수정')}${psB('event',e.id)}${bt('roster:'+e.id,'종목 명단 복사')}${rmB('events',e.id)}</div>`)},'행사가 아직 없습니다'),
poll:()=>acs([...d.polls].sort((a,b)=>closed(a)-closed(b)||byAt(a,b)),p=>{const c=closed(p),E=elig(p),n=S.r.voted[p.id]||0;return ac('poll',p.id,p.q,`${tag(c?'마감':'진행 중',c?'':'r')} ${n}/${E.length}명 참여`,()=>{const ta=S.r.tally[p.id]||{},pk=(S.r.picks||{})[p.id];return `<p class="m">대상: ${tgt(p)}${p.only?` (${nms(E)})`:''}<br>${p.closesAt?ftl(p.closesAt)+' 마감':'마감 없음'}, ${p.named?'누가 골랐는지 보이는 투표':'비밀 투표'}, 결과는 ${p.show==='always'?'항상 공개':p.show==='end'?'마감 뒤 공개':'투표한 학생에게 공개'}</p>${n&&!Object.keys(ta).length?`<p>${p.options.map(esc).join(', ')}</p>`:p.options.map(o=>pb(o,ta[o]||0,n,'표')+(pk?`<p class="m">${nms(d.members.filter(m=>pk[m.id]===o))}</p>`:'')).join('')}<p class="m" style="margin-top:14px">${seeV(p)?`아직 투표 안 함: ${nms(notYet('votes',p.id).filter(m=>can(p,m)))}`:'비밀 투표라서 참여한 이름은 보이지 않습니다. 안 한 학생을 알아야 하면 다음에는 결과 공개를 "마감된 뒤에"로 만들어주십시오.'}</p>${Object.keys(ta).length||!n?'':'<p class="m">득표수는 마감한 뒤에 볼 수 있습니다.</p>'}<div class="row">${bt('ed:poll:'+p.id,'수정')}${c?'':psB('poll',p.id)}${c&&!p.named&&n?'':bt('pclose:'+p.id,c?'다시 열기':'지금 마감')}${bt('csv:poll:'+p.id,'엑셀용 파일')}${bt('preset:'+p.id,'표 모두 지우기','lnk')}${rmB('polls',p.id)}</div>`})},'투표가 아직 없습니다'),
sport:()=>acs([...d.sports].sort((a,b)=>String(a.eventId).localeCompare(String(b.eventId))),s=>{const n=S.r.entries.filter(e=>e.s===s.id).length,t=(s.slots||[]).reduce((a,l)=>a+l.n,0);return ac('sport',s.id,s.name,`${esc(evn(s.eventId))} ${n}/${t}명`,()=>`${s.note?`<p class="m">${esc(s.note)}</p>`:''}${(s.slots||[]).map(l=>{const w=inS(s.id,l.label);return pb(l.label,w.length,l.n,'/'+l.n)+`<div class="row nx">${w.map(m=>`<button class="b s" data-a="sout:${s.id}" data-v="${esc(m.id)}" aria-label="${esc(nm(m))} 빼기">${esc(nm(m))}${ic('x')}</button>`).join('')||'<span class="m">아직 없음</span>'}</div>`}).join('')}<form class="row af" data-f="sin:${s.id}"><select id="as_m" aria-label="학생" required><option value="">학생 고르기</option>${d.members.map(m=>`<option value="${m.id}">${esc(m.no+' '+m.name)}</option>`).join('')}</select><select id="as_l" aria-label="자리">${(s.slots||[]).map(l=>`<option>${esc(l.label)}</option>`).join('')}</select><button class="b p">명단에 넣기</button></form><div class="row">${bt('ed:sport:'+s.id,'종목 수정')}${psB('sport',s.id)}${bt('csv:sport:'+s.id,'엑셀용 파일')}${rmB('sports',s.id)}</div>`)},'종목이 아직 없습니다'),
song:()=>acs([...d.songs].sort(byO),g=>ac('song',g.id,g.title,`${cnt('songs',g.id)}/${d.members.length}명 외움`,()=>`<p class="m">${esc(evn(g.eventId))} ${esc(g.memo||'')}</p>${pb('외운 학생',cnt('songs',g.id),d.members.length,'명')}<p class="m">아직 외우는 중: ${nms(notYet('songs',g.id))}</p>${g.lyrics?`<div class="sm">${lyr(g.lyrics)}</div>`:'<p>아직 가사가 없습니다</p>'}<div class="row">${bt('ed:song:'+g.id,'수정')}${psB('song',g.id)}${bt(`mv:songs:${g.id}:-1`,'위로')}${bt(`mv:songs:${g.id}:1`,'아래로')}${rmB('songs',g.id)}</div>`),'응원가가 아직 없습니다'),
post:()=>flB()+(posts().length?fl('제목, 내용, 이름으로 찾기')+acs(posts(),p=>{const C=cms(p.id),w=p.nick?p.nick+(nkw(p.nick)?' '+nkw(p.nick)[0]:''):nm(mem(p.by));return ac('post',p.id,p.title,`${esc(w)}, ${ft(p.at)}`,()=>`<p class="m">${esc(p.cat)}, 좋아요 ${likes(p.id)}, 댓글 ${C.length}</p><div class="pre">${esc(p.text)}</div>${p.img?`<img src="${esc(src(p.img))}" alt="첨부 사진" style="max-width:min(100%,360px);border-radius:6px">`:''}${C.map(c=>`<div class="cm"><div class="row"><b>${wh(c)}</b><span class="m num">${ftl(c.at)}</span><span class="sp"></span>${bt('cdel:'+c.id,'댓글 삭제','lnk')}</div><p class="pre">${esc(c.text)}</p></div>`).join('')}<div class="row">${bt('pdone:'+p.id,p.done?'해결됨 풀기':'해결됨으로 표시')}${mem(p.by)?bt('mem:'+p.by,'작성한 학생 관리'):''}${bt('pdel:'+p.id,'글 삭제','lnk')}</div>`,w+' '+p.text)},''):no('게시글이 아직 없습니다')),
gallery:()=>acs(albs(),a=>{const L=inA(a.id);return ac('gallery',a.id,a.name,[yDay(a),L.length+'개'].filter(Boolean).join(' · '),()=>`${L.length?`<div class="mg">${L.map((x,i)=>`<div><button data-a="lb:${a.id}:${i}" aria-label="크게 보기">${thI(x)}</button><p class="m">${esc(x.cap||(x.kind==='video'?'영상':'설명 없음'))}${x.by?`<br>${who(mem(x.by))}`:''}</p><div class="row">${bt('ed:media:'+x.id,'수정','lnk')}${rmB('media',x.id)}</div></div>`).join('')}</div>`:'<p class="m">아직 비어 있습니다</p>'}<div class="row">${a.id==='_'?'':bt('up:'+a.id,'사진 · 영상 올리기','b p s')+bt('ed:album:'+a.id,'앨범 수정')+psB('album',a.id)+bt('vw:'+a.id,'보이는 화면')+(L.length>1?bt('ord:'+a.id,'사진 순서'):'')+rmB('albums',a.id)}</div>`)},'앨범이 아직 없습니다'),
inbox:()=>box(allT(),'s'),
duty:()=>d.duty.length?`<div class="g">${[...d.duty].sort(byO).map(x=>{const t=x.tasks||[];return `<div class="c dt"><div class="hd"><h3>${esc(x.name)}</h3><span class="m num">${t.filter(z=>z.done).length}/${t.length}</span></div>${t.map((z,j)=>`<label class="tk ${z.done?'d':''}"><input type="checkbox" ${z.done?'checked':''} data-a="dtk:${x.id}:${j}"><span>${esc(z.label)}</span></label>`).join('')}<div class="row">${bt('ed:duty:'+x.id,'수정','lnk')}${rmB('duty',x.id)}</div></div>`}).join('')}</div>`:no('등록된 체크리스트가 없습니다'),
faq:()=>acs([...d.answers].sort(byAt),a=>ac('faq',a.id,a.q,'',()=>`<p class="pre">${esc(a.a)}</p><div class="row">${bt('ed:answer:'+a.id,'수정')}${rmB('answers',a.id)}</div>`),'등록된 질문이 없습니다'),
pledge:()=>acs([...d.pledges].sort(byO),p=>ac('pledge',p.id,p.title,`${esc(p.sn||{done:'완료',doing:'진행 중'}[p.status]||'준비 중')}, 인증 ${(p.proofs||[]).length}장`,()=>`<p class="pre">${esc(p.desc)}</p>${(p.proofs||[]).length?`<div class="pf">${p.proofs.map((f,j)=>`<div><button data-a="proof:${p.id}:${j}" aria-label="크게 보기"><img src="${esc(src(f,1))}" alt="인증 사진"></button><br>${bt(`pfdel:${p.id}:${j}`,'삭제','lnk')}</div>`).join('')}</div>`:''}<div class="row">${bt('ed:pledge:'+p.id,'수정 · 인증 추가')}${bt(`mv:pledges:${p.id}:-1`,'위로')}${bt(`mv:pledges:${p.id}:1`,'아래로')}${rmB('pledges',p.id)}</div>`),'공약이 아직 없습니다'),
member(){const M=d.members,n=M.filter(m=>S.pick.has(m.id)).length;return `<p class="m" style="margin-bottom:14px">${[1,2,3].map(g=>`${g}학년 ${M.filter(m=>m.grade===g).length}명`).join(', ')}, 로그인한 학생 ${M.filter(m=>m.on).length}명</p>${fl('학번이나 이름으로 찾기')}<div class="row" style="margin:12px 0">${bt('pall',n===M.length?'선택 풀기':'모두 선택')}<span class="m">${n}명 선택함</span>${n?(S.r.codes?bt('bulk:code','새 코드 만들기'):'')+bt('bulk:up','한 학년 올리기')+bt('bulk:del','선택한 학생 삭제','lnk'):''}</div>
<div class="scroll"><table><thead><tr><th></th><th>학번</th><th>이름</th><th>구글 계정</th><th>마지막 로그인</th><th>공지</th><th>투표</th><th>응원가</th><th>종목</th></tr></thead><tbody>${M.map(m=>{const P=d.polls.filter(p=>seeV(p)&&can(p,m)),k=(a,b)=>(b==='notices'?ackN():d[b]).filter(x=>did(a,x.id).has(m.id)).length;return `<tr data-q="${esc((m.no+' '+m.name).toLowerCase())}"><td><input type="checkbox" data-a="pk:${m.id}" ${S.pick.has(m.id)?'checked':''} aria-label="${esc(m.name)} 선택"></td><td class="num">${esc(m.no)}</td><td><button class="nmb" data-a="mem:${m.id}">${esc(m.name)}</button>${RK(m)?' '+rkB(RK(m)):''}${m.role==='admin'?' '+tag('관리자','r')+(m.twofa?'':' '+tag('관리자 비밀번호 미설정','r')):''}${m.muted?' '+tag('글 · 사진 제한'):''}</td><td>${m.accts.map(a=>esc(a.email)+(a.school?'':' '+tag('개인'))).join('<br>')||'<span class="m">연결 안 됨</span>'}</td><td class="num">${m.on?fdm(m.on):'<span class="m">아직</span>'}</td><td class="num">${k('reads','notices')}/${ackN().length}</td><td class="num">${P.filter(p=>did('votes',p.id).has(m.id)).length}/${P.length}</td><td class="num">${k('songs','songs')}/${d.songs.length}</td><td class="num">${S.r.entries.filter(e=>e.m===m.id).length}</td></tr>`}).join('')}</tbody></table></div>`},
site(){const x=site(),off=x.off||[];return `<div class="g"><div class="c"><h3>홈 화면</h3><p class="m" style="margin:10px 0 16px">${esc(hmT().t)}<br>문구, 일본어 전환 효과, 버튼, 화면 구성을 설정합니다.</p>${bt('hm','홈 화면 설정')}</div><div class="c"><h3>연락처</h3><p class="m" style="margin:10px 0 16px">${[1,2].map(n=>`${n===1?'과대':'부과대'} ${esc([x[`p${n}name`]||'미정',x['p'+n],x[`p${n}ig`]&&'@'+x[`p${n}ig`],x[`p${n}em`]].filter(Boolean).join(' · '))}`).join('<br>')}</p>${bt('site','변경')}</div><div class="c"><h3>배경 화면</h3><p class="m" style="margin:10px 0 16px">${(u=>[...u.filter(k=>!k.startsWith('p:')).map(k=>SCN.find(z=>z[0]===k)[4]),...(n=>n?[`등록한 사진 ${n}장`]:[])(u.filter(k=>k.startsWith('p:')).length)].join(', '))(bgO().use)}<br>메인 화면의 그림을 선택하거나 사진을 등록합니다.</p>${bt('bg','배경 화면 설정')}</div><div class="c"><h3>학교 계정 주소</h3><p class="m" style="margin:10px 0 16px">${x.domain?`@${esc(x.domain)} 계정은 명단에 없어도 승인하면 새로 추가됩니다. 개인 계정은 명단에 있는 학번에만 연결됩니다.`:'비워두면 됩니다. 학교에서 학교 계정 로그인을 허용한 경우에만 사용합니다.'}</p>${bt('domain','변경')}</div><div class="c"><h3>분류 이름</h3><p class="m" style="margin:10px 0 16px">게시판: ${cats().map(esc).join(', ')}<br>건의함: ${lcats().map(esc).join(', ')}</p>${bt('cats','추가 · 수정')}</div>${S.r.an?`<div class="c"><h3>게시판 익명 설정</h3><p class="m" style="margin:10px 0 16px">익명으로 올리는 글: ${anon().map(esc).join(', ')||'없음'}${v12()?`<br>익명으로 올리는 댓글: ${(canon()||anon()).map(esc).join(', ')||'없음'}`:''}<br>선택한 분류에는 이름 대신 일본어 닉네임이 표시됩니다.</p>${bt('anon','변경')}</div>`:''}<div class="c"><h3>투표 대상 묶음</h3><p class="m" style="margin:10px 0 16px">${grps().map(g=>`${esc(g.n)} ${g.ids.length}명`).join(', ')||'자주 투표하는 학생들을 묶어두면 투표를 만들 때 바로 선택할 수 있습니다.'}</p>${bt('grp','추가 · 수정')}</div><div class="c"><h3>메뉴 보이기</h3><p class="m" style="margin:10px 0">끄면 학생 화면에서 사라집니다. 내용은 지워지지 않습니다.</p>${NAV.slice(1).map(([k,l])=>`<label class="tk"><input type="checkbox" data-a="menu:${k}" ${off.includes(k)?'':'checked'}><span>${l}</span></label>`).join('')}</div><div class="c"><h3>백업</h3><p class="m" style="margin:10px 0 16px">무료 저장소에는 자동 백업이 없습니다. 가끔 내려받아 안전한 곳에 보관해주십시오. 학생 정보가 들어 있으니 다른 사람에게 보내지 말고, 새로 받으면 예전 파일은 지워주십시오. 건의와 사진은 들어가지 않습니다.</p>${bt('backup','백업 파일 내려받기')}</div></div>`},
log:()=>logT(S.r.log),
push:()=>{const R=k=>{const c=nk(k);return `<label class="sw"><span><b>${NK[k][0]}</b><small>${nkP(c)}</small></span><button type="button" class="lnk" data-a="nkt:${k}">문구 수정</button><em>${c.on?'자동':'끔'}</em><input type="checkbox" role="switch" aria-label="${NK[k][0]} 자동 알림" data-a="nko:${k}" ${c.on?'checked':''}></label>`};
return !S.r.push?'<p class="m">서버에 알림 기능을 추가한 후 사용할 수 있습니다.</p>':`<p class="m" style="margin-bottom:14px">${psK()?`현재 ${+S.r.push.n||0}명이 알림을 켰습니다. 학생은 내 정보에서 직접 알림을 켤 수 있습니다.`:'아직 준비되지 않았습니다. Supabase에 알림 서버를 추가한 후 "준비 상태 확인"을 눌러주십시오.'}</p><div class="row">${psK()?bt('psend','알림 작성하기','b p'):''}${bt('ptest',psK()?'내 기기로 시험 알림 보내기':'준비 상태 확인','b')}</div>
<h3 class="ah">학생에게 자동으로 보내기</h3><p class="m" style="margin-bottom:12px">켜 두면 새로 등록할 때 바로 전송됩니다. 등록 화면에서 건마다 변경할 수 있으며, 꺼 둔 항목도 직접 선택하여 보낼 수 있습니다.</p><div class="pm">${['notice','poll','event','sport','song','album','reply'].map(R).join('')}</div>
<h3 class="ah">과대단에게 자동으로 보내기</h3><p class="m" style="margin-bottom:12px">글의 내용과 작성자는 알림에 표시하지 않습니다.</p><div class="pm">${['flag','letter','join'].map(R).join('')}</div>`},
allow:()=>pmB(Object.keys(PERM))+'<p class="m" style="margin-top:18px">차단하면 서버에서 바로 거절됩니다. 학생이 이미 열어둔 화면은 10초 안에 바뀝니다. 메뉴 자체를 감추려면 사이트 설정의 "메뉴 보이기"를 사용해주십시오.</p>'};
const PMK={join:['join'],poll:['vote'],sport:['sport'],post:['post','pimg','aimg','comment','like'],gallery:['photo','video'],inbox:['letter']};
const logT=L=>L.length?`<div class="scroll"><table><tbody>${L.map(x=>`<tr><td class="m num">${ftl(x.at)}</td><td>${esc(x.who)}</td><td style="white-space:normal">${esc(x.what)}</td></tr>`).join('')}</tbody></table></div>`:no('아직 기록이 없습니다');
const cats=()=>site().cats||['자유','질문','정보','분실물'],lcats=()=>site().lcats||['건의','질문','불편','칭찬','기타'];

/* 홈 화면 설정: site/main 의 hm. 비어 있는 항목은 기본값 */
const HK={ev:['다가오는 행사',4,6],no:['공지',5,8],say:['강조 문구'],vote:['진행 중인 투표',3,6],board:['게시판',4,8],my:['나의 준비'],gal:['갤러리',4,8],ps:['공약 이행']};
const HM=()=>{const h=site().hm||{},o=(h.o||[]).filter(k=>HK[k]);return{la:'both',sec:5.2,sz:'m',...h,o:[...o,...Object.keys(HK).filter(k=>!o.includes(k))],x:h.x||[],n:h.n||{},c:h.c||{},b:h.b||[{to:'auto'},{to:'events'}]}};
const hmN=k=>esc(HM().n[k]||HK[k][0]),hmC=k=>HM().c[k]||HK[k][1];
const hmB=v=>HM().b.map((z,i)=>{let to=z.to;if(!to)return'';if(to==='auto')to=v&&vis('vote')?'vote':'notice';if(to!=='home'&&!vis(to))return'';return `<a class="b${i?'':' p'}" href="#${to}">${esc(z.t||{vote:'투표하기',notice:'공지 보기',voice:'건의하기',board:'게시판 보기'}[to]||(NAV.find(n=>n[0]===to)||[])[1]+' 보기')}</a>`}).join('');
/* 제목이 화면보다 넓으면 글자를 줄이고, 설정한 크기를 적용 */
const hmF=()=>{const e=$('#v .hero h1');if(!e)return;e.style.fontSize='';const z={s:.8,l:1.16}[HM().sz]||1,f=parseFloat(getComputedStyle(e).fontSize)*z;e.style.fontSize=f+'px';const w=Math.max(0,...[...e.querySelectorAll('b')].map(b=>{const r=document.createRange();r.selectNodeContents(b);return r.getBoundingClientRect().width})),m=e.parentNode.clientWidth-parseFloat(getComputedStyle(e.parentNode).paddingLeft)*2;if(w>m)e.style.fontSize=f*m/w+'px'};
addEventListener('resize',()=>{hmF();TW.mount()});
/* 메인 문구: 한국어와 일본어가 번갈아 나옴. 문구와 효과는 홈 화면 설정에서 바꿈 */
const KT='일본어과의 일 년을\n함께 만들어 갑니다',JT='日本語科の一年を\n共につくっていきます',KS='행사와 공지, 투표와 사진까지 모두 이곳에서.',JS='行事も投票も写真も、すべてここに。';
const hmT=()=>{const x=site(),h=x.hm||{},sq=v=>String(v||'').replace(/\s+/g,''),t=x.title||KT,u=x.sub||KS;return{t,u,jt:h.jt??(sq(t)===sq(KT)?JT:''),js:h.js??(sq(u)===sq(KS)?JS:'')}};
function two(){const{t,u,jt,js}=hmT(),la=HM().la,c=S.ja?' ja':'',lb=v=>esc(v.replace(/\n/g,' ')),ch=v=>v.split('\n').filter(l=>l.trim()).map(l=>`<b>${esc(l.trim())}</b>`).join('');
const one=(g,v,j)=>`<${g} class="tw"><span${j?' lang="ja"':''} style="opacity:1">${g==='h1'?ch(v):`<i>${esc(v)}</i>`}</span></${g}>`;
if(la==='ja'&&jt)return one('h1',jt,1)+(js?one('p',js,1):one('p',u));
const f=(g,k,j)=>la==='both'&&j?`<${g} class="tw alt${c}" aria-label="${lb(k)}"><span aria-hidden="true">${g==='h1'?ch(k):`<i>${esc(k)}</i>`}</span><span lang="ja" aria-hidden="true">${g==='h1'?ch(j):`<i>${esc(j)}</i>`}</span></${g}>`:one(g,k);
return f('h1',t,jt)+f('p',u,js)}

/* 움직임: 화면 전환, 스크롤하면 떠오르기, 막대 채우기. 기기에서 "동작 줄이기"를 켜면 모두 끔 */
const RM=matchMedia('(prefers-reduced-motion:reduce)'),OUT='cubic-bezier(.19,1,.22,1)',UP=n=>[{opacity:0,transform:`translateY(${n}px)`},{opacity:1,transform:'none'}];
/* 불꽃놀이: 별 하나하나의 위치를 시간으로 바로 계산하므로 기기가 느려도 움직임이 어긋나지 않음. 빛 번짐은 작게 줄인 그림을 다시 겹쳐서 만들고, 물에 비친 모습도 같은 그림을 씀 */
const HB=(()=>{const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c},ra=(a,b)=>a+Math.random()*(b-a),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),pk=a=>a[Math.random()*a.length|0];
const C={gold:['#ffb648','#ffdf9a'],red:['#ff2433','#ff8d84'],blue:['#2f6bff','#9cc4ff'],green:['#12d66b','#a6f5c0'],violet:['#9340ff','#d9b8ff'],pink:['#ff3d97','#ffc0dc'],aqua:['#25c9e8','#b4f3ff'],white:['#ffe9c4','#ffffff']},HUE=['red','blue','green','violet','pink','aqua'];
const sph=n=>{n|=0;const L=[],o=ra(0,6.28);for(let i=0;i<n;i++){const u=1-2*(i+.5)/n,r=Math.sqrt(1-u*u),f=i*2.39996+o,v=ra(.955,1.03);L.push([r*Math.cos(f)*v,u*v,0,0,0])}return L};
/* 층: q 별 [방향x, 방향y, 시작x, 시작y, 늦게 터지는 시간], r 크기, k 퍼지는 빠르기, f 떨어지는 빠르기, L 수명, t 꼬리 길이, a 꼬리색, b 끝색, z 나중에 바뀌는 색 */
let den=1;const kinds={
kiku(){const h=pk(HUE),c=pk(HUE.filter(x=>x!==h));return[{q:sph(250*den),r:1,k:2.05,f:.075,L:2.3,t:.5,a:'#f07a1c',b:'#ffe2a0',z:C[h][0],w:1.15,s:1},{q:sph(90*den),r:.45,k:2.3,f:.07,L:1.8,t:.13,a:C[c][0],b:lt(C[c][0]),w:1.8}]},
botan(){const h=pk(HUE),c=pk(HUE.filter(x=>x!==h));return[{q:sph(270*den),r:1,k:2.5,f:.06,L:1.95,t:.2,a:C[h][0],b:lt(C[h][0]),z:C[c][0],w:2},{q:sph(120*den),r:.64,k:2.6,f:.06,L:1.8,t:.16,a:C[c][0],b:lt(C[c][0]),w:1.8},{q:sph(44*den),r:.28,k:2.7,f:.06,L:1.6,t:.09,a:C.gold[0],b:C.white[1],w:1.5}]},
yanagi(){return[{q:sph(210*den),r:.98,k:1.7,f:.2,L:4.3,t:1.25,a:'#c25a10',b:'#ffd98c',w:1.05,g:1,s:1.6}]},
senrin(){const q=[],M=24;for(let i=0;i<M;i++){const a=i*2.39996+ra(-.3,.3),r=Math.sqrt((i+.6)/M)*.9,d=.5+ra(0,.6),v=ra(.19,.25);for(let j=0;j<26;j++){const u=1-2*(j+.5)/26,c=Math.sqrt(1-u*u),b=j*2.39996+i;q.push([Math.cos(b)*c*v,u*v,Math.cos(a)*r,Math.sin(a)*r,d])}}const o=[];for(let i=0;i<4;i++){const h=C[pk([...HUE,'gold'])];o.push({q:q.filter((_,j)=>(j/26|0)%4===i),r:1,k:3.3,f:.06,L:1.35,t:.17,a:h[0],b:lt(h[0]),w:1.6})}return[{q:sph(36),r:.88,k:2.6,f:.06,L:.95,t:.36,a:'#f07a1c',b:C.gold[1],w:1},...o]},
wa(){const h=pk(HUE),n=90*den|0,e=ra(.28,.45),o=ra(-.5,.5),q=[];for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*1.02,y=Math.sin(a)*e;q.push([x*Math.cos(o)-y*Math.sin(o),x*Math.sin(o)+y*Math.cos(o),0,0,0])}return[{q:sph(170*den),r:.62,k:2.3,f:.07,L:2.1,t:.42,a:'#f07a1c',b:'#ffe2a0',w:1.1,s:.8},{q,r:1,k:2.4,f:.07,L:2,t:.15,a:C[h][0],b:lt(C[h][0]),w:2.1}]}};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')},LT={},lt=c=>LT[c]||(LT[c]=mix(c,'#ffffff',.28)),SG=8,PAL={},pal=(a,b)=>PAL[a+b]||(PAL[a+b]=Array.from({length:SG},(_,j)=>mix(b,a,Math.min(1,j/(SG*.45)))));
const order=['kiku','yanagi','botan','senrin','kiku','wa'];
let blob;const glow=(g,x,y,r,c,a)=>{if(a<.004)return;if(!blob){blob={}}if(!blob[c]){const b=mk(128,128),q=b.getContext('2d'),z=q.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,c);z.addColorStop(.25,c+'88');z.addColorStop(.6,c+'22');z.addColorStop(1,c+'00');q.fillStyle=z;q.fillRect(0,0,128,128);blob[c]=b}g.globalAlpha=a;g.drawImage(blob[c],x-r,y-r,2*r,2*r)};
/* 밤하늘, 먼 산, 강가의 불빛. 한 번만 그림 */
function sky(W,H,D,hz){const c=mk(W*D,H*D),g=c.getContext('2d'),Y=H*hz;let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;g.scale(D,D);let z=g.createLinearGradient(0,0,0,Y);z.addColorStop(0,'#02030b');z.addColorStop(.45,'#070b20');z.addColorStop(.8,'#141637');z.addColorStop(1,'#332447');g.fillStyle=z;g.fillRect(0,0,W,Y+1);
const n=Math.min(260,W*Y/3800);for(let i=0;i<n;i++){const y=R()**1.5*Y*.86,r=.35+R()**3*.95;g.globalAlpha=(.18+R()*.62)*(1-y/Y*.75);g.fillStyle=R()<.2?'#ffe3bd':'#dfe8ff';g.beginPath();g.arc(R()*W,y,r,0,7);g.fill()}g.globalAlpha=1;
const u=Math.min(W,1100),rg=(b,h,f,p,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,Y+1);for(let x=0;x<=W+6;x+=6){const t=x/u*f+p;g.lineTo(x,Y-b-h*(.5+.32*Math.sin(t)+.16*Math.sin(t*2.7+1)+.05*Math.sin(t*7.3)))}g.lineTo(W+6,Y+1);g.fill()};rg(u*.012,u*.075,5.1,.6,'#171632');rg(u*.004,u*.042,8.2,2.4,'#0b0b1d');
z=g.createLinearGradient(0,Y,0,H);z.addColorStop(0,'#1a1734');z.addColorStop(.18,'#0c0d24');z.addColorStop(1,'#04050f');g.fillStyle=z;g.fillRect(0,Y,W,H-Y);g.globalCompositeOperation='lighter';
for(let x=R()*14;x<W;x+=9+R()*R()*46){const b=R(),y=Y-1.5-R()*u*.008,c1=b<.72?'#ffb25e':b<.9?'#ffe2b0':'#ff7a5c',r=.7+R()*1;g.globalAlpha=.5+R()*.5;g.fillStyle=c1;g.beginPath();g.arc(x,y,r,0,7);g.fill();glow(g,x,y,r*7,c1,.32);const l=(16+R()*46)*Math.min(1,(H-Y)/160),q=g.createLinearGradient(0,Y,0,Y+l);q.addColorStop(0,c1+'66');q.addColorStop(1,c1+'00');g.globalAlpha=.55;g.fillStyle=q;g.fillRect(x-r*.9,Y+1,r*1.8,l)}
g.globalAlpha=1;g.globalCompositeOperation='source-over';return c}
const shell=(t,x,y,R,k,y0)=>({t,x,y,R,y0,up:ra(1.05,1.35),dx:ra(-.05,.05)*R,k,l:kinds[k](),e:Math.max(...['yanagi'].includes(k)?[4.6]:[2.9])});
const pos=(y,k,s)=>{const e=1-Math.exp(-k*s);return[e,s-e/k]};
/* 불꽃 하나를 그림. 같은 색과 밝기는 한 번에 모아 그려서 빠름. 꼬리는 여덟 마디로 색과 굵기가 서서히 변함 */
function burst(g,o,s,lw){lw*=Math.min(1,.4+s*2.2);const X=o.x,Y=o.y,R=o.R;for(const l of o.l){const G=5,r=l.r*R,F=l.f*R*1.9;for(let q=0;q<G;q++){const LF=l.L*(.8+.2*q/(G-1)),D=new Map();
for(let i=q;i<l.q.length;i+=G){const p=l.q[i];let z=D.get(p[4]);if(!z)D.set(p[4],z=[]);z.push(p)}
for(const[dl,Z]of D){const a=s-dl;if(a<=0||a>=LF)continue;const u=a/LF;let f=Math.min(1,(1-u)*2)*Math.min(1,a*7);if(u>.55)f*=.6+.4*Math.sin(s*(24+q*5)+q*1.9+dl*30);const ch=l.z&&u>.38?Math.min(1,(u-.38)*6):0,co=ch>.5?pal(l.z,lt(l.z)):pal(l.a,l.b),P=[];for(let j=0;j<=SG;j++)P.push(pos(0,l.k,Math.max(0,a-l.t*(.5+.5*Math.min(1,a))*(j/SG)**1.25)));
for(let j=0;j<SG;j++){const al=f*(1-j/SG)**1.55*.95;if(al<.012)continue;const A=P[j],B=P[j+1];if(A[0]-B[0]<1e-5)break;g.globalAlpha=al;g.strokeStyle=ch>.5&&j>4?pal(l.a,l.b)[j]:co[j];g.lineWidth=l.w*lw*(1.25-j*.09);g.beginPath();for(const p of Z){const ox=X+p[2]*R,oy=Y+p[3]*R;g.moveTo(ox+p[0]*r*A[0],oy+p[1]*r*A[0]+F*A[1]);g.lineTo(ox+p[0]*r*B[0],oy+p[1]*r*B[0]+F*B[1])}g.stroke()}
g.globalAlpha=Math.min(1,f*1.1);g.strokeStyle=ch>.5?lt(l.z):l.b;g.lineWidth=l.w*lw*1.7;g.beginPath();for(const p of Z){const x=X+p[2]*R+p[0]*r*P[0][0],y=Y+p[3]*R+p[1]*r*P[0][0]+F*P[0][1];g.moveTo(x,y);g.lineTo(x+.01,y)}g.stroke();
/* 지나간 자리에 남아 깜박이는 불티 */
if(l.s&&a>.35){g.globalAlpha=Math.min(1,(1-u)*1.6)*.85;g.strokeStyle='#ffcf7a';g.lineWidth=1.25*lw;g.beginPath();let e=(q+1)*7919+Math.floor(s*22)*104729;for(const p of Z)for(let c=0;c<2;c++){e=(e*48271)%2147483647;if(e%5>1)continue;const b=pos(0,l.k,Math.max(.05,a-l.t*(.6+(e%997)/997*l.s))),x=X+p[0]*r*b[0]+((e>>4)%9-4)*lw*.8,y=Y+p[1]*r*b[0]+F*b[1]+((e>>9)%9)*lw;g.moveTo(x,y);g.lineTo(x+.01,y)}g.stroke()}}}}}
function rise(g,o,u,lw){const at=v=>{v=cl(v,0,1);const e=1-(1-v)**2.1;return[o.x-o.dx*(1-e)+Math.sin(v*22)*o.R*.006,o.y0+(o.y-o.y0)*e]};let a=at(u);for(let j=0;j<7;j++){const b=at(u-(j+1)*.028);g.globalAlpha=(1-j/7)**1.6*.9*Math.min(1,(1-u)*5+.25);g.strokeStyle=j?C.gold[0]:C.white[1];g.lineWidth=(1.9-j*.18)*lw;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();a=b}glow(g,...at(u),9*lw,C.gold[0],.7)}
/* 한 화면. area: 불꽃이 피는 자리 [x, y, w, h] */
function stage(W,H,D,hz,area){const Y=H*hz,cv=mk(W*D,H*D),g=cv.getContext('2d'),w1=Math.max(2,W/3.2|0),h1=Math.max(2,Y/3.2|0),b1=mk(w1,h1),g1=b1.getContext('2d'),b2=mk(w1/4,h1/4),g2=b2.getContext('2d'),lw=cl(Math.min(area[2],area[3]*1.3)/520,.62,1.5);let Q=[],next=0,n=0,sd=1;
const add=(t,big,k,fx,fy)=>{const m=Math.min(area[2]*.54,area[3]*.62),R=m*(big||ra(.62,1)),x=cl(area[0]+area[2]*fx,area[0]+Math.min(R*.75,area[2]/2),area[0]+area[2]-Math.min(R*.75,area[2]/2)),y=cl(area[1]+area[3]*fy,area[1]+R*.82,Math.max(area[1]+R*.82,area[1]+area[3]-R*.7));Q.push(shell(t,x,y,R,k||order[n%order.length],Y));n++};
const plan=t=>{while(t>=next){if(n%9===7){for(let i=0;i<4;i++)add(next+i*.26,ra(.5,.72),pk(['kiku','botan','botan','wa']),.14+i*.24+ra(-.04,.04),ra(.2,.55));next+=2.3}else if(n%9===4){add(next,1,'yanagi',.5+ra(-.1,.1),.36);next+=2.7}else{sd=-sd;add(next,n%3?0:1,0,.5+sd*ra(.08,.3),ra(.22,.5));next+=ra(.85,1.45)}}Q=Q.filter(o=>t-o.t-o.up<o.e)};
function draw(t){plan(t);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,cv.width,cv.height);g.save();g.beginPath();g.rect(0,0,cv.width,Y*D|0);g.clip();g.setTransform(D,0,0,D,0,0);g.globalCompositeOperation='lighter';g.lineCap='round';let lit=0;
for(const o of Q){const s=t-o.t-o.up;if(s<0){if(t>o.t)rise(g,o,(t-o.t)/o.up,lw);continue}const c=o.l[0].z||o.l[0].b;glow(g,o.x,o.y,o.R*2.3,c,.2*Math.min(1,s*6)*Math.exp(-s*1.3));glow(g,o.x,o.y,o.R*.5,'#fff4dc',.42*Math.exp(-s*8));burst(g,o,s,lw);lit+=Math.exp(-s*1.3)}g.restore();
/* 빛 번짐 */
g1.globalCompositeOperation='source-over';g1.globalAlpha=1;g1.clearRect(0,0,w1,h1);g1.imageSmoothingQuality='medium';g1.drawImage(cv,0,0,cv.width,Y*D|0,0,0,w1,h1);g2.clearRect(0,0,b2.width,b2.height);g2.drawImage(b1,0,0,b2.width,b2.height);g1.globalCompositeOperation='lighter';g1.globalAlpha=.7;g1.drawImage(b2,0,0,w1,h1);
g.setTransform(D,0,0,D,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=.8;g.drawImage(b1,0,0,W,Y);g.globalAlpha=.5;g.drawImage(b2,0,0,W,Y);
/* 물에 비친 모습 */
const wh=H-Y;if(wh>12){const N=Math.min(90,wh/3|0),h=wh/N,k=.92;for(let i=0;i<N;i++){const p=i/N,sy=h1*(1-Math.min(.995,(i+1)*h*k/Y*(1.25+p*.35))),a=.95*(1-p)**1.1;if(a<.02||sy<0)break;g.globalAlpha=a;g.drawImage(b1,0,sy,w1,Math.max(1,h1*h*k/Y*1.4),Math.sin(i*.85+t*1.7)*(1+p*9)*lw+Math.sin(i*.31-t*.9)*p*7*lw,Y+i*h,W,h+.6)}}g.globalAlpha=1;g.globalCompositeOperation='source-over';return lit}
/* 처음 보이는 순간부터 피어 있게 함 */
const seed=()=>{add(-1.95,1,'kiku',.44,.4);add(-1.2,.66,'botan',.8,.24);add(-.35,.7,'yanagi',.2,.3);next=1.1};return{cv,draw,seed,push:add,clear:()=>{Q=[];next=1e9}}}
/* 물 건너 도시와 랜드마크. 들어올 때마다 도쿄타워와 오사카성 중 하나. 직접 만든 3D 모형을 밤 조명으로 찍은 그림이고, -lit 은 불꽃 빛을 받은 모습 */
const LM=Math.random()<.5?'tokyo':'osaka',IM={},pic=n=>IM[n]||(IM[n]=new Promise(r=>{let c=0;const f=()=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>{if(++c<4)setTimeout(f,c*1500);else{delete IM[n];r(null)}};i.src=n+'.webp'+(c?'?again='+c:'')};f()}));
function town(W,H,D,hz,lg){const Y=Math.round(H*hz),tw=LM==='tokyo',P=W<=H,h=Math.round(tw?Math.min(lg&&P?H*hz*.52:H*(lg?.42:.4),W*.95):Math.min(lg&&P?H*hz*.36:H*(lg?.27:.29),W*(P?.56:.4))),cx=W*(P?tw?.8:.7:lg?.5:.78),top=Math.max(0,Y-h-24),bot=Math.min(H,Math.ceil(Y+h*.8)),cv=mk(W*D,(bot-top)*D),rm=mk(W*D,(bot-top)*D);
for(const c of[cv,rm]){c.className='hbc';c.style.cssText=`top:${top}px;height:${bot-top}px;bottom:auto`}rm.style.opacity=0;rm.style.mixBlendMode='screen';cv.style.opacity=0;cv.style.transition='opacity .9s';
const put=(c,L,C)=>{const g=c.getContext('2d');g.setTransform(D,0,0,D,0,-top*D);g.imageSmoothingQuality='high';const ch=cl(H*.05,34,62),cw=ch*C.width/C.height;for(let x=cx-cw*.62-Math.ceil((cx-cw*.62)/cw)*cw,i=0;x<W;x+=cw-1,i++)g.drawImage(C,x,Y-ch,cw,ch+1);
/* 멀리 있는 도시는 밤공기에 옅게 */
if(c===cv){g.globalCompositeOperation='source-atop';const l=g.createLinearGradient(0,Y-ch,0,Y);l.addColorStop(0,'#1c183a66');l.addColorStop(1,'#1c183a22');g.fillStyle=l;g.fillRect(0,Y-ch,W,ch+2);g.globalCompositeOperation='source-over'}
const w=h*L.width/L.height;let s=L;if(!tw){s=mk(L.width,L.height);const k=s.getContext('2d');k.drawImage(L,0,0);k.globalCompositeOperation='destination-in';const m=k.createLinearGradient(0,0,s.width,0);m.addColorStop(0,'#0000');m.addColorStop(.16,'#000');m.addColorStop(.84,'#000');m.addColorStop(1,'#0000');k.fillStyle=m;k.fillRect(0,0,s.width,s.height);k.globalCompositeOperation='source-atop';k.fillStyle='#0c0f2a26';k.fillRect(0,0,s.width,s.height)}
if(c===cv){g.globalCompositeOperation='destination-over';glow(g,cx,Y-h*.38,h*.62,tw?'#ff6a1e':'#ffc98a',tw?.3:.2);g.globalCompositeOperation='source-over';g.globalAlpha=1}g.drawImage(s,cx-w/2,Y-h+1,w,h);return g};
Promise.all([LM,'city',LM+'-lit','city-lit'].map(pic)).then(([a,b,c,d])=>{if(!a||!b)return;const g=put(cv,a,b);if(c&&d)put(rm,c,d);
/* 조명이 번지는 느낌 */
{const z=6,a=mk(Math.max(2,W/z),Math.max(2,(Y-top)/z)),c=a.getContext('2d');c.drawImage(cv,0,0,cv.width,(Y-top)*D,0,0,a.width,a.height);const b=mk(a.width/2,a.height/2);b.getContext('2d').drawImage(a,0,0,b.width,b.height);g.globalCompositeOperation='lighter';g.globalAlpha=tw?.2:.09;g.drawImage(a,0,top,W,Y-top);g.globalAlpha=tw?.2:.12;g.drawImage(b,0,top,W,Y-top);g.globalCompositeOperation='source-over';g.globalAlpha=1}
/* 물에 비친 모습 */
const n=Math.ceil((bot-Y)/2),q=(bot-Y)/n;g.setTransform(1,0,0,1,0,0);for(let i=0;i<n;i++){const p=i/n,s=Y-top-(i+1)*q*1.3;if(s<0)break;g.globalAlpha=(tw?.6:.42)*(1-p)**1.4;g.drawImage(cv,0,s*D,cv.width,q*1.3*D,(Math.sin(i*.9)*(.5+p*5)+Math.sin(i*.37)*p*4)*D,(Y-top+i*q)*D,cv.width,q*D+.6)}g.globalAlpha=1;cv.style.opacity=1});return{cv,rm}}
let el=null,st=null,sk=null,tn=null,lz=0,key='',T=0,last=0,on=0,q=1,ema=16,cnt=0,bw=0,bh=0,ob=null;
/* 배경을 아래쪽에 맞춘 기기에서 주소창이 차지하는 높이. 스크롤 위치나 주소창 상태가 바뀌어도 그림 자리가 같음 */
const barH=H=>{if(document.documentElement.classList.contains('ip')&&matchMedia('(orientation:portrait)').matches)return 0;const e=document.createElement('i');e.style.cssText='position:fixed;top:0;width:0;height:100svh;visibility:hidden';document.body.append(e);const h=e.offsetHeight;e.remove();return h?Math.max(0,H-h):0};
function mount(){const b=$('#v .hbw');document.documentElement.classList.toggle('nite',!!b&&!!b.closest('.login'));el=b;if(!b)return;const lg=!!b.closest('.login'),W=Math.round(b.clientWidth),H=Math.round(b.clientHeight);if(!W||!H)return;if(ob!==b){ro.disconnect();ro.observe(b);ob=b}bw=W;bh=H;const D=Math.min(2,devicePixelRatio||1,Math.sqrt(2.3e6/(W*H)))*q,w=b.parentNode.querySelector('.w');let hz,ar;
if(lg){hz=.94;const a=b.parentNode.querySelector('.fj').getBoundingClientRect(),z=b.getBoundingClientRect();ar=[a.left-z.left,a.top+scrollY+barH(H),a.width,a.height].map(Math.round);if(W<=H)hz=cl((ar[1]+ar[3]-6)/H,.3,.94)}else{hz=cl(1-(w?w.offsetHeight+6:H*.3)/H,.5,.74);ar=[0,H*.03|0,W,H*hz*.9|0]}
b.style.setProperty('--hz',W<=H?(hz*100).toFixed(1)+'%':'100%');const k=[W,H,D.toFixed(3),hz.toFixed(3),ar].join();if(k!==key||!st){key=k;sk=sky(W,H,D,hz);tn=town(W,H,D,hz,lg);st=stage(W,H,D,hz,ar);st.seed();T=0;sk.className=st.cv.className='hbc';if(RM.matches)st.draw(0)}
if(st.cv.parentNode!==b)b.replaceChildren(sk,st.cv,tn.cv,tn.rm);if(!RM.matches){st.draw(T);go()}}
function go(){if(on)return;on=1;last=performance.now();requestAnimationFrame(step)}
function step(ms){if(!el||!el.isConnected||document.hidden||RM.matches){on=0;return}requestAnimationFrame(step);if(busy()||fast()&&el.closest('.hero')){last=ms;return}const dt=ms-last;last=ms;if(el.getBoundingClientRect().bottom<=0)return;T+=Math.min(.05,dt/1e3);
/* 기기가 버거워하면 선명도를 조금 낮춤 */
if(dt>120){cnt=0;ema=16}else{ema+=(dt-ema)*.05;cnt++}if(cnt>90&&ema>23&&q>.6){q*=.82;den=Math.max(.5,den*.75);cnt=0;ema=16;mount();return}const z=Math.min(.95,st.draw(T)*.6);if(Math.abs(z-lz)>.015)tn.rm.style.opacity=lz=+z.toFixed(2)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&el)go()});/* 자리의 크기가 바뀌면 다시 맞춤 */
const ro=new ResizeObserver(()=>{if(el&&el.isConnected&&el.clientWidth&&(Math.round(el.clientWidth)!==bw||Math.round(el.clientHeight)!==bh))mount()});
return{mount}})();
/* 제목 전환: 글자가 하나씩 흐려지며 넘어감. 흐린 글자는 처음 한 번만 그려두고 캔버스 한 장에 옮겨 그리므로, 스크롤 중에 다시 계산하는 것이 없고 글자끼리 어긋나지 않음 */
const TW=(()=>{const BL=[1.1,2.4,4.2,7],cache=new Map();let L=[],sw=-1e9,on=0;
const bez=(a,b,c,d)=>{const f=(p,q,t)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;return x=>{if(x<=0)return 0;if(x>=1)return 1;let l=0,h=1,t=x;for(let i=0;i<18;i++){t=(l+h)/2;if(f(a,c,t)<x)l=t;else h=t}return f(b,d,t)}},AP=bez(.4,0,.6,1),OU=bez(.19,1,.22,1);
const text=(g,u,x,y)=>{g.font=u.font;g.fillStyle=u.col;for(const c of u.c)g.fillText(c[0],x+c[1],y+c[2])};
function build(el){const R=el.getBoundingClientRect(),D=Math.min(3,devicePixelRatio||1),U=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
[...el.children].filter(x=>x.tagName==='SPAN').forEach((sp,ja)=>{let n=0;const whole=el.tagName==='P';for(const b of sp.children){const cs=getComputedStyle(b),em=parseFloat(cs.fontSize),nd=b.firstChild,tx=nd.data,font=`${cs.fontStyle} ${cs.fontWeight} ${em}px ${cs.fontFamily}`,pr=document.createElement('span');pr.style.cssText='display:inline-block;width:0;height:0';
const rg=document.createRange(),Q=[];for(let k=0;k<tx.length;k++){rg.setStart(nd,k);rg.setEnd(nd,k+1);const q=rg.getClientRects()[0];Q.push(q?[tx[k],q.left-R.left,q.top-R.top,q.width,q.height]:null)}
b.insertBefore(pr,nd);const base=pr.getBoundingClientRect().bottom-R.top,top0=Q.find(Boolean)[2];pr.remove();
const mk=(q,i)=>{const X=Math.min(...q.map(c=>c[1])),Y=Math.min(...q.map(c=>c[2])),X2=Math.max(...q.map(c=>c[1]+c[3])),Y2=Math.max(...q.map(c=>c[2]+c[4]));x0=Math.min(x0,X);x1=Math.max(x1,X2);y0=Math.min(y0,Y);y1=Math.max(y1,Y2);U.push({ja,i,em,font,col:cs.color,x:X,y:Y,w:X2-X,h:Y2-Y,c:q.map(c=>[c[0],c[1]-X,base+c[2]-top0-Y]),s:[]})};
if(whole)mk(Q.filter(q=>q&&q[0].trim()),4);else Q.forEach(q=>{if(q&&q[0].trim())mk([q],n);n++})}});
/* 흐린 정도마다 한 장씩. 흐릴수록 작게 그려서 메모리를 아낌 */
BL.forEach((bl,l)=>{const f=Math.min(D,3.6/bl),m=Math.ceil(bl*3)+2,A=document.createElement('canvas');let X=0,Y=0,H=0,W=0;for(const u of U){const w=Math.ceil((u.w+2*m)*f),h=Math.ceil((u.h+2*m)*f);if(X&&X+w>1400){X=0;Y+=H+2;H=0}u.s[l]={A,x:X,y:Y,w,h,m,f};X+=w+2;H=Math.max(H,h);W=Math.max(W,X)}
A.width=W;A.height=Y+H;const g=A.getContext('2d'),O=6000;for(const u of U){const z=u.s[l];g.save();g.beginPath();g.rect(z.x,z.y,z.w,z.h);g.clip();g.setTransform(f,0,0,f,z.x-O,z.y);g.shadowColor=u.col;g.shadowBlur=2*bl*f;g.shadowOffsetX=O;text(g,u,m,m);g.restore()}});
const e=Math.max(...U.map(u=>u.em))*.42+24,cv=document.createElement('canvas');x0=Math.floor(x0-e);y0=Math.floor(y0-e);const w=Math.ceil(x1+e)-x0,h=Math.ceil(y1+e)-y0;cv.className='twc';cv.setAttribute('aria-hidden','true');cv.width=Math.round(w*D);cv.height=Math.round(h*D);cv.style.cssText=`left:${x0}px;top:${y0}px;width:${w}px;height:${h}px`;return{cv,g:cv.getContext('2d'),U,D,x0,y0}}
function draw(o,t){const{g,U,D}=o;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,o.cv.width,o.cv.height);g.setTransform(D,0,0,D,-o.x0*D,-o.y0*D);const cur=S.ja?1:0;
for(const u of U){const a=t-u.i*26,e=AP(a/600),k=OU(a/1000),inn=u.ja===cur,op=inn?e:1-e;if(op<.004)continue;const bl=7*(1-op),y=u.y+(u.ja?1:-1)*.42*u.em*(inn?1-k:k);
if(bl<.04){g.globalCompositeOperation='source-over';g.globalAlpha=op;text(g,u,u.x,y);continue}
let l=0;while(l<3&&bl>BL[l])l++;const lo=l?BL[l-1]:0,f=(bl-lo)/(BL[l]-lo),sp=(z,al)=>{if(al<.004)return;g.globalAlpha=al;g.drawImage(z.A,z.x,z.y,z.w,z.h,u.x-z.m,y-z.m,z.w/z.f,z.h/z.f)};
g.globalCompositeOperation='lighter';if(l)sp(u.s[l-1],op*(1-f));else{g.globalAlpha=op*(1-f);text(g,u,u.x,y)}sp(u.s[l],op*f)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function step(){const t=performance.now()-sw,end=t>2100;for(const o of L)draw(o,end?1e9:t);if(end)on=0;else requestAnimationFrame(step)}
const run=()=>{if(!on){on=1;step()}};
function mount(){const E=$$('#v .tw.alt');L=[];if(!E.length||RM.matches)return;for(const el of E){const cs=[...el.children].filter(x=>x.tagName==='SPAN').map(x=>getComputedStyle(x)),k=[el.tagName,el.clientWidth,devicePixelRatio,el.textContent,...cs.flatMap(c=>[c.fontSize,c.fontFamily,c.color,c.lineHeight])].join('|');
let o=cache.get(k);if(!o){try{o=build(el)}catch(e){console.error(e);continue}if(cache.size>5)cache.clear();cache.set(k,o)}const old=el.querySelector('canvas');if(old&&old!==o.cv)old.remove();if(o.cv.parentNode!==el)el.append(o.cv);el.classList.add('cv');L.push(o)}run()}
const again=()=>{cache.clear();mount()};if(document.fonts)document.fonts.addEventListener('loadingdone',again);matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>setTimeout(again,60));addEventListener('resize',()=>mount());
let lt=performance.now();setInterval(()=>{if(performance.now()-lt<HM().sec*1000||!L.length||RM.matches||document.hidden||S.hero===0||fast())return;S.ja=!S.ja;lt=sw=performance.now();$$('#v .tw.alt').forEach(e=>e.classList.toggle('ja',S.ja));run()},200);return{mount}})();
let VT,PK='',T0=0,PG=0;
/* 부드러운 갱신: 화면을 통째로 다시 그리지 않고 바뀐 곳만 고친 뒤, 생긴 것은 펼치고 없어진 것은 접고 움직인 것은 미끄러지게 함 */
const SPR='cubic-bezier(.32,.72,0,1)',Z0={height:'0px',minHeight:'0px',paddingTop:'0px',paddingBottom:'0px',marginTop:'0px',marginBottom:'0px',borderTopWidth:'0px',borderBottomWidth:'0px'};let Q=0,mvT=0;
const still=()=>Q||PG||RM.matches||document.hidden,isG=x=>x.nodeType===1&&x.hasAttribute('data-gh');
const boxO=(e,h=e.offsetHeight)=>{const c=getComputedStyle(e),o={};for(const k in Z0)o[k]=c[k];o.height=h+'px';o.minHeight='0px';return o};
const mvA=(e,k,ms)=>{const t=e.mvn=(e.mvn||0)+1;e.setAttribute('data-mv','');mvT=Math.max(mvT,performance.now()+ms+40);setTimeout(()=>{if(e.mvn===t)e.removeAttribute('data-mv')},ms+30);return e.animate(k,{duration:ms,easing:SPR,fill:'backwards'})};
const grow=e=>{const h=e.offsetHeight;if(!h||RM.matches)return;mvA(e,[Z0,boxO(e,h)],540);e.animate([{opacity:0},{opacity:1}],{duration:400,delay:70,easing:'ease',fill:'backwards'})};
const fold=(e,f)=>{if(RM.matches||!e.offsetHeight)return f();const a=boxO(e);mvA(e,[a,Z0],420).effect.updateTiming({fill:'both'});e.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease',fill:'both'});const t=e.mvn;setTimeout(()=>{if(e.mvn===t){f();e.getAnimations().forEach(x=>x.cancel())}},415)};
const flip=(b,fn)=>{const R=new Map([...b.children].map(x=>[x.dataset.k,x.getBoundingClientRect().top]));fn();if(!RM.matches)[...b.children].forEach(x=>{const y=R.get(x.dataset.k)-x.getBoundingClientRect().top;if(y)x.animate([{translate:`0 ${y}px`},{translate:'0 0'}],{duration:420,easing:SPR})})};
const HTM=new WeakMap(),hN=s=>s.replace(/( ja| seen)+"/g,'"'),hS=r=>r.querySelectorAll('.hero,.fj,.hbw').forEach(e=>HTM.set(e,hN(e.outerHTML)));
const LK='article,li,tr,.c,.nt,.po,.sl,.tk,.cb,.cm,.pl,.sw',own1=e=>e.nodeName==='A'&&e.matches('.pl,.evc')?'h'+e.getAttribute('href'):e.dataset.a?'a'+e.dataset.a+'|'+(e.dataset.v||''):e.dataset.f?'f'+e.dataset.f+'|'+(e.dataset.v||''):'';
const kk=e=>{if(e.nodeType!==1||!e.dataset)return'';if(e.id)return'#'+e.id;let k=own1(e);if(!k&&e.matches(LK)){const z=e.querySelector('[data-a],[data-f]');k=z?'d'+own1(z):''}return k?e.nodeName+k:''};
const sg=e=>e.nodeType!==1?e.nodeType+'':e.nodeName+(e.classList[0]||'');
function patch(o,n,C){if(o.nodeType!==1){if(o.data!==n.data){o.data=n.data;if(n.data.trim())C.txt.add(o.parentNode)}return}
if(HTM.has(o)){const h=hN(n.outerHTML);if(h!==HTM.get(o)){o.replaceWith(n);HTM.set(n,h)}return}
if(o.nodeName==='CANVAS')return;
if(o.nodeName==='svg'){const f=x=>x.outerHTML.replace(/wa\d+/g,'');if(f(o)!==f(n)){o.replaceWith(n);C.pop.push(n)}return}
const on=o.classList.contains('on');for(const{name:k}of[...o.attributes])if(!n.hasAttribute(k)&&k!=='data-mv'&&k!=='data-er'&&k!=='open')o.removeAttribute(k);
for(const{name:k,value:x}of[...n.attributes])if(k!=='open'&&o.getAttribute(k)!==x&&!(k==='src'&&/ytimg/.test(x)&&o.src===x.replace('hq720','mqdefault')))o.setAttribute(k,x);
if(!on&&o.classList.contains('on')&&o.parentNode.matches('.pa'))C.hit.push(o);
kids(o,n,C);const N=o.nodeName;if(N==='INPUT'){if(/^(checkbox|radio)$/.test(o.type))o.checked=n.hasAttribute('checked');else if(o.type!=='password'&&o.value!==n.value)o.value=n.value}else if((N==='TEXTAREA'||N==='SELECT')&&o.value!==n.value)o.value=n.value}
function kids(o,n,C){const L=[...o.childNodes].filter(x=>!isG(x)),N=[...n.childNodes],M=new Map(),U=[];for(const x of L){const k=kk(x);k?M.has(k)?M.get(k).push(x):M.set(k,[x]):U.push(x)}
let p=0;const R=N.map(y=>{const k=kk(y);if(k){const x=(M.get(k)||[]).shift();return[x,y]}const s=sg(y);for(let i=p;i<U.length;i++)if(sg(U[i])===s){p=i+1;return[U[i],y]}return[null,y]}),K=new Set(R.map(r=>r[0])),X=new Set(L.filter(x=>!K.has(x)));
let c=o.firstChild;for(const[x,y]of R){while(c&&(X.has(c)||isG(c)))c=c.nextSibling;const e=x||y;if(e===c)c=c.nextSibling;else{o.insertBefore(e,c);if(x)C.mv.add(o)}
if(x)patch(x,y,C);else if(y.nodeType===1){hS({querySelectorAll:()=>[...(y.matches('.hero,.fj,.hbw')?[y]:[]),...y.querySelectorAll('.hero,.fj,.hbw')]});C.add.push(y);C.st.add(o)}else if(y.data.trim())C.txt.add(o)}
for(const x of X)if(x.nodeType===1){C.rm.push(x);C.st.add(o)}else x.remove()}
const RW='.row,.nt>button,.pa,.sl,.hd,.pfh',GR='.g,.al,.ph,.mg,.pf',seen1=r=>r.height>0&&r.bottom>-80&&r.top<innerHeight+80;
const kind=(p,e)=>{const c=getComputedStyle(p),d=getComputedStyle(e).display;return/^(table|inline$)/.test(d)?'in':/grid/.test(c.display)?'grid':/flex/.test(c.display)&&!/column/.test(c.flexDirection)?'row':/^inline/.test(d)?'in':'col'};
function morph(v,html){const t=document.createElement('template'),go=!still(),B=new Map(),C={add:[],rm:[],txt:new Set,mv:new Set,st:new Set,pop:[],hit:[]};t.innerHTML=html;
if(go)v.querySelectorAll(`${RW},${GR},:is(${RW},${GR})>*,p,.pre,.who,.dots,.nt,.po,.c,.pl,.bd,.cm,.cb,.op`).forEach(e=>{const r=e.getBoundingClientRect();if(seen1(r))B.set(e,r)});
kids(v,t.content,C);if(!go){C.rm.forEach(e=>e.remove());return}
const abs=[],col=[];for(const e of C.rm){const p=e.parentNode,k=p&&kind(p,e),a=B.get(e),b=B.get(p);if(!p)continue;if(k==='col'&&seen1(e.getBoundingClientRect()))col.push(e);else if(/row|grid/.test(k)&&a&&b)abs.push([e,p,a.left-b.left,a.top-b.top,a]);else{e.remove();continue}
e.setAttribute('data-gh','');e.setAttribute('aria-hidden','true');e.inert=true;for(const x of[e,...e.querySelectorAll('[id],[data-a],[data-f],[data-q]')]){x.removeAttribute('id');for(const z of['a','f','q'])delete x.dataset[z]}}
for(const[e,,,,a]of abs)Object.assign(e.style,{position:'absolute',margin:0,left:0,top:0,width:a.width+'px',height:a.height+'px',flex:'none'});
const fx=abs.map(([e,p,x,y])=>{const r=e.getBoundingClientRect(),q=p.getBoundingClientRect();return[e,x-(r.left-q.left),y-(r.top-q.top)]});fx.forEach(([e,x,y])=>{e.style.left=x+'px';e.style.top=y+'px'});
/* 재는 일을 모두 끝낸 뒤 한꺼번에 움직이기 시작함 */
const A=C.add.filter(e=>e.isConnected).map(e=>[e,kind(e.parentNode,e),e.getBoundingClientRect()]).filter(z=>seen1(z[2])),nw=new Set(C.add),D=[],H=[],inN=e=>{for(;e&&e!==v;e=e.parentNode)if(nw.has(e))return true;return false};
const box=(p,all)=>{const a=B.get(p);if(!a||!p.isConnected)return;const b=p.getBoundingClientRect(),g=p.matches(GR);for(const e of p.children){const q=B.get(e);if(!q||isG(e))continue;const r=e.getBoundingClientRect(),x=q.left-a.left-(r.left-b.left),y=q.top-a.top-(r.top-b.top);if(Math.abs(x)>1||(g||all)&&Math.abs(y)>1)D.push([e,x,g||all?y:0])}if(!all&&C.st.has(p)&&Math.abs(b.height-a.height)>2)H.push([p,a.height,b.height,g])};
for(const p of B.keys())if(p.matches(RW+','+GR))box(p);
for(const p of C.mv)if(!p.matches(RW+','+GR)){const L=[...p.children].filter(e=>B.has(e)&&!isG(e)),o=L.map(e=>[e,B.get(e).top-e.getBoundingClientRect().top]);o.forEach(([e,y])=>{if(Math.abs(y)>1)D.push([e,0,y])})}
const TX=[...C.txt].filter(e=>e.isConnected&&!inN(e)&&!e.closest('[data-gh]')).map(e=>{const r=e.getBoundingClientRect(),a=B.get(e);return seen1(r)&&[e,getComputedStyle(e).color,a&&e.matches('p,.pre,.who')&&Math.abs(a.height-r.height)>2?[a.height,r.height]:0]}).filter(Boolean);
const hB=H.map(z=>z);for(const[p,a,b,g]of hB)mvA(p,[{height:a+'px',...(g?{alignContent:'start'}:{})},{height:b+'px',...(g?{alignContent:'start'}:{})}],480).effect.target.setAttribute('data-mv','o');
for(const[e,x,y]of D)e.animate([{translate:`${x}px ${y}px`},{translate:'0 0'}],{duration:480,easing:SPR});
for(const[e,c,h]of TX){e.animate([{color:'transparent'},{color:c}],{duration:460,easing:'ease'});if(h)mvA(e,[{height:h[0]+'px'},{height:h[1]+'px'}],460)}
let n=0;for(const[e,k]of A){if(k==='col'){if(n++<14)grow(e)}else if(k==='in')e.animate([{opacity:0},{opacity:1}],{duration:400,easing:'ease'});else e.animate([{opacity:0,scale:k==='row'?.86:.94},{opacity:1,scale:1}],{duration:480,delay:abs.length?110:0,easing:SPR,fill:'backwards'})}
for(const e of C.pop)e.animate([{opacity:0,scale:.7},{opacity:1,scale:1}],{duration:420,easing:SPR});
for(const e of C.hit){const s=e.querySelector('svg');if(s)s.animate([{scale:1},{scale:1.38,offset:.32},{scale:.93,offset:.62},{scale:1}],{duration:520,easing:'ease-out'})}
for(const e of col)fold(e,()=>e.remove());for(const[e]of abs){e.animate([{opacity:1,scale:1},{opacity:0,scale:.92}],{duration:200,easing:'ease',fill:'forwards'});setTimeout(()=>e.remove(),195)}}
/* 사진은 처음 열릴 때 서서히 나타남 */
const IMS=new Set();document.addEventListener('load',e=>{const i=e.target;if(i.tagName!=='IMG'||RM.matches||i.closest('.hero,.fj,.bpf,.login'))return;const k=i.src.split('?')[0];if(IMS.has(k)||k.startsWith('data:'))return;IMS.add(k);i.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease'})},true);
/* 전체 화면 메뉴가 덮고 있는지, 화면이 넘어가는 중인지. 그동안 배경 그림은 쉼 */
const cov=()=>HD.classList.contains('fo')&&/^m(:|$)/.test(FL.dataset.k||''),busy=()=>!!document.documentElement.dataset.vt||cov();
function trans(fn,k){const h=document.documentElement;if(RM.matches||document.hidden||cov())return fn();const g=()=>{Q++;try{fn()}finally{Q--}};/* 홈 화면에 추가한 아이폰, 아이패드 앱은 전환용 화면 사진이 상태 표시줄 높이만큼 어긋나므로 쓰지 않음 */if(!document.startViewTransition||iosD&&hsA()){g();$('#v').animate([{opacity:0},{opacity:1}],{duration:340,easing:'ease'});return}h.dataset.vt=k;const t=VT=document.startViewTransition(g);t.ready.catch(()=>{});t.updateCallbackDone.catch(e=>console.error(e));t.finished.catch(()=>{}).then(()=>{if(VT===t)delete h.dataset.vt})}
const page=(k='page',y=0)=>trans(()=>{PG=1;try{render()}finally{PG=0}scrollTo(0,y);rise()},k);
/* 스크롤 효과: 화면마다 "어디까지 내려봤는지"(m)를 기억하고 거기에 맞춰 움직임. 그래서 다시 올리거나 새로 그려도 반복되지 않음 */
const SEEN={},topOf=e=>{let t=0;for(;e;e=e.offsetParent)t+=e.offsetTop;return t};let RV=[],RR=null,rf=0;
/* 나타나는 움직임은 한 번 시작하면 기기의 그래픽 쪽에서 끝까지 진행함. 스크롤하는 동안 스크립트가 매번 계산하지 않아 끊기지 않음 */
const MV={tile:[.3,90,.94,700],up:[0,46,1,600],pic:[0,80,.96,650],word:[.14,0,1,500]};
const done=e=>{e.style.opacity=e.style.translate=e.style.scale=''};
const hide=o=>{const[a,y,c]=MV[o.k],q=o.e.style;q.opacity=a;if(y)q.translate=`0 ${y}px`;if(c<1)q.scale=c};
function apply(){const m=RR.m,L=[];RV=RV.filter(o=>o.a>m||(L.push(o),false));if(!L.length)return;L.forEach(o=>done(o.e));const O=L.map(o=>getComputedStyle(o.e).opacity);L.forEach((o,i)=>{const[a,y,c,t]=MV[o.k],f={opacity:a},z={opacity:O[i]};if(y){f.translate=`0 ${y}px`;z.translate='0 0'}if(c<1){f.scale=c;z.scale=1}o.e.animate([f,z],{duration:t,delay:o.d,easing:'cubic-bezier(.22,.8,.3,1)',fill:'backwards'})})}
function rise(){if(PG)return;const v=$('#v'),H=innerHeight,h=v.offsetHeight;RV.forEach(o=>done(o.e));RV=[];const R=RR=SEEN[PK]||(SEEN[PK]={b:scrollY+H-80,m:scrollY+H,h});if(h>R.h)R.m+=h-R.h;R.h=h;if(RM.matches||S.admin||!S.r)return;
const end=document.documentElement.scrollHeight-6,add=(e,k,t,a,d=0)=>{a=Math.min(a,end-40);if(R.b>t||R.m>=a)return;RV.push({e,k,a,d})};
$$('#v .tile,#v .hd,#v .sh,#v .c,#v .nt,#v .po,#v .al>button,#v .tl li,#v .tk,#v .pl,#v .evc,#v .two .li,#v .sg,#v .mb,#v .ps').forEach(e=>{if(e.parentNode.closest('.tile,.c'))return;const t=topOf(e),k=e.matches('.tile')?'tile':e.matches('.al>button,.c')?'pic':'up';add(e,k,t,t+(k==='up'?24:50))});
$$('#v .say').forEach(b=>{const L=[...b.querySelectorAll('i')],t=topOf(b);L.forEach((e,i)=>add(e,'word',t,t+H*.2,Math.min(i*45,900)))});RV.forEach(hide);apply();move()}
/* 빠르게 넘기면 속도만큼 미리 시작해서 화면에 들어올 때는 이미 보이게 함 */
let ly=0,lm=0,sv=0;const fast=()=>sv>.7&&performance.now()-lm<120;
function move(){if(!rf){rf=1;requestAnimationFrame(frame)}}
function frame(){const R=RR,n=performance.now(),y=scrollY,g=n-lm;sv=g<120?Math.abs(y-ly)/Math.max(g,8):0;const up=y<ly;ly=y;lm=n;rf=0;if(!R)return;R.m=Math.max(R.m,y+innerHeight+(up?0:Math.min(sv*350,innerHeight*1.5)));const hr=$('#v .hero');S.hero=hr?+(y<hr.offsetHeight):1;if(hr&&!S.hero&&!S.hs){S.hs=1;hr.classList.add('seen')}if(RV.length)apply()}
addEventListener('scroll',move,{passive:true});addEventListener('resize',()=>rise());let rsT=0;new ResizeObserver(()=>{if(!RR||$('#v').offsetHeight===RR.h)return;const w=mvT-performance.now();clearTimeout(rsT);if(w>0)rsT=setTimeout(()=>rise(),w+20);else rise()}).observe($('#v'));
$('#v').addEventListener('focusin',e=>{if(RR){RR.m=Math.max(RR.m,topOf(e.target)+e.target.offsetHeight+260);move()}});
/* 첫 등장: 도중에 다시 그려져도 이어서 움직임 */
function intro(){const t=performance.now()-T0;if(RM.matches||t>1900)return;const A=(q,n,dl,du)=>$$(q).forEach((x,i)=>{const a=x.animate(n,{duration:du,delay:dl+i*90,easing:OUT,fill:'backwards'});a.currentTime=t});
A('#v .hero .w>*',UP(26),80,1000);A('#v .fj img',[{opacity:0,translate:'0 70px'},{opacity:1,translate:'0 0'}],160,1500);A('#v .fj i',[{opacity:0,translate:'-50% 45%'},{opacity:1,translate:'-50% -50%'}],420,2000);A('#v .login>*',UP(22),40,1000)}
const barL=()=>$$('#v .op i,#v .pg i').map((x,i)=>{const b=x.closest('[data-v]');return[b?b.dataset.a+b.dataset.v:'p'+i,x]});
/* 그리기: 입력 중에는 미루고, 쓰던 글은 보존 */
/* 같은 메뉴 안의 다른 화면: 글 보기, 앨범 보기 */
const subV=()=>{const r=route();return r==='board'&&posts().some(p=>p.id===S.po)?':'+S.po:r==='gallery'&&albs().some(a=>a.id===S.al)?':'+S.al:(r==='events'?d.events:r==='pledge'?d.pledges:[]).some(x=>x.id===subI())?':'+subI():''};
/* 지나온 화면은 지우지 않고 보관했다가, 뒤로 가면 그대로 다시 꺼냄(사진을 다시 불러오지 않고 아이폰이 보여주는 이전 화면과 똑같음). 로그인 화면과 관리자 화면은 보관하지 않음 */
const KV=new Map();let CI=-1;
const keep=v=>{if(CI<0||!S.r||/^(login|setpw)|!/.test(PK))return;v.querySelectorAll('input[type=password]').forEach(x=>x.value='');KV.delete(CI);KV.set(CI,{k:PK,n:[...v.childNodes]});if(KV.size>8)KV.delete(KV.keys().next().value)};
function render(){{const q=route(),x=subI()||null;if(q==='board'){if(S.po!==x)S.cr='';S.po=x}else if(q==='gallery')S.al=x}S.admin=un()&&route()==='admin';document.body.classList.toggle('adm',S.admin);const a=document.activeElement,v=$('#v');if(a&&v.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox'){S.dirty=true;return}S.dirty=false;
const np=S.r&&S.r.me.pw===false,ky=np?'setpw':S.r?route()+(S.admin?'!':'')+subV():'login'+((S.st||{}).state||'');if(PK&&ky!==PK&&!still())return page(S.admin?'adm':'page');
const k=a&&v.contains(a)&&a.dataset?[a.dataset.a,a.dataset.v]:null;chrome();const same=ky===PK&&!PG,B=ky===PK?new Map(barL().map(([k,x])=>[k,x.style.width])):0;if(ky!==PK){if(PK)keep(v);PK=ky;T0=PG>1?-1e6:performance.now()}{const h=V[np?'setpw':S.r?route():'login']();const o=!same&&KV.get(HI);if(same)morph(v,h);else if(o&&o.k===ky){v.replaceChildren(...o.n);Q++;try{morph(v,h)}finally{Q--}}else{v.innerHTML=h;hS(v)}KV.delete(HI);CI=HI}
FX();for(const id in S.draft){const e=document.getElementById(id);if(e)e.value=S.draft[id]}filt();const on=$('.as nav .on');if(on)on.parentNode.scrollLeft=on.offsetLeft-110;
if(k&&k[0]&&!v.contains(document.activeElement)){const e=$$('#v [data-a]').find(x=>x.dataset.a===k[0]&&x.dataset.v===k[1]);if(e)e.focus({preventScroll:true})}
if(B&&!RM.matches)barL().forEach(([k,x])=>{const o=B.get(k)||'0%',w=x.style.width;if(o!==w)x.animate([{width:o},{width:w}],{duration:900,easing:OUT})});HB.mount();PF.all();hmF();TW.mount();rise();intro()}
let rq=0;const later=()=>{clearTimeout(rq);rq=setTimeout(render,30)};
const filt=()=>{const i=$('#flt');if(!i)return;const q=i.value.trim().toLowerCase();$$('#v [data-q]').forEach(x=>x.hidden=!x.dataset.q.includes(q))};
$('#v').addEventListener('click',e=>{const m=e.target.closest('details.cd>summary');if(!m)return;e.preventDefault();const d=m.parentNode,shut=x=>{const f=x.querySelector('form');f?fold(f,()=>{x.open=false}):x.open=false};if(d.open)return shut(d);$$('#v details.cd[open]').forEach(shut);d.open=true;const f=d.querySelector('form');if(f)grow(f)});
$('#v').addEventListener('input',e=>{if(e.target.id==='flt')filt();if(e.target.id&&!/^(lc|fc|p[ow]\d?)$/.test(e.target.id))S.draft[e.target.id]=e.target.value});
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.dirty)render()},350));
/* 비밀번호 정하기와 바꾸기 */
const pwf=(no,ch)=>`<form data-f="pw"><input type="hidden" name="username" autocomplete="username" value="${esc(no)}">${ch?'<label for="po">현재 비밀번호</label><input id="po" type="password" autocomplete="current-password" autocapitalize="none" maxlength="64" required>':''}<label for="pw1">새 비밀번호</label><input id="pw1" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" minlength="8" maxlength="64" required><label for="pw2">새 비밀번호 확인</label><input id="pw2" type="password" autocomplete="new-password" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="64" required><label class="tk eye"><input type="checkbox" data-a="eye"><span>비밀번호 보기</span></label><p class="m" style="margin-top:4px">영문과 숫자를 포함하여 8자 이상으로 입력해주십시오. 다른 사이트에서 사용하는 비밀번호는 사용하지 마십시오.</p><button class="b p" style="margin-top:16px;width:100%">${ch?'변경하기':'설정하고 시작하기'}</button></form>`;
V.setpw=()=>`<div class="w"><div class="login"><h1>비밀번호 설정</h1><p>${esc(me().name)} 학생, ようこそ! 앞으로 사용할 비밀번호를 설정해주십시오. 다음부터는 학번 <b>${esc(me().no)}</b>과 이 비밀번호로 로그인하며, 처음 받은 코드는 사용할 수 없습니다.</p>${pwf(me().no)}<p style="margin-top:14px"><button class="lnk" data-a="out">로그아웃</button></p></div></div>`;
/* 위쪽 메뉴: 마우스를 올리면 펼쳐지고, 휴대폰에서는 전체 화면으로 열림 */
const HD=$('header'),FL=$('#fly');let ft0;
/* 메뉴마다 [제목, 바로가기들] 묶음. 비어 있으면 세부 메뉴 없이 바로 열림. 공지는 중요 공지만 */
const FM={notice:()=>[['중요 공지',srtN().filter(n=>n.pinned).slice(0,3).map(n=>`<a href="#notice" data-n="${esc(n.id)}">${esc(n.title)}</a>`)]],
events:()=>{const U=upE();return[['행사 바로가기',[...U,...sortE().filter(e=>!U.includes(e)).reverse()].slice(0,8).map(e=>`<a href="${evH(e.id)}">${esc(e.name)}</a>`)]]},
board:()=>[['게시판 분류',cats().map(c=>`<a href="#board" data-a="bc:${esc(c)}">${esc(c)}</a>`)]],
gallery:()=>[['앨범 바로가기',albs().slice(0,8).map(a=>`<a href="#gallery" data-a="alb:${esc(a.id)}">${esc(a.name)}</a>`)]],
pledge:()=>[['공약 바로가기',[...d.pledges].sort(byO).slice(0,8).map(p=>`<a href="#pledge/${esc(p.id)}">${esc(p.title)}</a>`)]]};
const subs=k=>{const f=FM[k]&&FM[k]().filter(g=>g[1].length);return f&&f.length?f:null};
const flyH=(k,t,f)=>`<div class="l"><a class="all1" href="#${k}"${k==='gallery'?' data-a="alb:"':k==='board'?' data-a="bc:전체"':''}>${t} 전체 보기</a></div>${f.map(([h,L])=>`<div class="s"><p>${h}</p>${L.join('')}</div>`).join('')}`;
const CM=matchMedia('(max-width:833px),(pointer:coarse)');const shut2=()=>requestAnimationFrame(()=>requestAnimationFrame(flyC));
const flyC=()=>{clearTimeout(ft0);HD.classList.remove('fo','sub');if(!CM.matches)FL.style.height=0;FL.dataset.k='';const h=$('#ham');if(h)h.setAttribute('aria-expanded','false');document.documentElement.style.overflow=''};
const flyO=(k,h,px)=>{HD.classList.add('fo');if(FL.dataset.k!==k){FL.dataset.k=k;FL.innerHTML=`<div class="fg">${h}</div>`}FL.style.height=px||FL.firstChild.offsetHeight+'px'};
HD.addEventListener('pointerover',e=>{const a=e.target.closest('#tabs a');if(!a||e.pointerType!=='mouse')return;clearTimeout(ft0);const k=a.hash.slice(1);ft0=setTimeout(()=>{const f=subs(k);if(!f)return flyC();flyO(k,flyH(k,a.textContent,f))},HD.classList.contains('fo')?60:140)});
HD.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&FL.dataset.k!=='m')flyC()});
/* 휴대폰과 아이패드: 전체 화면 메뉴. 항목을 누르면 세부 메뉴로 넘어감 */
const flyM=(k,w)=>{const o=h=>{flyO(k?'m:'+k:'m',h,`calc(100dvh - ${HD.offsetHeight}px)`);HD.classList.toggle('sub',!!k);FL.scrollTop=0;FL.firstChild.className='fg mm '+(w||'');FL.style.overflow='auto';document.documentElement.style.overflow='hidden';$('#ham').setAttribute('aria-expanded','true')};
if(!k)return o(`<div class="l">${[...navs(),['me','내 정보'],...(isA()?[['admin','관리자']]:[])].map(n=>subs(n[0])?`<button data-sub="${n[0]}">${n[1]}</button>`:`<a href="#${n[0]}">${n[1]}</a>`).join('')}</div>`);
o(flyH(k,(navs().find(n=>n[0]===k)||[])[1]||'',subs(k)||[]))};
HD.addEventListener('click',e=>{const b=e.target.closest('[data-sub]');if(e.target.closest('#ham'))HD.classList.contains('fo')?flyC():flyM('','');else if(e.target.closest('#bk'))flyM('','bw');else if(b)flyM(b.dataset.sub,'fw');else{const a=e.target.closest('a');if(!a)return;if(!cov())flyC();else if(a.hash&&a.hash!==location.hash){if(e.metaKey||e.ctrlKey)return;e.preventDefault();nav(a.hash)}else shut2()}});
addEventListener('keydown',e=>{if(e.key==='Escape')flyC()});CM.addEventListener('change',()=>{flyC();FL.style.height=0});
/* 방문 기록: 화면마다 번호를 붙여서, 뒤로 갈 때 보던 위치로 돌아감. 밀어서 넘기는 효과는 기기가 이미 보여주므로 여기서는 바로 바꿈 */
const NH=(()=>{try{const x=JSON.parse(sessionStorage.getItem('nav'));if(Array.isArray(x.h)&&Array.isArray(x.y))return x}catch{}return{h:[],y:[]}})(),nSv=()=>{try{sessionStorage.setItem('nav',JSON.stringify(NH))}catch{}};
let HI=history.state&&Number.isInteger(history.state.i)?history.state.i:NH.h.length,LH=location.hash,UPA=0;NH.h[HI]=LH;history.replaceState({...history.state,i:HI},'');nSv();
const nAdd=()=>{NH.y[HI]=scrollY;HI++;NH.h.length=NH.y.length=HI;NH.h[HI]=location.hash;for(const k of[...KV.keys()])if(k>=HI)KV.delete(k);nSv()},goUp=(h,a=1)=>{if(NH.h[HI-1]===h){UPA=a;history.back()}else location.hash=h};
/* 메뉴나 창이 열린 채로 이동하면 아이폰이 그 모습을 이전 화면으로 저장해서 밀 때 메뉴가 보임. 그래서 먼저 닫고 화면에 그려진 다음 이동함 */
let GO='';const nav=h=>{h='#'+h.replace(/^#/,'');if(GO){GO=h;return}if(document.hidden||!cov()&&!dl.open){location.hash=h;return}GO=h;const c=document.documentElement.classList;c.add('cut');flyC();if(dl.open)dl.close();const f=()=>{const g=GO;GO='';if(g)location.hash=g;setTimeout(()=>c.remove('cut'),60)};requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(f,20)))};
const leaveUi=()=>{delete S.draft.flt;if(document.activeElement)document.activeElement.blur();if(dl.open)dl.close()};
const jump=y=>{if(VT&&document.documentElement.dataset.vt)VT.skipTransition();flyC();PG=2;try{render()}finally{PG=0}let n=0;const f=()=>{scrollTo(0,y);if(Math.abs(scrollY-y)>2&&n++<20&&!tch)requestAnimationFrame(f)};let tch=0;addEventListener('touchstart',()=>tch=1,{once:true,passive:true});f();rise()};
addEventListener('popstate',()=>{const st=history.state;if(!st||!Number.isInteger(st.i)||st.i===HI)return;const a=UPA,h=location.hash;UPA=0;if(!(NH.h[HI]===h&&lb.open))NH.y[HI]=scrollY;HI=st.i;nSv();if(lb.open)lb.close();if(h===LH)return;LH=h;NH.h[HI]=h;for(const k of['#ask','#ul'])if($(k).open)$(k).close();leaveUi();const y=NH.y[HI]||0;if(a)page('back',y);else jump(y)});
addEventListener('pagehide',()=>{NH.y[HI]=scrollY;nSv();history.scrollRestoration='auto'});addEventListener('pageshow',()=>{history.scrollRestoration='manual'});
document.addEventListener('click',e=>{const a=e.target.closest('a.bkl');if(a&&!e.metaKey&&!e.ctrlKey){e.preventDefault();goUp(a.hash)}});
/* 분류를 고르지 않고 게시판으로 들어가면 전체를 보여줌 */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#board"]');if(a&&!/^bc:/.test(a.dataset.a||'')&&S.bc!=='전체'){S.bc='전체';if(location.hash==='#board')render()}},true);
addEventListener('hashchange',()=>{const h=location.hash;if(h===LH)return;const o=LH.slice(1).split('/'),n=h.slice(1).split('/'),two=/^(events|pledge|board|gallery)$/.test(n[0])&&o[0]===n[0]&&!!o[1]!==!!n[1];nAdd();LH=h;history.replaceState({i:HI},'');leaveUi();if(two)page(n[1]?'fwd':'back');else page(S.admin&&route()==='admin'?'adm':'page')});

/* 창과 입력 폼 */
const dl=$('#dl');let dT=0;function open(h,full){const D=$('#di'),was=dl.open,tt=x=>(/<h3[^>]*>(.*?)<\/h3>/.exec(x)||[])[1];if(was&&tt(h)&&D.dataset.t===tt(h))morph(D,h);else{const a=dl.offsetHeight;D.innerHTML=h;dl.classList.toggle('full',!!full);dT=performance.now();if(!was)dl.showModal();else if(!RM.matches){const b=dl.offsetHeight;if(!full&&Math.abs(a-b)>2)mvA(dl,[{height:a+'px'},{height:b+'px'}],460);D.animate([{opacity:0},{opacity:1}],{duration:340,easing:'ease'})}}D.dataset.t=tt(h)||'';D.scrollTop=0}
/* 창 안에서 숨기고 보이는 칸은 접고 펼침 */
new MutationObserver(L=>{if(performance.now()-dT<500||RM.matches||!dl.open)return;for(const{target:e,oldValue:o}of L){if(e.dataset.q||(o!==null)===e.hidden)continue;if(!e.hidden)grow(e);else{e.setAttribute('data-mv','');fold(e,()=>e.removeAttribute('data-mv'))}}}).observe($('#di'),{subtree:true,attributes:true,attributeFilter:['hidden'],attributeOldValue:true});
dl.addEventListener('click',e=>{if(e.target.closest('[data-x]'))dl.close()});
const FT={text:(k,v)=>`<input id="${k}" value="${esc(v)}">`,area:(k,v)=>`<textarea id="${k}">${esc(v)}</textarea>`,tall:(k,v)=>`<textarea id="${k}" style="min-height:240px">${esc(v)}</textarea>`,date:(k,v)=>`<input type="date" id="${k}" value="${esc(v)}">`,dt:(k,v)=>`<input type="datetime-local" id="${k}" value="${esc(v)}">`,check:(k,v)=>`<input type="checkbox" id="${k}" ${v?'checked':''}>`,
sel:(k,v,o)=>`<select id="${k}">${o.map(([a,b])=>`<option value="${esc(a)}" ${String(v)===String(a)?'selected':''}>${esc(b)}</option>`).join('')}</select>`,
pick:(k,v,o)=>`<div class="pk" data-k="${o}">${FT.sel(k,v,pkO(o))}<div class="row"><button type="button" class="lnk" data-a="pkn">+ 새로 추가</button><button type="button" class="lnk" data-a="pkn:1">선택한 ${G[o][1]} 수정</button></div><div class="pkf" hidden></div></div>`,
color:(k,v)=>`<div class="row cl">${CO.map(([c,l])=>`<button type="button" style="background:${RED[c]||c}" data-a="clr:${k}:${c}" aria-label="${l}" title="${l}"></button>`).join('')}<input type="color" id="${k}" value="${/^#[0-9a-f]{6}$/i.test(v)?v:'#d7263d'}" aria-label="색 직접 선택"></div>`,
file:(k,v,o)=>`<input type="file" id="${k}" accept="${o||'image/*'}">`,files:(k,v,o)=>`<input type="file" id="${k}" accept="${o||'image/*'}" multiple>`};
/* [키, 이름, 종류, 도움말, 옵션, 필수] */
function form(title,F,init,save,rm,btn='저장',dir='doc'){open(`<h3 style="font-size:24px">${esc(title)}</h3><form id="ff">${F.map(([k,l,t,h,o])=>`<label for="f_${k}">${esc(l)}${h?` <small>${esc(h)}</small>`:''}</label>${FT[t]('f_'+k,init[k]??'',o)}`).join('')}<div class="row" style="margin-top:26px"><button class="b p" id="fs">${btn}</button><button type="button" class="b" data-x>취소</button><span class="sp"></span>${rm?'<button type="button" class="lnk" id="fd">삭제</button>':''}</div></form>`);
const go=$('#fs');$('#ff').onsubmit=async e=>{e.preventDefault();const o={};go.disabled=true;go.textContent='저장하는 중';
try{const pk=$('.pkf:not([hidden]) .p');if(pk&&$('#pk_n').value.trim())await A.pks(pk);for(const[k,l,t,,,rq]of F){const el=$('#f_'+k);if(t==='check')o[k]=el.checked;else if(t==='file')o[k]=el.files[0]||null;else if(t==='files')o[k]=[...el.files];else o[k]=el.value.trim();if(rq&&!(t==='files'?o[k].length:o[k]))say(`${l}을(를) 입력해주십시오`)}
for(const[k,,t]of F)if(t==='file'){if(o[k])o[k]=await up(o[k],typeof dir==='function'?await dir(o):dir);else if(init[k])o[k]=init[k];else delete o[k]}
await save(o,m=>go.textContent=m);if(!S.keep)dl.close();S.keep=0;toast(btn==='보내기'?'보냈습니다':'저장했습니다')}catch(x){console.error(x);go.disabled=false;go.textContent=btn;toast(errMsg(x))}};
if(rm)$('#fd').onclick=async()=>{if(!await sure(rm.m))return;try{await rm();dl.close();toast('삭제했습니다')}catch(x){toast(errMsg(x))}}}
const img=async f=>{try{return await createImageBitmap(f)}catch{const i=new Image();i.src=URL.createObjectURL(f);try{await i.decode();return i}catch{say('이 사진은 열 수 없습니다. 다른 사진으로 해주십시오')}}};
const jpg=async(b,max,q)=>{const w=b.naturalWidth||b.width,h=b.naturalHeight||b.height,s=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,w*s);c.height=Math.max(1,h*s);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);return new Promise((r,j)=>c.toBlob(z=>z?r(z):j({say:'사진을 줄이지 못했습니다'}),'image/jpeg',q))};
/* 큰 사진(1600px)과 작은 사진(480px)을 함께 저장해서 데이터를 아낌. 다시 그리므로 찍은 위치 정보도 지워짐 */
async function up(f,dir='doc',mx=1600){if(!f.type.startsWith('image/')&&!/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name))say('사진 파일만 올릴 수 있습니다');if(dir==='doc'&&!await rpc('is_admin'))await unlock();const b=await img(f),n=dir.startsWith('anon/')?dir:dir+'/'+nid(),r={id:n+'.jpg',t:n+'-s.jpg',kind:'image'};
for(const[p,m,q]of[[r.id,mx,.8],[r.t,480,.72]]){const{error}=await sb.storage.from('photos').upload(p,await jpg(b,m,q),{contentType:'image/jpeg',cacheControl:'31536000'});if(error)throw error}return r}
/* 영상: 기기 안에서 다시 녹화하여 30초, 약 5MB 로 줄인 뒤 올림. 원본은 보내지 않으며, 다시 만들므로 찍은 위치 정보도 지워짐 */
const isVid=f=>f.type.startsWith('video/')||/\.(mp4|mov|m4v|webm|3gp)$/i.test(f.name||''),VS=30,wt=ms=>new Promise(r=>setTimeout(r,ms));
let AC=null;document.addEventListener('submit',()=>{const f=$('#f_fs');if(!f||![...f.files].some(isVid))return;try{if(!AC||AC.state==='closed')AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch{AC=null}},true);
async function shrink(f,p){const MR=window.MediaRecorder,mt=MR&&['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.4D401F,mp4a.40.2','video/mp4'].find(t=>MR.isTypeSupported(t)),c=document.createElement('canvas');
if(!mt||!c.captureStream)say('이 브라우저에서는 영상을 올릴 수 없습니다. 브라우저를 최신 버전으로 업데이트해주십시오');if(f.size>7e8)say('영상이 너무 큽니다. 30초 정도로 자른 뒤 올려주십시오');
const v=document.createElement('video'),u=URL.createObjectURL(f);let au=null,st=null,rec=null,tm=0,lock=null;v.muted=true;v.playsInline=true;v.preload='auto';v.style.cssText='position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';
try{p('영상 여는 중');const ok=new Promise((r,j)=>{v.onloadeddata=r;v.onerror=j});v.src=u;$('#dl').append(v);v.load();try{await Promise.race([ok,wt(20000).then(()=>{throw 0})])}catch{say('이 영상은 열 수 없습니다. 다른 영상을 선택해주십시오')}
if(!v.videoWidth)say('이 영상은 열 수 없습니다. 다른 영상을 선택해주십시오');const k=Math.min(1,960/Math.max(v.videoWidth,v.videoHeight)),ev=n=>Math.max(2,Math.round(n*k/2)*2);c.width=ev(v.videoWidth);c.height=ev(v.videoHeight);const g=c.getContext('2d',{alpha:false}),dr=()=>g.drawImage(v,0,0,c.width,c.height);dr();
if(AC)try{au=await AC.decodeAudioData(await f.arrayBuffer())}catch{au=null}
st=c.captureStream(30);let sn=null;if(au){const o=AC.createMediaStreamDestination();sn=AC.createBufferSource();sn.buffer=au;sn.connect(o);o.stream.getAudioTracks().forEach(t=>st.addTrack(t))}
const len=Math.min(VS,isFinite(v.duration)&&v.duration?v.duration:VS),out=[];let pic=null,err=null;rec=new MR(st,{mimeType:mt,videoBitsPerSecond:1100000,audioBitsPerSecond:96000});rec.ondataavailable=e=>{if(e.data.size)out.push(e.data)};rec.onerror=()=>err='영상을 줄이지 못했습니다. 다시 시도해주십시오';const end=new Promise(r=>rec.onstop=r);
try{lock=await navigator.wakeLock.request('screen')}catch{}
await v.play();rec.start(1000);if(sn)sn.start(0,Math.min(v.currentTime,au.duration));
await new Promise(res=>{let t0=-1,at=performance.now();tm=setInterval(()=>{const t=v.currentTime,now=performance.now();dr();if(!pic&&t>=Math.min(1,len/3))pic=new Promise(q=>c.toBlob(q,'image/jpeg',.85));p(`영상 줄이는 중 ${Math.min(99,Math.round(t/len*100))}%`);
if(t!==t0){t0=t;at=now}if(!$('#dl').open)err='올리기를 취소했습니다';else if(document.hidden)err='화면을 벗어나서 중단했습니다. 올리는 동안 이 화면을 열어두십시오';else if(now-at>12000)err='영상을 줄이지 못했습니다. 다시 시도해주십시오';if(err||v.ended||t>=len){clearInterval(tm);res()}},33)});
if(rec.state!=='inactive'){rec.stop();await Promise.race([end,wt(8000)])}if(err)say(err);const b=new Blob(out,{type:'video/mp4'});if(b.size<2000)say('영상을 줄이지 못했습니다. 다시 시도해주십시오');if(b.size>1e7)say('영상의 용량이 너무 큽니다. 더 짧게 자른 뒤 올려주십시오');
return{b,pic:await(pic||new Promise(q=>c.toBlob(q,'image/jpeg',.85))),mute:!au}}
finally{clearInterval(tm);try{if(rec&&rec.state!=='inactive')rec.stop()}catch{}if(st)st.getTracks().forEach(t=>t.stop());v.pause();v.removeAttribute('src');v.load();v.remove();URL.revokeObjectURL(u);if(lock)lock.release().catch(()=>{})}}
async function upV(f,dir,p){if(dir==='doc'&&!await rpc('is_admin'))await unlock();const z=await shrink(f,p);p('영상 올리는 중');const r=await up(z.pic,dir),vid=r.id.replace(/\.jpg$/,'.mp4');
const{error}=await sb.storage.from('videos').upload(vid,z.b,{contentType:'video/mp4',cacheControl:'31536000'});if(error){await rmFiles([r.id,r.t]);throw error}return{file:r,vid,mute:z.mute}}
/* 사진과 영상을 차례대로 올림. add(파일 정보) 가 실패하면 올린 파일을 다시 지움 */
async function sendAll(L,dir,p,add){let n=0,mu=0;try{for(const f of L){n++;const q=L.length>1?` (${n}/${L.length})`:'';let x;if(isVid(f))x=await upV(f,dir,m=>p(m+q));else{p('올리는 중'+q);x={file:await up(f,dir)}}mu+=x.mute?1:0;try{await add(x)}catch(e){await rmFiles(paths(x));throw e}}}finally{await pull()}if(mu)setTimeout(()=>toast('영상을 소리 없이 저장했습니다'),1800)}
const ln=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean),sp2=l=>{const i=l.indexOf('|');return i<0?[l,'']:[l.slice(0,i).trim(),l.slice(i+1).trim()]};
const CO=[['#d7263d','진홍'],['#1d3557','남색'],['#e9a8b1','벚꽃'],['#1f7a4d','소나무'],['#6b4c9a','보라'],['#b5651d','단풍'],['#2f6f8f','바다'],['#4a4a4f','먹색']];
const pkO=k=>k==='event'?[['','없음'],...sortE().map(e=>[e.id,e.name])]:d.albums.map(a=>[a.id,a.name]);
const grps=()=>(site().groups||[]).map(g=>({n:g.n,ids:(g.ids||[]).filter(i=>mem(i))}));
const G={notice:['notices','공지'],poll:['polls','투표'],event:['events','행사'],sport:['sports','종목'],song:['songs','응원가'],album:['albums','앨범'],pledge:['pledges','공약'],answer:['answers','자주 묻는 질문'],duty:['duty','체크리스트'],media:['media','사진 · 영상']};
const ED={
media:x=>[[['cap','설명','text'],['date','찍은 날짜','date','사진 순서를 정할 때 사용합니다. 비워두면 올린 날짜를 사용합니다'],['albumId','앨범','pick','','album']],x,o=>o],
notice:x=>[[['title','제목','text','','',1],['cat','분류','text','예: 체육대회, 문화제'],['body','내용','tall','','',1],['ack','필수 확인 공지로 등록','check','학생이 반드시 확인 버튼을 눌러야 합니다'],['pinned','중요 공지로 맨 위에 두기','check']],{...x,ack:!x.noack},({ack,...o})=>({...o,noack:!ack,...(x.id?{}:{by:me().id})})],
poll:x=>[[['q','질문','text','','',1],['op','선택지','area','한 줄에 하나씩','',1],['tg','투표 대상','sel','',[['','우리 과 전체'],['1','1학년만'],['2','2학년만'],['3','3학년만'],['1,2','1·2학년'],['2,3','2·3학년'],['1,3','1·3학년'],...CL.map(c=>['c'+c,cnm(c)+'만']),['c103,203,303','3반 전체'],['c104,204,304','4반 전체'],...grps().map((g,i)=>['g'+i,g.n]),['only','학생 직접 고르기']]],['who','직접 고를 학생','area','위에서 "학생 직접 고르기"를 골랐을 때만. 한 줄에 학번 하나씩'],['img','후보 사진','file','선택'],['closesAt','마감 시간','dt'],['eventId','관련 행사 · 일정','pick','','event'],['show','결과 공개','sel','',[['end','마감된 뒤에 (안 한 학생 이름을 볼 수 있음)'],['','투표한 학생에게 바로'],['always','누구나 항상']]],['named','누가 골랐는지 과대단이 보기','check','사이즈 조사처럼 이름이 필요할 때만. 투표가 시작되면 켤 수 없습니다'],['closed','지금 마감하기','check']],{show:x.id?'':'end',...x,op:(x.options||[]).join('\n'),tg:x.only?(i=>i<0?'only':'g'+i)(grps().findIndex(g=>g.ids.length&&[...g.ids].sort().join()===[...x.only].sort().join())):x.cls?'c'+x.cls.join():(x.grades||[]).join(),who:(x.only||[]).map(i=>(mem(i)||{}).no).filter(Boolean).join('\n')},({op,tg,who,...o})=>{o.only=o.grades=o.cls=null;if(/^g\d/.test(tg)){o.only=grps()[+tg.slice(1)].ids;if(!o.only.length)say('이 묶음에 학생이 없습니다')}else if(tg==='only'){o.only=[...new Set(ln(who).map(l=>{const n=l.split(/\s/)[0],m=d.members.find(z=>z.no===n);if(!m)say(`명단에 없는 학번입니다: ${n}`);return m.id}))];if(!o.only.length)say('투표할 학생의 학번을 입력해주십시오')}else if(tg[0]==='c')o.cls=tg.slice(1).split(',');else if(tg)o.grades=tg.split(',').map(Number);const options=[...new Set(ln(op))];if(options.length<2)say('선택지를 2개 이상 입력해주십시오');return{...o,options}}],
event:x=>[[['name','행사 이름','text','','',1],['date','날짜','date','정해지지 않았으면 비워두십시오'],['desc','설명','area'],['sc','진행 일정','area','한 줄에 "시기 | 내용"'],['tk','준비할 일','area','한 줄에 하나씩'],['color','색','color','원하는 색을 직접 선택할 수도 있습니다']],{...x,sc:(x.schedule||[]).map(s=>s.t+' | '+s.label).join('\n'),tk:(x.tasks||[]).map(t=>t.label).join('\n')},({sc,tk,...o})=>({...o,schedule:ln(sc).map(l=>{const[t,label]=sp2(l);return label?{t,label}:{t:'',label:t}}),tasks:ln(tk).map(label=>({label,done:!!((x.tasks||[]).find(z=>z.label===label)||{}).done}))})],
sport:x=>[[['name','종목 이름','text','','',1],['eventId','관련 행사 · 일정','pick','','event'],['note','안내','text'],['sl','자리','area','한 줄에 "구분 | 인원", 예: 1학년 여자 | 3','',1]],{eventId:S.ev,...x,sl:(x.slots||[]).map(s=>s.label+' | '+s.n).join('\n')},({sl,...o})=>({...o,slots:ln(sl).map(l=>{const[label,n]=sp2(l);return{label,n:Math.max(1,parseInt(n)||1)}})})],
song:x=>[[['title','제목','text','','',1],['lyrics','가사','tall','한 줄에 "일본어 | 발음 | 뜻". 가사만 적어도 됩니다'],['memo','메모','text','예: 7초부터 시작'],['url','영상 링크','text','유튜브 주소를 넣으면 여기에서 바로 볼 수 있습니다'],['order','순서','text'],['eventId','관련 행사 · 일정','pick','','event']],{eventId:S.ev,order:d.songs.length+1,...x},o=>({...o,order:parseInt(o.order)||0})],
album:x=>[[['name','앨범 이름','text','예: 2027 체육대회','',1],['date','날짜','date','순서를 정할 때 사용합니다. 비워두면 관련 행사의 날짜를 사용합니다'],['eventId','관련 행사 · 일정','pick','','event']],x,o=>o],
pledge:x=>[[['title','공약','text','','',1],['desc','설명','tall','한 줄에 하나씩. "제목: 내용"으로 입력하면 제목이 굵게 나옵니다'],['status','상태','sel','',[['todo','준비 중'],['doing','진행 중'],['done','완료']]],['sn','상태 이름','text','선택. 원하는 말로 표시합니다. 예: 학교와 협의 중'],['pf','인증 사진 추가','file'],['cl','올린 인증 사진 모두 지우기','check'],['order','순서','text']],{order:d.pledges.length+1,...x},({pf,cl,...o})=>({...o,order:parseInt(o.order)||0,proofs:[...(cl?[]:x.proofs||[]),...(pf?[pf]:[])]})],
duty:x=>[[['name','제목','text','예: 체육대회','',1],['tk','할 일','tall','한 줄에 하나씩','',1],['order','순서','text']],{order:d.duty.length+1,...x,tk:(x.tasks||[]).map(t=>t.label).join('\n')},({tk,...o})=>({...o,order:parseInt(o.order)||0,tasks:ln(tk).map(label=>({label,done:!!((x.tasks||[]).find(z=>z.label===label)||{}).done}))})],
answer:x=>[[['q','질문','text','','',1],['a','답변','area','','',1]],x,o=>o]};
function codes(L){const ok=L.filter(x=>x.code),ex=L.filter(x=>!x.code);$('#pr').innerHTML=ok.map(x=>`<div>${esc(x.no)} ${esc(x.name)}<b>${esc(x.code)}</b>${esc(location.host)}</div>`).join('');
open(`<h3 style="font-size:24px">개인 코드</h3><p style="margin-top:10px">이 창을 닫으면 다시 볼 수 없습니다. 단톡방에 한꺼번에 올리지 말고 한 명씩 전해주십시오. 학생은 로그인 화면 아래쪽의 "개인 코드 등록"에서 이 코드를 입력하고 비밀번호를 설정합니다. 설정한 후에는 이 코드를 사용할 수 없습니다.</p>${ex.length?`<p class="m" style="margin-top:8px">이미 있는 학번이라 건너뜀: ${ex.map(x=>esc(x.no)).join(', ')}</p>`:''}<textarea id="rt" readonly aria-label="개인 코드 목록" style="min-height:240px;margin:16px 0;font-family:ui-monospace,monospace">${ok.map(x=>esc(x.no+'  '+x.name+'  '+x.code)).join('\n')}</textarea><div class="row"><button class="b p" data-a="prt">잘라서 나눠줄 종이 인쇄</button><button class="b" data-a="cp">복사</button><button class="b" data-x>닫기</button></div>`)}
function edit(t,id,pre){const[c,l]=G[t],x=d[c].find(z=>z.id===id)||pre||{},[F,i,fn]=ED[t](x),nt=!id&&psK()&&/^(notice|poll|event|sport|song|album)$/.test(t);form(l+(id?' 수정':' 추가'),nt?[...F,['ntf','휴대폰 알림 보내기','check',t==='poll'?'투표 대상자에게만 전송됩니다':''],['pm','알림 내용','text','비워두면 설정한 문구로 전송됩니다']]:F,nt?{...i,ntf:nk(t).on}:i,async o=>{const n=id||nid(),{ntf,pm,...oo}=nt?o:{...o};await put(c+'/'+n,{...x,...fn(oo),...(nt?{push:!!ntf,...(ntf&&pm?{pm:pm.slice(0,140)}:{})}:{}),at:x.at||Date.now()});if(t==='event')S.ev=n;if(G[t]&&t!=='media')S.ao=({album:'gallery',answer:'faq'}[t]||t)+':'+n;if(t==='song')S.sng=n;later()},id&&Object.assign(()=>del(c+'/'+id),{m:DM[c]}))}
/* 배경 화면: 기본 그림 네 개와 과대단이 등록한 사진 중에서 고름. 여러 개면 들어올 때마다 바뀜 */
const bgO=()=>{const x=site(),b=x.bg,ph=b?b.ph||[]:x.img?[{id:'m0',img:x.img,fx:.5,fy:.45}]:[],ok=[...SCN.map(s=>s[0]),...ph.map(p=>'p:'+p.id)],on=(b?b.on||[]:x.img?['p:m0']:[]).filter(k=>ok.includes(k));return{ph,on,use:on.length?on:SCN.map(s=>s[0])}};
const bgX=new Set();
function bgPick(){const N=SCN.map(s=>s[0]);let u;if(SI>=0&&SI<4)u=[N[SI]];else if(S.r){u=bgO().use.filter(k=>!bgX.has(k));if(!u.length)u=N;try{localStorage.bg=JSON.stringify(u.filter(k=>N.includes(k)))}catch{}}else{try{u=JSON.parse(localStorage.bg).filter(k=>N.includes(k))}catch{}if(!u||!u.length)u=N}
if(!u.includes(BGK))BGK=u[Math.random()*u.length|0];SC=SCN.find(s=>s[0]===BGK)||SCN[0];return BGK.startsWith('p:')?bgO().ph.find(p=>'p:'+p.id===BGK):null}
const pfH=(p,ty=.4)=>`<div class="bpf" data-f="${+p.fx||.5},${+p.fy||.45},${+p.w||0},${+p.h||0},${ty}"><img src="${esc(src(p.img,1))}" alt=""><img src="${esc(src(p.img))}" alt=""></div>`;
/* 사진 맞춤: 중심이 글자에 가리지 않는 위쪽에 오게 하고, 화면과 비율이 많이 다르면 덜 자르고 남는 곳을 같은 사진의 흐린 색으로 채움 */
const PF={fit(e){const[fx,fy,w0,h0,ty]=e.dataset.f.split(',').map(Number),m=e.lastElementChild,b=e.firstElementChild,W=e.clientWidth,H=e.clientHeight,w=w0||m.naturalWidth,h=h0||m.naturalHeight;if(!W||!H||!w||!h)return;let s=Math.max(W/w,H/h);const v=W*H/(w*s*h*s);if(v<.5)s*=Math.max(.6,v/.62);const iw=w*s,ih=h*s,at=(B,I,f,t,z)=>I>=B-1?Math.max(B-I,Math.min(0,B*t-I*f)):z,x=at(W,iw,fx,.5,(W-iw)/2),y=at(H,ih,fy,ty,0),gx=iw<W-1,gy=ih<H-1;
m.style.cssText=`width:${iw.toFixed(1)}px;height:${ih.toFixed(1)}px;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;`+(gx?'-webkit-mask-image:linear-gradient(90deg,#0000,#000 14% 86%,#0000);mask-image:linear-gradient(90deg,#0000,#000 14% 86%,#0000)':gy?'-webkit-mask-image:linear-gradient(#000 72%,#0000);mask-image:linear-gradient(#000 72%,#0000)':'');b.style.display=gx||gy?'':'none'},all(r=document){r.querySelectorAll('.bpf').forEach(PF.fit)}};
addEventListener('resize',()=>PF.all());document.addEventListener('load',e=>{const p=e.target.closest&&e.target.closest('.bpf');if(p)PF.fit(p)},true);
/* 사진이 열리지 않으면 이번 방문에는 다른 배경으로 */
document.addEventListener('error',e=>{const p=e.target.closest&&e.target.closest('.hero .bpf');if(!p||!e.target.getAttribute('src'))return;if(e.target===p.lastElementChild&&BGK.startsWith('p:')&&!bgX.has(BGK)){bgX.add(BGK);render()}else e.target.style.display='none'},true);
/* 사진에서 눈에 띄는 곳 찾기: 윤곽이 또렷하고 색이 주변과 다르며 살색에 가까운 곳의 가운데 */
async function focus(f){const b=await img(f),w=b.naturalWidth||b.width,h=b.naturalHeight||b.height,k=80/Math.max(w,h),W=Math.max(8,w*k|0),H=Math.max(8,h*k|0),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(b,0,0,W,H);
try{if(window.FaceDetector){const F=await new FaceDetector({fastMode:true}).detect(b);if(F.length){let x=0,y=0,a=0;F.forEach(({boundingBox:z})=>{const q=z.width*z.height;x+=(z.x+z.width/2)*q;y+=(z.y+z.height/2)*q;a+=q});return{w,h,fx:+(x/a/w).toFixed(3),fy:+(y/a/h).toFixed(3)}}}}catch{}
const P=g.getImageData(0,0,W,H).data,M=[0,0,0],n=W*H;for(let i=0;i<n*4;i+=4)for(let j=0;j<3;j++)M[j]+=P[i+j]/n;const L=i=>P[i]*.3+P[i+1]*.59+P[i+2]*.11,Z=[];
for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=(y*W+x)*4,[r,q,u]=[P[i],P[i+1],P[i+2]],e=Math.abs(L(i+4)-L(i-4))+Math.abs(L(i+W*4)-L(i-W*4)),d=Math.hypot(r-M[0],q-M[1],u-M[2]),sk=r>95&&q>40&&u>20&&r>q&&q>u&&r-u>18&&r-u<130?1.7:1,cx=x/W-.5,cy=y/H-.47;Z.push([(e+d*.6)*sk*Math.exp(-(cx*cx+cy*cy)*3.2),x/W,y/H])}
Z.sort((a,b)=>b[0]-a[0]);let x=0,y=0,a=0;for(const z of Z.slice(0,Z.length*.16|0)){const q=z[0]*z[0];x+=z[1]*q;y+=z[2]*q;a+=q}return{w,h,fx:+(a?x/a:.5).toFixed(3),fy:+(a?y/a:.45).toFixed(3)}}
const bgS=async(on,ph)=>{await put('site/main',{...site(),img:null,bg:{on,ph}})};let bgZ=0;
const bgDo=async fn=>{if(bgZ)return;bgZ=1;try{await fn()}catch(e){console.error(e);toast(errMsg(e))}finally{bgZ=0;if(dl.open&&$('.bgs'))A.bg()}};
$('#di').addEventListener('change',e=>{if(e.target.id!=='bgn')return;const F=[...e.target.files],l=$('#bgl');if(!F.length)return;bgDo(async()=>{const o=bgO();if(o.ph.length+F.length>12)say('사진은 12장까지 등록할 수 있습니다');let n=0;const ad=[];try{for(const f of F){l.textContent=`사진 맞추는 중 ${++n}/${F.length}`;const im=await up(f,'doc',2200);ad.push({id:nid().slice(0,8),img:im,...await focus(f)})}}finally{if(ad.length){const k=ad.map(p=>'p:'+p.id);await bgS([...o.on,...k],[...o.ph,...ad]);BGK=k[0]}}toast('배경 화면으로 등록했습니다')})});
/* 확인 팝업. 확인을 누르면 true, 취소하거나 닫으면 false */
const ask=(t,m,ok='삭제',c='')=>new Promise(f=>{const k=$('#ask');if(k.open){f(false);return}let y=false;k.innerHTML=`<h3 id="askt">${esc(t)}</h3><p id="askm">${esc(m)}</p><div><button type="button" id="askn">취소</button><button type="button" id="asky" class="${c}">${esc(ok)}</button></div>`;
$('#askn').onclick=()=>k.close();$('#asky').onclick=()=>{y=true;k.close()};k.onclick=e=>{if(e.target===k)k.close()};k.onclose=()=>{k.onclose=null;f(y)};k.tabIndex=-1;k.showModal();k.focus()});
const NB='삭제한 내용은 복구할 수 없습니다.',DM={notices:'삭제한 공지는 복구할 수 없습니다. 확인 기록도 함께 삭제됩니다.',polls:'삭제한 투표는 복구할 수 없습니다. 지금까지의 투표 결과도 함께 삭제됩니다.',events:'삭제한 행사는 복구할 수 없습니다.',sports:'삭제한 종목은 복구할 수 없습니다. 신청 내역도 함께 삭제됩니다.',songs:'삭제한 응원가는 복구할 수 없습니다.',albums:'삭제한 앨범은 복구할 수 없습니다.',pledges:'삭제한 공약은 복구할 수 없습니다.',media:'삭제한 사진이나 영상은 복구할 수 없습니다.'};
const sure=(m=NB)=>ask('정말 삭제하시겠습니까?',m);

const save=(n,t,ty)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:ty+';charset=utf-8'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
const own=p=>paths(p.img).filter(f=>f.startsWith('board/'+p.by+'/')||f.startsWith('anon/'));
/* 익명 글 사진: 회원 번호가 없는 주소에 따로 보관함. apic 은 서버가 준비됐는지, aPic 은 지금 올릴 수 있는지 */
const apic=()=>!!(S.r&&S.r.an&&S.r.an.apic),aPic=()=>apic()&&(may('aimg')||un()),sweep=async()=>{if(un()&&apic())try{const L=await rpc('pic_old');if(L&&L.length)await rmFiles(L)}catch(e){console.error(e)}};
/* 관리자 비밀번호: 은행 앱처럼 숫자 6자리. 맞는지는 서버가 확인함 */
const pinPad=(title,steps,go)=>new Promise((ok,no)=>{const u=$('#ul');let n=0,v=[],c='',busy=false,t;
u.innerHTML=`<div class="in pin"><h3>${title}</h3><p class="m" id="pl"></p><div class="pd" role="status">${'<i></i>'.repeat(6)}</div><p class="er" id="um" role="alert"></p><div class="keys">${[1,2,3,4,5,6,7,8,9,'',0,'x'].map(k=>k===''?'<span></span>':k==='x'?`<button type="button" data-k="x" aria-label="지우기">${ic('l')}</button>`:`<button type="button" data-k="${k}">${k}</button>`).join('')}</div><button type="button" class="lnk" id="ux">취소</button></div>`;
const dr=()=>{u.querySelectorAll('.pd i').forEach((x,i)=>x.classList.toggle('on',i<c.length));$('.pd').setAttribute('aria-label',c.length+'자리 입력됨');$('#pl').textContent=steps[n]},bad=(m,k)=>{$('#um').textContent=m;n=k;v.length=k;const e=$('.pd');e.classList.remove('nudge');void e.offsetWidth;e.classList.add('nudge')},end=(f,x)=>{u.onclose=u.onkeydown=null;clearTimeout(t);if(u.open)u.close();setTimeout(()=>{if(!u.open)u.innerHTML=''},380);f(x)};
const key=async k=>{if(busy)return;if(k==='x')c=c.slice(0,-1);else if(c.length<6){c+=k;if(c.length===1)$('#um').textContent=''}dr();if(c.length<6)return;busy=true;await new Promise(z=>t=setTimeout(z,160));v[n]=c;c='';
if(n<steps.length-1)n++;else if(steps.length>1&&v[n]!==v[n-1])bad('비밀번호가 서로 다릅니다. 다시 입력해주십시오',n-1);else try{$('.keys').classList.add('w');const z=await go(v);if(z.ok)return end(ok);bad(z.msg,z.new?steps.length-2:0)}catch(e){if(!u.open)return;bad(errMsg(e),0)}
if(!u.open)return;$('.keys').classList.remove('w');busy=false;dr()};
u.onclick=e=>{const b=e.target.closest('[data-k]');if(b)key(b.dataset.k)};u.onkeydown=e=>{if(/^[0-9]$/.test(e.key)){e.preventDefault();key(e.key)}else if(e.key==='Backspace'){e.preventDefault();key('x')}};
u.onclose=()=>end(no,{say:'관리자 잠금을 풀어야 할 수 있습니다'});u.showModal();$('#ux').onclick=()=>u.close();dr()});
let ulp=null;const unlock=()=>ulp||(ulp=(me().pin?pinPad('관리자 비밀번호',['숫자 6자리를 입력해주십시오'],v=>rpc('pin_open',{p_pin:v[0]})):pinPad('관리자 비밀번호 설정',['사용할 숫자 6자리를 입력해주십시오','비밀번호 확인을 위해 다시 입력해주십시오'],v=>rpc('pin_set',{p_old:null,p_new:v[1]}))).finally(()=>ulp=null));
const priv=()=>open(`<h3 style="font-size:24px">개인정보 안내</h3><div style="margin-top:14px;display:grid;gap:14px">${[['받는 정보','학번, 이름, 학년, 구글 이메일과 구글 이름, 학번으로 로그인할 때 사용하는 비밀번호(원래 값을 알 수 없도록 변환하여 저장), 여기에 직접 남긴 투표와 신청, 글, 사진, 쪽지'],['사용 목적','우리 과 학생인지 확인하고 투표, 종목 신청, 공지 확인을 한 사람에 한 번씩 받기 위해서입니다. 다른 목적으로는 사용하지 않습니다.'],['보는 사람','이름과 학년은 승인된 우리 과 학생이 볼 수 있습니다. 학번과 앞부분을 가린 이메일은 과대단만 볼 수 있습니다.'],['비밀 투표와 건의','과대단 화면에는 비밀 투표의 선택과 건의한 사람이 보이지 않습니다. 다만 저장소를 관리하는 과대는 마감 전 투표와 건의한 사람을 기술적으로 확인할 수 있습니다. 비밀 투표는 마감하면 누가 골랐는지를 지웁니다.'],['자동 확인','글과 댓글에 욕설, 비방, 따돌림, 위협 등 확인이 필요한 표현이 있거나 익명 글에 학생 이름이 있으면 과대단에게 자동으로 알립니다. 익명 글을 올린 사람의 이름은 알리지 않습니다.'],['휴대폰 알림','알림을 켠 기기에는 공지, 투표, 행사 등의 제목과 과대단이 작성한 안내가 전송됩니다. 기기의 알림 주소만 보관하며, 알림을 끄거나 로그아웃하면 지웁니다. 알림 내용은 암호화되어 Apple, Google 등 기기의 알림 서비스를 거칩니다.'],['보관하는 곳','Supabase 의 저장소와 구글 로그인을 사용합니다. 전체 이메일은 로그인 확인을 위해 저장소 안에만 있습니다.'],['지우는 때','탈퇴하거나 졸업, 전출하면 지웁니다. 남은 정보도 2028년 3월에 모두 지웁니다. 승인되지 않은 신청은 30일, 건의와 관리 기록은 1년 뒤에 지웁니다. 삭제하거나 수정한 글과 댓글의 내용은 학교폭력 등의 문제를 확인하기 위해 30일 동안 보관한 후 지웁니다.'],['내 권리','내 정보에서 언제든 탈퇴하고 모두 지울 수 있습니다. 동의하지 않아도 되지만, 그러면 이 사이트를 이용할 수 없습니다. 투표와 신청은 과대단에게 직접 문의해주십시오.']].map(([a,b])=>`<div><b>${a}</b><p class="m">${b}</p></div>`).join('')}</div><p style="margin-top:14px"><a class="m" href="privacy.html" target="_blank" rel="noopener">개인정보처리방침 전체 보기</a></p><button class="b" data-x style="margin-top:22px">닫기</button>`);
const A={
rel(){location.reload()},priv,
async unlock(){const f=!me().pin;await unlock();await pull();toast(f?'관리자 비밀번호를 설정했습니다':'잠금을 풀었습니다')},
async pinc(){await pinPad('관리자 비밀번호 변경',['현재 비밀번호를 입력해주십시오','새 비밀번호 6자리를 입력해주십시오','비밀번호 확인을 위해 다시 입력해주십시오'],v=>rpc('pin_set',{p_old:v[0],p_new:v[2]}));await pull();toast('관리자 비밀번호를 변경했습니다')},
async pon(b){const go=Notification.requestPermission();if(await go!=='granted'){render();return toast('알림이 허용되지 않았습니다')}
if(shared()){if(!await ask('개인 기기에서 사용 중이십니까?','알림을 받으려면 이 기기에서 로그인이 유지되어야 합니다. 여러 사람이 함께 사용하는 기기에서는 켜지 마십시오.','확인','go'))return;const K=Object.keys(sessionStorage).filter(k=>k.startsWith('sb-')).map(k=>[k,sessionStorage.getItem(k)]);localStorage.setItem('keep','1');K.forEach(([k,v])=>{localStorage.setItem(k,v);sessionStorage.removeItem(k)})}
b.disabled=true;b.textContent='알림을 켜는 중';try{await navigator.serviceWorker.register('sw.js');const g=await navigator.serviceWorker.ready;let x=await g.pushManager.getSubscription();if(x&&psKey(x)!==psK()){await x.unsubscribe();x=null}
x=x||await g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(psK().replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))});await rpc('push_on',{p_sub:x.toJSON()});S.pon=true;toast('알림을 켰습니다')}catch(e){console.error(e);toast(e&&e.say?e.say:'알림을 켜지 못했습니다. 잠시 후 다시 시도해주십시오')}render()},
async poff(b){b.disabled=true;await psOff();render();toast('알림을 껐습니다')},
nko(b,k){const on=b.checked;return put('site/push',{...nkS(),[k]:{...nk(k),on}}).then(()=>toast(`${NK[k][0]} 자동 알림을 ${on?'켰습니다':'껐습니다'}`))},
nkt(b,k){const e=/^(notice|poll|event|sport|song|album)$/.test(k);form(NK[k][0]+' 알림 문구',[['t','제목','text','기본 문구: '+NK[k][1],'',1],['b','내용','text','기본 문구: '+NK[k][2]]],nk(k),o=>{if(o.t.length>60||o.b.length>140)say('제목은 60자, 내용은 140자까지 입력할 수 있습니다');return put('site/push',{...nkS(),[k]:{on:nk(k).on,t:o.t,b:o.b}})});$('#ff').insertAdjacentHTML('beforebegin',`<p class="m" style="margin-top:8px">${e?'{제목}을 입력한 자리에는 등록한 '+NK[k][0]+'의 제목이 표시됩니다.':'글의 내용은 알림에 포함되지 않습니다.'}</p>`)},
psend(b,k,id){const x=k?d[G[k][0]].find(z=>z.id===id):null,E=ED.poll({}),tf=E[0].find(z=>z[0]==='tg')[4].map(z=>[...z]),pi=k==='poll'?ED.poll(x)[1]:{};
form('알림 보내기',[['title','제목','text','60자까지','',1],['body','내용','area','140자까지'],['tg','받는 사람','sel','알림을 켠 사람에게만 전송됩니다',[...tf,['adm','과대단']]],['who','직접 고를 학생','area','위에서 "학생 직접 고르기"를 골랐을 때만. 한 줄에 학번 하나씩'],['url','알림을 누르면 열리는 화면','sel','',NAV.map(n=>['#'+n[0],n[1]])]],{...(x?nkF(k,x):{}),tg:pi.tg||'',who:pi.who||'',url:({notice:'#notice',poll:'#vote',event:'#events',sport:'#events',song:'#events',album:'#gallery'})[k]||'#home'},async o=>{if(o.title.length>60||o.body.length>140)say('제목은 60자, 내용은 140자까지 입력할 수 있습니다');
let to={admin:true};if(o.tg!=='adm'){const z=E[2]({op:'1\n2',tg:o.tg,who:o.who});to={};for(const f of['only','grades','cls'])if(z[f])to[f]=z[f]}
if(!await ask('알림을 전송하시겠습니까?',`"${o.title}" 알림을 ${o.tg==='only'?`선택한 학생 ${to.only.length}명`:[...tf,['adm','과대단']].find(z=>z[0]===o.tg)[1].replace(/만$/,'')}에게 전송합니다. 전송한 알림은 취소할 수 없습니다.`,'보내기','go'))say('전송을 취소했습니다');
const n=await rpc('push_send',{p_title:o.title,p_body:o.body,p_url:o.url,p_to:to});pull().catch(()=>{});setTimeout(()=>toast(n?`${n}명에게 알림을 전송했습니다`:'받는 사람 중 알림을 켠 사람이 없어 전송되지 않았습니다'),60)},null,'보내기')},
async ptest(b){b.disabled=true;await rpc('push_test');toast(psK()?'시험 알림을 보냈습니다. 내 정보에서 알림을 켠 기기로 전송됩니다':'서버를 확인하고 있습니다. 10초 후에 결과가 표시됩니다');setTimeout(()=>pull().catch(()=>{}),psK()?1e3:1e4)},
shr(b){try{b.checked?localStorage.setItem('keep','1'):localStorage.removeItem('keep')}catch{}},
eye(b){b.form.querySelectorAll('#lc,#po,#pw1,#pw2').forEach(x=>x.type=b.checked?'text':'password')},
pwc(){open(`<h3 style="font-size:24px">비밀번호 변경</h3>${pwf(me().no,1)}<button class="b" data-x style="margin-top:10px;width:100%">취소</button>`)},
async others(b){if(!await ask('모두 로그아웃하시겠습니까?','현재 기기를 제외한 모든 기기에서 로그아웃됩니다.','로그아웃'))return;const{error}=await sb.auth.signOut({scope:'others'});if(error)say('하지 못했습니다. 다시 해주십시오');render();toast('다른 기기에서 모두 로그아웃했습니다')},
async leave(b){if(!await ask('정말 탈퇴하시겠습니까?','계정과 글, 투표, 사진이 모두 삭제되며 복구할 수 없습니다. 글과 댓글 내용은 30일 동안 보관된 후 삭제됩니다.','탈퇴'))return;b.disabled=true;await psOff();await rmAll(me().id);await rpc('leave');await sb.auth.signOut({scope:'local'}).catch(()=>{});KEEP.removeItem('keep');signedOut();toast('탈퇴하고 모든 정보를 지웠습니다')},
async google(){const G=(window.SITE_CONFIG||{}).google;if(G){/* 구글이 우리 주소로 바로 돌려보냄. 그래야 로그인 창에 우리 주소가 나옴 */
const rnd=()=>[...crypto.getRandomValues(new Uint8Array(32))].map(hx).join(''),n=rnd(),s=rnd();try{sessionStorage.setItem('g-login',JSON.stringify({n,s,t:Date.now()}))}catch{say('브라우저의 사생활 보호 모드를 끄고 다시 해주십시오')}
const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(n)))].map(hx).join('');location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:G,redirect_uri:location.origin+'/',response_type:'id_token',scope:'openid email profile',nonce:h,state:s,prompt:'select_account'});return}
const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{scopes:'openid',redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});if(error)say('구글 로그인을 열지 못했습니다. 잠시 뒤에 다시 해주십시오')},
redo(){S.redo=1;S.st={...S.st,state:'new'};render()},
async jok(b,u){const q=S.r.requests.find(x=>x.uid===u);if(b.dataset.v==='w'&&!await ask('본인에게 확인하셨습니까?','신청한 정보가 명단이나 기존 계정과 다를 수 있습니다. 본인이 신청한 것이 맞는지 확인한 후 승인하십시오.','승인','go'))return;await act('request_ok',{p_uid:u,p_no:q.no,p_name:q.name,p_grade:q.grade});toast(q.name+' 승인했습니다')},
jed(b,u){const q=S.r.requests.find(x=>x.uid===u);form('고쳐서 승인',[['no','학번','text','','',1],['name','이름','text','','',1],['grade','학년','sel','',[1,2,3].map(g=>[g,g+'학년'])]],q,o=>act('request_ok',{p_uid:u,p_no:o.no,p_name:o.name,p_grade:+o.grade}),null,'승인')},
async jno(b,u,s){if(s==='block'&&!await ask('이 계정을 차단하시겠습니까?','차단한 계정은 가입을 다시 신청할 수 없습니다.','차단'))return;await act('request_no',{p_uid:u,p_state:s})},
async unl(b,id){if(!await ask('계정 연결을 해제하시겠습니까?','해제한 구글 계정으로는 더 이상 로그인할 수 없습니다.','해제'))return;await act('link_del',{p_uid:id});if(dl.open)dl.close();toast('연결을 풀었습니다')},
async lcode(){const c=await rpc('link_code');open(`<h3 style="font-size:24px">다른 구글 계정 연결</h3><p style="margin-top:10px">연결할 계정으로 로그인한 뒤, 가입 신청 화면의 "연결 코드"에 입력해주십시오.</p><p class="all" style="font:700 34px ui-monospace,monospace;letter-spacing:.12em;margin:22px 0">${esc(c)}</p><p class="m">10분 동안 한 번만 사용할 수 있습니다. 이 코드를 가진 사람은 본인 이름으로 들어올 수 있으니 아무에게도 보여주지 마십시오.</p><button class="b" data-x style="margin-top:18px">닫기</button>`)},
domain(){form('학교 계정 주소',[['v','이메일에서 @ 뒤쪽','text','예: school.hs.kr. 학교에서 학교 계정 로그인을 허용한 경우에만 입력해주십시오']],{v:site().domain||''},o=>{const v=o.v.toLowerCase().replace(/^.*@/,'');if(v&&!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(v))say('주소를 확인해주십시오');return put('site/main',{...site(),domain:v})})},
ed(b,t,id){edit(t,id)},nt(b,id){S.no=S.no===id?null:id;render()},sng(b,id){S.sng=id;trans(render,'swap')},tg(b,k){S[k]=!S[k];trans(render,'swap')},jc(b,c){S.jc=c;trans(render,'swap')},bc(b,c){S.bc=c;if(location.hash==='#board')trans(render,'swap')},
post(b,id){if(id)nav('board/'+id);else if(b.tagName!=='A')goUp('#board')},alb(b,id){if(id)nav('gallery/'+id);else if(b.tagName!=='A')goUp('#gallery')},
big(b,id){const g=d.songs.find(x=>x.id===id);open(`<div class="row"><h3 style="font-family:var(--jp);font-size:24px">${esc(g.title)}</h3><span class="sp"></span><button class="b" data-x>닫기</button></div><div class="${S.hs?'hs':''} ${S.hm?'hm':''}" style="margin-top:24px">${lyr(g.lyrics)}</div>`,1)},
read(b,id){if(!isR({id}))return act('mark',{p_kind:'reads',p_ref:id,p_on:true})},
song(b,id){return act('mark',{p_kind:'songs',p_ref:id,p_on:!me().songs[id]})},
like(b,id){return act('mark',{p_kind:'likes',p_ref:id,p_on:!me().likes[id]})},
vote(b,id){const v=b.dataset.v;return act('vote',{p_poll:id,p_opt:me().votes[id]===v?null:v})},
sport(b,id){const v=b.dataset.v;return act('join_sport',{p_sport:id,p_label:me().sports[id]===v?null:v})},
vid(b,id){S.vid=S.vid===id?null:id;render()},
async dtk(b,id,i){const e=d.duty.find(x=>x.id===id);await put('duty/'+id,{...e,tasks:e.tasks.map((t,j)=>j==i?{...t,done:b.checked}:t)})},
async task(b,id,i){const e=d.events.find(x=>x.id===id);await put('events/'+id,{...e,tasks:e.tasks.map((t,j)=>j==i?{...t,done:b.checked}:t)})},
lb(b,k,i){view(inA(k),+i)},zimg(b,k,i){const p=(k==='polls'?d.polls:posts()).find(x=>x.id===i);if(p&&p.img)view([{file:p.img,kind:'image'}],0)},proof(b,id,i){view(d.pledges.find(p=>p.id===id).proofs.map(f=>({file:f,kind:'image'})),+i)},
up(b,id){form('사진 · 영상 올리기',[['fs','사진 · 영상','files','여러 개를 한 번에 선택할 수 있습니다. 영상은 앞의 30초까지 저장되며, 영상 길이만큼 시간이 걸립니다','image/*,video/*'],['url','유튜브 영상','text','선택. 긴 영상은 유튜브 주소를 붙여넣으십시오. 갤러리에 미리보기로 표시되고 이 사이트에서 바로 재생됩니다'],['cap','설명','text','선택']],{},async(o,p)=>{const u=yt(o.url);if(o.url&&!u)say('유튜브 주소를 확인해주십시오');if(!u&&!o.fs.length)say('사진이나 영상을 선택하거나 유튜브 주소를 입력해주십시오');const sv=x=>rpc('doc_save',{p_col:'media',p_id:nid(),p_data:{cap:o.cap,albumId:id,at:Date.now(),...x}});
if(u){await sv({kind:'video',url:'https://youtu.be/'+u});$('#f_url').value='';$('#ytp').innerHTML=''}await sendAll(o.fs,'doc',p,({file,vid})=>sv({file,...(vid?{kind:'video',vid}:{kind:'image'})}))},null,'올리기');
const e=$('#f_url');e.type='url';e.placeholder='https://youtu.be/...';e.insertAdjacentHTML('afterend','<div id="ytp"></div>');e.oninput=()=>{const u=yt(e.value.trim());$('#ytp').innerHTML=u?`<img src="https://i.ytimg.com/vi/${u}/hqdefault.jpg" alt="유튜브 영상 미리보기">${ic('play')}`:''}},
pe(b,id){const p=id?posts().find(x=>x.id===id):{cat:S.bc==='전체'?'자유':S.bc};
form(id?'글 수정':'글쓰기',[['cat','분류','sel','',[...new Set([...cats(),...(p.cat?[p.cat]:[])])].map(c=>[c,c])],['title','제목','text','','',1],['text','내용','tall','','',1],...(may('pimg')||un()||aPic()?[['img','사진','file','선택']]:[])],p,async o=>{const an=hid(o.cat),nm=!an&&incog(o.cat);if(!('img' in o)&&p.img)o.img=p.img;if(an&&o.img&&!o.img.id.startsWith('anon/'))o.img=null;const nw=await act('post_save',{p_id:id||null,p_cat:o.cat,p_title:o.title,p_text:o.text,p_img:o.img||null,...(an?{p_anon:true}:nm?{p_anon:false}:{})});if(p.img&&(!o.img||p.img.id!==o.img.id))await rmFiles(own(p));/* 올린 뒤에는 목록에 남아 새 글을 보여줌. 자동으로 글 안으로 넘어가면 아이폰이 뒤로 갈 때 게시판을 건너뜀 */if(!id&&nw&&route()==='board'){if(S.bc!=='전체'&&S.bc!==o.cat){S.bc='전체';render()}const up0=()=>scrollTo(0,0);up0();setTimeout(up0,60)}},null,id?'저장':'올리기',o=>hid(o.cat)?rpc('pic_new'):'board/'+S.uid);
let real=!!id&&!p.nick;const incog=c=>!!p.nick||anon().includes(c),hid=c=>incog(c)&&!(real&&pick()&&!p.nick),c=$('#f_cat'),im=$('#f_img'),n=document.createElement('p');n.className='m';n.id='anm';n.style.marginTop='10px';c.after(n);const sg=document.createElement('div');sg.className='nmc';c.after(sg);
$('#fs').parentNode.insertAdjacentHTML('beforebegin','<p class="m" style="margin-top:16px"><b>특정인을 비방, 저격, 조롱하거나 허위 사실을 유포하는 글은 엄격히 금지합니다.</b> 위반한 글은 사전 통보 없이 삭제되며, 게시판 이용이 제한될 수 있습니다. 작성한 내용에 대한 책임은 작성자 본인에게 있습니다.</p>');
(c.onchange=()=>{const an=hid(c.value),ch=pick()&&!p.nick&&incog(c.value);sg.innerHTML=ch?segH(!an):'';sg.hidden=!ch;sg.querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{real=!!i;c.onchange()});n.hidden=!an&&!ch;n.textContent=!an&&ch?'학생들에게 실명이 표시됩니다.':an?`이름 대신 익명 닉네임이 표시되며, 닉네임은 글을 등록한 후 확인할 수 있습니다. ${aPic()?'사진에 본인을 알아볼 수 있는 내용이 없는지 확인해주십시오.':'사진은 첨부할 수 없습니다.'}${p.img&&!p.img.id.startsWith('anon/')?' 기존에 첨부한 사진은 삭제됩니다.':''}`:'';if(im){const h=an?!aPic():!(may('pimg')||un());im.hidden=h;const l=$('label[for="f_img"]');if(l)l.hidden=h;if(h)im.value=''}})()},
sup(b,id){const P=may('photo'),W=may('video'),w=P&&W?'사진 · 영상':W?'영상':'사진';form(w+' 올리기',[['fs',w,'files',[P&&'사진은 한 번에 10장, 하루에 20장까지 올릴 수 있습니다',W&&'영상은 하루에 5개까지, 앞의 30초가 저장됩니다. 영상 길이만큼 시간이 걸리니 화면을 닫지 마십시오'].filter(Boolean).join('. '),[P&&'image/*',W&&'video/*'].filter(Boolean).join(','),1],['cap','설명','text',`선택. ${P&&W?'사진과 영상':w}에 나온 친구의 허락을 받고 올려주십시오. 올린 사람의 이름이 함께 표시됩니다`]],{},async(o,p)=>{if(o.fs.length>10)say('한 번에 10개까지 올릴 수 있습니다');if(!W&&o.fs.some(isVid))say('현재 영상은 올릴 수 없습니다');if(!P&&o.fs.some(f=>!isVid(f)))say('현재 영상만 올릴 수 있습니다');
try{await sendAll(o.fs,'board/'+S.uid,p,x=>rpc(x.vid?'video_add':'photo_add',{p_album:id,p_img:x.file,p_cap:o.cap}))}catch(e){if(e&&e.say)throw e;say('더 올릴 수 없습니다. 하루에 올릴 수 있는 수를 넘었거나, 과대단이 올리기를 차단했습니다')}},null,'올리기')},
async mydel(b){const m=d.media.find(x=>x.id===b.dataset.v);if(!await sure(DM.media))return;await act('photo_del',{p_id:m.id});await rmFiles(paths(m));$('#lb').close();toast('삭제했습니다')},
async perm(b,k){const on=b.checked;await act('allow_set',{p_key:k,p_on:on});toast(`학생 ${PERM[k][0]}: ${on?'허용했습니다':'차단했습니다'}`)},
async pdone(b,id){await act('post_done',{p_id:id,p_on:!posts().find(x=>x.id===id).done})},
async pdel(b,id){const p=posts().find(x=>x.id===id);if(!await sure('삭제한 글은 복구할 수 없습니다. 댓글과 좋아요도 함께 삭제됩니다.'))return;await act('post_del',{p_id:id});if(route()==='board'&&subI()===id)goUp('#board',0);await rmFiles(own(p));toast('삭제했습니다')},
cr(b,id,v){S.cr=v==='1'?id:'';render()},
async cdel(b,id){if(!await sure('삭제한 댓글은 복구할 수 없습니다.'))return;await act('comment_del',{p_id:id});toast('삭제했습니다')},
letter(){form('쪽지 작성',[['cat','분류','sel','',lcats().map(c=>[c,c])],['t','내용','tall','과대단 화면에는 이름이 보이지 않습니다','',1]],{},async o=>{S.th=await act('thread_new',{p_cat:o.cat,p_text:o.t})},null,'보내기')},
async th(b,s){const v=b.dataset.v;S[s==='s'?'sth':'th']=v||null;trans(render,'swap');if(!v)return;const x=(s==='s'?allT():myT()).find(z=>z.id===v);if(x&&(s==='s'?x.us:x.uu))await act('thread_seen',{p_id:v,p_staff:s==='s'})},
pub(b){const x=allT().find(z=>z.id===b.dataset.v);edit('answer','',{q:(x.ms.find(m=>m.f==='u')||{}).t,a:([...x.ms].reverse().find(m=>m.f==='s')||{}).t})},
site(){const x=site();form('연락처',[['1','과대'],['2','부과대']].flatMap(([n,l])=>[[`p${n}name`,l+' 이름','text'],['p'+n,l+' 전화번호','text','또는 오픈채팅 주소'],[`p${n}ig`,l+' 인스타그램','text','아이디 또는 주소'],[`p${n}em`,l+' 이메일','text']]),x,o=>{for(const n of[1,2]){const g=o[`p${n}ig`]=igN(o[`p${n}ig`]);if(g&&!IG.test(g))say('인스타그램 아이디를 확인해주십시오');if(o[`p${n}em`]&&!EM.test(o[`p${n}em`]))say('이메일 주소를 확인해주십시오')}return put('site/main',{...site(),...o})})},
vw(b,id){const a=albs().find(x=>x.id===id),al=d.albums.find(x=>x.id===id);if(!al)return;const m=inA(id),v={cv:'auto',cf:'',x:50,y:50,sz:'',pf:'',...al.vw};if(v.cv==='own'?!v.own:!['auto','none'].includes(v.cv)&&!m.some(x=>x.id===v.cv))v.cv='auto';let F=null;
const FIT=[['','자동 (사진은 꽉 차게, 영상은 전체가 보이게)'],['full','자르지 않고 전체가 보이게'],['fill','꽉 차게']],ch=(k,h,n)=>`<button type="button" data-c="${esc(k)}" aria-pressed="${v.cv===k}" aria-label="${esc(n)}">${h}</button>`;
open(`<h3 style="font-size:24px">보이는 화면</h3><p class="m" style="margin-top:8px">${esc(a.name)} 앨범이 학생 화면에 보이는 모습을 설정합니다.</p><form id="vf"><div class="vwp"><div class="al"><button type="button" tabindex="-1" id="vc"></button></div><div id="vp"></div></div>
<h4 class="hh">표지</h4><div class="cvs" id="vs"></div><label for="vu">표지 사진 따로 등록 <small>앨범에는 추가되지 않습니다</small></label><input type="file" id="vu" accept="image/*"><label for="vcf">표지 맞춤</label>${FT.sel('vcf',v.cf,FIT)}<div id="vxy"><label for="vx">좌우 위치</label><input type="range" id="vx" min="0" max="100" value="${+v.x}"><label for="vy">위아래 위치</label><input type="range" id="vy" min="0" max="100" value="${+v.y}"></div>
<h4 class="hh">앨범 안</h4><label for="vsz">사진 크기</label>${FT.sel('vsz',v.sz,[['','작게 (정사각형)'],['l','크게'],['w','한 줄에 하나씩']])}<label for="vpf">사진 맞춤</label>${FT.sel('vpf',v.pf,FIT)}<div class="row" style="margin-top:26px"><button class="b p" id="vo">저장</button><button type="button" class="b" data-x>취소</button></div></form>`);
const pv=()=>{const c=cvO(a,v,m);$('#vc').innerHTML=cvH(a,v,m)+`<b>${esc(a.name)}</b>`;$('#vp').innerHTML=m.length?phs(m.slice(0,v.sz==='w'?1:v.sz?2:4),id,v).replace(/<button data-a="[^"]*"/g,'<button type="button" tabindex="-1"'):'<p class="m">아직 비어 있습니다</p>';$('#vxy').hidden=!c||(v.cf||(c.kind==='video'?'full':'fill'))==='full'},
pk=()=>$('#vs').innerHTML=ch('auto','<span>자동</span>','표지 자동')+ch('none','<span>사진 없이</span>','사진 없이 색으로 표시')+(v.own?ch('own',`<img src="${esc(v.loc||src(v.own,1))}" alt="">`,'따로 등록한 표지'):'')+m.map((x,i)=>ch(x.id,`<img src="${esc(thumb(x))}" alt="" loading="lazy">`,x.cap||(x.kind==='video'?'영상 ':'사진 ')+(i+1))).join('');pk();pv();
$('#vs').onclick=e=>{const q=e.target.closest('[data-c]');if(!q)return;v.cv=q.dataset.c;v.x=v.y=50;$('#vx').value=$('#vy').value=50;$('#vs').querySelectorAll('[data-c]').forEach(z=>z.setAttribute('aria-pressed',z===q));pv()};
$('#vu').onchange=e=>{const f=e.target.files[0];if(!f)return;if(v.loc)URL.revokeObjectURL(v.loc);F=f;v.loc=URL.createObjectURL(f);v.own=v.own||{id:''};v.cv='own';v.x=v.y=50;$('#vx').value=$('#vy').value=50;pk();pv()};
$('#vf').oninput=e=>{const k={vcf:'cf',vx:'x',vy:'y',vsz:'sz',vpf:'pf'}[e.target.id];if(!k)return;v[k]=k==='x'||k==='y'?+e.target.value:e.target.value;pv()};
$('#vf').onsubmit=async e=>{e.preventDefault();const q=$('#vo');q.disabled=true;q.textContent='저장하는 중';try{const{loc,own,...o}=v;if(v.cv==='own')o.own=F?await up(F):own;await put('albums/'+id,{...d.albums.find(x=>x.id===id),vw:o});if(loc)URL.revokeObjectURL(loc);dl.close();toast('저장했습니다')}catch(z){console.error(z);q.disabled=false;q.textContent='저장';toast(errMsg(z))}}},
ord(b,id){const al=id&&d.albums.find(a=>a.id===id);if(id&&!al)return;const src0=()=>al?inR(id):d.albums,cur=(al?al.so:site().ao)||{};let m=['old','hand'].includes(cur.m)?cur.m:'new',ids=arr(src0(),cur).map(a=>a.id);
const img=a=>{const c=al?a:(L=>L.find(x=>x.kind!=='video')||L[0])(inA(a.id));return c?`<img src="${esc(thumb(c))}" alt="">`:'<i></i>'},rows=()=>{const M=new Map(src0().map(a=>[a.id,a]));$('#ol').innerHTML=ids.filter(k=>M.has(k)).map((k,i)=>{const a=M.get(k),n=al?a.cap||(a.kind==='video'?'영상':'사진'):a.name;return `<div data-k="${esc(k)}"><b class="num">${i+1}</b>${img(a)}<span class="x"><b>${esc(n)}</b><span class="m">${yDay(a)||(al?'올린 날 ':'만든 날 ')+kDay(a).split('-').map(n=>+n+'.').join(' ')}</span></span><span class="hmv"><button type="button" data-m="0" aria-label="${esc(n)} 맨 위로">⤒</button><button type="button" data-m="-1" aria-label="${esc(n)} 위로">↑</button><button type="button" data-m="1" aria-label="${esc(n)} 아래로">↓</button></span></div>`}).join('')||'<p class="m">아직 비어 있습니다</p>'};
open(`<h3 style="font-size:24px">${al?'사진 순서':'앨범 순서'}</h3><p class="m" style="margin-top:8px">날짜순을 선택하면 새로 등록한 것도 날짜에 맞게 자동으로 배열됩니다. 화살표를 누르면 직접 배열로 바뀝니다.</p><label for="om">배열 방법</label>${FT.sel('om',m,[['new','날짜 최신순 (자동)'],['old','날짜 오래된순 (자동)'],['hand','직접 배열']])}<div class="ord" id="ol"></div><div class="row" style="margin-top:26px"><button class="b p" id="os">저장</button><button class="b" data-x>취소</button></div>`);rows();
$('#om').onchange=e=>{m=e.target.value;if(m!=='hand'){ids=arr(src0(),{m}).map(a=>a.id);flip($('#ol'),rows)}};
$('#ol').onclick=e=>{const q=e.target.closest('[data-m]');if(!q)return;const k=q.closest('[data-k]').dataset.k,i=ids.indexOf(k),v=+q.dataset.m,j=v?i+v:0;if(j<0||j>=ids.length||i===j)return;ids.splice(i,1);ids.splice(j,0,k);m=$('#om').value='hand';flip($('#ol'),rows);const f=$(`#ol [data-k="${CSS.escape(k)}"] [data-m="${v}"]`);if(f)f.focus()};
$('#os').onclick=async e=>{const q=e.target,o=m==='hand'?{m,ids}:{m};q.disabled=true;try{await(al?put('albums/'+id,{...d.albums.find(a=>a.id===id),so:o}):put('site/main',{...site(),ao:o}));dl.close();toast('저장했습니다')}catch(z){console.error(z);q.disabled=false;toast(errMsg(z))}}},
roster(b,id){const t=d.sports.filter(s=>s.eventId===id).map(s=>`[${s.name}]\n`+(s.slots||[]).map(l=>{const w=inS(s.id,l.label);return `${l.label} (${w.length}/${l.n}): ${w.map(m=>((m.no||'')+' '+(m.name||'')).trim()).join(', ')}`}).join('\n')).join('\n\n');open(`<h3 style="font-size:24px">종목별 명단</h3><textarea id="rt" readonly aria-label="명단" style="min-height:280px;margin:18px 0">${esc(t)}</textarea><div class="row"><button class="b p" data-a="cp">복사</button><button class="b" data-x>닫기</button></div>`)},
async cp(){try{await navigator.clipboard.writeText($('#rt').value);toast('복사했습니다')}catch{$('#rt').select();toast('선택했습니다. 직접 복사해주십시오')}},
ao(b,k,id){const v=k+':'+id;S.ao=S.ao===v?'':v;render()},
async rm(b,c,id){if(!await sure(DM[c]))return;await del(c+'/'+id);toast('삭제했습니다')},
async tgl(b,c,id,k){const x=d[c].find(z=>z.id===id);await put(c+'/'+id,{...x,[k]:!x[k]})},
async pclose(b,id){const x=d.polls.find(z=>z.id===id),c=closed(x);await put('polls/'+id,{...x,closed:!c,...(c&&x.closesAt&&new Date(x.closesAt)<new Date()?{closesAt:''}:{})});toast(c?'다시 열었습니다':'마감했습니다')},
async preset(b,id){if(!await ask('표를 모두 삭제하시겠습니까?','지금까지의 투표가 모두 삭제되며 복구할 수 없습니다. 학생들은 다시 투표해야 합니다.'))return;await act('poll_reset',{p_id:id});toast('표를 모두 지웠습니다')},
async mv(b,c,id,k){const L=[...d[c]].sort(byO),i=L.findIndex(x=>x.id===id),j=i+ +k;if(j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];try{for(let n=0;n<L.length;n++)if(L[n].order!==n+1)await rpc('doc_save',{p_col:c,p_id:L[n].id,p_data:{...L[n],order:n+1}})}finally{await pull()}},
sout(b,id){return act('admin_sport',{p_sport:id,p_member:b.dataset.v,p_label:null})},
async pfdel(b,id,i){const x=d.pledges.find(p=>p.id===id);if(!await sure('삭제한 인증 사진은 복구할 수 없습니다.'))return;await put('pledges/'+id,{...x,proofs:x.proofs.filter((_,j)=>j!=i)})},
async tdel(b){if(!await sure('삭제한 쪽지는 복구할 수 없습니다. 주고받은 내용이 모두 삭제되며, 보낸 학생의 화면에서도 사라집니다.'))return;await act('thread_del',{p_id:b.dataset.v});S.sth=null;later();toast('삭제했습니다')},
pk(b,id){b.checked?S.pick.add(id):S.pick.delete(id);render()},pall(){const M=d.members;if(M.every(m=>S.pick.has(m.id)))S.pick.clear();else M.forEach(m=>S.pick.add(m.id));render()},
async bulk(b,k){const L=d.members.filter(m=>S.pick.has(m.id));if(k==='del'&&L.some(m=>m.id===S.uid))say('내 계정은 선택에서 제외해주십시오');if(k==='up'&&L.some(m=>m.grade>2))say('3학년은 선택에서 제외해주십시오');
if(!await(k==='del'?ask(`학생 ${L.length}명을 삭제하시겠습니까?`,'선택한 학생의 계정과 작성한 글, 댓글, 사진, 투표가 모두 삭제되며 복구할 수 없습니다.'):ask(`학생 ${L.length}명에게 적용하시겠습니까?`,k==='code'?'새 코드를 만들면 기존 코드는 사용할 수 없습니다.':'선택한 학생의 학년이 1학년씩 올라갑니다.','적용','go')))return;b.disabled=true;const out=[];
try{for(const m of L){if(k==='code')out.push({no:m.no,name:m.name,code:await rpc('member_code',{p_id:m.id})});else if(k==='del'){await rmAll(m.id);await rpc('member_del',{p_id:m.id});await sweep()}else await rpc('member_set',{p_id:m.id,p_no:m.no,p_name:m.name,p_grade:m.grade+1,p_role:m.role,p_muted:m.muted})}S.pick.clear();toast('적용했습니다')}finally{b.disabled=false;if(out.length)codes(out);await pull()}},
clr(b,k,c){$('#'+k).value=c},
pkn(b,ed){const w=b.closest('.pk'),k=w.dataset.k,[c,l]=G[k],id=ed?w.querySelector('select').value:'',x=d[c].find(z=>z.id===id);if(ed&&!x)say(`수정할 ${l}을(를) 선택해주십시오`);const f=w.querySelector('.pkf');f.hidden=false;f.dataset.i=id;
f.innerHTML=`<b>${ed?l+' 수정':'새 '+l+' 추가'}</b><label for="pk_n">이름</label><input id="pk_n" maxlength="60" value="${esc(ed?x.name:'')}">${k==='event'?`<label for="pk_d">날짜 <small>선택</small></label><input type="date" id="pk_d" value="${esc(ed?x.date||'':'')}">`:''}<div class="row"><button type="button" class="b p s" data-a="pks">${ed?'수정하기':'추가하기'}</button><button type="button" class="b s" data-a="pkc">취소</button></div>`;f.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();f.querySelector('.p').click()}};$('#pk_n').focus()},
pkc(b){const f=b.closest('.pkf');f.hidden=true;f.innerHTML=''},
async pks(b){const f=b.closest('.pkf'),w=f.closest('.pk'),k=w.dataset.k,[c,l]=G[k],id=f.dataset.i,n=$('#pk_n').value.trim(),dt=$('#pk_d')?{date:$('#pk_d').value}:{};if(!n)say('이름을 입력해주십시오');if(d[c].some(z=>z.id!==id&&z.name===n))say(`같은 이름의 ${l}이(가) 이미 있습니다`);b.disabled=true;
try{const x=d[c].find(z=>z.id===id),t=id||nid();await put(c+'/'+t,x?{...x,name:n,...dt}:k==='event'?{name:n,desc:'',color:CO[d.events.length%CO.length][0],schedule:[],tasks:[],...dt,at:Date.now()}:{name:n,eventId:'',at:Date.now()});const q=w.querySelector('select');q.innerHTML=pkO(k).map(([a,z])=>`<option value="${esc(a)}">${esc(z)}</option>`).join('');q.value=t;f.hidden=true;f.innerHTML='';toast(id?'수정했습니다':'추가했습니다')}finally{b.disabled=false}},
grp(){form('투표 대상 묶음',[['g','묶음','tall','한 줄에 "이름 | 학번 학번 학번", 예: 체육대회 준비팀 | 10305 20412']],{g:grps().map(g=>g.n+' | '+g.ids.map(i=>mem(i).no).join(' ')).join('\n')},o=>put('site/main',{...site(),groups:ln(o.g).map(l=>{const[n,v]=sp2(l),ids=[...new Set(v.split(/[\s,]+/).filter(Boolean).map(z=>{const m=d.members.find(y=>y.no===z);if(!m)say(`명단에 없는 학번입니다: ${z}`);return m.id}))];if(!n||!ids.length)say('"이름 | 학번 학번" 형식으로 입력해주십시오');return{n:n.slice(0,30),ids}})}))},
hm(){const x=site(),h=HM(),t=hmT(),raw=x.hm||{},TO=[['auto','진행 중인 투표가 있으면 투표, 없으면 공지'],...NAV.slice(1).map(([k,l])=>[k,l+' 화면으로 이동']),['','표시하지 않음']],L=(k,l,s='')=>`<label for="${k}">${l}${s?` <small>${s}</small>`:''}</label>`,H=(l,s='')=>`<h4 class="hh">${l}</h4>${s?`<p class="m">${s}</p>`:''}`;
open(`<h3 style="font-size:24px">홈 화면 설정</h3><div class="hpv" aria-hidden="true"><div><b id="p1"></b><p id="p2"></p></div><div lang="ja" id="pj"><b id="p3"></b><p id="p4"></p></div></div><form id="hf">
${H('메인 문구')}${L('h_t','한국어 문구','줄을 나누어 입력할 수 있습니다')}${FT.area('h_t',t.t)}${L('h_u','한국어 작은 문구')}${FT.text('h_u',t.u)}${L('h_jt','일본어 문구','한국어 문구를 변경하면 함께 변경해주십시오')}${FT.area('h_jt',t.jt)}${L('h_js','일본어 작은 문구')}${FT.text('h_js',t.js)}
${H('표시 방식')}${L('h_la','언어')}${FT.sel('h_la',h.la,[['both','한국어와 일본어가 번갈아 나옴 (전환 효과)'],['ko','한국어만 표시'],['ja','일본어만 표시']])}${L('h_sec','바뀌는 간격')}${FT.sel('h_sec',h.sec,[[3.5,'3.5초'],[5.2,'5초 (기본)'],[8,'8초'],[12,'12초'],[20,'20초']])}${L('h_sz','문구 크기','화면보다 길면 자동으로 작아집니다')}${FT.sel('h_sz',h.sz,[['s','작게'],['m','보통'],['l','크게']])}
${H('버튼')}${[0,1].map(i=>`<div class="h2c"><div>${L('h_b'+i,(i?'두':'첫')+' 번째 버튼')}${FT.sel('h_b'+i,(h.b[i]||{}).to??'',TO)}</div><div>${L('h_c'+i,'버튼 이름','비워두면 자동')}${FT.text('h_c'+i,(h.b[i]||{}).t||'')}</div></div>`).join('')}
${H('화면 구성','순서와 이름, 표시할 개수를 변경합니다. 스위치를 끄면 홈 화면에서만 사라지고 내용은 지워지지 않습니다.')}<div class="hro">${h.o.map(k=>`<div data-k="${k}"><span class="hmv"><button type="button" data-m="-1" aria-label="위로">↑</button><button type="button" data-m="1" aria-label="아래로">↓</button></span>${k==='say'?'<b>강조 문구</b>':`<input value="${esc(h.n[k]||HK[k][0])}" maxlength="20" aria-label="${HK[k][0]} 이름">`}${HK[k][1]?`<select aria-label="${HK[k][0]} 개수">${Array.from({length:HK[k][2]},(_,i)=>`<option value="${i+1}" ${hmC(k)===i+1?'selected':''}>${i+1}개</option>`).join('')}</select>`:'<i></i>'}<label class="sw"><input type="checkbox" role="switch" aria-label="${HK[k][0]} 표시" ${h.x.includes(k)?'':'checked'}></label></div>`).join('')}</div>
${L('h_say','강조 문구','화면 가운데에 크게 나오는 글')}${FT.area('h_say',h.say||SAY)}${H('로그인 화면','로그인하지 않은 사람에게도 보입니다. 연락처나 개인정보는 입력하지 마십시오. 비워두면 기본 문구가 나옵니다.')}${L('h_lt','제목')}${FT.text('h_lt',h.lt||LD.t)}${L('h_lp','소개 문구')}${FT.area('h_lp',h.lp||LD.p)}${L('h_lg','로그인 버튼 아래 안내')}${FT.area('h_lg',h.lg||LD.g)}${H('맨 아래 글')}${L('h_f1','건의함 위의 글')}${FT.text('h_f1',h.f1||'하고 싶은 말이 있다면')}${L('h_f2','맨 아래 이름')}${FT.text('h_f2',h.f2||'한영외국어고등학교 일본어과')}
<div class="row" style="margin-top:28px"><button class="b p" id="hs">저장</button><button type="button" class="b" data-x>취소</button><span class="sp"></span><button type="button" class="lnk" id="hr">기본값으로 되돌리기</button></div></form>`);
const v=k=>$('#h_'+k).value.trim(),pv=()=>{const j=v('la')!=='ko';$('#p1').textContent=v('t')||KT;$('#p2').textContent=v('u')||KS;$('#p3').textContent=v('jt');$('#p4').textContent=v('js');$('#pj').hidden=!j||!v('jt');$('#p1').parentNode.hidden=v('la')==='ja'&&!!v('jt');$('#h_sec').disabled=v('la')!=='both'},F=$('#hf');pv();F.addEventListener('input',pv);
F.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const w=b.closest('[data-k]'),n=b.dataset.m<0?w.previousElementSibling:w.nextElementSibling;if(!n)return;flip(w.parentNode,()=>b.dataset.m<0?n.before(w):n.after(w));b.focus()});
const sv=async(b,o)=>{b.disabled=true;try{await put('site/main',o);dl.close();toast('저장했습니다')}catch(z){console.error(z);b.disabled=false;toast(errMsg(z))}};
F.onsubmit=e=>{e.preventDefault();const R=[...F.querySelectorAll('.hro>div')],n={},c={};R.forEach(w=>{const k=w.dataset.k,i=w.querySelector(':scope>input'),q=w.querySelector('select');if(i&&i.value.trim()&&i.value.trim()!==HK[k][0])n[k]=i.value.trim();if(q&&+q.value!==HK[k][1])c[k]=+q.value});
sv($('#hs'),{...site(),title:v('t').slice(0,200)||KT,sub:v('u').slice(0,200)||KS,hm:{jt:v('jt').slice(0,200),js:v('js').slice(0,200),la:v('la'),sec:+v('sec'),sz:v('sz'),b:[0,1].map(i=>({to:v('b'+i),t:v('c'+i).slice(0,20)})),o:R.map(w=>w.dataset.k),x:R.filter(w=>!w.querySelector('[role=switch]').checked).map(w=>w.dataset.k),n,c,say:v('say').slice(0,300),f1:v('f1').slice(0,60),...Object.fromEntries([['lt',60],['lp',300],['lg',400]].map(([k,n])=>[k,v(k)===LD[k[1]]?'':v(k).slice(0,n)])),f2:v('f2').slice(0,60)}})};
$('#hr').onclick=async e=>{const b=e.target;if(!await ask('기본값으로 되돌리시겠습니까?','홈 화면에서 변경한 문구와 화면 구성이 모두 기본값으로 돌아가며 복구할 수 없습니다.','되돌리기'))return;const{hm,title,sub,...o}=site();sv(b,o)}},
bg(){const o=bgO(),y=$('#di').scrollTop,T=(k,im,n,x='')=>`<div><button class="bgt" data-a="bgt:${k}" aria-pressed="${o.on.includes(k)}">${im}<i>${ic('ok')}</i></button><p><b>${n}</b>${x}</p></div>`;open(`<h3 style="font-size:24px">배경 화면</h3><p class="m" style="margin-top:8px">하나만 선택하면 항상 그 배경이 나오고, 여러 개를 선택하면 들어올 때마다 바뀝니다. 선택하지 않으면 기본 그림 네 개가 번갈아 나옵니다.</p><div class="bgs">${SCN.map(z=>T(z[0],`<img class="${z[0]}" src="${z[0]}.webp" alt="">`,z[4])).join('')}${o.ph.map((p,i)=>T('p:'+p.id,pfH(p,.45),'사진 '+(i+1),`<button class="lnk" data-a="bgf:${p.id}">위치 조절</button><button class="lnk" data-a="bgx:${p.id}">삭제</button>`)).join('')}</div><label for="bgn" id="bgl">사진 추가 <small>선택하면 바로 등록되고, 화면 크기에 맞게 자동으로 배치됩니다</small></label><input type="file" id="bgn" accept="image/*" multiple><div class="row" style="margin-top:26px"><button class="b p" data-x>완료</button></div>`);PF.all($('#di'));$('#di').scrollTop=y},
bgt(b,k,i){if(i)k='p:'+i;return bgDo(async()=>{const o=bgO(),h=o.on.includes(k);b.setAttribute('aria-pressed',!h);await bgS(h?o.on.filter(z=>z!==k):[...o.on,k],o.ph);if(!h)BGK=k})},
async bgx(b,i){if(!await sure('삭제한 배경 사진은 복구할 수 없습니다.'))return;return bgDo(async()=>{const o=bgO();await bgS(o.on.filter(z=>z!=='p:'+i),o.ph.filter(p=>p.id!==i));toast('삭제했습니다')})},
bgf(b,i){const p={...bgO().ph.find(z=>z.id===i)},V=[['휴대폰',390,720],['디벗',820,1030],['컴퓨터',1440,850]];open(`<h3 style="font-size:24px">위치 조절</h3><p class="m" style="margin-top:8px">사진에서 가장 잘 보여야 하는 곳을 누르십시오. 아래에서 기기별 모습을 바로 확인할 수 있습니다.</p><div class="bfi"><img src="${esc(src(p.img))}" alt="배경 사진" draggable="false"><i></i></div><div class="bfp">${V.map(([n,w,h])=>`<div style="flex:${w/h}"><div style="aspect-ratio:${w}/${h}">${pfH(p)}</div><p>${n}</p></div>`).join('')}</div><div class="row" style="margin-top:26px"><button class="b p" id="bfs">저장</button><button class="b" data-a="bg">뒤로</button></div>`);
const B=$('.bfi'),m=B.querySelector('i'),sh=()=>{m.style.left=p.fx*100+'%';m.style.top=p.fy*100+'%';$('#di').querySelectorAll('.bpf').forEach(e=>{const q=e.dataset.f.split(',');q[0]=p.fx;q[1]=p.fy;e.dataset.f=q.join();PF.fit(e)})},mv=e=>{const r=B.getBoundingClientRect(),c=v=>+Math.max(.01,Math.min(.99,v)).toFixed(3);p.fx=c((e.clientX-r.left)/r.width);p.fy=c((e.clientY-r.top)/r.height);sh()};B.onpointerdown=e=>{e.preventDefault();B.setPointerCapture(e.pointerId);mv(e);B.onpointermove=mv};B.onpointerup=B.onpointercancel=()=>B.onpointermove=null;sh();
$('#bfs').onclick=async e=>{e.target.disabled=true;try{const o=bgO();await bgS(o.on,o.ph.map(z=>z.id===i?p:z));toast('저장했습니다');A.bg()}catch(x){e.target.disabled=false;toast(errMsg(x))}}},
async menu(b,k){const x=site(),o=new Set(x.off||[]);b.checked?o.delete(k):o.add(k);await put('site/main',{...x,off:[...o]})},
anon(){const L=cats(),n=v12(),C=canon()||anon();form('게시판 익명 설정',L.flatMap((c,i)=>[['a'+i,c+(n?' 글':''),'check'],...(n?[['c'+i,c+' 댓글','check']]:[])]),Object.fromEntries(L.flatMap((c,i)=>[['a'+i,anon().includes(c)],['c'+i,C.includes(c)]])),o=>put('site/main',{...site(),anon:L.filter((c,i)=>o['a'+i]),...(n?{canon:L.filter((c,i)=>o['c'+i])}:{})}));$('#ff').insertAdjacentHTML('beforebegin',`<p class="m" style="margin:10px 0 16px">선택한 항목에는 이름 대신 일본어 닉네임이 표시됩니다. ${n?'댓글은 글이 실명으로 올라왔어도 여기에서 선택한 대로 표시됩니다. ':''}닉네임은 한 사람에 하나씩 무작위로 배정됩니다. 작성자의 이름은 과대단에게도 표시되지 않으며, 학교폭력 등의 사건으로 학교가 요청하는 경우에만 저장소 관리자가 조회할 수 있습니다.<br>설정을 변경해도 이미 등록된 글과 댓글의 표시 방식은 변경되지 않습니다.</p>`);$('#ff').classList.add('ckf')},
bans(){form('알림 단어',[['w','단어','tall','한 줄에 하나씩, 두 글자 이상']],{w:(S.r.bans||[]).join('\n')},o=>act('bans_set',{p_words:ln(o.w)}));$('#ff').insertAdjacentHTML('beforebegin','<p class="m" style="margin-top:8px">욕설, 비방, 따돌림, 위협, 성적 표현, 차별 표현과 익명 글에 적힌 학생 이름 및 초성은 자동으로 찾습니다. 별명처럼 추가로 알림을 받을 단어를 입력해주십시오.</p>')},
async flok(b,id){await act('flag_ok',{p_ref:id});toast('확인했습니다')},
cats(){form('분류 이름',[['a','게시판 분류','area','한 줄에 하나씩','',1],['b','건의함 분류','area','한 줄에 하나씩','',1]],{a:cats().join('\n'),b:lcats().join('\n')},o=>{const u=t=>[...new Set(ln(t))].map(x=>x.slice(0,20)).slice(0,40);const a=cats(),b=u(o.a);const mv=X=>[...new Set((X||[]).map(c=>{const i=a.indexOf(c);return b.includes(c)?c:i>=0&&b[i]&&!a.includes(b[i])?b[i]:null}).filter(Boolean))];return put('site/main',{...site(),cats:b,lcats:u(o.b),anon:mv(site().anon),...(site().canon?{canon:mv(site().canon)}:{})})})},
async backup(){await act('exported',{p_what:'전체 백업'});const{requests,log,inbox,mine,...x}=S.r;save('일본어과_백업.json',JSON.stringify(x,null,1),'application/json')},
async csv(b,k,id){await act('exported',{p_what:{member:'학생 명단',poll:'투표 결과',sport:'종목 명단'}[k]});const X=k==='member'?[['학번','이름','학년','구글 계정','권한','마지막 로그인','공지 확인','응원가'],...d.members.map(m=>[m.no,m.name,m.grade,m.accts.map(a=>a.email).join(' '),m.role==='admin'?'관리자':'학생',m.on?fdm(m.on):'',ackN().filter(n=>did('reads',n.id).has(m.id)).length,d.songs.filter(n=>did('songs',n.id).has(m.id)).length])]:k==='poll'?(()=>{const p=d.polls.find(z=>z.id===id),t=S.r.tally[id]||{},pk=(S.r.picks||{})[id];return[[p.q],['선택지','표'],...p.options.map(o=>[o,t[o]||0]),...(!seeV(p)?[]:[[],['학번','이름','참여',...(pk?['선택']:[])],...elig(p).map(m=>[m.no,m.name,did('votes',id).has(m.id)?'함':'안 함',...(pk?[pk[m.id]||'']:[])])])]})():(()=>{const s=d.sports.find(z=>z.id===id);return[['종목','자리','학번','이름'],...s.slots.flatMap(l=>inS(id,l.label).map(m=>[s.name,l.label,m.no,m.name]))]})();
save({member:'학생명단',poll:'투표결과',sport:'종목명단'}[k]+'.csv','\ufeff'+X.map(r=>r.map(c=>{c=String(c);if(/^[=+\-@\t]/.test(c))c="'"+c;return'"'+c.replace(/"/g,'""')+'"'}).join(',')).join('\r\n'),'text/csv')},
async out(){await psOff();try{await rpc('logout')}catch{}await sb.auth.signOut({scope:'local'}).catch(()=>{});KEEP.removeItem('keep');signedOut()},
madd(){form('학생 추가',[['l','명단','tall','한 줄에 "학번 이름". 엑셀에서 두 칸을 복사해 붙여넣어도 됩니다','',1],['g','학년','sel','',[['','학번 첫 숫자로 정하기'],['1','1학년'],['2','2학년'],['3','3학년']]]],{},async o=>{const L=ln(o.l).map(l=>{const m=/^(\d{1,10})[\s,|]+(.{1,20})$/.exec(l);if(!m)say(`"${l}" 줄을 확인해주십시오. 학번 다음에 이름을 입력해주십시오`);const g=+(o.g||m[1][0]);if(!(g>=1&&g<=3))say(`"${l}" 줄의 학년을 알 수 없습니다. 학년을 선택해주십시오`);return{no:m[1],name:m[2].trim(),grade:g}});const r=await act('members_add',{p_list:L});{const ex=r.filter(x=>!x.new);if(ex.length)setTimeout(()=>toast('이미 있는 학번이라 건너뜀: '+ex.map(x=>x.no).join(', ')),100)}},null,'추가하기')},
mem(b,id){const m=mem(id);form(m.name+' 관리',[['no','학번','text','','',1],['name','이름','text','','',1],['grade','학년','sel','',[1,2,3].map(g=>[g,g+'학년'])],['role','권한','sel','관리자는 학생 정보를 모두 볼 수 있습니다. 꼭 필요한 두세 명만, 바로 관리자 비밀번호를 설정할 사람만',[['student','학생'],['admin','관리자']]],['rk','직책 표시','text','예: 과대, 부과대, 총무. 글, 댓글, 답장의 이름 앞에 나옵니다. 비워두면 표시되지 않습니다'],['muted','글, 댓글, 갤러리 올리기 제한','check']],{...m,rk:RK(m)},async o=>{const w=o.rk.slice(0,10),ch=w!==RK(m);await act('member_set',{p_id:id,p_no:o.no,p_name:o.name,p_grade:+o.grade,p_role:o.role,p_muted:o.muted});if(ch)await put('site/main',{...site(),rk:{...site().rk,[id]:w}})},Object.assign(async()=>{await rmAll(id);await act('member_del',{p_id:id});await sweep()},{m:`${m.name} 학생의 계정과 작성한 글, 댓글, 사진, 투표가 모두 삭제되며 복구할 수 없습니다.`}));
const ls=(k,c)=>d[c].filter(x=>did(k,x.id).has(id)).map(x=>esc(x.title||x.q)).join(', ')||'없음';$('#ff').insertAdjacentHTML('beforebegin',`<p class="m" style="margin-top:10px">확인한 공지: ${ls('reads','notices')}<br>참여한 투표(비밀 투표 제외): ${ls('votes','polls')}<br>외운 응원가: ${ls('songs','songs')}<br>종목: ${S.r.entries.filter(e=>e.m===id).map(e=>esc(((d.sports.find(s=>s.id===e.s)||{}).name||'')+' '+e.l)).join(', ')||'없음'}<br>게시글: ${posts().filter(p=>p.by===id).length}개</p>`);
$('#ff').insertAdjacentHTML('beforeend',`<p class="m" style="margin:22px 0 8px">학생을 삭제하면 작성한 글, 투표, 사진, 로그인 기록까지 모두 지워집니다.${S.r.codes?' 개인 코드로 로그인하려는 학생에게만 만들고, 본인에게 직접 전해주십시오. 학생이 비밀번호를 잊은 경우에도 새 코드를 만들어주십시오. 이전 코드와 비밀번호는 사용할 수 없게 됩니다.':''}</p>${S.r.codes&&m.role!=='admin'?`<button type="button" class="b s" data-a="recode:${id}">새 코드 만들기</button>`:''}${m.accts.map(a=>`<div class="li"><span class="ti">${esc(a.email)}</span>${a.uid===me().uid?'<span class="m">현재 사용 중인 계정</span>':`<button type="button" class="lnk" data-a="unl:${a.uid}">연결 풀기</button>`}</div>`).join('')}`)},
async recode(b,id){if(!await ask('새 코드를 만드시겠습니까?','새 코드를 만들면 기존 코드는 사용할 수 없습니다.','만들기','go'))return;const m=mem(id),c=await rpc('member_code',{p_id:id});codes([{no:m.no,name:m.name,code:c}]);await pull()},
prt(){document.body.classList.add('pr');print();document.body.classList.remove('pr')},
lx(){$('#lb').close()},lm(b,k){ZM.off();const t=$('#lb .tr');t.scrollBy({left:k*t.clientWidth,behavior:'smooth'})},
async mdel(b){const m=d.media.find(x=>x.id===b.dataset.v);if(!await sure(DM.media))return;await del('media/'+m.id);$('#lb').close();toast('삭제했습니다')}};
document.addEventListener('click',async e=>{const l=e.target.closest('[data-n],[data-o]');if(l){if(l.dataset.o)S.ao=l.dataset.o;if(l.dataset.n){S.no=l.dataset.n;if(route()==='notice')render()}}
const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[a,...r]=b.dataset.a.split(':');try{await A[a](b,...r)}catch(x){if(!x.say)console.error(x);toast(errMsg(x));if(b.type==='checkbox')render()}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.dataset.f)return;e.preventDefault();const[k,s]=f.dataset.f.split(':'),t=f.querySelector('textarea'),b=f.querySelector('.p');b.disabled=true;
try{if(k==='link'){const z=await rpc('link_use',{p_code:$('#lk').value});if(!z.ok)say(z.msg);S.draft={};if(document.activeElement)document.activeElement.blur();location.hash='home';await pull();toast('연결했습니다. 이제 같은 사람으로 들어옵니다')}
else if(k==='join'){const g=+$('#jg').value;await rpc('join_request',{p_no:$('#jn').value,p_name:$('#jm').value,p_grade:g});S.redo=0;S.draft={};if(document.activeElement)document.activeElement.blur();await status()}
else if(k==='login'){S.cd=s;const F=s==='first';await login($(F?'#fn':'#ln').value,$(F?'#fc':'#lc').value,F);S.draft={};S.cd=''}
else if(k==='pw'){const o=$('#po'),p=$('#pw1').value,first=!o;if(p!==$('#pw2').value)say('새 비밀번호와 비밀번호 확인이 일치하지 않습니다');const z=await rpc('set_pw',{p_old:o?o.value:null,p_new:p});if(!z.ok)say(z.msg);f.reset();S.draft={};if(document.activeElement)document.activeElement.blur();if($('#dl').open)$('#dl').close();if(first)location.hash='home';await pull();toast(first?'비밀번호를 설정했습니다':'비밀번호를 변경했습니다')}
else if(k==='sin'){await act('admin_sport',{p_sport:s,p_member:$('#as_m').value,p_label:$('#as_l').value});delete S.draft.as_m;toast('명단에 넣었습니다')}
else{const v=t.value.trim();if(!v)return;if(k==='cm'){const p=posts().find(x=>x.id===f.dataset.v);await act('comment_add',{p_post:f.dataset.v,p_text:v,...(cAn(p)&&v12()?{p_anon:!cRe(p)}:{})})}else await act('thread_reply',{p_id:f.dataset.v,p_text:v,p_staff:s==='s'});delete S.draft[t.id];t.value='';toast(k==='cm'?'댓글을 남겼습니다':'보냈습니다')}
if(document.activeElement)document.activeElement.blur();render()}catch(x){toast(errMsg(x))}finally{b.disabled=false}});
/* 사진 크게 보기 */
/* 확대는 사진 보기에서만. 두 손가락으로 벌리거나 두 번 눌러서 확대하고, 확대한 뒤에는 끌어서 움직임 */
if(navigator.maxTouchPoints>0)for(const n of['gesturestart','gesturechange'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
const lb=$('#lb'),ZM=(()=>{let im=null,s=1,x=0,y=0,g=null,tp=null;const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const base=()=>{const r=im.getBoundingClientRect();return[r.left+r.width/2-x,r.top+r.height/2-y]};
const paint=a=>{im.style.transition=a&&!RM.matches?'transform .36s cubic-bezier(.32,.72,0,1)':'none';im.style.transform=s===1&&!x&&!y?'':`translate(${x}px,${y}px) scale(${s})`;lb.classList.toggle('zm',s>1.01)};
const fit=B=>{const f=(n,V,c)=>{const m=(n*s-V)/2,o=V/2-c;return m>0?[o-m,o+m]:[Math.min(0,o),Math.max(0,o)]};if(s<=1){s=1;x=y=0;return}x=cl(x,...f(im.offsetWidth,innerWidth,B[0]));y=cl(y,...f(im.offsetHeight,innerHeight,B[1]))};
const to=(n,u,B,px,py)=>{x=px-B[0]-u[0]*n;y=py-B[1]-u[1]*n;s=n},at=(B,px,py)=>[(px-B[0]-x)/s,(py-B[1]-y)/s];
const pick=e=>{const f=e.target.closest&&e.target.closest('#lb figure'),i=f&&f.querySelector(':scope>img');if(i&&i!==im){off();im=i}return i};
const off=()=>{if(im){s=1;x=y=0;paint(1)}im=g=tp=null;lb.classList.remove('zm')};
const flip2=(px,py)=>{const B=base();if(s>1.01){s=1;x=y=0}else{to(2.5,at(B,px,py),B,px,py);fit(B)}paint(1)};
const mid=t=>[(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2,Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1];
const start=e=>{const t=e.touches;if(!im||!t.length){g=null;return}const B=base();if(t.length>1){const m=mid(t);g={k:2,B,u:at(B,m[0],m[1]),d:m[2],s}}else g={k:1,B,X:t[0].clientX-x,Y:t[0].clientY-y}};
lb.addEventListener('touchstart',e=>{if(e.target.closest('button,.row')||!pick(e))return;const t=e.touches;tp=t.length===1?{t:Date.now(),X:t[0].clientX,Y:t[0].clientY,l:tp&&tp.up&&Date.now()-tp.up<320&&Math.hypot(tp.X-t[0].clientX,tp.Y-t[0].clientY)<34}:null;start(e);if(t.length>1||s>1.01)e.preventDefault()},{passive:false});
lb.addEventListener('touchmove',e=>{if(!g||!im)return;const t=e.touches;if(tp&&Math.hypot(t[0].clientX-tp.X,t[0].clientY-tp.Y)>10)tp=null;if(g.k===2&&t.length>1){e.preventDefault();const m=mid(t);to(cl(g.s*m[2]/g.d,.75,6),g.u,g.B,m[0],m[1]);paint()}else if(g.k===1&&s>1.01){e.preventDefault();x=t[0].clientX-g.X;y=t[0].clientY-g.Y;paint()}},{passive:false});
const end=e=>{if(!im||!g)return;if(e.touches.length){start(e);return}const B=g.B;g=null;if(tp&&Date.now()-tp.t<300){if(tp.l){e.preventDefault();const p=tp;tp=null;flip2(p.X,p.Y);return}tp.up=Date.now()}if(s!==1||x||y){if(s>5){const u=at(B,innerWidth/2,innerHeight/2);to(5,u,B,innerWidth/2,innerHeight/2)}if(s<1.08)s=1;fit(B);paint(1)}};
lb.addEventListener('touchend',end,{passive:false});lb.addEventListener('touchcancel',end);
lb.addEventListener('dblclick',e=>{if(!e.target.closest('button')&&pick(e))flip2(e.clientX,e.clientY)});
lb.addEventListener('wheel',e=>{if(!e.ctrlKey&&s<=1.01||!pick(e))return;e.preventDefault();const B=base();if(e.ctrlKey)to(cl(s*Math.exp(-e.deltaY*.012),1,5),at(B,e.clientX,e.clientY),B,e.clientX,e.clientY);else{x-=e.deltaX;y-=e.deltaY}fit(B);paint()},{passive:false});
lb.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||s<=1.01||e.target!==im)return;e.preventDefault();const B=base(),X=e.clientX-x,Y=e.clientY-y,i=im,mv=q=>{if(im!==i)return;x=q.clientX-X;y=q.clientY-Y;fit(B);paint()};i.setPointerCapture(e.pointerId);i.addEventListener('pointermove',mv);i.addEventListener('lostpointercapture',()=>i.removeEventListener('pointermove',mv),{once:true})});
addEventListener('resize',off);return{off}})();
function view(L,i){lb.innerHTML=`<button class="cx" style="right:14px;top:10px" data-a="lx" aria-label="닫기">${ic('x')}</button>${L.length>1?`<button class="cx" style="left:12px;top:50%" data-a="lm:-1" aria-label="이전">${ic('l')}</button><button class="cx" style="right:12px;top:50%" data-a="lm:1" aria-label="다음">${ic('r')}</button>`:''}<div class="tr">${L.map(x=>`<figure>${x.vid?`<video controls playsinline preload="none" poster="${esc(src(x.file))}" data-vid="${esc(x.vid)}" aria-label="${esc(x.cap||'영상')}"></video>`:x.kind==='video'?`<iframe src="https://www.youtube-nocookie.com/embed/${yt(x.url)}" title="${esc(x.cap||'영상')}" loading="lazy" allow="fullscreen" allowfullscreen></iframe>`:`<img src="${esc(src(x.file))}" alt="${esc(x.cap||'')}">`}<figcaption class="row">${esc(x.cap||'')}${x.by&&x.id?`<span class="m" style="color:#aaa">${who(mem(x.by))}</span>`:''}${!S.admin&&x.id&&x.by===S.uid?`<button class="lnk" style="color:#ffc9d0" data-a="mydel" data-v="${esc(x.id)}">삭제</button>`:''}${S.admin&&x.id?`<button class="lnk" style="color:#ffc9d0" data-a="mdel" data-v="${esc(x.id)}">삭제</button>`:''}</figcaption></figure>`).join('')}</div>`;if(!(history.state&&history.state.v)){nAdd();history.pushState({i:HI,v:1},'')}lb.showModal();const t=lb.querySelector('.tr');t.scrollLeft=i*t.clientWidth;const W=[...t.querySelectorAll('video')];if(!W.length)return;t.addEventListener('scroll',()=>W.forEach(v=>{if(!v.paused&&Math.abs(v.closest('figure').offsetLeft-t.scrollLeft)>t.clientWidth*.6)v.pause()}),{passive:true});
sb.storage.from('videos').createSignedUrls(W.map(v=>v.dataset.vid),10800).then(({data})=>(data||[]).forEach(z=>{const v=W.find(x=>x.dataset.vid===z.path);if(v&&z.signedUrl)v.src=z.signedUrl}))}
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')A.lm(0,-1);if(e.key==='ArrowRight')A.lm(0,1)});lb.addEventListener('close',()=>{ZM.off();if(history.state&&history.state.v)history.back();lb.querySelectorAll('video').forEach(v=>v.pause());lb.querySelectorAll('iframe').forEach(v=>v.remove());setTimeout(()=>{if(!lb.open)lb.innerHTML=''},340)});

/* 연결 */
const ban=h=>{const b=$('#ban');if(h){$('#ban .w').innerHTML=h;if(b.hidden){b.hidden=false;grow(b)}}else if(!b.hidden)fold(b,()=>{b.hidden=true})};
function signedOut(){KV.clear();psD=0;S.pon=false;pn++;S.r=null;setTimeout(live);S.st=null;S.uid=null;S.admin=false;S.pick.clear();S.ao='';S.draft={};S.th=S.sth=S.po=null;COLS.forEach(c=>d[c]=[]);d.duty=[];d.members=[];for(const p in URLS)delete URLS[p];KEEP.removeItem('photo-urls');if($('#dl').open)$('#dl').close();if(document.activeElement)document.activeElement.blur();render();front()}
async function login(no,code,F){let{data:{session}}=await sb.auth.getSession();if(!session){const{error:e}=await sb.auth.signInAnonymously();if(e)say(e.status===429?'현재 로그인 요청이 많습니다. 잠시 후 다시 시도해주십시오':'연결하지 못했습니다. 인터넷을 확인해주십시오')}
const r=await rpc('login',{p_no:no.trim(),p_code:code.trim()});if(!r.ok)say(/일치하지 않습니다/.test(r.msg)?F?'학번 또는 개인 코드가 일치하지 않습니다. 이미 비밀번호를 설정하셨다면 "학번으로 로그인"을 이용해주십시오':'학번 또는 비밀번호가 일치하지 않습니다':r.msg);if(document.activeElement)document.activeElement.blur();location.hash='home';await pull()}
/* 다른 사람이 바꾼 내용: 화면을 보고 있을 때만 번호를 확인하고, 바뀌었으면 새로 받음 */
let bad=0;let mvd=-1e9;addEventListener('scroll',()=>mvd=performance.now(),{passive:true});
/* 스크롤하는 동안에는 화면을 새로 그리지 않음 */
async function tick(){if(document.hidden)return;if(performance.now()-mvd<900){clearTimeout(tick.t);tick.t=setTimeout(tick,1500);return}if(!S.r){if(S.st&&S.st.state==='wait'&&!S.redo){const{data}=await sb.rpc('my_status').catch(()=>({}));if(data&&data.state==='ok'){location.hash='home';await pull();toast('승인됐습니다. ようこそ!')}else if(data&&data.state!=='wait'){S.st=data;render()}}return}try{const v=await rpc('ver');if(S.r&&v!==S.r.ver)await pull();if(bad>1)ban('');bad=0}catch{if(S.r&&++bad===2)ban('<span>인터넷 연결이 끊겼습니다. 연결되면 자동으로 새로 불러오겠습니다.</span>')}}
/* 바로 뜨기: 서버가 "바뀌었음" 번호만 보내면 새로 받음. 화면을 보고 있을 때만 연결하고, 연결이 막힌 와이파이에서는 위의 10초 확인이 대신함 */
let ch=null,nt=0,nl=-1e9;
async function live(){const on=()=>!!(S.r&&S.r.an&&!document.hidden);if(on()&&!ch){const c=ch=sb.channel('hyfl',{config:{private:true}});try{await sb.realtime.setAuth()}catch{}if(ch!==c)return;c.on('broadcast',{event:'v'},m=>nudge(+((m||{}).payload||{}).n||0)).subscribe(s=>{if(s==='SUBSCRIBED')nudge(0)})}else if(!on()&&ch){const c=ch;ch=null;try{await sb.removeChannel(c)}catch{}}}
/* 여러 명이 한꺼번에 받지 않도록 조금씩 엇갈리게, 많아도 1.5초에 한 번 */
function nudge(n){if(nt||!S.r||n&&n<=S.r.ver)return;nt=setTimeout(()=>{nt=0;nl=performance.now();tick()},Math.max(Math.random()*500,1500-(performance.now()-nl)))}
document.addEventListener('visibilitychange',()=>live());setInterval(()=>{if(!S.r&&S.st)tick()},3e3);
/* 잠금 시간이 지나면 관리자 내용을 화면에서 치움. 로그인 유지를 안 켠 기기는 15분 동안 안 쓰면 로그아웃 */
let used=Date.now();['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,()=>used=Date.now(),{passive:true}));
setInterval(()=>{if(S.r&&shared()&&Date.now()-used>9e5)A.out();else if(un()&&Date.now()>S.lock)pull().catch(()=>{})},2e4);
setInterval(tick,1e4);document.addEventListener('visibilitychange',tick);
async function back(){const q=BACK;BACK=null;if(!q)return;let k=null;try{k=JSON.parse(sessionStorage.getItem('g-login'));sessionStorage.removeItem('g-login')}catch{}
const t=q.get('id_token');if(q.get('error')==='access_denied')return;if(!t||!k||k.s!==q.get('state')||Date.now()-k.t>9e5)return toast('구글 로그인을 마치지 못했습니다. 다시 해주십시오');
const{error}=await sb.auth.signInWithIdToken({provider:'google',token:t,nonce:k.n}).catch(e=>({error:e}));if(error){console.error(error);toast('구글 로그인을 마치지 못했습니다. 다시 해주십시오')}}
if(psOK)navigator.serviceWorker.addEventListener('message',e=>{const u=e.data&&e.data.go;if(/^#[a-z/]{1,30}$/.test(u||''))nav(u)});
async function start(){try{if(hsA()&&!localStorage.getItem('hs')){localStorage.setItem('hs','1');if(!sessionStorage.length)localStorage.setItem('keep','1')}}catch{}const q=new URLSearchParams(location.search);if(q.get('error')){toast('구글 로그인을 마치지 못했습니다. 개인 구글 계정으로 다시 해주십시오');history.replaceState(history.state,'',location.pathname);LH=''}try{await back();const{data:{session}}=await sb.auth.getSession();if(session){await pull();sb.rpc('tidy').then(()=>{},()=>{});sweep()}else{const f=front();if(!Object.keys(LT).length)await Promise.race([f,new Promise(r=>setTimeout(r,1200))]);render()}}catch(e){if(e.say)return;console.error(e);$('#v').innerHTML='<div class="w no" style="margin-top:60px">내용을 불러오지 못했습니다.<br><button class="b p" style="margin-top:14px" data-a="rel">다시 시도</button></div>'}}
const C=window.SITE_CONFIG||{};
if(!window.supabase)$('#v').innerHTML='<div class="w no" style="margin-top:60px">필요한 파일을 불러오지 못했습니다. 인터넷을 확인하고 새로고침해주십시오.</div>';
else if(!/^https:\/\//.test(C.url||'')||!C.key)$('#v').innerHTML='<div class="w no" style="margin-top:60px">아직 저장소와 연결되지 않았습니다.<br>config.js 에 Supabase 주소와 키를 넣어주십시오.</div>';
else{sb=window.supabase.createClient(C.url,C.key,{auth:{flowType:'pkce',storage:KEEP}});start()}
}
