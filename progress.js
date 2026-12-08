const progressKey='sokutanWinterDayProgress_preview_v1';
const studyDays={
  1:{date:'2026-12-16',label:'12月16日（水）',lessons:[1,2],titles:['お茶の木の種類','オオカミの子育て'],readingCounts:[6,4],quiz:1,quizCount:15},
  2:{date:'2026-12-17',label:'12月17日（木）',lessons:[3,4],titles:['ビタミンCの働き','服のボタンの位置がもつ意味'],readingCounts:[7,7],quiz:2,quizCount:18}
};
const dayNumber=Number(new URLSearchParams(location.search).get('day')||1);
const activeDay=studyDays[dayNumber];
const dayLabel=n=>'DAY '+String(n).padStart(2,'0');
const dayHref=n=>'day.html'+(n===1?'':'?day='+n);
function dayTasks(n=dayNumber){const d=studyDays[n];return d?[...d.lessons.map(i=>'reading:lesson'+i),'vocab:'+d.quiz,...d.lessons.map(i=>'shadow:lesson'+i)]:[]}
function dayProgress(){try{return JSON.parse(localStorage.getItem(progressKey)||'{}')||{}}catch{return {}}}
function done(id,n=dayNumber){return Boolean(studyDays[n]&&dayProgress()[studyDays[n].date+':'+id])}
function setDone(id,on=true,n=dayNumber){if(!dayTasks(n).includes(id))return false;try{const p=dayProgress(),k=studyDays[n].date+':'+id;if(on)p[k]=true;else delete p[k];localStorage.setItem(progressKey,JSON.stringify(p));return true}catch{return false}}
function countDone(n=dayNumber){return dayTasks(n).filter(id=>done(id,n)).length}
function checkTask(id){if(!dayTasks().includes(id))throw Error('この日の教材ではありません。学習カレンダーから開いてください。')}
function updateDayLinks(){for(const a of document.querySelectorAll('a[href="day.html"]')){a.href=activeDay?dayHref(dayNumber):'index.html';if(a.textContent.includes('DAY 01'))a.textContent='‹ '+dayLabel(dayNumber)}}
