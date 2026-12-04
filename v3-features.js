/* v3 integration layer: data in v3-data.js, existing v1/v2 contracts preserved. */
'use strict';
const V3_VERSION = '3.0.0';
function initV3(){
 initializeV2();
 const defaults={schemaVersion:3,mode:'story',routes:{},caseSolved:[],sideDone:[],v3Attempts:{},v3Hints:{},events:[],cards:{},crafted:[],extraItems:[],photoDetails:[],photoVerified:false,cipherSolved:false,achievements:[],tick:0,legacyCompleted:[],explanations:{},campus:{}};
 const migrating=state.schemaVersion!==3;
 for(const [k,v] of Object.entries(defaults))if(state[k]===undefined)state[k]=structuredClone(v);
 if(!state.campus||typeof state.campus!=='object'||Array.isArray(state.campus))state.campus={};
 if(migrating){state.legacyCompleted=CHAPTERS.map((_,i)=>i).filter(i=>completed(i));state.migratedFrom='1.x/2.x';}
 state.schemaVersion=3;
}
initV3();
// Explicit metadata: every original task keeps its original answer and three hints.
for(const [id,t] of Object.entries(TASKS)){
 t.objective=`Use ${t.word?.[0]||t.skill} to interpret ${t.title.toLowerCase()}.`;
 t.correctAnswer=t.answer||t.answersText||t.pairs||t.order||(t.answers||[]).map(i=>t.options[i]);
}
for(const phase of ['pre','post']){
 TEST_BANK[phase].push(...EXTRA_TESTS_V3[phase].map(([unit,q,opts,a,why])=>({unit,q,opts,a,why})));
}
const V3_BACKUP_KEY=KEY+'_backup_before_v3';
try{if(!localStorage.getItem(V3_BACKUP_KEY)&&localStorage.getItem(KEY))localStorage.setItem(V3_BACKUP_KEY,localStorage.getItem(KEY));}catch{}
let storageNotice=false;
save=function(){try{localStorage.setItem(KEY,JSON.stringify(state));storageNotice=false;}catch(e){if(!storageNotice){storageNotice=true;toast(text('Браузер не сохраняет прогресс. Экспортируй сохранение в настройках.','Browser storage is unavailable. Export a save in Settings.'));}}};

function v3Button(action,label,more=''){return `<button class="btn ghost" data-v3="${action}" ${more}>${label}</button>`;}
function insertBody(html,content){return html.replace('<div class="modal-body">','<div class="modal-body">'+content);}
function logV3(source,id,unit,correct,hints=0){
 state.events.push({source,id,unit,correct,hints,transcript:source==='story'&&!!state.transcripts[id],tick:state.tick,at:new Date().toISOString()});
}
function cardV3(id,word,translation,unit,automatic=false){
 if(!state.cards[id])state.cards[id]={word,translation,unit,box:0,due:Date.now(),dueTick:state.tick,seen:0,correct:0,automatic};
}
function queueTaskV3(t,id){
 if(!t.word)return;
 cardV3(id,t.word[0],t.word[1],t.unit,true);
 const c=state.cards[id];c.box=0;c.due=Date.now()+86400000;c.dueTick=state.tick+2;
}
function isDueV3(c){return state.tick>=c.dueTick||Date.now()>=c.due;}
function badgesV3(){
 const checks={observer:state.photoVerified,partner:state.sideDone.length>=2,analyst:state.caseSolved.length===4,reviewer:Object.values(state.cards).reduce((n,c)=>n+c.seen,0)>=3,maker:state.inventoryUsed.includes('rubbing')||state.inventoryUsed.includes('torch'),independent:Object.keys(state.v3Attempts).filter(id=>state.v3Attempts[id]===1&&!(state.v3Hints[id]>0)&&state.events.some(e=>e.id===id&&e.correct)).length>=3};
 for(const [id] of BADGES_V3)if(checks[id]&&!state.achievements.includes(id))state.achievements.push(id);
}
function routeDoneV3(ch){return state.caseSolved.includes(ch)||state.legacyCompleted.includes(ch);}
const renderBeforeV3=render;
let outsideFocusV3=null,hadModalV3=false,displayedModalV3=null;
function controlKey(element){
 if(!element)return null;
 const fields=Object.entries(element.dataset);
 return element.id?'#'+element.id:fields.length?JSON.stringify([element.classList.contains('hotspot'),fields]):null;
}
function restoreControl(root,key,inTools){
 if(!key)return;
 const candidates=[...root.querySelectorAll('button,input,select,textarea,summary,a[href]')];
 return candidates.find(el=>controlKey(el)===key&&!!el.closest('.v3-tools')===inTools&&!el.disabled&&el.getClientRects().length);
}
render=function(){
 initV3();badgesV3();
 const active=document.activeElement;
 const focusKey=controlKey(active),inTools=!!active?.closest('.v3-tools');
 if(active?.closest('#app')&&focusKey)outsideFocusV3={key:focusKey,inTools};
 const toolsOpen=document.querySelector('.v3-tools')?.open;
 const currentModal=view.modal==='campus'?`campus:${view.campusId||''}`:view.modal;
 const sameModal=displayedModalV3===currentModal;
 const bodyScroll=sameModal?(document.querySelector('.modal-body')?.scrollTop||0):0;
 renderBeforeV3();
 document.documentElement.lang=state.settings.lang;
 document.body.dataset.mode=state.mode;
 const app=document.getElementById('app');
 const tools=app.querySelector('.v3-tools');
 if(tools&&toolsOpen!==undefined)tools.open=toolsOpen;
 const overlay=document.querySelector('.modal');
 app.inert=!!overlay;
 if(overlay){
  overlay.setAttribute('tabindex','-1');
  (sameModal&&restoreControl(overlay,focusKey,false)||overlay).focus({preventScroll:true});
  overlay.querySelector('.modal-body').scrollTop=bodyScroll;
 }else if(hadModalV3&&outsideFocusV3){
  restoreControl(app,outsideFocusV3.key,outsideFocusV3.inTools)?.focus({preventScroll:true});
 }else if(focusKey){
  restoreControl(app,focusKey,inTools)?.focus({preventScroll:true});
 }
 hadModalV3=!!overlay;
 displayedModalV3=currentModal;
};
const sidebarBeforeV3=sidebar;
sidebar=function(){return sidebarBeforeV3().replace('</nav>',`${v3Button('case',text('Маршрут и показания','Case route & statements'))}${v3Button('side',text('Побочные истории','Side stories'))}${v3Button('achievements',text('Достижения','Achievements'))}</nav>`).replace('<nav class="sidebar-links"',`<details class="v3-tools" ${innerWidth>960?'open':''}><summary id="investigation-tools">${text('Инструменты расследования','Investigation tools')} ▾</summary><nav class="sidebar-links"`).replace('</nav>','</nav></details>');};
const sceneBeforeV3=sceneHtml;
sceneHtml=function(){
 const r=CASE_ROUTES[state.scene];
 return sceneBeforeV3().replace('<div class="scene-task-count">',`<button class="scene-prop v3-scene-object" data-ch="${state.scene}" style="left:91%;top:33%" data-v3="case" aria-label="${esc(text(...r.objects))}" title="${esc(text(...r.objects))}">⌕</button><div class="v3-scene-clock">${r.time} · ${text('осень · Тюмень','autumn · Tyumen')}</div><div class="scene-task-count">`);
};
const narratorBeforeV3=narrator;
narrator=function(){const r=state.routes[state.scene];if(r?.solved){const route=CASE_ROUTES[state.scene].routes[r.choice];return ['mira',route.reaction[1],route.reaction[0]];}if(state.scene>0&&state.routes[state.scene-1]?.solved){const before=state.routes[state.scene-1].choice;return before===0?['alex','You listened to people before. Let’s check their words against the records now.','Ты уже выслушал людей. Теперь давай сравним их слова с записями.']:['mira','You checked the records before. This time, let’s hear a person’s explanation too.','Ты уже проверял документы. В этот раз выслушаем и объяснение человека.'];}return narratorBeforeV3();};
const gameBeforeV3=gamePage;
gamePage=function(){
 const r=state.routes[state.scene];const next=CHAPTERS[state.scene].required.find(id=>!state.done.includes(id));
 const direction=next?text('Следующая основная улика: ','Next main clue: ')+text(TASKS[next].label,TASKS[next].title):!routeDoneV3(state.scene)?text('Проверь показания и обоснуй вывод.','Check statements and explain your deduction.'):!state.boardLinks.includes(CASE_LINKS[state.scene].id)?text('Свяжи улики на доске.','Connect evidence on the board.'):text('Можно перейти к следующей главе или исследовать секреты.','Continue to the next chapter or explore secrets.');
 return gameBeforeV3().replace('<div class="scene-controls">',`<section class="v3-case-strip"><div><span class="keylabel">CASE NOTES · 0${state.scene+1} · ${state.mode==='story'?'STORY':'CHALLENGE'}</span><h3>${esc(text(...CASE_ROUTES[state.scene].title))}</h3>${state.mode==='story'?`<p>${esc(direction)}</p>`:''}<span class="small muted">${r?esc(text(...CASE_ROUTES[state.scene].routes[r.choice].name)):text('Выбери способ проверки фактов','Choose how to check the facts')} ${routeDoneV3(state.scene)?'✓':''}</span></div><div class="v3-actions">${v3Button('case',text('Исследовать','Investigate'))}${v3Button('side',text('Помочь студенту','Help a student'))}${v3Button('cards',text('Повторить','Review')+` · ${Object.values(state.cards).filter(isDueV3).length}`)}</div></section><div class="scene-controls">`);
};
const nextBeforeV3=nextChapter;
nextChapter=function(){if(completed(state.scene)&&!routeDoneV3(state.scene)){view.modal='case';render();toast(text('Сначала проверь показания этой главы.','Check this chapter’s statements first.'));return;}nextBeforeV3();};
const openBeforeV3=openTask;
openTask=function(id){openBeforeV3(id);if(view.task===id&&view.modal==='task'&&state.mode==='story'&&!state.done.includes(id)&&!state.hints[id]){state.hints[id]=1;save();render();}};
const taskBeforeV3=taskBody;
taskBody=function(){const t=TASKS[view.task];return insertBody(taskBeforeV3(),`<p class="v3-objective">${text('Цель','Goal')}: ${esc(t.objective)}</p>${t.word?v3Button('save-word',text('В мои карточки: ','Save a card: ')+esc(t.word[0]),`data-id="${view.task}"`):''}${view.task==='photo'&&state.done.includes('photo')?v3Button('photo',text('Исследовать детали фото','Inspect photo details')):''}`);};
const failBeforeV3=failTask;
let verifyingV3=false;
failTask=function(t){queueTaskV3(t,view.task);if(!verifyingV3){state.attempts[view.task]=(state.attempts[view.task]||0)+1;logV3('story',view.task,t.unit,false,state.hints[view.task]||0);state.tick++;}failBeforeV3(t);};
const verifyBeforeV3=verifyTask;
verifyTask=function(){const id=view.task,t=TASKS[id],n=state.attempts[id]||0;verifyingV3=true;try{verifyBeforeV3();}finally{verifyingV3=false;}if(t&&(state.attempts[id]||0)>n){const ok=state.done.includes(id);logV3('story',id,t.unit,ok,state.hints[id]||0);state.tick++;if(!ok)queueTaskV3(t,id);save();}};

