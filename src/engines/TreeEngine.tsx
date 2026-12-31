import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'bst' | 'avl' | 'splay' | 'btree';

interface BinNode {
  val: number;
  left: BinNode | null;
  right: BinNode | null;
  height?: number;
  bf?: number;
}

interface BTreeNode {
  keys: number[];
  children: BTreeNode[];
}

interface TreeState {
  mode: Mode;
  root: BinNode | null;
  btreeRoot?: BTreeNode;
  highlightVal?: number;
  traversalInfo?: { pre: number[]; ino: number[]; post: number[] };
}

function cloneTree(n: BinNode | null): BinNode | null {
  if (!n) return null;
  return { val: n.val, left: cloneTree(n.left), right: cloneTree(n.right), height: n.height, bf: n.bf };
}

function heightOf(n: BinNode | null): number {
  if (!n) return 0;
  return 1 + Math.max(heightOf(n.left), heightOf(n.right));
}

function annotateAVL(n: BinNode | null): number {
  if (!n) return 0;
  const lh = annotateAVL(n.left);
  const rh = annotateAVL(n.right);
  n.height = 1 + Math.max(lh, rh);
  n.bf = lh - rh;
  return n.height;
}

function rotRight(y: BinNode): BinNode {
  const x = y.left!;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  annotateAVL(x);
  return x;
}

function rotLeft(x: BinNode): BinNode {
  const y = x.right!;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  annotateAVL(y);
  return y;
}

function bstInsert(root: BinNode | null, val: number): BinNode {
  if (!root) return { val, left: null, right: null };
  if (val < root.val) root.left = bstInsert(root.left, val);
  else if (val > root.val) root.right = bstInsert(root.right, val);
  return root;
}

function bstDelete(root: BinNode | null, val: number): BinNode | null {
  if (!root) return null;
  if (val < root.val) root.left = bstDelete(root.left, val);
  else if (val > root.val) root.right = bstDelete(root.right, val);
  else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let succ = root.right;
    while (succ.left) succ = succ.left;
    root.val = succ.val;
    root.right = bstDelete(root.right, succ.val);
  }
  return root;
}

function getTraversals(root: BinNode | null) {
  const pre: number[] = [];
  const ino: number[] = [];
  const post: number[] = [];
  const dfs = (n: BinNode | null) => {
    if (!n) return;
    pre.push(n.val);
    dfs(n.left);
    ino.push(n.val);
    dfs(n.right);
    post.push(n.val);
  };
  dfs(root);
  return { pre, ino, post };
}

function avlInsert(root: BinNode | null, val: number, log: string[]): BinNode {
  if (!root) return { val, left: null, right: null, height: 1, bf: 0 };
  if (val < root.val) root.left = avlInsert(root.left, val, log);
  else if (val > root.val) root.right = avlInsert(root.right, val, log);
  else return root;

  annotateAVL(root);
  const bf = root.bf || 0;

  if (bf > 1 && root.left && val < root.left.val) {
    log.push(`LL Dengesizliği (${root.val}, BF=${bf}) -> Sağa Tek Rotasyon`);
    return rotRight(root);
  }
  if (bf < -1 && root.right && val > root.right.val) {
    log.push(`RR Dengesizliği (${root.val}, BF=${bf}) -> Sola Tek Rotasyon`);
    return rotLeft(root);
  }
  if (bf > 1 && root.left && val > root.left.val) {
    log.push(`LR Dengesizliği (${root.val}, BF=${bf}) -> Sola-Sağa Çift Rotasyon`);
    root.left = rotLeft(root.left);
    return rotRight(root);
  }
  if (bf < -1 && root.right && val < root.right.val) {
    log.push(`RL Dengesizliği (${root.val}, BF=${bf}) -> Sağa-Sola Çift Rotasyon`);
    root.right = rotRight(root.right);
    return rotLeft(root);
  }
  return root;
}

