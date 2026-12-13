import React, { useMemo, useState } from 'react';
import katex from 'katex';
import { ZoomIn, ZoomOut, RotateCcw, X } from 'lucide-react';
import { TikzFigure } from './TikzFigure';

interface MathRendererProps {
  content: string;
  className?: string;
  inline?: boolean;
}

interface MathPart {
  type: 'text' | 'inline-math' | 'block-math' | 'tikz' | 'image' | 'table' | 'newline';
  value: string;
  bold?: boolean;
}

const KATEX_MACROS: Record<string, string> = {
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\C': '\\mathbb{C}',
  '\\vec': '\\overrightarrow{#1}',
  '\\wideparen': '\\widehat{#1}',
  '\\tg': '\\tan',
  '\\cotg': '\\cot',
};

/**
 * Chuẩn hóa chuỗi công thức bên trong $...$ để mọi ký hiệu Unicode đều được KaTeX hiển thị đúng chuẩn SGK Toán 12
 */
function sanitizeLatexFormula(rawFormula: string): string {
  const cleaned = rawFormula
    .replace(/∀/g, '\\forall ')
    .replace(/∃/g, '\\exists ')
    .replace(/∉/g, '\\notin ')
    .replace(/∈/g, '\\in ')
    .replace(/⊆/g, '\\subseteq ')
    .replace(/⊇/g, '\\supseteq ')
    .replace(/⊂/g, '\\subset ')
    .replace(/⊃/g, '\\supset ')
    .replace(/∪/g, '\\cup ')
    .replace(/∩/g, '\\cap ')
    .replace(/∅/g, '\\emptyset ')
    .replace(/∖/g, '\\setminus ')
    .replace(/≤|⩽/g, '\\le ')
    .replace(/≥|⩾/g, '\\ge ')
    .replace(/≠/g, '\\neq ')
    .replace(/≈/g, '\\approx ')
    .replace(/±/g, '\\pm ')
    .replace(/∓/g, '\\mp ')
    .replace(/×/g, '\\times ')
    .replace(/÷/g, '\\div ')
    .replace(/⋅|∙/g, '\\cdot ')
    .replace(/∞/g, '\\infty ')
    .replace(/⇔|⟺/g, '\\Leftrightarrow ')
    .replace(/⇒|⟹/g, '\\Rightarrow ')
    .replace(/→|⟶/g, '\\to ')
    .replace(/↗/g, '\\nearrow ')
    .replace(/↘/g, '\\searrow ')
    .replace(/ℝ/g, '\\mathbb{R}')
    .replace(/ℤ/g, '\\mathbb{Z}')
    .replace(/ℕ/g, '\\mathbb{N}')
    .replace(/ℚ/g, '\\mathbb{Q}')
    .replace(/ℂ/g, '\\mathbb{C}')
    .replace(/α/g, '\\alpha ')
    .replace(/β/g, '\\beta ')
    .replace(/γ/g, '\\gamma ')
    .replace(/δ/g, '\\delta ')
    .replace(/ε/g, '\\varepsilon ')
    .replace(/φ/g, '\\varphi ')
    .replace(/π/g, '\\pi ')
    .replace(/Δ/g, '\\Delta ')
    .replace(/Ω/g, '\\Omega ')
    .replace(/°/g, '^\\circ ')
    .replace(/²/g, '^{2}')
    .replace(/³/g, '^{3}')
    .replace(/⁴/g, '^{4}')
    .replace(/−/g, '-')
    .replace(/\\(max|min|lim|sup|inf)\s*(?!\\limits)_/g, '\\$1\\limits_')
    .replace(/(^|[^\\a-zA-Z])(max|min|lim)\s*(?!\\limits)_/g, '$1\\$2\\limits_')
    .replace(/(\d),(\d)/g, '$1{,}$2')
    .trim();

  // Tự động cân bằng dấu ngoặc nhọn { } không có \ phía trước để tránh lỗi KaTeX render
  let balanced = '';
  let depth = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const prev = i > 0 ? cleaned[i - 1] : '';
    if (ch === '{' && prev !== '\\') {
      depth++;
      balanced += ch;
    } else if (ch === '}' && prev !== '\\') {
      if (depth > 0) {
        depth--;
        balanced += ch;
      }
    } else {
      balanced += ch;
    }
  }
  if (depth > 0) {
    balanced += '}'.repeat(depth);
  }
  return balanced;
}

