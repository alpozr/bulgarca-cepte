export type Entry = { bg: string; tr: string; id: string };
export function entries(text: string): Entry[] {
  return text.trim().split('\n').flatMap(line => line.split('|')).map(pair => {
    const [bg, tr] = pair.split('=');
    return { bg, tr, id: pair };
  });
}

// Present tense, first person singular. Bulgarian has no productive infinitive.
export const verbs = entries(`
съм=olmak|имам=sahip olmak|нося=taşımak|вземам=almak|давам=vermek
отивам=gitmek|идвам=gelmek|чакам=beklemek|търся=aramak|намирам=bulmak
звъня=telefon etmek|питам=sormak|казвам=söylemek|искам=istemek|разбирам=anlamak
влизам=içeri girmek|излизам=dışarı çıkmak|качвам се=yukarı çıkmak|слизам=aşağı inmek|завивам=dönmek
пристигам=varmak|тръгвам=yola çıkmak|спирам=durmak|продължавам=devam etmek|минавам=geçmek
плащам=ödemek|струвам=değerinde olmak|броя=saymak|връщам=geri vermek|проверявам=kontrol etmek
поръчвам=sipariş vermek|приготвям=hazırlamak|опаковам=paketlemek|доставям=teslim etmek|оставям=bırakmak
отварям=açmak|затварям=kapatmak|натискам=basmak|вдигам=kaldırmak|свалям=indirmek
помагам=yardım etmek|извинявам се=özür dilemek|благодаря=teşekkür etmek|повтарям=tekrarlamak|слушам=dinlemek
виждам=görmek|чувам=duymak|гледам=bakmak|показвам=göstermek|снимам=fotoğraf çekmek
пиша=yazmak|чета=okumak|изпращам=göndermek|получавам=teslim almak|отговарям=cevap vermek
закъснявам=gecikmek|бързам=acele etmek|започвам=başlamak|свършвам=bitirmek|забравям=unutmak
помня=hatırlamak|знам=bilmek|мисля=düşünmek|вярвам=inanmak|решавам=karar vermek
мога=yapabilmek|карам=araç sürmek|ходя=yürüyerek gitmek|обръщам се=arkaya dönmek|следвам=takip etmek
живея=yaşamak|работя=çalışmak|уча=öğrenmek|говоря=konuşmak|пътувам=seyahat etmek
ям=yemek yemek|пия=içmek|готвя=yemek pişirmek|купувам=satın almak|продавам=satmak
ставам=ayağa kalkmak|лягам=yatmak|спя=uyumak|мия=yıkamak|обличам се=giyinmek
обичам=sevmek|харесвам=beğenmek|предпочитам=tercih etmek|избирам=seçmek|пробвам=denemek
играя=oynamak|пея=şarkı söylemek|танцувам=dans etmek|рисувам=resim çizmek|плувам=yüzmek
тичам=koşmak|сядам=oturmak|лежа=uzanmış olmak|стоя=ayakta durmak|държа=tutmak
режа=kesmek|беля=soymak|варя=kaynatmak|пека=fırında pişirmek|пържа=kızartmak
мия се=yıkanmak|чистя=temizlemek|пера=çamaşır yıkamak|мета=süpürmek|събирам=toplamak
срещам=karşılaşmak|познавам=tanımak|каня=davet etmek|посещавам=ziyaret etmek|празнувам=kutlamak
отпочивам=dinlenmek|усмихвам се=gülümsemek|смея се=gülmek|плача=ağlamak|страхувам се=korkmak
`);
export const words = entries(`
поръчка=sipariş|куриер=kurye|ресторант=restoran|клиент=müşteri|доставка=teslimat
адрес=adres|улица=sokak|номер=numara|град=şehir|квартал=mahalle
телефон=telefon|име=ad|вход=giriş|етаж=kat|апартамент=daire
асансьор=asansör|стълби=merdiven|звънец=zil|врата=kapı|ключ=anahtar
наляво=sola|надясно=sağa|направо=düz|близо=yakın|далеч=uzak
цена=fiyat|сметка=hesap|карта=kart|ресто=para üstü|каса=kasa
торба=torba|кутия=kutu|напитка=içecek|храна=yemek|салфетка=peçete
страна=taraf|изход=çıkış|коридор=koridor|паркинг=otopark|кръстовище=kavşak
моля=lütfen|благодаря=teşekkürler|извинете=affedersiniz|здравейте=merhaba|довиждане=hoşça kalın
сега=şimdi|скоро=yakında|тук=burada|там=orada|отсреща=karşıda
съобщение=mesaj|обаждане=telefon araması|минута=dakika|час=saat|код=kod
проблем=sorun|закъснение=gecikme|промяна=değişiklik|дъжд=yağmur|трафик=trafik
офис=ofis|магазин=mağaza|площад=meydan|сграда=bina|блок=apartman bloğu
колело=bisiklet|кола=araba|автобус=otobüs|спирка=durak|светофар=trafik ışığı
аз=ben|ти=sen|той=o (eril)|тя=o (dişil)|ние=biz
вие=siz|те=onlar|то=o (yansız)|човек=insan|приятел=arkadaş
вода=su|хляб=ekmek|сирене=peynir|ябълка=elma|кафе=kahve
чай=çay|мляко=süt|захар=şeker|сол=tuz|яйце=yumurta
дом=ev|стая=oda|маса=masa|стол=sandalye|легло=yatak
прозорец=pencere|кухня=mutfak|баня=banyo|под=zemin|таван=tavan
баща=baba|майка=anne|брат=erkek kardeş|сестра=kız kardeş|дете=çocuk
училище=okul|учител=öğretmen|книга=kitap|тетрадка=defter|молив=kurşun kalem
парк=park|дърво=ağaç|цвете=çiçek|река=nehir|планина=dağ
слънце=güneş|облак=bulut|сняг=kar|вятър=rüzgâr|небе=gökyüzü
сутрин=sabah|обед=öğle|вечер=akşam|нощ=gece|ден=gün
седмица=hafta|месец=ay|година=yıl|днес=bugün|утре=yarın
вчера=dün|често=sık sık|рядко=nadiren|винаги=her zaman|никога=asla
червен=kırmızı|син=mavi|зелен=yeşil|жълт=sarı|бял=beyaz
черен=siyah|голям=büyük|малък=küçük|топъл=ılık|студен=soğuk
`);

