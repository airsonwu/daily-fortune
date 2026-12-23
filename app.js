const {Solar}=require('lunar-javascript'),{astro}=require('iztro');
const {ORDER,PS}=require('./palace.js');
const $=id=>document.getElementById(id),KEY='pinkyFortune1';
const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥';
const T={ // 十神：標題,重點,工作,財運,感情,身心
比肩:['自主日','照自己的節奏走，但別固執','適合獨立完成的事；合作時先分清責任','花費平穩，不宜合夥出資','相處講求平等，少爭輸贏','精神不錯，運動紓壓很好'],
劫財:['守財日','人情往來多，先想再答應','留意插單、被分工作或競爭','不借錢、不作保、避免衝動購物','別讓朋友的事排擠另一半','容易急躁，放慢一點'],
食神:['舒展日','心情放鬆，好好表達','適合企劃、教學、創作','小有口福與進帳機會，仍要量入為出','聊天氣氛好，適合約吃飯','注意別吃過量'],
傷官:['慎言日','點子多，但話別說太直','適合提案、解題；別當面頂撞規定或主管','不因一時情緒花大錢','玩笑容易過頭，多聽少評','思緒多，早點休息'],
偏財:['機會日','外出與人脈較活躍','適合拜訪、洽談，細節要寫清楚','有臨時機會，先評估風險，不追高','容易認識新朋友，分寸要拿好','行程滿，留喘息時間'],
正財:['務實日','按部就班最有收穫','適合收尾、對帳、處理文書','適合記帳、繳費、理財整理','用實際行動表達關心','作息規律就好'],
七殺:['抗壓日','事情來得急，先排優先順序','挑戰多，勿硬碰硬','保守應對，避免投機','語氣容易太硬，先緩一緩','開車與運動注意安全'],
正官:['守規日','照規矩來最順','適合面試、送件、向主管報告','支出先看預算','態度穩重有好感','壓力稍大，深呼吸'],
偏印:['沉澱日','直覺強，但別想太多','適合研究、進修、查證','不碰看不懂的投資','想獨處就直說，免得被誤會','注意睡眠'],
正印:['貴人日','遇到問題主動請教','適合學習、簽核、請長輩協助','穩定為主','多一點體貼','適合休息充電']};
const P={命宮:'自己的狀態與決定',兄弟:'同事、手足與現金周轉',夫妻:'伴侶與合作對象',子女:'晚輩、學生與創作',財帛:'收入與支出',疾厄:'身體與情緒',遷移:'外出、交通與外在機會',僕役:'朋友、客戶與團隊',官祿:'工作與事業',田宅:'家庭與居住',福德:'心情與休閒',父母:'長輩、主管與文書'};
const tenGod=(dm,s)=>{const a=G.indexOf(dm),b=G.indexOf(s),d=(Math.floor(b/2)-Math.floor(a/2)+5)%5,same=a%2===b%2;return [['比肩','劫財'],['食神','傷官'],['偏財','正財'],['七殺','正官'],['偏印','正印']][d][same?0:1]};
const rel=(a,b)=>{const i=Z.indexOf(a),j=Z.indexOf(b);if(Math.abs(i-j)===6)return'沖';if((i+j)%12===1)return'合';if((i+j)%12===7)return'害';if(i!==j&&i%4===j%4)return'三合';return''};
const RT={沖:'有變動或拉扯，行程留彈性',合:'有助力，適合協調與合作',害:'小心誤會與暗中不快',三合:'氣氛順，適合推動事情'};
const peach=b=>'酉午卯子'[Z.indexOf(b)%4];
function natal(u){const [y,m,d]=u.date.split('-').map(Number),t=+u.time,h=t===0?0:t===12?23:t*2;
 const e=Solar.fromYmdHms(y,m,d,h,30,0).getLunar().getEightChar();
 return{e,a:astro.bySolar(`${y}-${m}-${d}`,t,u.sex,true,'zh-TW')}}