/**
 * Tự động bọc $...$ cho các biểu thức LaTeX hoặc ký hiệu toán học bị thiếu cặp dấu $...$ trong văn bản
 */
function preprocessRawMathContent(input: string): string {
  if (!input) return '';

  // 0. Chuyển thẻ <img src="..."> sang [HÌNH_VẼ:...]
  let s = input
    .replace(/<img\b[^>]*src=["']([^"']+)["'][^>]*\/?>/gi, '[HÌNH_VẼ:$1]')
    .replace(/\\\[([\s\S]*?)\\\]/g, '$$$$$1$$$$')
    .replace(/\\\(([\s\S]*?)\\\)/g, '$$$1$$');

  // 1. Bảo vệ các khối [HÌNH_VẼ:...], [BẢNG_TOÁN]...[/BẢNG_TOÁN], \begin{tikzpicture}...\end{tikzpicture}, $$...$$ và $...$
  const saved: string[] = [];
  s = s.replace(
    /\[HÌNH_VẼ:[^\]]+\]|\[BẢNG_TOÁN\][\s\S]*?\[\/BẢNG_TOÁN\]|\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}|\$\$[\s\S]*?\$\$|\$[\s\S]+?\$/g,
    (m) => {
      const idx = saved.length;
      saved.push(m);
      return `__SAVED_MATH_${idx}__`;
    }
  );

  // 2. Tự động bọc $...$ cho các lệnh LaTeX bị viết trần ngoài dấu $
  s = s
    .replace(
      /(\\begin\{(?:cases|aligned|matrix|pmatrix|bmatrix|vmatrix)\}[\s\S]*?\\end\{(?:cases|aligned|matrix|pmatrix|bmatrix|vmatrix)\})/g,
      '$$$1$$'
    )
    .replace(/(\\frac\{[^{}]+\}\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\sqrt(?:\[[^\]]+\])?\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\(?:widehat|overrightarrow|overline|underline|vec)\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\(?:max|min|lim)(?:\\limits)?_\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\int_\{[^{}]+\}\^\{[^{}]+\})/g, '$$$1$$')
    .replace(/(\\mathbb\{[RZNQC]\})/g, '$$$1$$')
    .replace(/(\d+)\s*°/g, '$$$1^\\circ$$')
    .replace(/([a-zA-Z0-9\)\}])\s*²/g, '$$$1^2$$')
    .replace(/([a-zA-Z0-9\)\}])\s*³/g, '$$$1^3$$')
    .replace(/([a-zA-Z0-9\)\}])\s*⁴/g, '$$$1^4$$')
    .replace(/∀/g, '$$\\forall$$')
    .replace(/∃/g, '$$\\exists$$')
    .replace(/∉/g, '$$\\notin$$')
    .replace(/∈/g, '$$\\in$$')
    .replace(/⊆/g, '$$\\subseteq$$')
    .replace(/⊂/g, '$$\\subset$$')
    .replace(/∪/g, '$$\\cup$$')
    .replace(/∩/g, '$$\\cap$$')
    .replace(/∅/g, '$$\\emptyset$$')
    .replace(/≤|⩽/g, '$$\\le$$')
    .replace(/≥|⩾/g, '$$\\ge$$')
    .replace(/≠/g, '$$\\neq$$')
    .replace(/≈/g, '$$\\approx$$')
    .replace(/±/g, '$$\\pm$$')
    .replace(/∞/g, '$$\\infty$$')
    .replace(/⇔|⟺/g, '$$\\Leftrightarrow$$')
    .replace(/⇒|⟹/g, '$$\\Rightarrow$$')
    .replace(/ℝ/g, '$$\\mathbb{R}$$')
    .replace(/ℤ/g, '$$\\mathbb{Z}$$')
    .replace(/ℕ/g, '$$\\mathbb{N}$$')
    .replace(/ℚ/g, '$$\\mathbb{Q}$$');

  // 3. Khôi phục các khối đã bảo vệ
  s = s.replace(/__SAVED_MATH_(\d+)__/g, (_, idxStr) => {
    return saved[parseInt(idxStr, 10)] || '';
  });

  return s;
}

