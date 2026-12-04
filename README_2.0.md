# English Detective: The Tyumen Mystery — Version 2.0

**Standalone offline 2D educational detective game · A2 / Pre-intermediate · English/Russian UI**

## Getting started

1. Extract **all** files from the ZIP archive. Do not run the HTML directly from inside the ZIP.
2. Open **`index.html`** in Chrome, Edge, Firefox or Safari on your computer. No server, installation or registration is needed.
3. (Optional) Choose **“Проверка перед игрой”** on the main screen for a six-item entry check **before** solving any story tasks.
4. Select **“Начать расследование”**, read the story, and click glowing clues in each 2D scene.
5. Solve four main tasks per chapter. The fifth clue is a bonus secret.
6. Open the **Evidence board** and link two related clues to make a deduction in English. **One correct link in each chapter is required before the next chapter**.
7. Pick up objects automatically by solving their tasks. Use the **Inventory** or click one of the square interactive objects in a room to use them. These optional puzzles reveal new clues; there is no irreversible failure.
8. At the end, answer three final deduction questions to close the fictional case and discover the ending.
9. After completing the story, take the optional **exit check** to compare the six-item results. It is **not** an official CEFR or school grade.

### Helpful controls

- **Detective Vision / Подсветить предметы:** makes existing clue hotspots easier to find.
- **Three-stage hints:** gradually reveal a clue, explain a rule, and show a solution. Unlimited retry attempts.
- **Evidence board / Доска улик:** combines paired evidence and asks the player to choose an English-language inference.
- **Inventory / Инвентарь:** select an item and interact with square room objects, or open a room object to choose an item from a list.
- **Practice lab / Тренажёр:** three short problems for each semester topic. After repeated mistakes the current problem also offers a three-step mini-lesson.
- **Phone / Телефон:** story messages, polite reply choices and a word-decoding side puzzle.
- **Notebook / Блокнот:** story clues and all **four** secret symbols.
- **Teacher view / Режим преподавателя:** data for **this device and this browser only**, a syllabus map and CSV/JSON report export. No server or group dashboard.
- **Settings:** English/Russian interface, optional Russian dialogue translation, text size, animation, ambience and save reset.

## What's new in 2.0

- Interactive **evidence board**: four chapter deductions plus three final fact-check questions; mistakes are instructive, not terminal.
- **Inventory and object interactions**: cabinet, library drawer, bridge lamp and archive lock. Library drawer can be opened either with a coin or with Alex's help if the player's earlier dialogue was polite.
- **Branching dialogue consequences**: some scenes, access methods, and final endings depend on how the player treats classmates.
- **Photo investigation** mini-game and a short **word decoder** as optional side puzzles.
- **7 x 3 question practice bank** for Team-building, Changes, Money, Nature, Society, Technology and Fame. Incorrect answers produce topic recommendations.
- **Six entry + six exit check questions**, original and matched by topic, shown with shuffled option order. The short checks are descriptive, not validated learning assessments; any improvement can be influenced by practice effects.
- Expanded **three-question adaptive lessons** after a topic has three mistakes.
- Extra telemetry: revision mistakes, opened audio transcripts, inventory use and evidence-board deductions. No personal data is required.
- All 16 story puzzles, 4 optional secret challenges, 9 revision problems, three endings, custom original SVG illustrations, animations and local sound synthesizers remain available.

## Course alignment

Built around the semester schedule provided by a second-year University of Tyumen student and the lesson themes of **Speakout, 2nd Edition — Pre-intermediate Students' Book** (Pearson, Clare & Wilson), primarily Units 7–12: **Changes, Money, Nature, Society, Technology, Fame**, plus team-building activities.

All in-game dialogues, assessment items, stories, answers and graphics are **newly written** for the game. No textbook pages, audio or proprietary illustrations are reproduced. Some topics in the curriculum (reported speech, conditionals) are above strict basic A2; hints and translations provide A2-level support.

## Privacy, authorship and offline use

- No accounts, analytics, network requests or backend are used. Progress is saved in the browser's `localStorage` and can be cleared with browsing data; it is not shared with classmates or a teacher automatically.
- Text-to-speech uses the browser's available voices. Some devices may not have English voices; text transcripts remain available. Sounds are generated within the browser with Web Audio and are off by default.
- The plot and all incidents are **fictional**; the school and Tyumen settings are used as creative educational context. The game is not an official University of Tyumen or Pearson product. Ask the named instructor for permission before releasing any public version featuring her as a character.
- Four scene illustrations and character art are original SVG stylizations, not exact architectural reproductions. No licensed fonts or libraries are required.
- The website is intentionally **not deployed online**; the presentation/defense materials are intentionally **not included**.

## Files

- `index.html`: local entry point (loads scripts in the required order)
- `style.css`: responsive layouts and decorative visuals
- `game.js`: original 1.0 game engine, tasks, characters and save management
- `v2-features.js`: expanded story logic, evidence board, inventory, assessments and adaptive practice
- `assets/*.svg`: local original backgrounds, avatars and icon
- `README.md`, `КАК_ЗАПУСТИТЬ.txt`: usage instructions

## QA and known limitations

Browser checks in Chromium covered a full four-chapter playthrough, four chapter deductions, all 20 story/bonus puzzles, four item interactions, three final questions, the secret ending, entry/exit checks, three-step practice and several error paths (wrong evidence links, hint use, smart-help trigger, photo/decoder). Mobile-width layout was inspected at 320, 375, 768, 1024 and 1440 px in Chromium without horizontal overflow. Teacher CSV/JSON exports use local browser downloads; the JSON data generation path was exercised in automated tests. Other browsers, voices and actual classroom devices should still be tested by people.

The project is a self-contained interactive school project, not a production learning management system. Performance indicators are illustrative; mastery estimates require larger validated tests.
