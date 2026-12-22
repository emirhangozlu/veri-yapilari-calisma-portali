import React from 'react';

const CONTROL_KEYWORDS = new Set([
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'return',
  'try',
  'catch',
  'finally',
  'throw',
  'throws',
  'import',
  'package',
]);

const BLUE_KEYWORDS = new Set([
  'public',
  'private',
  'protected',
  'static',
  'final',
  'abstract',
  'class',
  'interface',
  'enum',
  'extends',
  'implements',
  'new',
  'this',
  'super',
  'void',
  'int',
  'long',
  'double',
  'float',
  'boolean',
  'char',
  'byte',
  'short',
  'true',
  'false',
  'null',
  'instanceof',
]);

type TokenType =
  | 'comment'
  | 'string'
  | 'number'
  | 'control'
  | 'keyword'
  | 'type'
  | 'method'
  | 'constant'
  | 'variable'
  | 'annotation'
  | 'operator'
  | 'plain';

interface Token {
  type: TokenType;
  value: string;
}

const TOKEN_CLASSES: Record<TokenType, string> = {
  comment: 'text-[#6a9955] italic',
  string: 'text-[#ce9178]',
  number: 'text-[#b5cea8]',
  control: 'text-[#c586c0]',
  keyword: 'text-[#569cd6]',
  type: 'text-[#4ec9b0]',
  method: 'text-[#dcdcaa]',
  constant: 'text-[#4fc1ff]',
  variable: 'text-[#9cdcfe]',
  annotation: 'text-[#dcdcaa]',
  operator: 'text-[#d4d4d4]',
  plain: 'text-[#d4d4d4]',
};

function isIdentStart(ch: string): boolean {
  return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_' || ch === '$';
}

function isIdentPart(ch: string): boolean {
  return isIdentStart(ch) || (ch >= '0' && ch <= '9');
}

function isDigit(ch: string): boolean {
  return ch >= '0' && ch <= '9';
}

function tokenizeJava(code: string): Token[] {
  const tokens: Token[] = [];
  const len = code.length;
  let i = 0;

  while (i < len) {
    const ch = code[i];
    const next = i + 1 < len ? code[i + 1] : '';

    // Single-line comment
    if (ch === '/' && next === '/') {
      let j = i + 2;
      while (j < len && code[j] !== '\n') {
        j++;
      }
      tokens.push({ type: 'comment', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Multi-line comment
    if (ch === '/' && next === '*') {
      let j = i + 2;
      while (j + 1 < len && !(code[j] === '*' && code[j + 1] === '/')) {
        j++;
      }
      j = j + 1 < len ? j + 2 : len;
      tokens.push({ type: 'comment', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // String or char literal
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < len && code[j] !== quote && code[j] !== '\n') {
        if (code[j] === '\\' && j + 1 < len) {
          j += 2;
        } else {
          j++;
        }
      }
      if (j < len && code[j] === quote) {
        j++;
      }
      tokens.push({ type: 'string', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Annotation (@Override etc.)
    if (ch === '@' && next && isIdentStart(next)) {
      let j = i + 2;
      while (j < len && isIdentPart(code[j])) {
        j++;
      }
      tokens.push({ type: 'annotation', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Numeric literal
    if (isDigit(ch)) {
      let j = i + 1;
      while (j < len && (isDigit(code[j]) || code[j] === '.' || code[j] === '_' || code[j] === 'L' || code[j] === 'f')) {
        j++;
      }
      tokens.push({ type: 'number', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / Keyword / Type / Method / Constant
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < len && isIdentPart(code[j])) {
        j++;
      }
      const word = code.slice(i, j);

      // Look ahead past spaces to see if this is a method call/declaration
      let k = j;
      while (k < len && (code[k] === ' ' || code[k] === '\t')) {
        k++;
      }
      const followedByParen = k < len && code[k] === '(';

      let type: TokenType = 'variable';
      if (CONTROL_KEYWORDS.has(word)) {
        type = 'control';
      } else if (BLUE_KEYWORDS.has(word)) {
        type = 'keyword';
      } else if (followedByParen) {
        // Constructor call after `new` stays type teal, otherwise method yellow
        const prevNonSpace = tokens.length > 0 ? tokens[tokens.length - 1] : null;
        const prev2 = tokens.length > 1 ? tokens[tokens.length - 2] : null;
        const afterNew =
          (prevNonSpace && prevNonSpace.value === 'new') ||
          (prevNonSpace && prevNonSpace.type === 'plain' && prevNonSpace.value.trim() === '' && prev2 && prev2.value === 'new');
        type = afterNew || (word[0] >= 'A' && word[0] <= 'Z') ? 'type' : 'method';
      } else if (word.length > 1 && word === word.toUpperCase() && /[A-Z]/.test(word)) {
        type = 'constant';
      } else if (word[0] >= 'A' && word[0] <= 'Z') {
        type = 'type';
      }

      tokens.push({ type, value: word });
      i = j;
      continue;
    }

    // Whitespace / punctuation / operators
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      let j = i + 1;
      while (j < len && (code[j] === ' ' || code[j] === '\t' || code[j] === '\n' || code[j] === '\r')) {
        j++;
      }
      tokens.push({ type: 'plain', value: code.slice(i, j) });
      i = j;
      continue;
    }

    tokens.push({ type: 'operator', value: ch });
    i++;
  }

  return tokens;
}

export function renderHighlightedJava(code: string): React.ReactNode {
  const tokens = tokenizeJava(code);
  return tokens.map((tok, idx) => {
    if (tok.type === 'plain') {
      return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
    }
    return (
      <span key={idx} className={TOKEN_CLASSES[tok.type]}>
        {tok.value}
      </span>
    );
  });
}
