import { lesson } from './content.ts';

// Present-tense forms and conversation context for each verb in the curriculum.
// Columns: lesson card, second person singular, Bulgarian context, Turkish, English.
const verbLines = `
съм|си|куриерът|kurye|the courier
имам|имаш|поръчка|sipariş|an order
нося|носиш|торбата|torbayı|the bag
вземам|вземаш|поръчката|siparişi|the order
давам|даваш|касовата бележка|fişi|the receipt
отивам|отиваш|на този адрес|bu adrese|to this address
идвам|идваш|с колело|bisikletle|by bicycle
чакам|чакаш|пред блока|apartmanın önünde|outside the apartment building
търся|търсиш|улицата|sokağı|the street
намирам|намираш|входа|girişi|the entrance
звъня|звъниш|на клиента|müşteriyi|the customer
питам|питаш|за името|adı|for the name
казвам|казваш|името си|kendi adını|your own name
искам|искаш|телефонния номер|telefon numarasını|the phone number
разбирам|разбираш|адреса|adresi|the address
влизам|влизаш|през тази врата|bu kapıdan|through this door
излизам|излизаш|през задната врата|arka kapıdan|through the back door
качвам се|качваш|с асансьора|asansörle|by elevator
слизам|слизаш|по стълбите|merdivenlerden|down the stairs
завивам|завиваш|наляво|sola|left
пристигам|пристигаш|навреме|zamanında|on time
тръгвам|тръгваш|сега|şimdi|now
спирам|спираш|до входа|girişin yanında|next to the entrance
продължавам|продължаваш|направо|düz|straight ahead
минавам|минаваш|покрай парка|parkın yanından|past the park
плащам|плащаш|с карта|kartla|by card
струвам|струва|десет лева|on leva|ten leva
броя|броиш|парите|parayı|the money
връщам|връщаш|рестото|para üstünü|the change
проверявам|проверяваш|сметката|hesabı|the bill
поръчвам|поръчваш|храна|yemek|food
приготвям|приготвяш|напитката|içeceği|the drink
опаковам|опаковаш|храната|yemeği|the food
доставям|доставяш|поръчката|siparişi|the order
оставям|оставяш|торбата до вратата|torbayı kapının yanına|the bag by the door
отварям|отваряш|вратата|kapıyı|the door
затварям|затваряш|прозореца|pencereyi|the window
натискам|натискаш|звънеца|zili|the doorbell
вдигам|вдигаш|кутията|kutuyu|the box
свалям|сваляш|кашона от рафта|karton kutuyu raftan|the carton from the shelf
помагам|помагаш|на колегата|iş arkadaşına|the coworker
извинявам се|извиняваш|за закъснението|gecikme için|for being late
благодаря|благодариш|за помощта|yardım için|for the help
повтарям|повтаряш|адреса|adresi|the address
слушам|слушаш|внимателно|dikkatle|carefully
виждам|виждаш|входа|girişi|the entrance
чувам|чуваш|звънеца|zili|the doorbell
гледам|гледаш|картата|haritaya|at the map
показвам|показваш|адреса на картата|adresi haritada|the address on the map
снимам|снимаш|вратата|kapının fotoğrafını|a photo of the door
пиша|пишеш|съобщение|mesaj|a message
чета|четеш|съобщението|mesajı|the message
изпращам|изпращаш|адреса|adresi|the address
получавам|получаваш|съобщения|mesajlar|messages
отговарям|отговаряш|на клиента|müşteriye|to the customer
закъснявам|закъсняваш|с пет минути|beş dakika|by five minutes
бързам|бързаш|за работа|işe yetişmek için|to get to work
започвам|започваш|в девет|dokuzda|at nine
свършвам|свършваш|в шест|altıda|at six
забравям|забравяш|кода|kodu|the code
помня|помниш|адреса|adresi|the address
знам|знаеш|кода|kodu|the code
мисля|мислиш|за маршрута|rotayı|about the route
вярвам|вярваш|на клиента|müşteriye|the customer
решавам|решаваш|проблема|sorunu|the problem
мога|можеш|да помогна|yardım etmek|to help
карам|караш|кола|araba|a car
ходя|ходиш|пеша|yürüyerek|on foot
обръщам се|обръщаш|при входа|girişte|at the entrance
следвам|следваш|маршрута|rotayı|the route
живея|живееш|тук|burada|here
работя|работиш|в града|şehirde|in the city
уча|учиш|български|Bulgarca|Bulgarian
говоря|говориш|български|Bulgarca|Bulgarian
пътувам|пътуваш|с автобус|otobüsle|by bus
ям|ядеш|хляб|ekmek|bread
пия|пиеш|вода|su|water
готвя|готвиш|вечеря|akşam yemeği|dinner
купувам|купуваш|ябълки|elma|apples
продавам|продаваш|плодове|meyve|fruit
ставам|ставаш|рано|erken|early
лягам|лягаш|късно|geç|late
спя|спиш|добре|iyi|well
мия|миеш|чиниите|tabakları|the dishes
обличам се|обличаш|бързо|hızlıca|quickly
обичам|обичаш|кафе|kahveyi|coffee
харесвам|харесваш|чая|çayı|the tea
предпочитам|предпочиташ|вода|suyu|water
избирам|избираш|червената чаша|kırmızı fincanı|the red cup
пробвам|пробваш|супата|çorbayı|the soup
играя|играеш|футбол|futbol|football
пея|пееш|в хор|koroda|in a choir
танцувам|танцуваш|вечер|akşamları|in the evenings
рисувам|рисуваш|цветя|çiçek|flowers
плувам|плуваш|в басейна|havuzda|in the pool
тичам|тичаш|в парка|parkta|in the park
сядам|сядаш|до прозореца|pencerenin yanına|by the window
лежа|лежиш|на дивана|kanepede|on the sofa
стоя|стоиш|до вратата|kapının yanında|by the door
държа|държиш|чантата|çantayı|the bag
режа|режеш|хляба|ekmeği|the bread
беля|белиш|картофите|patatesleri|the potatoes
варя|вариш|яйцата|yumurtaları|the eggs
пека|печеш|хляб|ekmek|bread
пържа|пържиш|картофи|patates|potatoes
мия се|миеш|сутрин|sabahları|in the morning
чистя|чистиш|кухнята|mutfağı|the kitchen
пера|переш|дрехите|kıyafetleri|the clothes
мета|метеш|пода|zemini|the floor
събирам|събираш|играчките|oyuncakları|the toys
срещам|срещаш|приятели в парка|parkta arkadaşlarla|friends in the park
познавам|познаваш|учителя|öğretmeni|the teacher
каня|каниш|приятели на гости|arkadaşları misafirliğe|friends over
посещавам|посещаваш|музея|müzeyi|the museum
празнувам|празнуваш|рождения си ден|doğum gününü|your birthday
отпочивам|отпочиваш|след работа|işten sonra|after work
усмихвам се|усмихваш|на снимката|fotoğrafta|in the photo
смея се|смееш|на шегата|şakaya|at the joke
плача|плачеш|на филма|filmde|during the film
страхувам се|страхуваш|от тъмното|karanlıktan|of the dark
`.trim().split('\n');

