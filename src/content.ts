export type Entry = { bg: string; tr: string; en: string; id: string };
export function entries(text: string): Entry[] {
  return text.trim().split('\n').flatMap(line => line.split('|')).map(pair => {
    const [bg, tr, en] = pair.split('=');
    return { bg, tr, en, id: bg + '=' + tr };
  });
}

// Present tense, first person singular. Bulgarian has no productive infinitive.
export const verbs = entries(`
съм=olmak=to be|имам=sahip olmak=to have|нося=taşımak=to carry|вземам=almak=to take|давам=vermek=to give
отивам=gitmek=to go|идвам=gelmek=to come|чакам=beklemek=to wait|търся=aramak=to look for|намирам=bulmak=to find
звъня=telefon etmek=to call|питам=sormak=to ask|казвам=söylemek=to say|искам=istemek=to want|разбирам=anlamak=to understand
влизам=içeri girmek=to enter|излизам=dışarı çıkmak=to go out|качвам се=yukarı çıkmak=to go up|слизам=aşağı inmek=to go down|завивам=dönmek=to turn
пристигам=varmak=to arrive|тръгвам=yola çıkmak=to set off|спирам=durmak=to stop|продължавам=devam etmek=to continue|минавам=geçmek=to pass
плащам=ödemek=to pay|струвам=değerinde olmak=to cost|броя=saymak=to count|връщам=geri vermek=to give back|проверявам=kontrol etmek=to check
поръчвам=sipariş vermek=to order|приготвям=hazırlamak=to prepare|опаковам=paketlemek=to pack|доставям=teslim etmek=to deliver|оставям=bırakmak=to leave behind
отварям=açmak=to open|затварям=kapatmak=to close|натискам=basmak=to press|вдигам=kaldırmak=to lift|свалям=indirmek=to take down
помагам=yardım etmek=to help|извинявам се=özür dilemek=to apologize|благодаря=teşekkür etmek=to thank|повтарям=tekrarlamak=to repeat|слушам=dinlemek=to listen
виждам=görmek=to see|чувам=duymak=to hear|гледам=bakmak=to look|показвам=göstermek=to show|снимам=fotoğraf çekmek=to take a photo
пиша=yazmak=to write|чета=okumak=to read|изпращам=göndermek=to send|получавам=teslim almak=to receive|отговарям=cevap vermek=to answer
закъснявам=gecikmek=to be late|бързам=acele etmek=to hurry|започвам=başlamak=to start|свършвам=bitirmek=to finish|забравям=unutmak=to forget
помня=hatırlamak=to remember|знам=bilmek=to know|мисля=düşünmek=to think|вярвам=inanmak=to believe|решавам=karar vermek=to decide
мога=yapabilmek=to be able to|карам=araç sürmek=to drive|ходя=yürüyerek gitmek=to go on foot|обръщам се=arkaya dönmek=to turn around|следвам=takip etmek=to follow
живея=yaşamak=to live|работя=çalışmak=to work|уча=öğrenmek=to learn|говоря=konuşmak=to speak|пътувам=seyahat etmek=to travel
ям=yemek yemek=to eat|пия=içmek=to drink|готвя=yemek pişirmek=to cook|купувам=satın almak=to buy|продавам=satmak=to sell
ставам=ayağa kalkmak=to get up|лягам=yatmak=to lie down|спя=uyumak=to sleep|мия=yıkamak=to wash|обличам се=giyinmek=to get dressed
обичам=sevmek=to love|харесвам=beğenmek=to like|предпочитам=tercih etmek=to prefer|избирам=seçmek=to choose|пробвам=denemek=to try
играя=oynamak=to play|пея=şarkı söylemek=to sing|танцувам=dans etmek=to dance|рисувам=resim çizmek=to draw|плувам=yüzmek=to swim
тичам=koşmak=to run|сядам=oturmak=to sit down|лежа=uzanmış olmak=to be lying down|стоя=ayakta durmak=to stand|държа=tutmak=to hold
режа=kesmek=to cut|беля=soymak=to peel|варя=kaynatmak=to boil|пека=fırında pişirmek=to bake|пържа=kızartmak=to fry
мия се=yıkanmak=to wash oneself|чистя=temizlemek=to clean|пера=çamaşır yıkamak=to do laundry|мета=süpürmek=to sweep|събирам=toplamak=to gather
срещам=karşılaşmak=to meet|познавам=tanımak=to know someone|каня=davet etmek=to invite|посещавам=ziyaret etmek=to visit|празнувам=kutlamak=to celebrate
отпочивам=dinlenmek=to rest|усмихвам се=gülümsemek=to smile|смея се=gülmek=to laugh|плача=ağlamak=to cry|страхувам се=korkmak=to be afraid
`);
export const words = entries(`
поръчка=sipariş=order|куриер=kurye=courier|ресторант=restoran=restaurant|клиент=müşteri=customer|доставка=teslimat=delivery
адрес=adres=address|улица=sokak=street|номер=numara=number|град=şehir=city|квартал=mahalle=neighborhood
телефон=telefon=phone|име=ad=name|вход=giriş=entrance|етаж=kat=floor|апартамент=daire=apartment
асансьор=asansör=elevator|стълби=merdiven=stairs|звънец=zil=doorbell|врата=kapı=door|ключ=anahtar=key
наляво=sola=to the left|надясно=sağa=to the right|направо=düz=straight ahead|близо=yakın=near|далеч=uzak=far
цена=fiyat=price|сметка=hesap=bill|карта=kart=card|ресто=para üstü=change (money)|каса=kasa=cash register
торба=torba=bag|кутия=kutu=box|напитка=içecek=drink|храна=yemek=food|салфетка=peçete=napkin
страна=taraf=side|изход=çıkış=exit|коридор=koridor=hallway|паркинг=otopark=parking lot|кръстовище=kavşak=intersection
моля=lütfen=please|благодаря=teşekkürler=thank you|извинете=affedersiniz=excuse me|здравейте=merhaba=hello|довиждане=hoşça kalın=goodbye
сега=şimdi=now|скоро=yakında=soon|тук=burada=here|там=orada=there|отсреща=karşıda=across the way
съобщение=mesaj=message|обаждане=telefon araması=phone call|минута=dakika=minute|час=saat=hour|код=kod=code
проблем=sorun=problem|закъснение=gecikme=delay|промяна=değişiklik=change|дъжд=yağmur=rain|трафик=trafik=traffic
офис=ofis=office|магазин=mağaza=shop|площад=meydan=square|сграда=bina=building|блок=apartman bloğu=apartment block
колело=bisiklet=bicycle|кола=araba=car|автобус=otobüs=bus|спирка=durak=bus stop|светофар=trafik ışığı=traffic light
аз=ben=I|ти=sen=you (singular)|той=o (eril)=he|тя=o (dişil)=she|ние=biz=we
вие=siz=you (plural or formal)|те=onlar=they|то=o (yansız)=it (neuter)|човек=insan=person|приятел=arkadaş=friend
вода=su=water|хляб=ekmek=bread|сирене=peynir=cheese|ябълка=elma=apple|кафе=kahve=coffee
чай=çay=tea|мляко=süt=milk|захар=şeker=sugar|сол=tuz=salt|яйце=yumurta=egg
дом=ev=home|стая=oda=room|маса=masa=table|стол=sandalye=chair|легло=yatak=bed
прозорец=pencere=window|кухня=mutfak=kitchen|баня=banyo=bathroom|под=zemin=floor (surface)|таван=tavan=ceiling
баща=baba=father|майка=anne=mother|брат=erkek kardeş=brother|сестра=kız kardeş=sister|дете=çocuk=child
училище=okul=school|учител=öğretmen=teacher|книга=kitap=book|тетрадка=defter=notebook|молив=kurşun kalem=pencil
парк=park=park|дърво=ağaç=tree|цвете=çiçek=flower|река=nehir=river|планина=dağ=mountain
слънце=güneş=sun|облак=bulut=cloud|сняг=kar=snow|вятър=rüzgâr=wind|небе=gökyüzü=sky
сутрин=sabah=morning|обед=öğle=noon|вечер=akşam=evening|нощ=gece=night|ден=gün=day
седмица=hafta=week|месец=ay=month|година=yıl=year|днес=bugün=today|утре=yarın=tomorrow
вчера=dün=yesterday|често=sık sık=often|рядко=nadiren=rarely|винаги=her zaman=always|никога=asla=never
червен=kırmızı=red|син=mavi=blue|зелен=yeşil=green|жълт=sarı=yellow|бял=beyaz=white
черен=siyah=black|голям=büyük=big|малък=küçük=small|топъл=ılık=warm|студен=soğuk=cold
`);

