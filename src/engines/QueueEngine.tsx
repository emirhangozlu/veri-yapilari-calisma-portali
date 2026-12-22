import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'linear' | 'priority';

interface QueueState {
  slots: (string | null)[];
  front: number;
  rear: number;
  count: number;
  cap: number;
  highlightIdx?: number;
  formulaNote?: string;
}

function parseOps(text: string): string[] {
  const ops = text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return ops.length > 0 ? ops : ['enq M1', 'enq M2', 'enq M3', 'deq', 'enq M4', 'deq', 'enq M5'];
}

function computeQueueSteps(mode: Mode, opsText: string, cap: number): SimStep<QueueState>[] {
  const ops = parseOps(opsText);
  const safeCap = Math.max(4, Math.min(10, cap));
  const slots: (string | null)[] = Array(safeCap).fill(null);
  const steps: SimStep<QueueState>[] = [];

  if (mode === 'linear') {
    let front = 0;
    let rear = 0;
    let count = 0;
    steps.push({
      title: `Başlangıç: ${safeCap} Kapasiteli FIFO Kuyruk (front=0, rear=0)`,
      explanation: 'FIFO (İlk Giren İlk Çıkar): Ekleme arkadan (rear), çıkarma önden (front) yapılır. Boş koşulu: front == rear.',
      state: { slots: [...slots], front, rear, count, cap: safeCap, formulaNote: `front=0, rear=0, kapasite=${safeCap}` },
    });

    for (const raw of ops) {
      const [cmd, arg] = raw.split(/\s+/);
      const low = (cmd || '').toLowerCase();
      if ((low === 'enq' || low === 'insert') && arg) {
        if (rear >= safeCap) {
          steps.push({
            title: `Kuyruk Dolu (Overflow)! enq(${arg}) başarısız`,
            explanation: `rear == ${safeCap} olduğu için yeni eleman eklenemedi. Dinamik boyut gerekirse Bağlı Liste Kuyruğu kullanılır.`,
            state: { slots: [...slots], front, rear, count, cap: safeCap, formulaNote: `DOLU: rear(${rear}) == N(${safeCap})` },
          });
        } else {
          slots[rear] = arg;
          const idx = rear;
          rear++;
          count++;
          steps.push({
            title: `enqueue(${arg}) → dizi[${idx}]`,
            explanation: `${arg} kuyruğun arkasına (indis ${idx}) eklendi. front=${front}, rear=${rear}.`,
            state: { slots: [...slots], front, rear, count, cap: safeCap, highlightIdx: idx, formulaNote: `dizi[${idx}] = ${arg}, rear = ${rear}` },
          });
        }
      } else if (low === 'deq' || low === 'delete') {
        if (front === rear) {
          steps.push({
            title: 'Kuyruk Boş (Underflow)!',
            explanation: 'Çıkarılacak eleman yok (front == rear).',
            state: { slots: [...slots], front, rear, count, cap: safeCap, formulaNote: `BOŞ: front(${front}) == rear(${rear})` },
          });
        } else {
          const val = slots[front];
          slots[front] = null;
          const idx = front;
          front++;
          count--;
          steps.push({
            title: `dequeue() → ${val} çıkarıldı`,
            explanation: `İlk giren ${val} (indis ${idx}) önden çıkarıldı. Yeni front=${front}, rear=${rear}.`,
            state: { slots: [...slots], front, rear, count, cap: safeCap, highlightIdx: idx, formulaNote: `Çıkan: ${val}, yeni front = ${front}` },
          });
        }
      }
    }
    return steps;
  }

  // priority queue (min-value = highest priority, e.g. 1=Kirmizi Acil, 2=Sari, 3=Yesil)
  const pq: { label: string; prio: number }[] = [];
  steps.push({
    title: 'Başlangıç: Öncelikli Kuyruk (Küçük Sayı = Yüksek Öncelik)',
    explanation: 'Hastane acil servisi gibi: 1 (Kırmızı/Kritik) en önce, 2 (Sarı) sonra, 3 (Yeşil) en son çıkar. Format: "enq Ali:3, enq Ece:1, deq".',
    state: { slots: Array(safeCap).fill(null), front: 0, rear: 0, count: 0, cap: safeCap, formulaNote: 'Öncelik: Küçük değer = İlk çıkar (Aynı öncelikte FIFO)' },
  });

  for (const raw of ops) {
    const [cmd, arg] = raw.split(/\s+/);
    const low = (cmd || '').toLowerCase();
    if ((low === 'enq' || low === 'insert') && arg) {
      let label = arg;
      let prio = Number(arg);
      if (arg.includes(':')) {
        const [nm, pr] = arg.split(':');
        label = `${nm}(P${pr})`;
        prio = Number(pr);
      }
      if (!Number.isNaN(prio) && pq.length < safeCap) {
        pq.push({ label, prio });
        pq.sort((a, b) => a.prio - b.prio);
        const s: (string | null)[] = Array(safeCap).fill(null);
        pq.forEach((v, i) => (s[i] = v.label));
        const placed = pq.findIndex((x) => x.label === label && x.prio === prio);
        steps.push({
          title: `enqueue(${label}) → Öncelik Sırasına Yerleşti`,
          explanation: `Öncelik=${prio} olduğu için güncel sıra: [${pq.map((x) => x.label).join(', ')}].`,
          state: { slots: s, front: 0, rear: pq.length, count: pq.length, cap: safeCap, highlightIdx: placed, formulaNote: `En yüksek öncelikli: ${pq[0].label}` },
        });
      }
    } else if ((low === 'deq' || low === 'delete') && pq.length > 0) {
      const removed = pq.shift()!;
      const s: (string | null)[] = Array(safeCap).fill(null);
      pq.forEach((v, i) => (s[i] = v.label));
      steps.push({
        title: `dequeue() → En Acil ${removed.label} Alındı`,
        explanation: `Geliş sırasına değil önceliğe (P${removed.prio}) göre ${removed.label} ilk çıkarıldı.`,
        state: { slots: s, front: 0, rear: pq.length, count: pq.length, cap: safeCap, formulaNote: `Çıkan: ${removed.label}` },
      });
    }
  }
  return steps;
}

