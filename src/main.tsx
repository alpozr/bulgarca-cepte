import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { alphabet, dialogues, lesson, reading, verbs, words, type Entry } from './content';
import { finish, initial, normalizeAnswer, recordAnswer, storageKey, type Progress } from './progress';
import { buildSentence, subjects } from './builder';
import { extraDialogues } from './dialogues';
import { writingHints } from './writing-hints';
import { dailyWriting, writingById, type WritingExercise } from './writing';
import { audioFiles } from './audio-map';
import './style.css';

type View = 'Bugün' | 'Pratik' | 'İlerleme';
type Question = {
  id: string;
  prompt: string;
  answer: string;
  options?: string[];
  reply?: string;
  writing?: WritingExercise['kind'];
  alternatives?: string[];
};
type Quiz = { title: string; questions: Question[]; lessonDay?: number; isReview?: boolean };

function shuffle<T,>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function vocabulary(card: Entry): Question {
  const pool = verbs.includes(card) ? verbs : words;
  const distractors = [...new Set(shuffle(pool).map(item => item.tr))].filter(tr => tr !== card.tr);
  return { id: 'word:' + card.id, prompt: card.bg, answer: card.tr, options: shuffle([card.tr, ...distractors.slice(0, 3)]) };
}
function sentence(day: number): Question {
  const { rule } = lesson(day);
  return { id: 'sentence:' + day, prompt: rule.meaning, answer: rule.example, writing:rule.example.endsWith('?') ? 'question' : 'statement' };
}
function writingQuestion(exercise: WritingExercise): Question {
  const { id, prompt, answer, alternatives, kind } = exercise;
  return { id, prompt, answer, alternatives, writing:kind };
}

