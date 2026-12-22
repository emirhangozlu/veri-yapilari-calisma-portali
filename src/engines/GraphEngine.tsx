import React, { useId, useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';
import { GEdge, GRAPH_PRESET_LIST, GRAPH_PRESETS, GraphPresetDef } from './graphPresets';

type Mode = 'bfs' | 'dfs' | 'prim' | 'kruskal' | 'dijkstra';

interface GraphState {
  visited: string[];
  activeNode?: string;
  selectedEdges: string[];
  structureLabel?: string;
  structureItems?: string[];
  tableRows?: { node: string; dist: string; prev: string; vis: string }[];
  totalWeight?: number;
}

function edgeKey(u: string, v: string, directed: boolean): string {
  if (directed) {
    return `${u}->${v}`;
  }
  return u < v ? `${u}-${v}` : `${v}-${u}`;
}

function compareIds(a: string, b: string): number {
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) {
    return na - nb;
  }
  return a.localeCompare(b);
}

function getNeighbors(edges: GEdge[], id: string, directed: boolean): { to: string; w: number }[] {
  const list: { to: string; w: number }[] = [];
  for (const e of edges) {
    if (e.u === id) {
      list.push({ to: e.v, w: e.w });
    } else if (!directed && e.v === id) {
      list.push({ to: e.u, w: e.w });
    }
  }
  return list.sort((a, b) => compareIds(a.to, b.to));
}

