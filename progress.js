const progressKey='sokutanWinterDayProgress_preview_v1';
const tasks=['reading:lesson1','reading:lesson2','vocab:1','shadow:lesson1','shadow:lesson2'];
function dayProgress(){try{return JSON.parse(localStorage.getItem(progressKey)||'{}')||{}}catch{return {}}}
function done(id){return Boolean(dayProgress()['2026-12-16:'+id])}
function setDone(id,on=true){try{const p=dayProgress();if(on)p['2026-12-16:'+id]=true;else delete p['2026-12-16:'+id];localStorage.setItem(progressKey,JSON.stringify(p));return true}catch{return false}}
function countDone(){return tasks.filter(done).length}
