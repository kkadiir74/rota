// Yer verisi. Saatler değişebilir: uygulama "gitmeden kontrol et" uyarısı gösterir.
// hours: "mosque" (namaz vakitlerine göre), "always", ya da {o:"09:00", c:"17:00", closed:[2]} (0=Pazar ... 6=Cumartesi)
// unsure:true  -> saat bilgisi kesin değil
// approx:true  -> konum yaklaşık, ilk ziyarette "Konumu düzelt" ile düzeltebilirsin
// src         -> senin Instagram'da gördüğün yerler
// featured    -> mutlaka görülmeli

window.CATEGORIES = {
  cami:    { label: "Cami",            icon: "🕌", color: "#0f766e" },
  bizans:  { label: "Bizans / Kilise", icon: "⛪", color: "#7c3aed" },
  turbe:   { label: "Türbe",           icon: "🌙", color: "#065f46" },
  saray:   { label: "Saray / Köşk",    icon: "🏰", color: "#b45309" },
  muze:    { label: "Müze",            icon: "🏛️", color: "#1d4ed8" },
  sarnic:  { label: "Sarnıç",          icon: "💧", color: "#0369a1" },
  kale:    { label: "Kale / Kule",     icon: "🗼", color: "#9a3412" },
  carsi:   { label: "Çarşı / Han",     icon: "🛍️", color: "#a16207" },
  semt:    { label: "Semt / Sokak",    icon: "🏘️", color: "#be185d" },
  doga:    { label: "Doğa / Manzara",  icon: "🌳", color: "#15803d" },
  kitap:   { label: "Kitapçı / Sahaf", icon: "📚", color: "#4338ca" },
  mola:    { label: "Kafe / Lezzet",   icon: "☕", color: "#78350f" },
  custom:  { label: "Benim eklediğim", icon: "⭐", color: "#e11d48" }
};

