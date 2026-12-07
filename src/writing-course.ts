import { lesson } from './content.ts';

type Localized = { tr: string; en: string };
type Noun = {
  base: string; object: string; subject: string;
  tr: string; en: string; trObject: string; trTo: string; place: boolean;
};

// Nouns are eligible for a test only after they have appeared on a lesson card.
type NounRow = [string, string, string, string, string, string, string, boolean?];
const nounRows: NounRow[] = [
  ['поръчка','поръчката','поръчката','sipariş','order','siparişi','siparişe'],
  ['куриер','куриера','куриерът','kurye','courier','kuryeyi','kuryeye'],
  ['ресторант','ресторанта','ресторантът','restoran','restaurant','restoranı','restorana',true],
  ['клиент','клиента','клиентът','müşteri','customer','müşteriyi','müşteriye'],
  ['доставка','доставката','доставката','teslimat','delivery','teslimatı','teslimata'],
  ['адрес','адреса','адресът','adres','address','adresi','adrese'],
  ['улица','улицата','улицата','sokak','street','sokağı','sokağa'],
  ['номер','номера','номерът','numara','number','numarayı','numaraya'],
  ['град','града','градът','şehir','city','şehri','şehre',true],
  ['квартал','квартала','кварталът','mahalle','neighborhood','mahalleyi','mahalleye',true],
  ['телефон','телефона','телефонът','telefon','phone','telefonu','telefona'],
  ['вход','входа','входът','giriş','entrance','girişi','girişe'],
  ['асансьор','асансьора','асансьорът','asansör','elevator','asansörü','asansöre'],
  ['врата','вратата','вратата','kapı','door','kapıyı','kapıya'],
  ['ключ','ключа','ключът','anahtar','key','anahtarı','anahtara'],
  ['карта','картата','картата','kart','card','kartı','karta'],
  ['торба','торбата','торбата','torba','bag','torbayı','torbaya'],
  ['кутия','кутията','кутията','kutu','box','kutuyu','kutuya'],
  ['напитка','напитката','напитката','içecek','drink','içeceği','içeceğe'],
  ['храна','храната','храната','yemek','food','yemeği','yemeğe'],
  ['салфетка','салфетката','салфетката','peçete','napkin','peçeteyi','peçeteye'],
  ['паркинг','паркинга','паркингът','otopark','parking lot','otoparkı','otoparka',true],
  ['код','кода','кодът','kod','code','kodu','koda'],
  ['офис','офиса','офисът','ofis','office','ofisi','ofise',true],
  ['магазин','магазина','магазинът','mağaza','shop','mağazayı','mağazaya',true],
  ['колело','колелото','колелото','bisiklet','bicycle','bisikleti','bisiklete'],
  ['кола','колата','колата','araba','car','arabayı','arabaya'],
  ['вода','водата','водата','su','water','suyu','suya'],
  ['хляб','хляба','хлябът','ekmek','bread','ekmeği','ekmeğe'],
  ['ябълка','ябълката','ябълката','elma','apple','elmayı','elmaya'],
  ['кафе','кафето','кафето','kahve','coffee','kahveyi','kahveye'],
  ['дом','дома','домът','ev','home','evi','eve'],
  ['маса','масата','масата','masa','table','masayı','masaya'],
  ['стол','стола','столът','sandalye','chair','sandalyeyi','sandalyeye'],
  ['легло','леглото','леглото','yatak','bed','yatağı','yatağa'],
  ['кухня','кухнята','кухнята','mutfak','kitchen','mutfağı','mutfağa',true],
  ['училище','училището','училището','okul','school','okulu','okula',true],
  ['книга','книгата','книгата','kitap','book','kitabı','kitaba'],
  ['тетрадка','тетрадката','тетрадката','defter','notebook','defteri','deftere'],
  ['молив','молива','моливът','kurşun kalem','pencil','kurşun kalemi','kurşun kaleme'],
  ['парк','парка','паркът','park','park','parkı','parka',true],
];
const nouns = nounRows.map(([base, object, subject, tr, en, trObject, trTo, place]) => ({
  base, object, subject, tr, en, trObject, trTo, place:!!place,
}));

