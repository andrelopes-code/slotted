import { CodeBlock } from '@slotted/react/code-block';
import type { CodeLine, CodeScope, CodeToken } from '@slotted/core/code';

const SOURCE = `// Hold a pallet when the count is under the reorder point.
export function hold(stock: number, reorderPoint: number) {
  if (stock < reorderPoint) {
    return { action: 'hold', reason: 'below reorder point', retries: 3 };
  }

  return null;
}`;

const PATTERN =
  /(\/\/.*$)|(\x27[^\x27]*\x27|"[^"]*")|(\b\d+(?:\.\d+)?\b)|\b(export|function|if|return|const)\b|\b(true|false|null)\b|([A-Za-z_$][\w$]*)(?=\()|([{}()[\];,.:<>=+*/-])/g;

const SCOPES: readonly CodeScope[] = [
  'comment',
  'string',
  'number',
  'keyword',
  'constant',
  'function',
  'punctuation',
];

function tokenize(code: string): CodeLine[] {
  return code.split('\n').map((line) => {
    const tokens: CodeToken[] = [];
    let end = 0;

    for (const match of line.matchAll(PATTERN)) {
      const scope = SCOPES[match.slice(1).findIndex((group) => group !== undefined)];

      if (match.index > end) tokens.push({ text: line.slice(end, match.index) });
      tokens.push(scope ? { text: match[0], scope } : { text: match[0] });
      end = match.index + match[0].length;
    }

    if (end < line.length) tokens.push({ text: line.slice(end) });

    return tokens;
  });
}

export default function CodeBlockHighlight() {
  return <CodeBlock code={SOURCE} highlight={tokenize} language="ts" title="hold.ts" />;
}
