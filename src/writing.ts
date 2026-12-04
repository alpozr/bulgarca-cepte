type WritingKind = 'statement' | 'question';

export type WritingExercise = {
  id: string;
  kind: WritingKind;
  prompt: string;
  promptEn: string;
  answer: string;
  alternatives: string[];
};

// Rows contain Turkish and English prompts, the target answer, and any accepted alternatives.
function exercises(kind: WritingKind, rows: string): WritingExercise[] {
  return rows.trim().split('\n').map(row => {
    const [prompt, promptEn, answer, ...alternatives] = row.split('|');
    return { id: 'writing:' + answer, kind, prompt, promptEn, answer, alternatives };
  });
}

const courierStatements = exercises('statement', `
Siparişi taşıyorum.|I am carrying the order.|Аз нося поръчката.|Нося поръчката.
Girişte bekliyorum.|I am waiting at the entrance.|Чакам на входа.|Аз чакам на входа.
Sipariş hazır.|The order is ready.|Поръчката е готова.
Adresi arıyorum.|I am looking for the address.|Търся адреса.|Аз търся адреса.
Kodu bilmiyorum.|I do not know the code.|Не знам кода.|Аз не знам кода.
Şimdi geliyorum.|I am coming now.|Идвам сега.|Сега идвам.
Müşteri burada değil.|The customer is not here.|Клиентът не е тук.
Siparişi kontrol ediyorum.|I am checking the order.|Проверявам поръчката.|Аз проверявам поръчката.
Kapı kapalı.|The door is closed.|Вратата е затворена.
Asansör çalışmıyor.|The elevator is not working.|Асансьорът не работи.
Giriş solda.|The entrance is on the left.|Входът е отляво.|Входът е вляво.
Şu anda restoranın önündeyim.|I am in front of the restaurant right now.|Сега съм пред ресторанта.|В момента съм пред ресторанта.
Üçüncü kattayım.|I am on the third floor.|На третия етаж съм.|Аз съм на третия етаж.
Siparişi müşteriye veriyorum.|I am giving the order to the customer.|Давам поръчката на клиента.|Аз давам поръчката на клиента.
On dakika gecikiyorum.|I am running ten minutes late.|Закъснявам с десет минути.
Mesaj gönderiyorum.|I am sending a message.|Изпращам съобщение.|Аз изпращам съобщение.
Torbayı kapının önüne bırakıyorum.|I am leaving the bag in front of the door.|Оставям торбата пред вратата.
Para üstüm yok.|I do not have change.|Нямам ресто.|Аз нямам ресто.
Şimdi sola dönüyorum.|I am turning left now.|Сега завивам наляво.|Завивам наляво сега.
Müşteriye telefon ediyorum.|I am calling the customer.|Звъня на клиента.|Аз звъня на клиента.
`);

const courierQuestions = exercises('question', `
Giriş nerede?|Where is the entrance?|Къде е входът?
Sipariş hazır mı? (ли kullan.)|Is the order ready? (Use ли.)|Готова ли е поръчката?|Поръчката готова ли е?
Adresiniz nedir? (Kibar hitap.)|What is your address? (Formal.)|Какъв е адресът ви?|Какъв е вашият адрес?
Kod sizde mi? (ли kullan.)|Do you have the code? (Use ли.)|Имате ли кода?|Вие имате ли кода?
Hangi kattasınız? (Kibar hitap.)|What floor are you on? (Formal.)|На кой етаж сте?
Ne zaman geliyorsunuz? (Kibar hitap.)|When are you coming? (Formal.)|Кога идвате?
Asansör çalışıyor mu? (ли kullan.)|Is the elevator working? (Use ли.)|Работи ли асансьорът?|Асансьорът работи ли?
Sipariş kimin için?|Who is the order for?|За кого е поръчката?
Bu sizin siparişiniz mi? (ли kullan.)|Is this your order? (Use ли.)|Това ли е вашата поръчка?|Това вашата поръчка ли е?
Ne kadar tutuyor?|How much does it cost?|Колко струва?
Kartla mı ödüyorsunuz? (ли kullan.)|Are you paying by card? (Use ли.)|С карта ли плащате?|Плащате ли с карта?
Siparişi nereye bırakayım?|Where should I leave the order?|Къде да оставя поръчката?
Daire numaranız kaç? (Kibar hitap.)|What is your apartment number? (Formal.)|Кой е номерът на апартамента ви?|Какъв е номерът на апартамента ви?
Dışarıda mısınız? (ли kullan.)|Are you outside? (Use ли.)|Навън ли сте?
Kapıyı açabilir misiniz? (ли kullan.)|Can you open the door? (Use ли.)|Можете ли да отворите вратата?
Telefon numaranız nedir? (Kibar hitap.)|What is your phone number? (Formal.)|Какъв е телефонният ви номер?
Müşteri burada mı? (ли kullan.)|Is the customer here? (Use ли.)|Тук ли е клиентът?|Клиентът тук ли е?
Kaç sipariş var?|How many orders are there?|Колко поръчки има?
Bu doğru bina mı? (ли kullan.)|Is this the right building? (Use ли.)|Това ли е правилната сграда?|Това правилната сграда ли е?
Beni duyuyor musunuz? (ли kullan.)|Can you hear me? (Use ли.)|Чувате ли ме?
`);

