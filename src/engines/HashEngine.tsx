import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'linear' | 'quadratic' | 'double' | 'chaining';

interface HashState {
  mode: Mode;
  tableSize: number;
  rPrime: number;
  slots: (number | null)[];
  chains: number[][];
  probePath: number[];
  placedIdx?: number;
  activeKey?: number;
  formula?: string;
}

function defaultPrimeBelow(M: number): number {
  const primes = [17, 13, 11, 7, 5, 3];
  for (const p of primes) {
    if (p < M) return p;
  }
  return 3;
}

function parseKeys(text: string): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length > 0 ? nums.slice(0, 16) : [76, 93, 40, 47, 10, 3, 17, 66, 5];
}

function parsePreset(defaultInput: string): { size: number; rPrime?: number; keys: string } {
  const fullMatch = defaultInput.match(/^M=(\d+)(?:;R=(\d+))?\|(.*)$/);
  if (fullMatch) {
    const size = Math.max(5, Math.min(19, Number(fullMatch[1])));
    const rPrime = fullMatch[2] ? Math.max(2, Math.min(size - 1, Number(fullMatch[2]))) : undefined;
    return { size, rPrime, keys: fullMatch[3].trim() };
  }
  return { size: 10, keys: defaultInput };
}

const MODE_LABELS: Record<Mode, string> = {
  chaining: 'Separate Chaining (Ayrık Zincirleme)',
  linear: 'Linear Probing (Doğrusal Sınama)',
  quadratic: 'Quadratic Probing (Karesel Sınama)',
  double: 'Double Hashing (Çift Karma)',
};

