import React, { useMemo, useState } from 'react';
import { SimShell } from '../components/SimShell';
import { SimStep } from '../types';

type Mode = 'array-stack' | 'infix-postfix' | 'infix-prefix' | 'postfix-eval' | 'prefix-eval';

interface StackState {
  stack: string[];
  output: string[];
  tokens: string[];
  activeTokenIdx: number;
  capacity?: number;
  result?: string;
  actionBadge?: string;
  evalDetail?: { left: number; op: string; right: number; res: number; orderNote: string };
  stageBanner?: string;
}

function prec(op: string): number {
  if (op === '^') return 3;
  if (op === '*' || op === '/' || op === '%') return 2;
  if (op === '+' || op === '-') return 1;
  return 0;
}

function tokenizeInfix(expr: string): string[] {
  const matches = expr.match(/[A-Za-z0-9]+|[+\-*/^()%]/g);
  return matches && matches.length > 0 ? matches : ['(', '8', '+', '3', ')', '*', '(', '6', '-', '2', ')', '/', '2'];
}

function computeInfixToPostfix(expr: string): SimStep<StackState>[] {
  const tokens = tokenizeInfix(expr);
  const stack: string[] = [];
  const output: string[] = [];
  const steps: SimStep<StackState>[] = [
    {
      title: 'Başlangıç: Shunting-Yard (Infix → Postfix)',
      explanation: `İfade soldan sağa okunur: ${tokens.join(' ')}. Operandlar doğrudan Postfix çıktısına gider; operatörler öncelik ve birleşme yönüne göre yan hatta (Yığıta) alınır.`,
      state: { stack: [], output: [], tokens, activeTokenIdx: -1, stageBanner: 'Soldan Sağa Tarama (Infix → Postfix)' },
    },
  ];

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (/^[A-Za-z0-9]+$/.test(t)) {
      output.push(t);
      steps.push({
        title: `Operand '${t}' → Doğrudan Çıktıya`,
        explanation: `'${t}' bir operand olduğu için yığıta uğramadan doğrudan Postfix çıktısına eklenir.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens,
          activeTokenIdx: i,
          actionBadge: `'${t}' → Çıktı`,
          stageBanner: 'Soldan Sağa Tarama (Infix → Postfix)',
        },
      });
    } else if (t === '(') {
      stack.push(t);
      steps.push({
        title: `Açık Parantez '(' → Yığıta Push`,
        explanation: `'(' parantezi yeni alt ifade sınırı olarak yığıta itilir.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens,
          activeTokenIdx: i,
          actionBadge: `'(' → Yığıt`,
          stageBanner: 'Soldan Sağa Tarama (Infix → Postfix)',
        },
      });
    } else if (t === ')') {
      const popped: string[] = [];
      while (stack.length > 0 && stack[stack.length - 1] !== '(') {
        const op = stack.pop()!;
        output.push(op);
        popped.push(op);
      }
      if (stack.length > 0 && stack[stack.length - 1] === '(') {
        stack.pop();
      }
      steps.push({
        title: `Kapalı Parantez ')' → '(' Görülene Kadar Pop`,
        explanation: `Yığıttan [${popped.join(', ') || 'boş'}] çıkarılıp çıktıya eklendi ve '(' atıldı.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens,
          activeTokenIdx: i,
          actionBadge: `Pop [${popped.join(' ')}] → Çıktı`,
          stageBanner: 'Soldan Sağa Tarama (Infix → Postfix)',
        },
      });
    } else {
      const popped: string[] = [];
      while (
        stack.length > 0 &&
        stack[stack.length - 1] !== '(' &&
        (prec(stack[stack.length - 1]) > prec(t) || (prec(stack[stack.length - 1]) === prec(t) && t !== '^'))
      ) {
        const op = stack.pop()!;
        output.push(op);
        popped.push(op);
      }
      stack.push(t);
      steps.push({
        title: `Operatör '${t}' (Öncelik: ${prec(t)}${t === '^' ? ', Sağdan Sola' : ', Soldan Sağa'})`,
        explanation:
          popped.length > 0
            ? `Önceliği büyük/eşit [${popped.join(', ')}] yığıttan çıktıya alındı; '${t}' yığıta itildi.`
            : `'${t}' operatörü yığıta itildi.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens,
          activeTokenIdx: i,
          actionBadge: popped.length > 0 ? `Pop [${popped.join(' ')}], Push '${t}'` : `Push '${t}' → Yığıt`,
          stageBanner: 'Soldan Sağa Tarama (Infix → Postfix)',
        },
      });
    }
  }

  while (stack.length > 0) {
    const op = stack.pop()!;
    if (op !== '(') {
      output.push(op);
    }
  }

  steps.push({
    title: 'Dönüşüm Tamamlandı (Postfix Hazır)',
    explanation: `Yığıtta kalan tüm operatörler sırayla çıktıya boşaltıldı. Postfix: ${output.join(' ')}`,
    state: {
      stack: [],
      output: [...output],
      tokens,
      activeTokenIdx: tokens.length,
      result: output.join(' '),
      actionBadge: 'Bitti ✓',
      stageBanner: 'Soldan Sağa Tarama (Infix → Postfix)',
    },
  });
  return steps;
}

