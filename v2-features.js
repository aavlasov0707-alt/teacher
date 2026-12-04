/* English Detective 2.0 — original feature expansion. No external services. */
'use strict';
const FEATURE_VERSION='2.0';
function optionsOrderV2(arr,key){const n=arr.length;if(n<2)return arr.map((_,i)=>i);const hash=[...String(key)].reduce((sum,c)=>((sum*33+c.charCodeAt(0))>>>0),17);const shift=1+hash%(n-1);const ids=arr.map((_,i)=>(i+shift)%n);if(hash%3===0)ids.reverse();return ids;}
const CASE_LINKS=[
 {id:'class',ch:0,items:['letter','laptop'],title:'The first connection',ru:'Письмо + ноутбук',choices:['The note and the computer mention the same game.','The letter is about a river.','The computer is broken.'],answer:0,reason:'Both clues point to a student project called Midnight.',note:'Letter + computer: the message belongs to the Midnight project.'},
 {id:'library',ch:1,items:['diary','receipt'],title:'The missing batteries',ru:'Дневник + чек',choices:['Someone bought batteries before the meeting.','Alex bought a bridge.','The teacher lost a wallet.'],answer:0,reason:'The diary and receipt give a reason for a trip to the library.',note:'Diary + receipt: batteries are part of the club plan.'},
 {id:'river',ch:2,items:['voice','timeline'],title:'The correct time',ru:'Аудиозапись + хронология',choices:['The lights went out at seven o’clock.','Alex arrived at half past seven.','The bridge closed at six.'],answer:0,reason:'The timeline shows 19:00, and the witness reports the lights.',note:'Voice + timeline: the lights failed at 19:00, before the 19:30 message.'},
 {id:'lab',ch:3,items:['terminal','report'],title:'Who sent the message?',ru:'Терминал + интервью',choices:['The extra messages came from a student project.','The teacher stole a computer.','The interview was filmed in a shop.'],answer:0,reason:'The system log points to an educational project, not a crime.',note:'System log + interview: Echo was part of a student learning project.'}
];
const CASE_ITEMS={
 letter:['letter','The letter','Записка'],laptop:['access','Laptop access','Код компьютера'],diary:['coin','Old coin №7','Монета №7'],receipt:['receipt','Battery receipt','Чек за батарейки'],alex:['statement','Witness statement','Показания Алекса'],voice:['recording','Voice recording','Аудиозапись'],timeline:['time','Event timeline','Хронология'],terminal:['terminal','Computer log','Системный журнал'],report:['interview','Interview note','Интервью'],photo:['photo','Team photograph','Фото команды'],startup:['badge','Club card','Карточка клуба'],postcard:['postcard','Riverside postcard','Открытка'],server:['archive','Archive key','Ключ архива']
};
const INSPECTION_PROPS=[
 {id:'cabinet',ch:0,x:11,y:68,icon:'▥',title:'Locked cabinet',ru:'Закрытый шкаф',needed:'access',discovery:'A paper in the cabinet says: “The Midnight team meets in the library.”',clue:'Cabinet: the Midnight team meets in the library.'},
 {id:'drawer',ch:1,x:84,y:64,icon:'▤',title:'Library drawer',ru:'Ящик библиотеки',needed:'coin',discovery:'The old coin opens a small drawer. Inside: a picture of the Midnight student club.',clue:'Drawer: a student-club photograph was hidden here.'},
 {id:'lamp',ch:2,x:51,y:67,icon:'◈',title:'Broken lamp',ru:'Неисправный фонарь',needed:'receipt',discovery:'The batteries on the receipt fit a small light. Someone planned to repair the riverside lights.',clue:'Lamp: the batteries were for a small repair, not a crime.'},
 {id:'archive',ch:3,x:48,y:80,icon:'▣',title:'Archive lock',ru:'Замок архива',needed:'archive',discovery:'The key opens the student club archive. The missing page is safe inside.',clue:'Archive: the missing page was stored by the student club.'}
];
const TEST_BANK={
 pre:[
  {unit:'Changes',q:'I ___ live in a small town.',opts:['used to','am used','use'],a:0,why:'Used to describes a past habit.'},
  {unit:'Money',q:'We have only two tickets. We need three. We do not have ___ tickets.',opts:['enough','too many','many'],a:0,why:'Enough means sufficient.'},
  {unit:'Nature',q:'This park is ___ than that park.',opts:['greener','greenest','green'],a:0,why:'Use -er + than for a comparison.'},
  {unit:'Society',q:'The old book ___ found yesterday.',opts:['was','is','were'],a:0,why:'Past passive: was + past participle.'},
  {unit:'Technology',q:'I ___ just sent a message.',opts:['have','was','did'],a:0,why:'Have + past participle makes Present Perfect.'},
  {unit:'Fame',q:'She said that she ___ happy.',opts:['was','are','be'],a:0,why:'Reported speech can change am/is to was.'}
 ],
 post:[
  {unit:'Changes',q:'We ___ play together after school.',opts:['used to','using','was'],a:0,why:'Used to + base verb describes a past habit.'},
  {unit:'Money',q:'There is not ___ time to buy another ticket.',opts:['enough','many','too many'],a:0,why:'Enough can be used with uncountable nouns.'},
  {unit:'Nature',q:'The river is ___ than the small stream.',opts:['wider','widest','wide'],a:0,why:'Comparative adjective + than.'},
  {unit:'Society',q:'These photos ___ taken in Tyumen.',opts:['were','was','did'],a:0,why:'Past passive with plural photos: were taken.'},
  {unit:'Technology',q:'Mira ___ already checked the file.',opts:['has','have','is'],a:0,why:'Has + past participle with she/he/Mira.'},
  {unit:'Fame',q:'Alex said that he ___ in the library.',opts:['was','am','are'],a:0,why:'Reported speech: I am → he was.'}
 ]
};
const PRACTICE_BANK={
 'Changes':[
  {q:'When I was younger, I ___ play football.',opts:['used to','will','am'],a:0,why:'Used to + verb: past habit.'},
  {q:'Mira stayed home ___ she was tired.',opts:['because','so','after'],a:0,why:'Because shows a reason.'},
  {q:'___ you tell me where the library is?',opts:['Could','Did','Is'],a:0,why:'Could you tell me...? is a polite request.'}
 ],
 'Money':[
  {q:'This is the student ___ found the coin.',opts:['who','when','where'],a:0,why:'Who describes a person.'},
  {q:'We need more money. We do not have ___.',opts:['enough','too many','few'],a:0,why:'Enough = sufficient.'},
  {q:'___ is the ticket?',opts:['How much','How many','How old'],a:0,why:'How much asks about a price.'}
 ],
 'Nature':[
  {q:'The Tura is ___ than this small stream.',opts:['wider','widest','wide'],a:0,why:'Use comparative + than.'},
  {q:'There is ___ old bridge near the park.',opts:['an','a','—'],a:0,why:'An before a vowel sound.'},
  {q:'The ground is wet. It ___ be because of the rain.',opts:['could','has','will to'],a:0,why:'Could be expresses a possibility.'}
 ],
 'Society':[
  {q:'This photo ___ taken yesterday.',opts:['was','were','is going'],a:0,why:'Past passive: was taken.'},
  {q:'I have a problem ___ my phone.',opts:['with','to','at'],a:0,why:'Have a problem with something.'},
  {q:'Could you ___ me, please?',opts:['help','helps','helped'],a:0,why:'Could + base verb.'}
 ],
 'Technology':[
  {q:'I ___ sent the email.',opts:['have','am','did'],a:0,why:'Present Perfect: have sent.'},
  {q:'If we find the file, we ___ tell the teacher.',opts:['will','would','are'],a:0,why:'First conditional: if + present, will.'},
  {q:'I disagree, ___ I understand your idea.',opts:['but','because of','so that'],a:0,why:'But contrasts two ideas.'}
 ],
 'Fame':[
  {q:'He said that he ___ happy.',opts:['was','am','are'],a:0,why:'Am → was in reported speech.'},
  {q:'Could you ___ me a favour?',opts:['do','did','done'],a:0,why:'Could + base verb.'},
  {q:'If I had time, I ___ watch this film.',opts:['would','will','am'],a:0,why:'Second conditional: would + verb.'}
 ],
 'Team-building':[
  {q:'Good teams ___ ideas.',opts:['share','shares','shareds'],a:0,why:'Teams (plural) share.'},
  {q:'We should listen ___ others.',opts:['to','at','in'],a:0,why:'Listen to someone.'},
  {q:'Let’s work ___.',opts:['together','yesterday','alone always'],a:0,why:'Work together.'}
 ]
};
const FINAL_REASONS=[
 {q:'Where did the first strange message come from?',choices:['An extra student-club project connected to the laptop.','A real police investigation.','A shop in another city.'],answer:0,explain:'The letter, laptop and system log all point to a student club.'},
 {q:'What happened near the river at 19:00?',choices:['The lights went out.','The class started.','Alex bought a bicycle.'],answer:0,explain:'The witness recording and the event timeline agree.'},
 {q:'What is the safest final conclusion?',choices:['The mystery was part of a fictional learning game; nobody was in danger.','The real teacher committed a crime.','The university has disappeared.'],answer:0,explain:'The final project log and archive show a safe educational game.'}
];
function initializeV2(){
 const defaults={boardLinks:[],bonusFinds:[],boardErrors:0,inventoryUsed:[],assess:{pre:null,post:null},practice:{},weakQueue:[],reviewMisses:{},transcripts:{},scanFound:false,decoderDone:false,finalProof:[],finalMisses:0};
 for(const [k,v] of Object.entries(defaults))if(state[k]===undefined)state[k]=JSON.parse(JSON.stringify(v));
 view.selectedItem??=null;view.boardSelected??=[];view.boardCandidate??=null;view.boardChoice??=null;view.boardFeedback??='';view.assessPhase??='pre';view.assessIndex??=0;view.assessAnswers??=[];view.finalChoice??=null;view.finalMessage??='';view.decoderLetters??=[];view.practiceUnit??='Changes';view.practiceIndex??=0;view.practiceResult??=null;
}
initializeV2();
const acquiredItems=()=>Object.entries(CASE_ITEMS).filter(([task])=>state.done.includes(task)).map(([,item])=>item[0]);
const hasItem=id=>acquiredItems().includes(id);
const usedProp=id=>state.inventoryUsed.includes(id);
const solvedLink=()=>CASE_LINKS.filter(x=>state.boardLinks.includes(x.id)).length;
const linkForChapter=ch=>CASE_LINKS[ch];
function renderV2Pills(){return `<span class="pill neutral">${text('Связи улик','Evidence links')}: ${solvedLink()}/4</span><span class="pill">${text('Предметы','Items')}: ${acquiredItems().length}</span>`}
const oldSidebar=sidebar;
sidebar=function(){let s=oldSidebar();s=s.replace('data-action="notebook"', 'data-action="notebook"');
 s=s.replace('<button class="nav-item ', `<button class="nav-item `);
 const n=`<button class="nav-item v2nav" data-v2="board">${icon('spark')}<span class="nav-label">${text('Доска улик','Evidence board')}</span><span class="num">${solvedLink()}/4</span></button><button class="nav-item v2nav" data-v2="inventory">${icon('book')}<span class="nav-label">${text('Инвентарь','Inventory')}</span><span class="num">${acquiredItems().length}</span></button><button class="nav-item v2nav" data-v2="practice">${icon('repeat')}<span class="nav-label">${text('Тренажёр','Practice lab')}</span></button>`;
 s=s.replace('</nav>',n+'</nav>');return s;
};
const oldSceneHtml=sceneHtml;
sceneHtml=function(){let h=oldSceneHtml();const props=INSPECTION_PROPS.filter(p=>p.ch===state.scene).map(p=>`<button class="scene-prop ${usedProp(p.id)?'prop-solved':''}" style="left:${p.x}%;top:${p.y}%" data-v2="prop" data-prop="${p.id}" title="${esc(p.title)}" aria-label="${esc(p.title)}">${p.icon}</button>`).join('');
 h=h.replace('<div class="scene-task-count">',props+'<div class="scene-task-count">');
 return h;
};
const oldNarrator=narrator;
narrator=function(){const n=oldNarrator();if(state.scene===1&&state.done.includes('alex')){return state.trust>=2?['alex','Thank you for asking politely. I can help you open the old drawer.','Спасибо, что спросил вежливо. Я помогу открыть старый ящик.']:['alex','I am not ready to share everything. Please check the diary and the desk.','Я не готов рассказать всё. Проверь дневник и стол.']}if(state.scene===3&&state.done.includes('terminal'))return ['mira','The Midnight club built Echo. The log shows it is part of a learning game.','Клуб Midnight создал Echo. В журнале видно, что это часть учебной игры.'];return n};
const oldGamePage=gamePage;
gamePage=function(){let h=oldGamePage();const p=linkForChapter(state.scene),linked=state.boardLinks.includes(p.id);
 const strip=`<div class="v2-tools"><button class="btn ghost" data-v2="board">${icon('spark')} ${text('Связать улики','Connect evidence')} · ${solvedLink()}/4</button><button class="btn ghost" data-v2="inventory">${icon('book')} ${text('Предметы','Inventory')} · ${acquiredItems().length}</button><button class="btn ghost" data-v2="practice">${icon('repeat')} ${text('Тренажёр','Practice')}</button><button class="btn ghost" data-campus="open">${icon('phone')} ${text('Английский в кампусе','Campus English')}</button></div>`;
 const notice=completed(state.scene)&&routeDoneV3(state.scene)&&!linked?`<div class="v2-stage-note"><strong>${text('Собери вывод по главе','Make your chapter deduction')}</strong><p>${text('Основные задания завершены. Свяжи две найденные улики на доске, чтобы продолжить расследование.','The main clues are solved. Connect two pieces of evidence on the board to continue.')}</p><button class="btn primary small" data-v2="board">${text('Открыть доску','Open evidence board')}</button></div>`:'';
 h=h.replace('<div class="scene-controls">',strip+notice+'<div class="scene-controls">');
 h=h.replace('CASE FILE','CASE FILE');return h;
};
function inventoryBody(){const inventory=Object.entries(CASE_ITEMS).filter(([task])=>state.done.includes(task));const selected=view.selectedItem;
 const active=INSPECTION_PROPS.find(x=>x.ch===state.scene);
 const output=`<p class="muted">${text('Найденные предметы можно применять к специальным объектам в локациях. Сначала выбери предмет, затем закрой окно и нажми на отмеченный объект.','Select an item, close this window, and tap a marked object in the game scene to use it.')}</p><div class="v2-inventory-grid">${inventory.length?inventory.map(([task,item])=>`<button class="v2-inventory-item ${selected===item[0]?'chosen':''}" data-v2="select-item" data-item="${item[0]}"><b class="v2-itemglyph">${item[0]==='coin'?'⑦':item[0]==='archive'?'⚿':item[0]==='photo'?'▧':'✧'}</b><b>${esc(text(item[2],item[1]))}</b><span class="small muted">${esc(item[1])}</span></button>`).join(''):`<div class="noted">${text('Сначала исследуй предметы на первой локации.','Explore the first room to find items.')}</div>`}</div><div class="v2-selection">${selected?text('Выбран предмет: ','Selected item: ')+esc(CASE_ITEMS[Object.keys(CASE_ITEMS).find(id=>CASE_ITEMS[id][0]===selected)]?.[2]||selected):text('Предмет не выбран.','No item selected.')} ${selected?`<button class="btn small ghost" data-v2="clear-item">${text('Убрать выбор','Deselect')}</button>`:''}</div>${active?`<div class="noted">${text('Объект в этой главе:','Object in this chapter:')} <b>${esc(text(active.ru,active.title))}</b> ${usedProp(active.id)?'✓':''}</div>`:''}<div class="modal-footer"><button class="btn ghost" data-action="close">${text('Вернуться к сцене','Back to scene')}</button><button class="btn primary" data-v2="board">${text('К доске улик','Evidence board')}</button></div>`;
 return wrapModal(text('Инвентарь детектива','Detective inventory'),output,{large:true,sub:'USE OBJECTS · EXPLORE SCENES'});
}
function propBody(){const p=INSPECTION_PROPS.find(q=>q.id===view.propId);if(!p)return inventoryBody();const success=usedProp(p.id),item=acquiredItems().find(x=>x===p.needed);
 return wrapModal(text(p.ru,p.title),`<div class="v2-prop-card"><div class="v2-prop-art">${p.icon}</div><div><h3>${esc(p.title)}</h3><p>${success?esc(p.discovery):text('Здесь что-то спрятано. Возможно, один из предметов из инвентаря поможет.','Something is hidden here. An item in your inventory may help.')}</p></div></div><div class="divider"></div>${success?`<div class="feedback good">${text('Открыто!','Unlocked!')} ${esc(p.clue)}</div>`:`<p class="muted">${text('Нужный предмет находится в другой улике. Выбери предмет и вернись сюда.','The required object is one of the clues. Select an item and return here.')}</p><div class="v2-inventory-grid">${acquiredItems().map(id=>{const item=Object.values(CASE_ITEMS).find(x=>x[0]===id);return `<button class="v2-inventory-item" data-v2="use-item" data-item="${id}" data-prop="${p.id}">${esc(text(item[2],item[1]))}</button>`}).join('')}</div>`}<div class="modal-footer"><button class="btn ghost" data-action="close">${text('Закрыть','Close')}</button></div>`,{sub:'POINT & CLICK · APPLY AN ITEM'});
}
function boardBody(){const p=linkForChapter(state.scene),cards=CASE_LINKS.flatMap(l=>l.items).filter((v,i,a)=>a.indexOf(v)===i).filter(id=>state.done.includes(id));const n=view.boardSelected||[],candidate=view.boardCandidate;
 const list=CASE_LINKS.map((l,i)=>`<div class="v2-link-line ${state.boardLinks.includes(l.id)?'linked':''}"><span class="v2-link-number">0${i+1}</span><div><b>${esc(l.title)}</b><small>${state.boardLinks.includes(l.id)?esc(l.note):i>state.unlocked?text('Пока закрыто','Locked'):text('Найди и соедини две связанные улики','Connect two related clues')}</small></div><span>${state.boardLinks.includes(l.id)?'✓':'◇'}</span></div>`).join('');
 let puzzle='';
 if(candidate){puzzle=`<div class="v2-deduction"><div class="keylabel">CONNECT THE FACTS · ${esc(candidate.title)}</div><p><b>${text('Какой вывод можно сделать?','Which conclusion is correct?')}</b></p>${optionsOrderV2(candidate.choices,candidate.id).map((i,n)=>`<button class="option ${view.boardChoice===i?'selected':''}" data-v2="board-choice" data-i="${i}"><span class="letter">${String.fromCharCode(65+n)}</span>${esc(candidate.choices[i])}</button>`).join('')}<div class="modal-footer"><button class="btn primary" data-v2="board-check" ${view.boardChoice===null?'disabled':''}>${text('Подтвердить вывод','Confirm deduction')}</button></div></div>`;
 } else puzzle=`<p class="muted">${text('Выбери две улики на английском. Если связь логична, объясни её одним предложением.','Choose two evidence cards, then make a short English deduction.')}</p><div class="v2-board-grid">${cards.map(id=>`<button class="v2-evidence-card ${n.includes(id)?'selected':''} ${CASE_LINKS.some(l=>l.items.includes(id)&&state.boardLinks.includes(l.id))?'matched':''}" data-v2="evidence" data-evidence="${id}"><span class="keylabel">EVIDENCE · ${esc(TASKS[id].unit)}</span><strong>${esc(TASKS[id].title)}</strong><small>${esc(TASKS[id].clue)}</small></button>`).join('')}</div><div class="v2-board-help">${n.length===0?text('Выбрано 0/2 улик','Selected 0/2 clues'):text('Выбрано: ','Selected: ')+n.map(id=>TASKS[id].title).join(' + ')}</div>`;
 return wrapModal(text('Доска расследования','Evidence board'),`<div class="v2-board-banner"><div><span class="keylabel">MIDNIGHT CASE BOARD</span><h3>${solvedLink()}/4 ${text('логических связей','logical connections')}</h3></div><b>⌁</b></div>${puzzle}${view.boardFeedback?`<div class="feedback bad">${esc(view.boardFeedback)}</div>`:''}<div class="divider"></div><div class="v2-links">${list}</div><div class="modal-footer"><button class="btn ghost" data-action="close">${text('Вернуться к сцене','Back to scene')}</button>${state.finished?`<button class="btn primary" data-v2="reopen-ending">${text('К финалу','To the ending')}</button>`:''}</div>`,{large:true,sub:'EVIDENCE IS NOT THE SAME AS A GUESS'});
}
function photoBody(){return wrapModal(text('Исследование фотографии','Photo investigation'),`<p class="muted">${text('Осмотри старую фотографию: какая деталь повторяется на других уликах?','Inspect the old photograph. Which detail appears on other clues?')}</p><div class="v2-photo-scene"><div class="v2-photo-frame"><div class="v2-photo-person">♟　♟　♟</div><div class="v2-photo-caption">ENGLISH CLUB · TYUMEN</div><button data-v2="photo-spot" data-spot="wrong" class="v2-photo-spot first" aria-label="Corner of the photo">✦</button><button data-v2="photo-spot" data-spot="moon" class="v2-photo-spot second" aria-label="Small symbol on a backpack">☾</button></div></div>${state.scanFound?`<div class="feedback good">${text('Найден знак полумесяца на рюкзаке. Этот символ принадлежит клубу Midnight.','You found a crescent on a backpack. It belongs to the Midnight club.')}</div>`:''}<div class="modal-footer"><button class="btn ghost" data-action="close">${text('Вернуться','Back')}</button></div>`,{sub:'BONUS · VISUAL EVIDENCE'});}
function decoderBody(){return wrapModal(text('Расшифруй слово','Decode the message'),`<p class="muted">${text('В телефоне появилось зашифрованное слово. Составь английское слово для места, рядом с которым мы ищем улики.','Unscramble the English word for a place near the next clues.')}</p><div class="v2-code-display">${esc(view.decoderLetters.map(i=>'GDBEIR'[i]).join('')||'______')}</div><div class="chip-row">${[...('GDBEIR')].map((letter,i)=>`<button class="chip ${view.decoderLetters.includes(i)?'used':''}" data-v2="decoder-letter" data-i="${i}" ${view.decoderLetters.includes(i)?'disabled':''}>${letter}</button>`).join('')}</div><p class="small muted">HINT: This goes over a river.</p>${state.decoderDone?`<div class="feedback good">BRIDGE — ${text('мост. Ты разгадал дополнительное сообщение.','a crossing over a river. You decoded an extra message.')}</div>`:''}<div class="modal-footer"><button class="btn ghost" data-v2="decoder-clear">${text('Очистить','Clear')}</button><button class="btn primary" data-v2="decoder-check">${text('Проверить','Check')}</button></div>`,{sub:'EXTRA PUZZLE · WORD DECODER'});}
function assessmentBody(){const phase=view.assessPhase,items=TEST_BANK[phase],done=state.assess[phase],idx=view.assessIndex;
 if(done){const pre=state.assess.pre,post=state.assess.post;return wrapModal(text('Результат короткой проверки','Quick check results'),`<div class="v2-test-result"><span class="keylabel">${phase==='pre'?'ENTRY CHECK':'EXIT CHECK'}</span><h2>${done.score}/6</h2><p>${text('Это короткая проверка по шести темам, не официальный тест уровня A2.','A short check across six topics, not an official level assessment.')}</p></div>${pre&&post?`<div class="noted">${text('До прохождения','Before')}: ${pre.score}/6 → ${text('после','after')}: ${post.score}/6. ${text('Изменение','Change')}: ${post.score-pre.score>=0?'+':''}${post.score-pre.score}. ${text('Возможен эффект повторного тестирования.','Practice effects may influence the result.')}</div>`:''}<div class="modal-footer"><button class="btn ghost" data-action="close">${text('Закрыть','Close')}</button><button class="btn primary" data-v2="assessment-${phase==='pre'?'post':'pre'}">${phase==='pre'?text('К проверке после игры','To exit check'):text('Входная проверка','Entry check')}</button></div>`,{sub:'SHORT CHECK · NO GRADES'});}
 const q=items[idx],chosen=view.assessChoice;const quiz=`<div class="row spread"><span class="pill">${esc(q.unit)}</span><span class="small muted">${idx+1}/6</span></div><div class="progress-track" style="margin:12px 0 22px"><span style="width:${idx/6*100}%"></span></div><p class="task-question">${esc(q.q)}</p><div class="choice-list">${optionsOrderV2(q.opts,phase+'-'+idx).map((i,n)=>`<button class="option ${chosen===i?'selected':''}" data-v2="assessment-choice" data-i="${i}"><span class="letter">${String.fromCharCode(65+n)}</span>${esc(q.opts[i])}</button>`).join('')}</div><p class="small muted">${text('Правильные ответы и объяснения будут доступны после завершения.','You can review answers and explanations after finishing.')}</p><div class="modal-footer"><button class="btn ghost" data-action="close">${text('Закрыть','Close')}</button><button class="btn primary" ${chosen===null?'disabled':''} data-v2="assessment-next">${idx===5?text('Показать результат','Show result'):text('Следующий вопрос','Next question')}</button></div>`;
 return wrapModal(phase==='pre'?text('Входная мини-проверка','Entry mini-check'):text('Итоговая мини-проверка','Exit mini-check'),quiz,{sub:'A2 · 6 ORIGINAL QUESTIONS · NO HINTS'});
}
function practiceBody(){const unit=view.practiceUnit||'Changes',questions=PRACTICE_BANK[unit],idx=Math.min(view.practiceIndex||0,2),q=questions[idx],data=state.practice[unit]||{correct:0,attempts:0,rounds:0};const done=view.practiceComplete;
 return wrapModal(text('Адаптивная практика','Adaptive practice lab'),`<p class="muted">${text('Повторяй слабые темы без штрафов. После ошибок игра предложит тренировку, но ты можешь начать самостоятельно.','Practice difficult topics without penalties. You can start any topic at any time.')}</p><div class="v2-unit-tabs">${Object.keys(PRACTICE_BANK).map(s=>`<button class="btn small ${s===unit?'primary':'ghost'}" data-v2="practice-unit" data-unit="${esc(s)}">${esc(s)}</button>`).join('')}</div>${done?`<div class="v2-test-result"><b class="keylabel">PRACTICE COMPLETE</b><h2>${view.practiceCorrect||0}/3</h2><p>${text('Ты закончил три вопроса. Ошибки подсказали, что стоит повторить.','You finished three questions. Review any mistakes.')}</p></div><button class="btn primary" data-v2="practice-restart">${text('Повторить эту тему','Repeat this topic')}</button>`:`<div class="v2-practice-head"><span class="pill">${esc(unit)}</span><span class="small muted">${idx+1}/3</span></div><h3>${esc(q.q)}</h3><div class="choice-list">${optionsOrderV2(q.opts,unit+'-'+idx).map((i,n)=>`<button class="option ${view.practiceChoice===i?'selected':''}" data-v2="practice-choice" data-i="${i}"><span class="letter">${String.fromCharCode(65+n)}</span>${esc(q.opts[i])}</button>`).join('')}</div>${view.practiceResult!==null?`<div class="feedback ${view.practiceResult?'good':'bad'}">${esc(q.why)}</div>`:''}<div class="modal-footer"><button class="btn ghost" data-action="close">${text('Закрыть','Close')}</button>${view.practiceResult===null?`<button class="btn primary" data-v2="practice-check" ${view.practiceChoice===null?'disabled':''}>${text('Проверить','Check')}</button>`:`<button class="btn primary" data-v2="practice-next">${text('Далее','Next')}</button>`}</div>`}<div class="divider"></div><p class="small muted">${text('Попыток по этой теме','Attempts in this topic')}: ${data.attempts}; ${text('верных ответов','correct responses')}: ${data.correct}. ${text('Рекомендации не являются экзаменационной оценкой.','Recommendations are not a formal grade.')}</p>`,{large:true,sub:'SMART PRACTICE · 3 STEPS PER TOPIC'});
}
function trainingBodyV2(t){if(state.drills[t.skill]||(state.mistakes[t.skill]||0)<3)return '';const skill=t.skill;const qs=PRACTICE_BANK[skill]||PRACTICE_BANK.Changes;const idx=view.drillStep||0;const q=qs[Math.min(idx,2)];
 return `<div class="remedial v2-training"><span class="pill">SMART HELP · ${esc(skill)}</span><h3>${text('Мини-урок: три шага','Mini-lesson: three steps')}</h3><p class="small muted">${esc(TRAINING[skill]?.tip||'Practise the rule.')}</p>${view.showDrill?`<div class="v2-practice-head"><span>${idx+1}/3</span></div><p><b>${esc(q.q)}</b></p><div class="training-options">${optionsOrderV2(q.opts,skill+'-drill-'+idx).map((i,n)=>`<button class="btn small ${view.drillResult===i?'primary':'ghost'}" data-drill-answer="${i}">${esc(q.opts[i])}</button>`).join('')}</div>${view.drillResult!==null?`<div class="small" style="margin-top:9px">${view.drillResult===q.a?'✓ ':'↻ '}${esc(q.why)}</div>`:''}`:`<button class="btn ghost small" data-action="drill-open">${icon('book')} ${text('Повторить правило · 3 вопроса','Revise the rule · 3 questions')}</button>`}</div>`;
}
function finalBody(){const idx=state.finalProof.length,question=FINAL_REASONS[idx];if(!question)return endingBody();
 return wrapModal(text('Финальная дедукция','Final deduction'),`<div class="v2-final-heading"><span class="pill">THE LAST CASE · ${idx+1}/3</span><p>${text('Ты связал улики. Теперь сформулируй итог расследования на английском.','You connected the evidence. Now explain the case in English.')}</p></div><p class="task-question">${esc(question.q)}</p><div class="choice-list">${optionsOrderV2(question.choices,'final-'+idx).map((i,n)=>`<button class="option ${view.finalChoice===i?'selected':''}" data-v2="final-choice" data-i="${i}"><span class="letter">${String.fromCharCode(65+n)}</span>${esc(question.choices[i])}</button>`).join('')}</div>${view.finalMessage?`<div class="feedback bad">${esc(view.finalMessage)}</div>`:''}<div class="modal-footer"><button class="btn ghost" data-v2="board">${text('Перечитать улики','Review evidence')}</button><button class="btn primary" data-v2="final-check" ${view.finalChoice===null?'disabled':''}>${text('Подтвердить вывод','Confirm deduction')}</button></div>`,{sub:'THREE FINAL QUESTIONS · NO DEAD ENDS'});
}
const oldRenderModal=renderModal;
renderModal=function(){switch(view.modal){case 'inventory':return inventoryBody();case 'prop':return propBody();case 'board':return boardBody();case 'assessment':return assessmentBody();case 'practice':return practiceBody();case 'final':return finalBody();case 'photo':return photoBody();case 'decoder':return decoderBody();default:return oldRenderModal()}};
const oldNotebookBody=notebookBody;
notebookBody=function(){let x=oldNotebookBody();x=x.replace(".slice(0,3).join('')", ".join('')"); // actual string already rendered, fix by replacing in source via v2 wrapper below
 const badges=CHAPTERS.map((c,i)=>`<div class="metric"><strong>${state.done.includes(c.bonus)?'✦':'◇'}</strong><span>0${i+1} · ${state.done.includes(c.bonus)?text('Символ найден','Found'):text('Не найден','Not found')}</span></div>`).join('');
 x=x.replace(/<div class="note-grid" style="margin:17px 0">[\s\S]*?<\/div><div class="clue-list">/,`<div class="note-grid" style="margin:17px 0">${badges}</div><div class="clue-list">`);
 const extras=INSPECTION_PROPS.filter(p=>usedProp(p.id)).map(p=>`<div class="clue-card"><div class="clue-badge">⌁</div><div><b>${esc(p.title)}</b><p>${esc(p.clue)}</p></div></div>`).join('');
 return x.replace('<div class="clue-list">','<div class="clue-list">'+extras).replace('CASE FILE · COLLECTED EVIDENCE','CASE FILE · COLLECTED EVIDENCE · 4 SECRET SYMBOLS');
};
const oldReportBody=reportBody;
reportBody=function(){let x=oldReportBody();const pre=state.assess.pre,post=state.assess.post;
 const add=`<div class="divider"></div><h3>${text('Проверка знаний: до / после','Short knowledge check: before / after')}</h3><p class="small muted">${text('Шесть вопросов по шести темам. Результат ориентировочный, не официальный показатель CEFR.','Six items covering six topics. This is indicative, not a validated CEFR assessment.')}</p><div class="note-grid"><div class="metric"><strong>${pre?pre.score+'/6':'—'}</strong><span>${text('До игры','Before')}</span></div><div class="metric"><strong>${post?post.score+'/6':'—'}</strong><span>${text('После игры','After')}</span></div></div><div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn small ghost" data-v2="assessment-pre">${text('Входной тест','Entry check')}</button><button class="btn small primary" data-v2="assessment-post">${text('Итоговый тест','Exit check')}</button><button class="btn small ghost" data-v2="practice">${text('Тренажёр','Practice lab')}</button></div><div class="divider"></div><p class="small muted">${text('Ошибок в повторении','Revision mistakes')}: ${Object.values(state.reviewMisses).reduce((a,b)=>a+b,0)} · ${text('Открытых текстов аудио','Transcripts used')}: ${Object.values(state.transcripts).filter(Boolean).length} · ${text('Связей улик','Evidence links')}: ${solvedLink()}/4.</p>`;
 return x.replace('<div class="modal-footer">',add+'<div class="modal-footer">');
};
const oldTeacherBody=teacherBody;
teacherBody=function(){let x=oldTeacherBody();if(view.teacherTab!=='overview')return x;const note=`<div class="noted"><b>${text('Оценка знаний и поддержка','Learning and support')}</b><p>${text('Входной тест','Entry')}: ${state.assess.pre?.score??'—'}/6 · ${text('Итоговый тест','Exit')}: ${state.assess.post?.score??'—'}/6. ${text('Два коротких теста не доказывают эффект обучения; статистика только локальная.','Two short checks do not prove learning outcomes. All data stays in this browser.')}</p><p>${text('Ошибки в повторении','Revision errors')}: ${Object.values(state.reviewMisses).reduce((a,b)=>a+b,0)}; ${text('Транскрипты прослушивания','Listening transcripts')}: ${Object.values(state.transcripts).filter(Boolean).length}; ${text('Дедукции','Deductions')}: ${solvedLink()}/4.</p></div>`;return x.replace('<div class="modal-footer">',note+'<div class="modal-footer">');
};
const originalNextChapter=nextChapter;
nextChapter=function(){if(!completed(state.scene)){originalNextChapter();return}const link=linkForChapter(state.scene);if(!state.boardLinks.includes(link.id)){view.modal='board';view.boardSelected=[];view.boardCandidate=null;view.boardFeedback='';render();toast(text('Сначала свяжи найденные улики на доске.','First connect the evidence on the board.'));return}if(state.scene===3){view.finalChoice=null;view.finalMessage='';view.modal=state.finalProof.length===3?'ending':'final';render();return}originalNextChapter();};
const originalVerifyTask=verifyTask;
verifyTask=function(){const t=TASKS[view.task],before=!!t&&state.done.includes(view.task);originalVerifyTask();if(t&&!before&&state.done.includes(view.task)){
  if(t.type==='listen'&&state.transcripts[view.task]){state.listeningAided=state.listeningAided||{};state.listeningAided[view.task]=true}
  save();
  if(view.task==='photo'&& !state.scanFound){view.modal='photo';render();}
 }};
