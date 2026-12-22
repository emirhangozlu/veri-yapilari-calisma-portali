import { TopicData } from '../../types';

export const topic01: TopicData = {
  id: '01-arrays',
  number: '01',
  shortTitle: 'Big-O ve Diziler / Arama',
  title: '01. Algoritma Analizi, Big-O Notasyonu ve Diziler / Arama',
  examWeight: 'Yüksek (5 Çıkmış Soru)',
  ready: true,
  overview:
    'Bir yazılımın hızlı ve ölçeklenebilir olması iki temele dayanır: doğru veri yapısını seçmek ve algoritmanın büyüme hızını (karmaşıklığını) matematiksel olarak analiz etmek. Bu bölümde önce veri yapısı/veri modeli kavramlarını, ardından adım adım Frekans-Maliyet ve Big-O hesabını, son olarak da dizilerin bellek yapısını ve Doğrusal/İkili Arama (Binary Search) algoritmalarını canlı simülatörler ve eksiksiz Java kodlarıyla öğreneceksiniz.',
  concepts: [
    {
      id: 't01-c1',
      title: '1. Veri Yapısı, Veri Modeli ve Algoritma Analizine Neden İhtiyaç Var?',
      summary:
        'Veri yapısı (Data Structure), ham verinin bilgisayar belleğinde (RAM) hangi düzende saklandığını tanımlar. Veri modeli (Data Model) ise veriler arasındaki mantıksal/ilişkisel düzeni (doğrusal, hiyerarşik, ağ vb.) ifade eder. Aynı problemi çözen iki farklı veri yapısı arasında çalışma süresi açısından saniyelerle saatler kadar devasa farklar oluşabilir.',
      analogy:
        'BMÜ-221 ders slaytındaki klasik örnek: Her biri 20 satır ve satır başı 10 kelimeden oluşan 3.000 metinlik bir arşivde toplam 600.000 kelime vardır. Her karşılaştırmanın 1 saniye sürdüğünü varsayalım:\n• Sırasız listede tek tek arama (Linear Search): 600.000 sn ≈ 166 SAAT!\n• Kelimeleri sıralı dizide tutup İkili Arama (Binary Search) yapmak: log₂(600.000) ≈ 20 adım = 20 SANİYE!\nİşte doğru veri yapısı ve algoritma seçimi, 166 saatlik işi 20 saniyeye indirir.',
      glossary: [
        {
          term: 'Algoritma',
          def: 'Bir problemin çözümü için belirli bir girişten sonlu adımda kesin bir çıkış üreten, her adımı net ve uygulanabilir işlemler dizisidir.',
        },
        {
          term: 'Veri Yapısı (Data Structure)',
          def: 'Verinin bellekte tutulma düzenidir. Temel tipler (int, double, char) ve bunlardan türetilen bileşik yapılar (dizi, sınıf/struct, bağlı liste, ağaç) olarak ikiye ayrılır.',
        },
        {
          term: 'Veri Modeli (Data Model)',
          def: 'Verilerin birbiriyle mantıksal ilişkisidir: Doğrusal (Liste, Yığıt, Kuyruk) ve Doğrusal Olmayan (Ağaç, Çizge/Graf).',
        },
        {
          term: 'Zaman–Bellek Dengesi (Time–Space Tradeoff)',
          def: 'Genellikle hızı artırmak için daha fazla bellek kullanılır (örn. Hash tablosu, Merge Sort ek dizisi); belleği kısmak ise çalışma süresini artırabilir.',
        },
      ],
      table: {
        headers: ['Veri Yapısı', 'Ekleme (En Kötü)', 'Silme (En Kötü)', 'Minimum Bulma (En Kötü)', 'Arama (En Kötü)', 'Güçlü / Zayıf Yönü'],
        rows: [
          ['Sırasız Dizi', 'O(1) (sona)', 'O(n)', 'O(n)', 'O(n)', 'İndis erişimi O(1), arama yavaş'],
          ['Sıralı Dizi', 'O(n) (kaydırma)', 'O(n) (kaydırma)', 'O(1) (dizi[0])', 'O(log n) (Binary)', 'Arama hızlı, araya ekleme yavaş'],
          ['Tek Yönlü Liste', 'O(1) (başa)', 'O(n) (değere göre)', 'O(n)', 'O(n)', 'Dinamik boyut, rastgele erişim yok'],
          ['AVL Ağacı', 'O(log n)', 'O(log n)', 'O(log n)', 'O(log n)', 'Her işlem dengeli O(log n), kod karmaşık'],
          ['Hash Tablosu', 'O(n) (tam çakışma)', 'O(n) (tam çakışma)', 'O(n + M)', 'O(n) (tam çakışma)', 'Ortalama O(1), en kötü durum O(n)'],
        ],
      },
      codeKey: 't01-temel-analiz',
      codeTitle: 'TemelDiziAnaliz.java — En Küçük Eleman ve Adım Sayacı',
      code: `public class TemelDiziAnaliz {
    // Bir dizideki en kucuk elemani bulur: O(n) zaman, O(1) ek bellek
    public static int enKucukBul(int[] dizi) {
        if (dizi == null || dizi.length == 0) {
            throw new IllegalArgumentException("Dizi bos olamaz!");
        }
        int enKucuk = dizi[0];
        int karsilastirmaSayisi = 0;

        for (int i = 1; i < dizi.length; i++) {
            karsilastirmaSayisi = karsilastirmaSayisi + 1;
            if (dizi[i] < enKucuk) {
                enKucuk = dizi[i];
            }
        }
        System.out.println("Toplam karsilastirma (n - 1): " + karsilastirmaSayisi);
        return enKucuk;
    }

    public static void main(String[] args) {
        int[] notlar = {45, 18, 92, 7, 64, 31};
        int min = enKucukBul(notlar);
        System.out.println("En kucuk eleman: " + min);
    }
}`,
      consoleOutput: `Toplam karsilastirma (n - 1): 5
En kucuk eleman: 7`,
      examFocus: {
        patterns: [
          '2023 Final S3: Sıralı Dizi, AVL Ağacı ve Hash Tablosunun EN KÖTÜ durum (Worst-Case) Big-O tablosunu doldurma.',
          'Veri yapılarının avantaj/dezavantajlarını (örn. neden sıralı dizide minimum O(1), Hash’te O(n+M)?) karşılaştırma.',
        ],
        pitfalls: [
          'Hash tablosunun en kötü durumuna ortalama karmaşıklık olan O(1) yazmak! Tüm anahtarlar çakışırsa O(n) olur.',
          'Sıralı dizide minimum bulmayı O(log n) sanmak; dizi zaten sıralı olduğu için minimum daima `dizi[0]` yani O(1)’dir.',
        ],
      },
    },
    {
      id: 't01-c2',
      title: '2. Frekans–Maliyet Hesabı ve Asimptotik Notasyonlar (Big-O, Ω, Θ)',
      summary:
        'Bir algoritmanın hızını saniye cinsinden ölçmek bilgisayardan bilgisayara değişir. Bu yüzden donanımdan bağımsız bir ölçüt kullanılır: her satırın kaç kez çalıştığı (Frekans) ile birim maliyeti çarpılıp toplanır ve girdi boyutu n’e bağlı çalışma zamanı fonksiyonu T(n) bulunur. Ardından n → ∞ iken T(n)’in büyüme sınıfı Big-O ile ifade edilir.',
      glossary: [
        {
          term: 'Big-O — O(g(n)) [Üst Sınır]',
          def: 'Algoritmanın en kötü durumda ne kadar yavaşlayabileceğini (üst sınırı) verir. Sınavlarda aksi söylenmedikçe sorulan en kötü durum notasyonudur.',
        },
        {
          term: 'Big-Omega — Ω(g(n)) [Alt Sınır]',
          def: 'Algoritmanın en iyi durumda harcayacağı minimum adım sayısını (alt sınırı) belirtir. Örn: Insertion Sort en iyi durumda Ω(n).',
        },
        {
          term: 'Big-Theta — Θ(g(n)) [Sıkı Sınır]',
          def: 'Hem alt hem üst sınır aynıysa kullanılır. Örn: Merge Sort her durumda Θ(n log n).',
        },
        {
          term: 'Asimptotik Sınır (n → ∞)',
          def: 'n çok büyüdüğünde sabit çarpanlar (3n² → n²) ve düşük dereceli terimler (n² + 7n + 8 → n²) önemsizleşip atılır.',
        },
      ],
      howItWorks: [
        'Her basit atama, aritmetik işlem ve karşılaştırma 1 birim zaman O(1) kabul edilir.',
        'Bir `for (i = 0; i < n; i++)` başlığı: başlangıç (1) + koşul kontrolü (n + 1) + artış (n) = `2n + 2` maliyet üretir; gövdesi ise `n` kez çalışır.',
        'Ardışık (peş peşe) blokların karmaşıklıkları TOPLANIR ve yalnızca en baskın (en hızlı büyüyen) terim bırakılır: O(n²) + O(n) = O(n²).',
        'İç içe (nested) döngülerin karmaşıklıkları ÇARPILIR: dış döngü O(n) × iç döngü O(log n) = O(n log n).',
        'Sayaç her adımda çarpılarak büyüyorsa (`i *= 2`) veya bölünerek küçülüyorsa (`n /= 2`), `2^k = n ⇒ k = log₂(n)` olduğundan döngü O(log n) kez çalışır.',
        'Sabit eşikli dallanmalarda (`if (n < 1000)`): n → ∞ sınırında bu koşul DAİMA yanlış olur; analizde sadece `else` kolu dikkate alınır!',
      ],
      table: {
        headers: ['Notasyon', 'Adı', 'n = 10', 'n = 1.000', 'Tipik Kod Kalıbı'],
        rows: [
          ['O(1)', 'Sabit', '1', '1', 'dizi[5], push(), pop()'],
          ['O(log n)', 'Logaritmik', '≈ 3', '≈ 10', 'for (i=1; i<n; i*=2), Binary Search'],
          ['O(n)', 'Doğrusal', '10', '1.000', 'Tek for döngüsü, Linear Search'],
          ['O(n log n)', 'Lineeritmik', '≈ 33', '≈ 10.000', 'Merge Sort, Heap Sort, dış n × iç i*=2'],
          ['O(n²)', 'Karesel', '100', '1.000.000', 'İç içe iki n döngüsü, Selection/Insertion'],
          ['O(n³)', 'Kübik', '1.000', '10⁹', 'Matris çarpımı, 3 iç içe döngü'],
          ['O(2^n)', 'Üstel', '1.024', '2¹⁰⁰⁰ (imkansız)', 'Naif özyinelemeli Fibonacci'],
          ['O(n!)', 'Faktöriyel', '3.628.800', 'Hesaplanamaz', 'Tüm permütasyonlar (Gezgin Satıcı)'],
        ],
      },
      workedExample: {
        title: 'Lab 1 — Birim Zaman × Frekans = Maliyet Tablosu (calc fonksiyonu)',
        scenario:
          'İçinde önce tek bir `for (i = 0; i < n; i++)` döngüsü, ardından iç içe iki `for (i = 0..n) for (j = 0..n)` döngüsü bulunan `calc(int n)` metodunun tam maliyet hesabını çıkaralım:',
        table: {
          headers: ['Kod Satırı / Blok', 'Birim Zaman', 'Frekans', 'Toplam Maliyet'],
          rows: [
            ['int toplam = 0;', '1', '1', '1'],
            ['for (i = 0; i < n; i++) başlığı', '(1, 1, 1)', '(1, n+1, n)', '2n + 2'],
            ['  toplam = toplam + i;', '1', 'n', 'n'],
            ['1. Blok Ara Toplam', '—', '—', '3n + 3'],
            ['Dış for (i = 0; i < n; i++)', '(1, 1, 1)', '(1, n+1, n)', '2n + 2'],
            ['İç for (j = 0; j < n; j++)', '(1, 1, 1)', 'n · (1, n+1, n)', '2n² + 2n'],
            ['  toplam = toplam + j;', '1', 'n · n', 'n²'],
            ['2. Blok Ara Toplam', '—', '—', '3n² + 4n + 2'],
          ],
        },
        conclusion:
          'Genel Toplam: T(n) = (3n + 3) + (3n² + 4n + 2) = 3n² + 7n + 5.\nSabit katsayı (3) ve düşük dereceli terimler (7n + 5) atıldığında karmaşıklık O(n²) olur.',
      },
      codeKey: 't01-bigo-patterns',
      codeTitle: 'BigOKaliplari.java — Logaritmik, İç İçe, Sabit Eşik ve Fonksiyon Çağrısı',
      code: `public class BigOKaliplari {
    // 1) Logaritmik dongu: prod = 1, 2, 4, 8, ..., 2^k = n => O(log n)
    public static int logaritmikAdimSay(int n) {
        int adim = 0;
        for (int prod = 1; prod < n; prod = prod * 2) {
            adim = adim + 1;
        }
        return adim;
    }

    // 2) Ucgen ic ice dongu: (n-1) + (n-2) + ... + 1 = n(n-1)/2 => O(n^2)
    public static int ucgenDongu(int n) {
        int sayac = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                sayac = sayac + 1;
            }
        }
        return sayac;
    }

    // 3) Sabit esik tuzagi (2021/2025 Vize S1): n >= 1000 iken else calisir => O(n)
    public static int esikTuzagi(int n) {
        int x = 0;
        for (int i = 0; i < n; i++) {
            if (n < 1000) {
                for (int j = 0; j < n; j++) {
                    x = x + 1;
                }
            } else {
                x = x + 1;
            }
        }
        return x;
    }

    // 4) Ozyinelemeli logaritmik esik: n >= 1000 iken hep n/2'ye bolunur => O(log n)
    public static int ozyinelemeliEsik(int n) {
        if (n < 10) {
            return n;
        }
        if (n < 1000) {
            return 1 + ozyinelemeliEsik(n - 2);
        }
        return 1 + ozyinelemeliEsik(n / 2);
    }

    public static void main(String[] args) {
        System.out.println("n=1024 icin log2 adim: " + logaritmikAdimSay(1024));
        System.out.println("n=10 icin ucgenDongu: " + ucgenDongu(10));
        System.out.println("n=2000 icin esikTuzagi: " + esikTuzagi(2000));
    }
}`,
      consoleOutput: `n=1024 icin log2 adim: 10
n=10 icin ucgenDongu: 45
n=2000 icin esikTuzagi: 2000`,
      examFocus: {
        patterns: [
          'Dış döngü `i *= 2` ve iç döngü `j < n*n/3`: O(log n) × O(n²) = O(n² log n) (2021/2025 Vize S1).',
          'Birbirini çağıran fonksiyonlar (`func3` içinde `L` kez `func1(L)` çağırmak): `L × O(L²) = O(L³)` (2024 Vize S6).',
          'Karmaşıklık sınıflarını en hızlıdan en yavaşa sıralama: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n!).',
        ],
        pitfalls: [
          '`if (n < 1000)` sabit eşiğini O(n²) saymak! Sabit bir sayıya bağlı `if`, n → ∞ iken çalışmaz.',
          '`if (x < y)` (dış parametre) ile `if (n < 1000)` (boyut eşiği) farkını karıştırmak! `x < y` en kötü durumda doğru seçilebilir, ama `n < 1000` n büyüyünce asla doğru olamaz.',
          '`i += 2` artışını logaritmik sanmak! `n / 2` adım yine doğrusaldır: O(n). Logaritmik olması için çarpma/bölme (`i *= 2`, `i /= 2`) gerekir.',
        ],
      },
    },
    {
      id: 't01-c3',
      title: '3. Dizilerin Bellek Modeli, Araya Ekleme ve Aradan Silme (Kaydırma)',
      summary:
        'Dizi (Array), aynı veri tipindeki elemanların RAM’de art arda (bitişik) bellek hücrelerinde tutulduğu sabit boyutlu doğrusal veri yapısıdır. Bitişik yerleşim sayesinde herhangi bir `dizi[i]` elemanının bellek adresi tek bir çarpma ve toplama işlemiyle `BaşlangıçAdresi + i × ElemanBoyutu` formülüyle O(1) zamanda hesaplanır. Ancak bu bitişik yapı, araya ekleme ve aradan silme sırasında elemanların kaydırılmasını zorunlu kılar.',
      analogy:
        'Diziyi numaralı bir sinema koltuk sırası gibi düşünün:\n• "5 numaralı koltukta kim oturuyor?" sorusu anında cevaplanır → O(1).\n• Ancak 2 numaralı koltuğa yeni biri oturmak isterse, 2’den sondakine kadar herkesin bir koltuk sağa kayması gerekir → En kötü durum (0. indise ekleme) O(n)!',
      howItWorks: [
        'Araya Ekleme (indis k): Elemanların üzerine yazılmaması için döngü mutlaka SONDAN BAŞA (`for (int i = es - 1; i >= k; i--)`) kurulur ve `dizi[i + 1] = dizi[i]` ile sağa kaydırılır.',
        'Açılan `dizi[k]` boşluğuna yeni değer yazılır ve aktif eleman sayısı (`es`) 1 artırılır.',
        'Aradan Silme (indis k): Döngü SOLDAN SAĞA (`for (int i = k; i < es - 1; i++)`) kurulur ve `dizi[i] = dizi[i + 1]` ile elemanlar sola çekilir; ardından `es` 1 azaltılır.',
      ],
      workedExample: {
        title: '5 Kapasiteli Dizide 1. İndise 15 Ekleme (es = 4)',
        scenario: 'Başlangıç dizisi: `[10, 20, 30, 40, —]` (es = 4). İndis 1 konumuna `15` ekleniyor:',
        table: {
          headers: ['Adım', 'İşlem', 'Dizi Durumu'],
          rows: [
            ['1', 'i = 3: dizi[4] = dizi[3] (40 sağa)', '[10, 20, 30, —, 40]'],
            ['2', 'i = 2: dizi[3] = dizi[2] (30 sağa)', '[10, 20, —, 30, 40]'],
            ['3', 'i = 1: dizi[2] = dizi[1] (20 sağa)', '[10, —, 20, 30, 40]'],
            ['4', 'dizi[1] = 15; es = 5;', '[10, 15, 20, 30, 40]'],
          ],
        },
        conclusion:
          '3 adet kaydırma yapıldı. Eğer 0. indise eklenseydi tüm `n` eleman kayacağı için en kötü durum maliyeti O(n) olurdu.',
      },
      sim: {
        engine: 'array-search',
        defaultMode: 'insert',
        defaultInput: '10, 20, 30, 40',
      },
      codeKey: 't01-dizi-ekle-sil',
      codeTitle: 'DiziIslemleri.java — Araya Ekleme, Aradan Silme ve Sıralı Ekleme',
      code: `public class DiziIslemleri {
    private int[] dizi;
    private int es; // Dizideki aktif eleman sayisi

    public DiziIslemleri(int kapasite) {
        this.dizi = new int[kapasite];
        this.es = 0;
    }

    // Verilen indise ekleme: sagdan sola kaydirma - O(n)
    public boolean arayaEkle(int indis, int veri) {
        if (es >= dizi.length || indis < 0 || indis > es) {
            return false;
        }
        for (int i = es - 1; i >= indis; i--) {
            dizi[i + 1] = dizi[i];
        }
        dizi[indis] = veri;
        es = es + 1;
        return true;
    }

    // Verilen indisten silme: soldan saga kaydirma - O(n)
    public boolean aradanSil(int indis) {
        if (es == 0 || indis < 0 || indis >= es) {
            return false;
        }
        for (int i = indis; i < es - 1; i++) {
            dizi[i] = dizi[i + 1];
        }
        es = es - 1;
        return true;
    }

    // Kucukten buyuge sirayi bozmadan ekleme - O(n)
    public boolean siraliEkle(int veri) {
        if (es >= dizi.length) {
            return false;
        }
        int i = es - 1;
        while (i >= 0 && dizi[i] > veri) {
            dizi[i + 1] = dizi[i];
            i = i - 1;
        }
        dizi[i + 1] = veri;
        es = es + 1;
        return true;
    }

    public void yazdir() {
        for (int i = 0; i < es; i++) {
            System.out.print(dizi[i] + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        DiziIslemleri d = new DiziIslemleri(10);
        d.siraliEkle(30);
        d.siraliEkle(10);
        d.siraliEkle(40);
        d.siraliEkle(20);
        d.arayaEkle(1, 15);
        d.yazdir();
        d.aradanSil(2);
        d.yazdir();
    }
}`,
      consoleOutput: `10 15 20 30 40 
10 15 30 40 `,
      examFocus: {
        patterns: [
          'Sıralı dizide araya ekleme veya silmenin neden O(n) olduğunu kaydırma sayısıyla açıklamak.',
          'Dizi dolu (`es == dizi.length`) ve geçersiz indis (`indis < 0 || indis > es`) sınır kontrollerini eksiksiz yazmak.',
        ],
        pitfalls: [
          'Araya eklemede döngüyü soldan sağa (`i = indis; i < es; i++`) yazmak! Bu hata tüm sağ elemanların `dizi[indis]` değeriyle ezilmesine yol açar.',
        ],
      },
    },
    {
      id: 't01-c4',
      title: '4. Doğrusal Arama (Linear Search) vs İkili Arama (Binary Search)',
      summary:
        'Doğrusal arama (Linear Search), sırasız veya sıralı her dizide baştan sona tek tek bakarak arananı arar (En iyi O(1), Ortalama/En kötü O(n)). İkili arama (Binary Search) ise YALNIZCA SIRALI dizilerde çalışır; her adımda ortadaki elemana bakarak kalan arama aralığının tam yarısını eler ve O(log n) zamanda sonuca ulaşır.',
      analogy:
        '1.000 sayfalık bir sözlükte "Veri" kelimesini ararken 1. sayfadan tek tek çevirmek Doğrusal Aramadır (en kötü 1000 sayfa). Sözlüğü tam ortadan açıp "M" harfini görünce ilk 500 sayfayı tek seferde çöpe atmak ise İkili Aramadır (en fazla log₂(1000) ≈ 10 deneme)!',
      glossary: [
        {
          term: 'Döngü Değişmezi (Loop Invariant — Princeton algs4)',
          def: 'Aranan anahtar dizide mevcutsa her iterasyonun başında mutlaka `dizi[low .. high]` alt aralığındadır. `low > high` olduğunda aralık boşalır ve elemanın dizide olmadığı kesinleşir.',
        },
        {
          term: 'Rekürans Bağıntısı (OpenDSA)',
          def: 'Her adımda problem boyutu yarıya indiği için T(n) = T(n / 2) + 1, T(1) = 1. Çözümü: T(n) = log₂(n) + 1 = O(log n).',
        },
        {
          term: 'Taşma Korumalı Orta İndis',
          def: '`(low + high) / 2` çok büyük dizilerde `int` taşması (overflow) yapabilir; profesyonel standart `low + (high - low) / 2` yazmaktır.',
        },
      ],
      howItWorks: [
        'Başlangıç: `low = 0`, `high = dizi.length - 1` atanır.',
        'Döngü koşulu `while (low <= high)` (eşitlik dahil! Tek eleman kaldığında da kontrol edilmelidir).',
        'Orta indis hesaplanır: `mid = low + (high - low) / 2`.',
        'Eğer `dizi[mid] == aranan` ise `mid` döndürülür. Eğer `dizi[mid] < aranan` ise sol yarı elenir (`low = mid + 1`). Eğer `dizi[mid] > aranan` ise sağ yarı elenir (`high = mid - 1`).',
        'Döngü `low > high` ile biterse eleman dizide yoktur ve `-1` döndürülür.',
      ],
      workedExample: {
        title: 'Ders Slaytı Örneği: [5, 8, 12, 15, 17, 23, 25, 27] Dizisinde 25 Araması',
        scenario: '8 elemanlı sıralı dizide `aranan = 25` değerini Binary Search ile adım adım izleyelim:',
        table: {
          headers: ['Adım', 'low', 'high', 'mid', 'dizi[mid]', 'Karşılaştırma & Karar'],
          rows: [
            ['1', '0', '7', '3', '15', '15 < 25 → Sol yarıyı ele, yeni low = 3 + 1 = 4'],
            ['2', '4', '7', '5', '23', '23 < 25 → Sol yarıyı ele, yeni low = 5 + 1 = 6'],
            ['3', '6', '7', '6', '25', '25 == 25 → BULUNDU! İndis 6 döndürülür.'],
          ],
        },
        conclusion:
          'Doğrusal arama 7 karşılaştırma yaparken, Binary Search yalnızca 3 karşılaştırmada (≤ log₂(8) = 3) sonuca ulaştı.',
      },
      sim: {
        engine: 'array-search',
        defaultMode: 'binary-search',
        defaultInput: '5, 8, 12, 15, 17, 23, 25, 27',
      },
      codeKey: 't01-binary-search',
      codeTitle: 'AramaAlgoritmalari.java — Doğrusal, İteratif ve Özyinelemeli Binary Search',
      code: `public class AramaAlgoritmalari {
    // 1) Dogrusal Arama (Linear Search) - Sirasiz dizide calisir - O(n)
    public static int dogrusalAra(int[] dizi, int aranan) {
        for (int i = 0; i < dizi.length; i++) {
            if (dizi[i] == aranan) {
                return i;
            }
        }
        return -1;
    }

    // 2) Iteratif Binary Search - Yalnizca sirali dizide - O(log n) zaman, O(1) bellek
    public static int ikiliAraIteratif(int[] dizi, int aranan) {
        int low = 0;
        int high = dizi.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (dizi[mid] == aranan) {
                return mid;
            } else if (dizi[mid] < aranan) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }

    // 3) Ozyinelemeli Binary Search - O(log n) zaman, O(log n) cagri yigiti
    public static int ikiliAraOzyinelemeli(int[] dizi, int low, int high, int aranan) {
        if (low > high) {
            return -1; // Taban kosul: eleman yok
        }
        int mid = low + (high - low) / 2;
        if (dizi[mid] == aranan) {
            return mid;
        }
        if (dizi[mid] < aranan) {
            return ikiliAraOzyinelemeli(dizi, mid + 1, high, aranan);
        }
        return ikiliAraOzyinelemeli(dizi, low, mid - 1, aranan);
    }

    public static void main(String[] args) {
        int[] sirali = {5, 8, 12, 15, 17, 23, 25, 27};
        System.out.println("Iteratif (25): indis " + ikiliAraIteratif(sirali, 25));
        System.out.println("Ozyinelemeli (12): indis " + ikiliAraOzyinelemeli(sirali, 0, sirali.length - 1, 12));
        System.out.println("Olmayan (20): indis " + ikiliAraIteratif(sirali, 20));
    }
}`,
      consoleOutput: `Iteratif (25): indis 6
Ozyinelemeli (12): indis 2
Olmayan (20): indis -1`,
      extraCodes: [
        {
          codeKey: 't01-binary-first-occurrence',
          codeTitle: 'IlkKonumBinarySearch.java — Tekrarlı Sıralı Dizide En Soldaki İndisi Bulma (O(log n))',
          code: `public class IlkKonumBinarySearch {
    // Tekrarli sirali dizide arananin ILK (en soldaki) indisini bulur
    public static int ilkKonumuBul(int[] dizi, int aranan) {
        int low = 0;
        int high = dizi.length - 1;
        int bulunan = -1;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (dizi[mid] == aranan) {
                bulunan = mid;   // Adayi kaydet
                high = mid - 1;  // Daha solda var mi diye aramaya devam et!
            } else if (dizi[mid] < aranan) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return bulunan;
    }

    public static void main(String[] args) {
        int[] d = {5, 8, 15, 15, 15, 23, 25};
        System.out.println("15'in ilk indisi: " + ilkKonumuBul(d, 15));
    }
}`,
          consoleOutput: `15'in ilk indisi: 2`,
        },
      ],
      examFocus: {
        patterns: [
          'Verilen sıralı dizide Binary Search’ün her adımındaki `low, mid, high` değerlerini tablo olarak izlemek.',
          'İteratif (O(1) bellek) vs Özyinelemeli (O(log n) yığıt belleği) Binary Search farkını açıklamak.',
        ],
        pitfalls: [
          'Sırasız diziye Binary Search uygulamak! Dizi sıralı değilse sonuç tamamen yanlıştır.',
          '`while (low < high)` yazıp tek elemanlı alt aralığı (`low == high`) kontrol etmeden döngüden çıkmak.',
          '`low = mid` veya `high = mid` yazmak! `mid + 1` / `mid - 1` kullanılmazsa iki eleman kaldığında sonsuz döngü oluşur.',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'Princeton Algorithms 4th Ed. — Analysis of Algorithms & Binary Search',
      url: 'https://algs4.cs.princeton.edu/',
      note: 'Binary Search döngü değişmezi (loop invariant) ve büyüme sırası (order of growth) analizi.',
    },
    {
      label: 'OpenDSA (Virginia Tech) — Asymptotic Analysis & Binary Search Recurrence',
      url: 'https://opendsa-server.cs.vt.edu/',
      note: 'En iyi/ortalama/en kötü durum analizleri ve T(n) = T(n/2) + 1 reküransı.',
    },
    {
      label: 'Open Data Structures (Java) — Mathematical Background & Arrays',
      url: 'https://opendatastructures.org/ods-java/',
      note: 'Asimptotik sınırlar ve dizi işlemlerinin zaman/alan maliyetleri.',
    },
  ],
  examQuestions: [
    {
      id: 't01-q1',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 1',
      title: '4 Kod Parçası İçin En Kötü Durum Big-O Analizi (Sabit Eşik Tuzağı)',
      points: '8p',
      questionType: 'Big-O Analizi',
      imageKeys: ['2025_vize/2025_vize_sayfa_2.jpg', '2021_vize/2021_vize_sayfa_2.jpg'],
      questionText:
        'Aşağıdaki her kod bölümü için Big-O notasyonuna göre n’e bağlı en kötü çalışma zamanını yazınız:\n(1) for (i = 0; i < n; i += 2) for (j = 0; j < n * n / 3; j++) x += j;\n(2) for (i = 1; i < n; i *= 2) for (j = 0; j < n * n / 3; j++) x += j;\n(3) for (i = 0; i < n; i++) { if (n < 1000) { for (j = 0; j < n; j++) x += 1; } else x += 1; }\n(4) int foo(int n) { if (n < 10) return n; if (n < 1000) return n * foo(n - 2); return n * foo(n / 2); }',
      whatIsAsked:
        '4 ayrı kod parçasının n → ∞ asimptotik sınırındaki en kötü durum (Worst-Case) Big-O zaman karmaşıklığını bulmak.',
      strategy:
        'Önce iç içe döngülerde dış ve iç tur sayılarını çarp, sabit katsayıları (1/2, 1/3) at. `if (n < 1000)` gibi SABİT eşiklerde ise Big-O tanımı gereği `n → ∞` (yani `n >= 1000`) durumuna bak!',
      steps: [
        'Madde (1): Dış döngü 2’şer arttığı için `n/2` tur döner. İç döngü her dış turda `n²/3` tur döner. Toplam işlem: `(n/2) · (n²/3) = n³/6` → sabit `1/6` atılır → O(n³).',
        'Madde (2): Dış döngü `i = 1, 2, 4, 8, ..., 2^k < n` şeklinde 2 kat büyüdüğünden `log₂(n)` tur döner. İç döngü her turda `n²/3` kez çalışır. Çarpım: `(n²/3) · log₂(n)` → O(n² log n).',
        'Madde (3): `n < 1000` iken iç döngü çalışsa da Big-O `n → ∞` içindir (`n₀ = 1000` sonrası). `n ≥ 1000` için daima `else` kolu (`O(1)`) çalışır. Toplam: `n · O(1)` → O(n).',
        'Madde (4): Büyük `n` değerlerinde (`n ≥ 1000`) `foo(n/2)` çağrılır; `n` 1000’in altına inene kadar `log₂(n/1000)` çağrı yapılır. 1000’in altında `foo(n - 2)` en fazla `500` (sabit `O(1)`) çağrı ekler. Toplam: `O(log n) + O(1)` → O(log n).',
      ],
      traceTable: {
        headers: ['Madde', 'Dış / Rekürans Davranışı', 'İç Maliyet', 'Frekans Formülü', 'Big-O Sonuç'],
        rows: [
          ['(1)', 'i += 2 → n/2 tur', 'n²/3 tur', 'n³/6', 'O(n³)'],
          ['(2)', 'i *= 2 → log₂(n) tur', 'n²/3 tur', '(n² · log₂ n)/3', 'O(n² log n)'],
          ['(3)', 'n ≥ 1000 için else kolu', 'O(1)', 'n · 1', 'O(n)'],
          ['(4)', 'T(n) = T(n/2) + 1 (n ≥ 1000)', 'O(1) + ≤500 sabit', 'log₂(n) + 500', 'O(log n)'],
        ],
      },
      codeKey: 't01-exam-q1-bigo-sayac',
      codeTitle: 'Vize2025Soru1Analiz.java — 4 Maddeyi Adım Sayacıyla Doğrulama',
      code: `public class Vize2025Soru1Analiz {
    // Madde (1): O(n^3)
    public static long madde1(int n) {
        long adim = 0;
        for (int i = 0; i < n; i = i + 2) {
            for (int j = 0; j < (n * n) / 3; j++) {
                adim = adim + 1;
            }
        }
        return adim;
    }

    // Madde (2): O(n^2 log n)
    public static long madde2(int n) {
        long adim = 0;
        for (int i = 1; i < n; i = i * 2) {
            for (int j = 0; j < (n * n) / 3; j++) {
                adim = adim + 1;
            }
        }
        return adim;
    }

    // Madde (3): n >= 1000 icin else kolu calisir -> O(n)
    public static long madde3(int n) {
        long adim = 0;
        for (int i = 0; i < n; i++) {
            if (n < 1000) {
                for (int j = 0; j < n; j++) {
                    adim = adim + 1;
                }
            } else {
                adim = adim + 1;
            }
        }
        return adim;
    }

    // Madde (4): O(log n) cagri sayisi
    public static int madde4CagriSayisi(int n) {
        if (n < 10) {
            return 1;
        }
        if (n < 1000) {
            return 1 + madde4CagriSayisi(n - 2);
        }
        return 1 + madde4CagriSayisi(n / 2);
    }
}`,
      consoleOutput: `n = 2000 -> madde3 adim = 2000 (dogrusal!), madde4 cagri = 497 (log n + sabit)`,
      finalResult: '(1) O(n³)   |   (2) O(n² log n)   |   (3) O(n)   |   (4) O(log n)',
      pitfall:
        '(3) ve (4) maddelerinde `if (n < 1000)` kolunu n büyüdüğünde de çalışıyormuş gibi düşünüp O(n²) veya O(n) yazmak! Sabit eşik n → ∞ için asimptotik maliyeti değiştirmez.',
    },
    {
      id: 't01-q2',
      year: '2023',
      examName: '2023 Vize (A) — Soru 1',
      title: 'silly(n, x, y), Logaritmik Döngü ve İç İçe While Analizi',
      points: '10p',
      questionType: 'Big-O Analizi',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        'Aşağıdaki program parçalarının n’e bağlı en kötü çalışma zamanlarını veriniz:\n1) silly(n, x, y):\n   for (i = 0; i < n; i++) {\n       if (x < y) for (j = 0; j < n * n; j++) println(...);\n       else println(...);\n   }\n2) toplam = 0; for (i = 1; i < N; i *= 2) toplam++;\n3) for (i = 0; i < n; i++) { j = 0; while (j < n) { println(...); j++; } }',
      whatIsAsked:
        'Parametreye bağlı dallanma (`x < y`), geometrik artan döngü (`i *= 2`) ve sıfırlanan iç `while` döngüsünün en kötü durum karmaşıklıklarını bulmak.',
      strategy:
        '`if (x < y)` koşulu `n`’ye bağlı sabit bir eşik DEĞİLDİR; dış girdi (`x, y`) her `n` için `x < y` gelecek şekilde seçilebilir. Bu yüzden en kötü durumda pahalı kol seçilir!',
      steps: [
        'Madde (1): En kötü durumda `x < y` doğrudur. Dış `for` döngüsü `n` kez, iç `for` döngüsü her seferinde `n²` kez çalışır. Toplam: `n · n²` = O(n³).',
        'Madde (2): `i` değerleri `1, 2, 4, 8, ..., 2^k` şeklinde ilerler. `2^k < N` olduğundan `k = ⌈log₂(N)⌉` tur döner → O(log N).',
        'Madde (3): Dış `for` her turda `j = 0` sıfırlaması yaptığı için iç `while` döngüsü her dış turda tam `n` kez çalışır. Toplam: `n · n` = O(n²).',
      ],
      traceTable: {
        headers: ['Madde', 'Dış Tur', 'İç Tur', 'En Kötü Durum Sebebi', 'Big-O'],
        rows: [
          ['1) silly(n,x,y)', 'n', 'n² (x < y ise)', 'x ve y dış parametre; her n için x < y olabilir', 'O(n³)'],
          ['2) i *= 2', 'log₂(N)', 'O(1)', 'Her adımda kalan aralık/kat 2 ile ölçeklenir', 'O(log N)'],
          ['3) for + while', 'n', 'n', 'j her dış turda 0’a sıfırlanıyor', 'O(n²)'],
        ],
      },
      sim: {
        engine: 'array-search',
        defaultMode: 'binary-search',
        defaultInput: '4, 8, 15, 16, 23, 42, 55, 70',
        title: 'O(log N) Sezgisi: Her Adımda 2’ye Bölünme / 2 Kat Büyüme (Binary Search Simülatörü)',
      },
      codeKey: 't01-exam-q2-silly',
      codeTitle: 'Vize2023Soru1.java — 3 Kod Parçasının Temiz Java Gösterimi',
      code: `public class Vize2023Soru1 {
    // 1) En kotu durum (x < y): O(n^3), en iyi durum (x >= y): O(n)
    public static long silly(int n, int x, int y) {
        long islem = 0;
        for (int i = 0; i < n; i++) {
            if (x < y) {
                for (int j = 0; j < n * n; j++) {
                    islem = islem + 1;
                }
            } else {
                islem = islem + 1;
            }
        }
        return islem;
    }

    // 2) Geometrik artis (i = i * 2): O(log N)
    public static int logaritmikDongu(int N) {
        int toplam = 0;
        for (int i = 1; i < N; i = i * 2) {
            toplam = toplam + 1;
        }
        return toplam;
    }

    // 3) j her dis turda sifirlandigi icin: O(n^2)
    public static long icIceWhile(int n) {
        long islem = 0;
        for (int i = 0; i < n; i++) {
            int j = 0;
            while (j < n) {
                islem = islem + 1;
                j = j + 1;
            }
        }
        return islem;
    }
}`,
      consoleOutput: `silly(10, 1, 5) = 1000 (n^3) | logaritmikDongu(1024) = 10 | icIceWhile(10) = 100`,
      finalResult: '1) O(n³)   |   2) O(log N)   |   3) O(n²)',
      pitfall:
        '2025 Vize S1’deki `if (n < 1000)` ile buradaki `if (x < y)` koşulunu karıştırmak! `n < 1000` büyüyen `n` için devre dışı kalır ama `x < y` her `n` için geçerli olabilir.',
    },
    {
      id: 't01-q3',
      year: '2023',
      examName: '2023 Final — Soru 3',
      title: 'Sıralı Dizi, AVL Ağacı ve Hash Tablosu En Kötü Durum (Worst-Case) Tablosu',
      points: '5p',
      questionType: 'Big-O Analizi',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        'Verilen veri yapılarında yapılan işlemlerin EN KÖTÜ durumlarına (Worst-Case) göre Big-O tablosunu doldurunuz.\nSatırlar: Sıralı Dizi, AVL Ağacı, Hash Tablosu.\nSütunlar: Ekleme, Silme, Minimum Elemanı Bulma.',
      whatIsAsked:
        'Ortalama durum (Average-Case) ile En Kötü Durumu (Worst-Case) karıştırmadan 3×3 karmaşıklık tablosunu eksiksiz doldurmak.',
      strategy:
        'Her hücrede "başıma gelebilecek EN KÖTÜ senaryo ne?" diye sor: Sıralı dizide en başa ekleme/silme tüm elemanları kaydırır; AVL daima dengelidir; Hash’te tüm anahtarlar aynı göze çakışabilir!',
      steps: [
        'Sıralı Dizi: Ekleme ve Silmede yer açmak/boşluk kapatmak için tüm elemanlar kaydırılabilir → O(n). Minimum eleman daima `dizi[0]` konumundadır → O(1).',
        'AVL Ağacı: Denge faktörü `{-1, 0, +1}` korunduğundan yükseklik daima `h = O(log n)`’dir. Ekleme, Silme ve en sola inerek Minimum Bulma hepsi O(log n).',
        'Hash Tablosu: En kötü durumda tüm `n` eleman aynı hash indeksine çakışır (tek uzun zincir veya tam tarama) → Ekleme O(n), Silme O(n). Hash sıralı bir yapı olmadığından Minimum Bulma için tüm tablo/elemanlar gezilir → O(n) (veya boş gözlerle birlikte O(n + M)).',
      ],
      traceTable: {
        headers: ['Veri Yapısı', 'Ekleme (Worst)', 'Silme (Worst)', 'Minimum Bulma (Worst)'],
        rows: [
          ['Sıralı Dizi', 'O(n) — kaydırma', 'O(n) — kaydırma', 'O(1) — dizi[0]'],
          ['AVL Ağacı', 'O(log n) — dengeli', 'O(log n) — dengeli', 'O(log n) — en sol yaprak'],
          ['Hash Tablosu', 'O(n) — tam çakışma', 'O(n) — tam çakışma', 'O(n) veya O(n + M) — sırasız'],
        ],
      },
      sim: {
        engine: 'array-search',
        defaultMode: 'insert',
        defaultInput: '10, 20, 30, 40, 50',
        title: 'Sıralı Dizide Araya/Başa Ekleme Neden O(n)? (Canlı Kaydırma Simülatörü)',
      },
      finalResult:
        'Sıralı Dizi: O(n), O(n), O(1)  |  AVL: O(log n), O(log n), O(log n)  |  Hash: O(n), O(n), O(n)',
      pitfall:
        'Hash tablosuna ortalama durum olan O(1) yazmak! Soru özellikle EN KÖTÜ durum (Worst-Case) istemektedir; tam çakışmada Hash O(n)’e düşer.',
    },
    {
      id: 't01-q4',
      year: '2024',
      examName: '2024 Vize (1) — Soru 1a',
      title: '6 Asimptotik Karmaşıklık Sınıfını En Hızlıdan En Yavaşa Sıralama',
      points: '3p',
      questionType: 'Big-O Analizi',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_1.jpg'],
      questionText:
        'O(1), O(n log n), O(n), O(n²), O(log n), O(n!) karmaşıklıklarını en hızlıdan en yavaşa (küçükten büyüğe) doğru sıralayınız.',
      whatIsAsked:
        'Temel büyüme sınıflarını `n → ∞` için işlem sayısı en az olandan en çok olana doğru sıralamak.',
      strategy:
        'Tereddüt edersen `n = 16` gibi somut bir sayı koyup yaklaşık değerleri kıyasla: `1 < 4 < 16 < 64 < 256 < 20.9 trilyon`!',
      steps: [
        'Sabit zaman `O(1)` girdi boyutundan bağımsız olduğu için en hızlıdır.',
        'Logaritmik `O(log n)` her katlanmada sadece 1 artar (n=16 için 4).',
        'Doğrusal `O(n)` girdiyle birebir artar (n=16 için 16).',
        'Lineer-logaritmik `O(n log n)` verimli sıralama sınırıdır (n=16 için 64).',
        'Karesel `O(n²)` iç içe iki döngüdür (n=16 için 256).',
        'Faktöriyel `O(n!)` tüm permütasyonları tarar ve en yavaştır (n=16 için ~2.09 × 10¹³).',
      ],
      traceTable: {
        headers: ['Sıra', 'Karmaşıklık', 'n = 16 İçin Yaklaşık İşlem', 'Tipik Örnek'],
        rows: [
          ['1 (En Hızlı)', 'O(1)', '1', 'Dizi indeks erişimi `arr[i]`'],
          ['2', 'O(log n)', '4', 'Binary Search'],
          ['3', 'O(n)', '16', 'Doğrusal arama, dizi tarama'],
          ['4', 'O(n log n)', '64', 'Merge Sort, Heap Sort'],
          ['5', 'O(n²)', '256', 'Bubble / Insertion / Selection Sort'],
          ['6 (En Yavaş)', 'O(n!)', '20.922.789.888.000', 'Gezgin Satıcı kaba kuvvet'],
        ],
      },
      finalResult: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n!)',
      pitfall:
        'Sorudaki "en hızlıdan en yavaşa" ifadesini ters okuyup büyükten küçüğe sıralamak! En hızlı = en az işlem = en küçük büyüme hızı (`O(1)`).',
    },
    {
      id: 't01-q5',
      year: '2024',
      examName: '2024 Vize (1) — Soru 6',
      title: 'Birbirini Çağıran 4 Fonksiyonun Karmaşıklık Analizi (func1 – func4)',
      points: '12p',
      questionType: 'Big-O Analizi',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_5.jpg'],
      questionText:
        'Aşağıdaki birbirini çağıran dört fonksiyonun çalışma zamanı karmaşıklıklarını belirleyiniz:\n• func1(N): i = 0’dan N*N’e kadar i++ ile döner.\n• func2(M): i = 1’den M’ye kadar sum += i * log(i) hesaplar.\n• func3(L): L turluk for döngüsünde her adımda func1(L) + func2(L) çağırır.\n• func4(L): L tek ise L turluk döngüde func1(L), L çift ise L turluk döngüde func2(L) çağırır.',
      whatIsAsked:
        'Alt fonksiyonların karmaşıklığını tek tek çıkarıp, onları döngü içinde çağıran üst fonksiyonlarda çarpma ve en kötü durum kuralını uygulamak.',
      strategy:
        'İçeriden dışarıya (bottom-up) çöz: Önce `func1` ve `func2`’yi bul, sonra `func3` ve `func4`’teki döngü sayısı `L` ile çarp!',
      steps: [
        '`func1(N)`: `i` değişkeni `0`’dan `N*N`’e kadar 1’er artıyor. Gövde `O(1)` olduğundan toplam `N²` adım → O(N²).',
        '`func2(M)`: `i` değişkeni `1`’den `M`’ye kadar 1’er artıyor. Her adımda `Math.log(i)` sabit zamanlı (`O(1)`) bir matematik işlemidir. Toplam `M · O(1)` → O(M).',
        '`func3(L)`: `L` kez dönen döngüde her turda `func1(L)` (`O(L²)`) ve `func2(L)` (`O(L)`) art arda çağrılır. Bir turun maliyeti `O(L² + L) = O(L²)`. `L` tur toplamı: `L · O(L²)` → O(L³).',
        '`func4(L)`: `L` tek iken maliyet `L · O(L²) = O(L³)`, `L` çift iken maliyet `L · O(L) = O(L²)`. Big-O en kötü durumu (üst sınırı) istediğinden `max(O(L³), O(L²))` = O(L³).',
      ],
      traceTable: {
        headers: ['Fonksiyon', 'Döngü / Yapı', 'Adım Başı Maliyet', 'Toplam Hesap', 'Big-O'],
        rows: [
          ['func1(N)', 'i = 0 .. N² - 1', 'O(1)', 'N² · 1', 'O(N²)'],
          ['func2(M)', 'i = 1 .. M', 'O(1) (`log(i)` sabit)', 'M · 1', 'O(M)'],
          ['func3(L)', 'L tur', 'O(L²) + O(L) = O(L²)', 'L · L²', 'O(L³)'],
          ['func4(L)', 'L tek → L tur func1(L)', 'En kötü: O(L²)', 'L · L²', 'O(L³)'],
        ],
      },
      codeKey: 't01-exam-q5-funcs',
      codeTitle: 'Vize2024Soru6.java — func1, func2, func3 ve func4 Uygulaması',
      code: `public class Vize2024Soru6 {
    // O(N^2)
    public static long func1(int N) {
        long sayac = 0;
        for (int i = 0; i < N * N; i++) {
            sayac = sayac + 1;
        }
        return sayac;
    }

    // O(M) — Math.log(i) sabit zamanli O(1) kabul edilir
    public static double func2(int M) {
        double sum = 0.0;
        for (int i = 1; i <= M; i++) {
            sum = sum + i * Math.log(i);
        }
        return sum;
    }

    // O(L) * (O(L^2) + O(L)) = O(L^3)
    public static void func3(int L) {
        for (int i = 0; i < L; i++) {
            func1(L);
            func2(L);
        }
    }

    // L tek iken O(L^3), L cift iken O(L^2) -> En kotu durum: O(L^3)
    public static void func4(int L) {
        if (L % 2 == 1) {
            for (int i = 0; i < L; i++) {
                func1(L);
            }
        } else {
            for (int i = 0; i < L; i++) {
                func2(L);
            }
        }
    }
}`,
      consoleOutput: `func1(10) = 100 adim | func3(10) = 10 * (100 + 10) = 1100 temel adim`,
      finalResult: 'func1: O(N²),  func2: O(M),  func3: O(L³),  func4 (En kötü): O(L³)',
      pitfall:
        'func2 içindeki `log(i)` ifadesini görünce döngünün logaritmik büyüdüğünü sanıp O(M log M) yazmak! `log(i)` sadece gövdede çağrılan O(1) aritmetik işlemdir.',
    },
  ],
  predictedQuestions: [
    {
      id: 't01-p1',
      title: 'Tahmini 1: Üçgen İç İçe Döngü (j = i..n)',
      difficulty: 'Sınav Klasik',
      questionText: '`for (int i = 0; i < n; i++) for (int j = i; j < n; j++) x++;` kodunun tam adım sayısı ve Big-O değeri nedir?',
      solutionSummary: 'Toplam adım n + (n-1) + ... + 1 = n(n+1)/2 olur. Sabitler atıldığında O(n²).',
    },
    {
      id: 't01-p2',
      title: 'Tahmini 2: İki Farklı Girdi Boyutu (n ve m)',
      difficulty: 'Orta',
      questionText: 'Birbirinden bağımsız iki dizi (boyutları n ve m) ardışık iki ayrı for döngüsüyle taranırsa Big-O nedir?',
      solutionSummary: 'Ardışık oldukları için çarpılmaz, toplanır: O(n + m). İç içe olsalardı O(n * m) olurdu.',
    },
    {
      id: 't01-p3',
      title: 'Tahmini 3: Sıralı Dizide İlk Tekrarı Bulan Binary Search',
      difficulty: 'Zor',
      questionText: 'Tekrarlı eleman içeren sıralı dizide aranan `x` değerinin EN SOLDAKİ (ilk) indisini O(log n) zamanda bulan metodu yazınız.',
      solutionSummary: '`dizi[mid] == x` bulunduğunda hemen return etmek yerine `sonuc = mid; high = mid - 1;` yaparak sol yarıda aramaya devam edilir.',
    },
    {
      id: 't01-p4',
      title: 'Tahmini 4: Kök(n) Döngüsü (i * i <= n)',
      difficulty: 'Orta',
      questionText: '`for (int i = 1; i * i <= n; i++) toplam += i;` döngüsünün karmaşıklığı nedir?',
      solutionSummary: 'i en fazla √n değerine kadar artar, dolayısıyla çalışma zamanı O(√n) olur.',
    },
  ],
};
