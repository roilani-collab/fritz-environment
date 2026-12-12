const $=id=>document.getElementById(id);
function findAPI(){
 for(let start of [window,window.opener]){
  let win=start;
  try{for(let depth=0;win&&depth<12;depth++){if(win.API)return win.API;if(win===win.parent)break;win=win.parent;}}catch{}
 }
 return null;
}
const api=findAPI(), online=api&&String(api.LMSInitialize(''))==='true',storageKey='fritz-environment-v1';
let state={index:0,answers:{},complete:false}, started=false,closed=false;
try{const saved=online?api.LMSGetValue('cmi.suspend_data'):localStorage.getItem(storageKey);if(saved)Object.assign(state,JSON.parse(saved));}catch{}
state.index=Math.max(0,Math.min(screens.length-1,Number(state.index)||0));
if(state.revision===2){
 if(state.index>=2)state.index++;
 state.revision=3;
}else if(state.revision!==3){
 delete state.answers.counts;
 delete state.answers.order;
 state.complete=false;
 state.filmTime=0;
 state.filmDone=false;
 state.revision=3;
 state.index=0;
}
function save(){
 if(online){api.LMSSetValue('cmi.suspend_data',JSON.stringify(state));api.LMSSetValue('cmi.core.lesson_location',screens[state.index].id);api.LMSSetValue('cmi.core.lesson_status',state.complete?'completed':'incomplete');api.LMSSetValue('cmi.core.exit',state.complete?'':'suspend');api.LMSCommit('');}
 else try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}
}
const voice=new Audio(),film=document.querySelector('video');
const chapters=['צריכה נבונה','חיסכון ומיחזור','אחריות סביבתית בעבודה'];
let heard=false,animation=0,session=0,lastPersist=0;
const current=()=>screens[state.index];
const chosen=()=>state.answers[current().id];
function clip(){
 const s=current();
 return s.id+(s.answers&&Number.isInteger(chosen())?'-'+(chosen()+1):'');
}
function mouthShape(open){
 open*=.42;
 const halfWidth=7.8-open*.14;
 return 'M'+(62-halfWidth)+' 82.3 Q62 '+(85.6-open*.34)+' '+(62+halfWidth)+' 82 Q62 '+(85.9+open*.70)+' '+(62-halfWidth)+' 82.3Z';
}
function stopMotion(){
 cancelAnimationFrame(animation);
 document.body.classList.remove('speaking');
 $('mouth')?.setAttribute('d',mouthShape(0));
}
let spokenWords=[],spokenTimes=[],spokenCursor=0;
function revealWords(all=false){
 const time=voice.currentTime;
 while(spokenCursor<spokenWords.length&&(all||time>=spokenTimes[spokenCursor])){
  spokenWords[spokenCursor++].classList.remove('waiting-word');
 }
}
function prepareWords(){
 // Only feedback is narrated after an answer. Keep the question and choices readable.
 const answered=current().answers&&Number.isInteger(chosen());
 const blocks=answered?[$('result')]:[...$('body').querySelectorAll('p'),...$('choices').querySelectorAll('button')];
 spokenWords=[];spokenCursor=0;
 for(const block of blocks){
  const text=block.textContent;
  block.replaceChildren();
  for(const token of text.split(/(\s+)/)){
   if(!token)continue;
   if(/^\s+$/.test(token)){block.append(token);continue}
   const span=document.createElement('span');span.className='spoken-word waiting-word';span.textContent=token;
   block.append(span);spokenWords.push(span);
  }
 }
 spokenTimes=wordTimings[clip()]||[];
 // Never leave text hidden if an incompatible timing file is served from cache.
 if(spokenTimes.length!==spokenWords.length)revealWords(true);
}
function animate(){
 revealWords();
 const values=mouthLevels[clip()]||'';
 const position=voice.currentTime*12;
 const frame=Math.floor(position);
 const first=Number(values[frame])||0;
 const second=Number(values[frame+1])||0;
 const level=first+(second-first)*(position-frame);
 $('mouth')?.setAttribute('d',mouthShape(level));
 animation=requestAnimationFrame(animate);
}
function syncButtons(){
 const s=current(),answered=Number.isInteger(chosen());
 const waiting=s.answers&&!answered&&!heard;
 $('choices').querySelectorAll('button').forEach(b=>b.disabled=answered||waiting);
 $('hint').textContent=s.answers&&!answered&&!waiting?'בחרו תשובה אחת':'';
 $('next').disabled=!started||!heard||state.index===screens.length-1||Boolean(s.answers&&!answered)||(s.id==='film'&&!state.filmDone);
 $('watch').disabled=!heard;
 $('back').disabled=!started||state.index===0;
}
function play(){
 document.documentElement.classList.remove("before-start");
 started=true;
 const id=++session;
 heard=false;
 voice.pause();
 voice.src='voice/'+clip()+'.mp3';
 prepareWords();
 voice.onended=()=>{if(id===session){heard=true;revealWords(true);stopMotion();syncButtons()}};
 voice.play().catch(()=>{if(id===session){revealWords(true);$('hint').textContent='להפעלת הקול לחצו על להשמעה מחדש.'}});
 syncButtons();
}
voice.onplaying=()=>{stopMotion();document.body.classList.add('speaking');animate()};
voice.onpause=stopMotion;
voice.ontimeupdate=()=>revealWords();
voice.onerror=()=>{revealWords(true);$('hint').textContent='להפעלת הקול לחצו על להשמעה מחדש.'};
$('listen').onclick=()=>{if(!started){started=true;render()}play()};
$('begin').onclick=()=>{started=true;render();play()};
function alignTail(){
 const scene=$('scene'),mouth=$('mouth'),tail=$('speechTail');
 if(!mouth||!tail)return;
 const panel=$('panel').getBoundingClientRect();
 const toScene=scene.getScreenCTM().inverse();
 const tip=new DOMPoint(70,82.5).matrixTransform(mouth.getScreenCTM()).matrixTransform(toScene);
 const y=panel.top+panel.height*.62;
 const half=Math.min(12,panel.height*.09);
 const a=new DOMPoint(panel.left+1,y-half).matrixTransform(toScene);
 const b=new DOMPoint(panel.left+1,y+half).matrixTransform(toScene);
 tail.setAttribute('d', 'M'+tip.x+' '+tip.y+'L'+a.x+' '+a.y+'L'+b.x+' '+b.y+'Z');
}
const tailObserver=new ResizeObserver(alignTail);
tailObserver.observe($('scene'));
tailObserver.observe($('panel'));
function render(){
 session++;voice.pause();heard=false;stopMotion();
 const s=current(),answer=chosen(),answered=Number.isInteger(answer);
 const intro=s.id==='welcome'&&!started;
 $('scene').innerHTML=environment(s);
 document.body.dataset.layout=s.answers?'quiz':s.id==='summary'||s.id==='route'?'board':s.art==='printer'?'demo':'speech';
 $('chapters').hidden=!s.chapter;
 $('chapters').replaceChildren();
 if(s.chapter){for(const name of [...chapters,'סיכום']){
 const chip=document.createElement('span');chip.textContent=name;
 if(name===s.chapter||(s.id==='film'&&name==='סיכום'))chip.setAttribute('aria-current','step');
 $('chapters').append(chip)}}
 $('heading').textContent=s.title;
 $('soundNotice').hidden=!intro;
 $('listen').hidden=intro;
 $('body').replaceChildren();$('choices').replaceChildren();$('result').textContent='';$('result').className='';
 if(!intro)for(const text of s.lines||[s.situation]){const para=document.createElement('p');para.textContent=text;$('body').append(para)}
 if(s.answers){
  s.answers.forEach((v,i)=>{const b=document.createElement('button');
    b.textContent=v;
    if(answered&&s.feedback[i].ok){b.className='rightAnswer';b.textContent='תשובה נכונה - '+v}
    else if(answered&&answer===i){b.className='wrongAnswer';b.textContent='תשובה לא נכונה - '+v}
    b.onclick=()=>{if(!heard||Number.isInteger(chosen()))return;state.answers[s.id]=i;save();render();play();$('result').scrollIntoView({block:'nearest'})};
    $('choices').append(b)});
  if(answered){const f=s.feedback[answer];$('result').textContent=f.why;$('result').className=f.ok?'correct':'incorrect'}
 }
 $('watch').hidden=s.id!=='film';
 if(s.id==='summary'&&state.complete){$('result').textContent='השלמתם את הלומדה. תודה על ההשתתפות.';$('result').className='correct'}
 if(document.body.dataset.layout==='speech'){
  const tail=document.createElementNS('http://www.w3.org/2000/svg','path');
  tail.id='speechTail';tail.setAttribute('fill','#fffaf0');$('scene').append(tail);alignTail();
 }
 $('panel').scrollTop=0;syncButtons();
}
function move(n){
 state.index+=n;
 if(current().id==='summary')state.complete=state.filmDone&&screens.every(s=>!s.answers||Number.isInteger(state.answers[s.id]));
 save();render();play();$('heading').focus({preventScroll:true});
}
$('next').onclick=()=>move(1);$('back').onclick=()=>move(-1);
let frontier=0;
function guardSeek(){
 if(film.currentTime>frontier+.35)film.currentTime=frontier;
}
film.onseeking=guardSeek;
film.ontimeupdate=()=>{
 if(!film.seeking&&!film.paused&&film.currentTime<=frontier+1.5)frontier=Math.max(frontier,film.currentTime);
 if(!state.filmDone&&frontier-lastPersist>=2){state.filmTime=frontier;lastPersist=frontier;save()}
};
$('cinema').oncancel=e=>e.preventDefault();
$('watch').onclick=async()=>{
 voice.pause();$('cinema').showModal();
 frontier=state.filmDone?0:(Number(state.filmTime)||0);lastPersist=frontier;
 film.currentTime=frontier;
 $('cinema').requestFullscreen?.().catch(()=>{});
 try{await film.play()}catch{$('pauseFilm').textContent='המשך צפייה'}
};
$('pauseFilm').onclick=()=>film.paused?film.play().catch(()=>{}):film.pause();
film.onpause=()=>$('pauseFilm').textContent='המשך צפייה';
film.onplay=()=>$('pauseFilm').textContent='השהיה';
film.onratechange=()=>{if(film.playbackRate!==1)film.playbackRate=1};
film.onended=()=>{
 if(frontier<film.duration-1.5){film.currentTime=frontier;film.play().catch(()=>{});return}
 state.filmDone=true;state.filmTime=film.duration;save();
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 $('cinema').close();move(1);
};
window.addEventListener('pagehide',()=>{if(!closed){save();if(online)api.LMSFinish('');closed=true}});
render();save();