window.PLACES = [
  // ───────── SENİN GÖRDÜKLERİN (Instagram) ─────────
  {
    id: "kalenderhane", name: "Kalenderhane Camii", cat: "bizans", lat: 41.01313, lng: 28.96030,
    area: "Vezneciler / Fatih", wiki: "Kalenderhane Camii", featured: true, duration: 30,
    hours: "mosque", closedFrom: "2026-12-08", closedNote: "Restorasyon nedeniyle 08.12.2026 itibarıyla kapalı",
    history: "Kökeni 6. yüzyıla kadar uzanan bir Bizans kilisesi. 1453'teki fetihten sonra Fatih Sultan Mehmed burayı Kalenderî dervişlerine verdi; dervişler medrese olarak kullandı ve adı \"Kalender evi\" anlamında Kalenderhane olarak kaldı. 18. yüzyılda Babüssaade Ağası Maktul Beşir Ağa tarafından camiye dönüştürüldü. 1960'lardaki kazılarda bulunan fresk ve mozaiklerin bir kısmı bugün Arkeoloji Müzeleri'nde.",
    hidden: ["Ziyarete açılan gizli şapel bölümü", "Duvarlardaki Bizans dönemi renkli mermer kaplamalar", "Hemen yanındaki Bozdoğan Kemeri"],
    tips: ["Bozdoğan Kemeri ve Vefa Bozacısı yürüme mesafesinde, birlikte gez."],
    src: { who: "Instagram paylaşımı", text: "1225 yıllık Kalenderhane Camii yakında restorasyona giriyor. Gizli odalarını görmelisiniz." }
  },
  {
    id: "sokullu", name: "Sokullu Mehmet Paşa Camii", cat: "cami", lat: 41.00484, lng: 28.97204,
    area: "Kadırga / Fatih", wiki: "Sokullu Mehmet Paşa Cami", featured: true, duration: 30, hours: "mosque",
    history: "Mimar Sinan'ın 1571-1572'de Sadrazam Sokullu Mehmed Paşa ve eşi İsmihan Sultan için yaptığı cami. Kâbe'deki Hacerülesved taşından getirilen 4 parça 1571'de camiye yerleştirildi. İç mekândaki İznik çinileri Sinan döneminin en güzel örneklerinden sayılır.",
    hidden: ["Hacerülesved parçası: giriş kapısının üstünde", "Hacerülesved parçası: mihrapta", "Hacerülesved parçası: minberin girişinde", "Hacerülesved parçası: minberin külahında (tepesinde)", "Mihrap duvarındaki İznik çinileri"],
    tips: ["Yokuşun üstünde, sakin bir mahallede. Sultanahmet'ten 10 dakikalık yürüyüş."],
    src: { who: "Instagram paylaşımı", text: "Kâbe'deki Hacerülesved taşından getirilen 4 parça bulunuyor." }
  },
  {
    id: "hirami", name: "Hirami Ahmet Paşa Mescidi", cat: "bizans", lat: 41.02786, lng: 28.94579,
    area: "Çarşamba / Fatih", wiki: "Hirami Ahmed Paşa Camii", duration: 15, hours: "mosque",
    history: "Yaklaşık 1000 yıl önce Bizans kilisesi (Ioannes Prodromos en to Trullo) olarak inşa edildi. 16. yüzyılda Osmanlı veziri Hiramî Ahmed Paşa tarafından camiye çevrildi ve bugün ibadete açık.",
    hidden: ["Bizans tuğla-taş örgüsünün dışarıdan görünen dokusu"],
    tips: ["Fethiye Camii'ne 2 dakika. Küçük bir mescit olduğu için kapalı olabilir; vakit namazlarına yakın git."],
    src: { who: "Instagram paylaşımı", text: "Çarşamba semtinde, 1000 yıl önce Bizans kilisesi olarak inşa edilmiş." }
  },
  {
    id: "kariye", name: "Kariye Camii", cat: "bizans", lat: 41.03111, lng: 28.93917,
    area: "Edirnekapı / Fatih", wiki: "Kariye Camii", featured: true, duration: 45, hours: "mosque",
    history: "Bizans döneminde Khora Manastırı'nın kilisesiydi. 1315-1321'de devlet adamı Theodoros Metokhites yaptırdığı mozaik ve fresklerle dünyanın en önemli Bizans sanatı eserlerinden birine dönüştü. 16. yüzyılın başında camiye çevrildi, 1945'te müze oldu, 2020'de yeniden cami oldu. Mozaikler bugün üst kattan ziyaret ediliyor.",
    hidden: ["Metokhites'in İsa'ya kilisenin maketini sunduğu mozaik", "Meryem'in hayatını anlatan mozaik dizisi", "Altın renkli mozaiklere yakından bakınca görünen küçük detaylar"],
    tips: ["Yabancı ziyaretçiler için ücretli giriş var.", "Balat yürüyüşüyle birleştir: Balat → ara sokaklar → Kariye Sokağı → Kariye → çay molası."],
    src: { who: "@gezginteknolog", text: "Balat'tan Kariye'ye yürüyüş rotası, altın renkli mozaikler." }
  },
  {
    id: "kursunluhan", name: "Kurşunlu Han", cat: "carsi", lat: 41.02240, lng: 28.97330, approx: true,
    area: "Karaköy / Beyoğlu", wiki: "Kurşunlu Han", duration: 20, hours: { o: "09:00", c: "18:00", closed: [0] }, unsure: true,
    history: "Eski Galata surlarının Haliç'e açılan kapısının içinde, Rüstem Paşa Kervansarayı olarak da bilinen ve Mimar Sinan'ın izlerini taşıyan han. 19. ve 20. yüzyıllarda gayrimüslim matbaacılara iş yeri oldu. Bugün hırdavat ustalarının dükkânlarına, sanat atölyelerine ve galerilere ev sahipliği yapıyor.",
    hidden: ["İç avlu", "Eski Galata surlarından kalan kapı"],
    tips: ["Esnaf hanı olduğu için pazar günü çoğu dükkân kapalı."],
    src: { who: "@busrartt__", text: "Şehrin orta yerinde, gözlerden uzak, tarihin ve sanatın iç içe geçtiği bir han." }
  },
  {
    id: "latinmezarlik", name: "Pangaltı Latin Katolik Mezarlığı", cat: "bizans", lat: 41.05330, lng: 28.98528,
    area: "Pangaltı / Şişli", wiki: "Pangaltı Latin Katolik Mezarlığı", duration: 30, hours: { o: "09:00", c: "17:00" }, unsure: true,
    history: "18. ve 19. yüzyılda Beyoğlu'ndaki Levanten ve Latin Katolik mezarlıkları şehrin içinde kalmıştı. Tanzimat döneminde sağlık ve şehircilik gerekçesiyle taşınmalarına karar verildi ve 1859'da Pangaltı'da yeni alan açıldı. İçerideki bazı büyük yapılar, taşınma sırasında sökülen anıt taşların birleştirilmesiyle oluşturuldu.",
    hidden: ["Eski anıt taşların birleştirilmesiyle yapılan büyük anıt yapılar", "Sessizlik: sadece kargalar ve ayak sesleri"],
    tips: ["Saygılı ve sessiz ol."],
    src: { who: "@gezileristanbul", text: "İstanbul'da hem tarihi önemi hem zarafetiyle kıymetli bir yer." }
  },
  {
    id: "darphane", name: "Darphane-i Amire Müzeleri (5 yeni müze)", cat: "muze", lat: 41.01047, lng: 28.98038,
    area: "Topkapı Sarayı / Fatih", wiki: null, featured: true, duration: 90,
    hours: { o: "09:00", c: "17:00", closed: [2] },
    history: "7 yıl süren restorasyonun ardından 25 Ekim 2026'da 5 müzeyle açıldı: Harita Müzesi (yaklaşık 200 tarihi harita), Hüsn-i Hat Eserleri Müzesi (Ahmet Karahisarî, Şeyh Hamdullah ve Hafız Osman gibi ustaların 2 binden fazla eseri), Darphane ve Endüstri Araçları Müzesi (yaklaşık 500 araç-gereç), Esliha-i Hümayun Müzesi (Fatih Sultan Mehmed'in kılıcı ve zırhlı gömleği dahil 2500'den fazla askeri teçhizat) ve Saray Porselenleri Müzesi.",
    hidden: ["Fatih Sultan Mehmed'in kılıcı ve zırhlı gömleği", "İlk kez sergilenen hat eserleri"],
    tips: ["Salı kapalı. Müzekart ile ücretsiz.", "Gülhane veya Sultanahmet tramvay durağından yürüyerek ulaşılır."],
    src: { who: "@gezileristanbul", text: "7 yıl süren restorasyonun ardından tam 5 yeni müze ile ziyarete açıldı." }
  },
  {
    id: "asilsoy", name: "Asilsoy İş Merkezi Teras Mescidi", cat: "cami", lat: 41.01680, lng: 28.97400, approx: true,
    area: "Eminönü / Fatih", wiki: null, duration: 15, hours: { o: "09:00", c: "18:00", closed: [0] }, unsure: true,
    history: "Eminönü'deki Asilsoy iş merkezinin terasında bulunan küçük bir mescit. Tertemiz, terası ve Boğaz manzarasıyla bir huzur köşesi.",
    hidden: ["Teras ve Boğaz manzarası"],
    tips: ["Konum yaklaşık. Oraya gidince \"Konumu düzelt\" ile kaydet."],
    src: { who: "@dahacokgezicez", text: "Eminönü gezimizde Asilsoy iş merkezinin terasındaki bu mesciti ziyaret ettim." }
  },

  // ───────── TARİHİ YARIMADA ─────────
  {
    id: "ayasofya", name: "Ayasofya-i Kebir Camii", cat: "cami", lat: 41.00833, lng: 28.98000,
    area: "Sultanahmet", wiki: "Ayasofya", featured: true, duration: 60, hours: "mosque",
    history: "532-537 yılları arasında İmparator Justinianus tarafından mimarlar Anthemios ve İsidoros'a yaptırıldı. Yaklaşık 900 yıl dünyanın en büyük katedraliydi. 1453'te camiye çevrildi, 1934'te müze oldu, 2020'den beri yeniden cami.",
    hidden: ["Terleyen (dilek) sütunu", "Dev mermer su küpleri", "Üst galeri korkuluğundaki Viking runik yazısı", "Kapı üstündeki mozaikler"],
    tips: ["Yabancı ziyaretçiler üst galeriden ücretli giriyor.", "Namaz vakitlerinde ziyaretçi alanı kısıtlanır."]
  },
  {
    id: "sultanahmet", name: "Sultanahmet Camii", cat: "cami", lat: 41.00539, lng: 28.97682,
    area: "Sultanahmet", wiki: "Sultanahmet Camii", featured: true, duration: 40, hours: "mosque",
    history: "I. Ahmed'in emriyle Mimar Sedefkâr Mehmed Ağa tarafından 1609-1617 arasında yapıldı. İçindeki 20 binden fazla mavi İznik çinisi yüzünden dünyada \"Mavi Cami\" olarak bilinir. Altı minaresiyle ünlüdür.",
    hidden: ["Mavi İznik çinileri", "Altı minare", "Avludan kubbelerin kademeli görünüşü"],
    tips: ["Ayasofya ile karşı karşıya, aradaki parkta biraz otur."]
  },
  {
    id: "topkapi", name: "Topkapı Sarayı", cat: "saray", lat: 41.01300, lng: 28.98400,
    area: "Sultanahmet", wiki: "Topkapı Sarayı", featured: true, duration: 150,
    hours: { o: "09:00", c: "17:00", closed: [2] }, unsure: true,
    history: "Fatih Sultan Mehmed tarafından 1460-1478 arasında yaptırıldı. Yaklaşık 400 yıl Osmanlı'nın idare merkezi ve padişahların konutu oldu. 1924'te müzeye dönüştürüldü. Kutsal Emanetler, Harem ve Hazine bölümleri en çok ilgi görenleri.",
    hidden: ["Kutsal Emanetler Dairesi", "Kaşıkçı Elmas'ı", "Harem", "Bağdat Köşkü'nden Haliç manzarası"],
    tips: ["Salı kapalı. Harem için ek bilet gerekir. En az 2-3 saat ayır."]
  },
  {
    id: "ayairini", name: "Aya İrini", cat: "bizans", lat: 41.00972, lng: 28.98111,
    area: "Topkapı Sarayı 1. avlu", wiki: "Aya İrini", duration: 30, hours: { o: "09:00", c: "17:00", closed: [2] }, unsure: true,
    history: "4. yüzyılda yapılan, 532'de Justinianus döneminde yeniden inşa edilen kilise. Hiç camiye çevrilmedi; Osmanlı döneminde cephanelik (Cebehane) olarak kullanıldı. Bugün müze ve konser mekânı.",
    hidden: ["Apsis kubbesindeki büyük haç (ikonoklast dönem)", "Atriyum (avlu) bölümü"],
    tips: ["Darphane müzelerinin hemen yanında."]
  },
  {
    id: "yerebatan", name: "Yerebatan Sarnıcı", cat: "sarnic", lat: 41.00840, lng: 28.97792,
    area: "Sultanahmet", wiki: "Yerebatan Sarnıcı", featured: true, duration: 40,
    hours: { o: "09:00", c: "22:00" }, unsure: true,
    history: "532'de Justinianus döneminde Büyük Saray'ın su ihtiyacı için yapıldı. 336 sütunu olan dev bir yeraltı sarnıcı. Osmanlı döneminde bir süre unutuldu, 16. yüzyılda yeniden keşfedildi.",
    hidden: ["Ters ve yan duran iki Medusa başı", "Gözyaşı desenli \"ağlayan sütun\""],
    tips: ["Akşam saatleri daha az kalabalık."]
  },
  {
    id: "serefiye", name: "Şerefiye Sarnıcı", cat: "sarnic", lat: 41.00725, lng: 28.97260,
    area: "Çemberlitaş", wiki: "Şerefiye Sarnıcı", duration: 25, hours: { o: "09:00", c: "18:00", closed: [1] }, unsure: true,
    history: "Theodosius Sarnıcı olarak da bilinir; 428-443 yılları arasında II. Theodosius döneminde yapıldı. 32 mermer sütunlu sarnıç restore edilerek 2018'de ziyarete açıldı. İçinde ışık ve görüntü gösterileri yapılıyor.",
    hidden: ["Işık gösterisi"],
    tips: ["Yerebatan'a göre çok daha sakin."]
  },
  {
    id: "binbirdirek", name: "Binbirdirek Sarnıcı", cat: "sarnic", lat: 41.00750, lng: 28.97444,
    area: "Sultanahmet", wiki: "Binbirdirek Sarnıcı", duration: 20, hours: { o: "09:00", c: "18:00" }, unsure: true,
    history: "4.-6. yüzyıllarda yapılan, İstanbul'un ikinci büyük kapalı sarnıcı. \"Binbir direk\" denmesine rağmen 224 sütunu var. Bugün etkinlik ve kafe mekânı olarak kullanılıyor.",
    hidden: ["Üst üste eklenmiş iki katlı sütunlar"]
  },
  {
    id: "arkeoloji", name: "İstanbul Arkeoloji Müzeleri", cat: "muze", lat: 41.01167, lng: 28.98139,
    area: "Gülhane", wiki: "İstanbul Arkeoloji Müzeleri", duration: 120, hours: { o: "09:00", c: "17:00" }, unsure: true,
    history: "Osman Hamdi Bey öncülüğünde 1891'de açılan, Türkiye'nin ilk müzesi. Arkeoloji Müzesi, Eski Şark Eserleri Müzesi ve 1472'de yapılan Çinili Köşk'ten oluşur.",
    hidden: ["İskender Lahdi", "Dünyanın bilinen en eski yazılı barış antlaşması: Kadeş Antlaşması tableti", "Kalenderhane'den çıkarılan freskler", "Çinili Köşk"],
    tips: ["Gülhane Parkı girişinin hemen yanında."]
  },
  {
    id: "kucukayasofya", name: "Küçük Ayasofya Camii", cat: "bizans", lat: 41.00278, lng: 28.97194,
    area: "Kumkapı yakını", wiki: "Küçük Ayasofya Camii", duration: 25, hours: "mosque",
    history: "Justinianus'un 527-536 yılları arasında yaptırdığı Sergios ve Bakhos Kilisesi. Ayasofya'dan önce yapıldığı için onun bir \"provası\" olduğu söylenir. 16. yüzyılın başında Babüssaade Ağası Hüseyin Ağa tarafından camiye çevrildi.",
    hidden: ["İç galerideki Grekçe yazıt kuşağı (Justinianus ve Theodora'ya ithaf)", "Avludaki medrese hücrelerinde kitapçılar ve çay bahçesi"],
    tips: ["Sokullu Camii'ne 5 dakika. İkisini birlikte gez."]
  },
  {
    id: "hipodrom", name: "Sultanahmet Meydanı (Hipodrom)", cat: "semt", lat: 41.00639, lng: 28.97556,
    area: "Sultanahmet", wiki: "Sultanahmet Meydanı", duration: 25, hours: "always",
    history: "Bizans'ın araba yarışları ve törenlerinin yapıldığı Hipodrom'un yeri. Meydanda üç anıt sıralanır: MÖ 15. yüzyıldan kalma Mısır Dikilitaşı, Delfi'den getirilen Yılanlı Sütun ve Örme Dikilitaş. Ucunda 1900'de Alman İmparatoru II. Wilhelm'in hediyesi Alman Çeşmesi var.",
    hidden: ["Dikilitaş kaidesindeki Bizans kabartmaları", "Yılanlı Sütun (yaklaşık 2500 yaşında)", "Alman Çeşmesi'nin kubbe içi mozaikleri"]
  },
  {
    id: "ibrahimpasa", name: "Türk ve İslam Eserleri Müzesi", cat: "muze", lat: 41.00630, lng: 28.97456,
    area: "Sultanahmet", wiki: "İbrahim Paşa Sarayı", duration: 60, hours: { o: "09:00", c: "18:00" }, unsure: true,
    history: "Kanuni'nin sadrazamı Pargalı İbrahim Paşa'nın 1520'lerde yapılan sarayı. Bugün dünyanın en önemli halı koleksiyonlarından birine sahip Türk ve İslam Eserleri Müzesi.",
    hidden: ["Halı koleksiyonu", "Etnografya bölümündeki Yörük çadırı"]
  },
  {
    id: "sogukcesme", name: "Soğukçeşme Sokağı", cat: "semt", lat: 41.00930, lng: 28.98020,
    area: "Sultanahmet", wiki: "Soğukçeşme Sokağı", duration: 10, hours: "always",
    history: "Ayasofya ile Topkapı Sarayı surları arasında kalan, renkli ahşap Osmanlı evleriyle sıralanmış dar sokak. 1980'lerde Çelik Gülersoy önderliğinde restore edildi.",
    hidden: ["Sur dibindeki ahşap evler", "Sokağın içindeki Roma dönemi sarnıcı"]
  },
  {
    id: "mahmut2", name: "II. Mahmud Türbesi", cat: "turbe", lat: 41.00850, lng: 28.97250,
    area: "Divanyolu", wiki: "II. Mahmud Türbesi", duration: 15, hours: { o: "09:00", c: "17:00" }, unsure: true,
    history: "1840'ta yapılan, ampir üslubundaki türbe. II. Mahmud'un yanı sıra Sultan Abdülaziz ve II. Abdülhamid de burada yatıyor. Hazîresinde birçok Osmanlı devlet adamının mezarı var.",
    hidden: ["Hazîredeki işlemeli mezar taşları"]
  },
  {
    id: "cemberlitas", name: "Çemberlitaş Sütunu", cat: "bizans", lat: 41.00861, lng: 28.97111,
    area: "Çemberlitaş", wiki: "Çemberlitaş Sütunu", duration: 5, hours: "always",
    history: "330 yılında İmparator I. Konstantin şehri başkent ilan ettiğinde diktirdi. Tepesinde bir zamanlar Konstantin'in heykeli vardı. Çatlamasın diye etrafına geçirilen demir çemberler yüzünden bu adı aldı.",
    hidden: ["Demir çemberler"]
  },
  {
    id: "haseki", name: "Haseki Hürrem Sultan Hamamı", cat: "saray", lat: 41.00715, lng: 28.97909,
    area: "Sultanahmet", wiki: "Haseki Hamamı", duration: 20, hours: { o: "08:00", c: "22:00" }, unsure: true,
    history: "Mimar Sinan'ın 1556'da Hürrem Sultan adına, Ayasofya ile Sultanahmet arasına yaptığı çifte hamam. 2011'deki restorasyondan sonra yeniden hamam olarak hizmet veriyor.",
    hidden: ["Kadınlar ve erkekler kısmının simetrik planı (dışarıdan)"],
    tips: ["Hamam hizmeti pahalı. Dışarıdan görmek de yeter."]
  },
  {
    id: "kapalicarsi", name: "Kapalıçarşı", cat: "carsi", lat: 41.01058, lng: 28.96793,
    area: "Beyazıt", wiki: "Kapalıçarşı", featured: true, duration: 60,
    hours: { o: "09:00", c: "19:00", closed: [0] },
    history: "Çekirdeğini Fatih Sultan Mehmed'in 1460'larda yaptırdığı Cevahir Bedesteni oluşturur. Zamanla 60'ı aşkın sokak ve binlerce dükkândan oluşan, dünyanın en eski ve en büyük kapalı çarşılarından biri haline geldi.",
    hidden: ["İç Bedesten (Cevahir Bedesteni)", "Zincirli Han", "Şark Kahvesi"],
    tips: ["Pazar kapalı."]
  },
  {
    id: "nuruosmaniye", name: "Nuruosmaniye Camii", cat: "cami", lat: 41.01028, lng: 28.97028,
    area: "Çemberlitaş", wiki: "Nuruosmaniye Camii", duration: 20, hours: "mosque",
    history: "1748'de I. Mahmud başlattı, 1755'te III. Osman tamamladı. İstanbul'daki ilk büyük Osmanlı barok camisi. Kapalıçarşı'nın bir kapısı doğrudan avluya açılır.",
    hidden: ["At nalı biçimli avlu", "Barok süslemeler"]
  },
  {
    id: "beyazit", name: "Beyazıt Camii", cat: "cami", lat: 41.01028, lng: 28.96528,
    area: "Beyazıt", wiki: "Bayezid Camii", duration: 20, hours: "mosque",
    history: "II. Bayezid tarafından 1501-1506 arasında yaptırıldı. İstanbul'da günümüze ulaşan en eski selatin (padişah) camisi. Avlusundaki sütunlar Bizans yapılarından getirildi.",
    hidden: ["Avludaki Bizans devşirme sütunlar", "Sahaflar Çarşısı (hemen yanında)"]
  },
  {
    id: "buyukvalidehan", name: "Büyük Valide Han", cat: "carsi", lat: 41.01381, lng: 28.96842,
    area: "Tahtakale", wiki: "Büyük Valide Han", duration: 20, hours: { o: "09:00", c: "18:00", closed: [0] }, unsure: true,
    history: "1651'de Kösem Sultan tarafından yaptırılan, İstanbul'un en büyük hanlarından biri. İçinde bir Bizans kulesinin kalıntısı var. Çatısı manzarasıyla meşhur.",
    hidden: ["Bizans kulesi kalıntısı", "Çatı manzarası (erişim kısıtlanmış olabilir)"]
  },
  {
    id: "suleymaniye", name: "Süleymaniye Camii", cat: "cami", lat: 41.01611, lng: 28.96389,
    area: "Süleymaniye", wiki: "Süleymaniye Camii", featured: true, duration: 45, hours: "mosque",
    history: "Kanuni Sultan Süleyman için Mimar Sinan'ın 1550-1557 arasında yaptığı külliye. Sinan, Şehzade'yi \"çıraklık\", Süleymaniye'yi \"kalfalık\", Selimiye'yi \"ustalık\" eserim diye anlatır. Külliyede medreseler, darüşşifa, imaret ve hamam var.",
    hidden: ["Kanuni ve Hürrem Sultan türbeleri (kıble tarafındaki hazîrede)", "Arka avludan Haliç ve Galata manzarası", "Kuru fasulyeciler sokağı"],
    tips: ["Gün batımında arka avlu muhteşem."]
  },
  {
    id: "kanunuturbe", name: "Kanuni ve Hürrem Sultan Türbeleri", cat: "turbe", lat: 41.01570, lng: 28.96447,
    area: "Süleymaniye", wiki: null, duration: 15, hours: { o: "09:00", c: "17:00" }, unsure: true,
    history: "Süleymaniye Camii'nin kıble tarafındaki hazîrede Mimar Sinan'ın yaptığı türbeler. Kanuni Sultan Süleyman'ın sekizgen türbesinin hemen yanında Hürrem Sultan'ın türbesi bulunur.",
    hidden: ["Hürrem Sultan türbesinin İznik çinileri"]
  },
  {
    id: "sinanturbe", name: "Mimar Sinan Türbesi", cat: "turbe", lat: 41.01724, lng: 28.96394,
    area: "Süleymaniye", wiki: null, duration: 10, hours: "always",
    history: "Mimar Sinan'ın kendisi için Süleymaniye'nin köşesine yaptığı mütevazı türbe. Sinan 1588'de vefat etti; en büyük eserinin dibinde yatıyor.",
    hidden: ["Türbenin üstündeki kitabe"]
  },
  {
    id: "rustempasa", name: "Rüstem Paşa Camii", cat: "cami", lat: 41.01759, lng: 28.96875,
    area: "Eminönü", wiki: "Rüstem Paşa Camii", featured: true, duration: 20, hours: "mosque",
    history: "Mimar Sinan'ın 1561-1563'te Kanuni'nin sadrazamı Rüstem Paşa için yaptığı cami. Dükkânların üstüne kurulmuştur. İçi baştan sona en kaliteli İznik çinileriyle kaplıdır.",
    hidden: ["Lale ve karanfil desenli İznik çinileri", "Sokaktan merdivenle çıkılan gizli giriş"],
    tips: ["Girişi zor bulunur, çarşının içindeki merdivenleri ara."]
  },
  {
    id: "misircarsisi", name: "Mısır Çarşısı", cat: "carsi", lat: 41.01639, lng: 28.97056,
    area: "Eminönü", wiki: "Mısır Çarşısı", duration: 40, hours: { o: "08:00", c: "19:30" }, unsure: true,
    history: "Yeni Cami külliyesinin parçası olarak 1660'larda tamamlandı. Yapımı Mısır vergileriyle karşılandığı için bu adı aldığı söylenir. Baharat, kuruyemiş ve lokum çarşısı.",
    hidden: ["Üst kattaki tarihi Pandeli lokantası"]
  },
  {
    id: "yenicami", name: "Yeni Cami", cat: "cami", lat: 41.01687, lng: 28.97214,
    area: "Eminönü", wiki: "Yeni Cami", duration: 20, hours: "mosque",
    history: "1597'de Safiye Sultan başlattı, 1665'te Turhan Hatice Sultan tamamladı. Eminönü meydanının simgesi. Hünkâr Kasrı'ndan padişahlar camiye geçerdi.",
    hidden: ["Hünkâr Kasrı", "Güvercinli meydan"]
  },
  {
    id: "bozdogan", name: "Bozdoğan Kemeri", cat: "bizans", lat: 41.01603, lng: 28.95548,
    area: "Saraçhane / Fatih", wiki: "Bozdoğan Kemeri", duration: 10, hours: "always",
    history: "Roma İmparatoru Valens döneminde 4. yüzyılda tamamlanan su kemeri. Şehre su taşıyan sistemin parçasıydı ve Osmanlı döneminde de kullanıldı. Bugün yaklaşık 900 metresi ayakta.",
    hidden: ["Altından geçen Atatürk Bulvarı'ndan kemerin yüksekliği"]
  },
  {
    id: "sehzade", name: "Şehzade Camii", cat: "cami", lat: 41.01379, lng: 28.95717,
    area: "Şehzadebaşı", wiki: "Şehzade Camii", duration: 20, hours: "mosque",
    history: "Kanuni'nin 1543'te ölen oğlu Şehzade Mehmed için Mimar Sinan'ın 1543-1548'de yaptığı cami. Sinan'ın \"çıraklık eserim\" dediği ilk büyük selatin camisi.",
    hidden: ["Hazîredeki çinili şehzade türbeleri"]
  },
  {
    id: "fatihcamii", name: "Fatih Camii ve Fatih Türbesi", cat: "cami", lat: 41.01972, lng: 28.94972,
    area: "Fatih", wiki: "Fatih Camii", featured: true, duration: 30, hours: "mosque",
    history: "Fatih Sultan Mehmed'in fetihten sonra 1463-1470 arasında yaptırdığı ilk büyük külliye. 1766 depreminde yıkıldı, III. Mustafa döneminde yeniden yapıldı. Fatih Sultan Mehmed'in türbesi hazîrededir.",
    hidden: ["Fatih Sultan Mehmed Türbesi", "Gülbahar Hatun Türbesi"]
  },
  {
    id: "hirkaiserif", name: "Hırka-i Şerif Camii", cat: "cami", lat: 41.02182, lng: 28.94178,
    area: "Fatih", wiki: "Hırka-i Şerif Camii", duration: 20, hours: "mosque",
    history: "Sultan Abdülmecid'in 1851'de yaptırdığı cami. Peygamber Efendimiz'in hırkası burada muhafaza edilir ve Ramazan ayında ziyarete açılır.",
    hidden: ["Hırka-i Şerif'in muhafaza edildiği oda"],
    tips: ["Hırka sadece Ramazan'da ziyarete açılır."]
  },
  {
    id: "yavuzselim", name: "Yavuz Selim Camii", cat: "cami", lat: 41.02660, lng: 28.95130,
    area: "Çarşamba / Fatih", wiki: "Yavuz Selim Camii", duration: 25, hours: "mosque",
    history: "Kanuni Sultan Süleyman babası Yavuz Sultan Selim adına yaptırdı, 1522'de tamamlandı. Haliç'e bakan yamaçta. Yavuz Sultan Selim'in türbesi caminin arkasındadır.",
    hidden: ["Yavuz Sultan Selim Türbesi", "Avludan Haliç manzarası"]
  },
  {
    id: "zeyrek", name: "Zeyrek Camii (Pantokrator)", cat: "bizans", lat: 41.01972, lng: 28.95722,
    area: "Zeyrek", wiki: "Zeyrek Camii", duration: 20, hours: "mosque",
    history: "II. Ioannes Komnenos ve eşi Eirene'nin 1118-1136 arasında yaptırdığı Pantokrator Manastırı'nın kilisesi. Fetihten sonra camiye çevrildi. Zeyrek bölgesi UNESCO Dünya Mirası alanında.",
    hidden: ["Yanyana üç kiliseden oluşan plan", "Zeyrek'in ahşap evleri"]
  },
  {
    id: "fethiye", name: "Fethiye Camii ve Müzesi (Pammakaristos)", cat: "bizans", lat: 41.02917, lng: 28.94639,
    area: "Çarşamba / Fatih", wiki: "Fethiye Camii", duration: 30, hours: "mosque",
    history: "12. yüzyılda yapılan Pammakaristos Kilisesi. 1456-1587 arasında Ortodoks Patrikhanesi oldu. III. Murad 1591'de Gürcistan ve Azerbaycan'ın fethi anısına camiye çevirdi ve adını \"Fethiye\" koydu. Yan şapeli 14. yüzyıl mozaikleriyle ünlü.",
    hidden: ["Yan şapelin kubbesindeki Pantokrator İsa mozaiği"]
  },
  {
    id: "mihrimahedirnekapi", name: "Mihrimah Sultan Camii (Edirnekapı)", cat: "cami", lat: 41.02917, lng: 28.93583,
    area: "Edirnekapı", wiki: "Mihrimah Sultan Camii (Edirnekapı)", duration: 20, hours: "mosque",
    history: "Mimar Sinan'ın Kanuni'nin kızı Mihrimah Sultan için şehrin en yüksek tepelerinden birine yaptığı cami. Duvarları adeta pencerelerden oluşur ve içi ışıl ışıldır. Rivayete göre 21 Mart'ta bu caminin arkasında güneş batarken Üsküdar'daki Mihrimah Camii'nin arkasından ay doğar.",
    hidden: ["Yüzlerce pencereden giren ışık", "21 Mart rivayeti"]
  },
  {
    id: "tekfur", name: "Tekfur Sarayı Müzesi", cat: "saray", lat: 41.03389, lng: 28.94028,
    area: "Edirnekapı", wiki: "Tekfur Sarayı", duration: 40, hours: { o: "09:00", c: "18:00", closed: [1] }, unsure: true,
    history: "13. yüzyılın sonunda yapılan, ayakta kalan nadir Bizans saraylarından biri. 18. yüzyılda çini atölyesi olarak kullanıldı. Restorasyondan sonra 2019'da müze olarak açıldı.",
    hidden: ["Tekfur Sarayı çinileri", "Surların üzerinden manzara"]
  },
  {
    id: "surlar", name: "Theodosius Surları (Edirnekapı)", cat: "kale", lat: 41.02950, lng: 28.93300,
    area: "Edirnekapı", wiki: "Konstantinopolis Surları", duration: 20, hours: "always",
    history: "5. yüzyılda II. Theodosius döneminde yapılan kara surları. Yaklaşık 1000 yıl şehri korudu; 1453'te Fatih Sultan Mehmed tarafından aşıldı. UNESCO Dünya Mirası.",
    hidden: ["Edirnekapı'daki fetih kitabesi"]
  },
  {
    id: "balat", name: "Balat: Merdivenli Yokuş ve renkli evler", cat: "semt", lat: 41.03000, lng: 28.94700, approx: true,
    area: "Balat", wiki: null, featured: true, duration: 45, hours: "always",
    history: "Haliç kıyısında, Rum, Yahudi ve Ermeni toplulukların yüzyıllarca birlikte yaşadığı semt. Renkli cumbalı evleri, Merdivenli Yokuş'u (Kiremit Caddesi civarı), antikacıları ve kafeleriyle İstanbul'un en fotojenik yerlerinden biri.",
    hidden: ["Merdivenli Yokuş", "Renkli evler", "Balat Antikacılar Çarşısı"],
    tips: ["Önerilen yürüyüş: Balat tramvay durağı (T5) → ara sokaklar → Kariye Sokağı → Kariye Camii → çay molası."],
    src: { who: "@gezginteknolog", text: "Merdivenli Yokuş'un renkli evleri, Balat Antikacılar Çarşısı." }
  },
  {
    id: "fenerrum", name: "Fener Rum Erkek Lisesi (Kırmızı Mektep)", cat: "semt", lat: 41.02921, lng: 28.94936,
    area: "Fener", wiki: "Fener Rum Erkek Lisesi", duration: 10, hours: "always",
    history: "Kökleri 1454'e uzanan okulun kızıl tuğlalı şato görünümlü binası 1881-1883 arasında yapıldı. Haliç'ten bakınca siluetin en dikkat çekici yapısı.",
    hidden: ["Aşağıdan, Haliç tarafından bakınca görünüş"],
    tips: ["Okul içine giriş yok, dış cepheden görülür."],
    src: { who: "@gezginteknolog", text: "Fener Rum Lisesi'nin dış cephesi." }
  },
  {
    id: "demirkilise", name: "Sveti Stefan (Demir Kilise)", cat: "bizans", lat: 41.03181, lng: 28.94969,
    area: "Balat sahili", wiki: "Sveti Stefan Kilisesi", duration: 20, hours: { o: "09:00", c: "17:00" }, unsure: true,
    history: "1898'de açılan Bulgar Ortodoks kilisesi. Parçaları Viyana'da dökme demirden üretildi, Tuna nehri ve Karadeniz yoluyla getirilip burada monte edildi. 2018'de restore edildi.",
    hidden: ["Tamamen demirden yapılmış iç mekân"],
    src: { who: "@gezginteknolog", text: "Sahildeki Demir Kilise." }
  },
  {
    id: "patrikhane", name: "Fener Rum Patrikhanesi", cat: "bizans", lat: 41.02922, lng: 28.95168,
    area: "Fener", wiki: "İstanbul Rum Ortodoks Patrikhanesi", duration: 20, hours: { o: "09:00", c: "16:30" }, unsure: true,
    history: "1601'den beri Fener'de bulunan Ortodoks Patrikhanesi. Aya Yorgi Kilisesi buradadır. Ana kapısı 1821'den beri kapalı tutulur.",
    hidden: ["1821'den beri kapalı tutulan orta kapı", "Aya Yorgi Kilisesi'nin ikonaları"]
  },
  {
    id: "eyupsultan", name: "Eyüp Sultan Camii ve Türbesi", cat: "turbe", lat: 41.04795, lng: 28.93379,
    area: "Eyüp", wiki: "Eyüp Sultan Camii", featured: true, duration: 40, hours: "mosque",
    history: "Peygamber Efendimiz'in sahabesi Ebu Eyyûb el-Ensârî, 7. yüzyıldaki İstanbul kuşatmasında burada şehit düştü. Fetihten sonra 1458'de türbe ve İstanbul'da fetihten sonra yapılan ilk cami inşa edildi. Bugünkü cami 1800'de III. Selim döneminde yeniden yapıldı.",
    hidden: ["Türbenin çinili duvarları", "Padişahların kılıç kuşanma törenlerinin yapıldığı yer"],
    tips: ["Pierre Loti'ye teleferikle çık."]
  },
  {
    id: "pierreloti", name: "Pierre Loti Tepesi", cat: "doga", lat: 41.05417, lng: 28.93583,
    area: "Eyüp", wiki: "Pierre Loti Tepesi", duration: 40, hours: "always",
    history: "Fransız yazar Pierre Loti'nin sık sık gelip oturduğu kahvehaneden adını alır. Haliç'in en güzel manzaralarından biri. Eyüp'ten teleferikle veya mezarlık içinden yürüyerek çıkılır.",
    hidden: ["Gün batımı manzarası"]
  },
  {
    id: "yedikule", name: "Yedikule Hisarı (Zindanları)", cat: "kale", lat: 40.99306, lng: 28.92333,
    area: "Yedikule", wiki: "Yedikule Zindanları", duration: 45, hours: { o: "09:00", c: "18:00", closed: [1] }, unsure: true,
    history: "Fatih Sultan Mehmed 1458'de kara surlarındaki 4 kuleye 3 kule daha ekleyerek bu hisarı yaptırdı. Hazine deposu ve zindan olarak kullanıldı; II. Osman 1622'de burada öldürüldü. Bizans'ın tören kapısı Altın Kapı da buradadır.",
    hidden: ["Altın Kapı", "Kulelerden Marmara manzarası", "Duvarlardaki mahkûm yazıları"]
  },

  // ───────── GALATA / BEYOĞLU / ŞİŞLİ ─────────
  {
    id: "galatakulesi", name: "Galata Kulesi", cat: "kale", lat: 41.02563, lng: 28.97415,
    area: "Galata", wiki: "Galata Kulesi", featured: true, duration: 40, hours: { o: "08:30", c: "23:00" }, unsure: true,
    history: "Cenevizliler tarafından 1348'de yapıldı. Osmanlı döneminde yangın gözetleme kulesi oldu. 17. yüzyılda Hezarfen Ahmed Çelebi'nin buradan Üsküdar'a uçtuğu rivayet edilir.",
    hidden: ["Teras manzarası", "Hezarfen Ahmed Çelebi rivayeti"],
    tips: ["Kuyruk uzun olabilir; sabah erken git."]
  },
  {
    id: "kamondo", name: "Kamondo Merdivenleri", cat: "semt", lat: 41.02397, lng: 28.97378,
    area: "Karaköy", wiki: "Kamondo Merdivenleri", duration: 5, hours: "always",
    history: "19. yüzyılın sonlarında Yahudi banker Kamondo ailesi tarafından yaptırılan, kıvrımlı yapısıyla ünlü merdivenler. Bankalar Caddesi'ni Galata'ya bağlar.",
    hidden: ["Üstten çekilen kıvrım fotoğrafı"]
  },
  {
    id: "yeralti", name: "Yeraltı Camii", cat: "cami", lat: 41.02253, lng: 28.97648,
    area: "Karaköy", wiki: "Yeraltı Camii", duration: 15, hours: "mosque",
    history: "Bizans döneminde Haliç'e gerilen zincirin bağlandığı Galata kalesinin alt katıydı. 1757'de camiye çevrildi. Alçak tavanı ve sütun ormanıyla çok farklı bir atmosferi var. İçinde sahabeye atfedilen makamlar bulunur.",
    hidden: ["Sahabeye atfedilen makamlar", "Alçak tonozlar ve sütunlar"]
  },
  {
    id: "arapcamii", name: "Arap Camii", cat: "bizans", lat: 41.02444, lng: 28.97083,
    area: "Galata / Karaköy", wiki: "Arap Camii", duration: 15, hours: "mosque",
    history: "14. yüzyılda Dominiken rahiplerince yapılan, İstanbul'da gotik mimarinin nadir örneği olan bir kiliseydi. Endülüs'ten gelen Müslümanların burada ibadet etmesiyle \"Arap Camii\" adını aldı. Minaresi eski çan kulesi.",
    hidden: ["Çan kulesinden dönüştürülmüş minare"]
  },
  {
    id: "kilicalipasa", name: "Kılıç Ali Paşa Camii", cat: "cami", lat: 41.02637, lng: 28.98093,
    area: "Tophane", wiki: "Kılıç Ali Paşa Camii", duration: 20, hours: "mosque",
    history: "Kaptan-ı Derya Kılıç Ali Paşa için Mimar Sinan'ın 1580'de yaptığı külliye. Planı Ayasofya'nın küçük bir yorumu gibidir. Yanındaki hamam da restore edildi.",
    hidden: ["Ayasofya'yı andıran plan"]
  },
  {
    id: "nusretiye", name: "Nusretiye Camii", cat: "cami", lat: 41.02733, lng: 28.98316,
    area: "Tophane", wiki: "Nusretiye Camii", duration: 15, hours: "mosque",
    history: "II. Mahmud'un 1823-1826 arasında Kirkor Balyan'a yaptırdığı barok-ampir cami. Adını (\"zafer\") Yeniçeri Ocağı'nın kaldırılmasından alır.",
    hidden: ["İnce, yüksek minareler"]
  },
  {
    id: "mevlevihane", name: "Galata Mevlevihanesi", cat: "muze", lat: 41.02803, lng: 28.97512,
    area: "Tünel / Beyoğlu", wiki: "Galata Mevlevihanesi", duration: 40, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "1491'de kurulan, İstanbul'un ilk Mevlevihanesi. Bugün Mevlevîlik kültürünü anlatan müze ve semâhane. Belirli günlerde sema töreni yapılır.",
    hidden: ["Semâhane", "Hazîredeki sikke biçimli mezar taşları", "Şair Şeyh Galib'in kabri"]
  },
  {
    id: "pera", name: "Pera Müzesi", cat: "muze", lat: 41.03181, lng: 28.97519,
    area: "Tepebaşı / Beyoğlu", wiki: "Pera Müzesi", duration: 60, hours: { o: "10:00", c: "19:00", closed: [1] }, unsure: true,
    history: "Suna ve İnan Kıraç Vakfı tarafından 2005'te açıldı. Oryantalist resim koleksiyonunda Osman Hamdi Bey'in ünlü \"Kaplumbağa Terbiyecisi\" tablosu bulunur.",
    hidden: ["Kaplumbağa Terbiyecisi", "Anadolu ağırlık ve ölçüleri koleksiyonu"]
  },
  {
    id: "stantuan", name: "St. Antuan Kilisesi", cat: "bizans", lat: 41.03228, lng: 28.97720,
    area: "İstiklal Caddesi", wiki: "Sent Antuan Latin Katolik Kilisesi", duration: 15, hours: { o: "08:00", c: "19:30" }, unsure: true,
    history: "1906-1912 arasında mimar Giulio Mongeri tarafından neo-gotik tarzda yapıldı. İstanbul'un en büyük Katolik kilisesi.",
    hidden: ["Kırmızı tuğla neo-gotik cephe", "Vitraylar"]
  },

  // ───────── BOĞAZ ─────────
  {
    id: "dolmabahce", name: "Dolmabahçe Sarayı", cat: "saray", lat: 41.03944, lng: 29.00167,
    area: "Beşiktaş", wiki: "Dolmabahçe Sarayı", featured: true, duration: 120,
    hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Sultan Abdülmecid'in 1843-1856 arasında Balyan ailesine yaptırdığı saray. Atatürk 10 Kasım 1938'de saat 09.05'te burada vefat etti; odasındaki saatler bu saatte durdurulmuştur.",
    hidden: ["Atatürk'ün vefat ettiği oda", "Muayede Salonu'ndaki dev avize", "Kristal merdiven"],
    tips: ["Pazartesi kapalı. Rehberli turlarla gezilir."]
  },
  {
    id: "yildizparki", name: "Yıldız Parkı", cat: "doga", lat: 41.04833, lng: 29.01556,
    area: "Beşiktaş", wiki: "Yıldız Parkı", duration: 60, hours: "always",
    history: "Yıldız Sarayı'nın korusu olan büyük park. Malta Köşkü ve Çadır Köşkü gibi Osmanlı köşkleriyle şehrin ortasında bir yeşil alan.",
    hidden: ["Malta Köşkü", "Çadır Köşkü", "Gölet"]
  },
  {
    id: "ortakoy", name: "Ortaköy Camii (Büyük Mecidiye)", cat: "cami", lat: 41.04733, lng: 29.02681,
    area: "Ortaköy", wiki: "Büyük Mecidiye Camii", featured: true, duration: 20, hours: "mosque",
    history: "Sultan Abdülmecid için Nigoğos Balyan'ın 1854-1856'da yaptığı neo-barok cami. Köprüyle birlikte İstanbul'un en çok fotoğraflanan karelerinden biri.",
    hidden: ["Köprüyle birlikte klasik fotoğraf karesi"],
    tips: ["Kumpir ve waffle tezgâhları hemen yanında."]
  },
  {
    id: "rumelihisari", name: "Rumeli Hisarı", cat: "kale", lat: 41.08472, lng: 29.05611,
    area: "Sarıyer", wiki: "Rumeli Hisarı", featured: true, duration: 60, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Fatih Sultan Mehmed fetihten önce, 1452'de Boğaz'ı kontrol etmek için yaklaşık 4 ayda yaptırdı. \"Boğazkesen\" olarak da anılır.",
    hidden: ["Kulelerden Boğaz manzarası", "Karşıdaki Anadolu Hisarı"]
  },
  {
    id: "emirgan", name: "Emirgan Korusu", cat: "doga", lat: 41.10833, lng: 29.05250,
    area: "Sarıyer", wiki: "Emirgân Korusu", duration: 60, hours: "always",
    history: "Boğaz'ın en büyük korularından biri. Nisan'daki Lale Festivali ile ünlü. İçinde Sarı, Pembe ve Beyaz köşkler var.",
    hidden: ["Nisan'da lale bahçeleri", "Pembe Köşk"]
  },
  {
    id: "anadoluhisari", name: "Anadolu Hisarı", cat: "kale", lat: 41.08214, lng: 29.06703,
    area: "Beykoz", wiki: "Anadolu Hisarı", duration: 30, hours: "always", unsure: true,
    history: "14. yüzyılın sonunda Yıldırım Bayezid tarafından \"Güzelce Hisar\" adıyla yaptırıldı. Boğaz'ın Anadolu yakasındaki ilk Osmanlı kalesi.",
    hidden: ["Göksu Deresi ağzı"]
  },
  {
    id: "hidivkasri", name: "Hıdiv Kasrı", cat: "saray", lat: 41.10500, lng: 29.07380,
    area: "Çubuklu / Beykoz", wiki: "Hidiv Kasrı", duration: 45, hours: { o: "09:00", c: "22:00" }, unsure: true,
    history: "1907'de Mısır'ın son hıdivi Abbas Hilmi Paşa için yapılan art nouveau köşk. Koru içinde, Boğaz'a hâkim bir tepede. Bugün restoran ve kafe olarak kullanılıyor.",
    hidden: ["Gül bahçesi", "Kule"]
  },
  {
    id: "beylerbeyi", name: "Beylerbeyi Sarayı", cat: "saray", lat: 41.04260, lng: 29.03990,
    area: "Üsküdar", wiki: "Beylerbeyi Sarayı", duration: 60, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Sultan Abdülaziz'in 1861-1865'te Sarkis Balyan'a yaptırdığı yazlık saray. Boğaz kıyısındaki deniz köşkleriyle ünlü.",
    hidden: ["Havuzlu Salon", "Deniz köşkleri"],
    tips: ["Pazartesi kapalı."]
  },
  {
    id: "kuzguncuk", name: "Kuzguncuk", cat: "semt", lat: 41.03667, lng: 29.02972,
    area: "Üsküdar", wiki: "Kuzguncuk", duration: 45, hours: "always",
    history: "Cami, kilise ve sinagogun yan yana durduğu, renkli ahşap evleriyle ünlü Boğaz köyü. Birçok diziye mekân oldu.",
    hidden: ["Yan yana duran cami ve kilise", "İcadiye Caddesi'nin renkli evleri", "Bostan"]
  },

  // ───────── ÜSKÜDAR / KADIKÖY / ADALAR ─────────
  {
    id: "kizkulesi", name: "Kız Kulesi", cat: "kale", lat: 41.02111, lng: 29.00417,
    area: "Üsküdar (deniz)", wiki: "Kız Kulesi", featured: true, duration: 60, hours: { o: "09:00", c: "18:00" }, unsure: true,
    history: "Kökeni Bizans dönemine uzanan, Boğaz'ın ortasındaki küçük adacıktaki kule. Bugünkü yapı Osmanlı döneminde yenilendi. Kapsamlı restorasyondan sonra 2023'te müze olarak açıldı.",
    hidden: ["Kule terasından 360° manzara", "Restorasyonda bulunan cam zemin altındaki kalıntılar"],
    tips: ["Salacak veya Karaköy'den kalkan teknelerle gidilir."]
  },
  {
    id: "mihrimahuskudar", name: "Mihrimah Sultan Camii (Üsküdar)", cat: "cami", lat: 41.02679, lng: 29.01598,
    area: "Üsküdar İskele", wiki: "Mihrimah Sultan Camii (Üsküdar)", duration: 20, hours: "mosque",
    history: "Mimar Sinan'ın 1546-1548'de Mihrimah Sultan için yaptığı, İskele Camii olarak da bilinen cami. Edirnekapı'daki Mihrimah Camii ile aralarındaki güneş-ay rivayetiyle bilinir.",
    hidden: ["Önündeki şadırvan ve çifte revak"]
  },
  {
    id: "semsipasa", name: "Şemsi Paşa Camii", cat: "cami", lat: 41.02594, lng: 29.01137,
    area: "Üsküdar sahil", wiki: "Şemsi Paşa Camii", duration: 15, hours: "mosque",
    history: "Mimar Sinan'ın 1580-1581'de vezir Şemsi Ahmed Paşa için yaptığı, deniz kıyısındaki küçük cami. Kuşların kubbesine konmadığı rivayet edildiği için \"Kuşkonmaz Camii\" diye de anılır.",
    hidden: ["Kuşkonmaz rivayeti", "Denize sıfır avlu"]
  },
  {
    id: "atikvalide", name: "Atik Valide Camii", cat: "cami", lat: 41.01894, lng: 29.02364,
    area: "Üsküdar", wiki: "Eski Valide Camii", duration: 25, hours: "mosque",
    history: "Mimar Sinan'ın 1583'te Nurbanu Sultan için yaptığı külliye. Sinan'ın son büyük eserlerinden biri.",
    hidden: ["Mihrap duvarındaki İznik çinileri", "Sakin avlu"]
  },
  {
    id: "camlica", name: "Çamlıca Camii ve Büyük Çamlıca Tepesi", cat: "doga", lat: 41.02752, lng: 29.06837,
    area: "Üsküdar", wiki: "Büyük Çamlıca Tepesi", duration: 60, hours: "always",
    history: "Büyük Çamlıca Tepesi İstanbul'un en yüksek noktalarından biri ve şehrin iki yakasını birden gören bir seyir yeri. Hemen yakınındaki Çamlıca Camii 2019'da açıldı ve Türkiye'nin en büyük camisi.",
    hidden: ["İki yakayı birden gören panorama", "Çamlıca Camii'nin içindeki dev avize"]
  },
  {
    id: "haydarpasa", name: "Haydarpaşa Garı", cat: "saray", lat: 40.99614, lng: 29.01860,
    area: "Kadıköy", wiki: "Haydarpaşa Garı", duration: 15, hours: "always",
    history: "1906-1908 arasında Alman mimarlar tarafından Bağdat Demiryolu'nun başlangıç noktası olarak yapıldı. Denize sıfır neo-klasik binası İstanbul'un simgelerinden.",
    hidden: ["Kadıköy vapurundan görünüşü"]
  },
  {
    id: "moda", name: "Moda Sahili", cat: "doga", lat: 40.98117, lng: 29.02547,
    area: "Kadıköy", wiki: "Moda, Kadıköy", duration: 45, hours: "always",
    history: "Kadıköy'ün denize uzanan burnu. Sahil yürüyüş yolu, çay bahçeleri ve tarihi Moda İskelesi ile gün batımı için en sevilen yerlerden.",
    hidden: ["Moda İskelesi", "Gün batımı"]
  },
  {
    id: "buyukada", name: "Büyükada ve Aya Yorgi Tepesi", cat: "doga", lat: 40.85035, lng: 29.11956,
    area: "Adalar", wiki: "Büyükada", duration: 300, hours: "always",
    history: "Adalar'ın en büyüğü. Motorlu araç yerine elektrikli araçlar ve bisikletle gezilir. Yücetepe'deki Aya Yorgi Kilisesi her yıl binlerce kişinin dilek için çıktığı bir ziyaret yeri.",
    hidden: ["Aya Yorgi Kilisesi'ne çıkan yokuş ve manzara", "Köşkler"],
    tips: ["Kabataş veya Bostancı'dan vapurla gidilir. Tam gün ayır."]
  },
  {
    id: "belgrad", name: "Belgrad Ormanı", cat: "doga", lat: 41.19470, lng: 28.95140,
    area: "Sarıyer / Eyüp", wiki: "Belgrad Ormanı", duration: 180, hours: "always",
    history: "İstanbul'un akciğeri sayılan büyük orman. İçinde Osmanlı döneminde şehre su sağlayan bentler bulunur. Yürüyüş ve koşu parkurlarıyla ünlü.",
    hidden: ["Osmanlı bentleri (Büyük Bent, Topuzlu Bent)"],
    tips: ["Şehir merkezinden uzak, toplu taşımayla 1 saat+."]
  },
  {
    id: "gulhane", name: "Gülhane Parkı", cat: "doga", lat: 41.01222, lng: 28.98000,
    area: "Sultanahmet", wiki: "Gülhane Parkı", duration: 30, hours: "always",
    history: "Topkapı Sarayı'nın dış bahçesiydi. 1839'da Tanzimat Fermanı burada okundu. 1912'de halka açık park oldu. Nisan'da lalelerle dolar.",
    hidden: ["Gotlar Sütunu (Roma dönemi)", "Sarayburnu ucundaki çay bahçesi"]
  },

  // ───────── MOLA DURAKLARI ─────────
  {
    id: "vefabozacisi", name: "Vefa Bozacısı", cat: "mola", lat: 41.01532, lng: 28.95842,
    area: "Vefa", wiki: "Vefa Bozacısı", duration: 15, hours: { o: "08:00", c: "23:00" }, unsure: true,
    history: "1876'dan beri boza yapılan tarihi dükkân. Atatürk'ün boza içtiği bardak hâlâ sergileniyor.",
    hidden: ["Atatürk'ün bardağı"], tips: ["Kalenderhane'ye 5 dakika."]
  },
  {
    id: "erzincanli", name: "Kuru fasulyeciler (Süleymaniye)", cat: "mola", lat: 41.01551, lng: 28.96327,
    area: "Süleymaniye", wiki: null, duration: 40, hours: { o: "08:00", c: "21:00" }, unsure: true,
    history: "Süleymaniye Camii'nin hemen yanındaki, eski medrese odalarının karşısında sıralanan tarihi kuru fasulye lokantaları.",
    hidden: []
  },
  {
    id: "hafizmustafa", name: "Hafız Mustafa 1864 (Sirkeci)", cat: "mola", lat: 41.01601, lng: 28.97336,
    area: "Sirkeci", wiki: null, duration: 20, hours: { o: "08:00", c: "23:00" }, unsure: true,
    history: "1864'ten beri lokum ve tatlı yapan tarihi tatlıcı.", hidden: []
  },
  {
    id: "hacibekir", name: "Ali Muhiddin Hacı Bekir (Eminönü)", cat: "mola", lat: 41.01579, lng: 28.97352,
    area: "Eminönü", wiki: null, duration: 10, hours: { o: "08:00", c: "20:00" }, unsure: true,
    history: "1777'den beri lokum yapan tarihi şekerci. Lokumun mucidi olarak anılır.", hidden: []
  },
  {
    id: "pandeli", name: "Pandeli (Mısır Çarşısı üstü)", cat: "mola", lat: 41.01714, lng: 28.97118,
    area: "Eminönü", wiki: null, duration: 60, hours: { o: "12:00", c: "18:00", closed: [0] }, unsure: true,
    history: "1901'den beri hizmet veren, Mısır Çarşısı girişinin üstündeki turkuaz çinili tarihi lokanta.", hidden: ["Turkuaz çinili salonlar"]
  },
  {
    id: "kariyecay", name: "Kariye karşısında çay molası", cat: "mola", lat: 41.03135, lng: 28.93960, approx: true,
    area: "Edirnekapı", wiki: null, duration: 20, hours: "always",
    history: "Kariye Camii'nin karşısındaki kafelerde çay molası.", hidden: [],
    src: { who: "@gezginteknolog", text: "Balat'ta gazoz molası veya caminin karşısında çay." }
  },
  {
    id: "balatkafe", name: "Balat sokak kafeleri (gazoz molası)", cat: "mola", lat: 41.03050, lng: 28.94850, approx: true,
    area: "Balat", wiki: null, duration: 20, hours: "always",
    history: "Balat'ın renkli ara sokaklarındaki küçük kafeler. Rotanın ortasında gazoz molası için.", hidden: [],
    src: { who: "@gezginteknolog", text: "Balat'ta gazoz molası." }
  },
  {
    id: "mandabatmaz", name: "Mandabatmaz", cat: "mola", lat: 41.03276, lng: 28.97617,
    area: "İstiklal", wiki: null, duration: 15, hours: { o: "10:00", c: "23:00" }, unsure: true,
    history: "İstiklal Caddesi'nin ara sokağında, koyu köpüklü Türk kahvesiyle ünlü küçük kahveci.", hidden: []
  },
  {
    id: "gulluoglu", name: "Karaköy Güllüoğlu", cat: "mola", lat: 41.02489, lng: 28.98096,
    area: "Karaköy", wiki: null, duration: 20, hours: { o: "08:00", c: "22:00" }, unsure: true,
    history: "1949'dan beri Karaköy'de baklava yapan tarihi baklavacı.", hidden: []
  },
  {
    id: "pierrelotikahve", name: "Pierre Loti Kahvesi", cat: "mola", lat: 41.05430, lng: 28.93560, approx: true,
    area: "Eyüp", wiki: null, duration: 30, hours: { o: "08:00", c: "23:00" }, unsure: true,
    history: "Haliç manzarası eşliğinde tepedeki tarihi kahvede çay molası.", hidden: []
  },
  // ───────── EK: DAHA FAZLA TARİHİ YAPI ─────────
  {
    id: "zalmahmut", name: "Zal Mahmud Paşa Camii", cat: "cami", lat: 41.04478, lng: 28.93582,
    area: "Eyüp", wiki: "Zal Mahmud Paşa Camii", duration: 20, hours: "mosque",
    history: "Mimar Sinan'ın vezir Zal Mahmud Paşa ve eşi Şah Sultan için yaptığı külliye. Eğimli arazide iki farklı seviyede kurulmuş avlularıyla Sinan'ın arazi kullanımındaki ustalığını gösterir.",
    hidden: ["Farklı seviyelerdeki iki avlu", "Zal Mahmud Paşa ve Şah Sultan'ın türbesi"]
  },
  {
    id: "fenariisa", name: "Molla Fenari İsa Camii (Lips Manastırı)", cat: "bizans", lat: 41.01538, lng: 28.94400,
    area: "Fatih", wiki: "Fenari İsa Camii", duration: 20, hours: "mosque",
    history: "10. yüzyılın başında Bizans komutanı Konstantinos Lips tarafından yaptırılan manastır kilisesi. 13. yüzyılda yanına ikinci bir kilise eklendi. 15. yüzyılın sonunda camiye çevrildi ve Molla Fenari'nin torunlarına atfen bu adı aldı.",
    hidden: ["Dış cephedeki Bizans tuğla süslemeleri", "Yan yana iki kiliseden oluşan yapı"]
  },
  {
    id: "bodrum", name: "Bodrum Camii (Myrelaion)", cat: "bizans", lat: 41.00861, lng: 28.95556,
    area: "Laleli", wiki: "Bodrum Camii", duration: 15, hours: "mosque",
    history: "10. yüzyılda İmparator Romanos Lekapenos'un yaptırdığı Myrelaion Manastırı'nın kilisesi. Altındaki alt yapı yüzünden \"Bodrum\" denir. 16. yüzyılın başında Mesih Paşa tarafından camiye çevrildi.",
    hidden: ["Caminin altındaki bodrum katı", "Yakınındaki dev Bizans rotondası (bugün alışveriş merkezinin altında)"]
  },
  {
    id: "gulcamii", name: "Gül Camii", cat: "bizans", lat: 41.02682, lng: 28.95618,
    area: "Ayakapı / Fatih", wiki: "Gül Camii", duration: 20, hours: "mosque",
    history: "Bizans döneminden kalma bir kilise. Rivayete göre İstanbul fethedildiğinde kilise bayram için güllerle süslenmişti; bu yüzden camiye çevrildiğinde \"Gül Camii\" adını aldı.",
    hidden: ["İçerideki bir evliyaya atfedilen makam", "Haliç kıyısından yükselen yüksek kubbe"]
  },
  {
    id: "mahmutpasa", name: "Mahmud Paşa Camii", cat: "cami", lat: 41.01112, lng: 28.97133,
    area: "Mahmutpaşa / Eminönü", wiki: "Mahmud Paşa Camii", duration: 15, hours: "mosque",
    history: "Fatih'in veziriazamı Mahmud Paşa tarafından 1462-1463'te yaptırıldı. Fetihten sonra İstanbul'da yapılan ilk büyük camilerden biri. Çevresindeki çarşı semtine adını verdi.",
    hidden: ["Arkadaki Mahmud Paşa Türbesi'nin çini mozaik kaplamaları"]
  },
  {
    id: "atikmustafa", name: "Atik Mustafa Paşa Camii ve Hz. Câbir Makamı", cat: "bizans", lat: 41.03860, lng: 28.94400,
    area: "Ayvansaray", wiki: "Atik Mustafa Paşa Camii", duration: 15, hours: "mosque",
    history: "Bizans döneminde kilise olan yapı, 16. yüzyılın başında Atik Mustafa Paşa tarafından camiye çevrildi. Hemen yanında, 7. yüzyıldaki kuşatmada şehit düştüğüne inanılan sahabe Câbir bin Abdullah'a atfedilen makam bulunur.",
    hidden: ["Hz. Câbir makamı", "Haç planlı Bizans yapısı"]
  },
  {
    id: "piyalepasa", name: "Piyale Paşa Camii", cat: "cami", lat: 41.04460, lng: 28.96600,
    area: "Kasımpaşa", wiki: "Piyale Paşa Camii", duration: 20, hours: "mosque",
    history: "Kaptan-ı Derya Piyale Paşa için 1573'te tamamlanan cami. Tek büyük kubbe yerine altı kubbeyle örtülmesi Osmanlı mimarisinde çok nadir görülür.",
    hidden: ["Altı kubbeli örtü sistemi", "Minarenin kıble duvarının ortasında olması"]
  },
  {
    id: "sumbulefendi", name: "Sümbül Efendi Camii", cat: "bizans", lat: 41.00340, lng: 28.92860,
    area: "Kocamustafapaşa", wiki: "Sümbül Efendi Camii", duration: 15, hours: "mosque",
    history: "Bizans döneminde bir manastır kilisesiydi; II. Bayezid döneminde Koca Mustafa Paşa tarafından camiye çevrildi. Halveti şeyhi Sümbül Efendi'nin türbesi buradadır.",
    hidden: ["Sümbül Efendi Türbesi", "Avludaki asırlık ağaçlar"]
  },
  {
    id: "kanlikilise", name: "Kanlı Kilise (Moğolların Meryemi)", cat: "bizans", lat: 41.02972, lng: 28.94889,
    area: "Fener", wiki: "Kanlı Kilise", duration: 15, hours: { o: "09:00", c: "16:00" }, unsure: true,
    history: "13. yüzyılda Bizans prensesi Maria Palaiologina tarafından yaptırıldı. Fatih Sultan Mehmed'in fermanıyla kilise olarak kalmasına izin verildi; fetihten önceki dönemden beri hiç camiye çevrilmeden ibadete açık kalan tek Bizans kilisesi.",
    hidden: ["Fatih'in fermanı rivayeti", "Fener Rum Lisesi'nin hemen arkasındaki dar sokak"]
  },
  {
    id: "rummehmed", name: "Rum Mehmed Paşa Camii", cat: "cami", lat: 41.02465, lng: 29.01086,
    area: "Üsküdar", wiki: "Rum Mehmed Paşa Camii", duration: 15, hours: "mosque",
    history: "1471'de Fatih'in veziri Rum Mehmed Paşa tarafından yaptırıldı. Üsküdar'ın en eski camilerinden biri; yüksek kasnaklı kubbesiyle Bizans etkisi taşır.",
    hidden: ["Bizans etkili yüksek kubbe kasnağı"]
  },
  {
    id: "yenivalide", name: "Yeni Valide Camii", cat: "cami", lat: 41.02479, lng: 29.01511,
    area: "Üsküdar", wiki: "Yeni Valide Camii", duration: 20, hours: "mosque",
    history: "III. Ahmed'in annesi Gülnuş Emetullah Sultan için 1708-1710'da yapıldı. Valide Sultan'ın türbesi üstü açık, kafesli bir türbedir; vasiyeti üzerine yağmur ve güneş mezarına değsin istenmiş.",
    hidden: ["Üstü açık kafes türbe", "Avludaki sebil"]
  },
  {
    id: "ayazma", name: "Ayazma Camii", cat: "cami", lat: 41.02266, lng: 29.00888,
    area: "Üsküdar", wiki: "Ayazma Camii", duration: 15, hours: "mosque",
    history: "III. Mustafa'nın 1760-1761'de annesi Mihrişah Kadın ve kardeşi için yaptırdığı barok cami. Adını yakınındaki kutsal su kaynağından (ayazma) alır.",
    hidden: ["Barok taş süslemeler", "Merdivenli giriş"]
  },
  {
    id: "selimiye", name: "Selimiye Camii (Üsküdar)", cat: "cami", lat: 41.00965, lng: 29.01635,
    area: "Selimiye / Üsküdar", wiki: null, duration: 15, hours: "mosque",
    history: "III. Selim tarafından 1801-1805 arasında Selimiye Kışlası'nın yanında yaptırıldı. Osmanlı barok ve ampir üslubunun geçiş dönemi eserlerinden.",
    hidden: ["Hünkâr kasrı"]
  },
  {
    id: "yildizcamii", name: "Yıldız Hamidiye Camii", cat: "cami", lat: 41.04941, lng: 29.00994,
    area: "Beşiktaş", wiki: "Yıldız Camii", duration: 15, hours: "mosque",
    history: "II. Abdülhamid tarafından 1886'da Yıldız Sarayı'nın yanına yaptırıldı. Gotik ve Osmanlı motiflerini birleştiren cephesi ve saat kulesiyle dikkat çeker. Padişahın cuma selamlığı törenleri burada yapılırdı.",
    hidden: ["Saat kulesi", "Tavandaki yıldız motifleri"]
  },
  {
    id: "bebekcamii", name: "Bebek Camii", cat: "cami", lat: 41.07667, lng: 29.04389,
    area: "Bebek", wiki: "Bebek Camii", duration: 10, hours: "mosque",
    history: "1913'te Mimar Kemaleddin tarafından Birinci Ulusal Mimarlık üslubunda yapıldı. Bebek sahilinin simgelerinden.",
    hidden: ["Denize sıfır konumu"]
  },
  {
    id: "aynalikavak", name: "Aynalıkavak Kasrı", cat: "saray", lat: 41.03792, lng: 28.95532,
    area: "Hasköy", wiki: "Aynalıkavak Kasrı", duration: 30, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Haliç kıyısındaki Tersane Sarayı'ndan günümüze kalan tek yapı. Bugünkü hali 18. yüzyılın sonunda III. Selim döneminde yenilendi. Besteci de olan III. Selim'in anısına içinde Türk müziği aletleri sergileniyor.",
    hidden: ["Müzik aletleri sergisi", "Tavan ve pencere süslemeleri"]
  },
  {
    id: "kucuksu", name: "Küçüksu Kasrı", cat: "saray", lat: 41.07833, lng: 29.06472,
    area: "Beykoz", wiki: "Küçüksu Kasrı", duration: 40, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Sultan Abdülmecid için Nigoğos Balyan'ın 1857'de yaptığı, Boğaz'ın kıyısındaki barok köşk. Padişahların kısa dinlenme ve av gezileri için kullanılırdı.",
    hidden: ["Denize bakan cephe ve merdivenler"]
  },
  {
    id: "ihlamur", name: "Ihlamur Kasrı", cat: "saray", lat: 41.05075, lng: 29.00117,
    area: "Beşiktaş", wiki: "Ihlamur Kasrı", duration: 30, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Sultan Abdülmecid'in 1855'te yaptırdığı Merasim ve Maiyet köşklerinden oluşan küçük kasır. Ihlamur ağaçlarıyla dolu bahçesi şehrin ortasında sakin bir mola yeri.",
    hidden: ["Bahçedeki çay bahçesi", "Merasim Köşkü'nün tavanları"]
  },
  {
    id: "cagaloglu", name: "Cağaloğlu Hamamı", cat: "saray", lat: 41.01060, lng: 28.97560,
    area: "Cağaloğlu", wiki: "Cağaloğlu Hamamı", duration: 20, hours: { o: "08:00", c: "22:00" }, unsure: true,
    history: "I. Mahmud tarafından 1741'de yaptırılan, İstanbul'un son büyük Osmanlı hamamlarından biri. Birçok film ve klipte yer aldı.",
    hidden: ["Göbek taşı ve kubbedeki ışık delikleri"],
    tips: ["Hamam hizmeti ücretli, girişten bakmak da mümkün."]
  },
  {
    id: "sirkeci", name: "Sirkeci Garı", cat: "saray", lat: 41.01497, lng: 28.97646,
    area: "Sirkeci", wiki: "Sirkeci Garı", duration: 15, hours: "always",
    history: "1890'da Alman mimar August Jasmund tarafından yapılan gar. Efsanevi Orient Express'in son durağıydı. İçinde küçük bir demiryolu müzesi var.",
    hidden: ["Orient Express anısına restoran", "Vitraylı büyük pencereler"]
  },
  {
    id: "arasta", name: "Arasta Çarşısı", cat: "carsi", lat: 41.00520, lng: 28.97720, approx: true,
    area: "Sultanahmet", wiki: null, duration: 20, hours: { o: "09:00", c: "19:00" }, unsure: true,
    history: "Sultanahmet Camii külliyesinin gelir getirmesi için 17. yüzyılda yapılan sıra dükkânlar. Bugün halı, çini ve el sanatları satılan sakin bir çarşı.",
    hidden: ["Mozaik Müzesi'nin girişi çarşının içinde"]
  },
  {
    id: "mozaikmuzesi", name: "Büyük Saray Mozaikleri Müzesi", cat: "muze", lat: 41.00444, lng: 28.97667,
    area: "Sultanahmet", wiki: "Büyük Saray Mozaikleri Müzesi", duration: 30, hours: { o: "09:00", c: "17:00" }, unsure: true,
    history: "Bizans'ın Büyük Sarayı'na ait 5.-6. yüzyıl taban mozaiklerinin yerinde sergilendiği müze. Av sahneleri, hayvanlar ve günlük hayat tasvirleri var.",
    hidden: ["Kartalla yılanın mücadele sahnesi", "Fil ile aslan mozaiği"]
  },
  {
    id: "panorama", name: "Panorama 1453 Tarih Müzesi", cat: "muze", lat: 41.01818, lng: 28.92053,
    area: "Topkapı", wiki: "Panorama 1453 Tarih Müzesi", duration: 45, hours: { o: "09:00", c: "18:00" }, unsure: true,
    history: "2009'da açılan, İstanbul'un fethini 360 derecelik dev bir panorama resmiyle anlatan müze. Fethin yapıldığı surların hemen yanında.",
    hidden: ["Kubbe altındaki 360° fetih resmi"]
  },
  {
    id: "rahmikoc", name: "Rahmi M. Koç Müzesi", cat: "muze", lat: 41.04227, lng: 28.94926,
    area: "Hasköy", wiki: "Rahmi M. Koç Müzesi", duration: 120, hours: { o: "10:00", c: "17:00", closed: [1] }, unsure: true,
    history: "1994'te tarihi Lengerhane (çapa dökümhanesi) binasında açılan sanayi müzesi. Denizaltı, uçak, tren, klasik otomobil ve gemi koleksiyonuyla çocuklu-çocuksuz herkesin sevdiği bir yer.",
    hidden: ["İçine girilebilen denizaltı", "Tarihi Lengerhane binası"]
  },
  {
    id: "miniaturk", name: "Miniatürk", cat: "muze", lat: 41.06000, lng: 28.94861,
    area: "Sütlüce", wiki: "Miniatürk", duration: 60, hours: { o: "09:00", c: "18:00" }, unsure: true,
    history: "2003'te açılan, Türkiye ve Osmanlı coğrafyasından yüzden fazla yapının küçük modellerinin sergilendiği açık hava müzesi.",
    hidden: ["Ayasofya ve Sümela modelleri"]
  },
  {
    id: "denizmuzesi", name: "İstanbul Deniz Müzesi", cat: "muze", lat: 41.04167, lng: 29.00556,
    area: "Beşiktaş", wiki: "İstanbul Deniz Müzesi", duration: 60, hours: { o: "09:00", c: "17:00", closed: [1] }, unsure: true,
    history: "Türkiye'nin en büyük denizcilik müzesi. Padişahların kullandığı saltanat kayıkları ve dünyada ayakta kalan tek orijinal kadırga burada sergileniyor.",
    hidden: ["Saltanat kayıkları", "Kadırga-i Hümayun"]
  },
  {
    id: "istmodern", name: "İstanbul Modern", cat: "muze", lat: 41.02600, lng: 28.98294,
    area: "Karaköy", wiki: "İstanbul Modern", duration: 90, hours: { o: "10:00", c: "18:00", closed: [1] }, unsure: true,
    history: "2004'te açılan, Türkiye'nin ilk modern ve çağdaş sanat müzesi. 2023'te Renzo Piano'nun tasarladığı yeni binasına taşındı. Terası Boğaz'a bakar.",
    hidden: ["Çatı terası", "Kafede Boğaz manzarası"]
  },
  {
    id: "resimheykel", name: "İstanbul Resim ve Heykel Müzesi", cat: "muze", lat: 41.02785, lng: 28.98430,
    area: "Tophane", wiki: "İstanbul Resim ve Heykel Müzesi", duration: 60, hours: { o: "10:00", c: "18:00", closed: [1] }, unsure: true,
    history: "1937'de Atatürk'ün isteğiyle kurulan, Türkiye'nin ilk resim ve heykel müzesi. Yeni binasında Osman Hamdi, Hoca Ali Rıza gibi ressamların eserleri var.",
    hidden: ["Osman Hamdi Bey eserleri"]
  },
  {
    id: "sakipsabanci", name: "Sakıp Sabancı Müzesi (Atlı Köşk)", cat: "muze", lat: 41.09912, lng: 29.05370,
    area: "Emirgan", wiki: "Sakıp Sabancı Müzesi", duration: 75, hours: { o: "10:00", c: "18:00", closed: [1] }, unsure: true,
    history: "Boğaz kıyısındaki Atlı Köşk'te 2002'de açılan müze. Hat sanatı koleksiyonu ve dünyaca ünlü sanatçıların geçici sergileriyle tanınır. Bahçesi ve kafesi çok güzel.",
    hidden: ["Hat koleksiyonu", "Bahçedeki Boğaz manzaralı kafe"]
  },
  {
    id: "masumiyet", name: "Masumiyet Müzesi", cat: "muze", lat: 41.03087, lng: 28.97980,
    area: "Çukurcuma", wiki: "Masumiyet Müzesi", duration: 60, hours: { o: "10:00", c: "18:00", closed: [1] }, unsure: true,
    history: "Orhan Pamuk'un aynı adlı romanındaki hikâyeyi nesnelerle anlatan, yazarın kendi kurduğu müze (2012). Romanın kahramanı Füsun'un 4213 sigara izmariti duvarda sergilenir.",
    hidden: ["4213 sigara izmariti duvarı", "Romandan sahne kutuları"]
  },
  {
    id: "saltgalata", name: "SALT Galata (Osmanlı Bankası)", cat: "kitap", lat: 41.02381, lng: 28.97346,
    area: "Bankalar Caddesi / Karaköy", wiki: null, duration: 45, hours: { o: "10:00", c: "18:00", closed: [1] }, unsure: true,
    history: "Alexandre Vallaury'nin 1892'de tasarladığı Osmanlı Bankası genel merkez binası. Bugün araştırma kütüphanesi, sergiler, kitapçı ve kafesiyle SALT Galata. Eski banka kasalarını görebilirsin.",
    hidden: ["Bodrumdaki eski banka kasaları", "Ücretsiz araştırma kütüphanesi"],
    insta: true
  },
  {
    id: "yoros", name: "Yoros Kalesi", cat: "kale", lat: 41.17861, lng: 29.09444,
    area: "Anadolu Kavağı", wiki: "Yoros Kalesi", duration: 60, hours: "always",
    history: "Boğaz'ın Karadeniz'e açıldığı noktada, Bizans ve Ceneviz dönemlerinden kalma kale. Boğaz'ın Karadeniz'le buluştuğu yeri en güzel buradan görürsün.",
    hidden: ["Karadeniz ve Boğaz'ın birleştiği manzara"],
    tips: ["Uzak. Eminönü'nden Boğaz turu vapuruyla Anadolu Kavağı'na gidip yokuşu çıkabilirsin."]
  },
  {
    id: "botter", name: "Botter Apartmanı", cat: "semt", lat: 41.02922, lng: 28.97540,
    area: "İstiklal Caddesi", wiki: "Botter Apartmanı", duration: 5, hours: "always",
    history: "Saray terzisi Jean Botter için Raimondo D'Aronco'nun 1900-1901'de yaptığı, İstanbul'daki ilk art nouveau yapı. Uzun yıllar harap kaldıktan sonra restore edildi.",
    hidden: ["Cephedeki art nouveau demir ve taş süslemeler"], insta: true
  },
  {
    id: "misirapt", name: "Mısır Apartmanı", cat: "semt", lat: 41.03250, lng: 28.97667,
    area: "İstiklal Caddesi", wiki: "Mısır Apartmanı", duration: 5, hours: "always",
    history: "Mimar Hovsep Aznavur'un 1910'da yaptığı art nouveau apartman. Bugün galeriler ve çatısında manzaralı mekânlar var.",
    hidden: ["Çatı katındaki manzara"]
  },
  {
    id: "narmanli", name: "Narmanlı Han", cat: "semt", lat: 41.02920, lng: 28.97494,
    area: "İstiklal Caddesi", wiki: "Narmanlı Han", duration: 15, hours: { o: "10:00", c: "22:00" }, unsure: true,
    history: "1831'de Rus elçiliği olarak yapıldı. Sonraları yazar Ahmet Hamdi Tanpınar gibi sanatçıların yaşadığı bir han oldu. Restorasyondan sonra avlusuyla yeniden canlandı.",
    hidden: ["İç avlu"]
  },
  {
    id: "cicekpasaji", name: "Çiçek Pasajı", cat: "semt", lat: 41.03394, lng: 28.97792,
    area: "İstiklal Caddesi", wiki: "Çiçek Pasajı", duration: 15, hours: "always",
    history: "1876'da \"Cité de Péra\" adıyla yapılan pasaj. Adını Rus göçmeni çiçekçi kadınlardan aldığı anlatılır. Bugün meyhaneleriyle ünlü.",
    hidden: ["Cam tavan", "Yanındaki Balık Pazarı"], insta: true
  },
  {
    id: "istiklal", name: "İstiklal Caddesi ve Nostaljik Tramvay", cat: "semt", lat: 41.03417, lng: 28.97889,
    area: "Beyoğlu", wiki: "İstiklal Caddesi", featured: true, duration: 60, hours: "always",
    history: "Osmanlı döneminde \"Cadde-i Kebir\" denen, Taksim'den Tünel'e uzanan 1,4 km'lik cadde. Kırmızı nostaljik tramvay, pasajlar, kiliseler ve 19. yüzyıl binalarıyla İstanbul'un en canlı caddesi.",
    hidden: ["Kırmızı nostaljik tramvay", "Ara sokaklardaki pasajlar"], insta: true,
    tips: ["Tünel tarafında dünyanın en eski ikinci metrosu olan Tünel füniküleri (1875) var."]
  },
  {
    id: "atlaspasaji", name: "Atlas Pasajı ve Sinema Müzesi", cat: "muze", lat: 41.03422, lng: 28.97931,
    area: "İstiklal Caddesi", wiki: "Atlas Pasajı", duration: 45, hours: { o: "10:00", c: "19:00", closed: [1] }, unsure: true,
    history: "1870'lerde yapılan tarihi pasaj ve içindeki Atlas Sineması. Restorasyondan sonra İstanbul Sinema Müzesi de burada açıldı.",
    hidden: ["Tarihi Atlas Sineması salonu", "Yeşilçam hatıraları"]
  },
  {
    id: "galatakoprusu", name: "Galata Köprüsü", cat: "semt", lat: 41.02000, lng: 28.97306,
    area: "Eminönü – Karaköy", wiki: "Galata Köprüsü", duration: 20, hours: "always",
    history: "Haliç üzerinde Eminönü ile Karaköy'ü bağlayan köprü; ilki 1845'te yapıldı, bugünkü 1994'te açıldı. Üstündeki oltacılar ve gün batımında Süleymaniye silueti İstanbul'un klasiği.",
    hidden: ["Oltacılar", "Gün batımında Süleymaniye silueti"], insta: true
  },
  {
    id: "kumbaraci", name: "Kumbaracı Yokuşu", cat: "semt", lat: 41.02836, lng: 28.97695,
    area: "Galata / Cihangir", wiki: null, duration: 10, hours: "always",
    history: "Galata'dan Tophane'ye inen, renkli binaları, küçük kafeleri ve atölyeleriyle fotoğrafçıların sevdiği dik yokuş.",
    hidden: ["Yokuş boyunca küçük atölyeler"], insta: true
  },
  {
    id: "cukurcuma", name: "Çukurcuma Antikacıları", cat: "semt", lat: 41.03163, lng: 28.98055,
    area: "Beyoğlu", wiki: "Çukurcuma", duration: 40, hours: "always",
    history: "Dar sokaklarında antikacılar, eskiciler, vintage dükkânları ve küçük kafelerle dolu tarihi Beyoğlu mahallesi.",
    hidden: ["Eski fotoğraf ve kartpostal satan dükkânlar"], insta: true
  },
  {
    id: "cihangir", name: "Cihangir", cat: "semt", lat: 41.03181, lng: 28.98583,
    area: "Beyoğlu", wiki: "Cihangir", duration: 40, hours: "always",
    history: "Sanatçıların ve yazarların mahallesi olarak bilinen, kafeleri, kedileri ve Boğaz manzaralı parkıyla bohem semt. Cihangir Camii'nin önünden Boğaz manzarası açılır.",
    hidden: ["Cihangir Parkı", "Cihangir Camii önünden Boğaz manzarası"], insta: true
  },
  {
    id: "arnavutkoy", name: "Arnavutköy", cat: "semt", lat: 41.06704, lng: 29.04414,
    area: "Beşiktaş", wiki: null, duration: 45, hours: "always",
    history: "Boğaz kıyısında ahşap yalıları ve sıra sıra 19. yüzyıl ahşap evleriyle ünlü köy. Sahilde balık restoranları, ara sokaklarda renkli evler var.",
    hidden: ["Arka sokaklardaki ahşap evler", "Sahildeki yalılar"], insta: true
  },
  {
    id: "yeldegirmeni", name: "Yeldeğirmeni Duvar Resimleri", cat: "semt", lat: 40.99639, lng: 29.02667,
    area: "Kadıköy", wiki: "Yeldeğirmeni, Kadıköy", duration: 40, hours: "always",
    history: "Kadıköy'ün eski mahallelerinden. Bina cephelerine yapılan dev duvar resimleri (mural), küçük kafeleri ve sanat atölyeleriyle sokak sanatı rotası.",
    hidden: ["Dev duvar resimleri", "Ara sokak kafeleri"], insta: true
  },
  {
    id: "fethipasa", name: "Fethi Paşa Korusu", cat: "doga", lat: 41.03150, lng: 29.02550,
    area: "Üsküdar", wiki: "Fethipaşa Korusu", duration: 45, hours: "always",
    history: "Boğaz'a bakan yamaçta, Kuzguncuk ile Paşalimanı arasında büyük bir koru. Tepesindeki kafeden köprü ve Avrupa yakası manzarası.",
    hidden: ["Tepedeki kafeden Boğaz manzarası"]
  },
  {
    id: "validebag", name: "Validebağ Korusu", cat: "doga", lat: 41.01503, lng: 29.04577,
    area: "Altunizade / Üsküdar", wiki: "Validebağ Korusu", duration: 45, hours: "always",
    history: "Üsküdar'ın içinde büyük bir yeşil alan. İçinde Sultan Abdülaziz döneminden kalma Adile Sultan Kasrı bulunur.",
    hidden: ["Adile Sultan Kasrı"]
  },
  {
    id: "kuzguncukbostan", name: "Kuzguncuk Bostanı", cat: "doga", lat: 41.03477, lng: 29.03181,
    area: "Kuzguncuk", wiki: null, duration: 20, hours: "always",
    history: "Kuzguncuk'un ortasında, mahalle halkının koruduğu tarihi bostan. Şehrin ortasında köy havası.",
    hidden: []
  },
  {
    id: "macka", name: "Maçka Parkı", cat: "doga", lat: 41.04406, lng: 28.99367,
    area: "Nişantaşı / Maçka", wiki: "Maçka Demokrasi Parkı", duration: 30, hours: "always",
    history: "Nişantaşı ile Dolmabahçe arasındaki vadide büyük park. Üstünden Maçka Teleferiği geçer.",
    hidden: ["Maçka–Taşkışla teleferiği"]
  },
  {
    id: "bebek", name: "Bebek Sahili ve Parkı", cat: "doga", lat: 41.07584, lng: 29.04379,
    area: "Bebek", wiki: null, duration: 40, hours: "always",
    history: "Boğaz'ın en sevilen koylarından. Sahil yürüyüşü, kafeleri ve badem ezmesiyle ünlü.",
    hidden: ["Bebek Camii önünden koy manzarası"], insta: true
  },
  {
    id: "heybeliada", name: "Heybeliada", cat: "doga", lat: 40.87500, lng: 29.08944,
    area: "Adalar", wiki: "Heybeliada", duration: 240, hours: "always",
    history: "Adalar'ın ikinci büyüğü. Çam ormanları, Ruhban Okulu, Deniz Lisesi ve sakin sokaklarıyla Büyükada'dan daha sakin bir gün için ideal.",
    hidden: ["Ruhban Okulu tepesi", "Çam koruları"],
    tips: ["Kabataş veya Bostancı'dan vapurla gidilir."]
  },

  // ───────── KİTAPÇILAR / SAHAFLAR / KÜTÜPHANELER ─────────
  {
    id: "sahaflar", name: "Sahaflar Çarşısı", cat: "kitap", lat: 41.01023, lng: 28.96614,
    area: "Beyazıt", wiki: "Sahaflar Çarşısı", featured: true, duration: 30, hours: { o: "09:00", c: "19:00" }, unsure: true,
    history: "Kökü Bizans dönemindeki kitap ve kâğıt pazarına kadar uzanan, dünyanın en eski kitap çarşılarından biri. Osmanlı'dan beri sahafların yeri. Ortasında ilk Türk matbaacısı İbrahim Müteferrika'nın büstü var.",
    hidden: ["İbrahim Müteferrika büstü", "Eski Osmanlıca kitaplar ve hat levhaları"], insta: true,
    tips: ["Beyazıt Camii'nin hemen yanında, Kapalıçarşı'ya bağlanır."]
  },
  {
    id: "akmar", name: "Akmar Pasajı (Kadıköy sahafları)", cat: "kitap", lat: 40.98905, lng: 29.02327,
    area: "Kadıköy", wiki: "Akmar Pasajı", duration: 30, hours: { o: "10:00", c: "20:00" }, unsure: true,
    history: "Kadıköy'ün sahaf, plak, çizgi roman ve fanzin pasajı. İkinci el kitap meraklılarının uğrak yeri.",
    hidden: ["Plakçılar", "Eski çizgi romanlar"]
  },
  {
    id: "nailkitabevi", name: "Nail Kitabevi Kafe", cat: "kitap", lat: 41.03546, lng: 29.03007,
    area: "Kuzguncuk", wiki: null, duration: 40, hours: { o: "09:00", c: "21:00" }, unsure: true,
    history: "Kuzguncuk'un renkli evlerinden birinde, kitapların arasında kahve içilen küçük kitabevi-kafe. Instagram'da en çok paylaşılan kitapçılardan.",
    hidden: ["Kitap dolu iç mekân ve bahçe"], insta: true
  },
  {
    id: "robinson", name: "Robinson Crusoe 389", cat: "kitap", lat: 41.02378, lng: 28.97335,
    area: "Karaköy", wiki: null, duration: 20, hours: { o: "10:00", c: "20:00" }, unsure: true,
    history: "Tavana kadar uzanan raflarıyla ünlü, İstanbul'un en sevilen bağımsız kitapçılarından biri.",
    hidden: ["Tavana kadar raflar"], insta: true
  },
  {
    id: "mephisto", name: "Mephisto Kitabevi & Kafe", cat: "kitap", lat: 41.03430, lng: 28.97949,
    area: "İstiklal Caddesi", wiki: null, duration: 20, hours: { o: "10:00", c: "23:00" }, unsure: true,
    history: "İstiklal Caddesi'nin klasik kitapçı-kafelerinden. Kitaplara bakıp üst katta çay-kahve molası verebilirsin.",
    hidden: []
  },
  {
    id: "minoa", name: "Minoa Pera", cat: "kitap", lat: 41.02994, lng: 28.97331,
    area: "Tepebaşı", wiki: null, duration: 30, hours: { o: "09:00", c: "22:00" }, unsure: true,
    history: "Tarihi bir Pera binasında kitapçı ve kafe. Yüksek tavanları ve kitap raflarıyla fotoğraflık bir mekân.",
    hidden: [], insta: true
  },
  {
    id: "pandora", name: "Pandora Kitabevi", cat: "kitap", lat: 41.04961, lng: 28.98829,
    area: "Nişantaşı", wiki: null, duration: 20, hours: { o: "10:00", c: "20:00" }, unsure: true,
    history: "Nişantaşı'nda uzun yıllardır hizmet veren, edebiyat ve yabancı dil kitaplarıyla bilinen bağımsız kitapçı.",
    hidden: []
  },
  {
    id: "suleymaniyekutup", name: "Süleymaniye Yazma Eser Kütüphanesi", cat: "kitap", lat: 41.01573, lng: 28.96286,
    area: "Süleymaniye", wiki: "Süleymaniye Yazma Eser Kütüphanesi", duration: 20, hours: { o: "08:30", c: "16:30", closed: [0, 6] }, unsure: true,
    history: "Süleymaniye Külliyesi'nin medreselerinde, dünyanın en zengin el yazması koleksiyonlarından birini barındıran kütüphane.",
    hidden: ["Medrese avlusu"]
  },
  {
    id: "ataturkkitapligi", name: "Atatürk Kitaplığı", cat: "kitap", lat: 41.03915, lng: 28.98947,
    area: "Taksim / Gümüşsuyu", wiki: "Atatürk Kitaplığı", duration: 30, hours: { o: "09:00", c: "19:00" }, unsure: true,
    history: "Mimar Sedat Hakkı Eldem'in tasarladığı, 1976'da açılan şehir kütüphanesi. Osmanlı dönemi gazete, harita ve kartpostal koleksiyonuyla ünlü; okuma salonu Boğaz'a bakar.",
    hidden: ["Boğaz manzaralı okuma salonu"]
  },

  // ───────── KAFELER / LEZZET DURAKLARI ─────────
  {
    id: "kurukahveci", name: "Kurukahveci Mehmet Efendi", cat: "mola", lat: 41.01653, lng: 28.97021,
    area: "Tahtakale", wiki: "Kurukahveci Mehmet Efendi", duration: 10, hours: { o: "09:00", c: "19:00", closed: [0] }, unsure: true,
    history: "1871'den beri Mısır Çarşısı'nın yanında Türk kahvesi kavuran tarihi dükkân. Önündeki kuyruk ve taze kahve kokusu meşhurdur.",
    hidden: ["Taze kahve kokusu ve kuyruk"], insta: true
  },
  {
    id: "balikekmek", name: "Eminönü Balık Ekmek Tekneleri", cat: "mola", lat: 41.01780, lng: 28.97050, approx: true,
    area: "Eminönü", wiki: null, duration: 30, hours: "always",
    history: "Galata Köprüsü'nün Eminönü ayağında, sallanan süslü teknelerde pişen balık ekmek ve yanında turşu suyu. İstanbul klasiği.",
    hidden: ["Turşu suyu tezgâhları"], insta: true
  },
  {
    id: "sultanahmetkofte", name: "Tarihi Sultanahmet Köftecisi", cat: "mola", lat: 41.00803, lng: 28.97686,
    area: "Sultanahmet", wiki: "Sultanahmet Köftecisi", duration: 40, hours: { o: "11:00", c: "22:00" }, unsure: true,
    history: "1920'den beri Divanyolu'nda köfte ve piyaz yapan tarihi lokanta.", hidden: []
  },
  {
    id: "haciabdullah", name: "Hacı Abdullah Lokantası", cat: "mola", lat: 41.03528, lng: 28.98028,
    area: "Beyoğlu", wiki: "Hacı Abdullah Lokantası", duration: 50, hours: { o: "11:00", c: "22:00" }, unsure: true,
    history: "1888'den beri hizmet veren, Osmanlı mutfağı yemekleri ve rengârenk komposto kavanozlarıyla ünlü lokanta.",
    hidden: ["Vitrindeki komposto kavanozları"], insta: true
  },
  {
    id: "lades", name: "Lades Menemen", cat: "mola", lat: 41.03396, lng: 28.98118,
    area: "Beyoğlu", wiki: null, duration: 30, hours: { o: "08:00", c: "22:00" }, unsure: true,
    history: "Beyoğlu'nun ara sokağında, menemeni ile meşhur esnaf lokantası.", hidden: []
  },
  {
    id: "koska", name: "Koska Helvacısı (İstiklal)", cat: "mola", lat: 41.02941, lng: 28.97508,
    area: "İstiklal Caddesi", wiki: null, duration: 10, hours: { o: "09:00", c: "22:00" }, unsure: true,
    history: "1907'den beri helva ve lokum yapan köklü tatlıcının İstiklal şubesi.", hidden: []
  },
  {
    id: "karabatak", name: "Karabatak", cat: "mola", lat: 41.02530, lng: 28.97927,
    area: "Karaköy", wiki: null, duration: 30, hours: { o: "08:00", c: "20:00" }, unsure: true,
    history: "Karaköy'ün ara sokağında, sokağa taşan masalarıyla bilinen kahveci.", hidden: [], insta: true
  },
  {
    id: "mavra", name: "Mavra", cat: "mola", lat: 41.02737, lng: 28.97578,
    area: "Galata", wiki: null, duration: 30, hours: { o: "09:00", c: "23:00" }, unsure: true,
    history: "Galata Kulesi'ne yakın Serdar-ı Ekrem Caddesi'nde, eski eşyalarla döşenmiş, rahat bir kafe.", hidden: [], insta: true
  },
  {
    id: "kizilkayalar", name: "Kızılkayalar (Islak Hamburger)", cat: "mola", lat: 41.03618, lng: 28.98468,
    area: "Taksim", wiki: null, duration: 10, hours: "always",
    history: "Taksim Meydanı'nda, buharda bekletilen ünlü \"ıslak hamburger\"in adresi.", hidden: []
  },
  {
    id: "kanaat", name: "Kanaat Lokantası", cat: "mola", lat: 41.02583, lng: 29.01652,
    area: "Üsküdar", wiki: "Kanaat Lokantası", duration: 50, hours: { o: "07:00", c: "23:00" }, unsure: true,
    history: "1933'ten beri Üsküdar'da hizmet veren, sulu yemekleri ve muhallebileriyle ünlü esnaf lokantası.", hidden: []
  },
  {
    id: "fazilbey", name: "Fazıl Bey'in Türk Kahvesi", cat: "mola", lat: 40.99039, lng: 29.02476,
    area: "Kadıköy Çarşı", wiki: null, duration: 20, hours: { o: "08:00", c: "22:00" }, unsure: true,
    history: "Kadıköy çarşısının ortasında, 1920'lerden beri köpüklü Türk kahvesiyle ünlü kahveci.", hidden: [], insta: true
  },
  {
    id: "baylan", name: "Baylan Pastanesi", cat: "mola", lat: 40.99043, lng: 29.02367,
    area: "Kadıköy", wiki: "Baylan Pastanesi", duration: 30, hours: { o: "07:00", c: "22:00" }, unsure: true,
    history: "1923'ten beri Kadıköy'de hizmet veren tarihi pastane. Meşhur tatlısı \"Kup Griye\".", hidden: ["Kup Griye"]
  },
  {
    id: "aliusta", name: "Meşhur Dondurmacı Ali Usta", cat: "mola", lat: 40.98157, lng: 29.02283,
    area: "Moda", wiki: null, duration: 15, hours: { o: "10:00", c: "24:00" }, unsure: true,
    history: "Moda sahilinin önünde kuyruk olan meşhur dondurmacı. Dondurmanı alıp sahilde yürü.", hidden: [], insta: true
  },
  {
    id: "modacay", name: "Moda Çay Bahçesi", cat: "mola", lat: 40.98077, lng: 29.02080,
    area: "Moda", wiki: null, duration: 40, hours: { o: "08:00", c: "23:00" }, unsure: true,
    history: "Moda burnunda, denize bakan çay bahçesi. Gün batımında tarihi yarımada silueti karşında.", hidden: ["Gün batımında yarımada silueti"], insta: true
  },
  {
    id: "kronotrop", name: "Kronotrop (Moda)", cat: "mola", lat: 40.98600, lng: 29.02583,
    area: "Moda", wiki: null, duration: 20, hours: { o: "08:00", c: "21:00" }, unsure: true,
    history: "İstanbul'un üçüncü dalga kahve akımının öncülerinden olan kahveci.", hidden: []
  },
  {
    id: "cinaralti", name: "Çengelköy Tarihi Çınaraltı", cat: "mola", lat: 41.05030, lng: 29.05238,
    area: "Çengelköy", wiki: null, duration: 40, hours: { o: "07:00", c: "24:00" }, unsure: true,
    history: "Asırlık çınarın altında, denize sıfır çay ocağı. Simit ve çayla Boğaz'ın en klasik kahvaltı molalarından.", hidden: ["Asırlık çınar"], insta: true
  }

];

