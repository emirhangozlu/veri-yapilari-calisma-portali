import { TopicData } from '../../types';

export const topic05: TopicData = {
  id: '05-queue',
  number: '05',
  shortTitle: 'Kuyruk (Queue)',
  title: '05. Kuyruk (Queue) ve Öncelikli Kuyruk',
  examWeight: 'Yüksek (9 Çıkmış Soru)',
  ready: true,
  overview:
    'Kuyruk (Queue), FIFO (First-In First-Out — İlk Giren İlk Çıkar) prensibiyle çalışan doğrusal veri yapısıdır. Ekleme daima arkadan (rear / son — enqueue), çıkarma ise önden (front / bas — dequeue) yapılır. Bu bölümde gerçek hayat Banka/ATM hikayesiyle Dizi Tabanlı FIFO Kuyruğu, dinamik boyutlu Bağlı Liste Kuyruğunu (Lab 6), Hastane Acil Servisi hikayesiyle Öncelikli Kuyruğu ve sınavların favorisi Yığıt + Kuyruk hibrit algoritmalarını öğreneceksiniz.',
  concepts: [
    {
      id: 't05-c1',
      title: '1. FIFO Prensibi, Banka/ATM Hikayesi ve Dizi Tabanlı Kuyruk',
      summary:
        'Dizi tabanlı kuyrukta front (ön) sıradaki ilk elemanı, rear (arka) ise yeni elemanın ekleneceği ilk boş hücreyi gösterir. enqueue işlemi dizi[rear] = veri; rear++; ile O(1), dequeue işlemi dizi[front]; front++; ile O(1) zamanda çalışır.',
      analogy:
        'Gerçek Hayat Hikayesi — "Banka / ATM Müşteri Sırası" (2024 Vize S2 & Lab 6 Uygulama 3):\nATM önünde sıraya giren 10 müşteri vardır. İlk gelen Ahmet (4 dk), ardından Ayşe (3 dk), sonra Mehmet (5 dk) sıraya girer (enqueue). Ahmet işlemini bitirip önden ayrıldığında (dequeue) sıra Ayşe’ye geçer. Her yeni gelen müşterinin bekleme süresi kendinden önceki müşterinin bekleme + işlem süresine eşittir!',
      glossary: [
        {
          term: 'FIFO (First-In First-Out)',
          def: 'Sıraya ilk giren elemanın ilk hizmet alması ilkesidir (Banka gişesi, yazıcı kuyruğu, BFS graf taraması).',
        },
        {
          term: 'enqueue(x) & dequeue()',
          def: 'enqueue arka uca (rear) eleman ekler O(1); dequeue ön uçtan (front) eleman çıkarır O(1).',
        },
        {
          term: 'Boş ve Dolu Koşulları',
          def: 'Lineer dizi kuyruğunda front == rear (veya es == 0) iken kuyruk boştur; rear == kapasite iken dizi doludur.',
        },
      ],
      workedExample: {
        title: 'ATM Kuyruğunda Ardışık enqueue / dequeue İzlemesi',
        scenario: 'M1, M2, M3 eklenir; M1 çıkar; M4 eklenir; M2 çıkar:',
        table: {
          headers: ['İşlem', 'front', 'rear', 'Aktif Kuyruk (Ön → Arka)'],
          rows: [
            ['enq(M1), enq(M2), enq(M3)', '0', '3', '[M1, M2, M3]'],
            ['deq() → M1 çıktı', '1', '3', '[M2, M3]'],
            ['enq(M4)', '1', '4', '[M2, M3, M4]'],
            ['deq() → M2 çıktı', '2', '4', '[M3, M4]'],
          ],
        },
        conclusion: 'Her işlem tek bir indis artışı ile O(1) zamanda gerçekleşir.',
      },
      sim: {
        engine: 'queue',
        defaultMode: 'linear',
        defaultInput: 'enq M1, enq M2, enq M3, deq, enq M4, deq, enq M5',
      },
      codeKey: 't05-lineer-atm',
      codeTitle: 'DiziATMKuyruk.java — 2024 Vize S2 & Lab 6 Banka Bekleme Süresi (Dizi Tabanlı)',
      code: `public class DiziATMKuyruk {
    static class Musteri {
        String isim;
        int islemSuresi;
        int beklemeSuresi;

        Musteri(String isim, int islemSuresi, int beklemeSuresi) {
            this.isim = isim;
            this.islemSuresi = islemSuresi;
            this.beklemeSuresi = beklemeSuresi;
        }
    }

    private Musteri[] dizi;
    private int front;
    private int rear;

    public DiziATMKuyruk(int kapasite) {
        this.dizi = new Musteri[kapasite];
        this.front = 0;
        this.rear = 0;
    }

    public boolean bosMu() {
        if (front == rear) {
            return true;
        }
        return false;
    }

    // Lab 6 Uygulama-3: Yeni musterinin bekleme suresi otomatik hesaplanir
    public void sirayaGir(String isim, int islemSuresi) {
        if (rear == dizi.length) {
            System.out.println("Kuyruk dolu: " + isim);
            return;
        }
        int bekleme = 0;
        if (!bosMu()) {
            Musteri onceki = dizi[rear - 1];
            bekleme = onceki.beklemeSuresi + onceki.islemSuresi;
        }
        dizi[rear] = new Musteri(isim, islemSuresi, bekleme);
        rear = rear + 1;
    }

    public Musteri islemYap() {
        if (bosMu()) {
            return null;
        }
        Musteri cikan = dizi[front];
        front = front + 1;
        return cikan;
    }

    public static void main(String[] args) {
        DiziATMKuyruk atm = new DiziATMKuyruk(10);
        atm.sirayaGir("Ahmet", 4);
        atm.sirayaGir("Ayse", 3);
        atm.sirayaGir("Mehmet", 5);
        while (!atm.bosMu()) {
            Musteri m = atm.islemYap();
            System.out.println(m.isim + " | Islem: " + m.islemSuresi + " dk | Bekleme: " + m.beklemeSuresi + " dk");
        }
    }
}`,
      consoleOutput: `Ahmet | Islem: 4 dk | Bekleme: 0 dk
Ayse | Islem: 3 dk | Bekleme: 4 dk
Mehmet | Islem: 5 dk | Bekleme: 7 dk`,
    },
    {
      id: 't05-c2',
      title: '2. Bağlı Liste Tabanlı Dinamik Kuyruk (Lab 6 Uygulama 2)',
      summary:
        'Sabit boyutlu dizide kapasite dolduğunda yeni eleman eklenemez. Bağlı liste tabanlı kuyrukta ise bas (front) ve son (rear) düğüm referansları tutulur: enqueue sona (son.ileri = yeni; son = yeni;), dequeue baştan (bas = bas.ileri;) O(1) zamanda yapılır ve kapasite sınırı yoktur.',
      table: {
        headers: ['Özellik', 'Dizi Tabanlı Kuyruk', 'Bağlı Liste Kuyruğu'],
        rows: [
          ['enqueue / dequeue', 'O(1)', 'O(1) (bas + son ile)'],
          ['Kapasite', 'Sabit boyut', 'Dinamik (Bellek dolana kadar büyür)'],
          ['Bellek Ek Yükü', 'Yok (yalnızca veri)', 'Her düğümde +1 ileri referansı'],
        ],
      },
      codeKey: 't05-bagli-kuyruk',
      codeTitle: 'BagliKuyrukLab6.java — BMÜ-221 Lab 6 Uygulama 2 (bas & son ile O(1) FIFO)',
      code: `public class BagliKuyrukLab6 {
    static class Dugum {
        int icerik;
        Dugum ileri;

        Dugum(int icerik) {
            this.icerik = icerik;
            this.ileri = null;
        }
    }

    Dugum bas;
    Dugum son;
    int es;

    public boolean bosMu() {
        if (bas == null) {
            return true;
        }
        return false;
    }

    public void enqueue(int veri) {
        Dugum yeni = new Dugum(veri);
        if (bosMu()) {
            bas = yeni;
            son = yeni;
        } else {
            son.ileri = yeni;
            son = yeni;
        }
        es = es + 1;
    }

    public int dequeue() {
        if (bosMu()) {
            return -1;
        }
        int cikan = bas.icerik;
        bas = bas.ileri;
        if (bas == null) {
            son = null; // Tek eleman silindiyse son da null olmali!
        }
        es = es - 1;
        return cikan;
    }

    public int elemanSayisi() {
        return es;
    }
}`,
      consoleOutput: `enqueue(10), enqueue(20), dequeue() -> 10 | Kalan es = 1`,
      examFocus: {
        patterns: [
          'Lab 6 Uygulama 2: bas ve son işaretçileriyle O(1) enQueue / deQueue yazma.',
        ],
        pitfalls: [
          'Bağlı kuyrukta son eleman silindiğinde if (bas == null) son = null; kontrolünü unutmak!',
        ],
      },
    },
    {
      id: 't05-c3',
      title: '3. Öncelikli Kuyruk (Priority Queue) ve Hastane Acil Servis (Triyaj) Hikayesi',
      summary:
        'Standart kuyrukta yalnızca geliş sırası (FIFO) geçerlidir. Öncelikli kuyrukta ise her elemanın bir öncelik değeri vardır ve dequeue() her zaman en yüksek öncelikli elemanı çıkarır. Aynı önceliğe sahip elemanlar kendi aralarında FIFO sırasını korur.',
      analogy:
        'Gerçek Hayat Hikayesi — "Hastane Acil Servis Triyaj Sistemi" (Lab 6 Ödevi ile Aynı Mantık):\nAcil servise önce hafif baş ağrısı olan Ali (Öncelik 3 - Yeşil), sonra kırık kolu olan Can (Öncelik 2 - Sarı), en son kalp krizi geçiren Ece (Öncelik 1 - Kırmızı) geldi. Öncelikli kuyrukta doktor ilk olarak Ece’yi (P1), sonra Can’ı (P2), en son Ali’yi (P3) muayeneye alır!',
      sim: {
        engine: 'queue',
        defaultMode: 'priority',
        defaultInput: 'enq Ali:3, enq Ece:1, enq Can:2, deq, enq Ela:1, deq',
      },
      codeKey: 't05-priority-queue-array',
      codeTitle: 'AcilServisOncelikliKuyruk.java — İlkel Dizi Tabanlı Öncelikli Kuyruk (FIFO Korumalı)',
      code: `public class AcilServisOncelikliKuyruk {
    static class Hasta {
        String ad;
        int oncelik; // 1 = Kirmizi (En Acil), 2 = Sari, 3 = Yesil

        Hasta(String ad, int oncelik) {
            this.ad = ad;
            this.oncelik = oncelik;
        }
    }

    private Hasta[] dizi;
    private int es;

    public AcilServisOncelikliKuyruk(int kapasite) {
        this.dizi = new Hasta[kapasite];
        this.es = 0;
    }

    // Sirali ekleme (ayni oncelikte FIFO korunur) - O(n)
    public void hastaEkle(String ad, int oncelik) {
        if (es == dizi.length) {
            System.out.println("Acil servis kuyrugu dolu!");
            return;
        }
        int i = es - 1;
        while (i >= 0 && dizi[i].oncelik > oncelik) {
            dizi[i + 1] = dizi[i];
            i = i - 1;
        }
        dizi[i + 1] = new Hasta(ad, oncelik);
        es = es + 1;
    }

    public Hasta muayeneyeAl() {
        if (es == 0) {
            return null;
        }
        Hasta acil = dizi[0];
        for (int i = 0; i < es - 1; i++) {
            dizi[i] = dizi[i + 1];
        }
        es = es - 1;
        return acil;
    }
}`,
      consoleOutput: `Muayene: Ece (P1) -> Ela (P1) -> Can (P2) -> Ali (P3)`,
    },
    {
      id: 't05-c4',
      title: '4. Sınavların Favorisi: Kuyruk + Yığıt Hibrit Algoritmaları',
      summary:
        'BMÜ-221 sınavlarında kuyruk üzerinde yalnızca enqueue ve dequeue kullanarak manipülasyon yapmanız istenir: kuyruğun tamamını ters çevirmek, yalnızca 5’in katlarını yerinde ters çevirmek, ilk k elemanı ters çevirmek veya 20 elemanlı kuyruktan sondan ikinci elemanı silmek. Ortak kural: başlangıçtaki eleman sayısını (int n = q.elemanSayisi()) kaydedip ilkel dizi yığıt kullanmaktır.',
      codeKey: 't05-hibrit-algoritmalar',
      codeTitle: 'KuyrukHibritIslemler.java — 4 Klasik Sınav Sorusu (Sadece enqueue/dequeue + İlkel int[] Yığıt)',
      code: `public class KuyrukHibritIslemler {
    // 1) 2024 Vize (2) S5: Tum kuyrugu yigitla ters cevirme - O(n)
    public static void tersCevir(BagliKuyrukLab6 q) {
        int n = q.elemanSayisi();
        int[] yigit = new int[n];
        int top = -1;

        while (!q.bosMu()) {
            top = top + 1;
            yigit[top] = q.dequeue();
        }
        while (top >= 0) {
            q.enqueue(yigit[top]);
            top = top - 1;
        }
    }

    // 2) 2024 Vize (1) S4b: Sadece 5'in katlarini yerinde ters cevirme - O(n)
    public static void besinKatlariniTersCevir(BagliKuyrukLab6 q) {
        int n = q.elemanSayisi();
        int[] yigit = new int[n];
        int top = -1;

        for (int i = 0; i < n; i++) {
            int x = q.dequeue();
            if (x % 5 == 0) {
                top = top + 1;
                yigit[top] = x;
            }
            q.enqueue(x);
        }
        for (int i = 0; i < n; i++) {
            int x = q.dequeue();
            if (x % 5 == 0) {
                int ters = yigit[top];
                top = top - 1;
                q.enqueue(ters);
            } else {
                q.enqueue(x);
            }
        }
    }

    // 3) 2026 Final S3b: 20 elemanli kuyrukta sondan ikinciyi silme - O(n)
    public static void sondanIkinciyiSil(BagliKuyrukLab6 q) {
        int n = q.elemanSayisi();
        if (n < 2) {
            return;
        }
        for (int i = 0; i < n; i++) {
            int x = q.dequeue();
            if (i != n - 2) {
                q.enqueue(x);
            }
        }
    }
}`,
      consoleOutput: `[50, 19, 25, 14, 45, 27, 10, 32] -> [10, 19, 45, 14, 25, 27, 50, 32]`,
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Queue Data Structure & Array Priority Queue',
      url: 'https://www.geeksforgeeks.org/',
      note: 'FIFO dizi/bağlı liste kuyruk ve öncelikli kuyruk implementasyonları.',
    },
    {
      label: 'Open Data Structures (Java) — FIFO Queue',
      url: 'https://opendatastructures.org/ods-java/',
      note: 'O(1) FIFO kuyruk değişmezleri ve bağlı kuyruk tasarımı.',
    },
  ],
  examQuestions: [
    {
      id: 't05-q1',
      year: '2023',
      examName: '2023 Vize (A) — Soru 3',
      title: 'Kuyruk ile Fibonacci Üreten fun(n) Fonksiyonunun Ekran Çıktısı',
      points: '10p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        'Aşağıdaki sözde kodu göz önüne alarak ekran çıktısını yazınız:\nvoid fun(int n) {\n  IntQueue q = new IntQueue();\n  q.ekle(0); q.ekle(1);\n  for (int i = 0; i < 5; i++) {\n    int a = q.cikar(); int b = q.cikar();\n    q.ekle(b); q.ekle(a + b);\n    print(a);\n  }\n}',
      whatIsAsked:
        'Başlangıçta [0, 1] bulunan kuyruk üzerinde 5 tur boyunca iki eleman çıkarıp b ve (a + b) ekleyen döngünün ekrana yazdırdığı 5 sayıyı adım adım bulmak.',
      strategy:
        'Her turda kuyruğun önündeki iki sayı (a, b) çıkarılır; b tekrar eklenir, arkasına a + b eklenir ve a ekrana yazılır. Bu yapı tam olarak Fibonacci serisini üretir.',
      steps: [
        'Başlangıç: q.ekle(0), q.ekle(1) → Kuyruk: [0, 1].',
        'i = 0: a = 0, b = 1 çıkar → q.ekle(1), q.ekle(0 + 1 = 1) → Kuyruk: [1, 1] → Ekran: 0.',
        'i = 1: a = 1, b = 1 çıkar → q.ekle(1), q.ekle(1 + 1 = 2) → Kuyruk: [1, 2] → Ekran: 1.',
        'i = 2: a = 1, b = 2 çıkar → q.ekle(2), q.ekle(1 + 2 = 3) → Kuyruk: [2, 3] → Ekran: 1.',
        'i = 3: a = 2, b = 3 çıkar → q.ekle(3), q.ekle(2 + 3 = 5) → Kuyruk: [3, 5] → Ekran: 2.',
        'i = 4: a = 3, b = 5 çıkar → q.ekle(5), q.ekle(3 + 5 = 8) → Kuyruk: [5, 8] → Ekran: 3.',
      ],
      traceTable: {
        headers: ['Tur (i)', 'Çıkan (a, b)', 'Eklenen (b, a+b)', 'Kuyruk (Ön → Arka)', 'Ekran Çıktısı'],
        rows: [
          ['Başlangıç', '—', '0, 1', '[0, 1]', '—'],
          ['i = 0', 'a=0, b=1', '1, 1', '[1, 1]', '0'],
          ['i = 1', 'a=1, b=1', '1, 2', '[1, 2]', '1'],
          ['i = 2', 'a=1, b=2', '2, 3', '[2, 3]', '1'],
          ['i = 3', 'a=2, b=3', '3, 5', '[3, 5]', '2'],
          ['i = 4', 'a=3, b=5', '5, 8', '[5, 8]', '3'],
        ],
      },
      sims: [
        {
          engine: 'queue',
          defaultMode: 'linear',
          defaultInput: 'enq 0, enq 1, deq, deq, enq 1, enq 1, deq, deq, enq 1, enq 2',
          title: 'Canlı Simülasyon — 2023 Vize (A) S3 İlk Turların FIFO İzlemesi',
        },
      ],
      finalResult: 'Ekran çıktısı: 0  1  1  2  3 (ilk 5 Fibonacci sayısı).',
      pitfall:
        'print(a) yerine print(a + b) yazıldığını sanıp 1, 2, 3, 5, 8 cevabını vermek! Ekrana yazılan değişken a’dır.',
    },
    {
      id: 't05-q2',
      year: '2023',
      examName: '2023 Final — Soru 1-ii',
      title: 'Yığıt (LIFO) ve Kuyruk (FIFO) Birlikte İzleme (s + q Toplamı)',
      points: 'Kısa Cevap',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2023_final/2023_final_sayfa_3.jpg'],
      questionText:
        'Boş bir yığıta Push(54); Push(52); pop(); Push(55); Push(62); s = pop(); işlemleri;\nboş bir kuyruğa ise enqueue(21); enqueue(24); dequeue(); enqueue(28); enqueue(32); q = dequeue(); işlemleri yapılıyor.\ns + q toplamı kaçtır?',
      whatIsAsked:
        'Aynı anda hem Yığıt (LIFO) hem Kuyruk (FIFO) işlemlerini hatasız izleyip dönen s ve q değerlerini toplamak.',
      strategy:
        'Yığıtta pop() daima EN SON gireni (sağdan), kuyrukta dequeue() daima EN İLK gireni (soldan) çıkarır. İki yapıyı ayrı tablolarda izle!',
      steps: [
        'Yığıt: Push(54) → [54], Push(52) → [54, 52], pop() → 52 çıkar, kalır [54].',
        'Yığıt devam: Push(55) → [54, 55], Push(62) → [54, 55, 62], s = pop() → s = 62.',
        'Kuyruk: enq(21) → [21], enq(24) → [21, 24], deq() → 21 çıkar, kalır [24].',
        'Kuyruk devam: enq(28) → [24, 28], enq(32) → [24, 28, 32], q = deq() → q = 24.',
        'Toplam: s + q = 62 + 24 = 86.',
      ],
      traceTable: {
        headers: ['Adım', 'Yığıt İşlemi & Durumu (Alt → Üst)', 'Kuyruk İşlemi & Durumu (Ön → Arka)'],
        rows: [
          ['1–2', 'Push(54), Push(52) → [54, 52]', 'enq(21), enq(24) → [21, 24]'],
          ['3', 'pop() → 52 çıktı, [54]', 'deq() → 21 çıktı, [24]'],
          ['4–5', 'Push(55), Push(62) → [54, 55, 62]', 'enq(28), enq(32) → [24, 28, 32]'],
          ['6', 's = pop() → s = 62', 'q = deq() → q = 24'],
        ],
      },
      sims: [
        {
          engine: 'stack-expr',
          defaultMode: 'array-stack',
          defaultInput: 'push 54, push 52, pop, push 55, push 62, pop',
          title: 'Cevap 1 Simülasyonu — Yığıt (LIFO) İşlemleri (s = 62)',
        },
        {
          engine: 'queue',
          defaultMode: 'linear',
          defaultInput: 'enq 21, enq 24, deq, enq 28, enq 32, deq',
          title: 'Cevap 2 Simülasyonu — Kuyruk (FIFO) İşlemleri (q = 24)',
        },
      ],
      finalResult: 's = 62,  q = 24  ⇒  s + q = 86',
      pitfall:
        'Kuyruktaki ikinci dequeue() sonucunu 28 veya 32 sanmak! İlk dequeue() 21’i çıkardığı için ikinci dequeue() sırada bekleyen 24’ü çıkarır.',
    },
    {
      id: 't05-q3',
      year: '2024',
      examName: '2024 Vize (1) — Soru 2',
      title: '10 Kişilik ATM Kuyruğu Modelleme ve Sırayla İşlem Yapma',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_1.jpg'],
      questionText:
        'ATM’den para çekmeye çalışan 10 kişi bulunmaktadır. Bu kişilerin ATM’deki sırasını modelleyen veri yapısını oluşturarak ATM’de hiç kimse kalmayana kadar işlem yapan Java kodunu yazınız.',
      whatIsAsked:
        '10 kapasiteli ilkel dizi (veya bağlı liste) tabanlı FIFO kuyruk sınıfını (enqueue, dequeue, bosMu) sıfırdan yazıp 10 kişiyi sıraya almak ve kuyruk boşalana kadar tek tek işlem yaptırmak.',
      strategy:
        'Sabit 10 kişi verildiği için String[] dizi = new String[10], front = 0, rear = 0 ile sade bir dizi kuyruğu yaz. Önce 10 kişiyi enqueue ile ekle, sonra while (!atm.bosMu()) döngüsüyle dequeue() yaparak işlemi bitir.',
      steps: [
        'ATMKuyrugu sınıfında String[] kisiler = new String[10], front = 0, rear = 0 tanımla.',
        'bosMu() → return front == rear;, doluMu() → return rear == kisiler.length;.',
        'enqueue(String ad) → dolu değilse kisiler[rear] = ad; rear = rear + 1;.',
        'dequeue() → boş değilse String cikan = kisiler[front]; front = front + 1; return cikan;.',
        'main içinde 10 kişiyi kuyruğa al, while (!atm.bosMu()) ile sırayla para çektir.',
      ],
      sim: {
        engine: 'queue',
        defaultMode: 'linear',
        defaultInput: 'enq K1, enq K2, enq K3, enq K4, deq, deq, enq K5',
        title: 'ATM FIFO Kuyruğu Canlı Simülatörü',
      },
      codeKey: 't05-exam-q3-atm-10kisi',
      codeTitle: 'ATMKuyrugu2024.java — 10 Kişilik İlkel Dizi Kuyruğu (java.util.* Yok)',
      code: `public class ATMKuyrugu2024 {
    private String[] kisiler;
    private int front;
    private int rear;

    public ATMKuyrugu2024(int kapasite) {
        this.kisiler = new String[kapasite];
        this.front = 0;
        this.rear = 0;
    }

    public boolean bosMu() {
        return front == rear;
    }

    public boolean doluMu() {
        return rear == kisiler.length;
    }

    public void enqueue(String kisi) {
        if (doluMu()) {
            System.out.println("ATM kuyrugu dolu!");
            return;
        }
        kisiler[rear] = kisi;
        rear = rear + 1;
    }

    public String dequeue() {
        if (bosMu()) {
            System.out.println("ATM kuyrugu bos!");
            return null;
        }
        String islenen = kisiler[front];
        front = front + 1;
        return islenen;
    }

    public static void main(String[] args) {
        ATMKuyrugu2024 atm = new ATMKuyrugu2024(10);
        for (int i = 1; i <= 10; i++) {
            atm.enqueue("Musteri-" + i);
        }

        while (!atm.bosMu()) {
            String kisi = atm.dequeue();
            System.out.println(kisi + " parasini cekti ve siradan ayrildi.");
        }
        System.out.println("ATM onunde kimse kalmadi.");
    }
}`,
      consoleOutput: `Musteri-1 parasini cekti ve siradan ayrildi.
...
Musteri-10 parasini cekti ve siradan ayrildi.
ATM onunde kimse kalmadi.`,
      finalResult: 'Her enqueue ve dequeue O(1), 10 kişinin tamamının işlenmesi O(n) zamanda tamamlanır.',
      pitfall:
        'Hazır java.util.Queue / LinkedList kullanmak (sınavda yasaktır!) veya bosMu() kontrolünü unutup boş kuyruktan çekim yapmak.',
    },
    {
      id: 't05-q4',
      year: '2024',
      examName: '2024 Vize (1) — Soru 4b',
      title: 'Kuyruktaki 5 ile Bölünen Numaraları Yığıtla Ters Çevirme',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_3.jpg'],
      questionText:
        'Bir kuyrukta öğrenci numaraları bulunmaktadır. 5 ile tam bölünebilen numaraların kendi aralarındaki sırası bir yığıt kullanılarak tersine çevrilecek, diğer numaralar ise tam olarak eski konumlarında kalacaktır.\nÖrnek: [50, 19, 25, 14, 45, 27, 10, 32]  ⇒  [10, 19, 45, 14, 25, 27, 50, 32].',
      whatIsAsked:
        'Kuyruğun orijinal konumlarını bozmadan yalnızca x % 5 == 0 olan elemanları yardımcı bir yığıtla terslemek.',
      strategy:
        'Kuyruk boyutunu (int n = q.elemanSayisi()) en başta kaydet ve TAM 2 TUR dön! 1. turda x % 5 == 0 olanları yığıta push et ve TÜM elemanları kuyruğa geri enqueue et. 2. turda x % 5 == 0 geldikçe yığıttan pop() edip koy, diğerlerini aynen geri koy!',
      steps: [
        'int n = q.elemanSayisi(); al ve int[] yigit = new int[n]; int top = -1; aç.',
        '1. Tur (i = 0..n-1): x = q.dequeue(). Eğer x % 5 == 0 ise yigit[++top] = x. Ardından q.enqueue(x) ile sırayı koruyarak geri koy. (Yığıt: alt [50, 25, 45, 10] üst).',
        '2. Tur (i = 0..n-1): x = q.dequeue(). Eğer x % 5 == 0 ise q.enqueue(yigit[top--]) (tepeden 10, 45, 25, 50 sırasıyla yerleşir!), değilse q.enqueue(x) (19, 14, 27, 32 yerini korur!).',
      ],
      traceTable: {
        headers: ['Aşama', 'Kuyruk İçeriği (Ön → Arka)', 'Yardımcı Yığıt (Alt → Üst)'],
        rows: [
          ['Başlangıç', '[50, 19, 25, 14, 45, 27, 10, 32]', '[]'],
          ['1. Tur Sonu', '[50, 19, 25, 14, 45, 27, 10, 32] (korundu)', '[50, 25, 45, 10]'],
          ['2. Tur Sonu', '[10, 19, 45, 14, 25, 27, 50, 32]', '[] (boşaldı)'],
        ],
      },
      codeKey: 't05-exam-q4-besin-katlari',
      codeTitle: 'BesinKatlariTers2024.java — 2 Turlu O(n) Kuyruk + Yığıt Çözümü',
      code: `public static void besinKatlariniTersle(BagliKuyrukLab6 q) {
    int n = q.elemanSayisi();
    int[] yigit = new int[n];
    int top = -1;

    // 1. Tur: 5'in katlarini yigita topla, tum elemanlari kuyruga geri koy
    for (int i = 0; i < n; i++) {
        int x = q.dequeue();
        if (x % 5 == 0) {
            top = top + 1;
            yigit[top] = x;
        }
        q.enqueue(x);
    }

    // 2. Tur: 5'in kati geldikce yigittan (ters sirada) yerlestir
    for (int i = 0; i < n; i++) {
        int x = q.dequeue();
        if (x % 5 == 0) {
            int tersEleman = yigit[top];
            top = top - 1;
            q.enqueue(tersEleman);
        } else {
            q.enqueue(x);
        }
    }
}`,
      consoleOutput: `Once: [50, 19, 25, 14, 45, 27, 10, 32]
Sonra: [10, 19, 45, 14, 25, 27, 50, 32]`,
      finalResult: 'Zaman: O(n), Ek Bellek: O(n). 5’in katları terslenir, diğer tüm elemanlar eski indeksinde kalır.',
      pitfall:
        '1. turda for (int i = 0; i < n; i++) yerine while (!q.bosMu()) yazmak! Hem çekip hem geri eklediğin için kuyruk hiç boşalmaz ve sonsuz döngüye girer.',
    },
    {
      id: 't05-q5',
      year: '2024',
      examName: '2024 Vize (2) — DÇ1 Soru 5',
      title: 'Kuyruğun Tamamını Yardımcı Yığıt ile Ters Çevirme & Karmaşıklık Analizi',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        'Tam sayıları tutan bir kuyruk veri yapısının içeriğini ters çevirmeniz isteniyor. İşlemi hangi yardımcı veri yapısı ile gerçekleştirebilirsiniz? Karmaşıklık analizini yapıp metodu sıfırdan yazınız (Örnek: 2 4 6 8 10 → 10 8 6 4 2).',
      whatIsAsked:
        'Kuyruğu terslemek için en uygun yardımcı yapının Yığıt (Stack — LIFO) olduğunu belirtmek, zaman/alan karmaşıklığını O(n) / O(n) olarak açıklamak ve metodu sıfırdan yazmak.',
      strategy:
        'İki basit while döngüsü: (1) Kuyruk boşalana kadar her elemanı dequeue() edip yığıta push() et; (2) Yığıt boşalana kadar her elemanı pop() edip kuyruğa enqueue() et!',
      steps: [
        'Yardımcı veri yapısı: Yığıt (Stack) — çünkü LIFO (Son Giren İlk Çıkar) sırayı doğal olarak ters çevirir.',
        '1. Döngü: 2, 4, 6, 8, 10 kuyruktan çekilip yığıta itilir → Yığıt: alt [2, 4, 6, 8, 10] üst.',
        '2. Döngü: Yığıttan sırasıyla 10, 8, 6, 4, 2 çekilip kuyruğa eklenir → Kuyruk: [10, 8, 6, 4, 2].',
        'Karmaşıklık: Her eleman tam 1 kez kuyruktan yığıta, 1 kez yığıttan kuyruğa taşınır → Zaman O(n), Ek Bellek O(n).',
      ],
      traceTable: {
        headers: ['Aşama', 'Kuyruk (Ön → Arka)', 'Yığıt (Alt → Üst)'],
        rows: [
          ['Başlangıç', '[2, 4, 6, 8, 10]', '[]'],
          ['1. Döngü Sonu (Kuyruk → Yığıt)', '[]', '[2, 4, 6, 8, 10]'],
          ['2. Döngü Sonu (Yığıt → Kuyruk)', '[10, 8, 6, 4, 2]', '[]'],
        ],
      },
      codeKey: 't05-exam-q5-kuyruk-ters',
      codeTitle: 'KuyrukTersCevir2024.java — İlkel Dizi Yığıtla O(n) Kuyruk Tersleme',
      code: `public static void kuyruguTersCevir(BagliKuyrukLab6 q) {
    int n = q.elemanSayisi();
    if (n <= 1) {
        return;
    }

    int[] yigit = new int[n];
    int top = -1;

    // 1) Kuyruktaki tum elemanlari yigita bosalt (FIFO -> LIFO)
    while (!q.bosMu()) {
        top = top + 1;
        yigit[top] = q.dequeue();
    }

    // 2) Yigittan cekerken kuyruga geri ekle (ters sira olusur)
    while (top >= 0) {
        q.enqueue(yigit[top]);
        top = top - 1;
    }
}`,
      consoleOutput: `Once: 2 4 6 8 10 | Sonra: 10 8 6 4 2`,
      finalResult: 'Yardımcı yapı: Yığıt (Stack). Zaman karmaşıklığı: O(n), Alan karmaşıklığı: O(n).',
      pitfall:
        'Karmaşıklık analizini yazmayı unutmak! Soru açıkça hem yardımcı yapıyı, hem karmaşıklık analizini hem de kodu istemektedir.',
    },
    {
      id: 't05-q6',
      year: '2026',
      examName: '2026 Final — Soru 3b',
      title: '20 Elemanlı Kuyrukta Sondan İkinci Elemanı Silme',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        '20 elemanlı bir kuyruk yapısı oluşturup kuyruktaki sondan ikinci elemanı (19. sıradaki, 0-indisli 18.) silen Java kodlarını yazınız ve işlemin mantığını şekil üzerinde gösteriniz.',
      whatIsAsked:
        'FIFO kuyrukta ortadan rastgele erişim olmadan, yalnızca enqueue ve dequeue kullanarak 19. elemanı atlayıp diğer 19 elemanın sırasını koruyarak kuyruğu güncellemek.',
      strategy:
        'n = 20 için for (int i = 0; i < n; i++) döngüsü kur: her adımda x = q.dequeue() yap; i != n - 2 (yani i != 18) ise q.enqueue(x) ile arkaya geri ekle, i == 18 olduğunda ekleme yapma (silinmiş olur)!',
      steps: [
        '20 elemanlı kuyruğu (1, 2, ..., 18, 19, 20) enqueue ile doldur.',
        'n = q.elemanSayisi() (20) değerini al; n < 2 ise sondan ikinci yoktur, çık.',
        'i = 0..17 (ilk 18 eleman): önden çekilir, arkaya aynen eklenir.',
        'i = 18 (19. eleman — sondan ikinci!): önden çekilir ama enqueue EDİLMEZ → kuyruktan silinir!',
        'i = 19 (20. eleman — son eleman): önden çekilir, arkaya eklenir → sıra [1, 2, ..., 18, 20] olarak korunur!',
      ],
      traceTable: {
        headers: ['Döngü İndisi (i)', 'Çekilen Eleman', 'Karar (i != 18)', 'Durum'],
        rows: [
          ['0 .. 17', '1 .. 18', 'Evet → enqueue', 'İlk 18 eleman sırayla arkaya taşındı'],
          ['18 (n - 2)', '19 (Sondan 2.)', 'Hayır → ATLA (SİL!)', '19 kuyruktan kalıcı olarak çıkarıldı'],
          ['19 (n - 1)', '20 (Son eleman)', 'Evet → enqueue', 'Sonuç: [1, 2, ..., 18, 20] (19 eleman)'],
        ],
      },
      sim: {
        engine: 'queue',
        defaultMode: 'linear',
        defaultInput: 'enq 1, enq 2, enq 3, enq 4, enq 5, deq, enq 1',
        title: 'Kuyrukta Döngüsel Çek-Ekle (dequeue → enqueue) Mantığı Simülatörü',
      },
      codeKey: 't05-exam-q6-sondan-ikinci',
      codeTitle: 'SondanIkinciSil2026.java — 20 Elemanlı Kuyrukta O(n) Silme',
      code: `public static void sondanIkinciyiSil(BagliKuyrukLab6 q) {
    int n = q.elemanSayisi();
    if (n < 2) {
        System.out.println("Yeterli eleman yok!");
        return;
    }

    for (int i = 0; i < n; i++) {
        int eleman = q.dequeue();
        // Sondan ikinci elemanin indisi (n - 2) -> sadece onu geri ekleme!
        if (i != n - 2) {
            q.enqueue(eleman);
        }
    }
}`,
      consoleOutput: `20 eleman -> 19 silindi -> Kalan 19 eleman: 1 2 ... 18 20`,
      finalResult: 'O(n) zamanda, O(1) ek bellekle sondan ikinci eleman silinir ve kalan 19 elemanın sırası korunur.',
      pitfall:
        'Sondan ikinci elemanı (i == n - 2) sildikten sonra döngüyü break ile bitirmek! O zaman son eleman (20) kuyruğun EN BAŞINDA kalır ve tüm sıralama bozulur!',
    },
  ],
  predictedQuestions: [
    {
      id: 't05-p1',
      title: 'Tahmini 1: Kuyruktaki İlk k Elemanı Ters Çevirme',
      difficulty: 'Sınav Klasik',
      questionText: '[10, 20, 30, 40, 50] kuyruğunda ilk k=3 elemanı ters çevirip [30, 20, 10, 40, 50] elde ediniz.',
      solutionSummary: 'İlk k elemanı yığıta al, yığıttan kuyruğa geri ekle ([40, 50, 30, 20, 10]), sonra kalan n - k elemanı önden çekip arkaya ekle ([30, 20, 10, 40, 50]).',
    },
    {
      id: 't05-p2',
      title: 'Tahmini 2: Kuyruk ile 1..N Arası İkili (Binary) Sayıları Üretme',
      difficulty: 'Zor',
      questionText: 'Kuyruk kullanarak 1’den 5’e kadar ikili sayıları ("1", "10", "11", "100", "101") nasıl üretirsiniz?',
      solutionSummary: 'Kuyruğa "1" ekle; her adımda s = dequeue() yazdır, sonra enqueue(s + "0") ve enqueue(s + "1") yap.',
    },
    {
      id: 't05-p3',
      title: 'Tahmini 3: İki Kuyrukla Yığıt (push/pop) Tasarımı',
      difficulty: 'Orta',
      questionText: 'İki FIFO kuyruk kullanarak LIFO çalışan bir yığıtın pop() maliyeti nedir?',
      solutionSummary: 'Son eleman kalana kadar n - 1 eleman ikinci kuyruğa aktarılır, son eleman döndürülür: O(n).',
    },
    {
      id: 't05-p4',
      title: 'Tahmini 4: Öncelikli Kuyrukta Eşit Öncelik Kuralı',
      difficulty: 'Orta',
      questionText: 'Aynı önceliğe sahip iki hasta geldiğinde sıralı dizide > yerine >= kullanılırsa ne bozulur?',
      solutionSummary: 'Sonradan gelen hasta öne geçer ve aynı öncelik grubundaki FIFO adaleti bozulur; kesinlikle > kullanılmalıdır.',
    },
  ],
};