const letters: Record<string, string> = {
  а:'a', б:'b', в:'v', г:'g', д:'d', е:'e', ж:'j', з:'z', и:'i', й:'y',
  к:'k', л:'l', м:'m', н:'n', о:'o', п:'p', р:'r', с:'s', т:'t', у:'u',
  ф:'f', х:'h', ц:'ts', ч:'ç', ш:'ş', щ:'şt', ъ:'ı', ь:'y', ю:'yu', я:'ya',
};
export const alphabet = Object.entries(letters);
const englishLetters: Record<string, string> = { ж:'zh', х:'kh', ч:'ch', ш:'sh', щ:'sht', ъ:'uh' };
export function reading(bg: string, language: 'tr' | 'en' = 'tr') {
  return [...bg.toLowerCase()].map(letter =>
    (language === 'en' ? englishLetters[letter] : undefined) ?? letters[letter] ?? letter,
  ).join('');
}

type Grammar = { title: string; titleEn: string; tr: string; explanationEn: string; en: string; example: string; meaning: string; meaningEn?: string };
export const grammar: Grammar[] = [
  { title:'Özne · fiil · nesne', titleEn:'Subject · verb · object', explanationEn:'The basic order is subject, verb, object. You can leave out the subject when it is clear from context.', tr:'Temel sıra özne, fiil, nesnedir. Özne bağlamdan belliyse atlanabilir.', en:'I carry the order.', example:'Аз нося поръчката.', meaning:'Siparişi taşıyorum.' },
  { title:'Olumsuz cümle', titleEn:'Negative sentences', explanationEn:'Place не before the conjugated verb. Bulgarian does not need the English auxiliary do or does.', tr:'не, çekimli fiilin önüne gelir. İngilizcedeki do/does yardımcı fiili gerekmez.', en:'I do not understand.', example:'Не разбирам.', meaning:'Anlamıyorum.' },
  { title:'ли ile evet/hayır sorusu', titleEn:'Yes/no questions with ли', explanationEn:'If you are asking about the verb, place ли right after it. The subject is often omitted.', tr:'Fiili soruyorsan ли, fiilin hemen arkasına gelir. Özne çoğu zaman söylenmez.', en:'Do you have the code?', example:'Имате ли кода?', meaning:'Kod sizde mi?' },
  { title:'Soru sözcükleri', titleEn:'Question words', explanationEn:'къде = where, кога = when, как = how, кой = who, какво = what, колко = how many or how much. This example does not use ли.', tr:'къде = nerede, кога = ne zaman, как = nasıl, кой = kim, какво = ne, колко = kaç. Bu örnekte ли kullanılmaz.', en:'Where is the entrance?', example:'Къде е входът?', meaning:'Giriş nerede?' },
  { title:'Belirli tanımlık', titleEn:'The definite article', explanationEn:'Like English the, the definite article identifies a specific thing. In Bulgarian it is attached to the end of the noun. поръчка → поръчката.', tr:'İngilizcedeki the gibi belirli bir şeyi gösterir. Bulgarcada adın sonuna eklenir. поръчка → поръчката.', en:'The order is here.', example:'Поръчката е тук.', meaning:'Sipariş burada.' },
  { title:'Sayılar', titleEn:'Numbers', explanationEn:'0 нула, 1 едно, 2 две, 3 три, 4 четири, 5 пет, 6 шест, 7 седем, 8 осем, 9 девет, 10 десет. When used with a noun, one and two can change form based on its gender.', tr:'0 нула, 1 едно, 2 две, 3 три, 4 четири, 5 пет, 6 шест, 7 седем, 8 осем, 9 девет, 10 десет. Sıfat gibi kullanıldığında bir ve ikinin biçimi cinsiyete göre değişebilir.', en:'Two addresses.', example:'Два адреса.', meaning:'İki adres.' },
  { title:'Sıra sayıları', titleEn:'Ordinal numbers', explanationEn:'The first five masculine ordinals are първи, втори, трети, четвърти, пети. The endings change with feminine and neuter nouns.', tr:'İlk beş eril sıra sayısı първи, втори, трети, четвърти, пети. Dişil ve yansız adlarda biçim uyum gösterir.', en:'The third floor.', example:'Третият етаж.', meaning:'Üçüncü kat.' },
  { title:'İstek bildirme', titleEn:'Expressing wants', explanationEn:'Use искам + a noun to say you want something. For an action, use искам + да + a conjugated verb.', tr:'искам + ad bir şey istemek için kullanılır. Bir eylem istendiğinde искам + да + çekimli fiil kullanılabilir.', en:'I want to drink water.', example:'Искам да пия вода.', meaning:'Su içmek istiyorum.' },
  { title:'Kişiye göre fiil', titleEn:'Verb forms by person', explanationEn:'нося means I carry, носиш means you carry, and носи means he or she carries. The verb ending helps you recognize the subject when it is omitted.', tr:'нося (taşırım), носиш (taşırsın), носи (taşır). Bu değişiklik sayesinde özne belirtilmeden de anlaşılabilir.', en:'I carry · you carry · she carries.', example:'Тя носи храна.', meaningEn:'She is carrying food.', meaning:'O yemek taşıyor.' },
  { title:'Yer edatları', titleEn:'Prepositions of place', explanationEn:'в = in, на = on or at, до = next to. You can use these prepositions to say where something or someone is.', tr:'в = içinde, на = üzerinde veya bir adreste, до = yanında. Önce konumu, sonra yeri ifade edebilirsin.', en:'I am at the entrance.', example:'Аз съм на входа.', meaning:'Girişteyim.' },
  { title:'Kibar hitap', titleEn:'Polite address', explanationEn:'Use вие and a plural verb when politely addressing one person. In English, both formal and informal address use you.', tr:'Tek kişiye kibarca hitap ederken, İngilizcedeki you karşılığında вие ve çoğul fiil kullanılır.', en:'Are you the customer?', example:'Вие ли сте клиентът?', meaning:'Müşteri siz misiniz?' },
  { title:'Sahiplik', titleEn:'Possession', explanationEn:'имам means I have, имаш means you have, and има means he or she has. Use forms such as нямам to say someone does not have something.', tr:'имам = sahibim, имаш = sahipsin, има = sahip. Olumsuz sahiplikte нямам gibi biçimler kullanılır.', en:'I do not have a car.', example:'Нямам кола.', meaning:'Arabam yok.' },
];

