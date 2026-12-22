import { TopicData } from '../../types';

export const topic03: TopicData = {
  id: '03-doubly-circular',
  number: '03',
  shortTitle: 'Çift Yönlü & Dairesel Liste',
  title: '03. Çift Yönlü ve Dairesel Bağlı Listeler',
  examWeight: 'Yüksek (6 Çıkmış Soru)',
  ready: true,
  overview:
    'Tek yönlü bağlı listelerde geriye gidemediğimiz için sondan silme ve önceki düğüme ulaşma O(n) maliyetliydi. Çift yönlü bağlı liste her düğüme bir `geri` (prev) bağlantısı ekleyerek iki yönlü hareketi O(1) yapar; dairesel bağlı listeler ise `null` sonlandırıcıyı kaldırıp son düğümü başa bağlayarak kesintisiz döngüsel yapılar (Round-Robin, müzik çalar, Josephus) kurar. Bu bölümde Çift Yönlü, Tek Yönlü Dairesel ve Çift Yönlü Dairesel listelerin tamamını 3 canlı simülatör ve 8 kapsamlı Java koduyla öğreneceksiniz.',
  concepts: [
    {
      id: 't03-c1',
      title: '1. Çift Yönlü Bağlı Liste (Doubly Linked List) ve 4 Referans Kuralı',
      summary:
        'Çift yönlü bağlı listede her düğüm üç alandan oluşur: `veri` (data), bir sonraki düğümün adresi (`ileri` / next) ve bir önceki düğümün adresi (`geri` / prev). Baş düğümün geri bağı (`bas.geri`) ve son düğümün ileri bağı (`son.ileri`) daima `null` olur. Bu simetrik yapı sayesinde sondan silme artık O(n) değil, `son = son.geri` ile O(1) zamanlıdır.',
      analogy:
        'Çift yönlü bağlı listeyi web tarayıcınızın "Geri ←" ve "İleri →" geçmişi gibi düşünün:\n• Bulunduğunuz sayfadan tek tıkla bir önceki sayfaya (`curr.geri`) veya bir sonraki sayfaya (`curr.ileri`) geçebilirsiniz.\n• Tek yönlü listede sadece "İleri" tuşu varken, çift yönlü listede iki yön de açıktır — bedeli ise her düğümde 1 ekstra referans (bellek ek yükü) saklamak ve ekleme/silmede 4 bağlantıyı eksiksiz güncellemektir.',
      glossary: [
        {
          term: '4 Referans Kuralı (GeeksforGeeks)',
          def: 'İki düğüm (M ile M.ileri) arasına yeni bir P düğümü eklerken hem yeni düğümün 2 bağı (`P.ileri`, `P.geri`) hem de komşularının 2 bağı (`M.ileri.geri`, `M.ileri`) güncellenmelidir.',
        },
        {
          term: 'Güncelleme Sırası Değişmezi',
          def: '`M.ileri = P;` ataması mutlaka EN SON yapılmalıdır! Önce yapılırsa eski sağ komşuya (`M.ileri`) erişim kaybolur ve 4. bağlantı (`eskiSag.geri = P`) kurulamaz.',
        },
        {
          term: 'Sondan Silme O(1)',
          def: 'Tek yönlü listede sondan bir önceki düğümü bulmak için O(n) yürümek gerekirdi; çift yönlüde `son.geri` doğrudan bir önceki düğümü verdiği için O(1)’dir.',
        },
        {
          term: 'Sentinel / Dummy Düğüm (Open Data Structures DLList)',
          def: 'Veri tutmayan sabit bir baş/son bekçi düğümü kullanmak, boş liste ve baş/son sınır `if` kontrollerini tamamen ortadan kaldırır.',
        },
      ],
      table: {
        headers: ['Özellik / İşlem', 'Tek Yönlü', 'Çift Yönlü', 'Tek Yönlü Dairesel', 'Çift Yönlü Dairesel'],
        rows: [
          ['Düğüm Bağı Sayısı', '1 (`ileri`)', '2 (`ileri`, `geri`)', '1 (`ileri`)', '2 (`ileri`, `geri`)'],
          ['`null` Bağlantısı', 'son.ileri = null', 'bas.geri & son.ileri', 'YOK (`son.ileri == bas`)', 'YOK (tam çift halka)'],
          ['Geriye Gezinme', 'Yok', 'Var (O(1) adım)', 'Yok', 'Var (O(1) adım)'],
          ['Sondan Silme (tail ile)', 'O(n)', 'O(1)', 'O(n)', 'O(1) (tail bile gerekmez: `head.geri`)'],
          ['Gezinme Döngüsü', 'while (t != null)', 'while (t != null)', 'do { ... } while (t != bas)', 'do { ... } while (t != bas)'],
        ],
      },
      workedExample: {
        title: 'Elazığ ⇄ Ankara ⇄ Malatya Listesinde Ankara ile Malatya Arasına Konya Ekleme',
        scenario: 'M = Ankara, M.ileri = Malatya, yeni düğüm P = Konya olsun. 4 bağlantının güvenli güncelleme sırası:',
        table: {
          headers: ['Adım', 'Kod Satırı', 'Etki'],
          rows: [
            ['1', 'P.ileri = M.ileri;', 'Konya’nın ileri oku Malatya’yı gösterir'],
            ['2', 'P.geri = M;', 'Konya’nın geri oku Ankara’yı gösterir'],
            ['3', 'M.ileri.geri = P;', 'Malatya’nın geri oku artık Konya’yı gösterir (EN ÇOK UNUTULAN!)'],
            ['4', 'M.ileri = P;', 'Ankara’nın ileri oku Konya’ya çevrilir → Zincir tamam!'],
          ],
        },
        conclusion:
          '3. adım unutulursa ileri yürüyüş doğru görünür (Elazığ→Ankara→Konya→Malatya), ama geri yürüyüşte Malatya’dan doğrudan Ankara’ya atlanır ve Konya kaybolur!',
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'doubly',
        defaultInput: '10, 20, 30, 40',
      },
      codeKey: 't03-doubly-core',
      codeTitle: 'CiftYonluListeTam.java — Başa, Sona, Araya Ekleme (4 Referans) ve Tüm Silmeler',
      code: `public class CiftYonluListeTam {
    static class Node {
        String veri;
        Node ileri;
        Node geri;

        Node(String veri) {
            this.veri = veri;
            this.ileri = null;
            this.geri = null;
        }
    }

    Node bas;
    Node son;

    public void basaEkle(String veri) {
        Node yeni = new Node(veri);
        if (bas == null) {
            bas = yeni;
            son = yeni;
            return;
        }
        yeni.ileri = bas;
        bas.geri = yeni;
        bas = yeni;
    }

    public void sonaEkle(String veri) {
        Node yeni = new Node(veri);
        if (bas == null) {
            bas = yeni;
            son = yeni;
            return;
        }
        son.ileri = yeni;
        yeni.geri = son;
        son = yeni;
    }

    // M dugumunun sagina P dugumu ekleme (4 Referans Kurali)
    public void saginaEkle(Node M, String yeniVeri) {
        if (M == null) {
            return;
        }
        Node P = new Node(yeniVeri);
        P.ileri = M.ileri;      // 1. baglanti
        P.geri = M;             // 2. baglanti
        if (M.ileri != null) {
            M.ileri.geri = P;   // 3. baglanti (ASLA UNUTMA!)
        } else {
            son = P;            // M son dugum idiyse yeni son P olur
        }
        M.ileri = P;            // 4. baglanti (En son guncellenir)
    }

    // Sondan silme - Cift yonlu listede O(1)!
    public void sondanSil() {
        if (son == null) {
            return;
        }
        if (bas == son) {
            bas = null;
            son = null;
            return;
        }
        son = son.geri;
        son.ileri = null;
    }

    // Verilen herhangi bir dugumu silme (Bas, Son veya Ara) - O(1)
    public void dugumSil(Node hedef) {
        if (bas == null || hedef == null) {
            return;
        }
        if (hedef == bas) {
            bas = bas.ileri;
            if (bas != null) {
                bas.geri = null;
            } else {
                son = null;
            }
            return;
        }
        if (hedef == son) {
            son = son.geri;
            son.ileri = null;
            return;
        }
        hedef.geri.ileri = hedef.ileri;
        hedef.ileri.geri = hedef.geri;
    }

    public void ileriVeGeriYazdir() {
        System.out.print("Ileri: ");
        Node t = bas;
        while (t != null) {
            System.out.print(t.veri + " <-> ");
            t = t.ileri;
        }
        System.out.println("null");

        System.out.print("Geri : ");
        t = son;
        while (t != null) {
            System.out.print(t.veri + " <-> ");
            t = t.geri;
        }
        System.out.println("null");
    }

    public static void main(String[] args) {
        CiftYonluListeTam l = new CiftYonluListeTam();
        l.sonaEkle("Elazig");
        l.sonaEkle("Ankara");
        l.sonaEkle("Malatya");
        l.saginaEkle(l.bas.ileri, "Konya");
        l.ileriVeGeriYazdir();
    }
}`,
      consoleOutput: `Ileri: Elazig <-> Ankara <-> Konya <-> Malatya <-> null
Geri : Malatya <-> Konya <-> Ankara <-> Elazig <-> null`,
      extraCodes: [
        {
          codeKey: 't03-aci-sinus-listesi',
          codeTitle: 'AciSinusListesi.java — 2023 Vize-A S5 (0–180 Baştan İleri, 181–360 Sondan Geri)',
          code: `public class AciSinusListesi {
    static class AciNode {
        int derece;
        double sinus;
        AciNode ileri;
        AciNode geri;

        AciNode(int derece) {
            this.derece = derece;
            this.sinus = Math.sin(Math.toRadians(derece));
        }
    }

    AciNode bas;
    AciNode son;

    public void doldur0to360() {
        for (int d = 0; d <= 360; d++) {
            AciNode yeni = new AciNode(d);
            if (bas == null) {
                bas = yeni;
                son = yeni;
            } else {
                son.ileri = yeni;
                yeni.geri = son;
                son = yeni;
            }
        }
    }

    // Hedef 0..180 ise bastan ileri, 181..360 ise sondan geri yuruyerek yazdirir
    public void hedefeKadarYazdir(int hedefAci) {
        if (hedefAci < 0 || hedefAci > 360) {
            return;
        }
        if (hedefAci <= 180) {
            AciNode t = bas;
            while (t != null && t.derece <= hedefAci) {
                System.out.println(t.derece + " deg -> sin = " + t.sinus);
                t = t.ileri;
            }
        } else {
            AciNode t = son;
            while (t != null && t.derece >= hedefAci) {
                System.out.println(t.derece + " deg -> sin = " + t.sinus);
                t = t.geri;
            }
        }
    }
}`,
          consoleOutput: `hedefAci=358 icin: 360 -> 359 -> 358 (sadece 3 adimda sondan geri!)`,
        },
      ],
      examFocus: {
        patterns: [
          '2025 Final S3 (25p): Şehir listesinde ara silme, sondan silme ve 4 referanslı araya ekleme.',
          '2023 Vize-A S5 (25p): 0–360 açı listesinde hangi uca yakınsa o uçtan (`bas` veya `son`) yürüyerek arama/yazdırma.',
        ],
        pitfalls: [
          'Araya eklemede `M.ileri.geri = P;` satırını unutmak (2025 Final basılı çözümündeki ünlü hata!).',
          'Baştan veya sondan silmede liste 1 elemanlıysa diğer ucun (`bas` veya `son`) da `null` yapılması gerektiğini atlamak.',
        ],
      },
    },
    {
      id: 't03-c2',
      title: '2. İleri Çift Yönlü Teknikler: İki Uçtan Yürüme, Ters Çevirme ve Düğüm Takası (Swap)',
      summary:
        'Hem `bas` hem `son` referansına sahip olmak çift yönlü listede çok şık O(n) algoritmalar üretir: eleman sayısını bilmeden ortadaki elemanı bulmak, palindrom kontrolü yapmak, listeyi yeni düğüm açmadan yerinde ters çevirmek ve veri kopyalamadan iki düğümü referanslarıyla takas (swap) etmek.',
      howItWorks: [
        'İki Uçtan Ortaya Yürüme (`ortaElemanBul`): `sol = bas`, `sag = son`. Döngü koşulu `while (sol != sag && sol.ileri != sag)` olmalıdır! Tek sayıda elemanda `sol == sag` olduğunda, çift sayıda elemanda ise `sol.ileri == sag` (yan yana) olduğunda durur.',
        'Yerinde Ters Çevirme: Her düğümde `ileri` ve `geri` oklarını takas edin (`temp = curr.geri; curr.geri = curr.ileri; curr.ileri = temp;`), ardından bir sonraki düğüm artık `curr.geri` olduğundan `curr = curr.geri;` ile ilerleyin; sonda `bas` ve `son` yer değiştirir.',
        'Referans Takası (Swap — 2021/2025 Vize S8c): Takas edilecek `head` ve `M` düğümleri BİTİŞİK (`head.ileri == M`) ise genel takas kodu `M.ileri = M` sonsuz döngüsü üretir! Bu yüzden bitişik durum mutlaka ayrı `if` bloğunda ele alınmalıdır.',
      ],
      workedExample: {
        title: 'Çift Sayıda Elemanlı [10 ⇄ 20 ⇄ 30 ⇄ 40] Listesinde İki Uçtan Yürüme',
        scenario: 'Sadece `sol != sag` yazılırsa ne olur? `sol != sag && sol.ileri != sag` ile karşılaştıralım:',
        table: {
          headers: ['Adım', 'sol', 'sag', 'sol != sag', 'sol.ileri != sag', 'Karar'],
          rows: [
            ['Başlangıç', '10', '40', 'true', 'true (20 != 40)', 'İlerle: sol=20, sag=30'],
            ['1. Adım', '20', '30', 'true', 'FALSE (30 == 30!)', 'DUR! Çift sayıda orta bulundu (20)'],
            ['Hatalı Kod', '30', '20', 'true (!)', '—', 'Çapraz geçtiler → Sonsuz döngü / NPE!'],
          ],
        },
        conclusion: '`sol.ileri != sag` koşulu, çift elemanlı listelerde iki işaretçinin birbirini çapraz geçmesini önler.',
      },
      codeKey: 't03-ileri-cift-yonlu',
      codeTitle: 'CiftYonluIleri.java — İki Uçtan Orta Bulma, Palindrom ve Yerinde Ters Çevirme',
      code: `public class CiftYonluIleri {
    static class Node {
        int veri;
        Node ileri;
        Node geri;

        Node(int veri) {
            this.veri = veri;
        }
    }

    // 2024 Vize S7: Eleman sayisini bilmeden iki uctan yuruyerek orta bulma
    public static int ortaElemanBul(Node bas, Node son) {
        if (bas == null) {
            throw new IllegalArgumentException("Liste bos!");
        }
        Node sol = bas;
        Node sag = son;
        while (sol != sag && sol.ileri != sag) {
            sol = sol.ileri;
            sag = sag.geri;
        }
        return sol.veri;
    }

    // Cift yonlu listenin palindrom olup olmadigini O(n) zamanda kontrol eder
    public static boolean palindromMu(Node bas, Node son) {
        if (bas == null) {
            return true;
        }
        Node sol = bas;
        Node sag = son;
        while (sol != sag && sol.geri != sag) {
            if (sol.veri != sag.veri) {
                return false;
            }
            sol = sol.ileri;
            sag = sag.geri;
        }
        return true;
    }

    // Cift yonlu listeyi O(1) ek bellekle yerinde ters cevirme
    public static Node tersCevir(Node bas) {
        Node curr = bas;
        Node yeniBas = null;
        while (curr != null) {
            Node eskiGeri = curr.geri;
            curr.geri = curr.ileri;
            curr.ileri = eskiGeri;
            yeniBas = curr;
            curr = curr.geri; // Oklar terslendigi icin sonraki dugum artik curr.geri!
        }
        return yeniBas;
    }
}`,
      consoleOutput: `Orta [10,20,30,40]: 20 | Palindrom [1,2,3,2,1]: true | Ters: 40<->30<->20<->10`,
      examFocus: {
        patterns: [
          '2024 Vize (1) S7: `bas` ve `son` ile eleman sayısını bilmeden ortadaki elemanı bulma.',
          '2021 & 2025 Vize S8c: `head` ve `M` düğümlerini veri kopyalamadan referanslarıyla takas etme (swap).',
        ],
        pitfalls: [
          'Yerinde ters çevirmede okları değiştirdikten sonra `curr = curr.ileri;` yazmak! Eski ileri düğüm artık `curr.geri` konumundadır.',
          'Swap sorusunda `head.ileri == M` bitişik durumunu unutmak.',
        ],
      },
    },
    {
      id: 't03-c3',
      title: '3. Tek Yönlü Dairesel Bağlı Liste (Singly Circular Linked List — SCLL)',
      summary:
        'Tek yönlü dairesel bağlı listede son düğümün `ileri` referansı `null` yerine baş düğümü (`bas`) gösterir. Böylece listenin sonuna gelindiğinde otomatik olarak başa dönülür. Her düğümden başlayarak listenin tamamı gezilebilir; ancak durma koşulu `null` olmadığı için gezinme döngüsü mutlaka `do-while (temp != bas)` ile yazılır.',
      analogy:
        'Tek yönlü dairesel listeyi işletim sistemindeki Round-Robin CPU zamanlayıcısı veya bir dönme dolap gibi düşünün:\n• Her işleme sırayla belirli bir zaman dilimi verilir; son işlemden sonra sistem durmaz, tekrar ilk işleme döner.\n• Eğer bir kişi dönme dolaptan inerse (silme), ondan önceki koltuk doğrudan bir sonrakine bağlanır ve çember kopmaz.',
      glossary: [
        {
          term: 'Tek Elemanlı Dairesel Durum (`bas.ileri == bas`)',
          def: 'Dairesel listede tek düğüm varsa kendi kendini gösterir. Silme ve ekleme kodlarında bu durum mutlaka özel olarak kontrol edilmelidir (Medium / GfG Edge Case).',
        },
        {
          term: 'do-while Zorunluluğu',
          def: '`temp = bas` ile başladığımızda `while (temp != bas)` koşulu en baştan FALSE olur ve döngü hiç çalışmaz! Bu yüzden en az 1 kez çalışıp sonra `temp != bas` kontrol eden `do-while` kullanılır.',
        },
        {
          term: 'Josephus Problemi',
          def: 'Çemberdeki n kişiden her k. kişi elenirken son kalanı bulan klasik dairesel bağlı liste uygulamasıdır.',
        },
      ],
      workedExample: {
        title: 'Tek Yönlü Dairesel Listede [10 → 20 → 30 → (10)] Baştan Silme',
        scenario: 'Baş düğüm `10` silinirken yalnızca `bas = bas.ileri` yapmak NEDEN YETMEZ?',
        table: {
          headers: ['Adım', 'İşlem', 'Halka Durumu'],
          rows: [
            ['1', 'Tek eleman mı? (`bas.ileri == bas`)', 'Hayır (3 eleman var)'],
            ['2', 'Son düğümü (`son`) bul veya `son` referansını kullan', 'son = 30 (`30.ileri == 10`)'],
            ['3', 'bas = bas.ileri (yeni bas = 20)', 'bas = 20 (ama 30 hala silinen 10’u gösteriyor!)'],
            ['4', 'son.ileri = bas (30.ileri = 20)', 'Halka onarıldı: 20 → 30 → (20)!'],
          ],
        },
        conclusion: '4. adım unutulursa `30.ileri` hâlâ silinen `10` düğümüne bağlı kalır ve sonraki gezinmede sonsuz döngüye girer!',
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'circular',
        defaultInput: '10, 20, 30, 40',
      },
      codeKey: 't03-circular-core',
      codeTitle: 'TekYonluDairesel.java — Başa/Sona Ekleme, Silme ve do-while Gezinme',
      code: `public class TekYonluDairesel {
    static class Node {
        int veri;
        Node ileri;

        Node(int veri) {
            this.veri = veri;
            this.ileri = null;
        }
    }

    Node bas;
    Node son;

    // Basa Ekleme - O(1) (son referansi sayesinde)
    public void basaEkle(int veri) {
        Node yeni = new Node(veri);
        if (bas == null) {
            bas = yeni;
            son = yeni;
            yeni.ileri = yeni; // Tek eleman kendi kendini gosterir
            return;
        }
        yeni.ileri = bas;
        bas = yeni;
        son.ileri = bas; // Halka kapatilir
    }

    // Sona Ekleme - O(1)
    public void sonaEkle(int veri) {
        Node yeni = new Node(veri);
        if (bas == null) {
            bas = yeni;
            son = yeni;
            yeni.ileri = yeni;
            return;
        }
        son.ileri = yeni;
        son = yeni;
        son.ileri = bas; // Yeni son dugum basi gosterir
    }

    // Bastan Silme - O(1)
    public void bastanSil() {
        if (bas == null) {
            return;
        }
        if (bas == son) { // Tek eleman varsa
            bas = null;
            son = null;
            return;
        }
        bas = bas.ileri;
        son.ileri = bas; // Son dugum yeni basi gostermeli!
    }

    // do-while ile sonsuz dongusuz yazdirma
    public void yazdir() {
        if (bas == null) {
            System.out.println("Liste bos");
            return;
        }
        Node temp = bas;
        do {
            System.out.print(temp.veri + " -> ");
            temp = temp.ileri;
        } while (temp != bas);
        System.out.println("(bas:" + bas.veri + ")");
    }

    public static void main(String[] args) {
        TekYonluDairesel d = new TekYonluDairesel();
        d.sonaEkle(10);
        d.sonaEkle(20);
        d.sonaEkle(30);
        d.basaEkle(5);
        d.yazdir();
        d.bastanSil();
        d.yazdir();
    }
}`,
      consoleOutput: `5 -> 10 -> 20 -> 30 -> (bas:5)
10 -> 20 -> 30 -> (bas:10)`,
      extraCodes: [
        {
          codeKey: 't03-josephus',
          codeTitle: 'JosephusDairesel.java — Tek Yönlü Dairesel Liste ile Josephus Problemi',
          code: `public class JosephusDairesel {
    // n kisilik cemberde her k. kisi elenir, son kalan kisi doner
    public static int sonKalan(int n, int k) {
        TekYonluDairesel halka = new TekYonluDairesel();
        for (int i = 1; i <= n; i++) {
            halka.sonaEkle(i);
        }

        TekYonluDairesel.Node curr = halka.bas;
        TekYonluDairesel.Node prev = halka.son;

        while (curr.ileri != curr) {
            for (int say = 1; say < k; say++) {
                prev = curr;
                curr = curr.ileri;
            }
            // curr elenir
            prev.ileri = curr.ileri;
            curr = prev.ileri;
        }
        return curr.veri;
    }

    public static void main(String[] args) {
        System.out.println("n=7, k=3 icin hayatta kalan: " + sonKalan(7, 3));
    }
}`,
          consoleOutput: `n=7, k=3 icin hayatta kalan: 4`,
        },
      ],
      examFocus: {
        patterns: [
          'Dairesel listede sonsuz döngüye girmeden gezinme (`do-while`) ve eleman sayma.',
          'Tek elemanlı dairesel listede (`bas.ileri == bas`) silme kontrolü.',
        ],
        pitfalls: [
          '`while (temp != null)` yazmak! Dairesel listede hiç `null` yoktur, program anında sonsuz döngüye girer.',
          'Baştan silme veya başa ekleme sonrasında `son.ileri = bas;` güncellemesini unutmak.',
        ],
      },
    },
    {
      id: 't03-c4',
      title: '4. Çift Yönlü Dairesel Bağlı Liste (Doubly Circular Linked List — DCLL)',
      summary:
        'Çift yönlü dairesel bağlı liste, tüm bağlı liste türlerinin en güçlü ve simetrik halidir: son düğümün `ileri` bağı başı (`tail.ileri == head`), baş düğümün `geri` bağı ise sonu (`head.geri == tail`) gösterir. Hiç `null` referansı yoktur. En büyük avantajı, ayrıca `tail` değişkeni tutmasanız bile `head.geri` ile son düğüme doğrudan O(1) erişebilmenizdir!',
      analogy:
        'Müzik çalarınızda "Listeyi Tekrarla (Loop)" açıkken şarkı dinlediğinizi düşünün:\n• Son şarkıda "İleri" tuşuna basınca 1. şarkıya geçersiniz (`tail.ileri == head`).\n• 1. şarkıda "Geri" tuşuna basınca anında son şarkıya atlarsınız (`head.geri == tail`)!\n• Çalma listesinden herhangi bir şarkıyı çıkarmak için sadece sağındaki ve solundaki iki şarkıyı birbirine bağlamanız yeterlidir (`hedef.geri.ileri = hedef.ileri; hedef.ileri.geri = hedef.geri;`).',
      workedExample: {
        title: 'Sadece head ile Çift Yönlü Dairesel Listede O(1) Sona Ekleme (4 Bağlantı)',
        scenario: 'Liste: `[10 ⇄ 20 ⇄ 30]` (`head = 10`, `head.geri = 30`). Yeni eleman `25` sona ekleniyor:',
        table: {
          headers: ['Adım', 'Kod Satırı', 'Açıklama'],
          rows: [
            ['0', 'Node tail = head.geri;', 'Baştan yürümeye gerek yok! tail = 30 doğrudan O(1) alındı'],
            ['1', 'yeni.ileri = head;', '25’in ileri oku 10’a bağlandı'],
            ['2', 'yeni.geri = tail;', '25’in geri oku 30’a bağlandı'],
            ['3', 'tail.ileri = yeni;', '30’un ileri oku 25’e bağlandı'],
            ['4', 'head.geri = yeni;', '10’un geri oku artık yeni son olan 25’i gösterir!'],
          ],
        },
        conclusion: 'Yalnızca tek bir `head` referansıyla hem başa hem sona ekleme ve silme O(1) zamanda gerçekleşir!',
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'doubly-circular',
        defaultInput: '10, 20, 30, 40',
      },
      codeKey: 't03-doubly-circular-full',
      codeTitle: 'CiftYonluDairesel.java — Sadece head ile O(1) Başa/Sona Ekleme ve Silme',
      code: `public class CiftYonluDairesel {
    static class Node {
        int veri;
        Node ileri;
        Node geri;

        Node(int veri) {
            this.veri = veri;
            this.ileri = this;
            this.geri = this;
        }
    }

    Node head;

    // Sona Ekleme - tail tutmadan bile O(1)!
    public void sonaEkle(int veri) {
        Node yeni = new Node(veri);
        if (head == null) {
            head = yeni;
            return;
        }
        Node tail = head.geri;
        yeni.ileri = head;
        yeni.geri = tail;
        tail.ileri = yeni;
        head.geri = yeni;
    }

    // Basa Ekleme - O(1)
    public void basaEkle(int veri) {
        sonaEkle(veri);
        head = head.geri; // Yeni eklenen dugum artik head olur!
    }

    // Verilen dugumu silme (Tek eleman ve head durumu korumali) - O(1)
    public void dugumSil(Node hedef) {
        if (head == null || hedef == null) {
            return;
        }
        // Tek elemanli liste kontrolu
        if (head.ileri == head && head == hedef) {
            head = null;
            return;
        }
        hedef.geri.ileri = hedef.ileri;
        hedef.ileri.geri = hedef.geri;
        if (hedef == head) {
            head = head.ileri;
        }
    }

    public void ileriVeGeriYazdir() {
        if (head == null) {
            return;
        }
        System.out.print("Ileri: ");
        Node t = head;
        do {
            System.out.print(t.veri + " <-> ");
            t = t.ileri;
        } while (t != head);
        System.out.println("(head)");

        System.out.print("Geri : ");
        t = head.geri; // tail'den basla
        do {
            System.out.print(t.veri + " <-> ");
            t = t.geri;
        } while (t != head.geri);
        System.out.println("(tail)");
    }

    public static void main(String[] args) {
        CiftYonluDairesel l = new CiftYonluDairesel();
        l.sonaEkle(10);
        l.sonaEkle(20);
        l.sonaEkle(30);
        l.basaEkle(5);
        l.ileriVeGeriYazdir();
    }
}`,
      consoleOutput: `Ileri: 5 <-> 10 <-> 20 <-> 30 <-> (head)
Geri : 30 <-> 20 <-> 10 <-> 5 <-> (tail)`,
      examFocus: {
        patterns: [
          '2023 Vize-A S6 (25p): Çift yönlü dairesel öğrenci listesinde en yüksek/en düşük notluyu bulma ve en düşük notluyu silip yeni `bas` döndürme.',
          'Tek yönlü dairesel vs çift yönlü dairesel arasındaki bellek/zaman farkını (`head.geri` ile O(1) tail erişimi) açıklamak.',
        ],
        pitfalls: [
          'Silinen düğüm `head` olduğunda komşuları bağlayıp `head = head.ileri;` güncellemesini unutmak!',
          'Tek elemanlı çift yönlü dairesel listede (`head.ileri == head`) genel silme satırlarını çalıştırmak (`head` kendi kendine bağlı kalır ve silinmez!).',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Insertion & Deletion in Circular Doubly Linked List',
      url: 'https://www.geeksforgeeks.org/introduction-to-circular-doubly-linked-list/',
      note: '4 referanslı çift yönlü dairesel ekleme ve 3 durumlu silme adımları.',
    },
    {
      label: 'Open Data Structures (Java) — Section 3.2: DLList (Sentinel Circular)',
      url: 'https://opendatastructures.org/ods-java/',
      note: 'Dummy/Sentinel düğüm ile sınır durumlarını sıfırlayan çift yönlü dairesel tasarım.',
    },
    {
      label: 'Medium — Singly Circular vs Doubly Circular Linked List Edge Cases',
      url: 'https://medium.com/',
      note: 'Tek elemanlı liste, `do-while` zorunluluğu ve `head.prev` O(1) tail erişimi.',
    },
  ],
  examQuestions: [
    {
      id: 't03-q1',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 5',
      title: 'Çift Yönlü Bağlı Listede 2. Elemanı Silme',
      points: 'Kod Yazma',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'En az üç elemanın bulunduğu bir çift yönlü bağlı listede 2. elemanı silen Java kodunu yazınız.',
      whatIsAsked:
        '1. düğüm (`head`) ile 3. düğüm (`head.ileri.ileri`) arasındaki 2. düğümü iki bağlantıyı da (`ileri` ve `geri`) düzgün güncelleyerek listeden çıkarmak.',
      strategy:
        'En az 3 eleman garanti olduğu için `ikinci = head.ileri` ve `ucuncu = ikinci.ileri` kesinlikle `null` değildir. Hem `head.ileri = ucuncu` hem de `ucuncu.geri = head` yazmak şarttır!',
      steps: [
        '2. düğümü `ikinci = head.ileri;` ve 3. düğümü `ucuncu = ikinci.ileri;` olarak al.',
        'İleri bağı güncelle: `head.ileri = ucuncu;`.',
        'Geri bağı güncelle: `ucuncu.geri = head;`.',
        'İsteğe bağlı bellek temizliği: `ikinci.ileri = null; ikinci.geri = null;`.',
      ],
      traceTable: {
        headers: ['Durum', 'Bağlantı Zinciri'],
        rows: [
          ['Önce', 'head (10) ⇄ ikinci (20) ⇄ ucuncu (30)'],
          ['Sonra', 'head (10) ⇄ ucuncu (30)  (20 koparıldı)'],
        ],
      },
      codeKey: 't03-exam-q1-ikinci-sil',
      codeTitle: 'ikinciyiSil2019.java — O(1) Zamanlı 2. Düğüm Silme',
      code: `public static void ikinciyiSil(CiftYonluListeTam.Node head) {
    // En az 3 eleman var: head -> ikinci -> ucuncu
    if (head == null || head.ileri == null || head.ileri.ileri == null) {
        return;
    }
    CiftYonluListeTam.Node ikinci = head.ileri;
    CiftYonluListeTam.Node ucuncu = ikinci.ileri;

    head.ileri = ucuncu;
    ucuncu.geri = head;

    ikinci.ileri = null;
    ikinci.geri = null;
}`,
      consoleOutput: `Once: 10 <-> 20 <-> 30 | Sonra: 10 <-> 30`,
      finalResult: '`head.ileri = ucuncu; ucuncu.geri = head;` ile O(1) sürede 2. düğüm silinir.',
      pitfall:
        'Yalnızca `head.ileri = head.ileri.ileri;` yazıp `ucuncu.geri = head;` geri bağlantısını unutmak! Geriye doğru gezinmede silinen düğüme gidilir.',
    },
    {
      id: 't03-q2',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 8',
      title: 'head Silme, M Sağına P Ekleme ve head–M Referans Takası (Swap)',
      points: '11p (4p + 3p + 4p)',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_vize/2025_vize_sayfa_1.jpg', '2021_vize/2021_vize_sayfa_1.jpg'],
      questionText:
        'Çift yönlü bir bağlı listede `head` baş düğümü ve `M` ile gösterilen (son düğüm olmayan) bir ara düğüm bulunmaktadır.\na) `head` düğümünü siliniz (4p).\nb) `M` düğümünün sağına (`next`) yeni bir `P` düğümü ekleyiniz (3p).\nc) `head` ve `M` düğümlerini veri kopyalamadan referanslarıyla yer değiştiriniz (swap) (4p).',
      whatIsAsked:
        'a) Baştan silme (`head = head.ileri; head.geri = null;`), b) 4 referanslı araya ekleme, c) Bitişik (`head.ileri == M`) ve genel durum için veri kopyalamadan düğüm takası.',
      strategy:
        'c şıkkında `head.ileri == M` (bitişik) durumunu AYRI `if` ile yaz! Genel swap formülü bitişik düğümlerde `M.ileri = M` şeklinde kendi kendine döngü yaratır.',
      steps: [
        'a) `head` silme: `head = head.ileri;` ardından `if (head != null) { head.geri = null; }`.',
        'b) `M` sağına `P` ekleme (4 bağlantı): `P.ileri = M.ileri;`, `P.geri = M;`, `M.ileri.geri = P;`, `M.ileri = P;`.',
        'c) `head` ve `M` takası (bitişik `head.ileri == M`): `M.geri = null; M.ileri = head; head.geri = M; head.ileri = mIleri; mIleri.geri = head; return M;`.',
        'c) `head` ve `M` takası (genel durum): `hIleri = head.ileri`, `mGeri = M.geri`, `mIleri = M.ileri` sakla; `M`’yi başa (`M.geri = null; M.ileri = hIleri; hIleri.geri = M;`), `head`’i `M`’nin eski yerine (`head.geri = mGeri; head.ileri = mIleri; mGeri.ileri = head; mIleri.geri = head;`) yerleştir.',
      ],
      sim: {
        engine: 'linked-list',
        defaultMode: 'doubly',
        defaultInput: '10, 20, 30, 40',
        title: 'Çift Yönlü Liste 4 İşaretçi Güncelleme Simülatörü',
      },
      codeKey: 't03-exam-q2-head-m-swap',
      codeTitle: 'Vize2025Soru8.java — a) head Sil, b) M Sağına P Ekle, c) head–M Swap',
      code: `public class Vize2025Soru8 {
    // a) head dugumunu silme (4p)
    public static CiftYonluListeTam.Node headSil(CiftYonluListeTam.Node head) {
        if (head == null) {
            return null;
        }
        head = head.ileri;
        if (head != null) {
            head.geri = null;
        }
        return head;
    }

    // b) M dugumunun sagina yeni P dugumu ekleme (3p) — 4 referans!
    public static void mSaginaEkle(CiftYonluListeTam.Node M, CiftYonluListeTam.Node P) {
        P.ileri = M.ileri;
        P.geri = M;
        if (M.ileri != null) {
            M.ileri.geri = P;
        }
        M.ileri = P;
    }

    // c) head ve M dugumlerini referanslariyla takas etme (4p)
    public static CiftYonluListeTam.Node headVeMTakas(
            CiftYonluListeTam.Node head, CiftYonluListeTam.Node M) {
        if (head == null || M == null || head == M) {
            return head;
        }
        CiftYonluListeTam.Node mIleri = M.ileri;
        CiftYonluListeTam.Node mGeri = M.geri;

        // Bitisik durum: head.ileri == M
        if (head.ileri == M) {
            M.geri = null;
            M.ileri = head;
            head.geri = M;
            head.ileri = mIleri;
            if (mIleri != null) {
                mIleri.geri = head;
            }
            return M;
        }

        // Bitisik olmayan genel durum
        CiftYonluListeTam.Node hIleri = head.ileri;
        M.geri = null;
        M.ileri = hIleri;
        hIleri.geri = M;

        head.geri = mGeri;
        head.ileri = mIleri;
        mGeri.ileri = head;
        if (mIleri != null) {
            mIleri.geri = head;
        }
        return M; // Yeni head M olur
    }
}`,
      consoleOutput: `a) head silindi | b) M <-> P <-> M.eskiIleri | c) Yeni head = M`,
      finalResult: 'Tüm 3 şık O(1) zamanda ve yalnızca referans güncellemeleriyle tamamlanır.',
      pitfall:
        '`head.ileri == M` bitişik durumunda genel swap formülünü kullanmak (`M.ileri = M` sonsuz döngüsü yaratır) veya `M` sağına eklerken `M.ileri = P` satırını erken yazıp eski `M.ileri`’yi kaybetmek!',
    },
    {
      id: 't03-q3',
      year: '2023',
      examName: '2023 Vize (A) — Soru 5',
      title: '0–360 Derece (Açı, Sinüs) Çift Yönlü Listesi ve Çift Yönlü Yazdırma',
      points: '25p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        'Çift yönlü bağlı listede 0–360 derece arasındaki tam açı değerleri ve sinüs karşılıkları tutulacaktır.\na) Düğüm veri yapısını tanımlayınız.\nb) 0 dereceden başlayarak 360 dereceye kadar (açı, sinüs) çiftlerini listeye yerleştiren metodu yazınız.\nc) Bir hedef açı alan; hedef 0–180 aralığındaysa `bas` üzerinden ileriye doğru, 181–360 aralığındaysa `son` üzerinden geriye doğru o açıya kadar yazdıran metodu yazınız.',
      whatIsAsked:
        'Çift yönlü listenin iki uçtan (`bas` ve `son`) erişim avantajını kullanarak 0–180 için ileri, 181–360 için geri tarama yapmak (en fazla 180 adım!).',
      strategy:
        'Java’da `Math.sin()` RADYAN alır, derece değil! Bu yüzden mutlaka `Math.sin(Math.toRadians(aci))` yaz. Hedef `0..180` ise `bas`’tan `ileri`, `181..360` ise `son`’dan `geri` yürü.',
      steps: [
        'a) `AciDugum`: `int aci; double sinus; AciDugum ileri; AciDugum geri;`.',
        'b) `doldur()`: `for (int d = 0; d <= 360; d++)` döngüsüyle `Math.sin(Math.toRadians(d))` hesaplayıp `sonaEkle(d, s)` çağır (toplam 361 düğüm).',
        'c) `hedefeKadarYazdir(int hedef)`: `hedef <= 180` ise `gez = bas` ile `gez.aci <= hedef` boyunca `gez = gez.ileri`; `hedef > 180` ise `gez = son` ile `gez.aci >= hedef` boyunca `gez = gez.geri` yazdır.',
      ],
      traceTable: {
        headers: ['Hedef Açı', 'Başlangıç Ucu', 'Yön', 'Yazdırılan Aralık & Adım Sayısı'],
        rows: [
          ['90°', 'bas (0°)', 'ileri (`gez.ileri`)', '0°, 1°, ..., 90° (91 adım)'],
          ['300°', 'son (360°)', 'geri (`gez.geri`)', '360°, 359°, ..., 300° (61 adım — baştan 301 yerine!)'],
        ],
      },
      codeKey: 't03-exam-q3-sinus-liste',
      codeTitle: 'AciSinusListesi2023.java — 0–360 Çift Yönlü Liste & Çift Yönlü Yazdırma',
      code: `public class AciSinusListesi2023 {
    static class AciDugum {
        int aci;
        double sinus;
        AciDugum ileri;
        AciDugum geri;

        AciDugum(int aci, double sinus) {
            this.aci = aci;
            this.sinus = sinus;
            this.ileri = null;
            this.geri = null;
        }
    }

    AciDugum bas;
    AciDugum son;

    // Sona O(1) ekleme
    public void sonaEkle(int aci, double sinus) {
        AciDugum yeni = new AciDugum(aci, sinus);
        if (bas == null) {
            bas = yeni;
            son = yeni;
            return;
        }
        son.ileri = yeni;
        yeni.geri = son;
        son = yeni;
    }

    // b) 0..360 derece araligini listeye yerlestir
    public void listeyiOlustur() {
        for (int derece = 0; derece <= 360; derece++) {
            double radyan = Math.toRadians(derece);
            sonaEkle(derece, Math.sin(radyan));
        }
    }

    // c) 0-180 icin bastan ileri, 181-360 icin sondan geri yazdir
    public void hedefeKadarYazdir(int hedef) {
        if (hedef < 0 || hedef > 360) {
            System.out.println("Gecersiz aci!");
            return;
        }
        if (hedef <= 180) {
            AciDugum gez = bas;
            while (gez != null && gez.aci <= hedef) {
                System.out.println(gez.aci + " derece -> sin = " + gez.sinus);
                gez = gez.ileri;
            }
        } else {
            AciDugum gez = son;
            while (gez != null && gez.aci >= hedef) {
                System.out.println(gez.aci + " derece -> sin = " + gez.sinus);
                gez = gez.geri;
            }
        }
    }
}`,
      consoleOutput: `hedef=90 -> 0..90 ileri yazdirildi | hedef=300 -> 360..300 geri yazdirildi`,
      finalResult: 'Çift yönlü liste sayesinde herhangi bir açıya en fazla 180 adımda ulaşılır.',
      pitfall:
        '`Math.sin(derece)` yazıp dereceyi radyana çevirmeyi (`Math.toRadians(derece)`) unutmak! `Math.sin(90)` 1.0 değil 0.8939 verir.',
    },
    {
      id: 't03-q4',
      year: '2023',
      examName: '2023 Vize (A) — Soru 6',
      title: 'Çift Yönlü Dairesel Öğrenci Listesi: Min/Max Bulma ve En Düşüğü Silme',
      points: '25p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        'Öğrencilerin numara, isim ve not bilgisi ÇİFT YÖNLÜ DAİRESEL bağlı listede tutulacaktır. Düğüm yapısını tanımlayarak:\na) İlk düğümü parametre alıp en yüksek ve en düşük notlu öğrenciyi ekrana yazdıran metodu yazınız.\nb) En düşük notlu öğrenciyi dairesel listeden silip güncel ilk düğümü döndüren metodu yazınız.',
      whatIsAsked:
        'Dairesel listede `null` yerine `temp != bas` durma koşuluyla min/max bulmak; silerken tek eleman (`bas.ileri == bas`) ve `min == bas` (yeni baş `bas.ileri` olur) durumlarını eksiksiz yönetmek.',
      strategy:
        'Dairesel listede `while (temp != null)` SONSUZ DÖNGÜYE girer! İlk elemanı `min = bas; max = bas;` alıp `temp = bas.ileri; while (temp != bas)` ile tam 1 tur dön.',
      steps: [
        'a) `minMaxYazdir(Ogrenci bas)`: `bas == null` kontrolü yap. `min = bas; max = bas;` başlat, `temp = bas.ileri`’den başlayarak `while (temp != bas)` boyunca güncelle ve yazdır.',
        'b) `enDusukSil(Ogrenci bas)`: Liste boşsa `null`, tek elemanlıysa (`bas.ileri == bas`) `return null;`.',
        'En düşük notlu `min` düğümünü bul. Çift yönlü dairesel koparma sadece 2 satırdır: `min.geri.ileri = min.ileri; min.ileri.geri = min.geri;`.',
        'Eğer silinen düğüm baş düğüm ise (`min == bas`) yeni baş `return bas.ileri;`, değilse `return bas;`.',
      ],
      sim: {
        engine: 'linked-list',
        defaultMode: 'doubly-circular',
        defaultInput: '75, 40, 92, 60',
        title: 'Çift Yönlü Dairesel Liste (tail.next ⇄ head) Canlı Simülatörü',
      },
      codeKey: 't03-exam-q4-dairesel-ogrenci',
      codeTitle: 'DaireselOgrenci2023.java — a) Min/Max Yazdır, b) En Düşük Notu Sil',
      code: `public class DaireselOgrenci2023 {
    static class Ogrenci {
        int no;
        String isim;
        double not;
        Ogrenci ileri;
        Ogrenci geri;

        Ogrenci(int no, String isim, double not) {
            this.no = no;
            this.isim = isim;
            this.not = not;
        }
    }

    // a) En yuksek ve en dusuk notlu ogrenciyi yazdir - O(n)
    public static void minMaxYazdir(Ogrenci bas) {
        if (bas == null) {
            System.out.println("Liste bos!");
            return;
        }
        Ogrenci min = bas;
        Ogrenci max = bas;
        Ogrenci temp = bas.ileri;

        while (temp != bas) {
            if (temp.not < min.not) {
                min = temp;
            }
            if (temp.not > max.not) {
                max = temp;
            }
            temp = temp.ileri;
        }
        System.out.println("En Yuksek: " + max.isim + " (" + max.not + ")");
        System.out.println("En Dusuk : " + min.isim + " (" + min.not + ")");
    }

    // b) En dusuk notlu ogrenciyi sil ve guncel bas dugumu dondur - O(n)
    public static Ogrenci enDusukSil(Ogrenci bas) {
        if (bas == null) {
            return null;
        }
        // Tek eleman varsa liste tamamen bosalir
        if (bas.ileri == bas) {
            return null;
        }

        Ogrenci min = bas;
        Ogrenci temp = bas.ileri;
        while (temp != bas) {
            if (temp.not < min.not) {
                min = temp;
            }
            temp = temp.ileri;
        }

        // min dugumunu dairesel zincirden cikar
        min.geri.ileri = min.ileri;
        min.ileri.geri = min.geri;

        if (min == bas) {
            return bas.ileri; // Silinen bas ise yeni bas doner
        }
        return bas;
    }
}`,
      consoleOutput: `En Yuksek: Ayse (92.0) | En Dusuk: Ali (40.0) -> Ali silindi.`,
      finalResult: 'Tek eleman (`bas.ileri == bas`) ve `min == bas` sınır durumları kapsanarak güvenli dairesel silme yapılır.',
      pitfall:
        '1) `while (temp != null)` yazarak sonsuz döngüye girmek. 2) `min == bas` durumunda eski silinmiş `bas` referansını döndürmek!',
    },
    {
      id: 't03-q5',
      year: '2024',
      examName: '2024 Vize (1) — Soru 7',
      title: 'Çift Yönlü Listede İki Uçtan Yürüyerek Ortadaki Elemanı Bulma',
      points: '8p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_5.jpg'],
      questionText:
        'Tam sayıları tutan çift yönlü bağlı listede hem `bas` hem `son` düğümlere ait referanslar tutulmaktadır. Eleman sayısını bilmeden, iki uçtan yürüyerek listenin ortasındaki elemanın değerini döndüren metodu yazınız.',
      whatIsAsked:
        'Sol işaretçiyi `ileri`, sağ işaretçiyi `geri` yürüterek tek sayıda eşitlenme (`sol == sag`), çift sayıda yan yana gelme (`sol.ileri == sag`) anında durup orta değeri döndürmek.',
      strategy:
        'İki durma koşulunu birlikte yaz: `while (sol != sag && sol.ileri != sag)`. Tek elemanlı/tek sayılı listelerde `sol == sag`, çift sayılı listelerde `sol.ileri == sag` olunca döngü güvenle biter.',
      steps: [
        'Liste boşsa (`bas == null`) hata fırlat.',
        '`sol = bas;` ve `sag = son;` başlat.',
        '`while (sol != sag && sol.ileri != sag)` boyunca `sol = sol.ileri; sag = sag.geri;` ilerlet.',
        'Döngü bittiğinde `return sol.veri;` (çift sayıda iki ortadakinden soldaki, tek sayıda tam ortadaki).',
      ],
      traceTable: {
        headers: ['Liste Örneği', 'Adım 0', 'Adım 1', 'Adım 2', 'Sonuç'],
        rows: [
          ['Tek (10⇄20⇄30⇄40⇄50)', 'sol=10, sag=50', 'sol=20, sag=40', 'sol=30, sag=30 (DUR)', '30'],
          ['Çift (10⇄20⇄30⇄40)', 'sol=10, sag=40', 'sol=20, sag=30 (`sol.ileri==sag` DUR)', '—', '20'],
        ],
      },
      codeKey: 't03-exam-q5-orta-eleman',
      codeTitle: 'ortaElemanBul2024.java — İki Uçtan Yürüyen O(n/2) Çözüm',
      code: `public static int ortaElemanBul(CiftYonluIleri.Node bas, CiftYonluIleri.Node son) {
    if (bas == null) {
        throw new IllegalArgumentException("Liste bos!");
    }
    CiftYonluIleri.Node sol = bas;
    CiftYonluIleri.Node sag = son;

    // Tek sayida sol == sag, cift sayida sol.ileri == sag olunca durur
    while (sol != sag && sol.ileri != sag) {
        sol = sol.ileri;
        sag = sag.geri;
    }
    return sol.veri;
}`,
      consoleOutput: `[10, 20, 30, 40, 50] -> Orta = 30 | [10, 20, 30, 40] -> Orta = 20`,
      finalResult: 'O(n/2) = O(n) zamanda, eleman sayısını saymadan ortadaki düğüm döndürülür.',
      pitfall:
        'Sadece `while (sol != sag)` yazmak! Çift sayıda elemanda `sol` ve `sag` birbirini çapraz geçip sonsuz döngüye veya `NullPointerException`’a düşer.',
    },
    {
      id: 't03-q6',
      year: '2025',
      examName: '2025 Final — Soru 3',
      title: 'Şehir Listesinde Ara Silme (Kayseri), Sondan Silme (Bolu) ve Araya Ekleme (Konya)',
      points: '25p',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_final/2025_final_sayfa_1.jpg', '2025_final/2025_final_sayfa_4.jpg'],
      questionText:
        'İki yönlü bağlı listede (`pBas`) 1. Durum: `Elazığ ⇄ Ankara ⇄ Malatya ⇄ Kayseri ⇄ Bolu` şeklindedir.\n• 2. Durumu (`Kayseri` silinmiş),\n• 3. Durumu (son eleman `Bolu` silinmiş),\n• 4. Durumu (`Ankara` ile `Malatya` arasına `Konya` eklenmiş)\nelde eden Java kodlarını yazınız.',
      whatIsAsked:
        'Ara düğüm silme, son düğüm silme ve 4 referanslı araya ekleme kodlarını eksiksiz ve hatasız yazmak.',
      strategy:
        'Her işlemde hem `ileri` hem `geri` oklarını kontrol et! Özellikle 4. Durumda (`Konya` ekleme) 4. bağlantı olan `ankara.ileri.geri = konya;` (yani `Malatya.geri = Konya`) satırını ASLA unutma.',
      steps: [
        '2. Durum (`Kayseri` sil): `Kayseri` düğümüne yürü → `temp.geri.ileri = temp.ileri;` (`Malatya.ileri = Bolu`) ve `temp.ileri.geri = temp.geri;` (`Bolu.geri = Malatya`).',
        '3. Durum (`Bolu` sil): Son düğümü bul (veya `son` kullan) → `son = son.geri;` (`Malatya`) ve `son.ileri = null;`.',
        '4. Durum (`Ankara`–`Malatya` arasına `Konya` ekle): `konya.ileri = ankara.ileri;` (`Malatya`), `konya.geri = ankara;`, `ankara.ileri.geri = konya;` (4. bağlantı!), `ankara.ileri = konya;`.',
      ],
      traceTable: {
        headers: ['Durum', 'İşlem', 'Liste Zinciri'],
        rows: [
          ['1. Durum', 'Başlangıç', 'Elazığ ⇄ Ankara ⇄ Malatya ⇄ Kayseri ⇄ Bolu'],
          ['2. Durum', 'Kayseri sil', 'Elazığ ⇄ Ankara ⇄ Malatya ⇄ Bolu'],
          ['3. Durum', 'Bolu (son) sil', 'Elazığ ⇄ Ankara ⇄ Malatya'],
          ['4. Durum', 'Ankara–Malatya arasına Konya ekle', 'Elazığ ⇄ Ankara ⇄ Konya ⇄ Malatya'],
        ],
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'doubly',
        defaultInput: '1, 2, 3, 4, 5',
        title: 'Çift Yönlü Liste Ara Silme & Ekleme Canlı Simülatörü',
      },
      codeKey: 't03-exam-q6-sehirler',
      codeTitle: 'Final2025Soru3Sehirler.java — 2., 3. ve 4. Durum Tam Kodları',
      code: `public class Final2025Soru3Sehirler {
    // 2. Durum: Ara dugum Kayseri'yi sil
    public static void durum2KayseriSil(CiftYonluListeTam liste) {
        CiftYonluListeTam.Node temp = liste.bas;
        while (temp != null && !temp.veri.equals("Kayseri")) {
            temp = temp.ileri;
        }
        if (temp != null) {
            temp.geri.ileri = temp.ileri;
            if (temp.ileri != null) {
                temp.ileri.geri = temp.geri;
            }
        }
    }

    // 3. Durum: Son eleman Bolu'yu sil
    public static void durum3BoluSil(CiftYonluListeTam liste) {
        if (liste.son == null) {
            return;
        }
        liste.son = liste.son.geri;
        if (liste.son != null) {
            liste.son.ileri = null;
        } else {
            liste.bas = null;
        }
    }

    // 4. Durum: Ankara ile Malatya arasina Konya ekle (4 referans eksiksiz!)
    public static void durum4KonyaEkle(CiftYonluListeTam liste) {
        CiftYonluListeTam.Node ankara = liste.bas;
        while (ankara != null && !ankara.veri.equals("Ankara")) {
            ankara = ankara.ileri;
        }
        if (ankara != null) {
            CiftYonluListeTam.Node konya = new CiftYonluListeTam.Node("Konya");
            konya.ileri = ankara.ileri;
            konya.geri = ankara;
            if (ankara.ileri != null) {
                ankara.ileri.geri = konya; // 4. baglanti!
            }
            ankara.ileri = konya;
        }
    }
}`,
      consoleOutput: `Son Liste: Elazig <-> Ankara <-> Konya <-> Malatya`,
      finalResult: 'Son liste: `Elazığ ⇄ Ankara ⇄ Konya ⇄ Malatya`',
      pitfall:
        'Konya eklenirken `ankara.ileri.geri = konya;` (4. bağlantı) satırını unutmak! 2025 Final’in basılı örnek çözümünde bile bu satır unutulmuştur; sınavda mutlaka yazın.',
      controlNote:
        'Orijinal 2025 Final cevap kağıdındaki eksik `temp.ileri.geri = yeni;` bağlantısı burada düzeltilerek tam 4 referans kuralıyla verilmiştir.',
    },
  ],
  predictedQuestions: [
    {
      id: 't03-p1',
      title: 'Tahmini 1: Çift Yönlü Listeyi Yerinde Ters Çevirme',
      difficulty: 'Sınav Klasik',
      questionText: 'Çift yönlü bağlı listeyi yeni düğüm oluşturmadan O(n) zamanda ters çeviren metodu yazınız.',
      solutionSummary: 'Her düğümde `ileri` ve `geri` işaretçileri takas edilir (`temp = curr.geri; curr.geri = curr.ileri; curr.ileri = temp;`), ardından `curr = curr.geri;` ilerlenir ve sonunda `bas` ile `son` yer değiştirir.',
    },
    {
      id: 't03-p2',
      title: 'Tahmini 2: Çift Yönlü Liste Palindrom Kontrolü',
      difficulty: 'Orta',
      questionText: 'Karakter tutan çift yönlü listenin palindrom olup olmadığını `bas` ve `son` ile O(n) zamanda kontrol ediniz.',
      solutionSummary: '`sol = bas; sag = son;` ile her adımda `sol.veri != sag.veri` ise `false` döndürülür; `sol != sag && sol.ileri != sag` iken ortaya yürünür.',
    },
    {
      id: 't03-p3',
      title: 'Tahmini 3: Tek Yönlü Dairesel Listede Josephus Problemi',
      difficulty: 'Zor',
      questionText: 'n kişilik dairesel listede her k. kişiyi silerek son kalanı döndüren mantığı açıklayınız.',
      solutionSummary: 'Her turda k-1 adım ilerleyip `curr.ileri = curr.ileri.ileri;` ile düğüm çıkarılır; `curr.ileri == curr` kaldığında tek kişi kalmıştır.',
    },
    {
      id: 't03-p4',
      title: 'Tahmini 4: Çift Yönlü Dairesel Listede Sadece head ile O(1) Sona Ekleme',
      difficulty: 'Orta',
      questionText: '`tail` değişkeni tutmadan yalnızca `head` referansıyla çift yönlü dairesel listeye O(1) zamanda sona nasıl eklenir?',
      solutionSummary: '`tail = head.geri;` ile son düğüm doğrudan bulunur; `yeni.ileri = head; yeni.geri = tail; tail.ileri = yeni; head.geri = yeni;` ile 4 bağlantı güncellenir.',
    },
  ],
};
