import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'singly-reverse' | 'singly-insert-delete' | 'doubly' | 'circular' | 'doubly-circular';

interface ListNodeVis {
  id: string;
  val: number;
}

interface ListState {
  nodes: ListNodeVis[];
  pointers: Record<string, number | null>;
  reversedEdgesUpTo?: number;
  highlightIdx?: number;
  circular?: boolean;
  doubly?: boolean;
}

function parseList(text: string): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length >= 2 ? nums.slice(0, 8) : [10, 20, 30, 40];
}

function computeListSteps(mode: Mode, initial: number[], targetVal: number): SimStep<ListState>[] {
  const steps: SimStep<ListState>[] = [];
  const makeNodes = (arr: number[]): ListNodeVis[] => arr.map((v, i) => ({ id: `${v}-${i}`, val: v }));

  if (mode === 'singly-reverse') {
    const nodes = makeNodes(initial);
    steps.push({
      title: 'Başlangıç: prev = null, curr = head',
      explanation: 'Tek yönlü bağlı listeyi ek bellek kullanmadan O(n) zamanda ters çevirmek için 3 işaretçi (prev, curr, next) kullanılır.',
      state: { nodes, pointers: { prev: null, curr: 0, next: null }, reversedEdgesUpTo: -1 },
    });

    for (let i = 0; i < nodes.length; i++) {
      const nextIdx = i + 1 < nodes.length ? i + 1 : null;
      steps.push({
        title: `Adım ${i + 1}: next kaydedilir, curr.ileri = prev yapılır`,
        explanation: `next = ${nextIdx !== null ? nodes[nextIdx].val : 'null'} saklandı. ${nodes[i].val} düğümünün ileri oku ${
          i > 0 ? nodes[i - 1].val : 'null'
        } yönüne çevrildi.`,
        state: {
          nodes,
          pointers: { prev: i > 0 ? i - 1 : null, curr: i, next: nextIdx },
          reversedEdgesUpTo: i,
          highlightIdx: i,
        },
      });
    }

    steps.push({
      title: 'Tamamlandı: head = prev',
      explanation: `curr == null oldu. Yeni baş (head) düğümü ${nodes[nodes.length - 1].val}. Tüm bağlantılar tersine döndü.`,
      state: {
        nodes: [...nodes].reverse(),
        pointers: { head: 0, tail: nodes.length - 1 },
        reversedEdgesUpTo: -1,
      },
    });
    return steps;
  }

  if (mode === 'singly-insert-delete') {
    const arr = [...initial];
    steps.push({
      title: 'Başlangıç Tek Yönlü Liste',
      explanation: `Liste: ${arr.join(' -> ')}. Önce ${targetVal} değerini başa ekleyip sonra listeden sileceğiz.`,
      state: { nodes: makeNodes(arr), pointers: { head: 0, tail: arr.length - 1 } },
    });

    const withNew = [targetVal, ...arr];
    steps.push({
      title: `Başa Ekleme (O(1)): ${targetVal}`,
      explanation: `yeni.ileri = head; head = yeni; bağlantıları güncellendi. Yeni baş: ${targetVal}.`,
      state: { nodes: makeNodes(withNew), pointers: { head: 0, tail: withNew.length - 1 }, highlightIdx: 0 },
    });

    const midIdx = Math.floor(withNew.length / 2);
    const removedVal = withNew[midIdx];
    steps.push({
      title: `Aradan Silme Hazırlığı: ${removedVal}`,
      explanation: `prev işaretçisi ${withNew[midIdx - 1]} düğümünde durur; silinecek düğüm ${removedVal}.`,
      state: {
        nodes: makeNodes(withNew),
        pointers: { prev: midIdx - 1, silinecek: midIdx },
        highlightIdx: midIdx,
      },
    });

    const afterDel = withNew.filter((_, idx) => idx !== midIdx);
    steps.push({
      title: `Bağlantı Atlatıldı: prev.ileri = prev.ileri.ileri`,
      explanation: `${removedVal} listeden çıkarıldı. Bellek referansı koparıldığı için GC tarafından temizlenir.`,
      state: { nodes: makeNodes(afterDel), pointers: { head: 0, tail: afterDel.length - 1 } },
    });
    return steps;
  }

  if (mode === 'doubly') {
    const arr = [...initial];
    const insertPos = Math.min(2, arr.length);
    steps.push({
      title: 'Çift Yönlü Bağlı Liste (prev <-> next)',
      explanation: `Her düğüm hem ileri (next) hem geri (prev) işaretçisi tutar. İndis ${insertPos} konumuna ${targetVal} ekleyeceğiz.`,
      state: { nodes: makeNodes(arr), pointers: { head: 0, tail: arr.length - 1 }, doubly: true },
    });

    const nextArr = [...arr.slice(0, insertPos), targetVal, ...arr.slice(insertPos)];
    steps.push({
      title: '4 Referans Kuralı ile Araya Ekleme',
      explanation: `1) yeni.ileri = curr  2) yeni.geri = curr.geri  3) curr.geri.ileri = yeni  4) curr.geri = yeni. Sınavda 4. bağlantı unutulursa geri yürüyüş bozulur!`,
      state: {
        nodes: makeNodes(nextArr),
        pointers: { prev: insertPos > 0 ? insertPos - 1 : null, yeni: insertPos, next: insertPos + 1 < nextArr.length ? insertPos + 1 : null },
        highlightIdx: insertPos,
        doubly: true,
      },
    });

    steps.push({
      title: 'Çift Yönlü Bütünlük Doğrulandı',
      explanation: `Baştan sona ve sondan başa tüm prev/next okları tutarlıdır.`,
      state: { nodes: makeNodes(nextArr), pointers: { head: 0, tail: nextArr.length - 1 }, doubly: true },
    });
    return steps;
  }

  if (mode === 'doubly-circular') {
    const arr = [...initial];
    steps.push({
      title: 'Çift Yönlü Dairesel Liste (tail.ileri == head & head.geri == tail)',
      explanation: `Hem son düğüm (${arr[arr.length - 1]}) ileri bağıyla başı (${arr[0]}), hem baş düğüm geri bağıyla sonu gösterir. Hiç null bağlantısı yoktur; tail erişimi head.geri ile O(1) olur!`,
      state: { nodes: makeNodes(arr), pointers: { head: 0, tail: arr.length - 1 }, circular: true, doubly: true },
    });

    const withTail = [...arr, targetVal];
    steps.push({
      title: `O(1) Sona Ekleme: ${targetVal} (tail = head.geri)`,
      explanation: `Baştan yürümeye gerek yok! tail = head.geri (${arr[arr.length - 1]}) alınır ve 4 bağlantı güncellenir: yeni.ileri = head, yeni.geri = tail, tail.ileri = yeni, head.geri = yeni.`,
      state: {
        nodes: makeNodes(withTail),
        pointers: { head: 0, yeni_tail: withTail.length - 1 },
        highlightIdx: withTail.length - 1,
        circular: true,
        doubly: true,
      },
    });

    steps.push({
      title: `Geri Yönde Dairesel Gezinme (head.geri -> ...)`,
      explanation: `Çift yönlü dairesel listede hem ileri (do-while temp = temp.ileri) hem geri (temp = temp.geri) tam tur atılabilir. Yeni son düğüm: ${targetVal}.`,
      state: {
        nodes: makeNodes(withTail),
        pointers: { head: 0, tail: withTail.length - 1 },
        highlightIdx: 0,
        circular: true,
        doubly: true,
      },
    });
    return steps;
  }

  // circular (Tek Yonlu Dairesel)
  const arr = [...initial];
  steps.push({
    title: 'Dairesel Bağlı Liste (tail.ileri == head)',
    explanation: `Son düğüm (${arr[arr.length - 1]}) null yerine baş düğümü (${arr[0]}) gösterir. Gezinme do-while (temp != head) ile yapılır.`,
    state: { nodes: makeNodes(arr), pointers: { head: 0, tail: arr.length - 1 }, circular: true },
  });

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      title: `do-while Gezinme: temp = ${arr[i]}`,
      explanation:
        i === arr.length - 1
          ? `temp.ileri == head (${arr[0]}) olduğu için döngü sonlanır — sonsuz döngü önlenir.`
          : `${arr[i]} işlendi, temp = temp.ileri (${arr[i + 1]}) adımına geçiliyor.`,
      state: {
        nodes: makeNodes(arr),
        pointers: { head: 0, temp: i, tail: arr.length - 1 },
        highlightIdx: i,
        circular: true,
      },
    });
  }
  return steps;
}

