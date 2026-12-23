const $=s=>document.querySelector(s)
const ico=i=>'<svg class="ico" aria-hidden="true"><use href="#'+i+'"/></svg>'
const img=s=>'img/'+s+'.webp'
const modal=$('#modal'), panel=$('#panel')
let archiveSection='home',archiveFloor=5
function syncArchiveSignal(){
 if(modal.open)return
 if(archiveSection==='base'&&archiveFloor===9)signalFX.setContext('floor-10','protected',true)
 else signalFX.setContext('archive','ambient')
}
function menu(on){$('#toggle').setAttribute('aria-expanded',on);$('#nav').classList.toggle('shown',on);$('#toggle use').setAttribute('href',on?'#exit':'#menu')}
$('#toggle').onclick=()=>menu(!$('#nav').classList.contains('shown'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)})
function active(){
 let id='home'
 if(scrollY>5){
  for(let s of document.querySelectorAll('main section')) if(s.getBoundingClientRect().top<innerHeight*.32)id=s.id
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)id='base'
 }
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))
 archiveSection=id;syncArchiveSignal()
}
addEventListener('scroll',active,{passive:true})
function goHome(e){if(e)e.preventDefault();history.replaceState(null,'',location.pathname+location.search+'#home');scrollTo({top:0});menu(false)}
document.querySelectorAll('a[href="#home"]').forEach(a=>a.addEventListener('click',goHome))
$('#return').onclick=goHome
function open(type,html){
 modal.className=type;panel.innerHTML=html
 if(!modal.open)modal.showModal()
 panel.scrollTop=0;document.body.classList.add('locked')
 if(type!=='detail')signalFX.setContext('dialog:'+type,'silent')
}
modal.onclose=()=>{panel.innerHTML='';document.body.classList.remove('locked');syncArchiveSignal()}
modal.onclick=e=>{if(e.target===modal||e.target.closest('.close'))modal.close()}
const heading=(name,eng)=>'<h2><b></b>'+name+'<span class="mono">'+eng+'</span></h2>'
const all=[...people]
let viewing,index,fromSearch=false,query=''
function detail(items,i,back=false){
 viewing=items;index=(i+items.length)%items.length;fromSearch=back
 const r=items[index], [name,code,role,image,body,quote,pos,scale,alt,badge,facts]=r
 const person=people.includes(r)
 const factGrid=facts?'<dl class="facts"><div><dt>성별 · 연령</dt><dd>'+facts.age+'</dd></div><div><dt>능력 등급</dt><dd class="rank">'+facts.rank+'</dd></div><div><dt>외형</dt><dd>'+facts.appearance+'</dd></div><div><dt>능력</dt><dd>'+facts.ability+'</dd></div></dl>':''
 open('detail','<div class="shot"><img src="'+img(alt||image)+'" alt="'+(badge||name)+'" class="'+(image==='withheld'?'placeholder':'')+'">'+(badge?'<span>'+badge+'</span>':'')+'</div><article><div class="kicker mono">'+code+' &nbsp; / &nbsp; '+role+'</div><h2 id="title">'+name+'</h2>'+factGrid+'<p>'+body+'</p>'+(quote?'<blockquote>'+quote+'</blockquote>':'')+'</article><div class="pager"><button id="prev">이전 기록</button><button id="back">'+(back?'검색 결과':person?'인원 목록':'개체 목록')+'</button><button id="next">다음 기록</button></div>')
 signalFX.record(r,person)
 $('#prev').onclick=()=>detail(items,index-1,back);$('#next').onclick=()=>detail(items,index+1,back)
 $('#back').onclick=()=>back?search(query):modal.close()
 $('.close').focus({preventScroll:true})
}
function record(id,name,eng,items){
 const box=$('#'+id)
 box.innerHTML='<div class="head">'+heading(name,eng)+'<span class="record-count mono"></span><div class="rule"></div><button class="expand" aria-expanded="false">전체 보기 '+ico('add')+'</button></div><div class="filters" hidden></div><div class="gallery"></div>'
 const select=s=>box.querySelector(s),expand=select('.expand'),filters=select('.filters')
 let full=false,group='전체'
 const get=r=>id==='people'?r[1]:r[1].split('-')[0]
 const keys=id==='people'?['전체','팬타치','AI','허스키','크레이지','위치스','RIU','대외관리국','정보국','ISU','연구분석부','기지행정처','보안실']:['전체',...new Set(items.map(get))]
 const render=()=>{
  const rows=items.filter(r=>group==='전체'||get(r)===group)
  box.classList.toggle('full',full)
  filters.hidden=false
  select('.record-count').textContent=rows.length+'건'
  expand.setAttribute('aria-expanded',full);expand.innerHTML=(full?'접기 ':'전체 보기 ')+ico('add')
  ;[...filters.children].forEach((el,i)=>el.setAttribute('aria-pressed',keys[i]===group))
  select('.gallery').innerHTML=(full?rows:rows.slice(0,5)).map(([n,c,t,p,b,q,pos,z,a,badge])=>'<button class="card" aria-label="'+n+' 기록 열람"><img loading="lazy" src="'+img(p)+'" alt="" style="object-position:'+pos+';transform-origin:'+pos+';--z:'+z+'"><span class="shading"></span>'+(badge?'<small>'+badge+'</small>':'')+'<span class="cardtext"><span class="meta mono">'+(c==='OBSERVATION'?t:c)+'</span><strong>'+n+'</strong></span>'+ico('add')+'</button>').join('')
  ;[...select('.gallery').children].forEach((b,i)=>b.onclick=()=>detail(rows,i))
 }
 keys.forEach(k=>{const btn=document.createElement('button');btn.textContent=k==='OBSERVATION'?'관측 영상':k;btn.onclick=()=>{group=k;full=true;render()};filters.append(btn)})
 expand.onclick=()=>{group='전체';full=!full;render();if(box.getBoundingClientRect().top>innerHeight*.46)box.scrollIntoView()}
 render()
}
function renderAnomalyIndex(){
 const box=$('#entities')
 const grades=['전체','ALPHA','BETA','GAMMA','DELTA','미지정']
 let activeGrade='전체',expanded=false
 box.innerHTML='<div class="head">'+heading('이상개체 기록','ANOMALIES')+'<span class="record-count mono"></span><div class="rule"></div><button class="expand" aria-expanded="false">전체 보기 '+ico('add')+'</button></div><div class="filters"></div><div class="anomaly-list"></div><a class="origin-index" href="'+anomalyHref(originRecord)+'"><span class="origin-index-code mono">SIGMA-000</span><strong>시초</strong><span>최초 기록 · 별도 보관</span>'+ico('add')+'</a>'
 const filters=box.querySelector('.filters'),expand=box.querySelector('.expand')
 function render(){
  const list=anomalies.filter(r=>activeGrade==='전체'||r.grade===activeGrade)
  box.classList.toggle('full',expanded)
  expand.innerHTML=(expanded?'접기 ':'전체 보기 ')+ico('add')
  expand.setAttribute('aria-expanded',expanded)
  box.querySelector('.record-count').textContent=list.length+'건'
  ;[...filters.children].forEach((b,i)=>b.setAttribute('aria-pressed',grades[i]===activeGrade))
  const visible=expanded?list:list.slice(0,6)
  box.querySelector('.anomaly-list').innerHTML=visible.map(r=>'<a class="anomaly-entry" data-theme="'+r.theme+'" href="'+anomalyHref(r)+'" aria-label="'+r.name+' 기록 열람"><div class="entry-thumb">'+(r.media?'<img loading="lazy" src="'+img(r.media)+'" alt="">':'<span aria-hidden="true">'+({eheradiya:'얼쑤',banquet:'10 + 1',last:'마지막',gambler:'Ⅲ',house:'주소 비공개',moe:'■',dont:'하지마',unanswerable:'██',network:'A-015',wander:'귀환 불명'}[r.theme]||'기록')+'</span>')+'</div><div class="entry-main"><span class="mono entry-code">'+r.code+'</span><strong>'+r.name+'</strong><span class="entry-summary">'+r.summary+'</span></div><div class="entry-state"><span>'+r.state+'</span>'+ico('add')+'</div></a>').join('')
 }
 grades.forEach(g=>{let b=document.createElement('button');b.textContent=g;b.onclick=()=>{activeGrade=g;expanded=true;render()};filters.append(b)})
 expand.onclick=()=>{expanded=!expanded;activeGrade='전체';render()}
 render()
}
record('people','인원 기록','PERSONNEL',people)
renderAnomalyIndex()
renderDepartmentDirectory($('#agency'))
$('#base').innerHTML='<div class="head">'+heading('시설 기록','SECTOR 02')+'<div class="rule"></div></div><div class="plan"><div id="floorNav"></div><div id="floor" aria-live="polite"></div></div>'
function floor(n,m=0){
 archiveFloor=n;syncArchiveSignal()
 const [title,desc,...rooms]=floors[n]
 ;[...$('#floorNav').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 $('#floor').innerHTML='<img loading="lazy" src="'+img(rooms[m][0])+'" alt="'+rooms[m][1]+'"><article><div class="kicker mono">B'+(n+1)+'F &nbsp; / &nbsp; '+rooms[m][1]+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+(n===5?'<p class="alert">탈주 발생층 즉시 봉쇄 · 이후 10분마다 다음 층 봉쇄</p>':'')+'<div id="rooms" class="filters"></div></article>'
 if(rooms.length>1)rooms.forEach(([p,name],i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',i===m);b.onclick=()=>{floor(n,i);$('#rooms').children[i].focus({preventScroll:true})};$('#rooms').append(b)})
}
floors.forEach(([name],i)=>{const btn=document.createElement('button');btn.innerHTML='<span class="mono">B'+(i+1)+'F</span><span class="long">'+name+'</span><span class="short">'+['생활','간부','연구','알파','베타','완충','격리','격리','격리','기밀'][i]+'</span>';btn.setAttribute('aria-label','지하 '+(i+1)+'층 '+name);btn.onclick=()=>floor(i);$('#floorNav').append(btn)})
floor(5);active()
function search(initial=''){
 open('search','<h2 id="title">통합 검색</h2><label>'+ico('glass')+'<input type="search" aria-label="기록 검색" placeholder="이름, 식별번호, 부서 또는 층 검색" autocomplete="off"></label><div id="results"></div>')
 const input=$('.search input')
 input.value=initial
 const clean=s=>s.toLowerCase().replace(/[\s·.-]/g,'')
 function results(){
  query=input.value
  const k=clean(query),r=$('#results');r.replaceChildren()
  const row=(title,desc,call)=>{
   const b=document.createElement('button');b.innerHTML='<strong>'+title+'</strong><span>'+desc+'</span>';b.onclick=call;r.append(b)
  }
  const matches=all.filter(v=>clean([v[0],v[1],v[2],v[4],v[5],...Object.values(v[10]||{})].join(' ')).includes(k))
  matches.forEach((v,i)=>row(v[0],'인원 / '+v[1],()=>detail(matches,i,true)))
  for(const id of ['hero','villain']){
   const f=factions[id],url='affiliations.html?faction='+id;
   if(clean([f.name,f.description,f.status].join(' ')).includes(k))row(f.name,'등록 외부단체',()=>location.assign(url))
   for(const p of f.people) if(clean([p.name,p.role,p.age,p.rank,p.ability,p.traits,p.note,f.name].join(' ')).includes(k))row(p.name,'외부 인원 / '+f.name,()=>location.assign(url+'#'+p.id))
  }
  anomalyRecords.filter(v=>clean([v.name,v.code,v.type,v.state,v.summary,v.body].join(' ')).includes(k)).forEach(v=>row(v.name,'이상개체 / '+v.code,()=>location.assign(anomalyHref(v))))
  function jump(id){modal.close();$('#'+id).scrollIntoView()}
  for(const d of departmentRecords)if(clean([d.name,d.en,d.intro,d.detail,d.search||'',...d.groups].join(' ')).includes(k))row(d.name,'기관 정보',()=>location.assign(departmentHref(d.id)))
  floors.forEach(([n,d,...rooms],i)=>{if(clean('지하'+(i+1)+'층 B'+(i+1)+'F '+n+d+rooms.map(j=>j[1]).join(' ')).includes(k))row(n,'B'+(i+1)+'F',()=>{floor(i,Math.max(0,rooms.findIndex(j=>clean(j[1]).includes(k))));jump('base')})})
  if(!r.childElementCount)r.innerHTML='<p>일치하는 기록이 없습니다.</p>'
 }
 input.oninput=results;results();input.focus()
 input.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()}
}
$('#find').onclick=()=>search()
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false)
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 const delta=e.key==='ArrowLeft'?-1:1
 if(modal.open){if(modal.classList.contains('detail'))detail(viewing,index+delta,fromSearch)}
})

// Department member links resolve to the existing personnel record rather than a duplicate.
const linkedPerson=new URLSearchParams(location.search).get('person')
if(linkedPerson){const personIndex=people.findIndex(p=>p[0]===linkedPerson);if(personIndex>=0)detail(people,personIndex)}
