// In-universe reception disturbance. Read-only visuals; never changes records.
const signalFX = (() => {
 const profiles = {
  ambient: {interval:[20000,60000], amplitude:1, opacity:.09, duration:[210,290], weights:[58,23,12,5,2]},
  protected: {interval:[12000,26000], amplitude:2, opacity:.12, duration:[230,310], weights:[38,26,18,11,7]},
  delta: {interval:[7000,15000], amplitude:2, opacity:.16, duration:[250,330], weights:[26,26,21,15,12]},
  critical: {interval:[3500,8500], amplitude:3, opacity:.20, duration:[260,360], weights:[20,22,20,17,21]}
 }
 const modes=['scan','tear','chroma','drop','alert']
 const notices={
  drop:{code:'SIGNAL INTERRUPTED',title:'신호 단절',detail:'수신 데이터 재동기화 중'},
  alert:{code:'UNAUTHORIZED ACCESS',title:'미인가 접속 감지',detail:'접근 권한 재검증 중'}
 }
 const body=document.body, noticesDOM=[...document.querySelectorAll('.signal-event')]
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)')
 const choose=(a,b)=>Math.round(a+Math.random()*(b-a))
 let key='archive',level='ambient',next=0,end=0,last=-Infinity,previousMode=''
 const allowed=()=>!reduce.matches&&!document.hidden&&!!profiles[level]
 function pickMode(p){
  // Prevent the very same disturbance from dominating a session.
  const weights=p.weights.map((w,i)=>modes[i]===previousMode?w*.25:w)
  let r=Math.random()*weights.reduce((a,b)=>a+b,0)
  let i=0
  while(i<weights.length-1&&r>=weights[i])r-=weights[i++]
  previousMode=modes[i]
  return previousMode
 }
 function finish(){
  body.classList.remove('signal-burst')
  delete body.dataset.signalMode
  for(const el of noticesDOM)el.hidden=true
  clearTimeout(end);end=0
 }
 function cancel(){clearTimeout(next);next=0;finish()}
 function schedule(entry=false){
  clearTimeout(next);next=0
  if(!allowed())return
  const p=profiles[level]
  const interval=entry&&level!=='ambient'?choose(650,1350):choose(...p.interval)
  const delay=Math.max(interval,2400-(performance.now()-last))
  next=setTimeout(pulse,delay)
 }
 function pulse(forcedMode){
  clearTimeout(next);next=0
  if(!allowed())return
  finish()
  const p=profiles[level],mode=modes.includes(forcedMode)?forcedMode:pickMode(p),notice=notices[mode]
  const d=mode==='alert'?choose(1050,1400):mode==='drop'?choose(760,1060):mode==='tear'?choose(310,420):mode==='chroma'?choose(280,390):choose(...p.duration)
  const strength=Math.min(4,p.amplitude+(mode==='tear'||mode==='alert'?1:0))
  last=performance.now()
  body.style.setProperty('--signal-ms',d+'ms')
  body.style.setProperty('--signal-shift',strength+'px')
  body.style.setProperty('--signal-opacity',Math.min(.23,p.opacity+(mode==='tear'?.035:0)))
  body.style.setProperty('--signal-band',choose(15,76)+'%')
  body.style.setProperty('--signal-band2',choose(22,87)+'%')
  body.dataset.signalMode=mode
  if(notice){
   for(const el of noticesDOM){
    el.querySelector('.signal-event-code').textContent=notice.code
    el.querySelector('strong').textContent=notice.title
    el.querySelector('span').textContent=notice.detail
    el.hidden=false
   }
  }
  body.classList.add('signal-burst')
  end=setTimeout(finish,d+35)
  schedule()
 }
 function setContext(id,newLevel='ambient',entry=false){
  if(key===id&&level===newLevel)return
  cancel();key=id;level=newLevel;schedule(entry)
 }
 function record(row,person){
  const [name,code]=row
  let grade='ambient'
  if(person){
   if(name==='PEN03')grade='critical'
   else if(code==='팬타치')grade='protected'
  }else if(/^SIGMA-/.test(code)){grade='critical'}
  else if(/^DELTA-/.test(code)){grade='delta'}
  setContext('record:'+name,grade,true)
 }
 reduce.addEventListener('change',()=>{cancel();schedule()})
 document.addEventListener('visibilitychange',()=>{cancel();schedule()})
 window.addEventListener('pagehide',cancel)
 window.addEventListener('pageshow',()=>{cancel();schedule()})
 schedule()
 return {setContext,record,trigger:mode=>{if(allowed())pulse(mode)}}
})()
