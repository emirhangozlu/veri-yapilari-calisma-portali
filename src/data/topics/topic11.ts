import { TopicData } from '../../types';

export const topic11: TopicData = {
  id: '11-graphs',
  number: '11',
  shortTitle: 'Çizgeler (BFS/DFS/MST/Dijkstra)',
  title: '11. Çizgeler (Graphs): Matris, BFS, DFS, Prim, Kruskal ve Dijkstra',
  examWeight: 'Çok Yüksek (13 Çıkmış Soru)',
  ready: true,
  overview:
    'Çizge (Graph) G = (V, E), düğümler (V — Vertices) ve bunları birbirine bağlayan kenarlardan (E — Edges) oluşan en genel doğrusal olmayan veri yapısıdır. Ağaçlar aslında "bağlı ve çevrimsiz" özel birer çizgedir. BMÜ-221 finallerinin en yüksek puanlı konusudur (13 çıkmış soru): Komşuluk Matrisi metotları (isUndirected, tamBagliMi, saykenar, kmatris), BFS (Kuyruk), DFS (Yığıt), Minimum Kapsayan Ağaç (Prim & Kruskal) ve Tek Kaynaklı En Kısa Yol (Dijkstra) her dönem mutlaka sorulur.',
  concepts: [
    {
      id: 't11-c1',
      focusLabel: 'Graf Mantığı & Java Temsili',
      title: '1. Çizge Terminolojisi, Komşuluk Matrisi vs Listesi ve Sınav Matris Metotları',
      summary:
        'Bir çizgeyi bellekte saklamanın iki temel yolu vardır: Komşuluk Matrisi (int[V][V]) ve Komşuluk Listesi (düğüm başına bağlı liste). Yoğun çizgelerde (kenar sayısı V²’ye yakın) matris O(1) kenar sorgusuyla parlar; seyrek çizgelerde (sosyal ağ, yol haritası) komşuluk listesi O(V + E) bellek avantajıyla öne çıkar.',
      analogy:
        'Türkiye’nin 81 ili arasındaki uçuş ağını düşünün: İller düğüm (V), uçuş hatları kenar (E), bilet fiyatları veya uçuş süreleri kenar ağırlığıdır (weight). Çift yönlü karayolları yönsüz çizge, tek yönlü şehir içi caddeler yönlü çizge (Directed Graph) oluşturur. 81×81’lik bir Excel tablosu Komşuluk Matrisidir; her ilin yanına yalnızca direkt uçuş olan illeri listelemek ise Komşuluk Listesidir.',
      glossary: [
        { term: 'Köşe / Düğüm (Vertex — V)', def: 'Çizgedeki her bir varlık (şehir, bilgisayar, kullanıcı).' },
        { term: 'Kenar (Edge — E)', def: 'İki düğümü bağlayan ilişki; ağırlıklı (maliyetli) veya ağırlıksız olabilir.' },
        { term: 'Yönsüz / Yönlü Çizge', def: 'Yönsüzde (u, v) = (v, u) simetriktir; yönlüde u → v tek yönlüdür.' },
        { term: 'Derece (Degree)', def: 'Yönsüzde düğüme bağlı kenar sayısı. Yönlüde giriş (in-degree) ve çıkış (out-degree) olarak ayrılır.' },
        { term: 'Yol (Path) ve Çevrim (Cycle)', def: 'Ardışık kenarlarla ulaşılan düğüm dizisi yoldur; başlangıç ve bitişi aynı olan yol çevrim (döngü) oluşturur.' },
        { term: 'Tam Bağlı Çizge (Complete — K_n)', def: 'Her düğümün diğer tüm düğümlere doğrudan kenarı vardır; yönsüzde E = V·(V − 1)/2.' },
        { term: 'DAG (Directed Acyclic Graph)', def: 'Yönlü ve çevrimsiz çizge. Ders önkoşulları ve görev zamanlaması (Topolojik Sıralama) için kullanılır.' },
      ],
      howItWorks: [
        'Komşuluk Matrisi (Adjacency Matrix): V×V boyutunda G[i][j] matrisi tutulur. Ağırlıksız çizgede kenar varsa 1, yoksa 0; ağırlıklı çizgede kenar varsa ağırlık w, yoksa 0 (veya INF) yazılır.',
        'Simetri Kuralı: Çizge yönsüzse matris ana köşegene göre simetriktir (G[i][j] == G[j][i]). Bu yüzden yönsüz kenar sayısını bulurken yalnızca üst üçgen (j = i + 1 .. V - 1) taranır.',
        'El Sıkışma Lemması (Handshaking Lemma): Herhangi bir yönsüz çizgede tüm düğümlerin dereceleri toplamı daima kenar sayısının 2 katıdır (Σ deg(v) = 2·|E|). Toplam tek sayıysa böyle bir çizge çizilemez!',
        'Komşuluk Listesi (Adjacency List): V elemanlı bir dizi tutulur; liste[u] yalnızca u düğümünün komşularını tutan bir bağlı listenin başını (head) gösterir. Bellek maliyeti O(V + E)’dir.',
      ],
      keyPoints: [
        'V düğümlü bağlı yönsüz basit bir çizgede en az V − 1 kenar (ağaç), en çok V·(V − 1)/2 kenar (tam bağlı çizge) bulunur.',
        'Matriste G[u][v] kenar sorgusu O(1)’dir; ancak bir düğümün tüm komşularını gezmek O(V), tüm çizgeyi gezmek O(V²) sürer.',
        'Listede kenar sorgusu O(deg(u)) sürer; ancak tüm çizgeyi gezmek (BFS/DFS) O(V + E) olduğu için büyük seyrek ağlarda çok daha hızlıdır.',
        'BMÜ-221 Lab 11 ve 2018–2026 finallerinde 4 temel matris metodu doğrudan sorulmuştur: isUndirected, tamBagliMi, saykenar ve kmatris.',
      ],
      table: {
        headers: ['Özellik', 'Komşuluk Matrisi (int[V][V])', 'Komşuluk Listesi (Node[V])'],
        rows: [
          ['Bellek Karmaşıklığı', 'O(V²)', 'O(V + E)'],
          ['(u, v) Kenar Sorgusu', 'O(1) — doğrudan G[u][v]', 'O(deg(u)) — liste taraması'],
          ['u’nun Tüm Komşularını Gezme', 'O(V) — tüm satırı tara', 'O(deg(u)) — sadece komşular'],
          ['Kenar Ekleme / Silme', 'O(1)', 'Ekleme O(1), Silme O(deg(u))'],
          ['BFS / DFS Toplam Süre', 'O(V²)', 'O(V + E)'],
          ['En Uygun Kullanım', 'Yoğun çizgeler (E ≈ V²) ve küçük V', 'Seyrek çizgeler (E ≪ V²), gerçek ağlar'],
        ],
      },
      workedExample: {
        title: 'Kodsuz Çözüm: Derece Dizisinden Komşuluk Matrisi İnşası (2022 Final S4 — kmatris)',
        scenario:
          '4 düğümlü (0, 1, 2, 3) yönsüz bir çizgenin derece dizisi derece[] = {2, 2, 1, 1} olarak veriliyor. Önce geçerliliğini kontrol edip sonra simetrik komşuluk matrisini kuralım.',
        table: {
          headers: ['Adım', 'İşlem / Kontrol', 'Kalan Dereceler', 'Eklenen Simetrik Kenar'],
          rows: [
            ['0. Kontrol', 'Derece toplamı = 2 + 2 + 1 + 1 = 6 (çift) → |E| = 6 / 2 = 3 kenar olacak', '[2, 2, 1, 1]', '—'],
            ['1. Adım', 'i = 0, j = 1: kalan[0] > 0 ve kalan[1] > 0', '[1, 1, 1, 1]', 'M[0][1] = M[1][0] = 1 (0–1)'],
            ['2. Adım', 'i = 0, j = 2: kalan[0] > 0 ve kalan[2] > 0', '[0, 1, 0, 1]', 'M[0][2] = M[2][0] = 1 (0–2)'],
            ['3. Adım', 'i = 1, j = 3: kalan[1] > 0 ve kalan[3] > 0', '[0, 0, 0, 0]', 'M[1][3] = M[3][1] = 1 (1–3)'],
          ],
        },
        conclusion:
          'Sonuç matrisinde satır toplamları sırasıyla 2, 2, 1, 1 olur ve M[i][j] == M[j][i] simetrisi sağlandığı için çizge yönsüz ve geçerlidir (yol çizgesi: 2 — 0 — 1 — 3).',
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'teach-matrix-5',
          title: 'Canlı Görsel 1 — Yönsüz Graf & Simetrik Komşuluk Matrisi (M[i][j] = M[j][i], 5 Düğüm 6 Kenar)',
        },
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'teach-directed-5',
          title: 'Canlı Görsel 2 — Yönlü Graf (DAG) & Asimetrik Komşuluk Matrisi (Ok Yönüne Dikkat!)',
        },
      ],
      codeKey: 't11-c1-matrix-methods',
      codeTitle: 'GrafMatrisMetotlari.java — Lab 11 + 4 Çıkmış Sınav Matris Metodu',
      code: `public class GrafMatrisMetotlari {
    // 1) Lab 11 & 2026 Final S2b: Yonsuzluk (simetri) kontrolu - O(V^2)
    public static boolean isUndirected(int[][] G) {
        int n = G.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (G[i][j] != G[j][i]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 2) 2018 Final S2: Tam bagli (Complete Graph) kontrolu - O(V^2)
    public static boolean tamBagliMi(int[][] G) {
        int n = G.length;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i != j && G[i][j] == 0) {
                    return false;
                }
            }
        }
        return true;
    }

    // 3) 2023 Final S5a: Yonsuz boolean matriste kenar sayisi - O(V^2)
    public static int saykenar(boolean[][] kmatris) {
        int n = kmatris.length;
        int sayac = 0;
        // Sadece ust ucgeni sayarak her kenari tam 1 kez sayiyoruz
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (kmatris[i][j]) {
                    sayac = sayac + 1;
                }
            }
        }
        return sayac;
    }

    // 4) 2022 Final S4: Derece dizisinden yonsuz komsuluk matrisi uretme
    public static int[][] kmatris(int[] derece) {
        int n = derece.length;
        int[][] matris = new int[n][n];
        int[] kalan = new int[n];
        for (int i = 0; i < n; i++) {
            kalan[i] = derece[i];
        }

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (kalan[i] > 0 && kalan[j] > 0 && matris[i][j] == 0) {
                    matris[i][j] = 1;
                    matris[j][i] = 1;
                    kalan[i] = kalan[i] - 1;
                    kalan[j] = kalan[j] - 1;
                }
            }
        }
        return matris;
    }

    public static void main(String[] args) {
        int[] d = { 2, 2, 1, 1 };
        int[][] m = kmatris(d);
        System.out.println("Yonsuz mu: " + isUndirected(m));
        System.out.println("Tam bagli mi: " + tamBagliMi(m));
    }
}`,
      consoleOutput: `Yonsuz mu: true
Tam bagli mi: false`,
      extraCodes: [
        {
          codeKey: 't11-c1-adj-list',
          codeTitle: 'KomsulukListesiGraf.java — Kendi Node Sınıfımızla Komşuluk Listesi (O(V + E))',
          code: `class KomsuNode {
    int hedef;
    int agirlik;
    KomsuNode next;

    public KomsuNode(int hedef, int agirlik) {
        this.hedef = hedef;
        this.agirlik = agirlik;
        this.next = null;
    }
}

public class KomsulukListesiGraf {
    private int dugumSayisi;
    private KomsuNode[] liste;

    public KomsulukListesiGraf(int v) {
        this.dugumSayisi = v;
        this.liste = new KomsuNode[v];
    }

    // Yonsuz agirlikli kenar ekleme (basa ekleme - O(1))
    public void yonsuzKenarEkle(int u, int v, int w) {
        KomsuNode yeni1 = new KomsuNode(v, w);
        yeni1.next = liste[u];
        liste[u] = yeni1;

        KomsuNode yeni2 = new KomsuNode(u, w);
        yeni2.next = liste[v];
        liste[v] = yeni2;
    }

    public void yazdir() {
        for (int i = 0; i < dugumSayisi; i++) {
            System.out.print(i + " -> ");
            KomsuNode gez = liste[i];
            while (gez != null) {
                System.out.print("(" + gez.hedef + ", w=" + gez.agirlik + ") ");
                gez = gez.next;
            }
            System.out.println();
        }
    }
}`,
          consoleOutput: `0 -> (2, w=7) (1, w=4)
1 -> (0, w=4)
2 -> (0, w=7)`,
        },
      ],
      examFocus: {
        patterns: [
          'Matris simetri kontrolü (isUndirected / yonsuzmu) — Lab 11 ve 2026 Final S2b',
          'Yönsüz kenar sayısı (saykenar) — 2023 Final S5a',
          'Tam bağlı çizge kontrolü (tamBagliMi) — 2018 Final S2',
          'Derece dizisinden komşuluk matrisi kurma (kmatris) — 2022 Final S4',
        ],
        pitfalls: [
          'Yönsüz matriste tüm hücreleri sayıp 2’ye bölmemek (her kenar hem [i][j] hem [j][i]’de bulunur!).',
          'tamBagliMi kontrolünde i == j köşegenini atlamamak; kendi kendine döngü (self-loop) yoksa köşegen 0’dır.',
          'Yönlü çizgede G[u][v] = 1 yazılınca G[v][u] = 1 YAZILMAZ; sadece tek yön vardır.',
        ],
      },
    },
    {
      id: 't11-c2',
      focusLabel: 'BFS (Kuyruk / Dalga)',
      title: '2. Genişlik Öncelikli Arama (BFS — Kuyruk / FIFO)',
      summary:
        'BFS (Breadth-First Search), başlangıç düğümünden başlayarak çizgeyi seviye seviye (katman katman) tarar. İlk giren ilk çıkar (FIFO) prensibiyle çalışan bir Kuyruk (Queue) kullanır ve ağırlıksız çizgelerde başlangıçtan diğer tüm düğümlere EN AZ KENARLI (en kısa) yolu garanti eder.',
      analogy:
        'Durgun bir göle taş attığınızda oluşan eş merkezli dalgaları düşünün: Önce 1 birim uzaktaki tüm noktalar, sonra 2 birim uzaktakiler, ardından 3 birim uzaktakiler ıslanır. LinkedIn’deki "1. derece, 2. derece, 3. derece bağlantı" hesabı veya metroda en az aktarmalı rota bulma tam olarak BFS’tir.',
      glossary: [
        { term: 'Seviye / Katman (Level)', def: 'Başlangıç düğümünden o düğüme ulaşmak için geçilmesi gereken minimum kenar sayısı.' },
        { term: 'Keşif Kuyruğu (Queue — FIFO)', def: 'Keşfedilen ancak komşuları henüz taranmamış düğümleri sırayla bekleten veri yapısı.' },
        { term: 'visited[] Dizisi', def: 'Döngülü çizgelerde aynı düğümün sonsuza kadar tekrar kuyruğa girmesini önleyen işaretleme dizisi.' },
        { term: 'parent[] Dizisi', def: 'Her düğüme hangi düğümden gelindiğini tutar; ağırlıksız en kısa yolun geri izlenmesini sağlar.' },
      ],
      howItWorks: [
        'Başlangıç düğümü s için visited[s] = true, dist[s] = 0 yapılır ve s kuyruğa eklenir (enqueue).',
        'Kuyruk boş olmadığı sürece baştaki düğüm u çıkarılır (dequeue) ve işlenir (yazdırılır).',
        'u’nun henüz ziyaret edilmemiş (!visited[v]) tüm komşuları v bulunur.',
        'KRİTİK KURAL: visited[v] = true işaretlemesi v kuyruktan çıkarken DEĞİL, kuyruğa EKLENİRKEN yapılır! Aksi halde farklı komşular aynı v’yi kuyruğa defalarca ekler.',
        'Her yeni komşu için dist[v] = dist[u] + 1 ve parent[v] = u kaydedilip v kuyruğa eklenir.',
      ],
      keyPoints: [
        'BFS ağırlıksız (veya tüm kenarları eşit ağırlıklı) çizgelerde en kısa yolu O(V + E) sürede kesin bulur.',
        'Ağırlıklı çizgelerde (örneğin 1 kenar maliyeti 10, 2 kenar maliyeti 2+2=4 ise) BFS en kısa yolu GARANTİ ETMEZ — orada Dijkstra gerekir.',
        'Çizge kopuksa (birden fazla bağlı bileşen varsa), tüm düğümleri gezmek için for (i = 0..V-1) içinde ziyaret edilmemiş her düğümden BFS başlatılır.',
      ],
      workedExample: {
        title: 'Kodsuz Çözüm: Yönlü Çizgede BFS Kuyruk İzlemesi (2022 Final S1d)',
        scenario:
          'Yönlü kenarlar: 0→1, 0→2, 1→2, 1→3, 1→4, 2→4, 3→4, 3→5, 4→5. Başlangıç düğümü 0’dan küçük numaralı komşu önceliğiyle BFS sırasını ve kuyruk durumunu adım adım çıkaralım.',
        table: {
          headers: ['Adım', 'Kuyruktan Çıkan (u)', 'Yeni Eklenen Komşular', 'Kuyruk (front → rear)', 'Ziyaret Sırası'],
          rows: [
            ['Başlangıç', '—', '0 (visited[0]=true)', '[0]', '—'],
            ['1', '0', '1, 2', '[1, 2]', '0'],
            ['2', '1', '3, 4 (2 zaten visited!)', '[2, 3, 4]', '0, 1'],
            ['3', '2', '— (4 zaten visited!)', '[3, 4]', '0, 1, 2'],
            ['4', '3', '5 (4 zaten visited!)', '[4, 5]', '0, 1, 2, 3'],
            ['5', '4', '— (5 zaten visited!)', '[5]', '0, 1, 2, 3, 4'],
            ['6', '5', '—', '[] (Bitti)', '0, 1, 2, 3, 4, 5'],
          ],
        },
        conclusion:
          'BFS ziyaret sırası: 0 → 1 → 2 → 3 → 4 → 5. En kısa kenar mesafeleri: dist[0]=0, dist[1]=1, dist[2]=1, dist[3]=2, dist[4]=2, dist[5]=3.',
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'teach-directed-5',
          title: 'Özgün Öğretici Örnek — Yönlü A..E Grafında Katman Katman BFS (A → B,C → D,E)',
        },
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'exam-2025',
          title: 'Sınav Senaryosu — 2025/2026 Final a..g Grafında BFS (Kuyruk / FIFO)',
        },
      ],
      codeKey: 't11-c2-bfs',
      codeTitle: 'BFSIlkelKuyruk.java — İlkel Dizi Kuyruklu BFS ve Ağırlıksız En Kısa Mesafe',
      code: `public class BFSIlkelKuyruk {
    // Hazir Queue sinifi olmadan ilkel dizi ile BFS - O(V^2)
    public static void bfs(int[][] G, int baslangic) {
        int n = G.length;
        boolean[] visited = new boolean[n];
        int[] dist = new int[n];
        int[] parent = new int[n];
        int[] kuyruk = new int[n];
        int front = 0;
        int rear = 0;

        for (int i = 0; i < n; i++) {
            dist[i] = -1;
            parent[i] = -1;
        }

        // Baslangic dugumunu isaretle ve kuyruga ekle
        visited[baslangic] = true;
        dist[baslangic] = 0;
        kuyruk[rear] = baslangic;
        rear = rear + 1;

        System.out.print("BFS Sirasi: ");
        while (front < rear) {
            int u = kuyruk[front];
            front = front + 1;
            System.out.print(u + " ");

            for (int v = 0; v < n; v++) {
                if (G[u][v] != 0 && !visited[v]) {
                    visited[v] = true;
                    dist[v] = dist[u] + 1;
                    parent[v] = u;
                    kuyruk[rear] = v;
                    rear = rear + 1;
                }
            }
        }
        System.out.println();

        for (int i = 0; i < n; i++) {
            System.out.println("Mesafe(" + baslangic + " -> " + i + ") = " + dist[i]);
        }
    }
}`,
      consoleOutput: `BFS Sirasi: 0 1 2 3 4 5
Mesafe(0 -> 0) = 0
Mesafe(0 -> 1) = 1
Mesafe(0 -> 2) = 1
Mesafe(0 -> 3) = 2
Mesafe(0 -> 4) = 2
Mesafe(0 -> 5) = 3`,
      examFocus: {
        patterns: [
          'Yönlü veya yönsüz çizgede başlangıç düğümünden BFS ziyaret sırası ve kuyruk durumu (2022 Final S1d)',
          'Lab 11 ödevi: Komşuluk matrisi üzerinde ilkel dizi kuyruğu ile BFS yazma',
        ],
        pitfalls: [
          'Kuyruğa eklerken değil çıkarırken visited[v] = true yapmak → aynı düğüm kuyruğa birden fazla kez girer ve dizi taşabilir.',
          'Komşuları alfabetik veya küçükten büyüğe sırayla kuyruğa eklemeyi unutmak (sınavda standart kabul küçük/alfabetik önceliktir).',
        ],
      },
    },
    {
      id: 't11-c3',
      focusLabel: 'DFS & Topolojik Sıralama',
      title: '3. Derinlik Öncelikli Arama (DFS — Yığıt / Özyineleme) ve Topolojik Sıralama',
      summary:
        'DFS (Depth-First Search), bir daldan gidebildiği kadar derine iner; çıkmaz sokağa gelince bir önceki kavşağa geri döner (backtracking). Yığıt (Stack — LIFO) veya doğrudan özyineleme (recursion) ile uygulanır. Döngü tespiti, bağlı bileşen bulma ve DAG üzerinde Topolojik Sıralama için temel taştır.',
      analogy:
        'Karanlık bir labirentte elinizde bir ip yumağıyla yürüdüğünüzü düşünün: Her kavşakta ilk gördüğünüz koridora sapıp sonuna kadar ilerlersiniz. Duvara çarpınca ipi takip ederek en son kavşağa geri döner ve diğer koridoru denersiniz. Bu "en son girdiğinden ilk çık" davranışı tam olarak Yığıt (LIFO) ve DFS’tir.',
      glossary: [
        { term: 'Geri İzleme (Backtracking)', def: 'Gidilecek ziyaret edilmemiş komşu kalmadığında bir önceki düğüme geri dönme işlemi.' },
        { term: 'İteratif DFS (Yığıt)', def: 'Kendi int[] yigit dizimiz ve top indisimizle özyinelemesiz DFS uygulaması (Lab 11 standardı).' },
        { term: 'Topolojik Sıralama', def: 'Bir DAG’daki her u → v yönlü kenarı için u’nun v’den önce geldiği doğrusal sıralama (örn. ders önkoşulları).' },
        { term: 'Kahn Algoritması', def: 'Giriş derecesi (inDegree) 0 olan düğümleri kuyruğa atarak O(V + E) sürede topolojik sıralama yapar.' },
      ],
      howItWorks: [
        'Özyinelemeli DFS: visited[u] = true yap, u’yu yazdır, ardından u’nun ziyaret edilmemiş her komşusu v için dfsRec(G, v, visited) çağır.',
        'Yığıtlı (İteratif) DFS: Başlangıç düğümü yığıta atılır (push). Yığıt boşalana kadar tepeden u çekilir (pop). Ziyaret edilmemişse işaretlenip yazdırılır.',
        'Küçük Komşu Önceliği Kuralı: Yığıt LIFO olduğu için u’nun komşularını BÜYÜKTEN KÜÇÜĞE (v = n - 1’den 0’a) yığıta itersek, tepede en küçük komşu kalır ve özyinelemeli DFS ile birebir aynı sıra elde edilir.',
        'DAG Topolojik Sıralama (Kahn): Tüm düğümlerin giriş derecesi (inDegree) hesaplanır. inDegree == 0 olanlar kuyruğa atılır; kuyruktan çıkan u’nun komşularının inDegree’si 1 azaltılır, 0 olanlar kuyruğa girer. Toplam çıkarılan düğüm sayısı < V ise çizgede DÖNGÜ vardır!',
      ],
      keyPoints: [
        'Yönlü çizgede DFS yaparken kenar okunun tersine ASLA gidilmez! (2023 Final S5c tuzağı).',
        'Aynı çizgede BFS ve DFS’in ziyaret sırası farklıdır; ancak ikisi de başlangıç düğümünden erişilebilen tam olarak aynı düğüm kümesini ziyaret eder.',
        'BFS ve DFS karmaşıklığı ortaktır: Matriste O(V²), Komşuluk Listesinde O(V + E).',
      ],
      table: {
        headers: ['Kriter', 'BFS (Genişlik Öncelikli)', 'DFS (Derinlik Öncelikli)'],
        rows: [
          ['Kullanılan Veri Yapısı', 'Kuyruk (Queue — FIFO)', 'Yığıt (Stack — LIFO) / Özyineleme'],
          ['İlerleme Tarzı', 'Katman katman (yakından uzağa)', 'Bir dalın sonuna kadar derinlemesine'],
          ['Ağırlıksız En Kısa Yol', 'Evet, garanti eder', 'Hayır, garanti etmez'],
          ['Bellek Kullanımı', 'Geniş ağaç/çizgede yüksek (O(V))', 'Derin ama dar çizgede düşük (O(h))'],
          ['Tipik Kullanım', 'En az aktarma, sosyal ağ yakınlığı', 'Labirent, döngü tespiti, topolojik sıralama'],
        ],
      },
      workedExample: {
        title: 'Kodsuz Çözüm: Yönlü Çizgede C’den Alfabetik DFS (2023 Final S5c)',
        scenario:
          'Yönlü kenarlar: B→A,C,E; A→E; E→F; C→F,G; D→G,H; G→H. C düğümünden başlayarak alfabetik öncelikle DFS sırasını bulalım.',
        table: {
          headers: ['Adım', 'Aktif Düğüm', 'Yönlü Komşuları', 'Seçilen / İşlem', 'Ziyaret Sırası'],
          rows: [
            ['1', 'C', 'F, G', 'C ziyaret edildi; alfabetik ilk komşu F’ye in', 'C'],
            ['2', 'F', 'Yok (çıkmaz!)', 'F ziyaret edildi; çıkış kenarı yok → C’ye geri dön', 'C → F'],
            ['3', 'C (geri dönüş)', 'G (kaldı)', 'Diğer komşu G’ye in', 'C → F'],
            ['4', 'G', 'H', 'G ziyaret edildi; komşu H’ye in', 'C → F → G'],
            ['5', 'H', 'Yok (çıkmaz!)', 'H ziyaret edildi; geri dön → tüm dallar bitti', 'C → F → G → H'],
          ],
        },
        conclusion:
          'DFS sırası: C → F → G → H. B → C kenarı ters yönde olduğu için B’ye (ve dolayısıyla A, D, E’ye) C’den ULAŞILAMAZ.',
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'dfs',
          defaultInput: 'teach-directed-5',
          title: 'Özgün Öğretici Örnek — Yönlü A..E DAG Üzerinde Derinlemesine DFS (A → B → D → E → C)',
        },
        {
          engine: 'graph',
          defaultMode: 'dfs',
          defaultInput: 'exam-2025',
          title: 'Sınav Senaryosu — 2025/2026 Final a..g Grafında DFS (Yığıt / LIFO)',
        },
      ],
      codeKey: 't11-c3-dfs',
      codeTitle: 'DFSLab11.java — Lab 11 Uyumlu Yığıtlı (İteratif) ve Özyinelemeli DFS',
      code: `public class DFSLab11 {
    // 1) Lab 11: Ilkel dizi yigitli (iteratif) DFS - O(V^2)
    public static void dfsYigit(int[][] G, int baslangic) {
        int n = G.length;
        boolean[] visited = new boolean[n];
        int[] yigit = new int[n * n];
        int top = -1;

        top = top + 1;
        yigit[top] = baslangic;

        System.out.print("DFS (Yigit): ");
        while (top >= 0) {
            int u = yigit[top];
            top = top - 1;

            if (visited[u]) {
                continue;
            }
            visited[u] = true;
            System.out.print(u + " ");

            // Kucuk numarali komsunun once cikmasi icin tersten push edilir
            for (int v = n - 1; v >= 0; v--) {
                if (G[u][v] != 0 && !visited[v]) {
                    top = top + 1;
                    yigit[top] = v;
                }
            }
        }
        System.out.println();
    }

    // 2) Ozyinelemeli (Recursive) DFS - O(V^2)
    public static void dfsOzyineleme(int[][] G, int u, boolean[] visited) {
        visited[u] = true;
        System.out.print(u + " ");

        for (int v = 0; v < G.length; v++) {
            if (G[u][v] != 0 && !visited[v]) {
                dfsOzyineleme(G, v, visited);
            }
        }
    }
}`,
      consoleOutput: `DFS (Yigit): 0 1 2 4 5 3`,
      extraCodes: [
        {
          codeKey: 't11-c3-kahn-topo',
          codeTitle: 'KahnTopolojikSiralama.java — DAG Üzerinde İlkel Kuyruklu Topolojik Sıralama',
          code: `public class KahnTopolojikSiralama {
    // Yonlu matris uzerinde Kahn algoritmasi - O(V^2)
    public static void topolojikSirala(int[][] G) {
        int n = G.length;
        int[] inDegree = new int[n];
        int[] kuyruk = new int[n];
        int front = 0;
        int rear = 0;

        // 1) Her dugumun giris derecesini (in-degree) hesapla
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (G[i][j] != 0) {
                    inDegree[j] = inDegree[j] + 1;
                }
            }
        }

        // 2) Giris derecesi 0 olan dugumleri kuyruga ekle
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) {
                kuyruk[rear] = i;
                rear = rear + 1;
            }
        }

        int islenen = 0;
        System.out.print("Topolojik Sira: ");
        while (front < rear) {
            int u = kuyruk[front];
            front = front + 1;
            System.out.print(u + " ");
            islenen = islenen + 1;

            for (int v = 0; v < n; v++) {
                if (G[u][v] != 0) {
                    inDegree[v] = inDegree[v] - 1;
                    if (inDegree[v] == 0) {
                        kuyruk[rear] = v;
                        rear = rear + 1;
                    }
                }
            }
        }
        System.out.println();

        if (islenen < n) {
            System.out.println("UYARI: Cizgede dongu (cycle) var, topolojik siralama yapilamaz!");
        }
    }
}`,
          consoleOutput: `Topolojik Sira: 0 1 2 3 4 5`,
        },
      ],
      examFocus: {
        patterns: [
          'Yönlü çizgede belirli bir düğümden (örn. C) alfabetik/küçük öncelikli DFS sırası (2023 Final S5c, 2022 Final S1d)',
          'Lab 11: Yığıt (Stack) kullanarak DFS implementasyonu',
          'DAG (yönlü çevrimsiz çizge) ve Kahn topolojik sıralama mantığı',
        ],
        pitfalls: [
          'Yönlü çizgede ok yönünü unutup ters kenardan geçmek (2023 S5c’de C’den B’ye gitmek!).',
          'Yığıtlı DFS’de komşuları 0..n-1 sırasıyla iterseniz en BÜYÜK komşu tepede kalır ve ilk çıkar; küçük öncelik için n-1..0 tersten itilmelidir.',
        ],
      },
    },
    {
      id: 't11-c4',
      focusLabel: 'Prim MST',
      title: '4. Minimum Kapsayan Ağaç (MST) — Prim Algoritması',
      summary:
        'Bağlı, yönsüz ve ağırlıklı bir çizgede tüm V düğümü birbirine bağlayan, döngü içermeyen (V − 1 kenarlı) ve kenar ağırlıkları toplamı EN KÜÇÜK olan alt çizgeye Minimum Kapsayan Ağaç (MST) denir. Prim algoritması tek bir başlangıç düğümünden ağacı adım adım büyütür; her adımda ağaçtan dışarı çıkan EN UCUZ TEK KENARI seçer.',
      analogy:
        '7 mahalleye fiber optik internet çekeceksiniz. İlk santrali a mahallesine kurdunuz. Her adımda, henüz interneti olmayan mahallelerden mevcut fiber ağına en ucuz tek bir kablo ile bağlanabilecek olanı seçip ağa dahil edersiniz. Tüm mahalleler bağlandığında (6 kablo) toplam kablo maliyeti minimum olur.',
      glossary: [
        { term: 'Kapsayan Ağaç (Spanning Tree)', def: 'V düğümün tamamını içeren, bağlı ve döngüsüz (tam V − 1 kenarlı) alt çizge.' },
        { term: 'MST (Minimum Spanning Tree)', def: 'Tüm kapsayan ağaçlar arasında toplam kenar ağırlığı en küçük olan ağaç.' },
        { term: 'inMst[] Dizisi', def: 'Hangi düğümlerin kesin olarak MST ağacına dahil edildiğini tutar.' },
        { term: 'key[] Dizisi', def: 'Ağaç dışındaki her düğümün mevcut MST’ye bağlanabileceği en küçük tek kenar ağırlığını tutar.' },
        { term: 'parent[] Dizisi', def: 'Her düğümün MST’ye hangi düğüm üzerinden bağlandığını (seçilen kenarı) kaydeder.' },
      ],
      howItWorks: [
        'Başlangıç: Tüm düğümler için key[i] = INF, inMst[i] = false, parent[i] = -1 yapılır. Başlangıç düğümü için key[start] = 0 atanır.',
        'Açgözlü Seçim: inMst[i] == false olan düğümler arasından key[i] değeri EN KÜÇÜK olan u düğümü seçilir ve inMst[u] = true yapılır.',
        'Komşu Güncelleme: u’nun ağaç dışındaki (!inMst[v]) her komşusu v için G[u][v] < key[v] kontrolü yapılır. Sağlanıyorsa key[v] = G[u][v] ve parent[v] = u güncellenir.',
        'DİKKAT: Burada Dijkstra’daki gibi key[u] + G[u][v] TOPLANMAZ! Sadece tek kenarın ağırlığı G[u][v] karşılaştırılır.',
        'Bu döngü V kez (V − 1 kenar eklenene kadar) tekrarlanır. Matris üzerinde karmaşıklık O(V²), Min-Heap + Komşuluk Listesi ile O(E log V)’dir.',
      ],
      keyPoints: [
        'Prim hangi düğümden başlarsa başlasın (tüm kenar ağırlıkları farklıysa) aynı MST’yi; eşit ağırlıklar varsa daima aynı MİNİMUM TOPLAM AĞIRLIĞI bulur.',
        'Yoğun çizgelerde (E ≈ V²) matris tabanlı O(V²) Prim, Kruskal’ın O(E log E) sıralamasından daha hızlıdır.',
        'Lab 11’de doğrudan primMST metodu işlenmiştir; 2025 Final S4 ve 2026 Final S4b’de birebir aynı a..g çizgesinde sorulmuştur.',
      ],
      workedExample: {
        title: 'Kodsuz Çözüm: 2025 Final S4 & 2026 Final S4b (a..g Grafında Prim MST)',
        scenario:
          'Kenarlar: a-b:4, a-c:7, a-d:3, c-f:2, d-f:6, d-g:4, b-g:2, b-e:6, e-g:7. Başlangıç düğümü a seçilerek Prim MST’yi adım adım kuralım.',
        table: {
          headers: ['Adım', 'Seçilen Düğüm (u)', 'MST’ye Eklenen Kenar', 'Ağırlık', 'Güncellenen key[] Değerleri'],
          rows: [
            ['1', 'a', '(Başlangıç)', '0', 'b:4(a), c:7(a), d:3(a)'],
            ['2', 'd', 'a — d', '3', 'f:6(d), g:4(d) (b:4, c:7 kalır)'],
            ['3', 'b', 'a — b', '4', 'g:2(b) [4→2 küçüldü!], e:6(b)'],
            ['4', 'g', 'b — g', '2', 'e:6(b) kalır (e-g:7 > 6)'],
            ['5', 'f', 'd — f', '6', 'c:2(f) [7→2 küçüldü!]'],
            ['6', 'c', 'f — c', '2', 'Tüm komşular ya inMst ya daha iyi'],
            ['7', 'e', 'b — e', '6', 'Tüm 7 düğüm MST’ye eklendi!'],
          ],
        },
        conclusion:
          'Seçilen 6 kenar: (a-d:3), (a-b:4), (b-g:2), (d-f:6), (f-c:2), (b-e:6). Toplam MST Ağırlığı = 3 + 4 + 2 + 6 + 2 + 6 = 23.',
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'teach-mst-vs-dijkstra',
          title: 'Özgün Öğretici Örnek — S..E Grafında Prim MST (S-A, A-B, A-C, C-D, D-E → Toplam = 15)',
        },
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2025',
          title: 'Sınav Senaryosu — 2025/2026 Final a..g Grafında Prim MST (Toplam = 23)',
        },
      ],
      codeKey: 't11-c4-prim',
      codeTitle: 'PrimMSTLab11.java — Lab 11 Uyumlu O(V²) Matris Tabanlı Prim MST',
      code: `public class PrimMSTLab11 {
    private static final int INF = 999999;

    // Komşuluk matrisi uzerinde Prim MST - O(V^2)
    public static int primMST(int[][] G, int baslangic) {
        int n = G.length;
        int[] key = new int[n];
        int[] parent = new int[n];
        boolean[] inMst = new boolean[n];

        for (int i = 0; i < n; i++) {
            key[i] = INF;
            parent[i] = -1;
            inMst[i] = false;
        }
        key[baslangic] = 0;

        for (int adim = 0; adim < n; adim++) {
            // 1) Agac disindaki en kucuk key degerine sahip dugumu bul
            int u = -1;
            int minKey = INF;
            for (int i = 0; i < n; i++) {
                if (!inMst[i] && key[i] < minKey) {
                    minKey = key[i];
                    u = i;
                }
            }
            if (u == -1) {
                break;
            }
            inMst[u] = true;

            // 2) u'nun agac disindaki komsularinin key degerlerini guncelle
            for (int v = 0; v < n; v++) {
                if (G[u][v] > 0 && !inMst[v]) {
                    if (G[u][v] < key[v]) {
                        key[v] = G[u][v];
                        parent[v] = u;
                    }
                }
            }
        }

        int toplamAgirlik = 0;
        System.out.println("Prim MST Kenarlari:");
        for (int i = 0; i < n; i++) {
            if (parent[i] != -1) {
                System.out.println(parent[i] + " - " + i + " (agirlik: " + G[parent[i]][i] + ")");
                toplamAgirlik = toplamAgirlik + G[parent[i]][i];
            }
        }
        System.out.println("Toplam MST Agirligi: " + toplamAgirlik);
        return toplamAgirlik;
    }
}`,
      consoleOutput: `Prim MST Kenarlari:
0 - 1 (agirlik: 4)
5 - 2 (agirlik: 2)
0 - 3 (agirlik: 3)
1 - 4 (agirlik: 6)
3 - 5 (agirlik: 6)
1 - 6 (agirlik: 2)
Toplam MST Agirligi: 23`,
      examFocus: {
        patterns: [
          'Belirli bir başlangıç düğümünden (örn. a) Prim MST kenarlarını seçim sırasıyla yazma ve toplam ağırlığı hesaplama (2025 Final S4, 2026 Final S4b, 2018 Büt S1)',
          'Lab 11: primMST(int[][] G) matris kodunu yazma veya izleme',
        ],
        pitfalls: [
          'G[u][v] < key[v] yerine key[u] + G[u][v] < key[v] yazmak — bu Prim değil Dijkstra olur!',
          'Döngü oluşturacak şekilde inMst[v] == true olan bir düğüme kenar eklemek.',
        ],
      },
    },
    {
      id: 't11-c5',
      focusLabel: 'Kruskal MST (Union-Find)',
      title: '5. Minimum Kapsayan Ağaç (MST) — Kruskal Algoritması ve Union-Find (DSU)',
      summary:
        'Kruskal algoritması Prim’in aksine tek bir düğümden büyümez; çizgedeki TÜM KENARLARI ağırlığına göre küçükten büyüğe sıralar ve döngü (cycle) oluşturmayan en ucuz V − 1 kenarı seçer. Bir kenarın döngü oluşturup oluşturmadığını neredeyse O(1) sürede anlamak için Union-Find (Ayrık Kümeler / DSU) veri yapısını kullanır.',
      analogy:
        'Bölgedeki tüm olası köprü projelerini maliyetine göre ucuzdan pahalıya sıralayıp masaya dizdiniz. En ucuz köprüden başlayarak onay veriyorsunuz. Sıradaki köprünün iki ucundaki köyler başka köprüler üzerinden ZATEN birbirine ulaşabiliyorsa, o köprüyü "gereksiz halka (döngü) oluşturur" diyerek reddedersiniz.',
      glossary: [
        { term: 'Union-Find (DSU)', def: 'Düğümleri ayrık bağlı bileşenler (kümeler) halinde tutan ve iki düğümün aynı kümede olup olmadığını hızla sorgulayan yapı.' },
        { term: 'findRoot(x)', def: 'x düğümünün ait olduğu kümenin temsilci kökünü (parent[r] == r) bulur.' },
        { term: 'Path Compression (Yol Sıkıştırma)', def: 'findRoot sırasında geçilen tüm düğümleri doğrudan köke bağlayarak sonraki aramaları neredeyse O(1) yapar.' },
        { term: 'unionSets(u, v)', def: 'Farklı kökleri olan iki kümeyi birleştirir (parent[kokU] = kokV).' },
      ],
      howItWorks: [
        '1. Sıralama: Çizgedeki tüm E kenarı ağırlığına göre küçükten büyüğe sıralanır — O(E log E).',
        '2. Başlatma: Her düğüm başlangıçta tek başına bir kümedir (parent[i] = i).',
        '3. Döngü Kontrolü: Sıradaki en ucuz (u, v, w) kenarı alınır. kokU = findRoot(u) ve kokV = findRoot(v) hesaplanır.',
        '4. Kabul veya Ret: kokU != kokV ise iki uç farklı bileşendedir (döngü YOK) → kenar MST’ye eklenir ve unionSets(kokU, kokV) çağrılır. kokU == kokV ise kenar döngü oluşturur → REDDEDİLİR.',
        '5. Bitiş: Toplam V − 1 kenar seçildiğinde algoritma durur; kalan daha pahalı kenarlara bakmaya gerek yoktur.',
      ],
      keyPoints: [
        'Kruskal’ın toplam karmaşıklığı kenar sıralaması tarafından belirlenir: O(E log E) = O(E log V).',
        'Seyrek çizgelerde (E küçük) Kruskal çok hızlıdır; ayrıca çizge kopuksa otomatik olarak "Minimum Kapsayan Orman (MSF)" üretir.',
        'Sınav kağıdında Kruskal çözerken kenarları mutlaka küçükten büyüğe listeleyin ve reddedilen kenarların yanına "DÖNGÜ → RED" notu düşün.',
      ],
      table: {
        headers: ['Özellik', 'Prim Algoritması', 'Kruskal Algoritması'],
        rows: [
          ['Yaklaşım', 'Düğüm odaklı (tek ağaç büyür)', 'Kenar odaklı (küçük ağaçlar birleşir)'],
          ['Yardımcı Yapı', 'key[] / Min-Heap', 'Kenar Sıralama + Union-Find (parent[])'],
          ['Zaman Karmaşıklığı', 'O(V²) matris / O(E log V) heap', 'O(E log E)'],
          ['En Uygun Graf', 'Yoğun çizgeler (E ≈ V²)', 'Seyrek çizgeler (E ≪ V²)'],
          ['Kopuk Graf', 'Yalnızca başlangıç bileşenini bulur', 'Tüm bileşenler için MST Ormanı bulur'],
        ],
      },
      workedExample: {
        title: 'Kodsuz Çözüm: 2025/2026 Final a..g Grafında Kruskal + Union-Find İzlemesi',
        scenario:
          '9 kenarı artan ağırlığa göre sıralayalım: b-g(2), c-f(2), a-d(3), a-b(4), d-g(4), d-f(6), b-e(6), a-c(7), e-g(7). V = 7 olduğu için 6 kenar seçilince duracağız.',
        table: {
          headers: ['Sıra', 'Kenar (Ağırlık)', 'findRoot(u) vs findRoot(v)', 'Karar', 'Seçilen Kenar Sayısı'],
          rows: [
            ['1', 'b — g (2)', 'Farklı kümeler {b} ≠ {g}', 'KABUL (+2)', '1 / 6'],
            ['2', 'c — f (2)', 'Farklı kümeler {c} ≠ {f}', 'KABUL (+2)', '2 / 6'],
            ['3', 'a — d (3)', 'Farklı kümeler {a} ≠ {d}', 'KABUL (+3)', '3 / 6'],
            ['4', 'a — b (4)', 'Farklı kümeler {a,d} ≠ {b,g}', 'KABUL (+4)', '4 / 6'],
            ['5', 'd — g (4)', 'AYNI KÜME {a,d,b,g}!', 'RED (Döngü: d-a-b-g-d)', '4 / 6'],
            ['6', 'd — f (6)', 'Farklı kümeler {a,d,b,g} ≠ {c,f}', 'KABUL (+6)', '5 / 6'],
            ['7', 'b — e (6)', 'Farklı kümeler {a,b,c,d,f,g} ≠ {e}', 'KABUL (+6) → BİTTİ!', '6 / 6'],
          ],
        },
        conclusion:
          '6 kenar tamamlandığı için a-c(7) ve e-g(7) incelenmeden durulur. Toplam MST = 2 + 2 + 3 + 4 + 6 + 6 = 23 (Prim ile birebir aynı!).',
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'kruskal',
          defaultInput: 'teach-mst-vs-dijkstra',
          title: 'Özgün Öğretici Örnek — S..E Grafında Kruskal MST (2, 2, 3, 3, 5 → Toplam = 15, Döngü Reddi Canlı!)',
        },
        {
          engine: 'graph',
          defaultMode: 'kruskal',
          defaultInput: 'exam-2025',
          title: 'Sınav Senaryosu — 2025/2026 Final a..g Grafında Kruskal MST & Union-Find (Toplam = 23)',
        },
      ],
      codeKey: 't11-c5-kruskal',
      codeTitle: 'KruskalUnionFind.java — İlkel Dizi Sıralama ve Path Compression’lı Union-Find',
      code: `class Kenar {
    int u;
    int v;
    int agirlik;

    public Kenar(int u, int v, int agirlik) {
        this.u = u;
        this.v = v;
        this.agirlik = agirlik;
    }
}

public class KruskalUnionFind {
    // Path Compression (Yol Sikistirma) ile kok bulma
    public static int findRoot(int[] parent, int x) {
        if (parent[x] != x) {
            parent[x] = findRoot(parent, parent[x]);
        }
        return parent[x];
    }

    // Iki ayrik kumeyi birlestirme
    public static void unionSets(int[] parent, int kokU, int kokV) {
        parent[kokU] = kokV;
    }

    // Hazir Arrays.sort olmadan kenarlari agirliga gore sirala (Selection Sort)
    public static void kenarlariSirala(Kenar[] kenarlar) {
        int m = kenarlar.length;
        for (int i = 0; i < m - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < m; j++) {
                if (kenarlar[j].agirlik < kenarlar[minIdx].agirlik) {
                    minIdx = j;
                }
            }
            Kenar gecici = kenarlar[i];
            kenarlar[i] = kenarlar[minIdx];
            kenarlar[minIdx] = gecici;
        }
    }

    public static int kruskalMST(int dugumSayisi, Kenar[] kenarlar) {
        kenarlariSirala(kenarlar);

        int[] parent = new int[dugumSayisi];
        for (int i = 0; i < dugumSayisi; i++) {
            parent[i] = i;
        }

        int toplam = 0;
        int secilen = 0;
        System.out.println("Kruskal MST Kenarlari:");

        for (int i = 0; i < kenarlar.length; i++) {
            if (secilen == dugumSayisi - 1) {
                break;
            }
            Kenar k = kenarlar[i];
            int kokU = findRoot(parent, k.u);
            int kokV = findRoot(parent, k.v);

            if (kokU != kokV) {
                unionSets(parent, kokU, kokV);
                toplam = toplam + k.agirlik;
                secilen = secilen + 1;
                System.out.println(k.u + " - " + k.v + " (agirlik: " + k.agirlik + ")");
            }
        }
        System.out.println("Toplam MST Agirligi: " + toplam);
        return toplam;
    }
}`,
      consoleOutput: `Kruskal MST Kenarlari:
1 - 6 (agirlik: 2)
2 - 5 (agirlik: 2)
0 - 3 (agirlik: 3)
0 - 1 (agirlik: 4)
3 - 5 (agirlik: 6)
1 - 4 (agirlik: 6)
Toplam MST Agirligi: 23`,
      examFocus: {
        patterns: [
          'Ağırlıklı çizgede Kruskal ile MST kenarlarını sıralı biçimde bulma (2025 Final S4, 2026 Final S4b, 2023 Final S2, 2018 Final S3)',
          'Reddedilen döngü kenarlarını gerekçesiyle gösterme',
        ],
        pitfalls: [
          '2025/2026 Final grafında d-g:4 kenarını döngü kontrolü yapmadan seçmek!',
          'V − 1 kenar sayısını kontrol etmeden 1 fazla veya 1 eksik kenarla bitirmek.',
        ],
      },
    },
    {
      id: 't11-c6',
      focusLabel: 'Dijkstra En Kısa Yol',
      title: '6. Dijkstra En Kısa Yol Algoritması ve Prim vs Dijkstra Karşılaştırması',
      summary:
        'Dijkstra algoritması, negatif ağırlıklı kenar içermeyen (w ≥ 0) yönlü veya yönsüz bir çizgede, tek bir kaynak düğümden (s) diğer TÜM düğümlere giden en kısa toplam yolu (Single-Source Shortest Path) bulur. Her adımda kesinleşmemiş düğümlerden başlangıca en yakın olanını seçer ve komşularını gevşetir (relaxation).',
      analogy:
        'Navigasyon uygulamasında evinizden (a) şehirdeki diğer tüm ilçelere en kısa sürüş süresini hesaplıyorsunuz. Tek bir ara sokağın 2 dakika olması yetmez; önemli olan evinizden o sokağa gelene kadar harcadığınız süreyle birlikte TOPLAM sürenin (dist[u] + w) kısalmasıdır.',
      glossary: [
        { term: 'Tek Kaynaklı En Kısa Yol (SSSP)', def: 'Tek bir başlangıç düğümünden çizgedeki diğer tüm düğümlere olan minimum toplam mesafe.' },
        { term: 'Kenar Gevşetme (Edge Relaxation)', def: 'dist[u] + w(u, v) < dist[v] ise dist[v]’yi daha kısa olan bu yeni değerle güncelleme işlemi.' },
        { term: 'visited[] (Kesinleşen Küme)', def: 'En kısa mesafesi kesinleşmiş düğümleri tutar; negatif kenar yoksa bir daha küçülmez.' },
        { term: 'Negatif Ağırlık Tuzağı', def: 'Negatif kenar varsa, visited[u] = true yapılan bir düğüme sonradan daha kısa bir yol bulunabileceği için Dijkstra bozulur (Bellman-Ford gerekir).' },
      ],
      howItWorks: [
        'Başlangıç: Tüm düğümler için dist[i] = INF, visited[i] = false, prev[i] = -1 yapılır. Kaynak düğüm için dist[kaynak] = 0 atanır.',
        'Minimum Seçim: visited[i] == false olanlar arasından dist[i] değeri EN KÜÇÜK olan u düğümü seçilir ve visited[u] = true olarak kesinleştirilir.',
        'Gevşetme (Relaxation): u’nun ziyaret edilmemiş her komşusu v için if (dist[u] + G[u][v] < dist[v]) ise dist[v] = dist[u] + G[u][v] ve prev[v] = u yapılır.',
        'Yol Geri İzleme: Algoritma bittiğinde herhangi bir hedef düğüm t’den prev[t] dizisini geriye doğru takip ederek tam rota yazdırılır.',
        'Karmaşıklık: Komşuluk matrisinde O(V²), Min-Heap (Öncelik Kuyruğu) + Komşuluk Listesinde O((V + E) log V)’dir.',
      ],
      keyPoints: [
        'Prim MST ile Dijkstra kodu neredeyse ikizdir; TEK satır fark vardır: Prim G[u][v] < key[v], Dijkstra dist[u] + G[u][v] < dist[v] kontrol eder!',
        'Aynı çizgede Prim MST ağacı ile Dijkstra En Kısa Yol ağacı her zaman aynı DEĞİLDİR (aşağıdaki üçgen karşı-örneğe bakın).',
        'Dijkstra negatif ağırlıklı kenarlarda çalışmaz; negatif kenar varsa Bellman-Ford O(V·E) kullanılır.',
      ],
      table: {
        headers: ['Karşılaştırma', 'Prim MST', 'Dijkstra En Kısa Yol'],
        rows: [
          ['Amaç', 'Tüm düğümleri en az toplam kenarla bağlamak', 'Kaynaktan her düğüme en kısa kümülatif yol'],
          ['Güncelleme Formülü', 'G[u][v] < key[v] → key[v] = G[u][v]', 'dist[u] + G[u][v] < dist[v] → dist[v] = dist[u] + G[u][v]'],
          ['Negatif Ağırlık', 'Sorunsuz çalışır (yönsüz bağlıysa)', 'HATALI ÇALIŞIR! (w ≥ 0 şarttır)'],
          ['Üçgen Karşı-Örnek', 'a-b:2, b-c:2, a-c:3 → MST: a-b, b-c (top=4)', 'a’dan c’ye en kısa yol: a-c (3 < 2+2=4)'],
        ],
      },
      workedExample: {
        title: 'Kodsuz Çözüm: 2025 Final S4 (a..g) & 2023 Ek S7 (C → E) Dijkstra Tablosu',
        scenario:
          '2025 Final a..g grafında a düğümünden tüm düğümlere Dijkstra dist[] ve prev[] evrimini çıkaralım (kenarlar: a-b:4, a-c:7, a-d:3, c-f:2, d-f:6, d-g:4, b-g:2, b-e:6, e-g:7).',
        table: {
          headers: ['Adım', 'Kesinleşen (u)', 'a', 'b', 'c', 'd', 'e', 'f', 'g'],
          rows: [
            ['Başlangıç', '—', '0', '∞', '∞', '∞', '∞', '∞', '∞'],
            ['1', 'a (0)', '[0]', '4(a)', '7(a)', '3(a)', '∞', '∞', '∞'],
            ['2', 'd (3)', '[0]', '4(a)', '7(a)', '[3]', '∞', '9(d)', '7(d)'],
            ['3', 'b (4)', '[0]', '[4]', '7(a)', '[3]', '10(b)', '9(d)', '6(b) ←gevşedi'],
            ['4', 'g (6)', '[0]', '[4]', '7(a)', '[3]', '10(b)', '9(d)', '[6]'],
            ['5', 'c (7)', '[0]', '[4]', '[7]', '[3]', '10(b)', '9(d/c)', '[6]'],
            ['6', 'f (9)', '[0]', '[4]', '[7]', '[3]', '10(b)', '[9]', '[6]'],
            ['7', 'e (10)', '[0]', '[4]', '[7]', '[3]', '[10]', '[9]', '[6]'],
          ],
        },
        conclusion:
          '2025 Final a..g Dijkstra sonucu: a=0, d=3, b=4, g=6 (a→b→g), c=7 (a→c), f=9 (a→d→f veya a→c→f), e=10 (a→b→e). Not: 2023 Ek S7’de de aynı mantıkla C→A(1)→B(3)→E(5) yolu, C→D(1)→E(8) yolunu gevşeterek 5 bulunur.',
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'dijkstra',
          defaultInput: 'teach-mst-vs-dijkstra',
          title: 'Özgün Karşılaştırma — S..E Grafında Dijkstra (S→B=5, S→E=11; Prim’den Farklı Ağaç!)',
        },
        {
          engine: 'graph',
          defaultMode: 'dijkstra',
          defaultInput: 'exam-2025',
          title: 'Sınav Senaryosu — 2025/2026 Final a..g Grafında Dijkstra Gevşetme Adımları',
        },
      ],
      codeKey: 't11-c6-dijkstra',
      codeTitle: 'DijkstraEnKisaYol.java — O(V²) Dijkstra + prev[] ile Tam Rota Yazdırma',
      code: `public class DijkstraEnKisaYol {
    private static final int INF = 999999;

    public static void dijkstra(int[][] G, int kaynak) {
        int n = G.length;
        int[] dist = new int[n];
        int[] prev = new int[n];
        boolean[] visited = new boolean[n];

        for (int i = 0; i < n; i++) {
            dist[i] = INF;
            prev[i] = -1;
            visited[i] = false;
        }
        dist[kaynak] = 0;

        for (int adim = 0; adim < n; adim++) {
            // 1) Ziyaret edilmemis en kisa mesafeli dugumu sec
            int u = -1;
            int minDist = INF;
            for (int i = 0; i < n; i++) {
                if (!visited[i] && dist[i] < minDist) {
                    minDist = dist[i];
                    u = i;
                }
            }
            if (u == -1) {
                break;
            }
            visited[u] = true;

            // 2) Kenar gevsetme (Relaxation)
            for (int v = 0; v < n; v++) {
                if (!visited[v] && G[u][v] > 0) {
                    int yeniMesafe = dist[u] + G[u][v];
                    if (yeniMesafe < dist[v]) {
                        dist[v] = yeniMesafe;
                        prev[v] = u;
                    }
                }
            }
        }

        // Sonuclari ve rotalari yazdir
        for (int i = 0; i < n; i++) {
            System.out.print("Hedef " + i + " | Mesafe = " + dist[i] + " | Yol: ");
            yolYazdir(prev, i);
            System.out.println();
        }
    }

    // prev[] dizisini ozyineleme ile baslangictan hedefe yazdir
    public static void yolYazdir(int[] prev, int dugum) {
        if (dugum == -1) {
            return;
        }
        if (prev[dugum] != -1) {
            yolYazdir(prev, prev[dugum]);
            System.out.print(" -> ");
        }
        System.out.print(dugum);
    }
}`,
      consoleOutput: `Hedef 0 | Mesafe = 0 | Yol: 0
Hedef 1 | Mesafe = 4 | Yol: 0 -> 1
Hedef 2 | Mesafe = 7 | Yol: 0 -> 2
Hedef 3 | Mesafe = 3 | Yol: 0 -> 3
Hedef 4 | Mesafe = 10 | Yol: 0 -> 1 -> 4
Hedef 5 | Mesafe = 9 | Yol: 0 -> 3 -> 5
Hedef 6 | Mesafe = 6 | Yol: 0 -> 1 -> 6`,
      examFocus: {
        patterns: [
          'Kaynak düğümden tüm düğümlere Dijkstra dist[] tablosu çıkarma (2025 Final S4, 2023 Ek S7, 2018 Mazeret S1)',
          'Dijkstra vs Prim MST farkını tek satır kod veya karşı-örnekle açıklama',
          'Negatif kenarda Dijkstra’nın neden başarısız olduğunu açıklama',
        ],
        pitfalls: [
          'Bir düğümü gevşetirken dist[u]’yu eklemeyi unutmak (yalnızca kenar ağırlığını yazmak).',
          'İlk bulunan yolu kesin sanıp sonraki adımlarda daha kısa bir yol geldiğinde (örn. g: 7(d) → 6(b)) güncellememek.',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'CP-Algorithms — Minimum Spanning Tree (Prim & Kruskal + DSU)',
      url: 'https://cp-algorithms.com/graph/mst_prim.html',
      note: 'Yoğun graflarda O(V²) Prim, seyrek graflarda O(E log V) ve Union-Find ile Kruskal kanıtları.',
    },
    {
      label: 'Princeton Algorithms 4th Ed. — Graphs, MST & Shortest Paths',
      url: 'https://algs4.cs.princeton.edu/',
      note: 'BFS, DFS, kesit özelliği (Cut Property) ve Dijkstra kenar gevşetme kuramı.',
    },
    {
      label: 'OpenDSA — Graph Traversals, Prim, Kruskal & Dijkstra',
      url: 'https://opendsa-server.cs.vt.edu/',
      note: 'Komşuluk matrisi vs listesi analizi ve adım adım çizge izlemeleri.',
    },
    {
      label: 'Programiz DSA — Graph Algorithms (BFS, DFS, Prim, Kruskal, Dijkstra)',
      url: 'https://www.programiz.com/dsa',
      note: 'Sade görsel adım tabloları ve başlangıç dostu çizge örnekleri.',
    },
  ],
  examQuestions: [
    {
      id: 't11-q1',
      year: '2018',
      examName: '2018 Bütünleme — Soru 1',
      title: '9 Düğümlü (A..I) Ağırlıklı Grafta A’dan BFS, DFS, Prim MST ve Dijkstra',
      points: 'Tam Graf Sorusu',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_1.jpg'],
      questionText:
        'Verilen 9 düğümlü (A..I) yönsüz ağırlıklı grafta A verteksi başlangıç alındığında yayılım ağaçlarını çiziniz:\na) Breadth First Search (BFS)\nb) Depth First Search (DFS)\nc) Prim’s Algoritması\nd) Dijkstra Algoritması\n(Kenarlar: A-B:2, B-C:2, C-E:3, B-E:2, A-E:3, A-D:2, A-H:5, H-D:2, H-G:2, G-D:3, D-F:3, E-I:1)',
      whatIsAsked:
        'Aynı 9 düğümlü graf üzerinde 4 farklı graf algoritmasının ürettiği ağaçları ve Prim vs Dijkstra farkını (A-E:3 vs A-B-E:4) göstermek.',
      strategy:
        'BFS ve DFS kenar ağırlıklarını görmezden gelir (alfabetik öncelikle çalışır). Prim MST her adımda EN UCUZ TEK KENARI seçer (V - 1 = 8 kenar), Dijkstra ise A’dan KÜMÜLATİF en kısa mesafeyi seçer (A→E doğrudan 3, A→B→E ise 4’tür!).',
      steps: [
        'a) BFS (A’dan, alfabetik): A → komşular B, D, E, H → B’den C, D’den F, G, E’den I. Ziyaret: A, B, D, E, H, C, F, G, I.',
        'b) DFS (A’dan, alfabetik): A → B → C → E → I (geri dön A) → D → F → G → H. Ziyaret: A, B, C, E, I, D, F, G, H.',
        'c) Prim MST (A’dan, 8 kenar): A-B(2), A-D(2), B-C(2), B-E(2), E-I(1), D-H(2), H-G(2), D-F(3) → Toplam MST = 16.',
        'd) Dijkstra (A’dan): A=0, B=2(A), D=2(A), E=3(A), C=4(B), H=4(D), I=4(E), F=5(D), G=5(D).',
      ],
      traceTable: {
        headers: ['Algoritma', 'Seçilen Kenarlar / Ziyaret Sırası', 'Özet Sonuç'],
        rows: [
          ['a) BFS (A’dan)', 'A-B, A-D, A-E, A-H, B-C, D-F, D-G, E-I', 'Sıra: A, B, D, E, H, C, F, G, I'],
          ['b) DFS (A’dan)', 'A-B, B-C, C-E, E-I, A-D, D-F, D-G, G-H', 'Sıra: A, B, C, E, I, D, F, G, H'],
          ['c) Prim MST', 'A-B(2), A-D(2), B-C(2), B-E(2), E-I(1), D-H(2), H-G(2), D-F(3)', '8 kenar, Toplam = 16'],
          ['d) Dijkstra (A)', 'A:0, B:2, D:2, E:3(A), C:4(B), H:4(D), I:4(E), F:5(D), G:5(D)', 'A→E yolu 3 (A→B→E=4’ten kısa!)'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'exam-2018-but',
          title: 'Cevap 1 Simülasyonu — 2018 Büt S1: A’dan BFS',
        },
        {
          engine: 'graph',
          defaultMode: 'dfs',
          defaultInput: 'exam-2018-but',
          title: 'Cevap 2 Simülasyonu — 2018 Büt S1: A’dan DFS',
        },
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2018-but',
          title: 'Cevap 3 Simülasyonu — 2018 Büt S1: Prim MST',
        },
        {
          engine: 'graph',
          defaultMode: 'dijkstra',
          defaultInput: 'exam-2018-but',
          title: 'Cevap 4 Simülasyonu — 2018 Büt S1: A’dan Dijkstra En Kısa Yollar',
        },
      ],
      finalResult: 'Prim MST Toplam = 16 (8 kenar). Dijkstra(A): A:0, B:2, D:2, E:3, C:4, H:4, I:4, F:5, G:5.',
      pitfall:
        'Dijkstra’da E düğümüne A → B → E (2+2=4) yazıp doğrudan kenar A → E (3) yolunu gözden kaçırmak!',
    },
    {
      id: 't11-q2',
      year: '2018',
      examName: '2018 Genel (Final) — Soru 2',
      title: 'Komşuluk Matrisinde Tam Bağlı Graf (Complete Graph) Kontrolü',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        'Kendisine parametre olarak bir Grafı tutan komşuluk matrisi alan ve grafın tam bağlı (complete graph) olup olmadığını bulan bir metot yazınız.',
      whatIsAsked:
        'Kendi kendine döngü (ana köşegen i == j) hariç her (i, j) çifti arasında kenar (G[i][j] != 0) olup olmadığını O(V²) sürede kontrol etmek.',
      strategy:
        'Çift for döngüsüyle tüm i, j çiftlerini gez; if (i != j && G[i][j] == 0) yakalandığı anda return false; döndür! Köşegen (i == j) mutlaka atlanmalıdır.',
      steps: [
        'int n = G.length; al.',
        'for (int i = 0; i < n; i++) ve for (int j = 0; j < n; j++) ile matrisi tara.',
        'if (i != j && G[i][j] == 0) ise eksik kenar vardır → anında return false;.',
        'Tüm köşegen dışı hücreler sıfırdan farklıysa return true;.',
      ],
      sim: {
        engine: 'graph',
        defaultMode: 'bfs',
        defaultInput: 'exam-2018-final-s2',
        title: 'Görsel + Komşuluk Matrisi: Tam Bağlı K4 Grafı (Köşegen 0, Diğerleri 1)',
      },
      codeKey: 't11-exam-q2-tam-bagli',
      codeTitle: 'TamBagliGraf2018.java — Complete Graph Kontrolü O(V²)',
      code: `public class TamBagliGraf2018 {
    public static boolean tamBagliMi(int[][] G) {
        int n = G.length;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                // Kosegen haric (i != j) hicbir hucre 0 olamaz
                if (i != j && G[i][j] == 0) {
                    return false;
                }
            }
        }
        return true;
    }
}`,
      consoleOutput: `K4 matrisi -> tamBagliMi: true | 1 kenar eksik -> false`,
      finalResult: 'O(V²) zamanda grafın tam bağlı ($K_n$) olup olmadığı belirlenir.',
      pitfall:
        'i != j şartını unutmak! Basit graflarda ana köşegen G[i][i] == 0 olduğu için i != j yazılmazsa metot her zaman false döner.',
    },
    {
      id: 't11-q3',
      year: '2018',
      examName: '2018 Genel (Final) — Soru 3',
      title: '8 Düğümlü (A..H) Grafta A’dan BFS ve DFS Ziyaret Sırası & Ağaçları',
      points: '20p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        'Orijinal şekilde verilen 8 düğümlü (A..H) yönsüz grafta (Kenarlar: A-B, A-C, A-D, A-E, B-C, B-E, C-D, C-E, C-F, C-H, D-F, D-G, F-G, G-H) A düğümünden başlayarak Breadth First Search (BFS) ve Depth First Search (DFS) dolaşımlarını ve yayılım ağaçlarını gösteriniz.',
      whatIsAsked:
        '8 düğümlü ağırlıksız yönsüz grafta A başlangıç düğümünden alfabetik öncelikle BFS (Kuyruk) ve DFS (Yığıt) ziyaret sıralarını ve 7 kenarlı ağaçlarını çıkarmak.',
      strategy:
        'A’nın doğrudan 4 komşusu vardır: B, C, D, E. BFS’de bunların tamamı Seviye 1’de kuyruğa girer; ardından C’den F, H ve D’den G keşfedilir. DFS’de ise A → B → C → D → F → G → H dibe kadar inip geri dönerek E’yi ziyaret eder!',
      steps: [
        'BFS (A’dan, alfabetik): A → B, C, D, E kuyruğa girer. B’den yeni düğüm yok; C’den F, H girer; D’den G girer → Sıra: A → B → C → D → E → F → H → G.',
        'BFS Ağacı Kenarları (7 adet): A-B, A-C, A-D, A-E, C-F, C-H, D-G.',
        'DFS (A’dan, alfabetik): A → B → C → D → F → G → H (H’nin tüm komşuları ziyaretli, geri dön C) → C’nin kalan komşusu E → Sıra: A → B → C → D → F → G → H → E.',
        'DFS Ağacı Kenarları (7 adet): A-B, B-C, C-D, D-F, F-G, G-H, C-E.',
      ],
      traceTable: {
        headers: ['Algoritma', 'Ziyaret Sırası', 'Yayılım Ağacı Kenarları (7 Kenar)'],
        rows: [
          ['BFS (Kuyruk)', 'A → B → C → D → E → F → H → G', 'A-B, A-C, A-D, A-E, C-F, C-H, D-G'],
          ['DFS (Yığıt)', 'A → B → C → D → F → G → H → E', 'A-B, B-C, C-D, D-F, F-G, G-H, C-E'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'exam-2018-final-s3',
          title: 'Cevap 1 Simülasyonu — 2018 Final S3: A’dan BFS',
        },
        {
          engine: 'graph',
          defaultMode: 'dfs',
          defaultInput: 'exam-2018-final-s3',
          title: 'Cevap 2 Simülasyonu — 2018 Final S3: A’dan DFS',
        },
      ],
      finalResult: 'BFS: A, B, C, D, E, F, H, G  |  DFS: A, B, C, D, F, G, H, E.',
      pitfall:
        'BFS’de B kuyruktan çıktığında C ve E zaten A tarafından ziyaret edildiği için tekrar kuyruğa eklenmez!',
    },
    {
      id: 't11-q4',
      year: '2018',
      examName: '2018 Mazeret — Soru 1 (Şekil 1 Yönsüz & Şekil 2 Yönlü)',
      title: 'Şekil 1 (A..H Yönsüz: BFS/DFS/Prim/Dijkstra) & Şekil 2 (A..H Yönlü: BFS/DFS)',
      points: '35p (20p + 15p)',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_2.jpg'],
      questionText:
        'A) (20p) Şekil 1’deki yönsüz ağırlıklı grafta (A-B:2, A-C:4, A-H:4, B-C:3, B-D:6, B-F:3, B-G:3, C-E:1, D-F:4, D-G:1, D-H:5, E-H:2) A başlangıç alındığında BFS, DFS, Prim ve Dijkstra yayılım ağaçlarını çiziniz.\nB) (15p) Şekil 2’deki yönlü grafta (A→B, A→E, B→C, E→B, E→D, E→H, D→C, D→G, C→G, C→F, G→H) A başlangıç alındığında BFS ve DFS yayılım ağaçlarını çiziniz.',
      whatIsAsked:
        'Orijinal fotoğraftaki iki ayrı 8 düğümlü graf üzerinde tüm istenen yayılım ağaçlarını (Şekil 1’de Prim MST = 15 & Dijkstra; Şekil 2’de yönlü BFS & DFS) eksiksiz çıkarmak.',
      strategy:
        'Şekil 1’de H-E(2) çapraz kenarını kaçırma! Şekil 2’de ise yönlü oklar (E→B, D→C, C→G, G→H) yalnızca ok yönünde izlenir. Üstteki simülatörde "Sınav Grafı Seçici" menüsünden hem Şekil 1 hem Şekil 2’yi birebir çalıştırabilirsin!',
      steps: [
        'Şekil 1 BFS (A): A → B, C, H → B’den D, F, G, C’den E → Sıra: A, B, C, H, D, F, G, E.',
        'Şekil 1 DFS (A): A → B → C → E → H → D → F (geri D) → G → Sıra: A, B, C, E, H, D, F, G.',
        'Şekil 1 Prim MST (A, 7 kenar): A-B(2), B-C(3), C-E(1), E-H(2), B-F(3), B-G(3), G-D(1) → Toplam MST = 15.',
        'Şekil 1 Dijkstra (A): A=0, B=2(A), C=4(A), H=4(A), E=5(C), F=5(B), G=5(B), D=6(G).',
        'Şekil 2 Yönlü BFS (A): A → B, E → C, D, H → F, G → Sıra: A, B, E, C, D, H, F, G.',
        'Şekil 2 Yönlü DFS (A): A → B → C → F (geri C) → G → H (geri A) → E → D → Sıra: A, B, C, F, G, H, E, D.',
      ],
      traceTable: {
        headers: ['Şekil & Algoritma', 'Seçilen Kenarlar / Ziyaret Sırası', 'Sonuç'],
        rows: [
          ['Şekil 1 — BFS (A)', 'A-B, A-C, A-H, B-D, B-F, B-G, C-E', 'A, B, C, H, D, F, G, E'],
          ['Şekil 1 — Prim MST', 'A-B(2), B-C(3), C-E(1), E-H(2), B-F(3), B-G(3), G-D(1)', '7 kenar, Toplam = 15'],
          ['Şekil 1 — Dijkstra (A)', 'A:0, B:2, C:4, H:4, E:5(C), F:5(B), G:5(B), D:6(G)', 'D’ye en kısa: A→B→G→D (6)'],
          ['Şekil 2 — Yönlü BFS (A)', 'A→B, A→E, B→C, E→D, E→H, C→F, C→G', 'A, B, E, C, D, H, F, G'],
          ['Şekil 2 — Yönlü DFS (A)', 'A→B, B→C, C→F, C→G, G→H, A→E, E→D', 'A, B, C, F, G, H, E, D'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2018-maz-1',
          title: 'Şekil 1 (Yönsüz) Simülasyonu — Prim MST',
        },
        {
          engine: 'graph',
          defaultMode: 'dijkstra',
          defaultInput: 'exam-2018-maz-1',
          title: 'Şekil 1 (Yönsüz) Simülasyonu — A’dan Dijkstra En Kısa Yollar',
        },
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'exam-2018-maz-2',
          title: 'Şekil 2 (Yönlü) Simülasyonu — A’dan BFS',
        },
        {
          engine: 'graph',
          defaultMode: 'dfs',
          defaultInput: 'exam-2018-maz-2',
          title: 'Şekil 2 (Yönlü) Simülasyonu — A’dan DFS',
        },
      ],
      finalResult: 'Şekil 1 Prim MST = 15, Dijkstra D = 6. Şekil 2 Yönlü BFS: A,B,E,C,D,H,F,G | DFS: A,B,C,F,G,H,E,D.',
      pitfall:
        'Şekil 1’de D’ye doğrudan A→B→D (8) veya A→H→D (9) gitmek yerine A→B→G→D (2+3+1 = 6) yolunu görmemek!',
    },
    {
      id: 't11-q5',
      year: '2022',
      examName: '2022 Final — Soru 1d',
      title: '6 Düğümlü Yönlü Grafta 0’dan BFS ve DFS Ekleme (E) / Çıkarma (C) Sırası',
      points: '5p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2022_final/2022_final_sayfa_3.jpg'],
      questionText:
        'Orijinal şekilde verilen 6 düğümlü (0..5) yönlü grafta (0→1, 0→2, 2→1, 1→3, 1→4, 2→4, 3→4, 3→5, 4→5) "0" nolu düğümden başlanarak DFS ve BFS esnasında yığıt/kuyruğa eklenen (E) ve çıkarılan (C) elemanların sırasını veriniz (küçük nolu düğüm önceliklidir).',
      whatIsAsked:
        'Orijinal fotoğraftaki 2 → 1 ok yönüne (yukarı yönlü!) dikkat ederek resmi cevap anahtarındaki E/C (Ekleme/Çıkarma) sırasını çıkarmak.',
      strategy:
        'KRİTİK DETAY: 1 ile 2 arasındaki ok 1 → 2 DEĞİL, 2 → 1 yönündedir! Bu yüzden DFS’de 0 → 1’e gidince 1’den 2’ye GEÇİLEMEZ; 1 → 3 → 4 → 5 dibe kadar inip 0’a geri döndükten sonra 2 ziyaret edilir!',
      steps: [
        'DFS (Özyineleme / Yığıt giriş E, çıkış C): 0E → 1E → 3E → 4E → 5E (5’in çıkışı yok: 5C, 4 bitti: 4C, 3 bitti: 3C, 1 bitti: 1C) → 0’ın diğer komşusu 2E → 2C (1 ve 4 ziyaretli!) → 0C.',
        'BFS (Kuyruk giriş E, çıkış C): 0E → 0 komşuları 1E, 2E (0C) → 1 komşuları 3E, 4E (1C) → 2 yeni komşu yok (2C) → 3 komşusu 5E (3C) → 4C → 5C.',
      ],
      traceTable: {
        headers: ['Algoritma', 'Resmi Sınav E / C Sırası', 'Ziyaret Sırası'],
        rows: [
          ['DFS (0’dan)', '0E, 1E, 3E, 4E, 5E, 5C, 4C, 3C, 1C, 2E, 2C, 0C', '0 → 1 → 3 → 4 → 5 → 2'],
          ['BFS (0’dan)', '0E, 1E, 2E, 0C, 3E, 4E, 1C, 2C, 5E, 3C, 4C, 5C', '0 → 1 → 2 → 3 → 4 → 5'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'dfs',
          defaultInput: 'exam-2022-s1d',
          title: 'Cevap 1 Simülasyonu — 2022 Final S1d: 0’dan DFS (Yönlü Graf, 2→1)',
        },
        {
          engine: 'graph',
          defaultMode: 'bfs',
          defaultInput: 'exam-2022-s1d',
          title: 'Cevap 2 Simülasyonu — 2022 Final S1d: 0’dan BFS (Yönlü Graf, 2→1)',
        },
      ],
      finalResult: 'DFS: 0 → 1 → 3 → 4 → 5 → 2 (0E,1E,3E,4E,5E,5C,4C,3C,1C,2E,2C,0C)  |  BFS: 0 → 1 → 2 → 3 → 4 → 5.',
      pitfall:
        '2 → 1 okunu ters okuyup 1 → 2 sanmak! Orijinal sınav kağıdında ok 2’den 1’e yukarı bakar.',
    },
    {
      id: 't11-q6',
      year: '2022',
      examName: '2022 Final — Soru 4',
      title: 'Derece Dizisinden Yönsüz Komşuluk Matrisi Üretme (kmatris)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2022_final/2022_final_sayfa_1.jpg', '2022_final/2022_final_sayfa_2.jpg'],
      questionText:
        'Yönsüz ve ağırlıksız bir grafı oluşturmak için sadece her düğümün derecesini tutan int[] derece dizisi bulunmaktadır. Bu diziyi kullanarak grafı temsil eden komşuluk matrisini oluşturan int[][] kmatris(int[] derece) metodunu yazınız. Örn: derece[] = {2, 2, 1, 1}.',
      whatIsAsked:
        'Her düğümün kalan derecesini takip ederek simetrik (matris[i][j] = matris[j][i] = 1) ve kendi kendine döngüsüz (i != j) komşuluk matrisini oluşturmak.',
      strategy:
        'Orijinal diziyi bozmamak için kalan[] kopyası al. Her i için j = i + 1 .. n - 1 tararken kalan[i] > 0 && kalan[j] > 0 && matris[i][j] == 0 ise iki düğümü simetrik bağlayıp ikisinin de kalan derecesini 1 azalt!',
      steps: [
        'int[][] matris = new int[n][n]; ve kalan[] kopyasını oluştur.',
        'Her (i, j) (j > i) çiftinde ikisinin de kalan derecesi > 0 ise matris[i][j] = 1; matris[j][i] = 1; yaz ve kalan[i]--, kalan[j]-- azalt.',
      ],
      sim: {
        engine: 'graph',
        defaultMode: 'bfs',
        defaultInput: 'exam-2022-s4',
        title: 'Görsel + Simetrik Matris: derece[] = {2, 2, 1, 1} Grafı (2 — 0 — 1 — 3)',
      },
      codeKey: 't11-exam-q6-kmatris',
      codeTitle: 'KMatrisUret2022.java — Derece Dizisinden Simetrik Komşuluk Matrisi',
      code: `public class KMatrisUret2022 {
    public static int[][] kmatris(int[] derece) {
        int n = derece.length;
        int[][] matris = new int[n][n];
        int[] kalan = new int[n];
        for (int i = 0; i < n; i++) {
            kalan[i] = derece[i];
        }

        // Her dugumu kalan derecesi kadar diger dugumlere simetrik bagla
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (kalan[i] > 0 && kalan[j] > 0 && matris[i][j] == 0) {
                    matris[i][j] = 1;
                    matris[j][i] = 1;
                    kalan[i] = kalan[i] - 1;
                    kalan[j] = kalan[j] - 1;
                }
            }
        }
        return matris;
    }
}`,
      consoleOutput: `derece={2,2,1,1} -> Kenarlar: (0-1), (0-2), (1-3) -> Simetrik 4x4 matris`,
      finalResult: 'derece[] = {2, 2, 1, 1} için (0-1), (0-2), (1-3) kenarlı simetrik 4×4 matris üretilir.',
      pitfall:
        'Sadece matris[i][j] = 1; yazıp matris[j][i] = 1; simetriğini unutmak veya kalan[j]’yi azaltmamak!',
    },
    {
      id: 't11-q7',
      year: '2022',
      examName: '2022 Final — Soru 5 (a: Yönlü Dijkstra & b: Yönsüz MST)',
      title: '12 Düğümlü (0..11) Grafta Yönlü Dijkstra (39) ve Yönsüz MST (30)',
      points: '10p (5p + 5p)',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2022_final/2022_final_sayfa_2.jpg'],
      questionText:
        'a) (5p) 12 düğümlü (0..11) yönlü ağırlıklı graf (0→4:1, 0→5:5, 1→4:1, 2→1:8, 3→2:1, 4→8:3, 9→4:5, 8→9:7, 9→5:2, 5→2:1, 5→6:5, 9→10:2, 10→6:5, 10→11:5, 11→6:4, 11→7:1, 6→3:14, 6→7:10, 7→3:1) için 0’dan Dijkstra en kısa yol ağacını ve toplam yol ağırlığını bulunuz.\nb) (5p) 12 düğümlü (0..11) yönsüz ağırlıklı graf (0-4:1, 0-5:5, 1-4:3, 1-2:8, 2-3:6, 2-5:3, 3-6:4, 3-7:1, 4-8:3, 4-9:3, 5-6:6, 5-9:7, 6-7:3, 6-10:4, 6-11:4, 7-11:2, 8-9:4, 9-10:2, 10-11:5) için MST ve toplam ağırlığını bulunuz.',
      whatIsAsked:
        'Orijinal 12 düğümlü 3×4 ızgara graflarında a) 0’dan yönlü Dijkstra en kısa yol ağacını, b) 11 kenarlı yönsüz MST’yi kesin ağırlıklarıyla bulmak.',
      strategy:
        'a şıkkında 11→7(1)→3(1) zinciri, 6→7(10) ve 6→3(14) pahalı kenarlarını gevşetir (7=19 < 20 ve 3=20 < 24)! b şıkkında ağırlığı 1, 2, 3 olan 9 kenarı hemen seç, sonra 6-10(4) ve 0-5(5) ile 11 kenarı tamamla!',
      steps: [
        'a) Dijkstra (0’dan): 0=0, 4=1(0), 8=4(4), 5=5(0), 2=6(5), 6=10(5), 9=11(8), 10=13(9), 1=14(2), 11=18(10), 7=19(11), 3=20(7). Seçilen 11 ağaç kenarı toplamı = 1+5+3+1+5+7+2+8+5+1+1 = 39.',
        'b) Kruskal/Prim MST (11 kenar): 0-4(1), 3-7(1), 9-10(2), 7-11(2), 1-4(3), 4-8(3), 4-9(3), 2-5(3), 6-7(3), 6-10(4), 0-5(5) → Toplam MST = 30.',
      ],
      traceTable: {
        headers: ['Soru Şıkkı', 'Seçilen 11 Kenar', 'Toplam Ağaç Ağırlığı'],
        rows: [
          ['a) 0’dan Yönlü Dijkstra', '0→4(1), 0→5(5), 4→8(3), 5→2(1), 5→6(5), 8→9(7), 9→10(2), 2→1(8), 10→11(5), 11→7(1), 7→3(1)', 'Ağaç = 39 (max dist[3]=20)'],
          ['b) Yönsüz MST', '0-4(1), 3-7(1), 9-10(2), 7-11(2), 1-4(3), 4-8(3), 4-9(3), 2-5(3), 6-7(3), 6-10(4), 0-5(5)', 'MST = 30'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'dijkstra',
          defaultInput: 'exam-2022-s5a',
          title: 'a) Şıkkı Simülasyonu — 2022 Final S5a: Yönlü Dijkstra (0 → 11 = 39)',
        },
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2022-s5b',
          title: 'b) Şıkkı Simülasyonu — 2022 Final S5b: Yönsüz Prim MST (Toplam = 30)',
        },
      ],
      finalResult: 'a) Dijkstra En Kısa Yol Ağacı Toplamı = 39 (dist[3]=20).  |  b) MST Toplam Ağırlığı = 30 (11 kenar).',
      pitfall:
        'a şıkkında 6 → 7 (10) ile dist[7] = 20 bulup durmak; oysa 10 → 11 (5) → 7 (1) yolu dist[7] = 19 ve devamında 7 → 3 (1) ile dist[3] = 20 yapar!',
    },
    {
      id: 't11-q8',
      year: '2023',
      examName: '2023 Final — Soru 2',
      title: '9 Düğümlü (A..I) 19 Kenarlı Grafta Kruskal ve Prim MST (Toplam = 49)',
      points: '10p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2023_final/2023_final_sayfa_3.jpg'],
      questionText:
        '9 düğümlü (A..I) ağırlıklı yönsüz graf için a) Kruskal algoritmasına göre, b) Prim algoritmasına göre Minimum Spanning Tree oluşturunuz.\n(Kenarlar: F-A:1, I-H:2, E-C:3, I-G:4, F-I:5, F-G:6, G-H:7, H-C:8, H-E:9, A-C:10, E-B:11, G-E:12, B-C:13, A-B:14, F-D:15, G-D:16, D-E:17, D-A:18, D-B:19)',
      whatIsAsked:
        'Ağırlıkları 1’den 19’a kadar tümü farklı olan 19 kenardan döngüsüz V - 1 = 8 kenarı seçerek tekil MST’yi ve toplam ağırlığını bulmak.',
      strategy:
        'Tüm kenar ağırlıkları birbirinden farklı olduğu için MST TEKİLDİR (hem Kruskal hem Prim birebir aynı 8 kenarı verir!). Kruskal’da 1’den 19’a kadar ilerle, döngü yapanları ele, 8. kenarda (F-D:15) DUR!',
      steps: [
        '1–5. Kenarlar: F-A(1), I-H(2), E-C(3), I-G(4), F-I(5) → 5 kenar kabul (küme1: {A,F,I,H,G}, küme2: {C,E}).',
        '6–7. Kenarlar RED: F-G(6) döngü (F-I-G), G-H(7) döngü (G-I-H) → İKİSİ DE RED!',
        '8. Kenar KABUL: H-C(8) iki büyük kümeyi birleştirir → 6. kenar ({A,F,I,H,G,C,E}).',
        '9–10. Kenarlar RED: H-E(9) ve A-C(10) aynı küme içinde → RED!',
        '11. Kenar KABUL: E-B(11) → B bağlandı (7. kenar). 12, 13, 14 hepsi RED!',
        '15. Kenar KABUL: F-D(15) → D bağlandı (8. kenar — BİTTİ!). Toplam = 1+2+3+4+5+8+11+15 = 49.',
      ],
      traceTable: {
        headers: ['Kenar (Ağırlık)', 'Kruskal Kararı', 'Seçilen Kenar Sayısı'],
        rows: [
          ['F-A(1), I-H(2), E-C(3), I-G(4), F-I(5)', 'Hepsi KABUL (+15)', '5 / 8'],
          ['F-G(6), G-H(7)', 'DÖNGÜ → RED', '5 / 8'],
          ['H-C(8)', 'KABUL (+8)', '6 / 8'],
          ['H-E(9), A-C(10)', 'DÖNGÜ → RED', '6 / 8'],
          ['E-B(11)', 'KABUL (+11)', '7 / 8'],
          ['G-E(12), B-C(13), A-B(14)', 'DÖNGÜ → RED', '7 / 8'],
          ['F-D(15)', 'KABUL (+15) → BİTTİ!', '8 / 8 (Toplam = 49)'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'kruskal',
          defaultInput: 'exam-2023-s2',
          title: 'Cevap 1 Simülasyonu — 2023 Final S2: Kruskal MST (Toplam = 49)',
        },
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2023-s2',
          title: 'Cevap 2 Simülasyonu — 2023 Final S2: Prim MST (Toplam = 49)',
        },
      ],
      finalResult:
        'MST Kenarları (8 adet): F-A(1), I-H(2), E-C(3), I-G(4), F-I(5), H-C(8), E-B(11), F-D(15) → Toplam Ağırlık = 49.',
      pitfall:
        'F-G(6) veya G-H(7) kenarlarını döngü kontrolü yapmadan seçmek (I-G, I-H, F-I onları zaten bağlamıştı!).',
    },
    {
      id: 't11-q9',
      year: '2023',
      examName: '2023 Final — Soru 5a, 5b, 5c',
      title: 'saykenar() Kodu, Yönlü Komşuluk Listesi ve C’den Alfabetik DFS',
      points: '20p (10p + 5p + 5p)',
      questionType: 'Kod Yazma & İzleme',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        'a) (10p) Yönsüz bir graf boolean[][] kmatris ile tutulmaktadır. Graftaki kenar sayısını döndüren public int saykenar() metodunu tamamlayınız.\nb) (5p) Verilen yönlü graf (B→A, B→C, A→E, B→E, E→F, C→F, C→G, D→G, D→H, G→H) için komşuluk listesi gösterimini veriniz.\nc) (5p) Bu yönlü grafta C düğümünden başlanırsa DFS ziyaret sırasını veriniz (alfabetik öncelikli).',
      whatIsAsked:
        'a) Üst üçgeni (j = i + 1..n-1) sayarak her yönsüz kenarı tam 1 kez saymak; b) 8 düğümün (A..H) çıkış komşularını listelemek; c) Yönlü okları izleyerek C’den DFS çıkarmak.',
      strategy:
        'a) Yönsüz matris simetrik olduğundan ya sadece üst üçgeni (j = i + 1) say, ya da tüm true’ları sayıp 2’ye böl! c) C’den sadece F ve G’ye ok çıkar; B → C oku ters yönde olduğu için B’ye ASLA gidilemez!',
      steps: [
        'a) saykenar(): i = 0..n-1, j = i + 1..n-1 için if (kmatris[i][j]) sayac++;.',
        'b) Komşuluk Listesi: A: [E], B: [A, C, E], C: [F, G], D: [G, H], E: [F], F: [], G: [H], H: [].',
        'c) C’den alfabetik DFS: C → ilk komşu F (çıkışı yok, geri dön C) → diğer komşu G → H (bitti!). Sonuç: C → F → G → H.',
      ],
      traceTable: {
        headers: ['Düğüm', 'Yönlü Komşuluk Listesi (b şıkkı)'],
        rows: [
          ['A', 'E'],
          ['B', 'A → C → E'],
          ['C', 'F → G'],
          ['D', 'G → H'],
          ['E', 'F'],
          ['F', '— (boş)'],
          ['G', 'H'],
          ['H', '— (boş)'],
        ],
      },
      sim: {
        engine: 'graph',
        defaultMode: 'dfs',
        defaultInput: 'exam-2023-s5c',
        title: 'Birebir Canlı Simülasyon: 2023 Final S5b/c (Yönlü Graf, C’den DFS = C → F → G → H)',
      },
      codeKey: 't11-exam-q9-saykenar',
      codeTitle: 'SayKenar2023.java — Yönsüz boolean Matriste Kenar Sayısı O(V²)',
      code: `public class SayKenar2023 {
    private boolean[][] kmatris;

    public SayKenar2023(boolean[][] kmatris) {
        this.kmatris = kmatris;
    }

    // Yonsuz graf simetrik oldugundan yalnizca ust ucgen sayilir - O(V^2)
    public int saykenar() {
        int n = kmatris.length;
        int sayac = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (kmatris[i][j]) {
                    sayac = sayac + 1;
                }
            }
        }
        return sayac;
    }
}`,
      consoleOutput: `a) saykenar() = 5 | c) C'den DFS: C -> F -> G -> H`,
      finalResult: 'a) Üst üçgen sayımı O(V²).  |  c) C’den DFS: C → F → G → H (A, B, D, E’ye yönlü yol yok!).',
      pitfall:
        'a) Tüm matrisi sayıp 2’ye bölmemek (2 kat fazla sonuç çıkar). c) Yönlü kenarı görmezden gelip C’den B’ye geri gitmek!',
    },
    {
      id: 't11-q10',
      year: '2023',
      examName: '2023 Final (Ek) — Soru 7',
      title: '6 Düğümlü (A..F) Çizgede C’den E’ye Dijkstra En Kısa Yol',
      points: '10p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2023_final/2023_final_sayfa_2.jpg'],
      questionText:
        'Verilen 6 düğümlü (A, B, C, D, E, F) ağırlıklı çizgede (A-B:2, A-C:1, C-D:1, C-F:2, B-F:5, D-F:5, B-E:2, D-E:7) C düğümünden E düğümüne gitmek için en kısa yol algoritmasını (Dijkstra) adımlarıyla veriniz.',
      whatIsAsked:
        'C kaynaklı Dijkstra dist[] ve prev[] tablosunu doldurup E’ye giden en kısa rotanın C → D → E (8) değil C → A → B → E (5) olduğunu göstermek.',
      strategy:
        'dist[C] = 0 başlat. İlk adımda A=1, D=1, F=2 olur. A seçilince B = 1 + 2 = 3, D seçilince E = 1 + 7 = 8 (geçici!), B seçilince E = 3 + 2 = 5 < 8 GEVŞER!',
      steps: [
        'Başlangıç: C=0, diğerleri ∞.',
        '1) C(0) kesinleşir → A=1(C), D=1(C), F=2(C).',
        '2) A(1) kesinleşir → B = 1 + 2 = 3(A).',
        '3) D(1) kesinleşir → E = 1 + 7 = 8(D) (F: 1+5=6 > 2, değişmez).',
        '4) F(2) kesinleşir → gevşeme yok (B: 2+5=7 > 3).',
        '5) B(3) kesinleşir → E = 3 + 2 = 5(B) < 8 GEVŞEDİ!',
        '6) E(5) kesinleşir → Rota: C → A → B → E (Mesafe = 5).',
      ],
      traceTable: {
        headers: ['Kesinleşen (u)', 'C', 'A', 'D', 'F', 'B', 'E'],
        rows: [
          ['C (0)', '[0]', '1(C)', '1(C)', '2(C)', '∞', '∞'],
          ['A (1)', '[0]', '[1]', '1(C)', '2(C)', '3(A)', '∞'],
          ['D (1)', '[0]', '[1]', '[1]', '2(C)', '3(A)', '8(D)'],
          ['F (2)', '[0]', '[1]', '[1]', '[2]', '3(A)', '8(D)'],
          ['B (3)', '[0]', '[1]', '[1]', '[2]', '[3]', '5(B) ← gevşedi!'],
          ['E (5)', '[0]', '[1]', '[1]', '[2]', '[3]', '[5]'],
        ],
      },
      sim: {
        engine: 'graph',
        defaultMode: 'dijkstra',
        defaultInput: 'exam-2023-ek-s7',
        title: 'Birebir Canlı Simülasyon: 2023 Ek S7 (C’den E’ye Dijkstra = 5)',
      },
      finalResult: 'En kısa yol: C → A → B → E, Toplam Mesafe = 1 + 2 + 2 = 5.',
      pitfall:
        'D kesinleştiğinde bulunan E = 8 değerini nihai sanıp B üzerinden 5’e gevşetmeyi unutmak!',
    },
    {
      id: 't11-q11',
      year: '2025',
      examName: '2025 Final — Soru 4',
      title: '7 Düğümlü (a..g) Grafta Prim MST, Kruskal MST ve a’dan Dijkstra',
      points: '15p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2025_final/2025_final_sayfa_4.jpg', '2025_final/2025_final_sayfa_2.jpg'],
      questionText:
        '7 düğümlü (a..g) yönsüz ağırlıklı grafa göre (a-b:4, a-c:7, a-d:3, c-f:2, d-f:6, d-g:4, b-g:2, b-e:6, e-g:7):\na) Minimum kapsama ağacını Prim ve Kruskal’a göre adım adım elde ediniz.\nb) "a" düğümünden diğer bütün düğümlere olan en kısa mesafeyi Dijkstra algoritmasına göre elde ediniz.',
      whatIsAsked:
        'V = 7 düğüm için V - 1 = 6 kenarlı MST (Toplam = 23) ve a kaynaklı tüm 7 düğüme Dijkstra en kısa mesafe tablosunu çıkarmak.',
      strategy:
        'Kruskal’da d-g(4) döngü (d-a-b-g-d) oluşturduğu için REDDEDİLİR! Dijkstra’da ise g önce d üzerinden 3+4=7 bulunur, sonra b üzerinden 4+2=6’ya gevşer!',
      steps: [
        'a) Kruskal (Artan): (b-g:2), (c-f:2), (a-d:3), (a-b:4), [d-g:4 DÖNGÜ→RED], (d-f:6), (b-e:6) → 6 kenar, Toplam = 23.',
        'a) Prim (a’dan): (a-d:3) → (a-b:4) → (b-g:2) → (d-f:6) → (c-f:2) → (b-e:6) → Toplam = 23.',
        'b) Dijkstra (a’dan): a=0, d=3(a), b=4(a), g=6(b) (7→6 gevşedi), c=7(a), f=9(d veya c), e=10(b).',
      ],
      traceTable: {
        headers: ['Algoritma', 'Seçilen Kenarlar / Mesafeler', 'Sonuç'],
        rows: [
          ['Kruskal MST', '(b-g:2), (c-f:2), (a-d:3), (a-b:4) [d-g:4 RED], (d-f:6), (b-e:6)', 'Toplam = 23'],
          ['Prim MST (a)', '(a-d:3) → (a-b:4) → (b-g:2) → (d-f:6) → (c-f:2) → (b-e:6)', 'Toplam = 23'],
          ['Dijkstra (a)', 'a:0, d:3, b:4, g:6(a→b→g), c:7, f:9(a→d→f), e:10(a→b→e)', 'Tüm 7 düğüm kesinleşti'],
        ],
      },
      sims: [
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2025',
          title: 'Cevap 1 Simülasyonu — 2025 Final S4: Prim MST (Toplam = 23)',
        },
        {
          engine: 'graph',
          defaultMode: 'kruskal',
          defaultInput: 'exam-2025',
          title: 'Cevap 2 Simülasyonu — 2025 Final S4: Kruskal MST (Toplam = 23)',
        },
        {
          engine: 'graph',
          defaultMode: 'dijkstra',
          defaultInput: 'exam-2025',
          title: 'Cevap 3 Simülasyonu — 2025 Final S4: a’dan Dijkstra En Kısa Yollar',
        },
      ],
      finalResult: 'MST = 23 (a-d, a-b, b-g, d-f, c-f, b-e). Dijkstra(a): a=0, d=3, b=4, g=6, c=7, f=9, e=10.',
      pitfall:
        'Kruskal’da d-g:4 kenarını seçmek (döngü yapar!) veya Dijkstra’da g’yi d üzerinden 7 bırakıp b üzerinden 6’ya gevşetmemek!',
    },
    {
      id: 't11-q12',
      year: '2026',
      examName: '2026 Final — Soru 2b',
      title: 'Komşuluk Matrisinde Grafın Yönsüz Olup Olmadığını Kontrol Etme (isUndirected)',
      points: '13p',
      questionType: 'Kod Yazma',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        'Komşuluk matrisi ile temsil edilen bir ağırlıksız çizgenin (grafın) yönsüz olup olmadığını kontrol eden boolean isUndirected(int[][] G) metodunu yazınız.',
      whatIsAsked:
        'Yönsüz çizge matrisi ana köşegene göre simetriktir (G[i][j] == G[j][i]). Sadece üst üçgeni (j = i + 1 .. n - 1) karşılaştırıp tek bir asimetri yakalayınca false döndürmek.',
      strategy:
        'Lab 11’deki yonsuzmu() metodunun birebir aynısıdır! for (i = 0..n-1) ve for (j = i + 1..n-1) ile if (G[i][j] != G[j][i]) return false;, döngü bitince return true;.',
      steps: [
        'int n = G.length; al.',
        'Üst üçgendeki her (i, j) çifti (j > i) için G[i][j] ile G[j][i]’yi karşılaştır.',
        'Farklıysa graf yönlüdür → anında return false;.',
        'Tüm çiftler eşitse simetriktir → return true;.',
      ],
      sim: {
        engine: 'graph',
        defaultMode: 'bfs',
        defaultInput: 'exam-2022-s4',
        title: 'Görsel + Komşuluk Matrisi: Simetrik Yönsüz Matris vs Asimetrik Yönlü Matris',
      },
      codeKey: 't11-exam-q12-is-undirected',
      codeTitle: 'YonsuzGrafKontrol2026.java — 2026 Final S2b Simetri Kontrolü O(V²)',
      code: `public class YonsuzGrafKontrol2026 {
    // 2026 Final S2b & Lab 11: Yonsuzluk (simetri) kontrolu - O(V^2)
    public static boolean isUndirected(int[][] G) {
        int n = G.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (G[i][j] != G[j][i]) {
                    return false;
                }
            }
        }
        return true;
    }
}`,
      consoleOutput: `Simetrik matris -> isUndirected: true | Tek yonlu kenar varsa -> false`,
      finalResult: 'O(V²) zamanda, O(1) ek bellekle çizgenin yönsüz olup olmadığı doğrulanır.',
      pitfall:
        'İlk eşit çiftte return true; yazmak! return true; yalnızca TÜM çiftler kontrol edildikten sonra döngünün dışında olmalıdır.',
    },
    {
      id: 't11-q13',
      year: '2026',
      examName: '2026 Final — Soru 4b',
      title: '2026 Final a..g Grafında Prim ve Kruskal MST Adımları (Toplam = 23)',
      points: '16p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        'Aşağıdaki grafa göre Minimum kapsama ağacını Prim ve Kruskal’a göre elde edip adım adım gösteriniz (a-b:4, a-c:7, a-d:3, c-f:2, d-f:6, d-g:4, b-g:2, b-e:6, e-g:7).',
      whatIsAsked:
        '2025 Final S4 ile birebir aynı olan 7 düğümlü a..g grafında hem Prim hem Kruskal ile 6 kenarlı MST’yi (Toplam = 23) adım adım göstermek.',
      strategy:
        'Kruskal’da 9 kenarı sırala: b-g(2), c-f(2), a-d(3), a-b(4), d-g(4), d-f(6), b-e(6), a-c(7), e-g(7). 5. sıradaki d-g(4) döngü yapar → RED! 6 kenar dolunca a-c(7) ve e-g(7) incelenmeden bitir.',
      steps: [
        'Kruskal: (b-g:2) [1/6] → (c-f:2) [2/6] → (a-d:3) [3/6] → (a-b:4) [4/6] → d-g(4) RED (döngü!) → (d-f:6) [5/6] → (b-e:6) [6/6 — BİTTİ!].',
        'Prim (a’dan): a-d(3) → a-b(4) → b-g(2) → d-f(6) → f-c(2) → b-e(6) → Toplam = 23.',
      ],
      sims: [
        {
          engine: 'graph',
          defaultMode: 'prim',
          defaultInput: 'exam-2025',
          title: 'Cevap 1 Simülasyonu — 2026 Final S4b: Prim MST (Toplam = 23)',
        },
        {
          engine: 'graph',
          defaultMode: 'kruskal',
          defaultInput: 'exam-2025',
          title: 'Cevap 2 Simülasyonu — 2026 Final S4b: Kruskal MST (Toplam = 23)',
        },
      ],
      finalResult: '6 kenar: (a-d:3), (a-b:4), (b-g:2), (d-f:6), (c-f:2), (b-e:6) → Toplam MST Ağırlığı = 23.',
      pitfall:
        'd-g:4 kenarını reddetmeyi unutup 7 kenarlı döngülü bir alt graf çizmek!',
    },
  ],
  predictedQuestions: [
    {
      id: 't11-p1',
      title: 'Tahmini 1: Dijkstra Neden Negatif Ağırlıklı Kenarlarda Hatalı Çalışabilir?',
      difficulty: 'Sınav Klasik',
      questionText: 'Dijkstra algoritmasının negatif ağırlıklı kenarlarda neden doğru sonucu garanti edemediğini açıklayınız ve küçük bir karşı-örnek veriniz.',
      solutionSummary: 'Dijkstra visited[u] = true yaptığı düğümün mesafesinin bir daha küçülmeyeceğini varsayar. Örnek: A→B(2), A→C(5), C→B(-10). Dijkstra önce B’yi 2 ile kesinleştirir; sonra C(5) üzerinden B’ye 5-10=-5 ile ulaşılsa da B zaten visited olduğu için güncellenmez!',
    },
    {
      id: 't11-p2',
      title: 'Tahmini 2: Prim MST ve Dijkstra Farkı',
      difficulty: 'Sınav Klasik',
      questionText: 'Aynı ağırlıklı grafta Prim MST ağacı ile Dijkstra en kısa yol ağacı her zaman aynı mıdır? Kanıtlayınız.',
      solutionSummary: 'Hayır! Örn: üçgende a-b:2, b-c:2, a-c:3. Prim MST: a-b(2) ve b-c(2) (toplam 4); Dijkstra(a): a-b(2) ve a-c(3) (c’ye kümülatif mesafe 3 < 4).',
    },
    {
      id: 't11-p3',
      title: 'Tahmini 3: DAG Üzerinde Topolojik Sıralama (Kahn Algoritması) ve Döngü Tespiti',
      difficulty: 'Orta',
      questionText: 'Yönlü çevrimsiz grafta (DAG) topolojik sıralama kuyrukla nasıl yapılır? Çizgede döngü olduğu nasıl anlaşılır?',
      solutionSummary: 'Giriş derecesi (inDegree) 0 olan düğümler kuyruğa atılır; çekilen düğümün komşularının inDegree değeri 1 azaltılır, 0 olanlar kuyruğa eklenir. Kuyruk boşaldığında çıkarılan toplam düğüm sayısı < V ise çizgede döngü vardır.',
    },
    {
      id: 't11-p4',
      title: 'Tahmini 4: V Düğümlü Bağlı Grafta Minimum ve Maksimum Kenar Sayısı',
      difficulty: 'Orta',
      questionText: 'V düğümlü basit yönsüz bağlı bir grafta en az ve en çok kaç kenar olabilir? Dereceler toplamı neye eşittir?',
      solutionSummary: 'En az V - 1 (ağaç), en çok V * (V - 1) / 2 (tam bağlı graf). Tüm düğümlerin dereceleri toplamı daima 2 * |E| (çift sayı) olur.',
    },
  ],
};