function computeInfixToPrefix(expr: string): SimStep<StackState>[] {
  const origTokens = tokenizeInfix(expr);
  const revTokens = [...origTokens].reverse().map((t) => {
    if (t === '(') return ')';
    if (t === ')') return '(';
    return t;
  });

  const stack: string[] = [];
  const output: string[] = [];
  const steps: SimStep<StackState>[] = [
    {
      title: '1. Aşama: İfadeyi Ters Çevir & Parantezleri Takas Et',
      explanation: `Orijinal: ${origTokens.join(' ')}  ⇒  Ters + Parantez Takası: ${revTokens.join(' ')}. Şimdi bu ters dizi üzerinde yığıt dönüşümü yapıp sonunda tekrar ters çevireceğiz!`,
      state: {
        stack: [],
        output: [],
        tokens: revTokens,
        activeTokenIdx: -1,
        stageBanner: `Aşama 1/3: Ters İfade = ${revTokens.join(' ')}`,
        actionBadge: 'Ters Çevir + ( ↔ )',
      },
    },
  ];

  for (let i = 0; i < revTokens.length; i++) {
    const t = revTokens[i];
    if (/^[A-Za-z0-9]+$/.test(t)) {
      output.push(t);
      steps.push({
        title: `2. Aşama — Operand '${t}' → Ara Çıktıya`,
        explanation: `Ters dizideki '${t}' operandı doğrudan ara çıktıya eklenir.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens: revTokens,
          activeTokenIdx: i,
          stageBanner: 'Aşama 2/3: Ters İfade Üzerinde Yığıt Dönüşümü',
          actionBadge: `'${t}' → Ara Çıktı`,
        },
      });
    } else if (t === '(') {
      stack.push(t);
      steps.push({
        title: `2. Aşama — '(' → Yığıta Push`,
        explanation: `Takas edilmiş '(' parantezi yığıta itilir.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens: revTokens,
          activeTokenIdx: i,
          stageBanner: 'Aşama 2/3: Ters İfade Üzerinde Yığıt Dönüşümü',
          actionBadge: `'(' → Yığıt`,
        },
      });
    } else if (t === ')') {
      const popped: string[] = [];
      while (stack.length > 0 && stack[stack.length - 1] !== '(') {
        const op = stack.pop()!;
        output.push(op);
        popped.push(op);
      }
      if (stack.length > 0 && stack[stack.length - 1] === '(') {
        stack.pop();
      }
      steps.push({
        title: `2. Aşama — ')' → '(' Görülene Kadar Pop`,
        explanation: `[${popped.join(', ') || 'boş'}] ara çıktıya alındı, '(' atıldı.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens: revTokens,
          activeTokenIdx: i,
          stageBanner: 'Aşama 2/3: Ters İfade Üzerinde Yığıt Dönüşümü',
          actionBadge: `Pop [${popped.join(' ')}]`,
        },
      });
    } else {
      const popped: string[] = [];
      while (
        stack.length > 0 &&
        stack[stack.length - 1] !== '(' &&
        (prec(stack[stack.length - 1]) > prec(t) || (prec(stack[stack.length - 1]) === prec(t) && t === '^'))
      ) {
        const op = stack.pop()!;
        output.push(op);
        popped.push(op);
      }
      stack.push(t);
      steps.push({
        title: `2. Aşama — Operatör '${t}' (Öncelik: ${prec(t)})`,
        explanation:
          popped.length > 0
            ? `Daha yüksek öncelikli [${popped.join(', ')}] çıkarıldı; '${t}' yığıta itildi (Prefix'te sol-birleşen eşit önceliklerde pop yapılmaz!).`
            : `'${t}' yığıta itildi.`,
        state: {
          stack: [...stack],
          output: [...output],
          tokens: revTokens,
          activeTokenIdx: i,
          stageBanner: 'Aşama 2/3: Ters İfade Üzerinde Yığıt Dönüşümü',
          actionBadge: `Push '${t}' → Yığıt`,
        },
      });
    }
  }

  while (stack.length > 0) {
    const op = stack.pop()!;
    if (op !== '(') output.push(op);
  }

  const prefixTokens = [...output].reverse();
  steps.push({
    title: '3. Aşama: Ara Çıktıyı Ters Çevir → PREFIX Hazır!',
    explanation: `Ara çıktı [${output.join(' ')}] ters çevrildi. Nihai Prefix: ${prefixTokens.join(' ')}`,
    state: {
      stack: [],
      output: prefixTokens,
      tokens: revTokens,
      activeTokenIdx: revTokens.length,
      result: prefixTokens.join(' '),
      stageBanner: 'Aşama 3/3: Sonuç Ters Çevrildi → Prefix',
      actionBadge: 'Ters Çevir = Prefix ✓',
    },
  });
  return steps;
}

