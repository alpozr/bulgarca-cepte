# Bulgarca Cepte

Türkçe konuşan başlangıç öğrencileri için mobil Bulgarca PWA’sı. İlk 14 ders kuryelik, kalan dersler genel A1 pratiği içindir. İlerleme ve tekrar kuyruğu tarayıcıda saklanır.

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
- Türkçe okunuş yaklaşık harf karşılıklarıyla üretilir. Sesler Bulgarca eSpeak NG ile üretilmiş sentetik MP3 klipleridir. Yeni klipleri üretmek için eSpeak NG ve FFmpeg kurulu olmalıdır. Ardından `node scripts/audio.mjs` çalıştırılır.
- Yazılı cümle testi hedef örneği kontrol eder. Aynı anlama gelen alternatif Kiril cümleleri otomatik değerlendirilmez. Sesli cevap veya aksan puanlama özelliği yoktur.
- Dört teslimat senaryosu birer karar adımı içerir.