// Instagram'da çok paylaşılan yerler
["balat","galatakulesi","kamondo","ortakoy","kuzguncuk","sogukcesme","fenerrum","pierreloti","moda","kizkulesi","yerebatan","camlica","rustempasa","demirkilise","buyukvalidehan","vefabozacisi","hafizmustafa","pandeli","mandabatmaz","gulluoglu","kursunluhan","asilsoy","sultanahmet","ayasofya","kariye","suleymaniye","emirgan","hidivkasri"]
  .forEach(id => { const p = window.PLACES.find(x => x.id === id); if (p) p.insta = true; });

// Hazır rota önerileri
window.ROUTES = [
  { id: "balat", name: "Balat → Kariye yürüyüşü", desc: "@gezginteknolog'un rotası: renkli sokaklar, Bizans mozaikleri, çay molası",
    stops: ["demirkilise", "fenerrum", "balat", "balatkafe", "hirami", "fethiye", "kariye", "kariyecay"] },
  { id: "yarimada", name: "Tarihi Yarımada klasikleri", desc: "Sultanahmet çevresi, tamamı yürüyerek",
    stops: ["sultanahmet", "hipodrom", "ayasofya", "yerebatan", "darphane", "topkapi", "gulhane"] },
  { id: "sinan", name: "Mimar Sinan izinde", desc: "Şehzade'den (çıraklık) Süleymaniye'ye (kalfalık) Sinan'ın eserleri",
    stops: ["sehzade", "kalenderhane", "vefabozacisi", "suleymaniye", "sinanturbe", "erzincanli", "rustempasa", "sokullu"] },
  { id: "bizans", name: "Gizli Bizans", desc: "Camiye çevrilmiş kiliseler ve sarnıçlar",
    stops: ["kucukayasofya", "sokullu", "serefiye", "kalenderhane", "zeyrek", "hirami", "fethiye", "kariye"] },
  { id: "galata", name: "Galata ve Karaköy", desc: "Hanlar, gotik bir cami, kule ve baklava",
    stops: ["kursunluhan", "yeralti", "arapcamii", "kamondo", "galatakulesi", "mevlevihane", "gulluoglu"] },
  { id: "uskudar", name: "Üsküdar sahili", desc: "Sinan camileri ve Kız Kulesi manzarası",
    stops: ["mihrimahuskudar", "semsipasa", "kizkulesi", "atikvalide"] },
  { id: "kitap", name: "Kitap kurdu rotası", desc: "Sahaflar, kitapçılar ve kitap kafeler (Avrupa yakası)",
    stops: ["sahaflar", "suleymaniyekutup", "saltgalata", "robinson", "minoa", "mephisto", "atlaspasaji"] },
  { id: "beyoglu", name: "Beyoğlu'nun Instagram'lık köşeleri", desc: "Art nouveau binalar, pasajlar, antikacılar, kafeler",
    stops: ["galatakulesi", "mavra", "kumbaraci", "botter", "narmanli", "cicekpasaji", "masumiyet", "cukurcuma", "cihangir"] },
  { id: "kadikoy", name: "Kadıköy – Moda", desc: "Sokak sanatı, sahaflar, tarihi pastane ve Moda'da gün batımı",
    stops: ["yeldegirmeni", "fazilbey", "akmar", "baylan", "kronotrop", "aliusta", "modacay", "moda"] }
];
