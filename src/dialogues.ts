export type Dialogue = {
  title: string;
  prompt: string;
  promptEn: string;
  correct: string;
  options: string[];
  reply: string;
  replyEn: string;
};

function cases(title: string, rows: string): Dialogue[] {
  return rows.trim().split('\n').map(row => {
    const [prompt, promptEn, correct, other, another, reply, replyEn] = row.split('|');
    return { title, prompt, promptEn, correct, options:[correct, other, another], reply, replyEn };
  });
}

// Keep earlier scenarios at their original indices in src/content.ts for saved reviews.
export const extraDialogues = [
  ...cases('Müşteriyi arama', `
Müşteri: Ще закъснеете ли? (Gecikecek misiniz?) Beş dakika gecikeceğini söyle.|Customer: Ще закъснеете ли? (Will you be late?) Say that you will be five minutes late.|Да, ще закъснея с пет минути.|Да, вече съм на входа.|Не, поръчката е готова.|Добре, ще ви чакам. (Tamam, sizi bekleyeceğim.)|Добре, ще ви чакам. (Okay, I will wait for you.)
Müşteri: Не мога да ви чуя. (Sizi duyamıyorum.) Tekrar arayacağını söyle.|Customer: Не мога да ви чуя. (I cannot hear you.) Say that you will call again.|Ще ви се обадя пак.|Ще оставя торбата тук.|Нямам ресто.|Добре, благодаря. (Tamam, teşekkürler.)|Добре, благодаря. (Okay, thank you.)
Müşteri: Не мога да сляза. (Aşağı inemiyorum.) Hangi katta olduğunu sor.|Customer: Не мога да сляза. (I cannot come downstairs.) Ask what floor they are on.|На кой етаж сте?|Кога отваря ресторантът?|Имате ли ресто?|На четвъртия етаж. (Dördüncü katta.)|На четвъртия етаж. (On the fourth floor.)
Müşteri: Кодът е 1234. (Kod 1234.) Teşekkür edip şimdi yukarı çıkacağını söyle.|Customer: Кодът е 1234. (The code is 1234.) Thank them and say that you are coming upstairs now.|Благодаря, качвам се сега.|Извинете, закъснявам.|Благодаря, слизам сега.|Добре, чакам ви. (Tamam, sizi bekliyorum.)|Добре, чакам ви. (Okay, I am waiting for you.)
Müşteri: Не съм вкъщи. (Evde değilim.) Siparişi nereye bırakabileceğini sor.|Customer: Не съм вкъщи. (I am not at home.) Ask where you can leave the order.|Къде мога да оставя поръчката?|Можете ли да платите с карта?|На кой етаж е ресторантът?|Пред вратата, моля. (Kapının önüne lütfen.)|Пред вратата, моля. (In front of the door, please.)
Müşteri: Не ви виждам. (Sizi göremiyorum.) Binanın önünde olduğunu söyle.|Customer: Не ви виждам. (I cannot see you.) Say that you are in front of the building.|Пред сградата съм.|В ресторанта съм.|Аз съм в асансьора.|Сега ви виждам. (Şimdi sizi görüyorum.)|Сега ви виждам. (I can see you now.)
`),
  ...cases('Restoranda', `
Görevli: Кой е номерът на поръчката? (Sipariş numarası kaç?) Sipariş numarasının 12 olduğunu söyle.|Staff: Кой е номерът на поръчката? (What is the order number?) Say that it is 12.|Номерът е дванайсет.|Поръчката е за двама.|На втория етаж съм.|Да, ето я поръчката. (Evet, işte sipariş.)|Да, ето я поръчката. (Yes, here is the order.)
Görevli: Поръчката още не е готова. (Sipariş henüz hazır değil.) Kaç dakika beklemen gerektiğini sor.|Staff: Поръчката още не е готова. (The order is not ready yet.) Ask how many minutes you should wait.|Колко минути да чакам?|Колко струва доставката?|Къде е клиентът?|Още пет минути. (Beş dakika daha.)|Още пет минути. (Five more minutes.)
Görevli: Всичко ли е в торбата? (Her şey torbada mı?) İçeceğin eksik olduğunu söyle.|Staff: Всичко ли е в торбата? (Is everything in the bag?) Say that the drink is missing.|Напитката липсва.|Поръчката е платена.|Напитката е в торбата.|Извинете, ето я напитката. (Affedersiniz, işte içecek.)|Извинете, ето я напитката. (Sorry, here is the drink.)
`),
  ...cases('Adres bulma', `
Müşteri: Входът е откъм паркинга. (Giriş otopark tarafında.) Otoparkın nerede olduğunu sor.|Customer: Входът е откъм паркинга. (The entrance is on the parking lot side.) Ask where the parking lot is.|Къде е паркингът?|Колко струва паркингът?|Кога идвате?|Зад сградата. (Binanın arkasında.)|Зад сградата. (Behind the building.)
Müşteri: Адресът е улица „Рила“ номер осем. (Adres Rila Sokağı 8 numara.) Bina numarasının 8 olduğunu teyit et.|Customer: Адресът е улица „Рила“ номер осем. (The address is 8 Rila Street.) Confirm that the building number is 8.|Номер осем, нали?|Осем лева, нали?|Осмият етаж, нали?|Да, номер осем. (Evet, sekiz numara.)|Да, номер осем. (Yes, number eight.)
Müşteri: Има два входа. (İki giriş var.) Hangi girişi kullanman gerektiğini sor.|Customer: Има два входа. (There are two entrances.) Ask which entrance to use.|През кой вход да вляза?|Къде да паркирам?|Имате ли асансьор?|През вход Б. (B girişinden.)|През вход Б. (Use entrance B.)
`),
  ...cases('Teslimat', `
Müşteri: Мога ли да платя с карта? (Kartla ödeyebilir miyim?) Kartla ödeyebileceğini söyle.|Customer: Мога ли да платя с карта? (Can I pay by card?) Tell them they can pay by card.|Да, можете да платите с карта.|Не, само в брой.|Да, поръчката е готова.|Чудесно, благодаря. (Harika, teşekkürler.)|Чудесно, благодаря. (Great, thank you.)
Müşteri: Това моята поръчка ли е? (Bu benim siparişim mi?) Kontrol etmek için adını sor.|Customer: Това моята поръчка ли е? (Is this my order?) Ask their name so you can check.|Как се казвате?|Къде живеете?|Колко струва поръчката?|Казвам се Мария. (Adım Mariya.)|Казвам се Мария. (My name is Maria.)
Müşteri: Оставете торбата до вратата, моля. (Torbayı kapının yanına bırakın lütfen.) Bıraktığını söyle.|Customer: Оставете торбата до вратата, моля. (Please leave the bag by the door.) Say that you have left it there.|Оставих торбата до вратата.|Чакам пред ресторанта.|Поръчката още не е готова.|Благодаря за доставката. (Teslimat için teşekkürler.)|Благодаря за доставката. (Thank you for the delivery.)
`),
];
