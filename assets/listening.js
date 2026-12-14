(async()=>{
 updateDayLinks();const $=id=>document.getElementById(id),id=new URLSearchParams(location.search).get('id');checkTask('shadow:'+id);
 const res=await fetch('data/passages.json',{cache:'no-store'});if(!res.ok)throw Error('本文を読み込めません（HTTP '+res.status+'）');const lesson=(await res.json()).find(x=>x.id===id);if(!lesson)throw Error('教材が見つかりません');
 $('title').textContent=lesson.title;$('passage').textContent=lesson.passage;$('japanese').textContent=lesson.japanese||'和文は未収録です。';if(lesson.passageNotice){$('passageNotice').textContent=lesson.passageNotice;$('passageNotice').hidden=false;}
 const a=$('audio'),play=$('play'),slow=$('slow'),seek=$('seek'),complete=$('complete');let ready=false,rate=1;a.defaultPlaybackRate=1;a.playbackRate=1;a.preservesPitch=true;if('webkitPreservesPitch' in a)a.webkitPreservesPitch=true;if('mozPreservesPitch' in a)a.mozPreservesPitch=true;
 const time=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
 function sync(){const d=done('shadow:'+id);complete.textContent=d?'✓ 完了済み（取り消す）':'音読・シャドーイング完了';complete.setAttribute('aria-pressed',String(d));complete.disabled=!ready&&!d;}
 function buttons(){const playing=!a.paused&&!a.ended;play.textContent=playing&&rate===1?'Ⅱ 停止':'▶ 再生';slow.textContent=playing&&rate===.85?'Ⅱ 0.85倍速':'▶ 0.85倍速';play.setAttribute('aria-pressed',String(rate===1));slow.setAttribute('aria-pressed',String(rate===.85));}
 function enable(on){ready=on;for(const el of [play,slow,seek,$('back'),$('forward'),$('loop')])el.disabled=!on;sync();}
 function update(){seek.value=a.currentTime||0;$('elapsed').textContent=time(a.currentTime);$('duration').textContent=time(a.duration);}
 function start(wanted){if(!ready)return;if(!a.paused&&!a.ended&&rate===wanted){a.pause();return;}rate=wanted;a.playbackRate=rate;buttons();if(a.paused||a.ended)a.play().catch(()=>{$('audioStatus').textContent='再生できませんでした。もう一度再生を押してください。';buttons();});}
 a.addEventListener('loadedmetadata',()=>{if(!Number.isFinite(a.duration)||a.duration<=0)return;enable(true);seek.max=a.duration;a.playbackRate=rate;update();$('audioStatus').textContent='';});
 a.addEventListener('error',()=>{enable(false);$('audioStatus').textContent='音声を読み込めません：'+lesson.audio;});a.addEventListener('timeupdate',update);for(const e of ['play','pause','ended'])a.addEventListener(e,buttons);
 play.onclick=()=>start(1);slow.onclick=()=>start(.85);$('back').onclick=()=>a.currentTime=Math.max(0,a.currentTime-10);$('forward').onclick=()=>a.currentTime=Math.min(a.duration,a.currentTime+10);seek.oninput=()=>a.currentTime=Number(seek.value);$('loop').onchange=()=>a.loop=$('loop').checked;
 complete.onclick=()=>{const ok=setDone('shadow:'+id,!done('shadow:'+id));$('saveStatus').textContent=ok?'':'進捗を保存できませんでした。';sync();};
 for(const b of document.querySelectorAll('[data-size]'))b.onclick=()=>{const el=b.dataset.size==='en'?$('passage'):$('japanese');const size=parseFloat(getComputedStyle(el).fontSize);el.style.fontSize=Math.max(12,Math.min(30,size+2*Number(b.dataset.step)))+'px';};
 sync();buttons();if(lesson.audioPending){$('audioStatus').textContent='音声は未収録です。音声追加後に完了登録できます。';enable(false);return;}a.src=lesson.audio;a.load();
})().catch(e=>{document.getElementById('title').textContent=e.message;document.getElementById('audioStatus').textContent='本文を読み込めないため、音声の準備を中止しました。';});