function computeGraphSteps(mode: Mode, start: string, def: GraphPresetDef): SimStep<GraphState>[] {
  const { nodes, edges, directed } = def;
  const steps: SimStep<GraphState>[] = [];

  if (mode === 'bfs') {
    const visited: string[] = [start];
    const queue: string[] = [start];
    const selEdges: string[] = [];
    steps.push({
      title: `BFS Başlangıç (Kaynak: ${start})`,
      explanation: `Kuyruğa (FIFO) ${start} eklendi ve ziyaret edildi işaretlendi. ${
        directed ? 'Yalnızca yönlü çıkış okları (u → v) izlenecek.' : 'Seviye seviye genişleyecek.'
      }`,
      state: {
        visited: [...visited],
        activeNode: start,
        selectedEdges: [],
        structureLabel: 'Queue (FIFO)',
        structureItems: [...queue],
      },
    });

    while (queue.length > 0) {
      const u = queue.shift()!;
      for (const nb of getNeighbors(edges, u, directed)) {
        if (!visited.includes(nb.to)) {
          visited.push(nb.to);
          queue.push(nb.to);
          selEdges.push(edgeKey(u, nb.to, directed));
          steps.push({
            title: `BFS: ${u} → ${nb.to} Keşfedildi`,
            explanation: `${u} kuyruktan çekildi; komşusu ${nb.to} ziyaret edilip kuyruğa eklendi.`,
            state: {
              visited: [...visited],
              activeNode: nb.to,
              selectedEdges: [...selEdges],
              structureLabel: 'Queue (FIFO)',
              structureItems: [...queue],
            },
          });
        }
      }
    }
    steps.push({
      title: 'BFS Tamamlandı',
      explanation: `Ziyaret sırası (${visited.length}/${nodes.length} düğüm): ${visited.join(' → ')}.`,
      state: {
        visited: [...visited],
        selectedEdges: [...selEdges],
        structureLabel: 'Queue (FIFO)',
        structureItems: [],
      },
    });
    return steps;
  }

  if (mode === 'dfs') {
    const visited: string[] = [];
    const stack: string[] = [start];
    const selEdges: string[] = [];
    const parent: Record<string, string> = {};
    steps.push({
      title: `DFS Başlangıç (Kaynak: ${start})`,
      explanation: `Yığıta (LIFO) ${start} itildi. ${
        directed ? 'Yalnızca yönlü çıkış okları izlenerek' : 'Alfabetik / küçük öncelikle'
      } derine inilecek.`,
      state: {
        visited: [],
        activeNode: start,
        selectedEdges: [],
        structureLabel: 'Stack (LIFO)',
        structureItems: [...stack],
      },
    });

    while (stack.length > 0) {
      const u = stack.pop()!;
      if (visited.includes(u)) continue;
      visited.push(u);
      if (parent[u]) {
        selEdges.push(edgeKey(parent[u], u, directed));
      }
      const nbs = getNeighbors(edges, u, directed).reverse();
      for (const nb of nbs) {
        if (!visited.includes(nb.to)) {
          stack.push(nb.to);
          parent[nb.to] = u;
        }
      }
      steps.push({
        title: `DFS Ziyaret: ${u}`,
        explanation: `${u} yığıttan çekilip ziyaret edildi; ziyaret edilmemiş komşuları yığıta itildi.`,
        state: {
          visited: [...visited],
          activeNode: u,
          selectedEdges: [...selEdges],
          structureLabel: 'Stack (LIFO)',
          structureItems: [...stack],
        },
      });
    }
    steps.push({
      title: 'DFS Tamamlandı',
      explanation: `Derinlemesine ziyaret sırası (${visited.length}/${nodes.length} düğüm): ${visited.join(' → ')}.`,
      state: {
        visited: [...visited],
        selectedEdges: [...selEdges],
        structureLabel: 'Stack (LIFO)',
        structureItems: [],
      },
    });
    return steps;
  }

  if (mode === 'prim') {
    if (directed) {
      return [
        {
          title: 'Prim MST Yalnızca Yönsüz Graflarda Uygulanır',
          explanation:
            'Bu sınav sorusu YÖNLÜ bir graftır. Minimum Kapsayan Ağaç (Prim / Kruskal) yönsüz ağırlıklı graflarda tanımlıdır; bu graf için BFS, DFS veya Dijkstra modunu seçebilirsiniz.',
          state: { visited: [], selectedEdges: [] },
        },
      ];
    }

    const inMst = new Set<string>([start]);
    const selected: string[] = [];
    let total = 0;
    steps.push({
      title: `Prim MST Başlangıç (Kök: ${start})`,
      explanation: `Ağaca ${start} düğümü dahil edildi. Her adımda MST'den dışarı çıkan EN KÜÇÜK tek kenar seçilir.`,
      state: { visited: [start], activeNode: start, selectedEdges: [], totalWeight: 0 },
    });

    while (inMst.size < nodes.length) {
      let best: GEdge | null = null;
      for (const e of edges) {
        const uIn = inMst.has(e.u);
        const vIn = inMst.has(e.v);
        if (uIn !== vIn) {
          if (!best || e.w < best.w) {
            best = e;
          }
        }
      }
      if (!best) break;
      const nextNode = inMst.has(best.u) ? best.v : best.u;
      inMst.add(nextNode);
      selected.push(edgeKey(best.u, best.v, false));
      total += best.w;
      steps.push({
        title: `Prim Kenar Ekle: (${best.u}-${best.v}, w=${best.w})`,
        explanation: `En küçük sınır kenarı (${best.u}-${best.v}, ağırlık ${best.w}) seçildi. Yeni düğüm: ${nextNode}. Toplam MST = ${total}.`,
        state: {
          visited: Array.from(inMst),
          activeNode: nextNode,
          selectedEdges: [...selected],
          totalWeight: total,
        },
      });
    }
    return steps;
  }

  if (mode === 'kruskal') {
    if (directed) {
      return [
        {
          title: 'Kruskal MST Yalnızca Yönsüz Graflarda Uygulanır',
          explanation:
            'Bu sınav sorusu YÖNLÜ bir graftır. Minimum Kapsayan Ağaç (Prim / Kruskal) yönsüz ağırlıklı graflarda tanımlıdır; bu graf için BFS, DFS veya Dijkstra modunu seçebilirsiniz.',
          state: { visited: [], selectedEdges: [] },
        },
      ];
    }

    const parent: Record<string, string> = {};
    nodes.forEach((n) => (parent[n.id] = n.id));
    const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const sorted = [...edges].sort((a, b) => a.w - b.w);
    const selected: string[] = [];
    const visited = new Set<string>();
    let total = 0;

    steps.push({
      title: 'Kruskal MST Başlangıç (Kenarlar Artan Sıralandı)',
      explanation: `Tüm kenarlar ağırlığa göre sıralandı. Union-Find (parent[]) ile döngü oluşturmayan V-1=${nodes.length - 1} kenar seçilecek.`,
      state: {
        visited: [],
        selectedEdges: [],
        structureLabel: 'parent[] (Union-Find)',
        structureItems: nodes.map((n) => `${n.id}:${parent[n.id]}`),
        totalWeight: 0,
      },
    });

    for (const e of sorted) {
      const ru = find(e.u);
      const rv = find(e.v);
      if (ru !== rv) {
        parent[ru] = rv;
        selected.push(edgeKey(e.u, e.v, false));
        visited.add(e.u);
        visited.add(e.v);
        total += e.w;
        steps.push({
          title: `KABUL: (${e.u}-${e.v}, w=${e.w}) [${selected.length}/${nodes.length - 1}]`,
          explanation: `find(${e.u})=${ru} != find(${e.v})=${rv} → Döngü yok! Union yapıldı. Toplam = ${total}.`,
          state: {
            visited: Array.from(visited),
            selectedEdges: [...selected],
            structureLabel: 'parent[] (Union-Find)',
            structureItems: nodes.map((n) => `${n.id}:${find(n.id)}`),
            totalWeight: total,
          },
        });
        if (selected.length === nodes.length - 1) break;
      } else {
        steps.push({
          title: `RED (Döngü!): (${e.u}-${e.v}, w=${e.w})`,
          explanation: `${e.u} ve ${e.v} zaten aynı kümede (${ru}). Bu kenar döngü (cycle) oluşturacağı için atlandı.`,
          state: {
            visited: Array.from(visited),
            selectedEdges: [...selected],
            structureLabel: 'parent[] (Union-Find)',
            structureItems: nodes.map((n) => `${n.id}:${find(n.id)}`),
            totalWeight: total,
          },
        });
      }
    }
    return steps;
  }

  // Dijkstra
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const visited = new Set<string>();
  nodes.forEach((n) => {
    dist[n.id] = n.id === start ? 0 : Infinity;
    prev[n.id] = null;
  });

  const makeTable = () =>
    nodes.map((n) => ({
      node: n.id,
      dist: dist[n.id] === Infinity ? '∞' : String(dist[n.id]),
      prev: prev[n.id] ?? '—',
      vis: visited.has(n.id) ? '✓' : '·',
    }));

  const getTreeEdges = () =>
    nodes
      .filter((n) => prev[n.id] !== null)
      .map((n) => edgeKey(prev[n.id]!, n.id, directed));

  steps.push({
    title: `Dijkstra Başlangıç (Kaynak: ${start})`,
    explanation: `dist[${start}] = 0, diğerleri ∞. Baştan kümülatif mesafe (dist[u] + w) minimize edilerek en kısa yollar bulunacak.`,
    state: { visited: [], activeNode: start, selectedEdges: [], tableRows: makeTable() },
  });

  while (visited.size < nodes.length) {
    let u: string | null = null;
    for (const n of nodes) {
      if (!visited.has(n.id) && (u === null || dist[n.id] < dist[u])) {
        u = n.id;
      }
    }
    if (!u || dist[u] === Infinity) break;
    visited.add(u);
    const relaxed: string[] = [];
    for (const nb of getNeighbors(edges, u, directed)) {
      if (!visited.has(nb.to) && dist[u] + nb.w < dist[nb.to]) {
        dist[nb.to] = dist[u] + nb.w;
        prev[nb.to] = u;
        relaxed.push(`${nb.to}=${dist[nb.to]}`);
      }
    }
    steps.push({
      title: `Kesinleşti: ${u} (dist=${dist[u]})`,
      explanation:
        relaxed.length > 0
          ? `${u} seçildi; gevşetilen (relaxed) komşular: ${relaxed.join(', ')}.`
          : `${u} seçildi; daha kısa yeni yol bulunmadı.`,
      state: {
        visited: Array.from(visited),
        activeNode: u,
        selectedEdges: getTreeEdges(),
        tableRows: makeTable(),
      },
    });
  }

  return steps;
}

