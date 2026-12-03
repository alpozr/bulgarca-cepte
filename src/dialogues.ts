export type Dialogue = {
  title: string;
  prompt: string;
  correct: string;
  options: string[];
  reply: string;
};

function cases(title: string, rows: string): Dialogue[] {
  return rows.trim().split('\n').map(row => {
    const [prompt, correct, other, another, reply] = row.split('|');
    return { title, prompt, correct, options:[correct, other, another], reply };
  });
}

// Keep earlier scenarios at their original indices in src/content.ts for saved reviews.
export const extraDialogues = [
  ...cases('Müşteriyi arama', `
Müşteri: Ще закъснеете ли? (Gecikecek misiniz?) Beş dakika gecikeceğini söyle.|Да, ще закъснея с пет минути.|Да, вече съм на входа.|Не, поръчката е готова.|Добре, ще ви чакам. (Tamam, sizi bekleyeceğim.)
Müşteri: Не мога да ви чуя. (Sizi duyamıyorum.) Tekrar arayacağını söyle.|Ще ви се обадя пак.|Ще оставя торбата тук.|Нямам ресто.|Добре, благодаря. (Tamam, teşekkürler.)
Müşteri: Не мога да сляза. (Aşağı inemiyorum.) Hangi katta olduğunu sor.|На кой етаж сте?|Кога отваря ресторантът?|Имате ли ресто?|На четвъртия етаж. (Dördüncü katta.)
Müşteri: Кодът е 1234. (Kod 1234.) Teşekkür edip şimdi yukarı çıkacağını söyle.|Благодаря, качвам се сега.|Извинете, закъснявам.|Благодаря, слизам сега.|Добре, чакам ви. (Tamam, sizi bekliyorum.)
Müşteri: Не съм вкъщи. (Evde değilim.) Siparişi nereye bırakabileceğini sor.|Къде мога да оставя поръчката?|Можете ли да платите с карта?|На кой етаж е ресторантът?|Пред вратата, моля. (Kapının önüne lütfen.)
Müşteri: Не ви виждам. (Sizi göremiyorum.) Binanın önünde olduğunu söyle.|Пред сградата съм.|В ресторанта съм.|Аз съм в асансьора.|Сега ви виждам. (Şimdi sizi görüyorum.)
`),
  ...cases('Restoranda', `
Görevli: Кой е номерът на поръчката? (Sipariş numarası kaç?) Sipariş numarasının 12 olduğunu söyle.|Номерът е дванайсет.|Поръчката е за двама.|На втория етаж съм.|Да, ето я поръчката. (Evet, işte sipariş.)
Görevli: Поръчката още не е готова. (Sipariş henüz hazır değil.) Kaç dakika beklemen gerektiğini sor.|Колко минути да чакам?|Колко струва доставката?|Къде е клиентът?|Още пет минути. (Beş dakika daha.)
Görevli: Всичко ли е в торбата? (Her şey torbada mı?) İçeceğin eksik olduğunu söyle.|Напитката липсва.|Поръчката е платена.|Напитката е в торбата.|Извинете, ето я напитката. (Affedersiniz, işte içecek.)
`),
  ...cases('Adres bulma', `
Müşteri: Входът е откъм паркинга. (Giriş otopark tarafında.) Otoparkın nerede olduğunu sor.|Къде е паркингът?|Колко струва паркингът?|Кога идвате?|Зад сградата. (Binanın arkasında.)
Müşteri: Адресът е улица „Рила“ номер осем. (Adres Rila Sokağı 8 numara.) Bina numarasının 8 olduğunu teyit et.|Номер осем, нали?|Осем лева, нали?|Осмият етаж, нали?|Да, номер осем. (Evet, sekiz numara.)
Müşteri: Има два входа. (İki giriş var.) Hangi girişi kullanman gerektiğini sor.|През кой вход да вляза?|Къде да паркирам?|Имате ли асансьор?|През вход Б. (B girişinden.)
`),
  ...cases('Teslimat', `
Müşteri: Мога ли да платя с карта? (Kartla ödeyebilir miyim?) Kartla ödeyebileceğini söyle.|Да, можете да платите с карта.|Не, само в брой.|Да, поръчката е готова.|Чудесно, благодаря. (Harika, teşekkürler.)
Müşteri: Това моята поръчка ли е? (Bu benim siparişim mi?) Kontrol etmek için adını sor.|Как се казвате?|Къде живеете?|Колко струва поръчката?|Казвам се Мария. (Adım Mariya.)
Müşteri: Оставете торбата до вратата, моля. (Torbayı kapının yanına bırakın lütfen.) Bıraktığını söyle.|Оставих торбата до вратата.|Чакам пред ресторанта.|Поръчката още не е готова.|Благодаря за доставката. (Teslimat için teşekkürler.)
`),
];
