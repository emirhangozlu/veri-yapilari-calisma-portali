import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'max-heap' | 'min-heap' | 'heap-sort';

interface HeapState {
  arr: number[];
  heapSize: number;
  active: number[];
}

function parseNums(text: string): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length >= 2 ? nums.slice(0, 11) : [15, 40, 25, 10, 50, 30, 20];
}

function computeHeapSteps(mode: Mode, nums: number[]): SimStep<HeapState>[] {
  const steps: SimStep<HeapState>[] = [];
  const isMin = mode === 'min-heap';
  const cmp = (a: number, b: number) => (isMin ? a < b : a > b);

  if (mode === 'max-heap' || mode === 'min-heap') {
    const heap: number[] = [];
    steps.push({
      title: `Başlangıç: Boş ${isMin ? 'Min-Heap' : 'Max-Heap'}`,
      explanation: `0-indisli dizide ebeveyn=(i-1)/2, sol=2*i+1, sağ=2*i+2. Elemanlar sırayla eklenip yukarı çıkarılacak (siftUp).`,
      state: { arr: [], heapSize: 0, active: [] },
    });

    for (const v of nums) {
      heap.push(v);
      let i = heap.length - 1;
      steps.push({
        title: `Ekle(${v}) -> dizi[${i}]`,
        explanation: `${v} değeri dizinin sonuna (${i}) eklendi. Ebeveyn kontrolü yapılıyor.`,
        state: { arr: [...heap], heapSize: heap.length, active: [i] },
      });

      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (cmp(heap[i], heap[p])) {
          const tmp = heap[i];
          heap[i] = heap[p];
          heap[p] = tmp;
          steps.push({
            title: `siftUp Takas: [${i}] <-> [${p}]`,
            explanation: `${heap[p]} ile ebeveyni ${heap[i]} yer değiştirdi.`,
            state: { arr: [...heap], heapSize: heap.length, active: [i, p] },
          });
          i = p;
        } else {
          break;
        }
      }
    }
    return steps;
  }

  // Heap Sort (Max-Heap build + extract)
  const arr = [...nums];
  const n = arr.length;
  steps.push({
    title: 'Heap Sort Başlangıç Dizisi',
    explanation: '1. Aşama: Floyd Build-Max-Heap (n/2 - 1 indisten geriye heapify). 2. Aşama: Kökü sona at ve heap boyutunu 1 küçült.',
    state: { arr: [...arr], heapSize: n, active: [] },
  });

  const siftDown = (size: number, rootIdx: number, phase: string) => {
    let i = rootIdx;
    while (true) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < size && arr[l] > arr[largest]) largest = l;
      if (r < size && arr[r] > arr[largest]) largest = r;
      if (largest !== i) {
        const tmp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = tmp;
        steps.push({
          title: `${phase}: heapify Takas [${i}] <-> [${largest}]`,
          explanation: `${arr[i]} yukarı, ${arr[largest]} aşağı indi (heapSize=${size}).`,
          state: { arr: [...arr], heapSize: size, active: [i, largest] },
        });
        i = largest;
      } else {
        break;
      }
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(n, i, 'Build-Heap');
  }

  for (let end = n - 1; end > 0; end--) {
    const tmp = arr[0];
    arr[0] = arr[end];
    arr[end] = tmp;
    steps.push({
      title: `Kökü Sona Al: [${0}] <-> [${end}]`,
      explanation: `En büyük eleman ${arr[end]} sıralı bölgeye (indis ${end}) sabitlendi.`,
      state: { arr: [...arr], heapSize: end, active: [0, end] },
    });
    siftDown(end, 0, 'Sort-Heapify');
  }

  steps.push({
    title: 'Heap Sort Tamamlandı (O(n log n))',
    explanation: `Dizi yerinde (in-place) küçükten büyüğe sıralandı: [${arr.join(', ')}].`,
    state: { arr: [...arr], heapSize: 0, active: [] },
  });
  return steps;
}

