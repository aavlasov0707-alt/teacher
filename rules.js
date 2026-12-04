'use strict';

const ENGLISH_RULES = [
  {
    title: ['Времена и формы глагола', 'Tenses and verb forms'],
    rules: [
      {
        title: ['Present Simple и окончание -s', 'Present Simple and -s'],
        form: 'I / you / we / they + verb · he / she / it + verb-s',
        note: ['В обычных утвердительных предложениях в Present Simple у глагола после he, she, it или подлежащего в единственном числе обычно есть окончание -s.', 'In affirmative Present Simple sentences, the verb usually ends in -s after he, she, it or a singular subject.'],
        example: ['Good teams share ideas. The Tura River flows through Tyumen.', 'Хорошие команды обмениваются идеями. Река Тура протекает через Тюмень.']
      },
      {
        title: ['Past Simple и вопросы с did', 'Past Simple and questions with did'],
        form: 'Did + subject + base verb?',
        note: ['Используй Past Simple для завершённых событий в прошлом. После did ставь начальную форму глагола, как в did you see.', 'Use the Past Simple for finished events in the past. After did, use the base form, as in did you see.'],
        example: ['I saw a person near the bridge. Did you see anyone there?', 'Я видел человека возле моста. Ты кого-нибудь там видел?']
      },
      {
        title: ['Прошлые привычки с used to', 'Past habits with used to'],
        form: 'used to + base verb',
        note: ['Used to обозначает привычку или состояние в прошлом, которое изменилось.', 'Used to describes a past habit or state that has changed.'],
        example: ['I used to live in a small town. Now I study in Tyumen.', 'Раньше я жил в маленьком городе. Сейчас я учусь в Тюмени.']
      },
      {
        title: ['Present Perfect', 'Present Perfect'],
        form: 'have / has + past participle',
        note: ['Используй Present Perfect, когда важен текущий результат или связь с настоящим. С he, she, it ставь has. Слова just и already часто стоят между have/has и третьей формой глагола.', 'Use the Present Perfect for a result that matters now or another connection to the present. Use has with he, she and it. Just and already often go between have/has and the past participle.'],
        example: ['I have just sent a message. Mira has already checked the file.', 'Я только что отправил сообщение. Мира уже проверила файл.']
      },
      {
        title: ['Страдательный залог в прошлом', 'Past Simple passive'],
        form: 'was / were + past participle',
        note: ['Используй страдательный залог, когда важно, что произошло с предметом, или неизвестно, кто действовал. С одним предметом используй was, с несколькими — were.', 'Use the passive to focus on what happened to something or when the person who did it is unknown. Use was with singular subjects and were with plural subjects.'],
        example: ['The book was returned at 18:15. These photos were taken in Tyumen.', 'Книгу вернули в 18:15. Эти фотографии сделали в Тюмени.']
      },
      {
        title: ['Косвенная речь после said', 'Reported speech after said'],
        form: 'said (that) + clause',
        note: ['Передавая чужие слова, меняй местоимение по смыслу. В заданиях после said форма am/is обычно меняется на was.', 'When reporting someone’s words, change pronouns to match the speaker. In the exercises, am/is usually changes to was after said.'],
        example: ['Alex said, “I am in the library.” → Alex said that he was in the library.', 'Алекс сказал: «Я в библиотеке». → Алекс сказал, что он был в библиотеке.']
      }
    ]
  },
  {
    title: ['Вопросы, просьбы и предположения', 'Questions, requests and possibilities'],
    rules: [
      {
        title: ['Вежливые просьбы с Could', 'Polite requests with Could'],
        form: 'Could you / Could I + base verb …, please?',
        note: ['Could you …? — просьба к собеседнику, Could I …? — просьба для себя. После could используй глагол без to.', 'Could you …? asks someone to do something. Could I …? asks for something for yourself or for permission. Use the base verb after could.'],
        example: ['Could you say the last word again, please? Could I have a library card, please?', 'Не могли бы вы повторить последнее слово? Можно мне читательский билет?']
      },
      {
        title: ['Порядок слов в косвенном вопросе', 'Word order in indirect questions'],
        form: 'Could you tell me + question word + subject + verb?',
        note: ['После where или what во вложенном вопросе используй порядок слов утверждения, как в where the library is.', 'After where or what in an indirect question, use statement word order, as in where the library is.'],
        example: ['Where is the library? → Could you tell me where the library is?', 'Где библиотека? → Не могли бы вы сказать, где находится библиотека?']
      },
      {
        title: ['What is … like? и How much?', 'What is … like? and How much?'],
        form: 'What is the place like? · How much is it? · How many tickets?',
        note: ['What is … like? просит описать человека или место. How much спрашивает о цене или о количестве с неисчисляемым словом, например money или time. How many — о числе предметов.', 'What is … like? asks for a description. How much asks about a price or an uncountable quantity. How many asks about a countable quantity.'],
        example: ['What is Tyumen like? How much is the ticket?', 'Какой город Тюмень? Сколько стоит билет?']
      },
      {
        title: ['Возможность с could be', 'Possibility with could be'],
        form: 'could be + description · because of + noun',
        note: ['Could be означает «возможно». После because of назови причину существительным, а после because — целым предложением.', 'Could be expresses possibility. Use because of with a noun phrase and because with a clause.'],
        example: ['The ground is wet. It could be because of the rain.', 'Земля мокрая. Возможно, дело в дожде.']
      },
      {
        title: ['Первый тип условных предложений', 'First conditional'],
        form: 'If + Present Simple, will + base verb',
        note: ['Так говорят о возможном условии и его будущем результате. В части с if используй настоящее время.', 'Use this for a possible condition and its future result. Use the present tense in the if-clause.'],
        example: ['If we share the message, we will help Alex.', 'Если мы поделимся сообщением, то поможем Алексу.']
      },
      {
        title: ['Второй тип условных предложений', 'Second conditional'],
        form: 'If + Past Simple, would + base verb',
        note: ['Так говорят о воображаемой или маловероятной ситуации в настоящем или будущем.', 'Use this for an imagined or unlikely situation in the present or future.'],
        example: ['If I found more clues, I would tell the teacher.', 'Если бы я нашёл больше улик, я бы рассказал преподавателю.']
      }
    ]
  },
  {
    title: ['Артикли, количество и связи между словами', 'Articles, quantity and connections'],
    rules: [
      {
        title: ['Артикли a, an и the', 'Articles a, an and the'],
        form: 'a book · an old bridge · the bridge',
        note: ['A и an обозначают один предмет, который ещё не определён. Ставь a перед согласным звуком и an перед гласным. The указывает на конкретный предмет, который понятен собеседнику.', 'A and an introduce one nonspecific item. Use a before a consonant sound and an before a vowel sound. The refers to a specific item the listener can identify.'],
        example: ['There is an old bridge near the park. The bridge is closed.', 'Возле парка есть старый мост. Этот мост закрыт.']
      },
      {
        title: ['Количество с enough', 'Quantity with enough'],
        form: 'enough + noun',
        note: ['Enough значит «достаточно» и ставится перед существительным. Это слово подходит и для отдельных предметов, и для неисчисляемых величин.', 'Enough means sufficient and comes before a noun. It works with countable and uncountable nouns.'],
        example: ['We do not have enough coins. Sam has enough money.', 'У нас недостаточно монет. У Сэма достаточно денег.']
      },
      {
        title: ['Сравнительная степень и than', 'Comparatives and than'],
        form: 'short adjective + -er + than · more + longer adjective + than',
        note: ['При сравнении двух объектов после сравнительной формы ставь than. В заданиях используются greener, wider и bigger.', 'Use than after the comparative when naming the second thing. The exercises use greener, wider and bigger.'],
        example: ['Taking the bus is often greener than driving alone.', 'Поездка на автобусе часто экологичнее, чем поездка на машине в одиночку.']
      },
      {
        title: ['Описание человека с who', 'Describing a person with who'],
        form: 'person + who + verb',
        note: ['Who вводит описание человека. В примере who found the old coin уточняет, о каком студенте идёт речь.', 'Who introduces a description of a person. In the example, who found the old coin identifies the student.'],
        example: ['Alex is the student who found the old coin.', 'Алекс — студент, который нашёл старую монету.']
      },
      {
        title: ['Связки because, so, but и and', 'Conjunctions for linking ideas'],
        form: 'because → reason · so → result · but → contrast · and → addition',
        note: ['Because вводит причину, so — результат, but показывает противопоставление, а and добавляет ещё одну мысль.', 'Because introduces a reason, so gives a result, but marks a contrast, and and adds another idea.'],
        example: ['He went home because he was tired. I disagree, but I understand your idea.', 'Он ушёл домой, потому что устал. Я не согласен, но понимаю твою мысль.']
      }
    ]
  },
  {
    title: ['Общение в кампусе и расследовании', 'English for campus and the case'],
    rules: [
      {
        title: ['Время и последовательность', 'Time and sequence'],
        form: 'at + time · on + day · before / after / until · from … to …',
        note: ['Перед временем ставь at, перед днём недели — on. Before — «до события», after — «после», until — «вплоть до момента». Если встречу перенесли from … to …, новое время следует после to.', 'Use at for a clock time and on for a day. Before and after order events. Until gives an end point. When a meeting moves from … to …, to introduces the new time.'],
        example: ['I have a seminar until three. It moved from Tuesday morning to Wednesday afternoon.', 'У меня семинар до трёх. Его перенесли со вторника утром на среду после обеда.']
      },
      {
        title: ['Как объяснить дорогу', 'Giving directions'],
        form: 'Go … · Turn … · next to / beside + place',
        note: ['Для инструкций начинай с глагола, как в go upstairs и turn left. Next to и beside обозначают, что одно место находится рядом с другим.', 'Start directions with a verb, as in go upstairs and turn left. Next to and beside mean that one place is at the side of another.'],
        example: ['Go upstairs and turn left. Room 204 is next to the lift.', 'Поднимись наверх и поверни налево. Аудитория 204 рядом с лифтом.']
      },
      {
        title: ['Предложения с Let’s, How about и instead', 'Suggestions with Let’s, How about and instead'],
        form: 'Let’s + base verb · How about + noun / verb-ing? · … instead',
        note: ['Let’s предлагает совместное действие. How about …? помогает предложить вариант, например время встречи. Instead означает «вместо этого».', 'Let’s suggests doing something together. How about …? offers an option, such as a meeting time. Instead introduces a replacement.'],
        example: ['Let’s check the map. How about half past three? I can send you a PDF instead.', 'Давай сверимся с картой. Как насчёт половины четвёртого? Вместо этого я могу отправить PDF.']
      },
      {
        title: ['Устойчивые сочетания', 'Common word combinations'],
        form: 'listen to · a problem with · pay by card · do someone a favour',
        note: ['Запоминай эти выражения целиком. В командных заданиях также встречаются share ideas, listen carefully и work together.', 'Learn these phrases as units. The teamwork exercises also use share ideas, listen carefully and work together.'],
        example: ['We should listen to others. There is a problem with the lights. Can I pay by card?', 'Нам стоит слушать других. С освещением возникла проблема. Можно оплатить картой?']
      },
      {
        title: ['Мнение и вежливое несогласие', 'Opinions and polite disagreement'],
        form: 'I think … because … · I see your point · I don’t think so',
        note: ['I think вводит мнение, because объясняет причину. I see your point показывает, что ты понял собеседника, а I don’t think so позволяет мягко возразить.', 'I think introduces an opinion and because gives the reason. I see your point acknowledges the other person. I don’t think so is a polite way to disagree.'],
        example: ['I see your point. I think we should check the time because the note gives a different date.', 'Я понимаю твою мысль. Думаю, стоит проверить время, потому что в записке указана другая дата.']
      }
    ]
  }
];