const generalStatements = exercises('statement', `
Bulgarca öğreniyorum.|I am learning Bulgarian.|Уча български.|Аз уча български.
Su içiyorum.|I am drinking water.|Пия вода.|Аз пия вода.
O (kadın) kitap okuyor.|She is reading a book.|Тя чете книга.
Arabam yok.|I do not have a car.|Нямам кола.|Аз нямам кола.
Kahve istiyorum.|I want coffee.|Искам кафе.|Аз искам кафе.
Biz evdeyiz.|We are at home.|Ние сме вкъщи.|Вкъщи сме.
Erkek kardeşim okulda.|My brother is at school.|Брат ми е на училище.|Брат ми е в училище.
Süt içmiyorum.|I do not drink milk.|Не пия мляко.|Аз не пия мляко.
Onlar parkta oynuyor.|They are playing in the park.|Те играят в парка.|Играят в парка.
Çay sıcak.|The tea is hot.|Чаят е горещ.
Her gün çalışıyorum.|I work every day.|Работя всеки ден.|Всеки ден работя.
Pencere açık.|The window is open.|Прозорецът е отворен.
O (erkek) yüzmeyi seviyor.|He likes to swim.|Той обича да плува.
Yarın seyahat ediyoruz.|We are traveling tomorrow.|Утре пътуваме.|Пътуваме утре.
Ekmek alıyorum.|I am buying bread.|Купувам хляб.|Аз купувам хляб.
Bugün hava soğuk.|It is cold today.|Днес е студено.|Днес времето е студено.
Masada iki elma var.|There are two apples on the table.|На масата има две ябълки.|Има две ябълки на масата.
Annem yemek pişiriyor.|My mother is cooking.|Майка ми готви.
Sabah erken kalkıyorum.|I get up early in the morning.|Ставам рано сутрин.|Сутрин ставам рано.
Kız kardeşim müzik dinliyor.|My sister listens to music.|Сестра ми слуша музика.
`);

const generalQuestions = exercises('question', `
Nerede yaşıyorsun? (Samimi hitap.)|Where do you live? (Informal.)|Къде живееш?|Ти къде живееш?
Su ister misin? (ли kullan.)|Would you like some water? (Use ли.)|Искаш ли вода?|Ти искаш ли вода?
Ne okuyorsun? (Samimi hitap.)|What are you reading? (Informal.)|Какво четеш?|Ти какво четеш?
Bugün çalışıyor musun? (ли kullan.)|Are you working today? (Use ли.)|Работиш ли днес?|Днес работиш ли?
Pencereyi kim açıyor?|Who is opening the window?|Кой отваря прозореца?
Bulgarca konuşuyor musunuz? (ли kullan, kibar hitap.)|Do you speak Bulgarian? (Use ли and the formal form.)|Говорите ли български?|Вие говорите ли български?
Şimdi saat kaç?|What time is it now?|Колко е часът сега?|Сега колко е часът?
Kahve içer misin? (ли kullan.)|Do you drink coffee? (Use ли.)|Пиеш ли кафе?
Okul nerede?|Where is the school?|Къде е училището?
Yarın seyahat ediyor musun? (ли kullan.)|Are you traveling tomorrow? (Use ли.)|Пътуваш ли утре?|Утре пътуваш ли?
Yemek hazırlamaya ne zaman başlıyorsun? (Samimi hitap.)|When do you start cooking? (Informal.)|Кога започваш да готвиш?
O (kadın) evde mi? (ли kullan.)|Is she at home? (Use ли.)|Тя вкъщи ли е?|Вкъщи ли е тя?
Kaç elma var?|How many apples are there?|Колко ябълки има?
Annen yemek pişiriyor mu? (ли kullan.)|Is your mother cooking? (Use ли.)|Майка ти готви ли?|Готви ли майка ти?
İşe nasıl gidiyorsun? (Samimi hitap.)|How do you get to work? (Informal.)|Как ходиш на работа?|Как отиваш на работа?
Süt var mı? (ли kullan.)|Is there any milk? (Use ли.)|Има ли мляко?
Bugün ne yapıyorsun? (Samimi hitap.)|What are you doing today? (Informal.)|Какво правиш днес?|Днес какво правиш?
Kız kardeşin müzik dinliyor mu? (ли kullan.)|Does your sister listen to music? (Use ли.)|Сестра ти слуша ли музика?|Слуша ли сестра ти музика?
En çok hangi rengi seviyorsun? (Samimi hitap.)|Which color do you like best? (Informal.)|Кой цвят обичаш най-много?|Кой е любимият ти цвят?
Üşüyor musun? (ли kullan.)|Do you feel cold? (Use ли.)|Студено ли ти е?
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