function applyOp(a: number, op: string, b: number): number {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return b === 0 ? 0 : Math.trunc(a / b);
  if (op === '^') return Math.pow(a, b);
  return 0;
}

function computePostfixEval(expr: string): SimStep<StackState>[] {
  const tokens = expr
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const safeTokens = tokens.length > 0 ? tokens : ['5', '2', '*', '3', '3', '2', '+', '*', '+'];
  const stack: number[] = [];
  const steps: SimStep<StackState>[] = [
    {
      title: 'Başlangıç: Postfix Değerlendirme (SOLDAN → SAĞA)',
      explanation: `İfade: ${safeTokens.join(' ')}. Sayılar push edilir; operatör geldiğinde İLK pop sağ operand (b), İKİNCİ pop sol operand (a) olur: a op b.`,
      state: { stack: [], output: [], tokens: safeTokens, activeTokenIdx: -1, stageBanner: 'Soldan Sağa Tarama | 1. pop = SAĞ (b), 2. pop = SOL (a)' },
    },
  ];

  for (let i = 0; i < safeTokens.length; i++) {
    const t = safeTokens[i];
    if (!Number.isNaN(Number(t))) {
      stack.push(Number(t));
      steps.push({
        title: `Sayı ${t} → Yığıta Push`,
        explanation: `${t} sayısı yığıtın tepesine (top = ${stack.length - 1}) eklendi.`,
        state: {
          stack: stack.map(String),
          output: [],
          tokens: safeTokens,
          activeTokenIdx: i,
          actionBadge: `push(${t})`,
          stageBanner: 'Soldan Sağa Tarama | 1. pop = SAĞ (b), 2. pop = SOL (a)',
        },
      });
    } else if (['+', '-', '*', '/', '^'].includes(t)) {
      if (stack.length < 2) break;
      const right = stack.pop()!;
      const left = stack.pop()!;
      const res = applyOp(left, t, right);
      stack.push(res);
      steps.push({
        title: `Operatör '${t}': ${left} ${t} ${right} = ${res}`,
        explanation: `1. pop (Sağ operand b) = ${right}, 2. pop (Sol operand a) = ${left}. İşlem: ${left} ${t} ${right} = ${res} sonucu yığıta geri itildi.`,
        state: {
          stack: stack.map(String),
          output: [`${left} ${t} ${right} = ${res}`],
          tokens: safeTokens,
          activeTokenIdx: i,
          actionBadge: `${left} ${t} ${right} = ${res}`,
          evalDetail: { left, op: t, right, res, orderNote: 'Postfix: 2. pop (SOL) op 1. pop (SAĞ)' },
          stageBanner: 'Soldan Sağa Tarama | 1. pop = SAĞ (b), 2. pop = SOL (a)',
        },
      });
    }
  }

  const finalRes = stack.length === 1 ? String(stack[0]) : 'Geçersiz İfade';
  steps.push({
    title: `Sonuç: ${finalRes}`,
    explanation: `Yığıtta kalan tek değer nihai sonuçtur: ${finalRes}.`,
    state: { stack: stack.map(String), output: [], tokens: safeTokens, activeTokenIdx: safeTokens.length, result: finalRes, actionBadge: `Sonuç = ${finalRes}` },
  });
  return steps;
}

