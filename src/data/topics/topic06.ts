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
      focusLabel: 'Hash Mantığı & Rehashing (Java)',
      title: '1. Hash Tablosu Neden Var? Karma Fonksiyonları, Çakışma, Yük Faktörü (α) ve Rehashing',
      summary:
        'Sırasız dizide arama O(n), sıralı dizide İkili Arama (Binary Search) O(log n) sürer. Karma Tablo (Hash Table) ise aranan anahtarı tek bir matematiksel formülle — örneğin h(k) = k mod M — doğrudan dizi indisine çevirerek ortalama O(1) erişim sağlar. İki farklı anahtarın aynı indise düşmesine Çakışma (Collision) denir; iyi bir karma fonksiyonu anahtarları 0 .. M-1 aralığına olabildiğince eşit (tekdüze) dağıtmalıdır.',
      analogy:
        'Gerçek Hayat Örneği — 10.000 Kitaplı Kütüphane ve 101 Raf:\n10.000 kitabı tek tek gezerek aramak O(n) sürer. Bunun yerine her kitabın barkod numarasının 101’e bölümünden kalanı (raf = barkod mod 101) hesaplayıp o rafa koyarsanız, bir kitabı ararken diğer 100 rafa hiç bakmadan doğrudan ilgili rafa gidersiniz (O(1)).\nNeden 100 yerine 101 (asal sayı)? Çünkü barkodlar genelde çift veya 10’un katı biter; M = 100 seçilirse çift raflar aşırı dolar, tek raflar boş kalır. M asal sayı seçildiğinde ortak bölen kalmadığı için çakışmalar büyük ölçüde azalır.',
      glossary: [
        {
          term: 'Bölme Yöntemi (Division Method)',
          def: 'h(k) = k mod M. En yaygın karma fonksiyonudur. Negatif anahtarlar için Java’da ((k % M) + M) % M kullanılır.',
        },
        {
          term: 'Yük Faktörü (Load Factor — α = n / M)',
          def: 'Tablodaki eleman sayısının (n) tablo boyutuna (M) oranıdır. Açık adreslemede α daima 1’den küçük veya eşit olmalıdır (pratikte 0.50 – 0.75).',
        },
        {
          term: 'Rehashing (Yeniden Boyutlandırma)',
          def: 'Yük faktörü eşiği (örneğin 0.75) aşıldığında tablo boyutu yaklaşık 2 katına (en yakın asal sayıya) çıkarılır ve mevcut tüm anahtarlar yeni M ile baştan yerleştirilir.',
        },
        {
          term: 'Ortalama O(1) vs En Kötü Durum O(n)',
          def: 'Tüm anahtarlar aynı indise çakışırsa arama, ekleme ve silme en kötü durumda O(n), minimum eleman bulma ise tablo sırasız olduğu için O(n + M) olur.',
        },
      ],
      workedExample: {
        title: 'Örnek Analiz: Neden i² mod 10 Kötü Bir Hash Fonksiyonudur?',
        scenario: '0..2020 arası sayıları 10 hücreli (0..9) tabloya dağıtırken h1(i) = i mod 10 ile h2(i) = i² mod 10 karşılaştırması:',
        table: {
          headers: ['Son Basamak (i mod 10)', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
          rows: [
            ['i mod 10 (Eşit Dağılım ✓)', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
            ['i² mod 10 (Dengesiz ✗)', '0', '1', '4', '9', '6', '5', '6', '9', '4', '1'],
          ],
        },
        conclusion:
          'i² mod 10 asla 2, 3, 7 ve 8 indislerini üretemez. Tablonun %40’ı hep boş kalırken 1, 4, 6 ve 9 hücrelerinde yoğun çakışma oluşur. Eşit dağılım veren doğru seçim i mod 10’dur.',
      },
      sim: {
        engine: 'hash',
        defaultMode: 'linear',
        defaultInput: 'M=7|15, 22, 29, 8, 19, 35',
        title: 'Canlı Simülasyon — Asal Tablo (M = 7) Üzerinde Çakışma ve Yük Faktörü Artışı (α = 6/7 = 0.86 → Rehash Eşiği)',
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
          'Rehashing yaparken eski diziyi doğrudan yeni dizinin başına kopyalamak hatalıdır. Tablo boyutu M değiştiği için her anahtarın k mod yeniM indisi baştan hesaplanmalıdır.',
        ],
      },
    },
    {
      id: 't06-c2',
      focusLabel: 'Separate Chaining',
      title: '2. Ayrık Zincirleme (Separate Chaining / Açık Karma)',
      summary:
        'Ayrık Zincirlemede (Separate Chaining) hash tablosunun her hücresi (kova) doğrudan veri yerine bir bağlı listenin baş (head) işaretçisini tutar. Aynı indise düşen tüm anahtarlar o hücrenin bağlı listesine arka arkaya eklenir. Tablo asla doldu hatası vermez (α > 1 olabilir) ve silme işlemi standart bağlı liste silmesi olduğu için Tombstone gerektirmez.',
      analogy:
        'Apartman Posta Kutuları Benzetmesi:\nHer dairenin bir posta kutusu (tablo indisi) vardır. Aynı daireye aynı gün birden fazla mektup gelirse (çakışma), hepsi aynı posta kutusunun içinde arka arkaya (bağlı liste zinciri) durur; başka dairenin kutusuna taşmazlar.',
      workedExample: {
        title: 'Örnek — M = 10 İçin 76, 93, 40, 47, 10, 3, 17, 66, 5 Ayrık Zincirleme',
        scenario: 'h(k) = k mod 10 ile her anahtar kendi son basamağına ait kovadaki bağlı listeye eklenir:',
        table: {
          headers: ['Kova İndisi', 'Zincir (Bağlı Liste)', 'Zincir Uzunluğu'],
          rows: [
            ['[0]', '40 → 10', '2'],
            ['[3]', '93 → 3', '2'],
            ['[5]', '5', '1'],
            ['[6]', '76 → 66', '2'],
            ['[7]', '47 → 17', '2'],
            ['[1, 2, 4, 8, 9]', 'boş (null)', '0'],
          ],
        },
        conclusion: 'Ortalama arama maliyeti O(1 + α) olur. Aşağıdaki simülatör birebir aynı verilerle (M = 10) hazırdır.',
      },
      sim: {
        engine: 'hash',
        defaultMode: 'chaining',
        defaultInput: 'M=10|76, 93, 40, 47, 10, 3, 17, 66, 5',
        title: 'Canlı Simülasyon — Ayrık Zincirleme (Separate Chaining, M = 10)',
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
      focusLabel: 'Linear & Quadratic Probing',
      title: '3. Açık Adresleme: Linear Probing, Quadratic Probing ve Kümelenme (Clustering)',
      summary:
        'Açık Adreslemede (Open Addressing / Closed Hashing) ek bağlı liste kullanılmaz; TÜM elemanlar doğrudan hash dizisinin kendi hücrelerinde saklanır. Bir çakışma olduğunda belirli bir sınama (probing) formülüyle boş hücre bulunana kadar dizide sıçrama yapılır.',
      analogy:
        'Dolu Otopark Benzetmesi:\n• Doğrusal Sınama (Linear Probing: +1, +2, +3...): 0 numaralı park yeri doluysa hemen yanındaki 1’e, o da doluysa 2’ye bakarsınız. Sonuçta yan yana uzun bir araba kuyruğu birikir (Birincil Kümelenme / Primary Clustering) ve yeni gelen her araba bu kuyruğu tek tek gezmek zorunda kalır.\n• Karesel Sınama (Quadratic Probing: +1², +2², +3²...): Dolu yere denk gelince başlangıç noktasından +1, +4, +9 şeklinde kare adımlarla uzağa atlarsınız. Kuyruk dağılır, ama aynı başlangıç h(k) değerine düşen anahtarlar yine aynı sıçrama yolunu izler (İkincil Kümelenme / Secondary Clustering).',
      table: {
        headers: ['Yöntem', 'Sınama Formülü (i = 0, 1, 2...)', 'Kümelenme Tipi', 'Önemli Şart / Uyarı'],
        rows: [
          ['Separate Chaining', 'h(k) = k mod M (Bağlı Liste)', 'Kümelenme YOK', 'α > 1 olabilir, düğüm/işaretçi belleği harcar'],
          ['Linear Probing', '(h(k) + i) mod M', 'Birincil (Primary)', 'Boş yer varsa daima bulur ama yan yana kümelenir'],
          ['Quadratic Probing', '(h(k) + i²) mod M', 'İkincil (Secondary)', 'M asal ve α ≤ 0.5 ise boş yer garantilidir'],
          ['Double Hashing', '(h1(k) + i · h2(k)) mod M', 'Minimum (En İyi)', 'h2(k) asla 0 olmamalı ve M ile aralarında asal olmalı'],
        ],
      },
      workedExample: {
        title: 'Örnek — M = 11 Tabloda Linear vs Quadratic Karşılaştırması',
        scenario: 'Anahtarlar: 55, 56, 66, 67, 68, 78, 79, 80, 88 — Formül: h(x) = x mod 11. Aşağıdaki tablo ve hemen altındaki iki ayrı simülatör birebir aynı verilerle (M = 11) hazırlanmıştır:',
        table: {
          headers: ['Anahtar', 'h(x) = x mod 11', 'Linear Probing (h + i) mod 11', 'Quadratic Probing (h + i²) mod 11'],
          rows: [
            ['55', '0', '[0] boş → [0]', '[0] boş → [0]'],
            ['56', '1', '[1] boş → [1]', '[1] boş → [1]'],
            ['66', '0', '0, 1 dolu → [2]', '0, 1 dolu → (0 + 2²) mod 11 = [4]'],
            ['67', '1', '1, 2 dolu → [3]', '1 dolu → (1 + 1²) mod 11 = [2]'],
            ['68', '2', '2, 3 dolu → [4]', '2 dolu → (2 + 1²) mod 11 = [3]'],
            ['78', '1', '1..4 dolu → [5]', '1, 2 dolu → (1 + 2²) mod 11 = [5]'],
            ['79', '2', '2..5 dolu → [6]', '2, 3 dolu → (2 + 2²) mod 11 = [6]'],
            ['80', '3', '3..6 dolu → [7]', '3, 4 dolu → (3 + 2²) mod 11 = [7]'],
            ['88', '0', '0..7 dolu → [8]', '0, 1, 4 dolu → (0 + 3²) mod 11 = [9]'],
          ],
        },
        conclusion:
          'Linear Probing tüm 9 elemanı [0..8] aralığında yan yana toplarken, Quadratic Probing 66’yı [4]’e ve 88’i [9]’a sıçratarak kümelenmeyi kırar. Aşağıda her iki yöntem için ayrı hazır simülatör yer alır.',
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=11|55, 56, 66, 67, 68, 78, 79, 80, 88',
          title: 'Canlı Simülasyon 1 — Doğrusal Sınama (Linear Probing, M = 11)',
        },
        {
          engine: 'hash',
          defaultMode: 'quadratic',
          defaultInput: 'M=11|55, 56, 66, 67, 68, 78, 79, 80, 88',
          title: 'Canlı Simülasyon 2 — Karesel Sınama (Quadratic Probing, M = 11)',
        },
      ],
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
          'Quadratic Probing adımında bir önceki indise i² eklemek hatalıdır. Formül her zaman başlangıç h(k) üzerine (h(k) + i²) mod M şeklinde uygulanır.',
          'Tablo sonundan başa sarılmayı (mod M) unutmak (örneğin 2023 Final S4 sorusunda 499, 679, 199 anahtarlarının 9 → 0 → 1 şeklinde başa sarılması).',
        ],
      },
    },
    {
      id: 't06-c4',
      focusLabel: 'Double Hashing & Tombstone',
      title: '4. Double Hashing (Çift Karma) ve Tombstone (Mezar Taşı) ile Güvenli Silme',
      summary:
        'Double Hashing, her anahtar için adım boyutunu ikinci bir karma fonksiyonu h2(k) = R - (k mod R) ile belirleyerek hem birincil hem ikincil kümelenmeyi ortadan kaldırır. Açık adreslemeli tüm tablolarda silme yaparken ise hücreyi doğrudan BOS yapmak arama zincirini kırar; bu yüzden özel bir Tombstone (Mezar Taşı / SILINDI) işareti kullanılır.',
      howItWorks: [
        'Double Hashing formülü: (h1(k) + i · h2(k)) mod M. Burada h1(k) = k mod M ve h2(k) = R - (k mod R) (R, M’den küçük asal sayı). R - (k mod R) daima 1..R aralığında değer ürettiği için adım boyutu asla 0 olmaz.',
        'Neden Tombstone (Mezar Taşı) şarttır? Diyelim [3] = 13 ve çakışma nedeniyle [4] = 23 yerleştirildi. Sonra 13 silinip [3] hücresine doğrudan BOS (-1) yazılırsa, ara(23) önce [3] hücresine bakar, BOS görünce 23’ün tabloda olmadığını sanıp yanlışlıkla -1 döndürür.',
        'Tombstone kuralı: Silinen hücreye SILINDI (-2) yazılır. Arama işlemi SILINDI görünce durmaz, aramaya devam eder; yalnızca hiç yazılmamış BOS (-1) görünce durur. Ekleme işlemi ise anahtarın ileride olmadığını doğruladıktan sonra ilk SILINDI hücresini yeniden kullanabilir.',
      ],
      workedExample: {
        title: 'Örnek — Double Hashing (M = 11, R = 7) ile 22, 33, 44, 11, 55 Yerleştirme',
        scenario: 'Tüm anahtarların h1(k) = k mod 11 = 0 olmasına rağmen h2(k) = 7 - (k mod 7) adım boyutları farklı olduğundan hiçbiri kümelenmez:',
        table: {
          headers: ['Anahtar (k)', 'h1 = k mod 11', 'h2 = 7 - (k mod 7)', 'Sınama Yolu', 'Yerleştiği İndis'],
          rows: [
            ['22', '0', '7 - 1 = 6', '[0] boş', '[0]'],
            ['33', '0', '7 - 5 = 2', '[0] dolu → (0 + 1·2) mod 11 = [2]', '[2]'],
            ['44', '0', '7 - 2 = 5', '[0] dolu → (0 + 1·5) mod 11 = [5]', '[5]'],
            ['11', '0', '7 - 4 = 3', '[0] dolu → (0 + 1·3) mod 11 = [3]', '[3]'],
            ['55', '0', '7 - 6 = 1', '[0] dolu → (0 + 1·1) mod 11 = [1]', '[1]'],
          ],
        },
        conclusion: 'Aynı h1 = 0 değerine düşen 5 anahtar, farklı h2 adımları sayesinde tek sıçramada [0, 2, 5, 3, 1] hücrelerine dağıldı. Aşağıdaki simülatör birebir M = 11, R = 7 ayarıyla hazırdır.',
      },
      sim: {
        engine: 'hash',
        defaultMode: 'double',
        defaultInput: 'M=11;R=7|22, 33, 44, 11, 55',
        title: 'Canlı Simülasyon — Çift Karma (Double Hashing, M = 11, R = 7)',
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
          'Double Hashing yönteminde h2(k) neden asla 0 olmamalıdır ve M ile aralarında asal olmalıdır?',
          'Açık adreslemede Tombstone (Mezar Taşı) neden kullanılır ve çok fazla Tombstone birikirse ne yapılır? (Rehashing ile temizlenir.)',
        ],
        pitfalls: [
          'Ekleme sırasında ilk SILINDI hücresini görür görmez oraya yazıp çıkmak hatalıdır. Eğer aynı anahtar zincirin ilerisinde zaten varsa tabloda kopya oluşur; önce BOS görene kadar tarayıp ilk SILINDI hücresine yazmak gerekir.',
        ],
      },
    },
    {
      id: 't06-c5',
      focusLabel: '4 Yöntem Canlı Karşılaştırma',
      title: '5. Nokta Atışı Karşılaştırma: Aynı Çakışan Veri Üzerinde 4 Yöntem (M = 7, R = 5)',
      summary:
        'Aynı başlangıç indisine düşen 19, 26, 33, 12, 40 anahtarlarının tamamı 7 ile bölündüğünde 5 kalanını verir (h1 = 5). Bu özel stres senaryosunu 4 yöntemde ayrı ayrı çalıştırarak Separate Chaining, Linear Probing, Quadratic Probing (ve α > 0.5 başarısızlığı!) ile Double Hashing arasındaki farkı canlı gözlemleyebilirsiniz.',
      workedExample: {
        title: 'Stres Testi (M = 7, R = 5): Hepsi [5] İndisine Çakışan 19, 26, 33, 12, 40',
        scenario: 'Beş anahtarın da h1(k) = k mod 7 = 5 olmasına karşın 4 yöntemin ürettiği son tablolar tamamen farklıdır:',
        table: {
          headers: ['Yöntem', 'Son Tablo Durumu (M = 7)', 'Kritik Gözlem'],
          rows: [
            ['Separate Chaining', '[5]: 19 → 26 → 33 → 12 → 40', 'Asla başarısız olmaz ama tek kovada O(n) zincir uzar'],
            ['Linear Probing', '[0:33, 1:12, 2:40, 3:-, 4:-, 5:19, 6:26]', '5→6→0→1→2 başa sarılır; yoğun Birincil Kümelenme oluşur'],
            ['Quadratic Probing', '[0:12, 1:-, 2:33, 3:-, 4:-, 5:19, 6:26] — 40 BAŞARISIZ!', 'i² mod 7 yalnız {0,1,2,4} üretir; 3 boş göz varken 40 yerleşemez (α ≤ 0.5 kanıtı!)'],
            ['Double Hashing (R=5)', '[0:33, 1:12, 2:26, 3:40, 4:-, 5:19, 6:-]', 'Farklı h2 adımları (4, 2, 3, 5) sayesinde 5 anahtarın tamamı rahatça yerleşir'],
          ],
        },
        conclusion:
          'Aşağıdaki 4 hazır simülatörde "Son Tablo" veya "Sonraki" butonlarına basarak özellikle Quadratic Probing’de 40 anahtarının neden yerleşemediğini canlı izleyebilirsiniz.',
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'chaining',
          defaultInput: 'M=7|19, 26, 33, 12, 40',
          title: '1) Separate Chaining — M = 7 (Tek Kovada 5 Elemanlık Zincir)',
        },
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=7|19, 26, 33, 12, 40',
          title: '2) Linear Probing — M = 7 (5 → 6 → 0 → 1 → 2 Birincil Kümelenme)',
        },
        {
          engine: 'hash',
          defaultMode: 'quadratic',
          defaultInput: 'M=7|19, 26, 33, 12, 40',
          title: '3) Quadratic Probing — M = 7 (40 İçin Boş Hücre Bulunamama Kanıtı!)',
        },
        {
          engine: 'hash',
          defaultMode: 'double',
          defaultInput: 'M=7;R=5|19, 26, 33, 12, 40',
          title: '4) Double Hashing — M = 7, R = 5 (Tüm 5 Anahtar Başarıyla Yerleşir)',
        },
      ],
      codeKey: 't06-dort-yontem-kiyas',
      codeTitle: 'DortYontemKiyasM7.java — Aynı Veride Çakışma Sayacı Karşılaştırması',
      code: `public class DortYontemKiyasM7 {
    private static final int BOS = -1;

    public static int linearToplamCakisma(int[] anahtarlar, int M) {
        int[] tablo = new int[M];
        for (int i = 0; i < M; i++) {
            tablo[i] = BOS;
        }
        int cakisma = 0;
        for (int k = 0; k < anahtarlar.length; k++) {
            int key = anahtarlar[k];
            int h = key % M;
            for (int i = 0; i < M; i++) {
                int indis = (h + i) % M;
                if (tablo[indis] == BOS) {
                    tablo[indis] = key;
                    break;
                }
                cakisma = cakisma + 1;
            }
        }
        return cakisma;
    }

    public static int doubleToplamCakisma(int[] anahtarlar, int M, int R) {
        int[] tablo = new int[M];
        for (int i = 0; i < M; i++) {
            tablo[i] = BOS;
        }
        int cakisma = 0;
        for (int k = 0; k < anahtarlar.length; k++) {
            int key = anahtarlar[k];
            int h1 = key % M;
            int h2 = R - (key % R);
            for (int i = 0; i < M; i++) {
                int indis = (h1 + i * h2) % M;
                if (tablo[indis] == BOS) {
                    tablo[indis] = key;
                    break;
                }
                cakisma = cakisma + 1;
            }
        }
        return cakisma;
    }

    public static void main(String[] args) {
        int[] veriler = {19, 26, 33, 12, 40};
        System.out.println("Linear toplam cakisma : " + linearToplamCakisma(veriler, 7));
        System.out.println("Double toplam cakisma : " + doubleToplamCakisma(veriler, 7, 5));
    }
}`,
      consoleOutput: `Linear toplam cakisma : 10
Double toplam cakisma : 4`,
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
      title: 'M = 10 Tabloda Ayrık Zincirleme ve Doğrusal Sınama Yerleştirme',
      points: '10p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        '76, 93, 40, 47, 10, 3, 17, 66, 5 sayıları 10 boyutunda bir Hash tablosuna yerleştirilecektir. Bu amaçla Zincir Hash (Separate Chaining) ve Doğrusal Sınama (Linear Probing) kullanarak her bir hash tablosunu ve eklenme adımlarını gösteriniz.',
      whatIsAsked:
        'Verilen 9 sayıyı h(k) = k mod 10 fonksiyonu ile (1) Ayrık Zincirleme ve (2) Doğrusal Sınama yöntemleriyle 10 elemanlı (0..9) tablolara yerleştirmek ve her iki tablonun son halini göstermek.',
      strategy:
        'M = 10 olduğu için h(k) = k mod 10 doğrudan sayının son basamağını verir. Ayrık Zincirlemede aynı son basamaklı sayılar aynı kovada bağlı listeye eklenir. Doğrusal Sınamada hedef göz doluysa (h + i) mod 10 ile bir sonraki boş göze geçilir.',
      steps: [
        '76 → 76 mod 10 = 6. Her iki tabloda da [6] boş olduğu için doğrudan [6] hücresine yerleşir.',
        '93 → 93 mod 10 = 3. Her iki tabloda da [3] boş olduğu için doğrudan [3] hücresine yerleşir.',
        '40 → 40 mod 10 = 0. Her iki tabloda da [0] boş olduğu için doğrudan [0] hücresine yerleşir.',
        '47 → 47 mod 10 = 7. Her iki tabloda da [7] boş olduğu için doğrudan [7] hücresine yerleşir.',
        '10 → 10 mod 10 = 0 (çakışma, 40 var). Zincirlemede [0] kovası 40 → 10 olur. Doğrusal Sınamada [1] boş olduğu için [1] hücresine yerleşir.',
        '3 → 3 mod 10 = 3 (çakışma, 93 var). Zincirlemede [3] kovası 93 → 3 olur. Doğrusal Sınamada [4] boş olduğu için [4] hücresine yerleşir.',
        '17 → 17 mod 10 = 7 (çakışma, 47 var). Zincirlemede [7] kovası 47 → 17 olur. Doğrusal Sınamada [8] boş olduğu için [8] hücresine yerleşir.',
        '66 → 66 mod 10 = 6 (çakışma, 76 var). Zincirlemede [6] kovası 76 → 66 olur. Doğrusal Sınamada [6], [7] ve [8] dolu olduğu için [9] hücresine yerleşir.',
        '5 → 5 mod 10 = 5. Her iki tabloda da [5] boş olduğu için doğrudan [5] hücresine yerleşir.',
      ],
      traceTable: {
        headers: ['İndis', 'Ayrık Zincirleme (Separate Chaining)', 'Doğrusal Sınama (Linear Probing)'],
        rows: [
          ['0', '40 → 10', '40'],
          ['1', 'boş', '10 (0 dolu → 1)'],
          ['2', 'boş', 'boş'],
          ['3', '93 → 3', '93'],
          ['4', 'boş', '3 (3 dolu → 4)'],
          ['5', '5', '5 (doğrudan 5)'],
          ['6', '76 → 66', '76'],
          ['7', '47 → 17', '47'],
          ['8', 'boş', '17 (7 dolu → 8)'],
          ['9', 'boş', '66 (6, 7, 8 dolu → 9)'],
        ],
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'chaining',
          defaultInput: 'M=10|76, 93, 40, 47, 10, 3, 17, 66, 5',
          title: 'Cevap 1 Simülasyonu — Ayrık Zincirleme (Separate Chaining, M = 10)',
        },
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=10|76, 93, 40, 47, 10, 3, 17, 66, 5',
          title: 'Cevap 2 Simülasyonu — Doğrusal Sınama (Linear Probing, M = 10)',
        },
      ],
      finalResult:
        'Ayrık Zincirleme: [0]: 40→10 | [3]: 93→3 | [5]: 5 | [6]: 76→66 | [7]: 47→17 (diğer kovalar boş)\nDoğrusal Sınama: [0:40, 1:10, 2:boş, 3:93, 4:3, 5:5, 6:76, 7:47, 8:17, 9:66]',
      pitfall:
        'Doğrusal Sınamada 66 geldiğinde [6], [7] ve [8] dolu olduğu için 3 çakışma yaparak [9] hücresine kayar; son sayı 5 geldiğinde ise [5] boş olduğundan doğrudan yerleşir.',
    },
    {
      id: 't06-q2',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 4',
      title: 'İki Dizinin Aynı Eleman Kümesinden Oluştuğunu O(n) Zamanda Bulma',
      points: 'Kod Yazma',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'Elinizde aynı boyutta ve rastgele elemanlardan oluşan iki dizi var. Bu iki dizinin aynı elemanlardan oluşup oluşmadığını O(n) zamanda bulan Java programını yazınız.\nÖrnek: Dizi1 = [1, 2, 5, 4, 0], Dizi2 = [2, 4, 5, 0, 1]',
      whatIsAsked:
        'Sıralama (O(n log n)) veya iç içe döngü (O(n²)) kullanmadan, açık adreslemeli bir Hash frekans tablosu ile ortalama O(n) sürede iki dizinin aynı elemanları (aynı tekrar sayılarıyla) içerip içermediğini kontrol etmek.',
      strategy:
        'Tablo boyutunu M = 2n + 1 seçerek yük faktörünü 0.5 altında tut. İlk dizideki her elemanın frekansını tabloda +1 artır; ikinci dizideki her elemanı tabloda bulup frekansını -1 azalt. Eksik veya 0’a düşmüş bir eleman görürsen anında false döndür.',
      steps: [
        'Önce uzunlukları kontrol et: d1.length != d2.length ise iki dizi aynı olamaz, doğrudan false döndür.',
        'M = 2 * n + 1 boyutunda anahtar[], sayac[] ve dolu[] dizileri oluştur (örnekte n = 5 için M = 11).',
        '1. dizideki her x için h = ((x % M) + M) % M hesapla; çakışma varsa Linear Probing ile x’i veya boş hücreyi bul, sayac[h] değerini 1 artır.',
        '2. dizideki her x için tabloda aynı aramayı yap; hücre boşsa veya sayac[h] == 0 ise false döndür, değilse sayac[h] değerini 1 azalt.',
        'İkinci dizi hatasız bittiğinde tüm elemanlar birebir eşleşmiş demektir; true döndür.',
      ],
      traceTable: {
        headers: ['Adım', 'İşlenen Eleman', 'h = x mod 11', 'Frekans Tablosundaki Değişim'],
        rows: [
          ['1. Dizi Ekleme', '1, 2, 5, 4, 0', '1, 2, 5, 4, 0', 'sayac[1]=1, sayac[2]=1, sayac[5]=1, sayac[4]=1, sayac[0]=1'],
          ['2. Dizi Azaltma', '2, 4, 5, 0, 1', '2, 4, 5, 0, 1', 'Tüm sayaçlar sırayla 1 → 0 olur (hiç negatif veya eksik yok)'],
          ['Sonuç', 'Döngü bitti', '—', 'true (Ortalama O(n) zaman)'],
        ],
      },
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
      finalResult: 'Açık adreslemeli Hash frekans tablosu ile ortalama O(n) zamanda eşküme kontrolü yapılır.',
      pitfall:
        'Dizileri sıralayıp karşılaştırmak O(n log n) sürer ve sorunun O(n) şartını bozar; ayrıca java.util.HashMap veya Arrays.sort kullanmak lab standardında yasaktır.',
    },
    {
      id: 't06-q3',
      year: '2019',
      examName: '2019–2020 Çıkmış — Soru 6',
      title: '0..2020 Arası Sayıları 10 Göze Eşit Dağıtan Hash Fonksiyonu',
      points: 'Çoktan Seçmeli',
      questionType: 'Big-O Analizi',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        '0 ile 2020 arası sayıları eşit şekilde 10 (indisleri 0..9) elemanlı bir statik hash tablosuna yerleştiren fonksiyon hangisidir?\na) i² mod 10\nb) i mod 10\nc) (11 · i²) mod 10\nd) (i² · i) mod 10',
      whatIsAsked:
        'Hangi fonksiyonun 0..9 arasındaki tüm 10 göze eşit sayıda eleman dağıttığını modüler aritmetikle göstermek.',
      strategy:
        'Mod 10 yalnızca sayının son basamağına bağlıdır. i = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 için her şıkkın ürettiği kalanları yaz; 0..9 rakamlarının tamamını tam 1’er kez üreten fonksiyon eşit dağıtır.',
      steps: [
        'a) i² mod 10 için i = 0..9 çıktıları: 0, 1, 4, 9, 6, 5, 6, 9, 4, 1. Gözler 2, 3, 7 ve 8 tamamen boş kalır — eşit DEĞİL.',
        'b) i mod 10 için i = 0..9 çıktıları: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Tüm 10 göz eşit dolar (0..2019 arası her göze 202 sayı, 2020 ise 0’a) — DOĞRU.',
        'c) (11 · i²) mod 10: 11 mod 10 = 1 olduğu için sonuç a şıkkıyla birebir aynıdır (2, 3, 7, 8 yine boş kalır) — eşit DEĞİL.',
        'd) (i² · i) mod 10 = i³ mod 10 çıktıları: 0, 1, 8, 7, 4, 5, 6, 3, 2, 9. Matematiksel olarak 10 rakamı da üretir; ancak gereksiz küp alma (int taşması) içerdiği için standart doğru cevap b) i mod 10 şıkkıdır.',
      ],
      traceTable: {
        headers: ['Şık / Fonksiyon', 'i = 0..9 İçin Mod 10 Sonuçları', 'Boş Kalan Gözler', 'Değerlendirme'],
        rows: [
          ['a) i² mod 10', '0, 1, 4, 9, 6, 5, 6, 9, 4, 1', '2, 3, 7, 8', 'Eşit DEĞİL (%40 boş)'],
          ['b) i mod 10', '0, 1, 2, 3, 4, 5, 6, 7, 8, 9', 'Yok', 'Doğru Şık (En basit, taşmasız, eşit)'],
          ['c) (11 · i²) mod 10', '0, 1, 4, 9, 6, 5, 6, 9, 4, 1', '2, 3, 7, 8', 'Eşit DEĞİL (11 ≡ 1 mod 10)'],
          ['d) (i² · i) mod 10', '0, 1, 8, 7, 4, 5, 6, 3, 2, 9', 'Yok', 'Küp taşması riski (2020³ > 32-bit int)'],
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
      finalResult: 'Doğru cevap: b) i mod 10 (tüm 0..9 gözlerine eşit dağılım sağlar).',
      pitfall:
        'Tam karelerin (i²) son basamağının 2, 3, 7 veya 8 olamayacağını unutmak.',
      controlNote:
        'Orijinal fotoğraf (sayfa 3) üzerinde b şıkkında baskı hatası olarak "i^3 mod10 i mod10" birlikte yazılmıştır; standart sınav cevabı i mod 10 olarak kabul edilir.',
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
        'Aşağıdaki sayıları doğrusal sınama ve karesel sınamaya göre Hash tablolarına yerleştiriniz:\na) Karesel Sınama (Quadratic Probing, M = 7): 12, 5, 19, 2, 23\nb) Doğrusal Sınama (Linear Probing, M = 9): 9, 18, 19, 27, 8, 17',
      whatIsAsked:
        'İki farklı tablo için ayrı ayrı (a) M = 7 Karesel Sınama ve (b) M = 9 Doğrusal Sınama yerleştirmelerini adım adım hesaplamak.',
      strategy:
        'Karesel sınamada her denemede başlangıç h(k) = k mod 7 değerine i² (+0, +1, +4, +9) eklenir. Doğrusal sınamada ise M = 9 sonunda [8] hücresinden [0] hücresine sarılma (mod 9) yapılır.',
      steps: [
        '— a) Karesel Sınama (M = 7, formül: (h + i²) mod 7) —',
        '12 → h = 12 mod 7 = 5. [5] boş → 12, [5] hücresine yerleşir.',
        '5 → h = 5 mod 7 = 5. i=0: [5] dolu → i=1: (5 + 1²) mod 7 = 6 boş → 5, [6] hücresine yerleşir.',
        '19 → h = 19 mod 7 = 5. i=0: [5] dolu → i=1: [6] dolu → i=2: (5 + 2²) mod 7 = 9 mod 7 = 2 boş → 19, [2] hücresine yerleşir.',
        '2 → h = 2 mod 7 = 2. i=0: [2] dolu → i=1: (2 + 1²) mod 7 = 3 boş → 2, [3] hücresine yerleşir.',
        '23 → h = 23 mod 7 = 2. i=0: [2] dolu → i=1: [3] dolu → i=2: (2 + 2²) mod 7 = 6 dolu → i=3: (2 + 3²) mod 7 = 11 mod 7 = 4 boş → 23, [4] hücresine yerleşir.',
        '— b) Doğrusal Sınama (M = 9, formül: (h + i) mod 9) —',
        '9 → 9 mod 9 = 0. [0] boş → [0] hücresine yerleşir.',
        '18 → 18 mod 9 = 0. [0] dolu → [1] boş → [1] hücresine yerleşir.',
        '19 → 19 mod 9 = 1. [1] dolu → [2] boş → [2] hücresine yerleşir.',
        '27 → 27 mod 9 = 0. [0], [1], [2] dolu → [3] boş → [3] hücresine yerleşir.',
        '8 → 8 mod 9 = 8. [8] boş → [8] hücresine yerleşir.',
        '17 → 17 mod 9 = 8. [8] dolu → başa sarılır: [0], [1], [2], [3] dolu → [4] boş → [4] hücresine yerleşir.',
      ],
      traceTable: {
        headers: ['Bölüm', 'İndis 0', 'İndis 1', 'İndis 2', 'İndis 3', 'İndis 4', 'İndis 5', 'İndis 6', 'İndis 7', 'İndis 8'],
        rows: [
          ['a) M = 7 Quadratic', 'boş', 'boş', '19', '2', '23', '12', '5', '—', '—'],
          ['b) M = 9 Linear', '9', '18', '19', '27', '17', 'boş', 'boş', 'boş', '8'],
        ],
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'quadratic',
          defaultInput: 'M=7|12, 5, 19, 2, 23',
          title: 'a) Şıkkı Simülasyonu — Karesel Sınama (Quadratic Probing, M = 7)',
        },
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=9|9, 18, 19, 27, 8, 17',
          title: 'b) Şıkkı Simülasyonu — Doğrusal Sınama (Linear Probing, M = 9)',
        },
      ],
      finalResult:
        'a) M = 7 Quadratic: [0:boş, 1:boş, 2:19, 3:2, 4:23, 5:12, 6:5]\nb) M = 9 Linear: [0:9, 1:18, 2:19, 3:27, 4:17, 5:boş, 6:boş, 7:boş, 8:8]',
      pitfall:
        'a şıkkında 23 için i=3 adımında başlangıç h = 2 yerine son denenen 6 üzerine 3² eklemek! Doğrusu her zaman (h + i²) mod 7 = (2 + 9) mod 7 = 4 şeklindedir.',
      controlNote:
        'Fotoğraftaki basılı çözüm kağıdında iki yazım hatası vardır: a şıkkında 23 sayısı (2+9)%7=4 yerine [0] hücresine yazılmış, b şıkkında ise önce gelen 9 ile sonra gelen 18 yer değiştirilerek [0:18, 1:9] basılmıştır. Yukarıdaki adımlar ve her iki simülatör matematiksel olarak doğru sonucu gösterir.',
    },
    {
      id: 't06-q5',
      year: '2023',
      examName: '2023 Vize (A) — Soru 2',
      title: 'M = 7 Doğrusal Sınama: 6, 13, 14, 21, 28 (Başa Sarılma)',
      points: '10p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2023_vize/2023_vize_sayfa_2.jpg'],
      questionText:
        'Sırasıyla 6, 13, 14, 21, 28 sayılarını doğrusal sınama (lineer probing) olan 7 elemanlı (0..6) Hash tablosuna ekleyiniz. NOT: hash fonksiyonu = sayı mod 7’dir.',
      whatIsAsked:
        'M = 7 boyutundaki tabloda tablo sonu olan [6] hücresinden [0] hücresine sarılmayı (wrap-around) ve ardından 7’nin katlarının nasıl kaydığını göstermek.',
      strategy:
        'Her sayı için h = sayı mod 7 hesapla. Hedef hücre doluysa (h + 1) mod 7 ile sağa ilerle; [6] hücresinden sonra [0] hücresine dön.',
      steps: [
        '6 → 6 mod 7 = 6. [6] boş → 6, [6] hücresine yerleşir.',
        '13 → 13 mod 7 = 6 (dolu, 6 var). (6 + 1) mod 7 = 0 boş → 13, [0] hücresine yerleşir (başa sarılma!).',
        '14 → 14 mod 7 = 0 (dolu, 13 var). (0 + 1) mod 7 = 1 boş → 14, [1] hücresine yerleşir.',
        '21 → 21 mod 7 = 0 ([0] ve [1] dolu). (0 + 2) mod 7 = 2 boş → 21, [2] hücresine yerleşir.',
        '28 → 28 mod 7 = 0 ([0], [1], [2] dolu). (0 + 3) mod 7 = 3 boş → 28, [3] hücresine yerleşir.',
      ],
      traceTable: {
        headers: ['İndis', '0', '1', '2', '3', '4', '5', '6'],
        rows: [['Son Değer', '13', '14', '21', '28', 'boş', 'boş', '6']],
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=7|6, 13, 14, 21, 28',
          title: 'Canlı Simülasyon — 2023 Vize (A) S2 (Doğrusal Sınama, M = 7)',
        },
      ],
      finalResult: '[0:13, 1:14, 2:21, 3:28, 4:boş, 5:boş, 6:6]',
      pitfall:
        '13 sayısı [6] hücresinde çakıştığında dizi sonuna gelindiğini sanmak! (6 + 1) mod 7 = 0 ile tablonun başına sarılır ve 14, 21, 28 sayılarının tamamını birer adım kaydırır.',
    },
    {
      id: 't06-q6',
      year: '2023',
      examName: '2023 Vize (B) — Soru 2',
      title: 'Verilen Son Tablodan Geçerli Ekleme Sırası Çıkarma',
      points: '5p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2023_vize/2023_vize_sayfa_1.jpg'],
      questionText:
        'Doğrusal sınama yöntemi ile (h(x) = x mod 10, M = 10) oluşturulmuş tablonun son hali [0:8, 1:1, 2:boş, 3:23, 4:14, 5:4, 6:5, 7:boş, 8:18, 9:9] şeklindedir. Hiçbir eleman silinmeden 1, 4, 5, 8, 9, 14, 18, 23 sayılarının tabloya geçerli bir eklenme sırasını bulunuz.',
      whatIsAsked:
        'Her elemanın kendi hash indisi (x mod 10) ile oturduğu indisi karşılaştırıp, hangi elemanın hangisinden önce eklenmiş olması gerektiğini (öncelik kısıtlarını) bulmak ve buna uyan bir sıra yazmak.',
      strategy:
        'Bir sayı kendi h(x) hücresinde değil de ilerideki bir idx hücresinde oturuyorsa, h(x) ile idx arasındaki tüm hücrelerdeki sayılar mutlaka o sayıdan ÖNCE tabloya eklenmiş olmalıdır.',
      steps: [
        'Kendi indisinde oturanlar: 1 → [1], 23 → [3], 14 → [4], 18 → [8], 9 → [9]. Bu beş sayı hiç çakışma yaşamamıştır; en başta herhangi bir sırayla eklenebilirler.',
        '4 sayısının h(4) = 4, ama [5] hücresinde oturuyor. Demek ki [4] hücresindeki 14 sayısı mutlaka 4’ten ÖNCE eklenmiştir (14 < 4).',
        '5 sayısının h(5) = 5, ama [6] hücresinde oturuyor. Demek ki [5] hücresindeki 4 sayısı mutlaka 5’ten ÖNCE eklenmiştir (4 < 5).',
        '8 sayısının h(8) = 8, ama [0] hücresinde oturuyor (8 → 9 → 0 başa sarılma). Demek ki [8] hücresindeki 18 VE [9] hücresindeki 9 sayısı mutlaka 8’den ÖNCE eklenmiştir (18 < 8 ve 9 < 8).',
        'Kısıtları birleştirince (14 < 4 < 5 ve 18, 9 < 8) geçerli bir ekleme sırası: 1, 23, 14, 4, 5, 18, 9, 8 elde edilir.',
      ],
      traceTable: {
        headers: ['Sayı', 'h(x) = x mod 10', 'Oturduğu İndis', 'Zorunlu Öncelik Kuralı'],
        rows: [
          ['1, 23, 14, 18, 9', '1, 3, 4, 8, 9', 'Kendi indisi', 'Serbest (ilk eklenebilirler)'],
          ['4', '4', '5', '14 (indis 4) mutlaka 4’ten ÖNCE eklenmeli'],
          ['5', '5', '6', '4 (indis 5) mutlaka 5’ten ÖNCE eklenmeli'],
          ['8', '8', '0 (8 → 9 → 0)', '18 (indis 8) ve 9 (indis 9) mutlaka 8’den ÖNCE eklenmeli'],
        ],
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=10|1, 23, 14, 4, 5, 18, 9, 8',
          title: 'Doğrulama Simülasyonu — 1, 23, 14, 4, 5, 18, 9, 8 Eklendiğinde Birebir Sınav Tablosu Oluşur',
        },
      ],
      finalResult: 'Geçerli bir ekleme sırası: 1, 23, 14, 4, 5, 18, 9, 8 (14 < 4 < 5 ve 18, 9 < 8 kısıtlarını sağlayan her sıra doğrudur).',
      pitfall:
        '8 sayısının [0] hücresine 8 → 9 → 0 şeklinde başa sarılarak geldiğini fark etmeyip 9’u 8’den sonraya koymak.',
    },
    {
      id: 't06-q7',
      year: '2023',
      examName: '2023 Final — Soru 4',
      title: 'M = 10 Doğrusal Sınama: 9 Anahtar ve 9 → 0 → 1 Sarılması',
      points: '10p',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        '657, 255, 913, 499, 325, 263, 679, 199, 546 anahtarları 10 boyutunda bir hash tablosuna hash(key) = key % 10 fonksiyonu ile eklenmek istenmektedir. Çakışma durumunda doğrusal sınama (linear probing) kullanılırsa dizinin son halini gösteriniz.',
      whatIsAsked:
        'Verilen 9 anahtarı h(k) = k mod 10 ve Doğrusal Sınama ile 10 elemanlı (0..9) tabloya yerleştirip dizinin son halini bulmak.',
      strategy:
        'M = 10 olduğundan her sayının son basamağı başlangıç indisidir. Hedef göz doluysa 1 sağa kay, [9] dolduğunda [0] gözüne sarıl.',
      steps: [
        '657 → 657 mod 10 = 7. [7] boş → [7] hücresine yerleşir.',
        '255 → 255 mod 10 = 5. [5] boş → [5] hücresine yerleşir.',
        '913 → 913 mod 10 = 3. [3] boş → [3] hücresine yerleşir.',
        '499 → 499 mod 10 = 9. [9] boş → [9] hücresine yerleşir.',
        '325 → 325 mod 10 = 5 ([5] dolu, 255 var). [6] boş → [6] hücresine yerleşir.',
        '263 → 263 mod 10 = 3 ([3] dolu, 913 var). [4] boş → [4] hücresine yerleşir.',
        '679 → 679 mod 10 = 9 ([9] dolu, 499 var). Başa sarılır: [0] boş → [0] hücresine yerleşir.',
        '199 → 199 mod 10 = 9 ([9] ve [0] dolu). [1] boş → [1] hücresine yerleşir.',
        '546 → 546 mod 10 = 6 ([6] dolu: 325, [7] dolu: 657). [8] boş → [8] hücresine yerleşir. Yalnızca [2] boş kalır.',
      ],
      traceTable: {
        headers: ['İndis', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
        rows: [['Son Değer', '679', '199', 'boş', '913', '263', '255', '325', '657', '546', '499']],
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=10|657, 255, 913, 499, 325, 263, 679, 199, 546',
          title: 'Canlı Simülasyon — 2023 Final S4 (Doğrusal Sınama, M = 10)',
        },
      ],
      finalResult: '[0:679, 1:199, 2:boş, 3:913, 4:263, 5:255, 6:325, 7:657, 8:546, 9:499]',
      pitfall:
        'Son eleman 546 (h = 6) geldiğinde [6] hücresinin 325 ile ve [7] hücresinin 657 ile dolu olduğunu gözden kaçırıp 546’yı [8] yerine [6] veya [7]’ye yazmak.',
    },
    {
      id: 't06-q8',
      year: '2024',
      examName: '2024 Vize (2) — DÇ3 Soru 3',
      title: 'M = 11 Tabloda Doğrusal Sınama ve Karesel Sınama Karşılaştırması',
      points: '10p (5p + 5p)',
      questionType: 'Tablo Yerleştirme',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        '11 elemanlı (0..10) hash tablosu için hash(x) = x % 11 fonksiyonunu kullanarak sırasıyla 55, 56, 66, 67, 68, 78, 79, 80, 88 sayılarını:\na) (5p) Doğrusal sınama (Linear probing) yöntemiyle,\nb) (5p) Karesel sınama (Quadratic probing) yöntemiyle ekleyiniz.',
      whatIsAsked:
        'Aynı 9 anahtarı M = 11 boyutundaki tabloya (a) Doğrusal Sınama ve (b) Karesel Sınama ile ayrı ayrı yerleştirip her iki tablonun son durumunu göstermek.',
      strategy:
        'Önce tüm sayıların h(x) = x mod 11 başlangıç indislerini çıkar: 55→0, 56→1, 66→0, 67→1, 68→2, 78→1, 79→2, 80→3, 88→0. Sonra a şıkkında (h + i) mod 11, b şıkkında (h + i²) mod 11 uygula.',
      steps: [
        '— a) Doğrusal Sınama (Linear Probing: (h + i) mod 11) —',
        '55 (h=0) → [0], 56 (h=1) → [1] doğrudan yerleşir.',
        '66 (h=0): [0], [1] dolu → [2] hücresine yerleşir.',
        '67 (h=1): [1], [2] dolu → [3].  68 (h=2): [2], [3] dolu → [4].',
        '78 (h=1): [1..4] dolu → [5].  79 (h=2): [2..5] dolu → [6].  80 (h=3): [3..6] dolu → [7].',
        '88 (h=0): [0..7] dolu → [8] hücresine yerleşir. ([9] ve [10] boş kalır.)',
        '— b) Karesel Sınama (Quadratic Probing: (h + i²) mod 11) —',
        '55 (h=0) → [0], 56 (h=1) → [1] doğrudan yerleşir.',
        '66 (h=0): i=0 → [0] dolu, i=1 → (0 + 1²) = [1] dolu, i=2 → (0 + 2²) = [4] boş → [4] hücresine yerleşir.',
        '67 (h=1): i=0 → [1] dolu, i=1 → (1 + 1²) = [2] boş → [2] hücresine yerleşir.',
        '68 (h=2): i=0 → [2] dolu, i=1 → (2 + 1²) = [3] boş → [3] hücresine yerleşir.',
        '78 (h=1): i=0 → [1] dolu, i=1 → [2] dolu, i=2 → (1 + 2²) = [5] boş → [5] hücresine yerleşir.',
        '79 (h=2): i=0 → [2] dolu, i=1 → [3] dolu, i=2 → (2 + 2²) = [6] boş → [6] hücresine yerleşir.',
        '80 (h=3): i=0 → [3] dolu, i=1 → [4] dolu, i=2 → (3 + 2²) = [7] boş → [7] hücresine yerleşir.',
        '88 (h=0): i=0 → [0] dolu, i=1 → [1] dolu, i=2 → [4] dolu, i=3 → (0 + 3²) = [9] boş → [9] hücresine yerleşir. ([8] ve [10] boş kalır.)',
      ],
      traceTable: {
        headers: ['Anahtar', 'h = x mod 11', 'a) Doğrusal Sınama', 'b) Karesel Sınama (h + i²) mod 11'],
        rows: [
          ['55', '0', '[0]', '[0]'],
          ['56', '1', '[1]', '[1]'],
          ['66', '0', '[2] (0, 1 dolu)', '[4] (0 → 1 → 4)'],
          ['67', '1', '[3] (1, 2 dolu)', '[2] (1 → 2)'],
          ['68', '2', '[4] (2, 3 dolu)', '[3] (2 → 3)'],
          ['78', '1', '[5] (1..4 dolu)', '[5] (1 → 2 → 5)'],
          ['79', '2', '[6] (2..5 dolu)', '[6] (2 → 3 → 6)'],
          ['80', '3', '[7] (3..6 dolu)', '[7] (3 → 4 → 7)'],
          ['88', '0', '[8] (0..7 dolu)', '[9] (0 → 1 → 4 → 9)'],
        ],
      },
      sims: [
        {
          engine: 'hash',
          defaultMode: 'linear',
          defaultInput: 'M=11|55, 56, 66, 67, 68, 78, 79, 80, 88',
          title: 'a) Şıkkı Simülasyonu — Doğrusal Sınama (Linear Probing, M = 11)',
        },
        {
          engine: 'hash',
          defaultMode: 'quadratic',
          defaultInput: 'M=11|55, 56, 66, 67, 68, 78, 79, 80, 88',
          title: 'b) Şıkkı Simülasyonu — Karesel Sınama (Quadratic Probing, M = 11)',
        },
      ],
      finalResult:
        'a) Doğrusal Sınama: [0:55, 1:56, 2:66, 3:67, 4:68, 5:78, 6:79, 7:80, 8:88, 9:boş, 10:boş]\nb) Karesel Sınama: [0:55, 1:56, 2:67, 3:68, 4:66, 5:78, 6:79, 7:80, 8:boş, 9:88, 10:boş]',
      pitfall:
        'Karesel sınamada önceki denenen indise i² eklemek hatalıdır; her zaman başlangıç h(x) değerine i² eklenir: (h(x) + i²) mod 11.',
    },
  ],
  predictedQuestions: [
    {
      id: 't06-p1',
      title: 'Tahmini 1: Double Hashing Yerleştirme (M=11, R=7)',
      difficulty: 'Sınav Klasik',
      questionText:
        'M = 11, h1(k) = k % 11 ve h2(k) = 7 - (k % 7) ile 22, 33, 44, 11, 55 anahtarlarını yerleştiriniz.',
      solutionSummary:
        '22→[0]. 33: h1=0(dolu), h2=7-(33%7)=2 → [2]. 44: h1=0, h2=7-2=5 → [5]. 11: h1=0, h2=7-4=3 → [3]. 55: h1=0, h2=7-6=1 → [1]. Hiçbir eleman kümelenmeden dağılır!',
    },
    {
      id: 't06-p2',
      title: 'Tahmini 2: Açık Adreslemede Tombstone (Mezar Taşı) Neden Şarttır?',
      difficulty: 'Orta',
      questionText:
        'Linear Probing ile [3]=13, [4]=23 yerleştirildikten sonra 13 silinip yerine BOS (-1) yazılırsa ara(23) ne döndürür?',
      solutionSummary:
        'ara(23) önce [3] hücresine bakar; BOS (-1) görünce 23’ün tabloda olmadığını sanıp -1 döndürür (yanlış sonuç). Bu yüzden silinen hücreye SILINDI (-2) yazılır.',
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