function caseBodyV3(){
 const ch=state.scene,data=CASE_ROUTES[ch],r=state.routes[ch];
 let content=`<p class="muted">${text('Выбери источник и проверь его. Можно сменить путь; помощь и важные факты всегда доступны.','Choose a source and check it. You can change routes; help and essential facts stay available.')}</p><div class="v3-route-grid">${data.routes.map((route,i)=>`<button class="v3-route ${r?.choice===i?'chosen':''}" data-v3="route" data-choice="${i}"><span class="keylabel">ROUTE ${i===0?'A':'B'}</span><strong>${esc(text(...route.name))}</strong><small>${r?.choice===i?text('Выбранный путь','Selected route'):text('Открыть этот источник','Open this source')}</small></button>`).join('')}</div>`;
 if(r){
  const route=data.routes[r.choice];content+=`<div class="v3-sources">${route.facts.map((f,i)=>`<article><span class="keylabel">SOURCE 0${i+1}</span><p>${esc(f)}</p></article>`).join('')}</div><p class="small muted">${esc(text(...route.reaction))}</p>`;
  if(!r.solved)content+=questionV3(route,`route-${ch}-${r.choice}`,text('Проверь источник','Check the source'));
  else content+=`<div class="feedback good">${esc(route.why)}</div>${routeDoneV3(ch)?`<div class="noted">✓ ${text('Вывод главы сохранён. Оба пути можно исследовать повторно.','Chapter deduction saved. You can explore either route again.')}</div>`:questionV3(data.deduction,`deduction-${ch}`,text('Обоснуй вывод','Explain your deduction'))}`;
 }
 if(state.legacyCompleted.includes(ch))content+=`<p class="small muted">${text('Старая завершённая глава сохранена: новые показания необязательны.','Your completed legacy chapter is preserved: new statements are optional.')}</p>`;
 return wrapModal(text(...data.title),content,{large:true,sub:'FOLLOW A SOURCE · CHECK A CONTRADICTION · EXPLAIN'});
}
function questionV3(q,id,label){
 const choice=view.v3Choice,feedback=view.v3Feedback,hints=state.v3Hints[id]||0;
 const hs=[text('Сравни два источника и найди нужные слова или время.','Compare both sources; look for matching words or times.'),q.why,q.opts[q.a]];
 return `<section class="v3-question" data-question="${id}"><span class="keylabel">${label}</span><p class="task-question">${esc(q.q)}</p><div class="choice-list">${optionsOrderV2(q.opts,id).map(i=>`<button class="option ${choice===i?'selected':''}" data-v3="choice" data-choice="${i}">${esc(q.opts[i])}</button>`).join('')}</div>${feedback?`<div class="feedback ${feedback.good?'good':'bad'}" role="status">${esc(feedback.message)}</div>`:''}${hs.slice(0,hints).map(h=>`<p class="hint-box">${esc(h)}</p>`).join('')}<div class="modal-footer">${v3Button('q-hint',text('Подсказка','Hint')+` ${hints}/3`,`data-id="${id}"`)}<button class="btn primary" data-v3="q-check" data-id="${id}" ${choice===null||choice===undefined?'disabled':''}>${text('Проверить','Check')}</button></div></section>`;
}
function sideBodyV3(){
 const ch=state.scene,s=CASE_ROUTES[ch].side,idx=view.sideStep||0;
 return wrapModal(text(...s.title),`<p class="muted">${text('Необязательная история. Она не закрывает основной маршрут.','An optional story. It never blocks the main case.')}</p><p>${esc(s.intro)}</p>${state.sideDone.includes(ch)?`<div class="feedback good">${text('Спасибо! Ты помог команде.','Thank you! You helped the team.')}</div>${v3Button('secret-scene',text('Разговор после задания','A conversation after the task'))}`:`<span class="pill">${esc(s.unit)} · ${idx+1}/2</span>${questionV3(s.questions[idx],`side-${ch}-${idx}`,text('Помоги с английским','Help with English'))}`}`,{sub:'SIDE STORY · COOPERATION'});
}
function currentQuestionV3(id){
 const ch=state.scene,r=state.routes[ch],data=CASE_ROUTES[ch];
 if(id===`route-${ch}-${r?.choice}`)return {q:data.routes[r.choice],unit:CHAPTERS[ch].unit.split(' + ')[0],source:'route'};
 if(id===`deduction-${ch}`)return {q:data.deduction,unit:CHAPTERS[ch].unit.split(' + ')[0],source:'deduction'};
 if(id===`side-${ch}-${view.sideStep||0}`)return {q:data.side.questions[view.sideStep||0],unit:data.side.unit,source:'side'};
 return null;
}
function checkQuestionV3(id){
 const current=currentQuestionV3(id);if(!current||view.v3Choice==null)return;
 const {q,unit,source}=current,ok=view.v3Choice===q.a;
 state.v3Attempts[id]=(state.v3Attempts[id]||0)+1;logV3(source,id,unit,ok,state.v3Hints[id]||0);state.tick++;
 if(!ok){view.v3Feedback={good:false,message:q.why};cardV3('rule-'+id,q.q,q.opts[q.a],unit,true);state.cards['rule-'+id].dueTick=state.tick+2;state.cards['rule-'+id].due=Date.now()+86400000;}
 else{
  view.v3Choice=null;view.v3Feedback=null;
  if(source==='route'){state.routes[state.scene].solved=true;state.routes[state.scene].evidence=q.facts;state.extraItems.push(...(state.extraItems.includes('paper')?[]:['paper']));}
  if(source==='deduction'&&!state.caseSolved.includes(state.scene))state.caseSolved.push(state.scene);
  if(source==='side'){if((view.sideStep||0)===0)view.sideStep=1;else{if(!state.sideDone.includes(state.scene))state.sideDone.push(state.scene);view.sideStep=0;}}
 }
 save();render();fx(ok);
}