function dayun(n,u,when){const yun=n.e.getYun(u.sex==='男'?1:0),s=yun.getStartSolar().toYmd();let r='';
 yun.getDaYun().slice(1).forEach((x,i)=>{const st=(+s.slice(0,4)+i*10)+s.slice(4);if(when>=st)r=x.getGanZhi()});return r}
function reading(n,u,date,mode){const [y,m,d]=date.split('-').map(Number);
 const e=Solar.fromYmdHms(y,m,d,12,0,0).getLunar().getEightChar();
 const gz=mode==='day'?e.getDay():e.getMonth(),s=gz[0],b=gz[1];
 const dm=n.e.getDayGan(),god=tenGod(dm,s),t=T[god];
 const hz=n.a.horoscope(date,4),x=mode==='day'?hz.daily:hz.monthly;
 const nameOf=p=>p.name.replace(/宮$/,'')==='命'?'命宮':p.name==='命宮'?'命宮':p.name.replace(/宮$/,'').replace('交友','僕役');
 const palace=nameOf(n.a.palaces[x.index]);
 const where=star=>{const p=n.a.palaces.find(p=>[...p.majorStars,...p.minorStars].some(z=>z.name===star));return p?nameOf(p):''};
 const lu=x.mutagen[0],ji=x.mutagen[3],luP=where(lu),jiP=where(ji);
 const marks=[['出生年支',n.e.getYearZhi()],['月支',n.e.getMonthZhi()],['日支',n.e.getDayZhi()],['時支',n.e.getTimeZhi()]];
 const dy=dayun(n,u,date);if(dy)marks.push(['大運',dy[1]]);
 const hits=marks.map(([k,v])=>[k,v,rel(b,v)]).filter(h=>h[2]).map(([k,v,r])=>`${b}與${k}${v}${r==='三合'?'半合':'相'+r}：${RT[r]}`);
 const isPeach=b===peach(n.e.getDayZhi())||b===peach(n.e.getYearZhi()),wealth=u.sex==='男'?/財/.test(god):/官|殺/.test(god),spouse=palace==='夫妻';
 const score=(isPeach?2:0)+(wealth?1:0)+(spouse?1:0);
 const love=score>=2?'桃花較旺：適合邀約、認識新朋友':score===1?'有一點人緣：自然互動，不必急著表態':'桃花平淡：顧好現有關係';
 const DO={命宮:'開始新計畫、做重要決定',官祿:'面試、提案、談生意、送件',財帛:'談價格、收款、整理理財',夫妻:'談合作、約會、表達心意',遷移:'出行、拜訪客戶、拓展人脈'};
 const gui={甲:'丑未',戊:'丑未',庚:'丑未',乙:'子申',己:'子申',丙:'亥酉',丁:'亥酉',壬:'卯巳',癸:'卯巳',辛:'午寅'}[dm];
 const BZ=c=>'鼠牛虎兔龍蛇馬羊猴雞狗豬'[Z.indexOf(c)],DIR=c=>['北','東北','東北','東','東南','東南','南','西南','西南','西','西北','西北'][Z.indexOf(c)];
 const rs=marks.map(([k,v])=>[k,rel(b,v)]),bad=rs.filter(x=>x[1]==='沖'||x[1]==='害').length,he=rs.some(x=>x[1]==='合'||x[1]==='三合'),luGood=!!DO[luP];
 const level=rs.some(x=>(x[0]==='日支'||x[0]==='大運')&&x[1]==='沖')&&DO[jiP]?'不適合':bad>=2||rs.some(x=>(x[0]==='日支'||x[0]==='大運')&&x[1]==='沖')?'謹慎':bad?'注意':he&&luGood?'大吉':he||luGood?'順利':'中平';
 const tip=rs.map(([k,r],i)=>r==='沖'||r==='害'?`${b}與${k}${marks[i][1]}相${r}`:'').filter(Boolean);
 if((level==='大吉'||level==='順利')&&luGood)tip.push('適合：'+DO[luP]);
 if(level==='不適合'&&DO[jiP])tip.push('不適合：'+DO[jiP]);
 if(gui.includes(b))tip.push(`${mode==='day'?'今天':'本月'}逢天乙貴人：貴人屬${BZ(b)}，方位${DIR(b)}`);
 return{level,tip,gz,god,palace,title:t[0],main:t[1],work:t[2],money:t[3],feel:t[4],body:t[5],love,hits,
  focus:`重心在「${palace}」：${P[palace]||''}`,
  lu:luP?`順手處：${P[luP]}（${lu}化祿・${luP}）`:'',ji:jiP?`留意處：${P[jiP]}（${ji}化忌・${jiP}）`:''}}
