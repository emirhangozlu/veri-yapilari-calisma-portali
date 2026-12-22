import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Algo = 'insertion' | 'selection' | 'bubble' | 'shell' | 'merge' | 'quick' | 'counting' | 'radix';

interface SortState {
  arr: number[];
  compare: number[];
  swap: number[];
  sorted: number[];
  extraLabel?: string;
}

function parseNums(text: string): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n) && n >= 0 && n <= 999);
  return nums.length >= 2 ? nums.slice(0, 10) : [8, 2, 7, 1, 6, 9, 4];
}

function computeSortSteps(algo: Algo, initial: number[]): SimStep<SortState>[] {
  const arr = [...initial];
  const n = arr.length;
  const steps: SimStep<SortState>[] = [
    {
      title: `Başlangıç (${algo.toUpperCase()} Sort)`,
      explanation: `Başlangıç dizisi: [${arr.join(', ')}].`,
      state: { arr: [...arr], compare: [], swap: [], sorted: [] },
    },
  ];

  const push = (title: string, explanation: string, compare: number[], swap: number[], sorted: number[], extraLabel?: string) => {
    if (steps.length < 90) {
      steps.push({ title, explanation, state: { arr: [...arr], compare, swap, sorted: [...sorted], extraLabel } });
    }
  };

  if (algo === 'insertion') {
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      push(`Geçiş i=${i}: anahtar = ${key}`, `${key} değeri solundaki sıralı alt diziye yerleştirilecek.`, [i], [], Array.from({ length: i }, (_, k) => k));
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        push(`Kaydır: arr[${j}] (${arr[j]}) -> arr[${j + 1}]`, `${arr[j]} > ${key} olduğu için sağa kaydırıldı.`, [j, j + 1], [j + 1], []);
        j--;
      }
      arr[j + 1] = key;
      push(`Yerleştirildi: arr[${j + 1}] = ${key}`, `İlk ${i + 1} eleman sıralı oldu.`, [], [j + 1], Array.from({ length: i + 1 }, (_, k) => k));
    }
  } else if (algo === 'selection') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      push(`Pass ${i + 1}: En küçük arr[${minIdx}] = ${arr[minIdx]}`, `Kalan kısımda en küçük eleman indis ${minIdx} (${arr[minIdx]}) bulundu.`, [i, minIdx], [], sorted);
      if (minIdx !== i) {
        const tmp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = tmp;
        push(`Takas: [${i}] <-> [${minIdx}]`, `${arr[i]} değeri ${i} indisine sabitlendi.`, [], [i, minIdx], [...sorted, i]);
      }
      sorted.push(i);
    }
    sorted.push(n - 1);
  } else if (algo === 'bubble') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
          const tmp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = tmp;
          swapped = true;
          push(`Takas: arr[${j}] <-> arr[${j + 1}]`, `${arr[j + 1]} > ${arr[j]} olduğu için yer değiştirdi.`, [j, j + 1], [j, j + 1], sorted);
        }
      }
      sorted.push(n - 1 - i);
      if (!swapped) {
        push(`Erken Bitiş (Bayrak = false)`, `Bu geçişte hiç takas olmadı; dizi zaten sıralı!`, [], [], Array.from({ length: n }, (_, k) => k));
        break;
      }
    }
  } else if (algo === 'shell') {
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      push(`Gap = ${gap}`, `${gap} aralıklı alt diziler Insertion Sort ile sıralanıyor.`, [], [], [], `gap = ${gap}`);
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;
        while (j >= gap && arr[j - gap] > temp) {
          arr[j] = arr[j - gap];
          push(`Gap=${gap} Kaydır: [${j - gap}] -> [${j}]`, `${arr[j]} > ${temp} olduğundan ${gap} birim sağa taşındı.`, [j - gap, j], [j], [], `gap = ${gap}`);
          j -= gap;
        }
        arr[j] = temp;
      }
    }
  } else if (algo === 'merge') {
    const mergeSort = (l: number, r: number) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);
      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);
      let i = 0;
      let j = 0;
      let k = l;
      while (i < left.length && j < right.length) {
        arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
      }
      while (i < left.length) arr[k++] = left[i++];
      while (j < right.length) arr[k++] = right[j++];
      const idxs = Array.from({ length: r - l + 1 }, (_, x) => l + x);
      push(`Birleştir [${l}..${r}]`, `[${left.join(',')}] ve [${right.join(',')}] alt dizileri sıralı birleştirildi.`, [], idxs, []);
    };
    mergeSort(0, n - 1);
  } else if (algo === 'quick') {
    const qs = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const pivot = arr[hi];
      let i = lo - 1;
      push(`Partition [${lo}..${hi}], Pivot = ${pivot}`, `Son eleman (${pivot}) pivot seçildi; küçükler sola toplanacak.`, [hi], [], [], `pivot = ${pivot}`);
      for (let j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
          i++;
          if (i !== j) {
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
            push(`Takas [${i}] <-> [${j}]`, `${arr[i]} <= ${pivot} olduğu için sol tarafa alındı.`, [hi], [i, j], [], `pivot = ${pivot}`);
          }
        }
      }
      const pIdx = i + 1;
      const tmp = arr[pIdx];
      arr[pIdx] = arr[hi];
      arr[hi] = tmp;
      push(`Pivot Yerleşti: arr[${pIdx}] = ${pivot}`, `Pivot ${pivot} kesin konumuna (${pIdx}) yerleşti.`, [], [pIdx], [pIdx], `pivot = ${pivot}`);
      qs(lo, pIdx - 1);
      qs(pIdx + 1, hi);
    };
    qs(0, n - 1);
  } else if (algo === 'counting') {
    const maxVal = Math.max(...arr);
    const k = Math.min(maxVal, 40);
    if (maxVal > 40) {
      arr.sort((a, b) => a - b);
      push('Counting Sort (Büyük Değerler)', '0..40 arası değerlerde sayım dizisi (count[]) ayrıntılı gösterilir.', [], [], Array.from({ length: n }, (_, i) => i));
    } else {
      const count = Array(k + 1).fill(0);
      for (const v of arr) count[v]++;
      const nonZero = count
        .map((c, v) => (c > 0 ? `${v}:${c}` : ''))
        .filter(Boolean)
        .join(', ');
      push('1. Frekans Dizisi (count[]) Oluşturuldu', `Her değerin kaç kez geçtiği sayıldı: { ${nonZero} }.`, [], [], [], `count: ${nonZero}`);
      let idx = 0;
      for (let v = 0; v <= k; v++) {
        for (let c = 0; c < count[v]; c++) {
          arr[idx] = v;
          push(`Çıktıya Yaz: arr[${idx}] = ${v}`, `count[${v}] değerine göre ${v} sırayla yerleştirildi.`, [], [idx], Array.from({ length: idx + 1 }, (_, x) => x));
          idx++;
        }
      }
    }
  } else if (algo === 'radix') {
    const maxVal = Math.max(...arr);
    for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
      const buckets: number[][] = Array.from({ length: 10 }, () => []);
      for (const v of arr) {
        const d = Math.floor(v / exp) % 10;
        buckets[d].push(v);
      }
      let idx = 0;
      for (let b = 0; b < 10; b++) {
        for (const v of buckets[b]) arr[idx++] = v;
      }
      const bSummary = buckets
        .map((b, i) => (b.length ? `${i}:[${b.join(',')}]` : ''))
        .filter(Boolean)
        .join('  ');
      push(`Basamak (exp=${exp}) Kova Dağıtımı`, `Kararlı (stable) basamak sıralaması sonrası dizi: [${arr.join(', ')}].`, [], Array.from({ length: n }, (_, i) => i), [], bSummary);
    }
  }

  push('Sıralama Tamamlandı', `Sonuç dizisi: [${arr.join(', ')}].`, [], [], Array.from({ length: n }, (_, k) => k));
  return steps;
}