dictionaryBody=function(){
 const available=Object.entries(TASKS).filter(([id,t])=>state.done.includes(id)&&t.word);
 return wrapModal(text('Личный словарь детектива','Personal detective dictionary'),`<p class="muted">${text('Сохраняй нужные слова. Ошибки добавляют слова и конструкции автоматически. Карточки возвращаются через 2, 4, 8, 16 и 32 ответа или через 1, 3, 7, 14 и 30 дней — что наступит раньше.','Save useful words. Mistakes add words and structures automatically. Cards return after 2, 4, 8, 16 and 32 answers or 1, 3, 7, 14 and 30 days, whichever comes first.')}</p>${v3Button('cards',text('Повторить карточки','Review cards')+` · ${Object.values(state.cards).filter(isDueV3).length}`)}<form id="v3-word-form" class="v3-word-form"><label>${text('Слово или фраза','Word or phrase')}<input class="text-input" name="word" required maxlength="100" lang="en"></label><label>${text('Перевод','Translation')}<input class="text-input" name="translation" required maxlength="180"></label><button class="btn primary" type="submit">${text('Добавить','Add')}</button></form><div class="dictionary">${available.map(([id,t])=>`<article class="word-card"><b lang="en">${esc(t.word[0])}</b><span>${esc(t.word[1])}</span>${v3Button('save-word',state.cards[id]?text('Сохранено ✓','Saved ✓'):text('В мои карточки','Save card'),`data-id="${id}"`)}</article>`).join('')}${Object.entries(state.cards).filter(([id])=>!available.some(([key])=>key===id)).map(([id,c])=>`<article class="word-card"><b>${esc(c.word)}</b><span>${esc(c.translation)}</span></article>`).join('')}</div>`,{large:true,sub:'YOUR WORDS · LOCAL SPACED REVIEW'});
};
function cardsBodyV3(){
 const entry=Object.entries(state.cards).find(([,c])=>isDueV3(c));
 if(!entry)return wrapModal(text('Повторение карточек','Card review'),`<div class="noted">${text('На сейчас всё. Новые карточки можно добавить в словаре. Сохранённые вернутся после следующих ответов или в другой день.','You are up to date. Add cards in the dictionary. Saved cards return after more answers or on another day.')}</div>${v3Button('dictionary',text('Открыть словарь','Open dictionary'))}`);
 const [id,c]=entry;
 return wrapModal(text('Вспомни значение','Recall the meaning'),`<div class="v3-flashcard"><span class="keylabel">${esc(c.unit)} · ${c.seen} ${text('повторений','reviews')}</span><h2 lang="en">${esc(c.word)}</h2><p>${text('Вспомни перевод или ответ, затем открой карточку.','Recall the translation or answer, then reveal the card.')}</p>${view.cardRevealed?`<div class="feedback good">${esc(c.translation)}</div><div class="row">${v3Button('card-grade',text('Пока не помню','Not yet'),`data-id="${esc(id)}" data-good="no"`)}${v3Button('card-grade',text('Помню','I remembered'),`data-id="${esc(id)}" data-good="yes"`)}</div>`:v3Button('card-reveal',text('Показать ответ','Reveal answer'))}</div>`,{sub:'SELF-REPORTED RECALL · NO GRADES'});
}
function achievementsBodyV3(){
 return wrapModal(text('Достижения и секреты','Achievements & secrets'),`<p class="muted">${text('Ошибки не отнимают награды. Ценятся исследование, помощь и возвращение к трудным словам.','Mistakes never remove rewards. Explore, help others and return to difficult words.')}</p><div class="v3-route-grid">${BADGES_V3.map(([id,ru,en,descRu,descEn])=>`<article class="v3-route ${state.achievements.includes(id)?'chosen':''}"><span class="keylabel">${state.achievements.includes(id)?'✦ UNLOCKED':'◇ TO DISCOVER'}</span><strong>${esc(text(ru,en))}</strong><p>${esc(text(descRu,descEn))}</p></article>`).join('')}</div>${state.sideDone.length>=2?v3Button('secret-scene',text('Секретная сцена: команда после дела','Secret scene: the team after the case')):''}`,{large:true,sub:'CURIOSITY · COOPERATION · PRACTICE'});
}
function secretBodyV3(){return wrapModal(text('После расследования','After the investigation'),`<p lang="en">Sam: “I came here to learn English. I found a team too.”</p><p lang="en">Mira: “A good detective can say: I was wrong. Let’s check again.”</p><p lang="en">Alex: “Next time, let’s write the clues together.”</p>${state.settings.translate?'<p class="muted">Сэм нашёл не только практику английского, но и команду. Мира напоминает: признать ошибку и проверить факты — тоже навык сыщика. Алекс предлагает вместе написать следующую историю.</p>':''}`,{sub:'BONUS CONVERSATION · THANK YOU FOR HELPING'});}

