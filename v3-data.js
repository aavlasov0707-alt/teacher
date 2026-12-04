/* Original A2 material. No textbook exercises or external resources. */
'use strict';
const CASE_ROUTES = [
 {title:['След письма','The paper trail'],time:'16:40',objects:['Расписание клуба','Club timetable'],
  routes:[
   {name:['Поговорить с Мирой','Ask Mira'],reaction:['Мира доверяет твоему подходу. Она покажет отправленное приглашение.','Mira likes your approach. She shares the invitation.'],facts:['Mira: “I sent the invitation at 16:30.”','Room booking: Midnight club, library, 17:00.'],q:'Mira sent the invitation ___ the meeting.',opts:['before','after','during'],a:0,why:'16:30 is before 17:00. Before = до.'},
   {name:['Проверить расписание','Check the timetable'],reaction:['Алекс поможет сравнить расписание и запись на ноутбуке.','Alex helps you compare the timetable and the laptop.'],facts:['Laptop: invitation saved at 16:30.','Noticeboard: the club meets at 17:00 in the library.'],q:'Where will the team meet?',opts:['In the library','At a shop','On the bridge'],a:0,why:'Both records name the library. Оба источника указывают библиотеку.'}],
  deduction:{q:'Which statement fits both records?',opts:['The invitation was sent before the library meeting.','The club met before the invitation was sent.','The meeting was on the bridge.'],a:0,why:'The invitation is at 16:30; the meeting is at 17:00.'},
  side:{title:['Помоги студенту найти аудиторию','Help a visiting student'],unit:'Team-building',lesson:'Team-building activities',intro:'Sam: “Excuse me. Where is room 204?”',questions:[{q:'Choose a helpful reply.',opts:['Go upstairs and turn left.','I went there yesterday.','It costs two pounds.'],a:0,why:'Give directions: go upstairs, then turn left.'},{q:'Sam: “Thank you!” Choose a natural reply.',opts:['You’re welcome.','How much is it?','I am lost.'],a:0,why:'You’re welcome is a polite reply to thank you.'}]}},
 {title:['Два времени в библиотеке','Two library times'],time:'18:20',objects:['Журнал выдачи','Library register'],
  routes:[
   {name:['Выслушать Алекса','Hear Alex out'],reaction:['Алекс показывает чек, потому что ты дал ему объясниться.','Alex shares the receipt because you let him explain.'],facts:['Alex: “I entered the library at 18:00.”','Receipt: batteries bought at 17:40. The book was returned at 18:15.'],q:'What happened first?',opts:['Someone bought batteries.','Alex returned the book.','Alex entered the library.'],a:0,why:'17:40 comes before 18:00 and 18:15.'},
   {name:['Сверить документы','Compare the records'],reaction:['Библиотекарь показывает обезличенные записи. Личные данные не нужны.','The librarian shows records without personal details.'],facts:['Library register: arrival 18:00; book returned 18:15.','Shop receipt: 17:40, two small torch batteries.'],q:'The book ___ returned at 18:15.',opts:['was','were','did'],a:0,why:'Past passive: the book was returned. Был возвращён.'}],
  deduction:{q:'A note says “Alex bought batteries at 18:10”. What contradicts it?',opts:['The receipt says 17:40.','The library has books.','Alex is a student.'],a:0,why:'A dated receipt gives a different time. Compare facts before blaming a person.'},
  side:{title:['Вежливая просьба в библиотеке','A polite library request'],unit:'Money',lesson:'Shopping',intro:'Sam needs a library card and a small notebook.',questions:[{q:'Ask politely for a library card.',opts:['Could I have a library card, please?','Give card now!','Where you card?'],a:0,why:'Could I have …, please? is a polite request.'},{q:'The notebook costs £3. Sam has £5. He has ___ money.',opts:['enough','too many','many enough'],a:0,why:'£5 is enough to pay £3.'}]}},
 {title:['Свет у моста','A light by the bridge'],time:'19:35',objects:['Табличка у моста','Bridge information'],
  routes:[
   {name:['Спросить свидетеля','Ask a witness'],reaction:['Мира помогает отделить наблюдение от догадки.','Mira helps you separate a fact from a guess.'],facts:['Witness: “I saw a blue backpack at 19:00.”','Phone log: Echo message sent at 19:30. A blue bag is not proof of identity.'],q:'What can the witness confirm?',opts:['A blue backpack was there at 19:00.','Alex sent every message.','The teacher broke the lights.'],a:0,why:'The witness saw a bag, not the sender of a message.'},
   {name:['Исследовать место','Inspect the riverside'],reaction:['Алекс помогает прочитать табличку, не трогая городское оборудование.','Alex helps you read the sign without touching public equipment.'],facts:['Maintenance sign: bridge lights off at 19:00.','A dropped club torch uses small batteries. Echo message: 19:30.'],q:'The message came ___ the lights went out.',opts:['after','before','at the same time as'],a:0,why:'19:30 is after 19:00.'}],
  deduction:{q:'Why is “the blue bag proves Alex sent Echo” a weak conclusion?',opts:['A bag does not identify the sender.','Blue bags are always empty.','Echo was sent before 19:00.'],a:0,why:'An observation is not proof of who sent a message. We need the system log.'},
  side:{title:['Восстанови сообщение','Restore a message'],unit:'Nature',lesson:'Green Living',intro:'A student is arranging a riverside clean-up.',questions:[{q:'Complete: “Please put the bottles in the ___ bin.”',opts:['recycling','sleeping','shopping'],a:0,why:'A recycling bin is for materials that can be used again.'},{q:'Which plan is greener?',opts:['Walk together and take reusable bottles.','Drive alone for two minutes.','Leave rubbish by the river.'],a:0,why:'Walking and reusable bottles reduce waste.'}]}},
 {title:['Источник Echo','The source of Echo'],time:'20:10',objects:['Журнал доступа','Access log'],
  routes:[
   {name:['Проверить журнал с Мирой','Read the log with Mira'],reaction:['Мира объясняет, что запись журнала важнее догадки по рюкзаку.','Mira explains why a system record is stronger than a guess about a bag.'],facts:['20:00 log: sender = Midnight educational bot.','Teacher account: no extra messages. Club archive: missing quest page.'],q:'Who sent the extra messages?',opts:['A student-club bot','The teacher’s personal account','A real criminal'],a:0,why:'The system log names the Midnight educational bot.'},
   {name:['Проверить архив клуба','Check the club archive'],reaction:['Алекс показывает страницу проекта и сопоставляет её с журналом.','Alex shares the project page and compares it with the log.'],facts:['Project page: Echo is a student learning-game bot.','Server log: extra messages sent by Midnight bot; no danger.'],q:'Choose the supported conclusion.',opts:['The club has added a safe bonus story.','The teacher has lost money.','The city is in danger.'],a:0,why:'Have/has + past participle: the club has added extra clues.'}],
  deduction:{q:'Complete the evidence explanation: “The log shows the bot, ___ the page explains the game.”',opts:['and','but nobody','because of'],a:0,why:'And joins two supporting facts. The log and the page agree.'},
  side:{title:['Разреши спор команды','Help the team agree'],unit:'Technology',lesson:'I Totally Disagree',intro:'Mira wants to publish the project. Alex wants to check permission first.',questions:[{q:'Choose a respectful reply.',opts:['I see your point. Let’s check permission first.','You never understand anything.','Publish everyone’s private messages.'],a:0,why:'I see your point recognises another person’s opinion.'},{q:'If we ask first, we ___ respect everyone’s choice.',opts:['will','did','was'],a:0,why:'If + present, will + verb describes a possible result.'}]}}
];
const BADGES_V3=[
 ['observer','Внимательный сыщик','Careful observer','Найди детали фотографии и проверь её дату.','Find the photo details and check its date.'],
 ['partner','Надёжный напарник','Good partner','Помоги двум персонажам в побочных историях.','Help two people in side stories.'],
 ['analyst','Проверяй факты','Check the facts','Обоснуй четыре вывода по нескольким источникам.','Explain four deductions using several sources.'],
 ['reviewer','Вернуться и вспомнить','Recall and return','Выполни три повторения карточек.','Complete three card reviews.'],
 ['maker','Полезная находка','Useful discovery','Объедини два предмета и примени результат.','Combine two items and use the result.'],
 ['independent','Своими словами','Your own reasoning','Реши три новые задачи без подсказок с первой попытки.','Solve three new tasks on the first attempt without hints.']
];
const EXTRA_TESTS_V3={
 pre:[
 ['Team-building','Your partner is lost. What do you say?',['Let’s look at the map together.','Go away.','I was a map.'],0,'Let’s + verb makes a suggestion.'],
 ['Team-building','A good team should ___ ideas.',['share','lose','break'],0,'Share ideas = обмениваться идеями.'],
 ['Changes','Choose a polite question.',['Could you tell me where the lab is?','Where the lab it?','Tell where lab!'],0,'After where, use statement word order.'],
 ['Money','This is the student ___ found the coin.',['who','where','when'],0,'Who describes a person.'],
 ['Nature','Take a reusable bottle to ___ waste.',['reduce','invite','borrow'],0,'Reduce waste = уменьшать отходы.'],
 ['Society','You need help. Choose a request.',['Could you help me, please?','You help yesterday?','Must me help.'],0,'Could you …, please? is polite.'],
 ['Technology','If we save the file, we ___ find it later.',['will','did','was'],0,'If + present, will + verb.'],
 ['Fame','“I am ready,” Mira said. Mira said that ___ was ready.',['she','I','they'],0,'Mira refers to herself, so use she.']
 ],
 post:[
 ['Team-building','Your partner cannot open a file. What do you say?',['Let’s try together.','Never ask me.','I am file.'],0,'Let’s + verb offers help.'],
 ['Team-building','A good partner should listen ___.',['carefully','expensive','tomorrow yesterday'],0,'Listen carefully = слушать внимательно.'],
 ['Changes','Choose a polite question.',['Could you tell me where the bus stop is?','Where bus stop it?','Tell bus now!'],0,'Use normal statement order after where.'],
 ['Money','This is the librarian ___ helped us.',['who','where','when'],0,'Who describes a person.'],
 ['Nature','Use the recycling bin to ___ waste.',['reduce','invite','borrow'],0,'Reduce waste means make less waste.'],
 ['Society','Ask a librarian for help.',['Could you check this time, please?','Check you did?','Must help yesterday.'],0,'Could you …, please? is a polite request.'],
 ['Technology','If we check the log, we ___ know the sender.',['will','did','was'],0,'If + present, will + verb.'],
 ['Fame','“I am happy,” Alex said. Alex said that ___ was happy.',['he','I','they'],0,'Alex refers to himself, so use he.']
 ]
};