const letters: Record<string, string> = {
  а:'a', б:'b', в:'v', г:'g', д:'d', е:'e', ж:'j', з:'z', и:'i', й:'y',
  к:'k', л:'l', м:'m', н:'n', о:'o', п:'p', р:'r', с:'s', т:'t', у:'u',
  ф:'f', х:'h', ц:'ts', ч:'ç', ш:'ş', щ:'şt', ъ:'ı', ь:'y', ю:'yu', я:'ya',
};
export const alphabet = Object.entries(letters);
export function reading(bg: string) {
  return [...bg.toLowerCase()].map(letter => letters[letter] ?? letter).join('');
}

type Grammar = { title: string; tr: string; en: string; example: string; meaning: string };
export const grammar: Grammar[] = [
  { title:'Özne · fiil · nesne', tr:'Temel sıra özne, fiil, nesnedir. Özne bağlamdan belliyse atlanabilir.', en:'I carry the order.', example:'Аз нося поръчката.', meaning:'Siparişi taşıyorum.' },
  { title:'Olumsuz cümle', tr:'не, çekimli fiilin önüne gelir. İngilizcedeki do/does yardımcı fiili gerekmez.', en:'I do not understand.', example:'Не разбирам.', meaning:'Anlamıyorum.' },
  { title:'ли ile evet/hayır sorusu', tr:'Fiili soruyorsan ли, fiilin hemen arkasına gelir. Özne çoğu zaman söylenmez.', en:'Do you have the code?', example:'Имате ли кода?', meaning:'Kod sizde mi?' },
  { title:'Soru sözcükleri', tr:'къде = nerede, кога = ne zaman, как = nasıl, кой = kim, какво = ne, колко = kaç. Bu örnekte ли kullanılmaz.', en:'Where is the entrance?', example:'Къде е входът?', meaning:'Giriş nerede?' },
  { title:'Belirli tanımlık', tr:'İngilizcedeki the gibi belirli bir şeyi gösterir. Bulgarcada adın sonuna eklenir. поръчка → поръчката.', en:'The order is here.', example:'Поръчката е тук.', meaning:'Sipariş burada.' },
  { title:'Sayılar', tr:'0 нула, 1 едно, 2 две, 3 три, 4 четири, 5 пет, 6 шест, 7 седем, 8 осем, 9 девет, 10 десет. Sıfat gibi kullanıldığında bir ve ikinin biçimi cinsiyete göre değişebilir.', en:'Two addresses.', example:'Два адреса.', meaning:'İki adres.' },
  { title:'Sıra sayıları', tr:'İlk beş eril sıra sayısı първи, втори, трети, четвърти, пети. Dişil ve yansız adlarda biçim uyum gösterir.', en:'The third floor.', example:'Третият етаж.', meaning:'Üçüncü kat.' },
  { title:'İstek bildirme', tr:'искам + ad bir şey istemek için kullanılır. Bir eylem istendiğinde искам + да + çekimli fiil kullanılabilir.', en:'I want to drink water.', example:'Искам да пия вода.', meaning:'Su içmek istiyorum.' },
  { title:'Kişiye göre fiil', tr:'нося (taşırım), носиш (taşırsın), носи (taşır). Bu değişiklik sayesinde özne belirtilmeden de anlaşılabilir.', en:'I carry · you carry · she carries.', example:'Тя носи храна.', meaning:'O yemek taşıyor.' },
  { title:'Yer edatları', tr:'в = içinde, на = üzerinde veya bir adreste, до = yanında. Önce konumu, sonra yeri ifade edebilirsin.', en:'I am at the entrance.', example:'Аз съм на входа.', meaning:'Girişteyim.' },
  { title:'Kibar hitap', tr:'Tek kişiye kibarca hitap ederken, İngilizcedeki you karşılığında вие ve çoğul fiil kullanılır.', en:'Are you the customer?', example:'Вие ли сте клиентът?', meaning:'Müşteri siz misiniz?' },
  { title:'Sahiplik', tr:'имам = sahibim, имаш = sahipsin, има = sahip. Olumsuz sahiplikte нямам gibi biçimler kullanılır.', en:'I do not have a car.', example:'Нямам кола.', meaning:'Arabam yok.' },
];

