import { TopicData } from '../../types';

export const topic06: TopicData = {
  id: '06-hash',
  number: '06',
  shortTitle: 'Karma Tablolar (Hash)',
  title: '06. Karma Tablolar (Hash Tables): Hashing, Chaining, Probing ve Tombstone',
  examWeight: 'Yüksek (8 Çıkmış Soru)',
  ready: true,
  overview:
    'Karma Tablolar (Hash Tables), anahtarları (key) bir karma fonksiyonu h(k) ile doğrudan dizi indisine eşleyerek ortalama O(1) zamanda ekleme, arama ve silme sunan en hızlı arama yapılarından biridir. Sınavlarda hem 4 çakışma çözüm yöntemi (Separate Chaining, Linear Probing, Quadratic Probing, Double Hashing) hem de yük faktörü (α), birincil/ikincil kümelenme, Tombstone (Mezar Taşı) silme ve son tablodan ekleme sırası çıkarma düzenli olarak sorulur.',
  concepts: [
    {
      id: 't06-c1',
      title: '1. Hash Tablosu Neden Var? Karma Fonksiyonları, Çakışma, Yük Faktörü (α) ve Rehashing',
      summary:
        'Sırasız dizide arama O(n), sıralı dizide Binary Search O(log n) sürer. Hash tablosu ise aranan anahtarı tek bir matematiksel formülle (`h(k) = k mod M`) doğrudan bellek adresine çevirerek ortalama O(1) erişim sağlar. İki farklı anahtarın aynı indise düşmesine Çakışma (Collision) denir; iyi bir karma fonksiyonu anahtarları 0 .. M-1 aralığına olabildiğince eşit (tekdüze / uniform) dağıtmalıdır.',
      analogy:
        'Gerçek Hayat Hikayesi — "10.000 Kitaplı Kütüphane ve 101 Raf":\n10.000 kitabı tek tek gezerek aramak O(n) sürer. Bunun yerine her kitabın barkod numarasının 101’e bölümünden kalanı (`raf = barkod % 101`) hesaplayıp o rafa koyarsanız, bir kitabı ararken diğer 100 rafa hiç bakmadan doğrudan ilgili rafa gidersiniz (O(1))!\nPeki neden 100 yerine 101 (ASAL SAYI)? Çünkü barkodlar genelde çift veya 10’un katı biter; M = 100 seçilirse çift raflar aşırı dolar, tek raflar boş kalır. M asal sayı seçildiğinde ortak bölen kalmadığı için çakışmalar dramatik biçimde azalır!',
      glossary: [
        {
          term: 'Bölme Yöntemi (Division Method)',
          def: '`h(k) = k mod M`. En yaygın karma fonksiyonudur. Negatif anahtarlar için Java’da `((k % M) + M) % M` kullanılır.',
        },
        {
          term: 'Yük Faktörü (Load Factor — α = n / M)',
          def: 'Tablodaki eleman sayısının (n) tablo boyutuna (M) oranıdır. Açık adreslemede α daima ≤ 1 olmalıdır (pratikte 0.5–0.75).',
        },
        {
          term: 'Rehashing (Yeniden Boyutlandırma)',
          def: 'Yük faktörü eşiği (örn. 0.75) aşıldığında tablo boyutu yaklaşık 2 katına (en yakın asal sayıya) çıkarılır ve mevcut tüm anahtarlar yeni `M` ile baştan yerleştirilir (O(n) maliyet, amortize O(1)).',
        },
        {
          term: 'Ortalama O(1) vs En Kötü Durum O(n)',
          def: 'Tüm anahtarlar aynı indise çakışırsa arama/ekleme/silme en kötü durumda O(n), minimum eleman bulma ise tablo sırasız olduğu için O(n + M) olur (2023 Final S3).',
        },
      ],
      workedExample: {
        title: '2019–2020 Sınav Sorusu: Neden i² mod 10 Kötü Bir Hash Fonksiyonudur?',
        scenario: '0..2020 arası sayıları 10 hücreli (0..9) tabloya dağıtırken `h1(i) = i mod 10` ile `h2(i) = i² mod 10` karşılaştıralım:',
        table: {
          headers: ['Son Basamak (i % 10)', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
          rows: [
            ['i mod 10 (Tekdüze ✓)', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
            ['i² mod 10 (Dengesiz ✗)', '0', '1', '4', '9', '6', '5', '6', '9', '4', '1'],
          ],
        },
        conclusion:
          '`i² mod 10` asla 2, 3, 7 ve 8 indislerini üretemez! Tablonun %40’ı sonsuza kadar boş kalırken 1, 4, 6, 9 hücrelerinde yoğun çakışma oluşur. Doğru seçim tekdüze dağılım veren `i mod 10`’dur.',
      },
      codeKey: 't06-hash-and-rehash',
      codeTitle: 'HashFonksiyonVeRehash.java — Negatif Korumalı Mod, String Hash ve Otomatik Rehashing',
      code: `public class HashFonksiyonVeRehash {
    private static final int BOS = -1;
    private int[] tablo;
    private int M;
    private int elemanSayisi;

    public HashFonksiyonVeRehash(int baslangicBoyut) {
        this.M = baslangicBoyut;
        this.tablo = new int[M];
        this.elemanSayisi = 0;
        for (int i = 0; i < M; i++) {
            tablo[i] = BOS;
        }
    }

    // Negatif sayilarda bile 0..M-1 araligi garantiler
    public int hashInt(int anahtar) {
        int h = anahtar % M;
        if (h < 0) {
            h = h + M;
        }
        return h;
    }

    // String anahtarlar icin Polinom Yuvarlanan Hash (31 tabanli)
    public int hashString(String metin) {
        int h = 0;
        for (int i = 0; i < metin.length(); i++) {
            h = (h * 31 + metin.charAt(i)) % M;
        }
        return h;
    }

    public double yukFaktoru() {
        return (double) elemanSayisi / M;
    }

    // Yuk faktoru > 0.70 olunca tabloyu 2 katina cikarip yeniden yerlestirir (Rehashing)
    public void ekle(int anahtar) {
        if ((double) (elemanSayisi + 1) / M > 0.70) {
            rehash();
        }
        int h = hashInt(anahtar);
        while (tablo[h] != BOS) {
            if (tablo[h] == anahtar) {
                return;
            }
            h = (h + 1) % M;
        }
        tablo[h] = anahtar;
        elemanSayisi = elemanSayisi + 1;
    }

    private void rehash() {
        int[] eskiTablo = tablo;
        M = M * 2 + 1; // Yeni tek boyut
        tablo = new int[M];
        elemanSayisi = 0;
        for (int i = 0; i < M; i++) {
            tablo[i] = BOS;
        }
        for (int i = 0; i < eskiTablo.length; i++) {
            if (eskiTablo[i] != BOS) {
                ekle(eskiTablo[i]);
            }
        }
    }

    public static void main(String[] args) {
        HashFonksiyonVeRehash ht = new HashFonksiyonVeRehash(5);
        int[] veriler = {12, 22, 32, 42, 52};
        for (int i = 0; i < veriler.length; i++) {
            ht.ekle(veriler[i]);
        }
        System.out.println("Yeni tablo boyutu M = " + ht.M + ", yuk faktoru = " + ht.yukFaktoru());
    }
}`,
      consoleOutput: `Yeni tablo boyutu M = 11, yuk faktoru = 0.45454545454545453`,
      examFocus: {
        patterns: [
          '2023 Final S3: Hash tablosunun en kötü durum (Worst-Case) karmaşıklıkları: Ekleme O(n), Silme O(n), Minimum Bulma O(n + M).',
          '2019–2020 S6: Hangi hash fonksiyonu anahtarları 0..9 arasına eşit dağıtır?',
        ],
        pitfalls: [
          'Rehashing yaparken eski diziyi doğrudan yeni dizinin başına `System.arraycopy` ile kopyalamak! Boyut `M` değiştiği için her anahtarın `k % yeniM` indisi baştan hesaplanmalıdır.',
        ],
      },
    },
    {
      id: 't06-c2',
      title: '2. Ayrık Zincirleme (Separate Chaining / Açık Karma)',
      summary:
        'Ayrık Zincirlemede (Separate Chaining) hash tablosunun her hücresi (kova / bucket) doğrudan veri yerine bir bağlı listenin baş (`head`) işaretçisini tutar. Aynı indise düşen tüm anahtarlar o hücrenin bağlı listesine arka arkaya eklenir. Tablo asla "tamamen doldu" hatası vermez (α > 1 olabilir) ve silme işlemi standart bağlı liste silmesi olduğu için Tombstone gerektirmez.',
      analogy:
        'Apartman Posta Kutuları Benzetmesi:\nHer dairenin bir posta kutusu (tablo indisi) vardır. Aynı daireye aynı gün 4 mektup gelirse (çakışma), 4’ü de aynı posta kutusunun içinde üst üste (bağlı liste zinciri) durur; başka dairenin kutusuna taşmazlar!',
      workedExample: {
        title: '2018 Final S4: M = 10 İçin 76, 93, 40, 47, 10, 3, 17, 66, 5 Ayrık Zincirleme',
        scenario: 'h(k) = k mod 10 ile her anahtar kendi son basamağına ait zincire eklenir:',
        table: {
          headers: ['Kova İndisi', 'Zincir (Bağlı Liste)', 'Zincir Uzunluğu'],
          rows: [
            ['[0]', '40 → 10', '2'],
            ['[3]', '93 → 3', '2'],
            ['[5]', '5', '1'],
            ['[6]', '76 → 66', '2'],
            ['[7]', '47 → 17', '2'],
            ['[1, 2, 4, 8, 9]', 'null (Boş)', '0'],
          ],
        },
        conclusion: 'Ortalama arama maliyeti O(1 + α). Java 8 `HashMap` bir kova uzunluğu 8’i aştığında en kötü durumu O(n)’den O(log n)’e düşürmek için zinciri Kırmızı-Siyah Ağaca dönüştürür.',
      },
      sim: {
        engine: 'hash',
        defaultMode: 'chaining',
        defaultInput: '76, 93, 40, 47, 10, 3, 17, 66, 5',
      },
      codeKey: 't06-chaining',
      codeTitle: 'AyrikZincirlemeHash.java — Lab 7 Standardında put, get, remove ve goster',
      code: `public class AyrikZincirlemeHash {
    static class Dugum {
        int key;
        int value;
        Dugum ileri;

        Dugum(int key, int value) {
            this.key = key;
            this.value = value;
            this.ileri = null;
        }
    }

    private Dugum[] kovalar;
    private int M;

    public AyrikZincirlemeHash(int M) {
        this.M = M;
        this.kovalar = new Dugum[M];
    }

    private int hash(int key) {
        int h = key % M;
        if (h < 0) {
            h = h + M;
        }
        return h;
    }

    public void put(int key, int value) {
        int indis = hash(key);
        if (kovalar[indis] == null) {
            kovalar[indis] = new Dugum(key, value);
            return;
        }
        Dugum curr = kovalar[indis];
        while (curr.ileri != null && curr.key != key) {
            curr = curr.ileri;
        }
        if (curr.key == key) {
            curr.value = value; // Ayni anahtar varsa deger guncellenir
        } else {
            curr.ileri = new Dugum(key, value);
        }
    }

    public int get(int key) {
        int indis = hash(key);
        Dugum curr = kovalar[indis];
        while (curr != null) {
            if (curr.key == key) {
                return curr.value;
            }
            curr = curr.ileri;
        }
        return -1;
    }

    public boolean remove(int key) {
        int indis = hash(key);
        Dugum curr = kovalar[indis];
        Dugum prev = null;
        while (curr != null && curr.key != key) {
            prev = curr;
            curr = curr.ileri;
        }
        if (curr == null) {
            return false;
        }
        if (prev == null) {
            kovalar[indis] = curr.ileri;
        } else {
            prev.ileri = curr.ileri;
        }
        return true;
    }
}`,
      consoleOutput: `[0]: 40 -> 10 | [3]: 93 -> 3 | [5]: 5 | [6]: 76 -> 66 | [7]: 47 -> 17`,
    },
    {
      id: 't06-c3',
      title: '3. Açık Adresleme: Linear Probing, Quadratic Probing ve Kümelenme (Clustering)',
      summary:
        'Açık Adreslemede (Open Addressing / Closed Hashing) ek bağlı liste kullanılmaz; TÜM elemanlar doğrudan hash dizisinin kendi hücrelerinde saklanır. Bir çakışma olduğunda belirli bir sınama (probing) formülüyle boş hücre bulunana kadar dizide sıçrama yapılır.',
      analogy:
        'Dolu Otopark Benzetmesi (Medium):\n• **Linear Probing (`+1, +2, +3...`):** 0 numaralı park yeri doluysa hemen yanındaki 1’e, o da doluysa 2’ye bakarsınız. Sonuçta yan yana dev bir araba konvoyu birikir (**Birincil Kümelenme / Primary Clustering**) ve yeni gelen her araba tüm konvoyu gezmek zorunda kalır!\n• **Quadratic Probing (`+1², +2², +3²...`):** Dolu yere denk gelince `+1, +4, +9, +16` şeklinde kare adımlarla uzağa atlarsınız! Konvoy dağılır, ama aynı başlangıç `h(k)` değerine düşen anahtarlar yine aynı sıçrama yolunu takip eder (**İkincil Kümelenme / Secondary Clustering**).',
      table: {
        headers: ['Yöntem', 'Sınama Formülü (i = 0, 1, 2...)', 'Kümelenme Tipi', 'Önemli Şart / Uyarı'],
        rows: [
          ['Separate Chaining', 'h(k) = k % M (Bağlı Liste)', 'Kümelenme YOK', 'α > 1 olabilir, pointer belleği harcar'],
          ['Linear Probing', '(h(k) + i) % M', 'Birincil (Primary)', 'Boş yer varsa daima bulur ama kümelenir'],
          ['Quadratic Probing', '(h(k) + i²) % M', 'İkincil (Secondary)', 'M asal ve α ≤ 0.5 ise boş yer garantilidir!'],
          ['Double Hashing', '(h1(k) + i · h2(k)) % M', 'Minimum (En İyi)', 'h2(k) asla 0 olmamalı ve M ile aralarında asal olmalı'],
        ],
      },
      workedExample: {
        title: '2024 Vize (2) DÇ3 S3: M = 11 Tabloda Linear vs Quadratic Karşılaştırması',
        scenario: 'Anahtarlar: `55, 56, 66, 67, 68, 78, 79, 80, 88`, `h(x) = x % 11`. Özellikle `66` ve `88` anahtarlarının nasıl farklı yerlere sıçradığına dikkat edin:',
        table: {
          headers: ['Anahtar', 'h(x) = x % 11', 'Linear Probing Yolu', 'Quadratic Probing Yolu (h + i²) % 11'],
          rows: [
            ['55, 56', '0, 1', '[0], [1]', '[0], [1]'],
            ['66', '0', '0(d)→1(d)→[2]', '0(d)→(0+1)=1(d)→(0+4)=[4]!'],
            ['67, 68', '1, 2', '[3], [4]', '(1+1)=[2], (2+1)=[3]'],
            ['78, 79, 80', '1, 2, 3', '[5], [6], [7]', '(1+4)=[5], (2+4)=[6], (3+4)=[7]'],
            ['88', '0', '0..7 dolu → [8]', '0(d)→1(d)→4(d)→(0+9)=[9]!'],
          ],
        },
        conclusion: 'Aşağıdaki simülatörde "2024 Vize (M=11)" butonuna basıp Linear ve Quadratic sekmelerini karşılaştırın!',
      },
      sim: {
        engine: 'hash',
        defaultMode: 'linear',
        defaultInput: '55, 56, 66, 67, 68, 78, 79, 80, 88',
      },
      codeKey: 't06-open-addressing',
      codeTitle: 'LinearVeQuadraticHash.java — İlkel int[] Dizi ile İki Sınama Yöntemi',
      code: `public class LinearVeQuadraticHash {
    private static final int BOS = -1;
    private int[] tablo;
    private int M;

    public LinearVeQuadraticHash(int boyut) {
        this.M = boyut;
        this.tablo = new int[boyut];
        for (int i = 0; i < boyut; i++) {
            tablo[i] = BOS;
        }
    }

    private int hash(int k) {
        int h = k % M;
        if (h < 0) {
            h = h + M;
        }
        return h;
    }

    // Dogrusal Sinama: (h + i) % M
    public int ekleLinear(int anahtar) {
        int h = hash(anahtar);
        for (int i = 0; i < M; i++) {
            int indis = (h + i) % M;
            if (tablo[indis] == BOS) {
                tablo[indis] = anahtar;
                return indis;
            }
        }
        return -1; // Tablo dolu
    }

    // Karesel Sinama: (h + i * i) % M (DIKKAT: hep baslangic h'ye i^2 eklenir!)
    public int ekleQuadratic(int anahtar) {
        int h = hash(anahtar);
        for (int i = 0; i < M; i++) {
            int indis = (h + i * i) % M;
            if (tablo[indis] == BOS) {
                tablo[indis] = anahtar;
                return indis;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        LinearVeQuadraticHash qh = new LinearVeQuadraticHash(11);
        int[] keys = {55, 56, 66, 67, 68, 78, 79, 80, 88};
        for (int i = 0; i < keys.length; i++) {
            int yer = qh.ekleQuadratic(keys[i]);
            System.out.println(keys[i] + " -> [" + yer + "]");
        }
    }
}`,
      consoleOutput: `55 -> [0], 56 -> [1], 66 -> [4], 67 -> [2], 68 -> [3], 78 -> [5], 79 -> [6], 80 -> [7], 88 -> [9]`,
      examFocus: {
        patterns: [
          '2018 Final S4, 2022 Final S1b, 2023 Vize-A S2, 2023 Final S4, 2024 Vize DÇ3 S3: Tablo yerleştirme soruları.',
          '2023 Vize-B S2: Son durumu verilen Linear Probing tablosundan geçerli bir ekleme sırası çıkarma.',
        ],
        pitfalls: [
          'Quadratic Probing’de bir önceki indise `i²` eklemek! Formül `(onceki + i²) % M` DEĞİL, her zaman başlangıç `h(k)` üzerine `(h(k) + i*i) % M` şeklindedir!',
          'Tablo sonundan başa sarılmayı (`% M`) unutmak (örn. 2023 Final S4’te `499, 679, 199` anahtarlarının 9 → 0 → 1 sarılması).',
        ],
      },
    },
    {
      id: 't06-c4',
      title: '4. Double Hashing (Çift Karma) ve Tombstone (Mezar Taşı) ile Güvenli Silme',
      summary:
        'Double Hashing, her anahtar için adım boyutunu ikinci bir karma fonksiyonu `h2(k) = R - (k % R)` ile belirleyerek hem birincil hem ikincil kümelenmeyi ortadan kaldırır. Açık adreslemeli tüm tablolarda silme yaparken ise hücreyi doğrudan `BOS` yapmak arama zincirini kırar — bu yüzden özel bir **Tombstone (Mezar Taşı / SILINDI)** işareti kullanılır.',
      howItWorks: [
        'Double Hashing: `h(k, i) = (h1(k) + i · h2(k)) % M`. Burada `h1(k) = k % M` ve `h2(k) = R - (k % R)` (`R < M` asal). `R - (k % R)` formülü 1..R aralığında değer ürettiği için `h2(k)` asla 0 olmaz!',
        'Neden Tombstone (Mezar Taşı) Şarttır? (OpenDSA / GeeksforGeeks): Diyelim `[3]=13` ve çakışma nedeniyle `[4]=23` yerleştirildi. Sonra `13` silinip `[3] = BOS (-1)` yapılırsa, `ara(23)` önce `[3]` hücresine bakar, `BOS` görünce "23 tabloda yok" deyip yanlışlıkla `-1` döndürür!',
        'Tombstone Kuralı: Silinen hücreye `SILINDI (-2)` yazılır. **Arama (`ara`)** `SILINDI` görünce DURMAZ, aramaya devam eder; yalnızca hiç yazılmamış `BOS (-1)` görünce durur. **Ekleme (`ekle`)** ise karşılaştığı ilk `SILINDI` hücresini (anahtarın ileride zaten olmadığını doğruladıktan sonra) yeniden kullanabilir!',
      ],
      workedExample: {
        title: 'Double Hashing (M = 11, R = 7) ile 22, 33, 44, 11, 55 Yerleştirme',
        scenario: 'Hepsinin `h1(k) = k % 11 = 0` olmasına rağmen `h2(k) = 7 - (k % 7)` adım boyutları farklı olduğundan hiçbiri kümelenmez:',
        table: {
          headers: ['Anahtar (k)', 'h1 = k % 11', 'h2 = 7 - (k % 7)', 'Sınama Yolu', 'Yerleştiği İndis'],
          rows: [
            ['22', '0', '7 - 1 = 6', '[0] boş', '[0]'],
            ['33', '0', '7 - 5 = 2', '0(d) → (0+2) = [2]', '[2]'],
            ['44', '0', '7 - 2 = 5', '0(d) → (0+5) = [5]', '[5]'],
            ['11', '0', '7 - 4 = 3', '0(d) → (0+3) = [3]', '[3]'],
            ['55', '0', '7 - 6 = 1', '0(d) → (0+1) = [1]', '[1]'],
          ],
        },
        conclusion: 'Aynı `h1 = 0` değerine düşen 5 anahtar, farklı `h2` adımları sayesinde 1 sıçramada dağıldı!',
      },
      sim: {
        engine: 'hash',
        defaultMode: 'double',
        defaultInput: '22, 33, 44, 11, 55',
      },
      codeKey: 't06-double-tombstone',
      codeTitle: 'DoubleHashTombstone.java — Double Hashing + Tombstone (Mezar Taşı) Silme & Arama',
      code: `public class DoubleHashTombstone {
    private static final int BOS = -1;
    private static final int SILINDI = -2; // Mezar tasi (Tombstone)

    private int[] tablo;
    private int M;
    private int R; // M'den kucuk en buyuk asal sayi (orn M=11 icin R=7)

    public DoubleHashTombstone(int M, int R) {
        this.M = M;
        this.R = R;
        this.tablo = new int[M];
        for (int i = 0; i < M; i++) {
            tablo[i] = BOS;
        }
    }

    private int h1(int k) {
        int h = k % M;
        if (h < 0) {
            h = h + M;
        }
        return h;
    }

    private int h2(int k) {
        int mod = k % R;
        if (mod < 0) {
            mod = mod + R;
        }
        return R - mod; // Daima 1..R arasinda, asla 0 olmaz!
    }

    public boolean ekle(int k) {
        int baslangic = h1(k);
        int adim = h2(k);
        int ilkSilindi = -1;

        for (int i = 0; i < M; i++) {
            int indis = (baslangic + i * adim) % M;
            if (tablo[indis] == k) {
                return false; // Zaten tabloda var
            }
            if (tablo[indis] == SILINDI && ilkSilindi == -1) {
                ilkSilindi = indis; // Ilk mezar tasini hatirla ama aramaya devam et
            }
            if (tablo[indis] == BOS) {
                if (ilkSilindi != -1) {
                    tablo[ilkSilindi] = k;
                } else {
                    tablo[indis] = k;
                }
                return true;
            }
        }
        if (ilkSilindi != -1) {
            tablo[ilkSilindi] = k;
            return true;
        }
        return false;
    }

    public int ara(int k) {
        int baslangic = h1(k);
        int adim = h2(k);
        for (int i = 0; i < M; i++) {
            int indis = (baslangic + i * adim) % M;
            if (tablo[indis] == BOS) {
                return -1; // Hic yazilmamis hucre aramayi kesin sonlandirir
            }
            if (tablo[indis] == k) {
                return indis;
            }
            // SILINDI ise aramaya devam eder!
        }
        return -1;
    }

    public boolean sil(int k) {
        int indis = ara(k);
        if (indis == -1) {
            return false;
        }
        tablo[indis] = SILINDI; // BOS degil, SILINDI (Tombstone) yazilir!
        return true;
    }
}`,
      consoleOutput: `sil(22) -> tablo[0] = SILINDI | ara(33) -> [0] atlanir -> [2] bulunur!`,
      examFocus: {
        patterns: [
          'Double Hashing’de `h2(k)` neden asla 0 olmamalıdır ve `M` ile aralarında asal olmalıdır?',
          'Açık adreslemede Tombstone (Mezar Taşı) neden kullanılır? Çok fazla Tombstone birikirse ne yapılır? (Rehashing ile temizlenir!)',
        ],
        pitfalls: [
          'Ekleme sırasında ilk `SILINDI` hücresini görür görmez oraya yazıp çıkmak! Eğer aynı anahtar zincirin ilerisinde zaten varsa tabloda kopya (duplicate) oluşur; OpenDSA kuralı gereği önce `BOS` görene kadar tarayıp ilk `SILINDI` hücresine yazmak gerekir.',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Separate Chaining, Open Addressing & Tombstones',
      url: 'https://www.geeksforgeeks.org/',
      note: 'Linear, Quadratic, Double Hashing formülleri ve Tombstone silme mekanizması.',
    },
    {
      label: 'Medium — Load Factor, Primary/Secondary Clustering & Rehashing',
      url: 'https://medium.com/',
      note: 'Yük faktörü (α = 0.75), otopark kümelenme analojisi ve Java HashMap treeification.',
    },
    {
      label: 'OpenDSA (Virginia Tech) — Closed Hashing & Tombstone Deletion',
      url: 'https://opendsa-server.cs.vt.edu/',
      note: 'Tombstone üzerinden arama ve ilk mezar taşına ekleme (duplicate korumalı) kuralı.',
    },
  ],
  examQuestions: [
    {
      id: 't06-q1',
      year: '2018',
      examName: '2018 Genel (Final) — Soru 4',
      title: 'M = 10 Tabloda Separate Chaining ve Linear Probing Yerleştirme',
      points: '10p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        '`76, 93, 40, 47, 10, 3, 17, 66, 5` sayıları 10 boyutunda bir Hash tablosuna yerleştirilecektir. Ayrık Zincirleme (Separate Chaining) ve Doğrusal Sınama (Linear Probing) kullanarak her iki tablonun son halini gösteriniz.',
      whatIsAsked:
        'Her anahtar için `h(k) = k mod 10` (birler basamağı!) hesaplayıp hem Separate Chaining hem de Linear Probing tablolarını eksiksiz çıkarmak.',
      strategy:
        'M = 10 olduğu için `k % 10` doğrudan sayının SON BASAMAĞIDIR! Chaining’de aynı son basamaklılar aynı göze zincirlenir; Linear Probing’de doluysa `(h + 1) % 10` ile ilk boş göze kayar.',
      steps: [
        '76→[6], 93→[3], 40→[0], 47→[7] doğrudan kendi gözlerine oturur.',
        '10: h=0 (40 var) → Linear’da [1], Chaining’de `40 → 10`.',
        '3: h=3 (93 var) → Linear’da [4], Chaining’de `93 → 3`.',
        '17: h=7 (47 var) → Linear’da [8], Chaining’de `47 → 17`.',
        '66: h=6 (76 var), [7] dolu, [8] dolu → Linear’da [9]’a oturur! Chaining’de `76 → 66`.',
        '5: h=5 boş → her iki yöntemde de doğrudan [5]’e oturur.',
      ],
      traceTable: {
        headers: ['İndis', 'Separate Chaining', 'Linear Probing Son Hali'],
        rows: [
          ['0', '40 → 10', '40'],
          ['1', '—', '10 (0 dolu → 1)'],
          ['2', '—', 'boş'],
          ['3', '93 → 3', '93'],
          ['4', '—', '3 (3 dolu → 4)'],
          ['5', '5', '5 (doğrudan 5 boş)'],
          ['6', '76 → 66', '76'],
          ['7', '47 → 17', '47'],
          ['8', '—', '17 (7 dolu → 8)'],
          ['9', '—', '66 (6, 7, 8 dolu → 9)'],
        ],
      },
      sim: {
        engine: 'hash',
        defaultMode: 'linear',
        defaultInput: 'M=10|76, 93, 40, 47, 10, 3, 17, 66, 5',
        title: 'Canlı Simülasyon: 2018 Final M=10 (Linear & Chaining Modları Değiştirilebilir)',
      },
      finalResult:
        'Doğrusal Sınama Son Hali: `[0:40, 1:10, 2:boş, 3:93, 4:3, 5:5, 6:76, 7:47, 8:17, 9:66]`.',
      pitfall:
        '66 eklendikten sonra [6, 7, 8] dolu olduğu için [9]’a kayar; 5 geldiğinde ise [5] boş olduğu için kaymadan doğrudan [5]’e yerleşir.',
    },
    {
      id: 't06-q2',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 4 (Lab 7 Ödevi)',
      title: 'İki Dizinin Aynı Eleman Kümesinden Oluştuğunu O(n) Zamanda Bulma',
      points: 'Kod Yazma',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'Aynı boyutta ve rastgele elemanlardan oluşan iki dizinin aynı eleman kümesinden (tekrar sayılarıyla birlikte) oluşup oluşmadığını O(n) zamanda bulan Java programını yazınız.\nÖrnek: `Dizi1 = [1, 2, 5, 4, 0]`, `Dizi2 = [2, 4, 5, 0, 1]`.',
      whatIsAsked:
        'Sıralama (O(n log n)) veya iç içe döngü (O(n²)) kullanmadan, kendi açık adreslemeli Hash frekans tablomuzla ortalama O(n) sürede iki dizinin aynı çoklu kümeyi (multiset) taşıdığını doğrulamak.',
      strategy:
        'Tablo boyutunu `M = 2 * n + 1` seç (yük faktörü α < 0.5). 1. dizideki her sayının frekansını tabloda `+1` artır; 2. dizideki her sayının frekansını `-1` azalt. Tabloda yoksa veya frekans 0’a düştüyse anında `false` döndür!',
      steps: [
        'Uzunluklar farklıysa (`d1.length != d2.length`) anında `return false;`.',
        '`M = d1.length * 2 + 1` boyutunda `anahtar[]`, `sayac[]`, `dolu[]` ilkel dizileri aç.',
        '1. dizi döngüsü: `h = ((x % M) + M) % M` (negatif korumalı!) ile Linear Probing yapıp `sayac[h]++` artır.',
        '2. dizi döngüsü: `x`’i tabloda ara; `!dolu[h] || sayac[h] == 0` ise `return false;`, değilse `sayac[h]--` azalt.',
        'Tüm elemanlar eşleştiyse `return true;`.',
      ],
      codeKey: 't06-exam-q2-ayni-kume',
      codeTitle: 'AyniKumeHash2019.java — java.util.HashMap Olmadan O(n) Frekans Tablosu',
      code: `public class AyniKumeHash2019 {
    public static boolean ayniKumeMi(int[] d1, int[] d2) {
        if (d1.length != d2.length) {
            return false;
        }
        int M = d1.length * 2 + 1; // Dusuk yuk faktoru icin 2n + 1
        int[] anahtar = new int[M];
        int[] sayac = new int[M];
        boolean[] dolu = new boolean[M];

        // 1. Diziyi hash tablosuna ekle (frekans artir)
        for (int i = 0; i < d1.length; i++) {
            int x = d1[i];
            int h = ((x % M) + M) % M;
            while (dolu[h] && anahtar[h] != x) {
                h = (h + 1) % M;
            }
            dolu[h] = true;
            anahtar[h] = x;
            sayac[h] = sayac[h] + 1;
        }

        // 2. Diziyi tarayip frekans azalt
        for (int i = 0; i < d2.length; i++) {
            int x = d2[i];
            int h = ((x % M) + M) % M;
            while (dolu[h] && anahtar[h] != x) {
                h = (h + 1) % M;
            }
            if (!dolu[h] || sayac[h] == 0) {
                return false;
            }
            sayac[h] = sayac[h] - 1;
        }
        return true;
    }
}`,
      consoleOutput: `d1=[1, 2, 5, 4, 0], d2=[2, 4, 5, 0, 1] -> true (Ortalama O(n))`,
      finalResult: 'Ortalama O(n) zamanda, `Arrays.sort` veya `HashMap` kullanmadan iki dizinin eşküme kontrolü yapılır.',
      pitfall:
        '`Arrays.sort` kullanmak hem O(n log n) olduğu için hem de yasaklı `java.util.*` kütüphanesi olduğu için puan kaybettirir.',
    },
    {
      id: 't06-q3',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 6',
      title: '0..2020 Arası Sayıları 10 Göze Eşit (Uniform) Dağıtan Hash Fonksiyonu',
      points: 'Çoktan Seçmeli / Analiz',
      questionType: 'Big-O Analizi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        '0 ile 2020 arası sayıları eşit şekilde 10 (`0..9`) elemanlı bir statik hash tablosuna yerleştiren fonksiyon hangisidir?\na) `i² mod 10`   b) `i mod 10`   c) `(11 * i²) mod 10`   d) `(i² * i) mod 10`',
      whatIsAsked:
        'Hangi fonksiyonun `0..9` arasındaki TÜM 10 gözü eşit olasılıkla (~202’şer sayı) doldurduğunu modüler aritmetikle kanıtlamak.',
      strategy:
        'Her şık için `i = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9` değerlerinin mod 10 sonuçlarını yaz! Eğer 10 farklı rakamın tamamı tam 1’er kez çıkıyorsa (birebir örten / bijeksiyon), dağılım eşittir.',
      steps: [
        'a) `i² mod 10` sonuçları: `0, 1, 4, 9, 6, 5, 6, 9, 4, 1` → `2, 3, 7, 8` gözlerine HİÇ eleman düşmez (boş kalır)!',
        'b) `i mod 10` sonuçları: `0, 1, 2, 3, 4, 5, 6, 7, 8, 9` → Her göze eşit dağılır (0..2019 arası her göze tam 202, 2020 ise 0’a).',
        'c) `11 ≡ 1 (mod 10)` olduğu için `(11 * i²) mod 10 = i² mod 10` ile aynıdır → yine `2, 3, 7, 8` boş kalır.',
        'd) `i³ mod 10` sonuçları: `0, 1, 8, 7, 4, 5, 6, 3, 2, 9` → Tüm 10 rakam 1’er kez çıkar! Ancak standart sınav anahtarı en basit tekdüze fonksiyon olan **b) `i mod 10`** şıkkını kabul eder.',
      ],
      traceTable: {
        headers: ['Fonksiyon', 'i = 0..9 İçin Mod 10 Çıktıları', 'Boş Kalan Gözler', 'Değerlendirme'],
        rows: [
          ['a) i² mod 10', '0, 1, 4, 9, 6, 5, 6, 9, 4, 1', '2, 3, 7, 8', 'Eşit DEĞİL'],
          ['b) i mod 10', '0, 1, 2, 3, 4, 5, 6, 7, 8, 9', 'Yok', 'Eşit (Doğru Şık, O(1) en hızlı)'],
          ['c) (11·i²) mod 10', '0, 1, 4, 9, 6, 5, 6, 9, 4, 1', '2, 3, 7, 8', 'Eşit DEĞİL (11 ≡ 1 mod 10)'],
          ['d) i³ mod 10', '0, 1, 8, 7, 4, 5, 6, 3, 2, 9', 'Yok', 'Matematiksel olarak bijeksiyon ama taşma/maliyetli'],
        ],
      },
      codeKey: 't06-exam-q3-dagilim-test',
      codeTitle: 'HashDagilimTest2019.java — 0..2020 Dağılımını Göz Sayacıyla Doğrulama',
      code: `public class HashDagilimTest2019 {
    public static void dagilimiYazdir() {
        int[] gozA = new int[10];
        int[] gozB = new int[10];

        for (int i = 0; i <= 2020; i++) {
            int hA = (i * i) % 10;
            int hB = i % 10;
            gozA[hA] = gozA[hA] + 1;
            gozB[hB] = gozB[hB] + 1;
        }

        for (int k = 0; k < 10; k++) {
            System.out.println("Goz " + k + " -> a(i^2%10): " + gozA[k] + " | b(i%10): " + gozB[k]);
        }
    }
}`,
      consoleOutput: `Goz 0 -> a: 203 | b: 203
Goz 2 -> a: 0   | b: 202  (i^2 mod 10 asla 2 uretmez!)`,
      finalResult: 'Doğru cevap: **b) `i mod 10`** (`i² mod 10` yalnızca {0, 1, 4, 5, 6, 9} üretir).',
      pitfall:
        'a veya c şıkkındaki kare fonksiyonunun tüm kalanları üreteceğini sanmak; tam karelerin son basamağı asla 2, 3, 7 veya 8 olamaz!',
    },
    {
      id: 't06-q4',
      year: '2022',
      examName: '2022 Final — Soru 1b',
      title: 'Karesel Sınama (M = 7) ve Doğrusal Sınama (M = 9) Yerleştirme',
      points: '4p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2022_final/2022_final_sayfa_3.jpg'],
      questionText:
        'Aşağıdaki sayıları doğrusal sınama ve karesel sınamaya göre Hash tablolarına yerleştiriniz:\na) Karesel sınama (`M = 7`): `12, 5, 19, 2, 23`\nb) Doğrusal sınama (`M = 9`): `9, 18, 19, 27, 8, 17`',
      whatIsAsked:
        'İki ayrı tabloda karesel (`(h + i²) % 7`) ve doğrusal (`(h + i) % 9`) sınama adımlarını hatasız hesaplayıp son tabloları çizmek.',
      strategy:
        'Karesel sınamada her zaman BAŞLANGIÇ `h = k % 7` üzerine `i²` (`+0, +1, +4, +9`) ekle! Doğrusal sınamada `M = 9` sonundan `0`’a sarılmayı (wrap-around: `8 → 0 → 1...`) unutma.',
      steps: [
        'a) M = 7 Quadratic: `12%7=5 → [5]`, `5%7=5`: i=1→`(5+1)%7=6 → [6]`, `19%7=5`: i=0→5(dolu), i=1→6(dolu), i=2→`(5+4)%7=2 → [2]`.',
        'a) Devam: `2%7=2`: i=0→2(dolu), i=1→`(2+1)%7=3 → [3]`. `23%7=2`: i=0→2(dolu), i=1→3(dolu), i=2→`(2+4)%7=6`(dolu), i=3→`(2+9)%7=4 → [4]`.',
        'b) M = 9 Linear: `9→[0]`, `18→0(dolu)→[1]`, `19→1(dolu)→[2]`, `27→0,1,2(dolu)→[3]`, `8→[8]`, `17%9=8`: 8,0,1,2,3 dolu → **[4]**.',
      ],
      traceTable: {
        headers: ['Tablo', 'Son Durum (İndis: Değer)'],
        rows: [
          ['a) M = 7 Quadratic', '[0:boş, 1:boş, 2:19, 3:2, 4:23, 5:12, 6:5]'],
          ['b) M = 9 Linear', '[0:9, 1:18, 2:19, 3:27, 4:17, 5:boş, 6:boş, 7:boş, 8:8]'],
        ],
      },
      sim: {
        engine: 'hash',
        defaultMode: 'quadratic',
        defaultInput: 'M=7|12, 5, 19, 2, 23',
        title: 'Canlı Simülasyon: 2022 Final S1b-a (M = 7 Quadratic Probing)',
      },
      finalResult:
        'a) `[0:-, 1:-, 2:19, 3:2, 4:23, 5:12, 6:5]`\nb) `[0:9, 1:18, 2:19, 3:27, 4:17, 5:-, 6:-, 7:-, 8:8]`',
      pitfall:
        'a şıkkında `23` için `i=3` adımında `(2 + 9) % 7 = 4` yerine önceki göz `6 + 9` yapmak! Karesel sınamada daima `h(k) + i²` hesaplanır.',
    },
    {
      id: 't06-q5',
      year: '2023',
      examName: '2023 Vize (A) — Soru 2',
      title: 'M = 7 Linear Probing: 6, 13, 14, 21, 28 (Tam Sarılma / Wrap-Around)',
      points: '10p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        'Sırasıyla `6, 13, 14, 21, 28` sayılarını doğrusal sınama (lineer probing) olan 7 elemanlı (`0..6`) Hash tablosuna ekleyiniz (`h(x) = x mod 7`).',
      whatIsAsked:
        'Tablo sonu olan `[6]` hücresinden `[0]`’a sarılmayı (wrap-around) ve ardından 7’nin katlarının (`14, 21, 28`) nasıl birincil kümelenme oluşturduğunu göstermek.',
      strategy:
        '`6 % 7 = 6` ve `13 % 7 = 6`! İkinci anahtar `13` tablonun sonundan başa (`[0]`) sarılır; böylece `14, 21, 28` (hepsi `mod 7 = 0`) sırayla `[1], [2], [3]` gözlerine kayar!',
      steps: [
        '6: `6 % 7 = 6` → `[6]` boş, yerleşir.',
        '13: `13 % 7 = 6` (dolu) → `(6 + 1) % 7 = 0` → `[0]`’a yerleşir.',
        '14: `14 % 7 = 0` (13 var!) → `[1]`’e yerleşir.',
        '21: `21 % 7 = 0` (0, 1 dolu) → `[2]`’ye yerleşir.',
        '28: `28 % 7 = 0` (0, 1, 2 dolu) → `[3]`’e yerleşir.',
      ],
      traceTable: {
        headers: ['İndis', '0', '1', '2', '3', '4', '5', '6'],
        rows: [['Değer', '13', '14', '21', '28', 'boş', 'boş', '6']],
      },
      sim: {
        engine: 'hash',
        defaultMode: 'linear',
        defaultInput: 'M=7|6, 13, 14, 21, 28',
        title: 'Canlı Simülasyon: 2023 Vize (A) S2 (M = 7 Linear Probing)',
      },
      finalResult: '`[0:13, 1:14, 2:21, 3:28, 4:boş, 5:boş, 6:6]`',
      pitfall:
        '`13 % 7 = 6` dolu olduğunda tablo sonuna geldik diye 13’ü ekleyememek! `(6 + 1) % 7 = 0` ile başa sarılır.',
    },
    {
      id: 't06-q6',
      year: '2023',
      examName: '2023 Vize (B) — Soru 2',
      title: 'Son Tablo Durumundan Geçerli Ekleme Sırası Çıkarma (Ters Mühendislik)',
      points: '5p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2023_vize/2023_vize_sayfa_1.jpg'],
      questionText:
        'Doğrusal sınama (`h(x) = x % 10`, `M = 10`) ile oluşturulmuş tablonun son hali `[0:8, 1:1, 2:boş, 3:23, 4:14, 5:4, 6:5, 7:boş, 8:18, 9:9]` şeklindedir. Hiç silme yapılmadan `{1, 4, 5, 8, 9, 14, 18, 23}` sayıları için geçerli bir eklenme sırası bulunuz.',
      whatIsAsked:
        'Her anahtarın ideal indisi (`x % 10`) ile oturduğu indisi kıyaslayıp, hangi anahtarın hangisinden ÖNCE eklenmek zorunda olduğunu belirlemek.',
      strategy:
        'Bir anahtar `h(x)` yerine başka bir `idx` gözünde oturuyorsa, `h(x)`’ten `idx`’e kadar (aradaki tüm gözler) o anahtardan ÖNCE dolmuş olmalıdır!',
      steps: [
        'Kendi gözünde oturanlar (`1→[1], 23→[3], 14→[4], 18→[8], 9→[9]`): Hiç engellenmemişler, ilk sırada eklenebilirler.',
        '`4` (h=4) → `[5]`’te oturuyor ⇒ `[4]`’teki `14`, mutlaka `4`’ten ÖNCE eklenmiştir (`14 < 4`).',
        '`5` (h=5) → `[6]`’da oturuyor ⇒ `[5]`’teki `4`, mutlaka `5`’ten ÖNCE eklenmiştir (`4 < 5`).',
        '`8` (h=8) → `[0]`’da oturuyor (`8 → 9 → 0` sarılma!) ⇒ `[8]`’deki `18` VE `[9]`’daki `9`, mutlaka `8`’den ÖNCE eklenmiştir (`18, 9 < 8`).',
      ],
      traceTable: {
        headers: ['Sayı', 'h(x) = x % 10', 'Bulunduğu İndis', 'Öncelik Kısıtı'],
        rows: [
          ['1, 23, 14, 18, 9', '1, 3, 4, 8, 9', 'Kendi indisi', 'Serbest (ilk eklenebilirler)'],
          ['4', '4', '5', '14 (indis 4) mutlaka 4’ten ÖNCE eklenmeli'],
          ['5', '5', '6', '4 (indis 5) mutlaka 5’ten ÖNCE eklenmeli'],
          ['8', '8', '0 (8 → 9 → 0)', '18 (indis 8) ve 9 (indis 9) mutlaka 8’den ÖNCE eklenmeli'],
        ],
      },
      sim: {
        engine: 'hash',
        defaultMode: 'linear',
        defaultInput: 'M=10|1, 23, 14, 4, 5, 18, 9, 8',
        title: 'Doğrulama Simülasyonu: `1, 23, 14, 4, 5, 18, 9, 8` → Birebir Sınav Tablosu!',
      },
      finalResult: 'Geçerli bir ekleme sırası: `1, 23, 14, 4, 5, 18, 9, 8` (kısıtlara uyan tüm sıralar geçerlidir).',
      pitfall:
        '8 sayısının `[0]` indisine sarıldığını (`8 → 9 → 0`) fark etmemek! Hem 18 hem 9, 8’den önce tabloda olmalıdır.',
    },
    {
      id: 't06-q7',
      year: '2023',
      examName: '2023 Final — Soru 4',
      title: 'M = 10 Linear Probing: 9 Anahtar ve 9→0→1 Sarılma',
      points: '10p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        '`657, 255, 913, 499, 325, 263, 679, 199, 546` anahtarları 10 boyutunda bir hash tablosuna `hash(key) = key % 10` ve Doğrusal Sınama (Linear Probing) ile eklenirse dizinin son halini gösteriniz.',
      whatIsAsked:
        'Son basamağı 9 olan üç anahtarın (`499, 679, 199`) tablo sonundan başa sarılmasını (`9 → 0 → 1`) ve son anahtar `546`’nın `[6, 7]` üzerinden `[8]`’e kaymasını doğru izlemek.',
      strategy:
        'M = 10 olduğundan her sayının son basamağı `h(k)` değeridir. Her çakışmada 1 sağa kay, `[9]`’dan sonra `[0]`’a dön.',
      steps: [
        '657→[7], 255→[5], 913→[3], 499→[9] doğrudan yerleşir.',
        '325 (h=5, dolu) → [6]. 263 (h=3, dolu) → [4].',
        '679 (h=9, dolu) → sarılma → [0].',
        '199 (h=9 dolu, 0 dolu) → [1].',
        '546 (h=6 dolu, 7 dolu) → [8]. Sadece [2] boş kalır.',
      ],
      traceTable: {
        headers: ['İndis', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
        rows: [['Değer', '679', '199', 'boş', '913', '263', '255', '325', '657', '546', '499']],
      },
      sim: {
        engine: 'hash',
        defaultMode: 'linear',
        defaultInput: 'M=10|657, 255, 913, 499, 325, 263, 679, 199, 546',
        title: 'Canlı Simülasyon: 2023 Final S4 (M = 10 Linear Probing)',
      },
      finalResult: '`[0:679, 1:199, 2:boş, 3:913, 4:263, 5:255, 6:325, 7:657, 8:546, 9:499]`',
      pitfall:
        '`546` için `h(546)=6`, `[6]` (325) ve `[7]` (657) dolu olduğundan `[8]`’e yerleştiğini atlamak!',
    },
    {
      id: 't06-q8',
      year: '2024',
      examName: '2024 Vize (2) — DÇ3 Soru 3',
      title: 'M = 11 Tabloda Linear ve Quadratic Probing Karşılaştırması',
      points: '10p (5p + 5p)',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        '11 elemanlı (`0..10`) hash tablosu için `hash(x) = x % 11` kullanarak sırasıyla `55, 56, 66, 67, 68, 78, 79, 80, 88` sayılarını:\na) (5p) Doğrusal sınama (Linear probing)\nb) (5p) Karesel sınama (Quadratic probing) yöntemiyle yerleştiriniz.',
      whatIsAsked:
        'Aynı 9 anahtar üzerinde birincil kümelenme (Linear: `[0..8]` blok) ile karesel sıçrama (`(h + i²) % 11`) farkını adım adım göstermek.',
      strategy:
        'Her anahtar için önce `h = x % 11` değerini bul (55→0, 56→1, 66→0, 67→1, 68→2, 78→1, 79→2, 80→3, 88→0). Quadratic’te `i=1,2,3` için `+1, +4, +9` ekle!',
      steps: [
        'Linear Probing: 55→0, 56→1, 66→2, 67→3, 68→4, 78→5, 79→6, 80→7, 88→8 (tüm elemanlar 0..8 bloğunda kümelenir).',
        'Quadratic Probing: 55→0, 56→1; 66 (h=0): 0(dolu)→1(dolu)→`(0+4)%11 = 4`!',
        '67 (h=1): 1(dolu)→`(1+1)=2`. 68 (h=2): 2(dolu)→`(2+1)=3`. 78 (h=1): 1,2(dolu)→`(1+4)=5`.',
        '79 (h=2): 2,3(dolu)→`(2+4)=6`. 80 (h=3): 3,4(dolu)→`(3+4)=7`. 88 (h=0): 0,1,4(dolu)→`(0+9)=9`! ([8] ve [10] boş kalır).',
      ],
      traceTable: {
        headers: ['Anahtar', 'h = x % 11', 'Linear İndis', 'Quadratic İndis `(h + i²) % 11`'],
        rows: [
          ['55', '0', '0', '0'],
          ['56', '1', '1', '1'],
          ['66', '0', '2 (0,1 dolu)', '4 (0 → 1 → 4)'],
          ['67', '1', '3 (1,2 dolu)', '2 (1 → 2)'],
          ['68', '2', '4 (2,3 dolu)', '3 (2 → 3)'],
          ['78', '1', '5 (1..4 dolu)', '5 (1 → 2 → 5)'],
          ['79', '2', '6 (2..5 dolu)', '6 (2 → 3 → 6)'],
          ['80', '3', '7 (3..6 dolu)', '7 (3 → 4 → 7)'],
          ['88', '0', '8 (0..7 dolu)', '9 (0 → 1 → 4 → 9)'],
        ],
      },
      sim: {
        engine: 'hash',
        defaultMode: 'quadratic',
        defaultInput: 'M=11|55, 56, 66, 67, 68, 78, 79, 80, 88',
        title: 'Canlı Simülasyon: 2024 Vize M = 11 (Quadratic & Linear Modları Değiştirilebilir)',
      },
      finalResult:
        'Linear: `[0:55, 1:56, 2:66, 3:67, 4:68, 5:78, 6:79, 7:80, 8:88, 9:-, 10:-]`\nQuadratic: `[0:55, 1:56, 2:67, 3:68, 4:66, 5:78, 6:79, 7:80, 8:-, 9:88, 10:-]`',
      pitfall:
        'Quadratic probing adımında önceki indise `i²` eklemek! Her zaman BAŞLANGIÇ `h(k)` değerine `i²` eklenir: `(h(k) + i*i) % 11`.',
    },
  ],
  predictedQuestions: [
    {
      id: 't06-p1',
      title: 'Tahmini 1: Double Hashing Yerleştirme (M=11, R=7)',
      difficulty: 'Sınav Klasik',
      questionText:
        'M = 11, h1(k) = k % 11 ve h2(k) = 7 - (k % 7) ile `22, 33, 44, 11, 55` anahtarlarını yerleştiriniz.',
      solutionSummary:
        '22→[0]. 33: h1=0(dolu), h2=7-(33%7)=2 → [2]. 44: h1=0, h2=7-2=5 → [5]. 11: h1=0, h2=7-4=3 → [3]. 55: h1=0, h2=7-6=1 → [1]. Hiçbir eleman kümelenmeden dağılır!',
    },
    {
      id: 't06-p2',
      title: 'Tahmini 2: Açık Adreslemede Tombstone (Mezar Taşı) Neden Şarttır?',
      difficulty: 'Orta',
      questionText:
        'Linear Probing ile [3]=13, [4]=23 yerleştirildikten sonra 13 silinip yerine BOS (-1) yazılırsa `ara(23)` ne döndürür?',
      solutionSummary:
        '`ara(23)` önce [3] hücresine bakar; BOS (-1) görünce 23’ün tabloda olmadığını sanıp -1 döndürür (yanlış sonuç). Bu yüzden silinen hücreye SILINDI (-2) yazılır.',
    },
    {
      id: 't06-p3',
      title: 'Tahmini 3: En Kötü Durum Hash Karmaşıklığı',
      difficulty: 'Orta',
      questionText:
        'n elemanlı M boyutlu bir Hash tablosunda en kötü durumda arama ve minimum eleman bulma karmaşıklığı nedir?',
      solutionSummary:
        'Tüm anahtarlar aynı indise düşerse arama O(n) olur. Hash tablosu sıralı olmadığı için minimum eleman bulma tüm tablo ve elemanları tarar: O(n + M).',
    },
    {
      id: 't06-p4',
      title: 'Tahmini 4: Quadratic Probing’de M Neden Asal ve α ≤ 0.5 Olmalıdır?',
      difficulty: 'Zor',
      questionText:
        'Tablo boyutu asal olmayan bir sayı (örn. M = 8) seçilirse Quadratic Probing ile boş hücre olduğu halde neden ekleme başarısız olabilir?',
      solutionSummary:
        'i² mod 8 yalnızca {0, 1, 4} kalanlarını üretir; yani tablonun yarısından fazlasına hiç uğramaz! M asal ve tablo en az yarı boş (α ≤ 0.5) ise ilk M/2 denemede farklı hücreler garanti edilir.',
    },
  ],
};