function computeHashSteps(mode: Mode, keys: number[], size: number, customR?: number): SimStep<HashState>[] {
  const steps: SimStep<HashState>[] = [];
  const M = Math.max(5, Math.min(19, size));
  const R = customR && customR >= 2 && customR < M ? customR : defaultPrimeBelow(M);
  const slots: (number | null)[] = Array(M).fill(null);
  const chains: number[][] = Array.from({ length: M }, () => []);

  steps.push({
    title: `Başlangıç: M = ${M} Boş Tablo — ${MODE_LABELS[mode]}`,
    explanation: `Eklenecek anahtarlar: [${keys.join(', ')}]. Temel karma fonksiyonu: h(k) = k mod ${M}.${
      mode === 'linear'
        ? ` Çakışmada formül: (h(k) + i) mod ${M}.`
        : mode === 'quadratic'
        ? ` Çakışmada formül: (h(k) + i²) mod ${M}.`
        : mode === 'double'
        ? ` İkinci fonksiyon: h2(k) = ${R} - (k mod ${R}), formül: (h1(k) + i · h2(k)) mod ${M}.`
        : ' Çakışan anahtarlar aynı kovanın bağlı listesine eklenir.'
    }`,
    state: {
      mode,
      tableSize: M,
      rPrime: R,
      slots: [...slots],
      chains: chains.map((c) => [...c]),
      probePath: [],
    },
  });

  for (const key of keys) {
    const h1 = ((key % M) + M) % M;

    if (mode === 'chaining') {
      chains[h1].push(key);
      const isCol = chains[h1].length > 1;
      steps.push({
        title: `Ekle(${key}) → h(${key}) = ${key} mod ${M} = ${h1}`,
        explanation: isCol
          ? `[${h1}] kovasında zaten [${chains[h1].slice(0, -1).join(' → ')}] vardı. ${key} bu kovadaki bağlı listenin sonuna eklendi (zincir: ${chains[h1].join(' → ')}).`
          : `[${h1}] kovası boştu. ${key} doğrudan [${h1}] kovasının ilk düğümü oldu.`,
        state: {
          mode,
          tableSize: M,
          rPrime: R,
          slots: [...slots],
          chains: chains.map((c) => [...c]),
          probePath: [h1],
          placedIdx: h1,
          activeKey: key,
          formula: `h(${key}) = ${key} mod ${M} = ${h1}`,
        },
      });
      continue;
    }

    const h2 = R - (((key % R) + R) % R);
    const probePath: number[] = [];
    const stepDetails: string[] = [];
    let placed = -1;
    let formulaStr = '';

    for (let i = 0; i < M; i++) {
      let idx = h1;
      if (mode === 'linear') {
        idx = (h1 + i) % M;
        formulaStr = `i=${i}: (${h1} + ${i}) mod ${M} = ${idx}`;
      } else if (mode === 'quadratic') {
        idx = (h1 + i * i) % M;
        formulaStr = `i=${i}: (${h1} + ${i}²) mod ${M} = ${idx}`;
      } else {
        idx = (h1 + i * h2) % M;
        formulaStr = `i=${i}: (${h1} + ${i}·${h2}) mod ${M} = ${idx}`;
      }
      probePath.push(idx);
      if (slots[idx] === null) {
        stepDetails.push(`[${idx}] BOŞ`);
        slots[idx] = key;
        placed = idx;
        break;
      } else {
        stepDetails.push(`[${idx}] dolu (${slots[idx]})`);
      }
    }

    if (placed !== -1) {
      const collisions = probePath.length - 1;
      const baseInfo =
        mode === 'double'
          ? `h1(${key}) = ${key} mod ${M} = ${h1}, h2(${key}) = ${R} - (${key} mod ${R}) = ${h2}`
          : `h(${key}) = ${key} mod ${M} = ${h1}`;

      steps.push({
        title: `Ekle(${key}) → [${placed}] (${collisions} çakışma)`,
        explanation:
          collisions === 0
            ? `${baseInfo}. [${placed}] hücresi boş olduğu için doğrudan yerleşti.`
            : `${baseInfo}. Denemeler: ${stepDetails.join(' → ')}. ${collisions} çakışma sonrası [${placed}] hücresine yerleşti (${formulaStr}).`,
        state: {
          mode,
          tableSize: M,
          rPrime: R,
          slots: [...slots],
          chains: chains.map((c) => [...c]),
          probePath: [...probePath],
          placedIdx: placed,
          activeKey: key,
          formula: `${baseInfo} | ${formulaStr}`,
        },
      });
    } else {
      steps.push({
        title: `Ekle(${key}) BAŞARISIZ (Boş Hücre Bulunamadı)`,
        explanation: `Sınama yolu [${probePath.join(' → ')}] içinde boş yer bulunamadı. Yeniden boyutlandırma (Rehashing) gerekir.`,
        state: {
          mode,
          tableSize: M,
          rPrime: R,
          slots: [...slots],
          chains: chains.map((c) => [...c]),
          probePath: [...probePath],
          activeKey: key,
          formula: formulaStr,
        },
      });
    }
  }

  return steps;
}

