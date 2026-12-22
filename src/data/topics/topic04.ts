import { TopicData } from '../../types';

export const topic04: TopicData = {
  id: '04-stack',
  number: '04',
  shortTitle: 'Yığıt (Stack) ve İfadeler',
  title: '04. Yığıt (Stack) ve İfade Dönüşümleri (Infix / Prefix / Postfix)',
  examWeight: 'Çok Yüksek (12 Çıkmış Soru)',
  ready: true,
  overview:
    'Yığıt (Stack / Çıkın), erişimi yalnızca tek bir uçtan (tepe / top) kısıtlanmış LIFO (Last-In First-Out — Son Giren İlk Çıkar) veri yapısıdır. Gerçek dünyada metin editörlerindeki Ctrl+Z (Geri Al), tarayıcı geri tuşu, fonksiyon çağrı yığıtı (Call Stack) ve derleyicilerin aritmetik ifade çözücüleri yığıt üzerine kuruludur. Bu bölümde dizi & bağlı yığıt, parantez/dil tanıma (w$w\'), görsel Shunting-Yard ile Infix → Postfix / Prefix dönüşümleri ve adım adım hesaplama kurallarını eksiksiz öğreneceksiniz.',
  concepts: [
    {
      id: 't04-c1',
      title: '1. LIFO Prensibi, Gerçek Hayat Hikayesi (Ctrl+Z Editörü), Dizi & Bağlı Yığıt',
      summary:
        'Yığıtın tüm temel işlemleri (push, pop, peek, bosMu, doluMu) yalnızca tepe (top / ust) üzerinden O(1) zamanda gerçekleşir. Dizi tabanlı uygulamada yığıt boşken top = -1, doluyken top == kapasite - 1 değerindedir; bağlı liste tabanlı uygulamada ise kapasite sınırı yoktur ve ekleme/silme doğrudan ust düğümünden yapılır.',
      analogy:
        'Gerçek Hayat Hikayesi — "Metin Editörü Ctrl+Z (Geri Al) Sistemi":\nBir rapor yazarken sırasıyla şu 3 işlemi yaptınız: (1) "Başlık yaz", (2) "Tablo ekle", (3) "Grafik ekle".\nHer işlem bir DiziYigit tepesine push edilir. Yanlışlıkla grafiği bozup Ctrl+Z tuşuna bastığınızda editör EN SON yaptığınız işlemi ("Grafik ekle") pop ederek geri alır! Bir kez daha Ctrl+Z basarsanız "Tablo ekle" geri alınır. İşte LIFO (Son Giren İlk Çıkar) tam olarak budur!',
      glossary: [
        {
          term: 'push(x) — Tepeye Ekleme [O(1)]',
          def: 'Önce doluMu() (Overflow) kontrol edilir; yer varsa top = top + 1 yapılıp dizi[top] = x yazılır.',
        },
        {
          term: 'pop() — Tepeden Çıkarma [O(1)]',
          def: 'Önce bosMu() (Underflow) kontrol edilir; boş değilse dizi[top] alınır ve top = top - 1 yapılır.',
        },
        {
          term: 'peek() — Tepeyi Okuma [O(1)]',
          def: 'Yığıtın durumunu bozmadan (top değerini değiştirmeden) yalnızca en üstteki elemanı döndürür.',
        },
        {
          term: 'Overflow & Underflow',
          def: 'Dolu dizi yığıta eklemeye çalışmak Overflow (Taşma), boş yığıttan çıkarmaya çalışmak Underflow hatasıdır.',
        },
      ],
      table: {
        headers: ['Özellik / İşlem', 'İlkel Dizi Yığıt', 'Bağlı Liste Yığıt', 'Not'],
        rows: [
          ['push(x)', 'O(1)', 'O(1)', 'Dizide taşma kontrolü şarttır'],
          ['pop()', 'O(1)', 'O(1)', 'Her ikisinde boş kontrolü şarttır'],
          ['peek()', 'O(1)', 'O(1)', 'Tepe elemanı silinmeden okunur'],
          ['Bellek & Kapasite', 'Sabit boyut, ek bağ yok', 'Dinamik boyut, +ileri bağı', 'Lab 5’te her ikisi de işlenir'],
        ],
      },
      sim: {
        engine: 'stack-expr',
        defaultMode: 'array-stack',
        defaultInput: 'push 10, push 25, push 40, peek, pop, push 99, pop',
      },
      codeKey: 't04-array-stack',
      codeTitle: 'DiziYigitVeCtrlZ.java — İlkel Dizi Yığıt + Gerçek Hayat Ctrl+Z (Undo) Hikayesi',
      code: `public class DiziYigitVeCtrlZ {
    private String[] islemler;
    private int top;
    private int kapasite;

    public DiziYigitVeCtrlZ(int kapasite) {
        this.kapasite = kapasite;
        this.islemler = new String[kapasite];
        this.top = -1; // Bos yigit: top = -1
    }

    public boolean bosMu() {
        if (top == -1) {
            return true;
        }
        return false;
    }

    public boolean doluMu() {
        if (top == kapasite - 1) {
            return true;
        }
        return false;
    }

    public void yap(String islem) {
        if (doluMu()) {
            System.out.println("Gecmis dolu (Overflow): " + islem);
            return;
        }
        top = top + 1;
        islemler[top] = islem;
        System.out.println("Yapildi [top=" + top + "]: " + islem);
    }

    public String geriAl() {
        if (bosMu()) {
            System.out.println("Geri alinacak islem yok (Underflow)!");
            return null;
        }
        String sonIslem = islemler[top];
        top = top - 1;
        System.out.println("Ctrl+Z Geri Alindi: " + sonIslem);
        return sonIslem;
    }

    public static void main(String[] args) {
        DiziYigitVeCtrlZ editor = new DiziYigitVeCtrlZ(5);
        editor.yap("Baslik yaz");
        editor.yap("Tablo ekle");
        editor.yap("Grafik ekle");
        editor.geriAl();
        editor.geriAl();
    }
}`,
      consoleOutput: `Yapildi [top=0]: Baslik yaz
Yapildi [top=1]: Tablo ekle
Yapildi [top=2]: Grafik ekle
Ctrl+Z Geri Alindi: Grafik ekle
Ctrl+Z Geri Alindi: Tablo ekle`,
      extraCodes: [
        {
          codeKey: 't04-bagli-yigit-hepsini-sil',
          codeTitle: 'BagliYigitLab.java — Lab 5 Bağlı Yığıt + Ek Veri Yapısız hepsini_sil (2022 & 2026 Final)',
          code: `public class BagliYigitLab {
    static class Eleman {
        int icerik;
        Eleman ileri;

        Eleman(int icerik) {
            this.icerik = icerik;
            this.ileri = null;
        }
    }

    Eleman ust;

    public void push(int veri) {
        Eleman yeni = new Eleman(veri);
        yeni.ileri = ust;
        ust = yeni;
    }

    public int pop() {
        if (ust == null) {
            return -1;
        }
        int deger = ust.icerik;
        ust = ust.ileri;
        return deger;
    }

    // 2022 Final S7 & 2026 Final S2a: Ek veri yapisi kullanmadan tum eslesenleri siler
    public void hepsini_sil(int sayi) {
        while (ust != null && ust.icerik == sayi) {
            ust = ust.ileri;
        }
        if (ust == null) {
            return;
        }
        Eleman curr = ust;
        while (curr.ileri != null) {
            if (curr.ileri.icerik == sayi) {
                curr.ileri = curr.ileri.ileri; // curr ilerletilmez!
            } else {
                curr = curr.ileri;
            }
        }
    }
}`,
          consoleOutput: `{9, 1, 9, 2, 3, 9, 4, 9, 9} -> hepsini_sil(9) -> {1, 2, 3, 4}`,
        },
      ],
      examFocus: {
        patterns: [
          '2022 Final S7 & 2026 Final S2a: Bağlı yığıtta ek veri yapısız hepsini_sil(int sayi).',
          '2021 & 2025 Vize S5: Yukarıdan aşağıya azalmayan yığıt oluşturma; 2024 Vize S3: İki sıralı yığıtı üçüncü yığıtta birleştirme.',
        ],
        pitfalls: [
          'Lab 5 PDF’sinde basım hatası olarak return ust == 1; görülebilir — doğru boş koşulu daima ust == -1 olmalıdır!',
          'Sayı ters çevirmede (6899 → 9986) yığıttan çekerken ters = ters * 10 + basamak yapmak sayıyı tekrar 6899 yapar; carpan = 1, 10, 100... ile çarpılmalıdır.',
        ],
      },
    },
    {
      id: 't04-c2',
      title: '2. Derleyici Uygulamaları: Parantez Eşleştirme ve L = {w$w\'} Dil Tanıma (Lab 5)',
      summary:
        'Java derleyicisi kodunuzdaki (), {}, [] bloklarının doğru açılıp kapandığını tek geçişte O(n) bir yığıtla doğrular. Aynı mantık BMÜ-221 Lab 5’te işlenen L = {w$w\'} (ortadaki $ işaretinin solunun ve sağının birbirinin tam tersi olması) ve palindrom kontrolünde de kullanılır.',
      howItWorks: [
        'Parantez Eşleştirme: Açılan (, {, [ karakterleri yığıta push edilir. Kapanan ), }, ] geldiğinde yığıt boşsa HATA; değilse pop() edilen karakterin karşılığı eşleşmiyorsa HATA! Metin bittiğinde yığıt tamamen boş (top == -1) olmalıdır.',
        'L = {w$w\'} Dil Tanıma (Lab 5): $ işaretine kadar tüm karakterler yığıta itilir. $ geçildikten sonra her gelen karakter pop() edilenle birebir eşleşmelidir; sonda hem metin hem yığıt aynı anda bitmelidir.',
      ],
      codeKey: 't04-parantez-ve-dil',
      codeTitle: 'ParantezVeDilTanima.java — İlkel char[] Yığıt ile Parantez ve w$w\' Kontrolü',
      code: `public class ParantezVeDilTanima {
    // 2024 Vize (2) S2: (), {}, [] parantez eslestirme - O(n)
    public static boolean parantezDengeliMi(String metin) {
        char[] yigit = new char[metin.length()];
        int top = -1;

        for (int i = 0; i < metin.length(); i++) {
            char c = metin.charAt(i);
            if (c == '(' || c == '{' || c == '[') {
                top = top + 1;
                yigit[top] = c;
            } else if (c == ')' || c == '}' || c == ']') {
                if (top == -1) {
                    return false; // Acilmadan kapanmis
                }
                char acilan = yigit[top];
                top = top - 1;
                if (c == ')' && acilan != '(') {
                    return false;
                }
                if (c == '}' && acilan != '{') {
                    return false;
                }
                if (c == ']' && acilan != '[') {
                    return false;
                }
            }
        }
        if (top == -1) {
            return true; // Tum acilan parantezler kapandi
        }
        return false;
    }

    // BMU-221 Lab 5 Uygulama-3: L = { w$w' } dilini tanima (orn: abc$cba -> true)
    public static boolean dilTanirMi(String s) {
        char[] yigit = new char[s.length()];
        int top = -1;
        int i = 0;

        while (i < s.length() && s.charAt(i) != '$') {
            top = top + 1;
            yigit[top] = s.charAt(i);
            i = i + 1;
        }
        if (i >= s.length() || s.charAt(i) != '$') {
            return false; // '$' karakteri hic yok
        }
        i = i + 1; // '$' karakterini atla

        while (i < s.length()) {
            if (top == -1) {
                return false; // Sag taraf soldan uzun
            }
            char cikan = yigit[top];
            top = top - 1;
            if (cikan != s.charAt(i)) {
                return false;
            }
            i = i + 1;
        }
        if (top == -1) {
            return true;
        }
        return false;
    }

    public static void main(String[] args) {
        System.out.println("a[s{h(m)k}p]z -> " + parantezDengeliMi("a[s{h(m)k}p]z"));
        System.out.println("({[]}         -> " + parantezDengeliMi("({[]}"));
        System.out.println("abc$cba       -> " + dilTanirMi("abc$cba"));
        System.out.println("abc$abc       -> " + dilTanirMi("abc$abc"));
    }
}`,
      consoleOutput: `a[s{h(m)k}p]z -> true
({[]}         -> false
abc$cba       -> true
abc$abc       -> false`,
      examFocus: {
        patterns: [
          '2024 Vize (2) S2 (15p): Metin dosyasındaki (), {}, [] parantezlerini kontrol etme.',
          'Lab 5 Uygulama 3 & Ödev 4: w$w\' dil tanıma ve yığıtla palindrom kontrolü.',
        ],
        pitfalls: [
          'Döngü bittikten sonra top == -1 kontrolünü yazmadan doğrudan return true; demek! "(((" gibi kapatılmamış parantezleri yanlışlıkla geçerli sayar.',
        ],
      },
    },
    {
      id: 't04-c3',
      title: '3. Görsel Shunting-Yard: Infix → Postfix ve Infix → Prefix Adım Adım Dönüşüm',
      summary:
        'İnsanlar Infix ((8 + 3) * (6 - 2) / 2) yazımını sever ama bilgisayarlar parantez ve işlem önceliği belirsizliği olmadan tek geçişte işlem yapmak için Postfix (Son-ek: 8 3 + 6 2 - * 2 /) veya Prefix (Ön-ek: / * + 8 3 - 6 2 2) biçimini kullanır. Edsger Dijkstra’nın Shunting-Yard algoritması tek bir operatör yığıtı ile bu dönüşümü O(n) zamanda yapar.',
      analogy:
        'Dijkstra’nın "Demiryolu Makas Sahası (Shunting Yard)" Benzetmesi:\n• Tren vagonlarını (tokenları) tek bir ana hattan geçiriyorsunuz.\n• Sayı vagonları (operandlar) hiç beklemeden doğrudan çıkış rayına (Postfix çıktısına) gider!\n• Operatör vagonları (+, -, *, /, ^) ise öncelik sırasını beklemek için kör yan hatta (Operatör Yığıtına) park edilir. Yan hattaki daha yüksek/eşit öncelikli operatörler önce çıkış rayına gönderilir!',
      table: {
        headers: ['Operatör', 'Öncelik', 'Birleşme Yönü', 'Infix → Postfix Eşit Öncelikte Pop?', 'Örnek'],
        rows: [
          ['^ (Üs Alma)', '3 (En Yüksek)', 'Sağdan Sola', 'HAYIR! (Direkt Push)', '2^3^2 → 2 3 2 ^ ^'],
          ['* , / , %', '2', 'Soldan Sola', 'EVET (Pop sonra Push)', '8 / 4 * 2 → 8 4 / 2 *'],
          ['+ , -', '1 (En Düşük)', 'Soldan Sola', 'EVET (Pop sonra Push)', '5 - 3 + 1 → 5 3 - 1 +'],
          ['( , )', 'Sınır', 'Parantez İçi', "')' gelince '(' görene kadar Pop", '(8+3)*2 → 8 3 + 2 *'],
        ],
      },
      workedExample: {
        title: '2024 Vize S4a: (8 + 3) * (6 - 2) / 2 İfadesinin Postfix & Prefix Adımları',
        scenario: 'Önce Infix → Postfix tablosunu, ardından 3 adımlı Infix → Prefix dönüşümünü görelim:',
        table: {
          headers: ['Token', 'İşlem', 'Yığıt (Alt → Üst)', 'Postfix Çıktısı'],
          rows: [
            ['(', 'Push', '[ ( ]', '—'],
            ['8, +, 3', '8 çıktı, + push, 3 çıktı', '[ (, + ]', '8 3'],
            [')', "'(' görene kadar Pop", '[ ]', '8 3 +'],
            ['*', 'Push', '[ * ]', '8 3 +'],
            ['( 6 - 2 )', 'Parantez içi çözülür', '[ * ]', '8 3 + 6 2 -'],
            ['/', '* ile aynı öncelik (sola birleşen) → * Pop, / Push', '[ / ]', '8 3 + 6 2 - *'],
            ['2 ve Bitiş', '2 çıktı, kalan / Pop', '[ ]', '8 3 + 6 2 - * 2 /'],
          ],
        },
        conclusion:
          'Postfix: 8 3 + 6 2 - * 2 /\nPrefix (3 Aşama — aşağıda Infix → Prefix sekmesinde canlı izleyin!):\n1) Ters çevir & parantez takas: 2 / (2 - 6) * (3 + 8)\n2) Yığıtla dönüştür: 2 2 6 - 3 8 + * /\n3) Çıktıyı ters çevir: / * + 8 3 - 6 2 2',
      },
      sims: [
        {
          engine: 'stack-expr',
          defaultMode: 'infix-postfix',
          defaultInput: '(8+3)*(6-2)/2',
          title: 'Canlı Simülasyon 1 — Infix → Postfix Dönüşümü: (8+3)*(6-2)/2',
        },
        {
          engine: 'stack-expr',
          defaultMode: 'infix-prefix',
          defaultInput: '(8+3)*(6-2)/2',
          title: 'Canlı Simülasyon 2 — Infix → Prefix Dönüşümü: (8+3)*(6-2)/2',
        },
      ],
      codeKey: 't04-infix-postfix',
      codeTitle: 'InfixDonusturucu.java — Hem Infix → Postfix Hem Infix → Prefix (İlkel char[] Yığıt)',
      code: `public class InfixDonusturucu {
    public static int oncelik(char op) {
        if (op == '^') {
            return 3;
        }
        if (op == '*' || op == '/' || op == '%') {
            return 2;
        }
        if (op == '+' || op == '-') {
            return 1;
        }
        return 0;
    }

    // 1) Infix -> Postfix (Shunting-Yard)
    public static String infixToPostfix(String infix) {
        char[] yigit = new char[infix.length()];
        int top = -1;
        StringBuilder cikti = new StringBuilder();

        for (int i = 0; i < infix.length(); i++) {
            char c = infix.charAt(i);
            if (c == ' ') {
                continue;
            }
            if (Character.isLetterOrDigit(c)) {
                cikti.append(c).append(' ');
            } else if (c == '(') {
                top = top + 1;
                yigit[top] = c;
            } else if (c == ')') {
                while (top >= 0 && yigit[top] != '(') {
                    cikti.append(yigit[top]).append(' ');
                    top = top - 1;
                }
                if (top >= 0 && yigit[top] == '(') {
                    top = top - 1;
                }
            } else {
                while (top >= 0 && yigit[top] != '(') {
                    int tepeOnc = oncelik(yigit[top]);
                    int yeniOnc = oncelik(c);
                    boolean cikar = false;
                    if (tepeOnc > yeniOnc) {
                        cikar = true;
                    } else if (tepeOnc == yeniOnc && c != '^') {
                        cikar = true; // ^ sagdan sola oldugu icin esit oncelikte cikmaz
                    }
                    if (!cikar) {
                        break;
                    }
                    cikti.append(yigit[top]).append(' ');
                    top = top - 1;
                }
                top = top + 1;
                yigit[top] = c;
            }
        }
        while (top >= 0) {
            cikti.append(yigit[top]).append(' ');
            top = top - 1;
        }
        return cikti.toString().trim();
    }

    // 2) Infix -> Prefix (Ters cevir + Parantez takas + Yigit + Tekrar ters cevir)
    public static String infixToPrefix(String infix) {
        StringBuilder ters = new StringBuilder();
        for (int i = infix.length() - 1; i >= 0; i--) {
            char c = infix.charAt(i);
            if (c == '(') {
                ters.append(')');
            } else if (c == ')') {
                ters.append('(');
            } else {
                ters.append(c);
            }
        }

        char[] yigit = new char[ters.length()];
        int top = -1;
        StringBuilder ara = new StringBuilder();
        for (int i = 0; i < ters.length(); i++) {
            char c = ters.charAt(i);
            if (c == ' ') {
                continue;
            }
            if (Character.isLetterOrDigit(c)) {
                ara.append(c);
            } else if (c == '(') {
                top = top + 1;
                yigit[top] = c;
            } else if (c == ')') {
                while (top >= 0 && yigit[top] != '(') {
                    ara.append(yigit[top]);
                    top = top - 1;
                }
                if (top >= 0 && yigit[top] == '(') {
                    top = top - 1;
                }
            } else {
                while (top >= 0 && yigit[top] != '(') {
                    int tepeOnc = oncelik(yigit[top]);
                    int yeniOnc = oncelik(c);
                    boolean cikar = false;
                    if (tepeOnc > yeniOnc) {
                        cikar = true;
                    } else if (tepeOnc == yeniOnc && c == '^') {
                        cikar = true;
                    }
                    if (!cikar) {
                        break;
                    }
                    ara.append(yigit[top]);
                    top = top - 1;
                }
                top = top + 1;
                yigit[top] = c;
            }
        }
        while (top >= 0) {
            ara.append(yigit[top]);
            top = top - 1;
        }

        StringBuilder prefix = new StringBuilder();
        for (int i = ara.length() - 1; i >= 0; i--) {
            prefix.append(ara.charAt(i)).append(' ');
        }
        return prefix.toString().trim();
    }

    public static void main(String[] args) {
        System.out.println("Postfix: " + infixToPostfix("(8+3)*(6-2)/2"));
        System.out.println("Prefix : " + infixToPrefix("(8+3)*(6-2)/2"));
    }
}`,
      consoleOutput: `Postfix: 8 3 + 6 2 - * 2 /
Prefix : / * + 8 3 - 6 2 2`,
      examFocus: {
        patterns: [
          '2024 Vize (2) S4a: (8+3)*(6-2)/2 ifadesini hem Postfix hem Prefix olarak yazmak.',
          'Sağdan sola birleşen üs (A ^ B ^ C) ifadesini A B C ^ ^ olarak doğru çevirmek.',
        ],
        pitfalls: [
          'Prefix dönüşümünde ifadeyi ters çevirirken ( ile ) parantezlerini birbirleriyle TAKAS ETMEYİ unutmak!',
          'Prefix ara aşamasında sol-birleşen eşit öncelikli operatörleri (* ve /) pop etmek — yanlış parantezleme üretir!',
        ],
      },
    },
    {
      id: 't04-c4',
      title: '4. Postfix ve Prefix İfade Hesaplama (Operand Sırası Görsel Karşılaştırma)',
      summary:
        'Postfix ve Prefix ifadelerin hesaplanmasında hiçbir paranteze veya operatör önceliğine ihtiyaç yoktur; tek bir sayı yığıtı yeterlidir. Sınavlarda en sık yapılan hata çıkarma (-) ve bölme (/) işlemlerinde operand sırasını karıştırmaktır:\n• POSTFIX (Soldan → Sağa): 1. pop = SAĞ (b), 2. pop = SOL (a) ⇒ a op b.\n• PREFIX (Sağdan ← Sola): 1. pop = SOL (a), 2. pop = SAĞ (b) ⇒ a op b.',
      workedExample: {
        title: 'Aynı İfadenin Postfix (Soldan Sağa) vs Prefix (Sağdan Sola) Hesabı',
        scenario: '2019–2020 S8 (5 2 * 3 3 2 + * +) ve Prefix (- + * 2 3 * 5 4 9) adımlarını karşılaştıralım:',
        table: {
          headers: ['Gösterim', 'Tarama Yönü', '1. pop / 2. pop Kuralı', 'Sonuç'],
          rows: [
            ['Postfix: 5 2 * 3 3 2 + * +', 'Soldan → Sağa', '1. pop = Sağ (b), 2. pop = Sol (a)', '10 + (3 * 5) = 25'],
            ['Prefix: - + * 2 3 * 5 4 9', 'Sağdan ← Sola', '1. pop = Sol (a), 2. pop = Sağ (b)', '(6 + 20) - 9 = 17'],
          ],
        },
        conclusion:
          'Aşağıdaki simülatörde Postfix Hesapla ve Prefix Hesapla sekmeleri arasında geçiş yaparak Sol (a) ve Sağ (b) kutularının nasıl dolduğunu canlı izleyin!',
      },
      sims: [
        {
          engine: 'stack-expr',
          defaultMode: 'postfix-eval',
          defaultInput: '5 2 * 3 3 2 + * +',
          title: 'Canlı Simülasyon 1 — Postfix Değerlendirme: 5 2 * 3 3 2 + * +',
        },
        {
          engine: 'stack-expr',
          defaultMode: 'prefix-eval',
          defaultInput: '/ * + 8 3 - 6 2 2',
          title: 'Canlı Simülasyon 2 — Prefix Değerlendirme: / * + 8 3 - 6 2 2',
        },
      ],
      codeKey: 't04-postfix-eval',
      codeTitle: 'PostfixVePrefixHesapla.java — Her İki Gösterim İçin İlkel int[] Yığıt Çözümü',
      code: `public class PostfixVePrefixHesapla {
    private static int uygula(int sol, String op, int sag) {
        if (op.equals("+")) {
            return sol + sag;
        }
        if (op.equals("-")) {
            return sol - sag;
        }
        if (op.equals("*")) {
            return sol * sag;
        }
        if (op.equals("/")) {
            return sol / sag;
        }
        return 0;
    }

    // Postfix: Soldan saga oku -> 1. pop SAG, 2. pop SOL
    public static int postfixHesapla(String[] tokenlar) {
        int[] yigit = new int[tokenlar.length];
        int top = -1;

        for (int i = 0; i < tokenlar.length; i++) {
            String t = tokenlar[i];
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int sag = yigit[top];
                top = top - 1;
                int sol = yigit[top];
                top = top - 1;
                top = top + 1;
                yigit[top] = uygula(sol, t, sag);
            } else {
                top = top + 1;
                yigit[top] = Integer.parseInt(t);
            }
        }
        return yigit[top];
    }

    // Prefix: Sagdan sola oku -> 1. pop SOL, 2. pop SAG
    public static int prefixHesapla(String[] tokenlar) {
        int[] yigit = new int[tokenlar.length];
        int top = -1;

        for (int i = tokenlar.length - 1; i >= 0; i--) {
            String t = tokenlar[i];
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int sol = yigit[top];
                top = top - 1;
                int sag = yigit[top];
                top = top - 1;
                top = top + 1;
                yigit[top] = uygula(sol, t, sag);
            } else {
                top = top + 1;
                yigit[top] = Integer.parseInt(t);
            }
        }
        return yigit[top];
    }

    public static void main(String[] args) {
        String[] pf = {"5", "2", "*", "3", "3", "2", "+", "*", "+"};
        String[] pr = {"-", "+", "*", "2", "3", "*", "5", "4", "9"};
        System.out.println("Postfix Sonuc = " + postfixHesapla(pf));
        System.out.println("Prefix Sonuc  = " + prefixHesapla(pr));
    }
}`,
      consoleOutput: `Postfix Sonuc = 25
Prefix Sonuc  = 17`,
      examFocus: {
        patterns: [
          '2022 Final S1a (a a + b c - *, negatif c = -2), 2024 Vize S4b (10 5 2 * + 4 -) ve 2019–2020 S8.',
          'Postfix’te 20 4 - için 20 - 4 = 16, Prefix’te - 26 9 için 26 - 9 = 17 sırasını yığıt adımlarıyla göstermek.',
        ],
        pitfalls: [
          'Postfix’te ilk çekilen sayıyı sol operand sanıp 4 - 20 = -16 bulmak!',
          'Prefix ifadeyi soldan sağa taramaya çalışmak (Prefix mutlaka SAĞDAN SOLA taranır).',
        ],
      },
    },
  ],
  webReferences: [
    {
      label: 'GeeksforGeeks — Infix to Postfix/Prefix & Right-Associativity',
      url: 'https://www.geeksforgeeks.org/',
      note: 'Shunting-Yard, üs (^) sağdan sola birleşme kuralı ve yığıtla değerlendirme.',
    },
    {
      label: 'Princeton Algorithms 4th Ed. — Dijkstra Two-Stack & Stacks',
      url: 'https://algs4.cs.princeton.edu/',
      note: 'Aritmetik ifade değerlendirme ve LIFO yığıt tasarımı.',
    },
    {
      label: 'Medium — Shunting Yard Visual Explanation',
      url: 'https://medium.com/',
      note: 'Demiryolu makas sahası (Shunting Yard) görsel analojisi.',
    },
  ],
  examQuestions: [
    {
      id: 't04-q1',
      year: '2018',
      examName: '2018 Genel Sınav (Final) — Soru 6',
      title: 'Yığıttaki Tek ve Çift Sayıları İki Ayrı Yığıta Ayırma',
      points: '10p',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_4.jpg'],
      questionText:
        'Bir yığıtta tam sayılar tutulmaktadır. Bu yığıtı kendisine parametre alan ve yığıttaki tek sayıları ayrı bir yığıta, çift sayıları ayrı bir yığıta atan metodu Java dilinde yazınız.',
      whatIsAsked:
        'Verilen ana yığıt boşalana kadar pop() ile eleman çekip x % 2 == 0 kontrolüne göre ciftler veya tekler yığıtına push() yapmak.',
      strategy:
        'Yığıtın tüm elemanlarını yalnızca bosMu(), pop() ve push() metotlarıyla işle. Negatif tek sayılar için x % 2 == 1 yerine x % 2 == 0 (çift) / else (tek) kullan ki -3 % 2 == -1 tuzağına düşme!',
      steps: [
        'while (!ana.bosMu()) döngüsünü aç.',
        'Tepeden int x = ana.pop(); çek.',
        'if (x % 2 == 0) ise ciftler.push(x);, değilse tekler.push(x); yap.',
      ],
      codeKey: 't04-exam-q1-tek-cift',
      codeTitle: 'tekCiftAyir2018.java — Negatif Sayılara Dayanıklı Yığıt Ayrımı',
      code: `public static void tekCiftAyir(IntYigit ana, IntYigit tekler, IntYigit ciftler) {
    while (!ana.bosMu()) {
        int x = ana.pop();
        if (x % 2 == 0) {
            ciftler.push(x);
        } else {
            tekler.push(x);
        }
    }
}`,
      consoleOutput: `ana=[1, 4, -3, 8, 5] -> tekler=[5, -3, 1], ciftler=[8, 4]`,
      finalResult: 'O(n) zamanda, java.util.* kullanmadan tek ve çift sayılar iki ayrı yığıta ayrılır.',
      pitfall:
        'if (x % 2 == 1) yazmak! Java’da -3 % 2 sonucu -1 döner, bu yüzden negatif tek sayılar yanlışlıkla çift yığıtına gider.',
    },
    {
      id: 't04-q2',
      year: '2019',
      examName: '2019–2020 Çıkmış Sorular — Soru 3 (a, b, c, d)',
      title: 'Bağlı Liste Yığıtta Polinom Tutma, Yazdırma, P(x) Hesaplama ve Toplama',
      points: 'Tam Soru (a–d)',
      questionType: 'Kod Yazma',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        'Bağlı liste ile tutulan bir yığıt veri yapısında ax^n + bx^(n-1) + ... + cx + d şeklinde polinomun katsayı ve derece bilgileri tutulacaktır. Polinom yığıta en yüksek dereceden başlanarak eklenmelidir:\na) Yığıt ve eleman yapısını tanımlayınız.\nb) Polinomu yığıta ekleme ve yığıttan çıkarıp ekrana yazdırma metotlarını yazınız.\nc) Verilen x değeri için polinom değerini hesaplayan metodu yazınız.\nd) İki polinom yığıtını alıp toplamını aynı düzende başka bir yığıta yazdıran metodu yazınız.',
      whatIsAsked:
        'En yüksek dereceden eklenen terimler LIFO gereği tepede EN KÜÇÜK dereceyi (sabit terimi) bırakır. İki polinom yığıtını toplarken tepedeki küçük dereceleri karşılaştırıp geçici yığıta, sonra tekrar tersleyerek sonuç yığıtına aktarmak gerekir.',
      strategy:
        'Yığıta x³, x², x¹, x⁰ sırasıyla itildiği için tepede x⁰ vardır. İki polinom yığıtını toplarken tepedeki derecelerden küçük olanı al (eşitse katsayıları topla), gecici yığıta it (böylece gecici tepesinde en büyük derece olur), sonra gecici’den sonuc’a aktararak tekrar küçük dereceyi tepeye getir!',
      steps: [
        'a) PolinomNode(int katsayi, int derece, PolinomNode ileri) ve top referanslı PolinomYigit sınıfı tanımlanır.',
        'b) push(katsayi, derece) yeni düğümü top önüne ekler; pop() tepedeki terimi döndürür. Yazdırma yığıtı boşaltarak her terimi katsayi + "x^" + derece biçiminde basar.',
        'c) hesapla(double x): top’tan aşağı gezerek (veya çekip) toplam += temp.katsayi * Math.pow(x, temp.derece) hesaplar.',
        'd) topla(P1, P2): Tepedeki dereceleri kıyasla; küçük dereceyi gecici’ye at, eşitse katsayıları toplayıp tek terim olarak gecici’ye at. Sonra gecici’yi sonuc’a boşalt.',
      ],
      codeKey: 't04-exam-q2-polinom-yigit',
      codeTitle: 'PolinomYigit2019.java — a) Yapı, b) Ekle/Yazdır, c) P(x), d) İki Polinom Toplamı',
      code: `public class PolinomYigit2019 {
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

    Terim top;

    public boolean bosMu() {
        return top == null;
    }

    // b) Yigita terim ekle (en yuksek dereceden baslanarak cagrilir)
    public void push(int katsayi, int derece) {
        if (katsayi == 0) {
            return;
        }
        Terim yeni = new Terim(katsayi, derece);
        yeni.ileri = top;
        top = yeni;
    }

    public Terim pop() {
        if (bosMu()) {
            return null;
        }
        Terim alinan = top;
        top = top.ileri;
        alinan.ileri = null;
        return alinan;
    }

    public void cikarVeYazdir() {
        while (!bosMu()) {
            Terim t = pop();
            System.out.print(t.katsayi + "x^" + t.derece + "  ");
        }
        System.out.println();
    }

    // c) Verilen x icin P(x) hesapla
    public double hesapla(double x) {
        double toplam = 0.0;
        Terim gez = top;
        while (gez != null) {
            toplam = toplam + gez.katsayi * Math.pow(x, gez.derece);
            gez = gez.ileri;
        }
        return toplam;
    }

    // d) Iki polinom yigitini toplayip ayni duzende yeni yigit dondur
    public static PolinomYigit2019 topla(PolinomYigit2019 p1, PolinomYigit2019 p2) {
        PolinomYigit2019 gecici = new PolinomYigit2019();

        // Tepede kucuk dereceler var; kucukten buyuge gecici'ye at
        while (!p1.bosMu() && !p2.bosMu()) {
            if (p1.top.derece < p2.top.derece) {
                Terim t = p1.pop();
                gecici.push(t.katsayi, t.derece);
            } else if (p2.top.derece < p1.top.derece) {
                Terim t = p2.pop();
                gecici.push(t.katsayi, t.derece);
            } else {
                Terim t1 = p1.pop();
                Terim t2 = p2.pop();
                gecici.push(t1.katsayi + t2.katsayi, t1.derece);
            }
        }
        while (!p1.bosMu()) {
            Terim t = p1.pop();
            gecici.push(t.katsayi, t.derece);
        }
        while (!p2.bosMu()) {
            Terim t = p2.pop();
            gecici.push(t.katsayi, t.derece);
        }

        // gecici tepesinde buyuk derece var; sonuc'a aktarinca kucuk derece tekrar tepeye gelir
        PolinomYigit2019 sonuc = new PolinomYigit2019();
        while (!gecici.bosMu()) {
            Terim t = gecici.pop();
            sonuc.push(t.katsayi, t.derece);
        }
        return sonuc;
    }
}`,
      consoleOutput: `(2x^2 + 3x + 1) + (x^2 + 4) = 3x^2 + 3x + 5`,
      finalResult: 'Tüm 4 şık bağlı liste tabanlı yığıtla O(n + m) sürede çalışır.',
      pitfall:
        'd şıkkında gecici yığıtından sonuc yığıtına geri aktarım yapmayı unutmak! Aktarılmazsa sonuç yığıtının sırası ters kalır.',
    },
    {
      id: 't04-q3',
      year: '2019',
      examName: '2019–2020 Çıkmış Sorular — Soru 8',
      title: 'Postfix Değerlendirme: 5 2 * 3 3 2 + * +',
      points: 'Klasik İzleme',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2018_sinavlar/2018_sinavlar_sayfa_3.jpg'],
      questionText:
        '5 2 * 3 3 2 + * + postfix ifadesinin sonucu kaçtır? Yığıt adımlarını göstererek hesaplayınız.',
      whatIsAsked:
        'İfadeyi soldan sağa okuyup sayıları yığıta itmek, operatör geldiğinde tepedeki 2 sayıyı çekip (sol op sag) sonucu tekrar yığıta itmek.',
      strategy:
        'Her operatörde İLK çekilen SAĞ operand (b), İKİNCİ çekilen SOL operand (a) olur: sonuc = a op b.',
      steps: [
        '5 ve 2 yığıta itilir: [5, 2].',
        '* gelir: 5 * 2 = 10 itilir → [10].',
        '3, 3, 2 sırayla itilir → [10, 3, 3, 2].',
        '+ gelir: 3 + 2 = 5 itilir → [10, 3, 5].',
        '* gelir: 3 * 5 = 15 itilir → [10, 15].',
        '+ gelir: 10 + 15 = 25 itilir → Sonuç 25.',
      ],
      traceTable: {
        headers: ['Adım', 'Okunan Token', 'İşlem', 'Yığıt (Alt → Üst)'],
        rows: [
          ['1–2', '5, 2', 'push(5), push(2)', '[5, 2]'],
          ['3', '*', '5 * 2 = 10 → push(10)', '[10]'],
          ['4–6', '3, 3, 2', 'push(3), push(3), push(2)', '[10, 3, 3, 2]'],
          ['7', '+', '3 + 2 = 5 → push(5)', '[10, 3, 5]'],
          ['8', '*', '3 * 5 = 15 → push(15)', '[10, 15]'],
          ['9', '+', '10 + 15 = 25 → push(25)', '[25]'],
        ],
      },
      sim: {
        engine: 'stack-expr',
        defaultMode: 'postfix-eval',
        defaultInput: '5 2 * 3 3 2 + * +',
        title: 'Canlı Simülasyon: 5 2 * 3 3 2 + * + Postfix Hesaplama',
      },
      finalResult: '(5 * 2) + (3 * (3 + 2)) = 10 + 15 = 25',
      pitfall:
        'Ardışık gelen 3, 3, 2 sayılarından sonra + operatörünü yanlışlıkla 10 + 3 yerine en üstteki iki sayıya (3 + 2) uygulamamak!',
    },
    {
      id: 't04-q4',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 5',
      title: 'Yığıtta Yukarıdan Aşağıya Azalmayan Sıra (Küçükleri Silme)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2021_vize/2021_vize_sayfa_2.jpg', '2025_vize/2025_vize_sayfa_2.jpg'],
      questionText:
        'Bir tamsayı yığıtını parametre olarak alan ve yığıtın elemanlarının yukarıdan aşağıya azalmayan bir sırada olmasını sağlayan bir yöntem yazınız. Yığıtın tepesindeki herhangi bir elemandan daha küçük olan alttaki elemanlar silinir.\nÖrnek: alt [4, 20, 15, 15, 8, 5, 7, 12, 3, 10, 5, 0] üst  ⇒  alt [20, 15, 15, 12, 10, 5, 0] üst. Ek bir yığıt kullanabilirsiniz.',
      whatIsAsked:
        'Tepeden aşağı inerken o ana kadar kabul edilen en son değerden (esik) küçük olanları silmek, >= esik olanları ek yığıtta saklayıp orijinal yığıta geri aktarmak.',
      strategy:
        'Tepedeki eleman (0) her zaman kalır ve ilk esik olur. Her yeni deger = s.pop() için deger >= esik ise gecici.push(deger) yap ve esik = deger güncelle; küçükse çöpe at! Sonra gecici’yi s’ye geri aktar.',
      steps: [
        'Yığıt boşsa doğrudan dön.',
        'esik = s.pop(); gecici.push(esik); (örnekte 0 alınır).',
        'while (!s.bosMu()): deger = s.pop(). Eğer deger >= esik ise gecici.push(deger); esik = deger;. (Örnekte sırasıyla 5, 10, 12, 15, 15, 20 tutulur; 3, 7, 5, 8, 4 elenir).',
        'while (!gecici.bosMu()) ile s.push(gecici.pop()); yaparak orijinal tepe-alt düzenini geri kur.',
      ],
      traceTable: {
        headers: ['Çekilen (Tepeden)', 'Eşik', 'deger >= esik?', 'gecici Yığıt (Alt → Üst)'],
        rows: [
          ['0', '0', 'İlk eleman (KABUL)', '[0]'],
          ['5, 10', '0 → 5 → 10', 'KABUL, KABUL', '[0, 5, 10]'],
          ['3', '10', '3 < 10 → SİL', '[0, 5, 10]'],
          ['12', '10 → 12', 'KABUL', '[0, 5, 10, 12]'],
          ['7, 5, 8', '12', 'Hepsi < 12 → SİL', '[0, 5, 10, 12]'],
          ['15, 15, 20', '12 → 15 → 15 → 20', 'KABUL, KABUL, KABUL', '[0, 5, 10, 12, 15, 15, 20]'],
          ['4', '20', '4 < 20 → SİL', 'Geri aktar → alt [20,15,15,12,10,5,0] üst'],
        ],
      },
      codeKey: 't04-exam-q4-monoton-yigit',
      codeTitle: 'azalmayanYap2025.java — Ek Yığıt ile O(n) Çözüm',
      code: `public static void azalmayanYap(IntYigit s, int kapasite) {
    if (s.bosMu()) {
        return;
    }
    IntYigit gecici = new IntYigit(kapasite);
    int esik = s.pop();
    gecici.push(esik);

    while (!s.bosMu()) {
        int deger = s.pop();
        if (deger >= esik) {
            gecici.push(deger);
            esik = deger;
        }
    }

    // Gecici yigittan geri aktar -> orijinal yon korunur
    while (!gecici.bosMu()) {
        s.push(gecici.pop());
    }
}`,
      consoleOutput: `Sonuc: alt [20, 15, 15, 12, 10, 5, 0] ust`,
      finalResult: 'Tepeden 0, 5, 10, 12, 15, 15, 20 tutulur; geri aktarıldığında alt [20, 15, 15, 12, 10, 5, 0] üst elde edilir.',
      pitfall:
        'Eşit değerleri (15, 15) silmek! Soru "azalmayan" (>=) dediği için eşit elemanlar mutlaka korunmalıdır.',
    },
    {
      id: 't04-q5',
      year: '2025',
      examName: '2021 & 2025 Vize — Soru 6a',
      title: '5 Kapasiteli Yığıt İşlem İzleme (push / pop / top İndisi)',
      points: '5p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2021_vize/2021_vize_sayfa_2.jpg', '2025_vize/2025_vize_sayfa_2.jpg'],
      questionText:
        'Bir Yigit sınıfınız olduğunu ve tüm metotlarının yazıldığını kabul ederek aşağıdaki işlemler sonucunda 5 kapasiteli yığıtın son halini çiziniz:\nYigit y = new Yigit(5);\ny.Push(10); y.Peek(); y.Push(-5); y.Push(-2); y.Peek(); y.Pop();\ny.Push(30); y.Peek(); y.Push(99); y.Peek(); y.Pop(); y.Pop();\ny.Push(50); y.Push(10); y.Push(14);',
      whatIsAsked:
        'Verilen 15 ardışık Push, Peek ve Pop çağrısını izleyerek 5 kapasiteli yığıtın son elemanlarını (alttan üste) ve top indisini bulmak.',
      strategy:
        'Başlangıçta top = -1 (boş). Push(x) tepeye ekler (top++), Pop() tepedeki elemanı çıkarır (top--), Peek() ise yığıtı değiştirmeden sadece tepedeki elemanı okur.',
      steps: [
        'Push(10), Peek() → Yığıt: [10], top = 0.',
        'Push(-5), Push(-2), Peek() → Yığıt: [10, -5, -2], top = 2.',
        'Pop() → Tepedeki -2 çıkarılır → Yığıt: [10, -5], top = 1.',
        'Push(30), Peek(), Push(99), Peek() → Yığıt: [10, -5, 30, 99], top = 3.',
        'Pop(), Pop() → Sırasıyla 99 ve 30 çıkarılır → Yığıt: [10, -5], top = 1.',
        'Push(50), Push(10), Push(14) → Sırasıyla [2], [3], [4] gözlerine eklenir → Yığıt: [10, -5, 50, 10, 14], top = 4 (tam dolu).',
      ],
      traceTable: {
        headers: ['İşlem Grubu', 'Yığıt Durumu (Alt → Üst)', 'top İndisi'],
        rows: [
          ['Push(10), Peek()', '[10]', '0'],
          ['Push(-5), Push(-2), Peek()', '[10, -5, -2]', '2'],
          ['Pop() (-2 çıkar)', '[10, -5]', '1'],
          ['Push(30), Peek(), Push(99), Peek()', '[10, -5, 30, 99]', '3'],
          ['Pop() (99), Pop() (30)', '[10, -5]', '1'],
          ['Push(50), Push(10), Push(14)', '[10, -5, 50, 10, 14]', '4 (Dolu)'],
        ],
      },
      sims: [
        {
          engine: 'stack-expr',
          defaultMode: 'array-stack',
          defaultInput: 'push 10, peek, push -5, push -2, peek, pop, push 30, peek, push 99, peek, pop, pop, push 50, push 10, push 14',
          title: 'Canlı Simülasyon — 2025 Vize Soru 6a (15 Adımlı Dizi Yığıt İzleme)',
        },
      ],
      finalResult:
        'Son Durum (Alt → Üst): [0:10, 1:-5, 2:50, 3:10, 4:14] ve top = 4 (kapasite 5 tam dolu).',
      pitfall:
        'Peek() çağrılarının yığıttan eleman sildiğini sanmak! Peek() yalnızca tepedeki değeri okur, top indisini değiştirmez.',
    },
    {
      id: 't04-q6',
      year: '2022',
      examName: '2022 Final — Soru 1a',
      title: 'Sembolik Postfix Değerlendirme: a a + b c - *',
      points: '2p',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2022_final/2022_final_sayfa_3.jpg'],
      questionText:
        'Aşağıda verilen postfix ifadenin değerini a = 10, b = 3 ve c = -2 için hesaplayınız:\na a + b c - * =',
      whatIsAsked:
        'Değişken değerlerini yerine koyarak (10 10 + 3 -2 - *) yığıt adımlarıyla sonucu hesaplamak.',
      strategy:
        'Önce harfleri sayılarla değiştir: 10 10 + 3 -2 - *. Çıkarma operatöründe b - c = 3 - (-2) = 5 işaretine ekstra dikkat et!',
      steps: [
        '10, 10 yığıta itilir → [10, 10].',
        '+ gelir: 10 + 10 = 20 itilir → [20].',
        '3, -2 yığıta itilir → [20, 3, -2].',
        '- gelir: sag = -2, sol = 3 → 3 - (-2) = 5 itilir → [20, 5].',
        '* gelir: 20 * 5 = 100 → Sonuç 100.',
      ],
      traceTable: {
        headers: ['Adım', 'Token', 'İşlem', 'Yığıt (Alt → Üst)'],
        rows: [
          ['1–2', '10, 10', 'push(10), push(10)', '[10, 10]'],
          ['3', '+', '10 + 10 = 20', '[20]'],
          ['4–5', '3, -2', 'push(3), push(-2)', '[20, 3, -2]'],
          ['6', '-', '3 - (-2) = 5', '[20, 5]'],
          ['7', '*', '20 * 5 = 100', '[100]'],
        ],
      },
      sim: {
        engine: 'stack-expr',
        defaultMode: 'postfix-eval',
        defaultInput: '10 10 + 3 -2 - *',
        title: 'Canlı Simülasyon: 10 10 + 3 -2 - * Postfix Hesaplama',
      },
      finalResult: '(10 + 10) * (3 - (-2)) = 20 * 5 = 100',
      pitfall:
        '3 - (-2) işlemini aceleyle 3 - 2 = 1 yapmak veya operand sırasını ters alıp (-2) - 3 = -5 bulmak!',
    },
    {
      id: 't04-q7',
      year: '2022',
      examName: '2022 Final — Soru 7',
      title: 'Bağlı Yığıtta Ek Veri Yapısız hepsini_sil(int sayi)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2022_final/2022_final_sayfa_2.jpg'],
      questionText:
        'Bir bağlı yığıt veri yapısında bulunan elemanlardan verilen parametrenin değerine eşit olan tüm elemanları silerek yığıtın yeni halini döndüren hepsini_sil(int sayi) metodunu yazınız. Örnek: {9, 1, 9, 2, 3, 9, 4, 9, 9} için hepsini_sil(9) → {1, 2, 3, 4}.\nNOT: Başka bir veri yapısı (yığıt, dizi, bağlı liste, kuyruk) tanımlamak yasaktır!',
      whatIsAsked:
        'Hiç ek veri yapısı açmadan, doğrudan bağlı yığıtın top düğümü ve ileri işaretçileri üzerinde O(1) ek bellekle tüm eşleşen düğümleri silmek.',
      strategy:
        'İki aşamalı silme uygula: (1) while (top != null && top.veri == sayi) ile tepedeki tüm eşleşenleri temizle; (2) curr = top ile devam et ve curr.ileri.veri == sayi ise curr.ileri = curr.ileri.ileri; yap ama curr’u İLERLETME!',
      steps: [
        'Tepedeki ardışık 9’ları while (top != null && top.veri == sayi) { top = top.ileri; } ile temizle.',
        'Eğer tüm yığıt 9’lardan oluşuyorsa top == null olur → doğrudan çık.',
        'curr = top; başlat ve while (curr.ileri != null) boyunca ilerle.',
        'curr.ileri.veri == sayi ise curr.ileri = curr.ileri.ileri; yap (ardışık 9 → 9 atlanmasın diye curr sabit kalır); değilse curr = curr.ileri;.',
      ],
      traceTable: {
        headers: ['Aşama', 'Kontrol', 'Yığıt Durumu (Tepe Solda)'],
        rows: [
          ['Başlangıç', 'top = 9', '9 → 1 → 9 → 2 → 3 → 9 → 4 → 9 → 9'],
          ['1. Tepe temizliği', 'while (top != null && top.veri == 9)', '1 → 9 → 2 → 3 → 9 → 4 → 9 → 9'],
          ['2. Ara silmeler', 'curr.ileri.veri == 9 ise atlat', '1 → 2 → 3 → 4 → 9 → 9'],
          ['3. Sondaki 9’lar', 'curr sabit kalarak iki 9’u da siler', '1 → 2 → 3 → 4 → null'],
        ],
      },
      codeKey: 't04-exam-q7-hepsini-sil-2022',
      codeTitle: 'hepsiniSil2022.java — Ek Veri Yapısız O(n) Zaman, O(1) Bellek',
      code: `public class BagliYigit2022 {
    static class Node {
        int veri;
        Node ileri;

        Node(int veri) {
            this.veri = veri;
            this.ileri = null;
        }
    }

    Node top;

    public void hepsini_sil(int sayi) {
        // 1) Tepedeki eslesen tum dugumleri temizle
        while (top != null && top.veri == sayi) {
            top = top.ileri;
        }
        if (top == null) {
            return;
        }

        // 2) Ara ve sondaki eslesenleri ardisik atlamadan temizle
        Node curr = top;
        while (curr.ileri != null) {
            if (curr.ileri.veri == sayi) {
                curr.ileri = curr.ileri.ileri;
            } else {
                curr = curr.ileri;
            }
        }
    }
}`,
      consoleOutput: `{9, 1, 9, 2, 3, 9, 4, 9, 9} -> hepsini_sil(9) -> {1, 2, 3, 4}`,
      finalResult: 'Zaman: O(n), Ek Bellek: O(1). Ek veri yapısı kullanmadan tüm eşleşenler temizlenir.',
      pitfall:
        'Silme yapınca curr = curr.ileri satırını çalıştırmak! Sondaki 9 → 9 ikilisinde ikinci 9 atlanır ve silinmez.',
    },
    {
      id: 't04-q8',
      year: '2023',
      examName: '2023 Final — Soru 7',
      title: 'Yığıt Kullanarak Pozitif Tam Sayıyı Ters Çevirme (ters_cevir)',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2023_final/2023_final_sayfa_1.jpg'],
      questionText:
        'Kendisine parametre olarak bir pozitif tam sayı alan ve Yığıt kullanarak sayıyı ters çevirip döndüren int ters_cevir(int sayi) metodunu yazınız (Örnek: 6899 → 9986).',
      whatIsAsked:
        'Sayının basamaklarını % 10 ile yığıta itmek, ardından yığıttan çekerek 1, 10, 100, 1000 basamak ağırlıklarıyla çarpıp ters çevrilmiş tam sayıyı döndürmek.',
      strategy:
        'DİKKAT! % 10 ile basamakları yığıta ittiğinde 6899 için yığıta sırasıyla 9, 9, 8, 6 girer (tepede 6 vardır!). Çekerken ters = ters * 10 + basamak yaparsan 6899 geri çıkar! Bunun yerine carpan = 1, 10, 100, 1000 ile çarp: 6*1 + 8*10 + 9*100 + 9*1000 = 9986!',
      steps: [
        'while (sayi > 0): basamak = sayi % 10; push(basamak); sayi = sayi / 10; (6899 → alt [9, 9, 8, 6] üst).',
        'int ters = 0; int carpan = 1; başlat.',
        'while (top >= 0): tepeden basamak = pop(), ters = ters + basamak * carpan; carpan = carpan * 10;.',
        'Sonuç 9986 döner.',
      ],
      traceTable: {
        headers: ['Pop Sırası', 'Çekilen Basamak', 'carpan', 'ters Toplamı'],
        rows: [
          ['1', '6', '1', '0 + 6·1 = 6'],
          ['2', '8', '10', '6 + 8·10 = 86'],
          ['3', '9', '100', '86 + 9·100 = 986'],
          ['4', '9', '1000', '986 + 9·1000 = 9986'],
        ],
      },
      codeKey: 't04-exam-q8-ters-cevir',
      codeTitle: 'tersCevir2023.java — İlkel int[] Yığıt ile Basamak Tersleme',
      code: `public static int ters_cevir(int sayi) {
    int[] yigit = new int[20];
    int top = -1;

    // Basamaklari sagdan sola yigita it (6899 -> alt [9, 9, 8, 6] ust)
    while (sayi > 0) {
        int basamak = sayi % 10;
        top = top + 1;
        yigit[top] = basamak;
        sayi = sayi / 10;
    }

    // Yigittan cekerken 1, 10, 100, 1000 ile carp -> 9986
    int ters = 0;
    int carpan = 1;
    while (top >= 0) {
        int basamak = yigit[top];
        top = top - 1;
        ters = ters + (basamak * carpan);
        carpan = carpan * 10;
    }
    return ters;
}`,
      consoleOutput: `ters_cevir(6899) = 9986`,
      finalResult: '6899 için 6·1 + 8·10 + 9·100 + 9·1000 = 9986 döner.',
      pitfall:
        'Pop sırasında ters = ters * 10 + basamak yazmak! Bu formül 6899’u tekrar 6899 yapar (çift tersleme!).',
    },
    {
      id: 't04-q9',
      year: '2024',
      examName: '2024 Vize (1. Kağıt) — Soru 3',
      title: 'İki Sıralı Yığıtı Üçüncü Yığıtta Sıralı Birleştirme (siralibirlestir)',
      points: '12p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_4.jpg', '2024_vize/2024_vize_sayfa_1.jpg'],
      questionText:
        'Elinizde en küçük elemanı en üstte olan 2 adet sıralı yığıt bulunmaktadır. Bu iki yığıtı üçüncü bir yığıtta (yine en küçük eleman en üstte olacak şekilde) sıralı birleştirip döndüren public Stack siralibirlestir(Stack A, Stack B) metodunu yalnızca yığıt metotlarını kullanarak yazınız.',
      whatIsAsked:
        'A ve B tepelerinden küçük olanı seçip gecici yığıta aktarmak (burada büyük eleman üste çıkar), sonra gecici’yi sonuc yığıtına boşaltarak en küçük elemanı tekrar tepeye almak.',
      strategy:
        'A ve B’den küçük olanı çektikçe gecici’ye atarsan gecici ters sıralı olur (en büyük tepede). İkinci bir while ile gecici’den sonuc’a aktardığında en küçük eleman tekrar en üste yerleşir!',
      steps: [
        'while (!A.bosMu() && !B.bosMu()): A.peek() <= B.peek() ise gecici.push(A.pop()), değilse gecici.push(B.pop()).',
        'Kalan elemanları (!A.bosMu() ve !B.bosMu()) gecici’ye boşalt.',
        'sonuc yığıtını aç ve while (!gecici.bosMu()) { sonuc.push(gecici.pop()); } ile sırayı düzelt.',
      ],
      codeKey: 't04-exam-q9-merge-stack',
      codeTitle: 'siraliBirlestirYigit2024.java — Sadece push/pop/peek ile O(n + m)',
      code: `public static IntYigit siralibirlestir(IntYigit A, IntYigit B, int toplamKap) {
    IntYigit gecici = new IntYigit(toplamKap);

    // Kucuk olani secip gecici yigita at (en buyuk gecicinin tepesinde olur)
    while (!A.bosMu() && !B.bosMu()) {
        if (A.peek() <= B.peek()) {
            gecici.push(A.pop());
        } else {
            gecici.push(B.pop());
        }
    }

    while (!A.bosMu()) {
        gecici.push(A.pop());
    }
    while (!B.bosMu()) {
        gecici.push(B.pop());
    }

    // Ters cevirerek sonuc yigitina aktar (en kucuk tekrar en uste gecer)
    IntYigit sonuc = new IntYigit(toplamKap);
    while (!gecici.bosMu()) {
        sonuc.push(gecici.pop());
    }
    return sonuc;
}`,
      consoleOutput: `A(ust=1,4) + B(ust=2,5) -> sonuc(ust=1,2,4,5)`,
      finalResult: 'Zaman: O(n + m). Çift aktarım sayesinde en küçük eleman tekrar tepededir.',
      pitfall:
        'İlk birleştirmeden sonra doğrudan gecici yığıtını döndürmek! O durumda en küçük eleman en altta kalır.',
    },
    {
      id: 't04-q10',
      year: '2024',
      examName: '2024 Vize (2. Kağıt) — Soru 2',
      title: 'Parantez Eşleştirme Kontrolü: (), {}, []',
      points: '15p',
      questionType: 'Kod Yazma',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        'Bir metin dosyasındaki parantezlerin ((), {}, []) doğru şekilde eşleştirilip eşleştirilmediğini kontrol eden Java programını yazınız ("({})" geçerli, "(}" geçersiz).',
      whatIsAsked:
        'Açma parantezlerini ((, {, [) yığıta itmek; kapama parantezi geldiğinde yığıt boşsa veya tepedeki açma paranteziyle eşleşmiyorsa false döndürmek; metin bitince yığıtın tamamen boş (top == -1) olduğunu doğrulamak.',
      strategy:
        '3 hata durumunu da yakala: (1) Kapama geldiğinde yığıt boşsa (")("), (2) Tip uyuşmazlığı ("(}"), (3) Metin bittiğinde yığıtta kapanmamış parantez kaldıysa ("(((").',
      steps: [
        'Metin uzunluğu kadar char[] yigit = new char[metin.length()]; ve int top = -1; tanımla.',
        'Her karakter c için açma paranteziyse ((, {, [) yığıta it (push).',
        'Kapama paranteziyse (), }, ]): yığıt boşsa return false;. Tepeden acik = pop() al; (acik, c) eşleşmiyorsa return false;.',
        'Döngü bittiğinde return top == -1;.',
      ],
      traceTable: {
        headers: ['Girdi', 'Adım Adım Yığıt', 'Sonuç'],
        rows: [
          ['"({})"', '[ → ( → ({ → ( → [] (boş)', 'Geçerli (true)'],
          ['"(}"', '( → } geldi, tepede ( ≠ {', 'Geçersiz (false)'],
          ['"((("', '( → (( → ((( (döngü bitti, top = 2 ≠ -1)', 'Geçersiz (false)'],
        ],
      },
      codeKey: 't04-exam-q10-parantez',
      codeTitle: 'ParantezKontrol2024.java — İlkel char[] Yığıt ile Dengeli Parantez',
      code: `public class ParantezKontrol2024 {
    public static boolean eslesirMi(char acik, char kapali) {
        if (acik == '(' && kapali == ')') {
            return true;
        }
        if (acik == '{' && kapali == '}') {
            return true;
        }
        if (acik == '[' && kapali == ']') {
            return true;
        }
        return false;
    }

    public static boolean dengeliMi(String metin) {
        char[] yigit = new char[metin.length()];
        int top = -1;

        for (int i = 0; i < metin.length(); i++) {
            char c = metin.charAt(i);
            if (c == '(' || c == '{' || c == '[') {
                top = top + 1;
                yigit[top] = c;
            } else if (c == ')' || c == '}' || c == ']') {
                if (top == -1) {
                    return false; // Fazla kapama parantezi
                }
                char acik = yigit[top];
                top = top - 1;
                if (!eslesirMi(acik, c)) {
                    return false; // Tip uyusmazligi
                }
            }
        }
        return top == -1; // Acik kalmis parantez yoksa true
    }
}`,
      consoleOutput: `dengeliMi("({})") = true | dengeliMi("(}") = false | dengeliMi("(((") = false`,
      finalResult: 'O(n) zaman, O(n) bellek ile tüm parantez tipleri eksiksiz kontrol edilir.',
      pitfall:
        'Döngü sonunda doğrudan return true; yazmak! return top == -1; yazılmazsa "(((" gibi kapanmamış parantezler hatalı şekilde true döner.',
    },
    {
      id: 't04-q11',
      year: '2024',
      examName: '2024 Vize (2. Kağıt) — Soru 4 (a, b)',
      title: '(8+3)*(6-2)/2 Postfix/Prefix Dönüşümü ve 10 5 2 * + 4 - Hesaplama',
      points: '10p (5p + 5p)',
      questionType: 'Çıktı / İzleme',
      imageKeys: ['2024_vize/2024_vize_sayfa_6.jpg'],
      questionText:
        'a) (5p) (8+3)*(6-2)/2 ifadesini Postfix ve Prefix olarak yazınız.\nb) (5p) 10 5 2 * + 4 - ifadesinin sonucunu yığıt kullanarak adım adım gösteriniz.',
      whatIsAsked:
        'a) Parantez ve * / soldan sağa önceliğine göre hem Postfix hem Prefix yazmak; b) Postfix ifadenin yığıt adımlarını tablo halinde gösterip sonucu bulmak.',
      strategy:
        'a) Parantezleri içten dışa çevir: (8+3) → 8 3 +, (6-2) → 6 2 -. * ve / aynı öncelikte ve soldan sağa birleştiği için önce * sonra / uygulanır.',
      steps: [
        '— a-1) Infix → Postfix: (8 + 3) * (6 - 2) / 2 —',
        '(8 + 3) alt ifadesi Postfix olarak 8 3 + olur.',
        '(6 - 2) alt ifadesi Postfix olarak 6 2 - olur.',
        '* ve / aynı öncelikte ve soldan sağa birleştiği için önce çarpım: 8 3 + 6 2 - *, ardından 2’ye bölüm: 8 3 + 6 2 - * 2 /.',
        '— a-2) Infix → Prefix: (8 + 3) * (6 - 2) / 2 —',
        '(8 + 3) → + 8 3 ve (6 - 2) → - 6 2 olur.',
        'Çarpım: * + 8 3 - 6 2, ardından 2’ye bölüm: / * + 8 3 - 6 2 2.',
        '— b) Postfix Değerlendirme: 10 5 2 * + 4 - —',
        '10, 5, 2 yığıta itilir: [10, 5, 2].',
        '* gelir: 5 * 2 = 10 → yığıt: [10, 10].',
        '+ gelir: 10 + 10 = 20 → yığıt: [20].',
        '4 itilir: [20, 4]. Ardından - gelir: 20 - 4 = 16 → Sonuç: 16.',
      ],
      traceTable: {
        headers: ['Adım (b şıkkı)', 'Token', 'İşlem', 'Yığıt (Alt → Üst)'],
        rows: [
          ['1–3', '10, 5, 2', 'push(10), push(5), push(2)', '[10, 5, 2]'],
          ['4', '*', '5 * 2 = 10 → push(10)', '[10, 10]'],
          ['5', '+', '10 + 10 = 20 → push(20)', '[20]'],
          ['6', '4', 'push(4)', '[20, 4]'],
          ['7', '-', '20 - 4 = 16 → push(16)', '[16]'],
        ],
      },
      sims: [
        {
          engine: 'stack-expr',
          defaultMode: 'infix-postfix',
          defaultInput: '(8+3)*(6-2)/2',
          title: 'a-1) Şıkkı Simülasyonu — Infix → Postfix: (8+3)*(6-2)/2',
        },
        {
          engine: 'stack-expr',
          defaultMode: 'infix-prefix',
          defaultInput: '(8+3)*(6-2)/2',
          title: 'a-2) Şıkkı Simülasyonu — Infix → Prefix: (8+3)*(6-2)/2',
        },
        {
          engine: 'stack-expr',
          defaultMode: 'postfix-eval',
          defaultInput: '10 5 2 * + 4 -',
          title: 'b) Şıkkı Simülasyonu — Postfix Değerlendirme: 10 5 2 * + 4 -',
        },
      ],
      finalResult: 'a) Postfix: 8 3 + 6 2 - * 2 /  |  Prefix: / * + 8 3 - 6 2 2\nb) Sonuç = 16',
      pitfall:
        'a şıkkında * ve / aynı önceliktedir ve soldan sağa birleşir; önce / yaparsan yanlış ağaç çıkar. b şıkkında 4 - 20 değil 20 - 4 yapılmalıdır.',
    },
    {
      id: 't04-q12',
      year: '2026',
      examName: '2026 Final (16.01.2026) — Soru 2a',
      title: 'Bağlı Liste Yığıtta top Güncellemeli hepsini_sil(int sayi)',
      points: '13p',
      questionType: 'Kod Yazma',
      imageKeys: ['2026_final/2026_final_sayfa_1.jpg'],
      questionText:
        'Tek yönlü bağlı liste ile tam sayıların tutulduğu bir yığıt (stack) yapısında hepsini_sil(int sayi) metodunu yazmanız isteniyor. Gerekirse yığıtın tepe (top) işaretçisi güncellenmelidir.\nÖrnek: Tepe solda 9, 1, 9, 2, 3, 9, 4, 9, 9 iken hepsini_sil(9) → 1, 2, 3, 4.',
      whatIsAsked:
        '2022 Final S7 ile aynı soru kalıbıdır: tek yönlü bağlı yığıtta hem top işaretçisini güncelleyerek hem de ara/son ardışık eşleşmeleri atlamadan tüm sayi düğümlerini silmek.',
      strategy:
        'top düğümü silinecek değere eşitse while (top != null && top.veri == sayi) ile top’ı aşağı kaydır; sonra curr ile kalan zinciri tararken silme anında curr’u sabit tut!',
      steps: [
        'Tepedeki 9 silinir ve top artık 1 düğümünü gösterir.',
        'Ortadaki 9’lar (1 → 9 → 2 ve 3 → 9 → 4) curr.ileri = curr.ileri.ileri; ile atlanır.',
        'Sondaki ardışık 9 → 9 ikilisinde ilk 9 silinince curr (4) ilerletilmediği için ikinci 9 da yakalanır ve 4.ileri = null olur.',
      ],
      sim: {
        engine: 'linked-list',
        defaultMode: 'singly-insert-delete',
        defaultInput: '9, 1, 9, 2, 3, 4',
        title: 'Bağlı Düğüm Silme İşaretçi Sezgisi (top → ... → null)',
      },
      codeKey: 't04-exam-q12-hepsini-sil-2026',
      codeTitle: 'hepsiniSil2026Final.java — top Güncellemeli Tam Çözüm',
      code: `public static BagliYigit2022.Node hepsiniSil2026(BagliYigit2022.Node top, int sayi) {
    // 1) Tepedeki tum eslesenleri silerek yeni top'u belirle
    while (top != null && top.veri == sayi) {
        top = top.ileri;
    }
    if (top == null) {
        return null;
    }

    // 2) Kalan zincirdeki tum eslesenleri temizle
    BagliYigit2022.Node curr = top;
    while (curr.ileri != null) {
        if (curr.ileri.veri == sayi) {
            curr.ileri = curr.ileri.ileri;
        } else {
            curr = curr.ileri;
        }
    }
    return top;
}`,
      consoleOutput: `Tepe 9 -> 1 -> 9 -> 2 -> 3 -> 9 -> 4 -> 9 -> 9  ==>  1 -> 2 -> 3 -> 4`,
      finalResult: 'Yeni top = 1, sonuç yığıt 1 → 2 → 3 → 4, zaman O(n), ek bellek O(1).',
      pitfall:
        'Baştaki top kontrolünü while yerine tek bir if ile yapmak (9 → 9 → 1 durumunda ikinci 9 tepede kalır!).',
    },
  ],
  predictedQuestions: [
    {
      id: 't04-p1',
      title: 'Tahmini 1: Sağdan Sola Birleşen Üs Operatörlü Infix → Postfix',
      difficulty: 'Sınav Klasik',
      questionText: 'A + B * C ^ D ^ E - F ifadesini Shunting-Yard adımlarıyla Postfix biçimine çeviriniz.',
      solutionSummary:
        'Üs (^) sağdan sola birleştiği için ikinci ^ geldiğinde ilki yığıttan çıkarılmaz! Doğru Postfix: A B C D E ^ ^ * + F -.',
      traceTable: {
        headers: ['Token', 'Yığıt (Alt → Üst)', 'Postfix Çıktısı'],
        rows: [
          ['A + B * C', '+ *', 'A B C'],
          ['^ D ^ E', '+ * ^ ^', 'A B C D E'],
          ['-', '-', 'A B C D E ^ ^ * +'],
          ['F (Son)', 'boş', 'A B C D E ^ ^ * + F -'],
        ],
      },
    },
    {
      id: 't04-p2',
      title: 'Tahmini 2: İki Yığıtla Kuyruk (enqueue / dequeue) Tasarımı',
      difficulty: 'Zor',
      questionText:
        'Yalnızca iki adet IntYigit (giris, cikis) kullanarak FIFO çalışan enqueue ve dequeue metotlarını yazınız.',
      solutionSummary:
        'enqueue daima giris.push(x) yapar (O(1)). dequeue sırasında cikis boşsa giris tamamen cikis yığıtına boşaltılır, ardından cikis.pop() döndürülür (amortize O(1)).',
      codeKey: 't04-pred-two-stack-queue',
      codeTitle: 'IkiYigitliKuyruk.java',
      code: `public class IkiYigitliKuyruk {
    private IntYigit giris;
    private IntYigit cikis;

    public IkiYigitliKuyruk(int cap) {
        giris = new IntYigit(cap);
        cikis = new IntYigit(cap);
    }

    public void enqueue(int x) {
        giris.push(x);
    }

    public int dequeue() {
        if (cikis.bosMu()) {
            while (!giris.bosMu()) {
                cikis.push(giris.pop());
            }
        }
        return cikis.pop();
    }
}`,
    },
    {
      id: 't04-p3',
      title: 'Tahmini 3: Prefix İfade Hesaplama',
      difficulty: 'Orta',
      questionText: '- + * 2 3 * 5 4 9 Prefix ifadesinin sonucunu yığıt kullanarak hesaplayınız.',
      solutionSummary:
        'Prefix ifadeler SAĞDAN SOLA okunur: 9, 4, 5 → 5*4=20, sonra 3, 2 → 2*3=6, sonra + → 6+20=26, en son - → 26-9=17.',
    },
    {
      id: 't04-p4',
      title: 'Tahmini 4: Yığıtta O(1) Minimum Eleman (MinStack)',
      difficulty: 'Zor',
      questionText:
        'push, pop ve getMin() işlemlerinin tamamını O(1) zamanda yapan dizi tabanlı yığıt tasarlayınız.',
      solutionSummary:
        'İkinci bir minDizi[] tutulur. Her push(x) işleminde minDizi boşsa veya x <= minDizi[minTop] ise x yedek yığıta da itilir; pop() çıkan değer minDizi[minTop] ile eşitse yedek yığıttan da çıkarılır.',
    },
  ],
};