export const dialogues = [
  { title:'Restoranda', prompt:'Görevli: С какво мога да помогна? (Nasıl yardımcı olabilirim?) Siparişi almaya geldiğini söyle.', promptEn:'Staff: С какво мога да помогна? (How can I help?) Say that you are here to pick up the order.',
    correct:'Тук съм за поръчката.', options:['Тук съм за поръчката.','Искам сметката.','Къде е входът?'], reply:'Да, поръчката е готова. (Evet, sipariş hazır.)', replyEn:'Да, поръчката е готова. (Yes, the order is ready.)' },
  { title:'Müşteriyi arama', prompt:'Müşteri: Ало? (Alo?) Kurye olduğunu ve girişte beklediğini söyle.', promptEn:'Customer: Ало? (Hello?) Say that you are the courier and are waiting at the entrance.',
    correct:'Аз съм куриерът. Чакам на входа.', options:['Закъснявам.','Аз съм куриерът. Чакам на входа.','Искам да платя.'], reply:'Слизам сега. (Şimdi aşağı iniyorum.)', replyEn:'Слизам сега. (I am coming downstairs now.)' },
  { title:'Adres bulma', prompt:'Haritadaki adrese vardın ama giriş görünmüyor. Girişin nerede olduğunu sor.', promptEn:'You have arrived at the address, but cannot see the entrance. Ask where the entrance is.',
    correct:'Къде е входът?', options:['Колко струва?','Кога идвате?','Къде е входът?'], reply:'Входът е отляво. (Giriş solda.)', replyEn:'Входът е отляво. (The entrance is on the left.)' },
  { title:'Teslimat', prompt:'Kapıyı müşteri açtı. Kibarca siparişini uzat.', promptEn:'The customer opens the door. Politely hand them their order.',
    correct:'Заповядайте, това е вашата поръчка.', options:['Заповядайте, това е вашата поръчка.','Поръчката не е готова.','Нямам поръчка.'], reply:'Благодаря! (Teşekkürler!)', replyEn:'Благодаря! (Thank you!)' },
];

