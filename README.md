# İstanbul Rotam

İstanbul'daki tarihi ve güzel yerleri gezmek için telefonda çalışan bir web uygulaması.

## Neler var
- Yaklaşık 85 yer ve 6 hazır rota. Tarihçe, gizli detaylar, ipuçları ve kıyafet notları her yerde.
- Konumuna göre en kısa rotayı kurar. Tek tuşla Google Maps'e aktarır (yürüyüş ya da toplu taşıma).
- Her yerin "şu an açık mı" durumu. Camilerde namaz vaktine göre uyarır.
- "Bugün X saatim var" diyince plan çıkarır.
- Bir yerin 200 m yakınına gelince uyarı verir.
- Gittiğin yerleri ve bulduğun gizli detayları işaretler, notlarını saklar.
- Instagram'da gördüğün yeni bir yeri ekleyebilirsin.
- İnternet zayıfken de açılır.

## GitHub Pages ile yayınlama
1. github.com'da **New repository** → isim: `rota` → **Public** → Create.
2. Bu klasördeki dosyaları repoya yükle. İki yol var:
   - Web'den: **uploading an existing file** linkine tıkla, klasördeki her şeyi sürükle-bırak yap, sonra Commit.
   - Komutla:
     ```
     git remote add origin https://github.com/KULLANICI_ADIN/rota.git
     git push -u origin main
     ```
3. Repoda **Settings → Pages → Branch: main / (root) → Save**.
4. 1-2 dakika sonra `https://KULLANICI_ADIN.github.io/rota/` adresinde yayında olur.
5. Telefonda bu adresi aç. Ana ekrana eklemek için:
   - Android Chrome: **⋮ → Ana ekrana ekle**
   - iPhone Safari: **Paylaş → Ana Ekrana Ekle**

## Yer eklemek / düzeltmek
Kalıcı olarak eklemek istediğin yerleri `js/data.js` dosyasına ekle. Uygulama içinden eklediklerin sadece o telefonda saklanır; yedek almak için İlerleme sekmesindeki **Yedeği indir** butonunu kullan.
