'use strict';

const CAMPUS_PRACTICE = [
  {
    id: 'classroom', scene: 'classroom', title: ['Аудитория', 'Classroom'],
    context: ['Ты пропустил последнее слово на занятии.', 'You missed the last word in class.'],
    line: 'Please upload your notes before Thursday.',
    translation: 'Пожалуйста, загрузите свои конспекты до четверга.',
    choices: ['Could you say the last word again, please?', 'I can take you to the library.', 'The lesson finished yesterday.'],
    answer: 0,
    feedback: ['Could you …, please? — вежливая просьба. Say … again означает «повтори».', 'Could you …, please? makes a polite request. Say … again asks someone to repeat something.']
  },
  {
    id: 'library', scene: 'library', title: ['Библиотека', 'Library'],
    context: ['Ты хочешь взять книгу домой.', 'You want to take a book home.'],
    line: 'This book is for use in the library only.',
    translation: 'Этой книгой можно пользоваться только в библиотеке.',
    choices: ['Great, I can return it on Friday.', 'Thanks. Is there another copy I can borrow?', 'Sorry, I do not have a Thursday class.'],
    answer: 1,
    feedback: ['Only вводит ограничение. Borrow — «взять на время». Спроси, можно ли взять другой экземпляр.', 'Only signals a restriction. Borrow means take something temporarily. Ask for a copy you can take home.']
  },
  {
    id: 'directions', scene: 'library', title: ['Дорога до аудитории', 'Finding a room'],
    context: ['Ты уточняешь, где находится аудитория 204.', 'You are confirming where room 204 is.'],
    line: 'Go upstairs and turn left. Room two oh four is next to the lift.',
    translation: 'Поднимись наверх и поверни налево. Аудитория 204 рядом с лифтом.',
    choices: ['So I take the stairs down and turn left?', 'So the room is across from the main entrance?', 'So it is beside the lift, upstairs on the left?'],
    answer: 2,
    feedback: ['Upstairs — «наверх», next to и beside означают «рядом с».', 'Upstairs tells you to go up. Next to and beside both mean “at the side of”.']
  },
  {
    id: 'team', scene: 'lab', title: ['Командный проект', 'Team project'],
    context: ['Ты можешь встретиться после трёх.', 'You are free to meet after three.'],
    line: 'I have a seminar until three. Can we meet later?',
    translation: 'У меня семинар до трёх. Можем встретиться попозже?',
    choices: ['Sure. How about half past three?', 'Of course. Let us meet at two.', 'No problem. The book is on the desk.'],
    answer: 0,
    feedback: ['Until three — «до трёх». How about …? помогает предложить другое время. Half past three — 15:30.', 'Until three means the seminar ends at three. How about …? suggests another time. Half past three is 3:30.']
  },
  {
    id: 'seminar', scene: 'classroom', title: ['Перенос семинара', 'Rescheduled seminar'],
    context: ['Одногруппник сообщил об изменении в расписании. Подтверди новое время.', 'A classmate tells you the timetable has changed. Confirm the new time.'],
    line: 'The seminar has moved from Tuesday morning to Wednesday afternoon.',
    translation: 'Семинар перенесли со вторника утром на среду после обеда.',
    choices: ['Thanks, I will be there on Wednesday morning.', 'Got it. See you on Wednesday afternoon.', 'Got it. See you on Tuesday afternoon.'],
    answer: 1,
    feedback: ['В moved from … to … после to указано новое время. On употребляется с днём недели.', 'In moved from … to …, the new time comes after to. Use on with a day of the week.']
  },
  {
    id: 'file', scene: 'lab', title: ['Файл для презентации', 'Presentation file'],
    context: ['Одногруппница пишет тебе. Ты можешь отправить другой формат.', 'Your classmate messages you. You can send another format.'],
    line: 'I got your message, but I cannot open the presentation on my phone.',
    translation: 'Я получила твоё сообщение, но не могу открыть презентацию на телефоне.',
    choices: ['Yes, I can meet near the library.', 'Thanks, I will open it on my phone too.', 'I can send you a PDF instead.'],
    answer: 2,
    feedback: ['Cannot open — «не получается открыть». Instead — «вместо этого», здесь — отправить PDF вместо исходного файла.', 'Cannot open identifies the problem. Instead offers a replacement, a PDF in place of the original file.']
  }
];

