const id=new URLSearchParams(location.search).get('id')
const d=departmentRecords.find(r=>r.id===id)||departmentRecords[0]
const e=deptEscape
const img=(key,alt='',cls='')=>'<img'+(cls?' class="'+cls+'"':'')+' src="img/'+e(key)+'.webp" alt="'+e(alt)+'">'
const t=(title,text)=>'<section class="dept-copy"><h2>'+e(title)+'</h2><p>'+e(text)+'</p></section>'
const headingBlock=(sub='')=>'<div class="dept-title"><p class="mono">'+e(d.en)+'</p><h1>'+e(d.name)+'</h1>'+(sub?'<p class="dept-subtitle">'+e(sub)+'</p>':'')+'</div>'
const member=p=>'<a class="dept-person" href="index.html?person='+encodeURIComponent(p[0])+'#people">'+img(p[3],p[0])+'<div><span class="mono">'+e(p[2])+'</span><strong>'+e(p[0])+'</strong></div></a>'
const memberList=(rows=departmentMembers(d),title='소속 인원 기록')=>'<section class="dept-roster"><h2>'+e(title)+'</h2><div class="dept-member-grid">'+rows.map(member).join('')+'</div></section>'
const view=(key,label)=>'<a class="dept-crosslink" href="'+departmentHref(key)+'">'+e(label)+'</a>'
const floorLink='<a class="dept-crosslink" href="index.html#base">시설 기록 열람</a>'
const flow=steps=>'<div class="dept-flow">'+steps.map(step=>'<div>'+e(step)+'</div>').join('')+'</div>'
const teamInfo=[
 {name:'허스키',en:'HUSKY',media:'husky',desc:'정신 오염 · 감염 · 방사능 대응. 헬기로 현장에 투입된다.'},
 {name:'크레이지',en:'CRAZY',media:'crazy',desc:'차량을 이용해 현장에 진입한다.'},
 {name:'위치스',en:'WITCHES',media:'witches',desc:'세 명의 대원으로 구성된 외부 작전 분대.'}
]
const layouts={
 origin:()=>'<div class="dept-cover origin-cover'+(d.bannerHidden?' banner-hidden':'')+'">'+(d.bannerHidden?'':img(d.image,'이상현상에 대응하는 세계'))+headingBlock('이상현상 작전기구')+'</div><div class="dept-columns">'+t('설립 배경',d.intro)+t('조직의 지위',d.detail)+'</div><div class="dept-related">'+view('pentarch','최고 의사결정기구')+view('administration','제2구역 운영')+'</div>',
 pentarch:()=>'<div class="pentarch-cover">'+img(d.image,'팬타치의 다섯 자리')+'<div>'+headingBlock('다섯 개의 자리')+'<p>'+e(d.intro)+'</p></div></div><section class="dept-roster pentarch-roster"><h2>인원 대조 결과</h2><div class="pentarch-seats">'+departmentMembers(d).map(member).join('')+'</div></section><div class="dept-related">'+floorLink+view('administration','기지행정처')+'</div>',
 administration:()=>'<div class="dept-cover admin-cover">'+img(d.image,'제2구역 행정처 심의')+headingBlock('제2구역 의결 기록')+'</div><div class="admin-document"><div class="admin-sheet">'+t('기지 운영 및 심의',d.intro)+'<section class="dept-copy"><h2>회의 속기록 · DELTA-002</h2><p>'+e(d.detail)+'</p></section></div>'+memberList()+'</div><div class="dept-related">'+view('pentarch','팬타치')+'<a class="dept-crosslink" href="index.html#entities">이상개체 기록</a></div>',
 'public-affairs':()=>'<div class="press-layout"><div class="press-copy">'+headingBlock('히어로가 돌아오지 않을 때')+'<p>'+e(d.intro)+'</p></div>'+img(d.image,'대외 보도 현장')+'</div><section class="dept-copy"><h2>사건 처리 흐름</h2>'+flow(['시민 신고','히어로 초동 대응','대외관리국 판단','FDU 외부 대응','대외 보도 관리'])+'</section><section class="press-disclosure"><h2>언론에 전달되는 이야기</h2><p>'+e(d.detail)+'</p><a class="dept-crosslink" href="affiliations.html?faction=hero">히어로연합 기록</a></section>'+memberList(),
 fdu:()=>'<div class="dept-cover fdu-cover">'+img(d.image,'허스키 외부 작전 투입')+headingBlock('외부대응부대')+'</div><section class="dept-copy"><h2>작전 임무</h2><p>'+e(d.detail)+'</p></section><div class="fdu-teams">'+teamInfo.map(team=>'<section class="fdu-team" data-team="'+team.name+'"><div class="team-shot">'+img(team.media,team.name+' 작전 기록')+'<div><span class="mono">'+team.en+'</span><h2>'+team.name+'</h2></div></div><p>'+e(team.desc)+'</p><div class="dept-member-grid">'+departmentMembers(d).filter(p=>p[1]===team.name).map(member).join('')+'</div></section>').join('')+'</div><div class="dept-related">'+view('public-affairs','대외관리국')+view('riu','기지 내부 대응 · RIU')+'</div>',
 riu:()=>'<div class="riu-board'+(d.bannerHidden?' banner-hidden':'')+'">'+headingBlock('신속대응부대')+(d.bannerHidden?'':img(d.image,'RIU 내부대응 기록'))+'<div class="riu-alert"><span class="mono">OPERATION SCOPE</span><strong>기지 내부</strong><p>외부 투입 불가 · 외부 사태는 FDU 소관</p></div></div>'+t('내부 대응',d.intro)+memberList()+'<div class="dept-related">'+floorLink+view('fdu','외부대응부대')+'</div>',
 isu:()=>'<div class="isu-document"><div class="isu-visual">'+img(d.image,'ISU 인원 기록')+'</div><div class="isu-brief">'+headingBlock('내부 보안')+'<div class="isu-banner mono">RESTRICTED / INTERNAL SECURITY</div><p>'+e(d.intro)+'</p></div></div>'+memberList()+'<div class="dept-related">'+view('security','보안실')+view('riu','RIU')+'</div>',
 security:()=>'<div class="security-grid">'+img(d.image,'제2구역 출입 보안 시설')+'<div>'+headingBlock('시설 경비')+'<p>'+e(d.intro)+'</p></div></div><section class="dept-copy"><h2>연계 부서</h2><p>'+e(d.detail)+'</p><div class="dept-related">'+view('riu','RIU')+view('isu','ISU')+floorLink+'</div></section>'+memberList(),
 intelligence:()=>'<div class="intel-board"><div>'+headingBlock('현장 기록 분석')+'<p>'+e(d.intro)+'</p><p>'+e(d.detail)+'</p></div>'+img(d.image,'확보된 현장 녹음 자료')+'</div><section class="dept-copy"><h2>대조 자료</h2>'+flow(['신고 기록','교신 기록','현장 영상'])+'</section>'+memberList(departmentMembers(d),'정보국 국장 · 부국장'),
 research:()=>'<div class="research-layout"><div>'+headingBlock('이상현상 조사')+'<p>'+e(d.intro)+'</p></div>'+img(d.image,'연구분석부 연구 시설')+'</div><div class="research-document">'+t('분류 체계',d.detail)+'<a class="dept-crosslink" href="index.html#entities">이상개체 기록 열람</a></div>'+memberList(),
 luru:()=>'<div class="luru-interface">'+img(d.image,'기록관리 AI 루루')+'<div>'+headingBlock('AOB 기록관리 AI')+'<p>'+e(d.intro)+'</p><p>'+e(d.detail)+'</p></div></div>'+memberList(departmentMembers(d),'시스템 프로필')+'<div class="dept-related"><a class="dept-crosslink" href="index.html#home">내부 기록망 홈</a></div>'
}
document.title='AOB — '+d.name
document.querySelector('#dept-crumb').textContent=d.name
document.body.dataset.department=d.theme
document.querySelector('#dept-main').innerHTML='<div class="department-dossier" data-theme="'+d.theme+'">'+layouts[d.id]()+'</div>'
const picker=document.querySelector('#department-picker')
picker.innerHTML=departmentRecords.map(x=>'<option value="'+x.id+'"'+(x.id===d.id?' selected':'')+'>'+e(x.name)+'</option>').join('')
picker.onchange=()=>location.assign(departmentHref(picker.value))