export const HeapSortEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'max-heap',
  defaultInput = '15, 40, 25, 10, 50, 30, 20',
}) => {
  const initialMode: Mode =
    defaultMode === 'min-heap' || defaultMode === 'heap-sort' ? defaultMode : 'max-heap';
  const [mode, setMode] = useState<Mode>(initialMode);
  const [inputText, setInputText] = useState(defaultInput);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => computeHeapSteps(mode, parseNums(inputText)), [mode, inputText]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const { arr, heapSize, active } = cur.state;

  const coords = useMemo(() => {
    return arr.map((_, i) => {
      const level = Math.floor(Math.log2(i + 1));
      const posInLevel = i - (Math.pow(2, level) - 1);
      const nodesInLevel = Math.pow(2, level);
      const x = ((posInLevel + 0.5) / nodesInLevel) * 580 + 20;
      const y = 34 + level * 58;
      return { x, y };
    });
  }, [arr]);

  return (
    <SimShell
      title="Binary Heap & Heap Sort Motoru"
      subtitle="Üstte Tam İkili Ağaç, altta eşzamanlı 0-indisli dizi gösterimi"
      stepIndex={safeIdx}
      totalSteps={steps.length}
      stepTitle={cur.title}
      explanation={cur.explanation}
      onStepChange={setStepIdx}
      onReset={() => setStepIdx(0)}
      controls={
        <>
          <div className="flex rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs">
            {(
              [
                ['max-heap', 'Max-Heap'],
                ['min-heap', 'Min-Heap'],
                ['heap-sort', 'Heap Sort'],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setStepIdx(0);
                }}
                className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
                  mode === m ? 'bg-sky-600 text-white font-medium' : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMode('max-heap');
              setInputText('77, 22, 9, 68, 18, 34');
              setStepIdx(0);
            }}
            className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/20 cursor-pointer"
          >
            2018 Final Max
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('min-heap');
              setInputText('4, 9, 3, 7, 2, 5, 8, 6, 1, 12, 15');
              setStepIdx(0);
            }}
            className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
          >
            2023 Ek Min-Heap
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('heap-sort');
              setInputText('15, 23, 44, 55, 67, 48, 32, 95');
              setStepIdx(0);
            }}
            className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-300 hover:bg-amber-500/20 cursor-pointer"
          >
            Lab 10 Heap Sort
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setStepIdx(0);
            }}
            className="w-52 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
          />
        </>
      }
    >
      <div className="space-y-4">
        <svg viewBox="0 0 620 220" className="w-full max-w-2xl mx-auto h-auto">
          {arr.map((_, i) => {
            if (i === 0 || i >= heapSize) return null;
            const p = Math.floor((i - 1) / 2);
            return (
              <line
                key={`e-${i}`}
                x1={coords[p].x}
                y1={coords[p].y}
                x2={coords[i].x}
                y2={coords[i].y}
                stroke="#334155"
                strokeWidth={2}
              />
            );
          })}
          {arr.map((val, i) => {
            if (i >= heapSize) return null;
            const isAct = active.includes(i);
            return (
              <g key={`n-${i}`}>
                <circle
                  cx={coords[i].x}
                  cy={coords[i].y}
                  r={19}
                  fill={isAct ? '#0284c7' : '#0f172a'}
                  stroke={isAct ? '#38bdf8' : '#475569'}
                  strokeWidth={isAct ? 2.5 : 1.5}
                />
                <text x={coords[i].x} y={coords[i].y + 5} textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                  {val}
                </text>
                <text x={coords[i].x} y={coords[i].y + 31} textAnchor="middle" fill="#64748b" fontSize="9">
                  [{i}]
                </text>
              </g>
            );
          })}
        </svg>

        <div className="flex min-w-max justify-center gap-1.5">
          {arr.map((val, idx) => {
            const isSorted = idx >= heapSize;
            const isAct = active.includes(idx);
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-md border text-xs font-bold ${
                    isAct
                      ? 'border-sky-400 bg-sky-500/25 text-sky-100'
                      : isSorted
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-700 bg-slate-900 text-slate-200'
                  }`}
                >
                  {val}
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
