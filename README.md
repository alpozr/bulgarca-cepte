# Bulgarca Cepte

Türkçe konuşan başlangıç öğrencileri için mobil Bulgarca PWA’sı.Genel A1 pratiği içindir. İlerleme ve tekrar kuyruğu tarayıcıda saklanır.

## Yerel geliştirme

Node.js 24 ile aşağıdaki komutları çalıştır.

```sh
npm ci
npm test
npm run dev
npm run build
npm run preview
```

Çevrimdışı modu üretim önizlemesinde kontrol et. İlk çevrimiçi ziyarette service worker dersleri ve sesleri önbelleğe alır. iPhone’da Safari’nin paylaş menüsünden **Ana Ekrana Ekle** seçilebilir. Tarayıcı verileri silinirse ilerleme de silinir.

## GitHub Pages

Depoda **Settings → Pages → Build and deployment → Source** alanından **GitHub Actions** seçilir. `main` dalına gelen değişiklikler kontrol edilip `dist` dizini dağıtılır. İş akışı Actions ekranından elle de çalıştırılabilir.

## İlk sürümün kapsamı

- 90 dersin her biri 5 fiil ve 5 kelime içerir. İlk 14 dersin kartları ilk kez gösterilir. A1 aşamasında sınırlı sözcük havuzu ve 12 gramer konusu tekrar kullanılır.
- Türkçe okunuş yaklaşık harf karşılıklarıyla üretilir. Sesler Piper’ın Bulgarca Dimitar modeliyle yerelde üretilmiş sentetik MP3 klipleridir. [Dimitar model kartı](https://huggingface.co/rhasspy/piper-voices/blob/main/bg/bg_BG/dimitar/medium/MODEL_CARD)
- Her dersin testinde 10 kelime, 5 cümle yazma ve 5 soru yazma alıştırması vardır. Yazılı cevaplar hedef örnek ve tanımlı Kiril alternatifleriyle karşılaştırılır. Sesli cevap veya aksan puanlama özelliği yoktur.
- Dört teslimat başlığında 19 konuşma durumu bulunur. Müşteriyle telefon görüşmesi başlığında yedi durum vardır.

## Telaffuz kayıtlarını yenileme

Python ortamına `piper-tts>=1.5` kur ve FFmpeg’i kullanılabilir hale getir. Dimitar modelinin `.onnx` ve `.onnx.json` dosyalarını aynı dizine indir. Ardından `node scripts/audio.mjs /dosya/yolu/bg_BG-dimitar-medium.onnx` komutunu çalıştır. Uygulama yalnızca üretilen MP3 dosyalarını içerir.
