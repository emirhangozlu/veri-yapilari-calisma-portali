# BMÜ-221 Veri Yapıları — Web Teknik Referans Özeti

Bu özet, portal içerisindeki teorik tanımlar, zaman/alan karmaşıklığı tabloları ve algoritma değişmezleri (invariants) için kullanılan güvenilir akademik ve açık kaynak teknik referansları derler. Portal tek dosya (`VeriYapilariPortali.html`) olarak tamamen çevrimdışı çalıştığı için dışa bağımlı font/CDN yüklenmez; kaynakça metin olarak konu sonlarında sunulur.

## Ana Referanslar

1. **Open Data Structures (Java Edition)** — `https://opendatastructures.org/ods-java/`
   - Dizi tabanlı listeler, bağlı listeler, yığıt, kuyruk, hash tabloları (chaining & linear probing), ikili ağaçlar, heap ve sıralama algoritmalarının matematiksel zaman/alan sınırları.
2. **Algorithms, 4th Edition (Princeton — Sedgewick & Wayne)** — `https://algs4.cs.princeton.edu/`
   - Shunting-Yard / Dijkstra iki-yığıtlı ifade değerlendirme, Shell/Merge/Quick/Heap Sort analizleri, BST/AVL dengeli ağaçlar, BFS/DFS, Prim, Kruskal (Union-Find) ve Dijkstra en kısa yol algoritmaları.
3. **OpenDSA (Virginia Tech Interactive Data Structures)** — `https://opendsa-server.cs.vt.edu/`
   - Adım adım görselleştirme pedagojisi, dairesel kuyruk `(rear + 1) % N == front` kapasite analizi, kapalı/açık adresleme (Linear/Quadratic/Double Hashing) ve B-Tree bölünme (split) kuralları.
4. **Programiz DSA** — `https://www.programiz.com/dsa`
   - Dizi tabanlı temel yığıt/kuyruk implementasyonları, Counting Sort & Radix Sort basamak kararlılığı (stability) ve ağaç gezinme şablonları.
5. **CP-Algorithms (MST & Graph Algorithms)** — `https://cp-algorithms.com/graph/mst_prim.html`
   - Yoğun ve seyrek graflarda Prim MST ($O(V^2)$ matris / $O(E \log V)$ heap), Kruskal MST ($O(E \log E)$) ve Dijkstra kenar gevşetme (relaxation) doğruluk kanıtları.
6. **VisuAlgo (NUS)** — `https://visualgo.net/`
   - Veri yapılarının canlı durum geçişleri, AVL `BF` güncellemeleri, Splay `Zig / Zig-Zig / Zig-Zag` adımları ve graf durum renk kodlamaları için pedagojik tasarım referansı.

## Konu Bazlı Çekirdek Teknik Notlar

- **Asimptotik Analiz & Arama:** Büyük-$O$ üst sınırda sabit çarpanlar ve düşük dereceli terimler atılır; `if (n < C)` eşiği $n \to \infty$ davranışını etkilemez. Binary Search yalnızca sıralı dizide $O(\log n)$ çalışır.
- **Bağlı Listeler:** Tek yönlüde `head`/`tail` güncellemesi, çift yönlüde 4 referans (`yeni.ileri`, `yeni.geri`, `prev.ileri`, `next.geri`), daireselde `do-while (curr != head)` döngü değişmezi.
- **Yığıt & İfadeler:** LIFO; operatör önceliği `^` (sağdan sola) > `* / %` (soldan sağa) > `+ -` (soldan sağa). Postfix hesaplamada ilk `pop()` sağ operand (`b`), ikinci `pop()` sol operand (`a`) olur (`a op b`).
- **Kuyruk:** FIFO; dairesel kuyrukta sayaç (`es`) kullanılmıyorsa `N-1` eleman kapasitesi vardır, `es` kullanılıyorsa `N` eleman tutulabilir.
- **Özyineleme & Hash:** Yük faktörü $\alpha = n / M$. Chaining ortalama $O(1 + \alpha)$; Linear Probing birincil kümelenme (primary clustering), Quadratic Probing ikincil kümelenme üretir; Double Hashing $h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod M$ ile her iki kümelenmeyi azaltır. Açık adreslemede silme için **Tombstone (Mezar Taşı)** gerekir.
- **Ağaçlar (BST / AVL / Splay / B-Tree):** BST Inorder her zaman artan sıralıdır; 2 çocuklu silmede Inorder Successor (sağ alt ağacın en küçüğü) veya Predecessor kullanılır. AVL'de $|BF| \le 1$, ilk dengesiz düğümde `LL/RR/LR/RL` uygulanır. Splay erişilen düğümü köke taşır; B-Tree tüm yaprakları aynı derinlikte tutar.
- **Heap & Sıralama & Graf:** 0-indisli dizide ebeveyn `(i-1)/2`, sol `2*i+1`, sağ `2*i+2`. Kararlı (stable) sıralamalar: Insertion, Bubble, Merge, Counting, Radix. Prim tek kenar ağırlığını, Dijkstra başlangıçtan kümülatif mesafeyi minimize eder.
