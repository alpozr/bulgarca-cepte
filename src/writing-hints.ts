export function writingHints(answer: string, language: 'tr' | 'en' = 'tr') {
  const tokens = answer.trim().replace(/[.!?…]+$/u, '').split(/\s+/u);
  const words = tokens.map(word => word.toLowerCase());
  const question = answer.trimEnd().endsWith('?');
  const particle = words.indexOf('ли');
  const negation = words.indexOf('не');
  let clueIndex = tokens.length - 1;
  let guidance = language === 'en' ? 'Think about who is doing the action and use the matching verb form. Add the action and, if needed, an object or place.' : 'Önce fiilin kime göre çekileceğini düşün. Ardından eylemi ve varsa nesneyi ya da yeri yaz.';

  if (question && particle !== -1) {
    clueIndex = particle;
    guidance = language === 'en' ? 'For a yes/no question, put ли immediately after the word you are asking about.' : 'Evet/hayır sorusu. ли parçacığını, hakkında soru sorduğun sözcüğün hemen arkasına yaz.';
  } else if (question) {
    clueIndex = 0;
    guidance = language === 'en' ? 'Find the question word, such as where, who, how many, or what. Start the Bulgarian question with that word.' : 'Türkçedeki nerede, kim, kaç veya ne gibi ifadeyi bul. Bulgarca soruya bu soru sözcüğüyle başla.';
  } else if (negation !== -1) {
    clueIndex = negation;
    guidance = language === 'en' ? 'For a negative sentence, не usually comes right before the conjugated verb.' : 'Olumsuz cümle. Bulgarcada не genellikle çekimli fiilden hemen önce gelir.';
  } else if (words[0] === 'нямам') {
    clueIndex = 0;
    guidance = language === 'en' ? 'To say you do not have something, try the form нямам.' : 'Sahip olmadığın bir şeyi söylüyorsun. “Yok” anlamı için нямам biçimini düşün.';
  }

  return {
    guidance,
    clue: tokens.length > 1 ? tokens[clueIndex] : '',
    initials: tokens.map(word => (word[0] ?? '') + '…').join(' ') + (question ? '?' : '.'),
  };
}