function computePrefixEval(expr: string): SimStep<StackState>[] {
  const tokens = expr
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const safeTokens = tokens.length > 0 ? tokens : ['-', '+', '*', '2', '3', '*', '5', '4', '9'];
  const stack: number[] = [];
  const steps: SimStep<StackState>[] = [
    {
      title: 'Başlangıç: Prefix Değerlendirme (SAĞDAN ← SOLA)',
      explanation: `İfade: ${safeTokens.join(' ')}. Prefix ifadeler SAĞDAN SOLA okunur! Operatör geldiğinde İLK pop SOL operand (a), İKİNCİ pop SAĞ operand (b) olur: a op b.`,
      state: { stack: [], output: [], tokens: safeTokens, activeTokenIdx: safeTokens.length, stageBanner: 'Sağdan Sola Tarama | 1. pop = SOL (a), 2. pop = SAĞ (b)' },
    },
  ];

  for (let i = safeTokens.length - 1; i >= 0; i--) {
    const t = safeTokens[i];
    if (!Number.isNaN(Number(t))) {
      stack.push(Number(t));
      steps.push({
        title: `Sayı ${t} (sağdan) → Yığıta Push`,
        explanation: `${t} sayısı yığıta itildi.`,
        state: {
          stack: stack.map(String),
          output: [],
          tokens: safeTokens,
          activeTokenIdx: i,
          actionBadge: `push(${t})`,
          stageBanner: 'Sağdan Sola Tarama | 1. pop = SOL (a), 2. pop = SAĞ (b)',
        },
      });
    } else if (['+', '-', '*', '/', '^'].includes(t)) {
      if (stack.length < 2) break;
      const left = stack.pop()!;
      const right = stack.pop()!;
      const res = applyOp(left, t, right);
      stack.push(res);
      steps.push({
        title: `Operatör '${t}': ${left} ${t} ${right} = ${res}`,
        explanation: `Prefix'te 1. pop (Sol operand a) = ${left}, 2. pop (Sağ operand b) = ${right}. İşlem: ${left} ${t} ${right} = ${res} yığıta itildi.`,
        state: {
          stack: stack.map(String),
          output: [`${left} ${t} ${right} = ${res}`],
          tokens: safeTokens,
          activeTokenIdx: i,
          actionBadge: `${left} ${t} ${right} = ${res}`,
          evalDetail: { left, op: t, right, res, orderNote: 'Prefix: 1. pop (SOL) op 2. pop (SAĞ)' },
          stageBanner: 'Sağdan Sola Tarama | 1. pop = SOL (a), 2. pop = SAĞ (b)',
        },
      });
    }
  }

  const finalRes = stack.length === 1 ? String(stack[0]) : 'Geçersiz İfade';
  steps.push({
    title: `Sonuç: ${finalRes}`,
    explanation: `Sağdan sola tüm tokenlar işlendi. Nihai Prefix sonucu: ${finalRes}.`,
    state: { stack: stack.map(String), output: [], tokens: safeTokens, activeTokenIdx: -1, result: finalRes, actionBadge: `Sonuç = ${finalRes}` },
  });
  return steps;
}