/**
 * Hiển thị bảng toán học (Bảng tần số ghép nhóm, Bảng giá trị, Bảng biến thiên trích từ Word/PDF)
 */
const MathTableBlock: React.FC<{ rawTable: string }> = React.memo(({ rawTable }) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.2);

  const rows = rawTable
    .trim()
    .split(/\r?\n/)
    .map((r) => r.trim())
    .filter(Boolean)
    .map((r) =>
      r
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split(/\s*\|\s*/)
        .map((c) => c.trim())
    );

  if (rows.length === 0) return null;

  const renderTable = (extraClass = '') => (
    <table
      className={`math-table-box mx-auto border-collapse bg-white text-slate-900 rounded-lg overflow-hidden shadow-md border-2 border-slate-700 text-sm sm:text-base ${extraClass}`}
    >
      <tbody>
        {rows.map((cells, rIdx) => (
          <tr
            key={rIdx}
            className={
              rIdx === 0
                ? 'bg-[#e8eff8] font-bold border-b-2 border-slate-700'
                : 'bg-white border-b border-slate-300 last:border-b-0'
            }
          >
            {cells.map((cell, cIdx) => (
              <td
                key={cIdx}
                className={`px-3 sm:px-4 py-2.5 text-center align-middle text-slate-900 ${
                  cIdx === 0
                    ? 'font-bold bg-[#f1f5fa] border-r-2 border-slate-700 whitespace-nowrap'
                    : 'font-semibold border-r border-slate-300 last:border-r-0'
                }`}
              >
                <MathRenderer content={cell} className="text-slate-900" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <>
      <span className="block my-3 max-w-full">
        <span className="flex justify-end mb-1">
          <button
            type="button"
            onClick={() => {
              setZoomScale(1.2);
              setIsZoomOpen(true);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-950/90 hover:bg-sky-900 border border-sky-800/80 text-cyan-300 text-[11px] font-bold transition-colors select-none font-sans"
            title="Phóng to bảng số liệu để xem rõ hơn"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Phóng to bảng</span>
          </button>
        </span>
        <span
          onClick={() => {
            setZoomScale(1.2);
            setIsZoomOpen(true);
          }}
          className="block overflow-x-auto max-w-full cursor-zoom-in"
          title="Chạm để phóng to bảng số liệu"
        >
          {renderTable()}
        </span>
      </span>

      {isZoomOpen && (
        <span
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6 font-sans"
          onClick={() => setIsZoomOpen(false)}
        >
          <span
            className="w-full max-w-5xl max-h-[90vh] bg-[#071126] border border-sky-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="flex items-center justify-between gap-2 px-4 py-3 border-b border-sky-900 bg-[#0b1739] flex-wrap">
              <span className="text-xs sm:text-sm font-extrabold text-cyan-300">
                Xem phóng to bảng số liệu
              </span>
              <span className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.max(0.8, Number((s - 0.2).toFixed(2))))}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-200 text-xs font-bold"
                  title="Thu nhỏ"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="min-w-[50px] text-center text-xs font-mono font-bold text-amber-300">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.min(2.2, Number((s + 0.2).toFixed(2))))}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-200 text-xs font-bold"
                  title="Phóng to thêm"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-200 text-xs font-bold"
                  title="Đặt lại 100%"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold inline-flex items-center gap-1 ml-1"
                >
                  <X className="w-4 h-4" />
                  <span>Đóng</span>
                </button>
              </span>
            </span>

            <span className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center bg-slate-950/70">
              <span
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'center center',
                  transition: 'transform 120ms ease-out',
                }}
                className="inline-block"
              >
                {renderTable('text-base sm:text-lg')}
              </span>
            </span>
          </span>
        </span>
      )}
    </>
  );
});

const ZoomableInlineImage: React.FC<{ src: string }> = React.memo(({ src }) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.25);

  return (
    <>
      <span className="block my-3 p-2.5 sm:p-3.5 rounded-xl bg-white border border-sky-800/60 shadow-md max-w-lg mx-auto text-center">
        <img
          src={src}
          alt="Hình vẽ đề toán"
          onClick={() => {
            setZoomScale(1.25);
            setIsZoomOpen(true);
          }}
          className="max-w-full max-h-[320px] w-auto h-auto mx-auto object-contain rounded cursor-zoom-in"
          title="Chạm để phóng to hình vẽ"
          loading="lazy"
        />
      </span>
      {isZoomOpen && (
        <span
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6 font-sans"
          onClick={() => setIsZoomOpen(false)}
        >
          <span
            className="w-full max-w-5xl max-h-[90vh] bg-[#071126] border border-sky-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="flex items-center justify-between gap-2 px-4 py-3 border-b border-sky-900 bg-[#0b1739] flex-wrap">
              <span className="text-xs sm:text-sm font-extrabold text-cyan-300">
                Xem phóng to hình vẽ
              </span>
              <span className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.max(0.75, Number((s - 0.25).toFixed(2))))}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-200 text-xs font-bold"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="min-w-[50px] text-center text-xs font-mono font-bold text-amber-300">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => Math.min(2.5, Number((s + 0.25).toFixed(2))))}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-200 text-xs font-bold"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale(1)}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-800 text-sky-200 text-xs font-bold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-bold inline-flex items-center gap-1 ml-1"
                >
                  <X className="w-4 h-4" />
                  <span>Đóng</span>
                </button>
              </span>
            </span>
            <span className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-slate-950/70">
              <span
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'center center',
                  transition: 'transform 120ms ease-out',
                }}
                className="bg-white p-3 rounded-xl shadow-2xl inline-block"
              >
                <img
                  src={src}
                  alt="Hình vẽ phóng to"
                  className="max-w-full max-h-[65vh] w-auto h-auto object-contain"
                />
              </span>
            </span>
          </span>
        </span>
      )}
    </>
  );
});