const scenarios = [...dialogues, ...extraDialogues];
function scenario(index: number): Question {
  const item = scenarios[index];
  return { id: 'scenario:' + index, prompt: item.prompt, answer: item.correct, options: shuffle(item.options), reply: item.reply };
}
function savedProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) as Progress : initial;
  } catch {
    return initial;
  }
}
function Bulgarian({ children }: { children: string }) {
  return <span lang="bg">{children}</span>;
}
function App() {
  const [progress, setProgress] = useState(savedProgress);
  const [day, setDay] = useState(progress.day);
  const [view, setView] = useState<View>('Bugün');
  const [quiz, setQuiz] = useState<Quiz>();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | 'reading'>();
  const [score, setScore] = useState(0);
  const [notice, setNotice] = useState('');
  const [storageFailed, setStorageFailed] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [builder, setBuilder] = useState({ subject: 'Аз', verb: 'нося', object: 'поръчката', mode: 'positive' });
  const resultRef = useRef<HTMLParagraphElement>(null);
  const player = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
    catch { setStorageFailed(true); }
  }, [progress]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => { if (feedback) resultRef.current?.focus(); }, [feedback]);

  const daily = lesson(day);
  const question = quiz?.questions[index];
  const dueIds = Object.keys(progress.reviews).filter(key => progress.reviews[key].due <= now);
  const completed = progress.completed.includes(String(day));

  function play(text: string) {
    const id = audioFiles[text];
    const audio = player.current;
    if (!id || !audio) return;
    setNotice('');
    audio.src = new URL('./audio/' + id + '.mp3', document.baseURI).href;
    audio.play().catch(error => {
      if (error.name !== 'AbortError') setNotice('Ses çalınamadı. İlk çevrimiçi yüklemenin tamamlandığını kontrol et.');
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
    const usedReading = !question.options && accepted.some(candidate => normalized === normalizeAnswer(reading(candidate)));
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
    if (questions.length) start({ title:'Aralıklı tekrar', questions, isReview:true });
  }
  function navigate(next: View) {
    setView(next);
    setQuiz(undefined);
    setNotice('');
    window.scrollTo(0, 0);
  }

  const built = buildSentence(builder);
  const hints = quiz?.isReview && question?.writing && !feedback ? writingHints(question.answer) : undefined;

  return <>
    <audio ref={player} preload="none" />
    <header className="top"><div className="shell brand"><span className="logo" aria-hidden="true">Б</span><strong>Bulgarca Cepte</strong><span className="level">A1</span></div></header>
    <main className="shell">
      {notice && <p className="notice" role="status">{notice}</p>}
      {storageFailed && <p className="notice" role="status">Bu tarayıcı ilerlemeyi kaydedemiyor. Değişiklikler bu oturumda saklanır.</p>}
      {quiz ? <section className="panel quiz">
        <button className="quiet" onClick={() => setQuiz(undefined)}>← Geri</button>
        <h1>{quiz.title}</h1>
        {question ? <>
          <p className="eyebrow">{index + 1} / {quiz.questions.length}{question.writing === 'statement' && ' · Cümle yazma'}{question.writing === 'question' && ' · Soru yazma'}</p>
          <progress value={index} max={quiz.questions.length} aria-label="Test ilerlemesi" />
          <h2 lang={question.id.startsWith('word:') ? 'bg' : 'tr'}>{question.prompt}</h2>
          {question.options ? <div className="options">{question.options.map(option =>
            <button key={option} disabled={!!feedback} className={feedback && option === question.answer ? 'right' : feedback && option === answer ? 'wrong' : ''} onClick={() => submit(option)}>{option}</button>
          )}</div> : <form onSubmit={event => { event.preventDefault(); submit(answer); }}>
            <label htmlFor="sentence">{question.writing === 'question' ? 'Bulgarca soruyu Kiril alfabesiyle yaz' : 'Bulgarca cümleyi Kiril alfabesiyle yaz'}</label>
            <input id="sentence" value={answer} disabled={!!feedback} onChange={event => setAnswer(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} />
            {hints && <details key={question.id} className="example">
              <summary>İpuçlarını göster</summary>
              <p>{hints.guidance}</p>
              {hints.clue && <p>Bulgarca ipucu <strong><Bulgarian>{hints.clue}</Bulgarian></strong></p>}
              <p>Örnek cevabın baş harfleri <strong><Bulgarian>{hints.initials}</Bulgarian></strong></p>
            </details>}
            <details><summary>Kiril klavyesi</summary><div className="alphabet mini">{alphabet.map(([letter]) =>
              <button type="button" disabled={!!feedback} key={letter} onClick={() => setAnswer(value => value + letter)}>{letter}</button>
            )}<button type="button" disabled={!!feedback} onClick={() => setAnswer(value => value + ' ')}>Boşluk</button><button type="button" disabled={!!feedback} onClick={() => setAnswer(value => value.slice(0, -1))}>Sil</button></div></details>
            {!feedback && <button className="primary" disabled={!answer.trim()}>Kontrol et</button>}
          </form>}
          {feedback && <>
            <p ref={resultRef} tabIndex={-1} role="status" className={'feedback ' + (feedback === 'correct' ? 'right' : 'wrong')}>
              {feedback === 'correct' ? 'Doğru!' : feedback === 'reading' ? 'Okunuş doğru. Kiril yazımını da çalışalım.' : 'Beklenen cevap'} {question.answer}
              {feedback === 'correct' && question.reply && <><br />{question.reply}</>}
            </p>
            <button className="primary" onClick={advance}>{index + 1 === quiz.questions.length ? 'Sonucu gör' : 'Devam et'}</button>
          </>}
        </> : <>
          <h2>{score} / {quiz.questions.length} doğru</h2>
          <p>{quiz.lessonDay ? 'Ders tamamlandı. Yanlış cevapların tekrar listene eklendi.' : 'Pratik tamamlandı.'}</p>
          <button className="primary" onClick={() => { if (quiz.lessonDay) setDay(progress.day); setQuiz(undefined); }}>Devam et</button>
        </>}
      </section> : view === 'Bugün' ? <>
        <section className="hero">
          <div className="hero-letter" aria-hidden="true">Б</div>
          <div className="hero-content">
            <p className="eyebrow">{day <= 14 ? 'Kuryelik Bulgarcası' : 'Genel Bulgarca · A1'}</p>
            <h1>{daily.topic}</h1>
            <p>{day}. gün / 90 {completed ? '· Ders tamamlandı' : ''}</p>
            <progress value={progress.completed.length} max={90} aria-label="Program ilerlemesi" />
          </div>
        </section>
        <div className="day-row">
          <button disabled={day === 1} onClick={() => setDay(value => value - 1)}>← Önceki</button>
          <label>Gün <select value={day} onChange={event => setDay(Number(event.target.value))}>{Array.from({ length: 90 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select></label>
          <button disabled={day === 90} onClick={() => setDay(value => value + 1)}>Sonraki →</button>
        </div>
        <section className="panel"><h2>Bugünün ifadeleri</h2>
          <div className="word-grid">{[daily.cards.slice(0,5), daily.cards.slice(5)].map((cards, group) => <div key={group}>
            <h3>{group === 0 ? 'Fiiller' : 'Kelimeler'}</h3>
            {cards.map(card => <div className="word" key={card.id}>
              <div><strong><Bulgarian>{card.bg}</Bulgarian></strong><div className="muted">{reading(card.bg)} · {card.tr}</div></div>
              <button className="sound" onClick={() => play(card.bg)} aria-label={card.bg + ' telaffuzunu dinle'}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/></svg></button>
            </div>)}
          </div>)}</div>
          <details><summary>Türkçe okunuş hakkında</summary><p>Okunuşlar yaklaşık harf karşılıklarıdır. Vurgu ve bazı sesler değişebilir. Standart telaffuzu dinlemek için Bulgarca sesi kullan.</p></details>
        </section>
        <section className="panel"><h2>{daily.rule.title}</h2><p>{daily.rule.tr}</p>
          <div className="example"><strong><Bulgarian>{daily.rule.example}</Bulgarian></strong><button className="quiet" onClick={() => play(daily.rule.example)}>Dinle</button><br />{daily.rule.meaning}<br /><span lang="en">{daily.rule.en}</span></div>
          <button className="primary" onClick={() => start({ title:'Günün testi', lessonDay:day, questions:[...shuffle(daily.cards).map(vocabulary), ...dailyWriting(day).map(writingQuestion)] })}>Ders testine başla</button>
        </section>
      </> : view === 'Pratik' ? <>
        <h1>Pratik</h1>
        <section className="panel"><h2>Aralıklı tekrar</h2><p>{dueIds.length ? `${dueIds.length} soru tekrar için hazır.` : progress.reviews && Object.keys(progress.reviews).length ? 'Tekrar zamanı gelen soru yok.' : 'Yanlış cevapladığın sorular burada birikir.'}</p><button className="primary" disabled={!dueIds.length} onClick={repeat}>Tekrarı başlat</button></section>
        <section className="panel"><h2>Teslimat simülasyonları</h2>
          <div className="options">{dialogues.map(({ title }) => {
            const matching = scenarios.flatMap((item, i) => item.title === title ? [i] : []);
            return <button key={title} onClick={() => start({ title, questions:matching.map(scenario) })}>
              {title} <span className="muted">· {matching.length} durum</span>
            </button>;
          })}</div>
        </section>
        <section className="panel"><h2>Kendi cümleni kur</h2><p>Özne ve fiili değiştir. Olumlu cümleyi olumsuza ya da soruya dönüştür.</p>
          <div className="builder">
            <label>Özne<select value={builder.subject} onChange={event => setBuilder({ ...builder, subject:event.target.value })}>{subjects.map(subject => <option key={subject}>{subject}</option>)}</select></label>
            <label>Fiil<select value={builder.verb} onChange={event => setBuilder({ ...builder, verb:event.target.value })}><option value="нося">taşımak</option><option value="виждам">görmek</option><option value="търся">aramak</option></select></label>
            <label>Nesne<select value={builder.object} onChange={event => setBuilder({ ...builder, object:event.target.value })}><option value="поръчката">sipariş</option><option value="торбата">torba</option><option value="кутията">kutu</option></select></label>
            <label>Cümle türü<select value={builder.mode} onChange={event => setBuilder({ ...builder, mode:event.target.value })}><option value="positive">Olumlu</option><option value="negative">Olumsuz</option><option value="question">Soru (ли)</option></select></label>
          </div><div className="example" aria-live="polite"><strong><Bulgarian>{built}</Bulgarian></strong><button className="quiet" onClick={() => play(built)}>Dinle</button><br />{reading(built)}</div>
        </section>
        <section className="panel"><h2>Kiril alfabesi</h2><div className="alphabet">{alphabet.map(([letter, sound]) => <button key={letter} onClick={() => play(letter)}><strong lang="bg">{letter.toUpperCase()} {letter}</strong><br />{sound}</button>)}</div></section>
      </> : <>
        <h1>İlerleme</h1>
        <section className="panel"><h2>Öğrenme istatistikleri</h2>
          <div className="stats">
            <div><strong>{progress.completed.length} / 90</strong><span>Tamamlanan ders</span></div>
            <div><strong>{progress.activeDates.length}</strong><span>Çalışılan gün</span></div>
            <div><strong>{progress.attempts}</strong><span>Cevaplanan soru</span></div>
            <div><strong>{progress.attempts ? '%' + Math.round(100 * progress.correct / progress.attempts) : '—'}</strong><span>Doğru cevap oranı</span></div>
          </div>
          <h3>Ders takvimi</h3><div className="calendar">{Array.from({ length:90 }, (_, i) => {
            const number = i + 1;
            const done = progress.completed.includes(String(number));
            return <button className={done ? 'right' : ''} key={number} aria-label={`${number}. gün${done ? ', tamamlandı' : ''}`} onClick={() => { setDay(number); navigate('Bugün'); }}>{number}{done ? ' ✓' : ''}</button>;
          })}</div>
        </section>
        <section className="panel"><h2>iPhone’a ekle</h2><p>Safari’de paylaş menüsünden “Ana Ekrana Ekle”yi seç. İlk yükleme tamamlandığında dersleri çevrimdışı açabilirsin. Bulgarca telaffuz klipleri de ilk yüklemede kaydedilir.</p></section>
      </>}
    </main>
    <nav className="bottom" aria-label="Ana menü"><div className="shell">{(['Bugün','Pratik','İlerleme'] as const).map(item => <button key={item} aria-current={view === item ? 'page' : undefined} onClick={() => navigate(item)}>{item}{item === 'Pratik' && dueIds.length > 0 && <span className="count">{dueIds.length}</span>}</button>)}</div></nav>
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const register = () => navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', register, { once:true });
}