const li=a=>a.filter(Boolean).map(v=>`<li>${v}</li>`).join('');
const card=(h,c)=>`<section><h2>${h}</h2>${c}</section>`;
// 本命盤：固定解說，只根據本人命盤列出的內容
const DM={甲:'像大樹：直接、有主見，重視成長與原則；要留意固執。',乙:'像花草：柔軟、善適應、懂得借力；要留意猶豫依賴。',丙:'像太陽：熱情開朗、樂於付出；要留意急躁、三分鐘熱度。',丁:'像燈火：細膩、專注、體貼；要留意多慮敏感。',戊:'像高山：穩重可靠、重承諾；要留意保守、轉彎慢。',己:'像田土：務實包容、善照顧人；要留意想太多、不易拒絕。',庚:'像刀劍：果斷、重義氣、執行力強；要留意言詞剛硬。',辛:'像珠玉：精緻、重品質與面子；要留意挑剔、在意評價。',壬:'像江河：靈活、視野廣、行動力強；要留意漂浮不定。',癸:'像雨露：聰明內斂、觀察細；要留意情緒化、藏心事。'};
const GD={比肩:'自主獨立、靠自己，適合可自己掌握的工作',劫財:'重朋友、敢衝，金錢往來要有界線',食神:'溫和、重生活品質，擅長表達與教學',傷官:'點子多、不喜拘束，說話要留餘地',偏財:'善交際、機會感強，花錢大方',正財:'務實節儉、重穩定收入',七殺:'抗壓、有魄力，做事快也容易緊繃',正官:'守規矩、重名聲，適合有制度的環境',偏印:'直覺與鑽研力強，偏好獨立思考',正印:'好學、有長輩緣，重安全感'};
const HUA=['祿（資源、順緣）','權（主導、掌控）','科（名聲、貴人）','忌（牽掛、需留意）'];
const WX={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水',寅:'木',卯:'木',巳:'火',午:'火',辰:'土',戌:'土',丑:'土',未:'土',申:'金',酉:'金',亥:'水',子:'水'};
const pname=p=>p.name==='命宮'?'命宮':p.name.replace(/宮$/,'').replace('交友','僕役');
const YR={比肩:'靠自己推進的一年；適合建立個人專長，合作要分清權責。',劫財:'人情與競爭較多的一年；金錢往來、合夥、作保都要保守。',食神:'步調舒展的一年；適合學習、創作、教學，也別過度安逸。',傷官:'想求變、想表達的一年；適合提案與轉型，言行留分寸。',偏財:'機會與人脈活躍的一年；可多走動，投入前先評估風險。',正財:'重實績的一年；適合理財、置產規劃、把基礎打穩。',七殺:'挑戰與壓力較明顯的一年；排好優先順序，注意安全與休息。',正官:'重責任與名聲的一年；適合考試、升遷、照制度行事。',偏印:'適合沉澱研究的一年；進修有益，避免想多做少。',正印:'學習與得助的一年；可考證照、請教前輩。'};
function years(n,u,from){const dm=n.e.getDayGan(),marks=[['出生年支',n.e.getYearZhi()],['月支',n.e.getMonthZhi()],['日支',n.e.getDayZhi()],['時支',n.e.getTimeZhi()]];
 return Array.from({length:10},(_,i)=>{const y=from+i,date=`${y}-6-15`,gz=Solar.fromYmdHms(y,6,15,12,0,0).getLunar().getEightChar().getYear(),b=gz[1];
  const dy=dayun(n,u,`${y}-12-31`),ms=dy?[...marks,['大運',dy[1]]]:marks;
  const hits=ms.map(([k,v])=>[k,v,rel(b,v)]).filter(h=>h[2]).map(([k,v,r])=>`${b}與${k}${v}${r==='三合'?'半合':'相'+r}：${RT[r]}`);
  const x=n.a.horoscope(date,4).yearly,where=star=>{const p=n.a.palaces.find(p=>[...p.majorStars,...p.minorStars].some(z=>z.name===star));return p?pname(p):''};
  const palace=pname(n.a.palaces[x.index]),lu=x.mutagen[0],ji=x.mutagen[3],luP=where(lu),jiP=where(ji);
  return{y,gz,god:tenGod(dm,gz[0]),hits,palace,lu:luP?`順手處：${P[luP]}（${lu}化祿・${luP}）`:'',ji:jiP?`留意處：${P[jiP]}（${ji}化忌・${jiP}）`:''}})}
function chart(n,u){const e=n.e,dm=e.getDayGan(),K=['Year','Month','Day','Time'],L=['年柱','月柱','日柱','時柱'];
 const pillars=K.map((k,i)=>{const gan=e['get'+k+'Gan'](),zhi=e['get'+k+'Zhi'](),hide=e['get'+k+'HideGan']();
  return{label:L[i],gan,zhi,god:k==='Day'?'日主':tenGod(dm,gan),hide:hide.map(g=>({g,god:tenGod(dm,g)}))}});
 const wx={木:0,火:0,土:0,金:0,水:0};pillars.forEach(p=>{wx[WX[p.gan]]++;wx[WX[p.zhi]]++});
 const cnt={};pillars.forEach((p,i)=>{if(i!==2)cnt[p.god]=(cnt[p.god]||0)+1;const g=p.hide[0].god;cnt[g]=(cnt[g]||0)+1});
 const max=Math.max(...Object.values(cnt)),top=Object.keys(cnt).filter(k=>cnt[k]===max);
 const yun=e.getYun(u.sex==='男'?1:0),start=yun.getStartSolar().toYmd();
 const dayuns=yun.getDaYun().slice(1,9).map((x,i)=>({year:+start.slice(0,4)+i*10,gz:x.getGanZhi(),god:tenGod(dm,x.getGanZhi()[0])}));
 const ps=n.a.palaces,mut=s=>({祿:0,權:1,科:2,忌:3})[s.mutagen];
 const palaces=ps.map((p,i)=>{let stars=p.majorStars,borrow=false;if(!stars.length){stars=ps[(i+6)%12].majorStars;borrow=true}
  return{name:pname(p),gz:p.heavenlyStem+p.earthlyBranch,borrow,stars:stars.map(s=>s.name),own:p.majorStars.map(s=>s.name),body:p.isBodyPalace,
   hua:[...p.majorStars,...p.minorStars].filter(s=>mut(s)!==undefined).map(s=>`${s.name}化${HUA[mut(s)]}`)}});
 return{dm,pillars,wx,top,cnt,dayuns,start,palaces}}
function chartHtml(n,u){const c=chart(n,u),order=ORDER;
 const now=+new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric'}).format(new Date());
 const ln=years(n,u,now).map(v=>`<details${v.y===now?' open':''}><summary>${v.y}　${v.gz}・${v.god}</summary><p>${YR[v.god]}</p><ul>${li([`重心在「${v.palace}」：${P[v.palace]||''}`,v.lu,v.ji,...v.hits])}</ul></details>`).join('');
 const table=`<table><tr>${c.pillars.map(p=>`<th>${p.label}</th>`).join('')}</tr><tr>${c.pillars.map(p=>`<td><small>${p.god}</small><b>${p.gan}</b><br><b>${p.zhi}</b><small>${p.hide.map(h=>h.g+h.god).join('<br>')}</small></td>`).join('')}</tr></table>`;
 const none=Object.keys(c.wx).filter(k=>!c.wx[k]);
 const wx=`<p>${Object.entries(c.wx).map(([k,v])=>`${k} ${v}`).join('　')}</p><p>${none.length?`天干地支表面沒有「${none.join('、')}」（未計藏干）。`:'五行表面都有出現。'}數量多寡不直接代表吉凶。</p>`;
 const pal=order.map(name=>c.palaces.find(p=>p.name===name)).filter(Boolean).map(p=>`<details${p.name==='命宮'?' open':''}><summary>${p.name}${p.body?'・身宮':''}　${p.gz}　${p.own.join('、')||'無主星'}</summary><p>主題：${P[p.name]}</p>${p.borrow?'<p>本宮無主星，借對宮主星參看。</p>':''}<ul>${li([...p.stars.map(s=>`${s}：${PS[s][p.name]}`),...p.hua])}</ul></details>`).join('');
 return card('八字命盤',table)+card(`日主 ${c.dm}`,`<p>${DM[c.dm]}</p>`)
 +card('較明顯的十神',`<ul>${li(c.top.map(g=>`${g}（${c.cnt[g]} 個）：${GD[g]}`))}</ul>`)+card('五行分布',wx)
 +`<section><details class="fold"><summary><h2>大運（每十年）</h2></summary>${`<p>約 ${c.start} 起運</p><ul>${li(c.dayuns.map(d=>`${d.year}–${d.year+9}　${d.gz}・${d.god}：${GD[d.god]}`))}</ul>`}</details></section>`+`<section><details class="fold"><summary><h2>流年（今年起十年）</h2></summary>${ln}<p>八字流年以立春換年，紫微流年依農曆年。</p></details></section>`+card('紫微十二宮',pal)+card('怎麼看','<p>這是依固定規則整理的性格傾向，不是定論。時辰不確定時，命盤可能差很多。本盤未做真太陽時校正。</p>')}
module.exports={natal,reading,tenGod,dayun,chart,years};
if(typeof document!=='undefined'){
let mode='day';
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei'}).format(new Date());
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}};
let user=load();
function show(){$('form').hidden=!!user;$('view').hidden=!user;if(!user)return;
 const n=natal(user),date=$('date').value,r=reading(n,user,date,mode),e=n.e;
 $('out').innerHTML=card(`${mode==='day'?'今日':'本月'}提醒：${r.level}`,r.tip.length?`<ul>${li(r.tip)}</ul>`:'')
 +card(`${mode==='day'?'流日':'流月'} ${r.gz}・${r.title}`,`<p class="big">${r.main}</p><ul>${li([r.focus,r.lu,r.ji,...r.hits])}</ul>`)
 +card('工作',`<p>${r.work}</p>`)+card('財運',`<p>${r.money}</p>`)+card('感情與桃花',`<p>${r.feel}。</p><p>${r.love}。</p>`)+card('身心',`<p>${r.body}</p>`)
 +`<details><summary>我的命盤</summary>${chartHtml(n,user)}</details>`}
$('date').value=today();
$('date').onchange=()=>{if(!$('date').value)$('date').value=today();show()};
for(const m of ['day','month'])$(m).onclick=()=>{mode=m;$('day').classList.toggle('on',m==='day');$('month').classList.toggle('on',m==='month');show()};
$('form').onsubmit=ev=>{ev.preventDefault();if(!$('ok').checked)return;user={date:$('bd').value,time:$('bt').value,sex:$('sex').value};try{localStorage.setItem(KEY,JSON.stringify(user))}catch(e){}show()};
$('reset').onclick=()=>{if($('reset').dataset.sure){delete $('reset').dataset.sure;$('reset').textContent='重新填生日';try{localStorage.removeItem(KEY)}catch(e){}user=null;show()}else{$('reset').dataset.sure=1;$('reset').textContent='再按一次清除生日'}};
show()}