/**
 * Phân tách xuống dòng và định dạng **in đậm** an toàn ngay cả khi bọc qua công thức $...$
 * (Không dùng regex lookbehind để tương thích 100% với iOS Safari cũ trên iPhone 8/X/XS Max)
 */
function applyInlineBold(rawParts: MathPart[]): MathPart[] {
  const expanded: MathPart[] = [];
  for (const part of rawParts) {
    if (part.type === 'text') {
      const lines = part.value.split('\n');
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].length > 0) {
          expanded.push({ type: 'text', value: lines[i] });
        }
        if (i < lines.length - 1) {
          expanded.push({ type: 'newline', value: '\n' });
        }
      }
    } else {
      expanded.push(part);
    }
  }

  const result: MathPart[] = [];
  const isBlockBoundary = (t: MathPart['type']) =>
    t === 'newline' || t === 'block-math' || t === 'tikz' || t === 'image' || t === 'table';

  const flushRun = (run: MathPart[]) => {
    if (run.length === 0) return;

    type RunToken =
      | { kind: 'marker' }
      | { kind: 'part'; part: MathPart };

    const tokens: RunToken[] = [];
    let markerCount = 0;

    for (const item of run) {
      if (item.type === 'text' && item.value.indexOf('**') !== -1) {
        const pieces = item.value.split('**');
        for (let i = 0; i < pieces.length; i++) {
          if (pieces[i].length > 0) {
            tokens.push({ kind: 'part', part: { type: 'text', value: pieces[i] } });
          }
          if (i < pieces.length - 1) {
            tokens.push({ kind: 'marker' });
            markerCount++;
          }
        }
      } else {
        tokens.push({ kind: 'part', part: item });
      }
    }

    const usableMarkers = Math.floor(markerCount / 2) * 2;
    let seenMarkers = 0;
    let isBold = false;

    for (const tok of tokens) {
      if (tok.kind === 'marker') {
        if (seenMarkers < usableMarkers) {
          isBold = !isBold;
          seenMarkers++;
        } else {
          result.push({ type: 'text', value: '**', bold: isBold });
        }
      } else {
        result.push(isBold ? { ...tok.part, bold: true } : tok.part);
      }
    }
  };

  let currentRun: MathPart[] = [];
  for (const item of expanded) {
    if (isBlockBoundary(item.type)) {
      flushRun(currentRun);
      currentRun = [];
      result.push(item);
    } else {
      currentRun.push(item);
    }
  }
  flushRun(currentRun);

  return result;
}