const originalFailTask=failTask;
failTask=function(t){originalFailTask(t);if(t?.skill&&!state.weakQueue.includes(t.skill))state.weakQueue.push(t.skill);save()};
function v2Open(name){view.modal=name;view.boardSelected=[];view.boardCandidate=null;view.boardChoice=null;view.boardFeedback='';view.finalMessage='';if(name==='practice'){view.practiceIndex=0;view.practiceResult=null;view.practiceChoice=null;view.practiceComplete=false;view.practiceCorrect=0;view.practiceUnit=Object.hasOwn(PRACTICE_BANK,state.weakQueue[0])?state.weakQueue[0]:'Changes'}render()}
function v2EvaluateItem(propId,itemId){const p=INSPECTION_PROPS.find(x=>x.id===propId);if(!p)return;
 if(usedProp(p.id)){toast(text('Этот предмет уже использован.','This object is already unlocked.'));return}
 const relaxed=p.id==='drawer'&&state.trust>=2&&itemId==='statement';
 if(itemId!==p.needed&&!relaxed){toast(text('Не подходит. Сравни предмет с объектом.','Not the right item. Think about the object.'));return}
 state.inventoryUsed.push(p.id);view.selectedItem=null;view.modal='prop';view.propId=p.id;save();render();fx();}
