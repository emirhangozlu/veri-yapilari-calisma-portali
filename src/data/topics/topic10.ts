import { TopicData } from '../../types';

export const topic10: TopicData = {
  id: '10-sorting',
  number: '10',
  shortTitle: '8 Sıralama Algoritması',
  title: '10. Sıralama Algoritmaları (Temel, İleri ve Doğrusal — 8 Algoritma)',
  examWeight: 'Çok Yüksek (9 Çıkmış Soru)',
  ready: true,
  overview:
    'Sıralama (Sorting), verileri artan veya azalan düzene sokarak arama (Binary Search) ve veri analizini hızlandıran temel algoritma ailesidir. Karşılaştırma tabanlı tüm algoritmaların teorik alt sınırı Ω(n log n)’dir; Counting ve Radix Sort ise karşılaştırma yapmadan doğrusal zamanda (O(n + k)) çalışır. Aşağıda müfredattaki 8 algoritmanın HER BİRİ ayrı ayrı sezgi, kodsuz el hesabı geçiş tablosu, canlı simülatör ve temiz ilkel Java koduyla anlatılmıştır.',
  concepts: [
    {
      id: 't10-c1',
      title: '1. Insertion Sort (Eklemeli Sıralama) + 8 Algoritma Büyük Karşılaştırma Tablosu',
      summary:
        'Insertion Sort, dizinin sol tarafını daima sıralı tutar ve sağdaki her yeni elemanı (anahtar) sol taraftaki doğru konumuna kaydırarak yerleştirir. Neredeyse sıralı veya küçük dizilerde en hızlı algoritmadır (En iyi O(n), En kötü O(n²), Ek bellek O(1), Kararlı).',
      analogy:
        'İskambil Kağıdı Benzetmesi (Medium):\nElinizde sol tarafı zaten sıralı 5 kağıt var; masadan yeni bir kağıt çektiğinizde sağdan sola bakıp büyük kağıtları birer adım kaydırarak yeni kağıdı tam yerine sokarsınız.',
      glossary: [
        {
          term: 'Kararlılık (Stability)',
          def: 'Değeri eşit iki eleman (örn. 5a ve 5b) sıralama sonrasında da baştaki sırasını (5a önde) koruyorsa algoritma kararlıdır. Kararlılar: Insertion, Bubble, Merge, Counting, Radix.',
        },
        {
          term: 'Yerinde Sıralama (In-Place)',
          def: 'Ek dizi açmadan O(1) sabit yardımcı bellekle çalışan algoritmalardır: Insertion, Selection, Bubble, Shell, Heap.',
        },
      ],
      table: {
        headers: ['Algoritma', 'En İyi', 'Ortalama', 'En Kötü', 'Ek Bellek', 'Kararlı?'],
        rows: [
          ['1. Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Evet'],
          ['2. Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'Hayır'],
          ['3. Bayraklı Bubble', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Evet'],
          ['4. Shell Sort', 'O(n log n)', 'O(n^1.3–1.5)', 'O(n²)', 'O(1)', 'Hayır'],
          ['5. Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Evet'],
          ['6. Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'Hayır'],
          ['7. Counting Sort', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'Evet'],
          ['8. Radix Sort', 'O(d·(n+b))', 'O(d·(n+b))', 'O(d·(n+b))', 'O(n + b)', 'Evet'],
        ],
      },
      workedExample: {
        title: 'Kodsuz Çözüm (2025 Final S6 & 2018 Büt S5): [8, 2, 7, 1, 6, 9, 4] Insertion Sort',
        scenario: 'Dış döngü i = 1’den başlar (i = 0 tek başına sıralı kabul edilir):',
        table: {
          headers: ['Geçiş', 'Seçilen Anahtar', 'Sol Sıralı Bölge | Sağ Kalan'],
          rows: [
            ['1. Geçiş (i=1)', '2', '[2, 8] | 7, 1, 6, 9, 4'],
            ['2. Geçiş (i=2)', '7', '[2, 7, 8] | 1, 6, 9, 4'],
            ['3. Geçiş (i=3)', '1', '[1, 2, 7, 8] | 6, 9, 4'],
            ['4. Geçiş (i=4)', '6', '[1, 2, 6, 7, 8] | 9, 4'],
            ['5. Geçiş (i=5)', '9', '[1, 2, 6, 7, 8, 9] | 4 (kaydırma yok!)'],
            ['6. Geçiş (i=6)', '4', '[1, 2, 4, 6, 7, 8, 9] ✓'],
          ],
        },
        conclusion: 'Zaten sıralı bir dizide iç while döngüsü hiç çalışmadığı için En İyi Durum O(n) olur.',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'insertion',
        defaultInput: '8, 2, 7, 1, 6, 9, 4',
      },
      codeKey: 't10-insertion',
      codeTitle: 'InsertionSort.java — Eklemeli Sıralama (En İyi O(n), Kararlı)',
      code: `public class InsertionSort {
    public static void insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int anahtar = a[i];
            int j = i - 1;
            // Anahtardan buyuk elemanlari 1 birim saga kaydir
            while (j >= 0 && a[j] > anahtar) {
                a[j + 1] = a[j];
                j = j - 1;
            }
            a[j + 1] = anahtar;
        }
    }

    public static void main(String[] args) {
        int[] d = {8, 2, 7, 1, 6, 9, 4};
        insertionSort(d);
        for (int i = 0; i < d.length; i++) {
            System.out.print(d[i] + " ");
        }
    }
}`,
      consoleOutput: `1 2 4 6 7 8 9 `,
    },
    {
      id: 't10-c2',
      title: '2. Selection Sort (Seçmeli Sıralama)',
      summary:
        'Selection Sort her dış geçişte sıralanmamış bölgedeki EN KÜÇÜK elemanı bulup o geçişin başındaki (i) elemanla tek bir takasla (swap) yer değiştirir. Dizi zaten sıralı olsa bile minimumu aramaya devam ettiği için her durumda O(n²) karşılaştırma yapar; ancak toplamda en fazla n - 1 takas yaptığı için yazma maliyeti çok düşüktür. Uzun mesafeli takas yaptığı için KARARSIZDIR (Unstable).',
      workedExample: {
        title: 'Kodsuz Çözüm (2025 Final S6): [8, 2, 7, 1, 6, 9, 4] Selection Sort',
        scenario: 'Her geçişte kalan kısımdaki en küçük değer seçilip i indisiyle takas edilir:',
        table: {
          headers: ['Geçiş', 'Bulunan Min & Takas', 'Dizi Durumu'],
          rows: [
            ['1. Geçiş (i=0)', 'Min = 1 (indis 3) → 8 ↔ 1', '[1, 2, 7, 8, 6, 9, 4]'],
            ['2. Geçiş (i=1)', 'Min = 2 (indis 1) → Takas yok', '[1, 2, 7, 8, 6, 9, 4]'],
            ['3. Geçiş (i=2)', 'Min = 4 (indis 6) → 7 ↔ 4', '[1, 2, 4, 8, 6, 9, 7]'],
            ['4. Geçiş (i=3)', 'Min = 6 (indis 4) → 8 ↔ 6', '[1, 2, 4, 6, 8, 9, 7]'],
            ['5. Geçiş (i=4)', 'Min = 7 (indis 6) → 8 ↔ 7', '[1, 2, 4, 6, 7, 9, 8]'],
            ['6. Geçiş (i=5)', 'Min = 8 (indis 6) → 9 ↔ 8', '[1, 2, 4, 6, 7, 8, 9] ✓'],
          ],
        },
        conclusion: 'Toplam 5 takas ile sıralandı (en fazla n - 1 = 6 takas).',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'selection',
        defaultInput: '8, 2, 7, 1, 6, 9, 4',
      },
      codeKey: 't10-selection',
      codeTitle: 'SelectionSort.java — Seçmeli Sıralama (En Fazla n-1 Takas, Kararsız)',
      code: `public class SelectionSort {
    public static void selectionSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            int minIndis = i;
            for (int j = i + 1; j < n; j++) {
                if (a[j] < a[minIndis]) {
                    minIndis = j;
                }
            }
            if (minIndis != i) {
                int temp = a[i];
                a[i] = a[minIndis];
                a[minIndis] = temp;
            }
        }
    }
}`,
      consoleOutput: `[8, 2, 7, 1, 6, 9, 4] -> [1, 2, 4, 6, 7, 8, 9]`,
    },
    {
      id: 't10-c3',
      title: '3. Bayraklı Bubble Sort (Kabarcık Sıralaması)',
      summary:
        'Bubble Sort yan yana duran komşu ikilileri (a[j] ve a[j+1]) karşılaştırıp ters sıradaysa takas eder; her tam geçiş sonunda en büyük eleman tıpkı su yüzeyine çıkan bir baloncuk gibi dizinin en sonuna oturur. boolean takasOldu bayrağı eklendiğinde, bir turda hiç takas olmazsa dizinin zaten sıralı olduğu anlaşılıp döngü kırılır ve En İyi Durum O(n) olur (Kararlı).',
      workedExample: {
        title: 'Kodsuz Çözüm: [5, 1, 4, 2, 8] Bayraklı Bubble Sort',
        scenario: 'Her tam geçiş sonunda sağ uca sabitlenen elemanları görelim:',
        table: {
          headers: ['Geçiş', 'Takaslar', 'Dizi Son Hali', 'takasOldu'],
          rows: [
            ['1. Geçiş', '5↔1, 5↔4, 5↔2', '[1, 4, 2, 5, 8] (8 sabit)', 'true'],
            ['2. Geçiş', '4↔2', '[1, 2, 4, 5, 8] (5, 8 sabit)', 'true'],
            ['3. Geçiş', 'Hiç takas yok!', '[1, 2, 4, 5, 8] → ERKEN BİTİŞ!', 'false (break!)'],
          ],
        },
        conclusion: 'Bayrak sayesinde gereksiz 4. geçiş yapılmadan algoritma durduruldu.',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'bubble',
        defaultInput: '5, 1, 4, 2, 8',
      },
      codeKey: 't10-bubble',
      codeTitle: 'BubbleSort.java — Bayraklı Erken Bitişli Kabarcık Sıralaması',
      code: `public class BubbleSort {
    public static void bubbleSort(int[] a) {
        int n = a.length;
        for (int i = 0; i < n - 1; i++) {
            boolean takasOldu = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                    takasOldu = true;
                }
            }
            if (!takasOldu) {
                break; // Dizi zaten sirali -> En iyi durum O(n)!
            }
        }
    }
}`,
      consoleOutput: `[5, 1, 4, 2, 8] -> 3. geciste erken bitis -> [1, 2, 4, 5, 8]`,
    },
    {
      id: 't10-c4',
      title: '4. Shell Sort (Aralıklı / Gap Sıralama)',
      summary:
        'Insertion Sort’un en büyük zaafı, dizinin en sonundaki çok küçük bir elemanı başa taşımak için tek tek 1’er adım kaydırmasıdır. Shell Sort bunu aşar: önce geniş bir aralıkla (gap = n / 2) uzak elemanları kendi aralarında Insertion Sort ile sıralar, sonra gap değerini yarıya indirir (n/4, ..., 1). Son adım gap = 1 olduğunda dizi zaten neredeyse sıralı olduğu için çok hızlı biter! Yerinde O(1) bellekli ama uzun atlamalar yüzünden KARARSIZDIR.',
      workedExample: {
        title: 'Kodsuz Çözüm: [23, 12, 1, 8, 34, 54, 2, 3] (n = 8) Shell Sort',
        scenario: 'gap sırası: 4 → 2 → 1:',
        table: {
          headers: ['Gap', 'Karşılaştırılan Gruplar', 'Geçiş Sonu Dizi'],
          rows: [
            ['gap = 4', '(23,34), (12,54), (1,2), (8,3→takas)', '[23, 12, 1, 3, 34, 54, 2, 8]'],
            ['gap = 2', 'Çift indisler [23,1,34,2] ve Tekler [12,3,54,8]', '[1, 3, 2, 8, 23, 12, 34, 54]'],
            ['gap = 1', 'Neredeyse sıralı diziye Insertion Sort', '[1, 2, 3, 8, 12, 23, 34, 54] ✓'],
          ],
        },
        conclusion: 'Büyük atlamalar küçük elemanları (2, 3) ilk turda başa yaklaştırdı.',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'shell',
        defaultInput: '23, 12, 1, 8, 34, 54, 2, 3',
      },
      codeKey: 't10-shell',
      codeTitle: 'ShellSort.java — Azalan Gap Dizili Aralıklı Sıralama',
      code: `public class ShellSort {
    public static void shellSort(int[] a) {
        int n = a.length;
        for (int gap = n / 2; gap > 0; gap = gap / 2) {
            for (int i = gap; i < n; i++) {
                int temp = a[i];
                int j = i;
                while (j >= gap && a[j - gap] > temp) {
                    a[j] = a[j - gap];
                    j = j - gap;
                }
                a[j] = temp;
            }
        }
    }
}`,
      consoleOutput: `[23, 12, 1, 8, 34, 54, 2, 3] -> [1, 2, 3, 8, 12, 23, 34, 54]`,
    },
    {
      id: 't10-c5',
      title: '5. Merge Sort (Birleştirmeli Sıralama — Böl ve Yönet)',
      summary:
        'Merge Sort, Böl-ve-Yönet (Divide & Conquer) paradigmasının ders kitabı örneğidir: diziyi tek eleman kalana kadar sürekli ikiye böler (log₂ n seviye), ardından her seviyede iki sıralı yarıyı doğrusal zamanda (O(n)) birleştirir. Rekürans: T(n) = 2T(n/2) + O(n) = Θ(n log n). En kötü durumda bile O(n log n) garantiler ve KARARLIDIR (a[i] <= a[j]), ancak birleştirme için O(n) ek dizi belleği ister.',
      workedExample: {
        title: 'Kodsuz Çözüm (2018 Büt S5): [8, 2, 7, 1, 6, 9, 4] Merge Sort',
        scenario: 'Bölme ve aşağıdan yukarı sıralı birleştirme seviyeleri:',
        table: {
          headers: ['Seviye', 'Alt Diziler'],
          rows: [
            ['Bölme 1', '[8, 2, 7, 1]   |   [6, 9, 4]'],
            ['Bölme 2', '[8, 2]  [7, 1]   |   [6, 9]  [4]'],
            ['Birleştir 1', '[2, 8]  [1, 7]   |   [6, 9]  [4]'],
            ['Birleştir 2', '[1, 2, 7, 8]   |   [4, 6, 9]'],
            ['Final Birleştir', '[1, 2, 4, 6, 7, 8, 9] ✓'],
          ],
        },
        conclusion: 'Her seviyede toplam n eleman birleştirildiği ve log₂(n) seviye olduğu için kesin O(n log n).',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'merge',
        defaultInput: '8, 2, 7, 1, 6, 9, 4',
      },
      codeKey: 't10-merge',
      codeTitle: 'MergeSort.java — Kararlı, Her Durumda O(n log n) Birleştirmeli Sıralama',
      code: `public class MergeSort {
    public static void mergeSort(int[] a, int sol, int sag) {
        if (sol >= sag) {
            return;
        }
        int orta = sol + (sag - sol) / 2;
        mergeSort(a, sol, orta);
        mergeSort(a, orta + 1, sag);
        birlestir(a, sol, orta, sag);
    }

    private static void birlestir(int[] a, int sol, int orta, int sag) {
        int[] gecici = new int[sag - sol + 1];
        int i = sol;
        int j = orta + 1;
        int k = 0;

        while (i <= orta && j <= sag) {
            // <= kullanimi kararliligi (stability) garanti eder!
            if (a[i] <= a[j]) {
                gecici[k] = a[i];
                i = i + 1;
            } else {
                gecici[k] = a[j];
                j = j + 1;
            }
            k = k + 1;
        }
        while (i <= orta) {
            gecici[k] = a[i];
            i = i + 1;
            k = k + 1;
        }
        while (j <= sag) {
            gecici[k] = a[j];
            j = j + 1;
            k = k + 1;
        }
        for (int t = 0; t < gecici.length; t++) {
            a[sol + t] = gecici[t];
        }
    }
}`,
      consoleOutput: `[8, 2, 7, 1, 6, 9, 4] -> [1, 2, 4, 6, 7, 8, 9]`,
    },
    {
      id: 't10-c6',
      title: '6. QuickSort (Hızlı Sıralama — Pivot & Partition)',
      summary:
        'QuickSort, diziden bir pivot eleman seçer ve partition işlemiyle pivottan küçük/eşit elemanları sola, büyük elemanları sağa toplar. Partition bittiğinde pivot kesin nihai konumuna oturur! Pratikte önbellek dostu ve ek dizi gerektirmediği için en hızlı karşılaştırmalı sıralamadır (Ortalama O(n log n)). Ancak zaten sıralı dizide sürekli en küçük/en büyük eleman pivot seçilirse En Kötü Durum O(n²) olur (Kararsız).',
      workedExample: {
        title: 'Kodsuz Çözüm (2026 Final S4a): [38, 27, 43, 3, 9, 82, 10, 32, 12, 29] QuickSort',
        scenario: 'Lomuto Partition (son eleman pivot = 29) ile 1. bölünme:',
        table: {
          headers: ['Bölüm', 'Elemanlar', 'Açıklama'],
          rows: [
            ['Sol Alt Dizi (≤ 29)', '[27, 3, 9, 10, 12]', 'Kendi içinde sıralanınca [3, 9, 10, 12, 27]'],
            ['Pivot (Kesin Yer)', '[29] (indis 5)', 'Bir daha asla yer değiştirmez!'],
            ['Sağ Alt Dizi (> 29)', '[38, 43, 82, 32]', 'Kendi içinde sıralanınca [32, 38, 43, 82]'],
          ],
        },
        conclusion: 'Sonuç: [3, 9, 10, 12, 27, 29, 32, 38, 43, 82]. Sınavda hangi pivotu (ilk/son/orta) seçtiğinizi mutlaka başlıkta belirtin!',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'quick',
        defaultInput: '38, 27, 43, 3, 9, 82, 10, 32, 12, 29',
      },
      codeKey: 't10-quick',
      codeTitle: 'QuickSort.java — Lomuto Partition ile Yerinde Hızlı Sıralama',
      code: `public class QuickSort {
    public static void quickSort(int[] a, int low, int high) {
        if (low >= high) {
            return;
        }
        int pivotIndis = partition(a, low, high);
        quickSort(a, low, pivotIndis - 1);
        quickSort(a, pivotIndis + 1, high);
    }

    private static int partition(int[] a, int low, int high) {
        int pivot = a[high];
        int i = low - 1;

        for (int j = low; j < high; j++) {
            if (a[j] <= pivot) {
                i = i + 1;
                int temp = a[i];
                a[i] = a[j];
                a[j] = temp;
            }
        }
        int temp = a[i + 1];
        a[i + 1] = a[high];
        a[high] = temp;
        return i + 1;
    }
}`,
      consoleOutput: `[38, 27, 43, 3, 9, 82, 10, 32, 12, 29] -> [3, 9, 10, 12, 27, 29, 32, 38, 43, 82]`,
    },
    {
      id: 't10-c7',
      title: '7. Counting Sort (Sayma Sıralaması — Karşılaştırmasız O(n + k))',
      summary:
        'Counting Sort iki elemanı asla birbiriyle karşılaştırmaz! Elemanlar 0 .. k aralığında küçük tam sayılarsa her değerin kaç kez geçtiğini bir sayac[k + 1] frekans dizisinde sayar, ardından kümülatif toplamla (prefix sum) her elemanı doğrudan çıktı dizisindeki kesin indisine yerleştirir. Zaman: Θ(n + k), Kararlı (sondan başa yerleştirme ile). Not: 2018 Final S1’deki O(n) boolean[] sıralama sorusu tam olarak k = 1 olan Counting Sort’tur!',
      workedExample: {
        title: 'Kodsuz Çözüm: [4, 2, 2, 8, 3, 3, 1] (k = 8) Counting Sort',
        scenario: 'Frekans dizisi count[] ve kümülatif konum dizisi:',
        table: {
          headers: ['Değer (v)', '0', '1', '2', '3', '4', '5', '6', '7', '8'],
          rows: [
            ['Frekans count[v]', '0', '1', '2', '2', '1', '0', '0', '0', '1'],
            ['Kümülatif Konum', '0', '1', '3', '5', '6', '6', '6', '6', '7'],
          ],
        },
        conclusion: 'Çıktı dizisi: [1, 2, 2, 3, 3, 4, 8]. Eğer k çok büyükse (örn. 1 milyar) bellek israfı nedeniyle Counting Sort uygun değildir.',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'counting',
        defaultInput: '4, 2, 2, 8, 3, 3, 1',
      },
      codeKey: 't10-counting',
      codeTitle: 'CountingSort.java — Kümülatif Toplamlı Kararlı Sayma Sıralaması',
      code: `public class CountingSort {
    public static int[] countingSort(int[] a, int maxDeger) {
        int n = a.length;
        int[] sayac = new int[maxDeger + 1];
        int[] cikti = new int[n];

        // 1) Frekanslari say
        for (int i = 0; i < n; i++) {
            sayac[a[i]] = sayac[a[i]] + 1;
        }
        // 2) Kumulatif (prefix sum) konum dizisi
        for (int v = 1; v <= maxDeger; v++) {
            sayac[v] = sayac[v] + sayac[v - 1];
        }
        // 3) Kararliligi korumak icin SONDAN BASA yerlestir!
        for (int i = n - 1; i >= 0; i--) {
            int deger = a[i];
            int konum = sayac[deger] - 1;
            cikti[konum] = deger;
            sayac[deger] = sayac[deger] - 1;
        }
        return cikti;
    }
}`,
      consoleOutput: `[4, 2, 2, 8, 3, 3, 1] -> [1, 2, 2, 3, 3, 4, 8]`,
    },
    {
      id: 't10-c8',
      title: '8. Radix Sort (Taban / Basamak Sıralaması — O(d · (n + b)))',
      summary:
        'Counting Sort k (en büyük sayı) büyüdüğünde çöker (örn. 9 basamaklı TC/öğrenci numaraları). Radix Sort bunu çözer: sayıları doğrudan değerine göre değil, en anlamsız basamaktan (LSD — birler → onlar → yüzler...) başlayarak her basamakta 0..9 arası kararlı Counting Sort uygulayarak sıralar! d basamak sayısı ve b = 10 taban olmak üzere toplam süre Θ(d · (n + 10)) = doğrusal zamanlıdır.',
      workedExample: {
        title: 'Kodsuz Çözüm: [170, 45, 75, 90, 802, 24, 2, 66] Radix Sort (3 Basamak)',
        scenario: 'Her basamakta 0..9 kovalarına kararlı dağıtım:',
        table: {
          headers: ['Geçiş (Basamak)', 'Kova Sırası Sonrası Dizi'],
          rows: [
            ['1. Birler (exp=1)', '[170, 90, 802, 2, 24, 45, 75, 66]'],
            ['2. Onlar (exp=10)', '[802, 2, 24, 45, 66, 170, 75, 90]'],
            ['3. Yüzler (exp=100)', '[2, 24, 45, 66, 75, 90, 170, 802] ✓'],
          ],
        },
        conclusion: 'Neden alt sıralama KARARLI olmalı? 2. geçişte 802 ve 2 aynı onlar basamağına (0) düşer; alt sıralama kararlı olduğu için 1. geçişte kazanılan sıra korunur!',
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'radix',
        defaultInput: '170, 45, 75, 90, 802, 24, 2, 66',
      },
      codeKey: 't10-radix',
      codeTitle: 'RadixSort.java — LSD Tabanlı Kararlı Basamak Sıralaması',
      code: `public class RadixSort {
    public static void radixSort(int[] a) {
        int max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] > max) {
                max = a[i];
            }
        }
        // Birler (1), Onlar (10), Yuzler (100)...
        for (int exp = 1; max / exp > 0; exp = exp * 10) {
            basamakCountingSort(a, exp);
        }
    }

    private static void basamakCountingSort(int[] a, int exp) {
        int n = a.length;
        int[] cikti = new int[n];
        int[] sayac = new int[10];

        for (int i = 0; i < n; i++) {
            int basamak = (a[i] / exp) % 10;
            sayac[basamak] = sayac[basamak] + 1;
        }
        for (int i = 1; i < 10; i++) {
            sayac[i] = sayac[i] + sayac[i - 1];
        }
        for (int i = n - 1; i >= 0; i--) {
            int basamak = (a[i] / exp) % 10;
            cikti[sayac[basamak] - 1] = a[i];
            sayac[basamak] = sayac[basamak] - 1;
        }
        for (int i = 0; i < n; i++) {
            a[i] = cikti[i];
        }
    }
}`,
      consoleOutput: `[170, 45, 75, 90, 802, 24, 2, 66] -> [2, 24, 45, 66, 75, 90, 170, 802]`,
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Sorting Algorithms Comparison, Stability, Shell/Counting/Radix',
      url: 'https://www.geeksforgeeks.org/',
      note: '8 sıralamanın zaman/alan/kararlılık tablosu ve karşılaştırmasız doğrusal sıralamalar.',
    },
    {
      label: 'Medium — Intuition & Stability Guide for 8 Sorting Algorithms',
      url: 'https://medium.com/',
      note: 'Gerçek hayat sezgileri, Lomuto QuickSort ve kararlı alt sıralama şartı.',
    },
    {
      label: 'Princeton Algorithms 4th Ed. — Elementary, Merge & Quick Sorts',
      url: 'https://algs4.cs.princeton.edu/',
      note: 'Ω(n log n) alt sınır ispatı ve böl-ve-yönet analizleri.',
    },
  ],
  examQuestions: [
    {
      id: 't10-q1',
      year: '2018',
      examName: '2018 Bütünleme — Soru 5',
      title: '[8, 2, 7, 1, 6, 9, 4] Insertion Sort ve Merge Sort Adımları',
      points: '15p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_1.jpg'],
      questionText:
        'Bir dizide sırasıyla 8, 2, 7, 1, 6, 9, 4 elemanları bulunmaktadır. Bunları her bir geçişi göstererek sıralayınız:\na) Eklemeli Sıralama (Insertion Sort)\nb) Birleştirmeli Sıralama (Merge Sort)',
      whatIsAsked:
        'Insertion Sort’un 6 dış geçişini ve Merge Sort’un böl-ve-birleştir (divide & conquer) ağacını eksiksiz göstermek.',
      strategy:
        'Insertion Sort’ta i = 1..6 her eleman solundaki sıralı alt diziye kaydırılarak yerleşir. Merge Sort’ta dizi tek eleman kalana kadar ikiye bölünür ([8,2,7,1] ve [6,9,4]), sonra sıralı birleştirilir.',
      steps: [
        'a) Insertion Sort (i = 1..6): 2→[2,8], 7→[2,7,8], 1→[1,2,7,8], 6→[1,2,6,7,8], 9→[1,2,6,7,8,9], 4→[1,2,4,6,7,8,9].',
        'b) Merge Sort Bölme: [8,2,7,1,6,9,4] → [8,2,7,1] + [6,9,4] → [8,2], [7,1], [6,9], [4].',
        'b) Merge Sort Birleştirme: [2,8] + [1,7] → [1,2,7,8]; [6,9] + [4] → [4,6,9]; son birleştirme → [1,2,4,6,7,8,9].',
      ],
      traceTable: {
        headers: ['Aşama', 'Insertion Sort', 'Merge Sort (Böl / Birleştir)'],
        rows: [
          ['1', '[2, 8, 7, 1, 6, 9, 4] (key=2)', 'Böl: [8, 2, 7, 1]  |  [6, 9, 4]'],
          ['2', '[2, 7, 8, 1, 6, 9, 4] (key=7)', 'Böl: [8, 2], [7, 1]  |  [6, 9], [4]'],
          ['3', '[1, 2, 7, 8, 6, 9, 4] (key=1)', 'Birleştir: [2, 8], [1, 7]  |  [6, 9], [4]'],
          ['4', '[1, 2, 6, 7, 8, 9, 4] (key=6)', 'Birleştir: [1, 2, 7, 8]  |  [4, 6, 9]'],
          ['5–6', '[1, 2, 6, 7, 8, 9, 4] → [1, 2, 4, 6, 7, 8, 9]', 'Son Birleştir: [1, 2, 4, 6, 7, 8, 9]'],
        ],
      },
      sims: [
        {
          engine: 'sorting',
          defaultMode: 'insertion',
          defaultInput: '8, 2, 7, 1, 6, 9, 4',
          title: 'Cevap 1 Simülasyonu — Insertion Sort (8, 2, 7, 1, 6, 9, 4)',
        },
        {
          engine: 'sorting',
          defaultMode: 'merge',
          defaultInput: '8, 2, 7, 1, 6, 9, 4',
          title: 'Cevap 2 Simülasyonu — Merge Sort (8, 2, 7, 1, 6, 9, 4)',
        },
      ],
      finalResult: 'Sıralı sonuç: [1, 2, 4, 6, 7, 8, 9] (Insertion O(n²), Merge O(n log n)).',
      pitfall:
        'Merge Sort’ta yalnızca tek seferde sıralı sonucu yazmak! Bölme ve ikişer-dörder birleştirme katmanları mutlaka gösterilmelidir.',
    },
    {
      id: 't10-q2',
      year: '2018',
      examName: '2018 Genel (Final) — Soru 1',
      title: 'Boolean Diziyi O(n) Zamanda Sıralama (Counting Sort Mantığı)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        'Kendisine parametre olarak boolean bir dizi alan ve diziyi O(n) zamanda sıralayarak geri döndüren boolean[] sirala(boolean[] dizi) metodunu yazınız.',
      whatIsAsked:
        'Karşılaştırma tabanlı O(n²) veya O(n log n) algoritmalar yerine, yalnızca 2 olası değer (false, true) olduğunu kullanarak O(n) sürede sıralama yapmak.',
      strategy:
        '1. geçişte dizideki false sayısını (falseSayisi) say. 2. geçişte ilk falseSayisi indise false, geri kalan tüm indislere true yaz! Toplam 2n = O(n) zaman, O(1) ek bellek!',
      steps: [
        'int falseSayisi = 0; başlat ve diziyi 1 kez gezerek !dizi[i] gördükçe sayacı artır.',
        'İkinci döngüde i < falseSayisi için dizi[i] = false;, aksi halde dizi[i] = true; ata.',
        'Diziyi döndür (return dizi;).',
      ],
      codeKey: 't10-exam-q2-boolean-sort',
      codeTitle: 'BooleanSirala2018.java — O(n) Zaman, O(1) Ek Bellek',
      code: `public class BooleanSirala2018 {
    // Counting Sort mantigiyla boolean diziyi O(n) zamanda siralar (false once, true sonra)
    public static boolean[] sirala(boolean[] dizi) {
        int falseSayisi = 0;
        for (int i = 0; i < dizi.length; i++) {
            if (!dizi[i]) {
                falseSayisi = falseSayisi + 1;
            }
        }

        for (int i = 0; i < dizi.length; i++) {
            if (i < falseSayisi) {
                dizi[i] = false;
            } else {
                dizi[i] = true;
            }
        }
        return dizi;
    }
}`,
      consoleOutput: `[true, false, true, false, false] -> [false, false, false, true, true]`,
      finalResult: 'Zaman: O(n), Ek Bellek: O(1).',
      pitfall:
        'Boolean diziyi Bubble/Selection Sort ile O(n²) sıralamaya çalışmak — soru açıkça O(n) istemektedir!',
    },
    {
      id: 't10-q3',
      year: '2018',
      examName: '2018 Mazeret — Soru 3',
      title: '[8, 7, 4, 1, 2, 5, 6, 3] Selection Sort, Insertion Sort ve Kodlama',
      points: '35p (10p + 10p + 15p)',
      questionType: 'Çıktı / İzleme & Kod',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_2.jpg'],
      questionText:
        '[8, 7, 4, 1, 2, 5, 6, 3] verilerinin sıralanmasında her dış döngü sonundaki dizi durumunu çiziniz:\nA) (10p) Selection Sort\nB) (10p) Insertion Sort\nC) (15p) Bu algoritmalardan birinin kodlamasını yazınız.',
      whatIsAsked:
        '8 elemanlı dizide 7 dış geçiş boyunca Selection Sort ve Insertion Sort dizilerini satır satır çıkarmak ve birini eksiksiz Java’da kodlamak.',
      strategy:
        'Selection Sort her geçişte kalanların en küçüğünü i indisine takaslar; Insertion Sort ise i indisindeki key değerini solundaki sıralı bölgeye kaydırarak sokar.',
      steps: [
        'Selection Sort: i=0 (8↔1), i=1 (7↔2), i=2 (4↔3), i=3 (8↔4), i=4 (7↔5), i=5 (8↔6), i=6 (8↔7).',
        'Insertion Sort: key=7→[7,8], key=4→[4,7,8], key=1→[1,4,7,8], key=2→[1,2,4,7,8], key=5→[1,2,4,5,7,8], key=6→[1,2,4,5,6,7,8], key=3→[1,2,3,4,5,6,7,8].',
      ],
      traceTable: {
        headers: ['Geçiş', 'A) Selection Sort', 'B) Insertion Sort'],
        rows: [
          ['Başlangıç', '[8, 7, 4, 1, 2, 5, 6, 3]', '[8, 7, 4, 1, 2, 5, 6, 3]'],
          ['1. Geçiş', '[1, 7, 4, 8, 2, 5, 6, 3] (8↔1)', '[7, 8, 4, 1, 2, 5, 6, 3] (key=7)'],
          ['2. Geçiş', '[1, 2, 4, 8, 7, 5, 6, 3] (7↔2)', '[4, 7, 8, 1, 2, 5, 6, 3] (key=4)'],
          ['3. Geçiş', '[1, 2, 3, 8, 7, 5, 6, 4] (4↔3)', '[1, 4, 7, 8, 2, 5, 6, 3] (key=1)'],
          ['4. Geçiş', '[1, 2, 3, 4, 7, 5, 6, 8] (8↔4)', '[1, 2, 4, 7, 8, 5, 6, 3] (key=2)'],
          ['5. Geçiş', '[1, 2, 3, 4, 5, 7, 6, 8] (7↔5)', '[1, 2, 4, 5, 7, 8, 6, 3] (key=5)'],
          ['6. Geçiş', '[1, 2, 3, 4, 5, 6, 7, 8] (7↔6)', '[1, 2, 4, 5, 6, 7, 8, 3] (key=6)'],
          ['7. Geçiş', '[1, 2, 3, 4, 5, 6, 7, 8] (yerinde)', '[1, 2, 3, 4, 5, 6, 7, 8] (key=3)'],
        ],
      },
      sims: [
        {
          engine: 'sorting',
          defaultMode: 'selection',
          defaultInput: '8, 7, 4, 1, 2, 5, 6, 3',
          title: 'Cevap 1 Simülasyonu — Selection Sort (8, 7, 4, 1, 2, 5, 6, 3)',
        },
        {
          engine: 'sorting',
          defaultMode: 'insertion',
          defaultInput: '8, 7, 4, 1, 2, 5, 6, 3',
          title: 'Cevap 2 Simülasyonu — Insertion Sort (8, 7, 4, 1, 2, 5, 6, 3)',
        },
      ],
      codeKey: 't10-exam-q3-mazeret-sort',
      codeTitle: 'Mazeret2018SecmeliEklemeli.java — Selection Sort & Insertion Sort Tam Kodları',
      code: `public class Mazeret2018SecmeliEklemeli {
    public static void selectionSort(int[] d) {
        int n = d.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (d[j] < d[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int tmp = d[i];
                d[i] = d[minIdx];
                d[minIdx] = tmp;
            }
        }
    }

    public static void insertionSort(int[] d) {
        int n = d.length;
        for (int i = 1; i < n; i++) {
            int key = d[i];
            int j = i - 1;
            while (j >= 0 && d[j] > key) {
                d[j + 1] = d[j];
                j = j - 1;
            }
            d[j + 1] = key;
        }
    }
}`,
      consoleOutput: `Sirali: [1, 2, 3, 4, 5, 6, 7, 8]`,
      finalResult: 'Her iki algoritma da 7 geçiş sonunda [1, 2, 3, 4, 5, 6, 7, 8] verir.',
      pitfall:
        'Selection Sort’ta 4. geçişte [1, 2, 3, 8, 7, 5, 6, 4] dizisinde 8 ile 4 yer değiştirir (8 sona gider); kaydırma yapılmaz, sadece takas yapılır!',
    },
    {
      id: 't10-q4',
      year: '2022',
      examName: '2022 Final — Soru 1c',
      title: '[3, 8, 5, 4, 1, 9, -2] İlk 4 Dış Döngü Turu (Insertion & Selection Sort)',
      points: '4p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2022_final/2022_final_sayfa_3.jpg'],
      questionText:
        'Elimizde [3, 8, 5, 4, 1, 9, -2] şeklinde bir dizi bulunmaktadır. Dıştaki döngü 4 kez işletilene kadar Insertion Sort ve Selection Sort’a göre dizinin adım adım değişimini yazınız.',
      whatIsAsked:
        'Negatif -2 elemanına dikkat ederek her iki algoritmanın yalnızca ilk 4 dış döngü turu sonundaki dizi hallerini çıkarmak.',
      strategy:
        'Selection Sort’ta en küçük eleman -2’dir, dolayısıyla 1. turda hemen başa (3 ↔ -2) geçer! Insertion Sort’ta ise -2 en sonda olduğu için ilk 4 turda HİÇ dokunulmaz, i = 1, 2, 3, 4 (8, 5, 4, 1) işlenir!',
      steps: [
        'Insertion Sort: 1. tur (key=8): değişmez; 2. tur (key=5): [3,5,8,4,1,9,-2]; 3. tur (key=4): [3,4,5,8,1,9,-2]; 4. tur (key=1): [1,3,4,5,8,9,-2].',
        'Selection Sort: 1. tur (3 ↔ -2): [-2,8,5,4,1,9,3]; 2. tur (8 ↔ 1): [-2,1,5,4,8,9,3]; 3. tur (5 ↔ 3): [-2,1,3,4,8,9,5]; 4. tur (4 yerinde): [-2,1,3,4,8,9,5].',
      ],
      traceTable: {
        headers: ['Dış Döngü Turu', 'Insertion Sort', 'Selection Sort'],
        rows: [
          ['Başlangıç', '[3, 8, 5, 4, 1, 9, -2]', '[3, 8, 5, 4, 1, 9, -2]'],
          ['1. Tur', '[3, 8, 5, 4, 1, 9, -2] (key=8)', '[-2, 8, 5, 4, 1, 9, 3] (3↔-2)'],
          ['2. Tur', '[3, 5, 8, 4, 1, 9, -2] (key=5)', '[-2, 1, 5, 4, 8, 9, 3] (8↔1)'],
          ['3. Tur', '[3, 4, 5, 8, 1, 9, -2] (key=4)', '[-2, 1, 3, 4, 8, 9, 5] (5↔3)'],
          ['4. Tur Sonu', '[1, 3, 4, 5, 8, 9, -2] (key=1)', '[-2, 1, 3, 4, 8, 9, 5] (4 yerinde)'],
        ],
      },
      sims: [
        {
          engine: 'sorting',
          defaultMode: 'insertion',
          defaultInput: '3, 8, 5, 4, 1, 9, -2',
          title: 'Cevap 1 Simülasyonu — Insertion Sort (3, 8, 5, 4, 1, 9, -2)',
        },
        {
          engine: 'sorting',
          defaultMode: 'selection',
          defaultInput: '3, 8, 5, 4, 1, 9, -2',
          title: 'Cevap 2 Simülasyonu — Selection Sort (3, 8, 5, 4, 1, 9, -2)',
        },
      ],
      finalResult:
        '4. Tur Sonu — Insertion Sort: [1, 3, 4, 5, 8, 9, -2]  |  Selection Sort: [-2, 1, 3, 4, 8, 9, 5].',
      pitfall:
        'Insertion Sort’ta 1. turda 8 > 3 olduğu için dizi değişmez; bu turu saymayıp fazladan 5. tura geçmek!',
    },
    {
      id: 't10-q5',
      year: '2023',
      examName: '2023 Vize (B) — Soru 3',
      title: 'Ardışık İki Kutuyu Gören Robotla N Kutuyu Sıralama (Bubble Sort)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_vize/2023_vize_sayfa_1.jpg'],
      questionText:
        'Sabit bir hat üzerindeki robot önündeki ardışık iki kutuyu görebilmekte ve hattaki kutu sayısı (N) bilinmektedir. Robot en soldan başlar ve SOL(), SAG(), KARSILASTIR() (sol ≤ sağ ise true), DEGISTIR() komutlarını anlar. Kutuları küçükten büyüğe sıralayan algoritmayı yazıp karmaşıklık analizini yapınız.',
      whatIsAsked:
        'Yalnızca komşu iki elemanı kıyaslayıp takaslayabilen kısıtlı bir robot için Bubble Sort (veya ileri-geri Cocktail Shaker Sort) algoritmasını robot komutlarıyla yazmak ve O(N²) analizini vermek.',
      strategy:
        'Robot sadece yan yana iki kutuyu (i ve i+1) görebildiği için tek doğal algoritma Bubble Sort’tur! Her geçişte 0’dan N - 2 - tur’a kadar SAG() yürüyüp !KARSILASTIR() ise DEGISTIR() yap, sonra başa dönmek için SOL() ile geri yürü (veya dönerken de ters yönde kıyasla!).',
      steps: [
        'Dış döngü tur = 0 .. N - 2 (en fazla N - 1 geçiş).',
        'Sağa yürüyüş (j = 0 .. N - 2 - tur): Eğer !KARSILASTIR() (sol > sağ) ise DEGISTIR() yap; son adımda değilse SAG() ilerle. Her tur sonunda en büyük kutu en sağa oturur.',
        'Başa dönüş: N - 2 - tur kez SOL() ile 0. konuma geri dön (eğer bir turda hiç takas yapılmadıysa erken bitir → En İyi Durum O(N)!).',
        'Karmaşıklık: En kötü durum O(N²) karşılaştırma/hareket, erken çıkışlı en iyi durum O(N).',
      ],
      sim: {
        engine: 'sorting',
        defaultMode: 'bubble',
        defaultInput: '6, 3, 8, 2, 5, 1',
        title: 'Canlı Simülasyon: Komşu Takaslı Bubble Sort (Robotun Çalışma Mantığı)',
      },
      codeKey: 't10-exam-q5-robot-bubble',
      codeTitle: 'RobotSirala2023.java — Robot Komutlarıyla Bubble Sort & O(N²) Analiz',
      code: `public class RobotSirala2023 {
    // Robotun hazir metod arayuzu: SOL(), SAG(), KARSILASTIR(), DEGISTIR()
    public static void kutulariSirala(Robot r, int N) {
        for (int tur = 0; tur < N - 1; tur++) {
            boolean takasOldu = false;
            int adimSayisi = N - 1 - tur;

            // 1) Saga dogru komsu kutulari karsilastir ve gerekirse degistir
            for (int j = 0; j < adimSayisi; j++) {
                if (!r.KARSILASTIR()) {
                    r.DEGISTIR();
                    takasOldu = true;
                }
                if (j < adimSayisi - 1) {
                    r.SAG();
                }
            }

            // Hic degisim olmadiysa kutular zaten siralidir -> En iyi durum O(N)!
            if (!takasOldu) {
                break;
            }

            // 2) Yeni tur icin baslangic konumuna (en sola) geri don
            for (int j = 0; j < adimSayisi - 1; j++) {
                r.SOL();
            }
        }
    }
}`,
      consoleOutput: `En kotu durum: O(N^2) | En iyi durum (erken cikisli): O(N)`,
      finalResult: 'Bubble Sort mantığıyla en kötü durum O(N²), erken çıkışla en iyi durum O(N), ek bellek O(1).',
      pitfall:
        'Robotun her turun sonunda en sağda kaldığını unutup SOL() ile başa döndürmeden yeni tura başlamak!',
    },
    {
      id: 't10-q6',
      year: '2023',
      examName: '2023 Final — Soru 5d',
      title: 'Tersten Sıralı {50, 40, 30, 20, 10} Insertion Sort 1..4. İterasyonlar',
      points: '5p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        'Tersten sıralı dizi[5] = {50, 40, 30, 20, 10} dizisi bulunmaktadır. Eklemeli sıralama (Insertion Sort) algoritmasında dıştaki döngünün her bir dönüşünde (1., 2., 3., 4. İterasyon) dizinin yeni görünümünü yazınız.',
      whatIsAsked:
        'Insertion Sort’un EN KÖTÜ durum girdisi olan tersten sıralı 5 elemanlı dizide her dış iterasyon sonucunu göstermek.',
      strategy:
        'Her iterasyonda seçilen key (40, 30, 20, 10) solundaki tüm elemanlardan küçük olduğu için en başa (indis 0) oturur ve solundaki i elemanı 1 sağa kaydırır (toplam 1+2+3+4 = 10 kaydırma).',
      steps: [
        '1. İterasyon (i=1, key=40): 50 sağa kayar, 40 başa gelir → [40, 50, 30, 20, 10].',
        '2. İterasyon (i=2, key=30): 50, 40 sağa kayar, 30 başa gelir → [30, 40, 50, 20, 10].',
        '3. İterasyon (i=3, key=20): 50, 40, 30 sağa kayar, 20 başa gelir → [20, 30, 40, 50, 10].',
        '4. İterasyon (i=4, key=10): 50, 40, 30, 20 sağa kayar, 10 başa gelir → [10, 20, 30, 40, 50].',
      ],
      traceTable: {
        headers: ['İterasyon', 'Seçilen Anahtar (key)', 'Kaydırma Sayısı', 'Dizi Durumu'],
        rows: [
          ['1. İterasyon', '40', '1', '[40, 50, 30, 20, 10]'],
          ['2. İterasyon', '30', '2', '[30, 40, 50, 20, 10]'],
          ['3. İterasyon', '20', '3', '[20, 30, 40, 50, 10]'],
          ['4. İterasyon', '10', '4', '[10, 20, 30, 40, 50]'],
        ],
      },
      sim: {
        engine: 'sorting',
        defaultMode: 'insertion',
        defaultInput: '50, 40, 30, 20, 10',
        title: 'Canlı Simülasyon: 2023 Final S5d (50, 40, 30, 20, 10 Insertion Sort En Kötü Durum)',
      },
      finalResult: '[40,50,30,20,10] → [30,40,50,20,10] → [20,30,40,50,10] → [10,20,30,40,50] (Toplam 10 kaydırma = n(n-1)/2).',
      pitfall:
        'Insertion Sort’u Selection Sort ile karıştırıp 1. iterasyonda 50 ile 10’u takas etmek!',
    },
    {
      id: 't10-q7',
      year: '2024',
      examName: '2024 Vize (2) — DÇ3 Soru 6',
      title: 'sampleAlgorithm(int[] A) En İyi & En Kötü Durum Analizi ve Örnek Diziler',
      points: '15p',
      questionType: 'Big-O Analizi',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        'Verilen sampleAlgorithm(int[] A) (for i = 1..n-1; j = i-1; while (j >= 0 && A[j] > A[j+1]) { swap(A[j], A[j+1]); j--; }) metodunun en iyi durum ve en kötü durum çalışma zamanlarını hesaplayınız, her iki durum için örnek diziler veriniz.',
      whatIsAsked:
        'Verilen kodun takaslı (swap-based) Insertion Sort olduğunu tanımak, en iyi durumda while koşulunun hiç sağlanmadığını (O(n)), en kötü durumda 1 + 2 + ... + (n-1) = n(n-1)/2 (O(n²)) olduğunu göstermek.',
      strategy:
        'Kodun içine bak: j = i - 1’den geriye gidip komşu büyükse takaslıyor — bu birebir Insertion Sort’tur! Artan sıralı dizide A[j] > A[j+1] her seferinde false döner (O(n)); azalan sıralı dizide her seferinde 0’a kadar iner (O(n²)).',
      steps: [
        'En İyi Durum (Best Case): Dizi zaten küçükten büyüğe sıralıysa (örn. [1, 2, 3, 4, 5]), iç while gövdesi 0 kez çalışır; her dış turda sadece 1 karşılaştırma yapılır → toplam n - 1 karşılaştırma = O(n).',
        'En Kötü Durum (Worst Case): Dizi büyükten küçüğe tersten sıralıysa (örn. [5, 4, 3, 2, 1]), i. dış turda iç while i kez çalışır → 1 + 2 + ... + (n - 1) = n(n - 1) / 2 = O(n²).',
      ],
      traceTable: {
        headers: ['Durum', 'Örnek Dizi', 'İç while Tur Sayısı', 'Big-O'],
        rows: [
          ['En İyi Durum (Best)', '[1, 2, 3, 4, 5]', '0 (sadece n-1 kontrol)', 'O(n)'],
          ['En Kötü Durum (Worst)', '[5, 4, 3, 2, 1]', '1 + 2 + ... + (n-1) = n(n-1)/2', 'O(n²)'],
        ],
      },
      codeKey: 't10-exam-q7-sample-algo',
      codeTitle: 'SampleAlgorithm2024.java — Swap Tabanlı Insertion Sort',
      code: `public class SampleAlgorithm2024 {
    // En iyi: O(n) [1,2,3,4,5] | En kotu: O(n^2) [5,4,3,2,1]
    public static void sampleAlgorithm(int[] A) {
        int n = A.length;
        for (int i = 1; i < n; i++) {
            int j = i - 1;
            while (j >= 0 && A[j] > A[j + 1]) {
                int tmp = A[j];
                A[j] = A[j + 1];
                A[j + 1] = tmp;
                j = j - 1;
            }
        }
    }
}`,
      consoleOutput: `[1,2,3,4,5] -> 0 takas (O(n)) | [5,4,3,2,1] -> 10 takas (O(n^2))`,
      finalResult: 'En İyi Durum: O(n) ([1, 2, 3, 4, 5])  |  En Kötü Durum: O(n²) ([5, 4, 3, 2, 1]).',
      pitfall:
        'İç içe iki döngü (for + while) görüp hem en iyi hem en kötü duruma O(n²) yazmak! while koşulu sıralı dizide anında kesilir.',
    },
    {
      id: 't10-q8',
      year: '2025',
      examName: '2025 Final — Soru 6',
      title: '[8, 2, 7, 1, 6, 9, 4] Selection Sort ve Insertion Sort Dış Döngü İzlemesi',
      points: '20p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2025_final/2025_final_sayfa_4.jpg', '2025_final/2025_final_sayfa_3.jpg'],
      questionText:
        'Bir dizide sırasıyla 8, 2, 7, 1, 6, 9, 4 sayıları bulunmaktadır. Her bir dış döngünün işletilmesinde dizinin yeni durumunu gösteriniz:\na) Seçmeli sıralama (Selection Sort)\nb) Eklemeli sıralama (Insertion Sort)',
      whatIsAsked:
        '7 elemanlı dizide toplam 6 dış döngü turunun her birinde iki algoritmanın ürettiği ara dizileri satır satır göstermek.',
      strategy:
        'Selection Sort’ta her turda kalan sağ bölgedeki minimum i ile takaslanır (8↔1, 2 sabit, 7↔4, 8↔6, 8↔7, 9↔8). Insertion Sort’ta her turda d[i] solundaki sıralı bölgeye sokulur.',
      steps: [
        'Selection Sort: 1. turda 1 başa gelir (8↔1), 2. turda 2 zaten yerindedir, 3. turda 4 gelir (7↔4), 4. turda 6 (8↔6), 5. turda 7 (8↔7), 6. turda 8 (9↔8).',
        'Insertion Sort: 1. turda 2, 2. turda 7, 3. turda 1 en başa, 4. turda 6, 5. turda 9 (sabit), 6. turda 4 (2 ile 6 arasına) yerleşir.',
      ],
      traceTable: {
        headers: ['Geçiş', 'a) Selection Sort', 'b) Insertion Sort'],
        rows: [
          ['Başlangıç', '[8, 2, 7, 1, 6, 9, 4]', '[8, 2, 7, 1, 6, 9, 4]'],
          ['1. Geçiş', '[1, 2, 7, 8, 6, 9, 4] (8↔1)', '[2, 8, 7, 1, 6, 9, 4] (key=2)'],
          ['2. Geçiş', '[1, 2, 7, 8, 6, 9, 4] (2 yerinde)', '[2, 7, 8, 1, 6, 9, 4] (key=7)'],
          ['3. Geçiş', '[1, 2, 4, 8, 6, 9, 7] (7↔4)', '[1, 2, 7, 8, 6, 9, 4] (key=1)'],
          ['4. Geçiş', '[1, 2, 4, 6, 8, 9, 7] (8↔6)', '[1, 2, 6, 7, 8, 9, 4] (key=6)'],
          ['5. Geçiş', '[1, 2, 4, 6, 7, 9, 8] (8↔7)', '[1, 2, 6, 7, 8, 9, 4] (key=9)'],
          ['6. Geçiş', '[1, 2, 4, 6, 7, 8, 9] (9↔8)', '[1, 2, 4, 6, 7, 8, 9] (key=4)'],
        ],
      },
      sims: [
        {
          engine: 'sorting',
          defaultMode: 'selection',
          defaultInput: '8, 2, 7, 1, 6, 9, 4',
          title: 'Cevap 1 Simülasyonu — Selection Sort (8, 2, 7, 1, 6, 9, 4)',
        },
        {
          engine: 'sorting',
          defaultMode: 'insertion',
          defaultInput: '8, 2, 7, 1, 6, 9, 4',
          title: 'Cevap 2 Simülasyonu — Insertion Sort (8, 2, 7, 1, 6, 9, 4)',
        },
      ],
      finalResult: '6. geçiş sonunda her iki algoritma da [1, 2, 4, 6, 7, 8, 9] üretir.',
      pitfall:
        'Insertion Sort’ta 1. geçişi i = 0 sanmak! Dış döngü i = 1 (key = 2) ile başlar ve toplam n - 1 = 6 geçiş sürer.',
    },
    {
      id: 't10-q9',
      year: '2026',
      examName: '2026 Final — Soru 4a',
      title: '[38, 27, 43, 3, 9, 82, 10, 32, 12, 29] Selection Sort & QuickSort',
      points: '16p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        'Aşağıda verilen diziyi i) Selection Sort algoritmasına göre, ii) QuickSort algoritmasına göre adım adım göstererek sıralayınız:\n[38, 27, 43, 3, 9, 82, 10, 32, 12, 29]',
      whatIsAsked:
        '10 elemanlı dizide Selection Sort’un 9 geçişini ve QuickSort’un pivot seçimi (örn. Lomuto son eleman = 29) ile bölünme (partition) adımlarını eksiksiz göstermek.',
      strategy:
        'QuickSort çözerken ilk satırda "Pivot = son eleman (Lomuto)" diye stratejini açıkça yaz! 29’dan küçükler sola ([27, 3, 9, 10, 12]), büyükler sağa ([38, 43, 82, 32]) ayrılır, sonra iki parça kendi içinde özyinelemeli bölünür.',
      steps: [
        'i) Selection Sort (9 geçiş): Her adımda min bulunup i ile takaslanır → 3, 9, 10, 12, 27, 29, 32, 38, 43, 82.',
        'ii) QuickSort 1. Partition (pivot = 29): Sol < 29 = [27, 3, 9, 10, 12], Pivot = 29, Sağ > 29 = [38, 43, 82, 32].',
        'ii) Sol alt dizi (pivot = 12): [3, 9, 10] | 12 | [27] → [3, 9, 10] sıralı → [3, 9, 10, 12, 27].',
        'ii) Sağ alt dizi (pivot = 32): [] | 32 | [38, 43, 82] → [32, 38, 43, 82].',
        'Birleştirme: [3, 9, 10, 12, 27, 29, 32, 38, 43, 82].',
      ],
      traceTable: {
        headers: ['Selection Sort Geçişi', 'Dizi Durumu (Takas)'],
        rows: [
          ['1. Geçiş', '[3, 27, 43, 38, 9, 82, 10, 32, 12, 29] (38↔3)'],
          ['2. Geçiş', '[3, 9, 43, 38, 27, 82, 10, 32, 12, 29] (27↔9)'],
          ['3. Geçiş', '[3, 9, 10, 38, 27, 82, 43, 32, 12, 29] (43↔10)'],
          ['4. Geçiş', '[3, 9, 10, 12, 27, 82, 43, 32, 38, 29] (38↔12)'],
          ['5. Geçiş', '[3, 9, 10, 12, 27, 82, 43, 32, 38, 29] (27 yerinde)'],
          ['6. Geçiş', '[3, 9, 10, 12, 27, 29, 43, 32, 38, 82] (82↔29)'],
          ['7. Geçiş', '[3, 9, 10, 12, 27, 29, 32, 43, 38, 82] (43↔32)'],
          ['8–9. Geçiş', '[3, 9, 10, 12, 27, 29, 32, 38, 43, 82] (43↔38)'],
        ],
      },
      sims: [
        {
          engine: 'sorting',
          defaultMode: 'selection',
          defaultInput: '38, 27, 43, 3, 9, 82, 10, 32, 12, 29',
          title: 'Cevap 1 Simülasyonu — Selection Sort (38, 27, 43, 3, 9, 82, 10, 32, 12, 29)',
        },
        {
          engine: 'sorting',
          defaultMode: 'quick',
          defaultInput: '38, 27, 43, 3, 9, 82, 10, 32, 12, 29',
          title: 'Cevap 2 Simülasyonu — QuickSort (38, 27, 43, 3, 9, 82, 10, 32, 12, 29)',
        },
      ],
      finalResult: '[3, 9, 10, 12, 27, 29, 32, 38, 43, 82]',
      pitfall:
        'QuickSort’ta hangi pivot stratejisini (son / ilk / orta) seçtiğini belirtmeden tutarsız bölmek!',
    },
  ],
  predictedQuestions: [
    {
      id: 't10-p1',
      title: 'Tahmini 1: Radix Sort Basamak İzleme',
      difficulty: 'Sınav Klasik',
      questionText: '[170, 45, 75, 90, 802, 24, 2, 66] dizisinin birler ve onlar basamağı sonrası durumunu yazınız.',
      solutionSummary: 'Birler: [170, 90, 802, 2, 24, 45, 75, 66]. Onlar: [802, 2, 24, 45, 66, 170, 75, 90]. Yüzler: [2, 24, 45, 66, 75, 90, 170, 802].',
    },
    {
      id: 't10-p2',
      title: 'Tahmini 2: Neden Radix Sort’ta Alt Algoritma Kararlı (Stable) Olmalıdır?',
      difficulty: 'Orta',
      questionText: 'Radix Sort’un her basamağında kararsız bir sıralama (örn. Selection Sort) kullanılırsa ne olur?',
      solutionSummary: 'Bir önceki (daha küçük) basamakta kazanılmış doğru sıra bozulur ve sonuç yanlış çıkar.',
    },
    {
      id: 't10-p3',
      title: 'Tahmini 3: QuickSort En Kötü Durumunu Önleme',
      difficulty: 'Orta',
      questionText: 'QuickSort hangi girdide O(n²) olur ve bunu pratikte nasıl önlersiniz?',
      solutionSummary: 'Zaten sıralı veya ters sıralı dizide ilk/son eleman pivot seçilirse dengesiz bölünür (O(n²)). Rastgele pivot veya Median-of-Three (ilk, orta, sonun ortancası) ile önlenir.',
    },
    {
      id: 't10-p4',
      title: 'Tahmini 4: Az Bellekli (O(1)) ve En Kötü O(n log n) Sıralama Hangisidir?',
      difficulty: 'Orta',
      questionText: 'Hem en kötü durumda O(n log n) garanti eden hem de O(1) ek bellek kullanan sıralama hangisidir?',
      solutionSummary: 'Heap Sort! (Merge Sort O(n) bellek ister, QuickSort en kötü O(n²)’dir).',
    },
  ],
};