export const GraphEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'dijkstra',
  defaultInput = 'exam-2025',
}) => {
  const uid = useId().replace(/:/g, '');
  const initialMode: Mode =
    defaultMode === 'bfs' || defaultMode === 'dfs' || defaultMode === 'prim' || defaultMode === 'kruskal'
      ? defaultMode
      : 'dijkstra';

  const initialPresetId = GRAPH_PRESETS[defaultInput] ? defaultInput : 'exam-2025';
  const [presetId, setPresetId] = useState<string>(initialPresetId);
  const activeDef = GRAPH_PRESETS[presetId] || GRAPH_PRESETS['exam-2025'];

  const [mode, setMode] = useState<Mode>(initialMode);
  const [showMatrix, setShowMatrix] = useState(
    initialPresetId === 'exam-2018-final-s2' || initialPresetId === 'exam-2022-s4'
  );
  const [startNode, setStartNode] = useState<string>(activeDef.defaultStart);
  const [stepIdx, setStepIdx] = useState(0);

  const safeStart = activeDef.nodes.some((n) => n.id === startNode) ? startNode : activeDef.defaultStart;

  const steps = useMemo(
    () => computeGraphSteps(mode, safeStart, activeDef),
    [mode, safeStart, activeDef]
  );
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const nodeMap = useMemo(
    () => Object.fromEntries(activeDef.nodes.map((n) => [n.id, n])),
    [activeDef]
  );

  const matrix = useMemo(() => {
    const ids = activeDef.nodes.map((n) => n.id);
    const mat = ids.map(() => ids.map(() => 0));
    for (const e of activeDef.edges) {
      const ui = ids.indexOf(e.u);
      const vi = ids.indexOf(e.v);
      if (ui >= 0 && vi >= 0) {
        mat[ui][vi] = activeDef.weighted ? e.w : 1;
        if (!activeDef.directed) {
          mat[vi][ui] = activeDef.weighted ? e.w : 1;
        }
      }
    }
    return mat;
  }, [activeDef]);

  const handlePresetChange = (nextId: string) => {
    const nextDef = GRAPH_PRESETS[nextId];
    if (!nextDef) return;
    setPresetId(nextId);
    setStartNode(nextDef.defaultStart);
    if (nextDef.directed && (mode === 'prim' || mode === 'kruskal')) {
      setMode('bfs');
    }
    setStepIdx(0);
  };

  return (
    <SimShell
      title={`Çizge Motoru — ${activeDef.label}`}
      subtitle={activeDef.subtitle}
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
                ['bfs', 'BFS'],
                ['dfs', 'DFS'],
                ['prim', 'Prim MST'],
                ['kruskal', 'Kruskal MST'],
                ['dijkstra', 'Dijkstra'],
              ] as [Mode, string][]
            ).map(([m, label]) => {
              const disabled = activeDef.directed && (m === 'prim' || m === 'kruskal');
              return (
                <button
                  key={m}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setMode(m);
                    setStepIdx(0);
                  }}
                  title={disabled ? 'MST yalnızca yönsüz graflarda uygulanır' : label}
                  className={`rounded-md px-2.5 py-1 transition ${
                    disabled
                      ? 'text-slate-600 cursor-not-allowed'
                      : mode === m
                        ? 'bg-sky-600 text-white font-medium cursor-pointer'
                        : 'text-slate-300 hover:text-white cursor-pointer'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <select
            value={presetId}
            onChange={(e) => handlePresetChange(e.target.value)}
            aria-label="Sınav Grafı Seçici"
            className="rounded-md border border-sky-500/40 bg-slate-900 px-2 py-1 text-[11px] text-sky-200 max-w-[210px]"
          >
            {GRAPH_PRESET_LIST.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowMatrix((s) => !s)}
            className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            {showMatrix ? 'Matrisi Gizle' : 'Komşuluk Matrisi'}
          </button>

          {mode !== 'kruskal' && (
            <label className="flex items-center gap-1 text-xs text-slate-300">
              <span>Başlangıç:</span>
              <select
                value={safeStart}
                onChange={(e) => {
                  setStartNode(e.target.value);
                  setStepIdx(0);
                }}
                className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
              >
                {activeDef.nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}
                  </option>
                ))}
              </select>
            </label>
          )}
          {cur.state.totalWeight !== undefined && (
            <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-1 text-xs font-mono text-emerald-300">
              Toplam MST: {cur.state.totalWeight}
            </span>
          )}
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-400">
          <span className="rounded bg-slate-900 border border-slate-800 px-2 py-0.5">
            {activeDef.directed ? 'Yönlü Graf (Directed)' : 'Yönsüz Graf (Undirected)'}
          </span>
          <span className="rounded bg-slate-900 border border-slate-800 px-2 py-0.5">
            {activeDef.weighted ? 'Ağırlıklı' : 'Ağırlıksız'}
          </span>
          <span className="rounded bg-slate-900 border border-slate-800 px-2 py-0.5 font-mono">
            |V| = {activeDef.nodes.length}, |E| = {activeDef.edges.length}
          </span>
        </div>

        <svg viewBox={activeDef.viewBox} className="w-full max-w-2xl mx-auto h-auto">
          {activeDef.directed && (
            <defs>
              <marker
                id={`arrow-idle-${uid}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
              </marker>
              <marker
                id={`arrow-sel-${uid}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>
          )}

          {activeDef.edges.map((e, idx) => {
            const p1 = nodeMap[e.u];
            const p2 = nodeMap[e.v];
            if (!p1 || !p2) return null;
            const isSel = cur.state.selectedEdges.includes(edgeKey(e.u, e.v, activeDef.directed));
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const dist = Math.hypot(dx, dy) || 1;
            const padStart = activeDef.nodeRadius + 2;
            const padEnd = activeDef.directed ? activeDef.nodeRadius + 5 : activeDef.nodeRadius + 2;
            const x1 = p1.x + (dx / dist) * padStart;
            const y1 = p1.y + (dy / dist) * padStart;
            const x2 = p2.x - (dx / dist) * padEnd;
            const y2 = p2.y - (dy / dist) * padEnd;

            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;

            return (
              <g key={`${e.u}-${e.v}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isSel ? '#10b981' : '#475569'}
                  strokeWidth={isSel ? 3.2 : 1.7}
                  markerEnd={
                    activeDef.directed
                      ? `url(#${isSel ? `arrow-sel-${uid}` : `arrow-idle-${uid}`})`
                      : undefined
                  }
                />
                {activeDef.weighted && (
                  <>
                    <rect
                      x={mx - 10}
                      y={my - 9}
                      width={20}
                      height={17}
                      rx={4}
                      fill="#0f172a"
                      stroke={isSel ? '#10b981' : '#334155'}
                    />
                    <text
                      x={mx}
                      y={my + 3.5}
                      textAnchor="middle"
                      fill={isSel ? '#34d399' : '#cbd5e1'}
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      {e.w}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {activeDef.nodes.map((n) => {
            const isActive = cur.state.activeNode === n.id;
            const isVis = cur.state.visited.includes(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={activeDef.nodeRadius}
                  fill={isActive ? '#0284c7' : isVis ? '#064e3b' : '#0f172a'}
                  stroke={isActive ? '#38bdf8' : isVis ? '#10b981' : '#64748b'}
                  strokeWidth={isActive ? 3 : 2}
                />
                <text
                  x={n.x}
                  y={n.y + 4.5}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize={activeDef.nodeRadius <= 17 ? '12' : '13.5'}
                  fontWeight="700"
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>

        {showMatrix && (
          <div className="overflow-x-auto">
            <table className="w-full max-w-lg mx-auto text-center text-[11px] font-mono border-collapse border border-slate-800">
              <thead>
                <tr className="bg-slate-900 text-sky-300">
                  <th className="p-1 border border-slate-800">G</th>
                  {activeDef.nodes.map((n) => (
                    <th key={n.id} className="p-1 border border-slate-800">
                      {n.id}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row, ri) => (
                  <tr key={ri}>
                    <td className="p-1 border border-slate-800 font-bold text-sky-300 bg-slate-900">
                      {activeDef.nodes[ri].id}
                    </td>
                    {row.map((val, ci) => (
                      <td
                        key={ci}
                        className={`p-1 border border-slate-800 ${
                          val > 0 ? 'text-emerald-300 font-bold bg-emerald-500/10' : 'text-slate-600'
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {cur.state.structureLabel && (
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
            <span className="text-slate-400">{cur.state.structureLabel}:</span>
            {(cur.state.structureItems || []).length === 0 ? (
              <span className="text-slate-500">boş</span>
            ) : (
              cur.state.structureItems!.map((item, i) => (
                <span key={i} className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-sky-200">
                  {item}
                </span>
              ))
            )}
          </div>
        )}

        {cur.state.tableRows && (
          <div className="overflow-x-auto">
            <table className="w-full max-w-xl mx-auto text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-1 px-2 text-left">Düğüm</th>
                  <th className="py-1 px-2 text-left">dist[]</th>
                  <th className="py-1 px-2 text-left">prev[]</th>
                  <th className="py-1 px-2 text-left">visited[]</th>
                </tr>
              </thead>
              <tbody>
                {cur.state.tableRows.map((r) => (
                  <tr key={r.node} className="border-b border-slate-800/60 text-slate-200">
                    <td className="py-1 px-2 font-bold text-sky-300">{r.node}</td>
                    <td className="py-1 px-2">{r.dist}</td>
                    <td className="py-1 px-2">{r.prev}</td>
                    <td className="py-1 px-2 text-emerald-400">{r.vis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </SimShell>
  );
};