function v2OpenAssessment(phase){if(phase==='pre'&&state.assess.pre===null&&countRequired()>0){toast(text('Входную проверку нужно пройти до первого задания. Теперь доступна итоговая.','Entry check is only available before your first task. You can do the exit check later.'));return}if(phase==='post'&&!state.finished){toast(text('Итоговая проверка станет доступна после расследования.','The exit check unlocks after the case is solved.'));return}view.assessPhase=phase;view.assessIndex=0;view.assessAnswers=[];view.assessChoice=null;view.modal='assessment';render()}
// New controls intentionally do not interfere with v1 event handlers.
document.addEventListener('click',e=>{const b=e.target.closest('[data-v2]');if(!b)return;const d=b.dataset;const act=d.v2;
 if(act==='board'||act==='inventory'||act==='practice'){v2Open(act);return}
 if(act==='reopen-ending'){view.modal='ending';render();return}
 if(act==='evidence'){
  if(view.boardCandidate)return;const id=d.evidence;const selected=view.boardSelected;
  if(selected.includes(id)){view.boardSelected=selected.filter(x=>x!==id)}else selected.push(id);
  if(view.boardSelected.length===2){const p=CASE_LINKS.find(x=>x.items.every(k=>view.boardSelected.includes(k))&&x.items.length===2);
   if(p&&!state.boardLinks.includes(p.id)){view.boardCandidate=p;view.boardFeedback='';view.boardChoice=null}else{view.boardFeedback=text('Эти улики пока не образуют логическую связь. Попробуй другие две.','These clues do not form a useful connection. Try another pair.');state.boardErrors++;view.boardSelected=[];save()}}
  render();return;
 }
 if(act==='board-choice'){view.boardChoice=Number(d.i);render();return}
 if(act==='board-check'){
  const p=view.boardCandidate;if(!p||view.boardChoice===null)return;
  if(view.boardChoice!==p.answer){state.boardErrors++;view.boardFeedback=p.reason;view.boardChoice=null;save();render();return}
  if(!state.boardLinks.includes(p.id))state.boardLinks.push(p.id);view.boardCandidate=null;view.boardSelected=[];view.boardChoice=null;view.boardFeedback='';changed();fx();toast(text('Логическая связь найдена!','Evidence connected!'));return;
 }
 if(act==='select-item'){view.selectedItem=d.item;render();return}
 if(act==='clear-item'){view.selectedItem=null;render();return}
 if(act==='use-item'){v2EvaluateItem(d.prop,d.item);return}
 if(act==='prop'){const p=INSPECTION_PROPS.find(x=>x.id===d.prop);if(!p)return;view.propId=p.id;if(view.selectedItem&&!usedProp(p.id)){v2EvaluateItem(p.id,view.selectedItem)}else{view.modal='prop';render()}return}
 if(act==='photo-spot'){if(d.spot==='moon'){state.scanFound=true;changed();fx()}else toast(text('Это просто украшение. Посмотри на рюкзак.','That is a decoration. Look at the backpack.'));return}
 if(act==='decoder'){view.decoderLetters=[];view.modal='decoder';render();return}
 if(act==='decoder-letter'){const i=Number(d.i);if(!view.decoderLetters.includes(i))view.decoderLetters.push(i);render();return}
 if(act==='decoder-clear'){view.decoderLetters=[];render();return}
 if(act==='decoder-check'){const answer=view.decoderLetters.map(i=>'GDBEIR'[i]).join('');if(answer==='BRIDGE'){state.decoderDone=true;save();toast('BRIDGE!')}else{toast(text('Почти! Нужно слово BRIDGE (мост).','Try again: it is BRIDGE.'));view.decoderLetters=[]}render();return}
 if(act==='assessment-pre'){v2OpenAssessment('pre');return}
 if(act==='assessment-post'){v2OpenAssessment('post');return}
 if(act==='assessment-choice'){view.assessChoice=Number(d.i);render();return}
 if(act==='assessment-next'){
  if(view.assessChoice===null)return;view.assessAnswers.push(view.assessChoice);view.assessChoice=null;
  if(view.assessIndex===5){const phase=view.assessPhase,q=TEST_BANK[phase],score=view.assessAnswers.filter((a,i)=>a===q[i].a).length;state.assess[phase]={score,answers:[...view.assessAnswers],date:new Date().toISOString()};save();render();fx();return}
  view.assessIndex++;render();return;
 }
 if(act==='practice-unit'){view.practiceUnit=d.unit;view.practiceIndex=0;view.practiceResult=null;view.practiceChoice=null;view.practiceComplete=false;view.practiceCorrect=0;render();return}
 if(act==='practice-choice'){view.practiceChoice=Number(d.i);render();return}
 if(act==='practice-check'){const q=PRACTICE_BANK[view.practiceUnit][view.practiceIndex];if(view.practiceChoice===null)return;const ok=view.practiceChoice===q.a;view.practiceResult=ok;const p=state.practice[view.practiceUnit]||{correct:0,attempts:0,rounds:0};p.attempts++;if(ok){p.correct++;view.practiceCorrect++}else{if(!state.weakQueue.includes(view.practiceUnit))state.weakQueue.push(view.practiceUnit)}state.practice[view.practiceUnit]=p;save();render();fx(ok);return}
 if(act==='practice-next'){if(view.practiceIndex<2){view.practiceIndex++;view.practiceResult=null;view.practiceChoice=null}else{view.practiceComplete=true;state.practice[view.practiceUnit].rounds++;if(view.practiceCorrect===3)state.weakQueue=state.weakQueue.filter(x=>x!==view.practiceUnit);save()}render();return}
 if(act==='practice-restart'){view.practiceIndex=0;view.practiceChoice=null;view.practiceResult=null;view.practiceComplete=false;view.practiceCorrect=0;render();return}
 if(act==='final-choice'){view.finalChoice=Number(d.i);render();return}
 if(act==='final-check'){
  const idx=state.finalProof.length,q=FINAL_REASONS[idx];if(!q||view.finalChoice===null)return;
  if(view.finalChoice!==q.answer){state.finalMisses++;view.finalMessage=q.explain;view.finalChoice=null;save();render();fx(false);return}
  state.finalProof.push(idx);view.finalChoice=null;view.finalMessage='';if(state.finalProof.length===3){state.finished=true;view.modal='ending'}save();render();fx(true);return
 }
},false);
// Listening/revision telemetry. The game keeps it only in this browser.
document.addEventListener('click',e=>{const b=e.target.closest('[data-review-choice]');if(!b)return;const q=REVIEW[view.reviewIdx],c=Number(b.dataset.reviewChoice);if(q&&c!==q.a){state.reviewMisses[q.unit]=(state.reviewMisses[q.unit]||0)+1;if(!state.weakQueue.includes(q.unit))state.weakQueue.push(q.unit);save()}},true);
// Override the former one-answer drill to a three-step mini-lesson, without changing its A2 support rule.
document.addEventListener('click',e=>{const b=e.target.closest('[data-drill-answer]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();const t=TASKS[view.task],q=PRACTICE_BANK[t.skill]?.[view.drillStep||0];if(!q)return;const chosen=Number(b.dataset.drillAnswer);view.drillResult=chosen;fx(chosen===q.a);if(chosen===q.a){view.drillStep=(view.drillStep||0)+1;view.drillResult=null;if(view.drillStep>=3){state.drills[t.skill]=true;view.showDrill=false;state.weakQueue=state.weakQueue.filter(x=>x!==t.skill);save();toast(text('Все три упражнения выполнены!','All three exercises completed!'))}}render()},true);
const oldOpenTask=openTask;
openTask=function(id){oldOpenTask(id);view.drillStep=0;view.drillResult=null};
// Add entry points to story, teacher view, and the report without requiring internet or external services.
const oldPhoneBody=phoneBody;
phoneBody=function(){let h=oldPhoneBody();const extra=`<div class="divider"></div><button class="btn ghost" data-v2="decoder">${icon('spark')} ${text('Расшифровать слово из сообщения','Decode the hidden word')}</button>`;return h.replace('</div></div></section></div>',extra+'</div></div></section></div>')};
const oldEndingBody=endingBody;
endingBody=function(){let h=oldEndingBody();const line=`<div class="v2-ending-line"><b>${text('Логические связи','Evidence connections')}:</b> ${solvedLink()}/4 · <b>${text('Финальные выводы','Final deductions')}:</b> ${state.finalProof.length}/3 · <b>${text('Применённые предметы','Items used')}:</b> ${INSPECTION_PROPS.filter(p=>usedProp(p.id)).length}/4</div><button class="btn small ghost" data-v2="assessment-post">${text('Проверить английский после игры · 6 вопросов','Check your English after the game · 6 questions')}</button>`;
 return h.replace('<div class="ending-certificate">',line+'<div class="ending-certificate">')};
const oldExportReport=exportReport;
exportReport=function(format){if(format==='json'){
 const data={game:'English Detective: The Tyumen Mystery',version:'2.0',date:new Date().toISOString(),localOnly:true,story:countRequired(),extras:bonusCount(),boardLinks:state.boardLinks,inventoryUsed:state.inventoryUsed,finalProof:state.finalProof,tests:state.assess,topicStats:stats(),reviewMisses:state.reviewMisses,transcriptUsed:state.transcripts,practice:state.practice};downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'english-detective-v2-report.json');return}
 if(format==='csv'){const rows=[['Topic','Tasks solved','Total tasks','Story mistakes','Revision mistakes','Practice attempts'],...stats().map(r=>[r.unit,r.solved,r.total,r.errors,state.reviewMisses[r.unit]||0,state.practice[r.unit]?.attempts||0])];downloadBlob(new Blob(['\uFEFF'+rows.map(a=>a.map(csvValue).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'}),'english-detective-v2-report.csv');return}oldExportReport(format)};
// Consistency: never claim mastery from simply finishing a task.
const oldAboutBody=aboutBody;
aboutBody=function(){return oldAboutBody().replace('Three hint levels, unlimited attempts','Three hint levels, evidence board, item puzzles, unlimited attempts')};