function rulesBody() {
  const title = text('Правила английского', 'English rules');
  return wrapModal(title, `
    <p class="muted">${text('Открой правило, чтобы увидеть формулу, пояснение и пример из ситуаций сайта.', 'Open a rule to see the pattern, an explanation and an example based on the site’s activities.')}</p>
    <div class="rules-groups">${ENGLISH_RULES.map((group, groupIndex) => `
      <section class="rules-group" aria-labelledby="rules-group-${groupIndex}">
        <h3 id="rules-group-${groupIndex}">${esc(text(...group.title))}</h3>
        ${group.rules.map((rule, ruleIndex) => `
          <details class="rule-card">
            <summary id="rule-${groupIndex}-${ruleIndex}">${esc(text(...rule.title))}</summary>
            <div class="rule-content">
              <p class="rule-form" lang="en">${esc(rule.form)}</p>
              <p>${esc(text(...rule.note))}</p>
              <div class="rule-example">
                <p lang="en">${esc(rule.example[0])}</p>
                ${state.settings.lang === 'ru' ? `<p class="muted" lang="ru">${esc(rule.example[1])}</p>` : ''}
              </div>
            </div>
          </details>`).join('')}
      </section>`).join('')}</div>`, {large:true, sub:'ENGLISH DETECTIVE · A2 / A2+'});
}