export const SortingEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'insertion',
  defaultInput = '8, 2, 7, 1, 6, 9, 4',
}) => {
  const [algo, setAlgo] = useState<Algo>((defaultMode as Algo) || 'insertion');
  const [inputText, setInputText] = useState(defaultInput);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => computeSortSteps(algo, parseNums(inputText)), [algo, inputText]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const maxVal = Math.max(1, ...cur.state.arr);

  return (
    <SimShell
      title="8 Sıralama Algoritması Motoru"
      subtitle="Insertion, Selection, Bubble, Shell, Merge, Quick, Counting ve Radix Sort"
      stepIndex={safeIdx}
      totalSteps={steps.length}
      stepTitle={cur.title}
      explanation={cur.explanation}
      onStepChange={setStepIdx}
      onReset={() => setStepIdx(0)}
      controls={
        <>
          <div className="flex flex-wrap rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs">
            {(
              [
                ['insertion', 'Insertion'],
                ['selection', 'Selection'],
                ['bubble', 'Bubble'],
                ['shell', 'Shell'],
                ['merge', 'Merge'],
                ['quick', 'Quick'],
                ['counting', 'Counting'],
                ['radix', 'Radix'],
              ] as [Algo, string][]
            ).map(([a, label]) => (
              <button
                key={a}
                type="button"
                onClick={() => {
                  setAlgo(a);
                  setStepIdx(0);
                }}
                className={`rounded-md px-2 py-1 transition cursor-pointer ${
                  algo === a ? 'bg-sky-600 text-white font-medium' : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setInputText('8, 2, 7, 1, 6, 9, 4');
              setStepIdx(0);
            }}
            className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/20 cursor-pointer"
          >
            2025 Final
          </button>
          <button
            type="button"
            onClick={() => {
              setInputText('38, 27, 43, 3, 9, 82, 10, 32, 12, 29');
              setStepIdx(0);
            }}
            className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-300 hover:bg-amber-500/20 cursor-pointer"
          >
            2026 Final
          </button>
          <button
            type="button"
            onClick={() => {
              setAlgo('radix');
              setInputText('170, 45, 75, 90, 802, 24, 2, 66');
              setStepIdx(0);
            }}
            className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
          >
            Radix Örnek
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setStepIdx(0);
            }}
            className="w-48 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
          />
        </>
      }
    >
      <div className="space-y-3">
        {cur.state.extraLabel && (
          <div className="text-center font-mono text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-md px-3 py-1">
            {cur.state.extraLabel}
          </div>
        )}
        <div className="flex min-w-max items-end justify-center gap-2.5 h-44 pt-4">
          {cur.state.arr.map((val, idx) => {
            const hPct = Math.max(16, Math.round((val / maxVal) * 100));
            const isSwap = cur.state.swap.includes(idx);
            const isCmp = cur.state.compare.includes(idx);
            const isSorted = cur.state.sorted.includes(idx);
            const barClass = isSwap
              ? 'bg-amber-400 border-amber-300'
              : isCmp
              ? 'bg-sky-400 border-sky-300'
              : isSorted
              ? 'bg-emerald-500/80 border-emerald-400'
              : 'bg-slate-700 border-slate-600';

            return (
              <div key={idx} className="flex flex-col items-center gap-1 w-10">
                <span className="text-xs font-bold text-slate-200">{val}</span>
                <div className="w-8 h-28 flex items-end">
                  <div
                    style={{ height: `${hPct}%` }}
                    className={`w-full rounded-t-md border transition-all ${barClass}`}
                  />
                </div>
                <span className="font-mono text-[10px] text-slate-500">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>
    </SimShell>
  );
};
