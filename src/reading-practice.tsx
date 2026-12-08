import { useState } from 'react';
import { dailyReading } from './daily-reading';
import { normalizeAnswer } from './progress';

type Props = { day: number; onDayChange: (day: number) => void; language: 'tr' | 'en' };

export function ReadingPractice({ day, onDayChange, language }: Props) {
  const t = (tr: string, en: string) => language === 'tr' ? tr : en;
  const { topic, topicEn, exchanges } = dailyReading(day);
  const [values, setValues] = useState<string[]>([]);
  const [results, setResults] = useState<boolean[]>();

  function check() {
    setResults(exchanges.map(({ question, reply }, index) => {
      const expected = question.blank ? question.answer : reply.answer;
      return normalizeAnswer(values[index].trim()) === normalizeAnswer(expected);
    }));
  }

  return <section className="panel reading">
    <h2>{t('Günün okuma alıştırması', 'Daily reading practice')}</h2>
    <div className="reading-day">
      <label htmlFor="reading-day">{t('Okuma günü', 'Reading day')}</label>
      <select id="reading-day" value={day} onChange={event => onDayChange(Number(event.target.value))}>
        {Array.from({ length:90 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
      </select>
    </div>
    <h3>{t(topic, topicEn)}</h3>
    <p>{t('İki kişinin konuşmasını oku. Beş boşluğa, verilen fiilin konuşan kişiye uygun Bulgarca çekimini Kiril alfabesiyle yaz.',
      'Read the conversation. Fill the five gaps with the correct Cyrillic form of the given Bulgarian verb.')}</p>
    <details>
      <summary>{t('Bugünün fiilleri ve çekim yardımı', 'Today’s verbs and conjugation help')}</summary>
      <p>{t('Аз “ben”, ти “sen”, вие “siz”, това “bu” demek. Soru cümlelerinde ли’nin ve varsa се’nin konumuna dikkat et.',
        'Аз means “I”, ти means informal “you”, вие means polite “you”, and това means “this”. In questions, look at the position of ли and, where used, се.')}</p>
      <ul className="writing-forms">
        {exchanges.map(({ verb, context, forms }) => <li key={verb.id}>
          <strong lang="bg">{verb.bg}</strong> · {verb[language]} ({context[language]})<br />
          <span lang="bg">{verb.bg === 'струвам'
            ? 'това ' + forms.second
            : `аз ${forms.particle ? forms.particle + ' ' : ''}${forms.first} · ${forms.subject.toLowerCase()} ${forms.particle ? forms.particle + ' ' : ''}${forms.second}`}</span>
        </li>)}
      </ul>
    </details>
    <form onSubmit={event => { event.preventDefault(); check(); }}>
      <ol className="reading-exchanges">{exchanges.map(({ verb, question, reply }, index) => <li key={verb.id}>
        <p className="muted"><strong lang="bg">{verb.bg}</strong> · {verb[language]}</p>
        {[question, reply].map(line => <p key={line.speaker}>
          <strong lang="bg">{line.speaker}</strong> <span lang="bg">{line.before}
            {line.blank ? <input
              value={values[index] ?? ''}
              lang="bg"
              aria-label={t(`${index + 1}. boşluk, ${verb.bg}`, `Gap ${index + 1}, ${verb.bg}`)}
              autoComplete="off" autoCapitalize="off" spellCheck={false}
              onChange={event => {
                const value = event.target.value;
                setValues(previous => {
                  const next = [...previous];
                  next[index] = value;
                  return next;
                });
                setResults(undefined);
              }}
            /> : <span>{line.answer}</span>}{line.after}
          </span>
        </p>)}
        {results && <p className={results[index] ? 'feedback right' : 'feedback wrong'}>
          {results[index] ? t('Doğru!', 'Correct!') : <>{t('Beklenen çekim', 'Expected form')} <strong lang="bg">{question.blank ? question.answer : reply.answer}</strong></>}
        </p>}
      </li>)}</ol>
      <button className="primary" disabled={!exchanges.every((_, index) => values[index]?.trim())}>
        {t('Boşlukları kontrol et', 'Check the gaps')}
      </button>
      {results && <p className="reading-result" role="status">{results.filter(Boolean).length} / {exchanges.length} {t('doğru', 'correct')}</p>}
    </form>
  </section>;
}
