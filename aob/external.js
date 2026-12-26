// Fictional, client-side transmission scene; does not change records.
const query=new URLSearchParams(location.search)
const requested=query.get('faction')
if(requested==='hero'||requested==='villain')location.replace('affiliations.html?faction='+requested+location.hash)
const key=requested==='cat'?'cat':'save'
const faction=factions[key]
document.body.dataset.faction=key
document.title=faction.name+' — 외부 연결'
document.querySelectorAll('[data-faction-link]').forEach(a=>{
 if(a.dataset.factionLink===key)a.setAttribute('aria-current','page')
})
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fact=(title,value)=>value?'<div><dt>'+esc(title)+'</dt><dd>'+esc(value)+'</dd></div>':''
const person=p=>'<article class="relay-person"><img src="img/external-'+esc(p.id)+'.webp" alt="'+esc(p.name)+'"><div class="relay-person-body"><div class="person-role"><span>'+esc(p.role)+'</span>'+(p.rank?'<span class="rank">'+esc(p.rank)+'</span>':'')+'</div><h3>'+esc(p.name)+'</h3><dl>'+fact('성별 · 연령',p.age)+fact('성격',p.traits)+fact('능력',p.ability)+fact('식별번호',p.code)+'</dl>'+(p.note?'<p class="relay-person-note">'+esc(p.note)+'</p>':'')+(p.quote?'<blockquote>“'+esc(p.quote)+'”</blockquote>':'')+'</div></article>'
document.querySelector('#relay-content').innerHTML='<div class="faction-intro"><div class="faction-tag mono">'+esc(faction.tag)+'</div><h1>'+esc(faction.name)+'</h1><h2>'+esc(faction.heading)+'</h2><p>'+esc(faction.description)+'</p><div class="faction-message"><strong>'+esc(faction.speaker)+'</strong><span>'+esc(faction.message)+'</span></div></div><div class="relay-section-title"><h2>'+(key==='hero'?'히어로 소개':key==='villain'?'소속 빌런':'인원 소개')+'</h2><span class="mono">'+faction.people.length+'명</span></div><div class="relay-people '+(faction.people.length===1?'featured':'')+'">'+faction.people.map(person).join('')+'</div>'
const overlay=document.querySelector('#relay-overlay'),fragments=document.querySelector('#relay-fragments'),label=document.querySelector('#relay-label'),speaker=document.querySelector('#relay-speaker'),message=document.querySelector('#relay-message'),toggle=document.querySelector('#relay-animation')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let enabled=true
try{enabled=localStorage.getItem('aob-external-effects')!=='off'}catch{}
let jobs=[],next=0
const wait=(fn,ms)=>{jobs.push(setTimeout(fn,ms))}
const clear=()=>{clearTimeout(next);next=0;jobs.forEach(clearTimeout);jobs=[]}
const fragmentsText=['AOB / SECTOR 02','LURU // ACCESS DENIED','CONNECTION RESET','UNAUTHORIZED RELAY','재동기화 중','DATA STREAM','BLOCK FAILED','비인가 연결']
function seedFragments(){
 fragments.replaceChildren()
 for(let i=0;i<36;i++){
  const el=document.createElement('span')
  el.className=i%5===0?'relay-fragment relay-fragment-text':'relay-fragment'
  if(i%5===0)el.textContent=fragmentsText[i%fragmentsText.length]
  el.style.setProperty('--x',Math.round(Math.random()*100)+'%')
  el.style.setProperty('--y',Math.round(Math.random()*100)+'%')
  el.style.setProperty('--w',(8+Math.random()*135)+'px')
  el.style.setProperty('--h',(1+Math.random()*3)+'px')
  el.style.setProperty('--delay',(-Math.random()*2.5)+'s')
  el.style.setProperty('--speed',(1.6+Math.random()*2.5)+'s')
  fragments.append(el)
 }
}
function show(state,who,body,code,glitch=false){
 overlay.hidden=false
 overlay.dataset.state=state
 label.textContent=code
 speaker.textContent=who
 message.textContent=body
 overlay.classList.toggle('relay-glitch',glitch&&enabled&&!reduced.matches)
}
function live(){overlay.hidden=true;overlay.dataset.state='live';overlay.classList.remove('relay-glitch')}

function schedule(initial=false){
 clearTimeout(next);next=0
 if(!enabled||document.hidden)return
 const time=initial?6000+Math.random()*5000:35000+Math.random()*35000
 next=setTimeout(conflict,time)
}
function conflict(){
 if(!enabled||document.hidden)return
 clear();seedFragments()
 const intruder=key==='cat'?'응 좆까 ㅋㅋ':'접속이 복구되었습니다.'
 show('blocking','LURU','비인가 서버 감지. 접속 차단 중…','AOB SECURITY / BLOCKING',true)
 wait(()=>show('blocked','LURU','접속 차단 완료.','AOB SECURITY / BLOCKED'),850)
 wait(()=>show('intrusion',faction.speaker,intruder,'EXTERNAL RELAY / RECONNECTED',true),1750)
 wait(()=>show('blocking','LURU','…? 재차단을 시도합니다.','AOB SECURITY / RETRY'),2800)
 wait(()=>show('intrusion',faction.speaker,key==='cat'?'ㅋㅋㅋㅋㅋㅋ':'외부 연결 재개.','EXTERNAL RELAY / RECONNECTED',true),3950)
 wait(()=>show('rage','LURU','아 씨발 좆같네 좀 죽어라아아악!!!','AOB SECURITY / OVERRIDE FAILED',true),4850)
 wait(()=>{live();jobs=[];schedule()},6500)
}
function reset(){clear();live();schedule(true)}
function syncButton(){toggle.setAttribute('aria-pressed',String(enabled));toggle.textContent=enabled?'연출 켜짐':'연출 꺼짐'}
toggle.addEventListener('click',()=>{
 enabled=!enabled;try{localStorage.setItem('aob-external-effects',enabled?'on':'off')}catch{}
 syncButton();reset()
})
document.addEventListener('visibilitychange',reset)
window.addEventListener('pagehide',clear)
window.addEventListener('pageshow',event=>{if(event.persisted)reset()})
reduced.addEventListener('change',()=>overlay.classList.remove('relay-glitch'))
syncButton();reset()