export const MathRenderer: React.FC<MathRendererProps> = React.memo(({
  content,
  className = '',
}) => {
  const renderedContent = useMemo<MathPart[]>(() => {
    if (!content) return [];

    const normalized = preprocessRawMathContent(content);
    const parts: MathPart[] = [];

    const regex =
      /\[HÌNH_VẼ:([^\]]+)\]|\[BẢNG_TOÁN\]([\s\S]*?)\[\/BẢNG_TOÁN\]|(\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\})|\$\$([\s\S]*?)\$\$|\$([\s\S]+?)\$/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(normalized)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          value: normalized.substring(lastIndex, match.index),
        });
      }

      if (match[1] !== undefined) {
        parts.push({
          type: 'image',
          value: match[1].trim(),
        });
      } else if (match[2] !== undefined) {
        parts.push({
          type: 'table',
          value: match[2].trim(),
        });
      } else if (match[3] !== undefined) {
        parts.push({
          type: 'tikz',
          value: match[3],
        });
      } else if (match[4] !== undefined) {
        parts.push({
          type: 'block-math',
          value: match[4],
        });
      } else if (match[5] !== undefined) {
        parts.push({
          type: 'inline-math',
          value: match[5],
        });
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < normalized.length) {
      parts.push({
        type: 'text',
        value: normalized.substring(lastIndex),
      });
    }

    return applyInlineBold(parts);
  }, [content]);

  return (
    <span
      className={`leading-relaxed font-times break-words max-w-full ${className}`}
      style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
    >
      {renderedContent.map((part, index) => {
        if (part.type === 'newline') {
          return <br key={index} />;
        }

        if (part.type === 'image') {
          return <ZoomableInlineImage key={index} src={part.value} />;
        }

        if (part.type === 'table') {
          return <MathTableBlock key={index} rawTable={part.value} />;
        }

        if (part.type === 'tikz') {
          return (
            <span key={index} className="block my-2 max-w-full overflow-x-auto">
              <TikzFigure type="custom" tikzCode={part.value} />
            </span>
          );
        }

        if (part.type === 'text') {
          return part.bold ? (
            <strong key={index} className="font-bold">
              {part.value}
            </strong>
          ) : (
            <React.Fragment key={index}>{part.value}</React.Fragment>
          );
        }

        const isDisplay = part.type === 'block-math';
        const cleanMath = sanitizeLatexFormula(part.value);
        const formulaToRender =
          !isDisplay && /\\(?:max|min|lim|sup|inf|sum|prod|frac|int|binom)\b/.test(cleanMath)
            ? `\\displaystyle ${cleanMath}`
            : cleanMath;

        try {
          const html = katex.renderToString(formulaToRender, {
            displayMode: isDisplay,
            throwOnError: false,
            errorColor: 'currentColor',
            strict: false,
            trust: true,
            macros: KATEX_MACROS,
            output: 'htmlAndMathml',
          });

          return isDisplay ? (
            <span
              key={index}
              className="block my-2 text-center overflow-x-auto max-w-full py-1 font-math"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <span
              key={index}
              className={`inline-math mx-0.5 align-baseline max-w-full ${part.bold ? 'font-bold' : ''}`}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return (
            <code
              key={index}
              className="text-amber-300 bg-amber-950/50 px-1 py-0.5 rounded text-sm font-mono break-all"
            >
              ${cleanMath}$
            </code>
          );
        }
      })}
    </span>
  );
});