const deliveryTopics = [
  { tr:'İlk teslimat', en:'First delivery' },
  { tr:'Adres arama', en:'Finding an address' },
  { tr:'Müşteriyi arama', en:'Calling the customer' },
  { tr:'Binaya giriş', en:'Entering a building' },
  { tr:'Yol tarifi', en:'Giving directions' },
  { tr:'Ödeme', en:'Payment' },
  { tr:'Restorandan teslim alma', en:'Restaurant pickup' },
  { tr:'Kapıya ulaşma', en:'Finding the door' },
  { tr:'Kibar konuşma', en:'Speaking politely' },
  { tr:'Teslimat noktası', en:'Drop-off point' },
  { tr:'Telefon görüşmesi', en:'Phone conversation' },
  { tr:'Gecikme', en:'Being late' },
  { tr:'Şehirde yön bulma', en:'Getting around town' },
  { tr:'Teslimat rotası', en:'Delivery route' },
];
const a1Topics = [
  { tr:'Kendini tanıtma', en:'Introducing yourself' },
  { tr:'Kişi zamirleri', en:'Personal pronouns' },
  { tr:'Yiyecekler', en:'Food' },
  { tr:'İçecekler', en:'Drinks' },
  { tr:'Ev', en:'Home' },
  { tr:'Ev işleri', en:'Housework' },
  { tr:'Aile', en:'Family' },
  { tr:'Okul', en:'School' },
  { tr:'Doğa', en:'Nature' },
  { tr:'Hava durumu', en:'Weather' },
  { tr:'Günün bölümleri', en:'Times of day' },
  { tr:'Takvim', en:'Calendar' },
  { tr:'Zaman zarfları', en:'Adverbs of time' },
  { tr:'Renkler', en:'Colors' },
  { tr:'Sıfatlar', en:'Adjectives' },
];
export function lesson(day: number) {
  const index = day - 1;
  const topic = day <= 14 ? deliveryTopics[index] : a1Topics[(day - 15) % a1Topics.length];
  const rule = grammar[index % grammar.length];
  const phaseIndex = day <= 14 ? index : index - 14;
  const cards = [verbs, words].flatMap(list => {
    const pool = day <= 14 ? list.slice(0, 70) : list.slice(70);
    return Array.from({ length: 5 }, (_, slot) => pool[(phaseIndex * 5 + slot) % pool.length]);
  });
  return { topic:topic.tr, topicEn:topic.en, rule, cards };
}
