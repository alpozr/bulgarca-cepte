import test from 'node:test';
import assert from 'node:assert/strict';
import { alphabet, lesson, reading, verbs, words } from '../src/content.ts';
import { finish, initial, normalizeAnswer, recordAnswer } from '../src/progress.ts';

test('90 lessons have five verbs and five words and the correct course phase', () => {
  const delivery = new Set();
  for (let day = 1; day <= 90; day++) {
    const { cards, rule, topic } = lesson(day);
    assert.ok(rule.example && topic);
    assert.equal(new Set(cards.map(card => card.id)).size, 10);
    assert.ok(cards.slice(0, 5).every(card => verbs.includes(card)));
    assert.ok(cards.slice(5).every(card => words.includes(card)));
    for (const card of cards) {
      assert.ok(card.bg && card.tr);
      if (day <= 14) {
        assert.ok(!delivery.has(card.id));
        delivery.add(card.id);
      } else {
        assert.ok(!delivery.has(card.id));
      }
    }
  }
});
test('review scheduling progresses and a wrong answer resets the interval', () => {
  const id = 'sentence:1';
  const date = new Date(2026, 11, 3, 10);
  let progress = recordAnswer(initial, id, false, date);
  assert.equal(progress.reviews[id].due, +date + 600000);
  for (const days of [1, 3, 7, 14, 30]) {
    const now = new Date(progress.reviews[id].due);
    progress = recordAnswer(progress, id, true, now);
    const expected = new Date(now);
    expected.setDate(expected.getDate() + days);
    assert.equal(progress.reviews[id].due, +expected);
  }
  assert.equal(recordAnswer(progress, id, false, date).reviews[id].level, 0);
  assert.equal(recordAnswer(progress, id, true, new Date(progress.reviews[id].due)).reviews[id], undefined);
  assert.equal(progress.attempts, 6);
  assert.equal(progress.correct, 5);
});
test('lesson completion is idempotent and stops at 90', () => {
  let progress = finish(initial, 1);
  assert.equal(progress.day, 2);
  assert.deepEqual(finish(progress, 1), progress);
  progress = finish(progress, 90);
  assert.equal(progress.day, 90);
  assert.equal(progress.completed.length, 2);
});
test('normalization preserves Cyrillic й and removes stress and terminal punctuation', () => {
  assert.equal(alphabet.length, 30);
  assert.equal(reading('Поща'), 'poşta');
  assert.equal(normalizeAnswer('  КО́Й   Е  ?  '.trim()), 'кой е');
  assert.notEqual(normalizeAnswer('кои'), normalizeAnswer('кой'));
});

test('sentence builder conjugates and places the negative and question particles', async () => {
  const { buildSentence } = await import('../src/builder.ts');
  const choices = { subject:'Тя', verb:'нося', object:'поръчката' };
  assert.equal(buildSentence({ ...choices, mode:'positive' }), 'Тя носи поръчката.');
  assert.equal(buildSentence({ ...choices, mode:'negative' }), 'Тя не носи поръчката.');
  assert.equal(buildSentence({ ...choices, mode:'question' }), 'Тя носи ли поръчката?');
});

test('all lessons offer five statement prompts and five question prompts with stable review identities', async () => {
  const { dailyWriting, writingById } = await import('../src/writing.ts');
  for (let day = 1; day <= 90; day++) {
    const exercises = dailyWriting(day);
    assert.deepEqual(exercises.map(item => item.kind), [
      ...Array(5).fill('statement'), ...Array(5).fill('question'),
    ]);
    assert.equal(new Set(exercises.map(item => item.id)).size, 10);
    for (const exercise of exercises) {
      assert.deepEqual(writingById(exercise.id), exercise);
      assert.ok(exercise.prompt);
      assert.ok([exercise.answer, ...exercise.alternatives].every(answer =>
        answer.endsWith(exercise.kind === 'question' ? '?' : '.')));
    }
  }
  assert.notDeepEqual(dailyWriting(1), dailyWriting(2));
  assert.notDeepEqual(dailyWriting(14), dailyWriting(15));
});