const contexts = new Map(verbLines.map(line => {
  const [verb, second, bg, tr, en] = line.split('|');
  return [verb, { second, bg, tr, en }];
}));

export function dailyReading(day: number) {
  const { cards, topic, topicEn } = lesson(day);
  const verbCards = cards.slice(0, 5);
  const rotation = Math.floor((day - 1) / 10) % verbCards.length;
  const ordered = [...verbCards.slice(rotation), ...verbCards.slice(0, rotation)];
  const formal = Math.floor((day - 1) / 10) % 2 === 1;
  const subject = formal ? 'Вие' : 'Ти';
  const speakers = day % 2 ? ['Мария', 'Иван'] : ['Елена', 'Петър'];
  const exchanges = ordered.map((verb, position) => {
    const { second:singular, bg, tr, en } = contexts.get(verb.bg)!;
    const [first, particle] = verb.bg.split(' ');
    const reflexive = particle ? ' ' + particle : '';
    // These present-tense forms replace final -ш with -те in polite address. Съм is irregular.
    const second = formal && verb.bg !== 'струвам'
      ? verb.bg === 'съм' ? 'сте' : singular.slice(0, -1) + 'те'
      : singular;
    const questionLead = verb.bg === 'съм' ? subject + ' ли ' : verb.bg === 'струвам' ? 'Това ' : subject + ' ';
    const complement = verb.bg === 'мога' ? formal ? 'да помогнете' : 'да помогнеш' : bg;
    const questionTail = (verb.bg === 'съм' ? '' : ' ли') + reflexive + ' ' + complement + '?';
    const replyLead = verb.bg === 'струвам' ? 'Да, това ' : 'Да, аз' + reflexive + ' ';
    const replyTail = ' ' + bg + '.';
    const askBlank = (day + position) % 2 === 1;
    const replyForm = verb.bg === 'струвам' ? second : first;

    return {
      verb,
      context:{ tr, en },
      forms:{ first, second, particle, subject },
      question:{ speaker:speakers[0], before:questionLead, after:questionTail, answer:second, blank:askBlank },
      reply:{ speaker:speakers[1], before:replyLead, after:replyTail, answer:replyForm, blank:!askBlank },
    };
  });

  return { topic, topicEn, exchanges };
}
