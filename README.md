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

## Google ile giriş ve bulut ilerlemesi

Uygulama, bir Supabase bağlantısı yapılandırıldığında Supabase Auth üzerinden
Google ile giriş ve ilk girişte kayıt sunar. Ücretsiz projede yönetici paneli
gerekmez. Veritabanı kuralları yalnızca oturum sahibinin kendi kaydına erişmesine
izin verir.

1. Supabase Free projesinin SQL Editor bölümünde
   [ilerleme migration dosyasını](supabase/migrations/202612040001_progress.sql) çalıştır.
2. Google Cloud’da bir Web OAuth istemcisi oluştur. Supabase Authentication
   ekranındaki Google callback URL’sini Google istemcisinde yetkili yönlendirme
   adresi olarak ekle. Google istemci kimliğini ve gizli anahtarını yalnızca
   Supabase Authentication → Providers → Google ekranına gir.
3. Supabase Authentication → URL Configuration altında Site URL ve izinli
   yönlendirme adresi olarak `https://alpozr.github.io/bulgarca-cepte/` ekle.
   Yerel test için kullandığın localhost adresini de izinli adreslere ekle.
4. GitHub Pages yayını Bulgarca Cepte projesine bağlıdır. Başka bir proje kullanmak için GitHub deposunda Settings → Secrets and variables → Actions → Variables
   altında, proje API adresini `VITE_SUPABASE_URL`, herkese açık
   `sb_publishable_…` anahtarını `VITE_SUPABASE_PUBLISHABLE_KEY` olarak kaydet.
   GitHub Pages iş akışını yeniden çalıştır. Yerel denemede aynı iki değeri
   `.env.local` içine yazmak için `.env.example` örneğini kullan.

İlk bulut kaydı oluşturulurken cihazdaki mevcut misafir ilerlemesi hesaba bir
kez aktarılır. Mevcut bulut hesabı açıldığında kendi ilerlemesi yüklenir.
Çevrimdışı değişiklikler cihazda saklanır ve bağlantı dönünce eşitlenir.
Tarayıcı verileri silinirse son eşitlenen kayıt geri yüklenebilir.