test('each original dialogue category has more situations with distinct valid options', async () => {
  const { dialogues } = await import('../src/content.ts');
  const { extraDialogues } = await import('../src/dialogues.ts');
  const scenarios = [...dialogues, ...extraDialogues];
  assert.equal(scenarios.length, 19);
  for (const { title } of dialogues) {
    const group = scenarios.filter(item => item.title === title);
    assert.ok(group.length >= 4);
    assert.equal(new Set(group.map(item => item.prompt)).size, group.length);
  }
  for (const item of scenarios) {
    assert.equal(new Set(item.options).size, 3);
    assert.ok(item.options.includes(item.correct) && item.reply);
  }
});

test('writing hints distinguish question types and keep the target answer hidden', async () => {
  const { writingHints } = await import('../src/writing-hints.ts');
  const yesNo = writingHints('Готова ли е поръчката?');
  assert.equal(yesNo.clue, 'ли');
  assert.equal(yesNo.initials, 'Г… л… е… п…?');
  assert.match(yesNo.guidance, /Evet\/hayır/);
  const open = writingHints('Къде е входът?');
  assert.equal(open.clue, 'Къде');
  assert.match(open.guidance, /soru sözcüğü/);
  const negative = writingHints('Не знам кода.');
  assert.equal(negative.clue, 'Не');
  assert.match(negative.guidance, /Olumsuz/);
  assert.equal(writingHints('Чакам на входа.').clue, 'входа');
});

test('English lessons, writing prompts and scenarios have translations and keep their Bulgarian answers', async () => {
  const { dialogues, grammar } = await import('../src/content.ts');
  const { dailyWriting } = await import('../src/writing.ts');
  const { extraDialogues } = await import('../src/dialogues.ts');
  const { writingHints } = await import('../src/writing-hints.ts');
  for (const card of [...verbs, ...words]) {
    assert.ok(card.en && card.tr);
    assert.equal(card.id, card.bg + '=' + card.tr);
  }
  for (const rule of grammar) assert.ok(rule.titleEn && rule.explanationEn && rule.en);
  for (let day = 1; day <= 90; day++) {
    assert.ok(lesson(day).topicEn);
    for (const exercise of dailyWriting(day)) {
      assert.ok(exercise.promptEn);
      assert.match(exercise.answer, /\p{Script=Cyrillic}/u);
    }
  }
  for (const scenario of [...dialogues, ...extraDialogues]) {
    assert.ok(scenario.promptEn);
    assert.equal(scenario.reply.split(' (')[0], scenario.replyEn.split(' (')[0]);
  }
  assert.match(writingHints('Готова ли е поръчката?', 'en').guidance, /yes\/no question/);
  assert.equal(reading('Поща', 'en'), 'poshta');
});

test('cloud progress combines changes from two devices without double counting acknowledged answers', async () => {
  const { acknowledge, mergeProgress } = await import('../src/cloud-progress.ts');
  const date = new Date(2026, 11, 4, 10);
  const base = recordAnswer(initial, 'writing:first', false, date);
  const fromOtherDevice = finish(recordAnswer(base, 'writing:second', true, date), 2);
  const local = finish(recordAnswer(base, 'writing:third', false, date), 1);
  const merged = mergeProgress(base, local, fromOtherDevice);
  assert.deepEqual(merged.completed, ['2', '1']);
  assert.equal(merged.day, 3);
  assert.equal(merged.attempts, 3);
  assert.equal(merged.correct, 1);
  assert.ok(merged.reviews['writing:third']);
  const write = { id:'receipt', revision:1, draft:local, merged };
  const clean = acknowledge({ base, draft:structuredClone(local), dirty:true }, write, merged);
  assert.equal(clean.dirty, false);
  assert.equal(clean.draft.attempts, 3);
  const advanced = recordAnswer(local, 'writing:fourth', true, date);
  const next = acknowledge({ base, draft:advanced, dirty:true }, write, merged);
  assert.equal(next.dirty, true);
  assert.equal(next.draft.attempts, 4);
  assert.equal(next.draft.correct, 2);
});

