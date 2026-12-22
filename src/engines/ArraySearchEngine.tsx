import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'binary-search' | 'insert' | 'delete';

interface ArrayState {
  arr: (number | null)[];
  low?: number;
  mid?: number;
  high?: number;
  foundIndex?: number;
  activeIndex?: number;
  shiftedIndex?: number;
}

function parseNums(text: string, fallback: number[]): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length >= 2 ? nums.slice(0, 12) : fallback;
}

function computeArraySteps(mode: Mode, rawArr: number[], paramVal: number, paramIdx: number): SimStep<ArrayState>[] {
  const steps: SimStep<ArrayState>[] = [];

  if (mode === 'binary-search') {
    const arr = [...rawArr].sort((a, b) => a - b);
    let low = 0;
    let high = arr.length - 1;
    steps.push({
      title: 'Başlangıç (Sıralı Dizi)',
      explanation: `Binary Search yalnızca sıralı dizide çalışır. Aranan değer: ${paramVal}. Başlangıç sınırları low=0, high=${high}.`,
      state: { arr, low, high },
    });

    let found = -1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (arr[mid] === paramVal) {
        found = mid;
        steps.push({
          title: `Bulundu: arr[${mid}] == ${paramVal}`,
          explanation: `mid = (${low} + ${high}) / 2 = ${mid}. arr[${mid}] = ${arr[mid]} hedefe eşit! Arama O(log n) zamanda bitti.`,
          state: { arr, low, mid, high, foundIndex: mid },
        });
        break;
      } else if (arr[mid] < paramVal) {
        steps.push({
          title: `Sağ Yarıya Geç (arr[${mid}] < ${paramVal})`,
          explanation: `mid = ${mid}, değer ${arr[mid]} < ${paramVal}. Sol yarı elenir, yeni low = ${mid + 1}.`,
          state: { arr, low, mid, high },
        });
        low = mid + 1;
      } else {
        steps.push({
          title: `Sol Yarıya Geç (arr[${mid}] > ${paramVal})`,
          explanation: `mid = ${mid}, değer ${arr[mid]} > ${paramVal}. Sağ yarı elenir, yeni high = ${mid - 1}.`,
          state: { arr, low, mid, high },
        });
        high = mid - 1;
      }
    }

    if (found === -1) {
      steps.push({
        title: 'Bulunamadı (low > high)',
        explanation: `low=${low} > high=${high} olduğu için ${paramVal} dizide yok. Sonuç: -1.`,
        state: { arr, low, high },
      });
    }
    return steps;
  }

  if (mode === 'insert') {
    const idx = Math.max(0, Math.min(rawArr.length, paramIdx));
    const arr: (number | null)[] = [...rawArr, null];
    steps.push({
      title: `Araya Ekleme: İndis ${idx}, Değer ${paramVal}`,
      explanation: `Dizi kapasitesi sonuna 1 boş hücre eklenerek gösteriliyor. İndis ${idx} ve sağındaki elemanlar sağa kaydırılacak.`,
      state: { arr: [...arr], activeIndex: idx },
    });

    for (let i = rawArr.length - 1; i >= idx; i--) {
      arr[i + 1] = arr[i];
      arr[i] = null;
      steps.push({
        title: `Sağa Kaydır: arr[${i}] -> arr[${i + 1}]`,
        explanation: `${arr[i + 1]} değeri ${i} indisinden ${i + 1} indisine taşındı.`,
        state: { arr: [...arr], activeIndex: i, shiftedIndex: i + 1 },
      });
    }

    arr[idx] = paramVal;
    steps.push({
      title: `Yerleştirildi: arr[${idx}] = ${paramVal}`,
      explanation: `Açılan ${idx} indisine ${paramVal} yazıldı. En kötü durum karmaşıklığı O(n).`,
      state: { arr: [...arr], foundIndex: idx },
    });
    return steps;
  }

  // delete
  const idx = Math.max(0, Math.min(rawArr.length - 1, paramIdx));
  const arr: (number | null)[] = [...rawArr];
  const removed = arr[idx];
  steps.push({
    title: `Aradan Silme: İndis ${idx} (Değer: ${removed})`,
    explanation: `arr[${idx}] = ${removed} silinecek ve sağdaki elemanlar 1 birim sola kaydırılacak.`,
    state: { arr: [...arr], activeIndex: idx },
  });

  for (let i = idx; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
    arr[i + 1] = null;
    steps.push({
      title: `Sola Kaydır: arr[${i + 1}] -> arr[${i}]`,
      explanation: `${arr[i]} değeri ${i + 1} indisinden ${i} indisine çekildi.`,
      state: { arr: [...arr], activeIndex: i + 1, shiftedIndex: i },
    });
  }

  arr[arr.length - 1] = null;
  steps.push({
    title: 'Silme Tamamlandı',
    explanation: `Eleman sayısı 1 azaldı. Kaydırma maliyeti en kötü durumda O(n).`,
    state: { arr: [...arr] },
  });
  return steps;
}

