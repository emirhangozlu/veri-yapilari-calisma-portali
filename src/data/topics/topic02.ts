import { TopicData } from '../../types';

export const topic02: TopicData = {
  id: '02-singly-list',
  number: '02',
  shortTitle: 'Tek Yönlü Bağlı Listeler',
  title: '02. Tek Yönlü Bağlı Listeler (Singly Linked List)',
  examWeight: 'Çok Yüksek (11 Çıkmış Soru)',
  ready: true,
  overview:
    'Tek yönlü bağlı liste, BMÜ-221 sınavlarında en fazla kod yazma sorusu çıkan konudur. Sabit boyutlu dizilerin kapasite ve kaydırma kısıtlarını aşan bu dinamik yapıda, her düğüm verisinin yanında bir sonraki düğümün bellek adresini (ileri / next) taşır. Bu bölümde düğüm/bellek modelini, tüm ekleme/silme sınır durumlarını, 3 işaretçili ters çevirme ve Floyd tekniklerini, ayrıca polinom ve seyrek matris modellemesini sıfırdan eksiksiz öğreneceksiniz.',
  concepts: [
    {
      id: 't02-c1',
      title: '1. Bağlı Liste Neden Var? Düğüm Yapısı, Bellek Modeli ve Dizi Karşılaştırması',
      summary:
        'Diziler bellekte ardışık (bitişik) bir blok kaplar; boyutları baştan sabitlenir ve araya eleman eklerken sağdaki tüm elemanları kaydırmak gerekir (O(n)). Tek yönlü bağlı listede (Singly Linked List / SLList) ise her eleman belleğin herhangi bir boş yerinde ayrı bir düğüm (Node) olarak oluşturulur ve bir sonraki düğüme `ileri` (next) referansı ile bağlanır. Son düğümün `ileri` referansı `null` değerini taşır.',
      analogy:
        'Tek yönlü bağlı listeyi bir hazine avı zinciri gibi düşünün:\n• Elinizde yalnızca 1. zarfın adresi (`head` / `bas`) vardır.\n• Her zarfın içinde iki şey bulunur: o durağın verisi (`icerik`) ve bir sonraki zarfın saklı olduğu yerin adresi (`ileri`).\n• 5. zarfa doğrudan ışınlanamazsınız — 1 → 2 → 3 → 4 → 5 sırasıyla gitmeniz gerekir (O(n)).\n• Ancak 2. ile 3. zarf arasına yeni bir zarf koymak için diğer zarfları yerinden oynatmanıza gerek yoktur; sadece 2. zarfın içindeki adresi yeni zarfa çevirmeniz yeterlidir (O(1))!',
      glossary: [
        {
          term: 'Düğüm (Node / Eleman)',
          def: 'Veri alanı (`icerik` / `veri`) ve bir sonraki düğümün adresini tutan bağlantı alanından (`ileri` / `next`) oluşan yapı nesnesidir.',
        },
        {
          term: 'head (bas) ve tail (son)',
          def: '`bas` listenin ilk düğümünü, `son` ise son düğümünü gösterir. `son` referansı tutulursa sona ekleme O(n) yerine O(1) olur (Open Data Structures SLList).',
        },
        {
          term: 'Bellek Ek Yükü (Pointer Overhead — OpenDSA)',
          def: 'Bağlı listede her düğüm veri yanında ekstra bir `ileri` referansı saklar. Dizi tamamen doluyken daha az yer kaplar; ancak dizi büyük ölçüde boşsa kullanılmayan kapasite israfı oluşturur.',
        },
        {
          term: 'İşaretçi Takibi (Pointer Chasing)',
          def: 'Bellekte dağınık duran düğümlere `temp = temp.ileri` ile adım adım ulaşma sürecidir; rastgele erişim (`liste[i]`) yoktur.',
        },
      ],
      table: {
        headers: ['İşlem / Özellik', 'Dizi (Array)', 'Tek Yönlü Liste (Sadece bas)', 'Tek Yönlü Liste (bas + son)'],
        rows: [
          ['Bellek Yerleşimi', 'Bitişik (Contiguous)', 'Dağınık (Dinamik)', 'Dağınık (Dinamik)'],
          ['i. Elemana Erişim', 'O(1) (Doğrudan)', 'O(n) (Baştan yürür)', 'O(n) (Baştan yürür)'],
          ['Başa Ekleme', 'O(n) (Sağa kaydır)', 'O(1)', 'O(1)'],
          ['Sona Ekleme', 'O(1) (Yer varsa)', 'O(n) (Sona yürü)', 'O(1) (`son.ileri = yeni`)'],
          ['Baştan Silme', 'O(n) (Sola kaydır)', 'O(1)', 'O(1)'],
          ['Sondan Silme', 'O(1)', 'O(n)', 'O(n) (Önceki düğüm aranır!)'],
          ['Arama / Değere Göre Silme', 'O(n) (Sırasız)', 'O(n)', 'O(n)'],
        ],
      },
      codeKey: 't02-singly-core',
      codeTitle: 'BListeTemel.java — BMÜ-221 Lab 3 Standardında Eksiksiz Tek Yönlü Liste',
      code: `public class BListeTemel {
    static class Eleman {
        int icerik;
        Eleman ileri;

        public Eleman(int icerik) {
            this.icerik = icerik;
            this.ileri = null;
        }
    }

    Eleman bas;
    Eleman son;

    public BListeTemel() {
        this.bas = null;
        this.son = null;
    }

    // Basa Ekleme - O(1)
    public void basaEkle(int veri) {
        Eleman yeni = new Eleman(veri);
        if (bas == null) {
            bas = yeni;
            son = yeni;
        } else {
            yeni.ileri = bas;
            bas = yeni;
        }
    }

    // Sona Ekleme - O(1) (son referansi sayesinde)
    public void sonaEkle(int veri) {
        Eleman yeni = new Eleman(veri);
        if (bas == null) {
            bas = yeni;
            son = yeni;
        } else {
            son.ileri = yeni;
            son = yeni;
        }
    }

    // Bastan Silme - O(1) (Tek eleman kontrolu sart!)
    public Eleman bastanSil() {
        if (bas == null) {
            return null;
        }
        Eleman silinen = bas;
        bas = bas.ileri;
        if (bas == null) {
            son = null; // Liste tamamen bosaldiysa son da null olmali!
        }
        silinen.ileri = null;
        return silinen;
    }

    // Sondan Silme - O(n) (Tek yonlu oldugu icin sondan bir onceki aranir)
    public Eleman sondanSil() {
        if (bas == null) {
            return null;
        }
        if (bas == son) {
            Eleman tek = bas;
            bas = null;
            son = null;
            return tek;
        }
        Eleman once = bas;
        while (once.ileri != son) {
            once = once.ileri;
        }
        Eleman silinen = son;
        once.ileri = null;
        son = once;
        return silinen;
    }

    // Ozyinelemeli (Rekursif) Yazdirma - Lab 3 Uygulamasi
    public void rekursifYazdir(Eleman dugum) {
        if (dugum == null) {
            System.out.println("null");
            return;
        }
        System.out.print(dugum.icerik + " -> ");
        rekursifYazdir(dugum.ileri);
    }

    public static void main(String[] args) {
        BListeTemel liste = new BListeTemel();
        liste.basaEkle(20);
        liste.basaEkle(10);
        liste.sonaEkle(30);
        liste.sonaEkle(40);
        liste.rekursifYazdir(liste.bas);
        liste.bastanSil();
        liste.sondanSil();
        liste.rekursifYazdir(liste.bas);
    }
}`,
      consoleOutput: `10 -> 20 -> 30 -> 40 -> null
20 -> 30 -> null`,
      examFocus: {
        patterns: [
          'Neden `tail` (son) işaretçisi varken bile tek yönlü listede sondan silme O(n) sürer? (Çünkü `tail` düğümünden bir önceki düğüme geri dönen bağ yoktur; baştan yürümek zorunludur.)',
          'Boş liste (`bas == null`) ve tek elemanlı liste (`bas == son`) sınır durumlarını her metotta ayrı kontrol etmek.',
        ],
        pitfalls: [
          'Tek elemanlı listede `bastanSil()` yaptıktan sonra `if (bas == null) son = null;` yazmamak! Unutulursa `son` silinmiş eski düğümü göstermeye devam eder (dangling reference).',
          'Başa eklerken önce `bas = yeni;` sonra `yeni.ileri = bas;` yazmak! Kendi kendini gösteren sonsuz döngü oluşturur ve eski listenin tamamını kaybeder.',
        ],
      },
    },
    {
      id: 't02-c2',
      title: '2. Sıralı Ekleme, Değere Göre Silme ve Tüm Eşleşenleri Temizleme',
      summary:
        'Sınavlarda en çok hata yapılan alan, listenin ortasından ekleme/silme yaparken bir önceki düğümü (`prev`) doğru takip etmektir. Tek yönlü listede geri gidemeyeceğimiz için silinecek veya önüne ekleme yapılacak düğümden BİR ÖNCEKİ düğümde durmamız gerekir.',
      howItWorks: [
        'Sıralı Ekleme: Liste boşsa veya yeni değer `bas.icerik` değerinden küçük/eşitse doğrudan başa eklenir. Aksi halde `curr.ileri != null && curr.ileri.icerik < veri` iken ilerlenir ve `yeni.ileri = curr.ileri; curr.ileri = yeni;` yapılır.',
        'İlk Eşleşeni Silme: Önce `bas` kontrol edilir; değilse `prev.ileri != null && prev.ileri.icerik != veri` ile önceki düğüm bulunur ve `prev.ileri = prev.ileri.ileri` ile düğüm atlatılır.',
        'TÜM Eşleşenleri Silme (2024 Vize S1 & 2026 Final S2a): Önce baştaki tüm eşleşenler `while (bas != null && bas.icerik == veri)` ile temizlenir. Ardından iç döngüde silme yapıldığında `curr` İLERLETİLMEZ; ancak silme yapılmadığında `curr = curr.ileri` yapılır!',
      ],
      workedExample: {
        title: 'Ardışık Değer İçeren [9 → 1 → 9 → 9 → 4] Listesinden Tüm 9’ları Silme',
        scenario: 'Silme sonrasında `curr` işaretçisinin neden ilerletilmemesi gerektiğini adım adım görelim:',
        table: {
          headers: ['Adım', 'Durum', 'İşlem', 'Liste'],
          rows: [
            ['1', 'bas.icerik == 9', 'while ile baştaki 9 atılır (bas = bas.ileri)', '1 → 9 → 9 → 4'],
            ['2', 'curr = 1, curr.ileri = 9', 'Sil! curr.ileri = curr.ileri.ileri (curr hala 1!)', '1 → 9 → 4'],
            ['3', 'curr = 1, curr.ileri = 9', 'İkinci 9 yakalandı! Tekrar sil (curr hala 1!)', '1 → 4'],
            ['4', 'curr = 1, curr.ileri = 4', 'Eşleşmedi → şimdi curr = curr.ileri (curr = 4)', '1 → 4 → null'],
          ],
        },
        conclusion:
          '2. adımda `curr` ilerletilseydi 3. adımdaki ikinci `9` atlanıp listede kalırdı. `if (sil) ... else curr = curr.ileri;` deseni sınavlarda tam puan garantiler.',
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'singly-insert-delete',
        defaultInput: '10, 20, 30, 40',
      },
      codeKey: 't02-sirali-ve-tumunu-sil',
      codeTitle: 'SiraliEkleVeTumunuSil.java — Sıralı Ekleme, Tek Silme ve Tümünü Silme',
      code: `public class SiraliEkleVeTumunuSil {
    static class Node {
        int veri;
        Node ileri;

        Node(int veri) {
            this.veri = veri;
            this.ileri = null;
        }
    }

    // Artan sirayi koruyarak ekleme - O(n)
    public static Node siraliEkle(Node bas, int veri) {
        Node yeni = new Node(veri);
        if (bas == null || veri <= bas.veri) {
            yeni.ileri = bas;
            return yeni;
        }
        Node curr = bas;
        while (curr.ileri != null && curr.ileri.veri < veri) {
            curr = curr.ileri;
        }
        yeni.ileri = curr.ileri;
        curr.ileri = yeni;
        return bas;
    }

    // Verilen degere esit TUM dugumleri silme - O(n) (2024 Vize DÇ1 S1)
    public static Node tumunuSil(Node bas, int hedef) {
        while (bas != null && bas.veri == hedef) {
            bas = bas.ileri;
        }
        if (bas == null) {
            return null;
        }
        Node curr = bas;
        while (curr.ileri != null) {
            if (curr.ileri.veri == hedef) {
                curr.ileri = curr.ileri.ileri; // curr ilerlemez!
            } else {
                curr = curr.ileri;
            }
        }
        return bas;
    }

    public static void main(String[] args) {
        Node bas = null;
        int[] veriler = {9, 1, 9, 9, 4, 2};
        for (int i = 0; i < veriler.length; i++) {
            bas = siraliEkle(bas, veriler[i]);
        }
        bas = tumunuSil(bas, 9);
        Node t = bas;
        while (t != null) {
            System.out.print(t.veri + " -> ");
            t = t.ileri;
        }
        System.out.println("null");
    }
}`,
      consoleOutput: `1 -> 2 -> 4 -> null`,
      extraCodes: [
        {
          codeKey: 't02-sirali-birlestir-ve-sirali-mi',
          codeTitle: 'SiraliListeIslemleri.java — İki Sıralı Listeyi Birleştirme (2022 Final S2) ve siraliMi (2023 Vize S4)',
          code: `public class SiraliListeIslemleri {
    // Iki sirali listeyi O(n + m) zamanda tek sirali listede birlestirir
    public static SiraliEkleVeTumunuSil.Node birlestir(
            SiraliEkleVeTumunuSil.Node p1,
            SiraliEkleVeTumunuSil.Node p2) {
        // Sahte bas dugum (dummy head) bos liste kontrollerini ortadan kaldirir
        SiraliEkleVeTumunuSil.Node sahteBas = new SiraliEkleVeTumunuSil.Node(0);
        SiraliEkleVeTumunuSil.Node kuyruk = sahteBas;

        while (p1 != null && p2 != null) {
            if (p1.veri <= p2.veri) {
                kuyruk.ileri = new SiraliEkleVeTumunuSil.Node(p1.veri);
                p1 = p1.ileri;
            } else {
                kuyruk.ileri = new SiraliEkleVeTumunuSil.Node(p2.veri);
                p2 = p2.ileri;
            }
            kuyruk = kuyruk.ileri;
        }
        while (p1 != null) {
            kuyruk.ileri = new SiraliEkleVeTumunuSil.Node(p1.veri);
            p1 = p1.ileri;
            kuyruk = kuyruk.ileri;
        }
        while (p2 != null) {
            kuyruk.ileri = new SiraliEkleVeTumunuSil.Node(p2.veri);
            p2 = p2.ileri;
            kuyruk = kuyruk.ileri;
        }
        return sahteBas.ileri;
    }

    // Listenin artan sirali olup olmadigini kontrol eder - O(n)
    public static boolean siraliMi(SiraliEkleVeTumunuSil.Node bas) {
        if (bas == null || bas.ileri == null) {
            return true;
        }
        SiraliEkleVeTumunuSil.Node curr = bas;
        while (curr.ileri != null) {
            if (curr.veri > curr.ileri.veri) {
                return false;
            }
            curr = curr.ileri;
        }
        return true;
    }
}`,
          consoleOutput: `L1: 1->3->4->6 ve L2: 0->2->5->7 ==> 0->1->2->3->4->5->6->7 (siraliMi: true)`,
        },
      ],
      examFocus: {
        patterns: [
          '2024 Vize (2) S1: Verilen değere eşit TÜM düğümleri silme (`tumunuSil`).',
          '2022 Final S2: İki sıralı bağlı listeyi sıralı birleştirme (`birlestir`).',
          '2023 Vize (A) S4 & 2025 Final S5a: `siraliMi(Node bas)` ve negatif sayılar içeren `double` listede maksimum bulma.',
        ],
        pitfalls: [
          '2025 Final S5a Tuzağı: `double max = Double.MIN_VALUE;` yazmak! Java’da `Double.MIN_VALUE` en küçük POZİTİF sayıdır (`4.9e-324`). Tüm değerler negatifse sonuç yanlış çıkar; daima `double max = bas.deger;` kullanın.',
          '`while (curr != null)` içinde `curr.ileri.veri` erişimi yapıp son düğümde `NullPointerException` almak (`while (curr.ileri != null)` kullanılmalı).',
        ],
      },
    },
    {
      id: 't02-c3',
      title: '3. İşaretçi Ustalığı: 3 İşaretçili Ters Çevirme, Uç Taşıma ve Floyd Tekniği',
      summary:
        'Bağlı liste mülakatlarında ve sınavlarında en seçici sorular ek bellek (O(1) space) ve tek geçiş (O(n) time) isteyen işaretçi manipülasyonlarıdır: listeyi yerinde ters çevirme, maksimum elemanı sona taşıma, son elemanı başa alma (`move_to_front`) ve Floyd Tavşan–Kaplumbağa (yavaş/hızlı işaretçi) ile ortadaki elemanı veya döngüyü bulma.',
      analogy:
        'Tek yönlü bağlı listeyi ters çevirmeyi, birbirine kancalı bir treni ters yöne bağlamak gibi düşünün:\n• Bir vagonun (`curr`) kancasını arkasındaki vagondan koparıp önündeki vagona (`prev`) takmadan ÖNCE, arkasındaki vagonun yerini (`next = curr.ileri`) mutlaka not etmelisiniz — aksi halde trenin geri kalanı raydan çıkıp kaybolur!',
      howItWorks: [
        'Yerinde Ters Çevirme: `prev = null`, `curr = bas`. Her adımda 4 satır: (1) `next = curr.ileri` (sakla), (2) `curr.ileri = prev` (oku çevir), (3) `prev = curr` (ilerle), (4) `curr = next` (ilerle). Döngü bitince yeni baş `prev` olur.',
        'Floyd Tavşan–Kaplumbağa (Orta Eleman): `yavas = bas`, `hizli = bas`. `while (hizli != null && hizli.ileri != null)` boyunca `yavas` 1 adım, `hizli` 2 adım gider. `hizli` sona ulaştığında `yavas` tam ortadadır!',
        'Düğüm Taşıma (`listeSonuMax` / `move_to_front`): Taşınacak düğüm eski yerinden koparılır, yeni hedefine bağlanır ve YENİ SON DÜĞÜMÜN `ileri` alanı mutlaka `null` yapılır.',
      ],
      workedExample: {
        title: '[10 → 20 → 30 → 40] Listesinin 3 İşaretçi ile Ters Çevrilmesi',
        scenario: 'Her iterasyon sonunda `prev`, `curr`, `next` ve terslenen okları izleyelim:',
        table: {
          headers: ['Tur', 'prev', 'curr', 'next = curr.ileri', 'Yeni Bağlantı'],
          rows: [
            ['Başlangıç', 'null', '10', '—', '10 → 20 → 30 → 40'],
            ['1. Tur', '10', '20', '20', '10 → null'],
            ['2. Tur', '20', '30', '30', '20 → 10 → null'],
            ['3. Tur', '30', '40', '40', '30 → 20 → 10 → null'],
            ['4. Tur', '40', 'null', 'null', '40 → 30 → 20 → 10 → null (Yeni bas = 40)'],
          ],
        },
        conclusion: 'Sadece 3 referans değişkeni (O(1) bellek) ve tek geçişle (O(n) zaman) liste tamamen ters çevrildi.',
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'singly-reverse',
        defaultInput: '10, 20, 30, 40',
      },
      codeKey: 't02-reverse',
      codeTitle: 'IsaretciUstaligi.java — Ters Çevirme, Floyd Orta Eleman ve Döngü Tespiti',
      code: `public class IsaretciUstaligi {
    // 1) Yerinde Ters Cevirme: O(n) zaman, O(1) bellek
    public static BListeTemel.Eleman tersCevir(BListeTemel.Eleman bas) {
        BListeTemel.Eleman prev = null;
        BListeTemel.Eleman curr = bas;
        BListeTemel.Eleman next = null;

        while (curr != null) {
            next = curr.ileri; // 1. Sonrakini kaybetmeden sakla
            curr.ileri = prev; // 2. Oku geriye cevir
            prev = curr;       // 3. prev ilerler
            curr = next;       // 4. curr ilerler
        }
        return prev; // Yeni bas dugum
    }

    // 2) Floyd Tavsan-Kaplumbaga: Tek geciste ortadaki dugumu bulma - O(n)
    public static BListeTemel.Eleman ortaBul(BListeTemel.Eleman bas) {
        if (bas == null) {
            return null;
        }
        BListeTemel.Eleman yavas = bas;
        BListeTemel.Eleman hizli = bas;

        while (hizli != null && hizli.ileri != null) {
            yavas = yavas.ileri;       // 1 adim
            hizli = hizli.ileri.ileri; // 2 adim
        }
        return yavas;
    }

    // 3) Floyd Dongu (Cycle) Tespiti: O(n) zaman, O(1) bellek
    public static boolean donguVarMi(BListeTemel.Eleman bas) {
        BListeTemel.Eleman yavas = bas;
        BListeTemel.Eleman hizli = bas;

        while (hizli != null && hizli.ileri != null) {
            yavas = yavas.ileri;
            hizli = hizli.ileri.ileri;
            if (yavas == hizli) {
                return true; // Hizli isaretci yavasi yakaladi -> dongu var!
            }
        }
        return false;
    }
}`,
      consoleOutput: `10 -> 20 -> 30 -> 40  ==>  Ters: 40 -> 30 -> 20 -> 10 | Orta: 30`,
      examFocus: {
        patterns: [
          '2021 & 2025 Vize S4: `listeSonuMax(BListe L)` — en büyük düğümü veri kopyalamadan referansla sona taşıma.',
          '2023 Final S1-i: `move_to_front(Node head)` — son düğümü başa taşıyan 3 kritik satır (`p.ileri = null; q.ileri = head; head = q;`).',
        ],
        pitfalls: [
          'Taşınan düğümü sona bağladıktan sonra `maxNode.ileri = null;` yazmayı unutmak — liste kendi üstüne kıvrılıp sonsuz döngüye (cycle) girer!',
          'En büyük düğüm zaten başta (`maxPrev == null`) veya zaten sondaysa (`maxNode == son`) bu iki özel durumu kontrol etmemek.',
        ],
      },
    },
    {
      id: 't02-c4',
      title: '4. Çok Alanlı Düğüm Modellemesi: Polinomlar ve Seyrek Matrisler',
      summary:
        'Bağlı liste düğümleri yalnızca tek bir `int` tutmak zorunda değildir. Birden fazla alan taşıyan düğümler sayesinde, dizilerde devasa bellek israfına yol açan Polinomlar ve Seyrek Matrisler (Sparse Matrices) son derece verimli biçimde modellenir.',
      analogy:
        'P(x) = 7x⁵⁰⁰ + 3x² + 9 polinomunu bir dizide tutmak isterseniz 501 elemanlı bir dizi ayırmanız gerekir ve bunların 498 tanesi sıfırdır (%99.4 israf!). Bağlı listede ise her terim `(katsayi, derece)` düğümü olur ve yalnızca 3 düğümle tüm polinom saklanır.',
      workedExample: {
        title: 'Polinom Listesine (3x² + 5) Üzerine 4x³ ve 2x² Ekleme',
        scenario: 'Dereceye göre büyükten küçüğe sıralı ekleme kuralını izleyelim:',
        table: {
          headers: ['Eklenen Terim', 'Kural', 'Polinom Listesi'],
          rows: [
            ['Başlangıç', '—', '(3, x²) → (5, x⁰)'],
            ['(4, x³)', 'derece 3 > bas.derece (2) → Başa ekle', '(4, x³) → (3, x²) → (5, x⁰)'],
            ['(2, x²)', 'derece 2 mevcut → Katsayıları topla (3+2=5)', '(4, x³) → (5, x²) → (5, x⁰)'],
          ],
        },
        conclusion: 'Aynı dereceli terim geldiğinde yeni düğüm açılmaz; mevcut düğümün katsayısı güncellenir.',
      },
      codeKey: 't02-polinom-ve-seyrek',
      codeTitle: 'SeyrekMatrisVePolinom.java — 2024 Vize S7 Seyrek Matris & Sıfır Sütun Bulma',
      code: `public class SeyrekMatris {
    static class Hucre {
        int satir;
        int sutun;
        int deger;
        Hucre ileri;

        Hucre(int satir, int sutun, int deger) {
            this.satir = satir;
            this.sutun = sutun;
            this.deger = deger;
            this.ileri = null;
        }
    }

    Hucre head;
    int satirSayisi;
    int sutunSayisi;

    public SeyrekMatris(int satirSayisi, int sutunSayisi) {
        this.satirSayisi = satirSayisi;
        this.sutunSayisi = sutunSayisi;
        this.head = null;
    }

    // Yalnizca head referansi ile sona sifir olmayan eleman ekleme
    public void addElement(int row, int col, int value) {
        if (value == 0) {
            return; // Sifirlar seyrek matriste saklanmaz
        }
        Hucre yeni = new Hucre(row, col, value);
        if (head == null) {
            head = yeni;
            return;
        }
        Hucre temp = head;
        while (temp.ileri != null) {
            temp = temp.ileri;
        }
        temp.ileri = yeni;
    }

    // Tamamen sifirdan olusan sutun numaralarini ilkel int[] olarak dondurur - O(k + C)
    public int[] sifirSutunlariBul() {
        boolean[] doluSutun = new boolean[sutunSayisi];
        Hucre temp = head;
        while (temp != null) {
            doluSutun[temp.sutun] = true;
            temp = temp.ileri;
        }

        int bosAdet = 0;
        for (int c = 0; c < sutunSayisi; c++) {
            if (!doluSutun[c]) {
                bosAdet = bosAdet + 1;
            }
        }

        int[] sonuc = new int[bosAdet];
        int idx = 0;
        for (int c = 0; c < sutunSayisi; c++) {
            if (!doluSutun[c]) {
                sonuc[idx] = c;
                idx = idx + 1;
            }
        }
        return sonuc;
    }

    public static void main(String[] args) {
        SeyrekMatris m = new SeyrekMatris(4, 5);
        m.addElement(0, 1, 7);
        m.addElement(2, 3, 9);
        int[] boslar = m.sifirSutunlariBul();
        System.out.print("Sifir sutunlar: ");
        for (int i = 0; i < boslar.length; i++) {
            System.out.print(boslar[i] + " ");
        }
    }
}`,
      consoleOutput: `Sifir sutunlar: 0 2 4 `,
      examFocus: {
        patterns: [
          '2018 Bütünleme S3 (25p): Polinom düğümü, dereceye göre sıralı ekleme ve `P(x)` hesaplama.',
          '2024 Vize (2) S7 (20p): Seyrek matris düğümü, `addElement` ve sıfır sütunları ilkel diziyle bulma.',
          '2024 Vize (1) S5 (15p): Öğrenci notlarını sınıf ortalamasına göre ALT ve UST listelerine ayırma.',
        ],
        pitfalls: [
          'Seyrek matriste sıfır sütunları bulurken `ArrayList` kullanmak (yasaktır!) — yukarıdaki gibi önce sayıp tam boyutta ilkel `int[]` oluşturun.',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'Open Data Structures (Java) — Section 3.1: SLList (Singly-Linked List)',
      url: 'https://opendatastructures.org/ods-java/',
      note: 'head/tail işaretçi değişmezleri ve sondan silmenin neden O(n) olduğunun ispatı.',
    },
    {
      label: 'OpenDSA (Virginia Tech) — Linked Lists vs Array-Based Lists',
      url: 'https://opendsa-server.cs.vt.edu/',
      note: 'Bellek ek yükü (pointer overhead) ve işaretçi manipülasyonu karşılaştırması.',
    },
    {
      label: 'Programiz DSA — Linked List Operations',
      url: 'https://www.programiz.com/dsa',
      note: 'Sıralı ekleme, arama ve 3 işaretçili ters çevirme örnekleri.',
    },
  ],
  examQuestions: [
    {
      id: 't02-q1',
      year: '2018',
      examName: '2018 Bütünleme — Soru 3',
      title: 'Polinom Bağlı Listesi: Düğüm Yapısı, Dereceye Göre Sıralı Ekleme ve P(x) Hesabı',
      points: '25p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_1.jpg'],
      questionText:
        'Bağlı liste ile tek parametreli bir polinom (örneğin P(x) = x³ + 3x² + 5x + 10) tutulacaktır. Her düğüm terimin katsayısını ve derecesini tutar.\na) (5p) Bağlı liste ve düğüm yapısını tanımlayınız.\nb) (10p) Dereceye göre büyükten küçüğe sıralı ekleme yapan (aynı derece gelirse katsayıları toplayan) metodu yazınız.\nc) (10p) x değerini ve listeyi alıp polinomun sayısal sonucunu hesaplayan metodu yazınız.',
      whatIsAsked:
        'Çok alanlı `Terim(katsayi, derece, ileri)` düğümü tanımlamak, dereceye göre azalan sıralı ekleme (aynı derecede katsayı toplama) ve `Math.pow(x, derece)` ile polinom değerlendirmesi yazmak.',
      strategy:
        'Eklemede 3 durumu ayır: (1) Liste boşsa veya yeni derece `bas.derece`’den büyükse başa ekle; (2) `curr.derece > derece` boyunca ilerle; (3) `curr.derece == derece` ise yeni düğüm açma, sadece `curr.katsayi` üzerine ekle!',
      steps: [
        'a) `Terim` sınıfında `int katsayi`, `int derece` ve `Terim ileri` alanları tanımlanır.',
        'b) `siraliEkle(katsayi, derece)`: `katsayi == 0` ise etkisiz terim olduğundan eklenmez. `bas == null || derece > bas.derece` ise yeni terim başa konur.',
        'c) Aksi halde `prev` ve `curr` ile `curr != null && curr.derece > derece` koşuluyla doğru konum bulunur. Derece eşitse `curr.katsayi += katsayi` yapılır; eşit değilse `prev` ile `curr` arasına bağlanır.',
        'd) `hesapla(double x)`: Liste başından sona gezilerek `toplam += temp.katsayi * Math.pow(x, temp.derece)` biriktirilir.',
      ],
      traceTable: {
        headers: ['Eklenen Terim', 'Kural / Karşılaştırma', 'Güncel Polinom Listesi'],
        rows: [
          ['(1, x³)', 'Liste boş → Başa ekle', '(1, 3)'],
          ['(5, x¹)', '1 < 3 → Sona ekle', '(1, 3) → (5, 1)'],
          ['(3, x²)', '3 > 2 > 1 → Araya ekle', '(1, 3) → (3, 2) → (5, 1)'],
          ['(2, x²)', 'Derece 2 mevcut → Katsayı topla (3+2=5)', '(1, 3) → (5, 2) → (5, 1)'],
        ],
      },
      codeKey: 't02-exam-q1-polinom',
      codeTitle: 'PolinomListe2018.java — a) Düğüm, b) Sıralı Ekleme, c) P(x) Hesaplama',
      code: `public class PolinomListe2018 {
    static class Terim {
        int katsayi;
        int derece;
        Terim ileri;

        Terim(int katsayi, int derece) {
            this.katsayi = katsayi;
            this.derece = derece;
            this.ileri = null;
        }
    }

    Terim bas;

    public void siraliEkle(int katsayi, int derece) {
        if (katsayi == 0) {
            return;
        }
        if (bas == null || derece > bas.derece) {
            Terim yeni = new Terim(katsayi, derece);
            yeni.ileri = bas;
            bas = yeni;
            return;
        }
        Terim prev = null;
        Terim curr = bas;
        while (curr != null && curr.derece > derece) {
            prev = curr;
            curr = curr.ileri;
        }
        if (curr != null && curr.derece == derece) {
            curr.katsayi = curr.katsayi + katsayi;
            return;
        }
        Terim yeni = new Terim(katsayi, derece);
        yeni.ileri = curr;
        prev.ileri = yeni;
    }

    public double hesapla(double x) {
        double toplam = 0.0;
        Terim temp = bas;
        while (temp != null) {
            toplam = toplam + temp.katsayi * Math.pow(x, temp.derece);
            temp = temp.ileri;
        }
        return toplam;
    }
}`,
      consoleOutput: `P(2) = 1*8 + 3*4 + 5*2 + 10 = 40.0`,
      finalResult: 'Sıralı ekleme O(n), P(x) hesaplama O(n) zamanda çalışır.',
      pitfall:
        'Aynı dereceli terim geldiğinde yeni bir düğüm oluşturup iki ayrı `x²` düğümü bırakmak! Katsayılar aynı düğümde toplanmalıdır.',
    },
    {
      id: 't02-q2',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 4',
      title: 'En Büyük Elemanı Listenin Sonuna Taşıma (listeSonuMax)',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_vize/2025_vize_sayfa_2.jpg', '2021_vize/2021_vize_sayfa_2.jpg'],
      questionText:
        'Tam sayıları tutan bir bağlı listede en büyük elemanı bulup listenin en sonuna taşıyan `void listeSonuMax(BListe L)` metodunu yazınız.\nÖrnek: 1 → 5 → 6 → 2 → 4  ⇒  1 → 5 → 2 → 4 → 6. (Elemanlar pozitif ve birbirinden farklıdır.)',
      whatIsAsked:
        'Maksimum değerli düğümü (`maxNode`) ve bir önceki düğümünü (`maxPrev`) tek geçişte bulup eski yerinden sökmek ve listenin sonuna eklemek.',
      strategy:
        'Tek yönlü listede bir düğümü sökmek için bir önceki düğüme (`maxPrev`) ihtiyacın vardır. Döngü bitince `prev` zaten son düğümdür; ikinci bir döngüye gerek kalmaz!',
      steps: [
        'Liste boş veya tek elemanlıysa (`L.bas == null || L.bas.ileri == null`) doğrudan çık.',
        '`maxNode = L.bas`, `maxPrev = null`, `prev = L.bas`, `curr = L.bas.ileri` ile tek geçişe başla.',
        '`curr.icerik > maxNode.icerik` oldukça `maxNode = curr` ve `maxPrev = prev` güncelle.',
        'Döngü bittiğinde `prev` son düğümü gösterir. Eğer `maxNode == prev` ise maksimum zaten sondadır → çık.',
        'Aksi halde `maxNode`’u sök (`maxPrev == null` ise `L.bas = maxNode.ileri`, değilse `maxPrev.ileri = maxNode.ileri`) ve sona bağla (`prev.ileri = maxNode; maxNode.ileri = null; L.son = maxNode;`).',
      ],
      traceTable: {
        headers: ['Adım', 'prev', 'curr', 'maxNode', 'maxPrev'],
        rows: [
          ['Başlangıç', '1', '5', '1', 'null'],
          ['1', '5', '6', '5', '1'],
          ['2', '6', '2', '6', '5'],
          ['3', '2', '4', '6', '5'],
          ['Son', '4 (son düğüm)', 'null', '6', '5 → 6 sökülür, 4.ileri = 6, 6.ileri = null'],
        ],
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'singly-insert-delete',
        defaultInput: '1, 5, 6, 2, 4',
        title: 'İşaretçi Sökme & Bağlama Sezgisi (1 → 5 → 6 → 2 → 4)',
      },
      codeKey: 't02-exam-q2-max-sona',
      codeTitle: 'listeSonuMax.java — Tek Geçişli O(n) Referans Taşıma',
      code: `public static void listeSonuMax(BListeTemel L) {
    if (L.bas == null || L.bas.ileri == null) {
        return;
    }

    BListeTemel.Eleman maxNode = L.bas;
    BListeTemel.Eleman maxPrev = null;
    BListeTemel.Eleman prev = L.bas;
    BListeTemel.Eleman curr = L.bas.ileri;

    while (curr != null) {
        if (curr.icerik > maxNode.icerik) {
            maxNode = curr;
            maxPrev = prev;
        }
        prev = curr;
        curr = curr.ileri;
    }

    // prev su anda son dugumdur. maxNode zaten sondaysa islem gerekmez.
    if (maxNode == prev) {
        return;
    }

    // maxNode'u eski yerinden sok
    if (maxPrev == null) {
        L.bas = maxNode.ileri;
    } else {
        maxPrev.ileri = maxNode.ileri;
    }

    // Sona bagla ve son isaretciyi kapat
    prev.ileri = maxNode;
    maxNode.ileri = null;
    L.son = maxNode;
}`,
      consoleOutput: `Once: 1 -> 5 -> 6 -> 2 -> 4 | Sonra: 1 -> 5 -> 2 -> 4 -> 6`,
      finalResult: 'Tek geçişte O(n) zaman, O(1) ek bellek ile en büyük düğüm sona taşınır.',
      pitfall:
        '`maxNode.ileri = null;` satırını unutmak! Unutulursa `6 → 2 → 4 → 6` şeklinde sonsuz döngü (cycle) oluşur.',
    },
    {
      id: 't02-q3',
      year: '2022',
      examName: '2022 Final — Soru 2',
      title: 'İki Sıralı Bağlı Listeyi Sıralı Birleştirme (birlestir)',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2022_final/2022_final_sayfa_3.jpg', '2022_final/2022_final_sayfa_1.jpg'],
      questionText:
        'İki sıralı bağlı listeyi sıralı biçimde birleştirip döndüren `public Liste birlestir(Liste L1, Liste L2)` metodunu yazınız.\nÖrnek: L1: 1 → 3 → 4 → 6 ve L2: 0 → 2 → 5 → 7  ⇒  Sonuç: 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7.',
      whatIsAsked:
        'Merge Sort’un birleştirme (merge) mantığıyla iki sıralı bağlı listeyi tek geçişte O(n + m) sürede yeni bir sıralı listede toplamak.',
      strategy:
        'İki işaretçi (`p1 = L1.bas`, `p2 = L2.bas`) kullan; her adımda küçük olanı sonuç listesinin sonuna ekle ve o işaretçiyi ilerlet. Biri bitince diğerinde kalanların tamamını ekle.',
      steps: [
        'Boş bir `sonuc` listesi oluştur, `p1 = L1.bas` ve `p2 = L2.bas` ata.',
        '`while (p1 != null && p2 != null)`: `p1.icerik <= p2.icerik` ise `sonuc.sonaEkle(p1.icerik); p1 = p1.ileri;`, değilse `sonuc.sonaEkle(p2.icerik); p2 = p2.ileri;`.',
        'İlk döngü bitince `p1` veya `p2`’den biri hâlâ dolu olabilir; iki ayrı `while` ile kalan elemanları `sonuc`’a ekle.',
      ],
      traceTable: {
        headers: ['Adım', 'p1 (L1)', 'p2 (L2)', 'Seçilen', 'Sonuç Listesi'],
        rows: [
          ['1', '1', '0', '0 (L2)', '0'],
          ['2', '1', '2', '1 (L1)', '0 → 1'],
          ['3', '3', '2', '2 (L2)', '0 → 1 → 2'],
          ['4', '3', '5', '3 (L1)', '0 → 1 → 2 → 3'],
          ['5–8', '4, 6', '5, 7', '4, 5, 6, 7', '0 → 1 → 2 → 3 → 4 → 5 → 6 → 7'],
        ],
      },
      codeKey: 't02-exam-q3-birlestir',
      codeTitle: 'siraliBirlestir2022.java — İki İşaretçili O(n + m) Sıralı Birleştirme',
      code: `public static BListeTemel siraliBirlestir(BListeTemel L1, BListeTemel L2) {
    BListeTemel sonuc = new BListeTemel();
    BListeTemel.Eleman p1 = L1.bas;
    BListeTemel.Eleman p2 = L2.bas;

    while (p1 != null && p2 != null) {
        if (p1.icerik <= p2.icerik) {
            sonuc.sonaEkle(p1.icerik);
            p1 = p1.ileri;
        } else {
            sonuc.sonaEkle(p2.icerik);
            p2 = p2.ileri;
        }
    }

    // Kalan elemanlari ekle
    while (p1 != null) {
        sonuc.sonaEkle(p1.icerik);
        p1 = p1.ileri;
    }
    while (p2 != null) {
        sonuc.sonaEkle(p2.icerik);
        p2 = p2.ileri;
    }
    return sonuc;
}`,
      consoleOutput: `Sonuc: 0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7`,
      finalResult: 'O(n + m) zamanda iki sıralı liste tek geçişte birleştirilir.',
      pitfall:
        'İlk `while (p1 != null && p2 != null)` bittikten sonra uzun olan listede kalan elemanları eklemeyi unutmak!',
    },
    {
      id: 't02-q4',
      year: '2022',
      examName: '2022 Final — Soru 6',
      title: '1–100 Arasından 20 Benzersiz Rastgele Sayıyı Bağlı Listeye Ekleme',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2022_final/2022_final_sayfa_2.jpg'],
      questionText:
        '1 ile 100 arasından rastgele üretilen 20 adet benzersiz sayıyı bir bağlı listeye ekleyen; üretilen sayı listede zaten varsa eklemeyip yeni sayı ürettiren Java programını yazınız.',
      whatIsAsked:
        '`java.util.Random` veya `Math.random()` ile 1..100 arası sayı üretmek, bağlı listede arama (`varMi`) yapıp yalnızca listede yoksa eklemek ve tam 20 benzersiz elemana ulaşana kadar devam etmek.',
      strategy:
        '`for (int i = 0; i < 20; i++)` yerine `while (eklenen < 20)` kullan! Çünkü çakışma olduğunda sayaç artmamalı; ayrıca `Math.random()` kullanırsan `java.util.*` importuna bile gerek kalmaz.',
      steps: [
        '`varMi(Eleman bas, int aranan)` yardımcı metodunu yaz: listede dolaşıp eşit değer bulursa `true`, yoksa `false` döndürsün.',
        '`int eklenen = 0;` başlat ve `while (eklenen < 20)` döngüsünü aç.',
        'Her turda `int sayi = 1 + (int) (Math.random() * 100);` üret (1 dahil, 100 dahil).',
        '`if (!varMi(liste.bas, sayi))` ise sayıyı listeye ekle ve `eklenen = eklenen + 1` yap; zaten varsa hiçbir şey yapma (döngü yeni sayı üretecek).',
      ],
      codeKey: 't02-exam-q4-benzersiz20',
      codeTitle: 'Benzersiz20Sayi2022.java — Math.random() ile Tekrarsız Bağlı Liste',
      code: `public class Benzersiz20Sayi2022 {
    static class Eleman {
        int icerik;
        Eleman ileri;

        Eleman(int icerik) {
            this.icerik = icerik;
            this.ileri = null;
        }
    }

    Eleman bas;

    public boolean varMi(int aranan) {
        Eleman gez = bas;
        while (gez != null) {
            if (gez.icerik == aranan) {
                return true;
            }
            gez = gez.ileri;
        }
        return false;
    }

    public void basaEkle(int veri) {
        Eleman yeni = new Eleman(veri);
        yeni.ileri = bas;
        bas = yeni;
    }

    public void yirmiBenzersizUret() {
        int eklenen = 0;
        while (eklenen < 20) {
            int rastgele = 1 + (int) (Math.random() * 100);
            if (!varMi(rastgele)) {
                basaEkle(rastgele);
                eklenen = eklenen + 1;
            }
        }
    }
}`,
      consoleOutput: `20 adet benzersiz sayi (1..100) listeye eklendi.`,
      finalResult: '`while (eklenen < 20)` + `varMi()` kontrolü ile tam 20 benzersiz düğüm garantilenir.',
      pitfall:
        '`for (i = 0; i < 20; i++)` yazıp sayı zaten varsa `continue` demek — bu durumda 20 yerine daha az eleman (ör. 17 eleman) eklenir!',
    },
    {
      id: 't02-q5',
      year: '2023',
      examName: '2023 Vize (A) — Soru 4',
      title: 'Bağlı Listenin Artan Sıralı Olup Olmadığını Kontrol Etme (siraliMi)',
      points: '20p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        '`class Node { int icerik; Node ileri; }` düğüm yapısıyla verilen tek yönlü bağlı listenin küçükten büyüğe (artan) sıralı olup olmadığını kontrol eden `static boolean siraliMi(Node bas)` metodunu yazınız.',
      whatIsAsked:
        'Ardışık her düğüm çifti için `curr.icerik <= curr.ileri.icerik` şartının sağlanıp sağlanmadığını O(n) sürede kontrol etmek.',
      strategy:
        'Döngü koşulu `while (curr.ileri != null)` olmalı! Çünkü içeride `curr.ileri.icerik` okunuyor; `curr != null` yazarsan son düğümde `NullPointerException` alırsın.',
      steps: [
        'Taban durum: Boş (`bas == null`) veya tek elemanlı (`bas.ileri == null`) liste varsayılan olarak sıralıdır → `return true`.',
        '`Node curr = bas;` ile başla ve `while (curr.ileri != null)` boyunca ilerle.',
        'Herhangi bir adımda `curr.icerik > curr.ileri.icerik` yakalanırsa düzen bozulmuştur → anında `return false`.',
        'Döngü sonuna kadar hiç bozulma olmadıysa `return true`.',
      ],
      codeKey: 't02-exam-q5-sirali-mi',
      codeTitle: 'siraliMi2023.java — Ardışık Çift Karşılaştırması O(n)',
      code: `public static boolean siraliMi(BListeTemel.Eleman bas) {
    // Bos veya tek elemanli liste siralidir
    if (bas == null || bas.ileri == null) {
        return true;
    }

    BListeTemel.Eleman curr = bas;
    while (curr.ileri != null) {
        if (curr.icerik > curr.ileri.icerik) {
            return false;
        }
        curr = curr.ileri;
    }
    return true;
}`,
      consoleOutput: `[2 -> 5 -> 5 -> 9]: true | [2 -> 8 -> 4 -> 9]: false`,
      finalResult: 'Tek geçişte O(n) zaman, O(1) bellek ile artan sıralılık kontrol edilir.',
      pitfall:
        '`while (curr != null)` yazıp içeride `curr.ileri.icerik` erişmek (son düğümde NullPointerException!). Ayrıca `>=` yerine `>` kullanılmalı çünkü eşit ardışık elemanlar (5 → 5) sıralılığı bozmaz.',
    },
    {
      id: 't02-q6',
      year: '2023',
      examName: '2023 Final — Soru 1-i',
      title: 'Son Düğümü Başa Taşıma Kod Tamamlama (move_to_front)',
      points: 'Kod Tamamlama',
      questionType: 'Kod Tamamlama',
      imageKeys: ['2023_final/2023_final_sayfa_3.jpg'],
      questionText:
        '`Node move_to_front(Node head)` metodunda listenin en sonundaki düğüm (`q`) sökülüp listenin en başına taşınarak yeni baş döndürülmektedir. `while (q.ileri != null)` döngüsü sonrasındaki boşluğa gelecek 3 satırı yazınız.',
      whatIsAsked:
        'Döngü bittiğinde `q` son düğüm, `p` sondan bir önceki düğümdür. Bağı koparmadan ve döngü oluşturmadan `q`’yu yeni `head` yapan 3 işaretçi satırını doğru sırayla yazmak.',
      strategy:
        'Üç işlem: (1) Sondan bir öncekini yeni son yap (`p.ileri = null`), (2) Eski sonu eski başa bağla (`q.ileri = head`), (3) `head`’i `q`’ya çek (`head = q`).',
      steps: [
        'Döngü bittiğinde örneğin `10 → 20 → 30 → 40` listesinde `p = 30`, `q = 40`, `head = 10` konumundadır.',
        'Satır 1: `p.ileri = null;` → 30 artık son düğümdür (dairesel döngü önlenir).',
        'Satır 2: `q.ileri = head;` → 40’ın ilerisi 10’u gösterir (`40 → 10 → 20 → 30`).',
        'Satır 3: `head = q;` → Yeni baş 40 olur ve `return head;` ile döndürülür.',
      ],
      sim: {
        engine: 'linked-list',
        defaultMode: 'singly-insert-delete',
        defaultInput: '10, 20, 30, 40',
        title: 'İşaretçi Güncelleme Mantığı (10 → 20 → 30 → 40)',
      },
      codeKey: 't02-exam-q6-move-to-front',
      codeTitle: 'moveToFront2023.java — Eksik 3 İşaretçi Satırı',
      code: `public static BListeTemel.Eleman move_to_front(BListeTemel.Eleman head) {
    if (head == null || head.ileri == null) {
        return head;
    }

    BListeTemel.Eleman p = null;
    BListeTemel.Eleman q = head;
    while (q.ileri != null) {
        p = q;
        q = q.ileri;
    }

    // Bosluga gelecek 3 satir:
    p.ileri = null;
    q.ileri = head;
    head = q;

    return head;
}`,
      consoleOutput: `Once: 10 -> 20 -> 30 -> 40 | Sonra: 40 -> 10 -> 20 -> 30`,
      finalResult: 'Boşluğa gelecek 3 satır: `p.ileri = null; q.ileri = head; head = q;`',
      pitfall:
        '`head = q;` satırını `q.ileri = head;` satırından ÖNCE yazmak! O zaman `q.ileri = q` olur ve listenin geri kalanı kaybolur.',
    },
    {
      id: 't02-q7',
      year: '2024',
      examName: '2024 Vize (1) — Soru 1b',
      title: 'İki Bağlı Listeyi Uç Uca Birleştirme (concatenate)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_1.jpg'],
      questionText:
        '`public static BagliListe concatenate(BagliListe list1, BagliListe list2)` metodunu iki bağlı listeyi uç uca birleştirecek şekilde sıfırdan yazınız.',
      whatIsAsked:
        '`list1`’in son düğümünü `list2`’nin baş düğümüne bağlamak; `list1` veya `list2` boş (null) olduğunda hata vermeden doğru listeyi döndürmek.',
      strategy:
        'Önce sınır durumlarını (`list1` boşsa `list2` dön, `list2` boşsa `list1` dön) ele al. Eğer `son` (tail) işaretçisi varsa O(1), yoksa `while (temp.ileri != null)` ile O(n) sürede sona gidip bağla.',
      steps: [
        'Eğer `list1 == null || list1.bas == null` ise `return list2;`.',
        'Eğer `list2 == null || list2.bas == null` ise `return list1;`.',
        '`son` işaretçisi tutuluyorsa `list1.son.ileri = list2.bas; list1.son = list2.son;` (O(1)).',
        'Sadece `bas` tutuluyorsa `temp = list1.bas` ile son düğüme gidip `temp.ileri = list2.bas;` yap (O(n)).',
      ],
      codeKey: 't02-exam-q7-concatenate',
      codeTitle: 'concatenate2024.java — Sınır Durum Korumalı Uç Uca Birleştirme',
      code: `public static BListeTemel concatenate(BListeTemel list1, BListeTemel list2) {
    if (list1 == null || list1.bas == null) {
        return list2;
    }
    if (list2 == null || list2.bas == null) {
        return list1;
    }

    // Eger son (tail) isaretcisi yoksa son dugume yuruyerek bagla:
    BListeTemel.Eleman temp = list1.bas;
    while (temp.ileri != null) {
        temp = temp.ileri;
    }
    temp.ileri = list2.bas;
    list1.son = list2.son;

    return list1;
}`,
      consoleOutput: `L1(1->2) + L2(3->4) = 1 -> 2 -> 3 -> 4`,
      finalResult: '`tail` işaretçisiyle O(1), yalnızca `head` ile O(n) zamanda iki liste birleşir.',
      pitfall:
        '`list1.bas == null` kontrolünü atlamak — boş `list1` üzerinde `temp.ileri` erişimi `NullPointerException` fırlatır.',
    },
    {
      id: 't02-q8',
      year: '2024',
      examName: '2024 Vize (1) — Soru 5',
      title: 'Öğrenci Not Listesi: Sınıf Ortalaması ve ALT / UST Listelerine Ayırma',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_3.jpg'],
      questionText:
        'Öğrencilerin numara, isim, vize ve genel sınav notları tek yönlü bağlı listede tutulacaktır (ortalama = vize * 0.4 + genel * 0.6).\na) Düğüm yapısını tanımlayınız.\nb) Sınıf ortalamasını hesaplayan metodu yazınız.\nc) Ortalaması sınıf ortalamasından küçük olanları ALT, eşit veya büyük olanları UST bağlı listesine aktaran metodu yazınız.',
      whatIsAsked:
        'Öğrenci düğüm sınıfını tanımlamak, tüm öğrencilerin ortalamalarının ortalamasını bulmak ve listeyi `ALT` / `UST` şeklinde iki ayrı bağlı listeye bölmek.',
      strategy:
        'İki geçiş gerekir: 1. geçişte `sinifOrtalamasi()` hesaplanır; 2. geçişte her öğrenci için `ort < sinifOrt` ise `ALT` listesine, `ort >= sinifOrt` ise `UST` listesine yeni düğüm olarak eklenir.',
      steps: [
        'a) `Ogrenci` düğümü: `int no; String isim; double vize; double genel; double ort; Ogrenci ileri;` (kurucuda `ort = vize * 0.4 + genel * 0.6`).',
        'b) `sinifOrtalamasi()`: Liste boşsa 0 döndür; değilse `toplam` ve `sayac` biriktirip `toplam / sayac` döndür.',
        'c) `listeyiAyir(OgrenciListe alt, OgrenciListe ust)`: Önce `double sinifOrt = sinifOrtalamasi();` bul. Sonra tüm düğümleri gezerek `gez.ort < sinifOrt` ise `alt.ekle(...)`, değilse `ust.ekle(...)` çağır.',
      ],
      traceTable: {
        headers: ['Öğrenci', 'Vize (40%)', 'Genel (60%)', 'Ortalama', 'Sınıf Ort = 65.0 → Liste'],
        rows: [
          ['Ali (101)', '50', '60', '56.0', '56.0 < 65.0 → ALT'],
          ['Ayşe (102)', '80', '90', '86.0', '86.0 ≥ 65.0 → UST'],
          ['Mehmet (103)', '40', '60', '52.0', '52.0 < 65.0 → ALT'],
          ['Zeynep (104)', '60', '70', '66.0', '66.0 ≥ 65.0 → UST'],
        ],
      },
      codeKey: 't02-exam-q8-ogrenci-alt-ust',
      codeTitle: 'OgrenciListesi2024.java — Düğüm, Sınıf Ortalaması ve ALT/UST Ayrımı',
      code: `public class OgrenciListesi2024 {
    static class Ogrenci {
        int numara;
        String isim;
        double vize;
        double genel;
        double ortalama;
        Ogrenci ileri;

        Ogrenci(int numara, String isim, double vize, double genel) {
            this.numara = numara;
            this.isim = isim;
            this.vize = vize;
            this.genel = genel;
            this.ortalama = vize * 0.4 + genel * 0.6;
            this.ileri = null;
        }
    }

    Ogrenci bas;

    public void basaEkle(int numara, String isim, double vize, double genel) {
        Ogrenci yeni = new Ogrenci(numara, isim, vize, genel);
        yeni.ileri = bas;
        bas = yeni;
    }

    // b) Sinif ortalamasini hesapla - O(n)
    public double sinifOrtalamasi() {
        if (bas == null) {
            return 0.0;
        }
        double toplam = 0.0;
        int adet = 0;
        Ogrenci gez = bas;
        while (gez != null) {
            toplam = toplam + gez.ortalama;
            adet = adet + 1;
            gez = gez.ileri;
        }
        return toplam / adet;
    }

    // c) ALT ve UST listelerine aktar - O(n)
    public void ayir(OgrenciListesi2024 alt, OgrenciListesi2024 ust) {
        double sinifOrt = sinifOrtalamasi();
        Ogrenci gez = bas;
        while (gez != null) {
            if (gez.ortalama < sinifOrt) {
                alt.basaEkle(gez.numara, gez.isim, gez.vize, gez.genel);
            } else {
                ust.basaEkle(gez.numara, gez.isim, gez.vize, gez.genel);
            }
            gez = gez.ileri;
        }
    }
}`,
      consoleOutput: `Sinif Ortalamasi = 65.0 | ALT: Ali, Mehmet | UST: Ayse, Zeynep`,
      finalResult: 'İki doğrusal geçişle toplam O(n) zamanda sınıf ortalaması hesaplanıp ALT ve UST listeleri doldurulur.',
      pitfall:
        'Aynı düğüm referansını (`gez`) kopyalamadan doğrudan `alt` veya `ust` listesine bağlamak! `gez.ileri` bozulur ve orijinal döngü kopar; yeni düğüm oluşturmak en güvenli yoldur.',
    },
    {
      id: 't02-q9',
      year: '2024',
      examName: '2024 Vize (2) — DÇ1, DÇ2 Soru 1',
      title: 'Verilen Değere Eşit TÜM Düğümleri Silme (tumunuSil)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        'Tek yönlü bağlı listede parametre olarak verilen değere eşit olan TÜM düğümleri silip güncellenmiş başlangıç düğümünü döndüren metodu yazınız.\nÖrnek: head = 1 → 2 → 3 → 2 → 4, value = 2  ⇒  1 → 3 → 4.',
      whatIsAsked:
        'Sadece ilk eşleşeni değil, baştaki, ardışık (2 → 2) ve sondaki TÜM eşleşen düğümleri silip yeni `head` referansını döndürmek.',
      strategy:
        'Önce `while (head != null && head.icerik == value)` ile listenin başındaki tüm eşleşenleri temizle. Ardından içeride silme yaptığında `curr`’u İLERLETME, çünkü yeni `curr.ileri` de silinecek değere eşit olabilir!',
      steps: [
        'Adım 1 (Baş temizliği): `while (head != null && head.icerik == value)` olduğu sürece `head = head.ileri;` yap.',
        'Eğer tüm liste silindiyse (`head == null`) `return null;`.',
        'Adım 2 (Gövde temizliği): `curr = head;` başlat, `while (curr.ileri != null)` boyunca kontrol et.',
        'Eğer `curr.ileri.icerik == value` ise `curr.ileri = curr.ileri.ileri;` (bağlantıyı atla, `curr` sabit kalsın!). Değilse `curr = curr.ileri;` ilerle.',
      ],
      traceTable: {
        headers: ['Adım', 'curr', 'curr.ileri', 'İşlem', 'Liste Durumu'],
        rows: [
          ['Başlangıç', '1', '2', 'head (1) != 2 → gövdeye geç', '1 → 2 → 3 → 2 → 4'],
          ['1', '1', '2', '2 == 2 → 1.ileri = 3 (curr=1 kalır!)', '1 → 3 → 2 → 4'],
          ['2', '1', '3', '3 != 2 → curr = 3', '1 → 3 → 2 → 4'],
          ['3', '3', '2', '2 == 2 → 3.ileri = 4 (curr=3 kalır!)', '1 → 3 → 4'],
          ['4', '3', '4', '4 != 2 → curr = 4, sonra döngü biter', '1 → 3 → 4'],
        ],
      },
      sim: {
        engine: 'linked-list',
        defaultMode: 'singly-insert-delete',
        defaultInput: '1, 2, 3, 2, 4',
        title: 'Düğüm Silme İşaretçi Simülatörü (1 → 2 → 3 → 2 → 4)',
      },
      codeKey: 't02-exam-q9-tumunu-sil',
      codeTitle: 'tumunuSil2024.java — Baştaki ve Ardışık Eşleşmeleri Eksiksiz Silme',
      code: `public static BListeTemel.Eleman tumunuSil(BListeTemel.Eleman head, int value) {
    // 1) Bastaki tum eslesen dugumleri sil (orn: 2 -> 2 -> 5)
    while (head != null && head.icerik == value) {
        head = head.ileri;
    }
    if (head == null) {
        return null;
    }

    // 2) Ara ve sondaki eslesenleri sil
    BListeTemel.Eleman curr = head;
    while (curr.ileri != null) {
        if (curr.ileri.icerik == value) {
            // Silme yapinca curr ilerlemez; yeni curr.ileri tekrar kontrol edilir!
            curr.ileri = curr.ileri.ileri;
        } else {
            curr = curr.ileri;
        }
    }
    return head;
}`,
      consoleOutput: `Once: 1 -> 2 -> 3 -> 2 -> 4 (sil=2) | Sonra: 1 -> 3 -> 4`,
      finalResult: 'Tek geçişte O(n) zaman, O(1) bellek ile tüm eşleşen düğümler silinir.',
      pitfall:
        '1) Başta `if` yerine `while` kullanmamak (`2 → 2 → 5` durumunda ikinci 2 kalır!). 2) İçeride silme yaptıktan sonra `curr = curr.ileri` demek (ardışık `2 → 2` varsa ikincisi atlanır!).',
    },
    {
      id: 't02-q10',
      year: '2024',
      examName: '2024 Vize (2) — DÇ1 Soru 7',
      title: 'Seyrek Matris (Sparse Matrix): addElement ve Sıfır Sütunları Bulma',
      points: '20p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        'Elemanlarının yarısından fazlası 0 olan matrislere seyrek matris (sparse matrix) denir; sıfır olmayan her hücre (satır, sütun, değer) düğümü olarak tek yönlü bağlı listede saklanır.\na) Düğüm yapısını tanımlayınız.\nb) Yalnızca `head` referansı tutulan listeye `addElement(row, col, value)` ile sona ekleme yapan metodu yazınız.\nc) Tamamen sıfırdan oluşan (hiç eleman içermeyen) sütun numaralarını ilkel dizi olarak bulan metodu yazınız.',
      whatIsAsked:
        '`(satir, sutun, deger, ileri)` düğümü kurmak, yalnızca `head` ile sona eklemek ve `boolean[] doluSutun` yardımcı dizisiyle sıfır sütunları ilkel `int[]` olarak döndürmek.',
      strategy:
        'Sıfır sütunları bulmak için iç içe döngü kurmaya gerek yok! `boolean[] doluSutun = new boolean[sutunSayisi]` aç, listeyi 1 kez gezip `doluSutun[temp.sutun] = true` işaretle, sonra `false` kalanları sayıp tam boyutta `int[]` oluştur.',
      steps: [
        'a) `Hucre` sınıfı: `int satir, sutun, deger; Hucre ileri;`.',
        'b) `addElement(row, col, value)`: `value == 0` ise saklamadan dön. `head == null` ise `head = yeni;`, değilse `while (temp.ileri != null)` ile sona gidip `temp.ileri = yeni;` bağla.',
        'c) `sifirSutunlariBul()`: `doluSutun[]` dizisini doldur (O(k)), `false` sayısını bulup `int[] sonuc = new int[bosAdet]` oluştur ve sütun indekslerini yerleştir — toplam O(k + C).',
      ],
      codeKey: 't02-exam-q10-seyrek-matris',
      codeTitle: 'SeyrekMatris2024.java — a) Düğüm, b) addElement, c) İlkel int[] Sıfır Sütunlar',
      code: `public class SeyrekMatris2024 {
    static class Hucre {
        int satir;
        int sutun;
        int deger;
        Hucre ileri;

        Hucre(int satir, int sutun, int deger) {
            this.satir = satir;
            this.sutun = sutun;
            this.deger = deger;
            this.ileri = null;
        }
    }

    Hucre head;
    int satirSayisi;
    int sutunSayisi;

    public SeyrekMatris2024(int satirSayisi, int sutunSayisi) {
        this.satirSayisi = satirSayisi;
        this.sutunSayisi = sutunSayisi;
        this.head = null;
    }

    public void addElement(int row, int col, int value) {
        if (value == 0) {
            return;
        }
        Hucre yeni = new Hucre(row, col, value);
        if (head == null) {
            head = yeni;
            return;
        }
        Hucre temp = head;
        while (temp.ileri != null) {
            temp = temp.ileri;
        }
        temp.ileri = yeni;
    }

    public int[] sifirSutunlariBul() {
        boolean[] doluSutun = new boolean[sutunSayisi];
        Hucre temp = head;
        while (temp != null) {
            doluSutun[temp.sutun] = true;
            temp = temp.ileri;
        }

        int bosAdet = 0;
        for (int c = 0; c < sutunSayisi; c++) {
            if (!doluSutun[c]) {
                bosAdet = bosAdet + 1;
            }
        }

        int[] sonuc = new int[bosAdet];
        int idx = 0;
        for (int c = 0; c < sutunSayisi; c++) {
            if (!doluSutun[c]) {
                sonuc[idx] = c;
                idx = idx + 1;
            }
        }
        return sonuc;
    }
}`,
      consoleOutput: `4x5 matriste (0,1)=7, (2,3)=9 -> Sifir sutunlar: [0, 2, 4]`,
      finalResult: '`boolean[] doluSutun` ile O(k + C) zamanda ve `java.util.*` olmadan sıfır sütunlar döndürülür.',
      pitfall:
        '`ArrayList` kullanmak (sınavda yasaktır!) veya `value == 0` kontrolünü unutup sıfır hücreleri listeye eklemek.',
    },
    {
      id: 't02-q11',
      year: '2025',
      examName: '2025 Final — Soru 5a',
      title: 'Double Değerli Bağlı Listede En Büyük Elemanı Bulma',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2025_final/2025_final_sayfa_4.jpg', '2025_final/2025_final_sayfa_2.jpg'],
      questionText:
        '`class Eleman { double deger; Eleman ileri; }` ile gösterilen tek yönlü bağlı listede en büyük elemanı bulan metodu Java dilinde yazınız.',
      whatIsAsked:
        'Tüm elemanların negatif olabileceği `double` türünde bağlı listede maksimum değeri tek geçişte O(n) sürede bulmak.',
      strategy:
        'Başlangıç değerini ASLA `0` veya `Double.MIN_VALUE` yapma! Doğrudan ilk düğümün değerini (`double max = bas.deger;`) başlangıç kabul edip `bas.ileri`’den itibaren karşılaştır.',
      steps: [
        'Liste boşsa (`bas == null`) istisna fırlat (`IllegalArgumentException`).',
        '`double max = bas.deger;` ve `Eleman temp = bas.ileri;` ile başla.',
        '`while (temp != null)` boyunca `if (temp.deger > max)` ise `max = temp.deger;` güncelle.',
        'Döngü bitince `return max;`.',
      ],
      codeKey: 't02-exam-q11-max-double',
      codeTitle: 'enBuyukDouble2025.java — Negatif Sayılara Dayanıklı O(n) Maksimum Bulma',
      code: `public static double enBuyukBul(DoubleEleman bas) {
    if (bas == null) {
        throw new IllegalArgumentException("Liste bos!");
    }

    // DIKKAT: Double.MIN_VALUE pozitif sayidir (4.9e-324)!
    // Negatif listelerde dogru calismasi icin bas.deger alinir.
    double max = bas.deger;
    DoubleEleman temp = bas.ileri;

    while (temp != null) {
        if (temp.deger > max) {
            max = temp.deger;
        }
        temp = temp.ileri;
    }
    return max;
}`,
      consoleOutput: `[-12.5 -> -3.2 -> -9.8] -> En buyuk = -3.2`,
      finalResult: 'Tek geçişte O(n) zaman, O(1) bellek ile en büyük `double` değer bulunur.',
      pitfall:
        'Java’da `Double.MIN_VALUE` negatif değil, en küçük POZİTİF sayıdır! Tüm elemanları negatif olan listede `max = Double.MIN_VALUE` veya `max = 0` yazmak yanlış sonuç verir.',
    },
  ],
  predictedQuestions: [
    {
      id: 't02-p1',
      title: 'Tahmini 1: Floyd Tavşan-Kaplumbağa ile Ortadaki Elemanı Bulma',
      difficulty: 'Sınav Klasik',
      questionText: 'Tek yönlü bağlı listede eleman sayısını saymadan tek geçişte ortadaki düğümü döndüren metodu yazınız.',
      solutionSummary: '`yavas` 1 adım, `hizli` 2 adım ilerler (`while (hizli != null && hizli.ileri != null)`). Döngü bittiğinde `yavas` ortadaki düğümdür.',
    },
    {
      id: 't02-p2',
      title: 'Tahmini 2: Tek Yönlü Listede Döngü (Cycle) Tespiti',
      difficulty: 'Orta',
      questionText: 'Listenin içinde dairesel bir döngü olup olmadığını O(1) ek bellekle nasıl anlarsınız?',
      solutionSummary: 'Yine yavaş (+1) ve hızlı (+2) işaretçiler yürütülür; `yavas == hizli` olursa döngü vardır, `hizli == null` olursa döngü yoktur.',
    },
    {
      id: 't02-p3',
      title: 'Tahmini 3: Sondan k. Elemanı Tek Geçişte Bulma',
      difficulty: 'Orta',
      questionText: 'Uzunluğu bilinmeyen tek yönlü listede sondan k. düğümü tek geçişte nasıl bulursunuz?',
      solutionSummary: 'Birinci işaretçiyi k adım öne alın; sonra iki işaretçiyi birlikte ilerletin. Öndeki `null` olunca arkadaki sondan k. düğümdür.',
    },
    {
      id: 't02-p4',
      title: 'Tahmini 4: Sıralı Tek Yönlü Listede Tekrarları Temizleme',
      difficulty: 'Orta',
      questionText: '1 → 1 → 2 → 3 → 3 → 3 → 5 sıralı listesinden tekrar eden düğümleri O(n) zamanda siliniz.',
      solutionSummary: '`curr.veri == curr.ileri.veri` ise `curr.ileri = curr.ileri.ileri;`, değilse `curr = curr.ileri;` uygulanır.',
    },
  ],
};