function computeArrayStack(opsText: string): SimStep<StackState>[] {
  const cap = 5;
  const ops = opsText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const safeOps = ops.length > 0 ? ops : ['push 10', 'push 25', 'push 40', 'peek', 'pop', 'push 99', 'pop'];
  const stack: string[] = [];
  const steps: SimStep<StackState>[] = [
    {
      title: 'Başlangıç: Boş Dizi Yığın (top = -1, kapasite = 5)',
      explanation: 'LIFO (Son Giren İlk Çıkar) prensibi. Yığın boşken top = -1 değerindedir.',
      state: { stack: [], output: [], tokens: safeOps, activeTokenIdx: -1, capacity: cap, stageBanner: 'İlkel Dizi Yığın (Kapasite = 5)' },
    },
  ];

  for (let i = 0; i < safeOps.length; i++) {
    const raw = safeOps[i];
    const [cmd, arg] = raw.split(/\s+/);
    const low = (cmd || '').toLowerCase();
    if (low === 'push' && arg !== undefined) {
      if (stack.length >= cap) {
        steps.push({
          title: `Overflow! push(${arg}) başarısız`,
          explanation: `top == ${cap - 1} (yığın dolu). Yeni eleman eklenemedi.`,
          state: { stack: [...stack], output: ['Taşma (Overflow)'], tokens: safeOps, activeTokenIdx: i, capacity: cap, actionBadge: 'OVERFLOW!' },
        });
      } else {
        stack.push(arg);
        steps.push({
          title: `push(${arg}) → top = ${stack.length - 1}`,
          explanation: `top bir artırıldı ve dizi[${stack.length - 1}] = ${arg} yazıldı. O(1).`,
          state: { stack: [...stack], output: [], tokens: safeOps, activeTokenIdx: i, capacity: cap, actionBadge: `push(${arg})` },
        });
      }
    } else if (low === 'pop') {
      if (stack.length === 0) {
        steps.push({
          title: 'Underflow! pop() başarısız',
          explanation: 'Yığın boş (top == -1) olduğu için eleman çıkarılamaz.',
          state: { stack: [], output: ['Boş Yığın (Underflow)'], tokens: safeOps, activeTokenIdx: i, capacity: cap, actionBadge: 'UNDERFLOW!' },
        });
      } else {
        const val = stack.pop()!;
        steps.push({
          title: `pop() → ${val} çıkarıldı (top = ${stack.length - 1})`,
          explanation: `Tepedeki ${val} döndürüldü ve top bir azaltıldı. O(1).`,
          state: { stack: [...stack], output: [`Çıkan: ${val}`], tokens: safeOps, activeTokenIdx: i, capacity: cap, actionBadge: `pop() → ${val}` },
        });
      }
    } else if (low === 'peek') {
      const topVal = stack.length > 0 ? stack[stack.length - 1] : 'BOŞ';
      steps.push({
        title: `peek() → ${topVal}`,
        explanation: `Eleman silinmeden yalnızca tepedeki değer (${topVal}) okundu. O(1).`,
        state: { stack: [...stack], output: [`Tepe: ${topVal}`], tokens: safeOps, activeTokenIdx: i, capacity: cap, actionBadge: `peek() = ${topVal}` },
      });
    }
  }
  return steps;
}

