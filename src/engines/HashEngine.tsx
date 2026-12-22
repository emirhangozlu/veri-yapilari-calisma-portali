import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'linear' | 'quadratic' | 'double' | 'chaining' | 'callstack';

interface HashState {
  mode: Mode;
  tableSize: number;
  slots: (number | null)[];
  chains: number[][];
  probePath: number[];
  placedIdx?: number;
  activeKey?: number;
  formula?: string;
  callFrames?: { label: string; ret?: string }[];
}

function parseKeys(text: string): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length > 0 ? nums.slice(0, 12) : [76, 93, 40, 47, 10, 3, 17, 66, 5];
}

function computeHashSteps(mode: Mode, keys: number[], size: number, recN: number): SimStep<HashState>[] {
  const steps: SimStep<HashState>[] = [];

  if (mode === 'callstack') {
    const n = Math.max(1, Math.min(6, recN));
    const frames: { label: string; ret?: string }[] = [];
    steps.push({
      title: `Başlangıç: faktoriyel(${n}) Çağrısı`,
      explanation: `Özyinelemede her çağrı Call Stack (Çağrı Yığıtı) üzerine yeni bir çerçeve (stack frame) iter; taban koşula (n <= 1) ulaşıldığında ters sırada çözülür.`,
      state: { mode, tableSize: size, slots: [], chains: [], probePath: [], callFrames: [] },
    });

    for (let k = n; k >= 1; k--) {
      frames.push({ label: `faktoriyel(${k})` });
      steps.push({
        title: `Push: faktoriyel(${k})`,
        explanation:
          k === 1
            ? 'Taban koşul (n == 1) sağlandı! Yeni çağrı açılmaz, 1 döndürülür.'
            : `faktoriyel(${k}) çalışır, ${k} * faktoriyel(${k - 1}) için yeni çağrı yığıta eklenir.`,
        state: {
          mode,
          tableSize: size,
          slots: [],
          chains: [],
          probePath: [],
          callFrames: frames.map((f) => ({ ...f })),
        },
      });
    }

    let acc = 1;
    for (let k = 1; k <= n; k++) {
      acc *= k;
      const top = frames[frames.length - 1];
      top.ret = String(acc);
      steps.push({
        title: `Pop & Dönüş: faktoriyel(${k}) = ${acc}`,
        explanation: `Yığıtın tepesindeki faktoriyel(${k}) çerçevesi ${acc} sonucunu bir alt çerçeveye döndürüp yığıttan çıkar.`,
        state: {
          mode,
          tableSize: size,
          slots: [],
          chains: [],
          probePath: [],
          callFrames: frames.map((f) => ({ ...f })),
        },
      });
      frames.pop();
    }
    return steps;
  }

  const M = Math.max(5, Math.min(13, size));
  const R = M > 7 ? 7 : 5;
  const slots: (number | null)[] = Array(M).fill(null);
  const chains: number[][] = Array.from({ length: M }, () => []);

  steps.push({
    title: `Başlangıç: M = ${M} Hash Tablosu (${mode.toUpperCase()})`,
    explanation: `Anahtarlar: [${keys.join(', ')}]. Temel karma fonksiyonu h(k) = k mod ${M}.${
      mode === 'double' ? ` İkinci fonksiyon h2(k) = ${R} - (k mod ${R}).` : ''
    }`,
    state: { mode, tableSize: M, slots: [...slots], chains: chains.map((c) => [...c]), probePath: [] },
  });

  for (const key of keys) {
    const h1 = ((key % M) + M) % M;
    if (mode === 'chaining') {
      chains[h1].push(key);
      steps.push({
        title: `Ekle(${key}) -> h(${key}) = ${key} % ${M} = ${h1}`,
        explanation:
          chains[h1].length > 1
            ? `İndis ${h1} dolu olduğu için ${key} bu hücrenin bağlı listesine (zincire) eklendi. Çakışma zincir uzunluğu: ${chains[h1].length}.`
            : `İndis ${h1} boştu, ${key} yeni zincir başı olarak eklendi.`,
        state: {
          mode,
          tableSize: M,
          slots: [...slots],
          chains: chains.map((c) => [...c]),
          probePath: [h1],
          placedIdx: h1,
          activeKey: key,
          formula: `h(${key}) = ${key} % ${M} = ${h1}`,
        },
      });
      continue;
    }

    const h2 = R - (((key % R) + R) % R);
    const probePath: number[] = [];
    let placed = -1;
    let formulaStr = '';

    for (let i = 0; i < M; i++) {
      let idx = h1;
      if (mode === 'linear') {
        idx = (h1 + i) % M;
        formulaStr = `(${h1} + ${i}) % ${M} = ${idx}`;
      } else if (mode === 'quadratic') {
        idx = (h1 + i * i) % M;
        formulaStr = `(${h1} + ${i}²) % ${M} = ${idx}`;
      } else {
        idx = (h1 + i * h2) % M;
        formulaStr = `(${h1} + ${i}·${h2}) % ${M} = ${idx}`;
      }
      probePath.push(idx);
      if (slots[idx] === null) {
        slots[idx] = key;
        placed = idx;
        break;
      }
    }

    if (placed !== -1) {
      const collisions = probePath.length - 1;
      steps.push({
        title: `Ekle(${key}) -> İndis ${placed} (${collisions} çakışma)`,
        explanation:
          collisions === 0
            ? `h(${key}) = ${h1} boştu. Doğrudan [${placed}] hücresine yerleşti.`
            : `Sınama yolu: ${probePath.join(' → ')}. ${collisions} çakışma sonrası [${placed}] hücresine yerleşti. Formül: ${formulaStr}.`,
        state: {
          mode,
          tableSize: M,
          slots: [...slots],
          chains: chains.map((c) => [...c]),
          probePath: [...probePath],
          placedIdx: placed,
          activeKey: key,
          formula: formulaStr,
        },
      });
    } else {
      steps.push({
        title: `Ekle(${key}) BAŞARISIZ (Boş Hücre Bulunamadı)`,
        explanation: `Sınama yolu [${probePath.join(' → ')}] içinde boş yer bulunamadı. Yeniden boyutlandırma (Rehashing) gerekir.`,
        state: {
          mode,
          tableSize: M,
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
  defaultInput = '76, 93, 40, 47, 10, 3, 17, 66, 5',
}) => {
  const initialMode: Mode =
    defaultMode === 'quadratic' || defaultMode === 'double' || defaultMode === 'chaining' || defaultMode === 'callstack'
      ? defaultMode
      : 'linear';
  const parsedPreset = useMemo(() => {
    const mMatch = defaultInput.match(/^M=(\d+)\|(.*)$/);
    if (mMatch) {
      return { size: Math.max(5, Math.min(13, Number(mMatch[1]))), keys: mMatch[2].trim() };
    }
    return { size: 10, keys: defaultInput };
  }, [defaultInput]);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [keysText, setKeysText] = useState(parsedPreset.keys);
  const [tableSize, setTableSize] = useState(parsedPreset.size);
  const [recN, setRecN] = useState(4);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(
    () => computeHashSteps(mode, parseKeys(keysText), tableSize, recN),
    [mode, keysText, tableSize, recN]
  );
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const filledCount =
    mode === 'chaining'
      ? cur.state.chains.reduce((sum, c) => sum + c.length, 0)
      : cur.state.slots.filter((s) => s !== null).length;

  return (
    <SimShell
      title="Özyineleme (Call Stack) & Hash Tablosu Motoru"
      subtitle="Ayrık Zincirleme, Doğrusal, Karesel, Çift Karma ve Özyineleme Çağrı Yığıtı"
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
                ['linear', 'Linear Probing'],
                ['quadratic', 'Quadratic'],
                ['double', 'Double Hashing'],
                ['chaining', 'Chaining'],
                ['callstack', 'Call Stack'],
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

          {mode !== 'callstack' ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setKeysText('76, 93, 40, 47, 10, 3, 17, 66, 5');
                  setTableSize(10);
                  setStepIdx(0);
                }}
                className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/20 cursor-pointer"
              >
                2018 Final (M=10)
              </button>
              <button
                type="button"
                onClick={() => {
                  setKeysText('55, 56, 66, 67, 68, 78, 79, 80, 88');
                  setTableSize(11);
                  setStepIdx(0);
                }}
                className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-300 hover:bg-amber-500/20 cursor-pointer"
              >
                2024 Vize (M=11)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('double');
                  setKeysText('22, 33, 44, 11, 55');
                  setTableSize(11);
                  setStepIdx(0);
                }}
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
              >
                Double (M=11)
              </button>
              <input
                type="text"
                value={keysText}
                onChange={(e) => {
                  setKeysText(e.target.value);
                  setStepIdx(0);
                }}
                className="w-52 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
              />
              <label className="flex items-center gap-1 text-xs text-slate-300">
                <span>M:</span>
                <input
                  type="number"
                  min={5}
                  max={13}
                  value={tableSize}
                  onChange={(e) => {
                    setTableSize(Number(e.target.value));
                    setStepIdx(0);
                  }}
                  className="w-14 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
                />
              </label>
            </>
          ) : (
            <label className="flex items-center gap-1 text-xs text-slate-300">
              <span>n =</span>
              <input
                type="number"
                min={1}
                max={6}
                value={recN}
                onChange={(e) => {
                  setRecN(Number(e.target.value));
                  setStepIdx(0);
                }}
                className="w-14 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
              />
            </label>
          )}
        </>
      }
    >
      {mode === 'callstack' ? (
        <div className="flex flex-col-reverse items-center gap-2 min-h-[180px] justify-start py-2">
          {(cur.state.callFrames || []).length === 0 ? (
            <div className="text-xs text-slate-500 py-10">Çağrı yığıtı boş</div>
          ) : (
            (cur.state.callFrames || []).map((frame, i) => (
              <div
                key={i}
                className={`flex w-64 items-center justify-between rounded-lg border px-4 py-2 text-xs font-mono ${
                  i === (cur.state.callFrames?.length || 0) - 1
                    ? 'border-sky-400 bg-sky-500/20 text-sky-100 font-bold'
                    : 'border-slate-700 bg-slate-900 text-slate-200'
                }`}
              >
                <span>{frame.label}</span>
                {frame.ret && <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">dönüş: {frame.ret}</span>}
              </div>
            ))
          )}
        </div>
      ) : (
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
                      ? 'border-sky-400 bg-sky-500/15'
                      : 'border-slate-800 bg-slate-900/70'
                  }`}
                >
                  <span className="w-8 font-mono text-xs text-slate-400">[{idx}]</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {bucket.length === 0 ? (
                      <span className="text-xs text-slate-600">null</span>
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
            <div className="space-y-2">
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
                  Sıçrama Yolu: {cur.state.probePath.map((p) => `[${p}]`).join(' → ')}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </SimShell>
  );
};
