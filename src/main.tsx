import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { alphabet, dialogues, lesson, reading, verbs, words, type Entry } from './content';
import { finish, formatReviewTime, normalizeAnswer, recordAnswer } from './progress';
import type { Session } from '@supabase/supabase-js';
import { Account } from './account';
import { clearAuthReturn, isAuthReturn, supabase } from './supabase';
import { useLearningProgress } from './use-learning-progress';
import { buildSentence, subjects } from './builder';
import { extraDialogues } from './dialogues';
import { writingHints } from './writing-hints';
import { dailyWriting, writingById, type WritingExercise } from './writing';
import { writingCourse } from './writing-course';
import { audioFiles } from './audio-map';
import './style.css';

type Language = 'tr' | 'en';
type View = 'Bugün' | 'Pratik' | 'İlerleme';
const languageKey = 'bulgarca-cepte-language';
const englishViews: Record<View, string> = { Bugün:'Today', Pratik:'Practice', İlerleme:'Progress' };
const scenarioTitles: Record<string, string> = {
  Restoranda:'At the restaurant', 'Müşteriyi arama':'Calling the customer',
  'Adres bulma':'Finding the address', Teslimat:'Delivery',
};
type Question = {
  id: string;
  prompt: string;
  promptEn?: string;
  answer: string;
  options?: string[];
  optionLabelsEn?: Record<string, string>;
  reply?: string;
  replyEn?: string;
  writing?: WritingExercise['kind'];
  alternatives?: string[];
};
type Quiz = { title: string; titleEn: string; questions: Question[]; lessonDay?: number; isReview?: boolean };

function shuffle<T,>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function vocabulary(card: Entry, lessonCards?: Entry[]): Question {
  const verb = verbs.includes(card);
  const pool = lessonCards?.filter(item => verbs.includes(item) === verb) ?? (verb ? verbs : words);
  const choices = [card];
  for (const candidate of shuffle(pool)) {
    if (choices.length === 4) break;
    if (choices.every(choice => choice.tr !== candidate.tr && choice.en !== candidate.en)) {
      choices.push(candidate);
    }
  }
  return {
    id: 'word:' + card.id, prompt: card.bg, answer: card.tr,
    options: shuffle(choices.map(choice => choice.tr)),
    optionLabelsEn: Object.fromEntries(choices.map(choice => [choice.tr, choice.en])),
  };
}
function sentence(day: number): Question {
  const { rule } = lesson(day);
  return { id: 'sentence:' + day, prompt: rule.meaning, promptEn: rule.meaningEn ?? rule.en, answer: rule.example, writing:rule.example.endsWith('?') ? 'question' : 'statement' };
}
function writingQuestion(exercise: WritingExercise): Question {
  const { id, prompt, promptEn, answer, alternatives, kind } = exercise;
  return { id, prompt, promptEn, answer, alternatives, writing:kind };
}