export const StackExprEngine: React.FC<{ defaultMode?: string; defaultInput?: string }> = ({
  defaultMode = 'infix-postfix',
  defaultInput,
}) => {
  const initialMode: Mode =
    defaultMode === 'postfix-eval' ||
    defaultMode === 'array-stack' ||
    defaultMode === 'infix-prefix' ||
    defaultMode === 'prefix-eval'
      ? defaultMode
      : 'infix-postfix';
  const [mode, setMode] = useState<Mode>(initialMode);
  const [infixInput, setInfixInput] = useState(
    (initialMode === 'infix-postfix' || initialMode === 'infix-prefix') && defaultInput
      ? defaultInput
      : '(8+3)*(6-2)/2'
  );
  const [postfixInput, setPostfixInput] = useState(
    initialMode === 'postfix-eval' && defaultInput ? defaultInput : '5 2 * 3 3 2 + * +'
  );
  const [prefixInput, setPrefixInput] = useState(
    initialMode === 'prefix-eval' && defaultInput ? defaultInput : '- + * 2 3 * 5 4 9'
  );
  const [opsInput, setOpsInput] = useState(
    initialMode === 'array-stack' && defaultInput
      ? defaultInput
      : 'push 10, push 25, push 40, peek, pop, push 99'
  );
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => {
    if (mode === 'infix-postfix') return computeInfixToPostfix(infixInput);
    if (mode === 'infix-prefix') return computeInfixToPrefix(infixInput);
    if (mode === 'postfix-eval') return computePostfixEval(postfixInput);
    if (mode === 'prefix-eval') return computePrefixEval(prefixInput);
    return computeArrayStack(opsInput);
  }, [mode, infixInput, postfixInput, prefixInput, opsInput]);

  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];

  return (
    <SimShell
      title="Yığıt (Stack) ve Infix / Postfix / Prefix Görsel Motoru"
      subtitle="5 Canlı Mod: Dizi Yığın, Shunting-Yard (Postfix & Prefix) ve Adım Adım Hesaplama"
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
                ['array-stack', 'Dizi Yığın'],
                ['infix-postfix', 'Infix → Postfix'],
                ['infix-prefix', 'Infix → Prefix'],
                ['postfix-eval', 'Postfix Hesapla'],
                ['prefix-eval', 'Prefix Hesapla'],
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

          {(mode === 'infix-postfix' || mode === 'infix-prefix') && (
            <input
              type="text"
              value={infixInput}
              onChange={(e) => {
                setInfixInput(e.target.value);
                setStepIdx(0);
              }}
              className="w-48 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
              placeholder="(8+3)*(6-2)/2"
            />
          )}
          {mode === 'postfix-eval' && (
            <input
              type="text"
              value={postfixInput}
              onChange={(e) => {
                setPostfixInput(e.target.value);
                setStepIdx(0);
              }}
              className="w-52 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
              placeholder="5 2 * 3 3 2 + * +"
            />
          )}
          {mode === 'prefix-eval' && (
            <input
              type="text"
              value={prefixInput}
              onChange={(e) => {
                setPrefixInput(e.target.value);
                setStepIdx(0);
              }}
              className="w-52 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
              placeholder="- + * 2 3 * 5 4 9"
            />
          )}
          {mode === 'array-stack' && (
            <input
              type="text"
              value={opsInput}
              onChange={(e) => {
                setOpsInput(e.target.value);
                setStepIdx(0);
              }}
              className="w-60 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-100"
              placeholder="push 10, pop, peek..."
            />
          )}
        </>
      }
    >
      <div className="space-y-3">
        {cur.state.stageBanner && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs">
            <span className="font-mono text-sky-300">{cur.state.stageBanner}</span>
            {cur.state.actionBadge && (
              <span className="rounded bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                {cur.state.actionBadge}
              </span>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          <div className="md:col-span-2 space-y-3">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                {mode === 'array-stack'
                  ? 'İşlem Kuyruğu'
                  : mode === 'prefix-eval'
                  ? 'Girdi Tokenları (Sağdan ← Sola Okunur)'
                  : 'Girdi Tokenları (Soldan → Sağa Okunur)'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cur.state.tokens.map((tok, idx) => {
                  const isActive = idx === cur.state.activeTokenIdx;
                  const isDone =
                    mode === 'prefix-eval' ? idx > cur.state.activeTokenIdx : idx < cur.state.activeTokenIdx;
                  return (
                    <span
                      key={idx}
                      className={`rounded-md border px-2.5 py-1 text-xs font-mono transition ${
                        isActive
                          ? 'border-sky-400 bg-sky-500/25 text-sky-100 font-bold scale-105'
                          : isDone
                          ? 'border-slate-800 bg-slate-900/40 text-slate-500'
                          : 'border-slate-700 bg-slate-900 text-slate-200'
                      }`}
                    >
                      {tok}
                    </span>
                  );
                })}
              </div>
            </div>

            {cur.state.evalDetail && (
              <div className="rounded-lg border border-indigo-500/35 bg-indigo-500/10 p-3">
                <div className="text-[11px] font-bold text-indigo-300 mb-1.5">
                  {cur.state.evalDetail.orderNote}
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
                  <span className="rounded border border-sky-400/50 bg-sky-500/15 px-2.5 py-1 text-sky-200">
                    Sol (a): <strong>{cur.state.evalDetail.left}</strong>
                  </span>
                  <span className="rounded bg-amber-500/20 px-2 py-1 font-bold text-amber-300">
                    {cur.state.evalDetail.op}
                  </span>
                  <span className="rounded border border-rose-400/50 bg-rose-500/15 px-2.5 py-1 text-rose-200">
                    Sağ (b): <strong>{cur.state.evalDetail.right}</strong>
                  </span>
                  <span className="text-slate-400">=</span>
                  <span className="rounded border border-emerald-400/60 bg-emerald-500/20 px-3 py-1 font-bold text-emerald-200">
                    {cur.state.evalDetail.res}
                  </span>
                </div>
              </div>
            )}

            {(cur.state.output.length > 0 || cur.state.result) && (
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                  {mode === 'infix-postfix'
                    ? 'Postfix Çıktı Akışı'
                    : mode === 'infix-prefix'
                    ? 'Prefix Çıktı Akışı'
                    : 'İşlem / Nihai Sonuç'}
                </div>
                <div className="font-mono text-sm font-bold text-emerald-200">
                  {cur.state.result ?? cur.state.output.join(' ')}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              <span>Yığıt (LIFO)</span>
              <span className="font-mono text-sky-400">top = {cur.state.stack.length - 1}</span>
            </div>
            <div className="flex flex-col-reverse gap-1.5 min-h-[145px] justify-start">
              {cur.state.stack.length === 0 ? (
                <div className="flex h-32 items-center justify-center rounded border border-dashed border-slate-800 text-xs text-slate-500">
                  Yığın Boş (top = -1)
                </div>
              ) : (
                cur.state.stack.map((item, idx) => {
                  const isTop = idx === cur.state.stack.length - 1;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between rounded-md border px-3 py-1.5 text-xs font-mono ${
                        isTop
                          ? 'border-sky-400 bg-sky-500/20 text-sky-100 font-bold'
                          : 'border-slate-700 bg-slate-900 text-slate-200'
                      }`}
                    >
                      <span className="text-[10px] text-slate-400">[{idx}]</span>
                      <span>{item}</span>
                      <span className="text-[10px] text-sky-400">{isTop ? '← TOP' : ''}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </SimShell>
  );
};
