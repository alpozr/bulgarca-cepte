type WritingKind = 'statement' | 'question';

export type WritingExercise = {
  id: string;
  kind: WritingKind;
  prompt: string;
  answer: string;
  alternatives: string[];
};

// A third column lists additional accepted Bulgarian answers, when provided.
function exercises(kind: WritingKind, rows: string): WritingExercise[] {
  return rows.trim().split('\n').map(row => {
    const [prompt, answer, ...alternatives] = row.split('|');
    return { id: 'writing:' + answer, kind, prompt, answer, alternatives };
  });
}

const courierStatements = exercises('statement', `
Siparişi taşıyorum.|Аз нося поръчката.|Нося поръчката.
Girişte bekliyorum.|Чакам на входа.|Аз чакам на входа.
Sipariş hazır.|Поръчката е готова.
Adresi arıyorum.|Търся адреса.|Аз търся адреса.
Kodu bilmiyorum.|Не знам кода.|Аз не знам кода.
Şimdi geliyorum.|Идвам сега.|Сега идвам.
Müşteri burada değil.|Клиентът не е тук.
Siparişi kontrol ediyorum.|Проверявам поръчката.|Аз проверявам поръчката.
Kapı kapalı.|Вратата е затворена.
Asansör çalışmıyor.|Асансьорът не работи.
Giriş solda.|Входът е отляво.|Входът е вляво.
Şu anda restoranın önündeyim.|Сега съм пред ресторанта.|В момента съм пред ресторанта.
Üçüncü kattayım.|На третия етаж съм.|Аз съм на третия етаж.
Siparişi müşteriye veriyorum.|Давам поръчката на клиента.|Аз давам поръчката на клиента.
On dakika gecikiyorum.|Закъснявам с десет минути.
Mesaj gönderiyorum.|Изпращам съобщение.|Аз изпращам съобщение.
Torbayı kapının önüne bırakıyorum.|Оставям торбата пред вратата.
Para üstüm yok.|Нямам ресто.|Аз нямам ресто.
Şimdi sola dönüyorum.|Сега завивам наляво.|Завивам наляво сега.
Müşteriye telefon ediyorum.|Звъня на клиента.|Аз звъня на клиента.
`);

const courierQuestions = exercises('question', `
Giriş nerede?|Къде е входът?
Sipariş hazır mı? (ли kullan.)|Готова ли е поръчката?|Поръчката готова ли е?
Adresiniz nedir? (Kibar hitap.)|Какъв е адресът ви?|Какъв е вашият адрес?
Kod sizde mi? (ли kullan.)|Имате ли кода?|Вие имате ли кода?
Hangi kattasınız? (Kibar hitap.)|На кой етаж сте?
Ne zaman geliyorsunuz? (Kibar hitap.)|Кога идвате?
Asansör çalışıyor mu? (ли kullan.)|Работи ли асансьорът?|Асансьорът работи ли?
Sipariş kimin için?|За кого е поръчката?
Bu sizin siparişiniz mi? (ли kullan.)|Това ли е вашата поръчка?|Това вашата поръчка ли е?
Ne kadar tutuyor?|Колко струва?
Kartla mı ödüyorsunuz? (ли kullan.)|С карта ли плащате?|Плащате ли с карта?
Siparişi nereye bırakayım?|Къде да оставя поръчката?
Daire numaranız kaç? (Kibar hitap.)|Кой е номерът на апартамента ви?|Какъв е номерът на апартамента ви?
Dışarıda mısınız? (ли kullan.)|Навън ли сте?
Kapıyı açabilir misiniz? (ли kullan.)|Можете ли да отворите вратата?
Telefon numaranız nedir? (Kibar hitap.)|Какъв е телефонният ви номер?
Müşteri burada mı? (ли kullan.)|Тук ли е клиентът?|Клиентът тук ли е?
Kaç sipariş var?|Колко поръчки има?
Bu doğru bina mı? (ли kullan.)|Това ли е правилната сграда?|Това правилната сграда ли е?
Beni duyuyor musunuz? (ли kullan.)|Чувате ли ме?
`);