const inventoryBeforeV3=inventoryBody;
inventoryBody=function(){
 const extra=`<section class="v3-workbench"><h3>${text('Рабочий стол','Workbench')}</h3><p class="small muted">${text('Бумага из новых показаний и карандаш из сумки помогут прочитать тиснение монеты. Чек и содержимое ящика помогают восстановить клубный фонарик. Городские фонари не ремонтируем.','Paper from the new sources and a pencil from the bag reveal a coin rubbing. The receipt and drawer contents help repair a club torch. Do not repair public lights.')}</p><div class="row">${v3Button('craft-rubbing',state.crafted.includes('rubbing')?text('Оттиск готов ✓','Rubbing ready ✓'):text('Бумага + карандаш → оттиск','Paper + pencil → rubbing'))}${v3Button('craft-torch',state.crafted.includes('torch')?text('Фонарик готов ✓','Torch ready ✓'):text('Батарейки + корпус → фонарик','Batteries + body → torch'))}</div><p>${text('Готовые предметы','Crafted items')}: ${state.crafted.map(esc).join(', ')||'—'}</p>${state.crafted.includes('rubbing')?v3Button('crafted-use',text('Применить оттиск к ящику','Use rubbing on drawer'),'data-item="rubbing"'):''}${state.crafted.includes('torch')?v3Button('crafted-use',text('Осветить записку у моста','Light the note by the bridge'),'data-item="torch"'):''}</section>`;
 return insertBody(inventoryBeforeV3(),extra);
};
const propBeforeV3=propBody;
propBody=function(){return insertBody(propBeforeV3(),`<p class="small muted">${text('Можно использовать предмет или попросить помощь. Основной сюжет доступен обоими способами.','Use an item or ask for help. Both methods keep the main story available.')}</p>${v3Button('prop-help',text('Попросить помощи','Ask for help'))}`);};
const itemBeforeV3=v2EvaluateItem;
v2EvaluateItem=function(propId,itemId){if(!hasItem(itemId)){toast(text('Сначала найди этот предмет.','Find this item first.'));return;}const p=INSPECTION_PROPS.find(x=>x.id===propId);if(!p||p.ch!==state.scene)return;itemBeforeV3(propId,itemId);};
const lampV3=INSPECTION_PROPS.find(p=>p.id==='lamp');
lampV3.title='Dropped club torch';lampV3.ru='Клубный фонарик';lampV3.discovery='The receipt lists batteries for a small club torch. Public bridge lights were off for maintenance.';lampV3.clue='Torch: small batteries belong to the club equipment; the bridge maintenance is separate.';

photoBody=function(){
 const labels=[['moon','☾','Club mark','Знак клуба'],['date','18:00','Photo time','Время снимка'],['place','LIBRARY','Location label','Место съёмки']];
 return wrapModal(text('Проверь фотографию','Inspect the photograph'),`<p class="muted">${text('Найди три детали, затем сравни фотографию с сообщением 19:30. На фото виден реквизит клуба; оно не доказывает, кто отправил Echo.','Find three details, then compare the photo with the 19:30 message. The photo shows club props; it does not prove who sent Echo.')}</p><div class="v3-photo"><div class="v3-photo-people"><img src="assets/alex.svg" alt="Alex"><img src="assets/mira.svg" alt="Mira"></div><div class="v3-photo-spots">${labels.map(([id,mark,en,ru])=>`<button class="btn ${state.photoDetails.includes(id)?'primary':'ghost'}" data-v3="photo-detail" data-id="${id}" aria-label="${text(ru,en)}">${mark} ${state.photoDetails.includes(id)?'✓':''}</button>`).join('')}</div></div><p>${state.photoDetails.length}/3 ${text('детали','details')}</p>${state.photoDetails.length===3?`<p lang="en">Photo: 18:00, library. Echo: 19:30.</p>${v3Button('photo-verify',text('Фото сделано до сообщения','The photo was taken before the message'))}`:''}${state.photoVerified?`<div class="feedback good">${text('Верно. Фото подтверждает встречу клуба, но не личность отправителя.','Correct. The photo supports a club meeting, not the sender’s identity.')}</div>`:''}`,{sub:'LOOK · COMPARE · AVOID A FALSE ACCUSATION'});
};
decoderBody=function(){
 return wrapModal(text('Шифр Echo','Echo cipher'),`<p lang="en">Each letter moved one step forward: A → B, B → C. Move back to read the place.</p>${state.settings.translate?'<p class="muted">Каждая буква сдвинута на одну вперёд. Для чтения сдвинь её назад. Пример: DBU → CAT.</p>':''}<div class="v2-code-display">CSJEHF</div><label for="v3-cipher">${text('Место на английском','Place in English')}</label><input class="text-input" id="v3-cipher" value="${esc(view.cipherText||'')}" autocomplete="off" maxlength="30"><p class="hint-box">${text('Подсказки','Hints')}: C → B; S → R; ${text('слово означает «мост»','the word is a bridge')}.</p>${v3Button('cipher-check',text('Расшифровать','Decode'))}${state.cipherSolved?`<div class="feedback good">BRIDGE — ${text('мост. Сравни 19:00 на табличке и 19:30 в сообщении.','Compare 19:00 on the sign and 19:30 on the message.')}</div>`:''}`,{sub:'CAESAR SHIFT · A2 PLACE WORDS'});
};
const boardBeforeV3=boardBody;
boardBody=function(){return insertBody(boardBeforeV3(),`<div class="v3-board-context"><h3>${text('Показания и проверенные выводы','Statements & checked deductions')}</h3>${CASE_ROUTES.map((r,i)=>`<p><b>${r.time}</b> · ${esc(text(...r.title))} ${routeDoneV3(i)?'✓':'◇'} ${state.routes[i]?.solved?`<br><span class="small muted">${state.routes[i].evidence.map(esc).join(' / ')}</span>`:''}</p>`).join('')}${v3Button('case',text('Проверить источники этой главы','Check this chapter’s sources'))}<form id="v3-explanation-form"><label for="v3-explanation">${text('Мой вывод на английском (необязательно)','My English explanation (optional)')}</label><p class="small muted">${text('Опора: I think … because the note/log says … . Это личная заметка, не автоматическая проверка грамматики.','Example: I think … because the note/log says … . This is a personal note, not an automatic grammar check.')}</p><textarea class="text-input" id="v3-explanation" name="explanation" maxlength="500" rows="3" lang="en">${esc(state.explanations[state.scene]||'')}</textarea><button type="submit" class="btn ghost">${text('Сохранить вывод','Save explanation')}</button></form></div>`);};
const mapBeforeV3=locationBody;
locationBody=function(){return insertBody(mapBeforeV3(),`<ol class="v3-itinerary">${CASE_ROUTES.map((r,i)=>`<li><b>${r.time}</b><span>${esc(text(...r.title))}</span><span>${routeDoneV3(i)?'✓':'◇'}</span></li>`).join('')}</ol>`);};

