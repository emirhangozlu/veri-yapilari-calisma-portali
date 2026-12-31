import { TopicData } from '../../types';

export const topic09: TopicData = {
  id: '09-heap',
  number: '09',
  shortTitle: 'Binary Heap & Heap Sort',
  title: '09. Yığın (Binary Heap), Öncelik Kuyruğu ve Heap Sort',
  examWeight: 'Yüksek (7 Çıkmış Soru)',
  ready: true,
  overview:
    'Binary Heap, düğüm referansı (pointer) kullanmadan doğrudan tek boyutlu bir dizide saklanan Tam İkili Ağaç (Complete Binary Tree) yapısıdır. BST’den farklı olarak sol ve sağ kardeşler arasında sıralama şartı yoktur; yalnızca Ebeveyn–Çocuk ilişkisi (Max-Heap’te ebeveyn ≥ çocuklar, Min-Heap’te ebeveyn ≤ çocuklar) zorunludur. Bu bölümde 0-indisli dizi matematiğini, siftUp/siftDown (yukarı çık / aşağı in) adımlarını, Floyd Build-Heap’in neden O(n) olduğunu, Heap Sort’u ve sınavda çıkan tüm dizi metotlarını sıfırdan öğreneceksiniz.',
  concepts: [
    {
      id: 't09-c1',
      focusLabel: 'Heap Mantığı & Dizi İndeksleri (Java)',
      title: '1. Binary Heap Nedir? Tam İkili Ağaç Özelliği ve Dizi İndeks Formülleri',
      summary:
        'Binary Heap iki kuralı aynı anda sağlar: (1) Şekil Özelliği: Tam İkili Ağaçtır (son seviye hariç tüm seviyeler tamamen dolu, son seviye en soldan doldurulur — arada boşluk olamaz!). (2) Heap Özelliği: Max-Heap’te her ebeveyn çocuklarından büyük veya eşittir (kök = en büyük); Min-Heap’te her ebeveyn çocuklarından küçük veya eşittir (kök = en küçük). Boşluksuz tam ağaç olduğu için sol/sag referansları yerine tek boyutlu bir dizide sıfır bellek israfıyla tutulur!',
      analogy:
        'Gerçek Hayat Örnekleri (Medium):\n• Hastane Acil Servisi (Triyaj): En kritik hastaya O(1) sürede ulaşmak, yeni hasta geldiğinde O(log n) sürede yerleştirmek.\n• İşletim Sistemi CPU Görev Zamanlayıcısı & Dijkstra GPS Navigasyonu: Her adımda en yüksek öncelikli görevi veya en kısa mesafeli kavşağı O(log n) sürede çekmek.\n• YouTube / Spotify "Top-K" Trendler: Milyonlarca veri içinden en popüler 10 öğeyi diziyi tam sıralamadan Min-Heap ile bulmak!',
      glossary: [
        {
          term: '0-İndisli Dizi Formülleri (Standart Java)',
          def: 'İndis i için: Ebeveyn = (i - 1) / 2, Sol Çocuk = 2 * i + 1, Sağ Çocuk = 2 * i + 2. Kök = dizi[0].',
        },
        {
          term: 'İç Düğümler vs Yaprak Düğümler',
          def: 'n elemanlı bir heap dizisinde iç düğümler 0 .. (n/2 - 1), yaprak düğümler ise n/2 .. (n - 1) indislerindedir. Yani düğümlerin tam yarısı yapraktır!',
        },
        {
          term: 'BST vs Binary Heap Farkı',
          def: 'BST’de sol < kök < sağ vardır ve Inorder sıralıdır. Heap’te kardeşler arası sıra yoktur (sol çocuk sağdan büyük veya küçük olabilir); yalnızca ebeveyn–çocuk kıyaslanır!',
        },
      ],
      table: {
        headers: ['İşlem', 'Zaman Karmaşıklığı', 'Nasıl Çalışır?'],
        rows: [
          ['findMax / findMin (peek)', 'O(1)', 'Doğrudan dizi[0] okunur'],
          ['ekle / insert (siftUp)', 'O(log n)', 'Sona yaz, ebeveynden büyükse (Max) yukarı takas et'],
          ['extractMax / Min (siftDown)', 'O(log n)', 'Son elemanı köke koy, büyük/küçük çocukla aşağı indir'],
          ['Build-Heap (Floyd)', 'O(n) (NOT O(n log n)!)', 'Son iç düğümden (n/2 - 1) 0’a doğru siftDown'],
          ['Heap’te Rastgele Arama', 'O(n)', 'Kardeş sırası olmadığı için tüm dizi taranabilir'],
        ],
      },
      sim: {
        engine: 'heap-sort',
        defaultMode: 'max-heap',
        defaultInput: '42, 29, 35, 18, 25, 12, 30',
        title: 'Canlı Görsel — 0-İndisli Dizi & Tam İkili Ağaç Birebir Eşleşmesi (ata = (i-1)/2, sol = 2i+1, sağ = 2i+2)',
      },
      codeKey: 't09-lab10-maxheap',
      codeTitle: 'MaxHeapLab10.java — BMÜ-221 Lab 10 Standardında ekle (yukariCik) & azamiDondur (asagiIn)',
      code: `public class MaxHeapLab10 {
    private int[] dizi;
    private int kapasite;
    private int adet;

    public MaxHeapLab10(int kapasite) {
        this.kapasite = kapasite;
        this.dizi = new int[kapasite];
        this.adet = 0;
    }

    public boolean bosMu() {
        if (adet == 0) {
            return true;
        }
        return false;
    }

    // Ekleme: Dizinin sonuna koy ve yukariCik (siftUp) - O(log n)
    public void ekle(int veri) {
        if (adet == kapasite) {
            System.out.println("Heap dolu!");
            return;
        }
        dizi[adet] = veri;
        yukariCik(adet);
        adet = adet + 1;
    }

    private void yukariCik(int i) {
        while (i > 0) {
            int ata = (i - 1) / 2;
            if (dizi[i] > dizi[ata]) {
                int temp = dizi[i];
                dizi[i] = dizi[ata];
                dizi[ata] = temp;
                i = ata;
            } else {
                break;
            }
        }
    }

    // Kokten cikarma (extractMax): Son elemani koke al ve asagiIn (siftDown) - O(log n)
    public int azamiDondur() {
        if (bosMu()) {
            return -1;
        }
        int kok = dizi[0];
        adet = adet - 1;
        dizi[0] = dizi[adet];
        asagiIn(0);
        return kok;
    }

    private void asagiIn(int i) {
        while (2 * i + 1 < adet) {
            int sol = 2 * i + 1;
            int sag = 2 * i + 2;
            int enBuyuk = sol;

            // Sag cocuk varsa ve soldan buyukse enBuyuk sag olur
            if (sag < adet && dizi[sag] > dizi[sol]) {
                enBuyuk = sag;
            }
            if (dizi[i] < dizi[enBuyuk]) {
                int temp = dizi[i];
                dizi[i] = dizi[enBuyuk];
                dizi[enBuyuk] = temp;
                i = enBuyuk;
            } else {
                break;
            }
        }
    }

    public static void main(String[] args) {
        MaxHeapLab10 h = new MaxHeapLab10(15);
        int[] veriler = {77, 22, 9, 68, 18, 34};
        for (int i = 0; i < veriler.length; i++) {
            h.ekle(veriler[i]);
        }
        System.out.println("En buyuk (kok): " + h.azamiDondur());
        System.out.println("Sonraki en buyuk: " + h.azamiDondur());
    }
}`,
      consoleOutput: `En buyuk (kok): 77
Sonraki en buyuk: 68`,
    },
    {
      id: 't09-c2',
      focusLabel: 'Max-Heap & Min-Heap Canlı Görsel',
      title: '2. Canlı Ağaç + Eşzamanlı Dizi Görselleştirme (Max-Heap & Min-Heap)',
      summary:
        'Sınavlarda verilen bir sayı veya harf dizisini (örn. 2026 Final harfli Max-Heap veya 2023 Ek Min-Heap) adım adım hem ağaç hem dizi olarak çizmeniz istenir. Her ekle işleminde yeni eleman en alttaki ilk boş yaprağa konup yukarı tırmanır (siftUp); her sil işleminde son yaprak köke taşınıp aşağı iner (siftDown).',
      workedExample: {
        title: '2018 Final S5: 77, 22, 9, 68, 18, 34 Max-Heap Kurulum Adımları',
        scenario: 'Her ekleme sonrası 0-indisli dizinin değişimini izleyelim:',
        table: {
          headers: ['Eklenen', 'SiftUp Takası', 'Dizi Durumu [0..n-1]'],
          rows: [
            ['77, 22, 9', 'Takas yok (22 < 77, 9 < 77)', '[77, 22, 9]'],
            ['68 (indis 3)', 'ata = (3-1)/2 = 1 (22) → 68 > 22 takas! ata = 0 (77) → dur', '[77, 68, 9, 22]'],
            ['18 (indis 4)', 'ata = 1 (68) → 18 < 68 dur', '[77, 68, 9, 22, 18]'],
            ['34 (indis 5)', 'ata = (5-1)/2 = 2 (9) → 34 > 9 takas! ata = 0 (77) → dur', '[77, 68, 34, 22, 18, 9]'],
          ],
        },
        conclusion: 'Aşağıdaki simülatörde "2018 Final Max" ve "2023 Ek Min-Heap" butonlarına basarak ağaç ile dizi arasındaki birebir eşleşmeyi canlı izleyin!',
      },
      sims: [
        {
          engine: 'heap-sort',
          defaultMode: 'max-heap',
          defaultInput: '77, 22, 9, 68, 18, 34',
          title: 'Canlı Görsel 1 — Max-Heap Kurulumu (77, 22, 9, 68, 18, 34 → Kök = 77)',
        },
        {
          engine: 'heap-sort',
          defaultMode: 'min-heap',
          defaultInput: '4, 9, 3, 7, 2, 5, 8, 6, 1',
          title: 'Canlı Görsel 2 — Min-Heap Kurulumu (4, 9, 3, 7, 2, 5, 8, 6, 1 → Kök = 1)',
        },
      ],
      codeKey: 't09-sinav-dizi-metotlari',
      codeTitle: 'HeapSinavMetotlari.java — maxheapmi, ucluHeapMi (Lab 10 Ödev), goster (Atalar) & yazkucukX',
      code: `public class HeapSinavMetotlari {
    // 1) 2022 Final S3 & Lab 10: Dizi Max-Heap mi? (Cift uzunluk sinir korumali!)
    public static boolean maxheapmi(int[] d) {
        int n = d.length;
        for (int i = 0; i <= (n - 2) / 2; i++) {
            int sol = 2 * i + 1;
            int sag = 2 * i + 2;
            if (sol < n && d[i] < d[sol]) {
                return false;
            }
            if (sag < n && d[i] < d[sag]) {
                return false;
            }
        }
        return true;
    }

    // 2) Lab 10 Odevi: 3'lu (Ternary) Max-Heap kontrolu (cocuklar: 3*i+1, 3*i+2, 3*i+3)
    public static boolean ucluMaxHeapMi(int[] d) {
        int n = d.length;
        for (int i = 0; i < n; i++) {
            for (int c = 1; c <= 3; c++) {
                int cocuk = 3 * i + c;
                if (cocuk < n && d[i] < d[cocuk]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 3) 2025 Final S2: Indisi verilen elemanin TUM atalarini yazdirir - O(log n)
    public static void gosterAtalar(int[] dizi, int indis) {
        if (indis <= 0 || indis >= dizi.length) {
            System.out.println("Ata yok.");
            return;
        }
        int curr = indis;
        while (curr > 0) {
            curr = (curr - 1) / 2;
            System.out.print(dizi[curr] + " ");
        }
        System.out.println();
    }

    // 4) 2023 Final S6: Min-Heap'te x'ten kucukleri budamali yazdirir - O(k)
    public static void yazkucukX(int[] minHeap, int boyut, int i, int x) {
        if (i >= boyut) {
            return;
        }
        if (minHeap[i] >= x) {
            return; // Alt agactaki tum elemanlar >= x olacagindan budanir!
        }
        System.out.print(minHeap[i] + " ");
        yazkucukX(minHeap, boyut, 2 * i + 1, x);
        yazkucukX(minHeap, boyut, 2 * i + 2, x);
    }
}`,
      consoleOutput: `maxheapmi([90,15,10,7,12,2,7,3]): true | gosterAtalar(indis=6): 10 90`,
      examFocus: {
        patterns: [
          '2022 Final S3: maxheapmi(int[] d) — çift uzunluklu dizide son iç düğümün sağ çocuğu yoktur (sag < n şart!).',
          '2025 Final S2: goster(int[] dizi, int indis) — (curr - 1) / 2 ile köke tırmanma.',
          '2023 Final S6: Min-Heap’te yazkucukX(int x) — d[i] >= x olduğunda alt ağacı budama.',
        ],
        pitfalls: [
          'gosterAtalar döngüsünde while (curr >= 0) yazmak! curr = 0 iken (0 - 1) / 2 == 0 olduğu için sonsuz döngüye girer (while (curr > 0) olmalı!).',
          '2022 Final S3’ün kendi basılı cevap anahtarında 2*i + 2 < d.length kontrolü unutulmuştur — siz sınavda mutlaka yazın!',
        ],
      },
    },
    {
      id: 't09-c3',
      focusLabel: 'Build-Heap O(n) & Heap Sort',
      title: '3. Floyd Build-Heap Neden O(n)? ve Yerinde Heap Sort (O(n log n), O(1) Bellek)',
      summary:
        'Bir diziyi tek tek ekle (siftUp) ile Heap’e dönüştürmek O(n log n) sürer. Ancak Floyd’un aşağıdan-yukarı (bottom-up) yöntemi, yapraklara hiç dokunmadan yalnızca iç düğümlere (n/2 - 1 → 0) heapify uygulayarak tüm diziyi O(n) zamanda Heap yapar! Ardından Heap Sort, kökü (en büyüğü) dizinin sonuna atıp boyutu 1 azaltarak diziyi ek bellek kullanmadan (in-place) O(n log n) zamanda sıralar.',
      howItWorks: [
        'Floyd Build-Heap O(n) İspatı (GeeksforGeeks): Düğümlerin n/2 tanesi yapraktır (0 iş). n/4 tanesi en fazla 1 seviye iner. n/8 tanesi en fazla 2 seviye iner. Toplam iş: n/2 · Σ(h / 2^h) = (n/2) · 2 = O(n)!',
        'Heap Sort 1. Aşama (Build-Max-Heap): for (i = n/2 - 1; i >= 0; i--) heapify(dizi, n, i); → O(n).',
        'Heap Sort 2. Aşama (Extract & Shrink): end = n - 1’den 1’e kadar: dizi[0] ile dizi[end] takas edilir (en büyük eleman kesin yerine oturur!) ve kalan end boyutlu kısım heapify(dizi, end, 0) ile onarılır → O(n log n).',
        'Özellikler: En iyi = Ortalama = En kötü = O(n log n), Ek Bellek = O(1), Kararlılık (Stability) = Kararsız (Unstable).',
      ],
      sim: {
        engine: 'heap-sort',
        defaultMode: 'heap-sort',
        defaultInput: '15, 23, 44, 55, 67, 48, 32, 95',
      },
      codeKey: 't09-heap-and-sort',
      codeTitle: 'HeapSortVeKEnKucuk.java — Yerinde Heap Sort + 2019–2020 S2 k. En Küçük Eleman',
      code: `public class HeapSortVeKEnKucuk {
    public static void maxHeapify(int[] dizi, int n, int i) {
        int enBuyuk = i;
        int sol = 2 * i + 1;
        int sag = 2 * i + 2;

        if (sol < n && dizi[sol] > dizi[enBuyuk]) {
            enBuyuk = sol;
        }
        if (sag < n && dizi[sag] > dizi[enBuyuk]) {
            enBuyuk = sag;
        }
        if (enBuyuk != i) {
            int temp = dizi[i];
            dizi[i] = dizi[enBuyuk];
            dizi[enBuyuk] = temp;
            maxHeapify(dizi, n, enBuyuk);
        }
    }

    // Yerinde (In-Place) Heap Sort - Kucukten buyuge O(n log n), O(1) ek bellek
    public static void heapSort(int[] dizi) {
        int n = dizi.length;

        // 1. Asama: Floyd Build-Max-Heap - O(n)
        for (int i = n / 2 - 1; i >= 0; i--) {
            maxHeapify(dizi, n, i);
        }

        // 2. Asama: Koku sona at ve boyutu 1 kucult - O(n log n)
        for (int end = n - 1; end > 0; end--) {
            int temp = dizi[0];
            dizi[0] = dizi[end];
            dizi[end] = temp;
            maxHeapify(dizi, end, 0);
        }
    }

    // 2019-2020 S2: Diziyi tamamen siralamadan k. en kucuk elemani bulma - O(n + k log n)
    public static void minHeapify(int[] d, int n, int i) {
        int enKucuk = i;
        int sol = 2 * i + 1;
        int sag = 2 * i + 2;
        if (sol < n && d[sol] < d[enKucuk]) {
            enKucuk = sol;
        }
        if (sag < n && d[sag] < d[enKucuk]) {
            enKucuk = sag;
        }
        if (enKucuk != i) {
            int temp = d[i];
            d[i] = d[enKucuk];
            d[enKucuk] = temp;
            minHeapify(d, n, enKucuk);
        }
    }

    public static int kEnKucuk(int[] d, int k) {
        int n = d.length;
        // 1) O(n) zamanda Min-Heap kur
        for (int i = n / 2 - 1; i >= 0; i--) {
            minHeapify(d, n, i);
        }
        // 2) Yalnizca k kez kokten cikar -> k. cikan eleman cevaptir!
        int sonuc = d[0];
        int boyut = n;
        for (int adim = 0; adim < k; adim++) {
            sonuc = d[0];
            boyut = boyut - 1;
            d[0] = d[boyut];
            minHeapify(d, boyut, 0);
        }
        return sonuc;
    }

    public static void main(String[] args) {
        int[] a = {77, 22, 9, 68, 18, 34};
        System.out.println("3. en kucuk eleman: " + kEnKucuk(a, 3));
        heapSort(a);
        System.out.print("Heap Sort: ");
        for (int i = 0; i < a.length; i++) {
            System.out.print(a[i] + " ");
        }
    }
}`,
      consoleOutput: `3. en kucuk eleman: 22
Heap Sort: 9 18 22 34 68 77 `,
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Binary Heap, O(n) Build-Heap Proof & Heap Sort',
      url: 'https://www.geeksforgeeks.org/',
      note: '0-indisli dizi formülleri, geometrik seri O(n) ispatı ve yerinde Heap Sort.',
    },
    {
      label: 'Medium — Binary Heap Priority Queue & Real-World Applications',
      url: 'https://medium.com/',
      note: 'Acil servis, CPU zamanlayıcı, Dijkstra ve Top-K akış örnekleri.',
    },
    {
      label: 'Princeton Algorithms 4th Ed. — Priority Queues & Heapsort',
      url: 'https://algs4.cs.princeton.edu/',
      note: 'swim (siftUp), sink (siftDown) ve kararsız (unstable) O(1) bellekli Heap Sort.',
    },
  ],
  examQuestions: [
    {
      id: 't09-q1',
      year: '2018',
      examName: '2018 Genel (Final) — Soru 5',
      title: '77, 22, 9, 68, 18, 34 Heap Kurulumu ve Büyükten Küçüğe Sıralama Kodu',
      points: '20p',
      questionType: 'Ağaç / Graf Çizimi & Kod',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        '77, 22, 9, 68, 18, 34 sayılarının bir Heap ağacına eklenmesini adım adım gösteriniz. Oluşturduğunuz bu ağacı kullanarak sayıları büyükten küçüğe sıralayan algoritmayı Java dilinde yazınız ve işlem adımlarını gösteriniz.',
      whatIsAsked:
        '6 sayıyı sırayla Max-Heap’e (veya Min-Heap’e) ekleyip her siftUp adımını çizmek, ardından kökten ardışık extractMax çekerek (veya Min-Heap Sort ile) büyükten küçüğe [77, 68, 34, 22, 18, 9] sırasını Java ile üretmek.',
      strategy:
        'Max-Heap kurulumunda 68 eklendiğinde 22 ile (68 > 22), 34 eklendiğinde 9 ile (34 > 9) takas olur → [77, 68, 34, 22, 18, 9]. Büyükten küçüğe sıralamak için kökten n kez en büyüğü çekip (extractMax) sonuç dizisine yazmak en temiz ve anlaşılır sınav çözümüdür!',
      steps: [
        '1. Ekleme (Max-Heap): 77 → [77]; 22 → [77, 22]; 9 → [77, 22, 9].',
        '2. 68 ekle (indis 3, ata 1=22): 68 > 22 takas → [77, 68, 9, 22].',
        '3. 18 ekle (indis 4, ata 1=68): 18 < 68 dur → [77, 68, 9, 22, 18].',
        '4. 34 ekle (indis 5, ata 2=9): 34 > 9 takas → [77, 68, 34, 22, 18, 9].',
        '5. Büyükten küçüğe sıralama: Kökten sırayla 77, 68, 34, 22, 18, 9 çekilir ve her çekimde son eleman köke alınıp siftDown yapılır.',
      ],
      traceTable: {
        headers: ['Eklenen', 'Yerleşim & siftUp', '0-İndisli Max-Heap Dizisi'],
        rows: [
          ['77, 22, 9', 'Doğrudan yerleşir', '[77, 22, 9]'],
          ['68', 'indis 3 → ata 1(22) ile takas', '[77, 68, 9, 22]'],
          ['18', 'indis 4 → 18 < 68 dur', '[77, 68, 9, 22, 18]'],
          ['34', 'indis 5 → ata 2(9) ile takas', '[77, 68, 34, 22, 18, 9]'],
        ],
      },
      sims: [
        {
          engine: 'heap-sort',
          defaultMode: 'max-heap',
          defaultInput: '77, 22, 9, 68, 18, 34',
          title: 'Cevap 1 Simülasyonu — Max-Heap Oluşturma (77, 22, 9, 68, 18, 34)',
        },
        {
          engine: 'heap-sort',
          defaultMode: 'heap-sort',
          defaultInput: '77, 22, 9, 68, 18, 34',
          title: 'Cevap 2 Simülasyonu — Heap Sort Adımları (77, 22, 9, 68, 18, 34)',
        },
      ],
      codeKey: 't09-exam-q1-buyukten-kucuge',
      codeTitle: 'HeapBuyuktenKucuge2018.java — Max-Heap Kurulumu ve Büyükten Küçüğe Sıralama',
      code: `public class HeapBuyuktenKucuge2018 {
    public static void siftDownMax(int[] d, int boyut, int i) {
        int enBuyuk = i;
        int sol = 2 * i + 1;
        int sag = 2 * i + 2;

        if (sol < boyut && d[sol] > d[enBuyuk]) {
            enBuyuk = sol;
        }
        if (sag < boyut && d[sag] > d[enBuyuk]) {
            enBuyuk = sag;
        }
        if (enBuyuk != i) {
            int tmp = d[i];
            d[i] = d[enBuyuk];
            d[enBuyuk] = tmp;
            siftDownMax(d, boyut, enBuyuk);
        }
    }

    // Max-Heap'ten art arda kok cekerek buyukten kucuge siralama - O(n log n)
    public static int[] buyuktenKucugeSirala(int[] giris) {
        int n = giris.length;
        int[] heap = new int[n];
        int boyut = 0;

        // 1) Elemanlari tek tek ekle ve siftUp yap
        for (int k = 0; k < n; k++) {
            heap[boyut] = giris[k];
            int i = boyut;
            boyut = boyut + 1;
            while (i > 0 && heap[i] > heap[(i - 1) / 2]) {
                int ata = (i - 1) / 2;
                int tmp = heap[i];
                heap[i] = heap[ata];
                heap[ata] = tmp;
                i = ata;
            }
        }

        // 2) Kokten en buyugu cekip sonuc dizisine yaz
        int[] sirali = new int[n];
        for (int k = 0; k < n; k++) {
            sirali[k] = heap[0];
            boyut = boyut - 1;
            heap[0] = heap[boyut];
            siftDownMax(heap, boyut, 0);
        }
        return sirali;
    }
}`,
      consoleOutput: `Max-Heap: [77, 68, 34, 22, 18, 9] | Buyukten Kucuge: [77, 68, 34, 22, 18, 9]`,
      finalResult: 'Max-Heap son dizi: [77, 68, 34, 22, 18, 9]. Büyükten küçüğe sıralama: 77, 68, 34, 22, 18, 9 (O(n log n)).',
      pitfall:
        'Standart yerinde (in-place) Max-Heap Sort diziyi KÜÇÜKTEN BÜYÜĞE sıralar; soru BÜYÜKTEN KÜÇÜĞE istediği için ya yukarıdaki gibi kökten çekip yeni diziye yazmalı ya da Min-Heap ile yerinde sıralamalısın!',
    },
    {
      id: 't09-q2',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 2',
      title: 'Diziyi Tam Sıralamadan k. En Küçük Elemanı Bulma (kEnKucuk)',
      points: 'Kod Yazma',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'Parametre olarak rastgele elemanlardan oluşan bir dizi ve k değeri alan ve dizinin k. en küçük elemanını diziyi tamamen sıralamadan döndüren int kEnKucuk(int[] d, int k) metodunu yazınız.',
      whatIsAsked:
        'Tüm diziyi O(n log n) sıralamak yerine, Floyd yöntemiyle O(n) zamanda Min-Heap kurup yalnızca k kez kök çekerek (extractMin) O(n + k log n) zamanda sonuca ulaşmak.',
      strategy:
        '1) Dizinin kopyasında i = n/2 - 1’den 0’a siftDownMin ile O(n) Min-Heap kur. 2) Yalnızca k kez kökü çek (min = heap[0], son elemanı köke al, siftDownMin). k. çekilen eleman cevaptır!',
      steps: [
        'Geçerlilik kontrolü: k < 1 || k > d.length ise hata fırlat.',
        'Orijinal diziyi bozmamak için heap kopyası oluştur ve i = (n / 2) - 1’den 0’a siftDownMin ile Min-Heap’e dönüştür — O(n).',
        'for (int adim = 1; adim <= k; adim++): kökü (sonuc = heap[0]) al, son elemanı heap[0]’a taşı, boyutu 1 azalt ve siftDownMin(heap, boyut, 0) çağır.',
        'Döngü bittiğinde sonuc tam olarak k. en küçük elemandır — Toplam O(n + k log n).',
      ],
      codeKey: 't09-exam-q2-k-en-kucuk',
      codeTitle: 'KEnKucukHeap2019.java — Floyd Min-Heap ile O(n + k log n) Çözüm',
      code: `public class KEnKucukHeap2019 {
    private static void siftDownMin(int[] h, int boyut, int i) {
        int enKucuk = i;
        int sol = 2 * i + 1;
        int sag = 2 * i + 2;

        if (sol < boyut && h[sol] < h[enKucuk]) {
            enKucuk = sol;
        }
        if (sag < boyut && h[sag] < h[enKucuk]) {
            enKucuk = sag;
        }
        if (enKucuk != i) {
            int tmp = h[i];
            h[i] = h[enKucuk];
            h[enKucuk] = tmp;
            siftDownMin(h, boyut, enKucuk);
        }
    }

    // Diziyi tamamen siralamadan k. en kucuk elemani bulur - O(n + k log n)
    public static int kEnKucuk(int[] d, int k) {
        int n = d.length;
        int[] heap = new int[n];
        for (int i = 0; i < n; i++) {
            heap[i] = d[i];
        }

        // 1) Floyd Build-Min-Heap: O(n)
        for (int i = (n / 2) - 1; i >= 0; i--) {
            siftDownMin(heap, n, i);
        }

        // 2) Yalnizca k kez extractMin yap: O(k log n)
        int boyut = n;
        int cevap = heap[0];
        for (int adim = 0; adim < k; adim++) {
            cevap = heap[0];
            boyut = boyut - 1;
            heap[0] = heap[boyut];
            siftDownMin(heap, boyut, 0);
        }
        return cevap;
    }
}`,
      consoleOutput: `d=[40, 10, 50, 20, 30], k=3 -> 3. en kucuk = 30`,
      finalResult: 'Floyd Min-Heap + k kez extractMin ile O(n + k log n) zamanda çalışır (Arrays.sort yok!).',
      pitfall:
        'Diziyi önce tamamen sıralayıp d[k - 1] döndürmek! Soru özellikle "diziyi tamamen sıralamadan" şartını koymaktadır.',
    },
    {
      id: 't09-q3',
      year: '2022',
      examName: '2022 Final — Soru 3',
      title: 'Dizinin Max-Heap / Min-Heap Olup Olmadığını Kontrol Etme (maxheapmi)',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2022_final/2022_final_sayfa_1.jpg'],
      questionText:
        'Kendisine parametre olarak bir dizi alan ve dizinin Max-Heap olup olmadığını döndüren boolean maxheapmi(int[] d) (ve Min-Heap için minheapmi) metodunu yazınız.',
      whatIsAsked:
        'Yalnızca iç düğümleri (i = 0 .. (n - 2) / 2) gezerek her ebeveynin sol ve (varsa!) sağ çocuğundan büyük/eşit (Min-Heap’te küçük/eşit) olduğunu sınır taşması olmadan kontrol etmek.',
      strategy:
        'Yaprak düğümlerin (i >= n / 2) çocuğu yoktur, onları kontrole gerek yok! En kritik nokta: çift uzunluklu dizide son iç düğümün SAĞ çocuğu yoktur (sag == n), bu yüzden mutlaka if (sag < n && ...) yaz!',
      steps: [
        'İç düğüm aralığı: for (int i = 0; i <= (n - 2) / 2; i++) (veya i < n / 2).',
        'sol = 2 * i + 1; sag = 2 * i + 2;.',
        'Max-Heap için: if (sol < n && d[i] < d[sol]) return false; ve if (sag < n && d[i] < d[sag]) return false;.',
        'Hiç ihlal bulunmazsa return true; (O(n) zaman, O(1) ek bellek).',
      ],
      codeKey: 't09-exam-q3-maxheapmi',
      codeTitle: 'HeapKontrol2022.java — maxheapmi & minheapmi (Sınır Korumalı O(n))',
      code: `public class HeapKontrol2022 {
    public static boolean maxheapmi(int[] d) {
        int n = d.length;
        for (int i = 0; i <= (n - 2) / 2; i++) {
            int sol = 2 * i + 1;
            int sag = 2 * i + 2;

            if (sol < n && d[i] < d[sol]) {
                return false;
            }
            // DIKKAT: Cift uzunluklu dizide son ic dugumun sag cocugu yoktur!
            if (sag < n && d[i] < d[sag]) {
                return false;
            }
        }
        return true;
    }

    public static boolean minheapmi(int[] d) {
        int n = d.length;
        for (int i = 0; i <= (n - 2) / 2; i++) {
            int sol = 2 * i + 1;
            int sag = 2 * i + 2;

            if (sol < n && d[i] > d[sol]) {
                return false;
            }
            if (sag < n && d[i] > d[sag]) {
                return false;
            }
        }
        return true;
    }
}`,
      consoleOutput: `maxheapmi([90, 50, 70, 20, 10, 60]) = true | maxheapmi([90, 50, 70, 80]) = false`,
      finalResult: 'O(n) zamanda tüm ebeveyn-çocuk çiftleri sınır hatası olmadan doğrulanır.',
      pitfall:
        'sag < n kontrolünü unutmak! Çift elemanlı dizide (örn. n = 6, i = 2) 2 * 2 + 2 = 6 olur ve ArrayIndexOutOfBoundsException fırlatır.',
    },
    {
      id: 't09-q4',
      year: '2023',
      examName: '2023 Final — Soru 6',
      title: 'MinHeap’te x Değerinden Küçük Elemanları Budamalı Yazdırma (yazkucukX)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        'class MinHeap { int[] heapdizi; int kapasite, heap_boyut; } sınıfı içerisinde bir x değerini alan ve girilen x değerinden daha küçük olan değerleri ekrana yazdıran void yazkucukX(int x) metodunu yazınız.',
      whatIsAsked:
        'Tüm diziyi körü körüne O(n) taramak yerine, Min-Heap özelliğini kullanarak heapdizi[i] >= x olan düğümün ALT AĞACINA HİÇ İNMEDEN (pruning / budama) O(k) sürede yazdırmak.',
      strategy:
        'Min-Heap’te her ebeveyn çocuklarından küçük veya eşittir! Dolayısıyla bir düğümde heapdizi[i] >= x ise, onun sol ve sağ alt ağaçlarındaki TÜM torunları da kesinlikle >= x’tir → anında return; ile buda!',
      steps: [
        'Yardımcı özyinelemeli metot yazRec(int i, int x) yaz ve yazkucukX(x) içinden yazRec(0, x) olarak başlat.',
        'Taban 1: if (i >= heap_boyut) return;.',
        'Taban 2 (Budama — Pruning!): if (heapdizi[i] >= x) return; (bu alt ağaçta x’ten küçük hiçbir eleman olamaz!).',
        'Aksi halde System.out.print(heapdizi[i] + " "); yazdır ve yazRec(2 * i + 1, x); yazRec(2 * i + 2, x); çağır.',
      ],
      codeKey: 't09-exam-q4-yaz-kucuk-x',
      codeTitle: 'MinHeapYazKucuk2023.java — Budamalı (Pruning) O(k) Min-Heap Taraması',
      code: `public class MinHeapYazKucuk2023 {
    int[] heapdizi;
    int kapasite;
    int heap_boyut;

    public void yazkucukX(int x) {
        yazRec(0, x);
        System.out.println();
    }

    // Budamali (Pruning) tarama: heapdizi[i] >= x ise alt agaca hic inilmez!
    private void yazRec(int i, int x) {
        if (i >= heap_boyut) {
            return;
        }
        if (heapdizi[i] >= x) {
            return;
        }
        System.out.print(heapdizi[i] + " ");
        yazRec(2 * i + 1, x);
        yazRec(2 * i + 2, x);
    }
}`,
      consoleOutput: `MinHeap=[2, 5, 8, 12, 7, 20, 15], x=10 -> Cikti: 2 5 7 8`,
      finalResult: 'Budama sayesinde yalnızca x’ten küçük eleman sayısı k ile orantılı O(k) zamanda çalışır.',
      pitfall:
        'Düz for (i = 0; i < heap_boyut; i++) yazmak teknik olarak doğru çıktı verse de Min-Heap’in budama özelliğini kullanmadığı için tam puan alamayabilir; özyinelemeli budamalı çözüm tam puanlıdır!',
    },
    {
      id: 't09-q5',
      year: '2023',
      examName: '2023 Final (Ek) — Soru 5',
      title: '11 Sayıyı Min-Heap Ağacına Adım Adım Yerleştirme',
      points: '20p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2023_final/2023_final_sayfa_2.jpg'],
      questionText:
        '4, 9, 3, 7, 2, 5, 8, 6, 1, 12, 15 şeklinde verilen sayısal elemanları Min-Heap ağacına yerleştirme aşamalarını şekil çizerek veriniz.',
      whatIsAsked:
        '11 sayıyı sırayla tam ikili ağacın ilk boş yaprağına ekleyip, ebeveyninden küçük olduğu sürece yukarı çıkararak (siftUp) son Min-Heap ağacını ve dizisini çizmek.',
      strategy:
        'Her yeni eleman eklendiğinde ata = (i - 1) / 2 ile kıyasla (yeni < ata ise takas et ve köke kadar devam et). Özellikle 3, 2 ve 1 geldiğinde köke kadar tırmanışa dikkat et!',
      steps: [
        '4, 9 → [4, 9]. 3 eklenir → 3 < 4 köke çıkar: [3, 9, 4].',
        '7 eklenir (ata 9) → 7 < 9 takas: [3, 7, 4, 9]. 2 eklenir (ata 7 → 3) → köke tırmanır: [2, 3, 4, 9, 7].',
        '5 (ata 4 → dur), 8 (ata 4 → dur), 6 (ata 9 → takas): [2, 3, 4, 6, 7, 5, 8, 9].',
        '1 eklenir (indis 8): ata 3(6) → ata 1(3) → ata 0(2) → KÖKE ÇIKAR! [1, 2, 4, 3, 7, 5, 8, 9, 6].',
        '12 (ata 7 → dur) ve 15 (ata 7 → dur) → Son Min-Heap: [1, 2, 4, 3, 7, 5, 8, 9, 6, 12, 15].',
      ],
      traceTable: {
        headers: ['Eklenen', 'siftUp Takasları', 'Güncel 0-İndisli Min-Heap'],
        rows: [
          ['4, 9, 3', '3 ↔ 4', '[3, 9, 4]'],
          ['7, 2', '7 ↔ 9; 2 ↔ 7 ↔ 3', '[2, 3, 4, 9, 7]'],
          ['5, 8, 6', '6 ↔ 9', '[2, 3, 4, 6, 7, 5, 8, 9]'],
          ['1', '1 ↔ 6 ↔ 3 ↔ 2 (köke çıktı!)', '[1, 2, 4, 3, 7, 5, 8, 9, 6]'],
          ['12, 15', 'Takas yok (12 > 7, 15 > 7)', '[1, 2, 4, 3, 7, 5, 8, 9, 6, 12, 15]'],
        ],
      },
      sim: {
        engine: 'heap-sort',
        defaultMode: 'min-heap',
        defaultInput: '4, 9, 3, 7, 2, 5, 8, 6, 1, 12, 15',
        title: 'Canlı Simülasyon: 2023 Final Ek S5 (4, 9, 3, 7, 2, 5, 8, 6, 1, 12, 15 Min-Heap)',
      },
      finalResult: 'Son Min-Heap Dizisi: [1, 2, 4, 3, 7, 5, 8, 9, 6, 12, 15] (Kök = 1).',
      pitfall:
        '1 eklendiğinde sadece bir üstündeki 6 ile takas edip bırakmak! siftUp köke (i == 0) veya daha küçük bir ataya rastlayana kadar devam eder.',
    },
    {
      id: 't09-q6',
      year: '2025',
      examName: '2025 Final — Soru 2',
      title: 'Heap Dizisinde İndisi Verilen Elemanın Tüm Atalarını Gösterme (goster)',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_final/2025_final_sayfa_1.jpg', '2025_final/2025_final_sayfa_2.jpg'],
      questionText:
        'Heap özelliği taşıyan bir dizi için indisi verilen bir elemanın atalarını (ancestors) ekranda gösteren void goster(int[] dizi, int indis) metodunu yazınız.',
      whatIsAsked:
        '0-indisli Heap dizisinde verilen indis değerinden başlayarak indis = (indis - 1) / 2 formülüyle köke (0) kadar tüm ataları O(log n) sürede yazdırmak.',
      strategy:
        'Döngü koşulu KESİNLİKLE while (indis > 0) olmalı! Çünkü indis == 0 (kök) iken (0 - 1) / 2 Java’da tamsayı bölmesiyle yine 0 verir ve while (indis >= 0) SONSUZ DÖNGÜYE girer!',
      steps: [
        'Sınır kontrolü: if (indis <= 0 || indis >= dizi.length) ise ata yoktur veya geçersiz indistir, çık.',
        'while (indis > 0) döngüsünde önce indis = (indis - 1) / 2; hesapla, sonra System.out.print(dizi[indis] + " "); yazdır.',
        'Örnek: indis = 10 için sırayla 4 → 1 → 0 indislerindeki atalar yazdırılır.',
      ],
      codeKey: 't09-exam-q6-atalari-goster',
      codeTitle: 'HeapAtalariGoster2025.java — O(log n) Ata Tırmanışı',
      code: `public class HeapAtalariGoster2025 {
    // 0-indisli Heap dizisinde verilen indisin tum atalarini yazdirir - O(log n)
    public static void goster(int[] dizi, int indis) {
        if (indis < 0 || indis >= dizi.length) {
            System.out.println("Gecersiz indis!");
            return;
        }
        if (indis == 0) {
            System.out.println("Kok dugumun atasi yoktur.");
            return;
        }

        System.out.print("Atalar (indis " + indis + "): ");
        while (indis > 0) {
            indis = (indis - 1) / 2;
            System.out.print(dizi[indis] + " ");
        }
        System.out.println();
    }
}`,
      consoleOutput: `dizi=[90, 70, 80, 30, 50, 60, 40], indis=4 (50) -> Atalar: 70 90`,
      finalResult: 'O(log n) zamanda ve O(1) ek bellekle verilen düğümün köke kadar tüm ataları yazdırılır.',
      pitfall:
        'while (indis >= 0) yazmak! Java’da (0 - 1) / 2 == 0 olduğu için kök düğümde sonsuz döngüye girer.',
    },
    {
      id: 't09-q7',
      year: '2026',
      examName: '2026 Final — Soru 1',
      title: 'Harfli Max-Heap: Dizi Gösterimi, P Ekleme ve En Büyüğü (Y) Çıkarma',
      points: '9p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        'Verilen harfli Max-Heap’e göre (Kök Y; çocuklar X, H; X → G, T; H → C, A; G → F, B; T → Q, R):\na) Max-Heap’i dizi üzerinde gösteriniz.\nb) P değeri Max-Heap’e eklendiğinde dizi olarak gösteriniz.\nc) Max-Heap’ten en büyük eleman (Y) çıkarıldığında son halini dizi üzerinde gösteriniz.',
      whatIsAsked:
        'Seviye seviye (level-order) 0-indisli diziye yazmak, P eklemesinde siftUp ve Y çıkarmasında son elemanı köke alıp siftDown adımlarını hatasız göstermek.',
      strategy:
        'Alfabetik sırayı kenara not et (A < B < C < F < G < H < P < Q < R < T < X < Y). P eklendiğinde C ve H’den büyük olduğu için 2 adım yukarı çıkar; Y çıkarıldığında son eleman C köke alınıp büyük çocuk seçilerek (X → T → R) aşağı iner!',
      steps: [
        'a) Level-order 0-indisli dizi (11 eleman): [0:Y, 1:X, 2:H, 3:G, 4:T, 5:C, 6:A, 7:F, 8:B, 9:Q, 10:R].',
        'b) P indis 11’e eklenir. Ata 5 (C): P > C takas! Yeni ata 2 (H): P > H takas! Yeni ata 0 (Y): P < Y dur → [Y, X, P, G, T, H, A, F, B, Q, R, C].',
        'c) Kök Y çıkarılır; son eleman C (indis 11) köke alınır (boyut 11 olur).',
        'c) siftDown(0): Çocuklar X, P → büyük X, C ↔ X! Yeni çocuklar G, T → büyük T, C ↔ T! Yeni çocuklar Q, R → büyük R, C ↔ R! Sonuç: [X, T, P, G, R, H, A, F, B, Q, C].',
      ],
      traceTable: {
        headers: ['Aşama', '0-İndisli Dizi'],
        rows: [
          ['a) Başlangıç (11 eleman)', '[0:Y, 1:X, 2:H, 3:G, 4:T, 5:C, 6:A, 7:F, 8:B, 9:Q, 10:R]'],
          ['b) P Ekle (indis 11 → 5 → 2)', '[Y, X, P, G, T, H, A, F, B, Q, R, C]'],
          ['c) Y Çıkar (C: 0 → 1 → 4 → 10)', '[X, T, P, G, R, H, A, F, B, Q, C]'],
        ],
      },
      sims: [
        {
          engine: 'heap-sort',
          defaultMode: 'max-heap',
          defaultInput: '25, 24, 8, 7, 20, 3, 1, 6, 2, 17, 18',
          title: '1. Durum Simülasyonu — Başlangıç Max-Heap (A=1 .. Y=25)',
        },
        {
          engine: 'heap-sort',
          defaultMode: 'max-heap',
          defaultInput: '25, 24, 8, 7, 20, 3, 1, 6, 2, 17, 18, 16',
          title: '2. Durum Simülasyonu — P (16) Eklendikten Sonra Max-Heap',
        },
      ],
      finalResult: 'b) [Y, X, P, G, T, H, A, F, B, Q, R, C]  |  c) [X, T, P, G, R, H, A, F, B, Q, C]',
      pitfall:
        'Kök Y silinirken köke son eleman (C) yerine doğrudan X’i çekip boşluk bırakmak (tam ikili ağaç kuralı bozulur!) veya siftDown’da küçük çocukla takas yapmak.',
    },
  ],
  predictedQuestions: [
    {
      id: 't09-p1',
      title: 'Tahmini 1: Max-Heap’te En Küçük Eleman Nerede Bulunur?',
      difficulty: 'Sınav Klasik',
      questionText: 'n elemanlı bir Max-Heap dizisinde en küçük eleman hangi indis aralığında bulunabilir ve bulma karmaşıklığı nedir?',
      solutionSummary: 'En küçük eleman mutlaka bir yaprak düğümdedir (n/2 ile n - 1 arası). Bu n/2 yaprak taranır: O(n).',
    },
    {
      id: 't09-p2',
      title: 'Tahmini 2: Build-Heap Neden O(n log n) Değil O(n) Zamanlıdır?',
      difficulty: 'Orta',
      questionText: 'n elemanlı diziyi Floyd yöntemiyle Heap’e dönüştürmenin zaman karmaşıklığı neden O(n) çıkar?',
      solutionSummary: 'Düğümlerin yarısı yapraktır (0 iş), çeyreği en fazla 1 adım iner; geometrik toplam Σ (n / 2^(h+1)) · h ≤ 2n = O(n).',
    },
    {
      id: 't09-p3',
      title: 'Tahmini 3: 1-İndisli vs 0-İndisli Heap Formülleri',
      difficulty: 'Orta',
      questionText: 'Kök dizi[1] konumunda tutulursa (1-indisli) ebeveyn, sol ve sağ çocuk indisleri ne olur?',
      solutionSummary: 'Ebeveyn = i / 2, Sol = 2 * i, Sağ = 2 * i + 1.',
    },
    {
      id: 't09-p4',
      title: 'Tahmini 4: Heap’te Belirli Bir İndisteki Elemanın Değerini Artırma (increaseKey)',
      difficulty: 'Orta',
      questionText: 'Max-Heap’te dizi[i] değeri büyütülürse hangi işlem çağrılır?',
      solutionSummary: 'Ebeveynden büyük hale gelebileceği için yukarı çıkarma (siftUp) çağrılır: O(log n).',
    },
  ],
};
