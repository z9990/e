// Registered AOB records: no external takeover animation.
const key=new URLSearchParams(location.search).get('faction')==='villain'?'villain':'hero'
const faction=factions[key]
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const f=(title,value)=>value?'<div><dt>'+esc(title)+'</dt><dd'+(title==='능력 등급'?' class="rank"':'')+'>'+esc(value)+'</dd></div>':''
const person=p=>'<article class="registered-person" id="'+esc(p.id)+'" tabindex="-1"><img src="img/external-'+esc(p.id)+'.webp" alt="'+esc(p.name)+'"><div class="registered-person-body"><div class="kicker mono">'+esc(faction.name)+' / '+esc(p.role)+'</div><h3>'+esc(p.name)+'</h3><dl class="facts">'+f('성별 · 연령',p.age)+f('능력 등급',p.rank)+f('능력',p.ability)+f('성격',p.traits)+'</dl>'+(p.note?'<p>'+esc(p.note)+'</p>':'')+'</div></article>'
document.title='AOB — '+faction.name+' 기록'
document.querySelector('#affiliate-crumb').textContent=faction.name
document.querySelectorAll('[data-affiliate]').forEach(a=>{if(a.dataset.affiliate===key)a.setAttribute('aria-current','page')})
document.querySelector('#affiliate-record').innerHTML='<div class="doc-identity"><p class="doc-kicker mono">AOB / SECTOR 02 / REGISTERED ORGANIZATION</p><div class="doc-code">'+esc(faction.tag)+'</div><h1>'+esc(faction.name)+'</h1><p class="doc-summary">'+esc(faction.description)+'</p></div><dl class="doc-state"><div><dt>등록 상태</dt><dd>등록 완료</dd></div><div><dt>AOB 관계</dt><dd>'+esc(faction.status)+'</dd></div><div><dt>등록 인원</dt><dd>'+faction.people.length+'명</dd></div></dl><div class="head"><h2><b></b>외부 인원 기록</h2><div class="rule"></div></div><div class="registered-people">'+faction.people.map(person).join('')+'</div>'
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}