function splay(root: BinNode | null, key: number, log: string[]): BinNode | null {
  if (!root || root.val === key) return root;
  if (key < root.val) {
    if (!root.left) return root;
    if (key < root.left.val) {
      root.left.left = splay(root.left.left, key, log);
      root = rotRight(root);
      log.push('Zig-Zig (Sağa-Sağa)');
    } else if (key > root.left.val) {
      root.left.right = splay(root.left.right, key, log);
      if (root.left.right) {
        root.left = rotLeft(root.left);
        log.push('Zig-Zag (Sola-Sağa)');
      }
    }
    return root.left ? rotRight(root) : root;
  } else {
    if (!root.right) return root;
    if (key > root.right.val) {
      root.right.right = splay(root.right.right, key, log);
      root = rotLeft(root);
      log.push('Zig-Zig (Sola-Sola)');
    } else if (key < root.right.val) {
      root.right.left = splay(root.right.left, key, log);
      if (root.right.left) {
        root.right = rotRight(root.right);
        log.push('Zig-Zag (Sağa-Sola)');
      }
    }
    return root.right ? rotLeft(root) : root;
  }
}

function cloneBTree(n: BTreeNode): BTreeNode {
  return { keys: [...n.keys], children: n.children.map(cloneBTree) };
}

function insertBTreeOrder3(root: BTreeNode, key: number, log: string[]): BTreeNode {
  const splitChild = (parent: BTreeNode, idx: number) => {
    const full = parent.children[idx];
    const mid = full.keys[1];
    const leftNode: BTreeNode = { keys: [full.keys[0]], children: full.children.slice(0, 2) };
    const rightNode: BTreeNode = { keys: [full.keys[2]], children: full.children.slice(2) };
    parent.keys.splice(idx, 0, mid);
    parent.children.splice(idx, 1, leftNode, rightNode);
    log.push(`Split! Ortanca anahtar ${mid} yukarı taşındı.`);
  };

  const insertNonFull = (node: BTreeNode, k: number) => {
    if (node.children.length === 0) {
      if (!node.keys.includes(k)) {
        node.keys.push(k);
        node.keys.sort((a, b) => a - b);
      }
      return;
    }
    let i = node.keys.length - 1;
    while (i >= 0 && k < node.keys[i]) i--;
    i++;
    insertNonFull(node.children[i], k);
    if (node.children[i].keys.length > 2) {
      splitChild(node, i);
    }
  };

  insertNonFull(root, key);
  if (root.keys.length > 2) {
    const newRoot: BTreeNode = { keys: [], children: [root] };
    splitChild(newRoot, 0);
    return newRoot;
  }
  return root;
}

function parseNums(text: string): number[] {
  const nums = text
    .split(/[\s,;]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));
  return nums.length > 0 ? nums.slice(0, 15) : [30, 20, 40, 10, 25, 35, 50];
}

