const q=s=>document.querySelector(s)
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))
const r=anomalyRecords.find(x=>x.key===new URLSearchParams(location.search).get('id'))
const mount=q('#record-main')
function picture(x,extra=''){
 return x.media?'<figure class="doc-photo '+extra+'"><img src="img/'+esc(x.media)+'.webp" alt="'+esc(x.mediaLabel)+'"><figcaption>'+esc(x.mediaLabel)+(x.mediaNote?'<span class="photo-context">'+esc(x.mediaNote)+'</span>':'')+'</figcaption></figure>':''
}
function identity(x, kicker=''){
 return '<div class="doc-identity">'+(kicker?'<div class="doc-kicker mono">'+esc(kicker)+'</div>':'')+'<div class="doc-code mono">'+esc(x.code)+'</div><h1>'+esc(x.name)+'</h1><div class="doc-summary">'+esc(x.summary)+'</div></div>'
}
function state(x){
 return '<dl class="doc-state"><div><dt>분류</dt><dd>'+esc(x.type)+'</dd></div><div><dt>위험등급</dt><dd>'+esc(x.grade==='미지정'?'미기재':x.grade)+'</dd></div><div><dt>현황</dt><dd>'+esc(x.state)+'</dd></div></dl>'
}
function body(x,title='개요'){return '<section class="doc-block description"><h2>'+esc(title)+'</h2><p>'+esc(x.body)+'</p></section>'}
function log(title,items,cls=''){return items?.length?'<section class="doc-block log '+cls+'"><h2>'+esc(title)+'</h2><ol>'+items.map(([t,d])=>'<li><strong>'+esc(t)+'</strong><p>'+esc(d)+'</p></li>').join('')+'</ol></section>':''}
function incident(x){if(x.archive)return '';return x.incidentRedacted?'<section class="doc-block incident"><h2>사건·사고</h2><p class="redacted-incident">[검열됨]</p></section>':log('사건 일지',x.incident,'incident')}
function research(x){
 const a=x.research
 return a?'<section class="doc-block research-file"><div class="research-head"><h2>연구 기록</h2><div class="research-ident"><span class="mono">'+esc(a.id)+'</span><span>연구 책임자 <strong>'+esc(a.lead)+'</strong></span></div></div><ol>'+a.entries.map(([t,d])=>'<li><strong class="mono">'+esc(t)+'</strong><p>'+esc(d)+'</p></li>').join('')+'</ol></section>':''
}
function contain(x){if(x.archive?.replaceContain)return '';return log('격리 일지',x.contain,'contain')}
function memo(x){if(x.archive)return '';return x.memo?'<aside class="doc-block memo"><h2>담당 연구원 메모</h2><p>'+esc(x.memo)+'</p></aside>':''}
function note(x,title='특이사항'){return x.note?'<section class="doc-block note"><h2>'+esc(title)+'</h2><blockquote>'+esc(x.note)+'</blockquote></section>':''}
function foot(x){return '<div class="doc-end mono"><span>AOB / SECTOR 02</span><span>'+esc(x.code)+'</span><a href="index.html#entities">기록 목록</a></div>'}
function archiveEntries(entries,kind){
 if(!entries?.length)return ''
 return '<ol class="archive-entries">'+entries.map(([label,text])=>{
  const vertical=text==='[검\n열\n됨]'
  return '<li class="'+(vertical?'archive-redacted-row':kind==='interview'&&label==='개체'?'interview-entity':'')+'">'+(label?'<strong class="archive-row-label">'+esc(label)+'</strong>':'')+'<p'+(vertical?' class="vertical-redaction"':'')+'>'+esc(text)+'</p></li>'
 }).join('')+'</ol>'
}
function archiveSection(s){
 const kind=s.kind||'standard'
 if(kind==='destroyed')return '<div class="archive-destroyed"><span>'+esc(s.text)+'</span><strong>파기</strong></div>'
 if(kind==='status')return '<div class="archive-status"><span>'+esc(s.text)+'</span><strong>없음</strong></div>'
 if(kind==='stamp')return '<div class="unit-imprint" role="img" aria-label="'+esc(s.lines.join(' '))+' 직인">'+s.lines.map(line=>'<div aria-hidden="true">'+Array.from(line,ch=>'<span>'+esc(ch)+'</span>').join('')+'</div>').join('')+'</div>'
 if(kind==='attached-note')return '<aside class="attached-note"><p>'+esc(s.text)+'</p></aside>'
 if(kind==='erased')return '<section class="archive-erased" aria-label="말소된 기록">'+Array.from({length:s.count},()=>'<span>[기록 말소]</span>').join('')+'</section>'
 if(kind==='cutoff')return '<section class="archive-cutoff"><p>'+esc(s.text)+'<span class="cutoff-noise" role="img" aria-label="잡음과 함께 녹음이 끊김"></span></p></section>'
 if(kind==='corrupted')return '<section class="archive-corrupted">'+s.lines.map(line=>'<p>'+esc(line)+'</p>').join('')+'</section>'
 if(kind==='purified')return '<section class="archive-purified"><p>'+esc(s.text)+'</p></section>'
 const title=s.title?'<h2>'+esc(s.title)+'</h2>':''
 return '<section class="doc-block archive-part archive-'+kind+'">'+
  (title||s.label?'<div class="archive-part-head">'+title+(s.label?'<span class="archive-label">'+esc(s.label)+'</span>':'')+'</div>':'')+
  (s.before?'<p class="archive-time-marker">'+esc(s.before)+'</p>':'')+
  (s.text?'<p class="archive-text">'+esc(s.text)+'</p>':'')+
  (s.reply?'<p class="archive-reply">'+esc(s.reply)+'</p>':'')+
  archiveEntries(s.entries,kind)+(s.after?'<p class="archive-time-marker">'+esc(s.after)+'</p>':'')+'</section>'
}
function archiveFile(x){
 const a=x.archive
 if(!a)return ''
 return '<div class="record-attachments">'+(a.staff?'<div class="archive-staff">'+(a.staff[0]?'<span>'+esc(a.staff[0])+'</span>':'')+'<strong>'+esc(a.staff[1])+'</strong></div>':'')+
 (x.key==='market'?archiveSection(a.sections[0])+'<div class="filing-row"><div class="filing-fields">'+a.sections.slice(1,3).map(archiveSection).join('')+'</div>'+archiveSection(a.sections[3])+'</div>':a.sections.map(archiveSection).join(''))+'</div>'
}
function doc(x,html){return '<div class="dossier theme-'+x.theme+'">'+html+archiveFile(x)+foot(x)+'</div>'}
const field=(label,value)=>'<div class="field"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong></div>'
const layouts={
 fallen:x=>doc(x,'<div class="fallen-hero"><div class="fallen-intro">'+identity(x,'HERO / ARCHIVE')+state(x)+'</div>'+picture(x,'fallen-photo')+'<div class="fracture-rule" aria-hidden="true"></div></div><div class="fell-columns"><div>'+body(x,'이상성')+'</div><div>'+contain(x)+'</div></div>'+research(x)+'<div class="split-logs">'+incident(x)+memo(x)+'</div>'),
 fog:x=>doc(x,'<div class="fog-mist" aria-hidden="true"></div><div class="fog-cover">'+picture(x)+identity(x,'현장 교신 기록')+'</div>'+state(x)+'<div class="fog-report">'+body(x,'확산 현황')+incident(x)+contain(x)+memo(x)+'</div>'),
 contract:x=>doc(x,'<div class="contract-paper"><div class="contract-head">'+identity(x,'계약 문서 분류')+picture(x)+'</div><div class="contract-terms"><span>계약의 이행</span><strong>절대적</strong><span>징수 가치</span><strong>10배</strong></div>'+body(x,'제1항 · 이상성')+state(x)+contain(x)+'<div class="contract-seal">AOB<br>기록 보관</div>'+memo(x)+'</div>'),
 network:x=>doc(x,'<div class="terminal-window"><div class="terminal-bar mono"><span>WORLD NETWORK / ALPHA-015</span><span>수신 중</span></div><div class="terminal-core">'+identity(x,'수신된 개체 기록')+'<div class="broadcast" aria-hidden="true">'+Array.from({length:7},(_,i)=>'<span style="--i:'+i+'">ALPHA-015 &nbsp; 망각자</span>').join('')+'</div></div>'+picture(x,'new-evidence network-evidence')+state(x)+body(x,'기록 본문')+'</div><div class="network-logs">'+incident(x)+contain(x)+memo(x)+'</div>'),
 wander:x=>doc(x,'<div class="wander-space"><div class="orbit" aria-hidden="true"><i></i><i></i><i></i><b></b></div>'+identity(x,'세계 간 표류 기록')+'<div class="world-connection"><div>독자적 세계</div><div class="broken-path"><span>귀환 경로 불명</span></div><div>현 세계</div></div></div>'+picture(x,'new-evidence wander-evidence')+'<div class="wander-text">'+body(x)+state(x)+contain(x)+memo(x)+'</div>'),
 paper:x=>doc(x,'<div class="sealed-sheet"><div class="sheet-mark mono">PENTARCH / ACCESS RESTRICTED</div>'+identity(x)+picture(x,'paper-image')+'<div class="paper-demo"><span>문장의 진술</span><del>참</del><strong>거짓</strong><small>이상성의 개념도</small></div>'+body(x)+state(x)+contain(x)+memo(x)+'</div>'),
 fox:x=>doc(x,'<div class="wanted-sheet"><div class="wanted-photo">'+picture(x)+'<div class="wanted-stamp">미확보</div></div><div class="wanted-brief">'+identity(x,'확보 대상 / FDU')+state(x)+body(x,'대상 특성')+'</div></div><div class="split-logs">'+incident(x)+contain(x)+memo(x)+'</div>'),
 market:x=>doc(x,'<div class="market-corridor">'+picture(x)+identity(x,'공간 관측 기록')+'</div><div class="market-route"><div>통제 중인 마트</div><div class="route-arrow" aria-hidden="true">···</div><div class="endless">무한공간<small>일반 경로로 탈출 불가</small></div><div class="route-arrow" aria-hidden="true">···</div><div>차원 이동</div></div>'+state(x)+'<div class="market-report">'+body(x)+contain(x)+memo(x)+'</div>'),
 companion:x=>doc(x,'<div class="approach-head">'+identity(x,'접근 추적 기록')+state(x)+'</div><div class="approach-sequence" aria-label="접근 속도가 매일 두 배로 증가함">'+[1,2,4,8].map((n,i)=>'<div><div class="approach-pic" style="--magnify:'+(.75+i*.44)+'"><img src="img/shadow.webp" alt=""></div><span>접근 속도 ×'+n+'</span></div>').join('')+'</div><p class="diagram-caption">일자별 접근 속도 변화 · 모식도</p><div class="split-logs">'+body(x)+incident(x)+contain(x)+memo(x)+'</div>'),
 keeper:x=>doc(x,'<div class="bio-head">'+identity(x,'생체 이상현상 분석')+state(x)+'</div><div class="bio-specimen">'+picture(x)+'<div class="bio-facts">'+field('편입 후 의식','유지')+field('편입 후 능력','유지')+field('신체 통제권','상실')+'</div></div><div class="bio-body">'+body(x,'관측 소견')+contain(x)+memo(x)+'</div>'),
 dream:x=>doc(x,'<div class="sleep-chart" aria-hidden="true">'+Array.from({length:48},(_,i)=>'<i style="--h:'+(18+(i*13%37))+'px"></i>').join('')+'</div><div class="dream-layout"><div>'+identity(x,'수면 관측 자료')+state(x)+body(x,'연구 소견')+'</div>'+picture(x)+'</div><p class="diagram-caption">수면 관측 파형 · 모식도</p><div class="dream-logs">'+contain(x)+memo(x)+'</div>'),
 fighter:x=>doc(x,'<div class="fighter-header">'+identity(x,'전투형 개체 대응 기록')+state(x)+'</div><div class="fighter-preview">'+picture(x)+'<div class="fighter-facts">'+field('사망','불가')+field('제압','행동불능 가능')+field('회복','재활동 가능')+'</div></div><div class="split-logs">'+body(x,'이상성')+contain(x)+memo(x)+'</div>'),
 renegade:x=>doc(x,'<div class="renegade-file"><div class="renegade-terminal mono"><span>AOB / LURU</span><span>활동 봉쇄 중</span></div><div class="renegade-head">'+identity(x,'자율 인공지능 격리 기록')+picture(x)+'</div>'+state(x)+body(x,'개체 정보')+'<div class="renegade-limits">'+field('독자적 활동','불가')+field('봉쇄 담당','루루')+'</div>'+contain(x)+memo(x)+'</div>'),
 greeting:x=>doc(x,'<div class="greeting-case">'+identity(x,'목격 보고서')+state(x)+'<div class="greeting-evidence">'+picture(x,'new-evidence montage-evidence')+'<div class="greeting-report">'+body(x,'관측 소견')+incident(x)+'</div></div>'+memo(x)+'</div>'),
 affiliated:x=>doc(x,'<div class="affiliated-head">'+identity(x,x.affiliation)+state(x)+'</div><div class="affiliated-case'+(x.media?' has-evidence':'')+'">'+picture(x)+'<div>'+body(x,'개체 정보')+contain(x)+'</div></div>'),
 savior:x=>doc(x,'<div class="savior-cover">'+picture(x)+'<div class="savior-text">'+identity(x,'확산 관측 기록')+'</div></div><div class="savior-process"><span>인간</span><span>변환</span><span>구원의 전파</span></div>'+state(x)+'<div class="split-logs">'+body(x)+incident(x)+contain(x)+memo(x)+'</div>'+(x.secondaryMedia?picture({media:x.secondaryMedia,mediaLabel:x.secondaryMediaLabel,mediaNote:x.secondaryMediaNote},'new-evidence savior-secondary'):'')),
 watcher:x=>doc(x,'<div class="watcher-void">'+picture(x)+identity(x,'원거리 관측')+'</div><div class="watcher-facts">'+field('적대 행위','확인되지 않음')+field('대응','불가')+field('목적','확인되지 않음')+'</div><div class="watcher-body">'+state(x)+body(x)+memo(x)+'</div>'),
 eheradiya:x=>doc(x,'<div class="ritual-sheet"><div class="ritual-border"><div class="ritual-top mono">AOB / 태백 인근 관측 기록</div>'+identity(x)+picture(x,'new-evidence ritual-art')+'<div class="ritual-display"><span>대응절차</span><strong>얼쑤</strong><span>시행 중</span></div>'+body(x)+state(x)+incident(x)+contain(x)+memo(x)+'</div></div>'),
 banquet:x=>doc(x,'<div class="banquet-intro">'+identity(x,'행사 관찰 기록')+state(x)+'</div>'+picture(x,'new-evidence banquet-evidence')+'<div class="banquet-table" aria-label="참가자 10명과 추가된 사회자 1명"><div class="table-cloth"><span>만찬회</span><small>참가자 10명</small></div>'+Array.from({length:10},(_,i)=>'<span class="seat" style="left:'+(50+39*Math.sin(i*Math.PI/5))+'%;top:'+(50+40*Math.cos(i*Math.PI/5))+'%">'+String(i+1).padStart(2,'0')+'</span>').join('')+'<span class="host-seat">사회자</span></div><div class="banquet-count"><span>개회 전 <b>10</b></span><span>개회 후 <b>11</b></span><span>당시 위화감 <b>없음</b></span></div>'+body(x)+incident(x)+memo(x)),
 last:x=>doc(x,'<div class="last-layout last-evidence-layout"><div class="last-copy">'+identity(x,'열람 제한')+state(x)+'</div><figure class="doc-photo new-evidence last-evidence"><div class="last-photo-wrap"><img src="img/'+esc(x.media)+'.webp" alt="'+esc(x.mediaLabel)+'"><button class="last-photo-note" aria-label="문 앞의 메모 열람" type="button" aria-controls="last-memo" aria-expanded="false"></button></div><figcaption>'+esc(x.mediaLabel)+'</figcaption></figure><details class="last-memo" id="last-memo"><summary>문 앞의 메모 열람</summary><blockquote>'+esc(x.note)+'</blockquote></details><div class="last-copy">'+body(x)+incident(x)+'</div></div>'),
 gambler:x=>doc(x,'<div class="ledger-head">'+identity(x,'이상성 및 자금 관련 기록')+state(x)+'</div>'+picture(x,'new-evidence gambler-evidence')+'<div class="ledger">'+[['01','100%'],['02','100%'],['03','100%'],['04','50%'],['05','25%'],['06','12.5%']].map(([n,v],i)=>'<div class="'+(i<3?'fixed-win':'falling-win')+'"><span>'+n+'회</span><strong>'+v+'</strong></div>').join('')+'<small>회차별 승률</small></div><div class="split-logs">'+body(x)+incident(x)+note(x,'자금 관련 분류')+memo(x)+'</div>'),
 house:x=>doc(x,'<div class="case-paper"><div class="case-header">'+identity(x,'주거 관련 민원 대조')+state(x)+'</div>'+picture(x,'new-evidence house-evidence')+'<div class="social-map"><span>사회</span><div class="social-line"></div><div class="residence">거주자</div><div class="social-line"></div><span>주변 인물</span></div><div class="time-strip"><span>입주</span><span>거주 기간 증가</span><span>혐오 심화</span></div>'+body(x,'상관관계 기록')+incident(x)+memo(x)+'</div>'),
 moe:x=>doc(x,'<div class="moe-sheet">'+identity(x,'일본 / 접촉 경과 기록')+picture(x,'new-evidence moe-evidence')+state(x)+'<div class="contact-days">'+Array.from({length:7},(_,i)=>'<div class="'+(i===6?'contact-fatal':'')+'"><span>'+String(i+1).padStart(2,'0')+'일</span><strong>'+(i===6?'발현':'접촉')+'</strong></div>').join('')+'</div>'+body(x,'이상성')+incident(x)+memo(x)+'</div>'),
 dont:x=>doc(x,'<div class="dont-wall" aria-hidden="true">'+Array.from({length:12},()=>'<div>하지마 하지마 하지마 하지마 하지마</div>').join('')+'</div><div class="dont-file">'+identity(x)+state(x)+'<section class="doc-block"><h2>개요</h2><p>하지 마. 하지 말라고</p></section><section class="doc-block"><h2>설명</h2><p>...</p></section>'+note(x)+memo(x)+'</div>'),
 unanswerable:x=>doc(x,'<div class="black-file"><div class="black-header mono">PENTARCH / B10F</div>'+identity(x)+picture(x,'new-evidence damaged-evidence')+'<div class="redacted-fields"><span>개체 식별</span><b>████████</b><span>존재 여부</span><b>불명</b><span>관련 기록</span><a href="'+anomalyHref(originRecord)+'">SIGMA-000</a></div>'+body(x)+state(x)+contain(x)+'</div>'),
 origin:x=>originLayout(x)
}
// SIGMA is a historical threshold, not a confirmed entity or causal explanation.
function originLayout(x){
 const pen=x.comments.map(([id,line])=>{
  const redacted=id==='PEN02',missing=id==='PEN05',presence=id==='PEN04'
  return '<div class="sigma-comment'+(redacted?' sigma-redacted':missing?' sigma-missing':presence?' sigma-presence':'')+'"><dt class="mono">'+esc(id)+'</dt><dd>'+esc(line)+'</dd></div>'
 }).join('')
 const dots=Array.from({length:100},(_,i)=>'<i'+(i<x.awakeningPercent?' class="sigma-lit"':'')+'></i>').join('')
 return doc(x,
 '<div class="sigma-document"><div class="sigma-bar mono"><span>AOB / PENTARCH</span><span>최초 기록 · 별도 보관</span></div>'+
 '<header class="sigma-hero"><div class="sigma-image" aria-hidden="true"></div><div class="sigma-horizon" aria-hidden="true"></div><div class="sigma-hero-title"><div class="sigma-code mono">'+esc(x.code)+'</div><h1>'+esc(x.name)+'</h1><p>'+esc(x.summary)+'</p></div>'+
 '<div class="sigma-awakening"><span class="sigma-stat-label">특수능력 각성 인구</span><strong class="sigma-percent mono"><span>약</span> '+esc(x.awakeningPercent)+'<small>%</small></strong><div class="sigma-matrix" aria-hidden="true">'+dots+'</div></div></header>'+
 '<div class="sigma-threshold" aria-label="시초를 기점으로 특수능력 각성, 초현상 및 초월개체 출현이 동시에 관측됨"><div class="sigma-unknown"><span>기원</span><strong>불명</strong></div><div class="sigma-point"><b>시초</b><i aria-hidden="true"></i></div><div class="sigma-outcomes"><span>특수능력 각성</span><span>초현상 출현</span><span>초월개체 출현</span></div></div>'+
 '<div class="sigma-content">'+body(x)+
 '<section class="sigma-features"><h2>특이사항</h2><p>'+esc(x.note)+'</p><p>'+esc(x.rankAssessment)+'</p></section>'+
 '<section class="sigma-risk"><h2>통제 이탈 시 위험 평가</h2><div class="sigma-ranks">'+x.ranks.map(([rank,risk])=>'<div class="sigma-rank sigma-rank-'+rank.toLowerCase()+'"><strong class="mono">'+esc(rank)+'</strong><p>'+esc(risk)+'</p></div>').join('')+'</div></section>'+
 '<section class="sigma-memos"><h2>메모 <span class="mono">PENTARCH</span></h2><dl>'+pen+'</dl></section>'+
 '<div class="sigma-related"><span>연관 문서</span><a class="related-record" href="'+anomalyHref(anomalies.find(a=>a.key==='unanswerable'))+'">DELTA-666 · 대처불가</a><p>구체적인 연관성은 불명.</p></div></div></div>'+
 '<div class="sigma-echo" aria-hidden="true"><span class="mono">PEN04</span><span>동시에 이곳에도 존재하지.</span></div>')
}
function observeSigma(){
 const row=q('.sigma-presence'),echo=q('.sigma-echo')
 if(!row||!echo||typeof IntersectionObserver==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){
   observer.disconnect()
   if(document.hidden)return
   echo.classList.add('sigma-echo-visible')
   signalFX.trigger('tear')
   setTimeout(()=>echo.classList.remove('sigma-echo-visible'),1750)
  }
 },{threshold:.7})
 observer.observe(row)
}
function observeCutoff(){
 const el=q('.cutoff-noise')
 if(!el||typeof IntersectionObserver==='undefined')return
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){
   observer.disconnect()
   el.classList.add('on-air')
   signalFX.trigger('tear')
  }
 },{threshold:.6})
 observer.observe(el)
}
function openRecord(){
 mount.innerHTML=layouts[r.theme](r)
 if(r.key==='wrong')observeCutoff()
 if(r.key==='origin')observeSigma()
 if(r.key==='last'){
  const trigger=q('.last-photo-note'), memo=q('#last-memo')
  if(trigger&&memo){
   trigger.onclick=()=>{
    memo.open=true
    trigger.setAttribute('aria-expanded','true')
    memo.querySelector('summary').focus({preventScroll:true})
    memo.scrollIntoView({block:'nearest',behavior:'auto'})
   }
   memo.addEventListener('toggle',()=>trigger.setAttribute('aria-expanded',String(memo.open)))
  }
 }
 q('.record-bottom').hidden=false
 signalFX.setContext('record:'+r.key,r.security||(r.grade==='DELTA'?'delta':'ambient'),true)
}
function renderGate(){
 const gate=r.archive?.gate
 if(!gate){openRecord();return}
 q('.record-bottom').hidden=true
 signalFX.setContext('gate:'+r.key,'ambient')
 const enter=()=>{openRecord();signalFX.trigger('tear')}
 if(gate==='warning'){
  mount.innerHTML='<div class="record-gate gate-warning"><div class="gate-code mono">'+esc(r.code)+'</div><div class="gate-symbol" aria-hidden="true">!</div><h1>[심각한 정신적 피해 주의 요망]</h1><p>접속하시겠습니까?</p><div class="gate-actions"><button type="button" id="gate-yes">YES</button><a href="index.html#entities">NO</a></div></div>'
  q('#gate-yes').onclick=enter
 }else{
  mount.innerHTML='<div class="record-gate gate-password"><div class="gate-code mono">'+esc(r.code)+'</div><h1>경고. 보안 인가 H급 이상만 열람할 수 있습니다.</h1><form id="gate-form"><label for="gate-pass">H급 열람 인가 코드를 입력하십시오</label><div class="gate-input-row"><input id="gate-pass" type="text" autocomplete="off" spellcheck="false" inputmode="text" maxlength="6" pattern="[Hh]-[0-9]{4}" placeholder="H-0000" required aria-describedby="gate-hint"><button type="submit">접속</button></div><p id="gate-hint">열람용 임시 인가 코드 · H-0000 형식</p><p id="gate-result" role="status" aria-live="polite"></p></form><a class="gate-back" href="index.html#entities">기록 목록</a></div>'
  let failures=0
  q('#gate-form').onsubmit=e=>{
   e.preventDefault()
   failures++
   const field=q('#gate-pass'),status=q('#gate-result')
   field.value=''
   if(failures>=5){
    field.disabled=true
    q('#gate-form button').disabled=true
    status.textContent='비정상적인 접근 요청… 시스템 오류. 정상화. 접속 허용.'
    status.classList.add('access-override')
    signalFX.trigger('tear')
    setTimeout(enter,2200)
   }else{
    status.textContent='인가 확인 실패 ('+failures+'/5)'
    field.focus()
   }
  }
 }
}
if(!r){
 mount.innerHTML='<div class="dossier missing-record"><h1>기록을 찾을 수 없습니다.</h1><a class="record-return" href="index.html#entities">목록으로 돌아가기</a></div>'
 q('.record-bottom').hidden=true
}else{
 document.title='AOB — '+r.name+' / '+r.code
 document.body.dataset.record=r.theme
 q('#crumb').textContent=r.code
 const i=anomalyRecords.indexOf(r), prev=anomalyRecords[(i+anomalyRecords.length-1)%anomalyRecords.length],next=anomalyRecords[(i+1)%anomalyRecords.length]
 q('#record-prev').href=anomalyHref(prev);q('#record-prev').textContent='이전 · '+prev.name
 q('#record-next').href=anomalyHref(next);q('#record-next').textContent='다음 · '+next.name
 const picker=q('#record-picker');picker.innerHTML=anomalyRecords.map(a=>'<option value="'+esc(a.key)+'">'+esc(a.name)+' · '+esc(a.code)+'</option>').join('')
 picker.value=r.key;picker.onchange=()=>location.assign(anomalyHref(anomalyRecords.find(a=>a.key===picker.value)))
 renderGate()
}
