// Uzun tarihçeler, gizli detaylar ve kaynaklar. data.js'teki kısa bilgilerin üzerine yazılır.
// "Rivayet" diye başlayanlar halk arasında anlatılan, kesinliği olmayan hikâyelerdir.
(() => {
const SRC = {
  aaSokullu: { t: "Anadolu Ajansı: Sokullu'daki Hacerülesved parçaları", u: "https://m.aa.com.tr/tr/kultur-sanat/sokullu-mehmet-pasa-camisinde-cennetten-gelen-parcalar-korunuyor/2554527" },
  arkHaber: { t: "Arkeolojik Haber: Hacerülesved parçaları", u: "https://www.arkeolojikhaber.com/haber-sokullu-mehmet-pasa-camisini-hacerulesved-tasi-parcalari-susluyor-33557/" },
  hacliTas: { t: "İslam ve İhsan: Süleymaniye'deki haçlı taşın sırrı", u: "https://www.islamveihsan.com/suleymaniyedeki-hacli-tasin-sirri.html" },
  ahiTezcan: { t: "N. Tezcan, Evliya Çelebi'nin Rüyasındaki Cami (Bilkent)", u: "https://repository.bilkent.edu.tr/server/api/core/bitstreams/2ff343f9-5302-4980-a52a-b239e0534026/content" },
  ahiSumbul: { t: "Sümbül Sokak: Ahî Çelebi Camii", u: "https://sumbulsokak.com/ahi-celebi-camii/" },
  rustemKabe: { t: "Mihmandar: Rüstem Paşa Camii çinileri", u: "https://mihmandar.org/makaleler/turkiye-nin-en-zengin-cini-koleksiyonu-rustem-pasa-camii-nde-848" },
  kademTDV: { t: "TDV İslam Ansiklopedisi: Kadem-i Şerif", u: "https://islamansiklopedisi.org.tr/kadem-i-serif" },
  milliSaraylar: { t: "Milli Saraylar İdaresi", u: "https://www.millisaraylar.gov.tr/" },
  muzeGov: { t: "T.C. Kültür ve Turizm Bakanlığı müzeleri", u: "https://muze.gov.tr/" },
  pera: { t: "Pera Müzesi", u: "https://www.peramuzesi.org.tr/" },
  rmk: { t: "Rahmi M. Koç Müzesi", u: "https://www.rmk-museum.org.tr/" },
  istModern: { t: "İstanbul Modern", u: "https://www.istanbulmodern.org/" },
  masumiyet: { t: "Masumiyet Müzesi", u: "https://www.masumiyetmuzesi.org/" },
  ssm: { t: "Sakıp Sabancı Müzesi", u: "https://www.sakipsabancimuzesi.org/" },
  salt: { t: "SALT", u: "https://saltonline.org/" }
};

const SINAN = "Mimar Sinan (yaklaşık 1490 – 1588) Kayseri'nin Ağırnas köyünde doğdu. Devşirme olarak İstanbul'a geldi, Yeniçeri Ocağı'nda yetişti; seferlerde köprü ve kale yapımıyla öne çıktı. 1538'de Mimarbaşı oldu ve yaklaşık 50 yıl bu görevde kaldı. Kendi anlatımıyla Şehzade Camii \"çıraklık\", Süleymaniye \"kalfalık\", Edirne'deki Selimiye \"ustalık\" eseridir. Kaynaklara göre camiler, medreseler, hamamlar, köprüler ve kervansaraylar dahil 400'e yakın yapıya imza attı.";

window.DETAILS = {
  kalenderhane: {
    history: "Kalenderhane'nin yerinde 6. yüzyıldan itibaren üst üste yapılmış Bizans yapıları bulunur; bugünkü kilise binası büyük ölçüde 12. yüzyılın sonunda, Meryem'e adanmış Theotokos Kyriotissa Kilisesi olarak şekillendi. Bozdoğan Kemeri'nin hemen dibinde olması, burayı şehrin su yolu üzerindeki önemli bir noktaya yerleştirir.\n\n1453'te fetihten sonra Fatih Sultan Mehmed yapıyı, gezgin ve dünyadan el etek çekmiş Kalenderî dervişlerine verdi; adı da buradan gelir: \"Kalender evi\". Dervişler binayı zaviye ve medrese olarak kullandı. 18. yüzyılda Babüssaade Ağası Maktul Beşir Ağa tarafından camiye çevrildi.\n\n1966-1978 yılları arasında Harvard Üniversitesi ve İstanbul Teknik Üniversitesi'nin ortak çalışmasıyla yapılan restorasyonda, duvarların altından 13. yüzyıla ait ve Assisili Aziz Francis'in hayatını anlatan freskler çıktı. Bunlar aziz öldükten çok kısa süre sonra yapıldığı için dünyadaki en erken Aziz Francis tasvirlerinden sayılır. Freskler ve Meryem mozaiği bugün İstanbul Arkeoloji Müzeleri'nde.",
    hidden: ["Ziyarete açılan gizli şapel bölümü", "Duvarlardaki Bizans renkli mermer kaplamaları", "Freskleri bugün Arkeoloji Müzeleri'nde: dünyanın en erken Aziz Francis tasvirlerinden", "Bozdoğan Kemeri hemen yanında: Bizans'ın su yolu bu noktadan geçiyordu"]
  },
  sokullu: {
    history: "Kadırga'daki bu cami, Kanuni, II. Selim ve III. Murad dönemlerinde sadrazamlık yapan Sokullu Mehmed Paşa ile eşi, II. Selim'in kızı İsmihan Sultan adına Mimar Sinan tarafından 1571-1572'de yapıldı. Dik bir yamaca kurulduğu için avluya merdivenlerle, medrese odalarının arasından çıkılır.\n\nCaminin en özel yanı içindeki dört Hacerülesved parçasıdır. Mekke'de Kâbe'nin onarımı sırasında Hacerülesved'den ayrılan parçalar İstanbul'a getirilmiş ve Mimar Sinan tarafından caminin dört farklı noktasına, insanların görebileceği şekilde yerleştirilmiştir. Türkiye'deki en büyük Hacerülesved parçası ise Süleymaniye'deki Kanuni Türbesi'nin kapısının üstündedir.\n\n" + SINAN,
    hidden: ["Hacerülesved parçası: ana giriş kapısının üstünde", "Hacerülesved parçası: mihrabın üstünde", "Hacerülesved parçası: minberin giriş kapısında", "Hacerülesved parçası: minberin külahında (tepesinde)", "Mihrap duvarını kaplayan İznik çinileri: Sinan döneminin en kaliteli örneklerinden", "Avluya medrese odalarının arasından merdivenle çıkılan giriş"],
    sources: [SRC.aaSokullu, SRC.arkHaber]
  },
  hirami: {
    history: "Fatih'in Çarşamba semtindeki bu küçük yapı, Bizans döneminde Vaftizci Yahya'ya (Ioannes Prodromos) adanmış \"en to Trullo\" kilisesiydi; yaklaşık 11.-12. yüzyıllara tarihlenir. Fetihten sonra bir süre Rum Ortodoks cemaatinin elinde kaldı.\n\n16. yüzyılın sonunda Osmanlı veziri Hiramî Ahmed Paşa tarafından camiye (mescide) çevrildi ve onun adıyla anılmaya başladı. Kare planı ve merkezi kubbesiyle Orta Bizans dönemi \"kapalı Yunan haçı\" planlı küçük kiliselerin tipik bir örneğidir. Bugün ibadete açık bir mahalle mescidi.",
    hidden: ["Dış duvarlardaki tuğla-taş almaşık Bizans örgüsü", "Kubbenin altındaki kapalı Yunan haçı planı", "Fethiye Camii'ne 2 dakikalık yürüme mesafesi"]
  },
  kariye: {
    history: "Kariye, Bizans döneminde Khora Manastırı'nın kilisesiydi. \"Khora\" kır, şehir dışı anlamına gelir; manastır, Theodosius surları yapılmadan önce şehrin dışında kaldığı için bu adı almıştı. Bugünkü yapı büyük ölçüde 11.-12. yüzyıllarda şekillendi.\n\n1315-1321 yılları arasında Bizans devlet adamı ve bilgini Theodoros Metokhites kiliseyi onarttı ve iç mekânı mozaik ve fresklerle donattı. Bu eserler, Bizans sanatının son büyük dönemi olan Palaiologos Rönesansı'nın dünyadaki en önemli örnekleri sayılır: İsa'nın ve Meryem'in hayatı adeta bir çizgi roman gibi duvarlara işlenmiştir.\n\nYapı 16. yüzyılın başında II. Bayezid'in veziri Atik Ali Paşa tarafından camiye çevrildi. 1945'te müze oldu, 2020'de yeniden camiye dönüştürüldü ve 2024'te ziyarete açıldı. Mozaikler bugün üst kattaki ziyaretçi alanından görülüyor.",
    hidden: ["Giriş kapısının üstünde: Metokhites'in diz çöküp İsa'ya kilisenin maketini sunduğu mozaik", "Meryem'in doğumundan başlayan mozaik dizisi: Meryem'in ilk adımları sahnesi", "Yan şapelde (parekklesion) İsa'nın Adem ile Havva'yı mezarlarından çektiği Anastasis freski", "Kubbelerde İsa'nın atalarının soy ağacı"],
    sources: []
  },
  kursunluhan: {
    history: "Kurşunlu Han, Karaköy'de eski Galata surlarının Haliç'e açılan kapısının hemen içinde yer alır. Rüstem Paşa Kervansarayı olarak da bilinir ve kaynaklarda Mimar Sinan'a atfedilen yapılar arasında sayılır. Çatısının kurşunla kaplı olması adını verdi.\n\n19. ve 20. yüzyıllarda han, özellikle gayrimüslim matbaacıların çalıştığı bir basım merkezi oldu. Bugün iç avlusunda hırdavatçılar, küçük atölyeler, sanat galerileri ve tasarımcılar birlikte çalışıyor. Perşembe Pazarı'nın hırdavat esnafının ortasında, gözden kaçan bir tarih köşesi.",
    hidden: ["İç avlunun iki katlı revakları", "Eski Galata surlarından kalan kapı kalıntısı", "Atölyelerde hâlâ el işi yapan ustalar"]
  },
  latinmezarlik: {
    history: "18. ve 19. yüzyıllarda Beyoğlu ve çevresindeki Levanten ve Latin Katolik cemaatin mezarlıkları, şehir büyüdükçe yerleşim alanlarının ortasında kalmıştı. Sultan Abdülmecid döneminde Tanzimat reformlarıyla gelen yeni şehircilik ve sağlık anlayışı gereği bu mezarlıkların şehir merkezinden taşınmasına karar verildi.\n\n1859'da Pangaltı'da (bugünkü Şişli) yeni alanlar açıldı; Galata ve Beyoğlu'ndaki eski mezarlıklar boşaltıldı ve kalıntılar törenlerle buraya nakledildi. Taşınma sırasında sökülen eski anıt mezar taşları bir araya getirilerek büyük anıtsal yapılar oluşturuldu. Mezarlıkta İstanbul'un İtalyan, Fransız ve Levanten ailelerinin işlemeli mezar taşları ve şapelleri bulunur.",
    hidden: ["Taşınan eski mezar taşlarının birleştirilmesiyle yapılan anıt yapılar", "Levanten ailelerin aile şapelleri", "Sessizlik: sadece kargalar ve ayak sesleri"]
  },
  darphane: {
    history: "Darphane-i Amire, Osmanlı'nın resmi para basım yeri olarak Topkapı Sarayı'nın birinci avlusunda, Aya İrini'nin hemen yanında kurulmuştu. 18. yüzyılda bugünkü yerine taşındı ve 19. yüzyılda modern makinelerle donatıldı. Yaklaşık 250 yıl boyunca altın ve gümüş sikkeler, nişanlar ve madalyalar burada üretildi.\n\n7 yıl süren restorasyonun ardından yapı 25 Ekim 2026'da beş müzeyle ziyarete açıldı: Harita Müzesi'nde yaklaşık 200 tarihi harita; Hüsn-i Hat Eserleri Müzesi'nde Ahmet Karahisarî, Şeyh Hamdullah ve Hafız Osman gibi ustaların 2 binden fazla eseri 12 salonda ilk kez sergileniyor. Darphane ve Endüstri Araçları Müzesi'nde yaklaşık 500 tarihi araç; Esliha-i Hümayun Müzesi'nde 7. yüzyıldan 20. yüzyıla 2500'den fazla askeri teçhizat; Saray Porselenleri Müzesi'nde Osmanlı saray porselenleri yer alıyor.",
    hidden: ["Fatih Sultan Mehmed'in kılıcı ve zırhlı gömleği (Esliha-i Hümayun)", "İlk kez sergilenen Şeyh Hamdullah ve Hafız Osman hatları", "Sikke basımında kullanılan tarihi presler"],
    sources: [SRC.muzeGov]
  },
  asilsoy: {
    history: "Eminönü'nün yoğun ticaret bölgesinde, Asilsoy iş merkezinin terasında bulunan küçük bir mescit. Esnafın ve yoldan geçenlerin vakit namazı kıldığı, tertemiz tutulan, terasından Haliç ve Boğaz'a bakan bir huzur köşesi. Instagram'da \"bu mesciti kimler biliyor?\" diye paylaşılarak tanındı.",
    hidden: ["Teras ve Boğaz manzarası", "Kalabalık Eminönü'nün tam üstünde sessiz bir köşe"]
  },
  ayasofya: {
    history: "Bugünkü Ayasofya, aynı yerde yapılan üçüncü kilisedir. Önceki iki yapı isyanlarda yandı; 532'deki Nika İsyanı'ndan sonra İmparator Justinianus, Trallesli Anthemios ve Miletli İsidoros'a yeni bir kilise yaptırdı. Yapı inanılmaz bir hızla, yaklaşık 5 yılda tamamlandı ve 537'de açıldı. Rivayete göre Justinianus açılışta \"Süleyman, seni geçtim!\" demiştir.\n\nYaklaşık 55 metre yüksekliğindeki kubbesiyle neredeyse bin yıl dünyanın en büyük katedrali oldu; depremlerde kubbesi birkaç kez çöktü ve onarıldı. 1453'te Fatih Sultan Mehmed şehri aldıktan sonra burada ilk cuma namazını kıldı ve yapı camiye çevrildi. Minareler, mihrap ve minber eklendi; Mimar Sinan duvarları payandalarla güçlendirdi.\n\n1934'te müze oldu, 2020'de yeniden cami olarak ibadete açıldı. Bugün zemin kat namaz alanı, üst galeri ise ziyaretçilere ayrılmış durumda.",
    hidden: ["Terleyen (dilek) sütunu: başparmağını delikte çevirmek dilek geleneği", "Bergama'dan getirilen iki dev mermer küp (III. Murad döneminde)", "Üst galeri korkuluğunda 9. yüzyıldan kalma Viking runik yazısı (\"Halfdan\")", "Üst galeride 4. Haçlı Seferi'nin komutanı Venedik Dükü Enrico Dandolo'nun mezar yeri işareti", "Zemin katta Bizans imparatorlarının taç giydiği renkli mermer daire (Omphalion)", "Çıkış kapısının üstünde Meryem'e şehri ve kiliseyi sunan Konstantin ve Justinianus mozaiği"]
  },
  sultanahmet: {
    history: "Sultan I. Ahmed, henüz 19 yaşındayken Mimar Sedefkâr Mehmed Ağa'ya bu camiyi yaptırdı; inşaat 1609'da başladı, 1617'de tamamlandı. Mehmed Ağa, Mimar Sinan'ın öğrencisiydi ve sedef kakma ustalığıyla tanınırdı. Cami, Bizans'ın Büyük Sarayı'nın ve Hipodrom'un bir kısmının üzerine kuruldu.\n\nİç mekânda 20 binden fazla el yapımı İznik çinisi kullanıldı; mavi-yeşil tonlar yüzünden Batı'da \"Mavi Cami\" (Blue Mosque) olarak bilinir. Altı minaresiyle o dönem dünyada altı minareli tek camiydi. Rivayete göre padişah \"altın (altun) minare\" istemiş, mimar \"altı minare\" anlamış; bu yüzden Mekke'deki Mescid-i Haram'a yedinci minare eklenmiştir.",
    hidden: ["Batı avlu kapısındaki zincir: atıyla gelen padişah bile eğilerek girsin diye asıldığı anlatılır", "20 binden fazla İznik çinisi, en güzelleri üst galerilerde", "Rivayet: \"altın minare\" yerine \"altı minare\" hikâyesi", "Hünkâr mahfili ve sedef kakmalı kapı kanatları (Mehmed Ağa'nın sedefkârlığı)"]
  },
  topkapi: {
    history: "Fatih Sultan Mehmed, İstanbul'u aldıktan sonra önce Beyazıt'ta bir saray (Eski Saray) yaptırdı; 1460'larda Sarayburnu'ndaki eski Bizans akropolünün üzerinde Yeni Saray'ın yapımına başlandı. Saray yaklaşık 400 yıl, Dolmabahçe Sarayı'na taşınılan 1856'ya kadar padişahların evi ve devletin yönetim merkezi oldu.\n\nSaray birbirine kapılarla açılan dört avlu etrafında kurulur: Babıhümayun'dan birinci avluya, Babüsselam'dan Divan'ın toplandığı ikinci avluya, Babüssaade'den padişahın özel alanına geçilir. Harem, Hazine, Kutsal Emanetler ve Mutfaklar en önemli bölümleridir. Adını, sahildeki top dökümhanesinin \"Topkapı\" denen kapısından aldığı kabul edilir. 1924'te müzeye dönüştürüldü.",
    hidden: ["Kutsal Emanetler Dairesi: Hırka-i Saadet, Peygamber Efendimiz'in sakal-ı şerifi ve mührü; 16. yüzyıldan beri burada sürekli Kur'an okunur", "Hazine'de Kaşıkçı Elması ve Topkapı Hançeri", "Divan'ın toplandığı Kubbealtı'nda padişahın görüşmeleri gizlice izlediği kafesli pencere", "Bağdat Köşkü ve Revan Köşkü'nden Haliç manzarası", "Saray mutfaklarındaki dev Çin porseleni koleksiyonu"],
    sources: [SRC.muzeGov]
  },
  ayairini: {
    history: "Aya İrini (\"Kutsal Barış\"), İstanbul'un en eski kilise yerlerinden biridir; ilk yapı 4. yüzyılda, Konstantin döneminde inşa edildi. 381'deki İkinci Ekümenik Konsil burada toplandı. 532'deki Nika İsyanı'nda yanınca Justinianus tarafından yeniden yapıldı; 740 depreminden sonra bugünkü halini aldı.\n\nFetihten sonra Topkapı Sarayı'nın birinci avlusunda kaldığı için camiye çevrilmedi; yeniçerilerin cephaneliği (Cebehane) olarak kullanıldı. 19. yüzyılda Türkiye'nin ilk müzesinin (Müze-i Hümayun) çekirdeği burada oluştu. Bugün müze ve akustiği nedeniyle konser mekânı.",
    hidden: ["Apsis yarım kubbesindeki büyük haç: ikonoklazma (tasvir kırıcılık) döneminden kalma", "Bizans'tan bugüne ulaşan nadir atriyum (avlu)", "İstanbul'da hiç camiye çevrilmemiş en büyük Bizans kilisesi"]
  },
  yerebatan: {
    history: "Yerebatan Sarnıcı, Justinianus'un 532'de Büyük Saray'ın ve çevresinin su ihtiyacını karşılamak için yaptırdığı dev bir yeraltı su deposudur. Yaklaşık 140 metre uzunluğunda ve 70 metre genişliğindedir; tavanını 9 metre yüksekliğindeki 336 sütun taşır. Sütunların çoğu eski yapılardan toplanmış devşirme malzemedir.\n\nOsmanlı döneminde bir süre unutuldu; 16. yüzyılda Hollandalı gezgin Petrus Gyllius, evlerinin bodrumundaki kuyulardan balık tutan insanları görünce sarnıcı yeniden keşfetti. Halk arasında, sütunları sudan yükselen bir saraya benzetildiği için \"Yerebatan Saray\" denir.",
    hidden: ["Biri ters biri yan duran iki Medusa başı: neden böyle konduğu bilinmiyor", "Tavus kuşu gözü ve gözyaşı desenli \"ağlayan sütun\"", "Sarnıcın içinde dolaşan balıklar", "Petrus Gyllius'un bodrumlarda balık tutan insanları görerek sarnıcı keşfettiği hikâye"]
  },
  serefiye: {
    history: "Şerefiye Sarnıcı, II. Theodosius döneminde, 428-443 yılları arasında yapıldı ve Theodosius Sarnıcı olarak da bilinir. Su, Bozdoğan Kemeri'nin parçası olduğu su yolu sistemiyle buraya taşınırdı. 32 mermer sütunu ve tuğla tonozlarıyla Yerebatan'dan küçük ama daha zarif bir sarnıçtır.\n\nUzun yıllar üzerindeki binaların altında kaldı. Fatih Belediyesi'nin restorasyonuyla 2018'de ziyarete açıldı; içinde ışık ve görüntü gösterileri yapılıyor.",
    hidden: ["Sütunların üstündeki Korint başlıkları", "Sarnıç duvarlarına yansıtılan ışık gösterisi"]
  },
  binbirdirek: {
    history: "Binbirdirek, İstanbul'un ikinci büyük kapalı sarnıcıdır ve 4.-6. yüzyıllar arasında yapıldığı düşünülür. Adı \"binbir sütun\" anlamına gelse de içinde 224 sütun vardır; sütunlar üst üste konmuş ikişer parçadan oluşur. Bazı sütunlarda taş ustalarının bıraktığı Grekçe işaretler görülür.\n\nOsmanlı döneminde uzun süre kurumuş halde ipek ipliği üretilen bir atölye olarak kullanıldı. Bugün etkinlik, sergi ve kafe mekânı.",
    hidden: ["Sütunlardaki Bizans taşçı işaretleri (Grekçe harfler)", "Birbirine bağlanmış iki katlı sütunlar"]
  },
  arkeoloji: {
    history: "İstanbul Arkeoloji Müzeleri, ressam ve arkeolog Osman Hamdi Bey'in öncülüğünde 1891'de açıldı ve Türkiye'nin ilk modern müzesidir. Bina, Sayda (Lübnan) kazısında Osman Hamdi Bey'in bulduğu İskender Lahdi'ni sergilemek için Ağlayan Kadınlar Lahdi'nden esinlenerek tasarlandı.\n\nMüze üç binadan oluşur: Arkeoloji Müzesi, Eski Şark Eserleri Müzesi ve 1472'de Fatih Sultan Mehmed'in yaptırdığı Çinili Köşk. Koleksiyonda bir milyonun üzerinde eser bulunur.",
    hidden: ["İskender Lahdi: aslında İskender'e değil Sayda kralına ait", "Eski Şark Eserleri Müzesi'nde dünyanın bilinen en eski yazılı barış antlaşması: Kadeş Antlaşması tableti", "Kudüs'ten getirilen Siloam (Şiloah) yazıtı", "Yılanlı Sütun'un kopan yılan başlarından biri", "Kalenderhane'den çıkarılan Aziz Francis freskleri", "Çinili Köşk: İstanbul'daki en eski Osmanlı sivil yapılarından"],
    sources: [SRC.muzeGov]
  },
  kucukayasofya: {
    history: "Küçük Ayasofya, Justinianus ve eşi Theodora'nın 527-536 yılları arasında yaptırdığı Sergios ve Bakhos Kilisesi'dir. Ayasofya'dan birkaç yıl önce yapıldığı ve benzer bir kubbe sistemine sahip olduğu için \"Ayasofya'nın provası\" olarak anılır. Justinianus'un, tahta çıkmadan önce idam edilmekten bu iki aziz sayesinde kurtulduğuna inandığı anlatılır.\n\n1500'lerin başında, II. Bayezid döneminde Babüssaade Ağası Hüseyin Ağa tarafından camiye çevrildi; medrese ve şadırvan eklendi. Hüseyin Ağa'nın türbesi de avludadır. 2007'de tamamlanan restorasyondan sonra yeniden ibadete açıldı.",
    hidden: ["İç galeriyi çevreleyen Grekçe yazıt kuşağı: Justinianus ve Theodora'ya ithaf", "Sütun başlıklarında Justinianus ve Theodora'nın monogramları", "Avludaki eski medrese hücrelerinde sahaflar ve çay bahçesi", "Hüseyin Ağa Türbesi"]
  },
  hipodrom: {
    history: "Sultanahmet Meydanı, Bizans'ın Hipodrom'unun üzerindedir. Hipodrom 203'te Roma İmparatoru Septimius Severus döneminde başlatıldı, Konstantin tarafından büyütüldü; yaklaşık 100 bin kişilik araba yarışı ve tören alanıydı. Yarış takımlarının (Maviler ve Yeşiller) taraftarları siyasi güç haline gelmişti; 532'deki Nika İsyanı burada başladı.\n\nMeydanın ortasındaki anıtlar, yarış pistinin ortasını ayıran \"spina\" üzerindeydi. Osmanlı döneminde At Meydanı adıyla düğünlere, şenliklere ve törenlere sahne oldu.",
    hidden: ["Mısır Dikilitaşı: MÖ 15. yüzyılda Firavun III. Thutmose için yapıldı, 390'da getirildi; elimizdeki sadece üst üçte biri", "Dikilitaş kaidesinde Theodosius'un yarış izlerken tasvir edildiği kabartmalar", "Yılanlı Sütun: MÖ 479'da Plataia zaferi anısına Delfi'de dikildi; yaklaşık 2500 yaşında", "Örme Dikilitaş: bir zamanlar bronz levhalarla kaplıydı, Haçlılar söktü", "Alman Çeşmesi: II. Wilhelm'in 1898 ziyareti anısına; kubbesinde II. Abdülhamid ve II. Wilhelm'in monogramları"]
  },
  ibrahimpasa: {
    history: "Bu saray, Kanuni Sultan Süleyman'ın çocukluk arkadaşı ve sadrazamı Pargalı İbrahim Paşa için 1520'lerde Hipodrom'un kenarında yapıldı; ayakta kalan nadir Osmanlı sivil saraylarındandır. İbrahim Paşa 1536'da idam edilince saray devlete geçti ve farklı amaçlarla kullanıldı.\n\n1983'ten beri Türk ve İslam Eserleri Müzesi olarak hizmet veriyor. Selçuklu ve Osmanlı halıları, el yazmaları, ahşap ve maden eserleriyle dünyanın en önemli İslam sanatı koleksiyonlarından birine sahip.",
    hidden: ["Dünyanın en zengin halı koleksiyonlarından biri (Selçuklu halıları dahil)", "Etnografya bölümündeki Yörük çadırı", "Terastan Sultanahmet Camii manzarası"]
  },
  sogukcesme: {
    history: "Soğukçeşme Sokağı, Ayasofya ile Topkapı Sarayı'nın Sur-ı Sultani surları arasında kalan dar bir Arnavut kaldırımı sokaktır. Adını sokak başındaki 1800 tarihli çeşmeden alır. 18.-19. yüzyıllardan kalma ahşap evler yıkılmak üzereyken 1980'lerde Türkiye Turing ve Otomobil Kurumu (Çelik Gülersoy) tarafından restore edildi ve renkli konaklara dönüştürüldü.",
    hidden: ["Sur dibindeki pastel renkli ahşap evler", "Sokağın içindeki Roma dönemi sarnıcı (bugün restoran)", "Sokak başındaki tarihi çeşme"]
  },
  mahmut2: {
    history: "Yeniçeri Ocağı'nı kaldıran ve Tanzimat'a giden yolu açan reformcu padişah II. Mahmud, 1839'da vefat etti; türbesi 1840'ta oğlu Abdülmecid tarafından yaptırıldı. Klasik Osmanlı türbelerinden farklı olarak Avrupa'nın ampir üslubunda, sekizgen ve bol ışıklıdır.\n\nTürbede II. Mahmud'un yanı sıra Sultan Abdülaziz ve II. Abdülhamid de yatar. Bahçesindeki hazîrede Osmanlı'nın son dönem devlet adamları, şairleri ve aileleri gömülüdür.",
    hidden: ["Üç padişahın birlikte yattığı türbe", "Hazîrede Ziya Gökalp'in kabri", "Fesli ve sarıklı işlemeli mezar taşları: ölenin mesleğini ve rütbesini gösterir"]
  },
  cemberlitas: {
    history: "Çemberlitaş, 330'da İmparator I. Konstantin'in Roma İmparatorluğu'nun başkentini buraya taşıyıp şehri \"Yeni Roma\" olarak ilan ettiğinde Konstantin Forumu'nun ortasına diktirdiği sütundur. Mısır'dan getirilen porfir (kırmızı mor taş) bloklardan yapılmıştır ve tepesinde Apollon kılığında Konstantin'in heykeli vardı; heykel 1106'da bir fırtınada düştü.\n\nYangın ve depremlerde çatlayınca etrafına demir çemberler geçirildi; adı buradan gelir. Rivayete göre sütunun altına Nuh'un baltası ve İsa'nın ekmekleri çoğalttığı sepetler gibi kutsal emanetler gömülmüştür.",
    hidden: ["Porfir bloklarını tutan demir çemberler", "Rivayet: kaidesinin altına gömülü kutsal emanetler", "İstanbul'un başkent oluşunun simgesi: yaklaşık 1700 yaşında"]
  },
  haseki: {
    history: "Kanuni Sultan Süleyman'ın eşi Hürrem Sultan adına Mimar Sinan tarafından 1556'da yapılan çifte hamam. Ayasofya ile Sultanahmet Camii arasına, eski Zeuksippos Hamamları'nın bulunduğu yere kuruldu. Kadınlar ve erkekler bölümü aynı eksende arka arkaya dizilmiştir; bu düzen Osmanlı hamamlarında çok nadirdir.\n\n2008-2011 restorasyonundan sonra yeniden hamam olarak hizmet vermeye başladı.\n\n" + SINAN,
    hidden: ["Kadınlar ve erkekler bölümünün aynı eksende arka arkaya dizilmesi", "Kubbelerdeki fil gözleri (ışık delikleri)"]
  },
  kapalicarsi: {
    history: "Kapalıçarşı'nın çekirdeği, Fatih Sultan Mehmed'in 1460'larda Ayasofya'ya gelir sağlamak için yaptırdığı Cevahir Bedesteni'dir (İç Bedesten). Değerli mallar burada demir kapıların ardında saklanırdı. Zamanla etrafına yeni bedesten, hanlar ve sokaklar eklendi; yangın ve depremlerden sonra üstü kubbe ve tonozlarla örtüldü.\n\nBugün 60'ı aşkın sokak, binlerce dükkân, hanlar, çeşmeler ve camilerden oluşan dev bir labirent. Sokaklar eskiden aynı meslekten esnafa göre adlandırılırdı: Kalpakçılar, Sahaflar, Kuyumcular gibi.",
    hidden: ["İç Bedesten'in kapısı üstündeki Bizans dönemi kartal kabartması", "Zincirli Han ve Büyük Valide Han'a açılan ara geçitler", "Sokak adlarındaki meslek isimleri (Kalpakçılar, Fesçiler, Yorgancılar)", "Çarşının ortasındaki Şark Kahvesi"]
  },
  nuruosmaniye: {
    history: "Nuruosmaniye Camii'nin yapımına 1748'de I. Mahmud tarafından başlandı, 1755'te kardeşi III. Osman tarafından tamamlandı; adı \"Osman'ın nuru\" anlamına gelir. İstanbul'daki ilk büyük barok camidir ve Osmanlı mimarisinde yeni bir dönemi başlatmıştır. Mimarları Simeon Kalfa ve Mustafa Ağa olarak kaydedilir.\n\nAvlusu klasik dikdörtgen yerine at nalı biçimindedir. Kapalıçarşı'nın Nuruosmaniye Kapısı doğrudan cami külliyesine açılır.",
    hidden: ["At nalı biçimli avlu: Osmanlı camilerinde tektir", "İç mekânı çevreleyen Fetih suresi yazılı kuşak", "Kubbedeki pencerelerden süzülen ışık (\"nur\")"]
  },
  beyazit: {
    history: "Beyazıt Camii, II. Bayezid tarafından 1501-1506 arasında yaptırıldı ve İstanbul'da günümüze ulaşan en eski selatin (padişah) camisidir; daha eski olan Fatih Camii depremde yıkılıp yeniden yapılmıştır. Mimarı Yakubşah bin Sultanşah olarak kabul edilir.\n\nCaminin bulunduğu yer, Bizans'ın Theodosius Forumu'nun üzerindedir. Avlusunda Bizans yapılarından getirilmiş renkli devşirme sütunlar kullanılmıştır. Halk arasında \"Güvercinli Cami\" diye anılır.",
    hidden: ["Avludaki porfir ve granit devşirme sütunlar", "Rivayet: bir kadının bağışladığı iki güvercinden çoğalan güvercinler ve \"Güvercinli Cami\" adı", "Yanındaki Sahaflar Çarşısı'na açılan kapı", "Cadde karşısında Theodosius Forumu'nun kalıntıları"]
  },
  buyukvalidehan: {
    history: "Büyük Valide Han, IV. Murad ve Sultan İbrahim'in annesi Kösem Sultan tarafından 1651'de yaptırıldı. Üç avlusuyla İstanbul'un en büyük hanlarından biridir; uzun yıllar İranlı tüccarların merkezi oldu ve Şii cemaatin mescidi de buradadır.\n\nHanın içinde bir Bizans kulesinin (Eirene Kulesi olduğu düşünülür) kalıntısı bulunur. Çatısı, tarihi yarımada manzarasıyla filmlere (örneğin bir James Bond filmine) mekân olmuştur.",
    hidden: ["Han içindeki Bizans kulesi kalıntısı", "Çatıdan Haliç ve Süleymaniye manzarası (erişim kısıtlanmış olabilir)", "İranlı tüccarların yaptırdığı mescit"]
  },
  suleymaniye: {
    history: "Süleymaniye Külliyesi, Kanuni Sultan Süleyman için Mimar Sinan tarafından 1550-1557 arasında, İstanbul'un üçüncü tepesine yapıldı. Cami; medreseler, darüşşifa (hastane), tıp medresesi, imaret (aşevi), hamam, kervansaray ve türbelerden oluşan dev bir şehir kompleksinin merkezidir.\n\nCaminin dört minaresinin İstanbul'u alan Fatih'ten sonraki dördüncü padişah Kanuni'yi, minarelerdeki toplam 10 şerefenin ise onun Osmanlı'nın 10. padişahı olduğunu simgelediği anlatılır. Kubbe yaklaşık 53 metre yüksekliğinde ve 27 metre çapındadır. Yapı, 1766 ve 1894 depremleri dahil birçok depremi atlattı.\n\n" + SINAN,
    hidden: ["Avlu kapılarından birinin kırmızı granit eşiğinde gizli haç işareti: Sinan'ın, ayakla basılsın diye bilerek koydurduğu anlatılır", "Kıble tarafındaki hazîrede Kanuni ve Hürrem Sultan türbeleri", "Kanuni Türbesi kapısının üstünde Türkiye'deki en büyük Hacerülesved parçası", "Anlatılan: Kandil isinin hava akımıyla toplandığı \"is odası\" ve bu isten mürekkep yapılması", "Anlatılan: kubbeye gömülü boş küplerle (sebu) sağlanan akustik", "Arka avludan Haliç, Galata ve Boğaz manzarası", "Avlu duvarının dibindeki Mimar Sinan Türbesi"],
    sources: [SRC.hacliTas, SRC.arkHaber]
  },
  kanunuturbe: {
    history: "Süleymaniye Camii'nin kıble duvarının arkasındaki hazîrede, Mimar Sinan'ın yaptığı türbeler bulunur. Kanuni Sultan Süleyman 1566'da Zigetvar seferinde vefat etti; türbesi sekizgen planlı, revaklarla çevrili ve içi İznik çinileriyle kaplıdır. Türbede II. Süleyman ve II. Ahmed de yatar.\n\nHemen yanında, Kanuni'den önce, 1558'de vefat eden eşi Hürrem Sultan'ın daha küçük türbesi vardır. Hürrem Sultan türbesinin çinileri, Osmanlı çini sanatının en güzel örneklerinden sayılır.",
    hidden: ["Kanuni Türbesi'nin giriş kapısının üstündeki saçağın altında, Türkiye'deki en büyük Hacerülesved parçası", "Hürrem Sultan türbesinin cennet bahçesi motifli İznik çinileri", "Kanuni Türbesi'nin kubbesindeki kalem işleri"],
    sources: [SRC.arkHaber]
  },
  sinanturbe: {
    history: "Mimar Sinan, 1588'de yaklaşık 98 yaşında vefat etti. Kendi türbesini, en büyük eserlerinden Süleymaniye Külliyesi'nin kuzey köşesine, bir zamanlar kendi evinin bulunduğu arsaya yaptı. Türbe, onun anıtsal eserlerinin aksine son derece sade ve mütevazıdır: açık bir sebil ile üstü sarıklı bir mezar taşından oluşur.\n\n" + SINAN,
    hidden: ["Türbenin üstündeki kitabe: Sinan'ın hayatını ve eserlerini anlatan manzum yazı", "Sinan'ın evinin bulunduğu köşe", "En büyük eserinin, Süleymaniye'nin dibinde yatması"]
  },
  rustempasa: {
    history: "Rüstem Paşa Camii, Kanuni'nin sadrazamı ve damadı (Mihrimah Sultan'ın eşi) Rüstem Paşa için Mimar Sinan tarafından 1561-1563 arasında yapıldı. Paşa caminin bitişini göremeden 1561'de öldü; yapı eşi Mihrimah Sultan tarafından tamamlandı.\n\nCami, Tahtakale'nin kalabalık çarşısında yüksek bir platform üzerine, altındaki dükkânlar ve depoların üstüne kurulmuştur; bu dükkânların kirası caminin giderlerini karşılardı. İç ve dış duvarları, İznik çiniciliğinin en parlak döneminin en zengin örnekleriyle kaplıdır: lale, karanfil, sümbül ve servi motifleri.\n\n" + SINAN,
    hidden: ["Son cemaat yerinde kapının sağında Kâbe tasvirli çini pano", "Lale, karanfil ve servi motifli 80'den fazla farklı çini deseni", "Çarşının içinden merdivenle çıkılan, kolay bulunmayan giriş", "Dükkânların üstüne kurulmuş cami: aşağıdaki dükkânlar hâlâ çalışıyor"],
    sources: [SRC.rustemKabe]
  },
  misircarsisi: {
    history: "Mısır Çarşısı, Yeni Cami külliyesinin bir parçası olarak, caminin giderlerini karşılamak için yapıldı ve 1660'larda Turhan Hatice Sultan döneminde tamamlandı; mimarı Kazım Ağa olarak kaydedilir. L biçimli planıyla yaklaşık 85 dükkândan oluşur.\n\nYapımı Mısır'dan gelen vergilerle karşılandığı ve Mısır'dan gelen baharatlar burada satıldığı için \"Mısır Çarşısı\" denir. Osmanlı döneminde aktarlar burada şifalı otlar ve ilaçlar satardı.",
    hidden: ["Ana kapı üstündeki odalarda bir zamanlar mahkeme (kadı) bulunduğu", "Girişin üst katındaki turkuaz çinili Pandeli lokantası", "Çarşının dışında Kurukahveci Mehmet Efendi kuyruğu"]
  },
  yenicami: {
    history: "Yeni Cami'nin yapımına 1597'de III. Mehmed'in annesi Safiye Sultan tarafından, mimar Davud Ağa'nın planıyla başlandı. Ancak Davud Ağa'nın ölümü ve Safiye Sultan'ın gözden düşmesiyle inşaat yarım kaldı; 1660 yangınında da hasar gördü. Yapıyı IV. Mehmed'in annesi Turhan Hatice Sultan, Mimar Mustafa Ağa'ya 1665'te tamamlattı.\n\nYaklaşık 66 yıl süren yapımıyla Osmanlı'nın en uzun sürede tamamlanan camilerinden biridir. Külliyesinde türbe, sebil, çeşme, sıbyan mektebi ve Mısır Çarşısı bulunur.",
    hidden: ["Hünkâr Kasrı: padişahın, rampa ile at üstünde çıkabildiği özel köşk", "Turhan Hatice Sultan türbesi: birçok padişah ve şehzade burada yatar", "Avludaki şadırvan ve meydandaki güvercinler"]
  },
  bozdogan: {
    history: "Bozdoğan Kemeri, Roma İmparatoru Valens döneminde, 368-375 yılları arasında tamamlanan su kemeridir ve Valens Kemeri olarak da bilinir. Trakya'daki kaynaklardan yüzlerce kilometre uzunluğundaki su yolu sistemiyle getirilen su, şehrin üçüncü ve dördüncü tepeleri arasındaki vadiyi bu kemer üzerinden geçerdi.\n\nBizans ve Osmanlı dönemlerinde defalarca onarıldı; Mimar Sinan da Kırkçeşme su yolunu yaparken kemeri kullandı. Başlangıçta 1 kilometreyi aşan kemerin bugün yaklaşık 900 metresi ayaktadır; en yüksek yeri 29 metre.",
    hidden: ["Altından geçen Atatürk Bulvarı: arabalar 1600 yıllık kemerin altından geçer", "Kemerin üstünde hâlâ duran su kanalı", "Saraçhane Parkı tarafından en güzel fotoğraf açısı"]
  },
  sehzade: {
    history: "Kanuni Sultan Süleyman'ın çok sevdiği oğlu Şehzade Mehmed, 1543'te 21 yaşında Manisa'da hastalanarak öldü. Kanuni, oğlunun anısına Mimar Sinan'a bu külliyeyi yaptırdı; yapı 1548'de tamamlandı. Sinan'ın sultan için yaptığı ilk büyük cami olduğu için kendisi bu eseri \"çıraklık eserim\" diye anar.\n\nMerkezi kubbe dört yarım kubbeyle desteklenir; bu simetrik plan Sinan'ın ilk büyük denemesidir. Hazîresinde Şehzade Mehmed başta olmak üzere birçok şehzade ve devlet adamının çinili türbeleri bulunur.\n\n" + SINAN,
    hidden: ["Şehzade Mehmed Türbesi'nin Osmanlı'nın en güzel erken dönem çinileri", "Dört yarım kubbeli simetrik plan: Sinan'ın ilk büyük denemesi", "Minarelerdeki zengin taş süslemeler"]
  },
  fatihcamii: {
    history: "Fatih Sultan Mehmed, fetihten sonra Bizans'ın Havariyun Kilisesi'nin bulunduğu tepeye, 1463-1470 yılları arasında Atik Sinan'a ilk büyük Osmanlı külliyesini yaptırdı. Camiyi çevreleyen Sahn-ı Seman medreseleri, Osmanlı'nın en yüksek eğitim kurumu oldu.\n\nAsıl cami 1766 depreminde yıkıldı ve III. Mustafa döneminde 1771'de farklı bir planla yeniden yapıldı; avlu, ana kapı ve mihrabın bir kısmı ilk yapıdan kalmadır. Fatih Sultan Mehmed'in türbesi caminin kıble tarafındaki hazîrededir.",
    hidden: ["Fatih Sultan Mehmed Türbesi", "Fatih'in eşi Gülbahar Hatun'un türbesi", "Avlu kapısında ilk yapıdan kalan kitabe", "Çevredeki Sahn-ı Seman medreseleri"]
  },
  hirkaiserif: {
    history: "Hırka-i Şerif Camii, Sultan Abdülmecid tarafından 1847-1851 arasında, Peygamber Efendimiz'in hırkasını muhafaza etmek için yaptırıldı. Bu hırka, Peygamber Efendimiz'in Yemenli Veysel Karanî'ye hediye ettiği kabul edilen hırkadır ve onun soyundan gelen ailenin koruması altında İstanbul'a getirilmiştir.\n\nCami, ampir üslubunda ve bir saray köşkü havasındadır. Hırka, her yıl Ramazan ayı boyunca ziyarete açılır ve uzun kuyruklar oluşur.",
    hidden: ["Hırka-i Şerif'in muhafaza edildiği oda (Ramazan'da açılır)", "Minarelerin şerefelerinin Osmanlı alemleri yerine farklı başlıklarla bitmesi", "Avludaki mermer işçiliği"]
  },
  yavuzselim: {
    history: "Yavuz Selim Camii, Kanuni Sultan Süleyman tarafından babası Yavuz Sultan Selim adına yaptırıldı ve 1522'de tamamlandı. İstanbul'un beşinci tepesine, Haliç'e hâkim bir yamaca kurulmuştur. Tek büyük kubbeli sade planıyla erken Osmanlı mimarisinin güçlü örneklerindendir.\n\nCaminin arkasındaki hazîrede Yavuz Sultan Selim'in türbesi bulunur. Türbede, Mısır seferinden sonra halifeliğin Osmanlı'ya geçişini simgeleyen Yavuz'un kaftanı sergilenmişti.",
    hidden: ["Yavuz Sultan Selim Türbesi'nin çinili giriş cephesi", "Avlu duvarının önünden Haliç ve Fener manzarası", "Yanındaki Roma dönemi Aspar Sarnıcı (bugün Çukurbostan parkı)"]
  },
  zeyrek: {
    history: "Zeyrek Camii, Bizans İmparatoru II. Ioannes Komnenos ve eşi Eirene'nin 1118-1136 arasında yaptırdığı Pantokrator Manastırı'nın kilisesidir. Manastırda hastane, yaşlılar yurdu ve kütüphane vardı. Yan yana duran üç kiliseden oluşur; ortadaki şapel, Komnenos ve Palaiologos hanedanlarından imparatorların mezar şapeli olarak kullanıldı.\n\nFetihten sonra burada Fatih'in ilk medreselerinden biri açıldı ve yapı, müderris Molla Zeyrek'in adıyla anılan camiye dönüştü. Uzun bir restorasyondan sonra ibadete açıldı.",
    hidden: ["Bizans imparatorlarının gömüldüğü orta şapel", "Zemindeki opus sectile (renkli mermer) döşeme kalıntıları", "Yamaçtan Haliç ve Atatürk Köprüsü manzarası", "Çevredeki ahşap evler (UNESCO alanı)"]
  },
  fethiye: {
    history: "Fethiye Camii, Bizans döneminde Theotokos Pammakaristos (\"Mutlu Meryem\") Manastırı'nın kilisesiydi ve 12. yüzyılda yapıldı. 14. yüzyılın başında güney tarafına, Mikhael Glabas Tarkhaneiotes'in anısına eşi tarafından mozaiklerle süslü bir yan şapel eklendi.\n\nFetihten sonra 1456-1587 yılları arasında Rum Ortodoks Patrikhanesi oldu. III. Murad, Gürcistan ve Azerbaycan'ın fethi anısına 1591'de yapıyı camiye çevirdi ve adını \"Fethiye\" koydu. Mozaikli yan şapel uzun yıllar müze olarak gezildi.",
    hidden: ["Yan şapelin kubbesinde Pantokrator İsa ve peygamberler mozaiği", "Apsiste Deesis (Meryem ve Vaftizci Yahya) mozaiği", "Dış cephedeki Grekçe şiir kitabesi"]
  },
  mihrimahedirnekapi: {
    history: "Mihrimah Sultan Camii, Kanuni'nin tek kızı Mihrimah Sultan için Mimar Sinan tarafından yapıldı; yapım tarihi genellikle 1560'lar olarak verilir. İstanbul'un altıncı tepesinin zirvesine, Edirnekapı'da surların hemen içine kurulduğu için şehrin birçok yerinden görünür.\n\nDuvarları adeta pencerelerle örülmüştür: büyük kubbenin altındaki kemerlerde yüzlerce pencere vardır. Bu yüzden içi gün boyu ışıl ışıldır. 1999 depreminde hasar gördü ve restore edildi.\n\n" + SINAN,
    hidden: ["Kubbeyi taşıyan dört kemerin pencerelerle doldurulması: içi neredeyse ışıktan oluşur", "Rivayet: Sinan'ın Mihrimah'a gizli aşkı; 'Mihrimah' Farsçada 'güneş ve ay' demek", "Rivayet: 21 Mart'ta Edirnekapı'dakinde güneş batarken Üsküdar'dakinde ay doğar", "Caminin tepeden görünen silueti"]
  },
  tekfur: {
    history: "Tekfur Sarayı, Theodosius surlarına bitişik olarak 13. yüzyılın sonunda yapılan Blakhernai saray kompleksinin parçasıdır ve Porphyrogennetos Sarayı olarak da bilinir. Üç katlı cephesindeki beyaz mermer ve kırmızı tuğla geometrik süslemeleri, Geç Bizans saray mimarisinin ayakta kalan nadir örneğidir.\n\nOsmanlı döneminde hayvanat bahçesi, Yahudi evleri ve 18. yüzyılın başında İznik'ten sonra kurulmaya çalışılan İstanbul çini atölyesi olarak kullanıldı. Restorasyondan sonra 2019'da müze olarak açıldı.",
    hidden: ["Tekfur Sarayı atölyesinde üretilen 18. yüzyıl çinileri", "Cephedeki mermer-tuğla geometrik desenler", "Surların üzerinden Haliç manzarası"]
  },
  surlar: {
    history: "Kara surları, II. Theodosius döneminde 413'te tamamlandı ve 447 depreminden sonra hızla yeniden yapılarak hendek, ön sur ve ana surdan oluşan üç katlı bir savunma sistemine dönüştü. Marmara'dan Haliç'e yaklaşık 6,5 km uzanır ve yaklaşık bin yıl boyunca şehri sayısız kuşatmaya karşı korudu.\n\n29 Mayıs 1453'te Osmanlı ordusu surları aştı; Fatih Sultan Mehmed şehre Edirnekapı'dan girdi. Surlar 1985'ten beri UNESCO Dünya Mirası listesindedir.",
    hidden: ["Edirnekapı'da Fatih'in şehre girişini anlatan kitabe", "Ana sur, ön sur ve hendekten oluşan üçlü savunma", "Topkapı tarafında fetih sırasında topların açtığı gedik bölgesi"]
  },
  balat: {
    history: "Balat, adını Grekçe \"saray\" anlamına gelen \"palation\"dan, yani yakınındaki Blakhernai Sarayı'ndan alır. Bizans'tan beri Haliç kıyısının en kalabalık mahallelerinden biri oldu. 1492'de İspanya'dan kovulan Sefarad Yahudilerinin önemli bir kısmı buraya yerleşti; Rumlar ve Ermeniler de yüzyıllarca komşu oldu.\n\nCumbalı, rengârenk taş ve ahşap evleri, sinagogları, kiliseleri ve camileri bu çok kültürlü geçmişi yansıtır. Son yıllarda kafeleri, antikacıları ve fotoğraf köşeleriyle İstanbul'un en popüler semtlerinden biri oldu.",
    hidden: ["Merdivenli Yokuş (Kiremit Caddesi civarı)", "Rengârenk cumbalı evler", "Ahrida Sinagogu: tevanın Nuh'un gemisi biçiminde olduğu anlatılır", "Balat Antikacılar Çarşısı"]
  },
  fenerrum: {
    history: "Fener Rum Erkek Lisesi'nin kökleri fetihten hemen sonra, 1454'te kurulan okula uzanır. Bugünkü kızıl tuğlalı, kuleli şato görünümlü binası 1881-1883 yılları arasında mimar Konstantinos Dimadis tarafından yapıldı. Tuğlaların Marsilya'dan getirildiği anlatılır.\n\nHalk arasında \"Kırmızı Mektep\" ya da \"Kırmızı Şato\" diye bilinir ve Haliç siluetinin en dikkat çekici yapılarındandır. Okul hâlâ eğitim veriyor; içeri girilemez, dış cepheden görülür.",
    hidden: ["Haliç kıyısından bakınca şato silueti", "Kubbeli kulesindeki gözlemevi", "Arka sokakta Kanlı Kilise"]
  },
  demirkilise: {
    history: "Sveti Stefan Kilisesi, İstanbul'daki Bulgar Ortodoks cemaatinin kilisesidir ve 1898'de açıldı. Haliç kıyısının zemini yumuşak olduğu için betonarme yerine hafif bir yapı tercih edildi: kilisenin tüm parçaları Viyana'da dökme demirden üretildi, Tuna nehri ve Karadeniz yoluyla İstanbul'a getirildi ve burada bir yapboz gibi monte edildi.\n\nDünyada ayakta kalan nadir prefabrik dökme demir kiliselerden biridir. 2011-2018 restorasyonundan sonra yeniden ziyarete açıldı.",
    hidden: ["Tamamen dökme demirden iç mekân: sütunlar, kubbe, galeri", "Rus işi ikonalar ve avize", "Bahçesindeki Bulgar ileri gelenlerinin mezarları"]
  },
  patrikhane: {
    history: "Rum Ortodoks Patrikhanesi, fetihten sonra önce Havariyun Kilisesi'ne, ardından Fethiye'ye (Pammakaristos) yerleşti ve 1601'den beri Fener'deki bu yerde bulunuyor. İçindeki Aya Yorgi Kilisesi 18. yüzyılın başında yapıldı ve sonra yenilendi.\n\n1821'de Mora isyanı sırasında Patrik V. Gregorios, Patrikhanenin orta kapısında idam edildi. Bu olaydan sonra orta kapı yas işareti olarak kaynatılıp kapatıldı ve o günden beri açılmadı.",
    hidden: ["1821'den beri kapalı tutulan orta kapı", "Aya Yorgi Kilisesi'nde Bizans'tan kalma \"Kamçı Sütunu\" (rivayete göre İsa'nın kamçılandığı sütun)", "Kilisedeki altın kaplama ikonostasis"]
  },
  eyupsultan: {
    history: "Ebu Eyyûb el-Ensârî, Peygamber Efendimiz'in Medine'ye hicretinde onu evinde misafir eden sahabedir. İleri yaşına rağmen 7. yüzyılda Emevilerin İstanbul kuşatmasına katıldı, burada hastalanıp vefat etti ve vasiyeti üzerine surlara yakın bir yere gömüldü.\n\nRivayete göre fetihten sonra Fatih'in hocası Akşemseddin kabrin yerini keşfetti. Fatih 1458'de türbeyi ve yanına fetihten sonra İstanbul'da yapılan ilk camiyi yaptırdı. Bugünkü cami 1800'de III. Selim döneminde yeniden inşa edildi. Osmanlı padişahları tahta çıktıklarında burada kılıç kuşanırdı.",
    hidden: ["Türbede Peygamber Efendimiz'in ayak izi olduğuna inanılan Kadem-i Şerif (1734'te I. Mahmud döneminde Topkapı'dan getirildi)", "Türbenin İznik çinileriyle kaplı dış duvarı", "Padişahların kılıç kuşanma törenlerinin yapıldığı yer", "Akşemseddin'in kabri bulduğu rivayeti", "Avludaki asırlık çınar"],
    sources: [SRC.kademTDV]
  },
  pierreloti: {
    history: "Eyüp'ün sırtlarındaki bu tepe, adını Fransız deniz subayı ve yazar Pierre Loti'den (Julien Viaud, 1850-1923) alır. Loti, İstanbul'a tutkun bir yazardı ve buradaki kahvehanede oturup Haliç'i seyrederek yazdığı anlatılır; \"Aziyade\" romanı İstanbul'da geçer.\n\nTepeye Eyüp'ten teleferikle ya da Eyüp Sultan mezarlığının içinden geçen yokuşla çıkılır. Haliç'in tamamını, köprüleri ve tarihi yarımadayı tepeden gören en güzel seyir noktalarından biridir.",
    hidden: ["Gün batımında Haliç manzarası", "Yokuş boyunca tarihi mezar taşları", "Eyüp–Piyer Loti teleferiği"]
  },
  yedikule: {
    history: "Yedikule'nin yerinde Bizans'ın tören kapısı Altın Kapı bulunur; zafer kazanan imparatorlar şehre bu görkemli kapıdan girerdi. Fatih Sultan Mehmed 1458'de surlardaki dört kuleye üç kule ve iç duvarlar ekleterek beş köşeli bir hisar yaptırdı.\n\nHisar önce hazine deposu, sonra zindan olarak kullanıldı; savaş zamanlarında yabancı elçiler burada hapsedildi. 1622'de Genç Osman (II. Osman) yeniçeriler tarafından burada öldürüldü. Kulelerin duvarlarında mahkûmların kazıdığı yazılar hâlâ görülür.",
    hidden: ["Bizans'ın tören kapısı Altın Kapı", "Zindan kulelerinin duvarlarındaki mahkûm yazıları", "Genç Osman'ın öldürüldüğü kule", "Surların üzerinden Marmara manzarası"]
  },
  galatakulesi: {
    history: "Galata Kulesi, Cenevizliler tarafından 1348'de \"İsa Kulesi\" (Christea Turris) adıyla, Galata surlarının en yüksek noktası olarak yapıldı. Yaklaşık 67 metre yüksekliğindedir. Osmanlı döneminde zindan, gözlem kulesi ve yangın gözetleme kulesi olarak kullanıldı; birçok kez yanıp onarıldı.\n\nEvliya Çelebi'nin anlattığına göre 17. yüzyılda Hezarfen Ahmed Çelebi, kendi yaptığı kanatlarla kuleden atlayıp Üsküdar'a kadar süzülmüştür. 2020'den beri müze olarak hizmet veriyor.",
    hidden: ["Hezarfen Ahmed Çelebi'nin uçuş rivayeti (Evliya Çelebi anlatır)", "Teras katından 360° İstanbul manzarası", "Kulenin içindeki Galata tarihi sergisi"]
  },
  kamondo: {
    history: "Kamondo Merdivenleri, Osmanlı'nın önde gelen Yahudi banker ailesi Kamondoların, 1870-1880'lerde Bankalar Caddesi'ndeki banka binaları ile Galata'daki evleri arasında kısa yol olsun diye yaptırdığı merdivenlerdir. Kıvrımlı, iç içe geçen çift kollu tasarımıyla art nouveau'nun İstanbul'daki erken örneklerinden sayılır.\n\nFransız fotoğrafçı Henri Cartier-Bresson'un 1964'te burada çektiği fotoğraf merdivenleri dünyaca ünlü yaptı.",
    hidden: ["Henri Cartier-Bresson'un ünlü fotoğrafının çekildiği açı", "Üstten bakınca \"S\" kıvrımlı merdiven deseni", "Kamondo ailesinin Bankalar Caddesi'ndeki binaları"]
  },
  yeralti: {
    history: "Yeraltı Camii, Bizans döneminde Haliç'in ağzına gerilen dev zincirin bir ucunun bağlandığı Galata kalesinin (Kastellion) alt katıdır. Düşük tonozlu, sütunlarla dolu bu karanlık mekân uzun süre depo olarak kullanıldı.\n\nRivayete göre I. Mahmud döneminde bir zatın rüyası üzerine burada, 7. yüzyıldaki Emevi kuşatmasında şehit düşen sahabelere ait olduğuna inanılan kabirler bulundu ve yapı 1757'de camiye çevrildi. Bugün içerisi adeta bir sütun ormanı gibidir.",
    hidden: ["Sahabelere atfedilen iki makam (Amr bin As ve Vehb bin Huseyre'ye atfedilir)", "54 sütunlu alçak tonozlar", "Bizans'ın Haliç zincirinin bağlandığı kale"]
  },
  arapcamii: {
    history: "Arap Camii, 14. yüzyılın başında Galata'daki Dominiken rahipleri tarafından San Domenico (sonra San Paolo) kilisesi olarak yapıldı ve İstanbul'da ayakta kalan nadir gotik yapılardandır. Fetihten sonra camiye çevrildi.\n\n1492'de İspanya'dan kovulan Endülüs Müslümanlarının bir kısmı Galata'ya yerleşti ve bu camiye cemaat oldular; bu yüzden \"Arap Camii\" diye anılır. Minaresi, eski kilisenin kare planlı çan kulesidir.",
    hidden: ["Gotik çan kulesinden dönüştürülmüş kare minare", "Rivayet: yerinde 8. yüzyılda Emevi komutanı Mesleme'nin yaptırdığı bir mescit olduğu", "Ahşap tavanlı geniş iç mekân"]
  },
  kilicalipasa: {
    history: "Kılıç Ali Paşa, İnebahtı Savaşı'ndan (1571) sonra donanmayı yeniden kuran ünlü Osmanlı amiralidir. Mimar Sinan, onun için Tophane'de deniz kıyısına bir külliye yaptı; cami 1580'de tamamlandı. Rivayete göre Kılıç Ali Paşa camiyi denizden kazanılmış toprağa yaptırmak istemiş, padişah da \"Kaptan-ı Derya'sın, denizde yap!\" demiştir.\n\nCaminin planı Ayasofya'nın küçültülmüş bir yorumu gibidir. Külliyedeki hamam restore edilerek yeniden hizmete girdi.\n\n" + SINAN,
    hidden: ["Rivayet: \"denizi doldurarak yap\" hikâyesi", "Ayasofya'yı andıran plan ve yarım kubbeler", "Kılıç Ali Paşa Hamamı", "Kılıç Ali Paşa'nın türbesi"]
  },
  nusretiye: {
    history: "Nusretiye Camii, II. Mahmud'un emriyle mimar Kirkor Balyan tarafından 1823-1826 arasında yapıldı. Tam bu sırada, 1826'da Yeniçeri Ocağı kaldırıldı (Vaka-i Hayriye); padişah bu zaferi anmak için camiye \"zafer\" anlamına gelen Nusretiye adını verdi.\n\nOsmanlı barok ve ampir üslubunun birleştiği cami, çok ince ve yüksek minareleriyle dikkat çeker. Tophane'deki top dökümhanesinin (Tophane-i Amire) hemen yanındadır.",
    hidden: ["İncecik, yüksek minareler", "Kubbe eteğindeki barok süslemeler", "Hemen yanındaki Tophane Çeşmesi ve Tophane-i Amire"]
  },
  mevlevihane: {
    history: "Galata Mevlevihanesi, 1491'de II. Bayezid döneminde İskender Paşa'nın av köşkü olarak bilinen yerde kuruldu ve İstanbul'un ilk Mevlevihanesidir. Dervişlerin yaşadığı, musiki ve sema eğitimi aldığı bir tekke oldu. Yangınlardan sonra birkaç kez yenilendi; bugünkü semâhane 18. yüzyıl sonuna aittir.\n\nTekkeler 1925'te kapatıldı; yapı bugün Mevlevi kültürünü, müzik aletlerini ve el yazmalarını tanıtan müze. Belirli günlerde sema töreni yapılır.",
    hidden: ["Ahşap semâhane ve mutrib (müzisyen) bölümü", "Hazîredeki sikke biçimli (Mevlevi külahı) mezar taşları", "Divan şiirinin son büyük şairi Şeyh Galib'in kabri", "Humbaracı Ahmed Paşa'nın (Fransız Comte de Bonneval) kabri"]
  },
  pera: {
    history: "Pera Müzesi, Suna ve İnan Kıraç Vakfı tarafından 2005'te açıldı. Müzenin binası, 1893'te mimar Achille Manousos tarafından yapılan ve bir dönem Bristol Oteli olarak kullanılan tarihi bir yapıdır.\n\nOryantalist Resim Koleksiyonu'nun yıldızı, Osman Hamdi Bey'in 2004'te rekor fiyata alınan \"Kaplumbağa Terbiyecisi\" tablosudur. Anadolu ağırlık ve ölçüleri ile Kütahya çini ve seramikleri koleksiyonları da var.",
    hidden: ["Osman Hamdi Bey'in \"Kaplumbağa Terbiyecisi\" tablosu", "Anadolu ağırlık ve ölçüleri koleksiyonu", "Eski Bristol Oteli'nin cephesi"],
    sources: [SRC.pera]
  },
  stantuan: {
    history: "St. Antuan Kilisesi, İstanbul'daki Katolik İtalyan cemaati için 1906-1912 yılları arasında İstanbul doğumlu İtalyan mimar Giulio Mongeri tarafından yapıldı. Kırmızı tuğlalı neo-gotik cephesi ve avlusuyla İstiklal Caddesi'nin en dikkat çekici yapılarındandır.\n\nİstanbul'un en büyük Katolik kilisesidir. Sonradan Papa XXIII. Ioannes olacak olan Angelo Roncalli, 1935-1944 yıllarında Türkiye'de Vatikan temsilcisi olarak bu kilisede vaaz verdi.",
    hidden: ["Neo-gotik kırmızı tuğla cephe", "Vitraylar", "Papa XXIII. Ioannes'in (Roncalli) büstü"]
  },
  dolmabahce: {
    history: "Dolmabahçe, adını 17. yüzyılda denizin doldurulmasıyla elde edilen koydan (\"dolma bahçe\") alır. Sultan Abdülmecid, Topkapı Sarayı'nı çağın ihtiyaçlarına uygun bulmayınca Balyan ailesine bu sarayı yaptırdı; 1843'te başlayan inşaat 1856'da tamamlandı. Avrupa saray üsluplarını Osmanlı geleneğiyle birleştirir.\n\nSaray; resmi işlerin yürütüldüğü Mabeyn-i Hümayun, büyük tören salonu Muayede ve Harem bölümlerinden oluşur. Atatürk, İstanbul'a geldiğinde burada kaldı ve 10 Kasım 1938 Perşembe sabahı saat 09.05'te bu sarayda vefat etti.",
    hidden: ["Atatürk'ün vefat ettiği oda ve 09.05'te durdurulmuş saatler", "Muayede Salonu'ndaki yaklaşık 4,5 tonluk dev avize", "Baccarat kristalinden korkuluklu Kristal Merdiven", "Saltanat Kapısı ve denize açılan rıhtım"],
    sources: [SRC.milliSaraylar]
  },
  yildizparki: {
    history: "Yıldız Parkı, Yıldız Sarayı'nın dış bahçesiydi. Saray, özellikle II. Abdülhamid döneminde (1876-1909) devletin yönetim merkezi oldu. Padişah, bahçeye çeşitli köşkler, seralar ve havuzlar yaptırdı.\n\nParkta 1870'te yapılan Malta Köşkü ve Çadır Köşkü bulunur; Mithat Paşa'nın yargılandığı yer olarak bilinen Malta Köşkü bugün kafe. Şehrin ortasında büyük, ağaçlıklı bir yeşil alan.",
    hidden: ["Malta Köşkü (Mithat Paşa'nın yargılandığı yer olarak bilinir)", "Çadır Köşkü ve göleti", "Asırlık ağaçlar"]
  },
  ortakoy: {
    history: "Büyük Mecidiye Camii, Sultan Abdülmecid için mimar Nigoğos Balyan tarafından 1854-1856 arasında Ortaköy iskelesinin hemen yanına yapıldı. Neo-barok üslubu, büyük pencereleri ve Boğaz'a uzanan konumuyla Osmanlı'nın son dönem camilerinin en zarif örneklerindendir.\n\nArkasındaki Boğaziçi (15 Temmuz Şehitler) Köprüsü ile birlikte İstanbul'un en çok fotoğraflanan karelerinden biridir.",
    hidden: ["Köprü ile birlikte klasik fotoğraf karesi", "Mihrabın üstündeki Abdülmecid'in kendi hattı", "Denize sıfır konum"]
  },
  rumelihisari: {
    history: "Rumeli Hisarı, Fatih Sultan Mehmed tarafından İstanbul kuşatmasından önce, 1452'de Boğaz'ın en dar noktasına yaklaşık 4 ayda yaptırıldı. Karşı kıyıdaki Anadolu Hisarı ile birlikte Karadeniz'den Bizans'a gelecek yardımı kesmek için kuruldu; bu yüzden \"Boğazkesen\" de denir.\n\nÜç büyük kulesi, inşaatı üstlenen üç paşanın adını taşır: Saruca Paşa, Halil Paşa ve Zağanos Paşa kuleleri. Bugün müze ve açık hava konser mekânı.",
    hidden: ["Kuleler: Saruca Paşa, Halil Paşa ve Zağanos Paşa kuleleri", "Rivayet: kuşbakışı planın Arapça harflerle Muhammed adını oluşturduğu", "Hisar içindeki eski cami kalıntısı ve minare kaidesi", "Boğaz'ın en dar yerinden manzara"]
  },
  emirgan: {
    history: "Emirgan Korusu, adını IV. Murad'ın Revan seferinden sonra İstanbul'a gelen ve kendisine bu bölge verilen Safevi komutanı Emir Güne Han'dan alır. 19. yüzyılda Mısır Hidivi İsmail Paşa'nın mülkü oldu; bugünkü köşkler o döneme aittir.\n\nNisan ayında düzenlenen İstanbul Lale Festivali'nde koru milyonlarca laleyle dolar. Sarı Köşk, Pembe Köşk ve Beyaz Köşk kafe olarak hizmet veriyor.",
    hidden: ["Nisan'da lale bahçeleri", "Pembe Köşk'te çay", "Şelale ve göletler"]
  },
  anadoluhisari: {
    history: "Anadolu Hisarı, Yıldırım Bayezid tarafından 1390'larda, I. İstanbul kuşatması sırasında \"Güzelce Hisar\" adıyla yaptırıldı. Göksu Deresi'nin Boğaz'a döküldüğü yerdedir. Yarım asır sonra Fatih, karşı kıyıya Rumeli Hisarı'nı yaptırınca iki hisar Boğaz'ı birlikte kontrol etti.\n\nRumeli Hisarı'na göre çok daha küçüktür; etrafında ahşap evler ve yalılar yer alır.",
    hidden: ["Göksu Deresi'nin Boğaz'a döküldüğü yer", "Hisarın yanındaki ahşap yalılar"]
  },
  hidivkasri: {
    history: "Hıdiv Kasrı, Mısır'ın son hıdivi Abbas Hilmi Paşa için 1907'de İtalyan mimar Delfo Seminati tarafından yapıldı. Art nouveau tarzındaki köşk, Çubuklu sırtlarında Boğaz'a hâkim bir korunun içindedir; kulesi uzaktan görülür.\n\nCumhuriyet döneminde İstanbul Belediyesi'ne geçti; bugün restoran ve kafe olarak hizmet veriyor. Bahçesindeki gül bahçesi ve Boğaz manzarası meşhurdur.",
    hidden: ["Art nouveau kule", "Gül bahçesi", "Ağaçların arasından Boğaz manzarası"]
  },
  beylerbeyi: {
    history: "Beylerbeyi Sarayı, Sultan Abdülaziz için Sarkis ve Agop Balyan kardeşler tarafından 1861-1865 arasında yapıldı. Padişahların yazlık sarayı ve yabancı devlet konuklarının ağırlandığı yer oldu; Fransa İmparatoriçesi Eugénie de burada kaldı.\n\nII. Abdülhamid tahttan indirildikten sonra son yıllarını bu sarayda geçirdi ve 1918'de burada vefat etti. Denizin kıyısındaki iki küçük deniz köşkü sarayın simgesidir.",
    hidden: ["Havuzlu Salon: sarayın içinde havuz", "II. Abdülhamid'in son yıllarını geçirdiği oda", "Bahçedeki deniz köşkleri"],
    sources: [SRC.milliSaraylar]
  },
  kuzguncuk: {
    history: "Kuzguncuk, Boğaz'ın Anadolu yakasında, tarihi boyunca Rum, Ermeni, Yahudi ve Türklerin birlikte yaşadığı bir köydür. Ana caddede cami ve kilise neredeyse bahçe duvarı paylaşır; mahallede sinagoglar da bulunur.\n\nRenkli ahşap evleri, bostanı ve sakin sokaklarıyla birçok film ve diziye mekân oldu. İcadiye Caddesi'ndeki kafeler ve kitap kafesiyle Instagram'ın en sevilen semtlerinden.",
    hidden: ["Bahçe duvarı paylaşan cami ve kilise", "İcadiye Caddesi'nin renkli ahşap evleri", "Kuzguncuk Bostanı", "Nail Kitabevi"]
  },
  kizkulesi: {
    history: "Kız Kulesi'nin bulunduğu adacıkta antik çağdan beri bir yapı olduğu bilinir. Bizans İmparatoru I. Manuel Komnenos 12. yüzyılda burada bir kule yaptırdı ve karşı kıyıya Boğaz'ı kapatan bir zincir gerdirdi. Bugünkü yapı Osmanlı döneminde, 1725 ve 1832'de yenilendi; deniz feneri, karantina istasyonu ve gümrük olarak kullanıldı.\n\nEfsaneye göre kızının bir yılan sokmasıyla öleceği kehanetini duyan bir kral, onu bu kuleye kapattı; ama bir üzüm sepetinin içinde gelen yılan kehaneti gerçekleştirdi. 2021-2023'teki restorasyonla müze olarak açıldı.",
    hidden: ["Kızı yılandan korumak için kuleye kapatan kral efsanesi", "Leandros efsanesi: Batı'da \"Leander's Tower\" denir", "Restorasyonda zemin altından çıkan kalıntılar", "Terastan 360° Boğaz manzarası"]
  },
  mihrimahuskudar: {
    history: "Üsküdar'daki Mihrimah Sultan Camii, Kanuni'nin kızı Mihrimah Sultan için Mimar Sinan tarafından 1546-1548 arasında yapıldı. İskele meydanında olduğu için \"İskele Camii\" diye de bilinir. Önündeki geniş çifte revak ve büyük şadırvan, yolculuğa çıkanların ve gelenlerin dinlenmesi için tasarlanmıştır.\n\nEdirnekapı'daki Mihrimah Camii ile aralarında kurulan güneş-ay rivayetiyle tanınır.\n\n" + SINAN,
    hidden: ["Önündeki çifte revak: yolcular için", "Büyük şadırvan", "Rivayet: Edirnekapı'daki ikiz cami ile güneş-ay hikâyesi"]
  },
  semsipasa: {
    history: "Şemsi Paşa Camii, vezir Şemsi Ahmed Paşa için Mimar Sinan tarafından 1580-1581'de Üsküdar sahiline yapıldı. Cami, medrese ve türbeden oluşan küçük külliye, denizin kıyısındaki avlusuyla Sinan'ın en şirin eserlerinden sayılır.\n\nŞemsi Paşa'nın türbesi, caminin içine bir pencereyle açılır; bu, Osmanlı mimarisinde nadir görülen bir düzendir.\n\n" + SINAN,
    hidden: ["Rivayet: kuşların kubbesine konmadığı için \"Kuşkonmaz Camii\" denmesi", "Şemsi Paşa türbesinin caminin içine açılan penceresi", "Denize sıfır medrese avlusu"]
  },
  atikvalide: {
    history: "Atik Valide Külliyesi, III. Murad'ın annesi Nurbanu Sultan için Mimar Sinan tarafından 1571-1583 yılları arasında Üsküdar'ın yüksek bir tepesine yapıldı. Cami, medrese, darülhadis, darüşşifa, imaret, kervansaray ve hamamdan oluşan dev bir külliyedir; Sinan'ın son büyük eserlerinden biridir.\n\nNurbanu Sultan, Osmanlı'da \"Valide Sultan\" unvanını kullanan ilk kadın olarak bilinir.\n\n" + SINAN,
    hidden: ["Mihrap duvarındaki 16. yüzyıl İznik çinileri", "Ağaçlı sakin avlu", "Külliyenin darüşşifası (hastane)"]
  },
  camlica: {
    history: "Büyük Çamlıca Tepesi, İstanbul'un en yüksek tepelerinden biridir ve iki yakayı, Boğaz'ı, Adaları ve Marmara'yı aynı anda görür. Osmanlı döneminden beri mesire yeri olarak sevilmiştir.\n\nTepenin yakınında 2019'da açılan Çamlıca Camii, Türkiye'nin en büyük camisidir. Altı minaresi, müze, kütüphane ve sanat galerisiyle bir külliye olarak tasarlandı. Hemen yanında İstanbul'un yeni simgelerinden Çamlıca Kulesi yükselir.",
    hidden: ["İki yakayı aynı anda gören panorama", "Çamlıca Camii'nin dev avizesi", "Çamlıca Kulesi'nin seyir terası"]
  },
  haydarpasa: {
    history: "Haydarpaşa Garı, İstanbul'dan Bağdat'a uzanması planlanan demiryolunun başlangıç noktası olarak 1906-1908 yılları arasında Alman mimarlar Otto Ritter ve Helmuth Cuno tarafından yapıldı. Bina, deniz kıyısına çakılan yaklaşık 1100 ahşap kazık üzerinde durur.\n\nUzun yıllar Anadolu'ya gidenlerin İstanbul'a veda ettiği yer oldu. 1917'deki sabotaj patlaması ve 1979'daki tanker yangınında büyük hasar gördü; restorasyon çalışmaları sürdü.",
    hidden: ["Binanın altındaki ahşap kazıklar", "Vapurdan bakınca deniz üstünde yükselen cephe", "Merdivenlerdeki vitraylar"]
  },
  moda: {
    history: "Moda, Kadıköy'ün Marmara'ya uzanan burnudur. 19. yüzyılda Levanten ailelerin yazlık semti oldu; tarihi Moda İskelesi 1917'de yapıldı. Sahil boyunca yürüyüş yolu, çay bahçeleri ve parklar uzanır.\n\nGün batımında karşıda Tarihi Yarımada'nın, Topkapı Sarayı'nın ve camilerin silueti görünür; bu yüzden İstanbul'un en sevilen gün batımı noktalarındandır.",
    hidden: ["Moda İskelesi", "Gün batımında yarımada silueti", "Ali Usta'da dondurma kuyruğu"]
  },
  buyukada: {
    history: "Büyükada, Adalar'ın en büyüğüdür. Bizans döneminde imparatorların ve gözden düşenlerin sürgün edildiği manastırlar vardı. 19. yüzyılda zengin İstanbullu ailelerin yazlık köşkleri yapıldı.\n\nAdada motorlu araç yerine elektrikli araçlar ve bisikletler kullanılır. Yücetepe'deki Aya Yorgi Kilisesi, her yıl özellikle 23 Nisan ve 24 Eylül'de farklı inançlardan binlerce kişinin dilek için çıktığı bir ziyaret yeridir.",
    hidden: ["Aya Yorgi'ye çıkan yolda ağaçlara bağlanan dilek ipleri", "Troçki'nin sürgündeyken kaldığı köşk", "Zeki Paşa Köşkü ve tarihi konaklar"]
  },
  belgrad: {
    history: "Belgrad Ormanı, adını Kanuni'nin 1521'deki Belgrad seferinden sonra buraya yerleştirilen Sırp ustalarının kurduğu Belgrad köyünden alır. Osmanlı döneminde İstanbul'un su kaynağı olarak korundu.\n\nOrmanın içinde şehre su taşıyan Osmanlı bentleri ve su yolları bulunur; Mimar Sinan'ın yaptığı Kırkçeşme su sisteminin parçaları da buradadır. Bugün yürüyüş ve koşu parkurlarıyla İstanbul'un en büyük ormanı.",
    hidden: ["Büyük Bent ve Topuzlu Bent", "Sinan'ın Kırkçeşme su yolları", "Neşet Suyu kaynağı"]
  },
  gulhane: {
    history: "Gülhane Parkı, Topkapı Sarayı'nın dış bahçesidir. 3 Kasım 1839'da, Tanzimat Fermanı burada, Gülhane'de okunduğu için ferman \"Gülhane Hatt-ı Hümayunu\" olarak da bilinir. Park 1912'de halka açıldı.\n\nParkın Sarayburnu ucunda, İstanbul'daki en eski Roma anıtlarından biri olan Gotlar Sütunu bulunur. Nisan ayında laleler ve asırlık çınarlarla dolu park, tarihi yarımadanın en sakin köşelerinden.",
    hidden: ["Gotlar Sütunu: Gotlara karşı kazanılan zaferin anıtı, 3.-4. yüzyıl", "Sarayburnu ucundaki çay bahçesinden Boğaz manzarası", "Nisan'da lale bahçeleri", "İslam Bilim ve Teknoloji Tarihi Müzesi"]
  },
  galatakoprusu: {
    history: "Haliç'in iki yakası arasında ilk köprü 1845'te Valide Sultan Bezmiâlem'in emriyle ahşaptan yapıldı. 1912'de Alman bir firmaya yaptırılan ve dubalar üzerinde yüzen köprü, yaklaşık 80 yıl hizmet verdi; 1992'deki yangından sonra bugünkü köprü 1994'te açıldı. Eski köprü parçalanıp Haliç'in yukarısına taşındı.\n\nKöprünün üstü oltacılarla, altı balık restoranlarıyla doludur.",
    hidden: ["Köprüdeki oltacılar", "Gün batımında Süleymaniye silueti", "Köprünün altındaki balıkçılar"]
  },
  istiklal: {
    history: "İstiklal Caddesi, Osmanlı döneminde \"Cadde-i Kebir\" (Büyük Cadde) diye bilinirdi ve Pera'nın, yani yabancı elçiliklerin ve Levantenlerin yaşadığı semtin kalbiydi. 19. yüzyılda pasajlar, oteller, sinemalar ve mağazalarla İstanbul'un modern yüzü oldu. Cumhuriyet'le birlikte \"İstiklal\" adını aldı.\n\nTaksim'den Tünel'e 1,4 km uzanan caddede kırmızı nostaljik tramvay çalışır. Tünel tarafındaki Tünel füniküleri, 1875'te açılan dünyanın en eski ikinci yeraltı metrosudur.",
    hidden: ["Kırmızı nostaljik tramvay", "Tünel füniküleri: dünyanın en eski ikinci metrosu (1875)", "Hacopulo Pasajı, Avrupa Pasajı gibi gizli pasajlar", "Yabancı elçiliklerin tarihi binaları"]
  },
  cicekpasaji: {
    history: "Çiçek Pasajı, 1876'da \"Cité de Péra\" adıyla, yangında yanan Naum Tiyatrosu'nun yerine yapıldı. 1917 Rus Devrimi'nden sonra İstanbul'a sığınan Rus kadınlarının burada çiçek satmasıyla \"Çiçek Pasajı\" adını aldığı anlatılır.\n\nZamanla meyhaneleriyle ünlendi. Yanında, balıkçıların ve meze dükkânlarının sıralandığı Balık Pazarı vardır.",
    hidden: ["Cam tavan", "Yanındaki Balık Pazarı", "Rus çiçekçi kadınlar hikâyesi"]
  },
  cukurcuma: {
    history: "Çukurcuma, adını bölgedeki çukurda kalan Cuma Camii'nden aldığı söylenen eski bir Beyoğlu mahallesidir. 19. yüzyıl taş binaları, dik yokuşları ve dar sokaklarıyla bilinir.\n\nSon on yıllarda antikacılar, eskiciler, vintage dükkânları ve sanat galerileriyle doldu. Orhan Pamuk'un Masumiyet Müzesi de bu mahalledir.",
    hidden: ["Eski fotoğraf ve kartpostal satan antikacılar", "Masumiyet Müzesi", "Çukurcuma Hamamı"]
  },
  cihangir: {
    history: "Cihangir, adını Kanuni Sultan Süleyman'ın Hürrem Sultan'dan olan, doğuştan kambur ve ağabeyi Şehzade Mustafa'nın ölümüne üzülerek öldüğü anlatılan oğlu Şehzade Cihangir'den alır. Kanuni oğlu anısına buraya bir cami yaptırdı; bugünkü Cihangir Camii 1889'da yenilendi.\n\nBoğaz'a bakan yamaçtaki semt, Cumhuriyet döneminde sanatçıların ve yazarların mahallesi oldu. Kafeleri, sokak kedileri ve bohem havasıyla tanınır.",
    hidden: ["Cihangir Camii'nin önünden Boğaz manzarası", "Cihangir Parkı", "Şehzade Cihangir hikâyesi"]
  },
  arnavutkoy: {
    history: "Arnavutköy, Boğaz'ın Avrupa yakasında, Bizans döneminden beri yerleşim olan bir köydür. Adını Fatih döneminde buraya yerleştirilen Arnavutlardan aldığı anlatılır. 19. yüzyılda Rum nüfusun yoğun olduğu köyde ahşap evler ve yalılar yapıldı.\n\nSahil boyunca sıralanan ahşap yalılar ve arka sokaklardaki renkli ahşap evler, Boğaz'ın en fotojenik köşelerindendir.",
    hidden: ["Arka sokaklardaki çok katlı ahşap evler", "Sahildeki tarihi yalılar", "Taksiyarhis Kilisesi"]
  },
  zalmahmut: {
    history: "Zal Mahmud Paşa Camii, Kanuni'nin oğlu Şehzade Mustafa'yı boğduğu anlatılan vezir Zal Mahmud Paşa ve eşi, II. Selim'in kızı Şah Sultan için Mimar Sinan tarafından yapıldı; 1580'lerde tamamlandığı düşünülür. Eyüp'te eğimli bir yamaca kurulmuştur.\n\nSinan bu zorluğu, külliyeyi farklı seviyelerde iki avlu halinde düzenleyerek çözdü. Zal Mahmud Paşa ve Şah Sultan aynı gün vefat etti ve birlikte türbede yatarlar.\n\n" + SINAN,
    hidden: ["Farklı seviyelerdeki iki avlu", "Zal Mahmud Paşa ve Şah Sultan'ın aynı gün öldüğü rivayeti ve ortak türbeleri", "Kalın taş duvarlar ve sade iç mekân"]
  },
  fenariisa: {
    history: "Bu yapı, 907'de Bizans komutanı Konstantinos Lips tarafından kurulan Lips Manastırı'nın kilisesidir. 13. yüzyılın sonunda İmparatoriçe Theodora Palaiologina güney tarafına ikinci bir kilise ekletti ve burası Palaiologos hanedanından bazı üyelerin mezar yeri oldu.\n\nFetihten sonra, II. Bayezid döneminde Molla Fenari'nin torunlarından Alaeddin Ali Efendi tarafından camiye çevrildi. Yapı uzun restorasyonlardan sonra yeniden ibadete açıldı.",
    hidden: ["Dış cephedeki zarif Bizans tuğla süslemeleri", "Yan yana iki kilise: 10. ve 13. yüzyıl", "Palaiologos hanedanının mezar şapeli"]
  },
  bodrum: {
    history: "Bodrum Camii, Bizans İmparatoru Romanos Lekapenos'un 920'lerde kendi sarayının yanına yaptırdığı Myrelaion Manastırı'nın kilisesidir. Kilise, yüksek bir alt yapının (kript) üzerine kurulmuştur; bu bölüm halk arasında \"bodrum\" diye anıldığı için yapı bu adı aldı.\n\n16. yüzyılın başında Mesih Paşa tarafından camiye çevrildi. Hemen yanında, bugün bir alışveriş merkezinin altında kalan dev bir Bizans rotondası (yuvarlak salon) bulunur.",
    hidden: ["Caminin altındaki bodrum (kript) katı", "Yanındaki 5. yüzyıl Bizans rotondası", "Laleli'nin kalabalığı içinde saklı bir Bizans yapısı"]
  },
  gulcamii: {
    history: "Gül Camii, Haliç kıyısında Ayakapı'da yükselen, Bizans döneminden kalma bir kilisedir. Hangi azize adandığı tartışmalıdır; çoğu araştırmacı Azize Theodosia Kilisesi olduğunu düşünür.\n\nRivayete göre 29 Mayıs 1453'te, Azize Theodosia'nın bayram günü, kilise güllerle süslenmişti ve Osmanlı askerleri şehre girdiklerinde kiliseyi güller içinde buldular; camiye çevrilince \"Gül Camii\" adı verildi. Caminin içinde bir evliyaya, halk arasında \"Gül Baba\" ya da bir havariye atfedilen bir makam vardır.",
    hidden: ["29 Mayıs'ta güllerle süslü kilise rivayeti", "İçerideki evliyaya atfedilen makam", "Haliç'ten bakınca yüksek kubbe"]
  },
  mahmutpasa: {
    history: "Mahmud Paşa Camii, Fatih Sultan Mehmed'in veziriazamı Mahmud Paşa tarafından 1462-1463'te yaptırıldı ve fetihten sonra İstanbul'da yapılan ilk büyük camilerdendir. Bursa'daki erken Osmanlı camilerine benzer \"ters T\" planlıdır.\n\nCaminin çevresi Mahmutpaşa çarşısıdır. Arkasındaki Mahmud Paşa Türbesi, dış yüzeyi mavi-turkuaz çini mozaiklerle kaplı olmasıyla İstanbul'da eşi az bulunan bir yapıdır.",
    hidden: ["Mahmud Paşa Türbesi'nin çini mozaik dış cephesi", "Erken Osmanlı \"ters T\" planı", "Çevredeki Mahmutpaşa çarşısı ve hanlar"]
  },
  atikmustafa: {
    history: "Atik Mustafa Paşa Camii, Ayvansaray'da Bizans döneminden kalma, haç planlı küçük bir kilisedir; 9. yüzyıla tarihlenir. II. Bayezid döneminde vezir Koca (Atik) Mustafa Paşa tarafından camiye çevrildi.\n\nCaminin hemen yanında, 7. yüzyıldaki Emevi kuşatmasında burada şehit düştüğüne inanılan sahabe Câbir bin Abdullah'a atfedilen makam bulunur; bu yüzden halk arasında Hazreti Câbir Camii olarak da bilinir.",
    hidden: ["Hz. Câbir makamı", "Haç planlı Bizans yapısı ve dört sütunlu kubbe", "Ayvansaray surlarına yürüme mesafesi"]
  },
  ahicelebi: {
    history: "Ahi Çelebi Camii, Unkapanı'nda Haliç kıyısında, eskiden Yemiş İskelesi denen yerde bulunur. 16. yüzyılın başında, II. Bayezid döneminde hekimbaşı Ahi Çelebi tarafından yaptırıldığı kabul edilir; Mimar Sinan tarafından onarıldığı da kaynaklarda geçer.\n\nCaminin asıl ünü Evliya Çelebi'den gelir. Evliya Çelebi, Seyahatname'sinin başında 20 Ağustos 1630'da gördüğü bir rüyayı anlatır: Rüyasında kendini bu camide bulur, Peygamber Efendimiz'in sahabeleriyle birlikte namaz kıldırdığını görür. Namazdan sonra elini öperek \"Şefaat ya Resulallah!\" diyecekken heyecandan \"Seyahat ya Resulallah!\" der. Peygamber Efendimiz tebessüm ederek şefaati, seyahati ve sağlıkla gezmeyi müjdeler. Evliya Çelebi'nin hayatı boyunca sürecek yolculukları bu rüyayla başlar.",
    hidden: ["Evliya Çelebi'nin rüyasında Peygamber Efendimiz'in burada namaz kıldırdığını görmesi", "\"Şefaat\" yerine \"Seyahat\" demesi ve Seyahatname'nin başlangıcı", "Haliç kıyısındaki eski Yemiş İskelesi"],
    sources: [SRC.ahiTezcan, SRC.ahiSumbul]
  },
  piyalepasa: {
    history: "Piyale Paşa Camii, Cerbe Savaşı'nın (1560) galibi Kaptan-ı Derya Piyale Paşa için 1573'te Kasımpaşa'da tamamlandı. Bazı kaynaklar Mimar Sinan'a, bazıları başka bir mimara atfeder.\n\nOsmanlı'nın klasik tek büyük kubbeli camilerinden farklı olarak, altı eşit kubbeyle örtülü \"Ulu Cami\" tipindedir; minaresi de kıble duvarının ortasındadır. Bu özellikleriyle İstanbul'da eşsizdir.",
    hidden: ["Altı eşit kubbeyle örtülü Ulu Cami planı", "Kıble duvarının ortasındaki minare", "Piyale Paşa'nın türbesi"]
  },
  sumbulefendi: {
    history: "Sümbül Efendi Camii, Kocamustafapaşa'da, Bizans döneminde Aziz Andreas'a adanmış \"en te Krisei\" manastırının kilisesidir. II. Bayezid'in veziri Koca Mustafa Paşa tarafından 1490'larda camiye çevrildi; semte de onun adı verildi.\n\nCamide, 16. yüzyılın önemli Halveti şeyhlerinden Sümbül Sinan Efendi'nin türbesi bulunur. Avludaki asırlık selvi ağacı ve kuyu, halk arasında çeşitli rivayetlerle anılır.",
    hidden: ["Sümbül Efendi Türbesi", "Avludaki asırlık ağaç ve kuyu rivayetleri", "Bizans kilisesinin sütunlu galerileri"]
  },
  kanlikilise: {
    history: "Kanlı Kilise'nin asıl adı Panagia Muhliotissa'dır (\"Moğolların Meryemi\"). 13. yüzyılda, Moğol hanı Abaka ile evlendirilen Bizans prensesi Maria Palaiologina, kocası ölünce İstanbul'a dönüp bu kiliseyi yaptırdı.\n\nRivayete göre Fatih Sultan Mehmed, kilisenin mimarı Hristodulos'un oğluna (ya da torununa) verdiği bir fermanla kilisenin kilise olarak kalmasına izin verdi. Bu yüzden fetihten önceki Bizans döneminden beri hiç camiye çevrilmeden ibadete açık kalan tek kilisedir. \"Kanlı\" adı, fetih sırasında buradaki çatışmalardan geldiği şeklinde anlatılır.",
    hidden: ["Fatih'in fermanıyla kilise olarak kalması", "Kırmızı boyalı dış duvarları", "Fener'in dar sokaklarında saklı konumu"]
  },
  rummehmed: {
    history: "Rum Mehmed Paşa Camii, Fatih'in vezirlerinden Rum Mehmed Paşa tarafından 1471'de Üsküdar'da yaptırıldı ve semtin en eski camilerindendir. Yüksek kasnaklı kubbesi ve dış cephesindeki tuğla-taş örgüsüyle Bizans mimarisinden belirgin şekilde etkilenmiştir.\n\nHazîresinde Rum Mehmed Paşa'nın türbesi yer alır. Yamaçtan Üsküdar meydanına ve denize bakar.",
    hidden: ["Bizans etkili yüksek kubbe kasnağı", "Rum Mehmed Paşa'nın türbesi", "Tuğla-taş almaşık duvar örgüsü"]
  },
  yenivalide: {
    history: "Yeni Valide Camii, III. Ahmed tarafından annesi Gülnuş Emetullah Sultan için 1708-1710 yılları arasında yaptırıldı. Lale Devri öncesinin klasik çizgileri ile yeni süsleme anlayışını birleştirir.\n\nGülnuş Emetullah Sultan'ın türbesi Osmanlı'da eşi az bulunan bir türbedir: üstü kubbe yerine kafesle örtülüdür. Rivayete göre Valide Sultan, mezarının üstüne yağmur yağsın, güneş vursun ve kuşlar su içsin diye türbesinin açık olmasını vasiyet etmiştir.",
    hidden: ["Üstü açık kafes türbe ve vasiyet hikâyesi", "Avludaki sebil ve çeşme", "Hünkâr mahfili"]
  },
  ayazma: {
    history: "Ayazma Camii, III. Mustafa tarafından annesi Mihrişah Kadın ve kardeşi Şehzade Süleyman adına 1757-1761 arasında yaptırıldı. Adını bölgedeki kutsal su kaynağından (Rumca \"ayazma\") alır.\n\nÜsküdar'daki en güzel barok camilerden biridir; yüksek bir set üzerinde durur ve merdivenlerle çıkılır.",
    hidden: ["Barok taş süslemeler ve kıvrımlı saçaklar", "Yüksek set üzerine kurulmuş merdivenli giriş", "Adını veren ayazma (kutsal su kaynağı)"]
  },
  selimiye: {
    history: "Selimiye Camii, III. Selim tarafından 1801-1805 yılları arasında, kendi kurduğu Nizam-ı Cedid ordusunun kışlası olan Selimiye Kışlası'nın yanına yaptırıldı. Barok ve ampir arasındaki geçiş döneminin zarif bir örneğidir.\n\nYanındaki Selimiye Kışlası, Kırım Savaşı'nda hastane olarak kullanıldı; Florence Nightingale burada yaralı askerlere hemşirelik yaptı.",
    hidden: ["Hünkâr kasrı", "Yanındaki Selimiye Kışlası ve Florence Nightingale hikâyesi"]
  },
  yildizcamii: {
    history: "Yıldız Hamidiye Camii, II. Abdülhamid tarafından 1884-1886 yılları arasında Yıldız Sarayı'nın hemen dışına yaptırıldı. Gotik, Osmanlı ve Fas motiflerini birleştiren cephesiyle eklektik bir yapıdır.\n\nPadişahın her cuma törenle camiye geldiği Cuma Selamlığı burada yapılırdı. 1905'te II. Abdülhamid'e burada bombalı suikast girişiminde bulunuldu; padişah cuma namazından sonra biriyle sohbet ettiği için birkaç dakika geç çıktı ve kurtuldu.",
    hidden: ["1905 bombalı suikast girişimi", "Saat kulesi", "Tavandaki yıldız motifleri", "Mihrap ve minberdeki ince işçilik"]
  },
  aynalikavak: {
    history: "Aynalıkavak Kasrı, Haliç kıyısındaki Tersane Sarayı'ndan günümüze ulaşan tek yapıdır. Saray 17. yüzyılda yapılmış, 18. yüzyılın sonunda III. Selim döneminde bugünkü haline getirilmiştir. 1774'te Küçük Kaynarca Antlaşması'nın ardından 1779'daki Aynalıkavak Tenkihnamesi burada imzalandı.\n\nBesteci ve müzisyen olan III. Selim'in anısına kasırda Türk müziği çalgıları sergileniyor.",
    hidden: ["Türk müziği çalgıları sergisi", "1779 Aynalıkavak Tenkihnamesi'nin imzalandığı salon", "Tavan ve pencere süslemeleri"],
    sources: [SRC.milliSaraylar]
  },
  kucuksu: {
    history: "Küçüksu Kasrı, Sultan Abdülmecid için Nigoğos Balyan tarafından 1857'de Anadolu yakasında, Küçüksu Deresi'nin Boğaz'a döküldüğü yere yapıldı. Barok ve rokoko süslemeli cephesiyle Boğaz'ın en zarif yapılarındandır.\n\nPadişahların kısa gezintilerde dinlenme köşkü olarak kullanıldı. Önündeki çayırlık, Osmanlı döneminde \"Gök Su Mesiresi\" olarak bilinen bir piknik alanıydı.",
    hidden: ["Denize bakan cephe ve çift kollu merdiven", "İç mekândaki Bohemya kristal avizeler"],
    sources: [SRC.milliSaraylar]
  },
  ihlamur: {
    history: "Ihlamur Kasrı, Sultan Abdülmecid tarafından 1849-1855 yılları arasında Nigoğos Balyan'a yaptırıldı. Padişahların dinlenme ve av sonrası mola yeri olarak kullanıldı. Merasim Köşkü ve Maiyet Köşkü olmak üzere iki yapıdan oluşur.\n\nAdını bahçesindeki ıhlamur ağaçlarından alır. Bugün şehrin ortasında sakin bir bahçe ve kafe.",
    hidden: ["Merasim Köşkü'nün barok cephesi", "Bahçedeki çay bahçesi ve ıhlamur ağaçları"],
    sources: [SRC.milliSaraylar]
  },
  cagaloglu: {
    history: "Cağaloğlu Hamamı, I. Mahmud tarafından 1741'de Ayasofya'daki kütüphanesine gelir sağlamak için yaptırıldı. Osmanlı döneminde yapılan son büyük hamamlardandır ve barok süslemeleriyle dikkat çeker.\n\nDünyaca ünlü birçok kişinin ziyaret ettiği hamam, \"ölmeden önce görülmesi gereken 1000 yer\" listelerine girmiştir; birçok film ve klipte yer almıştır.",
    hidden: ["Göbek taşı ve kubbedeki ışık delikleri", "Kadınlar ve erkekler bölümünün ayrı kapıları", "Barok mermer kurnalar"]
  },
  sirkeci: {
    history: "Sirkeci Garı, Rumeli Demiryolları'nın İstanbul'daki son durağı olarak 1888-1890 yılları arasında Alman mimar August Jasmund tarafından yapıldı. Doğu ve Batı mimarisini harmanlayan oryantalist üslubuyla dikkat çeker.\n\nParis'ten gelen efsanevi Orient Express (Doğu Ekspresi) bu garda son bulurdu. Agatha Christie'nin \"Doğu Ekspresinde Cinayet\" romanı da bu yolculuğu konu alır.",
    hidden: ["Orient Express'in son durağı", "Gül pencere biçimli büyük vitraylar", "Gar içindeki Demiryolu Müzesi"]
  },
  mozaikmuzesi: {
    history: "Büyük Saray, Bizans imparatorlarının yaklaşık 700 yıl yaşadığı dev saray kompleksiydi; bugünkü Sultanahmet Camii ve Arasta Çarşısı'nın altında kaldı. 1930'larda yapılan kazılarda sarayın bir avlusuna ait yaklaşık 1872 metrekarelik taban mozaiği bulundu.\n\n5.-6. yüzyıla tarihlenen mozaiklerde av sahneleri, çocuk oyunları, hayvan mücadeleleri ve mitolojik figürler yaklaşık 80-90 milyon küçük taşla işlenmiştir. Mozaikler bulundukları yerde sergileniyor.",
    hidden: ["Kartalla yılanın mücadele sahnesi", "Fil ile aslan mozaiği", "Çocukların çember çevirdiği sahne", "Bıyıklı adam başı mozaiği"]
  },
  arasta: {
    history: "Arasta Çarşısı, 17. yüzyılda Sultanahmet Camii külliyesinin bir parçası olarak, caminin giderlerini karşılayacak kira geliri için yapıldı. Sıra halinde dizilmiş tek katlı dükkânlardan oluşur.\n\nÇarşının içinden, altında Büyük Saray'ın mozaiklerinin bulunduğu Mozaik Müzesi'ne girilir. Bugün halı, kilim, çini ve el sanatları satılan sakin bir çarşı.",
    hidden: ["Mozaik Müzesi'nin girişi", "Sultanahmet Camii'nin arkasından manzara"]
  },
  panorama: {
    history: "Panorama 1453 Tarih Müzesi, 2009'da Topkapı'da, fethin gerçekleştiği surların hemen yanında açıldı. Kubbeli binanın içinde 38 metre çapında, 360 derecelik bir panorama resmi bulunur.\n\nResim, 29 Mayıs 1453 sabahı Osmanlı ordusunun Topkapı surlarını aştığı anı, ses efektleriyle birlikte canlandırır. Ön plandaki gerçek objeler resimle birleşerek derinlik hissi verir.",
    hidden: ["360° fetih resmi ve ön plandaki gerçek objeler", "Ulubatlı Hasan'ın sancağı diktiği an", "Müzenin hemen yanındaki Topkapı surları"]
  },
  rahmikoc: {
    history: "Rahmi M. Koç Müzesi, Rahmi Koç tarafından 1994'te Hasköy'deki tarihi Lengerhane binasında açıldı. Lengerhane, Bizans döneminden kalma bir yapının üzerine Osmanlı'da çapa ve zincir dökümü için kullanılan bir atölyedir. Müze sonra karşısındaki eski Hasköy Tersanesi'ne de genişledi.\n\nTürkiye'nin ilk büyük sanayi müzesidir: içine girilebilen bir denizaltı, uçaklar, trenler, klasik otomobiller, gemiler ve oyuncaklar sergileniyor.",
    hidden: ["İçine girilebilen TCG Uluçalireis denizaltısı", "Tarihi Lengerhane binası", "Atatürk'ün kullandığı saltanat vagonu"],
    sources: [SRC.rmk]
  },
  miniaturk: {
    history: "Miniatürk, 2003'te Haliç kıyısında Sütlüce'de açıldı. Türkiye'den ve eski Osmanlı topraklarından yüzden fazla yapının 1/25 ölçekli maketleri sergileniyor: Ayasofya, Sümela Manastırı, Selimiye Camii, Kudüs'teki Mescid-i Aksa gibi.\n\nAçık hava müzesi, aileler ve çocuklar için de keyifli bir gezi alanıdır.",
    hidden: ["Ayasofya ve Selimiye maketleri", "Artık yerinde olmayan yapıların maketleri"]
  },
  denizmuzesi: {
    history: "İstanbul Deniz Müzesi, 1897'de kurulan ve Türkiye'nin askeri alanda ilk müzesi olan kurumun devamıdır. Beşiktaş'taki yeni binasına 2013'te taşındı. Barbaros Hayreddin Paşa'nın türbesinin hemen yanındadır.\n\nMüzede padişahların denizde kullandığı saltanat kayıkları ve dünyada ayakta kalan tek orijinal kadırga olan Kadırga-i Hümayun sergilenir.",
    hidden: ["Kadırga-i Hümayun: dünyada ayakta kalan tek orijinal kadırga", "Süslü saltanat kayıkları", "Yanındaki Barbaros Hayreddin Paşa Türbesi (Mimar Sinan)"]
  },
  istmodern: {
    history: "İstanbul Modern, 2004'te Eczacıbaşı ailesinin öncülüğünde Karaköy'de eski bir antrepoda açıldı ve Türkiye'nin ilk modern ve çağdaş sanat müzesi oldu. 2023'te İtalyan mimar Renzo Piano'nun tasarladığı yeni binasına taşındı.\n\nKoleksiyonda Türkiye'nin modern ve çağdaş sanatının önemli eserleri, fotoğraf koleksiyonu ve uluslararası sergiler bulunur. Terası ve kafesi Boğaz'a bakar.",
    hidden: ["Renzo Piano'nun tasarladığı yeni bina", "Çatı terasından Boğaz ve Tarihi Yarımada manzarası"],
    sources: [SRC.istModern]
  },
  resimheykel: {
    history: "İstanbul Resim ve Heykel Müzesi, Atatürk'ün isteğiyle 1937'de Dolmabahçe Sarayı'nın veliaht dairesinde açıldı ve Türkiye'nin ilk resim ve heykel müzesidir. Uzun yıllar sonra Tophane'deki yeni binasına taşındı.\n\nOsman Hamdi Bey, Hoca Ali Rıza, Şeker Ahmed Paşa, İbrahim Çallı gibi ressamların eserleriyle Türk resim sanatının gelişimini gösterir.",
    hidden: ["Osman Hamdi Bey ve Şeker Ahmed Paşa eserleri", "Asker ressamlar kuşağının manzara resimleri"]
  },
  sakipsabanci: {
    history: "Sakıp Sabancı Müzesi, 2002'de Emirgan'daki Atlı Köşk'te açıldı. Köşk, 1925'te mimar Edouard De Nari tarafından Mısır Hidivi ailesinden Prens Mehmed Ali Hasan için yapıldı; bahçesindeki at heykeli yüzünden \"Atlı Köşk\" denir. Sabancı ailesi köşkü 1951'de satın aldı.\n\nMüzenin hat koleksiyonu dünyanın en önemlilerinden biridir. Picasso, Rodin, Dalí gibi sanatçıların uluslararası sergileri burada düzenlendi.",
    hidden: ["Bahçedeki at heykeli (Atlı Köşk adını veren)", "Osmanlı hat koleksiyonu", "Boğaz manzaralı bahçe ve kafe"],
    sources: [SRC.ssm]
  },
  masumiyet: {
    history: "Masumiyet Müzesi, Nobel ödüllü yazar Orhan Pamuk'un 2008'de yayımlanan aynı adlı romanıyla eş zamanlı tasarladığı ve 2012'de Çukurcuma'da açtığı müzedir. Romandaki Kemal ile Füsun'un aşk hikâyesini, 1950-2000 arası İstanbul hayatından toplanan gündelik eşyalarla anlatır.\n\nMüze, 2014'te Avrupa Yılın Müzesi ödülünü aldı. Roman yanınızdaysa girişte bilet yerine geçen sayfa damgalanır.",
    hidden: ["Füsun'un içtiği 4213 sigara izmaritinin sergilendiği duvar", "Romanın her bölümü için bir vitrin", "Romandaki bilet sayfası ile ücretsiz giriş"],
    sources: [SRC.masumiyet]
  },
  saltgalata: {
    history: "SALT Galata'nın binası, Osmanlı Bankası'nın genel merkezi olarak 1890-1892 yılları arasında mimar Alexandre Vallaury tarafından yapıldı. Bina iki cepheli tasarlandı: Bankalar Caddesi'ne bakan cephe neo-klasik, arka cephe ise Osmanlı-oryantalist üsluptadır.\n\n1896'da Ermeni militanların banka baskını burada yaşandı. Bugün SALT Galata olarak ücretsiz araştırma kütüphanesi, arşiv, sergi alanları, kitapçı ve kafeyle hizmet veriyor.",
    hidden: ["Bodrumdaki eski banka kasaları ve Osmanlı Bankası Müzesi", "İki farklı üslupta cephe", "Ücretsiz araştırma kütüphanesi"],
    sources: [SRC.salt]
  },
  yoros: {
    history: "Yoros Kalesi, Boğaz'ın Karadeniz'e açıldığı yerde, Anadolu Kavağı'nın tepesindedir. Antik çağda burada Zeus'a adanmış bir tapınak bulunduğu düşünülür. Bugünkü kale Bizans döneminde yapıldı, 14. yüzyılda Cenevizlilerin eline geçti; bu yüzden \"Ceneviz Kalesi\" de denir.\n\nKaleden Karadeniz'in Boğaz'la buluştuğu yer ve Yavuz Sultan Selim Köprüsü görülür.",
    hidden: ["Karadeniz ve Boğaz'ın birleştiği manzara", "Antik Zeus tapınağı rivayeti", "Bizans ve Ceneviz arması kalıntıları"]
  },
  botter: {
    history: "Botter Apartmanı, Sultan II. Abdülhamid'in saray terzisi Hollandalı Jean Botter için İtalyan mimar Raimondo D'Aronco tarafından 1900-1901'de yapıldı. İstanbul'daki ilk art nouveau yapı olarak kabul edilir; alt katı terzi dükkânı, üst katları ev olarak tasarlandı.\n\nUzun yıllar bakımsız kaldıktan sonra kapsamlı bir restorasyonla yeniden açıldı.",
    hidden: ["Cephedeki art nouveau demir korkuluklar ve taş çiçek motifleri", "D'Aronco'nun İstanbul'daki diğer eserleri ile benzerlik"]
  },
  misirapt: {
    history: "Mısır Apartmanı, mimar Hovsep Aznavur tarafından 1910'da Mısır Hidivi ailesi için yapıldığı anlatılan art nouveau apartmandır. Cumhuriyet döneminde sanatçıların ve yazarların yaşadığı, galerilerin bulunduğu bir yapı oldu.\n\nÇatı katındaki mekânlar, İstiklal'den Boğaz'a uzanan manzarasıyla bilinir.",
    hidden: ["Çatı katından manzara", "Merdiven boşluğundaki demir işçiliği"]
  },
  narmanli: {
    history: "Narmanlı Han, 1831'de Rus Elçiliği binası olarak yapıldı. Sonra Rus Konsolosluğu ve hapishanesi olarak kullanıldı. 1930'larda Narmanlı ailesi tarafından satın alındı ve bir iş hanı oldu.\n\nYazar Ahmet Hamdi Tanpınar, ressam Aliye Berger gibi sanatçılar burada yaşadı ya da atölye kullandı. Restorasyondan sonra avlusu ve mağazalarıyla yeniden canlandı.",
    hidden: ["İç avlu", "Ahmet Hamdi Tanpınar'ın yaşadığı han"]
  },
  atlaspasaji: {
    history: "Atlas Pasajı, 1870'lerde Ermeni bir aile tarafından yaptırılan tarihi bir pasajdır. İçindeki Atlas Sineması 1948'de açıldı ve uzun yıllar İstanbul Film Festivali'nin önemli salonlarından biri oldu.\n\nRestorasyondan sonra pasajda İstanbul Sinema Müzesi açıldı; Yeşilçam'ın kostümleri, afişleri ve sinema makineleri sergileniyor.",
    hidden: ["Tarihi Atlas Sineması salonu", "Yeşilçam kostümleri ve afişleri"]
  },
  kumbaraci: {
    history: "Kumbaracı Yokuşu, Galata'dan Tophane'ye inen dik bir yokuştur. Adını, Osmanlı ordusunda humbaracı (bombacı) ocağını yeniden düzenleyen Humbaracı Ahmed Paşa'nın (Fransız Comte de Bonneval) burada yaşamasından aldığı anlatılır.\n\nRenkli eski binaları, küçük tiyatroları, atölyeleri ve kafeleriyle fotoğrafçıların sevdiği bir sokak.",
    hidden: ["Yokuş boyunca küçük atölyeler ve tiyatrolar", "Renkli eski binalar"]
  },
  yeldegirmeni: {
    history: "Yeldeğirmeni, adını 19. yüzyılda burada bulunan yel değirmenlerinden alır. Haydarpaşa Garı'nın yapımıyla demiryolu çalışanlarının yerleştiği ilk apartmanlaşmış mahallelerden biri oldu.\n\nSon yıllarda bina cephelerine yapılan dev duvar resimleri (mural), küçük kafeleri, sanat atölyeleri ve sahne mekânlarıyla İstanbul'un sokak sanatı merkezlerinden biri oldu.",
    hidden: ["Dev duvar resimleri", "Ayatriada Kilisesi", "Ara sokak kafeleri"]
  },
  sahaflar: {
    history: "Sahaflar Çarşısı'nın kökleri Bizans döneminde Theodosius Forumu yakınındaki kitap ve kâğıt pazarına (Khartoprateia) uzanır. Osmanlı döneminde kitapçılar önce Kapalıçarşı'nın içindeydi; 1894 depreminden sonra bugünkü yerine, Beyazıt Camii ile Kapalıçarşı arasındaki avluya taşındılar.\n\nUzun yıllar yalnızca el yazması kitaplar satıldı; matbaa kitapları zamanla girdi. Avlunun ortasında ilk Türk matbaacısı İbrahim Müteferrika'nın büstü bulunur.",
    hidden: ["İbrahim Müteferrika büstü", "Osmanlıca kitaplar, hat levhaları ve minyatürler", "Beyazıt Camii avlusuna açılan kapı"]
  },
  suleymaniyekutup: {
    history: "Süleymaniye Yazma Eser Kütüphanesi, 1918'de Süleymaniye Külliyesi'nin Evvel ve Sani medreselerinde kuruldu. İstanbul'daki pek çok vakıf kütüphanesinin koleksiyonları burada toplandı.\n\nBugün 100 binden fazla el yazmasıyla dünyanın en zengin İslami el yazması koleksiyonlarından birine sahiptir.",
    hidden: ["Mimar Sinan'ın yaptığı medrese avlusu", "Dünyanın en zengin el yazması koleksiyonlarından biri"]
  },
  ataturkkitapligi: {
    history: "Atatürk Kitaplığı, İstanbul Belediyesi'nin kütüphanesi olarak Cumhuriyet'in ilk yıllarında kuruldu. Bugünkü binası, Türk mimarisinin önemli isimlerinden Sedat Hakkı Eldem tarafından tasarlanarak 1976'da açıldı.\n\nOsmanlı dönemi gazeteleri, haritalar, kartpostallar, gravürler ve İstanbul üzerine yazılmış kitaplardan oluşan koleksiyonuyla İstanbul araştırmacılarının en önemli adreslerinden biridir.",
    hidden: ["Boğaz manzaralı okuma salonu", "İstanbul'un eski kartpostal ve gravür koleksiyonu"]
  },
  gulluoglu: { history: "Karaköy Güllüoğlu, kökleri 19. yüzyılda Gaziantep'te baklava yapan Güllü ailesine uzanan, 1949'dan beri Karaköy'de hizmet veren tarihi baklavacıdır. Baklavanın İstanbul'daki en bilinen adreslerinden biri." },
  vefabozacisi: { history: "Vefa Bozacısı, 1876'da Hacı Sadık Bey tarafından açıldı ve hâlâ aynı ailenin elinde. Boza, darıdan yapılan, üstüne tarçın ve leblebi serpilen geleneksel bir kış içeceğidir. Dükkânda Atatürk'ün 1937'de boza içtiği bardak sergileniyor.", hidden: ["Atatürk'ün bardağı", "Tarihi mermer tezgâh"] }
};

// Yeni yer: Ahi Çelebi Camii
window.PLACES.push({
  id: "ahicelebi", name: "Ahi Çelebi Camii", cat: "cami", lat: 41.01889, lng: 28.96833,
  area: "Unkapanı / Eminönü", wiki: "Ahi Çelebi Camii", featured: true, duration: 15, hours: "mosque", insta: true,
  history: "", hidden: []
});

// Ayrıntıları yerlerin üstüne yaz
for (const p of window.PLACES) {
  const d = window.DETAILS[p.id];
  if (!d) continue;
  if (d.history) p.history = d.history;
  if (d.hidden) p.hidden = d.hidden;
  if (d.sources) p.sources = d.sources;
}
})();