function computeTreeSteps(mode: Mode, nums: number[], deleteVal: number): SimStep<TreeState>[] {
  const steps: SimStep<TreeState>[] = [];

  if (mode === 'btree') {
    let root: BTreeNode = { keys: [], children: [] };
    steps.push({
      title: 'Başlangıç: Derece 3 (2-3) B-Ağacı',
      explanation: 'Her düğüm en fazla 2 anahtar tutar. 3. anahtar geldiğinde düğüm bölünür (split) ve ortanca anahtar ebeveyne çıkar.',
      state: { mode, root: null, btreeRoot: cloneBTree(root) },
    });
    for (const v of nums) {
      const log: string[] = [];
      root = insertBTreeOrder3(root, v, log);
      steps.push({
        title: `B-Tree Ekle(${v})${log.length ? ' — SPLIT' : ''}`,
        explanation: log.length ? log.join(' ') : `${v} yaprak düğüme sıralı eklendi.`,
        state: { mode, root: null, btreeRoot: cloneBTree(root), highlightVal: v },
      });
    }
    return steps;
  }

  let root: BinNode | null = null;
  steps.push({
    title: `Başlangıç: Boş ${mode.toUpperCase()} Ağacı`,
    explanation: `Eklenecek anahtarlar: [${nums.join(', ')}].`,
    state: { mode, root: null, traversalInfo: { pre: [], ino: [], post: [] } },
  });

  for (const v of nums) {
    const log: string[] = [];
    if (mode === 'bst') {
      root = bstInsert(root, v);
      steps.push({
        title: `BST Ekle(${v})`,
        explanation: `${v} değeri BST kuralına (sol < kök < sağ) göre yerleştirildi.`,
        state: { mode, root: cloneTree(root), highlightVal: v, traversalInfo: getTraversals(root) },
      });
    } else if (mode === 'avl') {
      root = avlInsert(root, v, log);
      annotateAVL(root);
      steps.push({
        title: `AVL Ekle(${v})${log.length ? ' — ROTASYON' : ''}`,
        explanation: log.length ? log.join(' ') : `${v} eklendi, tüm düğümler |BF| <= 1 ile dengede.`,
        state: { mode, root: cloneTree(root), highlightVal: v, traversalInfo: getTraversals(root) },
      });
    } else if (mode === 'splay') {
      root = bstInsert(root, v);
      root = splay(root, v, log);
      steps.push({
        title: `Splay Ekle & Köke Taşı(${v})`,
        explanation: log.length ? `${v} eklendi ve ${log.join(' → ')} ile köke taşındı.` : `${v} doğrudan kök oldu (Zig).`,
        state: { mode, root: cloneTree(root), highlightVal: v, traversalInfo: getTraversals(root) },
      });
    }
  }

  if (mode === 'bst' && nums.includes(deleteVal)) {
    root = bstDelete(root, deleteVal);
    steps.push({
      title: `BST Sil(${deleteVal})`,
      explanation: `${deleteVal} düğümü silindi (2 çocuk varsa sağ alt ağacın en küçüğü — Inorder Successor — yerine geçti).`,
      state: { mode, root: cloneTree(root), traversalInfo: getTraversals(root) },
    });
  }

  return steps;
}

interface PositionedNode {
  val: number;
  bf?: number;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
}

function layoutBinary(root: BinNode | null): PositionedNode[] {
  const out: PositionedNode[] = [];
  const walk = (n: BinNode | null, depth: number, xMin: number, xMax: number, px?: number, py?: number) => {
    if (!n) return;
    const x = (xMin + xMax) / 2;
    const y = 38 + depth * 64;
    out.push({ val: n.val, bf: n.bf, x, y, parentX: px, parentY: py });
    walk(n.left, depth + 1, xMin, x, x, y);
    walk(n.right, depth + 1, x, xMax, x, y);
  };
  walk(root, 0, 20, 620);
  return out;
}

