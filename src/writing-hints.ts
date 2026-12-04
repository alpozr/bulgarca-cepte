export function writingHints(answer: string) {
  const tokens = answer.trim().replace(/[.!?…]+$/u, '').split(/\s+/u);
  const words = tokens.map(word => word.toLowerCase());
  const question = answer.trimEnd().endsWith('?');
  const particle = words.indexOf('ли');
  const negation = words.indexOf('не');
  let clueIndex = tokens.length - 1;
  let guidance = 'Önce fiilin kime göre çekileceğini düşün. Ardından eylemi ve varsa nesneyi ya da yeri yaz.';

  if (question && particle !== -1) {
    clueIndex = particle;
    guidance = 'Evet/hayır sorusu. ли parçacığını, hakkında soru sorduğun sözcüğün hemen arkasına yaz.';
  } else if (question) {
    clueIndex = 0;
    guidance = 'Türkçedeki nerede, kim, kaç veya ne gibi ifadeyi bul. Bulgarca soruya bu soru sözcüğüyle başla.';
  } else if (negation !== -1) {
    clueIndex = negation;
    guidance = 'Olumsuz cümle. Bulgarcada не genellikle çekimli fiilden hemen önce gelir.';
  } else if (words[0] === 'нямам') {
    clueIndex = 0;
    guidance = 'Sahip olmadığın bir şeyi söylüyorsun. “Yok” anlamı için нямам biçimini düşün.';
  }

  return {
    guidance,
    clue: tokens.length > 1 ? tokens[clueIndex] : '',
    initials: tokens.map(word => (word[0] ?? '') + '…').join(' ') + (question ? '?' : '.'),
  };
}