type Phrase = Localized & { bg: string; alternatives?: string[] };
type Pattern = {
  id: string;
  title: Localized;
  guidance: Localized;
  form: keyof Pick<Noun, 'base' | 'object' | 'subject'>;
  sample: string;
  eligible?: (noun: Noun) => boolean;
  statement: (noun: Noun) => Phrase;
  question: (noun: Noun) => Phrase;
};

function questionSuffix(noun: string) {
  const vowel = noun.match(/[aeıioöuü](?=[^aeıioöuü]*$)/iu)?.[0];
  if (vowel === 'a' || vowel === 'ı') return 'mı';
  if (vowel === 'o' || vowel === 'u') return 'mu';
  if (vowel === 'ö' || vowel === 'ü') return 'mü';
  return 'mi';
}

type Kind = 'statement' | 'question';
function exercise(pattern: Pattern, noun: Noun, kind: Kind) {
  const phrase = pattern[kind](noun);
  return {
    id:`writing:course:${pattern.id}:${noun.base}:${kind}`,
    kind, prompt:phrase.tr, promptEn:phrase.en, answer:phrase.bg, alternatives:phrase.alternatives ?? [],
  };
}

const patterns = {
  identify:{
    id:'identify', title:{tr:'Bu … mı? · Това', en:'Identifying things · Това'},
    guidance:{tr:'Това “bu”, е “-dır” anlamına gelir. “Bu … mi?” diye sormak için adı söyledikten sonra ли е getir. Bu kalıpta adı karttaki biçimiyle kullan.',
      en:'Това means “this” and е means “is”. To ask “Is this …?”, put ли е after the noun. Use the noun as shown on its card.'},
    form:'base', sample:'книга',
    statement:n=>({bg:`Това е ${n.base}.`,tr:`Bu bir ${n.tr}.`,en:`This is ${/^[aeiou]/i.test(n.en) ? 'an' : 'a'} ${n.en}.`}),
    question:n=>({bg:`Това ${n.base} ли е?`,tr:`Bu bir ${n.tr} ${questionSuffix(n.tr)}? (ли kullan.)`,en:`Is this ${/^[aeiou]/i.test(n.en) ? 'an' : 'a'} ${n.en}? (Use ли.)`}),
  },
  search:{
    id:'search', title:{tr:'Aramak · търся / търсиш', en:'Looking for something · търся / търсиш'},
    guidance:{tr:'Търся “arıyorum”, търсиш “arıyorsun” demek. Soruda fiilin arkasına ли koy. Belirli bir şeyi ararken aşağıdaki nesne biçimini kullan.',
      en:'Търся means “I am looking for” and търсиш means “you are looking for”. Put ли right after the verb. Use the definite object form below.'},
    form:'object', sample:'ключ',
    statement:n=>({bg:`Търся ${n.object}.`,tr:`${n.trObject} arıyorum.`,en:`I am looking for the ${n.en}.`,alternatives:[`Аз търся ${n.object}.`]}),
    question:n=>({bg:`Търсиш ли ${n.object}?`,tr:`${n.trObject} arıyor musun? (ли kullan.)`,en:`Are you looking for the ${n.en}? (Use ли.)`,alternatives:[`Ти търсиш ли ${n.object}?`]}),
  },
  go:{
    id:'go', title:{tr:'Bir yere gitmek · отивам в', en:'Going somewhere · отивам в'},
    guidance:{tr:'Отивам “gidiyorum”, отиваш “gidiyorsun” demek. В, burada gittiğin yerin önüne gelir. Evet/hayır sorusunda ли, отиваш sözcüğünden sonra gelir.',
      en:'Отивам means “I am going” and отиваш means “you are going”. Put в before the destination. For a yes/no question, put ли after отиваш.'},
    form:'object', sample:'офис', eligible:n=>n.place,
    statement:n=>({bg:`Отивам в ${n.object}.`,tr:`${n.trTo} gidiyorum.`,en:`I am going to the ${n.en}.`}),
    question:n=>({bg:`Отиваш ли в ${n.object}?`,tr:`${n.trTo} gidiyor musun? (ли kullan.)`,en:`Are you going to the ${n.en}? (Use ли.)`}),
  },
  where:{
    id:'where', title:{tr:'Nerede? · Къде', en:'Where? · Къде'},
    guidance:{tr:'Къде “nerede”, тук “burada” demek. Konum sorusu Къде е ile başlar ve ли almaz. Her iki cümlede de konumunu anlattığın adın özne biçimini kullan.',
      en:'Къде means “where” and тук means “here”. A location question starts with Къде е and omits ли. Use the definite subject form of the noun.'},
    form:'subject', sample:'ключ',
    statement:n=>({bg:`${n.subject[0].toUpperCase() + n.subject.slice(1)} е тук.`,tr:`${n.tr} burada.`,en:`The ${n.en} is here.`}),
    question:n=>({bg:`Къде е ${n.subject}?`,tr:`${n.tr} nerede?`,en:`Where is the ${n.en}?`}),
  },
  when:{
    id:'when', title:{tr:'Ne zaman? · Кога', en:'When? · Кога'},
    guidance:{tr:'Кога “ne zaman”, сега “şimdi” demek. Искам “istiyorum”, искаш “istiyorsun”. Ne zaman sorusunu Кога искаш ile, ли kullanmadan başlat.',
      en:'Кога means “when” and сега means “now”. Искам means “I want” and искаш means “you want”. Start a when-question with Кога искаш, without ли.'},
    form:'object', sample:'ключ',
    statement:n=>({bg:`Искам ${n.object} сега.`,tr:`${n.trObject} şimdi istiyorum.`,en:`I want the ${n.en} now.`,alternatives:[`Сега искам ${n.object}.`]}),
    question:n=>({bg:`Кога искаш ${n.object}?`,tr:`${n.trObject} ne zaman istiyorsun?`,en:`When do you want the ${n.en}?`}),
  },
  how:{
    id:'how', title:{tr:'Nasıl? · Как', en:'How? · Как'},
    guidance:{tr:'Как “nasıl”, лесно “kolayca” demek. Намирам “buluyorum”, намираш “buluyorsun”. Yöntemi sormak için Как намираш ile başla.',
      en:'Как means “how” and лесно means “easily”. Намирам means “I find” and намираш means “you find”. Start with Как намираш to ask how someone finds something.'},
    form:'object', sample:'ключ',
    statement:n=>({bg:`Намирам ${n.object} лесно.`,tr:`${n.trObject} kolayca buluyorum.`,en:`I find the ${n.en} easily.`}),
    question:n=>({bg:`Как намираш ${n.object}?`,tr:`${n.trObject} nasıl buluyorsun?`,en:`How do you find the ${n.en}?`}),
  },
  purpose:{
    id:'purpose', title:{tr:'Ne için? · За какво', en:'What for? · За какво'},
    guidance:{tr:'За какво “ne için” demek. Трябва ми “bana lazım”, трябва ти “sana lazım”. Soruyu За какво ти трябва ile başlat. Belirli ad burada özne biçimindedir.',
      en:'За какво means “what for”. Трябва ми means “I need” and трябва ти means “you need”. Start with За какво ти трябва. Use the definite subject form of the noun.'},
    form:'subject', sample:'ключ',
    statement:n=>({bg:`Трябва ми ${n.subject}.`,tr:`${n.tr} bana lazım.`,en:`I need the ${n.en}.`}),
    question:n=>({bg:`За какво ти трябва ${n.subject}?`,tr:`${n.tr} sana ne için lazım?`,en:`What do you need the ${n.en} for?`}),
  },
  give:{
    id:'give', title:{tr:'Bana · ми', en:'To me · ми'},
    guidance:{tr:'Ми “bana”, даваш ми “bana veriyorsun” demek. Rica ederken Можеш ли да ми дадеш (“Bana verebilir misin?”) kalıbını kullan. Ми, bu kalıpta дадеш fiilinden hemen önce gelir.',
      en:'Ми means “to me” and даваш ми means “you are giving me”. Use Можеш ли да ми дадеш for a request. In this pattern, ми comes immediately before дадеш.'},
    form:'object', sample:'книга',
    eligible:n=>['поръчка','телефон','ключ','карта','торба','кутия','напитка','салфетка','код','вода','хляб','ябълка','кафе','книга','тетрадка','молив'].includes(n.base),
    statement:n=>({bg:`Даваш ми ${n.object}.`,tr:`Bana ${n.trObject} veriyorsun.`,en:`You are giving me the ${n.en}.`}),
    question:n=>({bg:`Можеш ли да ми дадеш ${n.object}?`,tr:`Bana ${n.trObject} verebilir misin?`,en:`Can you give me the ${n.en}?`}),
  },
  negative:{
    id:'negative', title:{tr:'Olumsuz cümle · не', en:'Negative statements · не'},
    guidance:{tr:'Виждам “görüyorum”, виждаш “görüyorsun”. Olumsuz cümlede не, fiilden önce gelir. Evet/hayır sorusunda ли, виждаш sözcüğünün arkasına gelir.',
      en:'Виждам means “I see” and виждаш means “you see”. Put не before the verb to make it negative. For a yes/no question, place ли after виждаш.'},
    form:'object', sample:'ключ',
    statement:n=>({bg:`Не виждам ${n.object}.`,tr:`${n.trObject} görmüyorum.`,en:`I do not see the ${n.en}.`}),
    question:n=>({bg:`Виждаш ли ${n.object}?`,tr:`${n.trObject} görüyor musun? (ли kullan.)`,en:`Do you see the ${n.en}? (Use ли.)`}),
  },
} satisfies Record<string, Pattern>;

