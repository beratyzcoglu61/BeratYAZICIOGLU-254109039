/**
 * OTOREHBER — MODÜLER İÇERİK YAPILANDIRMASI (SITE_DATA)
 */
window.SITE_DATA = {
  "brand": {
    "name": "OTOREHBER",
    "contactEmail": "berat_yazicioglu25@erdogan.edu.tr",
    "tagline": "Tarafsız araç incelemeleri; benzinli, dizel, hibrit ve elektrikli bütün marka-modellerin gerçek görüntüleri, motor/beygir seçenekleri ve avantaj-dezavantaj analizleri.",
    "copyright": "© 2026 OtoRehber. Tüm hakları saklıdır."
  },
  "navigation": [
    {
      "label": "Ana Sayfa",
      "href": "#hero"
    },
    {
      "label": "Araçlar",
      "href": "#brands",
      "wide": true,
      "groups": [
        {
          "title": "Yakıt Türüne Göre",
          "links": [
            { "label": "Benzinli", "href": "#fuel:benzinli", "desc": "Turbo ve atmosferik benzinli modeller" },
            { "label": "Dizel", "href": "#fuel:dizel", "desc": "Uzun yol ve tork odaklı seçenekler" },
            { "label": "Hibrit", "href": "#fuel:hibrit", "desc": "Tam, hafif ve plug-in hibritler" },
            { "label": "Elektrikli", "href": "#fuel:elektrikli", "desc": "Menzil, şarj ve batarya detayları" },
            { "label": "LPG", "href": "#fuel:lpg", "desc": "Fabrika çıkışlı ve LPG'ye uygun araçlar" }
          ]
        },
        {
          "title": "Kasa Tipine Göre",
          "links": [
            { "label": "Hatchback", "href": "#body:hatchback", "desc": "Şehir içi pratik kompaktlar" },
            { "label": "Sedan", "href": "#body:sedan", "desc": "Geniş bagajlı aile araçları" },
            { "label": "Station Wagon", "href": "#body:station-wagon", "desc": "Maksimum bagaj ve uzun yol" },
            { "label": "SUV & Crossover", "href": "#body:suv-crossover", "desc": "Yüksek sürüş ve arazi kabiliyeti" },
            { "label": "Coupe / Liftback", "href": "#body:coupe-liftback", "desc": "Sportif ve dinamik tasarımlar" }
          ]
        },
        {
          "title": "Keşfet",
          "links": [
            { "label": "Tüm Marka & Modeller", "href": "#brands", "desc": "Bütün kataloğu filtrele ve ara" },
            { "label": "Kategoriler", "href": "#categories", "desc": "Yakıt ve segment kategorileri" },
            { "label": "Araç Karşılaştır", "href": "#compare", "desc": "3 aracı yan yana kıyasla" },
            { "label": "OtoBot'a Danış", "action": "bot", "desc": "Hangi araç size uygun? Birlikte bakalım" }
          ]
        }
      ]
    },
    {
      "label": "Markalar",
      "href": "#brands",
      "brandsMenu": true
    },
    {
      "label": "Karşılaştır",
      "href": "#compare"
    },
    {
      "label": "Rehberler",
      "href": "#featured",
      "groups": [
        {
          "title": "Editör Seçkisi",
          "featuredLinks": true
        },
        {
          "title": "Daha Fazlası",
          "links": [
            { "label": "Tüm Rehberler", "href": "#featured", "desc": "Satın alma ve bakım yazıları" },
            { "label": "Galeri", "href": "#gallery", "desc": "Otomobil detay seçkisi" },
            { "label": "Sıkça Sorulan Sorular", "href": "#faq", "desc": "Site ve üyelik hakkında" }
          ]
        }
      ]
    },
    {
      "label": "Kurumsal",
      "href": "#about",
      "groups": [
        {
          "title": "OtoRehber",
          "links": [
            { "label": "Hakkımızda", "href": "#about", "desc": "Tarafsız rehberlik yaklaşımımız" },
            { "label": "İletişim", "href": "#cta", "desc": "Bize ulaşmanın yolları" },
            { "label": "Bize Yazın", "action": "contact", "desc": "Soru, öneri veya inceleme talebi" },
            { "label": "Hesabım", "action": "account", "desc": "Favoriler ve sorularım" },
            { "label": "OtoBot Asistan", "action": "bot", "desc": "7/24 araç danışmanınız" }
          ]
        }
      ]
    }
  ],
  "hero": {
    "eyebrow": "Güncel Otomobil Rehberi",
    "title": "Doğru aracı seçin, her kilometrede bilinçli sürün.",
    "description": "Volkswagen'den BMW'ye, Seat'tan Ford ve Skoda'ya bütün popüler markaların benzinli, dizel, hibrit ve elektrikli modellerini farklı motor/beygir seçenekleriyle inceleyin.",
    "primaryCta": {
      "label": "Kategorileri Keşfet",
      "href": "#categories"
    },
    "secondaryCta": {
      "label": "Bütün Marka & Modeller",
      "href": "#brands"
    },
    "image": "assets/images/hero.jpg",
    "imageAlt": "Koyu stüdyo ışığında modern spor otomobil silüeti ve kırmızı stop detayı"
  },
  "categoriesSection": {
    "eyebrow": "Kategoriler",
    "title": "Araç ve Rehber Kategorileri",
    "subtitle": "İncelemek istediğiniz yakıt tipini veya kasa segmentini seçin; ilgili tüm marka ve modeller gerçek fotoğraflarıyla gelsin."
  },
  "categories": [
    {
      "id": "cat-benzin",
      "tag": "Kategori 01",
      "title": "Benzinli Arabalar",
      "filterFuel": "Benzinli",
      "filterBody": "Tümü",
      "description": "Atmosferik ve turbo benzinli tüm popüler sedan, hatchback ve SUV modelleri.",
      "image": "assets/images/cars/vw-golf.jpg",
      "imageAlt": "Volkswagen Golf benzinli hatchback"
    },
    {
      "id": "cat-dizel",
      "tag": "Kategori 02",
      "title": "Dizel Arabalar",
      "filterFuel": "Dizel",
      "filterBody": "Tümü",
      "description": "Yüksek torklu ve uzun yolda ekonomik dizel motorlu marka ve modeller.",
      "image": "assets/images/cars/vw-passat.jpg",
      "imageAlt": "Volkswagen Passat dizel sedan"
    },
    {
      "id": "cat-hibrit",
      "tag": "Kategori 03",
      "title": "Hibrit Arabalar",
      "filterFuel": "Hibrit",
      "filterBody": "Tümü",
      "description": "Mild ve Full Hybrid teknolojisiyle şehir içinde düşük tüketim sunan modeller.",
      "image": "assets/images/cars/toyota-corolla.jpg",
      "imageAlt": "Toyota Corolla Hybrid"
    },
    {
      "id": "cat-ev",
      "tag": "Kategori 04",
      "title": "Elektrikli Arabalar",
      "filterFuel": "Elektrikli",
      "filterBody": "Tümü",
      "description": "Tam elektrikli araçların menzil, batarya ve hızlı şarj analizleri.",
      "image": "assets/images/cars/togg-t10x.jpg",
      "imageAlt": "Togg T10X elektrikli SUV"
    },
    {
      "id": "cat-suv",
      "tag": "Kategori 05",
      "title": "SUV & Crossover",
      "filterFuel": "Tümü",
      "filterBody": "SUV & Crossover",
      "description": "B, C ve D segmenti bütün marka ve modellerin SUV seçenekleri.",
      "image": "assets/images/cars/skoda-kodiaq.jpg",
      "imageAlt": "Skoda Kodiaq SUV"
    },
    {
      "id": "cat-sedan",
      "tag": "Kategori 06",
      "title": "Sedan & Hatchback",
      "filterFuel": "Tümü",
      "filterBody": "Sedan",
      "description": "Aile sedanları, liftback ve kompakt hatchback incelemeleri.",
      "image": "assets/images/cars/bmw-3.jpg",
      "imageAlt": "BMW 3 Serisi Sedan"
    }
  ],
  "brandsSection": {
    "eyebrow": "Marka & Model Rehberi",
    "title": "Bütün Markalar, Kasa Tipleri ve Motor Seçenekleri",
    "subtitle": "Motor türü, kasa tipi veya markaya göre filtreleyin; herhangi bir araca tıklayarak tüm motor/beygir seçeneklerini, avantajlarını ve dezavantajlarını görün."
  },
  "fuelCategories": [
    "Tümü",
    "Benzinli",
    "LPG",
    "Dizel",
    "Hibrit",
    "Elektrikli"
  ],
  "bodyCategories": [
    "Tümü",
    "Hatchback",
    "Sedan",
    "Station Wagon",
    "SUV & Crossover",
    "Coupe / Liftback"
  ],
  "brands": [
    "Tümü",
    "Volkswagen",
    "BMW",
    "Seat",
    "Ford",
    "Skoda",
    "Renault",
    "Fiat",
    "Toyota",
    "Hyundai",
    "Peugeot",
    "Mercedes-Benz",
    "Audi",
    "Opel",
    "Honda",
    "Dacia",
    "Tofaş",
    "Alfa Romeo",
    "Ferrari",
    "Lamborghini",
    "Bugatti",
    "McLaren",
    "Lotus",
    "Pagani",
    "Porsche",
    "Aston Martin",
    "Maserati",
    "Rolls-Royce",
    "Bentley",
    "Koenigsegg",
    "Kia",
    "Volvo",
    "Nissan",
    "Togg",
    "Tesla",
    "BYD"
  ],
  "carModels": [
    {
      "id": "vw-golf",
      "brand": "Volkswagen",
      "model": "Golf (7 / 7.5 / 8)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2013 – Güncel",
      "summary": "Sınıfının referans sürüş dengesi ve iç mekan kalitesi; benzinli, dizel ve performans seçenekleriyle.",
      "image": "assets/images/cars/vw-golf.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 TSI 110 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI 3 Silindir Turbo",
          "guc": "110 HP / 200 Nm",
          "sanziman": "6 İleri Manuel / 7 DSG",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Turbo Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "5 Manuel / 7 DSG",
          "tuketim": "4.4 L / 100 km"
        },
        {
          "label": "2.0 GTI 245 HP",
          "fuel": "Benzinli",
          "motor": "2.0 TSI GTI",
          "guc": "245 HP / 370 Nm",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "7.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI 3 Silindir Turbo",
        "guc": "110 HP / 200 Nm",
        "sanziman": "6 İleri Manuel / 7 DSG",
        "tuketim": "5.3 L / 100 km"
      },
      "pros": [
        "Yüksek iç mekan malzeme kalitesi ve ergonomik kokpit",
        "Dengeli süspansiyon, sessiz kabin ve yüksek ikinci el likiditesi",
        "1.5 TSI ACT silindir kapama ile düşük uzun yol tüketimi"
      ],
      "chronics": [
        "7 ileri kuru kavrama DQ200 DSG mekatronik ve kavrama aşınması",
        "Su devirdaim pompası (termostat gövdesi) sızıntıları",
        "Golf 8 erken serilerde multimedya ve dokunmatik tuş takılmaları"
      ],
      "advice": "Alırken soğuk çalıştırmada DSG geçişlerini ve devirdaim çevresindeki antifriz izlerini kontrol ettirin."
    },
    {
      "id": "vw-polo",
      "brand": "Volkswagen",
      "model": "Polo (AW)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2017 – Güncel",
      "summary": "B sınıfında C segmentine yakın yalıtım ve tokluk sunan şehir içi otomobili.",
      "image": "assets/images/cars/vw-polo.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 MPI 80 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Atmosferik Benzin",
          "guc": "80 HP / 93 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "1.0 TSI 95 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo Benzin",
          "guc": "95 HP / 175 Nm",
          "sanziman": "5 Manuel / 7 DSG",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "1.0 TSI 110 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo Benzin",
          "guc": "110 HP / 200 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 Atmosferik Benzin",
        "guc": "80 HP / 93 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.7 L / 100 km"
      },
      "pros": [
        "Sınıfına göre üstün kabin yalıtımı ve sağlamlık hissi",
        "1.0 TSI motorun şehir içi canlı ivmelenmesi",
        "Çok hızlı ikinci el alım-satım likiditesi"
      ],
      "chronics": [
        "1.0 MPI motorun yokuş ve uzun yolda güçsüz kalması",
        "Kuru kavrama DSG yoğun trafikte ısınma hassasiyeti",
        "Rakiplerine göre yüksek ikinci el fiyatı"
      ],
      "advice": "Şehir dışı da kullanacaksanız 1.0 MPI yerine mutlaka turbo 1.0 TSI seçin."
    },
    {
      "id": "vw-passat",
      "brand": "Volkswagen",
      "model": "Passat Sedan (B8 / B8.5)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2015 – 2023",
      "summary": "Geniş arka yaşam alanı ve uzun yol konforuyla D segmenti sedan lideri.",
      "image": "assets/images/cars/vw-passat-sedan.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.6 TDI 120 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Turbo Dizel",
          "guc": "120 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "2.0 TDI 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Turbo Dizel",
          "guc": "150 HP / 340 Nm",
          "sanziman": "6/7 İleri Islak DSG",
          "tuketim": "4.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "Sınıfının en geniş arka diz mesafesi ve 586 L bagaj hacmi",
        "Yüksek hızlarda kararlı yol tutuşu ve ses yalıtımı",
        "2.0 TDI motorla yüksek tork ve zahmetsiz sollama"
      ],
      "chronics": [
        "DQ200 (1.6 TDI / 1.5 TSI) DSG kavrama titremesi ve basınç tüpü arızaları",
        "TDI motorlarda AdBlue ısıtıcı ve NOx sensörü arızaları",
        "Sunroof tahliye kanallarının tıkanması sonucu su alma riski"
      ],
      "advice": "Sunroof giderlerini kontrol edin; yüksek kilometrede DPF ve DSG kavrama geçmişini sorgulayın."
    },
    {
      "id": "vw-troc",
      "brand": "Volkswagen",
      "model": "T-Roc",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "Golf platformu üzerine kurulu sportif B/C-SUV.",
      "image": "assets/images/cars/vw-troc.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Turbo Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "6.3 L / 100 km"
      },
      "pros": [
        "Dinamik dış tasarım ve yüksek sürüş pozisyonu",
        "1.5 TSI 150 HP motorla seri performans",
        "Kompakt boyutlarla kolay şehir içi park"
      ],
      "chronics": [
        "2022 makyaj öncesi sert ön göğüs plastiği",
        "DQ200 kuru kavrama DSG trafik hassasiyeti",
        "Arka bagaj eşiğinin yüksek olması"
      ],
      "advice": "İç mekan yumuşak malzeme kalitesi için 2022 sonrası makyajlı kasayı tercih edin."
    },
    {
      "id": "vw-tiguan",
      "brand": "Volkswagen",
      "model": "Tiguan (Mk2)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – 2024",
      "summary": "Kızaklı arka koltukları ve sağlam gövde hissiyle aile dostu C-SUV.",
      "image": "assets/images/cars/vw-tiguan.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.9 L / 100 km"
        },
        {
          "label": "2.0 TDI 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI 4Motion Dizel",
          "guc": "150 HP / 340 Nm",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "6.9 L / 100 km"
      },
      "pros": [
        "Kızaklı arka koltuklar sayesinde esnek 615 L bagaj",
        "Yüksek görüş açısı ve kaliteli süspansiyon",
        "4Motion versiyonlarda güçlü kış tutuşu"
      ],
      "chronics": [
        "Panoramik cam tavan perde sarkması ve fitil sesleri",
        "1.5 TSI devirdaim pompası su eksiltme",
        "Önden çekişli modellerde DSG trafik ısınması"
      ],
      "advice": "Cam tavan fitillerini ve soğutma suyu devirdaimini kontrol ettirin."
    },
    {
      "id": "bmw-1",
      "brand": "BMW",
      "model": "1 Serisi (F20 / F40 / F70)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2012 – Güncel",
      "summary": "F20'de arkadan itiş, F40/F70'te ise geniş kabin ve M135i performansıyla premium C-Hatchback.",
      "image": "assets/images/cars/bmw-1.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "116i / 118i 136–140 HP",
          "fuel": "Benzinli",
          "motor": "1.5 3 Silindir Turbo",
          "guc": "136 – 140 HP / 220 Nm",
          "sanziman": "7 Çift Kavrama / 8 ZF",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "116d / 118d 116–150 HP",
          "fuel": "Dizel",
          "motor": "1.5 / 2.0 Dizel",
          "guc": "116 – 150 HP",
          "sanziman": "7 Çift Kavrama / 8 ZF",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "120i 170 HP (F70)",
          "fuel": "Hibrit",
          "motor": "1.5 Mild Hybrid",
          "guc": "170 HP / 280 Nm",
          "sanziman": "7 İleri Steptronic",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "M135i xDrive 306 HP",
          "fuel": "Benzinli",
          "motor": "2.0 B48 Turbo AWD",
          "guc": "306 HP / 450 Nm",
          "sanziman": "8 İleri Aisin Otomatik",
          "tuketim": "7.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 3 Silindir Turbo",
        "guc": "136 – 140 HP / 220 Nm",
        "sanziman": "7 Çift Kavrama / 8 ZF",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "F20 kasada sınıfındaki tek arkadan itişli hatchback sürüş keyfi",
        "F40/F70 kasada çok artan arka diz mesafesi ve 380 L bagaj",
        "M135i'de 4.8 sn 0-100 km/s performansı"
      ],
      "chronics": [
        "F20 116i (N13) motorlarda su kaçağı, vanos ve zincir hassasiyeti",
        "F40'ta önden çekişli karakter ve sert M Sport süspansiyon",
        "Arka kapı açıklığının ortalama kalması"
      ],
      "advice": "F20 alacaksanız 2015+ makyajlı 118i/116d; güncel teknoloji için F40/F70 118i veya 120i tercih edin."
    },
    {
      "id": "bmw-2",
      "brand": "BMW",
      "model": "2 Serisi (Coupe / Gran Coupe / AT)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2014 – Güncel",
      "summary": "Çerçevesiz kapılı 4 kapılı Gran Coupe, arkadan itişli Coupe ve aile odaklı Active Tourer.",
      "image": "assets/images/cars/bmw-2.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "218i 136/140 HP",
          "fuel": "Benzinli",
          "motor": "1.5 3 Silindir Turbo",
          "guc": "136 – 140 HP / 220 Nm",
          "sanziman": "7 İleri Steptronic",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "216d / 218d 116–150 HP",
          "fuel": "Dizel",
          "motor": "1.5 / 2.0 Dizel",
          "guc": "116 – 150 HP",
          "sanziman": "7/8 İleri Otomatik",
          "tuketim": "4.6 L / 100 km"
        },
        {
          "label": "220i 170–184 HP",
          "fuel": "Hibrit",
          "motor": "1.5 mHEV / 2.0 Turbo",
          "guc": "170 – 184 HP",
          "sanziman": "7/8 İleri Otomatik",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "M240i xDrive 374 HP",
          "fuel": "Benzinli",
          "motor": "3.0 B58 Sıralı 6 AWD",
          "guc": "374 HP / 500 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 3 Silindir Turbo",
        "guc": "136 – 140 HP / 220 Nm",
        "sanziman": "7 İleri Steptronic",
        "tuketim": "6.3 L / 100 km"
      },
      "pros": [
        "Gran Coupe'de çerçevesiz kapılar ve 430 L bagaj hacmi",
        "2 Serisi Coupe (G42) safkan arkadan itiş ve M240i 6 silindir keyfi",
        "Active Tourer'da yüksek tavanlı aile pratikliği"
      ],
      "chronics": [
        "Gran Coupe'de eğimli tavan nedeniyle arka baş mesafesinin dar olması",
        "M Sport paketlerde sert süspansiyon",
        "3 silindirli 218i'de tam gazda motor sesi"
      ],
      "advice": "Hem şık hem pratik kullanım için 218i Gran Coupe; safkan sürüş için G42 Coupe öne çıkar."
    },
    {
      "id": "bmw-3",
      "brand": "BMW",
      "model": "3 Serisi (F30 / G20)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2012 – Güncel",
      "summary": "ZF8 şanzıman ve arkadan itiş sürüş dinamiğiyle spor sedan referansı.",
      "image": "assets/images/cars/bmw-3.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "320i 170 HP",
          "fuel": "Benzinli",
          "motor": "1.6 / 2.0 Turbo Benzin",
          "guc": "170 HP / 250 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "320d 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 B47 Turbo Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "330i 258 HP",
          "fuel": "Benzinli",
          "motor": "2.0 B48 Turbo Benzin",
          "guc": "258 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 / 2.0 Turbo Benzin",
        "guc": "170 HP / 250 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "7.4 L / 100 km"
      },
      "pros": [
        "8 ileri ZF tam otomatik şanzımanın kusursuz hızı ve sağlamlığı",
        "Arkadan itişli dengeli şasi ve keskin direksiyon",
        "G20 kasada üst düzey ses yalıtımı ve B48 motor kalitesi"
      ],
      "chronics": [
        "F30 N13 (2012-2015) motorlarda su kaçağı, vanos ve zincir uzaması",
        "Kapı iç tutamağı kaplamasının zamanla erimesi",
        "2015 öncesi N47 dizellerde arka eksantrik zinciri sesi"
      ],
      "advice": "F30 yerine G20 kasa veya en azından 2016+ bakımlı B47/B48 motorlu LCI tercih edin."
    },
    {
      "id": "bmw-4",
      "brand": "BMW",
      "model": "4 Serisi (Coupe / Gran Coupe)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2014 – Güncel",
      "summary": "Sportif coupe çizgileri ve Gran Coupe'nin pratik liftback bagajı bir arada.",
      "image": "assets/images/cars/bmw-4.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "420i 170 HP",
          "fuel": "Benzinli",
          "motor": "1.6 / 2.0 Turbo Benzin",
          "guc": "170 HP / 250 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.6 L / 100 km"
        },
        {
          "label": "420d 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 B47 Turbo Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "5.2 L / 100 km"
        },
        {
          "label": "430i xDrive 258 HP",
          "fuel": "Benzinli",
          "motor": "2.0 B48 Turbo Benzin",
          "guc": "258 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 / 2.0 Turbo Benzin",
        "guc": "170 HP / 250 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "7.6 L / 100 km"
      },
      "pros": [
        "Çerçevesiz kapılar ve sportif alçak sürüş pozisyonu",
        "Gran Coupe'de liftback bagaj kapağı sayesinde geniş yükleme",
        "ZF8 şanzıman ve yüksek hız stabilitesi"
      ],
      "chronics": [
        "Alçak tavan çizgisi nedeniyle arka baş mesafesinin dar olması",
        "Run-flat lastiklerle sert süspansiyon hissi",
        "Çerçevesiz cam fitillerinde yüksek hız rüzgar sesi"
      ],
      "advice": "Hem sportif görünüm hem 4 kapı pratikliği için Gran Coupe gövde tipi çok idealdir."
    },
    {
      "id": "bmw-5",
      "brand": "BMW",
      "model": "5 Serisi (G30)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2017 – 2023",
      "summary": "Konfor, prestij ve sürüş dinamiğini en dengeli birleştiren E-Sedan.",
      "image": "assets/images/cars/bmw-5.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "520i 170 HP",
          "fuel": "Benzinli",
          "motor": "1.6 B48 Turbo Benzin",
          "guc": "170 HP / 250 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "520d 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 B47 Turbo Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "530i xDrive 252 HP",
          "fuel": "Benzinli",
          "motor": "2.0 B48 Turbo Benzin",
          "guc": "252 HP / 350 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 B48 Turbo Benzin",
        "guc": "170 HP / 250 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "7.8 L / 100 km"
      },
      "pros": [
        "Üst düzey ses yalıtımı ve uzun yol konforu",
        "ZF8 şanzıman + B47/B48 motorların yüksek güvenilirliği",
        "Ergonomik iDrive arayüzü ve lüks kabin"
      ],
      "chronics": [
        "Soğutma sistemi hortumları ve genleşme tankında ısı kaynaklı kırılganlık",
        "Aktif ön panjur motoru arızaları",
        "Run-flat lastiklerle bozuk zeminde sert darbe"
      ],
      "advice": "Soğutma devresi ve aktif panjur kontrolü yapılmış bakımlı bir G30 çok uzun ömürlüdür."
    },
    {
      "id": "bmw-x1",
      "brand": "BMW",
      "model": "X1 (F48 / U11)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – Güncel",
      "summary": "Kompakt boyutlarına rağmen şaşırtıcı derecede geniş kabin sunan premium SUV.",
      "image": "assets/images/cars/bmw-x1.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "sDrive18i 136/140 HP",
          "fuel": "Benzinli",
          "motor": "1.5 3 Silindir Turbo",
          "guc": "136 – 140 HP",
          "sanziman": "7 İleri Çift Kavrama / 6 Oto.",
          "tuketim": "6.7 L / 100 km"
        },
        {
          "label": "sDrive16d 116 HP",
          "fuel": "Dizel",
          "motor": "1.5 3 Silindir Dizel",
          "guc": "116 HP / 270 Nm",
          "sanziman": "7 İleri Çift Kavrama",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "xDrive20d 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 B47 Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri Aisin Otomatik",
          "tuketim": "5.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 3 Silindir Turbo",
        "guc": "136 – 140 HP",
        "sanziman": "7 İleri Çift Kavrama / 6 Oto.",
        "tuketim": "6.7 L / 100 km"
      },
      "pros": [
        "Önden çekiş mimarisi sayesinde çok geniş arka diz ve bagaj alanı",
        "Yeni U11 kasada kavisli ekran ve premium tasarım",
        "Şehir içi pratik SUV boyutları"
      ],
      "chronics": [
        "F48 kasada yol ve rüzgar yalıtımının 3/5 Serisi kadar sessiz olmaması",
        "3 silindirli motorların rölanti titreşimi",
        "Sert süspansiyon karakteri"
      ],
      "advice": "Performans ve 4x4 çekiş için xDrive20d; şehir içi ekonomi için sDrive18i idealdir."
    },
    {
      "id": "bmw-x3",
      "brand": "BMW",
      "model": "X3 (G01)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "Arkadan itiş temelli xDrive şasisiyle sürüş keyfi yüksek D-SUV.",
      "image": "assets/images/cars/bmw-x3.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "sDrive20i 170 HP",
          "fuel": "Benzinli",
          "motor": "1.6 / 2.0 Turbo Benzin",
          "guc": "170 HP / 250 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.2 L / 100 km"
        },
        {
          "label": "xDrive20d 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 B47 Turbo Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "5.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 / 2.0 Turbo Benzin",
        "guc": "170 HP / 250 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "8.2 L / 100 km"
      },
      "pros": [
        "550 L geniş bagaj ve üst düzey kabin sessizliği",
        "ZF8 şanzıman ve xDrive dört çeker dengesi",
        "Uzun yolda yormayan konforlu koltuklar"
      ],
      "chronics": [
        "Yüksek bakım ve lastik maliyetleri",
        "Panoramik cam tavan fitil gıcırtıları",
        "Ağır gövde nedeniyle 170 HP benzinli versiyonda ortalama ara hızlanma"
      ],
      "advice": "X3'ün ağırlığı düşünüldüğünde yüksek torklu xDrive20d en uyumlu motordur."
    },
    {
      "id": "bmw-x5",
      "brand": "BMW",
      "model": "X5 (G05)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Benzinli"
      ],
      "fuelType": "Dizel / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Lüks, hava süspansiyon konforu ve yüksek çekiş gücünü birleştiren amiral gemisi SUV.",
      "image": "assets/images/cars/bmw-x5.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "xDrive30d 265/286 HP",
          "fuel": "Dizel",
          "motor": "3.0 6 Silindir Sıralı Dizel",
          "guc": "265 – 286 HP / 650 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "xDrive40i 340 HP",
          "fuel": "Benzinli",
          "motor": "3.0 B58 Sıralı 6 Benzin",
          "guc": "340 HP / 450 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "9.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 6 Silindir Sıralı Dizel",
        "guc": "265 – 286 HP / 650 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "7.4 L / 100 km"
      },
      "pros": [
        "6 silindirli B57/B58 motorların ipeksi çalışması ve yüksek dayanıklılığı",
        "Çift parçalı elektrikli bagaj kapağı ve 650 L hacim",
        "Opsiyonel havalı süspansiyonla üstün konfor"
      ],
      "chronics": [
        "Havalı süspansiyon körüklerinin yüksek kilometrede değişim maliyeti",
        "Yüksek MTV ve yürütme giderleri",
        "Şehir içi dar sokaklarda büyük gövde boyutları"
      ],
      "advice": "B57 30d veya B58 40i motorları BMW tarihinin en sağlam üniteleri arasındadır."
    },
    {
      "id": "bmw-7",
      "brand": "BMW",
      "model": "7 Serisi (G11 / G70 & i7)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Dizel",
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Dizel / Hibrit / Elektrikli",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2016 – Güncel",
      "summary": "Executive arka koltuk konforu, 31.3 inç Theatre Screen ve elektrikli i7 seçeneğiyle amiral gemisi.",
      "image": "assets/images/cars/bmw-7.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "730d / 740d xDrive 265–300 HP",
          "fuel": "Dizel",
          "motor": "3.0 Sıralı 6 Dizel",
          "guc": "265 – 300 HP / 670 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "740i / 750e xDrive 381–489 HP",
          "fuel": "Hibrit",
          "motor": "3.0 Sıralı 6 / PHEV",
          "guc": "381 – 489 HP",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "i7 xDrive60 544 HP",
          "fuel": "Elektrikli",
          "motor": "101.7 kWh Çift Motor AWD",
          "guc": "544 HP / 745 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "625 km WLTP"
        }
      ],
      "specs": {
        "motor": "3.0 Sıralı 6 Dizel",
        "guc": "265 – 300 HP / 670 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "Standart iki akslı havalı süspansiyonla rakipsiz yol konforu",
        "B57 3.0 sıralı 6 dizel motorun sessizliği ve uzun ömrü",
        "G70 kasada arka Theatre Screen ve otomatik açılan kapılar"
      ],
      "chronics": [
        "Havalı süspansiyon körüklerinin yüksek kilometrede değişim maliyeti",
        "5.39 m uzunluk nedeniyle şehir içi park zorluğu",
        "İkinci el değer kaybının SUV'lara göre hızlı olması"
      ],
      "advice": "Uzun yol ve makam konforu için B57 730d/740d xDrive veya elektrikli i7 öne çıkar."
    },
    {
      "id": "bmw-8",
      "brand": "BMW",
      "model": "8 Serisi (Coupe / Gran Coupe)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2018 – Güncel",
      "summary": "BMW'nin en prestijli Gran Tourer coupe modeli; 6 silindir ve V8 motorlarıyla.",
      "image": "assets/images/cars/bmw-8.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "840i 333 HP",
          "fuel": "Benzinli",
          "motor": "3.0 B58 Sıralı 6 Turbo",
          "guc": "333 HP / 500 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.5 L / 100 km"
        },
        {
          "label": "840d xDrive 320/340 HP",
          "fuel": "Dizel",
          "motor": "3.0 Sıralı 6 Dizel",
          "guc": "320 – 340 HP / 700 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "M850i xDrive 530 HP",
          "fuel": "Benzinli",
          "motor": "4.4 V8 Biturbo AWD",
          "guc": "530 HP / 750 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "10.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 B58 Sıralı 6 Turbo",
        "guc": "333 HP / 500 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "8.5 L / 100 km"
      },
      "pros": [
        "Alçak, kaslı GT silüeti ve merino deri lüks kabin",
        "B58 840i ve B57 840d motorların yüksek sağlamlığı",
        "Gran Coupe'de 4 kapılı pratik erişim"
      ],
      "chronics": [
        "2 kapılı Coupe versiyonda arka koltukların sadece çocuklar/kısa mesafe için uygun olması",
        "Yüksek kasko, lastik ve bakım maliyetleri",
        "Geniş gövde boyutları"
      ],
      "advice": "Günlük GT kullanımı için 840i veya 840d xDrive Gran Coupe çok dengelidir."
    },
    {
      "id": "bmw-x2",
      "brand": "BMW",
      "model": "X2 (F39 / U10)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Dizel",
        "Benzinli"
      ],
      "fuelType": "Hibrit / Dizel / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "X1 altyapısı üzerinde sportif coupe-SUV tasarımı ve U10'da iX2 elektrikli seçeneği.",
      "image": "assets/images/cars/bmw-x2.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "sDrive18i / 20i 136–170 HP",
          "fuel": "Hibrit",
          "motor": "1.5 3 Silindir Turbo / mHEV",
          "guc": "136 – 170 HP",
          "sanziman": "7 İleri Steptronic",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "sDrive16d / 18d 116–150 HP",
          "fuel": "Dizel",
          "motor": "1.5 / 2.0 Dizel",
          "guc": "116 – 150 HP",
          "sanziman": "7/8 İleri Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "M35i xDrive 300 HP",
          "fuel": "Benzinli",
          "motor": "2.0 Turbo AWD",
          "guc": "300 HP / 400 Nm",
          "sanziman": "7 İleri Steptronic",
          "tuketim": "7.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 3 Silindir Turbo / mHEV",
        "guc": "136 – 170 HP",
        "sanziman": "7 İleri Steptronic",
        "tuketim": "6.3 L / 100 km"
      },
      "pros": [
        "U10 yeni kasada 560 L'ye büyüyen bagaj ve kavisli OS9 ekran",
        "Sportif coupe-SUV görünümü ve çevik sürüş",
        "Pratik şehir içi boyutlar"
      ],
      "chronics": [
        "F39 eski kasada sınırlı arka görüş ve 470 L bagaj",
        "Sert süspansiyon karakteri",
        "Yüksek satış fiyatı"
      ],
      "advice": "Hem coupe-SUV görünümü hem geniş bagaj için yeni U10 kasa (2024+) çok daha iyidir."
    },
    {
      "id": "bmw-x4",
      "brand": "BMW",
      "model": "X4 (G02)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "X3'ün mekanik sağlamlığını sportif coupe-SUV tasarımıyla birleştirir.",
      "image": "assets/images/cars/bmw-x4.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "xDrive20i 184 HP",
          "fuel": "Benzinli",
          "motor": "2.0 Turbo Benzin AWD",
          "guc": "184 HP / 300 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.4 L / 100 km"
        },
        {
          "label": "xDrive20d 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 B47 Dizel AWD",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "M40i / M40d 340–360 HP",
          "fuel": "Hibrit",
          "motor": "3.0 Sıralı 6 mHEV AWD",
          "guc": "340 – 360 HP",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 Turbo Benzin AWD",
        "guc": "184 HP / 300 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "8.4 L / 100 km"
      },
      "pros": [
        "525 L pratik liftback bagaj ve keskin yol tutuşu",
        "ZF8 + xDrive kombinasyonunun yüksek dayanıklılığı",
        "Sportif M Sport duruşu"
      ],
      "chronics": [
        "Eğimli arka tavan nedeniyle arka baş mesafesinin X3'ten dar olması",
        "Küçük arka cam nedeniyle kısıtlı arka görüş",
        "Sert süspansiyon"
      ],
      "advice": "Tasarım önceliğinizse X4 xDrive20d; arka koltuk ferahlığı önceliğinizse X3 seçin."
    },
    {
      "id": "bmw-x6",
      "brand": "BMW",
      "model": "X6 (G06)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit",
        "Benzinli"
      ],
      "fuelType": "Dizel / Hibrit / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Coupe-SUV sınıfının yaratıcısı; ışıklı böbrek ızgara ve güçlü 6/8 silindirli motorlarla.",
      "image": "assets/images/cars/bmw-x6.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "xDrive30d 286/298 HP",
          "fuel": "Dizel",
          "motor": "3.0 Sıralı 6 Dizel mHEV",
          "guc": "286 – 298 HP / 670 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.6 L / 100 km"
        },
        {
          "label": "xDrive40i 381 HP",
          "fuel": "Hibrit",
          "motor": "3.0 B58 Sıralı 6 mHEV",
          "guc": "381 HP / 540 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "9.4 L / 100 km"
        },
        {
          "label": "M60i xDrive 530 HP",
          "fuel": "Benzinli",
          "motor": "4.4 V8 Biturbo AWD",
          "guc": "530 HP / 750 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "11.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 Sıralı 6 Dizel mHEV",
        "guc": "286 – 298 HP / 670 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "7.6 L / 100 km"
      },
      "pros": [
        "Çok iddialı coupe-SUV tasarımı ve 580 L bagaj",
        "B57 30d ve B58 40i motorların yüksek performansı",
        "İkinci elde yüksek prestij"
      ],
      "chronics": [
        "Arka baş mesafesi ve arka cam görüşünün X5'e göre dar olması",
        "21-22 inç jant lastik ve bakım maliyetleri",
        "Geniş gövde boyutları"
      ],
      "advice": "30d mHEV 298 HP motoru hem yüksek tork hem makul tüketim sunar."
    },
    {
      "id": "bmw-x7",
      "brand": "BMW",
      "model": "X7 (G07)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit",
        "Benzinli"
      ],
      "fuelType": "Dizel / Hibrit / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Gerçek 6 veya 7 kişilik lüks yaşam alanı sunan BMW'nin en büyük SUV'u.",
      "image": "assets/images/cars/bmw-x7.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "xDrive40d 340/352 HP",
          "fuel": "Dizel",
          "motor": "3.0 Sıralı 6 Dizel mHEV",
          "guc": "340 – 352 HP / 720 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.2 L / 100 km"
        },
        {
          "label": "xDrive40i 381 HP",
          "fuel": "Hibrit",
          "motor": "3.0 B58 Sıralı 6 mHEV",
          "guc": "381 HP / 540 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "10.2 L / 100 km"
        },
        {
          "label": "M60i xDrive 530 HP",
          "fuel": "Benzinli",
          "motor": "4.4 V8 Biturbo AWD",
          "guc": "530 HP / 750 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "12.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 Sıralı 6 Dizel mHEV",
        "guc": "340 – 352 HP / 720 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "8.2 L / 100 km"
      },
      "pros": [
        "3. sıra koltuklarda bile yetişkinlerin rahat oturabildiği gerçek 7 kişilik hacim",
        "Standart havalı süspansiyon ve üst düzey sessizlik",
        "340 HP+ 6 silindirli güçlü motorlar"
      ],
      "chronics": [
        "5.18 m uzunluk ve 2 m genişlik nedeniyle şehir içi park zorluğu",
        "Çok yüksek lastik, fren ve sigorta giderleri",
        "3. sıra açıkken bagajın 326 L'ye düşmesi"
      ],
      "advice": "Kalabalık ve lüks odaklı aileler için xDrive40d 352 HP en dengeli seçenektir."
    },
    {
      "id": "bmw-z4",
      "brand": "BMW",
      "model": "Z4 (G29 Roadster)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2019 – Güncel",
      "summary": "Kumaş tavanlı, arkadan itişli ve safkan roadster sürüş keyfi sunan 2 kişilik spor model.",
      "image": "assets/images/cars/bmw-z4.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "sDrive20i 197 HP",
          "fuel": "Benzinli",
          "motor": "2.0 B48 Turbo Benzin",
          "guc": "197 HP / 320 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.1 L / 100 km"
        },
        {
          "label": "sDrive30i 258 HP",
          "fuel": "Benzinli",
          "motor": "2.0 B48 Turbo Benzin",
          "guc": "258 HP / 400 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "M40i 340 HP",
          "fuel": "Benzinli",
          "motor": "3.0 B58 Sıralı 6 Turbo",
          "guc": "340 HP / 500 Nm",
          "sanziman": "8 İleri ZF Tam Otomatik",
          "tuketim": "8.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 B48 Turbo Benzin",
        "guc": "197 HP / 320 Nm",
        "sanziman": "8 İleri ZF Tam Otomatik",
        "tuketim": "7.1 L / 100 km"
      },
      "pros": [
        "10 saniyede açılan kumaş tavan ve 50:50 ağırlık dağılımı",
        "B48 ve B58 motor + ZF8 şanzımanın yüksek dayanıklılığı",
        "281 L (tavan açıkken bile değişmeyen) kullanışlı bagaj"
      ],
      "chronics": [
        "Sadece 2 kişilik olması",
        "Alçak oturma pozisyonu nedeniyle iniş-biniş zorluğu",
        "Tavan kapalıyken arka çapraz görüşün kısıtlı olması"
      ],
      "advice": "Hafta sonu keyfi ve günlük kullanım için B48 sDrive30i veya 6 silindirli M40i harikadır."
    },
    {
      "id": "bmw-i4",
      "brand": "BMW",
      "model": "i4 (%100 Elektrikli)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2022 – Güncel",
      "summary": "4 Serisi Gran Coupe gövdesinde 590 km'ye varan menzil ve 544 HP M50 performansı.",
      "image": "assets/images/cars/bmw-i4.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "eDrive35 286 HP",
          "fuel": "Elektrikli",
          "motor": "70.2 kWh Batarya RWD",
          "guc": "286 HP / 400 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "483 km WLTP"
        },
        {
          "label": "eDrive40 340 HP",
          "fuel": "Elektrikli",
          "motor": "83.9 kWh Batarya RWD",
          "guc": "340 HP / 430 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "590 km WLTP"
        },
        {
          "label": "M50 xDrive 544 HP",
          "fuel": "Elektrikli",
          "motor": "83.9 kWh Çift Motor AWD",
          "guc": "544 HP / 795 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "521 km WLTP"
        }
      ],
      "specs": {
        "motor": "70.2 kWh Batarya RWD",
        "guc": "286 HP / 400 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "483 km WLTP"
      },
      "pros": [
        "590 km WLTP menzil ve 205 kW DC hızlı şarj",
        "Liftback bagaj kapağı sayesinde 470 L pratik yükleme",
        "Klasik BMW sürüş hissine en yakın elektrikli sedan"
      ],
      "chronics": [
        "Arka orta şaft tünelinin (CLAR platformu nedeniyle) mevcut olması",
        "2.1-2.3 ton ağırlığın virajlarda hissedilmesi",
        "Arka baş ve diz mesafesinin ortalama kalması"
      ],
      "advice": "Menzil ve arkadan itiş sürüş keyfi için eDrive40 en ideal i4 versiyonudur."
    },
    {
      "id": "bmw-ix",
      "brand": "BMW",
      "model": "iX (%100 Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "Karbon fiber destekli özel elektrikli platformda 630 km menzilli lüks teknoloji SUV'u.",
      "image": "assets/images/cars/bmw-ix.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "xDrive40 326 HP",
          "fuel": "Elektrikli",
          "motor": "76.6 kWh Çift Motor AWD",
          "guc": "326 HP / 630 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "425 km WLTP"
        },
        {
          "label": "xDrive50 523 HP",
          "fuel": "Elektrikli",
          "motor": "111.5 kWh Çift Motor AWD",
          "guc": "523 HP / 765 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "630 km WLTP"
        },
        {
          "label": "M60 619 HP",
          "fuel": "Elektrikli",
          "motor": "111.5 kWh Çift Motor AWD",
          "guc": "619 HP / 1100 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "561 km WLTP"
        }
      ],
      "specs": {
        "motor": "76.6 kWh Çift Motor AWD",
        "guc": "326 HP / 630 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "425 km WLTP"
      },
      "pros": [
        "Düz zeminli çok ferah lounge kabin ve Shy Tech gizli tuşlar",
        "xDrive50'de 111.5 kWh dev batarya ile 630 km WLTP menzil",
        "Bowers & Wilkins ses sistemi ve üstün ses yalıtımı"
      ],
      "chronics": [
        "Tartışmalı büyük ön böbrek tasarımı",
        "xDrive40 versiyonda 425 km (gerçek ~330 km) görece kısa menzil",
        "500 L bagajın dış boyutlara göre ortalama kalması"
      ],
      "advice": "Uzun yol yapacaklar için mutlaka 111.5 kWh bataryalı xDrive50 seçilmelidir."
    },
    {
      "id": "bmw-m2",
      "brand": "BMW",
      "model": "M2 (F87 / G87 — M Serisi)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2016 – Güncel",
      "summary": "Kompakt boyutlar, arkadan itiş ve 480 HP'ye ulaşan safkan BMW M sürüş makinesi.",
      "image": "assets/images/cars/bmw-m2.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "F87 Competition 410 HP",
          "fuel": "Benzinli",
          "motor": "3.0 S55 Çift Turbo Sıralı 6",
          "guc": "410 HP / 550 Nm",
          "sanziman": "6 Manuel / 7 M-DCT",
          "tuketim": "9.8 L / 100 km"
        },
        {
          "label": "G87 M2 460–480 HP",
          "fuel": "Benzinli",
          "motor": "3.0 S58 Çift Turbo Sıralı 6",
          "guc": "460 – 480 HP / 600 Nm",
          "sanziman": "6 Manuel / 8 M-Steptronic",
          "tuketim": "9.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 S55 Çift Turbo Sıralı 6",
        "guc": "410 HP / 550 Nm",
        "sanziman": "6 Manuel / 7 M-DCT",
        "tuketim": "9.8 L / 100 km"
      },
      "pros": [
        "Safkan arkadan itiş ve kısa aks mesafesiyle en eğlenceli M modeli",
        "S55 ve S58 motorların pist dayanıklılığı ve modifiye potansiyeli",
        "Hem manuel hem otomatik vites seçeneği"
      ],
      "chronics": [
        "F87 N55/S55 motorlarda krank mili göbeği (crank hub) yüksek güçte hassasiyet",
        "G87'de artan 1.7 ton ağırlık",
        "Çok sert pist odaklı süspansiyon"
      ],
      "advice": "F87 Competition ve yeni G87 (S58 motor) koleksiyon değeri yüksek gerçek M modelleridir."
    },
    {
      "id": "bmw-m3",
      "brand": "BMW",
      "model": "M3 (F80 / G80 Sedan & Touring)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2014 – Güncel",
      "summary": "4 kapılı pratiklik ile süper spor otomobil performansını birleştiren M efsanesi.",
      "image": "assets/images/cars/bmw-m3.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "F80 Competition 450 HP",
          "fuel": "Benzinli",
          "motor": "3.0 S55 Biturbo Sıralı 6",
          "guc": "450 HP / 550 Nm",
          "sanziman": "7 M-DCT / 6 Manuel",
          "tuketim": "9.6 L / 100 km"
        },
        {
          "label": "G80 Competition 510–530 HP",
          "fuel": "Benzinli",
          "motor": "3.0 S58 Biturbo (RWD / M xDrive)",
          "guc": "510 – 530 HP / 650 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "10.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 S55 Biturbo Sıralı 6",
        "guc": "450 HP / 550 Nm",
        "sanziman": "7 M-DCT / 6 Manuel",
        "tuketim": "9.6 L / 100 km"
      },
      "pros": [
        "G80 M xDrive'da 3.5 sn 0-100 km/s ve istenildiğinde %100 arkadan itiş modu",
        "S58 motorun olağanüstü sağlamlığı ve 500+ HP gücü",
        "480 L bagajla günlük aile kullanımına uygun olması"
      ],
      "chronics": [
        "G80 dikey büyük ön böbrek tasarımının tartışmalı olması",
        "Karbon seramik fren ve Michelin Pilot Sport 4S lastik maliyetleri",
        "F80 S55 motorlarda krank hub ve soğutma bakımı"
      ],
      "advice": "G80 M3 Competition M xDrive, her mevsim kullanılabilen en hızlı 4 kapılı spor sedandır."
    },
    {
      "id": "bmw-m4",
      "brand": "BMW",
      "model": "M4 (F82 / G82 Coupe & Cabrio)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2014 – Güncel",
      "summary": "Karbon tavanlı sportif coupe silüeti ve 530 HP'ye varan S58 motor gücü.",
      "image": "assets/images/cars/bmw-m4.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "F82 Competition 450 HP",
          "fuel": "Benzinli",
          "motor": "3.0 S55 Biturbo Sıralı 6",
          "guc": "450 HP / 550 Nm",
          "sanziman": "7 M-DCT",
          "tuketim": "9.6 L / 100 km"
        },
        {
          "label": "G82 Competition 510–530 HP",
          "fuel": "Benzinli",
          "motor": "3.0 S58 Biturbo (RWD / M xDrive)",
          "guc": "510 – 530 HP / 650 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "10.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 S55 Biturbo Sıralı 6",
        "guc": "450 HP / 550 Nm",
        "sanziman": "7 M-DCT",
        "tuketim": "9.6 L / 100 km"
      },
      "pros": [
        "Karbon fiber tavan ile düşük ağırlık merkezi ve keskin viraj dengesi",
        "S58 motorun yüksek dayanıklılığı ve M xDrive çekişi",
        "Opsiyonel M Carbon bucket koltuklar"
      ],
      "chronics": [
        "M Carbon koltukların günlük iniş-binişte sert ve zahmetli olması",
        "Yüksek sigorta, yakıt ve fren/lastik giderleri",
        "2 kapılı coupe arka erişim zorluğu"
      ],
      "advice": "Günlük de kullanacaksanız standart M Sport koltuklu G82 M4 Competition xDrive seçin."
    },
    {
      "id": "bmw-m5",
      "brand": "BMW",
      "model": "M5 (F90 / G90 — M Serisi)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2018 – Güncel",
      "summary": "625 HP V8 gücü, M xDrive dört çeker ve yönetici sedanı konforu tek gövdede.",
      "image": "assets/images/cars/bmw-m5.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "F90 Competition 625 HP",
          "fuel": "Benzinli",
          "motor": "4.4 V8 S63 Biturbo AWD",
          "guc": "625 HP / 750 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "11.3 L / 100 km"
        },
        {
          "label": "F90 M5 CS 635 HP",
          "fuel": "Benzinli",
          "motor": "4.4 V8 S63 Biturbo AWD",
          "guc": "635 HP / 750 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "11.3 L / 100 km"
        },
        {
          "label": "G90 M5 PHEV 727 HP",
          "fuel": "Hibrit",
          "motor": "4.4 V8 + Elektrik Plug-in Hybrid",
          "guc": "727 HP / 1000 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "2.0 L (69 km EV)"
        }
      ],
      "specs": {
        "motor": "4.4 V8 S63 Biturbo AWD",
        "guc": "625 HP / 750 Nm",
        "sanziman": "8 M-Steptronic",
        "tuketim": "11.3 L / 100 km"
      },
      "pros": [
        "3.0–3.3 sn 0-100 km/s süper spor ivmelenme + 5 kişilik konfor",
        "F90'da %100 arkadan itişe geçebilen M xDrive sistemi",
        "G90'da 727 HP / 1000 Nm tork ve sessiz elektrikli sürüş modu"
      ],
      "chronics": [
        "F90 S63 V8 motorlarda genleşme tankı sızıntısı ve yüksek ısı yönetimi hassasiyeti",
        "G90 PHEV'in 2.4 tonu aşan yüksek ağırlığı",
        "Çok yüksek bakım, yakıt ve fren maliyetleri"
      ],
      "advice": "Safkan hafiflik ve V8 sesi için F90 Competition/CS; vergi/EV modu için G90 öne çıkar."
    },
    {
      "id": "bmw-m8",
      "brand": "BMW",
      "model": "M8 (Competition Coupe / Gran Coupe)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2019 – Güncel",
      "summary": "625 HP gücüyle BMW'nin en hızlı ve en lüks grand tourer M modeli.",
      "image": "assets/images/cars/bmw-m8.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "M8 Competition 625 HP",
          "fuel": "Benzinli",
          "motor": "4.4 V8 S63 Biturbo AWD",
          "guc": "625 HP / 750 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "11.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "4.4 V8 S63 Biturbo AWD",
        "guc": "625 HP / 750 Nm",
        "sanziman": "8 M-Steptronic",
        "tuketim": "11.4 L / 100 km"
      },
      "pros": [
        "3.2 sn 0-100 km/s ivmelenme ve 305 km/s (M Driver's Package) son hız",
        "Gran Coupe'de 4 kapılı lüks ve süper spor performans bir arada",
        "Çok yüksek iç mekan malzeme ve ses sistemi kalitesi"
      ],
      "chronics": [
        "Uzun ve ağır gövde nedeniyle dar virajlarda M3/M4 kadar kıvrak olmaması",
        "Yüksek yakıt, lastik ve bakım maliyetleri",
        "Yüksek ikinci el değer kaybı"
      ],
      "advice": "Otoban hızları ve lüks GT konforu için M8 Competition Gran Coupe benzersizdir."
    },
    {
      "id": "bmw-xm",
      "brand": "BMW",
      "model": "XM (M Hibrit SUV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "748 HP'ye ulaşan Plug-in Hybrid V8 gücüyle yalnızca M departmanı tarafından geliştirilen ilk SUV.",
      "image": "assets/images/cars/bmw-xm.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "XM 653 HP",
          "fuel": "Hibrit",
          "motor": "4.4 V8 + Elektrik Plug-in Hybrid",
          "guc": "653 HP / 800 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "1.6 L (88 km EV)"
        },
        {
          "label": "XM Label Red 748 HP",
          "fuel": "Hibrit",
          "motor": "4.4 V8 + Elektrik Plug-in Hybrid",
          "guc": "748 HP / 1000 Nm",
          "sanziman": "8 M-Steptronic",
          "tuketim": "1.7 L (83 km EV)"
        }
      ],
      "specs": {
        "motor": "4.4 V8 + Elektrik Plug-in Hybrid",
        "guc": "653 HP / 800 Nm",
        "sanziman": "8 M-Steptronic",
        "tuketim": "1.6 L (88 km EV)"
      },
      "pros": [
        "748 HP / 1000 Nm ile seri üretim tarihinin en güçlü BMW modeli",
        "80+ km saf elektrikli şehir içi menzil",
        "Arka koltuklarda M Lounge konforu ve 527 L bagaj"
      ],
      "chronics": [
        "2.7 tonun üzerindeki çok yüksek ağırlık",
        "Çok iddialı ve tartışmalı dış tasarım",
        "Sert süspansiyon ve yüksek fiyat etiketi"
      ],
      "advice": "Dikkat çekici tasarım ve V8 hibrit güç arayanlar için özel üretim bir M SUV'dur."
    },
    {
      "id": "seat-ibiza",
      "brand": "Seat",
      "model": "Ibiza (6F)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2017 – Güncel",
      "summary": "MQB A0 platformunda dinamik tasarım ve geniş iç hacim sunan B-Hatchback.",
      "image": "assets/images/cars/seat-ibiza.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 EcoTSI 95 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo Benzin",
          "guc": "95 HP / 175 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.0 EcoTSI 110/115 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo Benzin",
          "guc": "110 – 115 HP / 200 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.5 EcoTSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI FR Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Turbo Benzin",
        "guc": "95 HP / 175 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.3 L / 100 km"
      },
      "pros": [
        "B sınıfı için geniş 355 L bagaj ve ferah ön alan",
        "Polo ile aynı mekanik altyapıya daha sportif tasarım ve uygun fiyat",
        "1.0 TSI 110/115 HP DSG ile çok çevik şehir içi sürüş"
      ],
      "chronics": [
        "Kabin içinde sert plastik malzemelerin ağırlıklı olması",
        "DQ200 kuru kavrama DSG trafik hassasiyeti",
        "Yüksek hızlarda rüzgar ve yol sesi"
      ],
      "advice": "Fiyat/performans açısından Polo'ya çok güçlü bir alternatiftir; 1.0 EcoTSI DSG seçin."
    },
    {
      "id": "seat-leon",
      "brand": "Seat",
      "model": "Leon (Mk3 / Mk4)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Hibrit",
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Hibrit / Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2013 – Güncel",
      "summary": "FR donanımı, keskin LED farları ve dinamik sürüşüyle genç/sportif C-Hatchback.",
      "image": "assets/images/cars/seat-leon.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 eTSI 110 HP",
          "fuel": "Hibrit",
          "motor": "1.0 TSI Mild Hybrid",
          "guc": "110 HP / 200 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.5 TSI / eTSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI FR Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "6 Manuel / 7 DSG",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Turbo Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Mild Hybrid",
        "guc": "110 HP / 200 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "5.3 L / 100 km"
      },
      "pros": [
        "Sportif FR şasi ve keskin dış tasarım",
        "Golf ile aynı MQB altyapısını daha uygun fiyata sunması",
        "Mk4 kasada büyüyen arka diz mesafesi"
      ],
      "chronics": [
        "Mk4 erken serilerde (2020-2022) multimedya ekran donmaları ve SOS hatası",
        "Sert FR süspansiyonlarda bozuk zeminde sarsıntı",
        "DQ200 DSG kavrama ve devirdaim pompası hassasiyeti"
      ],
      "advice": "Mk4 Leon alırken multimedya yazılımının en güncel sürüme yükseltilmiş olduğundan emin olun."
    },
    {
      "id": "seat-arona",
      "brand": "Seat",
      "model": "Arona",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "Ibiza altyapısını yüksek sürüş ve 400 L bagajla birleştiren B-SUV.",
      "image": "assets/images/cars/seat-arona.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 EcoTSI 110/115 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo Benzin",
          "guc": "110 – 115 HP",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.6 TDI 95 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "95 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Turbo Benzin",
        "guc": "110 – 115 HP",
        "sanziman": "7 İleri DSG",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "400 L bagaj hacmi ve yüksek tavanlı ferah kabin",
        "Kolay inip binme ve şehir içi park kolaylığı",
        "1.0 EcoTSI DSG'nin seri ara hızlanması"
      ],
      "chronics": [
        "İç mekanda sert plastik yüzeyler ve orta düzey yalıtım",
        "DQ200 kuru kavrama DSG yoğun trafik hassasiyeti",
        "Arka koltukta orta şaft tünelinin yüksek olması"
      ],
      "advice": "Şehir içi pratik B-SUV arayanlar için 1.0 EcoTSI 110/115 HP DSG çok dengelidir."
    },
    {
      "id": "seat-ateca",
      "brand": "Seat",
      "model": "Ateca",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Tiguan'ın sportif ve daha çevik kardeşi; dengeli C-SUV.",
      "image": "assets/images/cars/seat-ateca.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 EcoTSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.6 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.0 L / 100 km"
        },
        {
          "label": "2.0 TDI 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI 4Drive",
          "guc": "150 HP / 340 Nm",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "6.6 L / 100 km"
      },
      "pros": [
        "SUV'a göre çok net direksiyon ve az gövde salınımı",
        "510 L geniş ve kullanışlı bagaj",
        "1.5 EcoTSI 150 HP motorun canlı performansı"
      ],
      "chronics": [
        "Tiguan gibi kızaklı arka koltuk olmaması",
        "DQ200 (1.5 TSI / 1.6 TDI) DSG kavrama aşınması",
        "Kabin tasarımının rakiplerine göre sade kalması"
      ],
      "advice": "Sürüş dinamizmini önemseyen aileler için 1.5 EcoTSI 150 HP Xperience/FR idealdir."
    },
    {
      "id": "seat-tarraco",
      "brand": "Seat",
      "model": "Tarraco",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – 2024",
      "summary": "7 koltuk seçeneği ve 700 L+ bagajıyla Seat'ın en büyük D-SUV modeli.",
      "image": "assets/images/cars/seat-tarraco.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 EcoTSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "7.3 L / 100 km"
        },
        {
          "label": "2.0 TDI 150/200 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI 4Drive",
          "guc": "150 – 200 HP",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "6.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "7.3 L / 100 km"
      },
      "pros": [
        "Devasa iç hacim, 7 kişilik opsiyon ve 760 L (5 koltukta) bagaj",
        "Uzun yolda yüksek stabilite ve kaliteli sürüş",
        "2.0 TDI 4Drive ile güçlü çekiş"
      ],
      "chronics": [
        "Büyük gövde nedeniyle 1.5 TSI motorun tam yüklü yokuşlarda zorlanması",
        "Şehir içi park ve manevrada büyük boyutlar",
        "İkinci el piyasasının Kodiaq'a göre daha yavaş olması"
      ],
      "advice": "7 kişilik veya tam yüklü kullanacaksanız mutlaka 2.0 TDI 4Drive seçin."
    },
    {
      "id": "ford-fiesta",
      "brand": "Ford",
      "model": "Fiesta (Mk8)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2017 – 2023",
      "summary": "B sınıfının en iyi yol tutuşuna ve direksiyon tepkisine sahip hatchback'i.",
      "image": "assets/images/cars/ford-fiesta.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.1 Ti-VCT 75/85 HP",
          "fuel": "Benzinli",
          "motor": "1.1 Atmosferik Benzin",
          "guc": "75 – 85 HP",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.0 EcoBoost 100/125 HP",
          "fuel": "Benzinli",
          "motor": "1.0 EcoBoost Turbo",
          "guc": "100 – 125 HP",
          "sanziman": "6 Manuel / 6-7 Oto.",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.5 TDCi 85/120 HP",
          "fuel": "Dizel",
          "motor": "1.5 TDCi Dizel",
          "guc": "85 – 120 HP",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.1 Atmosferik Benzin",
        "guc": "75 – 85 HP",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.6 L / 100 km"
      },
      "pros": [
        "Sınıfının tartışmasız en keyifli direksiyon ve viraj hakimiyeti",
        "1.0 EcoBoost ile canlı şehir içi performans",
        "Kompakt boyutlarla kıvrak sürüş"
      ],
      "chronics": [
        "Arka diz mesafesi ve 292 L bagajın rakiplerinden küçük olması",
        "Eski 1.0 EcoBoost'larda ıslak triger kayışı hassasiyeti",
        "Yüksek ikinci el fiyat/bulunurluk"
      ],
      "advice": "Genç ve sürüş keyfi arayanlar için 1.0 EcoBoost Titanium/ST-Line harikadır."
    },
    {
      "id": "ford-focus",
      "brand": "Ford",
      "model": "Focus (Mk4)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Hibrit",
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Hibrit / Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2018 – Güncel",
      "summary": "Keskin sürüş dinamiği, geniş arka diz mesafesi ve 8 ileri tam otomatik şanzıman.",
      "image": "assets/images/cars/ford-focus.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 EcoBoost 125/155 HP",
          "fuel": "Hibrit",
          "motor": "1.0 EcoBoost mHEV",
          "guc": "125 – 155 HP",
          "sanziman": "6 Manuel / 7 Oto.",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.5 Ti-VCT 123 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Atmosferik Benzin",
          "guc": "123 HP / 150 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.5 EcoBlue 120 HP",
          "fuel": "Dizel",
          "motor": "1.5 EcoBlue Dizel",
          "guc": "120 HP / 300 Nm",
          "sanziman": "8 İleri Tam Otomatik",
          "tuketim": "4.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 EcoBoost mHEV",
        "guc": "125 – 155 HP",
        "sanziman": "6 Manuel / 7 Oto.",
        "tuketim": "5.6 L / 100 km"
      },
      "pros": [
        "Sınıfının en iyi yol tutuşu ve direksiyon hissi",
        "Mk4'te çok genişleyen arka yaşam alanı",
        "8 ileri tam otomatik şanzımanla sağlam aktarma"
      ],
      "chronics": [
        "1.5 EcoBlue 8 ileri otomatikte düşük hızlarda hafif sarsıntı",
        "1.5 Ti-VCT atmosferik versiyonun yüksek tüketimi",
        "Kabin içinde bazı sert plastik detaylar"
      ],
      "advice": "Sedan ve HB gövdede 1.5 EcoBlue 8 ileri otomatik veya 1.0 mHEV 155 HP öne çıkar."
    },
    {
      "id": "ford-puma",
      "brand": "Ford",
      "model": "Puma",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Megabox gizli bagaj bölmesi ve sportif sürüşüyle pratik B-SUV.",
      "image": "assets/images/cars/ford-puma.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 EcoBoost 95/125 HP",
          "fuel": "Benzinli",
          "motor": "1.0 EcoBoost Turbo",
          "guc": "95 – 125 HP",
          "sanziman": "6 Manuel / 7 Otomatik",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.0 EcoBoost mHEV 155 HP",
          "fuel": "Hibrit",
          "motor": "1.0 mHEV Mild Hybrid",
          "guc": "155 HP / 240 Nm",
          "sanziman": "7 İleri Otomatik",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 EcoBoost Turbo",
        "guc": "95 – 125 HP",
        "sanziman": "6 Manuel / 7 Otomatik",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "456 L bagaj + yıkanabilir derin Megabox bölmesi",
        "SUV formunda bile çok keyifli viraj performansı",
        "Zincirli yeni nesil 1.0 EcoBoost motor"
      ],
      "chronics": [
        "Arka kapı açıklığı ve arka diz mesafesinin ortalama kalması",
        "ST-Line süspansiyonların sert yapısı",
        "Arka görüş açısının dar olması"
      ],
      "advice": "1.0 EcoBoost mHEV 155 HP ST-Line performans ve ekonomiyi çok iyi dengeler."
    },
    {
      "id": "ford-kuga",
      "brand": "Ford",
      "model": "Kuga (Mk3)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Geniş iç hacim, kızaklı arka koltuklar ve tam hibrit seçeneğiyle C-SUV.",
      "image": "assets/images/cars/ford-kuga.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 EcoBoost 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Turbo Benzin",
          "guc": "150 HP / 240 Nm",
          "sanziman": "6 Manuel / 8 Oto.",
          "tuketim": "7.2 L / 100 km"
        },
        {
          "label": "1.5 EcoBlue 120 HP",
          "fuel": "Dizel",
          "motor": "1.5 EcoBlue Dizel",
          "guc": "120 HP / 300 Nm",
          "sanziman": "8 İleri Tam Otomatik",
          "tuketim": "5.0 L / 100 km"
        },
        {
          "label": "2.5 FHEV 190 HP",
          "fuel": "Hibrit",
          "motor": "2.5 Full Hybrid",
          "guc": "190 HP",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "5.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Turbo Benzin",
        "guc": "150 HP / 240 Nm",
        "sanziman": "6 Manuel / 8 Oto.",
        "tuketim": "7.2 L / 100 km"
      },
      "pros": [
        "Kızaklı arka koltuklar ve ferah aile kabini",
        "Yumuşak süspansiyon + iyi yol tutuş dengesi",
        "2.5 FHEV hibritte düşük şehir içi tüketim"
      ],
      "chronics": [
        "1.5 EcoBlue dizelin ağır Kuga gövdesinde ara hızlanmalarının sakin kalması",
        "İç mekan ekran/düğme tasarımının sade kalması",
        "Yüksek 2.5 FHEV MTV vergisi"
      ],
      "advice": "Ekonomi ve uzun yol için 1.5 EcoBlue 8 ileri otomatik; düşük yıllık km için 1.5 EcoBoost idealdir."
    },
    {
      "id": "ford-mondeo",
      "brand": "Ford",
      "model": "Mondeo (Mk5)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2015 – 2022",
      "summary": "Ağırbaşlı yol tutuşu ve genişliğiyle tam bir uzun yol D-Sedan/Liftback.",
      "image": "assets/images/cars/ford-mondeo.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.5 EcoBoost 165 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Turbo Benzin",
          "guc": "165 HP / 240 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "8.2 L / 100 km"
        },
        {
          "label": "2.0 TDCi 180 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDCi Dizel",
          "guc": "180 HP / 400 Nm",
          "sanziman": "6 İleri PowerShift / 8 Oto.",
          "tuketim": "5.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Turbo Benzin",
        "guc": "165 HP / 240 Nm",
        "sanziman": "6 İleri Tam Otomatik",
        "tuketim": "8.2 L / 100 km"
      },
      "pros": [
        "Üstün otoyol stabilitesi ve sessiz kabin",
        "550 L geniş bagaj ve ferah yaşam alanı",
        "6 ileri tork konvertörlü tam otomatik (1.5 EcoBoost) sağlamlığı"
      ],
      "chronics": [
        "1.5 EcoBoost'un şehir içi 9-10 L yakıt tüketimi",
        "2.0 TDCi PowerShift şanzıman yağ bakım hassasiyeti",
        "Büyük dönüş çapı"
      ],
      "advice": "2.0 TDCi alırken PowerShift şanzıman yağının 60.000 km'de bir değiştiğinden emin olun."
    },
    {
      "id": "ford-ecosport",
      "brand": "Ford",
      "model": "EcoSport",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – 2023",
      "summary": "Kompakt boyutları, yüksek oturma pozisyonu ve yan açılan bagaj kapağıyla şehir B-SUV'u.",
      "image": "assets/images/cars/ford-ecosport.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 EcoBoost 100/125 HP",
          "fuel": "Benzinli",
          "motor": "1.0 EcoBoost Turbo",
          "guc": "100 – 125 HP",
          "sanziman": "6 Manuel / 6 Otomatik",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.5 TDCi / EcoBlue 100–125 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel",
          "guc": "100 – 125 HP",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 EcoBoost Turbo",
        "guc": "100 – 125 HP",
        "sanziman": "6 Manuel / 6 Otomatik",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "Yüksek görüş açısı ve kolay şehir içi park",
        "6 ileri tork konvertörlü tam otomatik (1.0 EcoBoost) şanzıman",
        "Uygun ikinci el B-SUV fiyatı"
      ],
      "chronics": [
        "Yan açılan bagaj kapağının dar park yerlerinde açılmasının zor olması",
        "334 L küçük bagaj ve dar arka diz mesafesi",
        "Yüksek hızlarda rüzgar ve yol sesi"
      ],
      "advice": "Bütçe odaklı şehir içi B-SUV için uygundur; daha geniş bagaj için Puma tercih edin."
    },
    {
      "id": "ford-mustang",
      "brand": "Ford",
      "model": "Mustang (S550 / S650)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2015 – Güncel",
      "summary": "Amerikan kaslı spor otomobil ikonu; 2.3 EcoBoost ve efsanevi 5.0 V8 GT motorlarıyla.",
      "image": "assets/images/cars/ford-mustang.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "2.3 EcoBoost 290–315 HP",
          "fuel": "Benzinli",
          "motor": "2.3 Turbo Benzin",
          "guc": "290 – 315 HP / 440 Nm",
          "sanziman": "6 Manuel / 10 Otomatik",
          "tuketim": "9.2 L / 100 km"
        },
        {
          "label": "5.0 V8 GT 450–480 HP",
          "fuel": "Benzinli",
          "motor": "5.0 Atmosferik V8 Coyote",
          "guc": "450 – 480 HP / 540 Nm",
          "sanziman": "6 Manuel / 10 Otomatik",
          "tuketim": "12.4 L / 100 km"
        },
        {
          "label": "Dark Horse 500 HP",
          "fuel": "Benzinli",
          "motor": "5.0 V8 Coyote (S650)",
          "guc": "500 HP / 567 Nm",
          "sanziman": "6 Tremec Manuel / 10 Oto.",
          "tuketim": "12.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.3 Turbo Benzin",
        "guc": "290 – 315 HP / 440 Nm",
        "sanziman": "6 Manuel / 10 Otomatik",
        "tuketim": "9.2 L / 100 km"
      },
      "pros": [
        "5.0 V8 Coyote atmosferik motorun benzersiz sesi ve yüksek dayanıklılığı",
        "10 ileri otomatik veya 6 ileri manuel seçeneği",
        "Fastback gövdede 408 L şaşırtıcı derecede kullanışlı bagaj"
      ],
      "chronics": [
        "Arka koltukların sadece çocuklar/kısa mesafe için uygun olması",
        "5.0 V8'de yüksek MTV ve yakıt tüketimi",
        "Islak zeminde arkadan itişli yüksek tork nedeniyle dikkatli gaz kontrolü gereği"
      ],
      "advice": "Ses ve koleksiyon değeri için 5.0 V8 GT; günlük kullanım ve vergi avantajı için 2.3 EcoBoost öne çıkar."
    },
    {
      "id": "ford-mach-e",
      "brand": "Ford",
      "model": "Mustang Mach-E (%100 Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "Mustang tasarım genlerini 600 km menzilli sportif elektrikli SUV gövdesiyle sunar.",
      "image": "assets/images/cars/ford-mach-e.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "Standard Range 269 HP",
          "fuel": "Elektrikli",
          "motor": "75.7 kWh Batarya RWD/AWD",
          "guc": "269 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "440 km WLTP"
        },
        {
          "label": "Extended Range 294/351 HP",
          "fuel": "Elektrikli",
          "motor": "98.7 kWh Batarya RWD/AWD",
          "guc": "294 – 351 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "600 km WLTP"
        },
        {
          "label": "GT 487 HP",
          "fuel": "Elektrikli",
          "motor": "98.7 kWh Çift Motor AWD",
          "guc": "487 HP / 860 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "490 km WLTP"
        }
      ],
      "specs": {
        "motor": "75.7 kWh Batarya RWD/AWD",
        "guc": "269 HP",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "440 km WLTP"
      },
      "pros": [
        "98.7 kWh Extended Range ile 600 km WLTP uzun menzil",
        "402 L arka + 81 L ön bagaj (frunk) ve 15.5 inç dikey ekran",
        "GT versiyonunda 3.7 sn 0-100 km/s ivmelenme"
      ],
      "chronics": [
        "Arka süspansiyonun bozuk zeminde sert ve zıplamalı olması",
        "150 kW DC şarj hızının 800V rakiplerine göre ortalama kalması",
        "Kapı kollarının butonlu olması (alışma süresi ister)"
      ],
      "advice": "Uzun menzil için 98.7 kWh Extended Range RWD (600 km) en mantıklı Mach-E'dir."
    },
    {
      "id": "ford-explorer",
      "brand": "Ford",
      "model": "Explorer (PHEV & Explorer EV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli",
        "Hibrit"
      ],
      "fuelType": "Elektrikli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "7 kişilik dev 3.0 V6 PHEV veya Avrupa'ya özel 602 km menzilli yeni Explorer EV.",
      "image": "assets/images/cars/ford-explorer.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "Explorer EV 286 HP",
          "fuel": "Elektrikli",
          "motor": "77 kWh Batarya RWD",
          "guc": "286 HP / 545 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "602 km WLTP"
        },
        {
          "label": "Explorer EV AWD 340 HP",
          "fuel": "Elektrikli",
          "motor": "79 kWh Çift Motor AWD",
          "guc": "340 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "566 km WLTP"
        },
        {
          "label": "3.0 V6 EcoBoost PHEV 457 HP",
          "fuel": "Hibrit",
          "motor": "3.0 V6 + Elektrik PHEV AWD",
          "guc": "457 HP / 825 Nm",
          "sanziman": "10 İleri Otomatik",
          "tuketim": "3.1 L (PHEV)"
        }
      ],
      "specs": {
        "motor": "77 kWh Batarya RWD",
        "guc": "286 HP / 545 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "602 km WLTP"
      },
      "pros": [
        "Yeni Explorer EV'de 602 km WLTP menzil ve 185 kW hızlı şarj",
        "3.0 V6 PHEV'de 7 kişilik dev aile kabini ve 825 Nm tork",
        "14.6 inç kayar ekran (MegaConsole saklama alanı)"
      ],
      "chronics": [
        "3.0 V6 PHEV'in yüksek vergi ve büyük 5.05 m gövde boyutları",
        "Explorer EV'de 450 L bagajın rakiplerinin biraz altında kalması",
        "Arka cam kumandalarının tek anahtarla ön/arka geçişli olması"
      ],
      "advice": "Günlük kompakt elektrikli SUV için Explorer EV 286 HP; 7 kişilik dev SUV için V6 PHEV öne çıkar."
    },
    {
      "id": "ford-bronco",
      "brand": "Ford",
      "model": "Bronco / Bronco Sport",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "Sökülebilir tavan ve kapılarıyla Wrangler'a rakip gerçek 4x4 arazi efsanesi.",
      "image": "assets/images/cars/ford-bronco.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 / 2.0 Bronco Sport 181–250 HP",
          "fuel": "Benzinli",
          "motor": "1.5 / 2.0 EcoBoost AWD",
          "guc": "181 – 250 HP",
          "sanziman": "8 İleri Otomatik",
          "tuketim": "8.8 L / 100 km"
        },
        {
          "label": "2.3 EcoBoost 300 HP",
          "fuel": "Benzinli",
          "motor": "2.3 Turbo Benzin 4x4",
          "guc": "300 HP / 440 Nm",
          "sanziman": "7 Manuel / 10 Otomatik",
          "tuketim": "11.2 L / 100 km"
        },
        {
          "label": "2.7 V6 EcoBoost 335 HP",
          "fuel": "Benzinli",
          "motor": "2.7 V6 Biturbo 4x4",
          "guc": "335 HP / 563 Nm",
          "sanziman": "10 İleri Otomatik",
          "tuketim": "12.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 / 2.0 EcoBoost AWD",
        "guc": "181 – 250 HP",
        "sanziman": "8 İleri Otomatik",
        "tuketim": "8.8 L / 100 km"
      },
      "pros": [
        "Gerçek merdiven şasi, ön/arka kilitli diferansiyel ve üstün arazi kabiliyeti",
        "Sökülebilir tavan panelleri ve kapılarla açık hava sürüş keyfi",
        "İkonik retro arazi tasarımı"
      ],
      "chronics": [
        "Yüksek hızlarda (110+ km/s) sökülebilir tavan nedeniyle belirgin rüzgar sesi",
        "Yüksek yakıt tüketimi ve büyük arazi lastiği gürültüsü",
        "Sınırlı yetkili servis parça bulunurluğu"
      ],
      "advice": "Gerçek off-road tutkunları için 2.7 V6 Badlands/Wildtrak, günlük asfalt için Bronco Sport uygundur."
    },
    {
      "id": "ford-ranger",
      "brand": "Ford",
      "model": "Ranger / Ranger Raptor (T6)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Benzinli"
      ],
      "fuelType": "Dizel / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Avrupa ve Türkiye'nin en çok satan pick-up'ı; Wildtrak ve 292 HP V6 Raptor seçenekleriyle.",
      "image": "assets/images/cars/ford-ranger.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "2.0 EcoBlue 170/205 HP",
          "fuel": "Dizel",
          "motor": "2.0 Tek/Çift Turbo Dizel 4x4",
          "guc": "170 – 205 HP / 500 Nm",
          "sanziman": "6/10 İleri Otomatik",
          "tuketim": "8.4 L / 100 km"
        },
        {
          "label": "3.0 V6 Diesel 240 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 Turbo Dizel 4x4",
          "guc": "240 HP / 600 Nm",
          "sanziman": "10 İleri Otomatik",
          "tuketim": "9.8 L / 100 km"
        },
        {
          "label": "Raptor 3.0 V6 Benzin 292 HP",
          "fuel": "Benzinli",
          "motor": "3.0 V6 EcoBoost Twin-Turbo",
          "guc": "292 HP / 491 Nm",
          "sanziman": "10 İleri Otomatik",
          "tuketim": "13.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 Tek/Çift Turbo Dizel 4x4",
        "guc": "170 – 205 HP / 500 Nm",
        "sanziman": "6/10 İleri Otomatik",
        "tuketim": "8.4 L / 100 km"
      },
      "pros": [
        "3.5 ton çekme kapasitesi ve sınıfının en modern dijital kokpiti",
        "Wildtrak 205 HP ve V6 240 HP ile çok güçlü çekiş",
        "Raptor'da Fox Live Valve süspansiyonla çöl/arazi performansı"
      ],
      "chronics": [
        "2.0 Bi-Turbo dizelde AdBlue ve yağ içi triger kayışı (eski seriler) hassasiyeti",
        "Şehir içi dar sokaklarda 5.37 m uzunluk nedeniyle park zorluğu",
        "Raptor benzinlinin yüksek tüketimi"
      ],
      "advice": "Hem iş hem aile için Wildtrak 2.0 EcoBlue 205 HP veya 3.0 V6 Dizel çok güçlüdür."
    },
    {
      "id": "ford-edge",
      "brand": "Ford",
      "model": "Edge",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel"
      ],
      "fuelType": "Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – 2021",
      "summary": "Kuga'nın üstünde yer alan geniş, sessiz ve 4x4 donanımlı Amerikan tarzı D-SUV.",
      "image": "assets/images/cars/ford-edge.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "2.0 TDCi 180/210 HP",
          "fuel": "Dizel",
          "motor": "2.0 Dizel AWD",
          "guc": "180 – 210 HP / 450 Nm",
          "sanziman": "6 Manuel / 6 PowerShift",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "2.0 EcoBlue 238 HP",
          "fuel": "Dizel",
          "motor": "2.0 Bi-Turbo Dizel AWD",
          "guc": "238 HP / 500 Nm",
          "sanziman": "8 İleri Tam Otomatik",
          "tuketim": "6.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 Dizel AWD",
        "guc": "180 – 210 HP / 450 Nm",
        "sanziman": "6 Manuel / 6 PowerShift",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "Çok geniş iç hacim, 602 L bagaj ve aktif gürültü engelleme (ANC) ile sessiz kabin",
        "Standart AWD dört çeker sistemi",
        "Makyajlı 238 HP 8 ileri otomatik versiyonda güçlü performans"
      ],
      "chronics": [
        "2018 öncesi PowerShift şanzıman yağ bakım hassasiyeti",
        "İkinci elde Kuga kadar hızlı alıcı bulamaması",
        "Ağır 2.1 ton gövde nedeniyle fren/lastik tüketimi"
      ],
      "advice": "Makyajlı 2019+ 2.0 EcoBlue 238 HP 8 ileri tam otomatik versiyonu çok daha sorunsuz ve keyiflidir."
    },
    {
      "id": "ford-tourneo-courier",
      "brand": "Ford",
      "model": "Tourneo Courier / E-Tourneo",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Dizel / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "SUV tarzı yeni köşeli tasarım, geniş yükleme alanı ve elektrikli E-Tourneo seçeneğiyle.",
      "image": "assets/images/cars/ford-tourneo-courier.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 EcoBoost 125 HP",
          "fuel": "Benzinli",
          "motor": "1.0 EcoBoost Turbo",
          "guc": "125 HP / 200 Nm",
          "sanziman": "6 Manuel / 7 Otomatik",
          "tuketim": "6.6 L / 100 km"
        },
        {
          "label": "1.5 EcoBlue / TDCi 100 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel",
          "guc": "100 HP / 250 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "E-Tourneo Courier 136 HP",
          "fuel": "Elektrikli",
          "motor": "43 kWh Batarya",
          "guc": "136 HP / 290 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "300 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.0 EcoBoost Turbo",
        "guc": "125 HP / 200 Nm",
        "sanziman": "6 Manuel / 7 Otomatik",
        "tuketim": "6.6 L / 100 km"
      },
      "pros": [
        "Yeni kasada %44 büyüyen 570 L+ bagaj ve sürgülü arka kapılar",
        "SUV'ları andıran modern ön tasarım ve dijital ekran",
        "1.0 EcoBoost 7 ileri otomatik seçeneği"
      ],
      "chronics": [
        "Ticari/MPV kökenli olması nedeniyle yüksek hızlarda rüzgar sesi",
        "Kabin içinde sert plastik malzemeler",
        "1.5 dizelin otomatik vites seçeneğinin olmaması"
      ],
      "advice": "Aile ve yüksek bagaj ihtiyacı için 1.0 EcoBoost 125 HP 7 ileri otomatik çok pratiktir."
    },
    {
      "id": "skoda-fabia",
      "brand": "Skoda",
      "model": "Fabia (Mk4)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2021 – Güncel",
      "summary": "B sınıfında 380 litrelik devasa bagajıyla C segmentini zorlayan hatchback.",
      "image": "assets/images/cars/skoda-fabia.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 TSI 95 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo",
          "guc": "95 HP / 175 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.2 L / 100 km"
        },
        {
          "label": "1.0 TSI 110 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo",
          "guc": "110 HP / 200 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI Monte Carlo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Turbo",
        "guc": "95 HP / 175 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.2 L / 100 km"
      },
      "pros": [
        "380 L sınıf lideri bagaj hacmi",
        "Simply Clever pratik detaylar ve ferah iç mekan",
        "1.0 TSI 110 HP DSG ile düşük yakıt ve çevik sürüş"
      ],
      "chronics": [
        "Kabin içinde sert plastik kaplamalar",
        "DQ200 DSG trafik ısınma hassasiyeti",
        "Fiyatının Polo'ya yaklaşması"
      ],
      "advice": "Küçük aileler için bagaj kapasitesi nedeniyle B sınıfının en mantıklı seçeneklerinden biridir."
    },
    {
      "id": "skoda-scala",
      "brand": "Skoda",
      "model": "Scala",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2019 – Güncel",
      "summary": "467 litre bagajıyla kompakt hatchback ile station wagon arası çok geniş iç hacim.",
      "image": "assets/images/cars/skoda-scala.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 TSI 110/115 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo",
          "guc": "110 – 115 HP",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Turbo",
        "guc": "110 – 115 HP",
        "sanziman": "7 İleri DSG",
        "tuketim": "5.5 L / 100 km"
      },
      "pros": [
        "467 L sınıf üstü bagaj ve çok geniş arka diz mesafesi",
        "Konforlu süspansiyon ve ekonomik tüketim",
        "Fiyat/hacim oranında yüksek avantaj"
      ],
      "chronics": [
        "Arka süspansiyonun torsiyon çubuğu nedeniyle bozuk zeminde zıplaması",
        "DQ200 DSG ve devirdaim pompası hassasiyeti",
        "İkinci elde Golf/Octavia kadar hızlı tanınmaması"
      ],
      "advice": "Golf bütçesine çok daha geniş bir aile arabası isteyenler için gizli cevherdir."
    },
    {
      "id": "skoda-kamiq",
      "brand": "Skoda",
      "model": "Kamiq",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Yumuşak süspansiyonu ve geniş arka yaşam alanıyla şehir içi B-SUV.",
      "image": "assets/images/cars/skoda-kamiq.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 TSI 110/115 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TSI Turbo",
          "guc": "110 – 115 HP",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Turbo",
        "guc": "110 – 115 HP",
        "sanziman": "7 İleri DSG",
        "tuketim": "5.7 L / 100 km"
      },
      "pros": [
        "B-SUV sınıfının en geniş arka diz mesafesi",
        "Konfor odaklı süspansiyon ve kaliteli ön göğüs",
        "400 L kullanışlı bagaj"
      ],
      "chronics": [
        "Yerden yüksekliğinin gerçek arazi için sınırlı olması (hatchback'e yakın)",
        "DQ200 DSG trafik hassasiyeti",
        "1.5 TSI versiyonların yüksek fiyatı"
      ],
      "advice": "Şehir içi konfor ve arka koltuk genişliği önceliğinizse B-SUV'daki en iyi tercihlerden biridir."
    },
    {
      "id": "skoda-karoq",
      "brand": "Skoda",
      "model": "Karoq",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "VarioFlex bağımsız arka koltuklarıyla modüler C-SUV.",
      "image": "assets/images/cars/skoda-karoq.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "6.5 L / 100 km"
      },
      "pros": [
        "521 L bagaj ve pratik iç mekan çözümleri",
        "Yumuşak, yormayan süspansiyon",
        "Kompakt dış ölçülerle kolay park"
      ],
      "chronics": [
        "DQ200 DSG kavrama ve mekatronik hassasiyeti",
        "Tasarımının rakiplerine göre muhafazakar kalması",
        "Yüksek hızlarda hafif rüzgar sesi"
      ],
      "advice": "Aile odaklı sakin ve konforlu bir C-SUV arayanlar için çok başarılıdır."
    },
    {
      "id": "skoda-octavia",
      "brand": "Skoda",
      "model": "Octavia (A7 / A8)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2014 – Güncel",
      "summary": "600 litrelik liftback bagajı ve genişliğiyle sınıfının en işlevsel otomobili.",
      "image": "assets/images/cars/skoda-octavia.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.0 e-TEC 110 HP",
          "fuel": "Hibrit",
          "motor": "1.0 TSI Mild Hybrid",
          "guc": "110 HP / 200 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.2 L / 100 km"
        },
        {
          "label": "1.5 e-TEC 150 HP",
          "fuel": "Hibrit",
          "motor": "1.5 TSI Mild Hybrid",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.6 TDI 115 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "115 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.4 L / 100 km"
        },
        {
          "label": "2.0 TDI 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Dizel",
          "guc": "150 HP / 360 Nm",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TSI Mild Hybrid",
        "guc": "110 HP / 200 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "5.2 L / 100 km"
      },
      "pros": [
        "600 L devasa liftback bagaj kapağı açıklığı",
        "Çok geniş arka diz mesafesi ve Simply Clever detaylar",
        "Uzun yolda 4.5-5.5 L arası düşük tüketim"
      ],
      "chronics": [
        "A8 (2020-2022) erken serilerde multimedya ve SOS yazılım hataları",
        "1.0/1.5/1.6 TDI modellerde DQ200 DSG hassasiyeti",
        "Devirdaim pompası su kaçağı"
      ],
      "advice": "A8 alırken tüm yazılım güncellemelerinin yetkili serviste yapılmış olmasına dikkat edin."
    },
    {
      "id": "skoda-superb",
      "brand": "Skoda",
      "model": "Superb (B8)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2015 – Güncel",
      "summary": "625 litre bagajı ve makam aracı seviyesindeki arka diz mesafesiyle D segmenti kralı.",
      "image": "assets/images/cars/skoda-superb.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "1.6 TDI 120 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "120 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.6 L / 100 km"
        },
        {
          "label": "2.0 TDI 150/200 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI / 4x4",
          "guc": "150 – 200 HP",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "5.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "625 L liftback bagaj ve rakipsiz arka diz mesafesi",
        "Konforlu uzun yol süspansiyonu",
        "Passat'a göre daha pratik bagaj yükleme ağzı"
      ],
      "chronics": [
        "DQ200 (1.5 TSI / 1.6 TDI) DSG kavrama aşınması",
        "Büyük gövde nedeniyle şehir içi park zorluğu",
        "AdBlue sensör arızaları"
      ],
      "advice": "Geniş aileler için 2.0 TDI veya 1.5 TSI Prestige/L&K donanım rakipsiz bir yaşam alanı sunar."
    },
    {
      "id": "skoda-kodiaq",
      "brand": "Skoda",
      "model": "Kodiaq",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "7 koltuk seçeneği ve 720 litre+ bagajıyla Türkiye'nin en çok tercih edilen D-SUV'larından.",
      "image": "assets/images/cars/skoda-kodiaq.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 TSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TSI ACT Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "2.0 TDI 150/200 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI 4x4 Dizel",
          "guc": "150 – 200 HP",
          "sanziman": "7 İleri Islak DSG",
          "tuketim": "6.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TSI ACT Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri DSG",
        "tuketim": "7.4 L / 100 km"
      },
      "pros": [
        "Devasa iç hacim, 7 koltuk opsiyonu ve 835 L (5 koltuk) bagaj",
        "Yumuşak aile süspansiyonu",
        "Çok güçlü ikinci el talebi"
      ],
      "chronics": [
        "Ağır gövdede 1.5 TSI'ın tam yüklü yokuşlarda devir istemesi",
        "2.0 TDI yüksek ÖTV/MTV maliyeti",
        "Panoramik tavan fitil sesleri"
      ],
      "advice": "Şehir ağırlıklı 5 kişilik kullanımda 1.5 TSI; sık uzun yol/7 kişilik kullanımda 2.0 TDI 4x4 seçin."
    },
    {
      "id": "renault-clio",
      "brand": "Renault",
      "model": "Clio (V)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2019 – Güncel",
      "summary": "Ekonomik yürütme maliyetleri, X-Tronic CVT ve E-Tech Full Hybrid seçeneğiyle şehir içi favorisi.",
      "image": "assets/images/cars/renault-clio.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 SCe 65 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Atmosferik",
          "guc": "65 HP / 95 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.0 TCe 90/100 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Turbo",
          "guc": "90 – 100 HP",
          "sanziman": "Manuel / X-Tronic CVT",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "1.5 Blue dCi 115 HP",
          "fuel": "Dizel",
          "motor": "1.5 dCi Dizel",
          "guc": "115 HP / 260 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.1 L / 100 km"
        },
        {
          "label": "1.6 E-Tech Hybrid 145 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Full Hybrid",
          "guc": "145 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 Atmosferik",
        "guc": "65 HP / 95 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.5 L / 100 km"
      },
      "pros": [
        "X-Tronic şanzımanla trafikte pürüzsüz ve sorunsuz sürüş",
        "Uygun parça ve servis maliyetleri",
        "E-Tech Hybrid ile şehir içinde çok düşük tüketim"
      ],
      "chronics": [
        "Arka diz mesafesinin dar olması",
        "Ön takım Z-rot/burçların bozuk yollarda erken ses yapması",
        "1.0 SCe 65 HP'nin şehir dışı için yetersiz kalması"
      ],
      "advice": "Şehir içi otomatik için 1.0 TCe X-Tronic veya maksimum ekonomi için E-Tech 145 HP tercih edin."
    },
    {
      "id": "renault-taliant",
      "brand": "Renault",
      "model": "Taliant",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2021 – Güncel",
      "summary": "Symbol'ün modern halefi; 628 L devasa bagaj ve ekonomik benzinli motorlar.",
      "image": "assets/images/cars/renault-taliant.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.0 SCe 65 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Atmosferik Benzin",
          "guc": "65 HP / 95 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.0 Turbo X-Tronic 90 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Turbo Benzin",
          "guc": "90 HP / 142 Nm",
          "sanziman": "X-Tronic CVT Otomatik",
          "tuketim": "6.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 Atmosferik Benzin",
        "guc": "65 HP / 95 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "628 L sınıf üstü bagaj hacmi",
        "Yüksek alt açıklık ve bozuk yol dayanıklılığı",
        "X-Tronic otomatikte pürüzsüz şehir içi kullanım"
      ],
      "chronics": [
        "Kabin içinde sert plastik malzemelerin ağırlıklı olması",
        "Yüksek hızlarda rüzgar ve yol sesi",
        "1.0 SCe 65 HP motorun zayıf performansı"
      ],
      "advice": "Bütçe dostu otomatik sedan arayanlar için 1.0 Turbo X-Tronic 90 HP idealdir."
    },
    {
      "id": "renault-megane",
      "brand": "Renault",
      "model": "Megane (IV Sedan & HB)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2016 – Güncel",
      "summary": "550 L bagajı, 1.3 TCe performansı, 1.5 Blue dCi ekonomisi ve E-Tech hibrit seçeneğiyle.",
      "image": "assets/images/cars/renault-megane.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.3 TCe 140 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Turbo Benzin",
          "guc": "140 HP / 240 Nm",
          "sanziman": "6 Manuel / 7 EDC",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.5 Blue dCi 115 HP",
          "fuel": "Dizel",
          "motor": "1.5 Blue dCi Dizel",
          "guc": "115 HP / 270 Nm",
          "sanziman": "6 Manuel / 7 EDC",
          "tuketim": "4.3 L / 100 km"
        },
        {
          "label": "1.6 E-Tech PHEV 160 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Plug-in Hybrid",
          "guc": "160 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "1.5 L (PHEV)"
        }
      ],
      "specs": {
        "motor": "1.3 TCe Turbo Benzin",
        "guc": "140 HP / 240 Nm",
        "sanziman": "6 Manuel / 7 EDC",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "1.3 TCe'nin çok güçlü ara hızlanma performansı",
        "1.5 dCi'nin 4 L civarı uzun yol tüketimi",
        "550 L bagaj ve yumuşak süspansiyon"
      ],
      "chronics": [
        "1.3 TCe termostat gövdesi plastik çatlağı / su kaçağı",
        "1.5 Blue dCi AdBlue enjektör kristalleşmesi",
        "Kabin içi trim sesleri"
      ],
      "advice": "1.3 TCe alırken termostat gövdesinin güncellenmiş parça ile değişip değişmediğini kontrol edin."
    },
    {
      "id": "renault-megane-etech",
      "brand": "Renault",
      "model": "Megane E-Tech (%100 Elektrikli)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2022 – Güncel",
      "summary": "Google tabanlı OpenR ekranı ve 450 km menziliyle modern elektrikli C-Hatchback.",
      "image": "assets/images/cars/renault-megane-etech.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "EV40 130 HP",
          "fuel": "Elektrikli",
          "motor": "40 kWh Batarya FWD",
          "guc": "130 HP / 250 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "300 km WLTP"
        },
        {
          "label": "EV60 220 HP",
          "fuel": "Elektrikli",
          "motor": "60 kWh Batarya FWD",
          "guc": "220 HP / 300 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "450 km WLTP"
        }
      ],
      "specs": {
        "motor": "40 kWh Batarya FWD",
        "guc": "130 HP / 250 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "300 km WLTP"
      },
      "pros": [
        "Google Automotive arayüzlü hızlı OpenR kokpit",
        "440 L pratik bagaj ve hafif (1636 kg) gövdeyle çevik sürüş",
        "22 kW AC hızlı şarj desteği (ev/sokak şarjında büyük avantaj)"
      ],
      "chronics": [
        "Arka camın küçük olması nedeniyle sınırlı arka görüş",
        "400V mimaride 130 kW DC tepe şarj hızı",
        "Arka diz mesafesinin ortalama kalması"
      ],
      "advice": "Uzun yol ve hızlı şarj için mutlaka 60 kWh 220 HP (EV60) versiyonu tercih edin."
    },
    {
      "id": "renault-scenic-etech",
      "brand": "Renault",
      "model": "Scenic E-Tech (%100 Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2024 – Güncel",
      "summary": "2024 Avrupa'da Yılın Otomobili ödüllü, 625 km menzilli elektrikli aile SUV'u.",
      "image": "assets/images/cars/renault-scenic-etech.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "EV60 170 HP",
          "fuel": "Elektrikli",
          "motor": "60 kWh Batarya FWD",
          "guc": "170 HP / 280 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "430 km WLTP"
        },
        {
          "label": "EV87 Long Range 220 HP",
          "fuel": "Elektrikli",
          "motor": "87 kWh Batarya FWD",
          "guc": "220 HP / 300 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "625 km WLTP"
        }
      ],
      "specs": {
        "motor": "60 kWh Batarya FWD",
        "guc": "170 HP / 280 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "430 km WLTP"
      },
      "pros": [
        "87 kWh batarya ile 625 km WLTP çok uzun menzil",
        "545 L geniş bagaj ve Solarbay karartmalı cam tavan",
        "Geniş arka yaşam alanı ve Google OpenR sistemi"
      ],
      "chronics": [
        "150 kW DC maksimum şarj hızı",
        "Yüksek satış fiyatı",
        "Önden çekişli 220 HP'de ıslak zeminde patinaj eğilimi"
      ],
      "advice": "Uzun yol yapan elektrikli aile SUV'u arayanlar için EV87 Long Range çok iddialıdır."
    },
    {
      "id": "renault-5-etech",
      "brand": "Renault",
      "model": "Renault 5 E-Tech (%100 Elektrikli)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2024 – Güncel",
      "summary": "Efsanevi R5 tasarımını modern elektrikli şehir otomobili olarak geri getirir.",
      "image": "assets/images/cars/renault-5-etech.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "40 kWh 95/120 HP",
          "fuel": "Elektrikli",
          "motor": "40 kWh Batarya FWD",
          "guc": "95 – 120 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "312 km WLTP"
        },
        {
          "label": "52 kWh 150 HP",
          "fuel": "Elektrikli",
          "motor": "52 kWh Batarya FWD",
          "guc": "150 HP / 245 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "410 km WLTP"
        }
      ],
      "specs": {
        "motor": "40 kWh Batarya FWD",
        "guc": "95 – 120 HP",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "312 km WLTP"
      },
      "pros": [
        "Çok beğenilen retro-modern tasarım ve çevik çok kollu arka süspansiyon",
        "52 kWh ile 410 km şehir/karma menzil",
        "V2L (araçtan cihaza güç verme) özelliği"
      ],
      "chronics": [
        "Arka diz mesafesinin küçük B sınıfı boyutlarıyla sınırlı olması",
        "326 L bagaj hacmi",
        "100 kW DC şarj sınırı"
      ],
      "advice": "Şehir içi şık ve keyifli bir elektrikli hatchback için 52 kWh 150 HP öne çıkar."
    },
    {
      "id": "renault-captur",
      "brand": "Renault",
      "model": "Captur (II)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Kızaklı arka koltukları, turbo benzinli ve E-Tech Full Hybrid seçenekleriyle pratik B-SUV.",
      "image": "assets/images/cars/renault-captur.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 TCe 90 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Turbo",
          "guc": "90 HP / 160 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "1.3 TCe 140/155 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Mild Hybrid",
          "guc": "140 – 155 HP",
          "sanziman": "7 İleri EDC",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.6 E-Tech Hybrid 145 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Full Hybrid",
          "guc": "145 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TCe Turbo",
        "guc": "90 HP / 160 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "5.9 L / 100 km"
      },
      "pros": [
        "Kızaklı arka koltuk sayesinde 536 L'ye çıkan bagaj",
        "1.3 TCe 140/155 HP ile sınıfının en seri B-SUV'larından",
        "E-Tech Hybrid ile düşük şehir içi tüketim"
      ],
      "chronics": [
        "1.3 TCe termostat gövdesi su kaçağı riski",
        "EDC şanzımanda düşük hızda hafif tereddüt",
        "Sert arka süspansiyon"
      ],
      "advice": "1.3 TCe EDC performans, E-Tech 145 HP ise şehir içi ekonomi için idealdir."
    },
    {
      "id": "renault-symbioz",
      "brand": "Renault",
      "model": "Symbioz",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2024 – Güncel",
      "summary": "Captur ile Austral arasında konumlanan, kızaklı arka koltuklu hibrit aile SUV'u.",
      "image": "assets/images/cars/renault-symbioz.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "1.6 E-Tech Full Hybrid 145 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Benzin + Elektrik Full Hybrid",
          "guc": "145 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 Benzin + Elektrik Full Hybrid",
        "guc": "145 HP",
        "sanziman": "Multi-Mode Otomatik",
        "tuketim": "4.7 L / 100 km"
      },
      "pros": [
        "624 L'ye ulaşabilen esnek bagaj ve Solarbay cam tavan",
        "OpenR Link Google multimedya sistemi",
        "Şehir içinde %80'e varan elektrikli sürüşle 4.7 L tüketim"
      ],
      "chronics": [
        "Otoyol dik yokuşlarında 145 HP hibrit motorun yüksek devir çevirmesi",
        "Sadece hibrit otomatik olarak sunulması",
        "Captur'a benzer ön kokpit düzeni"
      ],
      "advice": "Austral'dan daha kompakt ve ekonomik ama bol bagajlı bir hibrit aile SUV'udur."
    },
    {
      "id": "renault-austral",
      "brand": "Renault",
      "model": "Austral",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "Google OpenR ekranı, kaliteli kabini ve 200 HP E-Tech hibrit seçeneğiyle modern C-SUV.",
      "image": "assets/images/cars/renault-austral.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "1.3 Mild Hybrid 160 HP",
          "fuel": "Hibrit",
          "motor": "1.3 TCe Mild Hybrid",
          "guc": "160 HP / 270 Nm",
          "sanziman": "X-Tronic CVT",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "1.2 E-Tech Full Hybrid 200 HP",
          "fuel": "Hibrit",
          "motor": "1.2 Turbo + 2 Elektrik Motor",
          "guc": "200 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 TCe Mild Hybrid",
        "guc": "160 HP / 270 Nm",
        "sanziman": "X-Tronic CVT",
        "tuketim": "6.3 L / 100 km"
      },
      "pros": [
        "Üst düzey OpenR dijital kokpit ve malzeme kalitesi",
        "4Control arka tekerlek yönlendirme opsiyonu",
        "E-Tech Full Hybrid'de çok düşük şehir içi tüketim"
      ],
      "chronics": [
        "E-Tech şanzımanda düşük hız geçişlerinde nadiren tereddüt",
        "Büyük 20 inç jantlı Esprit Alpine'da sert sürüş",
        "Yüksek satış fiyatı"
      ],
      "advice": "Şehir içi düşük yakıt için E-Tech 200 HP; akıcı konfor için 160 HP Mild Hybrid seçin."
    },
    {
      "id": "renault-rafale",
      "brand": "Renault",
      "model": "Rafale",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2024 – Güncel",
      "summary": "Renault'nun 300 HP'ye ulaşan sportif coupe-SUV amiral gemisi.",
      "image": "assets/images/cars/renault-rafale.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "1.2 E-Tech Full Hybrid 200 HP",
          "fuel": "Hibrit",
          "motor": "1.2 Turbo Full Hybrid",
          "guc": "200 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "E-Tech 4x4 PHEV 300 HP",
          "fuel": "Hibrit",
          "motor": "1.2 Turbo + 3 Elektrik Motor AWD",
          "guc": "300 HP",
          "sanziman": "Multi-Mode 4x4",
          "tuketim": "0.7 L (100 km EV)"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo Full Hybrid",
        "guc": "200 HP",
        "sanziman": "Multi-Mode Otomatik",
        "tuketim": "4.7 L / 100 km"
      },
      "pros": [
        "627 L bagaj ve coupe-SUV formunda çok geniş arka diz mesafesi",
        "4Control arka aks yönlendirme ile yüksek çeviklik",
        "300 HP PHEV'de 100 km'ye varan saf elektrikli menzil"
      ],
      "chronics": [
        "Eğik arka cam nedeniyle sınırlı arka görüş",
        "200 HP versiyonda tam gazda 3 silindir sesi",
        "Yüksek fiyat seviyesi"
      ],
      "advice": "Sportif tasarım ve geniş aile alanı isteyenler için Austral'ın daha prestijli ağabeyidir."
    },
    {
      "id": "renault-espace",
      "brand": "Renault",
      "model": "Espace (VI)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "7 kişilik koltuk düzeni ve 200 HP Full Hybrid motoruyla geniş aile D-SUV'u.",
      "image": "assets/images/cars/renault-espace.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 E-Tech Full Hybrid 200 HP",
          "fuel": "Hibrit",
          "motor": "1.2 Turbo Full Hybrid",
          "guc": "200 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo Full Hybrid",
        "guc": "200 HP",
        "sanziman": "Multi-Mode Otomatik",
        "tuketim": "4.8 L / 100 km"
      },
      "pros": [
        "5 veya 7 koltuk seçeneği ve 777 L'ye (5 koltuk) çıkan dev bagaj",
        "200 HP hibrit ile büyük gövdeye rağmen 5 L civarı tüketim",
        "4Control arka aks yönlendirme ile kolay manevra"
      ],
      "chronics": [
        "3. sıra koltukların yetişkinler için kısa mesafeye uygun olması",
        "Dizel veya 4x4 seçeneğinin bulunmaması",
        "Yüksek satış fiyatı"
      ],
      "advice": "Kodiaq/5008 sınıfında düşük yakıtlı hibrit 7 koltuklu SUV arayanlar için idealdir."
    },
    {
      "id": "renault-koleos",
      "brand": "Renault",
      "model": "Koleos (II)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – 2023",
      "summary": "Geniş arka yaşam alanı ve yumuşak süspansiyonuyla konfor odaklı D-SUV.",
      "image": "assets/images/cars/renault-koleos.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.3 TCe 160 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Turbo",
          "guc": "160 HP / 270 Nm",
          "sanziman": "7 İleri EDC",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "1.7 / 2.0 Blue dCi 150–190 HP",
          "fuel": "Dizel",
          "motor": "1.7 / 2.0 dCi 4x4",
          "guc": "150 – 190 HP",
          "sanziman": "X-Tronic CVT",
          "tuketim": "6.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 TCe Turbo",
        "guc": "160 HP / 270 Nm",
        "sanziman": "7 İleri EDC",
        "tuketim": "7.4 L / 100 km"
      },
      "pros": [
        "Çok geniş arka koltuk diz mesafesi ve konforlu koltuklar",
        "498 L bagaj ve yüksek sürüş konforu",
        "2.0 dCi 4x4 versiyonlarda güçlü çekiş"
      ],
      "chronics": [
        "R-Link 2 dikey ekranın yavaş arayüzü",
        "2.0 dCi X-Tronic yüksek hızda yüksek motor sesi",
        "İkinci el satış hızının Austral'a göre yavaş olması"
      ],
      "advice": "Geniş ve konforlu ikinci el D-SUV arayanlar için 1.3 TCe EDC mantıklı bir seçenektir."
    },
    {
      "id": "renault-kangoo",
      "brand": "Renault",
      "model": "Kangoo (III / E-Tech)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Dizel / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "Sürgülü arka kapıları ve 775 L+ dev bagajıyla hem ticari hem aile dostu MPV.",
      "image": "assets/images/cars/renault-kangoo.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.3 TCe 130 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Turbo",
          "guc": "130 HP / 240 Nm",
          "sanziman": "6 Manuel / 7 EDC",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.5 Blue dCi 95/115 HP",
          "fuel": "Dizel",
          "motor": "1.5 Blue dCi Dizel",
          "guc": "95 – 115 HP",
          "sanziman": "6 Manuel / 7 EDC",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "E-Tech Elektrikli 120 HP",
          "fuel": "Elektrikli",
          "motor": "45 kWh Batarya",
          "guc": "120 HP / 245 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "285 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.3 TCe Turbo",
        "guc": "130 HP / 240 Nm",
        "sanziman": "6 Manuel / 7 EDC",
        "tuketim": "6.8 L / 100 km"
      },
      "pros": [
        "Sürgülü kapılarla dar alanlarda kolay erişim ve devasa bagaj",
        "Binek otomobile yakın kokpit ve konfor",
        "1.5 Blue dCi + EDC uyumu"
      ],
      "chronics": [
        "Ticari geçmişli araçların ikinci elde yıpranmış olabilmesi",
        "Yüksek hızda gövde yapısı nedeniyle rüzgar sesi",
        "E-Tech versiyonun 285 km ile şehir içi odaklı menzili"
      ],
      "advice": "Geniş aileler ve yüksek yükleme ihtiyacı için 1.5 Blue dCi EDC çok kullanışlıdır."
    },
    {
      "id": "fiat-egea",
      "brand": "Fiat",
      "model": "Egea Sedan",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2015 – Güncel",
      "summary": "Fiyat-performans dengesi, 520 L bagaj ve dayanıklı MultiJet dizelleriyle Türkiye'nin en yaygını.",
      "image": "assets/images/cars/fiat-egea.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.4 Fire 95 HP",
          "fuel": "Benzinli",
          "motor": "1.4 Atmosferik Benzin",
          "guc": "95 HP / 127 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.3 MultiJet 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 MultiJet Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.3 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 130 HP",
          "fuel": "Dizel",
          "motor": "1.6 MultiJet Dizel",
          "guc": "130 HP / 320 Nm",
          "sanziman": "6 Manuel / 6 DCT",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "1.5 T4 Hybrid 130 HP",
          "fuel": "Hibrit",
          "motor": "1.5 Turbo Hibrit",
          "guc": "130 HP / 240 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "5.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 Atmosferik Benzin",
        "guc": "95 HP / 127 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "6.8 L / 100 km"
      },
      "pros": [
        "Geniş iç mekan, 520 L bagaj ve uygun parça/bakım fiyatı",
        "1.6 MultiJet 320 Nm torkuyla çok güçlü yokuş ve sollama performansı",
        "Cross gövde ile yüksek yerden yükseklik"
      ],
      "chronics": [
        "1.4 Fire motorda yüksek devirde yağ eksiltme eğilimi",
        "1.6 MultiJet DCT yoğun trafikte kavrama ısınması",
        "Kabin içi sert plastik yüzeylerde trim sesleri"
      ],
      "advice": "1.4 Fire'da yağ seviyesini düzenli kontrol edin; performans ve otomatik için 1.6 MultiJet DCT veya 1.5 Hybrid seçin."
    },
    {
      "id": "fiat-500",
      "brand": "Fiat",
      "model": "500e (Elektrikli)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2022 – Güncel",
      "summary": "İkonik retro tasarımını sıfır emisyonlu şehir içi elektrikli sürüşle birleştirir.",
      "image": "assets/images/cars/fiat-500.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "42 kWh 118 HP",
          "fuel": "Elektrikli",
          "motor": "Elektrikli Motor",
          "guc": "118 HP / 220 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "14.0 kWh / 100 km"
        }
      ],
      "specs": {
        "motor": "Elektrikli Motor",
        "guc": "118 HP / 220 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "14.0 kWh / 100 km"
      },
      "pros": [
        "320 km WLTP şehir içi ideal menzil ve 85 kW hızlı şarj",
        "Çok kolay şehir içi park ve ikonik tasarım",
        "Sessiz ve çevik kalkış performansı"
      ],
      "chronics": [
        "Arka koltuk ve 185 L bagajın yalnızca 2 kişi için uygun olması",
        "Uzun otoyol yolculukları için sınırlı menzil",
        "Fiyatının B sınıfı benzinlilere göre yüksek olması"
      ],
      "advice": "İkinci şehir içi araç olarak veya günlük 50-100 km şehir içi kullanım için harikadır."
    },
    {
      "id": "fiat-egea-cross",
      "brand": "Fiat",
      "model": "Egea Cross",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "Yerden yükseltilmiş gövde, 440 L bagaj ve ekonomik MultiJet/Hybrid motorlarıyla Türkiye'nin en çok satan Crossover'ı.",
      "image": "assets/images/cars/fiat-egea-cross.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 Fire 95 HP",
          "fuel": "Benzinli",
          "motor": "1.4 L Atmosferik 16V",
          "guc": "95 HP / 127 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.3 MultiJet 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet II Turbo Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 130 HP DCT",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "130 HP / 320 Nm",
          "sanziman": "6 İleri DCT Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "1.5 T4 Hybrid 130 HP",
          "fuel": "Hibrit",
          "motor": "1.5 L Turbo + 48V e-Motor",
          "guc": "130 HP / 240 Nm",
          "sanziman": "7 İleri Çift Kavrama Otomatik",
          "tuketim": "5.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 MultiJet II / 1.5 Hybrid",
        "guc": "130 HP / 320 Nm",
        "sanziman": "6 DCT / 7 Otomatik",
        "tuketim": "4.8 L / 100 km"
      },
      "pros": [
        "Yüksek yerden açıklık (195 mm) ile bozuk yollarda rahatlık",
        "1.6 MultiJet DCT kombinasyonunun güçlü torku ve ekonomisi",
        "Yaygın servis ağı ve uygun yedek parça"
      ],
      "chronics": [
        "1.4 Fire atmosferik motorda yağ eksiltme takibi ve yüksek devir ihtiyacı",
        "Yüksek hızda rüzgar ve yol sesi",
        "Temel donanımlarda iç mekan plastik kalitesi"
      ],
      "advice": "Performans ve otomatik konforu için 1.6 MultiJet 130 HP DCT veya 1.5 T4 Hybrid tercih edilmelidir."
    },
    {
      "id": "fiat-egea-hb",
      "brand": "Fiat",
      "model": "Egea Hatchback",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2016 – Güncel",
      "summary": "Sedan kardeşine göre daha sportif arka tasarım, 440 L (SW'de 550 L) bagaj ve zengin motor seçenekleri.",
      "image": "assets/images/cars/fiat-egea-hb.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 Fire 95 HP",
          "fuel": "Benzinli",
          "motor": "1.4 L Atmosferik 16V",
          "guc": "95 HP / 127 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.6 L / 100 km"
        },
        {
          "label": "1.0 Firefly Turbo 100 HP",
          "fuel": "Benzinli",
          "motor": "1.0 L 3 Silindir Turbo",
          "guc": "100 HP / 190 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 130 HP DCT",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "130 HP / 320 Nm",
          "sanziman": "6 İleri DCT Otomatik",
          "tuketim": "4.6 L / 100 km"
        },
        {
          "label": "1.5 T4 Hybrid 130 HP",
          "fuel": "Hibrit",
          "motor": "1.5 L Turbo + 48V e-Motor",
          "guc": "130 HP / 240 Nm",
          "sanziman": "7 İleri Otomatik",
          "tuketim": "5.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 MultiJet II Turbo Dizel",
        "guc": "130 HP / 320 Nm",
        "sanziman": "6 İleri DCT Otomatik",
        "tuketim": "4.6 L / 100 km"
      },
      "pros": [
        "C-Hatchback sınıfında 440 litrelik lider bagaj hacmi",
        "Sedan'a göre daha kaliteli yumuşak üst konsol malzemesi",
        "Sport ve Lounge donanımlarda zengin güvenlik ekipmanları"
      ],
      "chronics": [
        "1.4 Fire'da periyodik yağ seviyesi kontrolü gerekliliği",
        "DCT şanzımanda yoğun trafikte kavrama ısınması",
        "İkinci elde Sedan kadar hızlı el değiştirmemesi"
      ],
      "advice": "Hem geniş bagaj hem kompakt şehir içi park arayanlar için 1.6 MultiJet DCT çok dengelidir."
    },
    {
      "id": "fiat-linea",
      "brand": "Fiat",
      "model": "Linea",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2007 – 2018",
      "summary": "500 litrelik geniş bagajı, ölümsüz 1.3 MultiJet dizeli ve ekonomik yedek parçasıyla tam bir aile/filo sedanı.",
      "image": "assets/images/cars/fiat-linea.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.4 Fire 77 HP + LPG",
          "fuel": "LPG",
          "motor": "1.4 L 8V Atmosferik + LPG",
          "guc": "77 HP / 115 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.0 L LPG / 100 km"
        },
        {
          "label": "1.3 MultiJet 90 / 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Zincirli Turbo Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel / Dualogic",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 105 HP",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet Turbo Dizel",
          "guc": "105 HP / 290 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 L MultiJet Turbo Dizel",
        "guc": "95 HP / 200 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "4.5 L / 100 km"
      },
      "pros": [
        "1.3 MultiJet motorun 400.000+ km dayanıklılığı ve çok düşük tüketimi",
        "500 litre bagaj hacmi",
        "Türkiye'nin her yerinde en ucuz yedek parça"
      ],
      "chronics": [
        "Dualogic yarı otomatik şanzıman robotu ve baskı balata masrafları",
        "İç mekanda tıkırtılar ve zayıf ses yalıtımı",
        "Yüksek kilometrede enjektör ve triger zinciri sesi"
      ],
      "advice": "İkinci elde kesinlikle manuel şanzımanlı 1.3 MultiJet 95 HP (Yeni Linea / Urban) tercih edin."
    },
    {
      "id": "fiat-punto",
      "brand": "Fiat",
      "model": "Punto / Grande Punto / Evo",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2006 – 2018",
      "summary": "Giugiaro tasarımı, City direksiyon modu ve ekonomik 1.3 MultiJet / 1.4 Fire motorlarıyla sevilen B-Hatchback.",
      "image": "assets/images/cars/fiat-punto.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 Fire 77 HP + LPG",
          "fuel": "LPG",
          "motor": "1.4 L 8V Atmosferik + LPG",
          "guc": "77 HP / 115 Nm",
          "sanziman": "5 İleri Manuel / Dualogic",
          "tuketim": "7.5 L LPG / 100 km"
        },
        {
          "label": "1.3 MultiJet 75 / 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Turbo Dizel",
          "guc": "75 - 95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.2 L / 100 km"
        },
        {
          "label": "1.4 MultiAir 105 / 135 HP",
          "fuel": "Benzinli",
          "motor": "1.4 L MultiAir Turbo",
          "guc": "135 HP / 206 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 L MultiJet Turbo Dizel",
        "guc": "95 HP / 200 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "4.2 L / 100 km"
      },
      "pros": [
        "City modu ile tek parmakla dönen şehir içi elektrikli direksiyon",
        "1.3 MultiJet ve 1.4 Fire LPG'de çok düşük yakıt gideri",
        "Evo ve makyajlı kasalarda şık iç konsol"
      ],
      "chronics": [
        "Elektrikli direksiyon açı sensörü (City arızası)",
        "Dualogic şanzıman basınç tüpü ve robot arızaları",
        "Blue&Me multimedya modülü ve akü tüketim sorunu"
      ],
      "advice": "Şehir içi ekonomi için 1.3 MultiJet Manuel veya 1.4 Fire LPG Manuel modelleri çok mantıklıdır."
    },
    {
      "id": "fiat-panda",
      "brand": "Fiat",
      "model": "Panda / Grande Panda",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Hibrit / Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2012 – Güncel",
      "summary": "Ultra kompakt boyutları, yüksek tavanlı ferah kabini ve yeni Grande Panda Electric seçeneğiyle pratik şehir aracı.",
      "image": "assets/images/cars/fiat-panda.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 Fire 69 HP",
          "fuel": "Benzinli",
          "motor": "1.2 L 8V Atmosferik",
          "guc": "69 HP / 102 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.0 Hybrid 70 HP",
          "fuel": "Hibrit",
          "motor": "1.0 L FireFly Mild Hybrid",
          "guc": "70 HP / 92 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "Grande Panda Electric 113 HP",
          "fuel": "Elektrikli",
          "motor": "44 kWh LFP Elektrik Motoru",
          "guc": "113 HP / 122 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "16.8 kWh / 100 km (~320 km)"
        }
      ],
      "specs": {
        "motor": "1.2 Fire / 1.0 Hybrid",
        "guc": "70 HP / 92 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "4.8 L / 100 km"
      },
      "pros": [
        "3.65 metrelik gövdeyle her dar sokağa sığma kolaylığı",
        "4x4 Cross versiyonlarında şaşırtıcı kar ve arazi kabiliyeti",
        "Basit ve sorunsuz mekanik yapı"
      ],
      "chronics": [
        "Otoyolda düşük performans ve yan rüzgardan etkilenme",
        "225 litrelik küçük bagaj",
        "Arka koltuk diz mesafesinin sınırlı olması"
      ],
      "advice": "Şehir içi günlük işler ve dar sokaklar için 1.2 Fire veya 1.0 Hybrid çok ekonomiktir."
    },
    {
      "id": "fiat-500x",
      "brand": "Fiat",
      "model": "500X",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2015 – 2024",
      "summary": "İtalyan retro tasarımını B-SUV formuna taşıyan; kaliteli iç mekanı ve güçlü MultiJet/FireFly motorlarıyla 500X.",
      "image": "assets/images/cars/fiat-500x.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 Firefly 120 HP",
          "fuel": "Benzinli",
          "motor": "1.0 L Turbo 3 Silindir",
          "guc": "120 HP / 190 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 120 / 130 HP DCT",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "120 HP / 320 Nm",
          "sanziman": "6 İleri DCT Otomatik",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "1.5 Hybrid 130 HP",
          "fuel": "Hibrit",
          "motor": "1.5 L Turbo + 48V e-Motor",
          "guc": "130 HP / 240 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "5.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 L MultiJet II Turbo Dizel",
        "guc": "120 HP / 320 Nm",
        "sanziman": "6 İleri DCT Otomatik",
        "tuketim": "4.7 L / 100 km"
      },
      "pros": [
        "Egea'ya göre çok daha kaliteli iç mekan malzemeleri ve yalıtım",
        "Sağlam şasi ve tok yol tutuş",
        "Cross ve Sport donanımlarda çekici tasarım"
      ],
      "chronics": [
        "350 litrelik bagaj hacminin aileler için küçük kalması",
        "1.4 MultiAir 140 HP versiyonlarda aktüatör (MultiAir ünitesi) hassasiyeti",
        "Sert süspansiyon ayarları"
      ],
      "advice": "Uzun ömür ve ekonomi için 1.6 MultiJet 120 HP DCT veya 1.5 Hybrid tercih edilmelidir."
    },
    {
      "id": "fiat-500l",
      "brand": "Fiat",
      "model": "500L (MPV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "MPV",
      "years": "2013 – 2022",
      "summary": "Geniş cam tavanı, yüksek oturma pozisyonu ve 455 L bagajıyla ferah aile MPV'si.",
      "image": "assets/images/cars/fiat-500l.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 Fire 95 HP",
          "fuel": "Benzinli",
          "motor": "1.4 L 16V Atmosferik",
          "guc": "95 HP / 127 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.3 MultiJet 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Turbo Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 Manuel / Dualogic",
          "tuketim": "4.4 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 120 HP",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "120 HP / 320 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 L MultiJet II Turbo Dizel",
        "guc": "120 HP / 320 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "4.6 L / 100 km"
      },
      "pros": [
        "Çok ferah baş ve diz mesafesi, mükemmel görüş açısı",
        "Kaydırılabilir arka koltuklar ve 455 L bagaj",
        "1.6 MultiJet'te yüksek çekiş gücü"
      ],
      "chronics": [
        "1.4 Fire motorun ağır gövdede hantal kalması",
        "Dualogic şanzıman robotu arızaları",
        "Yüksek gövde nedeniyle virajlarda yatma eğilimi"
      ],
      "advice": "Aile kullanımı için 1.6 MultiJet 120 HP manuel veya 1.3 MultiJet manuel en sorunsuzudur."
    },
    {
      "id": "fiat-600",
      "brand": "Fiat",
      "model": "600 / 600e",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Hibrit / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2024 – Güncel",
      "summary": "Yeni nesil Stellantis platformunda yükselen modern B-SUV; 409 km menzilli 600e ve 1.2 Hybrid seçenekleriyle.",
      "image": "assets/images/cars/fiat-600.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "1.2 Hybrid 100 / 136 HP e-DCT6",
          "fuel": "Hibrit",
          "motor": "1.2 L Turbo 48V Mild Hybrid",
          "guc": "136 HP / 230 Nm",
          "sanziman": "6 İleri e-DCT Otomatik",
          "tuketim": "4.9 L / 100 km"
        },
        {
          "label": "600e Elektrikli 156 HP (54 kWh)",
          "fuel": "Elektrikli",
          "motor": "Elektrik Motoru (54 kWh Batarya)",
          "guc": "156 HP / 260 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "15.1 kWh / 100 km (~409 km)"
        }
      ],
      "specs": {
        "motor": "1.2 Hybrid / 54 kWh Elektrik",
        "guc": "156 HP / 260 Nm",
        "sanziman": "Otomatik / e-DCT6",
        "tuketim": "15.1 kWh / 4.9 L"
      },
      "pros": [
        "600e'de 409 km karma (şehir içi 600 km+) menzil ve 100 kW hızlı şarj",
        "Masajlı sürücü koltuğu ve şık İtalyan iç mekan detayları",
        "Yeni zincirli 1.2 Hybrid motorun yüksek verimliliği"
      ],
      "chronics": [
        "Arka koltuk diz mesafesinin kompakt kalması",
        "360 - 385 L arası orta düzey bagaj",
        "Üst donanımlarda fiyatının C-SUV sınırına yaklaşması"
      ],
      "advice": "Şehir içi ve orta mesafe için 600e elektrikli; yakıt esnekliği için 1.2 Hybrid 136 HP e-DCT6 seçin."
    },
    {
      "id": "fiat-doblo",
      "brand": "Fiat",
      "model": "Doblo (Combi / E-Doblo)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Dizel / Elektrikli",
      "isSuv": true,
      "segment": "MPV / Hafif Ticari",
      "years": "2010 – Güncel",
      "summary": "Türkiye'nin efsane aile ve ticari MPV'si; bağımsız arka süspansiyonlu (D3/D4) ve yeni E-Doblo nesilleriyle.",
      "image": "assets/images/cars/fiat-doblo.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.3 MultiJet 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet II Turbo Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.9 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 105 / 120 HP",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "120 HP / 320 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.2 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 130 HP EAT8 (Yeni Kasa)",
          "fuel": "Dizel",
          "motor": "1.5 L Turbo Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri Tam Otomatik",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "E-Doblo Elektrikli 136 HP",
          "fuel": "Elektrikli",
          "motor": "50 kWh Elektrik Motoru",
          "guc": "136 HP / 260 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "18.5 kWh / 100 km (~285 km)"
        }
      ],
      "specs": {
        "motor": "1.6 MultiJet II / 1.5 BlueHDi",
        "guc": "120 - 130 HP / 320 Nm",
        "sanziman": "6 Manuel / 8 Otomatik",
        "tuketim": "5.2 L / 100 km"
      },
      "pros": [
        "790 litreye ulaşan dev bagaj ve çift sürgülü kapı konforu",
        "Bi-link bağımsız arka süspansiyon (Bursa üretimi D3/D4 kasalar) ile otomobil konforu",
        "1.6 MultiJet'te ağır yükte bile güçlü çekiş"
      ],
      "chronics": [
        "Şehir içi kısa mesafede DPF ve EGR kurumlanması",
        "Yüksek gövde nedeniyle rüzgar sesi",
        "Ticari ruhsatlı araçlarda yıllık muayene ve hız sınırı farkı"
      ],
      "advice": "Hem aile hem iş için 1.6 MultiJet 120 HP Premio Plus (D4 kasa) veya yeni kasada 1.5 130 HP EAT8 seçin."
    },
    {
      "id": "fiat-fiorino",
      "brand": "Fiat",
      "model": "Fiorino (Combi / Panorama)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "LPG",
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Dizel / Benzin / LPG",
      "isSuv": false,
      "segment": "MPV / Hafif Ticari",
      "years": "2008 – 2024",
      "summary": "Kompakt boyutlarıyla şehir içinde her yere park edebilen, ekonomik 1.3 MultiJet ve 1.4 EKO LPG'li pratik MPV.",
      "image": "assets/images/cars/fiat-fiorino.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 Fire 77 HP EKO (LPG)",
          "fuel": "LPG",
          "motor": "1.4 L 8V + Fabrika LPG",
          "guc": "77 HP / 115 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.2 L LPG / 100 km"
        },
        {
          "label": "1.3 MultiJet 75 / 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Turbo Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel / Dualogic",
          "tuketim": "4.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 L MultiJet Turbo Dizel",
        "guc": "95 HP / 200 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "4.5 L / 100 km"
      },
      "pros": [
        "3.95 m uzunlukla hatchback kadar kolay park, 356 - 2500 L yükleme",
        "1.3 MultiJet ve 1.4 EKO LPG ile çok düşük işletme gideri",
        "Sürgülü arka kapılar sayesinde dar alanlarda iniş-biniş kolaylığı"
      ],
      "chronics": [
        "Arka süspansiyonun bozuk yolda sert vurması",
        "1.4 EKO versiyonun yüklü halde yokuşta zayıf kalması",
        "Yüksek hızda kabin içi rüzgar sesi"
      ],
      "advice": "Yüklü ve uzun yol kullanımı için kesinlikle 1.3 MultiJet 95 HP manuel seçilmelidir."
    },
    {
      "id": "fiat-albea",
      "brand": "Fiat",
      "model": "Albea (Sole)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "LPG",
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2002 – 2012",
      "summary": "Taksi ve aile kullanımında milyon kilometreleri devirmiş, 515 L bagajlı ekonomik Bursa üretimi sedan.",
      "image": "assets/images/cars/fiat-albea.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.2 16V 80 HP + LPG",
          "fuel": "LPG",
          "motor": "1.2 L 16V Fire + LPG",
          "guc": "80 HP / 114 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "7.5 L LPG / 100 km"
        },
        {
          "label": "1.4 Fire 77 HP + LPG",
          "fuel": "LPG",
          "motor": "1.4 L 8V Fire + LPG",
          "guc": "77 HP / 115 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "7.8 L LPG / 100 km"
        },
        {
          "label": "1.3 MultiJet 70 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Turbo Dizel",
          "guc": "70 HP / 180 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 MultiJet / 1.4 Fire + LPG",
        "guc": "70 - 77 HP / 180 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "4.4 L / 7.8 L LPG"
      },
      "pros": [
        "515 litre büyük sedan bagajı",
        "Bakım ve parça maliyetlerinin minimum düzeyde olması",
        "1.3 MultiJet ve 1.4 Fire motorların basit ve dayanıklı yapısı"
      ],
      "chronics": [
        "Taksi çıkması araçlarda aşırı kilometre yorgunluğu",
        "Sade kabin plastiği ve sınırlı güvenlik donanımı",
        "Ön takım burç ve amortisör sesleri"
      ],
      "advice": "Alırken ticari geçmişi (taksi çıkması) olmamasına dikkat edin; 1.3 MultiJet Sole veya 1.4 Fire Premio idealdir."
    },
    {
      "id": "fiat-palio",
      "brand": "Fiat",
      "model": "Palio",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "LPG",
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "1998 – 2011",
      "summary": "Bütçe dostu, pratik şehir içi hatchback; 1.2 16V, 1.4 Fire LPG ve 1.3 MultiJet seçenekleriyle.",
      "image": "assets/images/cars/fiat-palio.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 16V 80 HP + LPG",
          "fuel": "LPG",
          "motor": "1.2 L 16V Fire + LPG",
          "guc": "80 HP / 114 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "7.2 L LPG / 100 km"
        },
        {
          "label": "1.4 Fire 77 HP + LPG",
          "fuel": "LPG",
          "motor": "1.4 L 8V Fire + LPG",
          "guc": "77 HP / 115 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "7.6 L LPG / 100 km"
        },
        {
          "label": "1.3 MultiJet 70 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Turbo Dizel",
          "guc": "70 HP / 180 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 Fire + LPG / 1.3 MultiJet",
        "guc": "77 HP / 115 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "7.6 L LPG / 100 km"
      },
      "pros": [
        "Çok uygun alım ve bakım bütçesi",
        "Şehir içi manevra ve park kolaylığı",
        "LPG ile uyumlu Fire motorlar"
      ],
      "chronics": [
        "İç mekan trim sesleri ve yaşa bağlı kaporta paslanmaları",
        "1.2 8V temel motorların yokuşta zayıf kalması",
        "Klima performansının sıcak havalarda orta düzeyde olması"
      ],
      "advice": "İlk araba veya ekonomik şehir içi için 2006 sonrası Sole kasa 1.4 Fire LPG veya 1.3 MultiJet tercih edin."
    },
    {
      "id": "fiat-bravo",
      "brand": "Fiat",
      "model": "Bravo (Type 198)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2007 – 2014",
      "summary": "İtalyan tasarımı, kaliteli kokpiti ve güçlü 1.4 T-Jet / 1.6 MultiJet motorlarıyla dikkat çeken C-Hatchback.",
      "image": "assets/images/cars/fiat-bravo.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 T-Jet 120 / 150 HP",
          "fuel": "Benzinli",
          "motor": "1.4 L T-Jet Turbo",
          "guc": "120 - 150 HP / 206 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.7 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 105 / 120 HP",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet Turbo Dizel",
          "guc": "120 HP / 300 Nm",
          "sanziman": "6 İleri Manuel / Dualogic",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 L MultiJet / 1.4 T-Jet",
        "guc": "120 HP / 300 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "4.7 L / 100 km"
      },
      "pros": [
        "Döneminin rakiplerine göre şık İtalyan tasarımı ve 400 L bagaj",
        "1.4 T-Jet (120/150 HP) motorun yüksek modifiye/performans potansiyeli ve LPG uyumu",
        "1.6 MultiJet ile güçlü ara hızlanma"
      ],
      "chronics": [
        "Dualogic yarı otomatik şanzıman arızaları",
        "Çift bölgeli dijital klima klepe (yönlendirme motoru) kırılması",
        "Arka diz mesafesinin sınıf ortalamasının biraz altında kalması"
      ],
      "advice": "Sportif ve sorunsuz sürüş için 6 ileri manuel 1.4 T-Jet veya 1.6 MultiJet Sport Style paketleri çok keyiflidir."
    },
    {
      "id": "toyota-corolla",
      "brand": "Toyota",
      "model": "Corolla (E210)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2019 – Güncel",
      "summary": "Mekanik sorunsuzlukta dünya referansı; hem hibrit hem atmosferik benzinli seçeneklerle.",
      "image": "assets/images/cars/toyota-corolla.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.5 Benzinli 123 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Atmosferik Benzin",
          "guc": "123 HP / 153 Nm",
          "sanziman": "6 Manuel / Multidrive S",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.8 Hybrid 122/140 HP",
          "fuel": "Hibrit",
          "motor": "1.8L Atmosferik + Elektrik",
          "guc": "122 – 140 HP",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "4.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Atmosferik Benzin",
        "guc": "123 HP / 153 Nm",
        "sanziman": "6 Manuel / Multidrive S",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "e-CVT hibritte kavrama, mekatronik veya turbo arızası riski olmaması",
        "Şehir içinde 4.0-4.5 L gerçek yakıt tüketimi",
        "Standart Toyota Safety Sense aktif güvenlik paketleri"
      ],
      "chronics": [
        "Tam gazda e-CVT nedeniyle motor devri sesinin yükselmesi",
        "Yüksek hızlarda lastik/rüzgar yalıtımının orta kalması",
        "Alçak ön tamponun yüksek kasislerde sürtmesi"
      ],
      "advice": "Şehir içi yoğun kullanıyorsanız 1.8 Hybrid; düşük bütçede masrafsızlık için 1.5 Multidrive S seçin."
    },
    {
      "id": "toyota-yaris",
      "brand": "Toyota",
      "model": "Yaris (XP210)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2020 – Güncel",
      "summary": "Şehir içinde 3.8 L/100 km tüketebilen ultra ekonomik hibrit hatchback.",
      "image": "assets/images/cars/toyota-yaris.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.5 Benzinli 125 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Atmosferik Benzin",
          "guc": "125 HP / 153 Nm",
          "sanziman": "Multidrive S CVT",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.5 Hybrid 116 HP",
          "fuel": "Hibrit",
          "motor": "1.5L + Elektrikli Hibrit",
          "guc": "116 HP",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "3.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Atmosferik Benzin",
        "guc": "125 HP / 153 Nm",
        "sanziman": "Multidrive S CVT",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "Türkiye'de satılan en düşük şehir içi yakıt tüketimlerinden biri",
        "Sorunsuz e-CVT ve yüksek güvenlik puanı",
        "Kompakt boyutlarla zahmetsiz park"
      ],
      "chronics": [
        "Arka kapı açısının ve arka diz mesafesinin dar olması",
        "286 L küçük bagaj hacmi",
        "Yüksek satış fiyatı"
      ],
      "advice": "Şehir içinde maksimum yakıt tasarrufu ve sorunsuzluk isteyenler için rakipsizdir."
    },
    {
      "id": "toyota-chr",
      "brand": "Toyota",
      "model": "C-HR",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – Güncel",
      "summary": "Dikkat çekici coupe-SUV tasarımını Toyota hibrit sorunsuzluğuyla sunar.",
      "image": "assets/images/cars/toyota-chr.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "1.2 Turbo 116 HP",
          "fuel": "Benzinli",
          "motor": "1.2 Turbo Benzin",
          "guc": "116 HP / 185 Nm",
          "sanziman": "6 Manuel / Multidrive S",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "1.8 Hybrid 122/140 HP",
          "fuel": "Hibrit",
          "motor": "1.8L Hibrit",
          "guc": "122 – 140 HP",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "4.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo Benzin",
        "guc": "116 HP / 185 Nm",
        "sanziman": "6 Manuel / Multidrive S",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "Yüksek mekanik güvenilirlik ve düşük şehir içi tüketim",
        "Keskin direksiyon ve az gövde salınımı",
        "Zengin güvenlik donanımları"
      ],
      "chronics": [
        "Küçük arka yan camlar nedeniyle basık arka yaşam alanı",
        "377 L sınırlı bagaj hacmi",
        "İlk seri 2017-2018 modellerde ön cam çatlama vakaları"
      ],
      "advice": "Arka koltuğu sık kullanmayan çiftler ve bireysel sürücüler için çok idealdir."
    },
    {
      "id": "toyota-rav4",
      "brand": "Toyota",
      "model": "RAV4 (XA50)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "222 HP hibrit gücüyle güçlü, geniş ve son derece dayanıklı D-SUV.",
      "image": "assets/images/cars/toyota-rav4.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "2.5 Hybrid AWD 222 HP",
          "fuel": "Hibrit",
          "motor": "2.5L + Çift Elektrik Motoru",
          "guc": "222 HP",
          "sanziman": "e-CVT e-Four 4x4",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.5L + Çift Elektrik Motoru",
        "guc": "222 HP",
        "sanziman": "e-CVT e-Four 4x4",
        "tuketim": "5.7 L / 100 km"
      },
      "pros": [
        "222 HP güce rağmen 6 L altında yakıt tüketimi",
        "580 L devasa bagaj ve yüksek dayanıklılık",
        "Sorunsuz Toyota hibrit aktarma"
      ],
      "chronics": [
        "2.5 L motor hacmi nedeniyle Türkiye'de yüksek ÖTV ve MTV",
        "Yüksek hızda rüzgar sesi",
        "Kabinde bazı sert plastik yüzeyler"
      ],
      "advice": "Bütçe ve vergi maliyeti sorun değilse uzun yıllar arızasız binilecek en sağlam D-SUV'lardandır."
    },
    {
      "id": "hyundai-i20",
      "brand": "Hyundai",
      "model": "i20 (GB / BC3)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2015 – Güncel",
      "summary": "1.4 MPI + 6 ileri tam otomatik kombinasyonuyla şehir içi sorunsuzluk şampiyonu.",
      "image": "assets/images/cars/hyundai-i20.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 MPI 100 HP",
          "fuel": "Benzinli",
          "motor": "1.4 Atmosferik Benzin",
          "guc": "100 HP / 134 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.0 T-GDI 100 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo Benzin",
          "guc": "100 HP / 172 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "5.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 Atmosferik Benzin",
        "guc": "100 HP / 134 Nm",
        "sanziman": "6 İleri Tam Otomatik",
        "tuketim": "6.8 L / 100 km"
      },
      "pros": [
        "1.4 MPI + 6 ileri tork konvertörlü otomatikin neredeyse sıfır arıza riski",
        "Ferah B sınıfı iç mekan",
        "Keskin yeni kasa tasarımı"
      ],
      "chronics": [
        "1.4 MPI'ın yokuşta ve şehir içinde yüksek tüketimi (8-9 L)",
        "1.0 T-GDI 7 DCT kuru kavramada trafik ısınması",
        "Sert süspansiyon"
      ],
      "advice": "Uzun ömürlü sorunsuzluk için 1.4 MPI; performans ve düşük yakıt için 1.0 T-GDI seçin."
    },
    {
      "id": "hyundai-bayon",
      "brand": "Hyundai",
      "model": "Bayon",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "i20 mekaniğini 411 L bagajlı yerden yüksek B-SUV gövdeyle sunar.",
      "image": "assets/images/cars/hyundai-bayon.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 MPI 100 HP",
          "fuel": "Benzinli",
          "motor": "1.4 Atmosferik Benzin",
          "guc": "100 HP / 134 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "7.0 L / 100 km"
        },
        {
          "label": "1.0 T-GDI 100 HP",
          "fuel": "Hibrit",
          "motor": "1.0 Turbo 48V mHEV",
          "guc": "100 HP / 172 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 Atmosferik Benzin",
        "guc": "100 HP / 134 Nm",
        "sanziman": "6 İleri Tam Otomatik",
        "tuketim": "7.0 L / 100 km"
      },
      "pros": [
        "411 L geniş bagaj ve kolay erişilen yüksek oturma pozisyonu",
        "1.4 MPI tam otomatikte yüksek dayanıklılık",
        "Uygun B-SUV fiyatlandırması"
      ],
      "chronics": [
        "1.4 MPI motorun yüklü yokuşlarda sakin kalması",
        "Kabin içi sert plastik yüzeyler",
        "7 DCT yoğun trafik ısınma hassasiyeti"
      ],
      "advice": "Şehir içi aile kullanımı için 1.4 MPI Elite/Style çok pratik bir araçtır."
    },
    {
      "id": "hyundai-tucson",
      "brand": "Hyundai",
      "model": "Tucson (NX4)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "Cesur tasarımı, zengin donanımı ve geniş kabiniyle en popüler C-SUV'lardan.",
      "image": "assets/images/cars/hyundai-tucson.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.6 T-GDI 180 HP",
          "fuel": "Benzinli",
          "motor": "1.6 Turbo Benzin",
          "guc": "180 HP / 265 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "8.2 L / 100 km"
        },
        {
          "label": "1.6 CRDi 136 HP",
          "fuel": "Dizel",
          "motor": "1.6 CRDi Dizel",
          "guc": "136 HP / 320 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.6 T-GDI HEV 230 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Turbo Full Hybrid",
          "guc": "230 HP",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "5.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 Turbo Benzin",
        "guc": "180 HP / 265 Nm",
        "sanziman": "7 İleri DCT",
        "tuketim": "8.2 L / 100 km"
      },
      "pros": [
        "Zengin donanım (koltuk soğutma, kör nokta kamerası, 360 kamera)",
        "Geniş kabin ve 620 L'ye varan bagaj",
        "230 HP HEV'de tam otomatik şanzıman ve güçlü performans"
      ],
      "chronics": [
        "1.6 T-GDI benzinlinin şehir içi 10-12 L tüketimi",
        "7 ileri kuru DCT trafik ısınma hassasiyeti",
        "1.6 CRDi kısa mesafede DPF dolması"
      ],
      "advice": "Uzun yol için 1.6 CRDi; bütçe elveriyorsa şanzıman avantajlı 1.6 HEV 230 HP seçin."
    },
    {
      "id": "peugeot-208",
      "brand": "Peugeot",
      "model": "208 / e-208",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel / Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2020 – Güncel",
      "summary": "Göz alıcı tasarım, i-Cockpit, 8 ileri EAT8 otomatik, Hibrit ve %100 elektrikli e-208 seçenekleriyle.",
      "image": "assets/images/cars/peugeot-208.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 75/100/130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "75 – 130 HP",
          "sanziman": "Manuel / 8 EAT8 Oto.",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.2 Hybrid 100/136 HP",
          "fuel": "Hibrit",
          "motor": "1.2 48V Mild Hybrid",
          "guc": "100 – 136 HP",
          "sanziman": "6 İleri e-DCS6 Otomatik",
          "tuketim": "4.6 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 100 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "100 HP / 250 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.1 L / 100 km"
        },
        {
          "label": "e-208 136/156 HP",
          "fuel": "Elektrikli",
          "motor": "50/51 kWh Elektrikli",
          "guc": "136 – 156 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "400 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "75 – 130 HP",
        "sanziman": "Manuel / 8 EAT8 Oto.",
        "tuketim": "5.6 L / 100 km"
      },
      "pros": [
        "EAT8 ve yeni zincirli 48V Hibrit aktarmanın akıcılığı",
        "Çok şık dış ve i-Cockpit iç tasarım",
        "e-208 ile 400 km WLTP şehir içi ideal menzil"
      ],
      "chronics": [
        "Eski 1.2 PureTech motorda yağ içi triger kayışı aşınması",
        "Küçük direksiyonun göstergeyi kısmen kapatabilmesi",
        "Arka yaşam alanının dar olması"
      ],
      "advice": "Yeni 48V Hybrid (e-DCS6) zincirli motor yapısıyla kayış riskini ortadan kaldırır; çok iyi bir seçenektir."
    },
    {
      "id": "peugeot-308",
      "brand": "Peugeot",
      "model": "308 / e-308 (HB & SW)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel / Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2021 – Güncel",
      "summary": "Keskin yeni Peugeot logosu, kaliteli kabin, Plug-in Hybrid ve tam elektrikli e-308 seçenekleriyle.",
      "image": "assets/images/cars/peugeot-308.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.2 Hybrid 136 HP",
          "fuel": "Hibrit",
          "motor": "1.2 48V Mild Hybrid",
          "guc": "136 HP / 230 Nm",
          "sanziman": "6 İleri e-DCS6 Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 130 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "1.6 PHEV 180/225 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Plug-in Hybrid",
          "guc": "180 – 225 HP",
          "sanziman": "8 İleri e-EAT8",
          "tuketim": "1.2 L (60 km EV)"
        },
        {
          "label": "e-308 156 HP",
          "fuel": "Elektrikli",
          "motor": "54 kWh Batarya FWD",
          "guc": "156 HP / 270 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "410 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "130 HP / 230 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "Sınıfının en şık iç mekan tasarımlarından biri ve i-Toggles kısayol ekranı",
        "412 L bagaj ve yüksek yalıtım kalitesi",
        "Benzin, Dizel, Mild Hybrid, PHEV ve Elektrikli tam ürün gamı"
      ],
      "chronics": [
        "Arka diz mesafesinin Golf/Octavia'ya göre biraz daha dar olması",
        "1.2 PureTech triger kayışı ve 2023 öncesi 1.5 BlueHDi zincir hassasiyeti",
        "Yüksek satış fiyatı"
      ],
      "advice": "Hem şık hem sorunsuz kullanım için yeni zincirli 1.2 Hybrid 136 HP veya e-308 çok dengelidir."
    },
    {
      "id": "peugeot-408",
      "brand": "Peugeot",
      "model": "408 / e-408",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Hibrit / Elektrikli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2023 – Güncel",
      "summary": "Fastback coupe silüetini yüksek sürüş ve 536 L liftback bagajla birleştirir.",
      "image": "assets/images/cars/peugeot-408.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.2 Hybrid 136 HP",
          "fuel": "Hibrit",
          "motor": "1.2 48V Mild Hybrid",
          "guc": "136 HP / 230 Nm",
          "sanziman": "6 İleri e-DCS6 Otomatik",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "1.6 PHEV 180/225 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Plug-in Hybrid",
          "guc": "180 – 225 HP",
          "sanziman": "8 İleri e-EAT8",
          "tuketim": "1.3 L (63 km EV)"
        },
        {
          "label": "e-408 210 HP",
          "fuel": "Elektrikli",
          "motor": "58.2 kWh Batarya FWD",
          "guc": "210 HP / 345 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "453 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "130 HP / 230 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "Çok dikkat çekici fastback tasarım ve 536 L geniş liftback bagaj",
        "308'e göre belirgin şekilde geniş arka diz mesafesi",
        "e-408'de 210 HP güç ve 453 km menzil"
      ],
      "chronics": [
        "Yüksek arka cam nedeniyle kısıtlı arka görüş",
        "1.2 130 HP motorun sportif tasarıma göre sakin hızlanması",
        "Büyük jantlarda sert darbe hissi"
      ],
      "advice": "Performans için 225 HP PHEV veya e-408 210 HP; günlük ekonomi için 1.2 Hybrid 136 HP idealdir."
    },
    {
      "id": "peugeot-508",
      "brand": "Peugeot",
      "model": "508 (Fastback Sedan)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2019 – Güncel",
      "summary": "Çerçevesiz kapıları, alçak sportif duruşu ve liftback bagajıyla D segmenti tasarımı.",
      "image": "assets/images/cars/peugeot-508.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "6.1 L / 100 km"
        },
        {
          "label": "1.6 PureTech 180/225 HP",
          "fuel": "Benzinli",
          "motor": "1.6 PureTech Turbo",
          "guc": "180 – 225 HP",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "7.1 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 130 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "2.0 BlueHDi 160/180 HP",
          "fuel": "Dizel",
          "motor": "2.0 BlueHDi Dizel",
          "guc": "160 – 180 HP / 400 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.6 PHEV 225 / PSE 360 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Plug-in Hybrid",
          "guc": "225 – 360 HP",
          "sanziman": "8 İleri e-EAT8",
          "tuketim": "1.5 L (PHEV)"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "130 HP / 230 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "6.1 L / 100 km"
      },
      "pros": [
        "Çerçevesiz kapılar ve 487 L pratik liftback bagaj",
        "1.6 PureTech 180/225 HP ve 2.0 BlueHDi'ın güçlü uzun yol performansı",
        "Çok keskin dış ve iç tasarım"
      ],
      "chronics": [
        "Alçak tavan nedeniyle arka baş mesafesinin Passat/Superb'den dar olması",
        "1.5 BlueHDi (2023 öncesi) 7mm eksantrik zinciri hassasiyeti",
        "İkinci elde Passat kadar hızlı satılmaması"
      ],
      "advice": "508'de en keyifli ve sorunsuz motor 1.6 PureTech 180/225 HP veya 2.0 BlueHDi'dır."
    },
    {
      "id": "peugeot-2008",
      "brand": "Peugeot",
      "model": "2008 / e-2008",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Keskin hatları, EAT8 şanzımanı, Hibrit ve e-2008 elektrikli seçeneğiyle şık B-SUV.",
      "image": "assets/images/cars/peugeot-2008.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 100/130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "100 – 130 HP",
          "sanziman": "Manuel / 8 EAT8 Oto.",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.2 Hybrid 136 HP",
          "fuel": "Hibrit",
          "motor": "1.2 48V Mild Hybrid",
          "guc": "136 HP / 230 Nm",
          "sanziman": "6 İleri e-DCS6 Otomatik",
          "tuketim": "4.9 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 130 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "e-2008 136/156 HP",
          "fuel": "Elektrikli",
          "motor": "50/54 kWh Elektrikli",
          "guc": "136 – 156 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "406 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "100 – 130 HP",
        "sanziman": "Manuel / 8 EAT8 Oto.",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "EAT8 ve e-DCS6 hibrit şanzıman konforu",
        "434 L bagaj ve dikkat çekici dış tasarım",
        "1.5 BlueHDi'ın düşük tüketimi"
      ],
      "chronics": [
        "1.2 PureTech yağ içi triger kayışı hassasiyeti",
        "1.5 BlueHDi (2023 öncesi) 7mm eksantrik zinciri riski",
        "AdBlue pompa arızaları"
      ],
      "advice": "Yeni 1.2 Hybrid 136 HP ve 156 HP'lik yeni e-2008 en güncel ve verimli seçeneklerdir."
    },
    {
      "id": "peugeot-3008",
      "brand": "Peugeot",
      "model": "3008 / e-3008",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Premium hissettiren kokpiti, 527 km+ menzilli e-3008 ve hibrit/dizel seçenekleriyle C-SUV.",
      "image": "assets/images/cars/peugeot-3008.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "1.2 Hybrid 136 HP",
          "fuel": "Hibrit",
          "motor": "1.2 48V Mild Hybrid",
          "guc": "136 HP / 230 Nm",
          "sanziman": "6 İleri e-DCS6 Otomatik",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.6 PureTech 180 HP",
          "fuel": "Benzinli",
          "motor": "1.6 PureTech Turbo",
          "guc": "180 HP / 250 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "7.3 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 130 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "5.0 L / 100 km"
        },
        {
          "label": "1.6 PHEV 225/300 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Plug-in Hybrid AWD",
          "guc": "225 – 300 HP",
          "sanziman": "8 İleri e-EAT8",
          "tuketim": "1.4 L (PHEV)"
        },
        {
          "label": "e-3008 210/230/320 HP",
          "fuel": "Elektrikli",
          "motor": "73 / 98 kWh Batarya",
          "guc": "210 – 320 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "527–700 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "130 HP / 230 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "Yeni e-3008'de 700 km'ye varan menzil ve 21 inç panoramik i-Cockpit",
        "EAT8 tam otomatik şanzımanın sağlamlığı",
        "520 L kullanışlı bagaj"
      ],
      "chronics": [
        "2023 öncesi 1.5 BlueHDi 7mm eksantrik zinciri uzaması",
        "1.2 PureTech yağ içi triger kayışı aşınması",
        "AdBlue depo ve pompa arızaları"
      ],
      "advice": "Yeni kasa için 1.2 Hybrid 136 HP veya e-3008; önceki kasa için 1.6 PureTech 180 HP öne çıkar."
    },
    {
      "id": "peugeot-5008",
      "brand": "Peugeot",
      "model": "5008 / e-5008",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Benzinli",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Hibrit / Benzinli / Dizel / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Standart 7 kişilik koltuk düzeni ve genişliğiyle kalabalık ailelerin SUV tercihi.",
      "image": "assets/images/cars/peugeot-5008.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 Hybrid 136 HP",
          "fuel": "Hibrit",
          "motor": "1.2 48V Mild Hybrid",
          "guc": "136 HP / 230 Nm",
          "sanziman": "6 İleri e-DCS6 Otomatik",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.6 PureTech 180 HP",
          "fuel": "Benzinli",
          "motor": "1.6 PureTech Turbo",
          "guc": "180 HP / 250 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "7.6 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 130 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "5.2 L / 100 km"
        },
        {
          "label": "e-5008 210/230/320 HP",
          "fuel": "Elektrikli",
          "motor": "73 / 98 kWh Batarya",
          "guc": "210 – 320 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "500–660 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 48V Mild Hybrid",
        "guc": "136 HP / 230 Nm",
        "sanziman": "6 İleri e-DCS6 Otomatik",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "2. sırada 3 adet bağımsız Isofix koltuk ve standart 7 kişilik yapı",
        "5 koltukta 748 L+ devasa bagaj",
        "Yeni e-5008 ile 7 kişilik elektrikli SUV seçeneği"
      ],
      "chronics": [
        "1.5 BlueHDi (2023 öncesi) eksantrik zinciri hassasiyeti",
        "1.2 130/136 HP motorların 7 kişi tam yüklü yokuşlarda sakin kalması",
        "AdBlue sensör/pompa arızaları"
      ],
      "advice": "Ağır gövde ve 7 kişi kullanımı için 1.6 PureTech 180 HP veya yeni e-5008 çok uygundur."
    },
    {
      "id": "peugeot-rifter",
      "brand": "Peugeot",
      "model": "Rifter / e-Rifter",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Dizel / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "SUV görünümlü yerden yüksek gövde, sürgülü kapılar ve devasa aile bagajı.",
      "image": "assets/images/cars/peugeot-rifter.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 PureTech 110 HP",
          "fuel": "Benzinli",
          "motor": "1.2 PureTech Turbo",
          "guc": "110 HP / 205 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "1.5 BlueHDi 100/130 HP",
          "fuel": "Dizel",
          "motor": "1.5 BlueHDi Dizel",
          "guc": "100 – 130 HP",
          "sanziman": "6 Manuel / 8 EAT8",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "e-Rifter 136 HP",
          "fuel": "Elektrikli",
          "motor": "50 kWh Batarya",
          "guc": "136 HP / 260 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "320 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 PureTech Turbo",
        "guc": "110 HP / 205 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "6.5 L / 100 km"
      },
      "pros": [
        "775 L devasa bagaj ve Zenith cam tavanlı saklama alanları",
        "1.5 BlueHDi 130 HP + EAT8 otomatik uyumu",
        "Sürgülü kapılarla kolay çocuk koltuğu erişimi"
      ],
      "chronics": [
        "1.5 BlueHDi 7mm eksantrik zinciri (2023 öncesi) ve AdBlue hassasiyeti",
        "Yüksek hızlarda rüzgar sesi",
        "e-Rifter'ın şehir dışı menzilinin sınırlı olması"
      ],
      "advice": "1.5 BlueHDi 130 HP EAT8 Allure/GT donanımı aileler için çok pratiktir."
    },
    {
      "id": "mercedes-a",
      "brand": "Mercedes-Benz",
      "model": "A-Serisi Hatchback (W177)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2018 – Güncel",
      "summary": "MBUX çift ekranlı kokpitiyle sınıfının en modern iç mekanına sahip premium kompakt.",
      "image": "assets/images/cars/mercedes-a.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "A180 136 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "136 HP / 200 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "A200 163 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "163 HP / 250 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "A180d 116 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel (OM608)",
          "guc": "116 HP / 260 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "A35 AMG 306 HP",
          "fuel": "Benzinli",
          "motor": "2.0 Turbo 4MATIC",
          "guc": "306 HP / 400 Nm",
          "sanziman": "8G-DCT AMG",
          "tuketim": "8.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.33 Turbo Benzin",
        "guc": "136 HP / 200 Nm",
        "sanziman": "7G-DCT Otomatik",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "MBUX dijital ekranlar ve ambiyans aydınlatma kalitesi",
        "A200'ün 163 HP canlı performansı",
        "A180d'nin çok düşük yakıt tüketimi"
      ],
      "chronics": [
        "AMG süspansiyonlu araçlarda sert sürüş ve kasis sürtme riski",
        "1.33 benzinlide termostat gövdesi sızıntısı",
        "Parlak siyah orta konsolda trim sesleri"
      ],
      "advice": "Sedan ve HB gövdede A200 163 HP hem performans hem sessizlik açısından A180d'den daha rafinedir."
    },
    {
      "id": "mercedes-b",
      "brand": "Mercedes-Benz",
      "model": "B-Serisi (W247)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2019 – Güncel",
      "summary": "Yüksek tavanlı, ferah ve pratik aile odaklı kompakt Mercedes.",
      "image": "assets/images/cars/mercedes-b.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "B180 136 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "136 HP / 200 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.1 L / 100 km"
        },
        {
          "label": "B200 163 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "163 HP / 250 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "B180d 116 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel (OM608)",
          "guc": "116 HP / 260 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "4.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.33 Turbo Benzin",
        "guc": "136 HP / 200 Nm",
        "sanziman": "7G-DCT Otomatik",
        "tuketim": "6.1 L / 100 km"
      },
      "pros": [
        "A-Serisi'ne göre çok daha yüksek tavan ve kolay inip binme",
        "455 L pratik bagaj hacmi",
        "MBUX modern kokpit"
      ],
      "chronics": [
        "İkinci el talebinin A ve CLA'ya göre daha yavaş olması",
        "Sert süspansiyonlarda tümsek darbesi",
        "1.33 termostat gövdesi sızıntısı"
      ],
      "advice": "Aile kullanımı ve geniş kabin konforu arayanlar için A-Serisi'nden daha kullanışlıdır."
    },
    {
      "id": "mercedes-cla",
      "brand": "Mercedes-Benz",
      "model": "CLA (C118 Coupe / Shooting Brake)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2019 – Güncel",
      "summary": "Çerçevesiz kapıları ve sportif coupe çizgileriyle en çok ilgi gören kompakt Mercedes.",
      "image": "assets/images/cars/mercedes-cla.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "CLA 180 136 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "136 HP / 200 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.1 L / 100 km"
        },
        {
          "label": "CLA 200 163 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "163 HP / 250 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "CLA 180d 116 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel (OM608)",
          "guc": "116 HP / 260 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "4.6 L / 100 km"
        },
        {
          "label": "CLA 45 S AMG 421 HP",
          "fuel": "Benzinli",
          "motor": "2.0 Turbo 4MATIC+",
          "guc": "421 HP / 500 Nm",
          "sanziman": "8G-DCT AMG",
          "tuketim": "9.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.33 Turbo Benzin",
        "guc": "136 HP / 200 Nm",
        "sanziman": "7G-DCT Otomatik",
        "tuketim": "6.1 L / 100 km"
      },
      "pros": [
        "Çerçevesiz kapılar ve göz alıcı 4 kapılı coupe tasarım",
        "Yüksek ikinci el talep hızı ve değer koruma",
        "Shooting Brake versiyonunda geniş bagaj"
      ],
      "chronics": [
        "Eğimli tavan nedeniyle arka baş mesafesinin dar olması",
        "AMG paketlerde sert süspansiyon ve alçak ön tampon",
        "1.33 termostat gövdesi hassasiyeti"
      ],
      "advice": "Hem görsel şıklık hem performans için CLA 200 AMG en çok tercih edilen versiyondur."
    },
    {
      "id": "mercedes-c",
      "brand": "Mercedes-Benz",
      "model": "C-Serisi (W205 / W206 Sedan & Estate)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2014 – Güncel",
      "summary": "Lüks kabin atmosferi ve yüksek marka prestijiyle D segmenti ikonu.",
      "image": "assets/images/cars/mercedes-c.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "C180 156 HP",
          "fuel": "Benzinli",
          "motor": "1.6 Turbo Benzin",
          "guc": "156 HP / 250 Nm",
          "sanziman": "7G / 9G-Tronic",
          "tuketim": "7.2 L / 100 km"
        },
        {
          "label": "C200 4MATIC 204 HP",
          "fuel": "Hibrit",
          "motor": "1.5 Turbo EQ Boost",
          "guc": "204 HP / 300 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "C200d 136/160 HP",
          "fuel": "Dizel",
          "motor": "1.6 Dizel (OM626 / OM654)",
          "guc": "136 – 160 HP",
          "sanziman": "7G / 9G-Tronic",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "C300 258 HP",
          "fuel": "Hibrit",
          "motor": "2.0 Turbo EQ Boost",
          "guc": "258 HP / 400 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "7.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 Turbo Benzin",
        "guc": "156 HP / 250 Nm",
        "sanziman": "7G / 9G-Tronic",
        "tuketim": "7.2 L / 100 km"
      },
      "pros": [
        "Sınıfının en şık iç mekan tasarımı ve ambiyans aydınlatması",
        "9G-Tronic şanzımanın yumuşak geçişleri",
        "W206 kasada S-Serisi'nden alınan dikey MBUX ekran"
      ],
      "chronics": [
        "W205 C200d (136 HP) NOx sensörü ve AdBlue arızaları",
        "Orta konsol piano black kaplamada trim tıkırtısı",
        "Düşük profil AMG lastiklerde balon yapma riski"
      ],
      "advice": "2018 sonrası makyajlı W205 (9G-Tronic, 160 HP OM654 veya C200 EQ Boost) çok daha sorunsuz ve rafinedir."
    },
    {
      "id": "mercedes-e",
      "brand": "Mercedes-Benz",
      "model": "E-Serisi (W213 / W214 Sedan & Estate)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2016 – Güncel",
      "summary": "Konfor odaklı E segmenti yönetici sedanı; benzinli, dizel ve hibrit seçenekleriyle.",
      "image": "assets/images/cars/mercedes-e.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "E180 156/170 HP",
          "fuel": "Benzinli",
          "motor": "1.6 / 1.5 Turbo Benzin",
          "guc": "156 – 170 HP",
          "sanziman": "9G-Tronic",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "E200 197/204 HP",
          "fuel": "Hibrit",
          "motor": "2.0 Turbo EQ Boost",
          "guc": "197 – 204 HP",
          "sanziman": "9G-Tronic",
          "tuketim": "7.9 L / 100 km"
        },
        {
          "label": "E200d 160 HP",
          "fuel": "Dizel",
          "motor": "1.6 OM654 Dizel",
          "guc": "160 HP / 360 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "5.0 L / 100 km"
        },
        {
          "label": "E220d 194/197 HP",
          "fuel": "Dizel",
          "motor": "2.0 OM654 Dizel",
          "guc": "194 – 197 HP / 440 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "5.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 / 1.5 Turbo Benzin",
        "guc": "156 – 170 HP",
        "sanziman": "9G-Tronic",
        "tuketim": "7.8 L / 100 km"
      },
      "pros": [
        "Üst düzey uzun yol konforu ve kabin lüksü",
        "OM654 dizel + 9G-Tronic kombinasyonunun yüksek verimliliği",
        "Geniş iç mekan ve prestij"
      ],
      "chronics": [
        "E200d (1.6) ağır gövdede tam yüklü hızlanmada sakin kalması",
        "Yüksek yetkili servis bakım maliyetleri",
        "Run-flat lastiklerde sert darbe hissi"
      ],
      "advice": "OM654 2.0 E220d veya 1.6 E200d uzun yol yapanlar için çok verimli bir yönetici sedanıdır."
    },
    {
      "id": "mercedes-cls",
      "brand": "Mercedes-Benz",
      "model": "CLS (C257)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2018 – 2023",
      "summary": "E-Serisi konforunu akıcı 4 kapılı coupe silüetiyle birleştiren lüks model.",
      "image": "assets/images/cars/mercedes-cls.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "CLS 350d 4MATIC 286 HP",
          "fuel": "Dizel",
          "motor": "2.9 Sıralı 6 Dizel",
          "guc": "286 HP / 600 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "CLS 400d 4MATIC 330/340 HP",
          "fuel": "Dizel",
          "motor": "2.9 Sıralı 6 Dizel",
          "guc": "330 – 340 HP / 700 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "CLS 450 4MATIC 367 HP",
          "fuel": "Hibrit",
          "motor": "3.0 Sıralı 6 EQ Boost",
          "guc": "367 HP / 500 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "8.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.9 Sıralı 6 Dizel",
        "guc": "286 HP / 600 Nm",
        "sanziman": "9G-Tronic",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "6 silindirli motorların yüksek torku ve ipeksi çalışması",
        "Çok akıcı coupe tasarımı ve 4MATIC yol tutuşu",
        "Lüks kabin kalitesi"
      ],
      "chronics": [
        "Arka baş mesafesinin coupe tavan nedeniyle sınırlı olması",
        "Yüksek MTV ve büyük jant/lastik maliyetleri",
        "Alçak ön burun yapısı"
      ],
      "advice": "OM656 6 silindirli 350d/400d motorları performans ve yakıt dengesinde olağanüstüdür."
    },
    {
      "id": "mercedes-s",
      "brand": "Mercedes-Benz",
      "model": "S-Serisi (W222 / W223)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2014 – Güncel",
      "summary": "Otomobil dünyasının konfor, sessizlik ve teknoloji amiral gemisi.",
      "image": "assets/images/cars/mercedes-s.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "S350d / S400d 286–330 HP",
          "fuel": "Dizel",
          "motor": "2.9 Sıralı 6 Dizel",
          "guc": "286 – 330 HP / 700 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "6.9 L / 100 km"
        },
        {
          "label": "S450 4MATIC 367 HP",
          "fuel": "Hibrit",
          "motor": "3.0 Sıralı 6 EQ Boost",
          "guc": "367 HP / 500 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "8.9 L / 100 km"
        },
        {
          "label": "S500 / S580 4MATIC 435–503 HP",
          "fuel": "Hibrit",
          "motor": "3.0 / 4.0 V8 EQ Boost",
          "guc": "435 – 503 HP",
          "sanziman": "9G-Tronic",
          "tuketim": "10.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.9 Sıralı 6 Dizel",
        "guc": "286 – 330 HP / 700 Nm",
        "sanziman": "9G-Tronic",
        "tuketim": "6.9 L / 100 km"
      },
      "pros": [
        "Rakipsiz AIRMATIC havalı süspansiyon ve kabin sessizliği",
        "Arka makam koltuğu konforu ve 4.5+ derece arka aks yönlendirme",
        "En ileri aktif güvenlik ve sürüş asistanları"
      ],
      "chronics": [
        "AIRMATIC körük ve kompresörlerinin yüksek kilometrede bakım maliyeti",
        "W223 kapı kolu mekanizması ve sensör hassasiyetleri",
        "Çok yüksek yürütme ve sigorta giderleri"
      ],
      "advice": "Yetkili servis bakımlı ve AIRMATIC kontrolleri tam olan S350d/S400d uzun yol için zirvedir."
    },
    {
      "id": "mercedes-gla",
      "brand": "Mercedes-Benz",
      "model": "GLA (H247)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "A-Serisi teknolojisini yerden yüksek kompakt B/C-SUV formunda sunar.",
      "image": "assets/images/cars/mercedes-gla.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "GLA 180 136 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "136 HP / 200 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "GLA 200 163 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "163 HP / 250 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "6.6 L / 100 km"
        },
        {
          "label": "GLA 180d 116 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel",
          "guc": "116 HP / 260 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "4.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.33 Turbo Benzin",
        "guc": "136 HP / 200 Nm",
        "sanziman": "7G-DCT Otomatik",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "Kolay inip binme ve A-Serisi'ne göre daha ferah tavan",
        "435 L kullanışlı bagaj ve MBUX ekran",
        "Şehir içi pratik SUV boyutları"
      ],
      "chronics": [
        "1.33 termostat gövdesi sızıntı hassasiyeti",
        "AMG paketlerde sert süspansiyon",
        "Arka süspansiyonun bozuk zeminde zıplaması"
      ],
      "advice": "Şehir içi kullanım için GLA 200 AMG hem seri hem de ikinci eli çok hızlıdır."
    },
    {
      "id": "mercedes-glb",
      "brand": "Mercedes-Benz",
      "model": "GLB (X247)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "7 kişilik koltuk opsiyonu ve köşeli SUV tasarımıyla aile odaklı Mercedes.",
      "image": "assets/images/cars/mercedes-glb.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "GLB 200 163 HP",
          "fuel": "Benzinli",
          "motor": "1.33 Turbo Benzin",
          "guc": "163 HP / 250 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "7.1 L / 100 km"
        },
        {
          "label": "GLB 200d 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 OM654 Dizel",
          "guc": "150 HP / 320 Nm",
          "sanziman": "8G-DCT Otomatik",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "GLB 220d 4MATIC 190 HP",
          "fuel": "Dizel",
          "motor": "2.0 OM654 Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8G-DCT Otomatik",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.33 Turbo Benzin",
        "guc": "163 HP / 250 Nm",
        "sanziman": "7G-DCT Otomatik",
        "tuketim": "7.1 L / 100 km"
      },
      "pros": [
        "570 L bagaj (5 koltukta) ve opsiyonel 7 kişilik koltuk düzeni",
        "Çok ferah baş ve diz mesafesi",
        "G-Serisi'ni andıran köşeli SUV duruşu"
      ],
      "chronics": [
        "GLB 200'de 1.33 motorun tam yüklü (7 kişi) yokuşlarda devir istemesi",
        "Yüksek hızda köşeli gövde nedeniyle rüzgar sesi",
        "3. sıra koltukların yalnızca çocuklar için uygun olması"
      ],
      "advice": "Aile kullanımı ve uzun yol için 2.0 dizel GLB 200d; şehir içi için GLB 200 seçin."
    },
    {
      "id": "mercedes-glc",
      "brand": "Mercedes-Benz",
      "model": "GLC (X253 / X254 SUV & Coupe)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – Güncel",
      "summary": "C-Serisi lüksünü ve 9G-Tronic konforunu 4MATIC SUV gövdesinde sunar.",
      "image": "assets/images/cars/mercedes-glc.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "GLC 180 170 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Turbo EQ Boost",
          "guc": "170 HP / 250 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "7.6 L / 100 km"
        },
        {
          "label": "GLC 220d 4MATIC 194/197 HP",
          "fuel": "Dizel",
          "motor": "2.0 OM654 Dizel",
          "guc": "194 – 197 HP / 440 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "GLC 300 4MATIC 258 HP",
          "fuel": "Hibrit",
          "motor": "2.0 Turbo EQ Boost",
          "guc": "258 HP / 400 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "8.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Turbo EQ Boost",
        "guc": "170 HP / 250 Nm",
        "sanziman": "9G-Tronic",
        "tuketim": "7.6 L / 100 km"
      },
      "pros": [
        "Üst düzey kabin kalitesi ve çok sessiz sürüş",
        "4MATIC + 9G-Tronic ile dengeli yol tutuşu",
        "Hem klasik SUV hem sportif Coupe gövde seçeneği"
      ],
      "chronics": [
        "X253 dizellerde AdBlue ve NOx sensörü arızaları",
        "Yüksek bakım ve kasko maliyetleri",
        "Coupe versiyonunda sınırlı arka görüş"
      ],
      "advice": "GLC 220d 4MATIC performans, tüketim ve ikinci el değeri açısından en dengeli seçenektir."
    },
    {
      "id": "mercedes-gle",
      "brand": "Mercedes-Benz",
      "model": "GLE (V167 SUV & Coupe)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Geniş iç hacmi, AIRMATIC konforu ve 6 silindirli motorlarıyla lüks E-SUV.",
      "image": "assets/images/cars/mercedes-gle.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "GLE 300d 4MATIC 269 HP",
          "fuel": "Dizel",
          "motor": "2.0 OM654 Dizel Hibrit",
          "guc": "269 HP / 550 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "GLE 350d / 400d 272–330 HP",
          "fuel": "Dizel",
          "motor": "2.9 Sıralı 6 Dizel",
          "guc": "272 – 330 HP / 700 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "7.6 L / 100 km"
        },
        {
          "label": "GLE 450 4MATIC 367/381 HP",
          "fuel": "Hibrit",
          "motor": "3.0 Sıralı 6 EQ Boost",
          "guc": "367 – 381 HP",
          "sanziman": "9G-Tronic",
          "tuketim": "9.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 OM654 Dizel Hibrit",
        "guc": "269 HP / 550 Nm",
        "sanziman": "9G-Tronic",
        "tuketim": "6.8 L / 100 km"
      },
      "pros": [
        "630 L dev bagaj ve çok geniş arka yaşam alanı",
        "E-Active Body Control / AIRMATIC konforu",
        "2.9 sıralı 6 dizel motorların yüksek çekiş gücü"
      ],
      "chronics": [
        "Yüksek ağırlık nedeniyle lastik ve fren aşınmasının hızlı olması",
        "Büyük gövde nedeniyle dar sokaklarda park zorluğu",
        "Yüksek vergi ve servis maliyetleri"
      ],
      "advice": "6 silindirli GLE 350d/400d veya yeni nesil 269 HP GLE 300d uzun yol için rakipsizdir."
    },
    {
      "id": "mercedes-g",
      "brand": "Mercedes-Benz",
      "model": "G-Serisi (W463 / W465)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Benzinli"
      ],
      "fuelType": "Dizel / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "İkonik tasarımı, üçlü diferansiyel kilidi ve V8/dizel gücüyle efsanevi arazi aracı.",
      "image": "assets/images/cars/mercedes-g.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "G400d / G450d 330–367 HP",
          "fuel": "Dizel",
          "motor": "3.0 Sıralı 6 Dizel",
          "guc": "330 – 367 HP / 750 Nm",
          "sanziman": "9G-Tronic",
          "tuketim": "9.6 L / 100 km"
        },
        {
          "label": "G500 422–449 HP",
          "fuel": "Benzinli",
          "motor": "4.0 V8 / 3.0 I6 Turbo",
          "guc": "422 – 449 HP",
          "sanziman": "9G-Tronic",
          "tuketim": "12.5 L / 100 km"
        },
        {
          "label": "G63 AMG 585 HP",
          "fuel": "Benzinli",
          "motor": "4.0 V8 Biturbo AMG",
          "guc": "585 HP / 850 Nm",
          "sanziman": "AMG Speedshift 9G",
          "tuketim": "14.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 Sıralı 6 Dizel",
        "guc": "330 – 367 HP / 750 Nm",
        "sanziman": "9G-Tronic",
        "tuketim": "9.6 L / 100 km"
      },
      "pros": [
        "Dünyanın en yüksek ikinci el değer koruyan lüks SUV'u",
        "Gerçek merdiven şasi ve 3 adet %100 diferansiyel kilidi",
        "W463 (2018+) ile çok iyileşen asfalt konforu"
      ],
      "chronics": [
        "Kübik tasarım nedeniyle 120+ km/s üzerinde yüksek rüzgar sesi",
        "Çok yüksek yakıt tüketimi ve yürütme maliyeti",
        "Yüksek ağırlık merkezi"
      ],
      "advice": "Günlük kullanım ve uzun yol için G400d/G450d en mantıklı, G63 ise koleksiyonluk seçenektir."
    },
    {
      "id": "mercedes-eqa",
      "brand": "Mercedes-Benz",
      "model": "EQA (Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "GLA altyapısı üzerinde sessiz ve konforlu kompakt elektrikli SUV.",
      "image": "assets/images/cars/mercedes-eqa.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "EQA 250+ 190 HP",
          "fuel": "Elektrikli",
          "motor": "70.5 kWh Batarya FWD",
          "guc": "190 HP / 385 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "530 km WLTP"
        },
        {
          "label": "EQA 300 4MATIC 228 HP",
          "fuel": "Elektrikli",
          "motor": "66.5 kWh Çift Motor AWD",
          "guc": "228 HP / 390 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "438 km WLTP"
        },
        {
          "label": "EQA 350 4MATIC 292 HP",
          "fuel": "Elektrikli",
          "motor": "66.5 kWh Çift Motor AWD",
          "guc": "292 HP / 520 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "438 km WLTP"
        }
      ],
      "specs": {
        "motor": "70.5 kWh Batarya FWD",
        "guc": "190 HP / 385 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "530 km WLTP"
      },
      "pros": [
        "EQA 250+ versiyonunda 530 km'ye varan uzun WLTP menzil",
        "Sessiz ve titreşimsiz Mercedes sürüşü",
        "100 kW kararlı DC hızlı şarj eğrisi"
      ],
      "chronics": [
        "340 L bagaj hacminin batarya nedeniyle GLA'dan küçük olması",
        "Yüksek taban nedeniyle arka koltuk diz pozisyonunun yükselmesi",
        "100 kW DC şarj hızının rakiplerinin biraz gerisinde kalması"
      ],
      "advice": "Menzil önceliğinizse 70.5 kWh bataryalı EQA 250+ en verimli seçenektir."
    },
    {
      "id": "mercedes-eqb",
      "brand": "Mercedes-Benz",
      "model": "EQB (Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "7 koltuk seçeneği sunabilen nadir elektrikli kompakt aile SUV'u.",
      "image": "assets/images/cars/mercedes-eqb.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "EQB 250+ 190 HP",
          "fuel": "Elektrikli",
          "motor": "70.5 kWh Batarya FWD",
          "guc": "190 HP / 385 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "534 km WLTP"
        },
        {
          "label": "EQB 300 4MATIC 228 HP",
          "fuel": "Elektrikli",
          "motor": "66.5 kWh Çift Motor AWD",
          "guc": "228 HP / 390 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "423 km WLTP"
        },
        {
          "label": "EQB 350 4MATIC 292 HP",
          "fuel": "Elektrikli",
          "motor": "66.5 kWh Çift Motor AWD",
          "guc": "292 HP / 520 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "423 km WLTP"
        }
      ],
      "specs": {
        "motor": "70.5 kWh Batarya FWD",
        "guc": "190 HP / 385 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "534 km WLTP"
      },
      "pros": [
        "495 L bagaj ve opsiyonel 7 kişilik koltuk (5 koltukta çok ferah)",
        "EQB 250+ ile 534 km WLTP menzil",
        "Yüksek tavanlı ferah kabin"
      ],
      "chronics": [
        "100 kW DC maksimum şarj hızı",
        "Otoyolda 120+ km/s hızlarda köşeli gövde nedeniyle artan tüketim",
        "7 koltuk açıkken bagajın çok küçülmesi"
      ],
      "advice": "Kalabalık aileler için EQA yerine kesinlikle EQB 250+ çok daha pratiktir."
    },
    {
      "id": "mercedes-eqe",
      "brand": "Mercedes-Benz",
      "model": "EQE (Sedan & SUV Elektrikli)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2022 – Güncel",
      "summary": "Aerodinamik damla silüeti, sessizliği ve uzun menziliyle elektrikli E-Serisi.",
      "image": "assets/images/cars/mercedes-eqe.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "EQE 300 245 HP",
          "fuel": "Elektrikli",
          "motor": "89 kWh Batarya RWD",
          "guc": "245 HP / 550 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "613 km WLTP"
        },
        {
          "label": "EQE 350+ 292 HP",
          "fuel": "Elektrikli",
          "motor": "90.6 kWh Batarya RWD",
          "guc": "292 HP / 565 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "660 km WLTP"
        },
        {
          "label": "EQE 500 4MATIC 408 HP",
          "fuel": "Elektrikli",
          "motor": "90.6 kWh Çift Motor AWD",
          "guc": "408 HP / 858 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "590 km WLTP"
        }
      ],
      "specs": {
        "motor": "89 kWh Batarya RWD",
        "guc": "245 HP / 550 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "613 km WLTP"
      },
      "pros": [
        "600 km+ WLTP menzil ve 170 kW DC hızlı şarj",
        "Olağanüstü kabin sessizliği ve opsiyonel Hyperscreen",
        "10 derece arka aks yönlendirme ile dar dönüş çapı"
      ],
      "chronics": [
        "430 L bagaj kapağı açıklığının klasik sedan tipinde olması",
        "400V mimarisi nedeniyle 800V rakiplere göre biraz daha uzun şarj",
        "Alçak tavan çizgisi"
      ],
      "advice": "Menzil ve verimlilik açısından EQE 300 veya 350+ Türkiye'de çok dengeli elektrikli sedanlardır."
    },
    {
      "id": "mercedes-eqs",
      "brand": "Mercedes-Benz",
      "model": "EQS (Elektrikli Amiral Gemisi)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2021 – Güncel",
      "summary": "0.20 Cd sürtünme katsayısı ve 700 km+ menziliyle elektrikli lüksün zirvesi.",
      "image": "assets/images/cars/mercedes-eqs.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "EQS 450+ 333/360 HP",
          "fuel": "Elektrikli",
          "motor": "108.4 kWh Batarya RWD",
          "guc": "333 – 360 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "770 km WLTP"
        },
        {
          "label": "EQS 580 4MATIC 523 HP",
          "fuel": "Elektrikli",
          "motor": "108.4 kWh Çift Motor AWD",
          "guc": "523 HP / 855 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "676 km WLTP"
        }
      ],
      "specs": {
        "motor": "108.4 kWh Batarya RWD",
        "guc": "333 – 360 HP",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "770 km WLTP"
      },
      "pros": [
        "108.4 kWh batarya ile 700 km üzeri gerçekçi uzun yol menzili",
        "Liftback bagaj kapağı sayesinde 610 L pratik bagaj",
        "MBUX Hyperscreen ve AIRMATIC konforu"
      ],
      "chronics": [
        "Yüksek ikinci el değer kaybı",
        "Uzun dingil mesafesi nedeniyle şehir içi park zorluğu",
        "S-Serisi'ne göre daha yatık arka koltuk oturma pozisyonu"
      ],
      "advice": "Uzun yol elektrikli lüks arayanlar için EQS 450+ menzil kralıdır."
    },
    {
      "id": "audi-a1",
      "brand": "Audi",
      "model": "A1 Sportback (GB)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2019 – Güncel",
      "summary": "Keskin hatları ve sanal kokpitiyle Audi'nin kompakt şehir içi modeli.",
      "image": "assets/images/cars/audi-a1.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "25 TFSI 95 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TFSI 3 Silindir",
          "guc": "95 HP / 175 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "30 TFSI 110/116 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TFSI Turbo",
          "guc": "110 – 116 HP / 200 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "35 TFSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TFSI Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "5.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TFSI 3 Silindir",
        "guc": "95 HP / 175 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.3 L / 100 km"
      },
      "pros": [
        "Kompakt boyutlara rağmen 335 L bagaj ve dijital gösterge",
        "30 ve 35 TFSI ile çok seri şehir içi performans",
        "Keskin ve sportif tasarım"
      ],
      "chronics": [
        "Polo/Ibiza ile aynı platformda olmasına rağmen sert plastik kapı içleri",
        "Yüksek satış fiyatı (A3'e yakın)",
        "DQ200 S-Tronic trafik hassasiyeti"
      ],
      "advice": "Şehir içi şık bir ikinci araç olarak 30 TFSI S-Tronic idealdir."
    },
    {
      "id": "audi-a3",
      "brand": "Audi",
      "model": "A3 (8V / 8Y Sportback & Sedan)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2016 – Güncel",
      "summary": "Minimalist iç tasarım, sağlam montaj kalitesi ve net sürüş hissi.",
      "image": "assets/images/cars/audi-a3.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "30 TFSI 110 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TFSI Turbo",
          "guc": "110 HP / 200 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "35 TFSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TFSI Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "30 TDI 116 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "116 HP / 250 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "4.4 L / 100 km"
        },
        {
          "label": "35 TDI 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Dizel",
          "guc": "150 HP / 360 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "S3 Quattro 310/333 HP",
          "fuel": "Benzinli",
          "motor": "2.0 TFSI Quattro",
          "guc": "310 – 333 HP",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "8.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TFSI Turbo",
        "guc": "110 HP / 200 Nm",
        "sanziman": "7 İleri S-Tronic",
        "tuketim": "5.3 L / 100 km"
      },
      "pros": [
        "Sınıfının en kaliteli düğme/malzeme hissi",
        "Sessiz kabin yalıtımı ve yüksek hız stabilitesi",
        "Hem Sedan hem Sportback gövde seçeneği"
      ],
      "chronics": [
        "7 ileri kuru kavrama S-Tronic (DQ200) mekatronik ve kavrama aşınması",
        "Su devirdaim pompası sızıntıları",
        "8V kasada geri görüş kamerası kablo temassızlığı"
      ],
      "advice": "Premium C sınıfında trim sesi en az olan araçlardandır; 35 TFSI (150 HP) en ideal motordur."
    },
    {
      "id": "audi-a4",
      "brand": "Audi",
      "model": "A4 (B9 Sedan & Avant)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2016 – Güncel",
      "summary": "Islak kavrama S-Tronic ve Quattro seçeneğiyle sessiz ve sağlam D-Sedan/Station.",
      "image": "assets/images/cars/audi-a4.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "35 TFSI 150 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Mild Hybrid",
          "guc": "150 HP / 270 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "6.6 L / 100 km"
        },
        {
          "label": "40 TFSI 204 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Mild Hybrid",
          "guc": "204 HP / 320 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "6.9 L / 100 km"
        },
        {
          "label": "40 TDI 190/204 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Dizel",
          "guc": "190 – 204 HP / 400 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "45 TFSI Quattro 265 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Quattro",
          "guc": "265 HP / 370 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "7.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 TFSI Mild Hybrid",
        "guc": "150 HP / 270 Nm",
        "sanziman": "7 İleri Islak S-Tronic",
        "tuketim": "6.6 L / 100 km"
      },
      "pros": [
        "Islak kavrama DL382 S-Tronic şanzımanın yüksek tork dayanıklılığı",
        "Quattro dört çeker ile kusursuz yol tutuşu",
        "Sınıfının en sessiz kabinlerinden biri"
      ],
      "chronics": [
        "AdBlue pompa/ısıtıcı ve NOx sensörü arızaları",
        "Yüksek kilometrede çift kütleli volan sesi",
        "Yetkili servis parça maliyetleri"
      ],
      "advice": "60.000 km'de bir S-Tronic yağı değişmiş 40 TDI Quattro veya 40 TFSI çok uzun ömürlüdür."
    },
    {
      "id": "audi-a5",
      "brand": "Audi",
      "model": "A5 (Sportback & Coupe)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2017 – Güncel",
      "summary": "Çerçevesiz kapıları ve liftback bagajıyla zarafet ile işlevselliği birleştirir.",
      "image": "assets/images/cars/audi-a5.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "40 TFSI 204 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Mild Hybrid",
          "guc": "204 HP / 320 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "7.0 L / 100 km"
        },
        {
          "label": "40 TDI 190/204 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Quattro",
          "guc": "190 – 204 HP / 400 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "45 TFSI Quattro 265 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Quattro",
          "guc": "265 HP / 370 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "S5 3.0 TDI/TFSI 341–354 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 Turbo",
          "guc": "341 – 354 HP",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "7.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 TFSI Mild Hybrid",
        "guc": "204 HP / 320 Nm",
        "sanziman": "7 İleri Islak S-Tronic",
        "tuketim": "7.0 L / 100 km"
      },
      "pros": [
        "Sportback gövdede 465 L pratik liftback bagaj ve çerçevesiz kapılar",
        "Islak kavrama DL382 S-Tronic sağlamlığı",
        "Yüksek ikinci el prestiji ve şık tasarım"
      ],
      "chronics": [
        "Alçak tavan çizgisi nedeniyle arka baş mesafesinin A4'ten dar olması",
        "AdBlue ve NOx sensörü arızaları",
        "Büyük jantlarda sert darbe hissi"
      ],
      "advice": "4 kapılı coupe estetiği ve geniş bagajı bir arada isteyenler için A5 Sportback rakipsizdir."
    },
    {
      "id": "audi-a6",
      "brand": "Audi",
      "model": "A6 (C8 Sedan & Avant)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2018 – Güncel",
      "summary": "Çift dokunmatik MMI ekranı, Quattro sürüşü ve sessizliğiyle üst düzey E-Sedan.",
      "image": "assets/images/cars/audi-a6.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "40 TDI 204 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Mild Hybrid",
          "guc": "204 HP / 400 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "45 TFSI Quattro 265 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Mild Hybrid",
          "guc": "265 HP / 370 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "50 TDI Quattro 286 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 TDI",
          "guc": "286 HP / 620 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "6.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 TDI Mild Hybrid",
        "guc": "204 HP / 400 Nm",
        "sanziman": "7 İleri Islak S-Tronic",
        "tuketim": "5.4 L / 100 km"
      },
      "pros": [
        "Üstün otoyol sessizliği ve Matrix LED aydınlatma kalitesi",
        "40 TDI ve 45 TFSI'da yüksek verimlilik",
        "530 L geniş bagaj ve ferah arka koltuklar"
      ],
      "chronics": [
        "Çift dokunmatik klima ekranının parmak izi tutması ve alışma süresi",
        "48V Mild Hybrid alternatör/marş jeneratörü (BSG) arızaları",
        "Yüksek bakım maliyeti"
      ],
      "advice": "48V BSG alternatör aksiyonu yetkili serviste kontrol edilmiş 40 TDI veya 45 TFSI Quattro harikadır."
    },
    {
      "id": "audi-a7",
      "brand": "Audi",
      "model": "A7 Sportback (4K)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2018 – Güncel",
      "summary": "535 L liftback bagajlı, arkadan boydan boya LED imzalı lüks Gran Turismo.",
      "image": "assets/images/cars/audi-a7.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "40 TDI 204 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Mild Hybrid",
          "guc": "204 HP / 400 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "45 TFSI Quattro 265 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Mild Hybrid",
          "guc": "265 HP / 370 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "8.0 L / 100 km"
        },
        {
          "label": "50 TDI Quattro 286 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 TDI",
          "guc": "286 HP / 620 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "55 TFSI Quattro 340 HP",
          "fuel": "Hibrit",
          "motor": "3.0 V6 TFSI",
          "guc": "340 HP / 500 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "8.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 TDI Mild Hybrid",
        "guc": "204 HP / 400 Nm",
        "sanziman": "7 İleri Islak S-Tronic",
        "tuketim": "5.5 L / 100 km"
      },
      "pros": [
        "Çerçevesiz kapılar, açılır arka spoiler ve 535 L dev bagaj",
        "A6'dan daha sportif ve özel tasarım",
        "3.0 V6 motorlarda üstün uzun yol performansı"
      ],
      "chronics": [
        "48V Mild Hybrid alternatör (BSG) hassasiyeti",
        "Arka tavan eğimi nedeniyle uzun boylular için sınırlı baş mesafesi",
        "Yüksek parça ve kasko giderleri"
      ],
      "advice": "Hem spor coupe görünümü hem 535 L bagaj pratikliği arayanlar için 50 TDI Quattro mükemmeldir."
    },
    {
      "id": "audi-a8",
      "brand": "Audi",
      "model": "A8 (D5 / L)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2018 – Güncel",
      "summary": "Standart Quattro, alüminyum uzay kafes şasi ve öngörülü havalı süspansiyonla amiral gemisi.",
      "image": "assets/images/cars/audi-a8.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "50 TDI Quattro 286 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 TDI",
          "guc": "286 HP / 600 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "6.9 L / 100 km"
        },
        {
          "label": "55 TFSI Quattro 340 HP",
          "fuel": "Hibrit",
          "motor": "3.0 V6 TFSI",
          "guc": "340 HP / 500 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "9.1 L / 100 km"
        },
        {
          "label": "60 TFSI e Hybrid 462 HP",
          "fuel": "Hibrit",
          "motor": "3.0 V6 + Elektrik PHEV",
          "guc": "462 HP / 700 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "3.0 L (PHEV)"
        }
      ],
      "specs": {
        "motor": "3.0 V6 TDI",
        "guc": "286 HP / 600 Nm",
        "sanziman": "8 İleri Tiptronic",
        "tuketim": "6.9 L / 100 km"
      },
      "pros": [
        "Standart havalı süspansiyon ve Quattro dört çeker",
        "Arka aks yönlendirme ile şaşırtıcı manevra kabiliyeti",
        "Üst düzey kabin işçiliği ve sessizlik"
      ],
      "chronics": [
        "S-Serisi'ne göre ikinci el değer kaybının biraz daha hızlı olması",
        "48V Mild Hybrid sistem hassasiyeti",
        "Yüksek servis maliyetleri"
      ],
      "advice": "Long (L) şasi 50 TDI Quattro makam ve uzun yol konforunda çok dengelidir."
    },
    {
      "id": "audi-q2",
      "brand": "Audi",
      "model": "Q2",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Kompakt boyutları, yüksek işçilik kalitesi ve çevik sürüşüyle premium B-SUV.",
      "image": "assets/images/cars/audi-q2.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "30 TFSI 110/116 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TFSI Turbo",
          "guc": "110 – 116 HP",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "35 TFSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TFSI Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "6.1 L / 100 km"
        },
        {
          "label": "30 TDI 116 HP",
          "fuel": "Dizel",
          "motor": "1.6 TDI Dizel",
          "guc": "116 HP / 250 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "4.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TFSI Turbo",
        "guc": "110 – 116 HP",
        "sanziman": "7 İleri S-Tronic",
        "tuketim": "5.6 L / 100 km"
      },
      "pros": [
        "Kompakt ölçülerle çok kolay şehir içi park",
        "Sınıfına göre kaliteli iç mekan montajı",
        "35 TFSI 150 HP ile çok seri hızlanma"
      ],
      "chronics": [
        "Arka diz mesafesi ve 405 L bagajın aileler için sınırlı kalması",
        "DQ200 kuru kavrama S-Tronic trafik hassasiyeti",
        "Yüksek satış fiyatı"
      ],
      "advice": "Şehir içi kullanım için 30 TFSI veya 35 TFSI S-Tronic çok pratiktir."
    },
    {
      "id": "audi-q3",
      "brand": "Audi",
      "model": "Q3 & Q3 Sportback (F3)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Şık dış tasarım, kızaklı arka koltuk ve kaliteli kabin sunan premium C-SUV.",
      "image": "assets/images/cars/audi-q3.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "35 TFSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 TFSI Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "35 TDI 150 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Dizel",
          "guc": "150 HP / 340 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "40 TDI Quattro 193/200 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Quattro",
          "guc": "193 – 200 HP",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "6.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 TFSI Turbo",
        "guc": "150 HP / 250 Nm",
        "sanziman": "7 İleri S-Tronic",
        "tuketim": "6.8 L / 100 km"
      },
      "pros": [
        "Kızaklı arka koltuklarla 530-675 L arası esnek bagaj",
        "Yüksek kabin malzeme kalitesi",
        "Sportback coupe-SUV gövde seçeneği"
      ],
      "chronics": [
        "35 TFSI versiyonda S-Tronic bakım hassasiyeti",
        "Yüksek donanımlarda artan fiyat",
        "Şehir içi yakıt tüketimi"
      ],
      "advice": "Kabin kalitesi ve pratiklik açısından premium C-SUV sınıfında çok dengelidir."
    },
    {
      "id": "audi-q5",
      "brand": "Audi",
      "model": "Q5 & Q5 Sportback (FY)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Quattro Ultra sistemi ve sessiz kabiniyle dengeli premium D-SUV.",
      "image": "assets/images/cars/audi-q5.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "40 TDI Quattro 204 HP",
          "fuel": "Dizel",
          "motor": "2.0 TDI Mild Hybrid",
          "guc": "204 HP / 400 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "45 TFSI Quattro 265 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI Mild Hybrid",
          "guc": "265 HP / 370 Nm",
          "sanziman": "7 İleri Islak S-Tronic",
          "tuketim": "8.4 L / 100 km"
        },
        {
          "label": "50 TFSI e Hybrid 299 HP",
          "fuel": "Hibrit",
          "motor": "2.0 TFSI + Elektrik PHEV",
          "guc": "299 HP / 450 Nm",
          "sanziman": "7 İleri S-Tronic",
          "tuketim": "2.4 L (PHEV)"
        }
      ],
      "specs": {
        "motor": "2.0 TDI Mild Hybrid",
        "guc": "204 HP / 400 Nm",
        "sanziman": "7 İleri Islak S-Tronic",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "Çok sessiz ve konforlu uzun yol sürüşü",
        "Islak kavrama DL382 S-Tronic + Quattro güvenliği",
        "520 L pratik bagaj ve Sportback seçeneği"
      ],
      "chronics": [
        "AdBlue ve NOx sensörü arızaları",
        "Tasarımının rakiplerine göre sade kalması",
        "Yüksek bakım ve lastik giderleri"
      ],
      "advice": "Uzun yol yapan aileler için 40 TDI Quattro çok dengeli ve sorunsuzdur."
    },
    {
      "id": "audi-q7",
      "brand": "Audi",
      "model": "Q7 (4M)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – Güncel",
      "summary": "7 kişilik koltuk kapasitesi, havalı süspansiyon ve V6 motorlarıyla lüks büyük SUV.",
      "image": "assets/images/cars/audi-q7.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "45 TDI Quattro 231 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 TDI",
          "guc": "231 HP / 500 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "50 TDI Quattro 286 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 TDI",
          "guc": "286 HP / 600 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "8.0 L / 100 km"
        },
        {
          "label": "55 TFSI Quattro 340 HP",
          "fuel": "Hibrit",
          "motor": "3.0 V6 TFSI",
          "guc": "340 HP / 500 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "10.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 V6 TDI",
        "guc": "231 HP / 500 Nm",
        "sanziman": "8 İleri Tiptronic",
        "tuketim": "7.8 L / 100 km"
      },
      "pros": [
        "3.0 V6 motorların tüm versiyonlarda standart olması ve ZF8 Tiptronic sağlamlığı",
        "7 kişilik ferah kabin ve 740 L+ bagaj",
        "Adaptif havalı süspansiyon konforu"
      ],
      "chronics": [
        "48V Mild Hybrid alternatör (BSG) arızaları",
        "Yüksek ağırlık nedeniyle fren/lastik masrafları",
        "Büyük gövde nedeniyle şehir içi park zorluğu"
      ],
      "advice": "50 TDI Quattro 286 HP hem çekiş hem tüketim açısından en ideal Q7 versiyonudur."
    },
    {
      "id": "audi-q8",
      "brand": "Audi",
      "model": "Q8",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit",
        "Benzinli"
      ],
      "fuelType": "Dizel / Hibrit / Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Çerçevesiz kapıları ve coupe-SUV duruşuyla Audi'nin en prestijli SUV modeli.",
      "image": "assets/images/cars/audi-q8.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "50 TDI Quattro 286 HP",
          "fuel": "Dizel",
          "motor": "3.0 V6 TDI",
          "guc": "286 HP / 600 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "8.2 L / 100 km"
        },
        {
          "label": "55 TFSI Quattro 340 HP",
          "fuel": "Hibrit",
          "motor": "3.0 V6 TFSI",
          "guc": "340 HP / 500 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "10.4 L / 100 km"
        },
        {
          "label": "SQ8 507 HP",
          "fuel": "Benzinli",
          "motor": "4.0 V8 TFSI",
          "guc": "507 HP / 770 Nm",
          "sanziman": "8 İleri Tiptronic",
          "tuketim": "12.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.0 V6 TDI",
        "guc": "286 HP / 600 Nm",
        "sanziman": "8 İleri Tiptronic",
        "tuketim": "8.2 L / 100 km"
      },
      "pros": [
        "Çok dikkat çekici kaslı tasarım ve çerçevesiz kapılar",
        "605 L geniş bagaj ve arka aks yönlendirme",
        "V6 + 8 ileri Tiptronic uyumu"
      ],
      "chronics": [
        "48V BSG alternatör arızaları",
        "21-22 inç büyük jant lastik maliyetleri",
        "Yüksek MTV ve sigorta giderleri"
      ],
      "advice": "Hem görsel prestij hem uzun yol konforu için 50 TDI Quattro öne çıkar."
    },
    {
      "id": "audi-q4-etron",
      "brand": "Audi",
      "model": "Q4 e-tron & Sportback (Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "MEB platformunda geniş iç mekanı ve Audi kalitesini sunan elektrikli C-SUV.",
      "image": "assets/images/cars/audi-q4-etron.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "40 e-tron 204 HP",
          "fuel": "Elektrikli",
          "motor": "77 kWh Batarya RWD",
          "guc": "204 HP / 310 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "520 km WLTP"
        },
        {
          "label": "45 e-tron 286 HP",
          "fuel": "Elektrikli",
          "motor": "77 kWh Yeni Nesil Motor",
          "guc": "286 HP / 545 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "540 km WLTP"
        },
        {
          "label": "55 e-tron Quattro 340 HP",
          "fuel": "Elektrikli",
          "motor": "77 kWh Çift Motor AWD",
          "guc": "340 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "510 km WLTP"
        }
      ],
      "specs": {
        "motor": "77 kWh Batarya RWD",
        "guc": "204 HP / 310 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "520 km WLTP"
      },
      "pros": [
        "520 L bagaj ve düz zeminli çok ferah arka koltuklar",
        "2024+ 45 e-tron'da 286 HP güç ve 175 kW hızlı şarj",
        "Klasik fiziksel klima düğmelerinin korunması"
      ],
      "chronics": [
        "İç mekanda bazı sert plastik yüzeylerin Q3'ün gerisinde hissedilmesi",
        "Arka frenlerin kampana olması (günlük sürüşte sorun yaratmasa da eleştirilir)",
        "2024 öncesi 40 e-tron'da ortalama otoyol hızlanması"
      ],
      "advice": "2024 sonrası güncellenmiş 286 HP'lik Q4 45 e-tron menzil ve performans açısından çok daha iyidir."
    },
    {
      "id": "audi-etron-gt",
      "brand": "Audi",
      "model": "e-tron GT (Elektrikli)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2021 – Güncel",
      "summary": "Porsche Taycan ile paylaşılan 800V J1 platformunda süper spor elektrikli GT.",
      "image": "assets/images/cars/audi-etron-gt.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "e-tron GT Quattro 476/530 HP",
          "fuel": "Elektrikli",
          "motor": "93.4 kWh 800V Çift Motor",
          "guc": "476 – 530 HP",
          "sanziman": "2 İleri Otomatik",
          "tuketim": "488 km WLTP"
        },
        {
          "label": "RS e-tron GT 598/646 HP",
          "fuel": "Elektrikli",
          "motor": "93.4 kWh 800V Çift Motor",
          "guc": "598 – 646 HP / 830 Nm",
          "sanziman": "2 İleri Otomatik",
          "tuketim": "472 km WLTP"
        }
      ],
      "specs": {
        "motor": "93.4 kWh 800V Çift Motor",
        "guc": "476 – 530 HP",
        "sanziman": "2 İleri Otomatik",
        "tuketim": "488 km WLTP"
      },
      "pros": [
        "800V mimarisi sayesinde 270 kW ultra hızlı şarj (22 dk %5-80)",
        "Olağanüstü yol tutuşu ve 2.5-3.3 sn 0-100 km/s ivmelenme",
        "Konforlu havalı süspansiyon"
      ],
      "chronics": [
        "Alçak sürüş ve geniş gövde nedeniyle kasis/otopark hassasiyeti",
        "Arka koltuk ve bagaj hacminin (405 L) GT sınıfıyla sınırlı olması",
        "Yüksek lastik ve kasko maliyetleri"
      ],
      "advice": "Hızlı şarj altyapısı ve sürüş keyfi açısından piyasadaki en özel elektrikli sedanlardandır."
    },
    {
      "id": "opel-corsa",
      "brand": "Opel",
      "model": "Corsa (F)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2020 – Güncel",
      "summary": "Alman şasi sertliğini 8 ileri EAT8 otomatik ve elektrikli seçenekle sunar.",
      "image": "assets/images/cars/opel-corsa.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 75 HP",
          "fuel": "Benzinli",
          "motor": "1.2 Atmosferik Benzin",
          "guc": "75 HP / 118 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "1.2 Turbo 100/130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 Turbo Benzin",
          "guc": "100 – 130 HP",
          "sanziman": "6 Manuel / 8 EAT8",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "Corsa-e 136 HP",
          "fuel": "Elektrikli",
          "motor": "Elektrikli Motor",
          "guc": "136 HP / 260 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "15.8 kWh / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Atmosferik Benzin",
        "guc": "75 HP / 118 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "5.4 L / 100 km"
      },
      "pros": [
        "EAT8 tam otomatik şanzımanla akıcı şehir içi sürüş",
        "IntelliLux LED Matrix far opsiyonu",
        "Yüksek hızlarda oturaklı Alman şasi hissi"
      ],
      "chronics": [
        "1.2 Turbo motorda yağ içi triger kayışı aşınma hassasiyeti",
        "Arka kapı açıklığının ve arka diz mesafesinin dar olması",
        "Multimedya ekranında nadiren CarPlay kopması"
      ],
      "advice": "1.2 Turbo alırken yağ değişimlerinin 10.000 km'de bir onaylı yağla yapıldığından emin olun."
    },
    {
      "id": "opel-astra",
      "brand": "Opel",
      "model": "Astra (L)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2022 – Güncel",
      "summary": "Keskin 'Vizor' ön tasarım ve AGR onaylı ergonomik koltuklarla modern C-Hatchback.",
      "image": "assets/images/cars/opel-astra.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 Turbo 130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 Turbo Benzin",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "1.5 Dizel 130 HP",
          "fuel": "Dizel",
          "motor": "1.5 Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo Benzin",
        "guc": "130 HP / 230 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "5.9 L / 100 km"
      },
      "pros": [
        "AGR onaylı çok rahat ön koltuklar",
        "EAT8 şanzıman ve Pure Panel dijital kokpit",
        "422 L kullanışlı bagaj ve iyi yol tutuş"
      ],
      "chronics": [
        "1.2 Turbo triger kayışı bakım hassasiyeti",
        "1.5 Dizel eksantrik zinciri (erken seriler)",
        "Arka süspansiyonun bozuk zeminde sert kalması"
      ],
      "advice": "Tasarımı ve AGR koltukları çok başarılıdır; motor bakım geçmişini kontrol ederek alın."
    },
    {
      "id": "opel-mokka",
      "brand": "Opel",
      "model": "Mokka (B)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "Dikkat çekici Opel Vizor tasarımı ve kompakt şehir içi B-SUV boyutları.",
      "image": "assets/images/cars/opel-mokka.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 Turbo 130 HP",
          "fuel": "Benzinli",
          "motor": "1.2 Turbo Benzin",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "Mokka-e 136 HP",
          "fuel": "Elektrikli",
          "motor": "Elektrikli Motor",
          "guc": "136 HP / 260 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "16.2 kWh / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo Benzin",
        "guc": "130 HP / 230 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "Sportif ve modern dış tasarım",
        "8 ileri EAT8 tam otomatik şanzıman",
        "Şehir içinde kolay manevra"
      ],
      "chronics": [
        "350 L bagaj ve dar arka koltuk alanı",
        "1.2 Turbo yağ içi triger kayışı hassasiyeti",
        "Sert süspansiyon"
      ],
      "advice": "Arka koltuğu sık kullanmayacak sürücüler için şık ve pratik bir şehir B-SUV'udur."
    },
    {
      "id": "honda-jazz",
      "brand": "Honda",
      "model": "Jazz / e:HEV (Crosstar)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2020 – Güncel",
      "summary": "Sihirli arka koltukları (Magic Seats) ve düşük tüketimli e:HEV hibrit sistemiyle çok pratik B-MPV/Hatchback.",
      "image": "assets/images/cars/honda-jazz.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.3 i-VTEC 102 HP",
          "fuel": "Benzinli",
          "motor": "1.3 Atmosferik Benzin",
          "guc": "102 HP / 123 Nm",
          "sanziman": "6 Manuel / CVT",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.5 e:HEV Hybrid 109/122 HP",
          "fuel": "Hibrit",
          "motor": "1.5 i-MMD Full Hybrid",
          "guc": "109 – 122 HP / 253 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "4.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 Atmosferik Benzin",
        "guc": "102 HP / 123 Nm",
        "sanziman": "6 Manuel / CVT",
        "tuketim": "5.5 L / 100 km"
      },
      "pros": [
        "Yukarı katlanabilen Magic Seats arka koltuklarla sınıf üstü pratiklik",
        "Şehir içinde 4.0-4.5 L gerçekçi hibrit tüketim",
        "Çok geniş ön cam görüş açısı ve yüksek Honda sorunsuzluğu"
      ],
      "chronics": [
        "304 L bagajın kağıt üzerinde ortalama kalması",
        "Tam gazda e-CVT motor sesi",
        "Fiyatının B sınıfı rakiplerine göre yüksek olması"
      ],
      "advice": "Şehir içi pratiklik, görüş açısı ve uzun ömür arayanlar için 1.5 e:HEV Executive/Crosstar mükemmeldir."
    },
    {
      "id": "honda-city",
      "brand": "Honda",
      "model": "City",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2021 – Güncel",
      "summary": "519 L geniş bagajı, sorunsuz atmosferik motoru ve CVT şanzımanıyla ekonomik B-Sedan.",
      "image": "assets/images/cars/honda-city.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.5 i-VTEC 121 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Atmosferik Benzin",
          "guc": "121 HP / 145 Nm",
          "sanziman": "CVT Otomatik",
          "tuketim": "6.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Atmosferik Benzin",
        "guc": "121 HP / 145 Nm",
        "sanziman": "CVT Otomatik",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "519 L sınıfının en büyüklerinden biri olan bagaj hacmi",
        "Turbosuz 1.5 i-VTEC motorun düşük bakım ve yüksek dayanıklılığı",
        "Geniş arka diz mesafesi"
      ],
      "chronics": [
        "Yüksek hızlarda yol ve rüzgar sesi yalıtımı",
        "Kabin içinde sert plastik malzemeler",
        "Sadece tek motor/şanzıman seçeneğiyle sunulması"
      ],
      "advice": "Bütçe dostu, masrafsız ve geniş bagajlı otomatik sedan arayanlar için çok sağlamdır."
    },
    {
      "id": "honda-civic",
      "brand": "Honda",
      "model": "Civic (FC5 / FE1 / Type R)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2017 – Güncel",
      "summary": "182 HP gücü, e:HEV hibrit, fabrika LPG ve efsanevi Type R seçenekleriyle performanslı C-Sedan.",
      "image": "assets/images/cars/honda-civic.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.6 i-VTEC Eco 125 HP",
          "fuel": "Benzinli",
          "motor": "1.6 Atmosferik + Fabrika LPG",
          "guc": "125 HP / 152 Nm",
          "sanziman": "CVT Otomatik",
          "tuketim": "6.7 L (LPG ~8.5 L)"
        },
        {
          "label": "1.5 VTEC Turbo 182 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Turbo Benzin (FE1/FC5)",
          "guc": "182 HP / 240 Nm",
          "sanziman": "CVT Otomatik",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "2.0 e:HEV Hybrid 184 HP",
          "fuel": "Hibrit",
          "motor": "2.0 i-MMD Full Hybrid",
          "guc": "184 HP / 315 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "4.7 L / 100 km"
        },
        {
          "label": "Type R 320/329 HP",
          "fuel": "Benzinli",
          "motor": "2.0 VTEC Turbo (FL5/FK8)",
          "guc": "320 – 329 HP / 420 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "8.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 Atmosferik + Fabrika LPG",
        "guc": "125 HP / 152 Nm",
        "sanziman": "CVT Otomatik",
        "tuketim": "6.7 L (LPG ~8.5 L)"
      },
      "pros": [
        "1.5 VTEC Turbo 182 HP ile sınıfının en seri sedanlarından",
        "Çok geniş arka yaşam alanı ve yüksek mekanik güvenilirlik",
        "Yüksek ikinci el değer koruma"
      ],
      "chronics": [
        "FC5 kasada yüksek hızlarda yol ve lastik sesi yalıtımının zayıf olması",
        "Fabrikasyon LPG olmayan 1.5 Turbo'da şehir içi yüksek tüketim",
        "FC5 direksiyon kutusu tıkırtısı (erken seriler)"
      ],
      "advice": "Ses yalıtımı ve iç mekan kalitesi için FE1 (2022+) yeni kasa FC5'e göre çok daha iyidir."
    },
    {
      "id": "honda-accord",
      "brand": "Honda",
      "model": "Accord (10. / 11. Nesil)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2020 – Güncel",
      "summary": "Geniş kabini, 570 L bagajı ve sessiz sürüşüyle Honda'nın D segmenti amiral sedanı.",
      "image": "assets/images/cars/honda-accord.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "1.5 VTEC Turbo 190 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Turbo Benzin",
          "guc": "190 HP / 260 Nm",
          "sanziman": "CVT Otomatik",
          "tuketim": "7.3 L / 100 km"
        },
        {
          "label": "2.0 e:HEV Hybrid 204 HP",
          "fuel": "Hibrit",
          "motor": "2.0 i-MMD Full Hybrid",
          "guc": "204 HP / 335 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "5.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Turbo Benzin",
        "guc": "190 HP / 260 Nm",
        "sanziman": "CVT Otomatik",
        "tuketim": "7.3 L / 100 km"
      },
      "pros": [
        "570 L büyük bagaj ve makam aracı seviyesinde arka diz mesafesi",
        "190 HP motorla zahmetsiz uzun yol performansı",
        "Zengin standart güvenlik donanımları"
      ],
      "chronics": [
        "İkinci el bulunurluğunun Passat/Superb kadar yaygın olmaması",
        "Büyük gövde nedeniyle şehir içi park hassasiyeti",
        "CVT şanzımanın sportif sürüşte yüksek devirde kalması"
      ],
      "advice": "Sorunsuz, geniş ve güçlü bir D segmenti sedan arayanlar için çok başarılıdır."
    },
    {
      "id": "honda-hrv",
      "brand": "Honda",
      "model": "HR-V (e:HEV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – Güncel",
      "summary": "Magic Seats arka koltukları ve e:HEV hibrit teknolojisiyle şehir içi B/C-SUV.",
      "image": "assets/images/cars/honda-hrv.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 i-VTEC 130 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Atmosferik Benzin",
          "guc": "130 HP / 155 Nm",
          "sanziman": "6 Manuel / CVT",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "1.5 e:HEV Hybrid 131 HP",
          "fuel": "Hibrit",
          "motor": "1.5 i-MMD Full Hybrid",
          "guc": "131 HP / 253 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "5.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 Atmosferik Benzin",
        "guc": "130 HP / 155 Nm",
        "sanziman": "6 Manuel / CVT",
        "tuketim": "6.5 L / 100 km"
      },
      "pros": [
        "Magic Seats arka koltuklar ve düz zeminli çok geniş arka diz mesafesi",
        "Şehir içi hibrit kullanımda sessiz ve düşük tüketim",
        "Sade, kaliteli ve fiziksel düğmeli kokpit"
      ],
      "chronics": [
        "335 L bagaj hacminin (yeni kasada) sınıfının biraz gerisinde kalması",
        "Tam gazda e-CVT motor sesinin yükselmesi",
        "131 HP ile otoyol sollamalarının sakin kalması"
      ],
      "advice": "Şehir içi odaklı, arka koltuk genişliği yüksek ve sorunsuz bir hibrit SUV'dur."
    },
    {
      "id": "honda-zrv",
      "brand": "Honda",
      "model": "ZR-V (e:HEV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "Civic e:HEV altyapısı üzerine kurulu, sportif sürüşlü modern C-SUV.",
      "image": "assets/images/cars/honda-zrv.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "2.0 e:HEV Hybrid 184 HP",
          "fuel": "Hibrit",
          "motor": "2.0 i-MMD Full Hybrid",
          "guc": "184 HP / 315 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "5.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 i-MMD Full Hybrid",
        "guc": "184 HP / 315 Nm",
        "sanziman": "e-CVT Otomatik",
        "tuketim": "5.8 L / 100 km"
      },
      "pros": [
        "184 HP güç ve 315 Nm torkla çok seri ve sessiz hibrit sürüş",
        "SUV formunda Civic'e yakın keskin yol tutuşu",
        "Yüksek iç mekan kalitesi ve Bose ses sistemi (üst pakette)"
      ],
      "chronics": [
        "380 L bagaj hacminin C-SUV rakiplerinin (Tucson/3008) gerisinde kalması",
        "2.0 L motor hacmi nedeniyle yüksek ÖTV/MTV vergisi",
        "Yüksek satış fiyatı"
      ],
      "advice": "Vergi dezavantajı dışında sürüş keyfi ve malzeme kalitesi en yüksek hibrit C-SUV'lardandır."
    },
    {
      "id": "honda-crv",
      "brand": "Honda",
      "model": "CR-V (RW / RS)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2019 – Güncel",
      "summary": "Geniş aile kabini, yüksek sorunsuzluk, e:HEV ve Plug-in Hybrid (e:PHEV) seçenekleriyle D-SUV.",
      "image": "assets/images/cars/honda-crv.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 VTEC Turbo 193 HP",
          "fuel": "Benzinli",
          "motor": "1.5 Turbo AWD",
          "guc": "193 HP / 243 Nm",
          "sanziman": "CVT Otomatik",
          "tuketim": "8.4 L / 100 km"
        },
        {
          "label": "2.0 e:HEV Hybrid 184 HP",
          "fuel": "Hibrit",
          "motor": "2.0L i-MMD Hibrit",
          "guc": "184 HP / 315 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "2.0 e:PHEV 184 HP",
          "fuel": "Hibrit",
          "motor": "2.0 Plug-in Hybrid",
          "guc": "184 HP / 335 Nm",
          "sanziman": "e-CVT Otomatik",
          "tuketim": "1.0 L (82 km EV)"
        }
      ],
      "specs": {
        "motor": "1.5 Turbo AWD",
        "guc": "193 HP / 243 Nm",
        "sanziman": "CVT Otomatik",
        "tuketim": "8.4 L / 100 km"
      },
      "pros": [
        "Çok geniş iç hacim, 587 L+ bagaj ve düz arka zemin",
        "e:HEV ve e:PHEV hibrit sistemlerin pürüzsüz ve ekonomik sürüşü",
        "Yüksek mekanik dayanıklılık"
      ],
      "chronics": [
        "1.5 Turbo AWD versiyonda şehir içi 10 L+ yakıt tüketimi",
        "2.0 L hibritlerde yüksek MTV vergisi",
        "Yüksek satış fiyatı"
      ],
      "advice": "Şehir içi ve uzun yol karışık kullanımda 2.0 e:HEV Hybrid çok dengelidir."
    },
    {
      "id": "honda-eny1",
      "brand": "Honda",
      "model": "e:Ny1 (%100 Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "HR-V boyutlarında 412 km menzilli Honda'nın tam elektrikli kompakt SUV modeli.",
      "image": "assets/images/cars/honda-eny1.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "68.8 kWh 204 HP",
          "fuel": "Elektrikli",
          "motor": "68.8 kWh Batarya FWD",
          "guc": "204 HP / 310 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "412 km WLTP"
        }
      ],
      "specs": {
        "motor": "68.8 kWh Batarya FWD",
        "guc": "204 HP / 310 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "412 km WLTP"
      },
      "pros": [
        "15.1 inç büyük dikey multimedya ekranı ve ferah kabin",
        "204 HP güç ve 412 km WLTP menzil",
        "Konforlu süspansiyon"
      ],
      "chronics": [
        "78 kW DC hızlı şarj hızının rakiplerinin (130-180 kW) gerisinde kalması",
        "361 L sınırlı bagaj hacmi",
        "Yüksek satış fiyatı"
      ],
      "advice": "Evden AC şarjla günlük şehir içi kullanacak Honda severler için konforlu bir elektriklidir."
    },
    {
      "id": "honda-e",
      "brand": "Honda",
      "model": "Honda e (%100 Elektrikli)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2020 – 2024",
      "summary": "Kamera yan aynaları ve retro-fütüristik tasarımıyla ikonik şehir içi elektrikli.",
      "image": "assets/images/cars/honda-e.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "Advance 136/154 HP",
          "fuel": "Elektrikli",
          "motor": "35.5 kWh Batarya RWD",
          "guc": "136 – 154 HP / 315 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "222 km WLTP"
        }
      ],
      "specs": {
        "motor": "35.5 kWh Batarya RWD",
        "guc": "136 – 154 HP / 315 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "222 km WLTP"
      },
      "pros": [
        "Arkadan itişli çok dar dönüş çapı (4.3 m) ve benzersiz retro tasarım",
        "Boydan boya 5 ekranlı fütüristik kokpit",
        "Kamera tabanlı dijital yan aynalar"
      ],
      "chronics": [
        "35.5 kWh batarya ile 222 km WLTP kısa menzil",
        "171 L çok küçük bagaj hacmi",
        "Sadece şehir içi kullanıma uygun olması"
      ],
      "advice": "Koleksiyonluk tasarıma sahip tam bir şehir içi ikinci araçtır."
    },
    {
      "id": "dacia-sandero",
      "brand": "Dacia",
      "model": "Sandero Stepway",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2021 – Güncel",
      "summary": "Uygun bütçeyle yerden yüksek, ekonomik ve pratik B-Crossover.",
      "image": "assets/images/cars/dacia-sandero.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 TCe 90 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Turbo",
          "guc": "90 HP / 142 Nm",
          "sanziman": "X-Tronic CVT",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.0 Eco-G 100 HP (LPG)",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo + Fabrika LPG",
          "guc": "100 HP / 170 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TCe Turbo",
        "guc": "90 HP / 142 Nm",
        "sanziman": "X-Tronic CVT",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "En ulaşılabilir sıfır/ikinci el yerden yüksek otomobil",
        "Fabrika çıkışlı Eco-G LPG ile çok düşük yakıt maliyeti",
        "Yüksek alt açıklık sayesinde bozuk yol dayanıklılığı"
      ],
      "chronics": [
        "Kabin içi sert plastik malzemeler ve rüzgar sesi",
        "Euro NCAP aktif güvenlik puanının düşük kalması",
        "X-Tronic'in otoyol sollamalarında sakin kalması"
      ],
      "advice": "Ekonomi ve bütçe odaklı kullanımda 1.0 Eco-G veya 1.0 TCe CVT çok mantıklıdır."
    },
    {
      "id": "dacia-duster",
      "brand": "Dacia",
      "model": "Duster",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "Gerçek 4x4 arazi kabiliyeti, yüksek alt açıklık ve uygun bakım maliyeti.",
      "image": "assets/images/cars/dacia-duster.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 Eco-G 100 HP (LPG)",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo + LPG",
          "guc": "100 HP / 170 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.5 L"
        },
        {
          "label": "1.3 TCe 150 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Turbo",
          "guc": "150 HP / 250 Nm",
          "sanziman": "6 İleri EDC Otomatik",
          "tuketim": "6.6 L / 100 km"
        },
        {
          "label": "1.5 Blue dCi 115 HP",
          "fuel": "Dizel",
          "motor": "1.5 Blue dCi 4x4",
          "guc": "115 HP / 260 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 Turbo + LPG",
        "guc": "100 HP / 170 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "6.5 L"
      },
      "pros": [
        "4x4 versiyonlarda sınıfının en gerçekçi arazi kabiliyeti",
        "Uygun yedek parça ve bozuk yol dayanıklılığı",
        "1.3 TCe EDC'de güçlü asfalt performansı"
      ],
      "chronics": [
        "Kabin içi sert plastik ve yüksek hızda rüzgar sesi",
        "Blue dCi AdBlue enjektör/sensör uyarıları",
        "2024 öncesi güvenlik donanımlarının sınırlı olması"
      ],
      "advice": "Arazi ve kış için 1.5 Blue dCi 4x4; asfalt ve otomatik konforu için 1.3 TCe EDC seçin."
    },
    {
      "id": "dacia-sandero-hb",
      "brand": "Dacia",
      "model": "Sandero (III)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2021 – Güncel",
      "summary": "CMF-B platformuyla yenilenen, şehir içi ekonomisi ve geniş iç hacmiyle öne çıkan B-Hatchback.",
      "image": "assets/images/cars/dacia-sandero-hatchback.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 SCe 65 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Atmosferik 3 Silindir",
          "guc": "65 HP / 95 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.0 TCe 90 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Turbo",
          "guc": "90 HP / 160 Nm",
          "sanziman": "5 İleri Manuel / X-Tronic CVT",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "1.0 ECO-G 100 HP (LPG)",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo + Fabrika LPG",
          "guc": "100 HP / 170 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TCe Turbo",
        "guc": "90 HP / 160 Nm",
        "sanziman": "5 İleri Manuel / X-Tronic CVT",
        "tuketim": "5.4 L / 100 km"
      },
      "pros": [
        "Sınıfına göre çok geniş arka diz mesafesi ve 328 L bagaj",
        "Fabrika çıkışlı ECO-G LPG ile düşük yakıt gideri",
        "Basit ve ekonomik bakım maliyetleri"
      ],
      "chronics": [
        "1.0 SCe 65 HP versiyonunun yokuş ve uzun yolda yetersiz kalması",
        "Kabin içi sert plastik trimler ve yol sesi",
        "Temel donanımlarda arka camların manuel olması"
      ],
      "advice": "Şehir dışı da kullanacaksanız atmosferik 65 HP yerine 1.0 TCe 90 HP veya ECO-G 100 HP seçin."
    },
    {
      "id": "dacia-duster-3",
      "brand": "Dacia",
      "model": "Yeni Duster (3. Nesil)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2024 – Güncel",
      "summary": "Tamamen yeni CMF-B platformu, hibrit motorlar ve modern tasarımıyla 3. nesil Duster.",
      "image": "assets/images/cars/dacia-duster-3.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 ECO-G 100 HP (LPG)",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo + Fabrika LPG",
          "guc": "100 HP / 170 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.2 TCe 130 HP Mild Hybrid 4x4",
          "fuel": "Hibrit",
          "motor": "1.2 TCe 48V Mild Hybrid",
          "guc": "130 HP / 230 Nm",
          "sanziman": "6 İleri Manuel (4x4)",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.6 Hybrid 140 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Atmosferik + Çift Elektrik Motoru",
          "guc": "140 HP / 205 Nm",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "5.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 TCe 48V Mild Hybrid",
        "guc": "130 HP / 230 Nm",
        "sanziman": "6 İleri Manuel (4x4)",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "217 mm yerden yükseklik (4x4) ile gerçek arazi kabiliyeti",
        "1.6 Hybrid 140 HP ile şehir içinde %80'e varan elektrikli sürüş",
        "Önceki nesle göre çok daha modern kokpit ve YouClip pratikliği"
      ],
      "chronics": [
        "Multi-Mode hibrit şanzımanın yüksek devirde vites geçiş gecikmesi",
        "Dizel seçeneğinin artık sunulmaması",
        "İç mekanda hala ağırlıklı sert plastik kullanımı"
      ],
      "advice": "Otomatik ve şehir içi ekonomi için 1.6 Hybrid 140 HP; arazi ve kış için 1.2 TCe 130 HP 4x4 idealdir."
    },
    {
      "id": "dacia-bigster",
      "brand": "Dacia",
      "model": "Bigster",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2025 – Güncel",
      "summary": "Dacia'nın 4.57 metrelik en büyük C-SUV modeli; 667 L bagaj ve yeni 1.8 Hybrid 155 HP.",
      "image": "assets/images/cars/dacia-bigster.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 TCe 140 HP Mild Hybrid",
          "fuel": "Hibrit",
          "motor": "1.2 TCe 48V Mild Hybrid",
          "guc": "140 HP / 230 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.2 ECO-G 140 HP (LPG)",
          "fuel": "Benzinli",
          "motor": "1.2 Turbo Mild Hybrid + LPG",
          "guc": "140 HP / 230 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.1 L / 100 km"
        },
        {
          "label": "1.8 Hybrid 155 HP",
          "fuel": "Hibrit",
          "motor": "1.8 Atkinson + Çift Elektrik Motoru",
          "guc": "155 HP / 205 Nm",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.8 Atkinson + Çift Elektrik Motoru",
        "guc": "155 HP / 205 Nm",
        "sanziman": "Multi-Mode Otomatik",
        "tuketim": "4.7 L / 100 km"
      },
      "pros": [
        "667 litrelik devasa bagaj hacmi ve geniş arka yaşam alanı",
        "Yeni 1.8 Hybrid 155 HP ile yüksek verimlilik",
        "Panoramik açılır cam tavan, elektrikli bagaj ve çift bölgeli klima gibi yeni donanımlar"
      ],
      "chronics": [
        "Hibrit dışındaki versiyonlarda otomatik şanzıman seçeneğinin sınırlı olması",
        "Büyük gövdeye rağmen kabin yalıtımının orta düzeyde kalması",
        "4x4 versiyonun yalnızca manuel şanzımanla sunulması"
      ],
      "advice": "Geniş aileler için C-SUV fiyat/performans lideridir; otomatik isteyenler 1.8 Hybrid 155 HP'yi tercih etmelidir."
    },
    {
      "id": "dacia-jogger",
      "brand": "Dacia",
      "model": "Jogger (5 / 7 Kişilik)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "7 kişiye kadar oturma kapasitesi, 200 mm yerden yüksekliği ve hibrit seçeneğiyle çok yönlü aile aracı.",
      "image": "assets/images/cars/dacia-jogger.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 TCe 110 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Direkt Enjeksiyon Turbo",
          "guc": "110 HP / 200 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "1.0 ECO-G 100 HP (LPG)",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo + Fabrika LPG",
          "guc": "100 HP / 170 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.6 Hybrid 140 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Atmosferik + Çift Elektrik Motoru",
          "guc": "140 HP / 205 Nm",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "4.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TCe Direkt Enjeksiyon Turbo",
        "guc": "110 HP / 200 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "5.7 L / 100 km"
      },
      "pros": [
        "5 koltuklu düzende 708 L'ye varan muazzam bagaj",
        "Gerçek yetişkinlerin sığabildiği 3. sıra koltuklar",
        "ECO-G LPG ile 1000+ km karma menzil"
      ],
      "chronics": [
        "Euro NCAP çarpışma testinden 1 yıldız almış olması",
        "Tam yüklü 7 kişiyle 1.0 motorun yokuşlarda zorlanması",
        "Arka camlarda sadece kelebek açılım olması"
      ],
      "advice": "Kalabalık aileler için en ekonomik 7 kişilik çözümdür; otomatik gerekiyorsa 1.6 Hybrid 140 HP seçin."
    },
    {
      "id": "dacia-spring",
      "brand": "Dacia",
      "model": "Spring Electric",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli",
      "years": "2021 – Güncel",
      "summary": "Avrupa'nın ve Türkiye'nin en ulaşılabilir şehir içi elektrikli otomobili; hafif gövde, ultra düşük tüketim.",
      "image": "assets/images/cars/dacia-spring.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Electric 45 HP (26.8 kWh)",
          "fuel": "Elektrikli",
          "motor": "Sabit Mıknatıslı Senkron Elektrik Motoru",
          "guc": "45 HP / 125 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "13.9 kWh / 100 km (~225 km)"
        },
        {
          "label": "Electric 65 HP Extreme (26.8 kWh)",
          "fuel": "Elektrikli",
          "motor": "Sabit Mıknatıslı Senkron Elektrik Motoru",
          "guc": "65 HP / 113 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "14.1 kWh / 100 km (~220 km)"
        }
      ],
      "specs": {
        "motor": "Sabit Mıknatıslı Senkron Elektrik Motoru",
        "guc": "65 HP / 113 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "14.1 kWh / 100 km (~220 km)"
      },
      "pros": [
        "975 kg hafiflik sayesinde çok düşük elektrik tüketimi",
        "308 L bagaj hacmi ve kompakt park kolaylığı",
        "2024 makyajıyla V2L (araçtan elektrik çıkışı) ve modern kokpit"
      ],
      "chronics": [
        "45 HP versiyonun 0-100 km/s süresinin 19.1 sn olması",
        "DC hızlı şarjın 30 kW ile sınırlı kalması",
        "Uzun yol ve otoyol hızları (125 km/s limit) için uygun olmaması"
      ],
      "advice": "Tam bir şehir içi ikinci araç veya evden şarjlı günlük işe gidiş-geliş otomobilidir; 65 HP tercih edilmelidir."
    },
    {
      "id": "dacia-logan",
      "brand": "Dacia",
      "model": "Logan",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2013 – Güncel",
      "summary": "528 litreye ulaşan dev bagajı, sağlam süspansiyonu ve düşük bakım giderleriyle ekonomik aile sedanı.",
      "image": "assets/images/cars/dacia-logan.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.0 SCe 65 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Atmosferik 3 Silindir",
          "guc": "65 HP / 95 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "1.0 TCe 90 / ECO-G 100 HP",
          "fuel": "Benzinli",
          "motor": "1.0 TCe Turbo / Fabrika LPG",
          "guc": "100 HP / 170 Nm",
          "sanziman": "6 İleri Manuel / X-Tronic CVT",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.5 dCi 95 HP",
          "fuel": "Dizel",
          "motor": "1.5 dCi Turbo Dizel",
          "guc": "95 HP / 220 Nm",
          "sanziman": "5 İleri Manuel / Easy-R",
          "tuketim": "4.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 TCe Turbo / Fabrika LPG",
        "guc": "100 HP / 170 Nm",
        "sanziman": "6 İleri Manuel / X-Tronic CVT",
        "tuketim": "5.3 L / 100 km"
      },
      "pros": [
        "528 L devasa sedan bagaj hacmi",
        "1.5 dCi ve 1.0 ECO-G motorlarda çok düşük yakıt tüketimi",
        "Ucuz yedek parça ve yüksek yerden açıklık"
      ],
      "chronics": [
        "Easy-R yarı otomatik şanzımanın sarsıntılı geçişleri",
        "Ses yalıtımının ve koltuk yan desteğinin zayıf olması",
        "Yüksek hızda rüzgar sesi"
      ],
      "advice": "İkinci elde 1.5 dCi manuel veya yeni nesilde 1.0 ECO-G LPG en mantıklı seçeneklerdir."
    },
    {
      "id": "dacia-dokker",
      "brand": "Dacia",
      "model": "Dokker (Combi / Stepway)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2012 – 2021",
      "summary": "Çift sürgülü kapılı, 800 litre bagaj hacimli dayanıklı aile ve ticari MPV.",
      "image": "assets/images/cars/dacia-dokker.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 Blue dCi 95 HP",
          "fuel": "Dizel",
          "motor": "1.5 dCi Turbo Dizel",
          "guc": "95 HP / 220 Nm",
          "sanziman": "5 / 6 İleri Manuel",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "1.3 TCe 130 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Turbo",
          "guc": "130 HP / 240 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 dCi Turbo Dizel",
        "guc": "95 HP / 220 Nm",
        "sanziman": "5 / 6 İleri Manuel",
        "tuketim": "4.5 L / 100 km"
      },
      "pros": [
        "800 litre (koltuklar katlanınca 3000 L) dev yükleme alanı",
        "1.5 dCi motorun ömürlük sağlamlığı ve düşük yakıtı",
        "Hem iş hem aile kullanımına uygun yüksek tavan"
      ],
      "chronics": [
        "Ticari kökenli süspansiyon nedeniyle arka koltukta sertlik",
        "Yüksek hızda rüzgar ve motor sesi",
        "Kelebek arka yan camlar"
      ],
      "advice": "Geniş bagaj ve uygun maliyetli dizel arayanlar için 1.5 dCi 90/95 HP en sorunsuz seçenektir."
    },
    {
      "id": "dacia-lodgy",
      "brand": "Dacia",
      "model": "Lodgy (7 Kişilik MPV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2012 – 2022",
      "summary": "Gerçek 7 kişilik aile MPV'si; düşük yakıtlı 1.5 dCi motoru ve geniş iç hacmiyle tanınır.",
      "image": "assets/images/cars/dacia-lodgy.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 dCi / Blue dCi 115 HP",
          "fuel": "Dizel",
          "motor": "1.5 dCi Turbo Dizel",
          "guc": "115 HP / 260 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.4 L / 100 km"
        },
        {
          "label": "1.3 TCe 130 HP",
          "fuel": "Benzinli",
          "motor": "1.3 TCe Turbo",
          "guc": "130 HP / 240 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 dCi Turbo Dizel",
        "guc": "115 HP / 260 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "4.4 L / 100 km"
      },
      "pros": [
        "5 koltuklu kullanımda 827 L, 7 koltukta bile kullanışlı bagaj",
        "1.5 dCi 110/115 HP ile tam yüklü halde bile ekonomik sürüş",
        "Stepway versiyonunda daha şık dış görünüm"
      ],
      "chronics": [
        "Euro NCAP puanının düşük olması",
        "Otomatik şanzıman seçeneğinin bulunmaması",
        "Yüksek rüzgar sesi ve basit kabin plastiği"
      ],
      "advice": "7 kişilik dizel aile aracı arayanlar için 1.5 dCi 110 veya 115 HP Stepway versiyonları en idealidir."
    },
    {
      "id": "kia-sportage",
      "brand": "Kia",
      "model": "Sportage (NQ5)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "Kavisli çift ekranı, zengin donanımı ve güçlü hibrit seçenekleriyle modern C-SUV.",
      "image": "assets/images/cars/kia-sportage.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.6 T-GDI 150/160 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Turbo 48V mHEV",
          "guc": "150 – 160 HP",
          "sanziman": "7 İleri DCT",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "1.6 CRDi 136 HP",
          "fuel": "Dizel",
          "motor": "1.6 CRDi 48V mHEV",
          "guc": "136 HP / 320 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.6 T-GDI HEV 230 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Turbo Full Hybrid",
          "guc": "230 HP",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "5.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 Turbo 48V mHEV",
        "guc": "150 – 160 HP",
        "sanziman": "7 İleri DCT",
        "tuketim": "6.8 L / 100 km"
      },
      "pros": [
        "Çok şık kavisli dijital ekran ve zengin donanım",
        "587 L geniş bagaj ve ferah arka koltuklar",
        "HEV versiyonda tam otomatik şanzıman avantajı"
      ],
      "chronics": [
        "7 ileri kuru kavrama DCT dur-kalk trafikte ısınma",
        "1.6 CRDi kısa mesafe kullanımda DPF dolması",
        "Parlak siyah konsol yüzeyinde çizilme"
      ],
      "advice": "Tucson ile aynı platformu paylaşır; tasarım ve hibrit donanım açısından çok güçlüdür."
    },
    {
      "id": "volvo-xc60",
      "brand": "Volvo",
      "model": "XC60 (SPA)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "İskandinav güvenliği, konforlu koltukları ve şık minimalist kabiniyle premium D-SUV.",
      "image": "assets/images/cars/volvo-xc60.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "B4 / D4 190/197 HP",
          "fuel": "Dizel",
          "motor": "2.0 Dizel Mild Hybrid AWD",
          "guc": "190 – 197 HP / 420 Nm",
          "sanziman": "8 İleri Geartronic Tam Oto.",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "B5 / T5 250 HP",
          "fuel": "Hibrit",
          "motor": "2.0 Benzin Mild Hybrid AWD",
          "guc": "250 HP / 350 Nm",
          "sanziman": "8 İleri Geartronic Tam Oto.",
          "tuketim": "8.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 Dizel Mild Hybrid AWD",
        "guc": "190 – 197 HP / 420 Nm",
        "sanziman": "8 İleri Geartronic Tam Oto.",
        "tuketim": "6.2 L / 100 km"
      },
      "pros": [
        "Sınıfının en yüksek güvenlik standartları ve ergonomik koltukları",
        "Sade, huzurlu İskandinav iç mekan tasarımı",
        "8 ileri Aisin Geartronic tam otomatik şanzıman sağlamlığı"
      ],
      "chronics": [
        "Tüm klima ayarlarının dokunmatik ekrana bağlı olması",
        "Yüksek yetkili servis bakım maliyetleri",
        "2018-2020 modellerde Sensus ekranının yavaş açılması"
      ],
      "advice": "Güvenlik ve uzun yol konforu önceliğinizse B4/D4 veya B5 AWD mükemmel bir seçimdir."
    },
    {
      "id": "nissan-micra",
      "brand": "Nissan",
      "model": "Micra (K14)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2017 – 2023",
      "summary": "Keskin tasarımı, Bose koltuk hoparlörleri ve ekonomik motorlarıyla B-Hatchback.",
      "image": "assets/images/cars/nissan-micra.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "0.9 / 1.0 IG-T 90–100 HP",
          "fuel": "Benzinli",
          "motor": "0.9 / 1.0 Turbo Benzin",
          "guc": "90 – 100 HP",
          "sanziman": "5 Manuel / X-Tronic CVT",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.5 dCi 90 HP",
          "fuel": "Dizel",
          "motor": "1.5 dCi Dizel",
          "guc": "90 HP / 220 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "4.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "0.9 / 1.0 Turbo Benzin",
        "guc": "90 – 100 HP",
        "sanziman": "5 Manuel / X-Tronic CVT",
        "tuketim": "5.6 L / 100 km"
      },
      "pros": [
        "Clio/Corsa rakiplerine göre şık iç mekan ve iyi ses yalıtımı",
        "1.0 IG-T X-Tronic ile rahat şehir içi sürüş",
        "Bose Personal ses sistemi opsiyonu"
      ],
      "chronics": [
        "Arka kapı camlarının manuel olması (bazı paketlerde) ve dar arka diz mesafesi",
        "300 L ortalama bagaj hacmi",
        "İkinci elde Clio kadar yaygın olmaması"
      ],
      "advice": "Şehir içi otomatik arayanlar için 1.0 IG-T X-Tronic çok pratik ve şıktır."
    },
    {
      "id": "nissan-note",
      "brand": "Nissan",
      "model": "Note (e-POWER)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2014 – Güncel",
      "summary": "Yüksek tavanlı ferah kabini ve e-POWER hibrit seçeneğiyle pratik şehir içi MPV.",
      "image": "assets/images/cars/nissan-note.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.2 Benzinli 80/98 HP",
          "fuel": "Benzinli",
          "motor": "1.2 Atmosferik / DIG-S",
          "guc": "80 – 98 HP",
          "sanziman": "5 Manuel / CVT",
          "tuketim": "5.5 L / 100 km"
        },
        {
          "label": "1.2 e-POWER 109/116 HP",
          "fuel": "Hibrit",
          "motor": "1.2 Jeneratör + Elektrik Çekiş",
          "guc": "109 – 116 HP / 254 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "4.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Atmosferik / DIG-S",
        "guc": "80 – 98 HP",
        "sanziman": "5 Manuel / CVT",
        "tuketim": "5.5 L / 100 km"
      },
      "pros": [
        "Sınıfına göre çok geniş arka diz mesafesi ve 90 derece açılan arka kapılar",
        "e-POWER ile elektrikli sürüş tepkisi ve düşük şehir içi tüketim",
        "Kompakt dış boyutlarla kolay park"
      ],
      "chronics": [
        "Kabin içinde sert plastik malzemeler",
        "1.2 80 HP atmosferik versiyonun otoyolda zayıf kalması",
        "Yüksek hızlarda rüzgar sesi"
      ],
      "advice": "Şehir içi aile kullanımı ve geniş arka alan için çok işlevseldir."
    },
    {
      "id": "nissan-juke",
      "brand": "Nissan",
      "model": "Juke (F16)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2020 – Güncel",
      "summary": "Özgün crossover tasarımı, 422 L büyüyen bagajı ve hibrit seçeneğiyle B-SUV.",
      "image": "assets/images/cars/nissan-juke.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.0 DIG-T 114/117 HP",
          "fuel": "Benzinli",
          "motor": "1.0 Turbo Benzin",
          "guc": "114 – 117 HP / 200 Nm",
          "sanziman": "6 Manuel / 7 DCT",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.6 Hybrid 143 HP",
          "fuel": "Hibrit",
          "motor": "1.6 Benzin + Elektrik Full Hybrid",
          "guc": "143 HP",
          "sanziman": "Multi-Mode Otomatik",
          "tuketim": "5.0 L / 100 km"
        },
        {
          "label": "1.5 dCi 110 HP (F15)",
          "fuel": "Dizel",
          "motor": "1.5 dCi Dizel",
          "guc": "110 HP / 260 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 Turbo Benzin",
        "guc": "114 – 117 HP / 200 Nm",
        "sanziman": "6 Manuel / 7 DCT",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "F16 yeni kasada 422 L'ye çıkan bagaj ve belirgin artan arka diz mesafesi",
        "Kaliteli Bose koltuk başlığı hoparlörleri ve şık iç mekan",
        "1.6 Hybrid ile düşük şehir içi tüketim"
      ],
      "chronics": [
        "7 DCT şanzımanda dur-kalk trafikte hafif tereddüt",
        "Kalın C sütunu nedeniyle çapraz arka görüşün kısıtlı olması",
        "1.0 motorun tam yüklü yokuşlarda devir istemesi"
      ],
      "advice": "F15 yerine kesinlikle çok daha geniş ve modern olan F16 (2020+) kasayı tercih edin."
    },
    {
      "id": "nissan-qashqai",
      "brand": "Nissan",
      "model": "Qashqai (J11 / J12)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzinli / Hibrit / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2014 – Güncel",
      "summary": "C-SUV sınıfının öncüsü; benzinli, dizel ve jeneratörlü e-POWER elektrikli sürüş seçenekleriyle.",
      "image": "assets/images/cars/nissan-qashqai.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "1.2 DIG-T 115 HP (J11)",
          "fuel": "Benzinli",
          "motor": "1.2 Turbo Benzin",
          "guc": "115 HP / 190 Nm",
          "sanziman": "6 Manuel / X-Tronic CVT",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "1.3 DIG-T 140/158 HP",
          "fuel": "Hibrit",
          "motor": "1.3 Turbo / Mild Hybrid",
          "guc": "140 – 158 HP / 270 Nm",
          "sanziman": "6 Manuel / 7 DCT / X-Tronic",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "1.5 dCi / Blue dCi 115 HP",
          "fuel": "Dizel",
          "motor": "1.5 dCi Dizel",
          "guc": "115 HP / 260 Nm",
          "sanziman": "6 Manuel / 7 DCT",
          "tuketim": "4.5 L / 100 km"
        },
        {
          "label": "1.6 dCi 130 HP (J11)",
          "fuel": "Dizel",
          "motor": "1.6 dCi Dizel (4x2/4x4)",
          "guc": "130 HP / 320 Nm",
          "sanziman": "X-Tronic CVT / Manuel",
          "tuketim": "5.0 L / 100 km"
        },
        {
          "label": "1.5 e-POWER 190 HP (J12)",
          "fuel": "Hibrit",
          "motor": "1.5 Benzin Jeneratör + Elektrik Çekiş",
          "guc": "190 HP / 330 Nm",
          "sanziman": "Tek Oranlı Elektrikli",
          "tuketim": "5.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo Benzin",
        "guc": "115 HP / 190 Nm",
        "sanziman": "6 Manuel / X-Tronic CVT",
        "tuketim": "6.4 L / 100 km"
      },
      "pros": [
        "e-POWER sisteminde şarja takmadan %100 elektrikli sürüş tepkisi",
        "J12'de 90 derece açılan arka kapılar ve konforlu kabin",
        "Çok güçlü ikinci el tanınırlığı"
      ],
      "chronics": [
        "J11 1.2 DIG-T motorlarda yağ eksiltme ve zincir hassasiyeti",
        "e-POWER otoyolda 120+ km/s hızlarda tüketimin artması",
        "J11 1.6 dCi X-Tronic şanzıman bakım hassasiyeti"
      ],
      "advice": "J11'de 1.5 dCi veya 1.3 DIG-T; J12'de ise e-POWER 190 HP en başarılı seçeneklerdir."
    },
    {
      "id": "nissan-xtrail",
      "brand": "Nissan",
      "model": "X-Trail (T32 / T33)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2015 – Güncel",
      "summary": "7 kişilik koltuk opsiyonu, e-4ORCE dört çeker ve e-POWER teknolojisiyle aile D-SUV'u.",
      "image": "assets/images/cars/nissan-xtrail.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.3 DIG-T 160 HP (T32)",
          "fuel": "Benzinli",
          "motor": "1.3 Turbo Benzin",
          "guc": "160 HP / 270 Nm",
          "sanziman": "7 İleri DCT",
          "tuketim": "7.1 L / 100 km"
        },
        {
          "label": "1.6 / 1.7 dCi 130–150 HP",
          "fuel": "Dizel",
          "motor": "1.6 / 1.7 dCi Dizel",
          "guc": "130 – 150 HP",
          "sanziman": "X-Tronic CVT / Manuel",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.5 e-POWER 204 HP (T33)",
          "fuel": "Hibrit",
          "motor": "1.5 Jeneratör + Elektrik FWD",
          "guc": "204 HP / 330 Nm",
          "sanziman": "Tek Oranlı Elektrikli",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.5 e-POWER e-4ORCE 213 HP",
          "fuel": "Hibrit",
          "motor": "1.5 Jeneratör + Çift Elektrik AWD",
          "guc": "213 HP / 525 Nm",
          "sanziman": "Tek Oranlı 4x4",
          "tuketim": "6.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 Turbo Benzin",
        "guc": "160 HP / 270 Nm",
        "sanziman": "7 İleri DCT",
        "tuketim": "7.1 L / 100 km"
      },
      "pros": [
        "5 veya 7 koltuk opsiyonu ve 585 L geniş aile bagajı",
        "T33 e-4ORCE'ta 525 Nm torkla çok akıcı ve sessiz 4x4 sürüş",
        "Geniş arka yaşam alanı ve kızaklı koltuklar"
      ],
      "chronics": [
        "T32 1.6 dCi X-Tronic şanzıman hassasiyeti",
        "T33 e-POWER'da 120+ km/s otoyol hızlarında yükselen yakıt tüketimi",
        "3. sıra koltukların yetişkinler için dar olması"
      ],
      "advice": "T33 e-POWER e-4ORCE hem sessizlik hem 4x4 kış güvenliği açısından çok başarılıdır."
    },
    {
      "id": "nissan-ariya",
      "brand": "Nissan",
      "model": "Ariya (%100 Elektrikli)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "Japon minimalist salon tasarımı ve e-4ORCE elektrikli dört çeker sistemiyle D-SUV.",
      "image": "assets/images/cars/nissan-ariya.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "63 kWh 218 HP",
          "fuel": "Elektrikli",
          "motor": "63 kWh Batarya FWD",
          "guc": "218 HP / 300 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "404 km WLTP"
        },
        {
          "label": "87 kWh 242 HP",
          "fuel": "Elektrikli",
          "motor": "87 kWh Batarya FWD",
          "guc": "242 HP / 300 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "536 km WLTP"
        },
        {
          "label": "87 kWh e-4ORCE 306/394 HP",
          "fuel": "Elektrikli",
          "motor": "87 kWh Çift Motor AWD",
          "guc": "306 – 394 HP / 600 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "515 km WLTP"
        }
      ],
      "specs": {
        "motor": "63 kWh Batarya FWD",
        "guc": "218 HP / 300 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "404 km WLTP"
      },
      "pros": [
        "87 kWh ile 536 km WLTP menzil ve çok düz, ferah zemin",
        "Ahşap görünümlü dokunmatik konsol ve üst düzey kabin kalitesi",
        "130 kW stabil şarj eğrisi ve 22 kW AC şarj seçeneği"
      ],
      "chronics": [
        "468 L (e-4ORCE'ta 415 L) bagajın sınıfına göre ortalama kalması",
        "Ön bagaj (frunk) bulunmaması",
        "Yüksek satış fiyatı"
      ],
      "advice": "Uzun menzil için 87 kWh 242 HP Advance/Evolve versiyonu çok dengelidir."
    },
    {
      "id": "nissan-leaf",
      "brand": "Nissan",
      "model": "Leaf (%100 Elektrikli)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2018 – 2024",
      "summary": "Dünyanın en yaygın ilk seri elektrikli otomobillerinden; şehir içi e-Pedal konforuyla.",
      "image": "assets/images/cars/nissan-leaf.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "40 kWh 150 HP",
          "fuel": "Elektrikli",
          "motor": "40 kWh Batarya FWD",
          "guc": "150 HP / 320 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "270 km WLTP"
        },
        {
          "label": "62 kWh e+ 217 HP",
          "fuel": "Elektrikli",
          "motor": "62 kWh Batarya FWD",
          "guc": "217 HP / 340 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "385 km WLTP"
        }
      ],
      "specs": {
        "motor": "40 kWh Batarya FWD",
        "guc": "150 HP / 320 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "270 km WLTP"
      },
      "pros": [
        "435 L geniş hatchback bagajı ve konforlu süspansiyon",
        "e-Pedal tek pedallı sürüş kolaylığı",
        "62 kWh e+ versiyonda 217 HP güçlü ivmelenme"
      ],
      "chronics": [
        "Avrupa'da azalan CHAdeMO hızlı şarj soketi (CCS değil)",
        "Pasif soğutmalı batarya nedeniyle art arda hızlı şarjda (Rapidgate) hız düşüşü",
        "Eski nesil iç mekan"
      ],
      "advice": "Evden AC şarjla günlük şehir içi kullanımlar için uygun fiyatlı elektrikli alternatiftir."
    },
    {
      "id": "nissan-navara",
      "brand": "Nissan",
      "model": "Navara (D23 / NP300)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel"
      ],
      "fuelType": "Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2016 – 2023",
      "summary": "5 bağlantılı helezon arka süspansiyonuyla SUV konforuna yaklaşan güçlü 4x4 pick-up.",
      "image": "assets/images/cars/nissan-navara.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "2.3 dCi 163 HP",
          "fuel": "Dizel",
          "motor": "2.3 Turbo Dizel",
          "guc": "163 HP / 403 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "7.4 L / 100 km"
        },
        {
          "label": "2.3 dCi Twin-Turbo 190 HP",
          "fuel": "Dizel",
          "motor": "2.3 Çift Turbo Dizel 4x4",
          "guc": "190 HP / 450 Nm",
          "sanziman": "6 Manuel / 7 Oto.",
          "tuketim": "8.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.3 Turbo Dizel",
        "guc": "163 HP / 403 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "7.4 L / 100 km"
      },
      "pros": [
        "Helezon yaylı arka aks sayesinde makaslı pick-up'lardan çok daha konforlu sürüş",
        "3.5 ton çekme kapasitesi ve gerçek 4x4 arazi kilidi",
        "190 HP Twin-Turbo + 7 ileri tam otomatik uyumu"
      ],
      "chronics": [
        "AdBlue ve DPF sensör arızaları",
        "Arka koltuk sırtlığının pick-up doğası gereği dik olması",
        "Şehir içi park ve manevra zorluğu"
      ],
      "advice": "Hem iş hem aile için kullanılacaksa 2.3 dCi 190 HP 4x4 7 ileri otomatik öne çıkar."
    },
    {
      "id": "nissan-gtr",
      "brand": "Nissan",
      "model": "GT-R (R35)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Coupe / Liftback",
      "years": "2009 – 2024",
      "summary": "El yapımı 3.8 V6 çift turbo motoru ve ATTESA E-TS dört çeker sistemiyle süper spor efsanesi.",
      "image": "assets/images/cars/nissan-gtr.jpg",
      "fallbackImage": "assets/images/luxury.jpg",
      "variants": [
        {
          "label": "3.8 V6 Twin-Turbo 570 HP",
          "fuel": "Benzinli",
          "motor": "3.8 V6 VR38DETT Biturbo",
          "guc": "570 HP / 637 Nm",
          "sanziman": "6 İleri Çift Kavrama AWD",
          "tuketim": "11.8 L / 100 km"
        },
        {
          "label": "NISMO 600 HP",
          "fuel": "Benzinli",
          "motor": "3.8 V6 GT3 Turbolu",
          "guc": "600 HP / 652 Nm",
          "sanziman": "6 İleri Çift Kavrama AWD",
          "tuketim": "12.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "3.8 V6 VR38DETT Biturbo",
        "guc": "570 HP / 637 Nm",
        "sanziman": "6 İleri Çift Kavrama AWD",
        "tuketim": "11.8 L / 100 km"
      },
      "pros": [
        "Her hava koşulunda 2.7 saniyelik 0-100 km/s kalkış performansı",
        "Her biri tek bir Takumi ustası tarafından el montajlı VR38DETT motor",
        "Yüksek modifiye ve pist dayanıklılığı"
      ],
      "chronics": [
        "Şanzıman ve diferansiyel yağ bakım maliyetlerinin çok yüksek olması",
        "Sert sürüş ve kabin içi mekanik şanzıman sesi",
        "Yüksek vergi, yakıt ve lastik giderleri"
      ],
      "advice": "Satın alırken şanzıman kavrama/volan sağlığı ve Launch Control geçmişi mutlaka uzman kontrolünden geçmelidir."
    },
    {
      "id": "togg-t10x",
      "brand": "Togg",
      "model": "T10X (V1 / V2)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "Geniş iç mekanı, sessiz sürüşü ve uçtan uca dijital kokpitiyle yerli C-SUV.",
      "image": "assets/images/cars/togg-t10x.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "V1/V2 Standart Menzil 218 HP",
          "fuel": "Elektrikli",
          "motor": "52.4 kWh Batarya RWD",
          "guc": "218 HP / 350 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "314 km WLTP"
        },
        {
          "label": "V2 Uzun Menzil 218 HP",
          "fuel": "Elektrikli",
          "motor": "88.5 kWh Batarya RWD",
          "guc": "218 HP / 350 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "523 km WLTP"
        }
      ],
      "specs": {
        "motor": "52.4 kWh Batarya RWD",
        "guc": "218 HP / 350 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "314 km WLTP"
      },
      "pros": [
        "523 km WLTP uzun menzil ve 180 kW DC hızlı şarj",
        "Çok geniş arka diz mesafesi, düz zemin ve sessiz kabin",
        "Uçtan uca dijital ekran ve OTA yazılım güncellemeleri"
      ],
      "chronics": [
        "Yazılım güncellemeleri öncesi bazı araçlarda ekran donması/sensör uyarısı",
        "120+ km/s otoyol hızlarında artan enerji tüketimi",
        "Yetkili servis randevu yoğunluğu"
      ],
      "advice": "Sık şehir dışı yapıyorsanız mutlaka 88.5 kWh Uzun Menzil versiyonunu tercih edin."
    },
    {
      "id": "tesla-model-y",
      "brand": "Tesla",
      "model": "Model Y",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2023 – Güncel",
      "summary": "Verimlilik, Supercharger ağı ve yazılım olgunluğuyla elektrikli SUV standardı.",
      "image": "assets/images/cars/tesla-model-y.jpg",
      "fallbackImage": "assets/images/ev-suv.jpg",
      "variants": [
        {
          "label": "RWD Standart 299 HP",
          "fuel": "Elektrikli",
          "motor": "60 kWh LFP Batarya RWD",
          "guc": "299 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "455 km WLTP"
        },
        {
          "label": "Long Range AWD 514 HP",
          "fuel": "Elektrikli",
          "motor": "78 kWh NMC Çift Motor",
          "guc": "514 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "533 km WLTP"
        }
      ],
      "specs": {
        "motor": "60 kWh LFP Batarya RWD",
        "guc": "299 HP",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "455 km WLTP"
      },
      "pros": [
        "Sınıfının en verimli enerji tüketimi ve gelişmiş ısı pompası",
        "854 L+ ön (frunk) ve arka toplam bagaj hacmi",
        "Sorunsuz Supercharger ağı ve akıcı mobil uygulama"
      ],
      "chronics": [
        "Sert süspansiyon karakteri (2024 öncesi serilerde bozuk zeminde hissedilir)",
        "Tüm kontrollerin tek ekranda toplanması",
        "Kamera tabanlı Tesla Vision'ın dar parklarda mesafe sapması"
      ],
      "advice": "Şehir içi ve günlük kullanım için LFP bataryalı RWD (%100 şarj edilebilir) çok avantajlıdır."
    },
    {
      "id": "tofas-dogan-slx",
      "brand": "Tofaş",
      "model": "Doğan SLX (1.6 / 1.6 i.e.)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1993 – 2002",
      "summary": "Türk otomotiv tarihinin efsanesi; hidrolik direksiyon, ön cam otomatiği ve LPG uyumuyla Doğan SLX.",
      "image": "assets/images/cars/tofas-dogan-slx.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.6 Karbüratörlü (82 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 L Tempra Motor SOHC (1581 cc)",
          "guc": "82 HP / 130 Nm",
          "sanziman": "5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "9.5 - 11.5 L LPG / 100 km"
        },
        {
          "label": "1.6 i.e. Enjeksiyonlu (83 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 i.e. Tek Nokta Enjeksiyon (1581 cc)",
          "guc": "83 HP / 127 Nm",
          "sanziman": "5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "8.8 - 10.5 L LPG / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 i.e. / Tempra SOHC + LPG",
        "guc": "83 HP / 127 Nm",
        "sanziman": "5 İleri Manuel (Arkadan İtiş)",
        "tuketim": "9.0 L LPG / 100 km"
      },
      "pros": [
        "Yedek parça bulunabilirliği ve tamir/bakım maliyetinin çok düşük olması",
        "SLX donanımında hidrolik direksiyon, elektrikli ön camlar ve kadife döşeme",
        "LPG sistemleriyle tam uyum ve mekanik sadelik"
      ],
      "chronics": [
        "Kasa, taban sacı ve çamurluk ağızlarında paslanma/çürüme riski",
        "Diferansiyel (arka aks) uğultusu ve şaft balansı",
        "Yüksek hızda yol tutuş ve pasif güvenlik donanımlarının olmaması"
      ],
      "advice": "Alırken şasi ve taban sacında çürük olmamasına, motorun hararet yapmamasına ve 1.6 i.e. yüksek torpido serilerinin temizliğine dikkat edin."
    },
    {
      "id": "tofas-sahin",
      "brand": "Tofaş",
      "model": "Şahin / Şahin S",
      "bodyType": "Sedan",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1981 – 2002",
      "summary": "Arkadan itişli klasik Tofaş sedanı; mekanik dayanıklılığı ve LPG ekonomisiyle her ustanın bildiği araç.",
      "image": "assets/images/cars/tofas-sahin.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.4 Karbüratörlü (70 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.4 L OHV/SOHC (1372 cc)",
          "guc": "70 HP / 106 Nm",
          "sanziman": "5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "9.0 - 10.5 L LPG / 100 km"
        },
        {
          "label": "1.6 S / 1.6 i.e. (80 - 83 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 L Tempra Motor + LPG",
          "guc": "80 - 83 HP / 130 Nm",
          "sanziman": "5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "9.5 - 11.0 L LPG / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 L SOHC + LPG",
        "guc": "80 HP / 130 Nm",
        "sanziman": "5 İleri Manuel (Arkadan İtiş)",
        "tuketim": "9.5 L LPG / 100 km"
      },
      "pros": [
        "En ucuz yedek parça ve Türkiye'nin her köyünde tamir imkanı",
        "Bozuk yol ve yüksek ağırlığa dayanıklı basit mekanik yapı",
        "LPG ile ekonomik günlük kullanım"
      ],
      "chronics": [
        "Kaporta çürümeleri (özellikle marşpiyel ve bagaj havuzu)",
        "Karbüratör ve LPG mikseri ayar kaçması, kışın soğukta geç çalışma",
        "Fren ve çarpışma güvenliğinin günümüz standartlarının çok gerisinde kalması"
      ],
      "advice": "1995 sonrası Tempra motorlu (Şahin S) veya 1.6 i.e. versiyonlar çekiş ve parça açısından daha avantajlıdır."
    },
    {
      "id": "tofas-kartal",
      "brand": "Tofaş",
      "model": "Kartal / Kartal SLX",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Station Wagon",
      "years": "1983 – 2002",
      "summary": "Geniş yükleme alanı, yüksek arka makas/süspansiyon dayanımı ve LPG uyumuyla efsane Station Wagon.",
      "image": "assets/images/cars/tofas-kartal.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.6 Karbüratörlü (82 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 L Tempra Motor SOHC",
          "guc": "82 HP / 130 Nm",
          "sanziman": "5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "10.0 - 11.5 L LPG / 100 km"
        },
        {
          "label": "1.6 i.e. SLX (83 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 i.e. Enjeksiyon + LPG",
          "guc": "83 HP / 127 Nm",
          "sanziman": "5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "9.5 - 11.0 L LPG / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 i.e. SLX + LPG",
        "guc": "83 HP / 127 Nm",
        "sanziman": "5 İleri Manuel (Arkadan İtiş)",
        "tuketim": "10.0 L LPG / 100 km"
      },
      "pros": [
        "530 L+ (koltuklar yatınca 1500 L+) geniş bagaj ve yük taşıma kapasitesi",
        "Ağır yüke dayanıklı arka süspansiyon ve yerden yükseklik",
        "Çok düşük bakım ve LPG işletme maliyeti"
      ],
      "chronics": [
        "Arka bagaj kapağı ve çamurluk içi paslanmalar",
        "Yüklü kullanımda diferansiyel ve baskı balata aşınması",
        "Kabin içi ses yalıtımının zayıf olması"
      ],
      "advice": "Hem aile hem iş/yük taşıma için hidrolik direksiyonlu Kartal SLX 1.6 i.e. tercih edilmelidir."
    },
    {
      "id": "tofas-serce",
      "brand": "Tofaş",
      "model": "Serçe (Murat 124)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1984 – 1994",
      "summary": "Murat 124'ün yenilenen yüzü; kompakt boyutları, sade mekaniği ve nostaljik tasarımıyla klasik Tofaş.",
      "image": "assets/images/cars/tofas-serce.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.3 Karbüratörlü (65 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.3 L OHV 4 Silindir (1297 cc)",
          "guc": "65 HP / 94 Nm",
          "sanziman": "4 / 5 İleri Manuel (Arkadan İtiş)",
          "tuketim": "8.5 - 10.0 L LPG / 100 km"
        }
      ],
      "specs": {
        "motor": "1.3 L OHV + LPG",
        "guc": "65 HP / 94 Nm",
        "sanziman": "5 İleri Manuel (Arkadan İtiş)",
        "tuketim": "9.0 L LPG / 100 km"
      },
      "pros": [
        "920 kg hafif gövde sayesinde şehir içinde seri ve pratik sürüş",
        "Klasik ve koleksiyonluk görünüm",
        "Basit mekanik yapı ve ucuz parça"
      ],
      "chronics": [
        "Yaş kaynaklı kaporta çürümesi ve elektrik tesisatı oksitlenmesi",
        "4 ileri şanzımanlı eski serilerde uzun yolda yüksek devir",
        "Hidrolik direksiyon ve klima bulunmaması"
      ],
      "advice": "Nostaljik şehir içi kullanım için 5 ileri şanzımanlı, orijinal kaportalı Serçe modelleri aranmalıdır."
    },
    {
      "id": "renault-toros",
      "brand": "Renault",
      "model": "12 Toros (Sedan)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1989 – 2000",
      "summary": "Anadolu yollarının yenilmez efsanesi; bozuk yol dayanıklılığı, yumuşak süspansiyonu ve LPG uyumuyla Toros.",
      "image": "assets/images/cars/renault-toros.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.4 Karbüratörlü (61 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.4 L Cléon-Fonte 4 Silindir (1397 cc)",
          "guc": "61 HP / 101 Nm",
          "sanziman": "4 / 5 İleri Manuel (Önden Çekiş)",
          "tuketim": "8.5 - 10.0 L LPG / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 L Cléon-Fonte + LPG",
        "guc": "61 HP / 101 Nm",
        "sanziman": "5 İleri Manuel (Önden Çekiş)",
        "tuketim": "9.0 L LPG / 100 km"
      },
      "pros": [
        "Önden çekiş ve yüksek yerden açıklık sayesinde kar, çamur ve bozuk yolda üstün tutunma",
        "Çok yumuşak uzun stroklu süspansiyon konforu",
        "Mekanik ömürlük 1.4 motor ve yaygın parça"
      ],
      "chronics": [
        "Yaşlanan araçlarda ön düzen, aks körüğü ve kaporta paslanmaları",
        "Hidrolik direksiyon olmaması (park manevralarında ağır)",
        "Otoyol hızlarında yüksek motor ve rüzgar sesi"
      ],
      "advice": "Köy, yayla ve bozuk zemin kullanımı için 5 ileri şanzımanlı 1995-2000 model arası Toros en sağlam tercihtir."
    },
    {
      "id": "renault-toros-sw",
      "brand": "Renault",
      "model": "12 Toros SW (Station Wagon)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Station Wagon",
      "years": "1989 – 2000",
      "summary": "Toros'un dev bagajlı Station Wagon gövdesi; dağ, bağ-bahçe ve aile kullanımının klasik iş ortağı.",
      "image": "assets/images/cars/renault-toros-sw.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 Karbüratörlü SW (61 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.4 L Cléon-Fonte (1397 cc) + LPG",
          "guc": "61 HP / 101 Nm",
          "sanziman": "5 İleri Manuel (Önden Çekiş)",
          "tuketim": "9.0 - 10.5 L LPG / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 L Cléon-Fonte + LPG",
        "guc": "61 HP / 101 Nm",
        "sanziman": "5 İleri Manuel (Önden Çekiş)",
        "tuketim": "9.5 L LPG / 100 km"
      },
      "pros": [
        "Geniş ve düz yükleme tabanlı Station Wagon bagaj (1650 L'ye kadar)",
        "Önden çekiş avantajıyla kışın ve eğimli toprak yollarda yüksek çekiş",
        "LPG ile çok düşük yakıt ve bakım gideri"
      ],
      "chronics": [
        "Arka bagaj kapağı fitilleri ve çamurluk içlerinde paslanma",
        "Yüklü kullanımda karbüratör/debriyaj bakımı ihtiyacı",
        "Aktif/pasif güvenlik donanımlarının bulunmaması"
      ],
      "advice": "Şasi ve taban sacı sağlam, 5 ileri şanzımanlı ve ruhsata işli LPG'li Toros SW modellerini tercih edin."
    },
    {
      "id": "renault-19",
      "brand": "Renault",
      "model": "19 Europa (Sedan / Chamade)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "LPG",
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1990 – 2001",
      "summary": "1.4 Energy ve 1.6e motorları, konforlu süspansiyonu ve 463 L bagajıyla 90'ların efsane C-Sedan'ı.",
      "image": "assets/images/cars/renault-19.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.4 Energy / RNA (80 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.4 L E6J / E7J Energy (1390 cc)",
          "guc": "80 HP / 107 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.0 - 9.5 L LPG / 100 km"
        },
        {
          "label": "1.6e RNE / Alize (90 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 L K7M Enjeksiyon (1598 cc)",
          "guc": "90 HP / 131 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.5 - 9.8 L LPG / 100 km"
        },
        {
          "label": "1.8i RT (95 - 110 HP)",
          "fuel": "Benzinli",
          "motor": "1.8 L F3P Enjeksiyon (1794 cc)",
          "guc": "95 - 110 HP / 142 Nm",
          "sanziman": "5 İleri Manuel / 4 Otomatik",
          "tuketim": "8.2 L / 100 km"
        },
        {
          "label": "1.9 D / dT (65 - 93 HP)",
          "fuel": "Dizel",
          "motor": "1.9 L F8Q Dizel / Turbo Dizel",
          "guc": "65 - 93 HP / 175 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "5.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 L K7M Enjeksiyon + LPG",
        "guc": "90 HP / 131 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "8.5 L LPG / 100 km"
      },
      "pros": [
        "Dönemine göre çok yumuşak süspansiyon ve konforlu koltuklar",
        "463 litrelik geniş ve kullanışlı sedan bagaj",
        "1.6e Alize / RNE versiyonlarda klima, hidrolik direksiyon ve enjeksiyonlu sorunsuzluk"
      ],
      "chronics": [
        "Arka torsiyon burçları ve dingil aşınması (tekerlerin içe yatması)",
        "Kalorifer peteği tıkanması ve radyatör/termostat hararet hassasiyeti",
        "Yaş kaynaklı marşpiyel/çamurluk paslanmaları ve elektrik soketi oksitlenmesi"
      ],
      "advice": "En sorunsuz günlük kullanım için 1998-2000 model 1.6e Alize veya RNE (klimalı, hidrolik direksiyonlu) seçin."
    },
    {
      "id": "renault-19-hb",
      "brand": "Renault",
      "model": "19 Hatchback (5 Kapı / 16V)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "LPG",
        "Benzinli"
      ],
      "fuelType": "Benzin / LPG",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "1988 – 2000",
      "summary": "Giorgetto Giugiaro tasarımı, pratik 5 kapılı gövdesi ve 137 HP'lik efsane 16V seçeneğiyle Europa HB.",
      "image": "assets/images/cars/renault-19-hb.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 Energy (80 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.4 L E6J / E7J Energy (1390 cc)",
          "guc": "80 HP / 107 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "7.8 - 9.2 L LPG / 100 km"
        },
        {
          "label": "1.6e (90 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 L K7M Enjeksiyon (1598 cc)",
          "guc": "90 HP / 131 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.3 - 9.5 L LPG / 100 km"
        },
        {
          "label": "1.8 16V (137 HP)",
          "fuel": "Benzinli",
          "motor": "1.8 L F7P DOHC 16V (1764 cc)",
          "guc": "137 HP / 161 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 Energy / 1.6e + LPG",
        "guc": "80 - 90 HP / 131 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "8.3 L LPG / 100 km"
      },
      "pros": [
        "386 L bagaj (koltuklar yatınca 1310 L) ile pratik Hatchback yükleme",
        "1.8 16V versiyonunda 8.5 sn 0-100 km/s ile döneminin hot-hatch performansı",
        "Ucuz parça ve kolay LPG uyumu"
      ],
      "chronics": [
        "Arka torsiyon ve ön takım burç aşınmaları",
        "Sunroof'lu RT/16V versiyonlarda su tahliye kanallarının tıkanması",
        "Karbüratörlü erken serilerde jikle ve rölanti dalgalanması"
      ],
      "advice": "Ekonomik şehir içi için 1.4/1.6e LPG; koleksiyon ve performans için orijinal 1.8 16V çok değerlidir."
    },
    {
      "id": "alfa-giulia",
      "brand": "Alfa Romeo",
      "model": "Giulia (952)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2016 – Güncel",
      "summary": "Giorgio arkadan itişli platformu, 50/50 ağırlık dağılımı ve Ferrari kökenli 510 HP Quadrifoglio V6 motoruyla sürüş ikonu.",
      "image": "assets/images/cars/alfa-giulia.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "2.0 Turbo 200 / 280 HP Q4",
          "fuel": "Benzinli",
          "motor": "2.0 L GME MultiAir Turbo",
          "guc": "280 HP / 400 Nm",
          "sanziman": "8 İleri ZF Otomatik (RWD / Q4)",
          "tuketim": "7.5 L / 100 km"
        },
        {
          "label": "2.2 JTDm 160 / 210 HP",
          "fuel": "Dizel",
          "motor": "2.2 L Alüminyum Turbo Dizel",
          "guc": "210 HP / 470 Nm",
          "sanziman": "8 İleri ZF Otomatik",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "2.9 V6 Bi-Turbo Quadrifoglio",
          "fuel": "Benzinli",
          "motor": "2.9 L 90° V6 Çift Turbo",
          "guc": "510 - 520 HP / 600 Nm",
          "sanziman": "8 İleri ZF Otomatik",
          "tuketim": "10.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 Turbo / 2.9 V6 Bi-Turbo",
        "guc": "280 HP / 400 Nm",
        "sanziman": "8 İleri ZF Otomatik",
        "tuketim": "7.5 L / 100 km"
      },
      "pros": [
        "D-Premium sınıfının en keskin direksiyon tepkisi ve şasi dengesi",
        "ZF 8HP şanzımanın kusursuz uyumu ve alüminyum F1 kulakçıklar",
        "Karbon şaft sayesinde hafiflik ve çeviklik"
      ],
      "chronics": [
        "Zayıf akü durumunda elektronik uyarı/arıza lambası yakması (IBS sensörü)",
        "2020 öncesi erken modellerde multimedya ekranının küçük kalması",
        "Sert süspansiyon ve alçak ön tamponun kasis hassasiyeti"
      ],
      "advice": "Günlük performans için 2.0 Turbo 280 HP Veloce Q4; saf sürüş tutkusu için Quadrifoglio benzersizdir."
    },
    {
      "id": "alfa-stelvio",
      "brand": "Alfa Romeo",
      "model": "Stelvio",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Giulia ile aynı Giorgio platformunda yükselen, spor otomobil gibi yol tutan D-SUV.",
      "image": "assets/images/cars/alfa-stelvio.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "2.0 Turbo 280 HP Q4",
          "fuel": "Benzinli",
          "motor": "2.0 L MultiAir Turbo",
          "guc": "280 HP / 400 Nm",
          "sanziman": "8 İleri ZF Otomatik (Q4 AWD)",
          "tuketim": "8.4 L / 100 km"
        },
        {
          "label": "2.2 JTDm 210 HP Q4",
          "fuel": "Dizel",
          "motor": "2.2 L Turbo Dizel",
          "guc": "210 HP / 470 Nm",
          "sanziman": "8 İleri ZF Otomatik (Q4 AWD)",
          "tuketim": "5.7 L / 100 km"
        },
        {
          "label": "2.9 V6 Bi-Turbo Quadrifoglio",
          "fuel": "Benzinli",
          "motor": "2.9 L V6 Çift Turbo",
          "guc": "510 - 520 HP / 600 Nm",
          "sanziman": "8 İleri ZF Otomatik (Q4 AWD)",
          "tuketim": "11.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 L MultiAir Turbo",
        "guc": "280 HP / 400 Nm",
        "sanziman": "8 İleri ZF Otomatik (Q4)",
        "tuketim": "8.4 L / 100 km"
      },
      "pros": [
        "SUV gövdesine rağmen binek spor sedan seviyesinde viraj kabiliyeti",
        "525 L bagaj hacmi ve standart Q4 dört çeker sistemi",
        "İtalyan tasarımı ve sportif direksiyon"
      ],
      "chronics": [
        "Akü voltaj düşüşüne bağlı start-stop ve sensör uyarıları",
        "İç mekan arka eşya gözlerinin ve multimedya yazılımının rakiplerden sade olması",
        "20 inç jantlı versiyonlarda sert sürüş"
      ],
      "advice": "Hem aile SUV'u hem sürüş keyfi isteyenler için 2.0 Turbo 280 HP Veloce Q4 idealdir."
    },
    {
      "id": "alfa-tonale",
      "brand": "Alfa Romeo",
      "model": "Tonale",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "Markanın ilk elektrikli/hibrit C-SUV modeli; 1.5 Hybrid VGT 160 HP, 1.6 Dizel ve 280 HP Plug-In Hybrid Q4 ile.",
      "image": "assets/images/cars/alfa-tonale.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 Hybrid VGT 130 / 160 HP",
          "fuel": "Hibrit",
          "motor": "1.5 L VGT Turbo + 48V e-Motor",
          "guc": "160 HP / 240 Nm",
          "sanziman": "7 İleri TCT Çift Kavrama",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "1.6 MultiJet Dizel 130 HP",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "130 HP / 320 Nm",
          "sanziman": "6 İleri TCT Otomatik",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.3 Plug-In Hybrid Q4 280 HP",
          "fuel": "Hibrit",
          "motor": "1.3 L Turbo + Arka Elektrik Motoru",
          "guc": "280 HP / 450 Nm",
          "sanziman": "6 İleri Otomatik (Q4 AWD)",
          "tuketim": "1.4 L / 100 km (~80 km EV)"
        }
      ],
      "specs": {
        "motor": "1.5 L VGT Hybrid / 1.6 MultiJet",
        "guc": "160 HP / 240 Nm",
        "sanziman": "7 İleri TCT Otomatik",
        "tuketim": "5.9 L / 100 km"
      },
      "pros": [
        "Trilobo ön ızgara, 3+3 Matrix LED farlar ve 500 L bagaj",
        "Alüminyum vites kulakçıkları ve Cannocchiale dijital gösterge paneli",
        "1.5 Hybrid 160 HP'de düşük hızlarda tamamen elektrikli kalkış"
      ],
      "chronics": [
        "1.5 Hybrid'in alt devirlerde benzinli-elektrik geçişinde hafif tereddüt",
        "Sınıfına göre sert süspansiyon",
        "Arka orta tünel ve koltuk eğiminin biraz dik olması"
      ],
      "advice": "Performans ve donanım dengesi için Veloce donanımlı 1.5 Hybrid 160 HP veya uzun yol için 1.6 Dizel TCT seçin."
    },
    {
      "id": "alfa-junior",
      "brand": "Alfa Romeo",
      "model": "Junior (Milano)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Hibrit / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2024 – Güncel",
      "summary": "Alfa Romeo'nun yeni kompakt B-SUV modeli; 1.2 Hybrid Ibrida ve 280 HP'ye varan Elettrica Veloce ile.",
      "image": "assets/images/cars/alfa-junior.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "1.2 Hybrid Ibrida 136 / 145 HP Q4",
          "fuel": "Hibrit",
          "motor": "1.2 L Turbo 48V Mild Hybrid",
          "guc": "136 - 145 HP / 230 Nm",
          "sanziman": "6 İleri e-DCT Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "Elettrica 156 HP (54 kWh)",
          "fuel": "Elektrikli",
          "motor": "Elektrik Motoru (54 kWh)",
          "guc": "156 HP / 260 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "15.0 kWh / 100 km (~410 km)"
        },
        {
          "label": "Elettrica Veloce 280 HP",
          "fuel": "Elektrikli",
          "motor": "Yüksek Performans Elektrik Motoru + Torsen",
          "guc": "280 HP / 345 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "17.5 kWh / 100 km (~334 km)"
        }
      ],
      "specs": {
        "motor": "1.2 Hybrid / 54 kWh Elektrik",
        "guc": "156 HP / 260 Nm",
        "sanziman": "e-DCT6 / Tek Vites Otomatik",
        "tuketim": "15.0 kWh / 4.8 L"
      },
      "pros": [
        "400 L (Elettrica) / 415 L (Ibrida) ile sınıfının en geniş B-SUV bagajlarından biri",
        "Veloce 280 HP'de mekanik Torsen kilitli diferansiyel ve spor şasi",
        "Kompakt boyutlar ve dikkat çekici yeni İtalyan tasarım dili"
      ],
      "chronics": [
        "Arka kapı içi ve alt konsolda sert plastik kullanımı",
        "Arka koltuk diz mesafesinin kompakt olması",
        "Elektrikli Veloce'de yüksek hızda menzil düşüşü"
      ],
      "advice": "Şehir içi şıklık ve ekonomi için Ibrida 136 HP; sıfır emisyon için Elettrica 156 HP idealdir."
    },
    {
      "id": "alfa-giulietta",
      "brand": "Alfa Romeo",
      "model": "Giulietta (940)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2010 – 2020",
      "summary": "DNA sürüş modları, zamansız tasarımı ve 1.4 TB / MultiAir / 1.6 JTDm motorlarıyla Türkiye'nin en sevilen Alfa'sı.",
      "image": "assets/images/cars/alfa-giulietta.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 TB 120 HP (+ LPG Uyumlu)",
          "fuel": "LPG",
          "motor": "1.4 L T-Jet Turbo",
          "guc": "120 HP / 215 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.4 L (LPG ~8.0 L)"
        },
        {
          "label": "1.4 MultiAir 170 HP TCT",
          "fuel": "Benzinli",
          "motor": "1.4 L MultiAir Turbo",
          "guc": "170 HP / 250 Nm",
          "sanziman": "6 İleri Manuel / TCT Otomatik",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.6 JTDm-2 105 / 120 HP TCT",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "120 HP / 320 Nm",
          "sanziman": "6 Manuel / 6 TCT Otomatik",
          "tuketim": "4.0 L / 100 km"
        },
        {
          "label": "1.75 TBi Quadrifoglio Verde 240 HP",
          "fuel": "Benzinli",
          "motor": "1.75 L Direkt Enjeksiyon Turbo",
          "guc": "240 HP / 340 Nm",
          "sanziman": "6 İleri TCT Otomatik",
          "tuketim": "7.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 MultiAir / 1.6 JTDm-2",
        "guc": "120 - 170 HP / 320 Nm",
        "sanziman": "6 Manuel / 6 TCT Otomatik",
        "tuketim": "4.0 - 5.8 L / 100 km"
      },
      "pros": [
        "DNA (Dynamic/Natural/All-Weather) modu ile karakter değiştiren sürüş",
        "1.4 TB 120 HP motorun sorunsuzluğu ve LPG uyumu",
        "1.6 JTDm TCT kombinasyonunun yüksek torku ve ekonomisi"
      ],
      "chronics": [
        "MultiAir 170 HP versiyonlarda yanlış yağ kullanımına bağlı MultiAir ünitesi arızası",
        "İç kapı tutamaklarının kırılması ve bagaj kablo tesisatı kopması",
        "Süspansiyon burç ve Z-rot sesleri"
      ],
      "advice": "Sorunsuzluk için 1.6 JTDm 120 HP TCT veya 1.4 TB 120 HP; MultiAir alacaksanız düzenli 0W-30/5W-40 Selenia yağ geçmişini sorun."
    },
    {
      "id": "alfa-mito",
      "brand": "Alfa Romeo",
      "model": "MiTo",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2008 – 2018",
      "summary": "8C Competizione'den esinlenen çerçevesiz kapılı, 3 kapılı sportif B-Hatchback.",
      "image": "assets/images/cars/alfa-mito.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 TB / MultiAir 135 - 170 HP QV",
          "fuel": "Benzinli",
          "motor": "1.4 L Turbo / MultiAir",
          "guc": "135 - 170 HP / 250 Nm",
          "sanziman": "5/6 Manuel / 6 TCT Otomatik",
          "tuketim": "5.6 L / 100 km"
        },
        {
          "label": "1.3 JTDm-2 95 HP",
          "fuel": "Dizel",
          "motor": "1.3 L MultiJet Turbo Dizel",
          "guc": "95 HP / 200 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "3.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 MultiAir / 1.3 JTDm-2",
        "guc": "135 HP / 206 Nm",
        "sanziman": "6 TCT / 5 Manuel",
        "tuketim": "5.5 L / 100 km"
      },
      "pros": [
        "Çerçevesiz spor kapılar ve ikonik 8C ön yüz tasarımı",
        "DNA sürüş modu ile çok çevik şehir içi sürüş",
        "1.3 JTDm'de çok düşük yakıt tüketimi"
      ],
      "chronics": [
        "Direksiyon açı sensörü arızası (Punto platformu ile ortak)",
        "Arka koltukların 3 kapı nedeniyle dar olması",
        "MultiAir modülü yağ hassasiyeti"
      ],
      "advice": "Genç ve tek/iki kişilik kullanım için 1.4 MultiAir 135 HP TCT veya 1.3 JTDm çok keyiflidir."
    },
    {
      "id": "alfa-159",
      "brand": "Alfa Romeo",
      "model": "159 (Sedan / Sportwagon)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2005 – 2011",
      "summary": "Giugiaro imzalı 6 mercekli farlarıyla gelmiş geçmiş en yakışıklı D-Sedan'lardan biri; 1.9 JTDm ve 1.75 TBi ile.",
      "image": "assets/images/cars/alfa-159.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.9 JTDm 150 HP",
          "fuel": "Dizel",
          "motor": "1.9 L 16V Turbo Dizel",
          "guc": "150 HP / 320 Nm",
          "sanziman": "6 İleri Manuel / Q-Tronic Aisin",
          "tuketim": "6.0 L / 100 km"
        },
        {
          "label": "1.75 TBi 200 HP",
          "fuel": "Benzinli",
          "motor": "1.75 L Direkt Enjeksiyon Turbo",
          "guc": "200 HP / 320 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "8.1 L / 100 km"
        },
        {
          "label": "2.4 JTDm 200 / 210 HP Q4",
          "fuel": "Dizel",
          "motor": "2.4 L 5 Silindir Turbo Dizel",
          "guc": "210 HP / 400 Nm",
          "sanziman": "6 Manuel / Q-Tronic",
          "tuketim": "7.0 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.9 JTDm / 1.75 TBi",
        "guc": "150 - 200 HP / 320 Nm",
        "sanziman": "6 İleri Manuel / Q-Tronic",
        "tuketim": "6.0 L / 100 km"
      },
      "pros": [
        "Zamansız, kaslı İtalyan tasarımı ve sürücüye dönük alüminyum orta konsol",
        "Çift salıncaklı ön süspansiyon sayesinde üstün yol tutuş",
        "Aisin Q-Tronic tam otomatik şanzımanın sağlamlığı"
      ],
      "chronics": [
        "1.9 JTDm emme manifoldu swirl flap (kelebek) ve EGR/DPF sorunları",
        "Ağır gövde (1550+ kg) nedeniyle ön salıncak ve direksiyon kutusu aşınması",
        "1.9/2.2 JTS benzinli motorlarda triger zinciri uzaması"
      ],
      "advice": "En ideal seçenek 2008 sonrası makyajlı (hafifletilmiş) 1.9 JTDm Q-Tronic veya nadir bulunan 1.75 TBi'dir."
    },
    {
      "id": "alfa-156",
      "brand": "Alfa Romeo",
      "model": "156 (Sedan / GTA)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1997 – 2005",
      "summary": "1998 Avrupa Yılın Otomobili; gizli arka kapı kolları, Twin Spark motor sesi ve efsane Busso V6 GTA ile.",
      "image": "assets/images/cars/alfa-156.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.6 / 2.0 Twin Spark (120 - 155 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 / 2.0 L 16V Çift Bujili Twin Spark",
          "guc": "120 - 155 HP / 187 Nm",
          "sanziman": "5 İleri Manuel / Selespeed",
          "tuketim": "8.5 - 10.5 L LPG / 100 km"
        },
        {
          "label": "1.9 / 2.4 JTD (115 - 175 HP)",
          "fuel": "Dizel",
          "motor": "1.9 / 2.4 L Common-Rail JTD",
          "guc": "140 - 175 HP / 385 Nm",
          "sanziman": "5 / 6 İleri Manuel",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "3.2 V6 GTA (250 HP)",
          "fuel": "Benzinli",
          "motor": "3.2 L Busso 24V V6",
          "guc": "250 HP / 300 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "12.1 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 / 2.0 Twin Spark / 1.9 JTD",
        "guc": "120 - 155 HP / 187 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "8.5 L / 100 km"
      },
      "pros": [
        "Devir çevirmeyi seven Twin Spark motor sesi ve çok direkt direksiyon",
        "Walter de Silva imzalı ikonik tasarım",
        "Common-rail dizelin öncüsü sağlam JTD motorlar"
      ],
      "chronics": [
        "Twin Spark motorlarda yağ yakma ve 60.000 km'de bir triger/varyatör hassasiyeti",
        "Üst/alt salıncak burçlarının bozuk yollarda çabuk ses yapması",
        "Selespeed yarı otomatik şanzıman pompa arızaları"
      ],
      "advice": "Kesinlikle manuel şanzımanlı, yağ ve triger bakımı düzenli yapılmış 1.6/2.0 TS veya 1.9 JTD alınmalıdır."
    },
    {
      "id": "alfa-147",
      "brand": "Alfa Romeo",
      "model": "147 (Hatchback / GTA)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2000 – 2010",
      "summary": "2001 Avrupa Yılın Otomobili; 156 ile aynı sürüş genlerini kompakt C-Hatchback gövdede sunar.",
      "image": "assets/images/cars/alfa-147.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.6 Twin Spark 105 / 120 HP + LPG",
          "fuel": "LPG",
          "motor": "1.6 L 16V Twin Spark + LPG",
          "guc": "120 HP / 146 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.2 L LPG / 100 km"
        },
        {
          "label": "1.9 JTD / JTDm 115 - 150 HP",
          "fuel": "Dizel",
          "motor": "1.9 L Turbo Dizel",
          "guc": "150 HP / 305 Nm",
          "sanziman": "5 / 6 İleri Manuel",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 Twin Spark + LPG / 1.9 JTDm",
        "guc": "120 HP / 146 Nm",
        "sanziman": "5 İleri Manuel",
        "tuketim": "8.2 L LPG / 100 km"
      },
      "pros": [
        "Sınıfının en iyi direksiyon hissi ve çift salıncaklı ön süspansiyon",
        "Bose ses sistemi ve deri iç mekan gibi zengin donanımlar",
        "Makyajlı (2005+) kasalarda daha modern ön yüz"
      ],
      "chronics": [
        "Twin Spark motorlarda yağ eksiltme ve varyatör sesi",
        "Ön salıncak gıcırtıları",
        "Selespeed şanzıman arızaları"
      ],
      "advice": "Manuel şanzımanlı 2005 sonrası makyajlı 1.6 TS 120 HP LPG veya 1.9 JTDm çok keyifli bütçe sporcusudur."
    },
    {
      "id": "alfa-brera",
      "brand": "Alfa Romeo",
      "model": "Brera / GT (Coupe)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Coupe",
      "years": "2004 – 2010",
      "summary": "Sanat eseri niteliğindeki İtalyan Coupe'ler; Sky Window cam tavanlı Brera ve pratik GT.",
      "image": "assets/images/cars/alfa-brera.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "1.75 TBi 200 HP (Brera)",
          "fuel": "Benzinli",
          "motor": "1.75 L Direkt Enjeksiyon Turbo",
          "guc": "200 HP / 320 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "8.1 L / 100 km"
        },
        {
          "label": "2.0 JTS / 1.9 JTDm (150 - 165 HP GT)",
          "fuel": "Dizel",
          "motor": "1.9 JTDm / 2.0 JTS",
          "guc": "150 - 165 HP / 305 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.1 L / 100 km"
        },
        {
          "label": "3.2 JTS V6 Q4 260 HP",
          "fuel": "Benzinli",
          "motor": "3.2 L V6 Atmosferik",
          "guc": "260 HP / 322 Nm",
          "sanziman": "6 İleri Manuel / Q-Tronic",
          "tuketim": "11.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.75 TBi / 3.2 V6 Q4",
        "guc": "200 HP / 320 Nm",
        "sanziman": "6 İleri Manuel",
        "tuketim": "8.1 L / 100 km"
      },
      "pros": [
        "Gördüğü her yerde baş döndüren konsept-otomobil seviyesinde tasarım",
        "Brera 1.75 TBi'da hafif ön aks sayesinde daha dengeli sürüş",
        "GT'de 320 L kullanışlı bagaj ve 4 kişilik coupe formu"
      ],
      "chronics": [
        "2.2/3.2 JTS motorlarda triger zinciri ve yakıt tüketimi",
        "Çerçevesiz cam fitillerinden yüksek hızda rüzgar sesi",
        "Kaporta ve far yedek parçalarının pahalı olması"
      ],
      "advice": "Koleksiyon değeri en yüksek olanlar 1.75 TBi Brera ve 3.2 V6 Busso motorlu GT modelleridir."
    },
    {
      "id": "alfa-4c",
      "brand": "Alfa Romeo",
      "model": "4C (Coupe / Spider)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Spor Coupe",
      "years": "2013 – 2020",
      "summary": "Sadece 895 kg ağırlığında, karbon fiber monokok şasili, ortadan motorlu safkan İtalyan süper spor.",
      "image": "assets/images/cars/alfa-4c.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "1.75 TBi Turbo 240 HP TCT",
          "fuel": "Benzinli",
          "motor": "1.75 L Alüminyum Ortadan Turbo",
          "guc": "240 HP / 350 Nm",
          "sanziman": "6 İleri TCT Çift Kavrama (RWD)",
          "tuketim": "6.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.75 L Ortadan Turbo",
        "guc": "240 HP / 350 Nm",
        "sanziman": "6 İleri TCT (895 kg)",
        "tuketim": "6.8 L / 100 km (0-100: 4.5 sn)"
      },
      "pros": [
        "Karbon fiber şasi ve 895 kg boş ağırlıkla 4.5 sn 0-100 km/s",
        "Hidroliksiz saf mekanik direksiyon ile pist odaklı sürüş hissi",
        "Yüksek koleksiyon ve yatırım değeri"
      ],
      "chronics": [
        "Hidrolik/elektrik destekli direksiyon olmaması (parkta çok ağır)",
        "110 litrelik küçük bagaj ve yüksek kabin gürültüsü",
        "Günlük konfor yerine pist/hafta sonu odaklı sert süspansiyon"
      ],
      "advice": "Koleksiyon ve hafta sonu pist sürüşü için eşsiz bir analog süper otomobildir."
    },
    {
      "id": "ferrari-sf90",
      "brand": "Ferrari",
      "model": "SF90 Stradale / XX",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Plug-In Hibrit",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2019 – Güncel",
      "summary": "Ferrari'nin ilk seri üretim PHEV süper otomobili; 4.0 V8 Twin-Turbo + 3 elektrik motoruyla toplam 1000 HP.",
      "image": "assets/images/cars/ferrari-sf90.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "4.0 V8 PHEV 1000 HP (AWD)",
          "fuel": "Hibrit",
          "motor": "4.0 L V8 Twin-Turbo + 3 Elektrik Motoru",
          "guc": "1000 HP / 800 Nm",
          "sanziman": "8 İleri F1 DCT Otomatik",
          "tuketim": "2.5 sn (0-100 km/s) / 25 km EV"
        },
        {
          "label": "SF90 XX Stradale 1030 HP",
          "fuel": "Hibrit",
          "motor": "4.0 L V8 Twin-Turbo + 3 e-Motor",
          "guc": "1030 HP / 804 Nm",
          "sanziman": "8 İleri F1 DCT",
          "tuketim": "2.3 sn (0-100 km/s)"
        }
      ],
      "specs": {
        "motor": "4.0 V8 Twin-Turbo + 3 e-Motor",
        "guc": "1000 HP / 800 Nm",
        "sanziman": "8 İleri F1 DCT (AWD)",
        "tuketim": "0-100: 2.5 sn | 340 km/s"
      },
      "pros": [
        "1000 HP güç ve ön akstaki 2 elektrik motoruyla nefes kesen çekiş",
        "eDrive modunda 25 km tamamen sessiz elektrikli sürüş",
        "Assetto Fiorano paketiyle karbon fiber ve titanyum hafifletme"
      ],
      "chronics": [
        "Karmaşık yüksek voltaj hibrit bataryasının uzun süre hareketsiz kalmaya karşı hassasiyeti",
        "74 litrelik çok küçük ön bagaj",
        "Direksiyon üzeri dokunmatik kontrollerin alışma süresi"
      ],
      "advice": "Pist odaklı kullanım için Assetto Fiorano paketli SF90 Stradale tercih edilmelidir."
    },
    {
      "id": "ferrari-296",
      "brand": "Ferrari",
      "model": "296 GTB / GTS",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Plug-In Hibrit",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2022 – Güncel",
      "summary": "120° V6 Twin-Turbo ve elektrik motoruyla 830 HP üreten, arkadan itişli çeviklik abidesi.",
      "image": "assets/images/cars/ferrari-296.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "3.0 V6 PHEV 830 HP (RWD)",
          "fuel": "Hibrit",
          "motor": "3.0 L 120° V6 Twin-Turbo + MGU-K",
          "guc": "830 HP / 740 Nm",
          "sanziman": "8 İleri F1 DCT (Arkadan İtiş)",
          "tuketim": "2.9 sn (0-100 km/s) / 25 km EV"
        }
      ],
      "specs": {
        "motor": "3.0 L 120° V6 + Elektrik Motoru",
        "guc": "830 HP / 740 Nm",
        "sanziman": "8 İleri F1 DCT (RWD)",
        "tuketim": "0-100: 2.9 sn | 330 km/s"
      },
      "pros": [
        "8500 devir çeviren 'Piccolo V12' lakaplı büyüleyici V6 egzoz sesi",
        "Kısa aks mesafesiyle SF90'dan bile daha çevik ve eğlenceli şasi",
        "830 HP arkadan itişle safkan Ferrari sürüş keyfi"
      ],
      "chronics": [
        "Batarya şarjının sürekli takip edilmesi gerekliliği (şarj cihazı önerilir)",
        "Sadece 2 kişilik kokpit ve sınırlı eşya alanı",
        "Yüksek karbon seramik fren bakım maliyeti"
      ],
      "advice": "Modern Ferrari'ler arasında sürüş hissi ve ses açısından en çok övülen modeldir."
    },
    {
      "id": "ferrari-roma",
      "brand": "Ferrari",
      "model": "Roma / Roma Spider",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "GT Coupe",
      "years": "2020 – Güncel",
      "summary": "'La Nuova Dolce Vita' felsefesiyle tasarlanan, 620 HP V8 motorlu zarif 2+2 Grand Tourer.",
      "image": "assets/images/cars/ferrari-roma.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "3.9 V8 Bi-Turbo 620 HP",
          "fuel": "Benzinli",
          "motor": "3.9 L F154 V8 Twin-Turbo",
          "guc": "620 HP / 760 Nm",
          "sanziman": "8 İleri F1 DCT",
          "tuketim": "11.2 L / 100 km (0-100: 3.4 sn)"
        }
      ],
      "specs": {
        "motor": "3.9 L V8 Twin-Turbo",
        "guc": "620 HP / 760 Nm",
        "sanziman": "8 İleri F1 DCT",
        "tuketim": "0-100: 3.4 sn | 320 km/s"
      },
      "pros": [
        "Klasik ve zamansız İtalyan GT tasarımı",
        "Günlük kullanıma uygun konforlu süspansiyon ve 272 L bagaj",
        "Ödüllü 3.9 V8 Twin-Turbo motorun anlık tepkisi"
      ],
      "chronics": [
        "Arka '+2' koltukların yalnızca çocuk veya çanta için uygun olması",
        "Dokunmatik direksiyon tuşlarının hassasiyeti",
        "Şehir içi yoğun trafikte yüksek yakıt tüketimi"
      ],
      "advice": "Hem uzun yol GT konforu hem Ferrari prestiji arayanlar için en zarif seçenektir."
    },
    {
      "id": "ferrari-purosangue",
      "brand": "Ferrari",
      "model": "Purosangue",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "Süper SUV",
      "years": "2023 – Güncel",
      "summary": "Ferrari'nin ilk 4 kapılı, 4 koltuklu modeli; 6.5 L atmosferik V12 ile 725 HP güç.",
      "image": "assets/images/cars/ferrari-purosangue.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "6.5 V12 Atmosferik 725 HP (AWD)",
          "fuel": "Benzinli",
          "motor": "6.5 L F140IA Atmosferik V12",
          "guc": "725 HP / 716 Nm",
          "sanziman": "8 İleri F1 DCT (AWD)",
          "tuketim": "17.3 L / 100 km (0-100: 3.3 sn)"
        }
      ],
      "specs": {
        "motor": "6.5 L Atmosferik V12",
        "guc": "725 HP / 716 Nm",
        "sanziman": "8 İleri F1 DCT (AWD)",
        "tuketim": "0-100: 3.3 sn | 310+ km/s"
      },
      "pros": [
        "Rakiplerinin aksine turbo/hibrit değil safkan 6.5 L atmosferik V12 motor",
        "Multimatic aktif süspansiyon ile virajlarda sıfır gövde yatması",
        "Ters açılan arka kapılar ve 473 L bagaj"
      ],
      "chronics": [
        "Çok yüksek yakıt tüketimi (şehir içi 22+ L)",
        "Uzun bekleme listeleri ve yüksek opsiyon fiyatları",
        "4 kişilik sabit koltuk düzeni"
      ],
      "advice": "V12 motorlu tek süper SUV olmasıyla şimdiden koleksiyon statüsündedir."
    },
    {
      "id": "ferrari-812",
      "brand": "Ferrari",
      "model": "812 Superfast / 12Cilindri",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "V12 GT",
      "years": "2017 – Güncel",
      "summary": "9500 devir çevirebilen 6.5 L atmosferik V12 motorlu önden motorlu Ferrari amiral gemisi.",
      "image": "assets/images/cars/ferrari-812.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "812 Superfast 6.5 V12 (800 HP)",
          "fuel": "Benzinli",
          "motor": "6.5 L Atmosferik V12",
          "guc": "800 HP / 718 Nm",
          "sanziman": "7 İleri F1 DCT",
          "tuketim": "14.9 L / 100 km (0-100: 2.9 sn)"
        },
        {
          "label": "12Cilindri / Competizione (830 HP)",
          "fuel": "Benzinli",
          "motor": "6.5 L Atmosferik V12 (9500 rpm)",
          "guc": "830 HP / 678 Nm",
          "sanziman": "8 İleri F1 DCT",
          "tuketim": "15.5 L / 100 km (0-100: 2.9 sn)"
        }
      ],
      "specs": {
        "motor": "6.5 L Atmosferik V12",
        "guc": "800 - 830 HP / 718 Nm",
        "sanziman": "7 / 8 İleri F1 DCT",
        "tuketim": "0-100: 2.9 sn | 340 km/s"
      },
      "pros": [
        "Otomotiv tarihinin en iyi ses çıkaran atmosferik V12 motorlarından biri",
        "4 tekerlekten yönlendirme (PCV) ile şaşırtıcı çeviklik",
        "Yüksek koleksiyon ve yatırım değeri"
      ],
      "chronics": [
        "800+ HP gücün yalnızca arka tekerleklere aktarılması (ıslakta dikkat gerektirir)",
        "Yüksek yakıt ve lastik maliyeti",
        "Uzun ön burun nedeniyle otopark rampalarında hassasiyet"
      ],
      "advice": "Saf atmosferik V12 deneyimi arayan koleksiyonerler için zirvedir."
    },
    {
      "id": "lamborghini-revuelto",
      "brand": "Lamborghini",
      "model": "Revuelto",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Plug-In Hibrit",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2023 – Güncel",
      "summary": "Aventador'un halefi; 6.5 L atmosferik V12 ve 3 elektrik motoruyla 1015 HP üreten yeni amiral gemisi.",
      "image": "assets/images/cars/lamborghini-revuelto.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "6.5 V12 PHEV 1015 HP (AWD)",
          "fuel": "Hibrit",
          "motor": "6.5 L Atmosferik V12 + 3 e-Motor",
          "guc": "1015 HP / 807+ Nm",
          "sanziman": "8 İleri Çift Kavrama Otomatik",
          "tuketim": "2.5 sn (0-100 km/s) | 350+ km/s"
        }
      ],
      "specs": {
        "motor": "6.5 L V12 + 3 Elektrik Motoru",
        "guc": "1015 HP",
        "sanziman": "8 İleri DCT (AWD)",
        "tuketim": "0-100: 2.5 sn | 350+ km/s"
      },
      "pros": [
        "9500 devire ulaşan V12 çığlığı + 1015 HP hibrit ivmelenme",
        "Tamamen karbon fiber 'Monofuselage' şasi",
        "Önceki tek kavramalı ISR'nin yerine akıcı 8 ileri çift kavrama şanzıman"
      ],
      "chronics": [
        "Makas kapılar ve çok geniş gövde nedeniyle dar park yerlerinde zorluk",
        "Elektrikli menzilin sadece ~10 km ile sınırlı olması",
        "Çok sınırlı bagaj ve kabin saklama alanı"
      ],
      "advice": "V12 sesini kaybetmeden modern çift kavramalı şanzıman konforu sunan en radikal Lamborghini'dir."
    },
    {
      "id": "lamborghini-huracan",
      "brand": "Lamborghini",
      "model": "Huracán (EVO / Tecnica / STO)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2014 – 2024",
      "summary": "5.2 L atmosferik V10 motoru, keskin LDF çift kavrama şanzımanı ve günlük sürülebilirliğiyle efsane.",
      "image": "assets/images/cars/lamborghini-huracan.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "EVO / Tecnica 5.2 V10 (640 HP)",
          "fuel": "Benzinli",
          "motor": "5.2 L Atmosferik V10",
          "guc": "640 HP / 600 Nm",
          "sanziman": "7 İleri LDF Çift Kavrama (RWD / AWD)",
          "tuketim": "13.7 L / 100 km (0-100: 2.9 sn)"
        },
        {
          "label": "Sterrato / STO 5.2 V10 (610 - 640 HP)",
          "fuel": "Benzinli",
          "motor": "5.2 L Atmosferik V10",
          "guc": "610 - 640 HP / 565 Nm",
          "sanziman": "7 İleri LDF Çift Kavrama",
          "tuketim": "14.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "5.2 L Atmosferik V10",
        "guc": "640 HP / 600 Nm",
        "sanziman": "7 İleri LDF DCT",
        "tuketim": "0-100: 2.9 sn | 325 km/s"
      },
      "pros": [
        "Atmosferik 5.2 V10 motorun 8500 devirdeki benzersiz melodisi ve sağlamlığı",
        "Audi R8 ile ortak mekanik altyapı sayesinde süper spor sınıfında yüksek güvenilirlik",
        "LDVI akıllı sürüş dinamikleri sistemi"
      ],
      "chronics": [
        "Uzun boylu sürücüler için dar tavan ve sınırlı görüş açısı",
        "100 litrelik küçük ön bagaj",
        "STO versiyonunda çok sert pist süspansiyonu"
      ],
      "advice": "Hem yol hem pist için Tecnica veya EVO RWD; koleksiyon için STO seçilmelidir."
    },
    {
      "id": "lamborghini-urus",
      "brand": "Lamborghini",
      "model": "Urus (Performante / SE)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Plug-In Hibrit",
      "isSuv": true,
      "segment": "Süper SUV",
      "years": "2018 – Güncel",
      "summary": "666 HP Performante ve 800 HP PHEV SE seçenekleriyle dünyanın en popüler süper SUV'u.",
      "image": "assets/images/cars/lamborghini-urus.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "4.0 V8 Twin-Turbo 650 / 666 HP",
          "fuel": "Benzinli",
          "motor": "4.0 L V8 Çift Turbo",
          "guc": "666 HP / 850 Nm",
          "sanziman": "8 İleri ZF Otomatik (AWD)",
          "tuketim": "14.1 L / 100 km (0-100: 3.3 sn)"
        },
        {
          "label": "Urus SE 4.0 V8 PHEV 800 HP",
          "fuel": "Hibrit",
          "motor": "4.0 L V8 Twin-Turbo + Elektrik Motoru",
          "guc": "800 HP / 950 Nm",
          "sanziman": "8 İleri Otomatik (AWD)",
          "tuketim": "0-100: 3.4 sn | 60 km EV"
        }
      ],
      "specs": {
        "motor": "4.0 V8 Twin-Turbo / PHEV",
        "guc": "666 - 800 HP / 950 Nm",
        "sanziman": "8 İleri Otomatik (AWD)",
        "tuketim": "0-100: 3.3 sn | 312 km/s"
      },
      "pros": [
        "5 kişilik geniş kabin ve 616 L bagaj ile günlük kullanılabilen tek Lamborghini",
        "440 mm dev karbon seramik ön fren diskleri",
        "Her zeminde (Strada, Sport, Corsa, Sabbia) yüksek performans"
      ],
      "chronics": [
        "Yüksek ağırlık (2.2 ton) nedeniyle lastik ve fren aşınması",
        "23 inç jantlı versiyonlarda bozuk yollarda sertlik",
        "Yüksek yakıt tüketimi"
      ],
      "advice": "Günlük lüks ve ekstrem performans için Urus SE 800 HP veya Performante öne çıkar."
    },
    {
      "id": "lamborghini-aventador",
      "brand": "Lamborghini",
      "model": "Aventador (S / SVJ)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2011 – 2022",
      "summary": "6.5 L atmosferik V12 motoru, makas kapıları ve savaş uçağı tasarımıyla modern poster ikonu.",
      "image": "assets/images/cars/lamborghini-aventador.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "6.5 V12 (LP700 / S 740 HP)",
          "fuel": "Benzinli",
          "motor": "6.5 L Atmosferik V12",
          "guc": "700 - 740 HP / 690 Nm",
          "sanziman": "7 İleri ISR Otomatik (AWD)",
          "tuketim": "16.0 L / 100 km (0-100: 2.9 sn)"
        },
        {
          "label": "SVJ 6.5 V12 (770 HP)",
          "fuel": "Benzinli",
          "motor": "6.5 L Atmosferik V12 + ALA 2.0",
          "guc": "770 HP / 720 Nm",
          "sanziman": "7 İleri ISR (AWD)",
          "tuketim": "17.0 L / 100 km (0-100: 2.8 sn)"
        }
      ],
      "specs": {
        "motor": "6.5 L Atmosferik V12",
        "guc": "740 - 770 HP / 720 Nm",
        "sanziman": "7 İleri ISR (AWD)",
        "tuketim": "0-100: 2.8 sn | 350+ km/s"
      },
      "pros": [
        "Eşi benzeri olmayan dramatik görünüm ve safkan V12 egzoz patlamaları",
        "Karbon fiber monokok şasi",
        "SVJ versiyonunun yüksek koleksiyon değeri"
      ],
      "chronics": [
        "Tek kavramalı ISR şanzımanın düşük hızlarda sert ve sarsıntılı vites geçişleri",
        "Şehir içi trafikte debriyaj ısınması",
        "Çok dar arka görüş ve ağır manevra"
      ],
      "advice": "Safkan V12 koleksiyonu için Aventador S veya sınırlı üretim SVJ eşsizdir."
    },
    {
      "id": "bugatti-chiron",
      "brand": "Bugatti",
      "model": "Chiron / Super Sport",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2016 – 2024",
      "summary": "8.0 L W16 Quad-Turbo motoruyla 1500 - 1600 HP üreten, 490 km/s hıza ulaşabilen mühendislik harikası.",
      "image": "assets/images/cars/bugatti-chiron.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "Chiron 8.0 W16 (1500 HP)",
          "fuel": "Benzinli",
          "motor": "8.0 L W16 Dört Turbolu",
          "guc": "1500 HP / 1600 Nm",
          "sanziman": "7 İleri Ricardo Çift Kavrama (AWD)",
          "tuketim": "22.5 L / 100 km (0-100: 2.4 sn)"
        },
        {
          "label": "Super Sport 300+ (1600 HP)",
          "fuel": "Benzinli",
          "motor": "8.0 L W16 Quad-Turbo",
          "guc": "1600 HP / 1600 Nm",
          "sanziman": "7 İleri DCT (AWD)",
          "tuketim": "0-100: 2.4 sn | 440 - 490 km/s"
        }
      ],
      "specs": {
        "motor": "8.0 L W16 Quad-Turbo",
        "guc": "1500 - 1600 HP / 1600 Nm",
        "sanziman": "7 İleri DCT (AWD)",
        "tuketim": "0-100: 2.4 sn | 420+ km/s"
      },
      "pros": [
        "400 km/s üzerinde bile şaşırtıcı stabilite ve lüks GT konforu",
        "10 radyatörlü olağanüstü soğutma ve el işçiliği iç mekan",
        "304.77 mph (490.48 km/s) hız rekoru mirası"
      ],
      "chronics": [
        "Yıllık bakım, özel Michelin lastikler ve sigorta maliyetlerinin astronomik olması",
        "Tam gazda 100 litrelik deponun ~9 dakikada tükenmesi",
        "Sadece 500 adetle sınırlı üretim"
      ],
      "advice": "Otomobil tarihinin zirve W16 hiper otomobili olarak mutlak bir koleksiyon başyapıtıdır."
    },
    {
      "id": "bugatti-tourbillon",
      "brand": "Bugatti",
      "model": "Tourbillon",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2026 – Güncel",
      "summary": "Cosworth imzalı 8.3 L atmosferik V16 ve 3 elektrik motoruyla 1800 HP üreten yeni nesil Bugatti.",
      "image": "assets/images/cars/bugatti-tourbillon.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "8.3 V16 Atmosferik + 3 e-Motor (1800 HP)",
          "fuel": "Hibrit",
          "motor": "8.3 L Atmosferik V16 (9000 rpm) + 800 HP e-Axle",
          "guc": "1800 HP",
          "sanziman": "8 İleri Çift Kavrama (AWD)",
          "tuketim": "0-100: 2.0 sn | 445 km/s"
        }
      ],
      "specs": {
        "motor": "8.3 L Atmosferik V16 + 3 e-Motor",
        "guc": "1800 HP",
        "sanziman": "8 İleri DCT (AWD)",
        "tuketim": "0-100: 2.0 sn | 445 km/s"
      },
      "pros": [
        "İsviçre mekanik saat işçiliğinden ilham alan tamamen analog titanyum kadranlar",
        "Hibrit bataryaya rağmen Chiron'dan daha hafif toplam ağırlık (1995 kg)",
        "60 km tamamen elektrikli sessiz sürüş"
      ],
      "chronics": [
        "Sadece 250 adet üretilecek olması",
        "Ultra karmaşık V16 + yüksek voltaj hibrit altyapı",
        "Çok yüksek satın alma ve bakım bedeli"
      ],
      "advice": "Ekranların olmadığı, mekanik saat gibi yaşlanmayacak yeni nesil hiper otomobil zirvesidir."
    },
    {
      "id": "bugatti-veyron",
      "brand": "Bugatti",
      "model": "Veyron 16.4 (Super Sport)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2005 – 2015",
      "summary": "400 km/s barajını aşan ilk seri üretim otomobil; 1001 - 1200 HP W16 motorlu 21. yüzyıl ikonu.",
      "image": "assets/images/cars/bugatti-veyron.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "16.4 (1001 HP) / Super Sport (1200 HP)",
          "fuel": "Benzinli",
          "motor": "8.0 L W16 Quad-Turbo",
          "guc": "1001 - 1200 HP / 1500 Nm",
          "sanziman": "7 İleri DSG Çift Kavrama (AWD)",
          "tuketim": "24.1 L / 100 km (0-100: 2.5 sn)"
        }
      ],
      "specs": {
        "motor": "8.0 L W16 Quad-Turbo",
        "guc": "1001 - 1200 HP / 1500 Nm",
        "sanziman": "7 İleri DSG (AWD)",
        "tuketim": "0-100: 2.5 sn | 407 - 431 km/s"
      },
      "pros": [
        "Hiper otomobil çağını başlatan tarihi mühendislik dönüm noktası",
        "Her hızda zahmetsiz ve güvenli yol tutuş",
        "Sürekli artan koleksiyon değeri"
      ],
      "chronics": [
        "Özel Pax lastiklerin jantla birlikte değiştirilmesi gerekliliği (çok yüksek maliyet)",
        "Ağır gövde (1888 kg)",
        "Yıllık fabrika servis zorunluluğu"
      ],
      "advice": "Modern otomotiv tarihinin en önemli koleksiyon parçalarından biridir."
    },
    {
      "id": "mclaren-750s",
      "brand": "McLaren",
      "model": "750S / 720S",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2017 – Güncel",
      "summary": "Karbon fiber Monocage II şasi, elektro-hidrolik direksiyon ve 750 HP V8 Twin-Turbo ile sınıfının en hafifi.",
      "image": "assets/images/cars/mclaren-750s.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "720S 4.0 V8 Twin-Turbo (720 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 L M840T V8 Twin-Turbo",
          "guc": "720 HP / 770 Nm",
          "sanziman": "7 İleri SSG Çift Kavrama (RWD)",
          "tuketim": "12.2 L / 100 km (0-100: 2.9 sn)"
        },
        {
          "label": "750S 4.0 V8 Twin-Turbo (750 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 L M840T V8 Twin-Turbo",
          "guc": "750 HP / 800 Nm",
          "sanziman": "7 İleri SSG (1277 kg kuru)",
          "tuketim": "0-100: 2.8 sn | 332 km/s"
        }
      ],
      "specs": {
        "motor": "4.0 L V8 Twin-Turbo",
        "guc": "720 - 750 HP / 800 Nm",
        "sanziman": "7 İleri SSG (RWD)",
        "tuketim": "0-100: 2.8 sn | 332 km/s"
      },
      "pros": [
        "Rakiplerinden 150-200 kg daha hafif karbon fiber gövde",
        "Proactive Chassis Control hidrolik süspansiyonla hem pistte sert hem yolda konforlu",
        "Elektro-hidrolik direksiyonla rakipsiz yol geri bildirimi"
      ],
      "chronics": [
        "Erken 720S modellerde akü ve elektronik sensör uyarıları",
        "Sıradan V8'lere göre daha az dramatik egzoz sesi (750S'te iyileştirildi)",
        "Kelebek kapıların dar alanlarda açılma açısı"
      ],
      "advice": "Düz çizgi hızlanması ve hafiflik arayanlar için 750S / 720S kendi sınıfının referansıdır."
    },
    {
      "id": "mclaren-artura",
      "brand": "McLaren",
      "model": "Artura (Coupe / Spider)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Plug-In Hibrit",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2022 – Güncel",
      "summary": "Yeni MCLA karbon şasi üzerinde 3.0 V6 Twin-Turbo ve elektrik motoruyla 700 HP üreten hafif PHEV.",
      "image": "assets/images/cars/mclaren-artura.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "3.0 V6 PHEV 680 / 700 HP",
          "fuel": "Hibrit",
          "motor": "3.0 L 120° V6 Twin-Turbo + Axial Flux e-Motor",
          "guc": "700 HP / 720 Nm",
          "sanziman": "8 İleri SSG Çift Kavrama (RWD)",
          "tuketim": "0-100: 3.0 sn | 33 km EV"
        }
      ],
      "specs": {
        "motor": "3.0 L V6 Twin-Turbo + e-Motor",
        "guc": "700 HP / 720 Nm",
        "sanziman": "8 İleri SSG (RWD)",
        "tuketim": "0-100: 3.0 sn | 330 km/s"
      },
      "pros": [
        "Hibrit bataryaya rağmen sadece ~1498 kg ağırlık",
        "33 km sessiz elektrikli sürüş (geri vites elektrik motoruyla sağlanır)",
        "2025 güncellemesiyle 700 HP güç ve gelişmiş şanzıman hızı"
      ],
      "chronics": [
        "İlk üretim serilerinde yazılım ve elektrikli sistem güncellemeleri",
        "Apple CarPlay ve multimedya tepkilerinin basit kalması",
        "Ön aks kaldırma (nose lift) opsiyonunun şart olması"
      ],
      "advice": "2025 model yılı ve sonrası 700 HP güncellemeli Artura Spider/Coupe çok daha olgunlaşmıştır."
    },
    {
      "id": "mclaren-p1",
      "brand": "McLaren",
      "model": "P1",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2013 – 2015",
      "summary": "'Holy Trinity' (Kutsal Üçlü) efsanesinin üyesi; 3.8 V8 Twin-Turbo + elektrik motoruyla 916 HP.",
      "image": "assets/images/cars/mclaren-p1.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "3.8 V8 Hibrit (916 HP)",
          "fuel": "Hibrit",
          "motor": "3.8 L M838TQ V8 Twin-Turbo + IPAS e-Motor",
          "guc": "916 HP / 900 Nm",
          "sanziman": "7 İleri SSG (RWD)",
          "tuketim": "0-100: 2.8 sn | 350 km/s"
        }
      ],
      "specs": {
        "motor": "3.8 L V8 Twin-Turbo + e-Motor",
        "guc": "916 HP / 900 Nm",
        "sanziman": "7 İleri SSG (RWD)",
        "tuketim": "0-100: 2.8 sn | 350 km/s"
      },
      "pros": [
        "Race modunda 50 mm alçalan gövde ve 600 kg yere basma kuvveti (downforce)",
        "1395 kg kuru ağırlıkla F1 teknolojisi",
        "Sadece 375 adet üretilmiş efsanevi koleksiyon değeri"
      ],
      "chronics": [
        "Yüksek voltaj batarya paketinin yaşa bağlı değişim maliyeti",
        "Günlük şehir içi sürüş için fazla ekstrem süspansiyon",
        "Çok düşük taban yüksekliği"
      ],
      "advice": "LaFerrari ve 918 Spyder ile birlikte modern hiper otomobil tarihinin 3 efsanesinden biridir."
    },
    {
      "id": "lotus-emira",
      "brand": "Lotus",
      "model": "Emira",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Spor Coupe",
      "years": "2022 – Güncel",
      "summary": "Lotus'un son içten yanmalı spor otomobili; 3.5 V6 Supercharged (manuel) ve AMG 2.0 Turbo (DCT) seçenekleriyle.",
      "image": "assets/images/cars/lotus-emira.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "2.0 Turbo i4 (360 / 400 HP AMG)",
          "fuel": "Benzinli",
          "motor": "2.0 L Mercedes-AMG M139 Turbo",
          "guc": "360 - 400 HP / 430 Nm",
          "sanziman": "8 İleri DCT Otomatik",
          "tuketim": "9.2 L / 100 km (0-100: 4.3 sn)"
        },
        {
          "label": "3.5 V6 Supercharged (400 HP)",
          "fuel": "Benzinli",
          "motor": "3.5 L Toyota 2GR-FE + Edelbrock Kompresör",
          "guc": "400 HP / 420 Nm",
          "sanziman": "6 İleri Açık Mekanizmalı Manuel / Otomatik",
          "tuketim": "11.3 L / 100 km (0-100: 4.3 sn)"
        }
      ],
      "specs": {
        "motor": "3.5 V6 Supercharged / 2.0 Turbo",
        "guc": "400 HP / 420 Nm",
        "sanziman": "6 Manuel / 8 DCT",
        "tuketim": "0-100: 4.3 sn | 290 km/s"
      },
      "pros": [
        "Hidrolik direksiyon ve ortadan motorlu şasi ile safkan analog sürüş hissi",
        "V6 manuel versiyonda açıkta görünen vites mekanizması ve kompresör sesi",
        "Evora/Elise'e göre çok daha kaliteli ve modern iç mekan"
      ],
      "chronics": [
        "İngiliz üretimine özgü nadir trim ve sensör uyarıları",
        "151 L arka + 208 L koltuk arkası sınırlı bagaj alanı",
        "Servis ağının Türkiye'de kısıtlı olması"
      ],
      "advice": "Saf sürüş tutkunları için 6 ileri manuel 3.5 V6 Supercharged; günlük kolaylık için 2.0 Turbo DCT seçin."
    },
    {
      "id": "lotus-eletre",
      "brand": "Lotus",
      "model": "Eletre (Hyper-SUV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli SUV",
      "years": "2023 – Güncel",
      "summary": "Lotus'un ilk elektrikli Hyper-SUV'u; 800V mimari, 905 HP'ye varan güç ve 600 km menzil.",
      "image": "assets/images/cars/lotus-eletre.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Eletre / Eletre S (603 HP AWD)",
          "fuel": "Elektrikli",
          "motor": "Çift Elektrik Motoru (112 kWh)",
          "guc": "603 HP / 710 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "21.5 kWh / 100 km (~600 km WLTP)"
        },
        {
          "label": "Eletre R (905 HP Hyper-SUV)",
          "fuel": "Elektrikli",
          "motor": "Çift Elektrik Motoru + 2 Vites Arka",
          "guc": "905 HP / 985 Nm",
          "sanziman": "2 İleri Otomatik (AWD)",
          "tuketim": "0-100: 2.95 sn | ~490 km WLTP"
        }
      ],
      "specs": {
        "motor": "112 kWh Çift Elektrik Motoru",
        "guc": "603 - 905 HP / 985 Nm",
        "sanziman": "Otomatik (AWD)",
        "tuketim": "0-100: 2.95 sn | 600 km WLTP"
      },
      "pros": [
        "355 kW DC ultra hızlı şarj ile %10-%80 arası sadece 20 dakika",
        "Aktif havalı süspansiyon, LiDAR sensörler ve KEF Reference 2160W ses sistemi",
        "Eletre R'da 2.95 sn 0-100 km/s süper spor ivmelenme"
      ],
      "chronics": [
        "2.5 tonun üzerindeki yüksek boş ağırlık",
        "5.1 metrelik uzunluk ve 2.13 m genişlikle dar sokaklarda boyut hissi",
        "Klasik hafif Lotus felsefesinden farklı ağır SUV karakteri"
      ],
      "advice": "Menzil ve lüks dengesi için Eletre S (600 km); ekstrem hızlanma için Eletre R seçilmelidir."
    },
    {
      "id": "lotus-evija",
      "brand": "Lotus",
      "model": "Evija",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2023 – Güncel",
      "summary": "4 elektrik motoruyla 2039 PS (2000+ HP) üreten, Venturi tünelli tam elektrikli İngiliz hiper otomobili.",
      "image": "assets/images/cars/lotus-evija.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Quad-Motor 2039 PS (93 kWh)",
          "fuel": "Elektrikli",
          "motor": "4 Bağımsız Elektrik Motoru",
          "guc": "2039 PS / 1704 Nm",
          "sanziman": "4 Tekerlekten Bağımsız Tork Yönlendirme",
          "tuketim": "0-300 km/s: < 9 sn | 350 km/s"
        }
      ],
      "specs": {
        "motor": "4 Bağımsız Elektrik Motoru",
        "guc": "2039 PS / 1704 Nm",
        "sanziman": "Tek Oranlı (AWD)",
        "tuketim": "0-300: < 9 sn | 350 km/s"
      },
      "pros": [
        "Elektrikli hiper otomobile göre sadece ~1887 kg hafif karbon şasi",
        "Gövde içinden geçen aerodinamik Venturi tünelleri",
        "130 adetle sınırlı üretim"
      ],
      "chronics": [
        "Pistte tam güç kullanımda bataryanın hızlı tükenmesi",
        "İçten yanmalı hiper otomobillerdeki motor sesi duygusunun olmaması",
        "Çok sınırlı üretim ve yüksek fiyat"
      ],
      "advice": "Dünyanın en güçlü seri üretim elektrikli hiper otomobillerinden biri olarak koleksiyonluktur."
    },
    {
      "id": "pagani-huayra",
      "brand": "Pagani",
      "model": "Huayra (BC / R)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2012 – 2023",
      "summary": "Horacio Pagani'nin rüzgar tanrısı; AMG 6.0 V12 Bi-Turbo ve aktif aero kanatçıklarla yürüyen sanat eseri.",
      "image": "assets/images/cars/pagani-huayra.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "Huayra / BC 6.0 V12 Twin-Turbo",
          "fuel": "Benzinli",
          "motor": "6.0 L Mercedes-AMG M158 V12 Bi-Turbo",
          "guc": "730 - 800 HP / 1100 Nm",
          "sanziman": "7 İleri Xtrac Sıralı Otomatik (RWD)",
          "tuketim": "0-100: 2.8 sn | 383 km/s"
        },
        {
          "label": "Huayra R 6.0 V12 Atmosferik (850 HP)",
          "fuel": "Benzinli",
          "motor": "6.0 L HWA Atmosferik V12 (9000 rpm)",
          "guc": "850 HP / 750 Nm",
          "sanziman": "6 İleri Sıralı Yarış Şanzımanı",
          "tuketim": "1050 kg kuru (Pist)"
        }
      ],
      "specs": {
        "motor": "6.0 L AMG V12 Bi-Turbo",
        "guc": "730 - 800 HP / 1100 Nm",
        "sanziman": "7 İleri Xtrac Sıralı (RWD)",
        "tuketim": "0-100: 2.8 sn | 383 km/s"
      },
      "pros": [
        "Karbo-titanyum şasi sayesinde sadece 1350 kg (BC'de 1218 kg) ağırlık",
        "Her biri titanyumdan işlenmiş 1400+ özel cıvata ve saat ustalığı kokpit",
        "4 köşede bağımsız çalışan aktif aerodinamik flaplar"
      ],
      "chronics": [
        "Tek kavramalı Xtrac sıralı şanzımanın düşük hızlarda mekanik sertliği",
        "Yan aynaların ve her parçanın milyonluk özel el işçiliği maliyeti",
        "Çok sınırlı üretim adedi"
      ],
      "advice": "Otomobili bir sanat eseri olarak gören koleksiyonerler için Huayra BC zirvedir."
    },
    {
      "id": "pagani-utopia",
      "brand": "Pagani",
      "model": "Utopia",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2023 – Güncel",
      "summary": "Hibrit ve ağır bataryalara karşı duran, 1280 kg ağırlığında, 7 ileri manuel şanzımanlı 864 HP V12.",
      "image": "assets/images/cars/pagani-utopia.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "6.0 V12 Bi-Turbo 864 HP (Manuel / Xtrac)",
          "fuel": "Benzinli",
          "motor": "6.0 L AMG V12 Twin-Turbo",
          "guc": "864 HP / 1100 Nm",
          "sanziman": "7 İleri Açık Mekanizmalı Manuel / AMT",
          "tuketim": "1280 kg kuru | 350+ km/s"
        }
      ],
      "specs": {
        "motor": "6.0 L AMG V12 Twin-Turbo",
        "guc": "864 HP / 1100 Nm",
        "sanziman": "7 İleri Manuel / Xtrac AMT",
        "tuketim": "1280 kg kuru | 350+ km/s"
      },
      "pros": [
        "2020'lerde 864 HP güçle 7 ileri saf manuel şanzıman sunan tek hiper otomobil",
        "Hibrit batarya olmadan sadece 1280 kg ağırlık",
        "Ekranların olmadığı tamamen analog İtalyan el işçiliği kokpit"
      ],
      "chronics": [
        "Sadece 99 Coupe üretimiyle ulaşılabilir olmaması",
        "1100 Nm torklu arkadan itişin ıslak zeminde yüksek dikkat istemesi",
        "Özel bakım ve sigorta maliyetleri"
      ],
      "advice": "Modern çağın en saf, analog ve hafif V12 başyapıtıdır."
    },
    {
      "id": "pagani-zonda",
      "brand": "Pagani",
      "model": "Zonda (F / Cinque / R)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "1999 – 2017",
      "summary": "7.3 L atmosferik AMG V12 motorunun F1 çığlığı ve dörtlü orta egzozuyla efsaneleşen Pagani başlangıcı.",
      "image": "assets/images/cars/pagani-zonda.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "Zonda F 7.3 V12 (602 - 650 HP)",
          "fuel": "Benzinli",
          "motor": "7.3 L AMG Atmosferik V12",
          "guc": "602 - 650 HP / 780 Nm",
          "sanziman": "6 İleri Manuel (RWD)",
          "tuketim": "1230 kg | 0-100: 3.6 sn"
        },
        {
          "label": "Zonda Cinque / 760 (760 HP)",
          "fuel": "Benzinli",
          "motor": "7.3 L AMG Atmosferik V12",
          "guc": "678 - 760 HP / 780 Nm",
          "sanziman": "6 İleri Sıralı / Manuel",
          "tuketim": "0-100: 3.4 sn | 350 km/s"
        }
      ],
      "specs": {
        "motor": "7.3 L AMG Atmosferik V12",
        "guc": "650 - 760 HP / 780 Nm",
        "sanziman": "6 İleri Manuel / Sıralı",
        "tuketim": "0-100: 3.4 sn | 350 km/s"
      },
      "pros": [
        "Otomobil dünyasının en ikonik atmosferik V12 egzoz notası",
        "1230 kg hafiflik ve karbon fiber şasi",
        "Değeri sürekli katlanan efsanevi koleksiyon statüsü"
      ],
      "chronics": [
        "Yaşlanan karbon/titanyum parçaların fabrika restorasyon maliyetleri",
        "Günlük şehir içi kullanıma uygun olmayan sertlik ve görüş",
        "Çok nadir bulunması"
      ],
      "advice": "F1 sesine en yakın yol otomobili deneyimi sunan efsanevi V12 ikondur."
    },
    {
      "id": "porsche-911",
      "brand": "Porsche",
      "model": "911 (992 Carrera / GT3 / Turbo S)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Hibrit",
      "isSuv": false,
      "segment": "Spor Coupe",
      "years": "2019 – Güncel",
      "summary": "60 yıllık efsane; yeni 992.2 GTS T-Hybrid, 9000 devirlik GT3 ve 650 HP Turbo S ile spor otomobil standardı.",
      "image": "assets/images/cars/porsche-911.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "Carrera 3.0 Boxer (394 HP)",
          "fuel": "Benzinli",
          "motor": "3.0 L 6 Silindir Boxer Twin-Turbo",
          "guc": "394 HP / 450 Nm",
          "sanziman": "8 İleri PDK Otomatik",
          "tuketim": "10.1 L / 100 km (0-100: 3.9 sn)"
        },
        {
          "label": "Carrera GTS 3.6 T-Hybrid (541 HP)",
          "fuel": "Hibrit",
          "motor": "3.6 L Boxer e-Turbo + Elektrik Motoru",
          "guc": "541 HP / 610 Nm",
          "sanziman": "8 İleri PDK Otomatik",
          "tuketim": "0-100: 3.0 sn | 312 km/s"
        },
        {
          "label": "GT3 4.0 Atmosferik (510 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 L Atmosferik Boxer (9000 rpm)",
          "guc": "510 HP / 470 Nm",
          "sanziman": "7 PDK / 6 Manuel",
          "tuketim": "0-100: 3.4 sn | 318 km/s"
        },
        {
          "label": "Turbo S 3.7 Twin-Turbo (650 HP)",
          "fuel": "Benzinli",
          "motor": "3.7 L Boxer Twin-Turbo",
          "guc": "650 HP / 800 Nm",
          "sanziman": "8 İleri PDK (AWD)",
          "tuketim": "0-100: 2.7 sn | 330 km/s"
        }
      ],
      "specs": {
        "motor": "3.0 / 3.6 T-Hybrid / 4.0 GT3 Boxer",
        "guc": "394 - 650 HP / 800 Nm",
        "sanziman": "8 İleri PDK / 6 Manuel",
        "tuketim": "0-100: 2.7 - 3.9 sn"
      },
      "pros": [
        "Her gün işe gidip gelinebilecek kadar sağlam ve kullanışlı tek süper spor",
        "PDK çift kavramalı şanzımanın kusursuz hız ve dayanıklılığı",
        "GT3 ve Turbo S'in yüksek ikinci el değer koruması"
      ],
      "chronics": [
        "Geniş arka lastikler nedeniyle kabine gelen yol sesi",
        "Opsiyon listesinin çok pahalı olması",
        "Ön bagajın 132 litre ile sınırlı kalması"
      ],
      "advice": "Günlük kullanım için Carrera GTS T-Hybrid; saf pist heyecanı için GT3; her mevsim hız için Turbo S seçin."
    },
    {
      "id": "porsche-taycan",
      "brand": "Porsche",
      "model": "Taycan (4S / Turbo GT)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli GT",
      "years": "2020 – Güncel",
      "summary": "800V mimarisi, 320 kW hızlı şarjı ve 1034 HP Turbo GT versiyonuyla sürüş odaklı elektrikli spor sedan.",
      "image": "assets/images/cars/porsche-taycan.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Taycan / 4S (408 - 598 HP)",
          "fuel": "Elektrikli",
          "motor": "105 kWh Performance Battery Plus",
          "guc": "598 HP / 710 Nm",
          "sanziman": "2 İleri Arka Otomatik (AWD)",
          "tuketim": "17.8 kWh / 100 km (~642 km WLTP)"
        },
        {
          "label": "Turbo S / Turbo GT (952 - 1034 HP)",
          "fuel": "Elektrikli",
          "motor": "Çift Elektrik Motoru (SiC İnvertör)",
          "guc": "1034 HP / 1240 Nm",
          "sanziman": "2 İleri Otomatik (AWD)",
          "tuketim": "0-100: 2.2 sn | ~555 km WLTP"
        }
      ],
      "specs": {
        "motor": "800V Elektrikli (105 kWh)",
        "guc": "408 - 1034 HP / 1240 Nm",
        "sanziman": "2 İleri Otomatik",
        "tuketim": "0-100: 2.2 - 4.8 sn | 642 km"
      },
      "pros": [
        "Gerçek bir Porsche gibi viraj dönen şasi ve 320 kW (18 dk %10-%80) şarj",
        "2024 makyajıyla 640+ km'ye çıkan gerçekçi menzil",
        "Active Ride süspansiyon ile sıfır gövde salınımı"
      ],
      "chronics": [
        "2020-2023 ilk nesil modellerde düşük kış menzili ve kalorifer ısıtıcı (HVH) arızaları",
        "Arka diz mesafesinin Panamera'dan dar olması",
        "İkinci el değer kaybının 911'e göre hızlı olması"
      ],
      "advice": "2024 makyajlı (J1.2) Performance Battery Plus'lı 4S, menzil ve performans açısından çok daha üstündür."
    },
    {
      "id": "porsche-cayenne",
      "brand": "Porsche",
      "model": "Cayenne (S / E-Hybrid / Turbo GT)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Plug-In Hibrit",
      "isSuv": true,
      "segment": "Lüks SUV",
      "years": "2018 – Güncel",
      "summary": "Spor otomobil dinamiklerini lüks aile SUV'u ile birleştiren, V6/V8 ve E-Hybrid seçenekli Porsche.",
      "image": "assets/images/cars/porsche-cayenne.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "E-Hybrid 3.0 V6 PHEV (470 HP)",
          "fuel": "Hibrit",
          "motor": "3.0 L V6 Turbo + 176 HP e-Motor",
          "guc": "470 HP / 650 Nm",
          "sanziman": "8 İleri Tiptronic S (AWD)",
          "tuketim": "1.8 L / 100 km (~90 km EV)"
        },
        {
          "label": "Cayenne S 4.0 V8 (474 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 L V8 Twin-Turbo",
          "guc": "474 HP / 600 Nm",
          "sanziman": "8 İleri Tiptronic S (AWD)",
          "tuketim": "12.4 L / 100 km (0-100: 4.7 sn)"
        },
        {
          "label": "Turbo E-Hybrid / GT (659 - 739 HP)",
          "fuel": "Hibrit",
          "motor": "4.0 L V8 Twin-Turbo + e-Motor",
          "guc": "739 HP / 950 Nm",
          "sanziman": "8 İleri Tiptronic S",
          "tuketim": "0-100: 3.3 - 3.7 sn"
        }
      ],
      "specs": {
        "motor": "3.0 V6 PHEV / 4.0 V8 Twin-Turbo",
        "guc": "470 - 739 HP / 950 Nm",
        "sanziman": "8 İleri Tiptronic S",
        "tuketim": "0-100: 3.3 - 4.7 sn"
      },
      "pros": [
        "Sınıfının en keskin sürüş dinamikleri ve havalı süspansiyon konforu",
        "772 L dev bagaj ve yüksek malzeme kalitesi",
        "Yeni E-Hybrid'de 90 km'ye ulaşan şehir içi elektrikli menzil"
      ],
      "chronics": [
        "Yüksek bakım ve fren/lastik giderleri",
        "4.0 V8 versiyonlarda yüksek şehir içi yakıt tüketimi",
        "Opsiyonel arka aks yönlendirme ve PDCC olmadan gövde ağırlığının hissedilmesi"
      ],
      "advice": "Vergi ve şehir içi ekonomi için E-Hybrid; V8 sesi için Cayenne S çok başarılıdır."
    },
    {
      "id": "aston-db12",
      "brand": "Aston Martin",
      "model": "DB12 (Super Tourer)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "GT Coupe",
      "years": "2023 – Güncel",
      "summary": "İngiliz zarafetini 680 HP'lik 4.0 V8 Twin-Turbo güçle buluşturan yeni nesil 'Super Tourer'.",
      "image": "assets/images/cars/aston-db12.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "4.0 V8 Twin-Turbo (680 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 L AMG M177 V8 Twin-Turbo",
          "guc": "680 HP / 800 Nm",
          "sanziman": "8 İleri ZF Otomatik (RWD)",
          "tuketim": "12.2 L / 100 km (0-100: 3.6 sn)"
        }
      ],
      "specs": {
        "motor": "4.0 L V8 Twin-Turbo",
        "guc": "680 HP / 800 Nm",
        "sanziman": "8 İleri ZF Otomatik",
        "tuketim": "0-100: 3.6 sn | 325 km/s"
      },
      "pros": [
        "DB11'e göre baştan aşağı yenilenmiş lüks iç mekan ve kendi yazılımına sahip ekran",
        "680 HP güç ve elektronik arka diferansiyelle çok çevik GT şasi",
        "Bowers & Wilkins ses sistemi ve el dikişi deri kabin"
      ],
      "chronics": [
        "Arka +2 koltukların yetişkinler için dar olması",
        "Yüksek yakıt tüketimi",
        "Kısıtlı yetkili servis ağı"
      ],
      "advice": "Ferrari Roma ve Bentley Continental GT arasında en sportif İngiliz GT alternatifidir."
    },
    {
      "id": "aston-dbx",
      "brand": "Aston Martin",
      "model": "DBX707",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "Süper SUV",
      "years": "2022 – Güncel",
      "summary": "707 PS gücündeki 4.0 V8 motoruyla dünyanın en hızlı ve en sportif lüks SUV'larından biri.",
      "image": "assets/images/cars/aston-dbx.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "DBX707 4.0 V8 Twin-Turbo (707 PS)",
          "fuel": "Benzinli",
          "motor": "4.0 L V8 Twin-Turbo",
          "guc": "707 PS / 900 Nm",
          "sanziman": "9 İleri Islak Kavrama Otomatik (AWD)",
          "tuketim": "14.2 L / 100 km (0-100: 3.3 sn)"
        }
      ],
      "specs": {
        "motor": "4.0 L V8 Twin-Turbo",
        "guc": "707 PS / 900 Nm",
        "sanziman": "9 İleri Otomatik (AWD)",
        "tuketim": "0-100: 3.3 sn | 310 km/s"
      },
      "pros": [
        "3.3 sn 0-100 km/s hızlanma ve 310 km/s son hız",
        "2024 makyajıyla DB12'den alınan modern iç mekan ve ekranlar",
        "638 L geniş bagaj ve 5 kişilik ferah kabin"
      ],
      "chronics": [
        "2024 öncesi modellerde eski Mercedes multimedya sistemi",
        "Çok yüksek yakıt tüketimi ve değer kaybı",
        "Sert spor modda bozuk zemin hissiyatı"
      ],
      "advice": "Yeni kokpitli 2024 sonrası DBX707, Urus'a karşı çok şık ve nadir bir alternatiftir."
    },
    {
      "id": "maserati-mc20",
      "brand": "Maserati",
      "model": "MC20 (Coupe / Cielo)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2021 – Güncel",
      "summary": "F1 ön yanma odası teknolojili 630 HP Nettuno V6 motorlu, Dallara karbon şasili İtalyan süper spor.",
      "image": "assets/images/cars/maserati-mc20.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "3.0 Nettuno V6 Twin-Turbo (630 HP)",
          "fuel": "Benzinli",
          "motor": "3.0 L Nettuno V6 Çift Turbo",
          "guc": "630 HP / 730 Nm",
          "sanziman": "8 İleri Tremec Çift Kavrama (RWD)",
          "tuketim": "11.5 L / 100 km (0-100: 2.9 sn)"
        }
      ],
      "specs": {
        "motor": "3.0 L Nettuno V6 Twin-Turbo",
        "guc": "630 HP / 730 Nm",
        "sanziman": "8 İleri DCT (RWD)",
        "tuketim": "0-100: 2.9 sn | 325 km/s"
      },
      "pros": [
        "Dallara üretimi karbon fiber şasi ile 1500 kg altı ağırlık",
        "Kelebek kapılar ve zamansız temiz İtalyan çizgileri",
        "Bozuk yolda bile şaşırtıcı derecede konforlu süspansiyon"
      ],
      "chronics": [
        "V6 motor sesinin eski Ferrari kökenli V8 Maserati'lerden daha sakin olması",
        "150 litrelik küçük ön+arka toplam bagaj",
        "Yüksek ikinci el değer kaybı riski"
      ],
      "advice": "Hem şık tasarım hem ortadan motorlu süper spor konforu için MC20 Cielo/Coupe öne çıkar."
    },
    {
      "id": "rolls-cullinan",
      "brand": "Rolls-Royce",
      "model": "Cullinan (Series II / Black Badge)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "Ultra Lüks SUV",
      "years": "2018 – Güncel",
      "summary": "'Magic Carpet Ride' (Uçan Halı) konforunu 6.75 L V12 Twin-Turbo ile her zemine taşıyan ultra lüks zirve.",
      "image": "assets/images/cars/rolls-cullinan.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "6.75 V12 Twin-Turbo (571 HP)",
          "fuel": "Benzinli",
          "motor": "6.75 L V12 Çift Turbo",
          "guc": "571 HP / 850 Nm",
          "sanziman": "8 İleri Uydu Destekli ZF Otomatik (AWD)",
          "tuketim": "16.5 L / 100 km"
        },
        {
          "label": "Black Badge 6.75 V12 (600 HP)",
          "fuel": "Benzinli",
          "motor": "6.75 L V12 Çift Turbo",
          "guc": "600 HP / 900 Nm",
          "sanziman": "8 İleri ZF Otomatik (AWD)",
          "tuketim": "16.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "6.75 L V12 Twin-Turbo",
        "guc": "571 - 600 HP / 900 Nm",
        "sanziman": "8 İleri Uydu Destekli ZF",
        "tuketim": "16.5 L / 100 km"
      },
      "pros": [
        "Yol kamerasıyla çukurları önceden okuyan havalı süspansiyon ve tam ses izolasyonu",
        "Starlight yıldızlı tavan, ters açılan arka kapılar ve kuzu yünü paspaslar",
        "Sonsuz kişiselleştirme (Bespoke) seçenekleri"
      ],
      "chronics": [
        "2.7 tonun üzerindeki ağırlık ve 5.34 metrelik gövdeyle şehir içi manevra zorluğu",
        "Çok yüksek yakıt tüketimi",
        "Sürücüden çok arka koltuk (makam) odaklı sürüş"
      ],
      "advice": "Daha dinamik bir görünüm ve ekstra tork için Black Badge Series II tercih edilmektedir."
    },
    {
      "id": "rolls-spectre",
      "brand": "Rolls-Royce",
      "model": "Spectre",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Ultra Lüks Coupe",
      "years": "2023 – Güncel",
      "summary": "Rolls-Royce tarihinin ilk tamamen elektrikli otomobili; 585 HP güç ve mutlak sessizlik.",
      "image": "assets/images/cars/rolls-spectre.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "AWD Elektrikli (585 HP / 102 kWh)",
          "fuel": "Elektrikli",
          "motor": "Çift Elektrik Motoru (102 kWh Batarya)",
          "guc": "585 HP / 900 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "22.2 kWh / 100 km (~530 km WLTP)"
        }
      ],
      "specs": {
        "motor": "102 kWh Çift Elektrik Motoru",
        "guc": "585 HP / 900 Nm",
        "sanziman": "Tek Vites Otomatik (AWD)",
        "tuketim": "0-100: 4.5 sn | 530 km WLTP"
      },
      "pros": [
        "Elektrikli motorun doğası gereği sıfır titreşimle Rolls-Royce felsefesine tam uyum",
        "700 kg bataryanın ek ses yalıtımı görevi görmesiyle dünyanın en sessiz kabini",
        "23 inç jantlar ve 5.47 metrelik heybetli coupe duruşu"
      ],
      "chronics": [
        "2.9 tonluk çok yüksek boş ağırlık",
        "195 kW DC şarj hızının yeni 800V rakiplerden yavaş kalması",
        "Arka koltuğa iniş-binişin 2 kapı nedeniyle sedana göre dar olması"
      ],
      "advice": "Sıfır motor sesi ve mutlak lüks arayanlar için V12'den bile daha pürüzsüz bir deneyim sunar."
    },
    {
      "id": "bentley-continental",
      "brand": "Bentley",
      "model": "Continental GT (Speed Hybrid)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Plug-In Hibrit",
      "isSuv": false,
      "segment": "Ultra Lüks GT",
      "years": "2018 – Güncel",
      "summary": "İngiliz el işçiliğiyle 782 HP'lik yeni Ultra Performance Hybrid V8 gücünü birleştiren kıtalararası GT.",
      "image": "assets/images/cars/bentley-continental.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "4.0 V8 / 6.0 W12 (550 - 659 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 V8 / 6.0 W12 Twin-Turbo",
          "guc": "550 - 659 HP / 900 Nm",
          "sanziman": "8 İleri Çift Kavrama (AWD)",
          "tuketim": "12.1 - 14.0 L / 100 km"
        },
        {
          "label": "GT Speed 4.0 V8 PHEV (782 HP)",
          "fuel": "Hibrit",
          "motor": "4.0 L V8 Twin-Turbo + Elektrik Motoru",
          "guc": "782 HP / 1000 Nm",
          "sanziman": "8 İleri Çift Kavrama (AWD)",
          "tuketim": "0-100: 3.2 sn | 81 km EV"
        }
      ],
      "specs": {
        "motor": "4.0 V8 PHEV / 6.0 W12",
        "guc": "550 - 782 HP / 1000 Nm",
        "sanziman": "8 İleri DCT (AWD)",
        "tuketim": "0-100: 3.2 - 4.0 sn"
      },
      "pros": [
        "3 yüzlü dönen Bentley Rotating Display ve eşsiz ahşap/deri işçiliği",
        "Yeni Speed Hybrid'de 782 HP güç ve 81 km elektrikli sürüş",
        "48V aktif viraj dengeleme ile uzun yolda yormayan yüksek hız konforu"
      ],
      "chronics": [
        "2.2 - 2.4 ton ağırlık nedeniyle keskin virajlarda kütle hissi",
        "W12 motorların yüksek bakım ve yakıt gideri",
        "Arka koltukların uzun boylular için sınırlı olması"
      ],
      "advice": "Klasik ses için 4.0 V8 veya W12; maksimum güç ve teknoloji için yeni 782 HP GT Speed Hybrid seçin."
    },
    {
      "id": "koenigsegg-jesko",
      "brand": "Koenigsegg",
      "model": "Jesko (Attack / Absolut)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli (E85 / Benzin)",
      "isSuv": false,
      "segment": "Megacar",
      "years": "2022 – Güncel",
      "summary": "5.0 L V8 Twin-Turbo ile E85 yakıtta 1600 HP üreten, 9 ileri Light Speed şanzımanlı İsveç megacar'ı.",
      "image": "assets/images/cars/koenigsegg-jesko.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "5.0 V8 Twin-Turbo (1280 / 1600 HP E85)",
          "fuel": "Benzinli",
          "motor": "5.0 L Flat-Plane V8 Çift Turbo",
          "guc": "1280 HP (Benzin) / 1600 HP (E85)",
          "sanziman": "9 İleri Light Speed Transmission (LST)",
          "tuketim": "1320 kg kuru | 500+ km/s (Absolut)"
        }
      ],
      "specs": {
        "motor": "5.0 L V8 Twin-Turbo",
        "guc": "1600 HP / 1500 Nm (E85)",
        "sanziman": "9 İleri LST (7 Kavramalı)",
        "tuketim": "1320 kg | 480+ km/s hedefi"
      },
      "pros": [
        "7 kavramalı LST şanzıman ile ışık hızında doğrudan vites düşürme (ör. 7'den 4'e)",
        "Attack versiyonunda 1400 kg yere basma kuvveti; Absolut'ta 0.278 Cd ile maksimum hız",
        "Sadece 125 adet üretilen karbon fiber mühendislik zirvesi"
      ],
      "chronics": [
        "Tam 1600 HP gücü alabilmek için E85 biyoetanol yakıt gerektirmesi",
        "Dihedral synchro-helix kapıların alçak tavanlı garajlarda açılma yüksekliği",
        "Çok sınırlı üretim ve milyon dolarlık bakım"
      ],
      "advice": "Pist rekorları için Jesko Attack, mutlak son hız için Jesko Absolut geliştirilmiştir."
    },
    {
      "id": "volvo-xc90",
      "brand": "Volvo",
      "model": "XC90 (II)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Dizel",
        "Benzinli"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": true,
      "segment": "Lüks SUV",
      "years": "2015 – Güncel",
      "summary": "7 kişilik İskandinav amiral gemisi; güvenlik standardı, B5/B6 Mild Hybrid ve 455 HP T8 Recharge PHEV ile.",
      "image": "assets/images/cars/volvo-xc90.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "B5 AWD Mild Hybrid (250 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + 48V Mild Hybrid",
          "guc": "250 HP / 350 Nm",
          "sanziman": "8 İleri Geartronic Otomatik (AWD)",
          "tuketim": "8.6 L / 100 km"
        },
        {
          "label": "D5 AWD Dizel (235 HP)",
          "fuel": "Dizel",
          "motor": "2.0 L PowerPulse Twin-Turbo Dizel",
          "guc": "235 HP / 480 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "T8 Recharge PHEV (455 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + Arka Elektrik Motoru (18.8 kWh)",
          "guc": "455 HP / 709 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "1.5 L / 100 km (~70 km EV)"
        }
      ],
      "specs": {
        "motor": "2.0 B5 / T8 PHEV / D5",
        "guc": "235 - 455 HP / 709 Nm",
        "sanziman": "8 İleri Geartronic (AWD)",
        "tuketim": "1.5 - 8.6 L / 100 km"
      },
      "pros": [
        "Gerçek 7 kişilik koltuk düzeni ve sınıfının en yüksek pasif/aktif güvenlik donanımı",
        "Bowers & Wilkins ses sistemi ve sakin İskandinav kabin kalitesi",
        "T8 Recharge'da 70 km elektrikli menzil ve 455 HP performans"
      ],
      "chronics": [
        "2015-2018 ilk D5 motorlarda PowerPulse hava hortumu patlaması",
        "Havalı süspansiyon kompresörü masrafı (yüksek kilometrede)",
        "2.2+ ton ağırlık nedeniyle B5 versiyonun yüksek yakıt tüketimi"
      ],
      "advice": "Şehir içi elektrikli sürüş ve güç için 2022+ T8 Recharge (18.8 kWh) en başarılı versiyondur."
    },
    {
      "id": "volvo-xc40",
      "brand": "Volvo",
      "model": "XC40 / EX40 (Recharge)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Benzin / Hibrit / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "Avrupa Yılın Otomobili ödüllü kompakt Volvo SUV; B3/B4 benzinli, T5 PHEV ve 408 HP EX40 elektrikli ile.",
      "image": "assets/images/cars/volvo-xc40.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "B3 / B4 Mild Hybrid (163 - 197 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + 48V Mild Hybrid",
          "guc": "163 - 197 HP / 300 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "6.8 L / 100 km"
        },
        {
          "label": "T5 Recharge PHEV (262 HP)",
          "fuel": "Hibrit",
          "motor": "1.5 L Turbo + Elektrik Motoru",
          "guc": "262 HP / 425 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "2.1 L / 100 km (~45 km EV)"
        },
        {
          "label": "EX40 Electric (252 / 408 HP)",
          "fuel": "Elektrikli",
          "motor": "82 kWh Tek / Çift Elektrik Motoru",
          "guc": "252 - 408 HP / 670 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "16.8 kWh / 100 km (~570 km WLTP)"
        }
      ],
      "specs": {
        "motor": "2.0 B4 Hybrid / EX40 82 kWh",
        "guc": "163 - 408 HP",
        "sanziman": "7 DCT / Tek Vites Otomatik",
        "tuketim": "6.8 L / 570 km WLTP"
      },
      "pros": [
        "Yüksek oturma pozisyonu, akıllı kapı içi eşya gözleri ve 452 L bagaj",
        "Google Automotive işletim sistemli hızlı arayüz (2022+)",
        "EX40 Single Motor Extended Range'de 570+ km menzil"
      ],
      "chronics": [
        "1.5 T3/T5 3 silindirli eski serilerde şehir içi yakıt tüketiminin yüksek olması",
        "Arka kapı camlarının biraz küçük ve dik arka sırtlık açısı",
        "20 inç jantlı R-Design/Plus paketlerde sert süspansiyon"
      ],
      "advice": "İçten yanmalıda 4 silindirli B4 Mild Hybrid; elektriklide arkadan itişli EX40 Extended Range seçin."
    },
    {
      "id": "volvo-ex30",
      "brand": "Volvo",
      "model": "EX30",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli B-SUV",
      "years": "2024 – Güncel",
      "summary": "Volvo'nun en çevik ve en hızlı hızlanan kompakt elektrikli SUV'u; 3.6 sn 0-100 ve 476 km menzil.",
      "image": "assets/images/cars/volvo-ex30.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Single Motor Extended Range (272 HP)",
          "fuel": "Elektrikli",
          "motor": "69 kWh NMC Batarya (RWD)",
          "guc": "272 HP / 343 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "17.0 kWh / 100 km (~476 km WLTP)"
        },
        {
          "label": "Twin Motor Performance (428 HP)",
          "fuel": "Elektrikli",
          "motor": "69 kWh Çift Motor (AWD)",
          "guc": "428 HP / 543 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "0-100: 3.6 sn | ~450 km WLTP"
        }
      ],
      "specs": {
        "motor": "69 kWh Elektrik Motoru",
        "guc": "272 - 428 HP / 543 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "0-100: 3.6 - 5.3 sn | 476 km"
      },
      "pros": [
        "Twin Motor'da 3.6 sn 0-100 km/s ile süper spor ivmelenme",
        "Harman Kardon soundbar ses sistemi ve geri dönüştürülmüş şık İskandinav malzemeler",
        "153 kW DC hızlı şarj (26 dk %10-%80)"
      ],
      "chronics": [
        "Sürücü önünde gösterge paneli olmaması (her şey orta ekranda)",
        "Arka diz mesafesi ve 318 L bagajın aileler için küçük kalması",
        "İlk yazılım sürümlerinde dokunmatik ekran tepki hataları"
      ],
      "advice": "Şehir içi ve uzun menzil için Single Motor Extended Range (272 HP) fiyat/performans açısından idealdir."
    },
    {
      "id": "volvo-ex90",
      "brand": "Volvo",
      "model": "EX90",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli Lüks SUV",
      "years": "2024 – Güncel",
      "summary": "Tavan LiDAR sensörü, 111 kWh bataryası ve 600 km menziliyle Volvo'nun elektrikli 7 kişilik amiral gemisi.",
      "image": "assets/images/cars/volvo-ex90.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Twin Motor (408 HP / 111 kWh)",
          "fuel": "Elektrikli",
          "motor": "111 kWh Çift Elektrik Motoru (AWD)",
          "guc": "408 HP / 770 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "20.9 kWh / 100 km (~600 km WLTP)"
        },
        {
          "label": "Twin Motor Performance (517 HP)",
          "fuel": "Elektrikli",
          "motor": "111 kWh Çift Elektrik Motoru (AWD)",
          "guc": "517 HP / 910 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "0-100: 4.9 sn | ~585 km WLTP"
        }
      ],
      "specs": {
        "motor": "111 kWh Çift Elektrik Motoru",
        "guc": "408 - 517 HP / 910 Nm",
        "sanziman": "Tek Vites Otomatik (AWD)",
        "tuketim": "0-100: 4.9 sn | 600 km WLTP"
      },
      "pros": [
        "250 metre ötesini görebilen standart LiDAR güvenlik kalkanı",
        "Dolby Atmos destekli 25 hoparlörlü Bowers & Wilkins ses sistemi",
        "250 kW DC hızlı şarj ve 7 kişilik sessiz kabin"
      ],
      "chronics": [
        "2.8 tonun üzerindeki yüksek boş ağırlık",
        "İlk teslimatlarda bazı otonom yazılım özelliklerinin OTA güncellemeyle açılması",
        "Yüksek satın alma maliyeti"
      ],
      "advice": "7 kişilik tam elektrikli lüks ve güvenlik zirvesi arayanlar için Twin Motor 408 HP yeterlidir."
    },
    {
      "id": "volvo-s60",
      "brand": "Volvo",
      "model": "S60",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzin / Hibrit / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2019 – Güncel",
      "summary": "Thor'un Çekici LED farları, sportif D-Sedan silüeti ve 455 HP T8 Recharge seçeneğiyle S60.",
      "image": "assets/images/cars/volvo-s60.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "B5 AWD Mild Hybrid (250 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + 48V Mild Hybrid",
          "guc": "250 HP / 350 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "7.5 L / 100 km"
        },
        {
          "label": "T8 Recharge PHEV (455 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + Elektrik Motoru",
          "guc": "455 HP / 709 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "0-100: 4.6 sn | ~90 km EV"
        }
      ],
      "specs": {
        "motor": "2.0 B5 Hybrid / T8 PHEV",
        "guc": "250 - 455 HP / 709 Nm",
        "sanziman": "8 İleri Geartronic (AWD)",
        "tuketim": "1.2 - 7.5 L / 100 km"
      },
      "pros": [
        "Ortopedik konforlu Volvo koltukları ve yüksek çarpışma güvenliği",
        "T8 Recharge'da 4.6 sn 0-100 km/s ile M340i seviyesinde hızlanma",
        "Sade ve kaliteli İskandinav iç mekan"
      ],
      "chronics": [
        "442 L bagaj hacminin rakiplerinden biraz küçük olması",
        "2019 sonrası dizel seçeneğinin sunulmaması",
        "180 km/s elektronik hız limiti (2021+ modellerde)"
      ],
      "advice": "Performans ve düşük tüketim bir arada olsun diyorsanız T8 Recharge; klasik kullanım için B5 AWD seçin."
    },
    {
      "id": "volvo-s90",
      "brand": "Volvo",
      "model": "S90",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": false,
      "segment": "Makam Sedan",
      "years": "2016 – Güncel",
      "summary": "Orrefors kristal vites topuzu, dev arka diz mesafesi ve 455 HP T8 PHEV ile E-Segment lüks sedan.",
      "image": "assets/images/cars/volvo-s90.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "D5 AWD Dizel (235 HP)",
          "fuel": "Dizel",
          "motor": "2.0 L PowerPulse Twin-Turbo Dizel",
          "guc": "235 HP / 480 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "5.4 L / 100 km"
        },
        {
          "label": "B5 / B6 Mild Hybrid (250 - 300 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + 48V Mild Hybrid",
          "guc": "250 - 300 HP / 420 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "7.8 L / 100 km"
        },
        {
          "label": "T8 Recharge PHEV (455 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + e-Motor (18.8 kWh)",
          "guc": "455 HP / 709 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "1.0 L / 100 km (~88 km EV)"
        }
      ],
      "specs": {
        "motor": "2.0 D5 / B6 / T8 Recharge",
        "guc": "235 - 455 HP / 709 Nm",
        "sanziman": "8 İleri Geartronic (AWD)",
        "tuketim": "1.0 - 7.8 L / 100 km"
      },
      "pros": [
        "Arka koltuklarda makam aracı seviyesinde diz mesafesi ve konfor",
        "Bowers & Wilkins ses sistemi ve gerçek açık gözenekli ahşap trimler",
        "Pilot Assist yarı otonom sürüşün uzun yoldaki akıcılığı"
      ],
      "chronics": [
        "2016-2019 D5 modellerde PowerPulse hortum arızası",
        "BMW 5 Serisi'ne göre daha yumuşak ve az sportif direksiyon hissi",
        "5.0 metrelik gövde nedeniyle dar şehir içi park"
      ],
      "advice": "Makam konforu ve uzun yol için D5 Inscription veya yeni nesil T8 Recharge Inscription/Ultimate seçin."
    },
    {
      "id": "volvo-v60",
      "brand": "Volvo",
      "model": "V60 / V60 Cross Country",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": true,
      "segment": "Station Wagon",
      "years": "2018 – Güncel",
      "summary": "210 mm yerden yüksekliğiyle (Cross Country) SUV kadar pratik, sedan kadar şık İskandinav Station Wagon.",
      "image": "assets/images/cars/volvo-v60.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "B4 / B5 AWD Mild Hybrid (197 - 250 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + 48V Mild Hybrid",
          "guc": "197 - 250 HP / 350 Nm",
          "sanziman": "8 İleri Geartronic",
          "tuketim": "7.2 L / 100 km"
        },
        {
          "label": "D4 Dizel (190 HP)",
          "fuel": "Dizel",
          "motor": "2.0 L Twin-Turbo Dizel",
          "guc": "190 HP / 400 Nm",
          "sanziman": "8 İleri Geartronic",
          "tuketim": "4.9 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 B4/B5 Hybrid / D4 Dizel",
        "guc": "190 - 250 HP / 400 Nm",
        "sanziman": "8 İleri Geartronic",
        "tuketim": "4.9 - 7.2 L / 100 km"
      },
      "pros": [
        "529 L (yatınca 1441 L) düz yükleme tabanlı geniş bagaj",
        "Cross Country'de 210 mm yerden yükseklik ve standart AWD",
        "SUV'lara göre daha düşük ağırlık merkezi ve daha iyi yol tutuş"
      ],
      "chronics": [
        "Türkiye'de ikinci el pazarının XC60'a göre daha dar olması",
        "Arka orta koltukta şaft tüneli yüksekliği",
        "Orta ekran üzerinden klima kontrolü"
      ],
      "advice": "SUV istemeyen ama 4x4 ve yüksek taban arayan aileler için V60 Cross Country B5 AWD mükemmeldir."
    },
    {
      "id": "volvo-v90",
      "brand": "Volvo",
      "model": "V90 Cross Country",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": true,
      "segment": "Lüks Station Wagon",
      "years": "2017 – Güncel",
      "summary": "Zorlu kış koşulları için üretilmiş, 560 L bagajlı, 210 mm yüksekliğinde lüks Cross Country.",
      "image": "assets/images/cars/volvo-v90.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "B5 / B6 AWD Mild Hybrid (250 - 300 HP)",
          "fuel": "Hibrit",
          "motor": "2.0 L Turbo + 48V Mild Hybrid",
          "guc": "250 - 300 HP / 420 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "8.1 L / 100 km"
        },
        {
          "label": "D5 AWD Dizel (235 HP)",
          "fuel": "Dizel",
          "motor": "2.0 L PowerPulse Dizel",
          "guc": "235 HP / 480 Nm",
          "sanziman": "8 İleri Geartronic (AWD)",
          "tuketim": "5.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "2.0 B6 Hybrid / D5 Dizel",
        "guc": "235 - 300 HP / 480 Nm",
        "sanziman": "8 İleri Geartronic (AWD)",
        "tuketim": "5.7 - 8.1 L / 100 km"
      },
      "pros": [
        "560 L - 1526 L dev bagaj ve lüks S90 konforu",
        "Karda ve bozuk yolda yüksek AWD kabiliyeti",
        "Nadirliği sayesinde yüksek prestij"
      ],
      "chronics": [
        "4.95 metrelik uzunluk nedeniyle dar park yerlerinde zorluk",
        "D5 PowerPulse hortum hassasiyeti",
        "Yüksek ikinci el bekleme süresi"
      ],
      "advice": "Uzun yol ve kayak/doğa tatilleri için sınıfının en şık lüks SW'sidir."
    },
    {
      "id": "volvo-v40",
      "brand": "Volvo",
      "model": "V40 / V40 Cross Country",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2012 – 2019",
      "summary": "Yaya hava yastığı, sağlam şasisi ve ekonomik 1.5 T3 / 1.6 D2 / 2.0 D2 motorlarıyla kompakt premium Volvo.",
      "image": "assets/images/cars/volvo-v40.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.5 T3 Benzinli (152 HP)",
          "fuel": "Benzinli",
          "motor": "1.5 L Turbo",
          "guc": "152 HP / 250 Nm",
          "sanziman": "6 İleri Geartronic Otomatik",
          "tuketim": "6.3 L / 100 km"
        },
        {
          "label": "1.6 D2 / 2.0 D2 Dizel (115 - 120 HP)",
          "fuel": "Dizel",
          "motor": "1.6 / 2.0 L Turbo Dizel",
          "guc": "115 - 120 HP / 280 Nm",
          "sanziman": "6 Manuel / 6 Powershift / 6 Geartronic",
          "tuketim": "3.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 T3 / 2.0 D2",
        "guc": "120 - 152 HP / 280 Nm",
        "sanziman": "6 İleri Geartronic",
        "tuketim": "3.8 - 6.3 L / 100 km"
      },
      "pros": [
        "Sınıfının en yüksek Euro NCAP güvenlik puanı (yaya hava yastığı dahil)",
        "Kaliteli malzeme ve konforlu ön koltuklar",
        "Geartronic tam otomatik şanzımanın sorunsuzluğu (2015+)"
      ],
      "chronics": [
        "2013-2015 arası 1.6 D2 Powershift (kuru çift kavrama) şanzıman masrafları",
        "335 L bagaj ve dar arka cam görüşü",
        "1.5 T3'ün şehir içi 8-9 L tüketimi"
      ],
      "advice": "2016 sonrası Geartronic tam otomatik şanzımanlı 1.5 T3 veya 2.0 D2 seçin; eski Powershift'ten kaçının."
    },
    {
      "id": "ferrari-488",
      "brand": "Ferrari",
      "model": "488 GTB / Pista",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2015 – 2020",
      "summary": "3.9 L Twin-Turbo V8 ile 670 - 720 HP üreten, F1 teknolojili aktif aerodinamik Ferrari.",
      "image": "assets/images/cars/ferrari-488.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "488 GTB / Spider 3.9 V8 (670 HP)",
          "fuel": "Benzinli",
          "motor": "3.9 L F154CB V8 Twin-Turbo",
          "guc": "670 HP / 760 Nm",
          "sanziman": "7 İleri F1 DCT (RWD)",
          "tuketim": "11.4 L / 100 km (0-100: 3.0 sn)"
        },
        {
          "label": "488 Pista (720 HP)",
          "fuel": "Benzinli",
          "motor": "3.9 L V8 Twin-Turbo (S-Duct Aero)",
          "guc": "720 HP / 770 Nm",
          "sanziman": "7 İleri F1 DCT (RWD)",
          "tuketim": "0-100: 2.85 sn | 340 km/s"
        }
      ],
      "specs": {
        "motor": "3.9 L V8 Twin-Turbo",
        "guc": "670 - 720 HP / 770 Nm",
        "sanziman": "7 İleri F1 DCT",
        "tuketim": "0-100: 2.85 - 3.0 sn"
      },
      "pros": [
        "Turbo gecikmesi neredeyse sıfır olan değişken tork yönetimli V8 motor",
        "Side Slip Control (SSC2) ile kontrollü ve güvenli yanlama/viraj çıkışı",
        "488 Pista'nın yüksek koleksiyon değeri"
      ],
      "chronics": [
        "Ses seviyesinin atmosferik 458 Italia'ya göre daha tok/kısık kalması",
        "Yüksek kilometrede turbo ve manifold ısı kalkanı kontrolü",
        "Dar kapı eşiği ve sınırlı bagaj"
      ],
      "advice": "Performans ve tork patlaması için 488 GTB; pist ve koleksiyon için 488 Pista zirvedir."
    },
    {
      "id": "ferrari-f8",
      "brand": "Ferrari",
      "model": "F8 Tributo / Spider",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2019 – 2023",
      "summary": "Ferrari'nin son saf benzinli ortadan V8 modeli; Pista motorlu 720 HP güç ve F40'a selam veren arka cam.",
      "image": "assets/images/cars/ferrari-f8.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "3.9 V8 Twin-Turbo (720 HP)",
          "fuel": "Benzinli",
          "motor": "3.9 L F154CD V8 Twin-Turbo",
          "guc": "720 HP / 770 Nm",
          "sanziman": "7 İleri F1 DCT (RWD)",
          "tuketim": "12.9 L / 100 km (0-100: 2.9 sn)"
        }
      ],
      "specs": {
        "motor": "3.9 L V8 Twin-Turbo",
        "guc": "720 HP / 770 Nm",
        "sanziman": "7 İleri F1 DCT (RWD)",
        "tuketim": "0-100: 2.9 sn | 340 km/s"
      },
      "pros": [
        "Hibrit olmayan son ortadan V8 Ferrari olması nedeniyle yüksek değer koruması",
        "488 Pista'nın 720 HP motorunu günlük GTB konforuyla sunması",
        "F40'ı anımsatan Lexan motor kapağı ve çift yuvarlak stoplar"
      ],
      "chronics": [
        "OPF (partikül filtresi) nedeniyle egzoz sesinin bir miktar törpülenmesi",
        "Multimedya ekranının yolcu tarafında opsiyonel kalması",
        "Alçak ön burun (nose lift şart)"
      ],
      "advice": "Hibrit istemeyenler için Ferrari'nin en olgunlaşmış son saf V8 ortadan motorlu modelidir."
    },
    {
      "id": "ferrari-458",
      "brand": "Ferrari",
      "model": "458 Italia / Speciale",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Süper Spor",
      "years": "2009 – 2015",
      "summary": "Ferrari'nin son atmosferik ortadan V8'i; 9000 devir çeviren 4.5 L motoruyla modern klasik.",
      "image": "assets/images/cars/ferrari-458.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "458 Italia / Spider 4.5 V8 (570 HP)",
          "fuel": "Benzinli",
          "motor": "4.5 L F136FB Atmosferik V8 (9000 rpm)",
          "guc": "570 HP / 540 Nm",
          "sanziman": "7 İleri F1 DCT (RWD)",
          "tuketim": "13.3 L / 100 km (0-100: 3.4 sn)"
        },
        {
          "label": "458 Speciale (605 HP)",
          "fuel": "Benzinli",
          "motor": "4.5 L Atmosferik V8",
          "guc": "605 HP / 540 Nm",
          "sanziman": "7 İleri F1 DCT",
          "tuketim": "0-100: 3.0 sn | 325 km/s"
        }
      ],
      "specs": {
        "motor": "4.5 L Atmosferik V8 (9000 rpm)",
        "guc": "570 - 605 HP / 540 Nm",
        "sanziman": "7 İleri F1 DCT",
        "tuketim": "0-100: 3.0 - 3.4 sn"
      },
      "pros": [
        "9000 devirde çığlık atan son atmosferik V8 Ferrari",
        "Pininfarina tasarımı ve üçlü orta egzoz çıkışı",
        "Değeri her yıl yükselen koleksiyon statüsü"
      ],
      "chronics": [
        "2010-2012 erken serilerde Getrag DCT şanzıman sensörü arızası",
        "İç mekandaki plastik düğmelerin zamanla yapışkanlaşması (sticky buttons)",
        "Yüksek bakım maliyetleri"
      ],
      "advice": "Sadece ses ve analog his için bile 458 Italia / Speciale en çok aranan modern Ferrari'dir."
    },
    {
      "id": "ferrari-laferrari",
      "brand": "Ferrari",
      "model": "LaFerrari (Coupe / Aperta)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Hibrit",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2013 – 2018",
      "summary": "6.3 L atmosferik V12 ve F1 HY-KERS sistemiyle 963 HP üreten Ferrari'nin hibrit hiper otomobili.",
      "image": "assets/images/cars/ferrari-laferrari.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "6.3 V12 HY-KERS (963 HP)",
          "fuel": "Hibrit",
          "motor": "6.3 L Atmosferik V12 + Elektrik Motoru",
          "guc": "963 HP / 900+ Nm",
          "sanziman": "7 İleri F1 DCT (RWD)",
          "tuketim": "0-100: 2.6 sn | 350+ km/s"
        }
      ],
      "specs": {
        "motor": "6.3 L V12 + HY-KERS",
        "guc": "963 HP / 900+ Nm",
        "sanziman": "7 İleri F1 DCT (RWD)",
        "tuketim": "0-100: 2.6 sn | 350+ km/s"
      },
      "pros": [
        "9250 devir çeviren V12 ile elektrik torkunun kusursuz birleşimi",
        "F1 teknolojisiyle geliştirilen karbon fiber monokok şasi",
        "499 Coupe + 210 Aperta üretimle çok yüksek müzayede değeri"
      ],
      "chronics": [
        "HY-KERS yüksek voltaj bataryasının yaşa bağlı değişim maliyeti",
        "Sabit koltuk yapısı (pedal ve direksiyon sürücüye göre ayarlanır)",
        "Milyon dolarlık bakım ve sigorta"
      ],
      "advice": "Ferrari tarihinin en değerli modern hiper otomobillerinden biridir."
    },
    {
      "id": "ferrari-enzo",
      "brand": "Ferrari",
      "model": "Enzo Ferrari",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2002 – 2004",
      "summary": "Michael Schumacher'in geliştirme sürecine katıldığı, F1 burunlu 660 HP atmosferik V12 efsanesi.",
      "image": "assets/images/cars/ferrari-enzo.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "6.0 V12 Atmosferik (660 HP)",
          "fuel": "Benzinli",
          "motor": "6.0 L Tipo F140B V12",
          "guc": "660 HP / 657 Nm",
          "sanziman": "6 İleri F1 Elektrohidrolik",
          "tuketim": "0-100: 3.6 sn | 355 km/s"
        }
      ],
      "specs": {
        "motor": "6.0 L Atmosferik V12",
        "guc": "660 HP / 657 Nm",
        "sanziman": "6 İleri F1 Sıralı",
        "tuketim": "0-100: 3.6 sn | 355 km/s"
      },
      "pros": [
        "F1 araçlarından doğrudan aktarılan karbon seramik fren ve aktif aero",
        "Sadece 400 adet üretilmiş efsanevi kurucu adı mirası",
        "Saf atmosferik V12 motor"
      ],
      "chronics": [
        "Tek kavramalı F1 şanzımanın düşük hızlarda sertliği",
        "Ön burun altı karbon splitter hassasiyeti",
        "Çok nadir parça temini"
      ],
      "advice": "F40 ve F50'nin mirasçısı olarak Ferrari koleksiyonlarının taç mücevheridir."
    },
    {
      "id": "ferrari-f40",
      "brand": "Ferrari",
      "model": "F40",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Klasik Hypercar",
      "years": "1987 – 1992",
      "summary": "Enzo Ferrari'nin hayattayken onayladığı son model; 1100 kg ağırlık, 478 HP V8 Twin-Turbo ve safkan analog sürüş.",
      "image": "assets/images/cars/ferrari-f40.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "2.9 V8 Twin-Turbo (478 HP)",
          "fuel": "Benzinli",
          "motor": "2.9 L Tipo F120A V8 Twin-Turbo",
          "guc": "478 HP / 577 Nm",
          "sanziman": "5 İleri Açık Mekanizmalı Manuel",
          "tuketim": "0-100: 4.1 sn | 324 km/s"
        }
      ],
      "specs": {
        "motor": "2.9 L V8 Twin-Turbo",
        "guc": "478 HP / 577 Nm",
        "sanziman": "5 İleri Manuel (1100 kg)",
        "tuketim": "0-100: 4.1 sn | 324 km/s"
      },
      "pros": [
        "ABS, çekiş kontrolü ve hidrolik direksiyon olmayan safkan mekanik sürüş",
        "Kevlar ve karbon fiber gövdeyle sadece 1100 kg kuru ağırlık",
        "320 km/s barajını aşan ilk seri üretim otomobil"
      ],
      "chronics": [
        "Esnek kauçuk yakıt depolarının periyodik değişim zorunluluğu",
        "Büyük IHI turboların ani güç patlaması (turbo lag)",
        "İç mekanda halı veya kapı kolu bile olmaması (ip çekme)"
      ],
      "advice": "Tüm zamanların en ikonik ve saf süper otomobili olarak kabul edilir."
    },
    {
      "id": "ferrari-portofino",
      "brand": "Ferrari",
      "model": "Portofino M / California T",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Cabrio GT",
      "years": "2014 – 2023",
      "summary": "Metal açılır tavanlı (hardtop) 2+2 Ferrari GT; günlük kullanım kolaylığı ve 620 HP V8 gücü.",
      "image": "assets/images/cars/ferrari-portofino.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "California T 3.9 V8 (560 HP)",
          "fuel": "Benzinli",
          "motor": "3.9 L V8 Twin-Turbo",
          "guc": "560 HP / 755 Nm",
          "sanziman": "7 İleri F1 DCT",
          "tuketim": "10.5 L / 100 km (0-100: 3.6 sn)"
        },
        {
          "label": "Portofino M 3.9 V8 (620 HP)",
          "fuel": "Benzinli",
          "motor": "3.9 L V8 Twin-Turbo",
          "guc": "620 HP / 760 Nm",
          "sanziman": "8 İleri F1 DCT",
          "tuketim": "0-100: 3.45 sn | 320 km/s"
        }
      ],
      "specs": {
        "motor": "3.9 L V8 Twin-Turbo",
        "guc": "560 - 620 HP / 760 Nm",
        "sanziman": "7 / 8 İleri F1 DCT",
        "tuketim": "0-100: 3.45 sn | 320 km/s"
      },
      "pros": [
        "14 saniyede açılan katlanır metal tavan (hem Coupe hem Cabrio)",
        "292 L bagaj ve günlük kullanımda yüksek konfor",
        "Portofino M'de Race sürüş modu ve 8 ileri şanzıman"
      ],
      "chronics": [
        "Arka koltukların sadece çocuk/çanta için uygun olması",
        "Katlanır tavan mekanizmasının düzenli fitil bakımı istemesi",
        "Diğer ortadan motorlu Ferrari'lere göre biraz daha ağır burun"
      ],
      "advice": "İlk Ferrari deneyimi ve dört mevsim GT keyfi için Portofino M harika bir seçimdir."
    },
    {
      "id": "porsche-macan",
      "brand": "Porsche",
      "model": "Macan / Macan Electric",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Elektrikli"
      ],
      "fuelType": "Benzinli / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2014 – Güncel",
      "summary": "Sınıfının en sportif kompakt SUV'u; benzinli S/GTS ve yeni 800V Macan Electric seçenekleriyle.",
      "image": "assets/images/cars/porsche-macan.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "Macan 2.0 Turbo (265 HP)",
          "fuel": "Benzinli",
          "motor": "2.0 L EA888 Turbo",
          "guc": "265 HP / 400 Nm",
          "sanziman": "7 İleri PDK (AWD)",
          "tuketim": "10.1 L / 100 km"
        },
        {
          "label": "Macan GTS 2.9 V6 (440 HP)",
          "fuel": "Benzinli",
          "motor": "2.9 L V6 Twin-Turbo",
          "guc": "440 HP / 550 Nm",
          "sanziman": "7 İleri PDK (AWD)",
          "tuketim": "11.3 L / 100 km (0-100: 4.3 sn)"
        },
        {
          "label": "Macan 4 / Turbo Electric (408 - 639 HP)",
          "fuel": "Elektrikli",
          "motor": "100 kWh PPE 800V Çift Motor",
          "guc": "408 - 639 HP / 1130 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "0-100: 3.3 sn | ~613 km WLTP"
        }
      ],
      "specs": {
        "motor": "2.0T / 2.9 V6 / 100 kWh PPE",
        "guc": "265 - 639 HP",
        "sanziman": "7 PDK / Tek Vites",
        "tuketim": "10.1 L / 613 km WLTP"
      },
      "pros": [
        "Binek spor hatchback gibi viraj dönen şasi dengesi",
        "Macan Electric'te 270 kW şarj (21 dk %10-%80) ve 613 km menzil",
        "Yüksek ikinci el değer koruması"
      ],
      "chronics": [
        "2014-2018 ilk V6 modellerde transfer kutusu (arazi şanzımanı) arızası ve zamanlama kapağı yağ terlemesi",
        "Arka diz mesafesinin ve 458 L bagajın rakiplerden biraz dar olması",
        "Opsiyon listesinin pahalı olması"
      ],
      "advice": "Benzinlilerde 2022+ GTS veya 2.0 T; elektriklide Macan 4 Electric en dengeli tercihlerdir."
    },
    {
      "id": "porsche-panamera",
      "brand": "Porsche",
      "model": "Panamera (971 / 976)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzin / Hibrit / Dizel",
      "isSuv": false,
      "segment": "Lüks Fastback Sedan",
      "years": "2017 – Güncel",
      "summary": "4 kişilik lüks makam konforunu 680 HP Turbo E-Hybrid ve Active Ride süspansiyonla birleştiren spor sedan.",
      "image": "assets/images/cars/porsche-panamera.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "Panamera / 4 (2.9 V6 353 HP)",
          "fuel": "Benzinli",
          "motor": "2.9 L V6 Twin-Turbo",
          "guc": "353 HP / 500 Nm",
          "sanziman": "8 İleri PDK",
          "tuketim": "9.7 L / 100 km"
        },
        {
          "label": "4 E-Hybrid (470 HP)",
          "fuel": "Hibrit",
          "motor": "2.9 L V6 + Elektrik Motoru (25.9 kWh)",
          "guc": "470 HP / 650 Nm",
          "sanziman": "8 İleri PDK (AWD)",
          "tuketim": "1.2 L / 100 km (~96 km EV)"
        },
        {
          "label": "Turbo E-Hybrid (680 HP)",
          "fuel": "Hibrit",
          "motor": "4.0 L V8 Twin-Turbo + e-Motor",
          "guc": "680 HP / 930 Nm",
          "sanziman": "8 İleri PDK (AWD)",
          "tuketim": "0-100: 3.2 sn | ~91 km EV"
        }
      ],
      "specs": {
        "motor": "2.9 V6 / 4.0 V8 E-Hybrid",
        "guc": "353 - 680 HP / 930 Nm",
        "sanziman": "8 İleri PDK",
        "tuketim": "1.2 - 9.7 L / 100 km"
      },
      "pros": [
        "911 genlerini taşıyan sürüş hassasiyeti ve liftback bagaj kolaylığı",
        "Yeni E-Hybrid'de 96 km'ye varan elektrikli menzil",
        "Active Ride ile çukur ve virajlarda mutlak gövde dengesi"
      ],
      "chronics": [
        "Havalı süspansiyon körüklerinin yüksek kilometrede bakım ihtiyacı",
        "4 kişilik (2+2) koltuk düzeni (orta koltuk opsiyonel ve dar)",
        "Yüksek bakım maliyetleri"
      ],
      "advice": "Günlük lüks ve vergi avantajı için 4 E-Hybrid; V8 performansı için Turbo E-Hybrid öne çıkar."
    },
    {
      "id": "porsche-718",
      "brand": "Porsche",
      "model": "718 Cayman / Boxster (GTS 4.0 / GT4 RS)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Spor Coupe / Roadster",
      "years": "2016 – Güncel",
      "summary": "Ortadan motorlu kusursuz şasi dengesi; 2.0/2.5 Turbo ve efsanevi 4.0 L atmosferik 6 silindir seçenekleriyle.",
      "image": "assets/images/cars/porsche-718.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "718 2.0 Turbo (300 HP)",
          "fuel": "Benzinli",
          "motor": "2.0 L 4 Silindir Boxer Turbo",
          "guc": "300 HP / 380 Nm",
          "sanziman": "6 Manuel / 7 PDK (RWD)",
          "tuketim": "8.9 L / 100 km (0-100: 4.9 sn)"
        },
        {
          "label": "GTS 4.0 (400 HP Atmosferik)",
          "fuel": "Benzinli",
          "motor": "4.0 L 6 Silindir Atmosferik Boxer",
          "guc": "400 HP / 420 Nm",
          "sanziman": "6 Manuel / 7 PDK (RWD)",
          "tuketim": "10.1 L / 100 km (0-100: 4.0 sn)"
        },
        {
          "label": "GT4 RS / Spyder RS (500 HP)",
          "fuel": "Benzinli",
          "motor": "4.0 L GT3 Atmosferik Boxer (9000 rpm)",
          "guc": "500 HP / 450 Nm",
          "sanziman": "7 İleri PDK",
          "tuketim": "0-100: 3.4 sn | 315 km/s"
        }
      ],
      "specs": {
        "motor": "2.0T / 4.0 Atmosferik Boxer",
        "guc": "300 - 500 HP",
        "sanziman": "6 Manuel / 7 PDK",
        "tuketim": "0-100: 3.4 - 4.9 sn"
      },
      "pros": [
        "Ortadan motor yerleşimi sayesinde 911'den bile daha dengeli viraj dönüşü",
        "Ön (150 L) + arka (275 L) çift bagajla hafta sonu seyahatlerine uygunluk",
        "GTS 4.0 ve GT4 RS'in muhteşem 6 silindirli atmosferik sesi"
      ],
      "chronics": [
        "2.0/2.5 4 silindirli Boxer motorların sesinin eski 6 silindirlere göre bas kalması",
        "GT4 RS'te kabin içi emme sesinin çok yüksek olması",
        "Manuel vites oranlarının (2. vites 130 km/s) uzun olması"
      ],
      "advice": "Bütçe dahilinde en saf sürüş için GTS 4.0; başlangıç için 2.0 PDK harikadır."
    },
    {
      "id": "porsche-918",
      "brand": "Porsche",
      "model": "918 Spyder",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Hibrit"
      ],
      "fuelType": "Plug-In Hibrit",
      "isSuv": false,
      "segment": "Hypercar",
      "years": "2013 – 2015",
      "summary": "4.6 L 9150 devirlik V8 ve iki elektrik motoruyla 887 HP üreten, Nürburgring 6:57 rekorlu hiper Porsche.",
      "image": "assets/images/cars/porsche-918.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "4.6 V8 PHEV (887 HP AWD)",
          "fuel": "Hibrit",
          "motor": "4.6 L Atmosferik V8 + 2 Elektrik Motoru",
          "guc": "887 HP / 1280 Nm",
          "sanziman": "7 İleri PDK (AWD)",
          "tuketim": "0-100: 2.6 sn | 345 km/s"
        }
      ],
      "specs": {
        "motor": "4.6 L V8 + 2 Elektrik Motoru",
        "guc": "887 HP / 1280 Nm",
        "sanziman": "7 İleri PDK (AWD)",
        "tuketim": "0-100: 2.6 sn | 345 km/s"
      },
      "pros": [
        "Üstten çıkan egzozlar ve 9150 rpm atmosferik V8 çığlığı",
        "Holy Trinity üçlüsü içinde en güvenilir ve günlük sürülebilir olanı",
        "Weissach paketiyle 41 kg ağırlık tasarrufu"
      ],
      "chronics": [
        "6.8 kWh batarya soğutma ve bakım maliyeti",
        "Karbon monokok şasi onarım zorluğu",
        "918 adetle sınırlı üretim"
      ],
      "advice": "Teknoloji ve mekanik dayanıklılığı birleştiren en nadir Porsche koleksiyon modelidir."
    },
    {
      "id": "porsche-carrera-gt",
      "brand": "Porsche",
      "model": "Carrera GT",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Klasik Hypercar",
      "years": "2003 – 2006",
      "summary": "Le Mans için geliştirilen 5.7 L atmosferik V10 motoru ve ahşap vites topuzlu 6 ileri manueliyle analog zirve.",
      "image": "assets/images/cars/porsche-carrera-gt.jpg",
      "fallbackImage": "assets/images/luxury-sedan.jpg",
      "variants": [
        {
          "label": "5.7 V10 Atmosferik (612 HP Manuel)",
          "fuel": "Benzinli",
          "motor": "5.7 L Atmosferik V10 (8400 rpm)",
          "guc": "612 HP / 590 Nm",
          "sanziman": "6 İleri Seramik Kavramalı Manuel",
          "tuketim": "0-100: 3.9 sn | 330 km/s"
        }
      ],
      "specs": {
        "motor": "5.7 L Atmosferik V10",
        "guc": "612 HP / 590 Nm",
        "sanziman": "6 İleri Manuel (1380 kg)",
        "tuketim": "0-100: 3.9 sn | 330 km/s"
      },
      "pros": [
        "F1 araçlarını andıran dünyanın en iyi V10 egzoz seslerinden biri",
        "Saf mekanik sürüş (stabilite kontrolü yok) ve karbon fiber alt şasi",
        "Sadece 1270 adet üretimle efsanevi değer"
      ],
      "chronics": [
        "Seramik kompozit debriyajın (PCCC) kalkışlarda çok hassas olması (gaz vermeden kalkılır)",
        "ESP olmaması nedeniyle tecrübeli pilotaj gerektirmesi",
        "Süspansiyon salıncak geri çağırma/güncelleme kontrolü"
      ],
      "advice": "Analog süper otomobil döneminin gelmiş geçmiş en saf başyapıtlarından biridir."
    },
    {
      "id": "kia-picanto",
      "brand": "Kia",
      "model": "Picanto",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2017 – Güncel",
      "summary": "A segmentinin en şık ve donanımlı şehir içi otomobili; 5 yıl garanti ve AMT otomatik seçeneğiyle.",
      "image": "assets/images/cars/kia-picanto.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.0 DPI / MPI (63 - 67 HP)",
          "fuel": "Benzinli",
          "motor": "1.0 L 3 Silindir Atmosferik",
          "guc": "63 - 67 HP / 96 Nm",
          "sanziman": "5 İleri Manuel / 5 AMT Otomatik",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "1.2 DPI / MPI (79 - 84 HP)",
          "fuel": "Benzinli",
          "motor": "1.2 L 4 Silindir Atmosferik",
          "guc": "79 - 84 HP / 118 Nm",
          "sanziman": "5 İleri AMT Otomatik",
          "tuketim": "5.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.0 / 1.2 DPI Atmosferik",
        "guc": "67 - 84 HP / 118 Nm",
        "sanziman": "5 Manuel / 5 AMT Otomatik",
        "tuketim": "5.1 - 5.5 L / 100 km"
      },
      "pros": [
        "3.59 m uzunlukla her dar boşluğa park edebilme",
        "255 L bagaj (sınıfına göre büyük) ve şık GT-Line / Cool tasarım",
        "Sorunsuz atmosferik motorlar"
      ],
      "chronics": [
        "5 ileri AMT (tek kavramalı) şanzımanın vites geçişlerinde hafif yığılma",
        "Otoyolda 1.0 motorun sollamalarda güçsüz kalması",
        "Arka diz mesafesinin kısa olması"
      ],
      "advice": "Şehir içi günlük kullanım için 4 silindirli 1.2 MPI/DPI versiyonu çok daha akıcıdır."
    },
    {
      "id": "kia-rio",
      "brand": "Kia",
      "model": "Rio (YB)",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2017 – 2023",
      "summary": "Sorunsuz 1.4 MPI tam otomatik ve atak 1.0 T-GDI DCT motorlarıyla sade, sağlam B-Hatchback.",
      "image": "assets/images/cars/kia-rio.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.4 MPI 100 HP (Tam Otomatik)",
          "fuel": "Benzinli",
          "motor": "1.4 L 4 Silindir Atmosferik",
          "guc": "100 HP / 133 Nm",
          "sanziman": "6 İleri Tork Konvertörlü Otomatik",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "1.0 T-GDI 100 HP DCT",
          "fuel": "Benzinli",
          "motor": "1.0 L Turbo 3 Silindir",
          "guc": "100 HP / 172 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "5.4 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 MPI / 1.0 T-GDI",
        "guc": "100 HP / 172 Nm",
        "sanziman": "6 Tam Otomatik / 7 DCT",
        "tuketim": "5.4 - 6.5 L / 100 km"
      },
      "pros": [
        "1.4 MPI + 6 ileri tam otomatik ikilisinin sıfıra yakın arıza riski",
        "325 L bagaj ve sınıfına göre iyi arka diz mesafesi",
        "Sade, ergonomik ve sağlam iç mekan"
      ],
      "chronics": [
        "İç mekanda sert plastik malzeme kullanımı",
        "1.4 MPI'ın otoyol yokuşlarında devir istemesi",
        "2023 sonrası üretiminin sonlandırılması"
      ],
      "advice": "Sorunsuzluk ve LPG uyumu için 1.4 MPI tam otomatik; performans için 1.0 T-GDI DCT seçin."
    },
    {
      "id": "kia-stonic",
      "brand": "Kia",
      "model": "Stonic",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli"
      ],
      "fuelType": "Benzinli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2018 – Güncel",
      "summary": "Çift renkli tavan seçenekleri, 1.4 MPI tam otomatik sağlamlığı ve kompakt boyutlarıyla şehirli B-SUV.",
      "image": "assets/images/cars/kia-stonic.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 MPI 100 HP (Tam Otomatik)",
          "fuel": "Benzinli",
          "motor": "1.4 L Atmosferik + 6 Otomatik",
          "guc": "100 HP / 133 Nm",
          "sanziman": "6 İleri Tork Konvertörlü Otomatik",
          "tuketim": "6.7 L / 100 km"
        },
        {
          "label": "1.0 T-GDI 100 / 120 HP DCT",
          "fuel": "Benzinli",
          "motor": "1.0 L Turbo 3 Silindir",
          "guc": "100 - 120 HP / 172 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "5.6 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.4 MPI / 1.0 T-GDI",
        "guc": "100 - 120 HP / 172 Nm",
        "sanziman": "6 Tam Otomatik / 7 DCT",
        "tuketim": "5.6 - 6.7 L / 100 km"
      },
      "pros": [
        "1.4 MPI + 6 ileri tam otomatik kombinasyonunun yüksek dayanıklılığı",
        "Dinamik tasarım ve kolay park edilebilir ölçüler",
        "Elegance ve Prestige paketlerde zengin güvenlik donanımı"
      ],
      "chronics": [
        "352 litrelik bagajın B-SUV rakiplerine göre küçük kalması",
        "Kabin içi sert plastik yüzeyler",
        "1.4 MPI'da şehir içi 8-9 L yakıt tüketimi"
      ],
      "advice": "Uzun yıllar sorunsuz binmek için 1.4 MPI Tam Otomatik (LPG uyumlu); atak sürüş için 1.0 T-GDI seçin."
    },
    {
      "id": "kia-ceed",
      "brand": "Kia",
      "model": "Ceed / XCeed",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Benzinli",
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Benzin / Mild Hibrit / Dizel",
      "isSuv": false,
      "segment": "Hatchback",
      "years": "2018 – Güncel",
      "summary": "Avrupa'da tasarlanıp üretilen; 1.5 T-GDI 160 HP ve 1.6 CRDi 136 HP motorlarıyla olgun C-Hatchback / Crossover.",
      "image": "assets/images/cars/kia-ceed.jpg",
      "fallbackImage": "assets/images/hatchback.jpg",
      "variants": [
        {
          "label": "1.5 T-GDI Mild Hybrid (140 - 160 HP)",
          "fuel": "Hibrit",
          "motor": "1.5 L Turbo 48V Mild Hybrid",
          "guc": "140 - 160 HP / 253 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "5.8 L / 100 km"
        },
        {
          "label": "1.6 CRDi Dizel (136 HP)",
          "fuel": "Dizel",
          "motor": "1.6 L CRDi Turbo Dizel",
          "guc": "136 HP / 320 Nm",
          "sanziman": "7 İleri DCT Otomatik",
          "tuketim": "4.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 T-GDI MHEV / 1.6 CRDi",
        "guc": "136 - 160 HP / 320 Nm",
        "sanziman": "7 İleri DCT Otomatik",
        "tuketim": "4.5 - 5.8 L / 100 km"
      },
      "pros": [
        "Çok bağlantılı arka süspansiyon ile konfor ve yol tutuş dengesi",
        "395 L (XCeed'de 426 L, SW'de 625 L) geniş bagaj",
        "Kaliteli kokpit ve fiziksel klima tuşları"
      ],
      "chronics": [
        "Kuru tip 7 DCT'de yoğun trafikte kavrama ısınması",
        "Yol sesinin Golf/Focus seviyesinin bir tık gerisinde kalması",
        "İkinci el bilinirliğinin rakiplerden az olması"
      ],
      "advice": "Hem şık crossover görünüm hem hatchback sürüşü için XCeed 1.5 T-GDI çok başarılıdır."
    },
    {
      "id": "kia-niro",
      "brand": "Kia",
      "model": "Niro (Hybrid / EV)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Hibrit / Elektrikli",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2022 – Güncel",
      "summary": "Hem kendi kendini şarj eden 1.6 Hybrid hem de 460 km menzilli Niro EV seçeneğiyle verimli aile SUV'u.",
      "image": "assets/images/cars/kia-niro.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "1.6 GDI Hybrid (141 HP DCT)",
          "fuel": "Hibrit",
          "motor": "1.6 L Atmosferik + Elektrik Motoru",
          "guc": "141 HP / 265 Nm",
          "sanziman": "6 İleri DCT Otomatik",
          "tuketim": "4.4 L / 100 km"
        },
        {
          "label": "Niro EV (204 HP / 64.8 kWh)",
          "fuel": "Elektrikli",
          "motor": "64.8 kWh Elektrik Motoru",
          "guc": "204 HP / 255 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "16.2 kWh / 100 km (~460 km WLTP)"
        }
      ],
      "specs": {
        "motor": "1.6 GDI Hybrid / 64.8 kWh EV",
        "guc": "141 - 204 HP",
        "sanziman": "6 DCT / Tek Vites",
        "tuketim": "4.4 L / 460 km WLTP"
      },
      "pros": [
        "Hibritte CVT yerine 6 ileri DCT ile doğal vites hissi",
        "451 - 475 L bagaj ve çok geniş arka diz mesafesi",
        "Niro EV'de kışın bile tutarlı menzil ve V2L desteği"
      ],
      "chronics": [
        "Niro EV'nin 72 kW DC şarj hızının (45 dk %10-%80) yeni EV6'dan yavaş kalması",
        "Hibrit versiyonun 10.4 sn 0-100 ile sakin performansı",
        "Parlak piyano siyahı orta konsolun çizilmesi"
      ],
      "advice": "Düşük yakıt tüketimi için 1.6 Hybrid; evden şarjlı aile SUV'u için Niro EV idealdir."
    },
    {
      "id": "kia-sorento",
      "brand": "Kia",
      "model": "Sorento (MQ4)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Hibrit",
        "Dizel"
      ],
      "fuelType": "Hibrit / Dizel",
      "isSuv": true,
      "segment": "7 Kişilik D-SUV",
      "years": "2020 – Güncel",
      "summary": "7 kişilik lüks aile SUV'u; 1.6 T-GDI Hybrid (230 HP), 2.2 CRDi Dizel ve makyajlı kasa tasarımıyla.",
      "image": "assets/images/cars/kia-sorento.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.6 T-GDI Hybrid (215 - 230 HP AWD)",
          "fuel": "Hibrit",
          "motor": "1.6 L Turbo + Elektrik Motoru",
          "guc": "230 HP / 350 Nm",
          "sanziman": "6 İleri Tam Otomatik (AWD)",
          "tuketim": "6.5 L / 100 km"
        },
        {
          "label": "2.2 CRDi Dizel (202 HP AWD)",
          "fuel": "Dizel",
          "motor": "2.2 L Smartstream Turbo Dizel",
          "guc": "202 HP / 440 Nm",
          "sanziman": "8 İleri Islak DCT (AWD)",
          "tuketim": "6.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 T-GDI Hybrid / 2.2 CRDi",
        "guc": "202 - 230 HP / 440 Nm",
        "sanziman": "6 Otomatik / 8 DCT (AWD)",
        "tuketim": "6.2 - 6.5 L / 100 km"
      },
      "pros": [
        "7 kişilik gerçek aile genişliği ve 616 - 813 L dev bagaj",
        "6 ileri tam otomatik şanzımanlı hibrit sistemin dayanıklılığı",
        "Kör nokta kamera görüntüsü (BVM) ve üst düzey donanım"
      ],
      "chronics": [
        "2.2 CRDi dizelde vergi (MTV) avantajının 1.6 Hybrid'e göre olmaması",
        "4.81 m uzunlukla şehir içi park",
        "Üçüncü sıra koltuklar açıkken bagajın 179 L'ye düşmesi"
      ],
      "advice": "Vergi avantajı ve sessiz sürüş için 1.6 T-GDI Hybrid Prestige Smart en mantıklı seçenektir."
    },
    {
      "id": "kia-ev3",
      "brand": "Kia",
      "model": "EV3",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli Kompakt SUV",
      "years": "2024 – Güncel",
      "summary": "81.4 kWh bataryasıyla 605 km WLTP menzil sunan, 2025 Dünya Yılın Otomobili adayı kompakt EV.",
      "image": "assets/images/cars/kia-ev3.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Standard Range 58.3 kWh (204 HP)",
          "fuel": "Elektrikli",
          "motor": "58.3 kWh Batarya (Önden Çekiş)",
          "guc": "204 HP / 283 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "14.9 kWh / 100 km (~436 km WLTP)"
        },
        {
          "label": "Long Range 81.4 kWh (204 HP)",
          "fuel": "Elektrikli",
          "motor": "81.4 kWh Batarya (Önden Çekiş)",
          "guc": "204 HP / 283 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "14.9 kWh / 100 km (~605 km WLTP)"
        }
      ],
      "specs": {
        "motor": "58.3 / 81.4 kWh Elektrik Motoru",
        "guc": "204 HP / 283 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "14.9 kWh / 100 km (~605 km)"
      },
      "pros": [
        "Sınıfının rekoru 605 km WLTP menzil ve 460 L + 25 L ön bagaj",
        "30 inç panoramik ekran, V2L enerji çıkışı ve i-Pedal 3.0",
        "Konforlu süspansiyon ve ferah arka yaşam alanı"
      ],
      "chronics": [
        "400V mimari nedeniyle DC şarjın 128 kW (31 dk) ile sınırlı olması (EV6 kadar hızlı değil)",
        "İç mekanda geri dönüştürülmüş sert plastik yüzeyler",
        "Sadece önden çekişli (ilk aşamada) sunulması"
      ],
      "advice": "Uzun yol kaygısı olmadan elektrikli kompakt SUV isteyenler için 81.4 kWh Long Range rakipsizdir."
    },
    {
      "id": "kia-ev6",
      "brand": "Kia",
      "model": "EV6 (RWD / AWD / GT)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli Crossover",
      "years": "2021 – Güncel",
      "summary": "800V E-GMP platformuyla 18 dakikada %10-%80 şarj olan, 585 - 650 HP GT versiyonlu elektrikli ikonu.",
      "image": "assets/images/cars/kia-ev6.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "RWD Long Range (229 HP / 77.4 - 84 kWh)",
          "fuel": "Elektrikli",
          "motor": "Arka Elektrik Motoru (800V)",
          "guc": "229 HP / 350 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "16.5 kWh / 100 km (~528 - 582 km)"
        },
        {
          "label": "AWD / GT (325 - 650 HP)",
          "fuel": "Elektrikli",
          "motor": "Çift Elektrik Motoru (800V)",
          "guc": "325 - 650 HP / 770 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "0-100: 3.5 sn (GT) | ~450 km"
        }
      ],
      "specs": {
        "motor": "800V E-GMP (77.4 - 84 kWh)",
        "guc": "229 - 650 HP / 770 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "18 dk DC Şarj | 582 km"
      },
      "pros": [
        "240-258 kW DC şarj ile 18 dakikada %10-%80 dolum",
        "2.90 m aks mesafesiyle dev arka diz mesafesi ve V2L güç çıkışı",
        "EV6 GT'de 3.5 sn 0-100 km/s ve drift modu"
      ],
      "chronics": [
        "İlk nesilde ICCU (şarj kontrol ünitesi) yazılım güncelleme/değişim gereksinimi",
        "Eğimli arka tavan nedeniyle uzun boylular için arka baş mesafesi",
        "Arka camda silecek bulunmaması"
      ],
      "advice": "Menzil ve hızlı şarj için RWD Long Range; süper spor ivmelenme için EV6 GT seçin."
    },
    {
      "id": "kia-ev9",
      "brand": "Kia",
      "model": "EV9",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "7 Kişilik Elektrikli SUV",
      "years": "2023 – Güncel",
      "summary": "2024 Dünya Yılın Otomobili; 99.8 kWh batarya, 800V hızlı şarj ve 6/7 kişilik dev elektrikli SUV.",
      "image": "assets/images/cars/kia-ev9.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "RWD Long Range (204 HP / 99.8 kWh)",
          "fuel": "Elektrikli",
          "motor": "99.8 kWh Batarya (800V RWD)",
          "guc": "204 HP / 350 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "20.2 kWh / 100 km (~563 km WLTP)"
        },
        {
          "label": "AWD GT-Line (384 HP / 99.8 kWh)",
          "fuel": "Elektrikli",
          "motor": "99.8 kWh Çift Motor (AWD)",
          "guc": "384 HP / 700 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "0-100: 5.3 sn | ~505 km WLTP"
        }
      ],
      "specs": {
        "motor": "99.8 kWh 800V E-GMP",
        "guc": "204 - 384 HP / 700 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "24 dk DC Şarj | 563 km"
      },
      "pros": [
        "6 veya 7 yetişkinin rahatça yolculuk edebildiği gerçek 3 sıralı kabin",
        "24 dakikada %10-%80 hızlı şarj ve 828 L bagaj (5 koltukta)",
        "180 derece dönebilen 2. sıra koltuk opsiyonu"
      ],
      "chronics": [
        "2.6 ton ağırlık ve 5.01 m uzunlukla dar şehir içi manevralar",
        "RWD 204 HP versiyonun ağır gövdede 9.4 sn 0-100 kalması",
        "Otoyol 130 km/s hızda kutu form nedeniyle artan tüketim"
      ],
      "advice": "384 HP AWD GT-Line performans ve 4 çeker güvenliği açısından çok daha dengelidir."
    },
    {
      "id": "opel-grandland",
      "brand": "Opel",
      "model": "Grandland (B / Yeni Nesil)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Benzin / Dizel / Hibrit / EV",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "AGR onaylı ergonomik koltukları, Intelli-Lux Pixel LED farları ve yeni STLA Medium Electric/Hybrid nesliyle C-SUV.",
      "image": "assets/images/cars/opel-grandland.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 Turbo 130 HP EAT8",
          "fuel": "Benzinli",
          "motor": "1.2 L PureTech Turbo",
          "guc": "130 HP / 230 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "6.4 L / 100 km"
        },
        {
          "label": "1.5 Dizel 130 HP EAT8",
          "fuel": "Dizel",
          "motor": "1.5 L Turbo Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "1.2 Hybrid 136 HP / Electric 213 HP",
          "fuel": "Hibrit",
          "motor": "1.2 Zincirli MHEV / 73-97 kWh EV",
          "guc": "136 - 213 HP",
          "sanziman": "6 e-DCT / Tek Vites",
          "tuketim": "5.5 L / ~585 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 Hybrid / 1.5 Dizel / EV",
        "guc": "130 - 213 HP / 300 Nm",
        "sanziman": "8 EAT8 / 6 e-DCT",
        "tuketim": "5.1 - 6.4 L / 585 km EV"
      },
      "pros": [
        "Sınıfının en rahat AGR sertifikalı ortopedik ön koltukları",
        "514 - 550 L kullanışlı bagaj ve Aisin EAT8 otomatik şanzıman uyumu",
        "Yeni nesilde 585+ km elektrikli menzil ve 1.2 zincirli hibrit motor"
      ],
      "chronics": [
        "2018-2022 arası 1.2 Turbo (ıslak triger kayışlı) motorlarda kayış/yağ pompası bakımı hassasiyeti",
        "1.5 Dizel versiyonlarda AdBlue deposu ve sensör arızaları",
        "Kabin içi alt trimlerde sert plastik"
      ],
      "advice": "İkinci elde 1.5 Dizel EAT8 (AdBlue kontrolüyle) veya yeni 2024+ zincirli 1.2 Hybrid/Electric tercih edin."
    },
    {
      "id": "opel-crossland",
      "brand": "Opel",
      "model": "Crossland / Frontera",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit",
        "Elektrikli"
      ],
      "fuelType": "Benzin / Dizel / Hibrit / EV",
      "isSuv": true,
      "segment": "SUV & Crossover",
      "years": "2017 – Güncel",
      "summary": "Yüksek tavanlı ferah aile B-SUV'u Crossland ve onun yerini alan 7 kişilik/elektrikli yeni Frontera.",
      "image": "assets/images/cars/opel-crossland.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.2 Turbo 130 HP EAT6",
          "fuel": "Benzinli",
          "motor": "1.2 L Turbo 3 Silindir",
          "guc": "130 HP / 230 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.5 Dizel 120 HP EAT6",
          "fuel": "Dizel",
          "motor": "1.5 L Turbo Dizel",
          "guc": "120 HP / 300 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "Frontera Hybrid 136 HP / Electric 113 HP",
          "fuel": "Elektrikli",
          "motor": "1.2 MHEV / 44 kWh LFP EV",
          "guc": "113 - 136 HP",
          "sanziman": "6 e-DCT / Tek Vites",
          "tuketim": "5.2 L / ~305 km WLTP"
        }
      ],
      "specs": {
        "motor": "1.2 Turbo / 1.5 Dizel / Frontera EV",
        "guc": "113 - 136 HP / 300 Nm",
        "sanziman": "6 Otomatik / e-DCT",
        "tuketim": "4.8 - 6.2 L / 100 km"
      },
      "pros": [
        "Kaydırılabilir arka koltuklarla 410 - 520 L arası esnek bagaj (Crossland)",
        "Frontera'da 7 kişilik koltuk opsiyonu ve ulaşılabilir fiyat",
        "Yüksek baş mesafesi ve kolay iniş-biniş"
      ],
      "chronics": [
        "1.2 Turbo ıslak kayışlı eski motorlarda erken triger kontrolü gerekliliği",
        "Crossland'in yüksek gövde nedeniyle virajlarda yatması",
        "Frontera Electric'in 305 km ile şehir içi odaklı menzili"
      ],
      "advice": "Aile kullanımı için 1.5 Dizel EAT6 Crossland veya yeni nesil zincirli 1.2 Hybrid Frontera idealdir."
    },
    {
      "id": "opel-insignia",
      "brand": "Opel",
      "model": "Insignia (A / B Grand Sport)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "D-Segment Sedan / Liftback",
      "years": "2009 – 2022",
      "summary": "IntelliLux Matrix LED farlar, AGR koltuklar ve B kasada 175 kg hafifletilmiş Grand Sport gövdesiyle D-Sedan.",
      "image": "assets/images/cars/opel-insignia.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.6 CDTi 136 HP (Otomatik)",
          "fuel": "Dizel",
          "motor": "1.6 L Whisper Dizel",
          "guc": "136 HP / 320 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "5.1 L / 100 km"
        },
        {
          "label": "1.5 Dizel 122 HP / 2.0 CDTi 170 HP",
          "fuel": "Dizel",
          "motor": "1.5 / 2.0 L Turbo Dizel",
          "guc": "122 - 170 HP / 400 Nm",
          "sanziman": "8 İleri Otomatik",
          "tuketim": "5.3 L / 100 km"
        },
        {
          "label": "1.5 / 1.6 Turbo (165 - 200 HP)",
          "fuel": "Benzinli",
          "motor": "1.5 / 1.6 L Turbo SIDI",
          "guc": "165 - 200 HP / 280 Nm",
          "sanziman": "6 İleri Tam Otomatik",
          "tuketim": "7.2 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 CDTi / 1.5 Turbo / 2.0 CDTi",
        "guc": "122 - 200 HP / 400 Nm",
        "sanziman": "6 / 8 İleri Tam Otomatik",
        "tuketim": "5.1 - 7.2 L / 100 km"
      },
      "pros": [
        "Uzun yolda çok stabil, sessiz ve tok şasi (özellikle B kasa Grand Sport)",
        "Liftback arka kapak (B kasa) ile 490 L kolay yüklenen bagaj",
        "Fiyatına göre sunduğu üst sınıf donanım (HUD, Matrix LED, ısıtmalı/soğutmalı koltuk)"
      ],
      "chronics": [
        "1.6 CDTi motorlarda arka taraftaki triger zinciri sesi (değişim maliyeti)",
        "A kasa (2009-2016) 2.0 CDTi'da yağ pompası oringi sertleşmesi",
        "1.6 Turbo eski benzinlilerde yüksek yakıt tüketimi"
      ],
      "advice": "2017 sonrası Grand Sport B kasa 1.6 CDTi 136 HP veya 1.5 Turbo 165 HP Excellence/Exclusive çok değerlidir."
    },
    {
      "id": "opel-combo",
      "brand": "Opel",
      "model": "Combo (Life / Electric)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Dizel / Elektrikli",
      "isSuv": false,
      "segment": "MPV / Hafif Ticari",
      "years": "2018 – Güncel",
      "summary": "Otomobil konforunda şasi, 8 ileri EAT8 otomatik ve 597 - 2126 L bagajıyla aile MPV'si.",
      "image": "assets/images/cars/opel-combo.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 Dizel 100 / 130 HP EAT8",
          "fuel": "Dizel",
          "motor": "1.5 L Turbo Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "6 Manuel / 8 İleri EAT8 Otomatik",
          "tuketim": "5.2 L / 100 km"
        },
        {
          "label": "Combo Electric 136 HP",
          "fuel": "Elektrikli",
          "motor": "50 kWh Elektrik Motoru",
          "guc": "136 HP / 260 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "18.2 kWh / 100 km (~330 km WLTP)"
        }
      ],
      "specs": {
        "motor": "1.5 Dizel / 50 kWh Electric",
        "guc": "130 - 136 HP / 300 Nm",
        "sanziman": "8 İleri EAT8 / Tek Vites",
        "tuketim": "5.2 L / 330 km EV"
      },
      "pros": [
        "597 L (7 kişilik XL'da daha da geniş) bagaj ve bağımsız 3 arka koltuk",
        "EAT8 tam otomatik şanzımanla otomobil konforu",
        "Panoramik cam tavanlı tavan saklama bölmesi (Ultimate)"
      ],
      "chronics": [
        "1.5 Dizel erken serilerde 7 mm eksantrik zinciri (8 mm ile güncellendi) ve AdBlue arızası",
        "Yüksek gövde nedeniyle rüzgar sesi",
        "Kamyonet ruhsatlı olanlarda yıllık muayene"
      ],
      "advice": "Aile kullanımı için otomobil konforlu 1.5 Dizel 130 HP EAT8 Ultimate paket önerilir."
    },
    {
      "id": "opel-zafira",
      "brand": "Opel",
      "model": "Zafira (Tourer / Life)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Dizel",
        "Elektrikli"
      ],
      "fuelType": "Dizel / Elektrikli",
      "isSuv": false,
      "segment": "7-9 Kişilik MPV",
      "years": "2012 – Güncel",
      "summary": "Lounge koltuk sistemli Zafira Tourer ve 8/9 kişilik dev minibüs konforlu Zafira Life.",
      "image": "assets/images/cars/opel-zafira.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.6 CDTi 136 HP (Tourer)",
          "fuel": "Dizel",
          "motor": "1.6 L Turbo Dizel",
          "guc": "136 HP / 320 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "4.9 L / 100 km"
        },
        {
          "label": "2.0 Dizel 177 HP EAT8 (Life)",
          "fuel": "Dizel",
          "motor": "2.0 L Turbo Dizel",
          "guc": "177 HP / 400 Nm",
          "sanziman": "8 İleri EAT8 Otomatik",
          "tuketim": "6.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 CDTi / 2.0 Dizel",
        "guc": "136 - 177 HP / 400 Nm",
        "sanziman": "6 Manuel / 8 EAT8",
        "tuketim": "4.9 - 6.8 L / 100 km"
      },
      "pros": [
        "7-9 kişilik gerçek genişlik ve kaydırılabilir koltuk rayları",
        "2.0 Dizel EAT8 ile tam yüklü uzun yolda bile güçlü performans",
        "Panoramik ön cam (Tourer) ve yüksek sürüş görüşü"
      ],
      "chronics": [
        "1.6 CDTi triger zinciri ve AdBlue sensör uyarıları",
        "Zafira Life'ın büyük boyutları nedeniyle şehir içi park",
        "3. sıra açıkken bagaj alanının daralması (standart şaside)"
      ],
      "advice": "Kalabalık aile veya VIP transfer için 2.0 Dizel 177 HP EAT8 Zafira Life çok konforludur."
    },
    {
      "id": "opel-vectra",
      "brand": "Opel",
      "model": "Vectra (B / C)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "LPG",
        "Dizel"
      ],
      "fuelType": "Benzin / LPG / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "1996 – 2008",
      "summary": "Alman D-Sedan klasiği; B kasadaki efsane tasarımı ve C kasadaki 1.6 / 1.9 CDTi sağlamlığıyla.",
      "image": "assets/images/cars/opel-vectra.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "1.6 16V (100 - 105 HP) + LPG",
          "fuel": "LPG",
          "motor": "1.6 L Ecotec 16V + LPG",
          "guc": "100 - 105 HP / 150 Nm",
          "sanziman": "5 İleri Manuel",
          "tuketim": "8.5 L LPG / 100 km"
        },
        {
          "label": "2.0 16V CDX (136 HP) + LPG",
          "fuel": "LPG",
          "motor": "2.0 L Ecotec 16V + LPG",
          "guc": "136 HP / 188 Nm",
          "sanziman": "5 Manuel / 4 Otomatik",
          "tuketim": "9.5 L LPG / 100 km"
        },
        {
          "label": "1.9 CDTi 150 HP (C Kasa)",
          "fuel": "Dizel",
          "motor": "1.9 L Common-Rail Turbo Dizel",
          "guc": "150 HP / 320 Nm",
          "sanziman": "6 Manuel / 6 Otomatik",
          "tuketim": "5.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 / 2.0 Ecotec + LPG / 1.9 CDTi",
        "guc": "100 - 150 HP / 320 Nm",
        "sanziman": "5 / 6 İleri Manuel",
        "tuketim": "5.8 - 9.0 L / 100 km"
      },
      "pros": [
        "Yüksek hızda taş gibi oturan Alman şasi ve 500 L bagaj",
        "Comfort ve Elegance paketlerde zengin donanım",
        "Yaygın parça ve usta ağı"
      ],
      "chronics": [
        "Ecotec motorlarda yüksek ısıya bağlı conta/krank sensörü ve yağ yakma",
        "C kasa 1.9 CDTi emme manifoldu kelebek (swirl flap) ve alternatör arızası",
        "B kasa 2.0 otomatiklerde şanzıman soğutma/beyin hassasiyeti"
      ],
      "advice": "Temiz bakılmış 2004-2008 C2 makyajlı 1.6 Elegance LPG veya 1.9 CDTi manuel tercih edilmelidir."
    },
    {
      "id": "vw-passat-variant",
      "brand": "Volkswagen",
      "model": "Passat Variant (B8 / B9 SW)",
      "bodyType": "Station Wagon",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Station Wagon",
      "years": "2015 – Güncel",
      "summary": "650 - 690 litrelik dev bagajı, uzun yol konforu ve yeni B9 nesliyle Avrupa'nın en popüler Station Wagon'u.",
      "image": "assets/images/cars/vw-passat-variant.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 TSI / eTSI 150 HP",
          "fuel": "Benzinli",
          "motor": "1.5 L Turbo / Mild Hybrid",
          "guc": "150 HP / 250 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "1.6 / 2.0 TDI (120 - 150 HP)",
          "fuel": "Dizel",
          "motor": "1.6 / 2.0 L TDI Turbo Dizel",
          "guc": "150 HP / 360 Nm",
          "sanziman": "7 İleri DSG",
          "tuketim": "4.6 L / 100 km"
        },
        {
          "label": "eHybrid PHEV 204 - 272 HP (B9)",
          "fuel": "Hibrit",
          "motor": "1.5 TSI + Elektrik Motoru (19.7 kWh)",
          "guc": "204 - 272 HP / 400 Nm",
          "sanziman": "6 İleri DSG",
          "tuketim": "~120 km EV Menzil"
        }
      ],
      "specs": {
        "motor": "1.5 eTSI / 2.0 TDI / eHybrid",
        "guc": "150 - 272 HP / 400 Nm",
        "sanziman": "7 / 6 İleri DSG",
        "tuketim": "4.6 - 5.9 L / 100 km"
      },
      "pros": [
        "650 L (B9'da 690 L) dev Station Wagon bagaj ve düz yükleme eşiği",
        "SUV'lara göre daha düşük rüzgar direnci ve daha iyi yol tutuş",
        "Yeni B9 eHybrid'de 120 km elektrikli menzil"
      ],
      "chronics": [
        "Kuru tip DQ200 DSG'de (1.5 TSI / 1.6 TDI) şehir içi kavrama aşınması",
        "Devirdaim pompası ve termostat sızıntısı",
        "Büyük gövde nedeniyle dar şehir içi park"
      ],
      "advice": "Geniş bagaj ve uzun yol için 2.0 TDI 150 HP (ıslak DSG) veya yeni B9 1.5 eTSI tercih edilmelidir."
    },
    {
      "id": "fiat-egea-sw",
      "brand": "Fiat",
      "model": "Egea Station Wagon",
      "bodyType": "Station Wagon",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Station Wagon",
      "years": "2016 – Güncel",
      "summary": "550 litrelik pratik SW bagajı, ekonomik 1.6 MultiJet motoru ve uygun bakım maliyetiyle aile dostu.",
      "image": "assets/images/cars/fiat-egea-sw.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.4 Fire 95 HP",
          "fuel": "Benzinli",
          "motor": "1.4 L Atmosferik 16V",
          "guc": "95 HP / 127 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "6.7 L / 100 km"
        },
        {
          "label": "1.6 MultiJet 130 HP DCT",
          "fuel": "Dizel",
          "motor": "1.6 L MultiJet II Turbo Dizel",
          "guc": "130 HP / 320 Nm",
          "sanziman": "6 İleri DCT Otomatik",
          "tuketim": "4.7 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.6 MultiJet II / 1.4 Fire",
        "guc": "95 - 130 HP / 320 Nm",
        "sanziman": "6 Manuel / 6 DCT",
        "tuketim": "4.7 - 6.7 L / 100 km"
      },
      "pros": [
        "550 litre düz tabanlı SW bagaj ve katlanan arka koltuklarla 1650 L alan",
        "1.6 MultiJet ile tam yüklü halde bile güçlü çekiş",
        "Uygun yedek parça ve servis ağı"
      ],
      "chronics": [
        "1.4 Fire'ın yüklü Station Wagon gövdede yavaş kalması",
        "DCT şanzımanda yoğun trafikte kavrama ısınması",
        "Türkiye'de ikinci el adedinin Sedan'dan az olması"
      ],
      "advice": "Aile ve yük taşıma için kesinlikle 1.6 MultiJet 130 HP DCT tercih edilmelidir."
    },
    {
      "id": "peugeot-508-sw",
      "brand": "Peugeot",
      "model": "508 SW (Station Wagon)",
      "bodyType": "Station Wagon",
      "fuelTypes": [
        "Benzinli",
        "Dizel",
        "Hibrit"
      ],
      "fuelType": "Benzinli / Dizel / Hibrit",
      "isSuv": false,
      "segment": "Station Wagon",
      "years": "2019 – Güncel",
      "summary": "Çerçevesiz kapılı sportif SW tasarımı, i-Cockpit iç mekanı ve 530 L bagajıyla en şık Station Wagon'lardan.",
      "image": "assets/images/cars/peugeot-508-sw.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.5 BlueHDi 130 HP EAT8",
          "fuel": "Dizel",
          "motor": "1.5 L Turbo Dizel",
          "guc": "130 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "4.8 L / 100 km"
        },
        {
          "label": "1.6 PureTech 180 / 225 HP EAT8",
          "fuel": "Benzinli",
          "motor": "1.6 L Turbo Benzinli",
          "guc": "180 - 225 HP / 300 Nm",
          "sanziman": "8 İleri EAT8 Tam Otomatik",
          "tuketim": "6.8 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.5 BlueHDi / 1.6 PureTech",
        "guc": "130 - 225 HP / 300 Nm",
        "sanziman": "8 İleri EAT8 Tam Otomatik",
        "tuketim": "4.8 - 6.8 L / 100 km"
      },
      "pros": [
        "Çerçevesiz kapılarla spor otomobil görünümlü 530 L Station Wagon",
        "Sedan'a göre daha ferah arka baş mesafesi",
        "EAT8 tam otomatik şanzıman konforu"
      ],
      "chronics": [
        "1.5 BlueHDi erken serilerde eksantrik zinciri ve AdBlue arızası",
        "Alçak sürüş pozisyonu nedeniyle iniş-biniş",
        "Küçük direksiyonun göstergeyi kısmen kapatabilmesi"
      ],
      "advice": "Performans için 1.6 PureTech 180/225 HP GT; ekonomi için 1.5 BlueHDi EAT8 seçin."
    },
    {
      "id": "mercedes-a-sedan",
      "brand": "Mercedes-Benz",
      "model": "A-Serisi Sedan (V177)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Sedan",
      "years": "2019 – Güncel",
      "summary": "0.22 Cd rekor aerodinamik sürtünme katsayısı, MBUX çift ekranı ve 420 L bagajıyla kompakt premium sedan.",
      "image": "assets/images/cars/mercedes-a-sedan.jpg",
      "fallbackImage": "assets/images/sedan.jpg",
      "variants": [
        {
          "label": "A180 / A200 (136 - 163 HP)",
          "fuel": "Benzinli",
          "motor": "1.33 L Turbo + 48V Mild Hybrid",
          "guc": "136 - 163 HP / 270 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "5.9 L / 100 km"
        },
        {
          "label": "A180d (116 HP)",
          "fuel": "Dizel",
          "motor": "1.5 L Turbo Dizel",
          "guc": "116 HP / 260 Nm",
          "sanziman": "7G-DCT Otomatik",
          "tuketim": "4.5 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.33 Turbo / 1.5 Dizel",
        "guc": "116 - 163 HP / 270 Nm",
        "sanziman": "7G-DCT Otomatik",
        "tuketim": "4.5 - 5.9 L / 100 km"
      },
      "pros": [
        "Hatchback'e göre 420 L daha geniş ve kullanışlı sedan bagaj",
        "MBUX çift 10.25 inç ekran ve şık ambiyans aydınlatma",
        "0.22 Cd ile sınıfının en düşük rüzgar direnci"
      ],
      "chronics": [
        "Alçak ön tampon ve AMG Line pakette sert süspansiyon",
        "Kabin içi alt bölgelerde sert plastik trim sesi",
        "A180d'nin otoyol sollamalarında sakin kalması"
      ],
      "advice": "Şık kompakt sedan arayanlar için A200 (163 HP) AMG+ paket çok dengelidir."
    },
    {
      "id": "alfa-159-sw",
      "brand": "Alfa Romeo",
      "model": "159 Sportwagon",
      "bodyType": "Station Wagon",
      "fuelTypes": [
        "Benzinli",
        "Dizel"
      ],
      "fuelType": "Benzinli / Dizel",
      "isSuv": false,
      "segment": "Station Wagon",
      "years": "2006 – 2011",
      "summary": "Station Wagon formunu sanat eserine dönüştüren Giugiaro tasarımı; 1.9 JTDm ve 1.75 TBi ile.",
      "image": "assets/images/cars/alfa-159-sw.jpg",
      "fallbackImage": "assets/images/item-2.jpg",
      "variants": [
        {
          "label": "1.9 JTDm 150 HP Q-Tronic",
          "fuel": "Dizel",
          "motor": "1.9 L 16V Turbo Dizel",
          "guc": "150 HP / 320 Nm",
          "sanziman": "6 Manuel / Q-Tronic Otomatik",
          "tuketim": "6.2 L / 100 km"
        },
        {
          "label": "1.75 TBi 200 HP",
          "fuel": "Benzinli",
          "motor": "1.75 L Turbo",
          "guc": "200 HP / 320 Nm",
          "sanziman": "6 İleri Manuel",
          "tuketim": "8.3 L / 100 km"
        }
      ],
      "specs": {
        "motor": "1.9 JTDm / 1.75 TBi",
        "guc": "150 - 200 HP / 320 Nm",
        "sanziman": "6 Manuel / Q-Tronic",
        "tuketim": "6.2 - 8.3 L / 100 km"
      },
      "pros": [
        "Gelmiş geçmiş en yakışıklı Station Wagon tasarımlarından biri",
        "445 L - 1235 L yükleme alanı ve tok yol tutuş",
        "TI donanımında Recaro/spor koltuklar ve Brembo frenler"
      ],
      "chronics": [
        "1.9 JTDm emme manifoldu kelebekleri ve EGR",
        "Ağır gövde nedeniyle ön salıncak aşınması",
        "Bagaj kapağı amortisör ve fitil yaşlanması"
      ],
      "advice": "Hem aile hem görsel tutku için 2008 sonrası makyajlı 1.9 JTDm Q-Tronic Sportwagon çok özeldir."
    },
    {
      "id": "togg-t10f",
      "brand": "Togg",
      "model": "T10F (Fastback Sedan)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli Fastback Sedan",
      "years": "2025 – Güncel",
      "summary": "Togg'un ikinci yerli modeli; 600 km'ye varan WLTP menzili, 435 HP AWD seçeneği ve fastback tasarımıyla.",
      "image": "assets/images/cars/togg-t10f.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "V1 / V2 RWD Standart (218 HP / 52.4 kWh)",
          "fuel": "Elektrikli",
          "motor": "Arka Elektrik Motoru (RWD)",
          "guc": "218 HP / 350 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "~350 km WLTP"
        },
        {
          "label": "V2 RWD Uzun Menzil (218 HP / 88.5 kWh)",
          "fuel": "Elektrikli",
          "motor": "88.5 kWh Batarya (RWD)",
          "guc": "218 HP / 350 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "~600 km WLTP (0-100: 7.2 sn)"
        },
        {
          "label": "V2 AWD Çift Motor (435 HP)",
          "fuel": "Elektrikli",
          "motor": "88.5 kWh Çift Elektrik Motoru (AWD)",
          "guc": "435 HP / 700 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "0-100: 4.4 sn | ~530 km WLTP"
        }
      ],
      "specs": {
        "motor": "52.4 / 88.5 kWh Elektrik Motoru",
        "guc": "218 - 435 HP / 700 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "0-100: 4.4 - 7.2 sn | 600 km"
      },
      "pros": [
        "Aerodinamik fastback gövde sayesinde T10X'ten daha uzun (600 km'ye varan) menzil",
        "V2L (araçtan dışarı elektrik verme) ve 28 dakikada %20-%80 hızlı şarj",
        "435 HP AWD versiyonda 4.4 sn 0-100 km/s performansı"
      ],
      "chronics": [
        "Fastback arka cam eğimi nedeniyle arka baş mesafesinin SUV'a göre alçak olması",
        "Yeni model yılı yazılım güncellemelerinin OTA ile olgunlaşması",
        "Yüksek otoyol hızlarında menzil düşüşü"
      ],
      "advice": "Uzun yol ağırlıklı kullanım için 88.5 kWh RWD Uzun Menzil (600 km) en mantıklı seçenektir."
    },
    {
      "id": "tesla-model-3",
      "brand": "Tesla",
      "model": "Model 3 (Highland)",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli Sedan",
      "years": "2019 – Güncel",
      "summary": "Highland makyajıyla çok daha sessiz ve konforlu hale gelen, 702 km menzile ulaşan elektrikli sedan lideri.",
      "image": "assets/images/cars/tesla-model-3.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "RWD Standart (283 HP / LFP)",
          "fuel": "Elektrikli",
          "motor": "60 kWh LFP Batarya (RWD)",
          "guc": "283 HP / 420 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "13.2 kWh / 100 km (~513 km WLTP)"
        },
        {
          "label": "Long Range RWD / AWD (498 HP)",
          "fuel": "Elektrikli",
          "motor": "78.1 kWh NMC Batarya",
          "guc": "320 - 498 HP / 493 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "12.5 - 14.0 kWh (~629 - 702 km WLTP)"
        },
        {
          "label": "Performance AWD (460 - 510 HP)",
          "fuel": "Elektrikli",
          "motor": "Çift Motor + Adaptif Süspansiyon",
          "guc": "460+ HP / 740 Nm",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "0-100: 3.1 sn | ~528 km WLTP"
        }
      ],
      "specs": {
        "motor": "LFP 60 kWh / Long Range 78 kWh",
        "guc": "283 - 510 HP / 740 Nm",
        "sanziman": "Tek Oranlı Otomatik",
        "tuketim": "13.2 kWh / 702 km'ye kadar"
      },
      "pros": [
        "Sınıfının en düşük enerji tüketimi (13 kWh/100 km) ve 702 km'ye varan menzil",
        "Highland serisinde çift katmanlı akustik camlar, arka yolcu ekranı ve soğutmalı koltuklar",
        "594 L + 88 L ön bagaj ve sorunsuz Supercharger ağı"
      ],
      "chronics": [
        "Highland makyajında sinyal kolunun kaldırılıp direksiyon tuşlarına alınması",
        "Alçak gövde nedeniyle kasislerde dikkat gerektirmesi",
        "Tüm kontrollerin orta dokunmatik ekranda olması"
      ],
      "advice": "Günlük kullanım ve uzun ömür için %100 şarj edilebilen LFP'li RWD; uzun menzil için Long Range seçin."
    },
    {
      "id": "tesla-model-s",
      "brand": "Tesla",
      "model": "Model S (AWD / Plaid)",
      "bodyType": "Coupe / Liftback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli Lüks Liftback",
      "years": "2016 – Güncel",
      "summary": "1020 HP Plaid versiyonuyla 2.1 saniyede 100 km/s'ye çıkan, 634 km menzilli elektrikli süper sedan.",
      "image": "assets/images/cars/tesla-model-s.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Dual Motor AWD (670 HP)",
          "fuel": "Elektrikli",
          "motor": "100 kWh Çift Motor (AWD)",
          "guc": "670 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "0-100: 3.2 sn | ~634 km WLTP"
        },
        {
          "label": "Plaid Tri-Motor (1020 HP)",
          "fuel": "Elektrikli",
          "motor": "100 kWh Karbon Rotorlu 3 Motor",
          "guc": "1020 HP / 1420 Nm",
          "sanziman": "Tek Oranlı Otomatik (AWD)",
          "tuketim": "0-100: 2.1 sn | 322 km/s | ~600 km"
        }
      ],
      "specs": {
        "motor": "100 kWh Dual / Tri-Motor Plaid",
        "guc": "670 - 1020 HP",
        "sanziman": "Tek Oranlı Otomatik (AWD)",
        "tuketim": "0-100: 2.1 - 3.2 sn | 634 km"
      },
      "pros": [
        "Hiper otomobilleri geçen 2.1 sn 0-100 ve 9.2 sn çeyrek mil hızlanması (Plaid)",
        "793 L liftback + ön bagajla aile otomobili kullanışlılığı",
        "Havalı süspansiyon ve 250 kW Supercharger"
      ],
      "chronics": [
        "Yoke (yarım) direksiyonun dar park manevralarında alışma gerektirmesi",
        "Plaid performansına göre standart frenlerin pistte ısınabilmesi (Seramik kit opsiyonel)",
        "İç mekan kalitesinin Porsche Taycan seviyesinde olmaması"
      ],
      "advice": "Hem 4 kapılı aile aracı hem 1020 HP hızlanma makinesi arayanlar için Plaid rakipsizdir."
    },
    {
      "id": "tesla-model-x",
      "brand": "Tesla",
      "model": "Model X (AWD / Plaid)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli Lüks SUV",
      "years": "2016 – Güncel",
      "summary": "Yukarı açılan Falcon Wing kanat kapıları, 7 kişilik kabini ve 1020 HP Plaid seçeneğiyle ikonik SUV.",
      "image": "assets/images/cars/tesla-model-x.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Dual Motor AWD (670 HP)",
          "fuel": "Elektrikli",
          "motor": "100 kWh Çift Motor (AWD)",
          "guc": "670 HP",
          "sanziman": "Tek Oranlı Otomatik",
          "tuketim": "0-100: 3.9 sn | ~576 km WLTP"
        },
        {
          "label": "Plaid Tri-Motor (1020 HP)",
          "fuel": "Elektrikli",
          "motor": "100 kWh 3 Elektrik Motoru",
          "guc": "1020 HP",
          "sanziman": "Tek Oranlı Otomatik (AWD)",
          "tuketim": "0-100: 2.6 sn | ~543 km WLTP"
        }
      ],
      "specs": {
        "motor": "100 kWh Dual / Tri-Motor Plaid",
        "guc": "670 - 1020 HP",
        "sanziman": "Tek Oranlı Otomatik (AWD)",
        "tuketim": "0-100: 2.6 - 3.9 sn | 576 km"
      },
      "pros": [
        "Otomatik açılan ön kapılar ve dar park yerlerinde dikey açılan Falcon Wing arka kapılar",
        "Panoramik ön cam ile uçak kokpiti gibi görüş açısı",
        "2.6 sn'de 100 km/s'ye çıkan en hızlı 6/7 kişilik SUV"
      ],
      "chronics": [
        "Falcon Wing kapı sensörlerinin ve fitillerinin zamanla ayar/bakım istemesi",
        "Ağır gövde nedeniyle ön aks ve lastik aşınması",
        "Yüksek fiyat ve 2.5 ton ağırlık"
      ],
      "advice": "Fütüristik kapıları ve 6/7 kişilik hızı sevenler için Dual Motor AWD yeterlidir."
    },
    {
      "id": "tesla-cybertruck",
      "brand": "Tesla",
      "model": "Cybertruck",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli Pickup",
      "years": "2024 – Güncel",
      "summary": "Boyasız paslanmaz çelik dış iskelet, Steer-by-Wire 4 tekerlekten yönlendirme ve 845 HP Cyberbeast.",
      "image": "assets/images/cars/tesla-cybertruck.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "AWD Dual Motor (600 HP)",
          "fuel": "Elektrikli",
          "motor": "123 kWh 800V Çift Motor",
          "guc": "600 HP",
          "sanziman": "Tek Oranlı Otomatik (AWD)",
          "tuketim": "0-100: 4.1 sn | ~547 km"
        },
        {
          "label": "Cyberbeast Tri-Motor (845 HP)",
          "fuel": "Elektrikli",
          "motor": "123 kWh 800V 3 Motor",
          "guc": "845 HP",
          "sanziman": "Tek Oranlı Otomatik (AWD)",
          "tuketim": "0-100: 2.7 sn | ~515 km"
        }
      ],
      "specs": {
        "motor": "123 kWh 800V Dual / Tri-Motor",
        "guc": "600 - 845 HP",
        "sanziman": "Tek Oranlı Otomatik (AWD)",
        "tuketim": "0-100: 2.7 - 4.1 sn | 547 km"
      },
      "pros": [
        "Kurşun/darbe dayanıklı Ultra-Hard 30X paslanmaz çelik gövde",
        "Steer-by-Wire ve arka aks yönlendirme ile dev boyutuna rağmen dar dönüş çapı",
        "5 ton çekme kapasitesi ve 11.5 kW dışarı güç çıkışı"
      ],
      "chronics": [
        "Boyasız çelik yüzeyde parmak izi ve düzenli temizlik gereksinimi",
        "Avrupa/Türkiye yolları ve park yerleri için aşırı geniş ve uzun gövde",
        "Arka kasa kapağı kapalıyken arka görüşün tamamen kameraya bağlı olması"
      ],
      "advice": "Fütüristik tasarımı ve Steer-by-Wire teknolojisiyle tam bir dikkat çekici teknoloji gösterisidir."
    },
    {
      "id": "byd-atto-3",
      "brand": "BYD",
      "model": "Atto 3",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli C-SUV",
      "years": "2023 – Güncel",
      "summary": "Çivi testini geçen güvenli Blade LFP bataryası, 15.6 inç döner ekranı ve 420 km menziliyle popüler EV.",
      "image": "assets/images/cars/byd-atto-3.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "60.48 kWh Blade LFP (204 HP)",
          "fuel": "Elektrikli",
          "motor": "Kalıcı Mıknatıslı Senkron Motor",
          "guc": "204 HP / 310 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "15.6 kWh / 100 km (~420 km WLTP)"
        }
      ],
      "specs": {
        "motor": "60.48 kWh Blade LFP Batarya",
        "guc": "204 HP / 310 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "15.6 kWh / 420 km WLTP"
      },
      "pros": [
        "Yangın güvenliği yüksek ve %100 şarja uygun Blade LFP batarya",
        "Standart ısı pompası, panoramik cam tavan ve V2L (araçtan elektrik çıkışı)",
        "440 L bagaj ve yumuşak süspansiyon konforu"
      ],
      "chronics": [
        "88 kW DC şarj hızının (44 dk %10-%80) uzun yolda biraz yavaş kalması",
        "Gitar teli kapı cepleri gibi sıra dışı iç tasarımın herkese hitap etmemesi",
        "120+ km/s otoyol hızlarında menzilin hızlı düşmesi"
      ],
      "advice": "Şehir içi ve aile kullanımı için güvenli, donanımlı ve sorunsuz bir elektrikli C-SUV'dur."
    },
    {
      "id": "byd-seal-u",
      "brand": "BYD",
      "model": "Seal U (EV & DM-i Hibrit)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli",
        "Hibrit"
      ],
      "fuelType": "Elektrikli / Plug-In Hibrit",
      "isSuv": true,
      "segment": "D-SUV",
      "years": "2024 – Güncel",
      "summary": "Hem 500 km menzilli tam elektrikli hem de 1080 km toplam menzilli DM-i Plug-In Hibrit seçeneğiyle geniş D-SUV.",
      "image": "assets/images/cars/byd-seal-u.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "DM-i Plug-In Hibrit (218 - 324 HP)",
          "fuel": "Hibrit",
          "motor": "1.5 L Benzin + Elektrik Motoru (18.3 kWh)",
          "guc": "218 - 324 HP / 300 - 550 Nm",
          "sanziman": "E-CVT Otomatik",
          "tuketim": "80 km EV | 1080 km Toplam Menzil"
        },
        {
          "label": "EV Design (218 HP / 87 kWh)",
          "fuel": "Elektrikli",
          "motor": "87 kWh Blade LFP Batarya",
          "guc": "218 HP / 330 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "19.9 kWh / 100 km (~500 km WLTP)"
        }
      ],
      "specs": {
        "motor": "1.5 DM-i PHEV / 87 kWh EV",
        "guc": "218 - 324 HP",
        "sanziman": "Otomatik",
        "tuketim": "500 km EV / 1080 km DM-i"
      },
      "pros": [
        "DM-i versiyonun vergi avantajı ve 1080 km'ye ulaşan uzun yol özgürlüğü",
        "552 L (DM-i'da 425 L) bagaj ve çok konforlu yumuşak süspansiyon",
        "Isıtmalı/soğutmalı koltuklar, HUD ve 15.6 inç döner ekran"
      ],
      "chronics": [
        "Yumuşak süspansiyon nedeniyle hızlı virajlarda gövde salınımı",
        "DM-i versiyonda benzinli motor yüksek devirde duyulabiliyor",
        "EV versiyonda 140 kW DC şarj (43 dk)"
      ],
      "advice": "Şarj stresi istemeyenler için Seal U DM-i Türkiye'nin en mantıklı PHEV SUV'larından biridir."
    },
    {
      "id": "byd-seal",
      "brand": "BYD",
      "model": "Seal",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli D-Sedan",
      "years": "2023 – Güncel",
      "summary": "CTB (Cell-to-Body) gövdeye entegre Blade bataryası ve 530 HP AWD Excellence versiyonuyla sportif sedan.",
      "image": "assets/images/cars/byd-seal.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Design RWD (313 HP / 82.5 kWh)",
          "fuel": "Elektrikli",
          "motor": "82.5 kWh Blade LFP (RWD)",
          "guc": "313 HP / 360 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "16.6 kWh / 100 km (~570 km WLTP)"
        },
        {
          "label": "Excellence AWD (530 HP / 82.5 kWh)",
          "fuel": "Elektrikli",
          "motor": "82.5 kWh Çift Motor (AWD)",
          "guc": "530 HP / 670 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "0-100: 3.8 sn | ~520 km WLTP"
        }
      ],
      "specs": {
        "motor": "82.5 kWh Blade LFP (CTB)",
        "guc": "313 - 530 HP / 670 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "0-100: 3.8 - 5.9 sn | 570 km"
      },
      "pros": [
        "Tesla Model 3'e rakip şık tasarım, klasik gösterge ekranı ve sinyal kolu",
        "Excellence AWD'de 3.8 sn 0-100 km/s ve iTAC akıllı tork kontrolü",
        "400 L arka + 53 L ön bagaj ve kaliteli Nappa deri iç mekan"
      ],
      "chronics": [
        "150 kW DC şarj hızının (37 dk %10-%80) 800V rakiplerden yavaş kalması",
        "400 L bagaj ağzının sedan formu nedeniyle dar olması",
        "Sürücü destek uyarı seslerinin (ADAS) hassaslığı"
      ],
      "advice": "Fiyat/performans ve menzil için RWD 313 HP; 4 çeker süper sedan hızı için AWD 530 HP seçin."
    },
    {
      "id": "byd-dolphin",
      "brand": "BYD",
      "model": "Dolphin",
      "bodyType": "Hatchback",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli Hatchback",
      "years": "2023 – Güncel",
      "summary": "204 HP gücü, 427 km WLTP menzili ve ısı pompalı verimliliğiyle şehir içi elektrikli C-Hatchback.",
      "image": "assets/images/cars/byd-dolphin.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Active / Boost (95 - 177 HP / 44.9 kWh)",
          "fuel": "Elektrikli",
          "motor": "44.9 kWh Blade LFP",
          "guc": "95 - 177 HP",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "~340 km WLTP"
        },
        {
          "label": "Comfort / Design (204 HP / 60.4 kWh)",
          "fuel": "Elektrikli",
          "motor": "60.4 kWh Blade LFP",
          "guc": "204 HP / 310 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "15.9 kWh / 100 km (~427 km WLTP)"
        }
      ],
      "specs": {
        "motor": "60.4 kWh Blade LFP",
        "guc": "204 HP / 310 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "15.9 kWh / 427 km WLTP"
      },
      "pros": [
        "Standart ısı pompası, 360 kamera ve V2L güç çıkışı",
        "2.70 m aks mesafesiyle şaşırtıcı derecede geniş arka diz mesafesi",
        "204 HP ile 7.0 sn 0-100 km/s seri hızlanma"
      ],
      "chronics": [
        "88 kW DC hızlı şarj hızı",
        "345 L orta düzey bagaj",
        "Okyanus temalı iç tasarım detayları"
      ],
      "advice": "Şehir içi günlük kullanım için 60.4 kWh 204 HP Design/Comfort versiyonu çok mantıklıdır."
    },
    {
      "id": "byd-han",
      "brand": "BYD",
      "model": "Han EV",
      "bodyType": "Sedan",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": false,
      "segment": "Elektrikli Lüks Sedan",
      "years": "2023 – Güncel",
      "summary": "517 HP AWD güç, 3.9 sn 0-100 km/s, Brembo frenler ve makam lüksü sunan BYD amiral gemisi.",
      "image": "assets/images/cars/byd-han.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "AWD Executive (517 HP / 85.4 kWh)",
          "fuel": "Elektrikli",
          "motor": "85.4 kWh Blade LFP Çift Motor",
          "guc": "517 HP / 700 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "0-100: 3.9 sn | ~521 km WLTP"
        }
      ],
      "specs": {
        "motor": "85.4 kWh Blade LFP Çift Motor",
        "guc": "517 HP / 700 Nm",
        "sanziman": "Tek Vites Otomatik (AWD)",
        "tuketim": "0-100: 3.9 sn | 521 km WLTP"
      },
      "pros": [
        "Arka kol dayamada kontrol ekranı, Nappa deri ve makam konforu",
        "3.9 sn 0-100 km/s ve Brembo performans frenleri",
        "Sessiz kabin ve zengin standart donanım"
      ],
      "chronics": [
        "120 kW DC şarj hızının E-segment rakiplerinden yavaş kalması",
        "410 L bagaj hacmi ve katlanmayan arka koltuk sırtlıkları",
        "4.99 m uzunlukla dar park"
      ],
      "advice": "E-segment makam konforu ve 517 HP elektrikli güç arayanlar için çok iddialı bir seçenektir."
    },
    {
      "id": "byd-tang",
      "brand": "BYD",
      "model": "Tang EV (7 Kişilik)",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "7 Kişilik Elektrikli SUV",
      "years": "2024 – Güncel",
      "summary": "108.8 kWh dev Blade batarya, 517 HP AWD güç ve 7 kişilik koltuk düzeniyle büyük elektrikli aile SUV'u.",
      "image": "assets/images/cars/byd-tang.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "AWD Flagship (517 HP / 108.8 kWh)",
          "fuel": "Elektrikli",
          "motor": "108.8 kWh Blade LFP Çift Motor",
          "guc": "517 HP / 700 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "0-100: 4.9 sn | ~530 km WLTP"
        }
      ],
      "specs": {
        "motor": "108.8 kWh Blade LFP Çift Motor",
        "guc": "517 HP / 700 Nm",
        "sanziman": "Tek Vites Otomatik (AWD)",
        "tuketim": "0-100: 4.9 sn | 530 km WLTP"
      },
      "pros": [
        "7 kişilik oturma düzeni ve 108.8 kWh dev Blade LFP batarya",
        "DiSus-C adaptif süspansiyon ve Brembo 6 pistonlu frenler",
        "5 koltukta 940 L'ye varan geniş bagaj"
      ],
      "chronics": [
        "2.6 ton ağırlık nedeniyle yüksek şehir içi tüketim",
        "3. sıra koltukların daha çok çocuklar için uygun olması",
        "170 kW DC şarj"
      ],
      "advice": "7 kişilik tam elektrikli, güçlü ve güvenli aile SUV'u arayanlar için idealdir."
    },
    {
      "id": "byd-sealion-7",
      "brand": "BYD",
      "model": "Sealion 7",
      "bodyType": "SUV & Crossover",
      "fuelTypes": [
        "Elektrikli"
      ],
      "fuelType": "Elektrikli",
      "isSuv": true,
      "segment": "Elektrikli Coupe SUV",
      "years": "2025 – Güncel",
      "summary": "230 kW hızlı şarj, 530 HP AWD ve sportif fastback SUV tasarımıyla BYD'nin en yeni Model Y rakibi.",
      "image": "assets/images/cars/byd-sealion-7.jpg",
      "fallbackImage": "assets/images/electric.jpg",
      "variants": [
        {
          "label": "Comfort RWD (313 HP / 82.5 kWh)",
          "fuel": "Elektrikli",
          "motor": "82.5 kWh Blade LFP (RWD)",
          "guc": "313 HP / 380 Nm",
          "sanziman": "Tek Vites Otomatik",
          "tuketim": "0-100: 6.7 sn | ~482 km WLTP"
        },
        {
          "label": "Excellence AWD (530 HP / 91.3 kWh)",
          "fuel": "Elektrikli",
          "motor": "91.3 kWh Blade LFP Çift Motor",
          "guc": "530 HP / 690 Nm",
          "sanziman": "Tek Vites Otomatik (AWD)",
          "tuketim": "0-100: 4.5 sn | ~502 km WLTP"
        }
      ],
      "specs": {
        "motor": "82.5 / 91.3 kWh Blade LFP",
        "guc": "313 - 530 HP / 690 Nm",
        "sanziman": "Tek Vites Otomatik",
        "tuketim": "230 kW Şarj (24 dk) | 502 km"
      },
      "pros": [
        "230 kW DC hızlı şarj ile %10-%80 arası sadece 24 dakika (Excellence)",
        "520 L arka + 58 L ön bagaj ve çok ferah arka diz mesafesi",
        "Nappa deri, Dynaudio ses sistemi ve HUD"
      ],
      "chronics": [
        "2.4 ton ağırlık nedeniyle 21.9 kWh/100 km enerji tüketimi",
        "Coupe tavan eğimi nedeniyle arka cam görüşünün dar olması",
        "Model Y'ye kıyasla daha yüksek boş ağırlık"
      ],
      "advice": "Hızlı şarj ve yüksek güç isteyenler için 91.3 kWh Excellence AWD çok başarılıdır."
    }
  ],
  "about": {
    "eyebrow": "OtoRehber Hakkında",
    "title": "Veriye dayalı, sade ve tarafsız otomobil rehberliği.",
    "textPrimary": "OtoRehber; benzinli, dizel, hibrit veya elektrikli araç satın almak isteyen, farklı motor ve beygir seçenekleri arasında kararsız kalan ve ikinci el piyasasında kronik sürprizlerle karşılaşmak istemeyen sürücüler için hazırlanmış bağımsız bir bilgi platformudur.",
    "textSecondary": "Her marka ve model sayfasında yalnızca katalog verilerini değil; aynı aracın farklı motor/şanzıman kombinasyonlarını, gerçek kullanıcı geri bildirimlerini, yetkili ve özel servislerden derlenen kronik arıza noktalarını ve avantaj-dezavantaj dengesini şeffaf biçimde sunarız.",
    "highlights": [
      "18+ marka ve 49+ modelde bütün kasa tipleri ve motor/beygir seçenekleri",
      "Her araç için doğrulanmış Teknik Özellikler, Avantajlar ve Dezavantajlar",
      "OtoBot asistanı ve üye hesabında favori araç & soru-cevap takibi"
    ],
    "ctaLabel": "Bütün Marka & Modelleri Gör",
    "ctaHref": "#brands",
    "image": "assets/images/about.jpg",
    "imageAlt": "Kırmızı dikişli siyah deri direksiyon ve modern dijital kokpit"
  },
  "featuredSection": {
    "eyebrow": "Editör Seçkisi",
    "title": "Öne Çıkan Rehberler",
    "subtitle": "Detaylı özeti ve kontrol noktalarını görmek için kartlara tıklayın."
  },
  "featured": [
    {
      "id": "feat-1",
      "tag": "Benzin vs. Dizel",
      "title": "Yıllık Kilometreye Göre Benzinli mi Dizel mi Seçilmeli?",
      "summary": "Şehir içi kısa mesafe DPF riski, bakım farkları ve yakıt başa baş noktası.",
      "detailText": "Yılda 15.000 km altında ve çoğunlukla kısa mesafe şehir içi kullanıyorsanız modern turbo benzinli veya hibrit araçlar DPF ve AdBlue riskini ortadan kaldırır. Yılda 20.000 km üzeri uzun yol yapanlar içinse dizel hala güçlü tork ve menzil avantajı sunar.",
      "image": "assets/images/cars/vw-passat.jpg",
      "imageAlt": "Uzun yol odaklı dizel ve benzinli sedan"
    },
    {
      "id": "feat-2",
      "tag": "Elektrikli",
      "title": "Elektrikli Araç Almadan Önce Bilmeniz Gereken 7 Kriter",
      "summary": "WLTP vs. gerçek menzil, ısı pompası önemi ve ev tipi AC/DC şarj dengesi.",
      "detailText": "Katalog menzilleri ile kış aylarındaki gerçek otoyol menzili arasındaki farkı hesaplayın. Batarya kimyası (LFP vs. NMC), rejeneratif frenleme seviyeleri ve şarj ağı uyumluluğu alım kararında belirleyicidir.",
      "image": "assets/images/cars/tesla-model-y.jpg",
      "imageAlt": "Elektrikli SUV"
    },
    {
      "id": "feat-3",
      "tag": "Bakım",
      "title": "DSG, EDC, EAT8 ve ZF8 Şanzımanların Bakım Farkları",
      "summary": "Kuru kavrama, ıslak kavrama ve tam otomatik şanzımanlarda dikkat edilmesi gerekenler.",
      "detailText": "Kuru kavrama DSG ve EDC şanzımanlar yoğun dur-kalk trafikte ısınmaya daha duyarlıdır. Tam otomatik tork konvertörlü ZF8 ve EAT8 şanzımanlar ise düzenli yağ değişimiyle çok yüksek kilometrelere ulaşır.",
      "image": "assets/images/item-3.jpg",
      "imageAlt": "Alaşım jant ve kırmızı fren kaliperi detayı"
    },
    {
      "id": "feat-4",
      "tag": "İkinci El",
      "title": "İkinci El Ekspertizinde Gözden Kaçmayan Detaylar",
      "summary": "Boya-değişen dışında şasi, elektronik beyin ve şanzıman testinin önemi.",
      "detailText": "Sadece dış kaporta raporuna bakmak yeterli değildir. Soğuk motor çalıştırma sesi, şanzıman vites geçişleri ve OBD-II arıza geçmişi mutlaka incelenmelidir.",
      "image": "assets/images/item-4.jpg",
      "imageAlt": "LED matrix far ve ön tasarım detayı"
    }
  ],
  "statsSection": {
    "eyebrow": "Göstergeler",
    "title": "Ölçülebilir Veri Alanı",
    "subtitle": "Aşağıdaki sayaçlar, OtoRehber yayın verileriniz oluştukça yalnızca gerçek sayılarla güncellenmek üzere hazırlanmıştır."
  },
  "stats": [
    {
      "value": 0,
      "suffix": "+",
      "label": "Yayınlanan Araç Testi",
      "note": "Doğrulanmış test sayısı js/data.js üzerinden girilir"
    },
    {
      "value": 0,
      "suffix": "",
      "label": "Aktif Rehber Kategorisi",
      "note": "Yayındaki otomobil rehber başlıkları"
    },
    {
      "value": 0,
      "suffix": "",
      "label": "Karşılaştırılan Model",
      "note": "Teknik veri tablosu eklenen araçlar"
    },
    {
      "value": 0,
      "suffix": "+",
      "label": "Kayıtlı Üye",
      "note": "Gerçek üye sayısı ile güncellenebilir"
    }
  ],
  "gallerySection": {
    "eyebrow": "Galeri",
    "title": "Otomobil Detay Seçkisi",
    "subtitle": "Büyütmek ve görseller arasında gezinmek için herhangi bir kareye tıklayın."
  },
  "gallery": [
    {
      "src": "assets/images/cars/bmw-3.jpg",
      "alt": "BMW 3 Serisi Sedan",
      "caption": "BMW 3 Serisi Sürüş Dinamiği",
      "size": "tall"
    },
    {
      "src": "assets/images/cars/vw-golf.jpg",
      "alt": "Volkswagen Golf Hatchback",
      "caption": "VW Golf Kompakt Referans",
      "size": "square"
    },
    {
      "src": "assets/images/cars/seat-leon.jpg",
      "alt": "Seat Leon Hatchback",
      "caption": "Seat Leon Sportif Çizgiler",
      "size": "tall"
    },
    {
      "src": "assets/images/cars/skoda-octavia.jpg",
      "alt": "Skoda Octavia Liftback",
      "caption": "Skoda Octavia İşlevselliği",
      "size": "square"
    },
    {
      "src": "assets/images/cars/ford-puma.jpg",
      "alt": "Ford Puma Crossover",
      "caption": "Ford Puma & Kuga SUV Serisi",
      "size": "wide"
    },
    {
      "src": "assets/images/cars/togg-t10x.jpg",
      "alt": "Togg T10X Elektrikli SUV",
      "caption": "Togg T10X Elektrikli Tasarım",
      "size": "square"
    }
  ],
  "faqSection": {
    "eyebrow": "Sıkça Sorulan Sorular",
    "title": "Merak Edilenler",
    "subtitle": "OtoRehber içerikleri, motor seçenekleri ve üyelik hakkında temel bilgiler."
  },
  "faq": [
    {
      "question": "Aynı aracın farklı motor ve beygir seçeneklerini nasıl görebilirim?",
      "answer": "Herhangi bir aracın kartına tıkladığınızda açılan pencerenin üst kısmında o modele ait bütün motor ve beygir seçenekleri (ör. 1.0 TSI 110 HP, 1.5 TSI 150 HP, 1.6 TDI 115 HP) buton olarak listelenir. Seçtiğiniz motora göre teknik özellikler anında güncellenir."
    },
    {
      "question": "Kategorilerden girdiğimde ilgili araçları nasıl görebilirim?",
      "answer": "Kategoriler sayfasından Benzinli, Dizel, Hibrit, Elektrikli veya SUV & Crossover kartına tıkladığınızda otomatik olarak o filtre uygulanmış tüm marka ve modeller açılır."
    },
    {
      "question": "Bir aracı favorilere eklemek için hesap açmak zorunlu mu?",
      "answer": "Evet. Favori araçlarınızı kaydetmek ve sorduğunuz soruların cevaplarını takip etmek için ücretsiz olarak Kayıt Ol / Giriş Yap yapmanız gerekir."
    },
    {
      "question": "Sorduğum soruların cevaplarını nerede görebilirim?",
      "answer": "Giriş yaptıktan sonra üst menüdeki Hesabım butonuna tıklayıp 'Sorularım & Cevaplar' sekmesine geçerek sorduğunuz tüm soruları ve cevaplarını hemen altında görebilirsiniz."
    },
    {
      "question": "Tema değiştirme özelliği kullanıcı tercihini hatırlıyor mu?",
      "answer": "Evet. Sağ üstteki tema butonu Siyah ve Kırmızı temalar arasında geçiş yapar ve tercihinizi localStorage üzerinde saklar."
    }
  ],
  "cta": {
    "eyebrow": "OtoRehber Topluluğu",
    "title": "Rehberleri keşfedin veya inceleme talebi gönderin.",
    "description": "Kararsız kaldığınız iki model arasında kıyaslama istemek, ikinci el ekspertiz sorusu sormak veya yeni bir model ekletmek için bize ulaşabilirsiniz.",
    "exploreLabel": "Modelleri Keşfet",
    "exploreHref": "#brands",
    "contactLabel": "İletişime Geç"
  },
  "footer": {
    "quickLinks": [
      {
        "label": "Ana Sayfa",
        "href": "#hero"
      },
      {
        "label": "Kategoriler",
        "href": "#categories"
      },
      {
        "label": "Bütün Marka & Modeller",
        "href": "#brands"
      },
      {
        "label": "OtoRehber Hakkında",
        "href": "#about"
      },
      {
        "label": "SSS",
        "href": "#faq"
      }
    ],
    "contact": [
      {
        "label": "berat_yazicioglu25@erdogan.edu.tr",
        "href": "mailto:berat_yazicioglu25@erdogan.edu.tr"
      },
      {
        "label": "+90 (212) 000 00 00",
        "href": "tel:+902120000000"
      },
      {
        "label": "İstanbul, Türkiye",
        "href": "#cta"
      }
    ],
    "socials": [
      {
        "name": "Instagram",
        "href": "https://instagram.com",
        "icon": "instagram"
      },
      {
        "name": "LinkedIn",
        "href": "https://linkedin.com",
        "icon": "linkedin"
      },
      {
        "name": "X / Twitter",
        "href": "https://x.com",
        "icon": "x"
      }
    ]
  }
};
