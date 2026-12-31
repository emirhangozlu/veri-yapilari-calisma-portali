import { TopicData } from '../../types';

export const topic08: TopicData = {
  id: '08-avl-splay-btree',
  number: '08',
  shortTitle: 'AVL, Splay & B-Tree',
  title: '08. Dengeli Arama Ağaçları: AVL, Splay ve B-Ağaçları',
  examWeight: 'Orta-Yüksek (4 Çıkmış Soru)',
  ready: true,
  overview:
    'Konu 07’de gördüğümüz standart BST, sıralı veri (10, 20, 30, 40, 50) eklendiğinde tek yönlü bağlı listeye çöküp arama süresini O(n)’e bozar. Konu 08 bu çöküşü kalıcı olarak çözen üç farklı mühendislik yaklaşımını inceler: RAM’de katı denge garantisi veren AVL Ağaçları (|BF| ≤ 1), önbellek dostu kendi kendini ayarlayan Splay Ağaçları (Zig / Zig-Zig / Zig-Zag) ve veritabanı/disk bloklarına göre tasarlanan çok-yollu B-Ağaçları (B-Tree Split).',
  concepts: [
    {
      id: 't08-c1',
      focusLabel: 'AVL & 4 Rotasyon (LL/RR/LR/RL)',
      title: '1. Neden Dengeli Ağaç? AVL Denge Faktörü (BF) ve 4 Rotasyonun Mekaniği',
      summary:
        'Adelson-Velsky ve Landis (1962) tarafından icat edilen AVL ağacı, HER düğümde sol alt ağaç yüksekliği ile sağ alt ağaç yüksekliği farkının (BF = yukseklik(sol) - yukseklik(sag)) yalnızca -1, 0, +1 olmasına izin verir. Bu katı kural sayesinde n düğümlü bir AVL ağacının yüksekliği daima h ≤ 1.44 · log₂(n) sınırında kalır ve arama/ekleme/silme EN KÖTÜ DURUMDA bile O(log n) garantilidir.',
      analogy:
        'Gerçek Hayat Benzetmesi — "Hassas Terazi & Otomatik Dengeleme":\nStandart BST’ye sağdan sürekli ağırlık koyarsanız terazi tamamen sağa devrilir (O(n) zincir). AVL ağacı ise her eklemeden sonra terazinin iki kefesini kontrol eder (BF); fark 2’ye ulaştığı ANDA en alttaki ilk dengesiz düğümde tek veya çift bir döndürme (rotasyon) yaparak teraziyi O(1) hamlede tekrar yatay hale getirir!',
      glossary: [
        {
          term: 'Denge Faktörü (Balance Factor — BF)',
          def: 'BF(N) = yukseklik(N.sol) - yukseklik(N.sag). Geçerli değerler: {-1, 0, +1}. BF = +2 (sol ağır) veya BF = -2 (sağ ağır) olduğunda rotasyon tetiklenir.',
        },
        {
          term: 'İlk Dengesiz Düğüm Kuralı (Kritik Sınav Kuralı!)',
          def: 'Yeni eklenen yapraktan köke doğru yukarı çıkılırken |BF| == 2 olan İLK düğüm tespit edilir; rotasyon HER ZAMAN bu düğüm üzerinde uygulanır (daha yukarıdaki atalara bakılmaz!).',
        },
        {
          term: 'Fibonacci Minimum Düğüm Bağıntısı',
          def: 'Yüksekliği h olan bir AVL ağacındaki minimum düğüm sayısı N(h) = N(h-1) + N(h-2) + 1 (N(1)=1, N(2)=2, N(3)=4, N(4)=7, N(5)=12).',
        },
        {
          term: 'AVL Ekleme vs AVL Silme Farkı',
          def: 'Eklemede en fazla 1 (tek veya çift) rotasyon tüm ağacı dengeler; silmede ise yükseklik azalması köke kadar taşabileceği için en kötü O(log n) rotasyon gerekebilir.',
        },
      ],
      table: {
        headers: ['Dengesizlik Tipi', 'Tetikleyen İşaretler', 'Çözüm Rotasyonu', 'Örnek Ekleme Sırası'],
        rows: [
          ['LL (Sol–Sol)', 'Düğüm BF = +2, Sol çocuk BF ≥ 0', 'Tek Sağa Döndürme (Right)', '30, 20, 10 → Kök 20'],
          ['RR (Sağ–Sağ)', 'Düğüm BF = -2, Sağ çocuk BF ≤ 0', 'Tek Sola Döndürme (Left)', '10, 20, 30 → Kök 20'],
          ['LR (Sol–Sağ)', 'Düğüm BF = +2, Sol çocuk BF = -1', 'Önce Sol çocuğa Sola, sonra Düğüme Sağa', '30, 10, 20 → Kök 20'],
          ['RL (Sağ–Sol)', 'Düğüm BF = -2, Sağ çocuk BF = +1', 'Önce Sağ çocuğa Sağa, sonra Düğüme Sola', '10, 30, 20 → Kök 20'],
        ],
      },
      workedExample: {
        title: 'BMÜ-221 Lab 9 Örneği: 10, 20, 30, 40, 50, 25 Ekleme İzlemesi',
        scenario: 'Lab 9 föyündeki 6 sayının AVL’ye eklenirken hangi rotasyonları tetiklediğini adım adım izleyelim:',
        table: {
          headers: ['Adım', 'Eklenen', 'Dengesiz Düğüm & Tip', 'Sonuç Ağaç (Preorder)'],
          rows: [
            ['1–2', '10, 20', 'Dengeli', '10 → sağ:20'],
            ['3', '30', '10 üzerinde BF=-2 → RR (Sola)', 'Kök 20 (sol:10, sağ:30)'],
            ['4–5', '40, 50', '30 üzerinde BF=-2 → RR (Sola)', 'Kök 20 (sol:10, sağ:40 → 30, 50)'],
            ['6', '25', 'Kök 20 üzerinde BF=-2, sağ(40) BF=+1 → RL Çift!', 'Yeni Kök 30 | Preorder: 30, 20, 10, 25, 40, 50'],
          ],
        },
        conclusion: 'Aşağıdaki canlı simülatörde "Lab 9 (10..50, 25)" ve "2019 S7 (RL: 70)" butonlarıyla her düğümün canlı BF değerini izleyin!',
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '10, 20, 30, 40, 50, 25',
          title: 'Ana Senaryo (Lab 9) — 10, 20, 30, 40, 50, 25 (RR + RL Birlikte)',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '30, 20, 10',
          title: '1) LL Rotasyonu (Tek Sağa Döndürme): 30, 20, 10 → 20 Köke Çıkar',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '10, 20, 30',
          title: '2) RR Rotasyonu (Tek Sola Döndürme): 10, 20, 30 → 20 Köke Çıkar',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '30, 10, 20',
          title: '3) LR Çift Rotasyonu (Sola + Sağa): 30, 10, 20 → 20 Köke Çıkar',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '10, 30, 20',
          title: '4) RL Çift Rotasyonu (Sağa + Sola): 10, 30, 20 → 20 Köke Çıkar',
        },
      ],
      codeKey: 't08-avl-rotations',
      codeTitle: 'AvlAgaciLab9.java — Lab 8/9 Tam AVL Ekleme + x’ten Büyükleri Sayma Görevi',
      code: `public class AvlAgaciLab9 {
    static class Dugum {
        int anahtar;
        int yukseklik;
        Dugum sol;
        Dugum sag;

        Dugum(int d) {
            this.anahtar = d;
            this.yukseklik = 1;
        }
    }

    Dugum kok;

    int height(Dugum n) {
        if (n == null) {
            return 0;
        }
        return n.yukseklik;
    }

    int max(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    int getBalance(Dugum n) {
        if (n == null) {
            return 0;
        }
        return height(n.sol) - height(n.sag);
    }

    // LL durumu icin Saga Tek Rotasyon - O(1)
    Dugum sagaDondur(Dugum y) {
        Dugum x = y.sol;
        Dugum T2 = x.sag;

        x.sag = y;
        y.sol = T2;

        // Once asagi inen y'nin, sonra yukari cikan x'in yuksekligi guncellenir!
        y.yukseklik = max(height(y.sol), height(y.sag)) + 1;
        x.yukseklik = max(height(x.sol), height(x.sag)) + 1;
        return x;
    }

    // RR durumu icin Sola Tek Rotasyon - O(1)
    Dugum solaDondur(Dugum x) {
        Dugum y = x.sag;
        Dugum T2 = y.sol;

        y.sol = x;
        x.sag = T2;

        x.yukseklik = max(height(x.sol), height(x.sag)) + 1;
        y.yukseklik = max(height(y.sol), height(y.sag)) + 1;
        return y;
    }

    Dugum ekle(Dugum node, int key) {
        if (node == null) {
            return new Dugum(key);
        }
        if (key < node.anahtar) {
            node.sol = ekle(node.sol, key);
        } else if (key > node.anahtar) {
            node.sag = ekle(node.sag, key);
        } else {
            return node;
        }

        node.yukseklik = 1 + max(height(node.sol), height(node.sag));
        int bf = getBalance(node);

        // 1) LL Durumu
        if (bf > 1 && key < node.sol.anahtar) {
            return sagaDondur(node);
        }
        // 2) RR Durumu
        if (bf < -1 && key > node.sag.anahtar) {
            return solaDondur(node);
        }
        // 3) LR Durumu
        if (bf > 1 && key > node.sol.anahtar) {
            node.sol = solaDondur(node.sol);
            return sagaDondur(node);
        }
        // 4) RL Durumu
        if (bf < -1 && key < node.sag.anahtar) {
            node.sag = sagaDondur(node.sag);
            return solaDondur(node);
        }
        return node;
    }

    // Lab 9 Gorevi: AVL agacinda x'ten buyuk eleman sayisini bulma
    int buyukleriSay(Dugum n, int x) {
        if (n == null) {
            return 0;
        }
        if (n.anahtar > x) {
            return 1 + buyukleriSay(n.sol, x) + buyukleriSay(n.sag, x);
        }
        // n.anahtar <= x ise sol alt agactakilerin tamami <= x'tir, sadece saga bak!
        return buyukleriSay(n.sag, x);
    }

    public static void main(String[] args) {
        AvlAgaciLab9 tree = new AvlAgaciLab9();
        int[] keys = {10, 20, 30, 40, 50, 25};
        for (int i = 0; i < keys.length; i++) {
            tree.kok = tree.ekle(tree.kok, keys[i]);
        }
        System.out.println("Yeni Kok: " + tree.kok.anahtar);
        System.out.println("20'den buyuk eleman sayisi: " + tree.buyukleriSay(tree.kok, 20));
    }
}`,
      consoleOutput: `Yeni Kok: 30
20'den buyuk eleman sayisi: 4`,
      examFocus: {
        patterns: [
          '2019–2020 S7 (60, 20, 100, 80, 120 + 70 → 60’ta RL) ve 2023 Vize-B S1 (25 → kök 19’da RL).',
          '2021 & 2025 Vize S2c: Aynı AVL ağacına rotasyonsuz, tek rotasyonlu ve çift rotasyonlu ekleme örnekleri üretme.',
        ],
        pitfalls: [
          'Rotasyonda yükseklik güncellerken önce yeni kökü (x), sonra aşağı inen eski kökü (y) güncellemek! Yanlış yükseklik hesaplanır — daima önce aşağı inen düğüm güncellenir.',
          'Alt düğüm dengedeyken (|BF| ≤ 1) orada rotasyon yapmaya çalışmak; dengesizlik çoğu zaman 1 veya 2 seviye yukarıdaki kökte patlar.',
        ],
      },
    },
    {
      id: 't08-c2',
      focusLabel: 'Splay (Zig/Zig-Zig/Zig-Zag)',
      title: '2. Splay Ağaçları: Önbellek Dostu Kendini Ayarlayan Ağaç (Zig, Zig-Zig, Zig-Zag)',
      summary:
        'Splay ağacı (Sleator & Tarjan, 1985), düğümlerinde hiç yükseklik veya denge faktörü (BF) saklamayan bir ikili arama ağacıdır. Temel fikri basittir: her arama, ekleme veya silme işleminde erişilen düğüm splay() rotasyonlarıyla doğrudan KÖKE taşınır! Tekil bir işlem en kötü O(n) sürebilir ancak ardışık m işlemin ortalama (amortize) maliyeti kesin olarak O(log n)’dir.',
      analogy:
        'Gerçek Hayat Benzetmesi — "80/20 Kuralı & Çalışma Masası":\nBir kütüphanede 10.000 kitabınız var ama işinizin %80’inde sürekli aynı 20 kitabı kullanıyorsunuz. Splay ağacı, her açtığınız kitabı rafa geri koymak yerine doğrudan masanızın en üstüne (köke) koyar! Bir sonraki erişiminiz O(1) sürede gerçekleşir — bu yüzden bellek içi (in-memory) önbelleklerde ve çöp toplayıcılarda harikadır.',
      howItWorks: [
        'Zig (Tek Adım): Erişilen x düğümü doğrudan kökün çocuğudur → tek Sağa veya Sola rotasyonla x kök olur.',
        'Zig-Zig (Aynı Yön — Sol-Sol veya Sağ-Sağ): Hem x hem ebeveyni p aynı yöndedir. KRİTİK FARK: Önce BÜYÜKBABA (g), sonra EBEVEYN (p) döndürülür! (Önce p döndürülseydi ağaç dengelenmezdi.)',
        'Zig-Zag (Zıt Yön — Sol-Sağ veya Sağ-Sol): x ve p zıt yöndedir → AVL’deki LR/RL çift rotasyonu gibi önce p, sonra g döndürülür.',
      ],
      sim: {
        engine: 'tree',
        defaultMode: 'splay',
        defaultInput: '10, 20, 30, 40, 25',
      },
      codeKey: 't08-splay-core',
      codeTitle: 'SplayAgaci.java — Zig, Zig-Zig ve Zig-Zag ile Köke Taşıma (Splaying)',
      code: `public class SplayAgaci {
    static class Node {
        int veri;
        Node sol;
        Node sag;

        Node(int veri) {
            this.veri = veri;
        }
    }

    private static Node sagaDondur(Node y) {
        Node x = y.sol;
        y.sol = x.sag;
        x.sag = y;
        return x;
    }

    private static Node solaDondur(Node x) {
        Node y = x.sag;
        x.sag = y.sol;
        y.sol = x;
        return y;
    }

    // Aranan anahtari (veya ona en yakin son dugumu) koke tasir
    public static Node splay(Node kok, int anahtar) {
        if (kok == null || kok.veri == anahtar) {
            return kok;
        }

        if (anahtar < kok.veri) {
            if (kok.sol == null) {
                return kok;
            }
            // Zig-Zig (Sol-Sol): Once buyukbaba (kok), sonra ebeveyn saga doner
            if (anahtar < kok.sol.veri) {
                kok.sol.sol = splay(kok.sol.sol, anahtar);
                kok = sagaDondur(kok);
            } else if (anahtar > kok.sol.veri) {
                // Zig-Zag (Sol-Sag): Once ebeveyn sola, sonra kok saga doner
                kok.sol.sag = splay(kok.sol.sag, anahtar);
                if (kok.sol.sag != null) {
                    kok.sol = solaDondur(kok.sol);
                }
            }
            if (kok.sol == null) {
                return kok;
            }
            return sagaDondur(kok);
        } else {
            if (kok.sag == null) {
                return kok;
            }
            // Zig-Zag (Sag-Sol)
            if (anahtar < kok.sag.veri) {
                kok.sag.sol = splay(kok.sag.sol, anahtar);
                if (kok.sag.sol != null) {
                    kok.sag = sagaDondur(kok.sag);
                }
            } else if (anahtar > kok.sag.veri) {
                // Zig-Zig (Sag-Sag)
                kok.sag.sag = splay(kok.sag.sag, anahtar);
                kok = solaDondur(kok);
            }
            if (kok.sag == null) {
                return kok;
            }
            return solaDondur(kok);
        }
    }
}`,
      consoleOutput: `splay(kok, 25) -> 25 en uste (kok) tasinir; sonraki aramasi O(1)!`,
    },
    {
      id: 't08-c3',
      focusLabel: 'B-Tree (Split)',
      title: '3. B-Ağaçları (B-Trees): Veritabanları Neden AVL Yerine B-Tree Kullanır?',
      summary:
        'AVL ve Splay ikili ağaçlardır (her düğüm en fazla 2 çocuk). 1 milyar kaydı bir AVL ağacında tutarsanız yükseklik ~30 olur — her düğüm diskte ayrı bir bloktaysa tek bir SQL sorgusu için 30 yavaş disk okuması (Disk I/O) gerekir! B-Ağacı (Balanced Multi-Way Search Tree) ise her düğümde yüzlerce anahtar ve çocuk tutarak (4KB/8KB disk sayfasına tam hizalanarak) yüksekliği 3–4 seviyeye indirir!',
      glossary: [
        {
          term: 'Derece (Order = m) Kapasite Kuralları',
          def: 'Derecesi m olan bir B-Ağacında her düğüm en fazla m çocuk ve m - 1 anahtar tutabilir. Kök hariç her düğümde en az ceil(m / 2) çocuk ve ceil(m / 2) - 1 anahtar bulunmalıdır.',
        },
        {
          term: 'Aynı Derinlik Değişmezi',
          def: 'B-Ağacında TÜM yaprak düğümler kesinlikle aynı seviyededir. Ağaç yalnızca kök bölündüğünde yukarı doğru büyür!',
        },
        {
          term: 'Düğüm Bölme (Split — GeeksforGeeks)',
          def: 'Bir düğümdeki anahtar sayısı m değerine ulaşıp taştığında düğüm ikiye bölünür ve ortanca anahtar (median) bir üstteki ebeveyne terfi ettirilir.',
        },
      ],
      workedExample: {
        title: 'Derece m = 3 (2–3 B-Ağacı) İçin 10, 20, 30, 40, 50, 25 Ekleme & Split',
        scenario: 'Derece 3’te her düğüm en fazla m - 1 = 2 anahtar tutar; 3. anahtar geldiğinde Split olur:',
        table: {
          headers: ['Eklenen', 'Olay', 'Ağaç Durumu'],
          rows: [
            ['10, 20', 'Normal sıralı ekleme', 'Kök: [10 | 20]'],
            ['30', 'Taşma [10,20,30] → SPLIT! 20 yukarı çıkar', 'Kök: [20] → Sol:[10], Sağ:[30]'],
            ['40', 'Sağ yaprağa eklenir', 'Kök: [20] → Sol:[10], Sağ:[30 | 40]'],
            ['50', 'Sağ yaprak taştı [30,40,50] → SPLIT! 40 yukarı', 'Kök: [20 | 40] → [10], [30], [50]'],
            ['25', '20 < 25 < 40 → Orta yaprağa eklenir', 'Kök: [20 | 40] → [10], [25 | 30], [50]'],
          ],
        },
        conclusion: 'Aşağıdaki B-Tree simülatöründe 2-3 ağacının her bölünme (Split) anını adım adım izleyin!',
      },
      sim: {
        engine: 'tree',
        defaultMode: 'btree',
        defaultInput: '10, 20, 30, 40, 50, 25',
      },
      codeKey: 't08-btree-split',
      codeTitle: 'BTreeDugumVeArama.java — Derece m İçin Düğüm Yapısı, Arama ve Split Yardımcıları',
      code: `public class BTreeDugumVeArama {
    static class BNode {
        int[] anahtarlar;
        BNode[] cocuklar;
        int n;            // Mevcut anahtar sayisi
        boolean yaprakMi;

        BNode(int dereceM, boolean yaprakMi) {
            this.anahtarlar = new int[dereceM];      // Split oncesi gecici tasima icin m
            this.cocuklar = new BNode[dereceM + 1];
            this.n = 0;
            this.yaprakMi = yaprakMi;
        }
    }

    // B-Agacinda arama - O(log_m(n)) disk erisimi
    public static boolean ara(BNode dugum, int hedef) {
        if (dugum == null) {
            return false;
        }
        int i = 0;
        while (i < dugum.n && hedef > dugum.anahtarlar[i]) {
            i = i + 1;
        }
        if (i < dugum.n && dugum.anahtarlar[i] == hedef) {
            return true;
        }
        if (dugum.yaprakMi) {
            return false;
        }
        return ara(dugum.cocuklar[i], hedef);
    }

    // Inorder (kucukten buyuge) B-Agaci gezinmesi
    public static void siraliYazdir(BNode dugum) {
        if (dugum == null) {
            return;
        }
        for (int i = 0; i < dugum.n; i++) {
            if (!dugum.yaprakMi) {
                siraliYazdir(dugum.cocuklar[i]);
            }
            System.out.print(dugum.anahtarlar[i] + " ");
        }
        if (!dugum.yaprakMi) {
            siraliYazdir(dugum.cocuklar[dugum.n]);
        }
    }
}`,
      consoleOutput: `Derece 3 B-Agaci: Kök [20 | 40] -> Yapraklar [10], [25 | 30], [50] (Ayni derinlikte!)`,
    },
    {
      id: 't08-c4',
      focusLabel: 'BST vs AVL vs Splay vs B-Tree',
      title: '4. Büyük Karşılaştırma: BST vs AVL vs Splay vs B-Tree (Ne Zaman Hangisi?)',
      summary:
        'Sınavlarda ve sistem tasarımı mülakatlarında "Bu 4 ağaç arasındaki fark nedir, hangisini nerede kullanırsınız?" sorusu sıkça gelir. Aşağıdaki özet tablo tüm karar kriterlerini tek bakışta verir.',
      table: {
        headers: ['Özellik', 'Standart BST', 'AVL Ağacı', 'Splay Ağacı', 'B-Tree / B+ Tree'],
        rows: [
          ['Çalışma Ortamı', 'RAM (Eğitim/Basit)', 'RAM (Arama yoğun)', 'RAM (Önbellek / 80-20)', 'Disk / SSD (Veritabanı, Dosya Sist.)'],
          ['En Kötü Arama', 'O(n) (Yatık ağaç)', 'O(log n) (Katı garanti)', 'O(n) (Amortize O(log n))', 'O(log_m n) (3–4 disk erişimi!)'],
          ['Ek Bellek (Düğüm)', 'Yok', 'Yükseklik / BF', 'Yok (Sadece sol/sağ)', 'm-1 anahtar + m çocuk dizisi'],
          ['Okuma (Arama) Ağacı Değiştirir mi?', 'Hayır', 'Hayır', 'EVET! (Splay ile köke taşır)', 'Hayır'],
          ['Denge Mekanizması', 'Yok', 'LL / RR / LR / RL', 'Zig / Zig-Zig / Zig-Zag', 'Split (Bölme) & Merge'],
        ],
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'bst',
          defaultInput: '10, 20, 30, 40, 50, 60',
          title: 'Canlı Karşılaştırma 1 — Sıralı Eklemede Standart BST (Sağa Yatık Zincir, O(n))',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '10, 20, 30, 40, 50, 60',
          title: 'Canlı Karşılaştırma 2 — Aynı Sıralı Veride AVL Ağacı (Otomatik Dengeli, O(log n))',
        },
      ],
      codeKey: 't08-karar-ozeti',
      codeTitle: 'DengeliAgacKararOzeti.java — AVL Minimum Düğüm (Fibonacci) Hesaplayıcı',
      code: `public class DengeliAgacKararOzeti {
    // Yuksekligi h (dugum sayisi cinsinden) olan AVL agacindaki minimum dugum sayisi
    // N(1) = 1, N(2) = 2, N(h) = N(h-1) + N(h-2) + 1
    public static int avlMinDugum(int h) {
        if (h <= 0) {
            return 0;
        }
        if (h == 1) {
            return 1;
        }
        if (h == 2) {
            return 2;
        }
        int a = 1;
        int b = 2;
        for (int i = 3; i <= h; i++) {
            int c = a + b + 1;
            a = b;
            b = c;
        }
        return b;
    }

    public static void main(String[] args) {
        for (int h = 1; h <= 6; h++) {
            System.out.println("Yukseklik h=" + h + " icin AVL min dugum: " + avlMinDugum(h));
        }
    }
}`,
      consoleOutput: `Yukseklik h=1 icin AVL min dugum: 1
Yukseklik h=2 icin AVL min dugum: 2
Yukseklik h=3 icin AVL min dugum: 4
Yukseklik h=4 icin AVL min dugum: 7
Yukseklik h=5 icin AVL min dugum: 12
Yukseklik h=6 icin AVL min dugum: 20`,
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — AVL Rotations, Splay Tree (Zig/Zig-Zig/Zig-Zag) & B-Tree Split',
      url: 'https://www.geeksforgeeks.org/',
      note: '4 AVL rotasyonu, Splay adımları ve B-Tree bölünme algoritması.',
    },
    {
      label: 'Medium — Why B-Trees Dominate Databases vs AVL & Splay Trees',
      url: 'https://medium.com/',
      note: 'Disk I/O sayfa hizalaması, Splay okuma mutasyonu ve RAM vs Disk seçimi.',
    },
    {
      label: 'OpenDSA — AVL Trees & B-Trees',
      url: 'https://opendsa-server.cs.vt.edu/',
      note: 'AVL denge ispatları ve B-Tree kapasite kuralları.',
    },
  ],
  examQuestions: [
    {
      id: 't08-q1',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 7',
      title: '60 Köklü AVL Ağacına 70 Ekleme (RL Çift Rotasyonu)',
      points: 'Klasik',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'Kökü 60, sol çocuğu 20, sağ çocuğu 100 (100’ün solu 80, sağı 120) olan AVL ağacına 70 eklendikten sonra gerekli döndürmeleri yapınız.',
      whatIsAsked:
        '70 eklendikten sonra her düğümün Denge Faktörünü (BF = solYükseklik − sağYükseklik) aşağıdan yukarı hesaplamak, ilk bozulan düğümü (60, BF = -2) bulmak ve RL çift rotasyonuyla ağacı dengelemek.',
      strategy:
        'Eklemeden sonra yeni yapraktan (70) köke doğru çık: 80 (BF=+1), 100 (BF=+1) dengeli; 60 (BF = 1 - 3 = -2) DENGESİZ! 70 düğümü 60’ın SAĞ çocuğunun (100) SOL alt ağacına (80) eklendiği için yön RL (Sağ-Sol)’dir: Önce 100’e Sağa, sonra 60’a Sola rotasyon!',
      steps: [
        '1. Standart BST ekleme: 70 > 60 (sağ), 70 < 100 (sol), 70 < 80 (sol) → 70, 80’in sol çocuğu olur.',
        '2. BF güncelleme: 80 (BF = +1), 100 (BF = 2 - 1 = +1), 60 (BF = 1 - 3 = -2 → İLK BOZULAN!).',
        '3. RL 1. Adım (100 üzerinde Sağa Döndür): 80 yukarı çıkar, 100 onun sağ çocuğu olur (80.sol = 70, 80.sag = 100 → sağ:120).',
        '4. RL 2. Adım (60 üzerinde Sola Döndür): 80 YENİ KÖK olur; 60 sol çocuk olur ve 80’in eski sol çocuğu 70, 60’ın SAĞ çocuğu olarak taşınır!',
      ],
      traceTable: {
        headers: ['Aşama', 'Düğüm BF Değerleri', 'Ağaç Yapısı'],
        rows: [
          ['70 Eklendi', '80: +1, 100: +1, 60: -2 (BOZULDU)', '60 → (20, 100 → (80 → sol:70, 120))'],
          ['1. Adım (100 Sağa)', '80 yükselir, 100 sağa iner', '60 → (20, 80 → (70, 100 → sağ:120))'],
          ['2. Adım (60 Sola)', 'Tüm |BF| ≤ 1 (DENGELİ!)', 'Kök 80 | Sol: 60 (20, 70) | Sağ: 100 (sağ: 120)'],
        ],
      },
      sim: {
        engine: 'tree',
        defaultMode: 'avl',
        defaultInput: '60, 20, 100, 80, 120, 70',
        title: 'Canlı Simülasyon: 2019–2020 S7 (60, 20, 100, 80, 120 + 70 → RL Çift Rotasyon)',
      },
      codeKey: 't08-exam-q1-rl-rotasyon',
      codeTitle: 'AVLRlRotasyon2019.java — Sağa-Sola (RL) Çift Rotasyon Kodu',
      code: `public class AVLRlRotasyon2019 {
    // RL Cift Rotasyonu: once sag cocuga SAGA, sonra koke SOLA dondur
    public static AVLAgaci.Node rlDondur(AVLAgaci.Node kok) {
        kok.sag = AVLAgaci.sagaDondur(kok.sag); // 1. Adim: 100 uzerinde saga
        return AVLAgaci.solaDondur(kok);        // 2. Adim: 60 uzerinde sola -> yeni kok 80
    }
}`,
      consoleOutput: `70 eklendi -> 60'ta BF=-2 (RL) -> Yeni Kok: 80 (Sol: 60[20,70], Sag: 100[120])`,
      finalResult: 'Yeni Kök: 80. Sol alt ağaç: 60 (sol: 20, sağ: 70). Sağ alt ağaç: 100 (sağ: 120). Tüm |BF| ≤ 1.',
      pitfall:
        '100 üzerinde rotasyon yapmaya çalışmak (100’ün BF değeri +1’dir, dengelidir!) veya 2. adımda 80’in eski sol çocuğu olan 70’i 60’ın sağına aktarmayı unutmak!',
    },
    {
      id: 't08-q2',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 2a & 2b',
      title: 'Verilen AVL Ağacını Oluşturan Tüm Ekleme Dizileri (Rotasyonlu & Rotasyonsuz)',
      points: '7p (5p + 2p)',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2025_vize/2025_vize_sayfa_2.jpg', '2021_vize/2021_vize_sayfa_2.jpg'],
      questionText:
        'a) (5p) Kökü 2, solu 1, sağı 4 (4’ün solu 3) olan AVL ağacını veren TÜM olası ekleme dizilerini yazınız.\nb) (2p) Boş bir AVL ağacına (a)’daki ekleme sıralarından hangileri herhangi bir döndürme olmaksızın doğrudan bu ağacı oluşturur?',
      whatIsAsked:
        '{1, 2, 3, 4} sayılarının 24 permütasyonundan hangilerinin AVL eklemesi sonunda tam olarak 2 → (1, 4 → sol:3) ağacını verdiğini ve bunlardan hangilerinin hiç rotasyon yapmadığını belirlemek.',
      strategy:
        'b) Rotasyonsuz oluşum kuralı: Her ebeveyn çocuklarından ÖNCE gelmelidir (2 ilk sırada olmalı ve 4, 3’ten önce gelmeli) → tam 3 dizi ([2,1,4,3], [2,4,1,3], [2,4,3,1]).\na) Rotasyonlu oluşum: İlk 3 elemanda {1, 2, 4} veya {1, 2, 3} rotasyonla kökü 2 yapabilir! Örneğin [1, 2, 4, 3] (RR ile kök 2 olur, sonra 3 eklenir) veya [4, 2, 1, 3] (LL ile kök 2 olur, sonra 3 eklenir)!',
      steps: [
        'Rotasyonsuz 3 dizi (kök 2 başta, 4 daima 3’ten önce): [2, 1, 4, 3], [2, 4, 1, 3], [2, 4, 3, 1].',
        'İlk 3 elemanda RR / LL / RL / LR rotasyonuyla 2 → (1, 4) oluşturup sonra 3 ekleyenler: [1, 2, 4, 3] (RR), [1, 4, 2, 3] (RL), [4, 2, 1, 3] (LL), [4, 1, 2, 3] (LR).',
        'Dikkat: [1, 2, 3, 4] ise 2 → (1, 3 → sağ:4) verir (farklı ağaçtır, dahil edilmez!).',
        'Sonuç: Toplam 7 geçerli ekleme dizisi bu AVL ağacını üretir; bunlardan 3 tanesi hiç rotasyon gerektirmez.',
      ],
      traceTable: {
        headers: ['Grup', 'Ekleme Dizileri', 'Rotasyon Durumu'],
        rows: [
          ['Rotasyonsuz (b şıkkı)', '[2, 1, 4, 3],  [2, 4, 1, 3],  [2, 4, 3, 1]', '0 Rotasyon (Doğrudan oluşur)'],
          ['İlk 3’te Rotasyon + 3 Ekle', '[1, 2, 4, 3] (RR),  [1, 4, 2, 3] (RL),  [4, 2, 1, 3] (LL),  [4, 1, 2, 3] (LR)', '1 veya 2 Rotasyon ile aynı ağaç'],
        ],
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '2, 1, 4, 3',
          title: 'b) Şıkkı Simülasyonu — Rotasyonsuz Ekleme Sırası (2, 1, 4, 3)',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '1, 2, 4, 3',
          title: 'a) Şıkkı Simülasyonu — RR Rotasyonlu Ekleme Sırası (1, 2, 4, 3)',
        },
      ],
      finalResult:
        'a) 7 dizi: [2,1,4,3], [2,4,1,3], [2,4,3,1], [1,2,4,3], [1,4,2,3], [4,2,1,3], [4,1,2,3].\nb) Rotasyonsuz 3 dizi: [2,1,4,3], [2,4,1,3], [2,4,3,1].',
      pitfall:
        'a şıkkında sadece rotasyonsuz 3 diziyi yazıp rotasyonla aynı ağacı üreten [1,2,4,3], [4,2,1,3] gibi 4 diziyi unutmak!',
    },
    {
      id: 't08-q3',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 2c',
      title: 'AVL Ağacında 0 Rotasyon, Tek Rotasyon ve Çift Rotasyon Örnekleri',
      points: '6p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2025_vize/2025_vize_sayfa_2.jpg', '2021_vize/2021_vize_sayfa_2.jpg'],
      questionText:
        'Kökü 6, solu 2, sağı 10 (10’un sağı 14) olan AVL ağacını göz önüne alarak her bir durum için örnek bir eleman ekleyip dengeli hale getiriniz:\n1) Rotasyon gerektirmeyen bir ekleme\n2) Tek rotasyon gerektiren bir ekleme\n3) Çift rotasyon gerektiren bir ekleme',
      whatIsAsked:
        'Aynı başlangıç AVL ağacına (6 → (2, 10 → sağ:14)) üç ayrı test anahtarı seçerek 0 rotasyon, 1 tek rotasyon (RR) ve 1 çift rotasyon (RL) senaryolarını çizmek.',
      strategy:
        '10’un BF değeri şu an -1 (sağında 14 var). 14’ün SAĞINA eklersen (16) → RR (Tek Sola Rotasyon); 14’ün SOLUNA eklersen (12) → RL (Çift Rotasyon); 2’nin altına (1 veya 4) ya da 10’un soluna (8) eklersen → 0 Rotasyon!',
      steps: [
        '1) Rotasyonsuz: 8 (veya 1, 4) eklenir → 10’un sol çocuğu olur, BF(10) = 0, BF(6) = -1 → Tüm |BF| ≤ 1.',
        '2) Tek Rotasyon (RR): 16 (> 14) eklenir → 14’ün sağına oturur. 10’da BF = -2 (Sağ-Sağ = RR) → 10 sola döndürülür, 14 yükselir (14 → sol:10, sağ:16).',
        '3) Çift Rotasyon (RL): 12 (10 < 12 < 14) eklenir → 14’ün soluna oturur. 10’da BF = -2 (Sağ-Sol = RL) → 14 sağa, 10 sola döndürülür, 12 yükselir (12 → sol:10, sağ:14).',
      ],
      traceTable: {
        headers: ['Senaryo', 'Örnek Değer', 'Bozulan Düğüm & Tip', 'Dengeli Alt Ağaç (6’nın Sağı)'],
        rows: [
          ['1) Rotasyonsuz', '8 (veya 1, 4)', 'Yok (Tüm |BF| ≤ 1)', '10 → (sol: 8, sağ: 14)'],
          ['2) Tek Rotasyon', '16 (herhangi x > 14)', '10 (BF = -2, RR)', '14 → (sol: 10, sağ: 16)'],
          ['3) Çift Rotasyon', '12 (herhangi 10 < x < 14)', '10 (BF = -2, RL)', '12 → (sol: 10, sağ: 14)'],
        ],
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '6, 2, 10, 14, 8',
          title: '1. Durum Simülasyonu — Rotasyon Gerektirmeyen Ekleme (+8)',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '6, 2, 10, 14, 16',
          title: '2. Durum Simülasyonu — Tek Rotasyon (RR) Gerektiren Ekleme (+16)',
        },
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '6, 2, 10, 14, 12',
          title: '3. Durum Simülasyonu — Çift Rotasyon (RL) Gerektiren Ekleme (+12)',
        },
      ],
      codeKey: 't08-exam-q3-rotasyon-secici',
      codeTitle: 'AVLRotasyonKarari2025.java — BF’ye Göre 4 Rotasyon Tipini Seçme',
      code: `public class AVLRotasyonKarari2025 {
    // AVL ekleme sonrasi 4 durumun tam karar agaci
    public static AVLAgaci.Node dengele(AVLAgaci.Node kok, int yeniDeger) {
        int bf = AVLAgaci.dengeFaktoru(kok);

        // 1) LL (Tek Saga Rotasyon)
        if (bf > 1 && yeniDeger < kok.sol.veri) {
            return AVLAgaci.sagaDondur(kok);
        }
        // 2) RR (Tek Sola Rotasyon) -> Ornek: 16 eklendiginde
        if (bf < -1 && yeniDeger > kok.sag.veri) {
            return AVLAgaci.solaDondur(kok);
        }
        // 3) LR (Cift Rotasyon: once sol sola, sonra kok saga)
        if (bf > 1 && yeniDeger > kok.sol.veri) {
            kok.sol = AVLAgaci.solaDondur(kok.sol);
            return AVLAgaci.sagaDondur(kok);
        }
        // 4) RL (Cift Rotasyon: once sag saga, sonra kok sola) -> Ornek: 12 eklendiginde
        if (bf < -1 && yeniDeger < kok.sag.veri) {
            kok.sag = AVLAgaci.sagaDondur(kok.sag);
            return AVLAgaci.solaDondur(kok);
        }
        return kok; // Rotasyonsuz -> Ornek: 8 eklendiginde
    }
}`,
      consoleOutput: `8 -> Rotasyonsuz | 16 -> RR (14 yukselir) | 12 -> RL (12 yukselir)`,
      finalResult: '1) Rotasyonsuz: 8 (veya 1, 4)  |  2) Tek (RR): 16  |  3) Çift (RL): 12.',
      pitfall:
        'Tek rotasyon için 10’un soluna (8) eklemeye çalışmak; 8 dengeyi bozmak yerine 10’un BF’sini -1’den 0’a iyileştirir!',
    },
    {
      id: 't08-q4',
      year: '2023',
      examName: '2023 Vize (B) — Soru 1',
      title: 'AVL Ağacına 25 Ekleme (Kökte RL Çift Rotasyonu Tespiti)',
      points: '10p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2023_vize/2023_vize_sayfa_1.jpg'],
      questionText:
        'Aşağıda verilen AVL ağacına (kök 19; sol: 18 → sol: 6; sağ: 38 → sol: 29 [20, 33], sağ: 68 → sağ: 96) 25 değeri eklendikten sonraki ağacın dengeli hale getirilme adımlarını çiziniz.',
      whatIsAsked:
        '25 yaprağını BST kuralıyla 20’nin sağına ekledikten sonra yukarı doğru tüm düğümlerin BF değerlerini hesaplamak, kök 19’da oluşan BF = -2 dengesizliğini RL çift rotasyonu ile düzeltmek.',
      strategy:
        'Ekleme noktasından (25) köke kadar her düğümün yüksekliğini ve BF = solYükseklik - sağYükseklik değerini hesapla; ilk |BF| == 2 bozulması kök 19’da oluşur.',
      steps: [
        '25 sayısı BST kuralıyla 19 → 38 → 29 → 20 yolunu izleyip 20’nin sağ çocuğu olarak yerleşir.',
        'Yukarı doğru yükseklik ve BF güncellemesi: 20 (h=2, BF=-1), 29 (h=3, BF=+1), 38 (h=4, BF=+1 — hâlâ dengede!).',
        'Kök 19 kontrol edilir: sol alt ağaç (18 → 6) yüksekliği 2, sağ alt ağaç (38) yüksekliği 4 → BF(19) = 2 - 4 = -2 (DENGESİZ!).',
        'Kök 19 sağa ağır (BF = -2), sağ çocuğu 38 sola ağır (BF = +1) olduğundan RL Çift Rotasyonu gerekir.',
        '1. Adım (38’de Sağa Rotasyon): 29 yukarı çıkar; 29’un eski sağ çocuğu 33, 38’in sol çocuğu olur.',
        '2. Adım (19’da Sola Rotasyon): 29 yeni kök olur; 29’un eski sol çocuğu 20 (sağında 25 ile), 19’un sağ çocuğu olur. Tüm düğümlerde |BF| ≤ 1 sağlanır.',
      ],
      traceTable: {
        headers: ['Aşama', 'Kök ve Alt Ağaç Yapısı', 'Denge Durumu'],
        rows: [
          ['25 Eklendi (Dengesiz)', 'Kök 19: Sol 18(6), Sağ 38(29[20(sağ:25), 33], 68[sağ:96])', 'BF(19) = 2 - 4 = -2 (RL)'],
          ['1. Sağa Rotasyon (38)', '19’un sağında artık 29 var; 29’un sağı 38(sol:33, sağ:68[96])', 'RR biçimine döndü'],
          ['2. Sola Rotasyon (19)', 'Yeni Kök: 29 — Sol: 19(18[6], 20[sağ:25]) — Sağ: 38(33, 68[sağ:96])', 'Tam Dengeli (Tüm |BF| ≤ 1)'],
        ],
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'avl',
          defaultInput: '19, 18, 38, 6, 29, 68, 20, 33, 96, 25',
          title: 'Canlı Simülasyon — 2023 Vize (B) S1 Gerçek Ağacı (19, 18, 38, 6, 29, 68, 20, 33, 96 + 25 → Yeni Kök: 29)',
        },
      ],
      finalResult:
        'Kökte (19) oluşan RL çift rotasyonu sonunda yeni kök 29 olur. Sol alt ağaç: 19 (18→6, 20→25); Sağ alt ağaç: 38 (33, 68→96).',
      pitfall:
        '38 düğümünde BF = +1 olmasına rağmen 38’de rotasyon yapmaya çalışmak veya RL sonrası 20 (sağında 25 ile) alt ağacını 19’un sağına bağlamayı unutmak.',
    },
  ],
  predictedQuestions: [
    {
      id: 't08-p1',
      title: 'Tahmini 1: 1, 2, 3, 4, 5, 6 Sıralı Eklemede AVL Rotasyon Sayısı',
      difficulty: 'Sınav Klasik',
      questionText: 'Boş AVL ağacına sırasıyla 1, 2, 3, 4, 5, 6 eklenirse toplam kaç tek sola (RR) rotasyon yapılır ve son kök kaçtır?',
      solutionSummary: '3 eklendiğinde (1’de RR → kök 2), 5 eklendiğinde (3’te RR → 4 yükselir), 6 eklendiğinde (kök 2’de RR → yeni kök 4). Toplam 3 RR rotasyonu, son kök = 4.',
    },
    {
      id: 't08-p2',
      title: 'Tahmini 2: AVL Yüksekliği ve Minimum Düğüm Sayısı (Fibonacci)',
      difficulty: 'Orta',
      questionText: 'Yüksekliği h = 4 olan (kök h=1 kabul edilirse) bir AVL ağacında en az kaç düğüm bulunabilir?',
      solutionSummary: 'N(1)=1, N(2)=2, N(h)=N(h-1)+N(h-2)+1 ⇒ N(3)=4, N(4)=7 düğüm.',
    },
    {
      id: 't08-p3',
      title: 'Tahmini 3: B-Ağacında Derece m=5 Kapasite Sınırları',
      difficulty: 'Orta',
      questionText: 'Derecesi m = 5 olan B-Ağacında kök dışındaki bir düğümde en az ve en çok kaç anahtar bulunur?',
      solutionSummary: 'En az ceil(5/2) - 1 = 2 anahtar, en çok m - 1 = 4 anahtar bulunur.',
    },
    {
      id: 't08-p4',
      title: 'Tahmini 4: Splay Ağacı Neden Veritabanı İndeksinde Kullanılmaz?',
      difficulty: 'Orta',
      questionText: 'Splay ağacının bellek içi önbelleklerde avantajı ve disk tabanlı veritabanlarında neden tercih edilmediği nedir?',
      solutionSummary: 'Avantaj: 80/20 zamansal yerellikte sık erişilenler köke taşınır. Veritabanında tercih edilmeme sebebi: her okuma (SELECT) ağacı mutasyona uğratır (disk yazma + kilit maliyeti) ve ikili olduğu için yüksek Disk I/O üretir.',
    },
  ],
};