export function courseWritingById(id: string) {
  const [, , patternId, nounId, kind] = id.split(':');
  if (kind !== 'statement' && kind !== 'question') return;
  const pattern = Object.values(patterns).find(item => item.id === patternId);
  const noun = nouns.find(item => item.base === nounId);
  if (pattern && noun) return exercise(pattern, noun, kind);
}

const firstDays: readonly (readonly Pattern[])[] = [
  [patterns.identify], [patterns.search, patterns.go], [patterns.where, patterns.search],
  [patterns.when, patterns.go], [patterns.how, patterns.where], [patterns.purpose, patterns.when],
  [patterns.give, patterns.search], [patterns.negative, patterns.where],
];
const laterDays: readonly (readonly Pattern[])[] = [
  [patterns.where, patterns.search], [patterns.when, patterns.give],
  [patterns.how, patterns.negative], [patterns.purpose, patterns.where],
  [patterns.give, patterns.how], [patterns.search, patterns.when],
  [patterns.go, patterns.negative],
];

export function writingCourse(day: number) {
  const patternGroup = firstDays[day - 1] ?? laterDays[(day - firstDays.length - 1) % laterDays.length];
  const known = new Set<string>();
  for (let d = day; d >= 1; d--) {
    for (const card of lesson(d).cards) known.add(card.bg);
  }
  const eligibleNouns = [...known].flatMap(word => {
    const noun = nouns.find(item => item.base === word);
    return noun ? [noun] : [];
  });
  const units = patternGroup.map((pattern, index) => {
    const sample = nouns.find(noun => noun.base === pattern.sample)!;
    const count = patternGroup.length === 1 ? 5 : index === 0 ? 3 : 2;
    const selected = eligibleNouns.filter(noun => noun !== sample && (pattern.eligible?.(noun) ?? true)).slice(0, count);
    return {
      id:pattern.id, title:pattern.title, guidance:pattern.guidance,
      vocabulary:selected.map(noun => ({
        base:noun.base, tr:noun.tr, en:noun.en, form:noun[pattern.form],
      })),
      examples:[pattern.statement(sample), pattern.question(sample)],
      statements:selected.map(noun => exercise(pattern, noun, 'statement')),
      questions:selected.map(noun => exercise(pattern, noun, 'question')),
    };
  });
  return units;
}