export const TreeEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'avl',
  defaultInput = '30, 20, 40, 10, 25, 5',
}) => {
  const initialMode: Mode =
    defaultMode === 'bst' || defaultMode === 'splay' || defaultMode === 'btree' ? defaultMode : 'avl';
  const parsedInput = useMemo(() => {
    const m = defaultInput.match(/^(.*?)\|del=(-?\d+)$/);
    if (m) {
      return { keys: m[1].trim(), del: Number(m[2]) };
    }
    return { keys: defaultInput, del: 99999 };
  }, [defaultInput]);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [keysText, setKeysText] = useState(parsedInput.keys);
  const [deleteVal, setDeleteVal] = useState(parsedInput.del);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => computeTreeSteps(mode, parseNums(keysText), deleteVal), [mode, keysText, deleteVal]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];
  const nodes = useMemo(() => layoutBinary(cur.state.root), [cur.state.root]);
  const treeH = Math.max(200, (heightOf(cur.state.root) + 1) * 64);

  return (
    <SimShell
      title="Ağaç Motoru — BST, AVL (BF & Rotasyon), Splay, B-Tree"
      subtitle="Gerçek ağaç ekleme/silme, canlı denge faktörü (BF) ve rotasyon görselleştiricisi"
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
                ['bst', 'BST'],
                ['avl', 'AVL'],
                ['splay', 'Splay'],
                ['btree', 'B-Tree (Split)'],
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
            className="w-48 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
          />
          {mode === 'bst' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setKeysText('16, 13, 6, 4, 12, 18, 34, 23, 21, -4');
                  setDeleteVal(999);
                  setStepIdx(0);
                }}
                className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/20 cursor-pointer"
              >
                2026 Final BST
              </button>
              <button
                type="button"
                onClick={() => {
                  setKeysText('30, 20, 10, 15, 25, 23, 39, 35, 42');
                  setDeleteVal(20);
                  setStepIdx(0);
                }}
                className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-300 hover:bg-amber-500/20 cursor-pointer"
              >
                2023 Preorder & Sil(20)
              </button>
              <label className="flex items-center gap-1 text-xs text-slate-300">
                <span>Sonda Sil:</span>
                <input
                  type="number"
                  value={deleteVal === 99999 ? '' : deleteVal}
                  placeholder="yok"
                  onChange={(e) => {
                    setDeleteVal(e.target.value === '' ? 99999 : Number(e.target.value));
                    setStepIdx(0);
                  }}
                  className="w-16 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
                />
              </label>
            </>
          )}
          {mode === 'avl' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setKeysText('60, 20, 100, 80, 120, 70');
                  setStepIdx(0);
                }}
                className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300 hover:bg-sky-500/20 cursor-pointer"
              >
                2019 S7 (RL: 70)
              </button>
              <button
                type="button"
                onClick={() => {
                  setKeysText('10, 20, 30, 40, 50, 25');
                  setStepIdx(0);
                }}
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
              >
                Lab 9 (10..50, 25)
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setStepIdx(steps.length - 1)}
            className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
          >
            Son Ağaç
          </button>
        </>
      }
    >
      {mode === 'btree' && cur.state.btreeRoot ? (
        <div className="flex flex-col items-center gap-5 py-3">
          <div className="flex gap-1 rounded-lg border border-sky-400 bg-sky-500/15 px-3 py-2 text-sm font-mono font-bold text-sky-100">
            {cur.state.btreeRoot.keys.length ? cur.state.btreeRoot.keys.join(' | ') : 'Boş'}
          </div>
          {cur.state.btreeRoot.children.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4">
              {cur.state.btreeRoot.children.map((child, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-mono font-bold text-slate-100">
                    {child.keys.join(' | ')}
                  </div>
                  {child.children.length > 0 && (
                    <div className="flex gap-2">
                      {child.children.map((gc, gi) => (
                        <div key={gi} className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] font-mono text-slate-300">
                          {gc.keys.join(' | ')}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <svg viewBox={`0 0 640 ${treeH}`} className="w-full max-w-2xl mx-auto h-auto">
            {nodes.map(
              (n, i) =>
                n.parentX !== undefined &&
                n.parentY !== undefined && (
                  <line
                    key={`e-${i}`}
                    x1={n.parentX}
                    y1={n.parentY}
                    x2={n.x}
                    y2={n.y}
                    stroke="#334155"
                    strokeWidth={2}
                  />
                )
            )}
            {nodes.map((n, i) => {
              const isHl = n.val === cur.state.highlightVal;
              return (
                <g key={`n-${i}`}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={20}
                    fill={isHl ? '#0284c7' : '#0f172a'}
                    stroke={isHl ? '#38bdf8' : '#475569'}
                    strokeWidth={isHl ? 2.5 : 1.8}
                  />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">
                    {n.val}
                  </text>
                  {mode === 'avl' && n.bf !== undefined && (
                    <text x={n.x + 24} y={n.y - 10} fill={Math.abs(n.bf) > 1 ? '#f43f5e' : '#34d399'} fontSize="10" fontWeight="700">
                      BF:{n.bf}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          {cur.state.traversalInfo && cur.state.traversalInfo.pre.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono">
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-slate-300">
                <span className="text-sky-400">Preorder:</span> {cur.state.traversalInfo.pre.join(', ')}
              </div>
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-slate-300">
                <span className="text-emerald-400">Inorder:</span> {cur.state.traversalInfo.ino.join(', ')}
              </div>
              <div className="rounded bg-slate-900 border border-slate-800 px-2.5 py-1.5 text-slate-300">
                <span className="text-amber-400">Postorder:</span> {cur.state.traversalInfo.post.join(', ')}
              </div>
            </div>
          )}
        </div>
      )}
    </SimShell>
  );
};