function campusBody(){
  const item = CAMPUS_PRACTICE.find(exercise => exercise.id === view.campusId);
  const title = text('Английский в кампусе','Campus English');
  if(!item){
    return wrapModal(title,`
      <p class="muted">${text('Выбери ситуацию. Послушай реплику или прочитай её и подбери ответ.','Choose a situation, then listen to or read the prompt and choose a reply.')}</p>
      <p class="campus-progress">${text('Пройдено','Completed')} ${Object.keys(state.campus).length}/${CAMPUS_PRACTICE.length}</p>
      <div class="campus-grid">${CAMPUS_PRACTICE.map(exercise => `
        <button class="campus-tile" data-campus="exercise" data-id="${exercise.id}">
          <img src="assets/${exercise.scene}.svg" alt="" width="360" height="100">
          <span><strong>${text(...exercise.title)}</strong>${state.campus[exercise.id]?`<span class="mint">${text('Готово','Done')} ✓</span>`:icon('arrow')}</span>
        </button>`).join('')}</div>`,{large:true,sub:'CAMPUS ENGLISH · A2'});
  }
  const next = CAMPUS_PRACTICE[CAMPUS_PRACTICE.indexOf(item)+1];
  const answered = view.campusResult === true;
  return wrapModal(text(...item.title),`
    <div class="campus-exercise">
      <button class="btn ghost small" data-campus="open">${text('Все ситуации','All situations')}</button>
      <p>${text(...item.context)}</p>
      <audio id="campus-audio" controls preload="metadata" src="assets/campus/${item.id}.mp3" aria-label="${text('Реплика на английском','English prompt')}"></audio>
      <details class="campus-transcript" ${view.campusTranscript?'open':''}>
        <summary>${text('Текст реплики','Transcript')}</summary>
        <p lang="en">${esc(item.line)}</p>${state.settings.translate?`<p class="muted" lang="ru">${esc(item.translation)}</p>`:''}
      </details>
      <h3>${text('Что ты ответишь?','How would you reply?')}</h3>
      <div class="choice-list" lang="en">${item.choices.map((choice,index)=>`
        <button class="option ${view.campusChoice===index?'selected':''}" data-campus="answer" data-choice="${index}" aria-pressed="${view.campusChoice===index}" ${answered?'disabled':''}>${esc(choice)}</button>`).join('')}</div>
      ${view.campusResult==null?'':`<div class="feedback ${answered?'good':'bad'}" role="status"><strong>${answered?text('Подходит','That works'):text('Попробуй ещё раз','Try again')}</strong><p>${text(...item.feedback)}</p></div>`}
      <div class="modal-footer">${answered?(next?`<button class="btn primary" data-campus="exercise" data-id="${next.id}">${text('Следующая ситуация','Next situation')}</button>`:`<button class="btn primary" data-campus="open">${text('К списку ситуаций','Back to situations')}</button>`):`<button class="btn primary" data-campus="check" ${view.campusChoice==null?'disabled':''}>${text('Проверить','Check answer')}</button>`}</div>
    </div>`,{sub:'CAMPUS ENGLISH · A2'});
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-campus]');
  if(!button) return;
  const { campus, id, choice } = button.dataset;
  if(campus === 'open' || campus === 'exercise'){
    Object.assign(view,{modal:'campus',campusId:id||null,campusChoice:null,campusResult:null,campusTranscript:false});
    render();
    return;
  }
  const item = CAMPUS_PRACTICE.find(exercise => exercise.id === view.campusId);
  if(!item || view.campusResult === true) return;
  if(campus === 'answer'){
    view.campusChoice = Number(choice);
    view.campusResult = null;
  }else if(campus === 'check' && view.campusChoice != null){
    view.campusResult = view.campusChoice === item.answer;
    if(view.campusResult){
      state.campus[item.id] = true;
      save();
    }
  }
  view.campusTranscript = document.querySelector('.campus-transcript').open;
  render();
  if(view.campusResult != null){
    const feedback = document.querySelector('.campus-exercise .feedback');
    feedback.tabIndex = -1;
    feedback.focus();
  }
});