export const HashEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'linear',
  defaultInput = 'M=10|76, 93, 40, 47, 10, 3, 17, 66, 5',
}) => {
  const initialMode: Mode =
    defaultMode === 'quadratic' || defaultMode === 'double' || defaultMode === 'chaining'
      ? defaultMode
      : 'linear';

  const parsedPreset = useMemo(() => parsePreset(defaultInput), [defaultInput]);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [keysText, setKeysText] = useState(parsedPreset.keys);
  const [tableSize, setTableSize] = useState(parsedPreset.size);
  const [customR, setCustomR] = useState<number>(
    parsedPreset.rPrime ?? defaultPrimeBelow(parsedPreset.size)
  );
  const [stepIdx, setStepIdx] = useState(0);

  const effectiveR = customR >= 2 && customR < tableSize ? customR : defaultPrimeBelow(tableSize);

  const steps = useMemo(
    () => computeHashSteps(mode, parseKeys(keysText), tableSize, effectiveR),
    [mode, keysText, tableSize, effectiveR]
  );
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const filledCount =
    mode === 'chaining'
      ? cur.state.chains.reduce((sum, c) => sum + c.length, 0)
      : cur.state.slots.filter((s) => s !== null).length;

  return (
    <SimShell
      title="Karma Tablo (Hash Table) Simülatörü"
      subtitle={`${MODE_LABELS[mode]} • M = ${cur.state.tableSize}${mode === 'double' ? ` • R = ${cur.state.rPrime}` : ''}`}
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
                ['chaining', 'Chaining'],
                ['linear', 'Linear'],
                ['quadratic', 'Quadratic'],
                ['double', 'Double'],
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
            value={keysText}
            onChange={(e) => {
              setKeysText(e.target.value);
              setStepIdx(0);
            }}
            title="Anahtarları virgülle ayırarak girin"
            className="w-52 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
          />

          <label className="flex items-center gap-1 text-xs text-slate-300">
            <span>M:</span>
            <input
              type="number"
              min={5}
              max={19}
              value={tableSize}
              onChange={(e) => {
                const nextM = Math.max(5, Math.min(19, Number(e.target.value) || 5));
                setTableSize(nextM);
                setCustomR(defaultPrimeBelow(nextM));
                setStepIdx(0);
              }}
              className="w-14 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
            />
          </label>

          {mode === 'double' && (
            <label className="flex items-center gap-1 text-xs text-slate-300">
              <span>R:</span>
              <input
                type="number"
                min={2}
                max={Math.max(2, tableSize - 1)}
                value={effectiveR}
                onChange={(e) => {
                  setCustomR(Number(e.target.value) || 3);
                  setStepIdx(0);
                }}
                className="w-14 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
              />
            </label>
          )}

          <button
            type="button"
            onClick={() => setStepIdx(steps.length - 1)}
            className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
          >
            Son Tablo
          </button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
          <span>
            Yük Faktörü α = {filledCount}/{cur.state.tableSize} = {(filledCount / cur.state.tableSize).toFixed(2)}
          </span>
          {cur.state.formula && <span className="text-sky-300">{cur.state.formula}</span>}
        </div>

        {mode === 'chaining' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {cur.state.chains.map((bucket, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${
                  cur.state.placedIdx === idx
                    ? 'border-emerald-400 bg-emerald-500/15'
                    : 'border-slate-800 bg-slate-900/70'
                }`}
              >
                <span className="w-8 font-mono text-xs text-slate-400">[{idx}]</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {bucket.length === 0 ? (
                    <span className="text-xs text-slate-600">boş</span>
                  ) : (
                    bucket.map((v, bi) => (
                      <React.Fragment key={bi}>
                        <span className="rounded bg-slate-800 border border-slate-700 px-2 py-0.5 text-xs font-bold text-slate-100">
                          {v}
                        </span>
                        {bi < bucket.length - 1 && <span className="text-sky-400 text-xs">→</span>}
                      </React.Fragment>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2 overflow-x-auto">
            <div className="flex min-w-max justify-center gap-2 py-2">
              {cur.state.slots.map((val, idx) => {
                const isPlaced = cur.state.placedIdx === idx;
                const isProbed = cur.state.probePath.includes(idx) && !isPlaced;
                return (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <div className="h-4 text-[10px] font-bold">
                      {isPlaced && <span className="text-emerald-400">YERLEŞTİ</span>}
                      {isProbed && <span className="text-amber-400">ÇAKIŞMA</span>}
                    </div>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg border text-sm font-bold transition ${
                        isPlaced
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 ring-2 ring-emerald-400/30'
                          : isProbed
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : val !== null
                          ? 'border-slate-600 bg-slate-800 text-slate-100'
                          : 'border-slate-800 bg-slate-950 text-slate-600'
                      }`}
                    >
                      {val !== null ? val : '—'}
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">[{idx}]</span>
                  </div>
                );
              })}
            </div>
            {cur.state.probePath.length > 1 && (
              <div className="text-center font-mono text-xs text-amber-300">
                Sınama Yolu: {cur.state.probePath.map((p) => `[${p}]`).join(' → ')}
              </div>
            )}
          </div>
        )}
      </div>
    </SimShell>
  );
};