export const ListEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'singly-reverse',
  defaultInput = '10, 20, 30, 40',
}) => {
  const [mode, setMode] = useState<Mode>((defaultMode as Mode) || 'singly-reverse');
  const [listText, setListText] = useState(defaultInput);
  const [targetVal, setTargetVal] = useState(25);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => computeListSteps(mode, parseList(listText), targetVal), [mode, listText, targetVal]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const { nodes, pointers, highlightIdx, circular, doubly, reversedEdgesUpTo = -1 } = cur.state;

  const nodeW = 78;
  const gap = 46;
  const svgW = Math.max(420, nodes.length * (nodeW + gap) + 80);
  const svgH = circular ? (doubly ? 195 : 170) : 135;

  return (
    <SimShell
      title="Bağlı Liste Motoru (Tek / Çift / Dairesel)"
      subtitle="İşaretçi güncellemelerini ve ters çevirme / 4 referans kuralını canlı izleyin"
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
                ['singly-reverse', 'Ters Çevir'],
                ['singly-insert-delete', 'Tek Yönlü Ekle/Sil'],
                ['doubly', 'Çift Yönlü'],
                ['circular', 'Tek Dairesel'],
                ['doubly-circular', 'Çift Dairesel'],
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
            value={listText}
            onChange={(e) => {
              setListText(e.target.value);
              setStepIdx(0);
            }}
            className="w-40 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-100"
          />
          {(mode === 'singly-insert-delete' || mode === 'doubly' || mode === 'doubly-circular') && (
            <label className="flex items-center gap-1 text-xs text-slate-300">
              <span>Yeni:</span>
              <input
                type="number"
                value={targetVal}
                onChange={(e) => {
                  setTargetVal(Number(e.target.value));
                  setStepIdx(0);
                }}
                className="w-16 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
              />
            </label>
          )}
        </>
      }
    >
      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full max-w-3xl mx-auto h-auto">
        <defs>
          <marker id="list-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker id="list-arrow-rev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
        </defs>

        {nodes.map((node, i) => {
          const x = 40 + i * (nodeW + gap);
          const y = 55;
          const isHl = highlightIdx === i;
          const labels = Object.entries(pointers)
            .filter(([, idx]) => idx === i)
            .map(([k]) => k);

          return (
            <g key={node.id}>
              {labels.length > 0 && (
                <text x={x + nodeW / 2} y={y - 14} textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700">
                  {labels.join(' / ')}
                </text>
              )}
              <rect
                x={x}
                y={y}
                width={nodeW}
                height={42}
                rx={8}
                fill={isHl ? '#0c4a6e' : '#0f172a'}
                stroke={isHl ? '#38bdf8' : '#334155'}
                strokeWidth={isHl ? 2.5 : 1.5}
              />
              <text x={x + nodeW / 2} y={y + 26} textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">
                {node.val}
              </text>

              {i < nodes.length - 1 && (
                <>
                  {reversedEdgesUpTo >= i + 1 ? (
                    <line
                      x1={x + nodeW + gap - 2}
                      y1={y + 21}
                      x2={x + nodeW + 4}
                      y2={y + 21}
                      stroke="#f59e0b"
                      strokeWidth={2}
                      markerEnd="url(#list-arrow-rev)"
                    />
                  ) : (
                    <line
                      x1={x + nodeW + 2}
                      y1={doubly ? y + 14 : y + 21}
                      x2={x + nodeW + gap - 4}
                      y2={doubly ? y + 14 : y + 21}
                      stroke="#38bdf8"
                      strokeWidth={2}
                      markerEnd="url(#list-arrow)"
                    />
                  )}
                  {doubly && (
                    <line
                      x1={x + nodeW + gap - 2}
                      y1={y + 30}
                      x2={x + nodeW + 4}
                      y2={y + 30}
                      stroke="#f59e0b"
                      strokeWidth={1.8}
                      markerEnd="url(#list-arrow-rev)"
                    />
                  )}
                </>
              )}
            </g>
          );
        })}

        {circular && nodes.length > 1 && (
          <>
            <path
              d={`M ${40 + (nodes.length - 1) * (nodeW + gap) + nodeW / 2} 97 L ${
                40 + (nodes.length - 1) * (nodeW + gap) + nodeW / 2
              } 142 L ${40 + nodeW / 2} 142 L ${40 + nodeW / 2} 102`}
              fill="none"
              stroke="#10b981"
              strokeWidth={2}
              strokeDasharray="5 3"
              markerEnd="url(#list-arrow)"
            />
            {doubly && (
              <path
                d={`M ${40 + nodeW / 2 - 14} 97 L ${40 + nodeW / 2 - 14} 168 L ${
                  40 + (nodes.length - 1) * (nodeW + gap) + nodeW / 2 + 14
                } 168 L ${40 + (nodes.length - 1) * (nodeW + gap) + nodeW / 2 + 14} 102`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="4 3"
                markerEnd="url(#list-arrow-rev)"
              />
            )}
          </>
        )}
      </svg>
    </SimShell>
  );
};
