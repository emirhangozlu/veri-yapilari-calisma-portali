import { TopicData } from '../../types';

export const topic07: TopicData = {
  id: '07-bst',
  number: '07',
  shortTitle: 'Ağaçlar ve BST',
  title: '07. Ağaçlar, İkili Arama Ağaçları (BST) ve İfade Ağaçları',
  examWeight: 'Çok Yüksek (13 Çıkmış Soru)',
  ready: true,
  overview:
    'Ağaçlar (Trees), doğrusal yapıların (dizi, bağlı liste) aksine verileri hiyerarşik olarak saklayan ve dengeli kaldığında hem aramayı hem ekleme/silmeyi O(log n) zamanda yapabilen en kritik doğrusal-olmayan veri yapısıdır. BMÜ-221 sınavlarında en fazla soru çıkan konulardan biridir. Bu bölümde tüm ikili ağaç türlerini (Full, Complete, Perfect, Degenerate/Skewed), 4 gezinme ve ağaç yeniden kurma kurallarını, 3 durumlu BST silmeyi, sınavda çıkan tüm yardımcı metotları ve İfade Ağaçlarını sıfırdan eksiksiz öğreneceksiniz.',
  concepts: [
    {
      id: 't07-c1',
      focusLabel: 'Ağaç Mantığı & Türleri',
      title: '1. Ağaç Terminolojisi, Matematiksel Formüller ve 5 İkili Ağaç Türü',
      summary:
        'Bir ağaç döngü (cycle) içermeyen, tek bir kök (root) düğümden başlayıp dallanan bağlantılı hiyerarşik yapıdır. İkili ağaçta (Binary Tree) her düğümün en fazla 2 çocuğu (sol, sag) vardır. Sınavlarda ağaç türleri arasındaki farklar ve n + 1 null bağlantısı formülü doğrudan sorulur.',
      analogy:
        'Gerçek Hayat Benzetmesi — "Bilgisayar Dosya Sistemi ve Şirket Organizasyon Şeması":\nC:\\ diski KÖK (Root), klasörler ARA DÜĞÜM (Internal Node), içinde başka klasör olmayan dosyalar ise YAPRAK (Leaf) düğümlerdir. Kökten herhangi bir dosyaya giden yol tekildir (döngü yoktur)!',
      glossary: [
        {
          term: 'Kök (Root), Yaprak (Leaf) & Ara Düğüm',
          def: 'Kökün atası (parent) yoktur. Yaprağın hiç çocuğu yoktur (sol == null && sag == null). İkisinin arasındaki düğümler ara düğümdür.',
        },
        {
          term: 'Derinlik (Depth) vs Yükseklik (Height)',
          def: 'Derinlik kökten o düğüme olan kenar sayısıdır (kök derinliği = 0). Yükseklik ise o düğümden en uzak yaprağa inen en uzun yoldaki kenar sayısıdır (boş ağaç = -1, tek düğüm = 0).',
        },
        {
          term: 'n + 1 Null Bağlantısı Kuralı (2025 Final S1c)',
          def: 'n düğümlü her ikili ağaçta toplam 2n çocuk referansı vardır; bunların n - 1 tanesi düğüm bağlantısı (kenar), tam olarak n + 1 tanesi null’dur!',
        },
        {
          term: 'Düğüm Derecesi (Degree)',
          def: 'Bir düğümün sahip olduğu çocuk sayısıdır (ikili ağaçta 0, 1 veya 2).',
        },
      ],
      table: {
        headers: ['İkili Ağaç Türü (GeeksforGeeks)', 'Tanımı', 'Matematiksel Özellik / Kullanım'],
        rows: [
          ['Full (Proper / Strict) Binary Tree', 'Her düğümün ya 0 ya 2 çocuğu vardır (tek çocuklu düğüm YOK)', 'Yaprak sayısı = İç düğüm sayısı + 1'],
          ['Complete Binary Tree (Tam İkili Ağaç)', 'Son seviye hariç tüm seviyeler dolu; son seviye EN SOLDAN doldurulur', 'Binary Heap (Konu 09) bu şekildedir → dizide boşluksuz saklanır!'],
          ['Perfect Binary Tree (Mükemmel Ağaç)', 'Tüm iç düğümler 2 çocuklu VE tüm yapraklar aynı derinlikte', 'Toplam düğüm = 2^(h+1) - 1'],
          ['Degenerate / Skewed (Bozuk / Yatık)', 'Her iç düğümün yalnızca 1 çocuğu vardır (tamamen sola veya sağa yatık)', 'Bağlı listeye dönüşür! Yükseklik h = n - 1 → Arama O(n)!'],
          ['Balanced Binary Tree (Dengeli)', 'Sol ve sağ alt ağaç yükseklikleri farkı |BF| ≤ 1', 'AVL (Konu 08): Yükseklik O(log n) garantilidir'],
        ],
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'bst',
          defaultInput: '50, 25, 75, 12, 37, 62, 87',
          title: 'Canlı Görsel 1 — Mükemmel İkili Ağaç (Perfect Binary Tree: n = 7, h = 2, O(log n))',
        },
        {
          engine: 'tree',
          defaultMode: 'bst',
          defaultInput: '10, 20, 30, 40, 50',
          title: 'Canlı Görsel 2 — Sağa Yatık / Bozuk Ağaç (Skewed BST: h = n - 1, Arama O(n))',
        },
      ],
      codeKey: 't07-tree-metrics',
      codeTitle: 'AgacOlcumVeSiniflandirma.java — Yükseklik, Düğüm/Yaprak Sayısı ve Konum Bulma',
      code: `public class AgacOlcumVeSiniflandirma {
    static class Node {
        int veri;
        Node sol;
        Node sag;

        Node(int veri) {
            this.veri = veri;
            this.sol = null;
            this.sag = null;
        }
    }

    // 2021 & 2025 Vize S7a: Agac yuksekligi (kenar sayisina gore; bos = -1, tek dugum = 0)
    public static int yukseklik(Node kok) {
        if (kok == null) {
            return -1;
        }
        int solY = yukseklik(kok.sol);
        int sagY = yukseklik(kok.sag);
        if (solY > sagY) {
            return solY + 1;
        }
        return sagY + 1;
    }

    // Toplam dugum sayisi (2023 Final Ek S6) - O(n)
    public static int dugumSayisi(Node kok) {
        if (kok == null) {
            return 0;
        }
        return 1 + dugumSayisi(kok.sol) + dugumSayisi(kok.sag);
    }

    // Toplam yaprak dugum sayisi - O(n)
    public static int yaprakSayisi(Node kok) {
        if (kok == null) {
            return 0;
        }
        if (kok.sol == null && kok.sag == null) {
            return 1;
        }
        return yaprakSayisi(kok.sol) + yaprakSayisi(kok.sag);
    }

    // 2019-2020 S1: Dugumun konumunu ("kok", "yaprak", "ara dugum", "eleman yok") dondurur
    public static String konumBul(Node kok, int aranan) {
        Node curr = kok;
        while (curr != null) {
            if (aranan == curr.veri) {
                if (curr == kok) {
                    return "kok";
                }
                if (curr.sol == null && curr.sag == null) {
                    return "yaprak";
                }
                return "ara dugum";
            } else if (aranan < curr.veri) {
                curr = curr.sol;
            } else {
                curr = curr.sag;
            }
        }
        return "eleman yok";
    }
}`,
      consoleOutput: `yukseklik: 2 | dugumSayisi: 7 | yaprakSayisi: 4 | konumBul(30): kok`,
      examFocus: {
        patterns: [
          '2025 Final S1c: n düğümlü ikili ağaçta kaç null bağlantı vardır? (Cevap: n + 1).',
          '2025 Final S1b: Preorder ve Inorder çıktıları aynı olan 5 elemanlı BST (tamamen sağa yatık Skewed BST: 1 → 2 → 3 → 4 → 5).',
          '2021 & 2025 Vize S7a: treeHeight() özyinelemeli yükseklik metodu.',
        ],
        pitfalls: [
          'Boş ağacın yüksekliğine 0 mı -1 mi döneceğini karıştırmak: Kenar tanımında boş ağaç -1, tek düğümlü kök 0’dır (Princeton algs4 standardı). Düğüm sayısı tanımında boş 0, kök 1 olur.',
        ],
      },
    },
    {
      id: 't07-c2',
      focusLabel: '4 Gezinme (Pre/In/Post/Level)',
      title: '2. 4 Ağaç Gezinmesi (Pre/In/Post/Level-Order) ve Gezinmeden BST Yeniden Kurma',
      summary:
        'Ağaçlar doğrusal olmadığı için düğümleri ziyaret etmenin 4 temel yolu vardır: 3 tanesi Derinlik Öncelikli (DFS — Preorder, Inorder, Postorder) ve 1 tanesi Genişlik Öncelikli (BFS — Level-Order, kuyruk kullanır). BST’de Inorder gezinme daima artan sıralı olduğu için, yalnızca Preorder (veya Postorder) dizisi verilmesi ağacı tekil olarak yeniden kurmaya yeter!',
      howItWorks: [
        'Preorder (Kök → Sol → Sağ): İlk eleman daima köktür. Ağacı kopyalamak veya yeniden kurmak için kullanılır.',
        'Inorder (Sol → Kök → Sağ): BST’de kesinlikle küçükten büyüğe sıralı dizi verir!',
        'Postorder (Sol → Sağ → Kök): Son eleman daima köktür. Ağacı bellekten silerken (önce çocuklar sonra kök) ve İfade Ağacı hesaplarken kullanılır.',
        'Level-Order (Seviye Seviye): İlkel bir dizi kuyruğa kökü at; çekilen her düğümün önce sol, sonra sağ çocuğunu kuyruğa ekle!',
        'Preorder’dan BST Kurma (2023 Final S1-iv): İlk eleman kök; kökten küçükler sol alt ağaç, büyükler sağ alt ağaçtır (veya doğrudan sırayla BST’ye ekle!).',
      ],
      workedExample: {
        title: '2026 Final S3a: 16, 13, 6, 4, 12, 18, 34, 23, 21, -4 BST Gezinmeleri',
        scenario: 'Kök = 16 olacak şekilde sol alt ağaç (13, 6, 4, -4, 12) ve sağ alt ağaç (18, 34, 23, 21) kurulur:',
        table: {
          headers: ['Gezinme', 'Sıra Kuralı', 'Çıktı'],
          rows: [
            ['Preorder', 'Kök → Sol → Sağ', '16, 13, 6, 4, -4, 12, 18, 34, 23, 21'],
            ['Inorder', 'Sol → Kök → Sağ', '-4, 4, 6, 12, 13, 16, 18, 21, 23, 34 (Sıralı ✓)'],
            ['Postorder', 'Sol → Sağ → Kök', '-4, 4, 12, 6, 13, 21, 23, 34, 18, 16'],
            ['Level-Order', 'Seviye 0, 1, 2...', '16, 13, 18, 6, 34, 4, 12, 23, -4, 21'],
          ],
        },
        conclusion: 'Aşağıdaki simülatörde "2026 Final BST" butonuna basıp hem ağacın çizimini hem de 3 gezinme çıktısını canlı kontrol edin!',
      },
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '16, 13, 6, 4, 12, 18, 34, 23, 21, -4',
      },
      codeKey: 't07-traversals-reconstruct',
      codeTitle: 'BSTGezinmeVeKurma.java — 4 Gezinme (Level-Order İlkel Kuyrukla) + Preorder’dan O(n) Kurma',
      code: `public class BSTGezinmeVeKurma {
    static class Node {
        int veri;
        Node sol;
        Node sag;

        Node(int veri) {
            this.veri = veri;
        }
    }

    public static void preorder(Node n) {
        if (n == null) {
            return;
        }
        System.out.print(n.veri + " ");
        preorder(n.sol);
        preorder(n.sag);
    }

    public static void inorder(Node n) {
        if (n == null) {
            return;
        }
        inorder(n.sol);
        System.out.print(n.veri + " ");
        inorder(n.sag);
    }

    public static void postorder(Node n) {
        if (n == null) {
            return;
        }
        postorder(n.sol);
        postorder(n.sag);
        System.out.print(n.veri + " ");
    }

    // Level-Order (BFS): Hazir kutuphanesiz ilkel Node[] kuyrugu ile - O(n)
    public static void levelOrder(Node kok, int maksDugum) {
        if (kok == null) {
            return;
        }
        Node[] kuyruk = new Node[maksDugum];
        int front = 0;
        int rear = 0;
        kuyruk[rear] = kok;
        rear = rear + 1;

        while (front < rear) {
            Node u = kuyruk[front];
            front = front + 1;
            System.out.print(u.veri + " ");
            if (u.sol != null) {
                kuyruk[rear] = u.sol;
                rear = rear + 1;
            }
            if (u.sag != null) {
                kuyruk[rear] = u.sag;
                rear = rear + 1;
            }
        }
    }

    // Medium / 2023 Final S1-iv: Preorder dizisinden O(n) zamanda BST yeniden kurma
    private static int preIdx = 0;

    public static Node preorderdanKur(int[] pre, int minSinir, int maxSinir) {
        if (preIdx >= pre.length) {
            return null;
        }
        int deger = pre[preIdx];
        if (deger < minSinir || deger > maxSinir) {
            return null;
        }
        Node kok = new Node(deger);
        preIdx = preIdx + 1;
        kok.sol = preorderdanKur(pre, minSinir, deger);
        kok.sag = preorderdanKur(pre, deger, maxSinir);
        return kok;
    }

    public static void main(String[] args) {
        int[] pre = {30, 20, 10, 15, 25, 23, 39, 35, 42};
        preIdx = 0;
        Node kok = preorderdanKur(pre, Integer.MIN_VALUE, Integer.MAX_VALUE);
        System.out.print("Postorder: ");
        postorder(kok);
    }
}`,
      consoleOutput: `Postorder: 15 10 23 25 20 35 42 39 30 `,
      examFocus: {
        patterns: [
          '2026 Final S3a (18p): Verilen diziden BST kurup Preorder, Inorder ve Postorder çıktılarını yazma.',
          '2023 Final S1-iv: Preorder sırası verilen BST’nin Postorder çıktısını bulma.',
        ],
        pitfalls: [
          'Sınavda Inorder çıktınızı mutlaka kontrol edin: Küçükten büyüğe sıralı değilse çizdiğiniz BST kesinlikle hatalıdır!',
        ],
      },
    },
    {
      id: 't07-c3',
      focusLabel: 'BST Ekleme, Arama & 3 Durumlu Silme',
      title: '3. BST Arama, Ekleme, 3 Durumlu Silme (Hibbard Deletion) ve Sınav Metotları',
      summary:
        'BST’nin temel kuralı: her düğüm için sol alt ağaçtaki TÜM değerler kökten küçük, sağ alt ağaçtaki TÜM değerler kökten büyüktür. Ekleme ve arama dengeli ağaçta O(log n), yatık ağaçta en kötü O(n) sürer. En çok sorulan ve en kritik işlem ise 3 durumlu BST silmedir (Hibbard Deletion).',
      howItWorks: [
        'Durum 1 — Yaprak Düğüm Silme (0 Çocuk): Düğüm doğrudan null döndürülerek koparılır. (2018 Final S7 & 2025 Final S5b sadece bu durumu isteyen yaprakSil metodunu sorar!)',
        'Durum 2 — Tek Çocuklu Düğüm Silme (1 Çocuk): Silinen düğüm atlanır, yerine doğrudan mevcut tek çocuğu (sol veya sag) bağlanır.',
        'Durum 3 — İki Çocuklu Düğüm Silme (2 Çocuk — Inorder Successor / Predecessor): Düğüm doğrudan koparılamaz! Yerine ya Inorder Successor (sağ alt ağacın en küçüğü — en soluna in) ya da Inorder Predecessor (sol alt ağacın en büyüğü — en sağına in) kopyalanır, ardından o düğüm kendi alt ağacından silinir (Durum 1 veya 2’ye düşer!).',
        'Sınav İpucu (Princeton algs4): Hep Inorder Successor seçmek uzun vadede ağacı sola yatırıp yüksekliği O(√n)’e bozabilir; bu yüzden gerçek sistemlerde AVL veya Red-Black ağaca geçilir.',
      ],
      workedExample: {
        title: 'Kök 7 (Sol: 3 → 1, 5 | Sağ: 9 → sağ: 10) Ağacından Kök 7’yi Silme (2021/2025 Vize S2d)',
        scenario: '7 düğümünün iki çocuğu (3 ve 9) vardır — Durum 3 uygulanır:',
        table: {
          headers: ['Adım', 'İşlem', 'Sonuç'],
          rows: [
            ['1', 'Sağ alt ağaçtaki en küçük (Inorder Successor) bulunur', '9 (çünkü 9’un sol çocuğu null!)'],
            ['2', 'Kökün değeri 9 yapılır', 'Kök = 9'],
            ['3', 'Sağ alt ağaçtan eski 9 silinir (tek çocuklu: 10 yükselir)', 'Yeni Kök 9 → Sol: 3(1,5), Sağ: 10'],
          ],
        },
        conclusion: 'Silme sonrası Inorder: 1, 3, 5, 9, 10 — BST sıralama özelliği eksiksiz korundu!',
      },
      sims: [
        {
          engine: 'tree',
          defaultMode: 'bst',
          defaultInput: '50, 30, 70, 20, 40, 60, 80|del=20',
          title: 'Durum 1 Simülasyonu — Yaprak Düğüm Silme (0 Çocuk: 20 Silinir)',
        },
        {
          engine: 'tree',
          defaultMode: 'bst',
          defaultInput: '50, 30, 70, 20, 60, 80|del=30',
          title: 'Durum 2 Simülasyonu — Tek Çocuklu Düğüm Silme (1 Çocuk: 30 Silinir, 20 Yukarı Çıkar)',
        },
        {
          engine: 'tree',
          defaultMode: 'bst',
          defaultInput: '50, 30, 70, 20, 40, 60, 80, 65|del=50',
          title: 'Durum 3 Simülasyonu — İki Çocuklu Kök Silme (50 Yerine Inorder Successor 60 Geçer)',
        },
      ],
      codeKey: 't07-bst-core',
      codeTitle: 'BSTSilmeVeSinavMetotlari.java — 3 Durumlu Silme, yaprakSil, enKucukAtasi, maksimumSil, bstMi',
      code: `public class BSTSilmeVeSinavMetotlari {
    static class Node {
        int veri;
        Node sol;
        Node sag;

        Node(int veri) {
            this.veri = veri;
        }
    }

    // Standart BST Ekleme
    public static Node ekle(Node kok, int veri) {
        if (kok == null) {
            return new Node(veri);
        }
        if (veri < kok.veri) {
            kok.sol = ekle(kok.sol, veri);
        } else if (veri > kok.veri) {
            kok.sag = ekle(kok.sag, veri);
        }
        return kok;
    }

    // 3 Durumlu BST Silme (Hibbard Deletion - Inorder Successor)
    public static Node sil(Node kok, int veri) {
        if (kok == null) {
            return null;
        }
        if (veri < kok.veri) {
            kok.sol = sil(kok.sol, veri);
        } else if (veri > kok.veri) {
            kok.sag = sil(kok.sag, veri);
        } else {
            // Durum 1 & 2: Yaprak veya tek cocuklu
            if (kok.sol == null) {
                return kok.sag;
            }
            if (kok.sag == null) {
                return kok.sol;
            }
            // Durum 3: Iki cocuklu -> Sag alt agacin en kucugu (Inorder Successor)
            Node successor = kok.sag;
            while (successor.sol != null) {
                successor = successor.sol;
            }
            kok.veri = successor.veri;
            kok.sag = sil(kok.sag, successor.veri);
        }
        return kok;
    }

    // 2018 Final S7 & 2025 Final S5b: YALNIZCA yaprak ise sil!
    public static Node yaprakSil(Node kok, int veri) {
        if (kok == null) {
            return null;
        }
        if (veri < kok.veri) {
            kok.sol = yaprakSil(kok.sol, veri);
        } else if (veri > kok.veri) {
            kok.sag = yaprakSil(kok.sag, veri);
        } else {
            if (kok.sol == null && kok.sag == null) {
                return null; // Yaprak oldugu dogrulandi, silindi
            }
        }
        return kok;
    }

    // 2018 Butunleme S4: En kucuk elemanin atasini (parent) dondurur
    public static Node enKucukAtasi(Node kok) {
        if (kok == null || kok.sol == null) {
            return null; // Bos agac veya en kucuk eleman kokun kendisidir
        }
        Node ata = null;
        Node curr = kok;
        while (curr.sol != null) {
            ata = curr;
            curr = curr.sol;
        }
        return ata;
    }

    // 2021 & 2025 Vize S7b: Maksimum elemani siler (sol alt agacini koruyarak!)
    public static Node maksimumSil(Node kok) {
        if (kok == null) {
            return null;
        }
        if (kok.sag == null) {
            return kok.sol; // Kokun kendisi maksimumsa sol cocuk yeni kok olur
        }
        Node ata = kok;
        Node curr = kok.sag;
        while (curr.sag != null) {
            ata = curr;
            curr = curr.sag;
        }
        ata.sag = curr.sol; // DIKKAT: null degil, curr.sol baglanir!
        return kok;
    }

    // Gecerli BST dogrulamasi (min-max aralik yontemi) - O(n)
    public static boolean gecerliBstMi(Node kok, long min, long max) {
        if (kok == null) {
            return true;
        }
        if (kok.veri <= min || kok.veri >= max) {
            return false;
        }
        return gecerliBstMi(kok.sol, min, kok.veri) && gecerliBstMi(kok.sag, kok.veri, max);
    }
}`,
      consoleOutput: `sil(7) -> Yeni Kok: 9 | maksimumSil -> en sagdaki dugumun sol alt agaci korunur`,
      examFocus: {
        patterns: [
          '2018 Final S7 & 2025 Final S5b: yaprakSil — yalnızca yaprak düğümse sil.',
          '2021 & 2025 Vize S7b: maksimumSil — en sağdaki düğümü sol çocuğunu kaybetmeden sil.',
          '2018 Bütünleme S4: enKucukAtasi — en soldaki düğümün ebeveynini bul.',
          '2023 Final Ek S4: 1..15 tam dengeli BST ekleme sırası (dengeliSirala — her aralığın ortasını önce ekle).',
        ],
        pitfalls: [
          'maksimumSil metodunda ata.sag = null; yazmak! Maksimum düğümün sağ çocuğu yoktur ama SOL çocuğu olabilir; ata.sag = curr.sol; yazılmazsa sol alt ağaç tamamen çöpe gider.',
          'BST geçerliliğini sadece sol.veri < kok.veri && sag.veri > kok.veri diye kontrol etmek! Sol alt ağacın sağ torunu kökten büyük olabilir — mutlaka (min, max) aralığıyla kontrol edilmelidir.',
        ],
      },
    },
    {
      id: 't07-c4',
      focusLabel: 'İfade Ağaçları (Expression Trees)',
      title: '4. İfade Ağaçları (Expression Trees) — Postfix’ten Ağaç Kurma ve Değerlendirme',
      summary:
        'İfade Ağacı (Expression Tree), aritmetik ifadeleri ikili ağaç olarak temsil eder: tüm yaprak düğümler operand (sayı/değişken), tüm iç düğümler ise operatör (+, -, *, /) olur. Bu ağaç üzerinde Inorder gezinme Infix, Preorder gezinme Prefix, Postorder gezinme ise Postfix ifadeyi verir!',
      howItWorks: [
        'Postfix’ten İfade Ağacı Kurma (GeeksforGeeks — Tek Yığıt): Postfix ifadeyi soldan sağa oku. Operand gelirse yeni düğüm oluşturup Node[] yığıtına push et. Operatör gelirse yığıttan 2 düğüm çek: 1. pop sağ çocuk, 2. pop sol çocuk yapılır ve yeni operatör düğümü yığıta geri itilir!',
        'İfade Ağacını Hesaplama (Postorder): Özyinelemeli olarak önce sol alt ağacı (solDeger), sonra sağ alt ağacı (sagDeger) hesapla; ardından kökün operatörünü (solDeger op sagDeger) uygula!',
      ],
      workedExample: {
        title: 'Postfix 3 4 + 2 * 7 / İfadesinin Ağacı ve Hesabı',
        scenario: 'Kök /, sol alt ağaç * (+(3, 4) ve 2), sağ yaprak 7:',
        table: {
          headers: ['Gezinme', 'Ürettiği İfade'],
          rows: [
            ['Preorder (Prefix)', '/ * + 3 4 2 7'],
            ['Inorder (Parantezli Infix)', '(((3 + 4) * 2) / 7)'],
            ['Postorder (Postfix)', '3 4 + 2 * 7 /'],
            ['Postorder Değerlendirme', '((3 + 4) * 2) / 7 = 14 / 7 = 2'],
          ],
        },
        conclusion: 'İfade ağacında parantez düğümü hiç bulunmaz; işlem önceliği doğrudan ağacın derinliğiyle (yapraklara yakın olan önce hesaplanır) belirlenir.',
      },
      sims: [
        {
          engine: 'stack-expr',
          defaultMode: 'infix-postfix',
          defaultInput: '(3+4)*2/7',
          title: 'Canlı Görsel 1 — ((3+4)*2)/7 İfadesinin Postorder (Postfix) Karşılığı: 3 4 + 2 * 7 /',
        },
        {
          engine: 'stack-expr',
          defaultMode: 'postfix-eval',
          defaultInput: '3 4 + 2 * 7 /',
          title: 'Canlı Görsel 2 — İfade Ağacı Postorder Değerlendirmesi: 3 4 + 2 * 7 / = 2',
        },
      ],
      codeKey: 't07-expression-tree',
      codeTitle: 'IfadeAgaci.java — Postfix’ten İfade Ağacı Kurma (İlkel Node[] Yığıt) ve Postorder Hesaplama',
      code: `public class IfadeAgaci {
    static class ExprNode {
        String deger;
        ExprNode sol;
        ExprNode sag;

        ExprNode(String deger) {
            this.deger = deger;
        }
    }

    private static boolean operatorMu(String t) {
        if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
            return true;
        }
        return false;
    }

    // Postfix dizisinden ilkel ExprNode[] yigiti ile Ifade Agaci kurar - O(n)
    public static ExprNode postfixtenAgacKur(String[] tokenlar) {
        ExprNode[] yigit = new ExprNode[tokenlar.length];
        int top = -1;

        for (int i = 0; i < tokenlar.length; i++) {
            String t = tokenlar[i];
            ExprNode dugum = new ExprNode(t);
            if (operatorMu(t)) {
                dugum.sag = yigit[top]; // 1. pop -> SAG cocuk
                top = top - 1;
                dugum.sol = yigit[top]; // 2. pop -> SOL cocuk
                top = top - 1;
            }
            top = top + 1;
            yigit[top] = dugum;
        }
        return yigit[top]; // Kalan tek eleman agacin kokudur
    }

    // Postorder ozyineleme ile ifade agacini hesaplar - O(n)
    public static int hesapla(ExprNode kok) {
        if (kok == null) {
            return 0;
        }
        if (kok.sol == null && kok.sag == null) {
            return Integer.parseInt(kok.deger); // Yaprak = sayi
        }
        int solDeger = hesapla(kok.sol);
        int sagDeger = hesapla(kok.sag);
        if (kok.deger.equals("+")) {
            return solDeger + sagDeger;
        }
        if (kok.deger.equals("-")) {
            return solDeger - sagDeger;
        }
        if (kok.deger.equals("*")) {
            return solDeger * sagDeger;
        }
        return solDeger / sagDeger;
    }

    public static void main(String[] args) {
        String[] pf = {"3", "4", "+", "2", "*", "7", "/"};
        ExprNode kok = postfixtenAgacKur(pf);
        System.out.println("Ifade Agaci Sonucu: " + hesapla(kok));
    }
}`,
      consoleOutput: `Ifade Agaci Sonucu: 2`,
      examFocus: {
        patterns: [
          'Verilen bir aritmetik ifadenin ifade ağacını çizip Preorder/Inorder/Postorder çıktılarını yazmak.',
          'Postfix’ten ifade ağacı kurarken 1. pop’un SAĞ çocuk, 2. pop’un SOL çocuk olduğunu göstermek.',
        ],
        pitfalls: [
          'İfade ağacında dugum.sol ile dugum.sag çocuklarını ters bağlamak — çıkarma ve bölmede sonucu bozar!',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Binary Tree Types, BST 3-Case Deletion & Expression Trees',
      url: 'https://www.geeksforgeeks.org/',
      note: 'Full/Complete/Perfect/Degenerate ağaç türleri, 3 durumlu BST silme ve ifade ağacı kurulumu.',
    },
    {
      label: 'Princeton Algorithms 4th Ed. — Binary Search Trees & Hibbard Deletion',
      url: 'https://algs4.cs.princeton.edu/',
      note: 'Yükseklik, rank, Hibbard silme ve asimetrik silmenin O(√n) bozulma analizi.',
    },
    {
      label: 'Medium — BST Traversals (DFS/BFS) & Preorder Reconstruction',
      url: 'https://medium.com/',
      note: '4 gezinme ve Preorder dizisinden O(n) sınır kontrollü BST kurulumu.',
    },
  ],
  examQuestions: [
    {
      id: 't07-q1',
      year: '2018',
      examName: '2018 Bütünleme — Soru 2',
      title: 'Personel BST’de İki Çocuklu Kök (A) Silme ve Yaprak (H) Silme',
      points: 'Ağaç Çizimi & Kod',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_1.jpg'],
      questionText:
        'class TNode { int PersonelNo; int Maas; TNode left, right; } yapısındaki ikili arama ağacının kök düğümü Root (A) ile gösteriliyor (Sol: B → D, E; Sağ: C → F(sağ: G → sağ: I), H).\na) Yapıyı koruyacak şekilde A düğümü silinirse oluşacak ağacı çiziniz.\nb) A düğümünü silecek kod dizimini veriniz.\nc) Yaprak olan H düğümünü silecek kod dizimini veriniz.',
      whatIsAsked:
        'İki çocuklu kök A’nın Inorder Successor (sağ alt ağacın en solundaki düğüm: F) ile değiştirilmesi; yaprak H’nin ise atasının sağ bağının null yapılmasıyla silinmesi.',
      strategy:
        'A’nın sağ çocuğu C, C’nin sol çocuğu F ve F’nin sol çocuğu null! Yani A’nın Inorder Successor’ı F’dir. F köke taşınır, F’nin sağ çocuğu G ise C.left’e bağlanır!',
      steps: [
        'a) A’nın iki çocuğu var → Sağ alt ağacın en küçüğü (Inorder Successor) bulunur: C.left = F (solu yok).',
        'b) F’nin verileri (PersonelNo, Maas) kök A’ya kopyalanır (veya F köke alınır) ve F’nin eski yerine F.right (G) bağlanır: C.left = F.right; (G → sağ: I korunur!).',
        'c) H yaprak düğümdür ve C.right konumundadır → C.right = null; (genel kodda ata bulunup ilgili dal null yapılır).',
      ],
      codeKey: 't07-exam-q1-personel-sil',
      codeTitle: 'PersonelBSTSil2018.java — Kök A (Successor F) ve Yaprak H Silme',
      code: `public class PersonelBSTSil2018 {
    static class TNode {
        int PersonelNo;
        int Maas;
        TNode left;
        TNode right;
    }

    // b) Iki cocuklu kok A'yi Inorder Successor ile silme
    public static TNode kokSil(TNode root) {
        if (root == null) {
            return null;
        }
        // Sag alt agacin en kucugunu (successor) ve atasini bul
        TNode succParent = root;
        TNode succ = root.right;
        while (succ.left != null) {
            succParent = succ;
            succ = succ.left;
        }
        // Verileri koke kopyala
        root.PersonelNo = succ.PersonelNo;
        root.Maas = succ.Maas;

        // Successor'i eski yerinden cikar (sag cocugunu koruyarak!)
        if (succParent == root) {
            succParent.right = succ.right;
        } else {
            succParent.left = succ.right;
        }
        return root;
    }

    // c) Yaprak dugumu (H) anahtara gore silme
    public static TNode yaprakDugumSil(TNode root, int personelNo) {
        if (root == null) {
            return null;
        }
        if (personelNo < root.PersonelNo) {
            root.left = yaprakDugumSil(root.left, personelNo);
        } else if (personelNo > root.PersonelNo) {
            root.right = yaprakDugumSil(root.right, personelNo);
        } else {
            if (root.left == null && root.right == null) {
                return null;
            }
        }
        return root;
    }
}`,
      consoleOutput: `A silindi -> Yeni kok: F (C.left = G -> I) | H silindi -> C.right = null`,
      finalResult: 'Yeni kök F olur; C’nin sol çocuğu G (G.right = I) olarak korunur. Yaprak H için C.right = null.',
      pitfall:
        'F’yi köke alırken F.right (G → I alt ağacı) bağlantısını koparıp kaybetmek!',
    },
    {
      id: 't07-q2',
      year: '2018',
      examName: '2018 Bütünleme — Soru 4',
      title: 'BST’de En Küçük Elemanın Atasını (Ebeveynini) Döndürme',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_1.jpg'],
      questionText:
        'Tam sayıları tutan bir ikili arama ağacında en küçük elemanın atasını (ebeveynini) döndüren bir metot yazınız.',
      whatIsAsked:
        'BST’de en küçük eleman daima en soldaki düğümdür (sol == null). Onun bir üstündeki düğümü (ata) O(h) sürede bulup döndürmek.',
      strategy:
        'Ağaç boşsa veya kökün sol çocuğu yoksa (kok == null || kok.sol == null), en küçük eleman KÖK’ün kendisidir ve atası yoktur → return null;! Aksi halde ata ve curr ile en sola in.',
      steps: [
        'Sınır kontrolü: if (kok == null || kok.sol == null) { return null; }.',
        'ata = kok; curr = kok.sol; başlat.',
        'while (curr.sol != null) boyunca ata = curr; curr = curr.sol; ilerle.',
        'Döngü bittiğinde curr en küçük elemandır; return ata; döndür.',
      ],
      codeKey: 't07-exam-q2-min-atasi',
      codeTitle: 'EnKucukAtasi2018.java — O(h) İteratif Çözüm',
      code: `public static BSTNode enKucukAtasiBul(BSTNode kok) {
    // Agac bossa veya en kucuk eleman kokun kendisiyse atasi yoktur
    if (kok == null || kok.sol == null) {
        return null;
    }

    BSTNode ata = kok;
    BSTNode curr = kok.sol;
    while (curr.sol != null) {
        ata = curr;
        curr = curr.sol;
    }
    return ata;
}`,
      consoleOutput: `Kok=20, sol=10, sol=5 -> En kucuk=5, Atasi=10`,
      finalResult: 'O(h) zamanda, O(1) ek bellekle en küçük düğümün ebeveyni döndürülür.',
      pitfall:
        'En küçük eleman kök ise (kok.sol == null) kontrol etmeden curr.sol erişmeye çalışıp NullPointerException almak!',
    },
    {
      id: 't07-q3',
      year: '2018',
      examName: '2018 Genel (Final) — Soru 7',
      title: 'Karakter & Frekans BST Yapısı ve Yalnızca Yapraksa Silme',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        'Bir metin içerisindeki karakterler ve sayıları (frekansları) bir ikili arama ağacında tutulmak isteniyor. Gerekli veri yapısını tanımlayınız ve kendisine parametre olarak bir karakter alan, eğer bu karakter ağaçta yaprak düğüm ise silen bir metot yazınız.',
      whatIsAsked:
        'char karakter; int frekans; Node sol, sag; düğümü tanımlamak, metni ağaca eklerken aynı karakter gelirse frekansı artırmak ve silmede yalnızca sol == null && sag == null ise silmek.',
      strategy:
        'Karakterler ASCII/Unicode değerine göre < ve > ile doğrudan karşılaştırılır. Yaprak silmede önce karakteri BST aramasıyla bul, yalnızca kok.sol == null && kok.sag == null ise return null; yap!',
      steps: [
        'CharNode(char harf) düğümü frekans = 1, sol = null, sag = null ile başlar.',
        'Eklemede harf == kok.harf ise kok.frekans++ artırılır; küçükse sola, büyükse sağa inilir.',
        'Silmede harf bulununca if (kok.sol == null && kok.sag == null) return null; yapılır; çocuğu varsa dokunulmadan return kok; döner.',
      ],
      codeKey: 't07-exam-q3-karakter-frekans',
      codeTitle: 'KarakterFrekansBST2018.java — Frekans BST & Yapraksa Silme',
      code: `public class KarakterFrekansBST2018 {
    static class CharNode {
        char harf;
        int frekans;
        CharNode sol;
        CharNode sag;

        CharNode(char harf) {
            this.harf = harf;
            this.frekans = 1;
            this.sol = null;
            this.sag = null;
        }
    }

    CharNode kok;

    public CharNode ekle(CharNode dugum, char harf) {
        if (dugum == null) {
            return new CharNode(harf);
        }
        if (harf < dugum.harf) {
            dugum.sol = ekle(dugum.sol, harf);
        } else if (harf > dugum.harf) {
            dugum.sag = ekle(dugum.sag, harf);
        } else {
            dugum.frekans = dugum.frekans + 1;
        }
        return dugum;
    }

    // Parametre verilen karakter agacta YAPRAK ise siler
    public CharNode yapraksaSil(CharNode dugum, char aranan) {
        if (dugum == null) {
            return null;
        }
        if (aranan < dugum.harf) {
            dugum.sol = yapraksaSil(dugum.sol, aranan);
        } else if (aranan > dugum.harf) {
            dugum.sag = yapraksaSil(dugum.sag, aranan);
        } else {
            if (dugum.sol == null && dugum.sag == null) {
                return null; // Yaprak dugum silindi
            }
        }
        return dugum;
    }
}`,
      consoleOutput: `"veri" eklendi -> 'i' yaprak oldugu icin silindi, 'v' (kok) korundu.`,
      finalResult: 'O(h) zamanda karakter ekleme/frekans artırma ve yalnızca yaprak düğüm silme gerçekleştirilir.',
      pitfall:
        'Karakter bulunduğunda dugum.sol == null && dugum.sag == null şartını kontrol etmeden ara düğümleri de silmek!',
    },
    {
      id: 't07-q4',
      year: '2018',
      examName: '2018 Mazeret — Soru 2',
      title: 'Process BST (ProcessChar, StartTime, RunTime): 3 Tip Silme & Ortalama RunTime',
      points: '50p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_2.jpg'],
      questionText:
        'A) ProcessChar (anahtar), StartTime, RunTime bilgilerini içeren ikili arama ağacı düğüm yapısını tanımlayınız.\nB) Yaprak D düğümünü, C) Tek çocuklu M düğümünü, D) Kök G düğümünü silecek kodları veriniz.\nE) Ağaçtaki ortalama RunTime bilgisini verecek metodu yazınız.',
      whatIsAsked:
        'BST’deki 3 temel silme durumunun (0 çocuk / 1 çocuk / 2 çocuk) tamamını tek bir genel sil metodunda eksiksiz göstermek ve özyinelemeyle toplam RunTime / düğüm sayısı oranını hesaplamak.',
      strategy:
        'Ortalama RunTime için iki küçük özyinelemeli yardımcı yaz: toplamRunTime(kok) ve dugumSayisi(kok). Ortalama = (double) toplam / adet.',
      steps: [
        'A) ProcessNode: char processChar; int startTime; int runTime; ProcessNode sol, sag;.',
        'B–C–D) Genel sil(kok, key): 0 çocuk (return null), 1 çocuk (return sol veya return sag), 2 çocuk (sağ alt ağacın en küçüğünü bulup tüm alanlarını processChar, startTime, runTime kopyala ve sağ alt ağaçtan sil!).',
        'E) ortalamaRunTime(kok): adet == 0 ise 0.0, değilse (double) toplamRunTime(kok) / dugumSayisi(kok).',
      ],
      codeKey: 't07-exam-q4-process-bst',
      codeTitle: 'ProcessBST2018.java — Düğüm, 3 Durumlu Silme & Ortalama RunTime',
      code: `public class ProcessBST2018 {
    static class ProcessNode {
        char processChar;
        int startTime;
        int runTime;
        ProcessNode sol;
        ProcessNode sag;

        ProcessNode(char processChar, int startTime, int runTime) {
            this.processChar = processChar;
            this.startTime = startTime;
            this.runTime = runTime;
        }
    }

    // B (yaprak), C (tek cocuk) ve D (iki cocuklu kok) icin tam BST silme
    public static ProcessNode sil(ProcessNode kok, char anahtar) {
        if (kok == null) {
            return null;
        }
        if (anahtar < kok.processChar) {
            kok.sol = sil(kok.sol, anahtar);
        } else if (anahtar > kok.processChar) {
            kok.sag = sil(kok.sag, anahtar);
        } else {
            // Durum 1 (Yaprak) & Durum 2 (Tek cocuk)
            if (kok.sol == null) {
                return kok.sag;
            }
            if (kok.sag == null) {
                return kok.sol;
            }
            // Durum 3 (Iki cocuklu dugum): Sag alt agacin en kucugu (Successor)
            ProcessNode minSag = kok.sag;
            while (minSag.sol != null) {
                minSag = minSag.sol;
            }
            kok.processChar = minSag.processChar;
            kok.startTime = minSag.startTime;
            kok.runTime = minSag.runTime;
            kok.sag = sil(kok.sag, minSag.processChar);
        }
        return kok;
    }

    public static int toplamRunTime(ProcessNode kok) {
        if (kok == null) {
            return 0;
        }
        return kok.runTime + toplamRunTime(kok.sol) + toplamRunTime(kok.sag);
    }

    public static int dugumSayisi(ProcessNode kok) {
        if (kok == null) {
            return 0;
        }
        return 1 + dugumSayisi(kok.sol) + dugumSayisi(kok.sag);
    }

    // E) Ortalama RunTime hesabi - O(n)
    public static double ortalamaRunTime(ProcessNode kok) {
        int adet = dugumSayisi(kok);
        if (adet == 0) {
            return 0.0;
        }
        return (double) toplamRunTime(kok) / adet;
    }
}`,
      consoleOutput: `D (yaprak), M (tek cocuk), G (kok) silindi | Ortalama RunTime = 14.5`,
      finalResult: 'Silme O(h), ortalama RunTime tüm düğümleri gezdiği için O(n) sürede çalışır.',
      pitfall:
        '2 çocuklu düğüm silerken yalnızca processChar’ı kopyalayıp startTime ve runTime alanlarını kopyalamayı unutmak!',
    },
    {
      id: 't07-q5',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 1',
      title: 'Aranan Düğümün Konumunu Bulma ("kök", "yaprak", "ara düğüm", "eleman yok")',
      points: 'Kod Yazma',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'Tam sayıların tutulduğu ikili arama ağacında parametre olarak bir düğüm alan ve bu düğümü içeren sayı ağaçta var ise "kök", "yaprak" veya "ara düğüm" mü olduğunu bulan, yoksa "eleman yok" mesajı döndüren String bul(Dugum aranan, Agac a) metodunu yazınız.',
      whatIsAsked:
        'BST arama kuralıyla aranan.veri değerini arayıp bulduğunda öncelikle kök olup olmadığını, sonra yaprak olup olmadığını, ikisi de değilse ara düğüm olduğunu döndürmek.',
      strategy:
        'Öncelik sırasına dikkat: Tek düğümlü bir ağaçta kök aynı zamanda yapraktır; önce if (curr == a.kok) kontrol edip "kök" döndür, sonra curr.sol == null && curr.sag == null ise "yaprak", değilse "ara düğüm"!',
      steps: [
        'Ağaç veya aranan null ise "eleman yok" döndür.',
        'curr = a.kok; ile BST araması yap (aranan.veri < curr.veri → sola, > → sağa).',
        'Eşitlik bulunduğunda: curr == a.kok → "kök"; curr.sol == null && curr.sag == null → "yaprak"; aksi halde → "ara düğüm".',
        'Döngü curr == null ile biterse "eleman yok".',
      ],
      codeKey: 't07-exam-q5-konum-bul',
      codeTitle: 'DugumKonumuBul2019.java — O(h) BST Konum Sınıflandırması',
      code: `public static String bul(BSTNode aranan, BSTNode kok) {
    if (kok == null || aranan == null) {
        return "eleman yok";
    }
    BSTNode curr = kok;
    while (curr != null) {
        if (aranan.veri == curr.veri) {
            if (curr == kok) {
                return "kok";
            }
            if (curr.sol == null && curr.sag == null) {
                return "yaprak";
            }
            return "ara dugum";
        } else if (aranan.veri < curr.veri) {
            curr = curr.sol;
        } else {
            curr = curr.sag;
        }
    }
    return "eleman yok";
}`,
      consoleOutput: `bul(20) = "kok" | bul(5) = "yaprak" | bul(10) = "ara dugum" | bul(99) = "eleman yok"`,
      finalResult: 'O(h) zamanda düğümün ağaçtaki rolü tam olarak sınıflandırılır.',
      pitfall:
        'Kök düğümünü "ara düğüm" veya tek düğümlü ağaçta "yaprak" olarak döndürmek; if (curr == kok) kontrolü en üstte olmalıdır.',
    },
    {
      id: 't07-q6',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 2d & 2e',
      title: 'BST’den Kök 7’yi Silme ve Preorder Dolaşımı',
      points: '4p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2025_vize/2025_vize_sayfa_2.jpg', '2021_vize/2021_vize_sayfa_2.jpg'],
      questionText:
        'd) Verilen ikili arama ağacında (Kök 7; Sol: 3 → sol: 1, sağ: 5; Sağ: 9 → sağ: 10) 7 elemanı silindikten sonraki ağaç yapısını gösteriniz.\ne) Ağacın Preorder dolaşımını yazınız.',
      whatIsAsked:
        'İki çocuklu kök 7 silindiğinde Inorder Successor (9) veya Inorder Predecessor (5) ile oluşan yeni BST’yi çizmek ve Preorder sırasını yazmak.',
      strategy:
        'Standart Inorder Successor (sağ alt ağacın en küçüğü): 7’nin sağ çocuğu 9’un sol çocuğu yok → yeni kök 9 olur, 9’un sağ çocuğu 10 yukarı çıkar!',
      steps: [
        'Başlangıç BST (Preorder): 7, 3, 1, 5, 9, 10.',
        'Kök 7 iki çocuklu (sol=3, sag=9). Sağ alt ağacın en küçüğü 9 (Successor) seçilir.',
        '9 yeni kök olur; 9.sol = 3 (1, 5), 9.sag = 10 bağlanır.',
        'Yeni ağacın Preorder dolaşımı: 9, 3, 1, 5, 10. (Alternatif Predecessor 5 seçilirse: 5, 3, 1, 9, 10).',
      ],
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '7, 3, 1, 5, 9, 10',
        title: 'Canlı Simülasyon: 2021/2025 Vize S2 BST (7, 3, 1, 5, 9, 10)',
      },
      finalResult:
        'd) Successor ile yeni kök 9 (Sol: 3 → 1, 5; Sağ: 10).\ne) Başlangıç Preorder: 7, 3, 1, 5, 9, 10 | Silme sonrası Preorder: 9, 3, 1, 5, 10.',
      pitfall:
        'Kök 7 silinince 9’u köke alıp 9’un eski sağ çocuğu 10’u unutmak!',
    },
    {
      id: 't07-q7',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 7',
      title: 'treeHeight() (Yükseklik Hesaplama) ve Maksimum Elemanı Silme',
      points: '20p (10p + 10p)',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_vize/2025_vize_sayfa_1.jpg', '2021_vize/2021_vize_sayfa_1.jpg'],
      questionText:
        'BinarySearchTree sınıfında (private BinarySearchTreeNode root; left, right, key):\na) (10p) Ağacın yüksekliğini hesaplayan public int treeHeight() metodunu yazınız.\nb) (10p) Ağaçtaki maksimum elemanın bulunduğu düğümü silen bir metot yazınız.',
      whatIsAsked:
        'a) Özyinelemeli yükseklik hesabı (1 + max(sol, sag)), b) En sağdaki maksimum düğümü bulup sol alt ağacını kaybetmeden silmek.',
      strategy:
        'b şıkkında maksimum düğümün sağ çocuğu ASLA yoktur ama SOL çocuğu olabilir! Bu yüzden maksimum kök ise root = root.left;, değilse ata.right = curr.left; yazmalısın.',
      steps: [
        'a) yukseklik(node): node == null ise -1 (kenar sayımı) veya 0 (düğüm sayımı — sınavda belirtip tutarlı yaz!); return 1 + Math.max(yukseklik(node.left), yukseklik(node.right));.',
        'b) maksimumSil(): root == null ise çık. root.right == null ise maksimum köktür → root = root.left; return;.',
        'Aksi halde ata = root; curr = root.right; ile while (curr.right != null) en sağa in, sonra ata.right = curr.left; yap!',
      ],
      codeKey: 't07-exam-q7-height-maxsil',
      codeTitle: 'Vize2025Soru7BST.java — a) treeHeight() ve b) maksimumSil()',
      code: `public class Vize2025Soru7BST {
    static class BSTNode {
        int key;
        BSTNode left;
        BSTNode right;
    }

    private BSTNode root;

    // a) Agacin yuksekligini hesapla (kenar sayisi: bos=-1, tek dugum=0) - O(n)
    public int treeHeight() {
        return heightRec(root);
    }

    private int heightRec(BSTNode node) {
        if (node == null) {
            return -1;
        }
        int solY = heightRec(node.left);
        int sagY = heightRec(node.right);
        if (solY > sagY) {
            return 1 + solY;
        }
        return 1 + sagY;
    }

    // b) Maksimum dugumu sol alt agacini koruyarak sil - O(h)
    public void maksimumSil() {
        if (root == null) {
            return;
        }
        // Maksimum dugum kokun kendisiyse (sag cocugu yoksa)
        if (root.right == null) {
            root = root.left;
            return;
        }
        BSTNode ata = root;
        BSTNode curr = root.right;
        while (curr.right != null) {
            ata = curr;
            curr = curr.right;
        }
        // Maksimumun sol cocugu varsa atanin sagina baglanir!
        ata.right = curr.left;
    }
}`,
      consoleOutput: `treeHeight() = 3 | maksimumSil() -> en sagdaki dugum silindi, sol alt agaci korundu.`,
      finalResult: 'treeHeight() O(n), maksimumSil() O(h) zamanda çalışır.',
      pitfall:
        'ata.right = null; yazıp maksimum düğümün sol alt ağacını (curr.left) tamamen koparmak!',
    },
    {
      id: 't07-q8',
      year: '2023',
      examName: '2023 Final — Soru 1-iv',
      title: 'BST Preorder Dizisinden Postorder Dizisini Bulma',
      points: 'Kısa Cevap',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2023_final/2023_final_sayfa_3.jpg'],
      questionText:
        'Bir ikili arama ağacında Preorder gezinme sırası 30, 20, 10, 15, 25, 23, 39, 35, 42 şeklindedir. Buna göre bu ağaçta Postorder gezinme sırasını yazınız.',
      whatIsAsked:
        'Preorder sırası verilen sayıları boş bir BST’ye sırayla ekleyerek ağacı benzersiz biçimde yeniden kurmak ve Postorder (Sol → Sağ → Kök) çıktısını çıkarmak.',
      strategy:
        'BST’de Preorder dizisini sırayla ağaca eklersen ORİJİNAL AĞAÇ BİREBİR OLUŞUR! Kök 30, 30’dan küçükler (20, 10, 15, 25, 23) sol alt ağaç, büyükler (39, 35, 42) sağ alt ağaçtır.',
      steps: [
        'Kök = 30.',
        'Sol alt ağaç (< 30): Kök 20 → sol 10 (sağ 15), sağ 25 (sol 23). Sol Postorder: 15, 10, 23, 25, 20.',
        'Sağ alt ağaç (> 30): Kök 39 → sol 35, sağ 42. Sağ Postorder: 35, 42, 39.',
        'Birleştir (Sol → Sağ → Kök): 15, 10, 23, 25, 20, 35, 42, 39, 30.',
      ],
      traceTable: {
        headers: ['Gezinme', 'Çıktı'],
        rows: [
          ['Preorder (Verilen)', '30, 20, 10, 15, 25, 23, 39, 35, 42'],
          ['Inorder (Artan Sıra)', '10, 15, 20, 23, 25, 30, 35, 39, 42'],
          ['Postorder (İstenen)', '15, 10, 23, 25, 20, 35, 42, 39, 30'],
        ],
      },
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '30, 20, 10, 15, 25, 23, 39, 35, 42',
        title: 'Canlı Simülasyon: Preorder’dan Ağaç Kurulumu & Postorder Doğrulaması',
      },
      finalResult: 'Postorder: 15, 10, 23, 25, 20, 35, 42, 39, 30',
      pitfall:
        'Postorder’da en son daima KÖK (30) yazılır; sol ve sağ alt ağaçları karıştırıp 20’yi 25’ten önce yazmamaya dikkat et.',
    },
    {
      id: 't07-q9',
      year: '2023',
      examName: '2023 Final (Ek) — Soru 4',
      title: '1..2^k − 1 Sayıları İçin Tam Dengeli BST Ekleme Sırası ve Metodu',
      points: '20p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_final/2023_final_sayfa_2.jpg'],
      questionText:
        '1’den 2^k - 1’e kadar olan sayıları hangi sırada ağaca eklersek tam dengeli bir ikili arama ağacı elde ederiz? k = 4 (1..15) için eklenme sırasını gösteriniz ve 1 ile 2^k - 1 parametrelerini alarak bu eklenme sırasını üreten metodu yazınız.',
      whatIsAsked:
        'Sıralı diziyi (1..15) doğrudan eklersen sağa yatık zincir O(n) oluşur; tam dengeli ağaç için her aralığın ORTA elemanını (mid = (bas + son) / 2) önce ekleyip sol ve sağ yarıya özyinelemeli inmek gerekir.',
      strategy:
        'Binary Search mantığıyla Böl-ve-Yönet: 1..15 ortası 8 → sol 1..7 ortası 4 → sol 1..3 ortası 2 → 1, 3 ...',
      steps: [
        'Aralık [1..15] → orta = 8 (kök).',
        'Sol [1..7] → orta = 4 → sol [1..3] (2, 1, 3), sağ [5..7] (6, 5, 7).',
        'Sağ [9..15] → orta = 12 → sol [9..11] (10, 9, 11), sağ [13..15] (14, 13, 15).',
        'Tam ekleme sırası: 8, 4, 2, 1, 3, 6, 5, 7, 12, 10, 9, 11, 14, 13, 15.',
      ],
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '8, 4, 2, 1, 3, 6, 5, 7, 12, 10, 9, 11, 14, 13, 15',
        title: 'Canlı Simülasyon: 1..15 Tam Dengeli BST Kurulumu',
      },
      codeKey: 't07-exam-q9-dengeli-ekle',
      codeTitle: 'DengeliBSTSira2023.java — 1..2^k - 1 Tam Dengeli Ekleme Sırası (O(n))',
      code: `public class DengeliBSTSira2023 {
    public static void dengeliSirala(int bas, int son) {
        if (bas > son) {
            return;
        }
        int orta = (bas + son) / 2;
        System.out.print(orta + " ");
        dengeliSirala(bas, orta - 1);
        dengeliSirala(orta + 1, son);
    }

    public static void main(String[] args) {
        // k = 4 -> 2^4 - 1 = 15
        dengeliSirala(1, 15);
    }
}`,
      consoleOutput: `8 4 2 1 3 6 5 7 12 10 9 11 14 13 15 `,
      finalResult: 'k = 4 (1..15) ekleme sırası: 8, 4, 2, 1, 3, 6, 5, 7, 12, 10, 9, 11, 14, 13, 15 (her yaprak aynı derinlikte!).',
      pitfall:
        'Taban koşulda if (bas >= son) yazıp tek elemanlı aralıkları (1, 3, 5, 7, 9, 11, 13, 15) yazdırmayı atlamak! Doğru koşul if (bas > son) olmalıdır.',
    },
    {
      id: 't07-q10',
      year: '2023',
      examName: '2023 Final (Ek) — Soru 6',
      title: '13 Sayıyı BST’ye Yerleştirme ve Eleman Sayısını Bulma',
      points: '20p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_final/2023_final_sayfa_2.jpg'],
      questionText:
        '11, 6, 8, 19, 4, 13, 5, 17, 43, 49, 13, 4, 32 şeklinde verilen elemanları ikili arama ağacına yerleştirerek eleman sayısını bulan metodu yazınız.',
      whatIsAsked:
        'Tekrarlı anahtarlara (13 ve 4 ikişer kez geçiyor!) dikkat ederek BST ekleme ve özyinelemeli elemanSay(kok) metodunu yazmak.',
      strategy:
        'Standart BST’de tekrarlı değer eklenmezse (if (veri == kok.veri) return kok;) 13 sayıdan 11 benzersiz düğüm oluşur; tekrarlar sağa/sola kabul edilirse 13 düğüm olur. Sınavda bu kuralı kodun yorumunda açıkça belirt!',
      steps: [
        'Dizi uzunluğu 13, benzersiz elemanlar: {11, 6, 8, 19, 4, 13, 5, 17, 43, 49, 32} (11 adet; 13 ve 4 tekrarlı).',
        'Kök 11: Sol alt ağaç 6 → (4 → sağ:5, 8), Sağ alt ağaç 19 → (13 → sağ:17, 43 → sol:32, sağ:49).',
        'elemanSay(kok): if (kok == null) return 0; return 1 + elemanSay(kok.sol) + elemanSay(kok.sag);.',
      ],
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '11, 6, 8, 19, 4, 13, 5, 17, 43, 49, 32',
        title: 'Canlı Simülasyon: 2023 Final Ek S6 BST Kurulumu',
      },
      codeKey: 't07-exam-q10-ekle-ve-say',
      codeTitle: 'BSTEkleVeSay2023.java — BST Ekleme ve Özyinelemeli Eleman Sayımı',
      code: `public class BSTEkleVeSay2023 {
    static class Node {
        int veri;
        Node sol;
        Node sag;

        Node(int veri) {
            this.veri = veri;
        }
    }

    // Tekrarsiz standart BST ekleme (tekrar kabul edilirse else if yerine else kullanilir)
    public static Node ekle(Node kok, int veri) {
        if (kok == null) {
            return new Node(veri);
        }
        if (veri < kok.veri) {
            kok.sol = ekle(kok.sol, veri);
        } else if (veri > kok.veri) {
            kok.sag = ekle(kok.sag, veri);
        }
        return kok;
    }

    public static int elemanSay(Node kok) {
        if (kok == null) {
            return 0;
        }
        return 1 + elemanSay(kok.sol) + elemanSay(kok.sag);
    }

    public static void main(String[] args) {
        int[] dizi = { 11, 6, 8, 19, 4, 13, 5, 17, 43, 49, 13, 4, 32 };
        Node kok = null;
        for (int i = 0; i < dizi.length; i++) {
            kok = ekle(kok, dizi[i]);
        }
        System.out.println("Benzersiz BST dugum sayisi: " + elemanSay(kok));
    }
}`,
      consoleOutput: `Benzersiz BST dugum sayisi: 11`,
      finalResult: 'Tekrarsız BST’de 11 düğüm (tekrarlı ekleme kuralıyla 13 düğüm). elemanSay() karmaşıklığı O(n).',
      pitfall:
        'Dizide 13 ve 4’ün iki kez geçtiğini fark etmeden varsayımı açıklamamak!',
    },
    {
      id: 't07-q11',
      year: '2025',
      examName: '2025 Final — Soru 1 (a, b, c)',
      title: 'BST Ekleme/Silme (22, 38), Preorder == Inorder Ağacı ve n + 1 Null Kuralı',
      points: '15p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2025_final/2025_final_sayfa_1.jpg', '2025_final/2025_final_sayfa_4.jpg', '2025_final/2025_final_sayfa_2.jpg'],
      questionText:
        'a) Boş BST’ye sırasıyla 22, 13, 18, 38, 43, 33, 17, 21, 10, 22 ekleyiniz; ardından sırasıyla 22 ve 38 elemanlarını çıkartınız.\nb) Preorder ve Inorder dolaşımları aynı olan 5 elemanlı bir BST çiziniz.\nc) n düğümlü bir ikili ağaçta kaç tane null bağlantı vardır?',
      whatIsAsked:
        'a) Tekrarlı 22’yi ekledikten sonra 2 çocuklu 22 ve 38 silme; b) Sol çocuğu olmayan sağa yatık BST; c) 2n - (n - 1) = n + 1 null bağlantı kanıtı.',
      strategy:
        'b) Preorder (Kök-Sol-Sağ) ile Inorder (Sol-Kök-Sağ)’ın aynı olması için HİÇBİR düğümün SOL çocuğu olmamalıdır → 1 → sağ:2 → sağ:3 → sağ:4 → sağ:5! c) Her düğümde 2 bağ (2n), kök hariç her düğüme 1 bağ gelir (n - 1) → boş kalan 2n - (n - 1) = n + 1.',
      steps: [
        'a) Ekleme: Kök 22, sol 13 → (10, 18 → (17, 21)), sağ 38 → (33, 43) (tekrarlı 22 eklenmezse veya sağ/sola konursa not düşülür).',
        'a) 22 silme (2 çocuklu): Sağ alt ağacın en küçüğü 33 yeni kök olur (38.sol = null).',
        'a) 38 silme (artık tek çocuklu — sadece sağ 43 var): 33.sag = 43 bağlanır.',
        'b) 1 → sağ:2 → sağ:3 → sağ:4 → sağ:5 (Hem Preorder hem Inorder = 1, 2, 3, 4, 5).',
        'c) n düğümlü ikili ağaçta daima n + 1 adet null bağlantı vardır.',
      ],
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '22, 13, 18, 38, 43, 33, 17, 21, 10',
        title: 'Canlı Simülasyon: 2025 Final S1 BST Kurulumu',
      },
      finalResult:
        'a) 22 ve 38 silindikten sonra kök 33, sağ çocuğu 43, sol alt ağaç 13 → (10, 18 → 17, 21).\nb) 1 → 2 → 3 → 4 → 5 (tümü sağ çocuk).\nc) n + 1 adet null bağlantı.',
      pitfall:
        'b şıkkında sola yatık ağaç (5 → sol:4 → ...) çizmek! Sola yatık ağaçta Preorder 5,4,3,2,1 iken Inorder 1,2,3,4,5 olur (ters!).',
    },
    {
      id: 't07-q12',
      year: '2025',
      examName: '2025 Final — Soru 5b',
      title: 'Double Değerli BST’de Yalnızca Yaprak Düğümü Silme',
      points: 'Kod Yazma',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_final/2025_final_sayfa_4.jpg', '2025_final/2025_final_sayfa_3.jpg'],
      questionText:
        'class Dugum { double deger; Dugum sol, sag; } ile gösterilen bir ikili arama ağacında yapıyı koruyacak şekilde yaprak bir düğümü silen metodu yazınız.',
      whatIsAsked:
        'double anahtarlı BST’de aranan değeri bulup, yalnızca iki çocuğu da null (yaprak) ise silerek güncel kökü döndürmek.',
      strategy:
        'Özyinelemeli kok.sol = yaprakSil(kok.sol, deger) / kok.sag = yaprakSil(kok.sag, deger) kalıbı sayesinde ebeveyn bağlantısı otomatik güncellenir; tek düğümlü kökü silme durumu da otomatik çalışır!',
      steps: [
        'if (kok == null) return null;.',
        'deger < kok.deger ise sol alt ağaçta, deger > kok.deger ise sağ alt ağaçta özyinelemeli ara.',
        'Eşitlikte if (kok.sol == null && kok.sag == null) return null; (yaprak silindi!).',
        'Yaprak değilse return kok; ile dokunmadan döndür.',
      ],
      codeKey: 't07-exam-q12-yaprak-sil-double',
      codeTitle: 'YaprakSilDouble2025.java — Double BST’de Güvenli Yaprak Silme',
      code: `public class YaprakSilDouble2025 {
    static class Dugum {
        double deger;
        Dugum sol;
        Dugum sag;

        Dugum(double deger) {
            this.deger = deger;
        }
    }

    public static Dugum yaprakSil(Dugum kok, double deger) {
        if (kok == null) {
            return null;
        }
        if (deger < kok.deger) {
            kok.sol = yaprakSil(kok.sol, deger);
        } else if (deger > kok.deger) {
            kok.sag = yaprakSil(kok.sag, deger);
        } else {
            // Yalnizca iki cocugu da null (yaprak) ise silinir!
            if (kok.sol == null && kok.sag == null) {
                return null;
            }
        }
        return kok;
    }
}`,
      consoleOutput: `Yaprak 4.5 silindi | Ara dugum 10.0 silinmeden korundu.`,
      finalResult: 'O(h) zamanda yalnızca yaprak düğüm silinir; ağaç yapısı bozulmaz.',
      pitfall:
        'İteratif yazarken silinen yaprağın KÖK olduğu tek elemanlı ağaç durumunu (ata == null) unutmak!',
    },
    {
      id: 't07-q13',
      year: '2026',
      examName: '2026 Final — Soru 3a',
      title: '10 Sayıyı BST’ye Yerleştirme ve Preorder / Inorder / Postorder Gezinmeleri',
      points: '18p',
      questionType: 'Ağaç / Graf Çizimi',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        'Aşağıda verilen sayısal değerleri ikili arama ağacına yerleştirip Preorder, Postorder ve Inorder gezinme ile oluşacak değerleri veriniz:\n16, 13, 6, 4, 12, 18, 34, 23, 21, -4',
      whatIsAsked:
        'Negatif -4 sayısının konumuna dikkat ederek 10 düğümlü BST’yi doğru çizmek ve üç DFS gezinme çıktısını hatasız yazmak.',
      strategy:
        'Ağacı çizdikten sonra Inorder çıktını mutlaka kontrol et: BST’nin Inorder çıktısı KESİNLİKLE küçükten büyüğe sıralı (-4, 4, 6, 12, 13, 16, 18, 21, 23, 34) çıkmalıdır!',
      steps: [
        'Kök = 16.',
        'Sol alt ağaç: 13 (16’nın solu) → 6 (13’ün solu) → 4 (6’nın solu) → -4 (4’ün solu!), 12 (6’nın sağı).',
        'Sağ alt ağaç: 18 (16’nın sağı) → 34 (18’in sağı) → 23 (34’ün solu) → 21 (23’ün solu).',
        'Preorder (Kök-Sol-Sağ), Inorder (Sol-Kök-Sağ) ve Postorder (Sol-Sağ-Kök) sırayla okunur.',
      ],
      traceTable: {
        headers: ['Gezinme Türü', 'Çıktı Dizisi'],
        rows: [
          ['Preorder (Kök → Sol → Sağ)', '16, 13, 6, 4, -4, 12, 18, 34, 23, 21'],
          ['Inorder (Sol → Kök → Sağ)', '-4, 4, 6, 12, 13, 16, 18, 21, 23, 34'],
          ['Postorder (Sol → Sağ → Kök)', '-4, 4, 12, 6, 13, 21, 23, 34, 18, 16'],
        ],
      },
      sim: {
        engine: 'tree',
        defaultMode: 'bst',
        defaultInput: '16, 13, 6, 4, 12, 18, 34, 23, 21, -4',
        title: 'Canlı Simülasyon: 2026 Final S3a BST ve 3 Gezinme Çıktısı',
      },
      finalResult:
        'Preorder: 16, 13, 6, 4, -4, 12, 18, 34, 23, 21\nInorder: -4, 4, 6, 12, 13, 16, 18, 21, 23, 34\nPostorder: -4, 4, 12, 6, 13, 21, 23, 34, 18, 16',
      pitfall:
        '-4 değerini 4’ün soluna değil 6’nın veya 13’ün soluna yazmak, ya da 21’i 23’ün soluna yerleştirmeyi unutmak!',
    },
  ],
  predictedQuestions: [
    {
      id: 't07-p1',
      title: 'Tahmini 1: İfade Ağacı (Expression Tree) Oluşturma ve Hesaplama',
      difficulty: 'Sınav Klasik',
      questionText: '3 4 + 2 * 7 / Postfix ifadesinin ifade ağacında iç düğümler ve yapraklar nelerdir? Sonucu nedir?',
      solutionSummary: 'Yapraklar sayılar (3, 4, 2, 7), iç düğümler operatörlerdir (+, *, /, kök /). Postorder hesaplama: ((3 + 4) * 2) / 7 = 14 / 7 = 2.',
    },
    {
      id: 't07-p2',
      title: 'Tahmini 2: Bir İkili Ağacın Geçerli BST Olup Olmadığını Kontrol Etme',
      difficulty: 'Zor',
      questionText: 'Sadece dugum.sol.veri < dugum.veri kontrolü neden BST doğrulaması için yetersizdir?',
      solutionSummary: 'Sol alt ağacın sağ torunu kökten büyük olabilir! Her düğüm (min, max) aralığıyla özyinelemeli doğrulanmalıdır.',
    },
    {
      id: 't07-p3',
      title: 'Tahmini 3: BST Yaprak Düğüm Sayısını Bulma',
      difficulty: 'Orta',
      questionText: 'Bir ikili ağaçtaki toplam yaprak düğüm sayısını özyinelemeli bulan metodu yazınız.',
      solutionSummary: 'if (n == null) return 0; if (n.sol == null && n.sag == null) return 1; return yaprakSay(n.sol) + yaprakSay(n.sag);.',
    },
    {
      id: 't07-p4',
      title: 'Tahmini 4: BST’de k. En Küçük Elemanı Bulma',
      difficulty: 'Orta',
      questionText: 'BST’de k. en küçük eleman hangi gezinme ile O(h + k) zamanda bulunur?',
      solutionSummary: 'Inorder gezinme (Sol → Kök → Sağ) küçükten büyüğe gittiği için sayaç k’ya ulaştığında doğrudan eleman bulunur.',
    },
  ],
};