const scenarios = [...dialogues, ...extraDialogues];
function scenario(index: number): Question {
  const item = scenarios[index];
  return { id: 'scenario:' + index, prompt: item.prompt, promptEn: item.promptEn, answer: item.correct, options: shuffle(item.options), reply: item.reply, replyEn: item.replyEn };
}
function savedLanguage(): Language {
  try { return localStorage.getItem(languageKey) === 'en' ? 'en' : 'tr'; }
  catch { return 'tr'; }
}
function Bulgarian({ children }: { children: string }) {
  return <span lang="bg">{children}</span>;
}
function App() {
  const [session, setSession] = useState<Session | null>();
  const [authFailed, setAuthFailed] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === 'INITIAL_SESSION' && isAuthReturn) {
        setAuthFailed(!next);
        clearAuthReturn();
      }
      setSession(next);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  if (supabase && session === undefined) {
    return <main className="shell" role="status">{savedLanguage() === 'en' ? 'Restoring session…' : 'Oturum yükleniyor…'}</main>;
  }
  return <LearningApp key={session?.user.id ?? 'guest'} session={session ?? null} authFailed={authFailed} />;
}
function LearningApp({ session, authFailed }: { session: Session | null; authFailed: boolean }) {
  const [language, setLanguage] = useState(savedLanguage);
  const t = (turkish: string, english: string) => language === 'en' ? english : turkish;
  const { progress, update:setProgress, storageFailed, status, ready, retry } = useLearningProgress(session?.user.id);
  const [selectedDay, setDay] = useState<number>();
  const day = selectedDay ?? progress.day;
  const [view, setView] = useState<View>('Bugün');
  const [quiz, setQuiz] = useState<Quiz>();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | 'reading'>();
  const [score, setScore] = useState(0);
  const [audioFailed, setAudioFailed] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [builder, setBuilder] = useState({ subject: 'Аз', verb: 'нося', object: 'поръчката', mode: 'positive' });
  const resultRef = useRef<HTMLParagraphElement>(null);
  const player = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem(languageKey, language); } catch { /* The current session can still switch languages. */ }
  }, [language]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => { if (feedback) resultRef.current?.focus(); }, [feedback]);

  const daily = lesson(day);
  const writingLesson = writingCourse(day);
  const question = quiz?.questions[index];
  const reviewEntries = Object.entries(progress.reviews);
  const dueIds = reviewEntries.filter(([, review]) => review.due <= now).map(([id]) => id);
  const waitingCount = reviewEntries.length - dueIds.length;
  const nextReview = reviewEntries.reduce((earliest, [, review]) =>
    review.due > now ? Math.min(earliest, review.due) : earliest, Infinity);
  const nextReviewLabel = waitingCount > 0
    ? formatReviewTime(nextReview, now, language)
    : '';
  const completed = progress.completed.includes(String(day));

  function play(text: string) {
    const id = audioFiles[text];
    const audio = player.current;
    if (!id || !audio) return;
    setAudioFailed(false);
    audio.src = new URL('./audio/' + id + '.mp3', document.baseURI).href;
    audio.play().catch(error => {
      if (error.name !== 'AbortError') setAudioFailed(true);
    });
  }

  function start(nextQuiz: Quiz) {
    setQuiz(nextQuiz);
    setIndex(0);
    setScore(0);
    setAnswer('');
    setFeedback(undefined);
    window.scrollTo(0, 0);
  }
  function submit(value: string) {
    if (!question || feedback || !value.trim()) return;
    const normalized = normalizeAnswer(value.trim());
    const accepted = [question.answer, ...(question.alternatives ?? [])];
    const correct = accepted.some(candidate => normalized === normalizeAnswer(candidate));
    const usedReading = !question.options && accepted.some(candidate => [reading(candidate), reading(candidate, language)].some(text => normalized === normalizeAnswer(text)));
    setAnswer(value);
    setFeedback(correct ? 'correct' : usedReading ? 'reading' : 'incorrect');
    if (correct) setScore(total => total + 1);
    setProgress(state => recordAnswer(state, question.id, correct));
    setNow(Date.now());
  }
  function advance() {
    setIndex(value => value + 1);
    setFeedback(undefined);
    setAnswer('');
    if (quiz?.lessonDay && index + 1 === quiz.questions.length) {
      const completedDay = quiz.lessonDay;
      setProgress(state => finish(state, completedDay));
    }
  }
  function repeat() {
    const questions = dueIds.flatMap(key => {
      if (key.startsWith('sentence:')) return [sentence(Number(key.slice(9)))];
      if (key.startsWith('writing:')) {
        const exercise = writingById(key);
        return exercise ? [writingQuestion(exercise)] : [];
      }
      if (key.startsWith('scenario:')) return [scenario(Number(key.slice(9)))];
      const card = [...verbs, ...words].find(item => 'word:' + item.id === key);
      return card ? [vocabulary(card)] : [];
    });
    if (questions.length) start({ title:'Aralıklı tekrar', titleEn:'Spaced review', questions, isReview:true });
  }
  function navigate(next: View) {
    setNow(Date.now());
    setView(next);
    setQuiz(undefined);
    setAudioFailed(false);
    window.scrollTo(0, 0);
  }

  const built = buildSentence(builder);
  const hints = quiz?.isReview && question?.writing && !feedback ? writingHints(question.answer, language) : undefined;

  return <>
    <audio ref={player} preload="none" />
    <header className="top"><div className="shell brand"><span className="logo" aria-hidden="true">Б</span><strong>Bulgarca Cepte</strong><span className="level">A1</span>
      <select className="language" aria-label={t('Uygulama dili', 'App language')} value={language}
        onChange={event => setLanguage(event.target.value === 'en' ? 'en' : 'tr')}>
        <option value="tr" lang="tr">Türkçe</option><option value="en" lang="en">English</option>
      </select>
      <Account email={session?.user.email} signedIn={!!session} t={t} />
    </div></header>
    <main className="shell">
      {session && <p className="sync-status" role="status">
        {status === 'restoring' && t('İlerleme yükleniyor…', 'Restoring progress…')}
        {status === 'pending' && t('İlerleme eşitleniyor…', 'Syncing progress…')}
        {status === 'synced' && t('İlerleme hesabına kaydedildi.', 'Progress saved to your account.')}
        {status === 'unavailable' && <>
          {t('Bulut bağlantısı yok. Cihazdaki kayıtla devam edebilirsin.', 'Cloud sync is unavailable. You can continue with the local copy.')}
          <button className="quiet" onClick={retry}>{t('Tekrar dene', 'Retry')}</button>
        </>}
      </p>}
      {authFailed && !session && <p className="notice" role="alert">{t(
        'Google oturumu tamamlanamadı. Bu sayfadan yeniden giriş yapmayı dene.',
        'Google sign-in did not finish. Start a new sign-in from this page.',
      )}</p>}
      {audioFailed && <p className="notice" role="status">{t(
        'Ses çalınamadı. İlk çevrimiçi yüklemenin tamamlandığını kontrol et.',
        'Audio could not play. Make sure the first online load has finished.',
      )}</p>}
      {storageFailed && <p className="notice" role="status">{t('Bu tarayıcı ilerlemeyi kaydedemiyor. Değişiklikler bu oturumda saklanır.', 'This browser cannot save your progress. Changes are kept for this session.')}</p>}
      {!ready ? null : quiz ? <section className="panel quiz">
        <button className="quiet" onClick={() => setQuiz(undefined)}>{t('← Geri', '← Back')}</button>
        <h1>{t(quiz.title, quiz.titleEn)}</h1>
        {question ? <>
          <p className="eyebrow">{index + 1} / {quiz.questions.length}{question.writing === 'statement' && t(' · Cümle yazma', ' · Write a sentence')}{question.writing === 'question' && t(' · Soru yazma', ' · Write a question')}</p>
          <progress value={index} max={quiz.questions.length} aria-label={t('Test ilerlemesi', 'Quiz progress')} />
          <h2 lang={question.id.startsWith('word:') ? 'bg' : language}>{t(question.prompt, question.promptEn ?? question.prompt)}</h2>
          {question.options ? <div className="options">{question.options.map(option =>
            <button key={option} disabled={!!feedback} className={feedback && option === question.answer ? 'right' : feedback && option === answer ? 'wrong' : ''} onClick={() => submit(option)}
              lang={question.reply ? 'bg' : language}>{t(option, question.optionLabelsEn?.[option] ?? option)}</button>
          )}</div> : <form onSubmit={event => { event.preventDefault(); submit(answer); }}>
            <label htmlFor="sentence">{question.writing === 'question' ? t('Bulgarca soruyu Kiril alfabesiyle yaz', 'Write the Bulgarian question in Cyrillic') : t('Bulgarca cümleyi Kiril alfabesiyle yaz', 'Write the Bulgarian sentence in Cyrillic')}</label>
            <input id="sentence" value={answer} disabled={!!feedback} onChange={event => setAnswer(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} />
            {hints && <details key={question.id} className="example">
              <summary>{t('İpuçlarını göster', 'Show hints')}</summary>
              <p>{hints.guidance}</p>
              {hints.clue && <p>{t('Bulgarca ipucu', 'Bulgarian clue')} <strong><Bulgarian>{hints.clue}</Bulgarian></strong></p>}
              <p>{t('Örnek cevabın baş harfleri', 'First letters of the sample answer')} <strong><Bulgarian>{hints.initials}</Bulgarian></strong></p>
            </details>}
            <details><summary>{t('Kiril klavyesi', 'Cyrillic keyboard')}</summary><div className="alphabet mini">{alphabet.map(([letter]) =>
              <button type="button" disabled={!!feedback} key={letter} onClick={() => setAnswer(value => value + letter)}>{letter}</button>
            )}<button type="button" disabled={!!feedback} onClick={() => setAnswer(value => value + ' ')}>{t('Boşluk', 'Space')}</button><button type="button" disabled={!!feedback} onClick={() => setAnswer(value => value.slice(0, -1))}>{t('Sil', 'Delete')}</button></div></details>
            {!feedback && <button className="primary" disabled={!answer.trim()}>{t('Kontrol et', 'Check answer')}</button>}
          </form>}
          {feedback && <>
            <p ref={resultRef} tabIndex={-1} role="status" className={'feedback ' + (feedback === 'correct' ? 'right' : 'wrong')}>
              {feedback === 'correct' ? t('Doğru!', 'Correct!') : feedback === 'reading' ? t('Okunuş doğru. Kiril yazımını da çalışalım.', 'You got the pronunciation. Now try the Cyrillic spelling.') : t('Beklenen cevap', 'Expected answer')}
              {' '}{question.optionLabelsEn
                ? t(question.answer, question.optionLabelsEn[question.answer])
                : <Bulgarian>{question.answer}</Bulgarian>}
              {feedback !== 'correct' && <><br />{t(
                'Tekrar listene eklendi. 10 dakika sonra hazır olacak.',
                'Added to your review queue. It will be ready in 10 minutes.',
              )}</>}
              {feedback === 'correct' && question.reply && <><br />{t(question.reply, question.replyEn ?? question.reply)}</>}
            </p>
            <button className="primary" onClick={advance}>{index + 1 === quiz.questions.length ? t('Sonucu gör', 'See results') : t('Devam et', 'Continue')}</button>
          </>}
        </> : <>
          <h2>{score} / {quiz.questions.length} {t('doğru', 'correct')}</h2>
          <p>{quiz.lessonDay ? t('Ders tamamlandı. Yanlış cevapların tekrar listene eklendi.', 'Lesson complete. Incorrect answers were added to your review queue.') : t('Pratik tamamlandı.', 'Practice complete.')}</p>
          <button className="primary" onClick={() => { if (quiz.lessonDay) setDay(undefined); setQuiz(undefined); }}>{t('Devam et', 'Continue')}</button>
        </>}
      </section> : view === 'Bugün' ? <>
        <section className="hero">
          <div className="hero-letter" aria-hidden="true">Б</div>
          <div className="hero-content">
            <p className="eyebrow">{day <= 14 ? t('Kuryelik Bulgarcası', 'Bulgarian for couriers') : t('Genel Bulgarca · A1', 'General Bulgarian · A1')}</p>
            <h1>{t(daily.topic, daily.topicEn)}</h1>
            <p>{t(day + '. gün', 'Day ' + day)} / 90 {completed ? t('· Ders tamamlandı', '· Lesson complete') : ''}</p>
            <progress value={progress.completed.length} max={90} aria-label={t('Program ilerlemesi', 'Course progress')} />
          </div>
        </section>
        <div className="day-row">
          <button disabled={day === 1} onClick={() => setDay(day - 1)}>{t('← Önceki', '← Previous')}</button>
          <label>{t('Gün', 'Day')} <select value={day} onChange={event => setDay(Number(event.target.value))}>{Array.from({ length: 90 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></label>
          <button disabled={day === 90} onClick={() => setDay(day + 1)}>{t('Sonraki →', 'Next →')}</button>
        </div>
        <section className="panel"><h2>{t('Bugünün ifadeleri', 'Today’s vocabulary')}</h2>
          <div className="word-grid">{[daily.cards.slice(0,5), daily.cards.slice(5)].map((cards, group) => <div key={group}>
            <h3>{group === 0 ? t('Fiiller', 'Verbs') : t('Kelimeler', 'Words')}</h3>
            {cards.map(card => <div className="word" key={card.id}>
              <div><strong><Bulgarian>{card.bg}</Bulgarian></strong><div className="muted">{reading(card.bg, language)} · {card[language]}</div></div>
              <button className="sound" onClick={() => play(card.bg)} aria-label={t(card.bg + ' telaffuzunu dinle', 'Listen to ' + card.bg)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/></svg></button>
            </div>)}
          </div>)}</div>
          <details><summary>{t('Türkçe okunuş hakkında', 'About the pronunciation guide')}</summary><p>{t('Okunuşlar yaklaşık harf karşılıklarıdır. Vurgu ve bazı sesler değişebilir. Standart telaffuzu dinlemek için Bulgarca sesi kullan.', 'The spellings are approximate. Stress and some sounds may vary. Use the Bulgarian audio to hear the pronunciation.')}</p></details>
        </section>
        <section className="panel"><h2>{t(daily.rule.title, daily.rule.titleEn)}</h2><p>{t(daily.rule.tr, daily.rule.explanationEn)}</p>
          <div className="example"><strong><Bulgarian>{daily.rule.example}</Bulgarian></strong><button className="quiet" onClick={() => play(daily.rule.example)}>{t('Dinle', 'Listen')}</button><br />{language === 'tr' && <>{daily.rule.meaning}<br /></>}<span lang="en">{language === 'tr' ? daily.rule.en : daily.rule.meaningEn ?? daily.rule.en}</span></div>
        </section>
        <section className="panel">
          <h2>{t('Testten önce yazma çalışması', 'Writing before the quiz')}</h2>
          <p>{t('Örneklerdeki kalıbı çalış. Testte aynı kalıbı aşağıda gösterilen kelimelerle kullanacaksın.',
            'Study the patterns in the examples. The quiz uses the same patterns with the words listed below.')}</p>
          {writingLesson.map(unit => <section key={unit.id}>
            <h3>{unit.title[language]}</h3>
            <p>{unit.guidance[language]}</p>
            <div className="example">{unit.examples.map(example => <p key={example.bg}>
              <strong><Bulgarian>{example.bg}</Bulgarian></strong><br />{example[language]}
            </p>)}</div>
            <p className="muted">{t('Testteki kelime biçimleri', 'Word forms used in the quiz')}</p>
            <ul className="writing-forms">{unit.vocabulary.map(word => <li key={word.base}>
              <Bulgarian>{word.base}</Bulgarian> {word.form !== word.base && <>→ <Bulgarian>{word.form}</Bulgarian></>} · {word[language]}
            </li>)}</ul>
          </section>)}
          <button className="primary" onClick={() => start({
            title:'Günün testi', titleEn:'Daily quiz', lessonDay:day,
            questions:[
              ...shuffle(daily.cards).map(card => vocabulary(card, daily.cards)),
              ...dailyWriting(day).map(writingQuestion),
            ],
          })}>{t('Ders testine başla', 'Start lesson quiz')}</button>
        </section>
      </> : view === 'Pratik' ? <>
        <h1>{t('Pratik', 'Practice')}</h1>
        <section className="panel">
          <h2>{t('Aralıklı tekrar', 'Spaced review')}</h2>
          {reviewEntries.length ? <>
            <p>{t(`${dueIds.length} hazır · ${waitingCount} bekliyor`, `${dueIds.length} ready · ${waitingCount} waiting`)}</p>
            {waitingCount > 0 && <p className="muted">{t('Bekleyen ilk soru', 'First waiting question')} · <time dateTime={new Date(nextReview).toISOString()}>{nextReviewLabel}</time></p>}
          </> : <p>{t('Yanlış cevapladığın sorular burada birikir.', 'Questions you get wrong will appear here.')}</p>}
          <button className="primary" disabled={!dueIds.length} onClick={repeat}>{t('Tekrarı başlat', 'Start review')}</button>
        </section>
        <section className="panel"><h2>{t('Teslimat simülasyonları', 'Delivery role-play')}</h2>
          <div className="options">{dialogues.map(({ title }) => {
            const matching = scenarios.flatMap((item, i) => item.title === title ? [i] : []);
            return <button key={title} onClick={() => start({ title, titleEn:scenarioTitles[title], questions:matching.map(scenario) })}>
              {t(title, scenarioTitles[title])} <span className="muted">· {matching.length} {t('durum', 'situations')}</span>
            </button>;
          })}</div>
        </section>
        <section className="panel"><h2>{t('Kendi cümleni kur', 'Build your own sentence')}</h2><p>{t('Özne ve fiili değiştir. Olumlu cümleyi olumsuza ya da soruya dönüştür.', 'Change the subject and verb. Turn an affirmative sentence into a negative one or a question.')}</p>
          <div className="builder">
            <label>{t('Özne', 'Subject')}<select value={builder.subject} onChange={event => setBuilder({ ...builder, subject:event.target.value })}>{subjects.map(subject => <option key={subject}>{subject}</option>)}</select></label>
            <label>{t('Fiil', 'Verb')}<select value={builder.verb} onChange={event => setBuilder({ ...builder, verb:event.target.value })}><option value="нося">{t('taşımak', 'to carry')}</option><option value="виждам">{t('görmek', 'to see')}</option><option value="търся">{t('aramak', 'to look for')}</option></select></label>
            <label>{t('Nesne', 'Object')}<select value={builder.object} onChange={event => setBuilder({ ...builder, object:event.target.value })}><option value="поръчката">{t('sipariş', 'order')}</option><option value="торбата">{t('torba', 'bag')}</option><option value="кутията">{t('kutu', 'box')}</option></select></label>
            <label>{t('Cümle türü', 'Sentence type')}<select value={builder.mode} onChange={event => setBuilder({ ...builder, mode:event.target.value })}><option value="positive">{t('Olumlu', 'Affirmative')}</option><option value="negative">{t('Olumsuz', 'Negative')}</option><option value="question">{t('Soru (ли)', 'Question (ли)')}</option></select></label>
          </div><div className="example" aria-live="polite"><strong><Bulgarian>{built}</Bulgarian></strong><button className="quiet" onClick={() => play(built)}>{t('Dinle', 'Listen')}</button><br />{reading(built, language)}</div>
        </section>
        <section className="panel"><h2>{t('Kiril alfabesi', 'Cyrillic alphabet')}</h2><div className="alphabet">{alphabet.map(([letter, sound]) => <button key={letter} onClick={() => play(letter)}><strong lang="bg">{letter.toUpperCase()} {letter}</strong><br />{language === 'tr' ? sound : reading(letter, language)}</button>)}</div></section>
      </> : <>
        <h1>{t('İlerleme', 'Progress')}</h1>
        <section className="panel"><h2>{t('Öğrenme istatistikleri', 'Learning statistics')}</h2>
          <div className="stats">
            <div><strong>{progress.completed.length} / 90</strong><span>{t('Tamamlanan ders', 'Lessons completed')}</span></div>
            <div><strong>{progress.activeDates.length}</strong><span>{t('Çalışılan gün', 'Days practiced')}</span></div>
            <div><strong>{progress.attempts}</strong><span>{t('Cevaplanan soru', 'Questions answered')}</span></div>
            <div><strong>{progress.attempts ? new Intl.NumberFormat(language, { style:'percent' }).format(progress.correct / progress.attempts) : '—'}</strong><span>{t('Doğru cevap oranı', 'Accuracy')}</span></div>
          </div>
          <h3>{t('Ders takvimi', 'Lesson calendar')}</h3><div className="calendar">{Array.from({ length:90 }, (_, i) => {
            const number = i + 1;
            const done = progress.completed.includes(String(number));
            return <button className={done ? 'right' : ''} key={number} aria-label={t(`${number}. gün${done ? ', tamamlandı' : ''}`, `Day ${number}${done ? ', completed' : ''}`)} onClick={() => { setDay(number); navigate('Bugün'); }}>{number}{done ? ' ✓' : ''}</button>;
          })}</div>
        </section>
        <section className="panel"><h2>{t('iPhone’a ekle', 'Add to iPhone')}</h2><p>{t('Safari’de paylaş menüsünden “Ana Ekrana Ekle”yi seç. İlk yükleme tamamlandığında dersleri çevrimdışı açabilirsin. Bulgarca telaffuz klipleri de ilk yüklemede kaydedilir.', 'In Safari, open the Share menu and choose “Add to Home Screen”. After the first load, you can open lessons offline. Bulgarian audio clips are saved on the first load too.')}</p></section>
      </>}
    </main>
    <nav className="bottom" aria-label={t('Ana menü', 'Main menu')}><div className="shell">{(['Bugün','Pratik','İlerleme'] as const).map(item => <button key={item} aria-current={view === item ? 'page' : undefined} onClick={() => navigate(item)}>{t(item, englishViews[item])}{item === 'Pratik' && dueIds.length > 0 && <span className="count">{dueIds.length}</span>}</button>)}</div></nav>
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const register = () => navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', register, { once:true });
}