export const dialogues = [
  { title:'Restoranda', prompt:'Görevli: С какво мога да помогна? (Nasıl yardımcı olabilirim?) Siparişi almaya geldiğini söyle.',
    correct:'Тук съм за поръчката.', options:['Тук съм за поръчката.','Искам сметката.','Къде е входът?'], reply:'Да, поръчката е готова. (Evet, sipariş hazır.)' },
  { title:'Müşteriyi arama', prompt:'Müşteri: Ало? (Alo?) Kurye olduğunu ve girişte beklediğini söyle.',
    correct:'Аз съм куриерът. Чакам на входа.', options:['Закъснявам.','Аз съм куриерът. Чакам на входа.','Искам да платя.'], reply:'Слизам сега. (Şimdi aşağı iniyorum.)' },
  { title:'Adres bulma', prompt:'Haritadaki adrese vardın ama giriş görünmüyor. Girişin nerede olduğunu sor.',
    correct:'Къде е входът?', options:['Колко струва?','Кога идвате?','Къде е входът?'], reply:'Входът е отляво. (Giriş solda.)' },
  { title:'Teslimat', prompt:'Kapıyı müşteri açtı. Kibarca siparişini uzat.',
    correct:'Заповядайте, това е вашата поръчка.', options:['Заповядайте, това е вашата поръчка.','Поръчката не е готова.','Нямам поръчка.'], reply:'Благодаря! (Teşekkürler!)' },
];

const deliveryTopics = ['İlk teslimat','Adres arama','Müşteriyi arama','Binaya giriş','Yol tarifi','Ödeme','Restorandan teslim alma','Kapıya ulaşma','Kibar konuşma','Teslimat noktası','Telefon görüşmesi','Gecikme','Şehirde yön bulma','Teslimat rotası'];
const a1Topics = ['Kendini tanıtma','Kişi zamirleri','Yiyecekler','İçecekler','Ev','Ev işleri','Aile','Okul','Doğa','Hava durumu','Günün bölümleri','Takvim','Zaman zarfları','Renkler','Sıfatlar'];
export function lesson(day: number) {
  const index = day - 1;
  const topic = day <= 14 ? deliveryTopics[index] : a1Topics[(day - 15) % a1Topics.length];
  const rule = grammar[index % grammar.length];
  const phaseIndex = day <= 14 ? index : index - 14;
  const cards = [verbs, words].flatMap(list => {
    const pool = day <= 14 ? list.slice(0, 70) : list.slice(70);
    return Array.from({ length: 5 }, (_, slot) => pool[(phaseIndex * 5 + slot) % pool.length]);
  });
  return { topic, rule, cards };
}