export const QueueEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'linear',
  defaultInput = 'enq M1, enq M2, enq M3, deq, enq M4, deq, enq M5',
}) => {
  const initialMode: Mode = defaultMode === 'priority' ? 'priority' : 'linear';
  const [mode, setMode] = useState<Mode>(initialMode);
  const [opsText, setOpsText] = useState(defaultInput);
  const [cap, setCap] = useState(6);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => computeQueueSteps(mode, opsText, cap), [mode, opsText, cap]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const { slots, front, rear, cap: activeCap, highlightIdx, formulaNote } = cur.state;

  return (
    <SimShell
      title="Kuyruk (Queue) Motoru — FIFO Dizi Kuyruğu & Öncelikli Kuyruk"
      subtitle="ATM / Banka FIFO sırasını ve Acil Servis öncelik sırasını canlı izleyin"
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
                ['linear', 'FIFO Kuyruk'],
                ['priority', 'Öncelikli Kuyruk'],
              ] as [Mode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  if (m === 'priority' && !opsText.includes(':')) {
                    setOpsText('enq Ali:3, enq Ece:1, enq Can:2, deq, enq Ela:1, deq');
                    setCap(6);
                  } else if (m === 'linear' && opsText.includes(':')) {
                    setOpsText('enq M1, enq M2, enq M3, deq, enq M4, deq, enq M5');
                  }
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
              setMode('linear');
              setCap(6);
              setOpsText('enq M1, enq M2, enq M3, deq, enq M4, enq M5, deq');
              setStepIdx(0);
            }}
            className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/20 cursor-pointer"
          >
            ATM Sırası
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('priority');
              setCap(6);
              setOpsText('enq Ali:3, enq Ece:1, enq Can:2, deq, enq Ela:1, deq');
              setStepIdx(0);
            }}
            className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-300 hover:bg-amber-500/20 cursor-pointer"
          >
            Acil Servis Triyaj
          </button>

          <label className="flex items-center gap-1 text-xs text-slate-300">
            <span>N:</span>
            <input
              type="number"
              min={4}
              max={10}
              value={cap}
              onChange={(e) => {
                setCap(Number(e.target.value));
                setStepIdx(0);
              }}
              className="w-12 rounded-md border border-slate-700 bg-slate-900 px-1.5 py-1 text-xs text-slate-100"
            />
          </label>

          <input
            type="text"
            value={opsText}
            onChange={(e) => {
              setOpsText(e.target.value);
              setStepIdx(0);
            }}
            className="w-60 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
          />
        </>
      }
    >
      <div className="space-y-4">
        {formulaNote && (
          <div className="text-center font-mono text-xs text-sky-300 bg-slate-900/80 border border-slate-800 rounded-md px-3 py-1">
            {formulaNote}
          </div>
        )}

        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap justify-center gap-2">
            {slots.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div className="h-5 flex gap-1 text-[10px] font-bold">
                  {idx === front && <span className="rounded bg-emerald-500/20 px-1 text-emerald-300">FRONT</span>}
                  {idx === rear && <span className="rounded bg-amber-500/20 px-1 text-amber-300">REAR</span>}
                </div>
                <div
                  className={`flex h-12 min-w-[52px] px-2 items-center justify-center rounded-lg border text-xs font-bold ${
                    highlightIdx === idx
                      ? 'border-sky-400 bg-sky-500/25 text-sky-100'
                      : val
                      ? 'border-slate-600 bg-slate-800 text-slate-100'
                      : 'border-slate-800 bg-slate-950 text-slate-600'
                  }`}
                >
                  {val ?? '—'}
                </div>
                <span className="font-mono text-[11px] text-slate-500">[{idx}]</span>
              </div>
            ))}
          </div>
          <div className="text-xs text-slate-400 font-mono">
            front = {front} | rear = {rear} | aktif eleman = {cur.state.count} / {activeCap}
          </div>
        </div>
      </div>
    </SimShell>
  );
};