assessmentBody=function(){
 const phase=view.assessPhase,qs=TEST_BANK[phase],done=state.assess[phase];
 if(done){const total=done.total||6;return wrapModal(text('Результат проверки','Check results'),`<h2>${done.score}/${total}</h2><p class="muted">${text('Это выборка заданий, не измерение CEFR и не доказательство улучшения языка. Формы до/после имеют одинаковые темы, но не прошли психометрическую проверку.','This is a sample of tasks, not a CEFR measurement or proof of language improvement. Entry and exit forms cover the same topics but are not psychometrically validated.')}</p>${done.answers.map((a,i)=>`<article class="v3-result"><b>${esc(qs[i].unit)} · ${a===qs[i].a?'✓':'↻'}</b><p>${esc(qs[i].q)}</p><p>${text('Твой ответ','Your answer')}: ${esc(qs[i].opts[a])}<br>${text('Ответ','Answer')}: ${esc(qs[i].opts[qs[i].a])}</p><small>${esc(qs[i].why)}</small></article>`).join('')}<div class="noted">${text('До','Entry')}: ${state.assess.pre?`${state.assess.pre.score}/${state.assess.pre.total||6}`:'—'} · ${text('После','Exit')}: ${state.assess.post?`${state.assess.post.score}/${state.assess.post.total||6}`:'—'}. ${text('Старые тесты из 6 вопросов сохраняются отдельно по своему знаменателю.','Legacy six-item results keep their own denominator.')}</div>`,{large:true,sub:'LOCAL CHECK · REVIEW ANSWERS'});}
 const idx=view.assessIndex,q=qs[idx];
 return wrapModal(phase==='pre'?text('Входная проверка','Entry check'):text('Итоговая проверка','Exit check'),`<p class="small muted">${idx+1}/${qs.length} · ${esc(q.unit)} · ${text('Необязательно. Закрытие отменяет незавершённую попытку.','Optional. Closing discards an unfinished attempt.')}</p><p class="task-question">${esc(q.q)}</p><div class="choice-list">${optionsOrderV2(q.opts,phase+idx).map(i=>`<button class="option ${view.assessChoice===i?'selected':''}" data-v2="assessment-choice" data-i="${i}">${esc(q.opts[i])}</button>`).join('')}</div><div class="modal-footer"><button class="btn primary" data-v3="assessment-next" ${view.assessChoice==null?'disabled':''}>${idx===qs.length-1?text('Завершить','Finish'):text('Далее','Next')}</button></div>`,{sub:'14 QUESTIONS · SEVEN TOPICS · NO GRADES'});
};
function learningRowsV3(){
 const units=[...new Set([...SYLLABUS.map(([unit])=>unit),...state.events.map(e=>e.unit),...Object.keys(state.reviewMisses),...Object.values(state.cards).map(c=>c.unit)])];
 return units.map(unit=>{
  const events=state.events.filter(e=>e.unit===unit),answers=events.filter(e=>!['card','assistance'].includes(e.source)),correct=answers.filter(e=>e.correct).length;
  const ids=Object.entries(TASKS).filter(([,t])=>t.unit===unit).map(([id])=>id);
  const storyAttempts=ids.reduce((n,id)=>n+(state.attempts[id]||0),0);
  const hintLevels=ids.reduce((n,id)=>n+(state.hints[id]||0),0)+Object.entries(state.v3Hints).filter(([id])=>state.events.some(e=>e.id===id&&e.unit===unit)).reduce((n,[,h])=>n+h,0);
  const firstIndependent=answers.filter(e=>e.correct&&e.hints===0&&!e.transcript&&e.source!=='mini-lesson'&&answers.find(x=>x.id===e.id)===e).length;
  const unique=new Set(answers.map(e=>e.id)).size;
  const evidence=unique<3?text('Мало наблюдений','Limited observations'):firstIndependent/unique>=.7?text('Больше самостоятельных ответов','More independent responses'):text('Рекомендуется повторение с опорой','Supported review suggested');
  return {unit,completed:ids.filter(id=>state.done.includes(id)).length,total:ids.length,storyAttempts,hintLevels,observedAttempts:answers.length,observedCorrect:correct,accuracy:answers.length?Math.round(correct/answers.length*100):null,firstIndependent,errors:answers.filter(e=>!e.correct).length,legacyStoryErrors:state.mistakes[unit]||0,practiceAttempts:state.practice[unit]?.attempts||0,practiceCorrect:state.practice[unit]?.correct||0,revisionErrors:state.reviewMisses[unit]||0,cardReviews:events.filter(e=>e.source==='card').length,recommendation:evidence};
 });
}
function learningPanelV3(){const rows=learningRowsV3();return `<h3>${text('Выполнение ≠ владение языком','Completion ≠ language mastery')}</h3><p class="small muted">${text('Точность — доля верных проверок, записанных с версии 3.0; повторные попытки учитываются. Старые ошибки и тренажёр показаны отдельно. «Самостоятельно» — первая проверка без подсказок. Это ориентир для повторения, не оценка уровня.','Accuracy is the share of correct checks recorded since v3.0, including retries. Legacy errors and practice are separate. Independent means the first check without hints. These observations guide review; they are not a level score.')}</p><div class="v3-table-wrap"><table class="v3-table"><thead><tr>${[text('Тема','Topic'),text('Готово','Done'),text('Попытки 3.0','v3 checks'),text('Точность','Accuracy'),text('Подсказки','Hint levels'),text('Самостоятельно','Independent'),text('Тренажёр','Practice'),text('Карточки','Cards')].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${esc(r.unit)}</th><td data-label="Done">${r.completed}/${r.total}</td><td data-label="Checks">${r.observedAttempts}</td><td data-label="Accuracy">${r.accuracy===null?'—':r.accuracy+'%'}</td><td data-label="Hint levels">${r.hintLevels}</td><td data-label="Independent">${r.firstIndependent}</td><td data-label="Practice">${r.practiceCorrect}/${r.practiceAttempts}</td><td data-label="Card reviews">${r.cardReviews}</td></tr>`).join('')}</tbody></table></div>${rows.filter(r=>r.observedAttempts).map(r=>`<p class="small muted">${esc(r.unit)}: ${esc(r.recommendation)}</p>`).join('')}`;}
const reportBeforeV3=oldReportBody;
function testSummaryV3(){return `<section><h3>${text('Проверки до и после','Entry & exit checks')}</h3><p>${['pre','post'].map(phase=>`${phase==='pre'?text('До','Entry'):text('После','Exit')}: ${state.assess[phase]?state.assess[phase].score+'/'+(state.assess[phase].total||6):'—'}`).join(' · ')}</p><p class="small muted">${text('Короткие формы не измеряют CEFR и не доказывают образовательный эффект. Результаты разных длин напрямую не сравниваются.','Short forms do not measure CEFR or prove learning gains. Forms of different lengths are not directly comparable.')}</p><div class="row"><button class="btn ghost" data-v2="assessment-pre">${text('Входная проверка','Entry check')}</button><button class="btn ghost" data-v2="assessment-post">${text('Итоговая проверка','Exit check')}</button></div></section>`;}
reportBody=function(){return insertBody(reportBeforeV3(),learningPanelV3()+testSummaryV3());};
const teacherBeforeV3=teacherBody;
teacherBody=function(){const html=oldTeacherBody();return view.teacherTab==='overview'?insertBody(html,learningPanelV3()+testSummaryV3()):html;};
exportReport=function(format){
 const data={game:'English Detective: The Tyumen Mystery',version:V3_VERSION,schemaVersion:3,localOnly:true,generatedAt:new Date().toISOString(),completion:{story:countRequired(),total:16,bonus:bonusCount(),links:state.boardLinks,sideStories:state.sideDone.length,routes:state.routes},learning:learningRowsV3(),tests:state.assess,events:state.events,explanations:state.explanations,reviewMisses:state.reviewMisses,practice:state.practice,assistance:{transcripts:state.transcripts,hints:state.hints},notice:'Activity observations only. Not a CEFR assessment or proof of learning gains.'};
 if(format==='json'){downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'english-detective-v3-report.json');return;}
 const fields=['unit','completed','total','storyAttempts','observedAttempts','observedCorrect','accuracy','errors','hintLevels','firstIndependent','legacyStoryErrors','practiceAttempts','practiceCorrect','revisionErrors','cardReviews','recommendation'];
 const rows=[fields,...data.learning.map(r=>fields.map(k=>r[k]??''))];downloadBlob(new Blob(['\uFEFF'+rows.map(row=>row.map(csvValue).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'english-detective-v3-report.csv');
};
const settingsBeforeV3=settingsBody;
settingsBody=function(){return insertBody(settingsBeforeV3(),`<section class="v3-settings"><h3>${text('Режим и сохранение','Mode & save')}</h3><div class="row">${['story','challenge'].map(m=>v3Button('mode',`${state.mode===m?'✓ ':''}${m==='story'?'Story Mode':'Challenge Mode'}`,`data-mode="${m}"`)).join('')}</div><p class="small muted">${text('Сохранения старых версий загружаются автоматически в этом браузере, если путь к игре и доступ к localStorage сохранились. Для переноса используй файл сохранения. Отчёт и сохранение — разные файлы.','Legacy saves load in the same browser when the game path and localStorage access are preserved. Use a save file to transfer progress. Reports and saves are separate files.')}</p>${v3Button('export-save',text('Скачать сохранение','Export save'))}<label class="btn ghost v3-import">${text('Загрузить сохранение','Import save')}<input id="v3-import" type="file" accept=".json,application/json"></label><p class="small muted">${text('Импорт заменяет текущий прогресс после подтверждения. Резервная копия остаётся в браузере.','Import replaces current progress after confirmation. A backup stays in the browser.')}</p>${v3Button('demo',text('Демонстрация без изменения прогресса','Demo without changing progress'))}</section>`);};
let demoBackupV3=null;
const endingBeforeV3=endingBody;
endingBody=function(){return insertBody(endingBeforeV3().replaceAll('6 вопросов','14 вопросов').replaceAll('6 questions','14 questions'),`<div class="noted">${text('Новые выводы','New deductions')}: ${state.caseSolved.length}/4 · ${text('Побочные истории','Side stories')}: ${state.sideDone.length}/4 · ${text('Достижения','Achievements')}: ${state.achievements.length}/${BADGES_V3.length}</div>${v3Button('achievements',text('Мои достижения','My achievements'))}`);};
const modalBeforeV3=renderModal;
renderModal=function(){switch(view.modal){case 'campus':return campusBody();case 'case':return caseBodyV3();case 'side':return sideBodyV3();case 'cards':return cardsBodyV3();case 'achievements':return achievementsBodyV3();case 'secret-scene':return secretBodyV3();case 'import-confirm':return wrapModal(text('Заменить прогресс?','Replace progress?'),`<p>${text('Будет загружено сюжетных заданий','Story tasks to import')}: ${view.importState.done.length}. ${text('Текущее сохранение будет записано в резервную копию браузера.','The current save will be backed up in the browser.')}</p>${v3Button('import-apply',text('Заменить и загрузить','Replace and load'))}`);case 'demo':return wrapModal(text('ДЕМОНСТРАЦИЯ — данные примера','DEMO — example data'),`<p>${text('Это отдельный пример. При выходе вернётся твой прогресс. Демо не записывается в localStorage.','This is an isolated example. Exiting restores your progress. Demo changes are not written to localStorage.')}</p><div class="row">${CHAPTERS.map((c,i)=>v3Button('demo-scene',c.title,`data-scene="${i}"`)).join('')}</div>${v3Button('demo-exit',text('Выйти из демонстрации','Exit demo'))}`);default:return modalBeforeV3();}};

function validateSaveV3(raw){
 const s=raw?.save||raw;
 if(!s||!Array.isArray(s.done)||s.done.some(id=>!TASKS[id]))throw Error('Invalid story tasks');
 if(s.schemaVersion&&s.schemaVersion>3)throw Error('Unsupported save version');
 const clean={...fresh(),...s,settings:{...fresh().settings,...s.settings}};
 clean.scene=Number.isInteger(s.scene)?Math.max(0,Math.min(3,s.scene)):0;
 clean.unlocked=Number.isInteger(s.unlocked)?Math.max(clean.scene,Math.min(3,s.unlocked)):clean.scene;
 const arrays=['done','reviewDone','playedScenes','boardLinks','inventoryUsed','weakQueue','finalProof','sideDone','caseSolved','achievements','photoDetails','crafted','extraItems','legacyCompleted','events'];
 for(const key of arrays)if(clean[key]!==undefined&&!Array.isArray(clean[key]))throw Error('Invalid '+key);
 const objects=['attempts','mistakes','hints','drills','dialogue','phoneReply','routes','cards','v3Hints','v3Attempts','assess','practice','transcripts','reviewMisses','explanations','campus'];
 for(const key of objects)if(clean[key]!==undefined&&(!clean[key]||typeof clean[key]!=='object'||Array.isArray(clean[key])))throw Error('Invalid '+key);
 if(clean.campus&&Object.entries(clean.campus).some(([id,done])=>done!==true||!CAMPUS_PRACTICE.some(item=>item.id===id)))throw Error('Invalid campus progress');
 if(clean.routes)for(const [ch,r] of Object.entries(clean.routes))if(!['0','1','2','3'].includes(ch)||![0,1].includes(r.choice)||r.solved&&!Array.isArray(r.evidence))throw Error('Invalid route');
 if(clean.cards)for(const c of Object.values(clean.cards))if(!c||typeof c.word!=='string'||typeof c.translation!=='string'||typeof c.unit!=='string'||['due','dueTick','box','seen','correct'].some(k=>!Number.isFinite(c[k])||c[k]<0))throw Error('Invalid card');
 for(const e of clean.events||[])if(!e||typeof e.id!=='string'||typeof e.unit!=='string'||typeof e.source!=='string'||typeof e.correct!=='boolean'||!Number.isFinite(e.hints))throw Error('Invalid event');
 for(const k of ['hints','attempts','mistakes','v3Hints','v3Attempts','reviewMisses'])if(clean[k]&&Object.values(clean[k]).some(n=>!Number.isInteger(n)||n<0))throw Error('Invalid counter');
 if(Object.values(clean.phoneReply).some(n=>![0,1].includes(n)))throw Error('Invalid reply');
 for(const k of ['sideDone','caseSolved','legacyCompleted'])if(clean[k]?.some(n=>!Number.isInteger(n)||n<0||n>3))throw Error('Invalid chapter');
 if(clean.explanations&&Object.values(clean.explanations).some(v=>typeof v!=='string'))throw Error('Invalid explanation');
 if(clean.assess)for(const phase of ['pre','post']){const a=clean.assess[phase];if(a&&(!Array.isArray(a.answers)||![6,14].includes(a.answers.length)||a.answers.length!==(a.total||6)||a.answers.some((v,i)=>!Number.isInteger(v)||v<0||v>=TEST_BANK[phase][i].opts.length)||!Number.isFinite(a.score)||a.score<0||a.score>a.answers.length))throw Error('Invalid assessment');}
 return clean;
}
// Capture only actions which replace/extend existing handlers; all original routes stay intact.
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-v3],[data-action="reset"],[data-v2="practice-check"],[data-drill-answer]');if(!button)return;
 if(button.dataset.action==='reset'){
  e.stopImmediatePropagation();ambientSound(false);state=fresh();view={modal:null};initV3();save();render();return;
 }
 if(button.dataset.v2==='practice-check'){
  if(view.practiceResult!==null||view.practiceChoice==null){e.stopImmediatePropagation();return;}
  const q=PRACTICE_BANK[view.practiceUnit][view.practiceIndex],ok=view.practiceChoice===q.a;logV3('practice',`${view.practiceUnit}-${view.practiceIndex}`,view.practiceUnit,ok);state.tick++;if(!ok){const id=`practice-${view.practiceUnit}-${view.practiceIndex}`;cardV3(id,q.q,q.opts[q.a],view.practiceUnit,true);state.cards[id].dueTick=state.tick+2;state.cards[id].due=Date.now()+86400000;}save();return;
 }
 if(button.dataset.drillAnswer!==undefined){const t=TASKS[view.task],q=PRACTICE_BANK[t.skill]?.[view.drillStep||0];if(q){logV3('mini-lesson',`${view.task}-drill-${view.drillStep||0}`,t.unit,Number(button.dataset.drillAnswer)===q.a);state.tick++;save();}return;}
 const d=button.dataset,a=d.v3;if(!a)return;e.preventDefault();e.stopImmediatePropagation();
 if(['case','side','cards','achievements','secret-scene','dictionary','photo'].includes(a)){view.modal=a;view.v3Choice=null;view.v3Feedback=null;view.sideStep=0;view.cardRevealed=false;render();return;}
 if(a==='mode'){state.mode=d.mode==='challenge'?'challenge':'story';changed();return;}
 if(a==='route'){state.routes[state.scene]={choice:Number(d.choice),solved:false};view.v3Choice=null;view.v3Feedback=null;changed();return;}
 if(a==='choice'){view.v3Choice=Number(d.choice);view.v3Feedback=null;render();return;}
 if(a==='q-hint'){state.v3Hints[d.id]=Math.min(3,(state.v3Hints[d.id]||0)+1);changed();return;}
 if(a==='q-check'){checkQuestionV3(d.id);return;}
 if(a==='save-word'){const t=TASKS[d.id];if(t?.word){cardV3(d.id,...t.word,t.unit);save();toast(text('Карточка сохранена','Card saved'));render();}return;}
 if(a==='card-reveal'){view.cardRevealed=true;render();return;}
 if(a==='card-grade'){
  const c=state.cards[d.id];if(!c||!view.cardRevealed)return;const ok=d.good==='yes';c.seen++;if(ok)c.correct++;c.box=ok?Math.min(4,c.box+(c.seen>1?1:0)):0;state.tick++;
  const intervals=[2,4,8,16,32],days=[1,3,7,14,30];c.dueTick=state.tick+intervals[c.box];c.due=Date.now()+days[c.box]*86400000;
  logV3('card',d.id,c.unit,ok);view.cardRevealed=false;changed();return;
 }
 if(a==='craft-rubbing'){if(state.extraItems.includes('paper')&&state.done.includes('bag')&&state.done.includes('diary')){if(!state.crafted.includes('rubbing'))state.crafted.push('rubbing');toast(text('Оттиск: монета №7 — ящик клуба.','Rubbing: coin 7 — club drawer.'));changed();}else toast(text('Нужны бумага из показаний, карандаш из сумки и монета из дневника.','You need source paper, a pencil from the bag and the diary coin.'));return;}
 if(a==='craft-torch'){if(usedProp('drawer')&&state.done.includes('receipt')){if(!state.crafted.includes('torch'))state.crafted.push('torch');changed();}else toast(text('Сначала открой ящик и изучи чек.','Open the drawer and read the receipt first.'));return;}
 if(a==='crafted-use'){const prop=d.item==='rubbing'?'drawer':'lamp',ch=d.item==='rubbing'?1:2;if(state.scene!==ch||!state.crafted.includes(d.item)){toast(text('Этот предмет нужен в другой главе.','Use this item in its matching chapter.'));return;}if(!state.inventoryUsed.includes(prop))state.inventoryUsed.push(prop);if(!state.inventoryUsed.includes(d.item))state.inventoryUsed.push(d.item);view.propId=prop;view.modal='prop';changed();return;}
 if(a==='prop-help'){const p=INSPECTION_PROPS.find(p=>p.id===view.propId);if(p?.ch===state.scene&&!usedProp(p.id)){state.inventoryUsed.push(p.id);logV3('assistance','prop-'+p.id,CHAPTERS[state.scene].unit,false,1);changed();toast(text('Напарник помог проверить находку.','Your partner helped inspect the discovery.'));}return;}
 if(a==='photo-detail'){if(!state.photoDetails.includes(d.id))state.photoDetails.push(d.id);state.scanFound=state.photoDetails.includes('moon');changed();return;}
 if(a==='photo-verify'){if(state.photoDetails.length===3){state.photoVerified=true;changed();}return;}
 if(a==='cipher-check'){if(trimAnswer(view.cipherText)==='bridge'){state.cipherSolved=true;state.decoderDone=true;changed();}else toast(text('Сдвинь каждую букву на одну назад: C → B. Попробуй снова.','Move each letter back one step: C → B. Try again.'));return;}
 if(a==='assessment-next'){
  const phase=view.assessPhase,qs=TEST_BANK[phase];if(view.assessChoice==null||state.assess[phase])return;
  view.assessAnswers.push(view.assessChoice);view.assessChoice=null;
  if(view.assessAnswers.length===qs.length){state.assess[phase]={score:view.assessAnswers.filter((v,i)=>v===qs[i].a).length,total:qs.length,answers:[...view.assessAnswers],date:new Date().toISOString()};save();}else view.assessIndex++;render();return;
 }
 if(a==='export-save'){downloadBlob(new Blob([JSON.stringify({format:'english-detective-save',version:3,save:state},null,2)],{type:'application/json'}),'english-detective-save.json');return;}
 if(a==='import-apply'){if(view.importState&&!demoBackupV3){try{localStorage.setItem(KEY+'_before_import',JSON.stringify(state));}catch{}state=view.importState;view.importState=null;view.modal=null;initV3();changed();}return;}
 if(a==='demo'){
  demoBackupV3??=structuredClone(state);state=fresh();initV3();state.started=true;state.unlocked=3;state.demo=true;state.done=Object.keys(TASKS);state.legacyCompleted=[0,1,2,3];state.boardLinks=CASE_LINKS.map(l=>l.id);view.modal='demo';render();return;
 }
 if(a==='demo-scene'){state.scene=Number(d.scene);view.modal=null;render();return;}
 if(a==='demo-exit'&&demoBackupV3){state=demoBackupV3;demoBackupV3=null;view.modal=null;render();return;}
},true);
// Demo saves cannot overwrite real progress, including when the app is closed mid-demo.
const realSaveV3=save;save=function(){if(!demoBackupV3)realSaveV3();};
const gameWithDemoV3=gamePage;gamePage=function(){const html=gameWithDemoV3();return demoBackupV3?`<div class="v3-demo-banner">DEMO · ${text('Пример данных','Example data')} ${v3Button('demo-exit',text('Вернуться к своему прогрессу','Return to my progress'))}</div>`+html:html;};
document.addEventListener('input',e=>{if(e.target.id==='v3-cipher')view.cipherText=e.target.value;});
document.addEventListener('submit',e=>{if(e.target.id==='v3-explanation-form'){e.preventDefault();state.explanations[state.scene]=String(new FormData(e.target).get('explanation')).trim().slice(0,500);save();toast(text('Вывод сохранён в досье','Explanation saved to the case file'));return;}if(e.target.id!=='v3-word-form')return;e.preventDefault();const form=new FormData(e.target),word=String(form.get('word')).trim(),translation=String(form.get('translation')).trim();if(!word||!translation)return;cardV3('custom-'+Date.now(),word.slice(0,100),translation.slice(0,180),'Personal');save();render();});
document.addEventListener('change',async e=>{if(e.target.id!=='v3-import')return;if(demoBackupV3){toast(text('Выйди из демонстрации, чтобы загрузить своё сохранение.','Exit the demo to import your save.'));return;}try{const file=e.target.files[0];if(!file)return;if(file.size>5000000)throw Error('File too large');view.importState=validateSaveV3(JSON.parse(await file.text()));view.modal='import-confirm';render();}catch(err){toast(text('Сохранение не загружено: неверный формат или версия.','Save not imported: invalid format or version.'));}});
document.addEventListener('keydown',e=>{
 if(e.key!=='Tab'||!view.modal)return;const modal=document.querySelector('.modal');if(!modal)return;
 const all=[...modal.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,audio[controls],a[href]')].filter(el=>el.getClientRects().length),first=all[0],last=all.at(-1);
 if(!first)return;if(e.shiftKey&&(document.activeElement===first||document.activeElement===modal)){last.focus();e.preventDefault();}else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===modal)){first.focus();e.preventDefault();}
});
if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)state.settings.motion=false;
let desktopToolsV3=innerWidth>960;
window.addEventListener('resize',()=>{const desktop=innerWidth>960;if(desktop!==desktopToolsV3){document.querySelector('.v3-tools')?.toggleAttribute('open',desktop);desktopToolsV3=desktop;}});
// This listener precedes the legacy document capture handler which consumes drill clicks.
window.addEventListener('click',e=>{const b=e.target.closest('[data-drill-answer]');if(!b)return;const t=TASKS[view.task],q=PRACTICE_BANK[t?.skill]?.[view.drillStep||0];if(q){logV3('mini-lesson',`${view.task}-drill-${view.drillStep||0}`,t.unit,Number(b.dataset.drillAnswer)===q.a);state.tick++;save();}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-review-choice]');if(!b||state.reviewDone.includes(view.reviewIdx))return;const q=REVIEW[view.reviewIdx];if(!q)return;const ok=Number(b.dataset.reviewChoice)===q.a;logV3('revision',`revision-${view.reviewIdx}`,q.unit,ok);state.tick++;if(!ok){const id=`revision-${view.reviewIdx}`;cardV3(id,q.q,q.opts[q.a],q.unit,true);state.cards[id].dueTick=state.tick+2;state.cards[id].due=Date.now()+86400000;}save();},true);
function taskCatalogueV3(){
 const catalogue=Object.entries(TASKS).map(([id,t])=>({id,unit:t.unit,lesson:t.lesson,skill:t.skill,objective:t.objective,type:t.type,correctAnswer:t.correctAnswer,explanation:t.explain,hints:t.hints}));
 function add(id,q,unit,lesson,objective,type='choice'){
  const options=q.opts||q.choices;const a=q.a??q.answer;const explanation=q.why||q.reason||q.explain;
  catalogue.push({id,unit,lesson,skill:unit,objective,type,question:q.q||q.title,options,correctAnswer:options[a],explanation,hints:['Compare the context and the example.',explanation,options[a]]});
 }
 CASE_ROUTES.forEach((data,ch)=>{const unit=CHAPTERS[ch].unit.split(' + ')[0],lesson=TASKS[CHAPTERS[ch].required[0]].lesson;data.routes.forEach((q,i)=>add(`route-${ch}-${i}`,q,unit,lesson,'Read two sources and identify a supported fact.'));add(`deduction-${ch}`,data.deduction,unit,lesson,'Compare evidence and explain why a conclusion is supported.');data.side.questions.forEach((q,i)=>add(`side-${ch}-${i}`,q,data.side.unit,data.side.lesson,'Use English to help another student.'));});
 for(const [unit,qs] of Object.entries(PRACTICE_BANK))qs.forEach((q,i)=>add(`practice-${unit}-${i}`,q,unit,SYLLABUS.find(s=>s[0]===unit)?.[1]||unit,'Practise a language structure with a short example.'));
 REVIEW.forEach((q,i)=>add(`revision-${i}`,q,q.unit,q.lesson,'Revise a semester topic in an original context.'));
 for(const phase of ['pre','post'])TEST_BANK[phase].forEach((q,i)=>add(`${phase}-${i}`,q,q.unit,SYLLABUS.find(s=>s[0]===q.unit)?.[1]||q.unit,'Sample topic knowledge; this is not a level assessment.'));
 CASE_LINKS.forEach(q=>add(`link-${q.id}`,q,CHAPTERS[q.ch].unit.split(' + ')[0],'Evidence comparison','Connect two found clues and choose a supported explanation.'));
 FINAL_REASONS.forEach((q,i)=>add(`final-${i}`,q,'Technology','Keeping in Touch','Compare all sources and reject an unsupported accusation.'));
 return catalogue;
}
render();