const generalStatements = exercises('statement', `
Bulgarca öğreniyorum.|Уча български.|Аз уча български.
Su içiyorum.|Пия вода.|Аз пия вода.
O (kadın) kitap okuyor.|Тя чете книга.
Arabam yok.|Нямам кола.|Аз нямам кола.
Kahve istiyorum.|Искам кафе.|Аз искам кафе.
Biz evdeyiz.|Ние сме вкъщи.|Вкъщи сме.
Erkek kardeşim okulda.|Брат ми е на училище.|Брат ми е в училище.
Süt içmiyorum.|Не пия мляко.|Аз не пия мляко.
Onlar parkta oynuyor.|Те играят в парка.|Играят в парка.
Çay sıcak.|Чаят е горещ.
Her gün çalışıyorum.|Работя всеки ден.|Всеки ден работя.
Pencere açık.|Прозорецът е отворен.
O (erkek) yüzmeyi seviyor.|Той обича да плува.
Yarın seyahat ediyoruz.|Утре пътуваме.|Пътуваме утре.
Ekmek alıyorum.|Купувам хляб.|Аз купувам хляб.
Bugün hava soğuk.|Днес е студено.|Днес времето е студено.
Masada iki elma var.|На масата има две ябълки.|Има две ябълки на масата.
Annem yemek pişiriyor.|Майка ми готви.
Sabah erken kalkıyorum.|Ставам рано сутрин.|Сутрин ставам рано.
Kız kardeşim müzik dinliyor.|Сестра ми слуша музика.
`);

const generalQuestions = exercises('question', `
Nerede yaşıyorsun? (Samimi hitap.)|Къде живееш?|Ти къде живееш?
Su ister misin? (ли kullan.)|Искаш ли вода?|Ти искаш ли вода?
Ne okuyorsun? (Samimi hitap.)|Какво четеш?|Ти какво четеш?
Bugün çalışıyor musun? (ли kullan.)|Работиш ли днес?|Днес работиш ли?
Pencereyi kim açıyor?|Кой отваря прозореца?
Bulgarca konuşuyor musunuz? (ли kullan, kibar hitap.)|Говорите ли български?|Вие говорите ли български?
Şimdi saat kaç?|Колко е часът сега?|Сега колко е часът?
Kahve içer misin? (ли kullan.)|Пиеш ли кафе?
Okul nerede?|Къде е училището?
Yarın seyahat ediyor musun? (ли kullan.)|Пътуваш ли утре?|Утре пътуваш ли?
Yemek hazırlamaya ne zaman başlıyorsun? (Samimi hitap.)|Кога започваш да готвиш?
O (kadın) evde mi? (ли kullan.)|Тя вкъщи ли е?|Вкъщи ли е тя?
Kaç elma var?|Колко ябълки има?
Annen yemek pişiriyor mu? (ли kullan.)|Майка ти готви ли?|Готви ли майка ти?
İşe nasıl gidiyorsun? (Samimi hitap.)|Как ходиш на работа?|Как отиваш на работа?
Süt var mı? (ли kullan.)|Има ли мляко?
Bugün ne yapıyorsun? (Samimi hitap.)|Какво правиш днес?|Днес какво правиш?
Kız kardeşin müzik dinliyor mu? (ли kullan.)|Сестра ти слуша ли музика?|Слуша ли сестра ти музика?
En çok hangi rengi seviyorsun? (Samimi hitap.)|Кой цвят обичаш най-много?|Кой е любимият ти цвят?
Üşüyor musun? (ли kullan.)|Студено ли ти е?
`);

const writingBank = [...courierStatements, ...courierQuestions, ...generalStatements, ...generalQuestions];
export function writingById(id: string) {
  return writingBank.find(exercise => exercise.id === id);
}

export function dailyWriting(day: number) {
  const courier = day <= 14;
  const phaseDay = courier ? day - 1 : day - 15;
  return (courier ? [courierStatements, courierQuestions] : [generalStatements, generalQuestions])
    .flatMap(bank => Array.from({ length: 5 }, (_, slot) => bank[(phaseDay * 3 + slot) % bank.length]));
}
