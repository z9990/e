// Department directory, using the established archive descriptions and profiles.
const departmentRecords=[
 {id:'origin',name:'설립 배경',en:'ANOMALY OPERATIONS BODY',theme:'origin',image:'command-center',groups:[],intro:departments[0][4],detail:departments[0][5],short:'AOB의 설립과 존재 목적',type:'기관 개요'},
 {id:'pentarch',name:'팬타치',en:'PENTARCH',theme:'pentarch',image:'pentarch',groups:['팬타치'],intro:departments[6][4],detail:departments[6][5],short:'최고 의사결정기구',type:'지휘 · 행정'},
 {id:'administration',name:'기지행정처',en:'SECTOR ADMINISTRATION',theme:'administration',image:'admin',groups:['기지행정처'],intro:departments[5][4],detail:departments[5][5],short:'제2구역 운영 및 의결',type:'지휘 · 행정'},
 {id:'public-affairs',name:'대외관리국',en:'PUBLIC AFFAIRS',theme:'public',image:'press',groups:['대외관리국'],intro:departments[1][4],detail:departments[1][5],short:'사건 초동대응 및 대외 보도 관리',type:'현장 · 대응'},
 {id:'fdu',name:'FDU',en:'FIELD OPERATIONS',theme:'fdu',image:'husky',groups:['허스키','크레이지','위치스'],intro:departments[2][4],detail:departments[2][5],short:'외부대응부대 · 허스키 / 크레이지 / 위치스',type:'현장 · 대응',search:'외부대응부대'},
 {id:'riu',name:'RIU',en:'INTERNAL RESPONSE',theme:'riu',image:'riu-squad',groups:['RIU'],intro:departments[3][4],detail:'격리구역 비상사태 및 기지 내부 소요에 대응한다. 외부 사건에 대한 현장 투입은 FDU의 소관이다.',short:'신속대응부대 · 내부 비상사태 대응',type:'현장 · 대응',search:'신속대응부대'},
 {id:'isu',name:'ISU',en:'INTERNAL SECURITY',theme:'isu',image:'isu',groups:['ISU'],intro:departments[3][5],detail:'내부 기밀 유출과 침투, 보안 위반에 대응하는 조직이다.',short:'내부 보안 · 기밀 유출 및 침투 대응',type:'보안 · 연구 · 정보'},
 {id:'security',name:'보안실',en:'SECURITY',theme:'security',image:'check',groups:['보안실'],intro:'기지 시설의 경비와 출입 보안을 담당한다.',detail:'격리구역의 비상상황에는 RIU가 대응하며, 기밀 유출과 침투는 ISU가 담당한다.',short:'시설 경비 및 출입 관리',type:'보안 · 연구 · 정보'},
 {id:'intelligence',name:'정보국',en:'INTELLIGENCE',theme:'intelligence',image:'tape',groups:['정보국'],intro:'신고 내용과 교신 기록, 현장 영상을 대조한다.',detail:'현장에서 수집한 자료를 분석하여 사건의 경위와 이상현상의 정체를 파악한다.',short:'현장 기록 수집 및 정보 분석',type:'보안 · 연구 · 정보'},
 {id:'research',name:'연구분석부',en:'RESEARCH & ANALYSIS',theme:'research',image:'lab',groups:['연구분석부'],intro:'확보한 이상개체가 어떤 조건에서 반응하는지 조사한다.',detail:departments[4][5],short:'이상개체 연구 및 능력 분류',type:'보안 · 연구 · 정보'},
 {id:'luru',name:'루루',en:'ARCHIVE INTELLIGENCE',theme:'luru',image:'portrait-luru',groups:['AI'],intro:'AOB 데이터베이스의 기록관리 AI.',detail:'기록망 안내와 작전 중 정보 전달을 담당한다.',short:'기록망 및 작전 정보 지원',type:'지원 시스템'}
]
const departmentHref=id=>'department.html?id='+encodeURIComponent(id)
const departmentMembers=d=>people.filter(p=>d.groups.includes(p[1]))
const deptEscape=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function renderDepartmentDirectory(box){
 const lead=departmentRecords[0],types=['지휘 · 행정','현장 · 대응','보안 · 연구 · 정보','지원 시스템']
 const card=d=>'<a class="dept-card'+(d.bannerHidden?' banner-hidden':'')+'" data-dept="'+d.theme+'" href="'+departmentHref(d.id)+'">'+(d.bannerHidden?'':'<img loading="lazy" src="img/'+d.image+'.webp" alt="">')+'<div class="dept-card-copy"><span class="mono">'+deptEscape(d.en)+'</span><strong>'+deptEscape(d.name)+(d.id==='fdu'?' · 외부대응부대':d.id==='riu'?' · 신속대응부대':'')+'</strong><p>'+deptEscape(d.id==='fdu'?'허스키 · 크레이지 · 위치스':d.short)+'</p></div></a>'
 box.innerHTML='<div class="head">'+heading('기관 정보','ORGANIZATION')+'<div class="rule"></div></div><a class="dept-overview'+(lead.bannerHidden?' banner-hidden':'')+'" href="'+departmentHref(lead.id)+'">'+(lead.bannerHidden?'':'<img loading="lazy" src="img/'+lead.image+'.webp" alt="">')+'<div><span class="mono">'+lead.en+'</span><h3>이상현상 작전기구</h3><p>설립 배경 및 제2구역 관할</p><span class="dept-read">기관 개요 열람</span></div></a>'+types.map(type=>'<div class="dept-directory-group"><h3>'+type+'</h3><div class="dept-directory-grid">'+departmentRecords.filter(d=>d.type===type).map(card).join('')+'</div></div>').join('')
}