test('review labels distinguish a later time today from an earlier clock time tomorrow', async () => {
  const { formatReviewTime } = await import('../src/progress.ts');
  const now = +new Date(2026, 11, 4, 16, 34);
  assert.equal(formatReviewTime(+new Date(2026, 11, 4, 16, 45), now, 'tr'), 'Bugün 16:45');
  const tomorrow = +new Date(2026, 11, 5, 16, 23);
  assert.equal(formatReviewTime(tomorrow, now, 'tr'), 'Yarın 16:23');
  assert.match(formatReviewTime(tomorrow, now, 'en'), /^Tomorrow/);
  assert.match(formatReviewTime(+new Date(2026, 11, 6, 16, 23), now, 'tr'), /6 Ara 2026/);
});

test('each of the 90 writing lessons teaches the patterns and word forms its quiz uses', async () => {
  const { writingCourse } = await import('../src/writing-course.ts');
  const { dailyWriting, writingById } = await import('../src/writing.ts');
  const taught = new Set();
  for (let day = 1; day <= 90; day++) {
    for (const card of lesson(day).cards) taught.add(card.bg);
    for (const unit of writingCourse(day)) {
      assert.ok(unit.guidance.tr && unit.guidance.en);
      assert.equal(unit.examples.length, 2);
      for (const [index, noun] of unit.vocabulary.entries()) {
        assert.ok(taught.has(noun.base), `Day ${day} asks for untaught noun ${noun.base}`);
        for (const exercise of [unit.statements[index], unit.questions[index]]) {
          assert.ok(exercise.answer.toLowerCase().includes(noun.form));
          assert.ok(!unit.examples.some(example => example.bg === exercise.answer));
        }
      }
    }
  }
  assert.ok(dailyWriting(2).every(item => !/асансьор|работи/.test(item.answer)));
  const introductions = [['where', 3], ['when', 4], ['how', 5], ['purpose', 6], ['give', 7]];
  for (const [pattern, day] of introductions) {
    for (let previous = 1; previous < day; previous++) {
      assert.ok(writingCourse(previous).every(unit => unit.id !== pattern));
    }
    assert.ok(writingCourse(day).some(unit => unit.id === pattern));
  }
  assert.equal(writingById('writing:Работи ли асансьорът?')?.kind, 'question');
});

test('all 90 days have distinct two-speaker reading exercises using only their five taught verbs', async () => {
  const { dailyReading } = await import('../src/daily-reading.ts');
  const signatures = new Set();
  for (let day = 1; day <= 90; day++) {
    const { exchanges } = dailyReading(day);
    assert.deepEqual(exchanges.map(item => item.verb.id).sort(), lesson(day).cards.slice(0, 5).map(card => card.id).sort());
    assert.equal(new Set(exchanges.flatMap(item => [item.question.speaker, item.reply.speaker])).size, 2);
    for (const { verb, question, reply } of exchanges) {
      assert.notEqual(question.blank, reply.blank);
      assert.match(question.answer, /^[\p{Script=Cyrillic}]+$/u);
      assert.equal(reply.answer, verb.bg === 'струвам' ? 'струва' : verb.bg.split(' ')[0]);
    }
    signatures.add(JSON.stringify(exchanges));
  }
  assert.equal(signatures.size, 90);
  assert.match(dailyReading(1).exchanges[0].question.before, /Ти ли/);
  const reflexive = dailyReading(4).exchanges.find(item => item.verb.bg === 'качвам се');
  assert.match(reflexive.question.after, /ли се/);
  assert.match(reflexive.reply.before, /аз се/);
  const price = dailyReading(6).exchanges.find(item => item.verb.bg === 'струвам');
  assert.equal(price.question.answer, 'струва');
  assert.ok(dailyReading(11).exchanges.every(item => item.question.before.startsWith('Вие')));
});