export const ArraySearchEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'binary-search',
  defaultInput = '3, 9, 14, 21, 35, 42, 58, 77',
}) => {
  const [mode, setMode] = useState<Mode>((defaultMode as Mode) || 'binary-search');
  const [arrText, setArrText] = useState(defaultInput);
  const [paramVal, setParamVal] = useState(42);
  const [paramIdx, setParamIdx] = useState(2);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => {
    const nums = parseNums(arrText, [3, 9, 14, 21, 35, 42, 58, 77]);
    return computeArraySteps(mode, nums, paramVal, paramIdx);
  }, [mode, arrText, paramVal, paramIdx]);

  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[safeIdx];

  return (
    <SimShell
      title="Dizi İşlemleri ve Binary Search Motoru"
      subtitle="Canlı algoritma simülatörü — dizi elemanlarını ve hedefi değiştirerek adım adım izleyin"
      stepIndex={safeIdx}
      totalSteps={steps.length}
      stepTitle={current.title}
      explanation={current.explanation}
      onStepChange={setStepIdx}
      onReset={() => setStepIdx(0)}
      controls={
        <>
          <div className="flex rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs">
            {(
              [
                ['binary-search', 'Binary Search'],
                ['insert', 'Araya Ekle'],
                ['delete', 'Aradan Sil'],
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

          <input
            type="text"
            value={arrText}
            onChange={(e) => {
              setArrText(e.target.value);
              setStepIdx(0);
            }}
            className="w-48 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
            placeholder="Dizi: 3, 9, 14, 21..."
          />

          {mode !== 'delete' && (
            <label className="flex items-center gap-1 text-xs text-slate-300">
              <span>{mode === 'binary-search' ? 'Aranan:' : 'Değer:'}</span>
              <input
                type="number"
                value={paramVal}
                onChange={(e) => {
                  setParamVal(Number(e.target.value));
                  setStepIdx(0);
                }}
                className="w-16 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
              />
            </label>
          )}

          {mode !== 'binary-search' && (
            <label className="flex items-center gap-1 text-xs text-slate-300">
              <span>İndis:</span>
              <input
                type="number"
                min={0}
                max={12}
                value={paramIdx}
                onChange={(e) => {
                  setParamIdx(Number(e.target.value));
                  setStepIdx(0);
                }}
                className="w-14 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
              />
            </label>
          )}
        </>
      }
    >
      <div className="flex min-w-max items-end justify-center gap-2 py-4">
        {current.state.arr.map((val, idx) => {
          const isLow = current.state.low === idx;
          const isMid = current.state.mid === idx;
          const isHigh = current.state.high === idx;
          const isFound = current.state.foundIndex === idx;
          const isActive = current.state.activeIndex === idx;
          const isShifted = current.state.shiftedIndex === idx;
          const outOfRange =
            mode === 'binary-search' &&
            current.state.low !== undefined &&
            current.state.high !== undefined &&
            (idx < current.state.low || idx > current.state.high);

          let boxClass = 'border-slate-700 bg-slate-900 text-slate-100';
          if (isFound) boxClass = 'border-emerald-400 bg-emerald-500/20 text-emerald-200 ring-2 ring-emerald-400/40';
          else if (isMid || isShifted) boxClass = 'border-sky-400 bg-sky-500/20 text-sky-200';
          else if (isActive) boxClass = 'border-amber-400 bg-amber-500/20 text-amber-200';
          else if (outOfRange) boxClass = 'border-slate-800 bg-slate-950/60 text-slate-600';

          return (
            <div key={idx} className="flex flex-col items-center gap-1">
              <div className="h-5 flex items-center gap-0.5 text-[10px] font-bold">
                {isLow && <span className="rounded bg-indigo-500/30 px-1 text-indigo-300">L</span>}
                {isMid && <span className="rounded bg-sky-500/30 px-1 text-sky-300">M</span>}
                {isHigh && <span className="rounded bg-rose-500/30 px-1 text-rose-300">H</span>}
              </div>
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg border text-sm font-bold transition-all ${boxClass}`}
              >
                {val === null ? '—' : val}
              </div>
              <span className="text-[11px] font-mono text-slate-500">[{idx}]</span>
            </div>
          );
        })}
      </div>
    </SimShell>
  );
};
