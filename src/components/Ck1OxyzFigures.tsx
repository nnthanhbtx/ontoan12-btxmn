import React from 'react';

const MATH_SERIF = '"Times New Roman", Times, "KaTeX_Main", "Computer Modern Serif", Georgia, serif';

interface Pt2 {
  x: number;
  y: number;
}

/**
 * Phép chiếu song song chuẩn SGK Hình học không gian & Oxyz:
 * Trục Ox hướng ra trước - chếch trái xuống, Oy hướng sang phải, Oz hướng thẳng đứng lên trên.
 */
function makeOxyzProjector(
  ox: number,
  oy: number,
  sx: number,
  sy: number,
  sz: number,
  xAngleDeg = 142
) {
  const rad = (xAngleDeg * Math.PI) / 180;
  const dx = Math.cos(rad); // âm (sang trái)
  const dy = Math.sin(rad); // dương (xuống dưới)
  return (x: number, y: number, z: number): Pt2 => ({
    x: Number((ox + x * sx * dx + y * sy).toFixed(1)),
    y: Number((oy + x * sx * dy - z * sz).toFixed(1)),
  });
}

/**
 * Vẽ ký hiệu góc vuông 3D chuẩn phép chiếu song song tại đỉnh V theo hai hướng hướng về P1 và P2
 */
function rightAnglePath(V: Pt2, P1: Pt2, P2: Pt2, len = 10): string {
  const v1x = P1.x - V.x;
  const v1y = P1.y - V.y;
  const l1 = Math.hypot(v1x, v1y) || 1;
  const u1x = (v1x / l1) * len;
  const u1y = (v1y / l1) * len;

  const v2x = P2.x - V.x;
  const v2y = P2.y - V.y;
  const l2 = Math.hypot(v2x, v2y) || 1;
  const u2x = (v2x / l2) * len;
  const u2y = (v2y / l2) * len;

  const a = { x: V.x + u1x, y: V.y + u1y };
  const c = { x: V.x + u1x + u2x, y: V.y + u1y + u2y };
  const b = { x: V.x + u2x, y: V.y + u2y };

  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${c.x.toFixed(1)} ${c.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

function pts(list: Pt2[]): string {
  return list.map((p) => `${p.x},${p.y}`).join(' ');
}

export function renderCk1OxyzSvg(type?: string): React.ReactNode | null {
  switch (type) {
    /* =====================================================================
       1. ĐỀ CK1 01 - PHẦN I - CÂU 5: Tứ diện ABCD, G là trọng tâm tam giác BCD
       ===================================================================== */
    case 'ck1_d1_p1_q5': {
      const A: Pt2 = { x: 185, y: 34 };
      const B: Pt2 = { x: 66, y: 174 };
      const C: Pt2 = { x: 218, y: 214 };
      const D: Pt2 = { x: 334, y: 156 };
      const M: Pt2 = { x: (C.x + D.x) / 2, y: (C.y + D.y) / 2 }; // trung điểm CD
      const G: Pt2 = {
        x: Number(((B.x + C.x + D.x) / 3).toFixed(1)),
        y: Number(((B.y + C.y + D.y) / 3).toFixed(1)),
      };

      return (
        <svg viewBox="0 0 400 245" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1d1q5-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1d1q5-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          <polygon points={pts([B, C, D])} fill="#eff6ff" fillOpacity="0.6" />
          {/* Cạnh khuất BD và trung tuyến BM */}
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={B.x} y1={B.y} x2={M.x} y2={M.y} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Các cạnh đáy nhìn thấy */}
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#0f172a" strokeWidth="1.8" />

          {/* Các vectơ a, b, c */}
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#1d4ed8" strokeWidth="2.1" markerEnd="url(#ck1d1q5-blue)" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#1d4ed8" strokeWidth="2.1" markerEnd="url(#ck1d1q5-blue)" />
          <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#1d4ed8" strokeWidth="2.1" markerEnd="url(#ck1d1q5-blue)" />

          {/* Vectơ AG (khuất trong tứ diện) */}
          <line x1={A.x} y1={A.y} x2={G.x} y2={G.y} stroke="#dc2626" strokeWidth="2.2" strokeDasharray="6 3" markerEnd="url(#ck1d1q5-red)" />

          {[A, B, C, D].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}
          <circle cx={G.x} cy={G.y} r="3.8" fill="#dc2626" />

          <text x={A.x - 6} y={A.y - 10} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 18} y={B.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x - 4} y={C.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">C</text>
          <text x={D.x + 10} y={D.y + 5} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">D</text>
          <text x={G.x - 22} y={G.y + 16} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">G</text>

          {/* Nhãn vectơ a, b, c */}
          <text x="108" y="102" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">a⃗</text>
          <text x="206" y="128" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">b⃗</text>
          <text x="272" y="92" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">c⃗</text>
        </svg>
      );
    }

    /* =====================================================================
       2. ĐỀ CK1 01 - PHẦN I - CÂU 6: Hình hộp ABCD.A'B'C'D', vectơ AD
       ===================================================================== */
    case 'ck1_d1_p1_q6': {
      const proj = makeOxyzProjector(145, 165, 36, 46, 38, 145);
      const A = proj(3, 0, 0);
      const B = proj(3, 3.6, 0);
      const C = proj(0, 3.6, 0);
      const D = proj(0, 0, 0);
      const A1 = proj(3.3, 0.5, 2.8);
      const B1 = proj(3.3, 4.1, 2.8);
      const C1 = proj(0.3, 4.1, 2.8);
      const D1 = proj(0.3, 0.5, 2.8);

      return (
        <svg viewBox="0 0 400 255" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1d1q6-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* Các cạnh khuất */}
          <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={D.x} y1={D.y} x2={D1.x} y2={D1.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />

          {/* Vectơ AD (khuất nhưng nổi bật) */}
          <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#dc2626" strokeWidth="2.4" strokeDasharray="6 3" markerEnd="url(#ck1d1q6-red)" />

          {/* Các cạnh nhìn thấy */}
          <polyline points={pts([A, B, C, C1, D1, A1, A])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <polyline points={pts([A1, B1, C1])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke="#0f172a" strokeWidth="1.8" />

          {[A, B, C, D, A1, B1, C1, D1].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3" fill="#0f172a" />
          ))}

          <text x={A.x - 16} y={A.y + 14} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 2} y={B.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 8} y={C.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={D.x - 18} y={D.y - 4} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">D</text>
          <text x={A1.x - 20} y={A1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A&apos;</text>
          <text x={B1.x + 6} y={B1.y + 14} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B&apos;</text>
          <text x={C1.x + 8} y={C1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C&apos;</text>
          <text x={D1.x - 8} y={D1.y - 10} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">D&apos;</text>
        </svg>
      );
    }

    /* =====================================================================
       3. ĐỀ CK1 01 - PHẦN I - CÂU 7: Hình lăng trụ ABC.A'B'C', vectơ C'B
       ===================================================================== */
    case 'ck1_d1_p1_q7': {
      const A: Pt2 = { x: 88, y: 196 };
      const B: Pt2 = { x: 205, y: 226 };
      const C: Pt2 = { x: 312, y: 184 };
      const dx = 18;
      const dy = -126;
      const A1: Pt2 = { x: A.x + dx, y: A.y + dy };
      const B1: Pt2 = { x: B.x + dx, y: B.y + dy };
      const C1: Pt2 = { x: C.x + dx, y: C.y + dy };

      return (
        <svg viewBox="0 0 400 255" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1d1q7-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          <polygon points={pts([A1, B1, C1])} fill="#eff6ff" fillOpacity="0.6" />
          {/* Cạnh đáy khuất AC */}
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Cạnh nhìn thấy */}
          <polyline points={pts([A, B, C])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <polygon points={pts([A1, B1, C1])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1={A.x} y1={A.y} x2={A1.x} y2={A1.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={C.x} y1={C.y} x2={C1.x} y2={C1.y} stroke="#0f172a" strokeWidth="1.8" />

          {/* Vectơ C'B */}
          <line x1={C1.x} y1={C1.y} x2={B.x} y2={B.y} stroke="#dc2626" strokeWidth="2.3" markerEnd="url(#ck1d1q7-red)" />

          {[A, B, C, A1, B1, C1].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}

          <text x={A.x - 18} y={A.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 5} y={B.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 9} y={C.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={A1.x - 20} y={A1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A&apos;</text>
          <text x={B1.x - 2} y={B1.y + 16} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B&apos;</text>
          <text x={C1.x + 8} y={C1.y - 4} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C&apos;</text>
        </svg>
      );
    }

    /* =====================================================================
       4. ĐỀ CK1 01 - PHẦN II - CÂU 2: MÔ HÌNH NGÔI NHÀ TRONG HỆ TRỤC Oxyz
          O(0;0;0), A(6;0;0), B(6;8;0), C(0;8;0)
          E(0;0;4), F(6;0;4), G(6;8;4), H (ẩn tọa độ để không lộ đáp án ý a)
          Nóc nhà PQ: P(3;0;6), Q(3;8;6)
       ===================================================================== */
    case 'ck1_d1_p2_q2': {
      // Phép chiếu chính xác 100% theo tọa độ (x, y, z)
      const proj = makeOxyzProjector(192, 196, 18.5, 22, 23, 140);
      const O = proj(0, 0, 0);
      const A = proj(6, 0, 0);
      const B = proj(6, 8, 0);
      const C = proj(0, 8, 0);
      const E = proj(0, 0, 4);
      const F = proj(6, 0, 4);
      const G = proj(6, 8, 4);
      const H = proj(0, 8, 4);
      const P = proj(3, 0, 6);
      const Q = proj(3, 8, 6);

      const xEnd = proj(8.0, 0, 0);
      const yEnd = proj(0, 11.2, 0);
      const zEnd = proj(0, 0, 7.6);

      return (
        <svg viewBox="0 0 480 325" className="w-full max-w-lg mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1house-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Tô màu nhẹ nền nhà, hai mái nhà để học sinh hình dung rõ hình khối 3D */}
          <polygon points={pts([O, A, B, C])} fill="#e2e8f0" fillOpacity="0.45" />
          {/* Mái nhà sau PQHE */}
          <polygon points={pts([P, Q, H, E])} fill="#fed7aa" fillOpacity="0.45" />
          {/* Mái nhà trước PQGF */}
          <polygon points={pts([P, Q, G, F])} fill="#fb923c" fillOpacity="0.32" />
          {/* Mặt đầu hồi phải QGH */}
          <polygon points={pts([Q, G, H])} fill="#bae6fd" fillOpacity="0.35" />

          {/* Các tia trục Oxyz (đoạn nằm trong/sau nhà vẽ nét đứt, phần nhô ra vẽ nét liền) */}
          <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={A.x} y1={A.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1house-arr)" />

          <line x1={O.x} y1={O.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={C.x} y1={C.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1house-arr)" />

          <line x1={O.x} y1={O.y} x2={E.x} y2={E.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={E.x} y1={E.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1house-arr)" />

          {/* Các cạnh khuất bên trong ngôi nhà */}
          <line x1={E.x} y1={E.y} x2={H.x} y2={H.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={P.x} y1={P.y} x2={E.x} y2={E.y} stroke="#0284c7" strokeWidth="1.8" strokeDasharray="6 3" />

          {/* Các cạnh nhìn thấy: tường trước ABGF, tường phải BCGH, mái nhà */}
          <polyline points={pts([A, B, C, H, G, F, A])} fill="none" stroke="#0f172a" strokeWidth="1.9" />
          <line x1={B.x} y1={B.y} x2={G.x} y2={G.y} stroke="#0f172a" strokeWidth="1.9" />
          {/* Hai mái nhà và nóc PQ */}
          <line x1={P.x} y1={P.y} x2={F.x} y2={F.y} stroke="#0f172a" strokeWidth="2" />
          <line x1={Q.x} y1={Q.y} x2={G.x} y2={G.y} stroke="#0f172a" strokeWidth="2" />
          <line x1={Q.x} y1={Q.y} x2={H.x} y2={H.y} stroke="#0f172a" strokeWidth="2" />
          <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke="#dc2626" strokeWidth="2.4" />

          {/* Đỉnh nhà */}
          {[O, A, B, C, E, F, G, H].map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r="3.2" fill="#0f172a" />
          ))}
          {[P, Q].map((pt, i) => (
            <circle key={`r${i}`} cx={pt.x} cy={pt.y} r="3.6" fill="#dc2626" />
          ))}

          {/* Nhãn trục tọa độ */}
          <text x={xEnd.x - 14} y={xEnd.y + 14} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 5} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">z</text>

          {/* Nhãn đỉnh đúng đề bài (KHÔNG ghi tọa độ điểm H để giữ tính khách quan ý a) */}
          <text x={O.x + 6} y={O.y + 15} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">O(0;0;0)</text>
          <text x={A.x - 62} y={A.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">A(6;0;0)</text>
          <text x={B.x - 24} y={B.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">B(6;8;0)</text>
          <text x={C.x + 2} y={C.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">C(0;8;0)</text>

          <text x={E.x - 60} y={E.y - 2} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">E(0;0;4)</text>
          <text x={F.x - 62} y={F.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">F(6;0;4)</text>
          <text x={G.x + 8} y={G.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">G(6;8;4)</text>
          <text x={H.x + 10} y={H.y + 4} fill="#0369a1" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">H</text>

          <text x={P.x - 64} y={P.y - 8} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">P(3;0;6)</text>
          <text x={Q.x + 6} y={Q.y - 8} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">Q(3;8;6)</text>
        </svg>
      );
    }

    /* =====================================================================
       5. ĐỀ CK1 01 - PHẦN III - CÂU 2: Máy bay A(1000;400;10) -> B(a;b;c) (30') -> C(1800;800;14) (10')
       ===================================================================== */
    case 'ck1_d1_p3_q2': {
      const proj = makeOxyzProjector(105, 196, 1.0, 1.0, 1.0, 145);
      const O = proj(0, 0, 0);
      const xEnd = proj(88, 0, 0);
      const yEnd = proj(0, 290, 0);
      const zEnd = proj(0, 0, 165);

      // Tọa độ hiển thị theo đúng tỉ lệ thời gian AB : BC = 30 : 10 = 3 : 1
      const A = proj(30, 80, 68);
      const C = proj(74, 248, 124);
      const B: Pt2 = {
        x: Number((A.x + 0.75 * (C.x - A.x)).toFixed(1)),
        y: Number((A.y + 0.75 * (C.y - A.y)).toFixed(1)),
      };
      const A0 = proj(30, 80, 0);
      const C0 = proj(74, 248, 0);
      const B0: Pt2 = {
        x: Number((A0.x + 0.75 * (C0.x - A0.x)).toFixed(1)),
        y: Number((A0.y + 0.75 * (C0.y - A0.y)).toFixed(1)),
      };

      return (
        <svg viewBox="0 0 430 276" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1air1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="ck1air1-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#0284c7" />
            </marker>
          </defs>

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1air1-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1air1-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1air1-arr)" />

          {/* Chiếu xuống (Oxy) */}
          <line x1={A.x} y1={A.y} x2={A0.x} y2={A0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={B.x} y1={B.y} x2={B0.x} y2={B0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={C.x} y1={C.y} x2={C0.x} y2={C0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={A0.x} y1={A0.y} x2={C0.x} y2={C0.y} stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="5 3" />

          {/* Đường bay thẳng đều A -> B -> C */}
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#ck1air1-blue)" />
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#dc2626" strokeWidth="2.6" />

          <circle cx={O.x} cy={O.y} r="3" fill="#0f172a" />
          <circle cx={A.x} cy={A.y} r="4" fill="#0284c7" />
          <circle cx={B.x} cy={B.y} r="4.2" fill="#dc2626" />
          <circle cx={C.x} cy={C.y} r="4" fill="#0f172a" />

          <text x={O.x - 16} y={O.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 10} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={A.x - 42} y={A.y - 12} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">A(1000; 400; 10)</text>
          <text x={B.x - 74} y={B.y - 12} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">B(a; b; c)</text>
          <text x={C.x - 8} y={C.y - 20} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">C(1800; 800; 14)</text>

          <text x={(A.x + B.x) / 2 - 12} y={(A.y + B.y) / 2 + 16} fill="#0369a1" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">30 phút</text>
          <text x={(B.x + C.x) / 2 + 4} y={(B.y + C.y) / 2 + 16} fill="#b91c1c" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">10 phút</text>
        </svg>
      );
    }

    /* =====================================================================
       6. ĐỀ CK1 01 - PHẦN IV - CÂU 2: Máy bay M(1200;400;10) -> N(a;b;c) (20') -> Q(1500;700;16) (10')
       ===================================================================== */
    case 'ck1_d1_p4_q2': {
      const proj = makeOxyzProjector(105, 196, 1.0, 1.0, 1.0, 145);
      const O = proj(0, 0, 0);
      const xEnd = proj(88, 0, 0);
      const yEnd = proj(0, 290, 0);
      const zEnd = proj(0, 0, 165);

      // Tỉ lệ thời gian MN : NQ = 20 : 10 = 2 : 1
      const M = proj(30, 80, 62);
      const Q = proj(74, 246, 128);
      const N: Pt2 = {
        x: Number((M.x + (2 / 3) * (Q.x - M.x)).toFixed(1)),
        y: Number((M.y + (2 / 3) * (Q.y - M.y)).toFixed(1)),
      };
      const M0 = proj(30, 80, 0);
      const Q0 = proj(74, 246, 0);
      const N0: Pt2 = {
        x: Number((M0.x + (2 / 3) * (Q0.x - M0.x)).toFixed(1)),
        y: Number((M0.y + (2 / 3) * (Q0.y - M0.y)).toFixed(1)),
      };

      return (
        <svg viewBox="0 0 430 276" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1air2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="ck1air2-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#0284c7" />
            </marker>
          </defs>

          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1air2-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1air2-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1air2-arr)" />

          <line x1={M.x} y1={M.y} x2={M0.x} y2={M0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={N.x} y1={N.y} x2={N0.x} y2={N0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={Q.x} y1={Q.y} x2={Q0.x} y2={Q0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={M0.x} y1={M0.y} x2={Q0.x} y2={Q0.y} stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="5 3" />

          <line x1={M.x} y1={M.y} x2={N.x} y2={N.y} stroke="#0284c7" strokeWidth="2.6" markerEnd="url(#ck1air2-blue)" />
          <line x1={N.x} y1={N.y} x2={Q.x} y2={Q.y} stroke="#dc2626" strokeWidth="2.6" />

          <circle cx={O.x} cy={O.y} r="3" fill="#0f172a" />
          <circle cx={M.x} cy={M.y} r="4" fill="#0284c7" />
          <circle cx={N.x} cy={N.y} r="4.2" fill="#dc2626" />
          <circle cx={Q.x} cy={Q.y} r="4" fill="#0f172a" />

          <text x={O.x - 16} y={O.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 10} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={M.x - 42} y={M.y - 12} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">M(1200; 400; 10)</text>
          <text x={N.x - 72} y={N.y - 10} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">N(a; b; c)</text>
          <text x={Q.x - 10} y={Q.y - 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">Q(1500; 700; 16)</text>

          <text x={(M.x + N.x) / 2 - 12} y={(M.y + N.y) / 2 + 16} fill="#0369a1" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">20 phút</text>
          <text x={(N.x + Q.x) / 2 - 4} y={(N.y + Q.y) / 2 + 16} fill="#b91c1c" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">10 phút</text>
        </svg>
      );
    }

    /* =====================================================================
       7. ĐỀ CK1 02 - PHẦN I - CÂU 7: Tàu ngầm lặn từ O theo vectơ u = (1; -2; -2), quãng đường 450 m
       ===================================================================== */
    case 'ck1_d2_p1_q7': {
      // Chọn O ở giữa-trên để thể hiện rõ cả y < 0 (sang trái) và z < 0 (xuống dưới mặt nước)
      const proj = makeOxyzProjector(240, 108, 42, 42, 42, 145);
      const O = proj(0, 0, 0);
      const xEnd = proj(2.2, 0, 0);
      const yEnd = proj(0, 2.8, 0);
      const zEnd = proj(0, 0, 2.0);
      // Mặt nước biển (Oxy) hình bình hành quanh O
      const W1 = proj(-1.4, -3.2, 0);
      const W2 = proj(2.0, -3.2, 0);
      const W3 = proj(2.0, 2.4, 0);
      const W4 = proj(-1.4, 2.4, 0);

      // Vị trí tàu ngầm M tỉ lệ với u = (1; -2; -2) -> lấy M = (1; -2; -2)
      const M = proj(1, -2, -2);
      const H = proj(1, -2, 0); // hình chiếu của M lên mặt nước biển (Oxy)
      const U = proj(0.42, -0.84, -0.84); // vectơ u chỉ hướng

      return (
        <svg viewBox="0 0 430 268" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1sub-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="ck1sub-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* Mặt nước biển (Oxy) */}
          <polygon points={pts([W1, W2, W3, W4])} fill="#bae6fd" fillOpacity="0.48" stroke="#0284c7" strokeWidth="1.2" />
          <text x="305" y="138" fill="#0369a1" fontFamily={MATH_SERIF} fontSize="12" fontStyle="italic">Mặt nước (Oxy)</text>

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1sub-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1sub-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1sub-arr)" />

          {/* Quỹ đạo lặn OM = 450 m và vectơ hướng u */}
          <line x1={O.x} y1={O.y} x2={M.x} y2={M.y} stroke="#0f172a" strokeWidth="2.1" strokeDasharray="6 3" />
          <line x1={O.x} y1={O.y} x2={U.x} y2={U.y} stroke="#1d4ed8" strokeWidth="2.6" markerEnd="url(#ck1sub-blue)" />

          {/* Độ sâu MH vuông góc mặt nước biển */}
          <line x1={M.x} y1={M.y} x2={H.x} y2={H.y} stroke="#dc2626" strokeWidth="2.2" />
          <line x1={O.x} y1={O.y} x2={H.x} y2={H.y} stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 3" />
          <path d={rightAnglePath(H, O, M, 9)} fill="none" stroke="#dc2626" strokeWidth="1.4" />

          <circle cx={O.x} cy={O.y} r="3.4" fill="#0f172a" />
          <circle cx={H.x} cy={H.y} r="3.2" fill="#dc2626" />
          <circle cx={M.x} cy={M.y} r="4.5" fill="#1d4ed8" />

          <text x={O.x + 8} y={O.y - 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 14} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={U.x + 8} y={U.y + 14} fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">u⃗ = (1; −2; −2)</text>
          <text x={M.x + 10} y={M.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">M (OM = 450 m)</text>
          <text x={H.x - 16} y={H.y - 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">H</text>
          <text x={H.x - 56} y={(H.y + M.y) / 2 + 4} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontWeight="bold">Độ sâu = ?</text>
        </svg>
      );
    }

    /* =====================================================================
       8. ĐỀ CK1 02 - PHẦN I - CÂU 8: Tứ diện ABCD, M trung điểm BC, N trung điểm AC
       ===================================================================== */
    case 'ck1_d2_p1_q8': {
      const A: Pt2 = { x: 185, y: 32 };
      const B: Pt2 = { x: 68, y: 178 };
      const C: Pt2 = { x: 222, y: 214 };
      const D: Pt2 = { x: 334, y: 158 };
      const M: Pt2 = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
      const N: Pt2 = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };

      return (
        <svg viewBox="0 0 400 245" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <polyline points={pts([A, B, C, D, A])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#0f172a" strokeWidth="1.8" />

          {/* Đường trung bình MN và trung tuyến AM */}
          <line x1={M.x} y1={M.y} x2={N.x} y2={N.y} stroke="#0284c7" strokeWidth="1.9" />
          <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />

          {[A, B, C, D].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}
          <circle cx={M.x} cy={M.y} r="3.8" fill="#dc2626" />
          <circle cx={N.x} cy={N.y} r="3.8" fill="#0284c7" />

          <text x={A.x - 6} y={A.y - 10} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 18} y={B.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x - 4} y={C.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">C</text>
          <text x={D.x + 10} y={D.y + 5} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">D</text>
          <text x={M.x - 16} y={M.y + 18} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">M</text>
          <text x={N.x + 8} y={N.y + 4} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">N</text>
        </svg>
      );
    }

    /* =====================================================================
       9. ĐỀ CK1 02 - PHẦN II - CÂU 2: Hình lăng trụ ABC.A'B'C' tất cả cạnh bằng a,
          góc A'AB = 60°, góc A'AC = 120°, M trung điểm BC, N trên BB' với BN = 1/3 BB'
       ===================================================================== */
    case 'ck1_d2_p2_q2': {
      // Tọa độ 3D chính xác 100% thỏa mãn: |AB|=|AC|=|AA'|=1, góc(AB,AC)=60°, góc(AA',AB)=60°, góc(AA',AC)=120°
      // Chọn AB = (1, 0, 0), AC = (1/2, sqrt(3)/2, 0)
      // AA' = (u, v, w): u = cos60 = 0.5; 0.5*u + (sqrt(3)/2)*v = cos120 = -0.5 => v = -sqrt(3)/2
      // Kiểm tra u^2 + v^2 = 0.25 + 0.75 = 1? Wait: cos^2(60) + (-0.5 - 0.25)^2 / (3/4) = 0.25 + 0.75 = 1 => nằm cùng mp nếu góc 60+120=180 với BAC=60!
      // Biểu diễn hình học trực quan chuẩn lăng trụ xiên nghiêng về phía B (góc nhọn 60°) và tù về phía C (120°)
      const A: Pt2 = { x: 84, y: 210 };
      const B: Pt2 = { x: 204, y: 238 };
      const C: Pt2 = { x: 312, y: 196 };
      // Cạnh bên nghiêng về phía B (tạo góc nhọn với AB và góc tù với AC)
      const dx = 36;
      const dy = -124;
      const A1: Pt2 = { x: A.x + dx, y: A.y + dy };
      const B1: Pt2 = { x: B.x + dx, y: B.y + dy };
      const C1: Pt2 = { x: C.x + dx, y: C.y + dy };

      const M: Pt2 = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
      const N: Pt2 = {
        x: Number((B.x + (1 / 3) * (B1.x - B.x)).toFixed(1)),
        y: Number((B.y + (1 / 3) * (B1.y - B.y)).toFixed(1)),
      };

      return (
        <svg viewBox="0 0 420 272" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1pr2-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1pr2-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          <polygon points={pts([A1, B1, C1])} fill="#eff6ff" fillOpacity="0.6" />
          {/* Cạnh đáy khuất AC */}
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Các cạnh lăng trụ nhìn thấy */}
          <polyline points={pts([A, B, C])} fill="none" stroke="#0f172a" strokeWidth="1.9" />
          <polygon points={pts([A1, B1, C1])} fill="none" stroke="#0f172a" strokeWidth="1.9" />
          <line x1={A.x} y1={A.y} x2={A1.x} y2={A1.y} stroke="#0f172a" strokeWidth="1.9" />
          <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke="#0f172a" strokeWidth="1.9" />
          <line x1={C.x} y1={C.y} x2={C1.x} y2={C1.y} stroke="#0f172a" strokeWidth="1.9" />

          {/* Vectơ A'M (nét đứt trong lăng trụ) và C'N (nét liền trên mặt BCC'B') */}
          <line x1={A1.x} y1={A1.y} x2={M.x} y2={M.y} stroke="#dc2626" strokeWidth="2.1" strokeDasharray="6 3" markerEnd="url(#ck1pr2-red)" />
          <line x1={C1.x} y1={C1.y} x2={N.x} y2={N.y} stroke="#1d4ed8" strokeWidth="2.1" markerEnd="url(#ck1pr2-blue)" />

          {[A, B, C, A1, B1, C1].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}
          <circle cx={M.x} cy={M.y} r="3.8" fill="#dc2626" />
          <circle cx={N.x} cy={N.y} r="3.8" fill="#1d4ed8" />

          <text x={A.x - 18} y={A.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 6} y={B.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 10} y={C.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={A1.x - 20} y={A1.y - 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A&apos;</text>
          <text x={B1.x - 2} y={B1.y + 16} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B&apos;</text>
          <text x={C1.x + 10} y={C1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C&apos;</text>
          <text x={M.x + 6} y={M.y + 16} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">M</text>
          <text x={N.x - 18} y={N.y + 2} fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">N</text>

          {/* Chú thích góc và tỉ lệ đề cho */}
          <text x="16" y="34" fill="#334155" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic">∠A&apos;AB = 60°, ∠A&apos;AC = 120°</text>
          <text x="16" y="52" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic">BN = ⅓ BB&apos;; M là trung điểm BC</text>
        </svg>
      );
    }

    /* =====================================================================
       10. ĐỀ CK1 02 - PHẦN III - CÂU 1: Thuyền máy qua sông (v1 = 15 km/h ⊥ bờ, v2 = 8 km/h // bờ, s = 340 m)
       ===================================================================== */
    case 'ck1_d2_p3_q1': {
      return (
        <svg viewBox="0 0 430 225" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1boat-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
            <marker id="ck1boat-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#0284c7" />
            </marker>
            <marker id="ck1boat-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* Dòng sông giữa hai bờ song song */}
          <rect x="24" y="42" width="382" height="140" fill="#e0f2fe" fillOpacity="0.6" />
          <line x1="24" y1="42" x2="406" y2="42" stroke="#0f172a" strokeWidth="2.2" />
          <line x1="24" y1="182" x2="406" y2="182" stroke="#0f172a" strokeWidth="2.2" />

          {/* Hình chữ nhật hợp vận tốc */}
          <line x1="120" y1="42" x2="225" y2="42" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 3" />
          <line x1="225" y1="182" x2="225" y2="42" stroke="#64748b" strokeWidth="1.4" strokeDasharray="5 3" />

          {/* Góc vuông tại A */}
          <polyline points="120,168 134,168 134,182" fill="none" stroke="#0f172a" strokeWidth="1.4" />

          {/* Vectơ v_thuyền = 15 km/h (vuông góc bờ) */}
          <line x1="120" y1="182" x2="120" y2="46" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1boat-b)" />
          {/* Vectơ v_nước = 8 km/h (song song bờ) */}
          <line x1="120" y1="182" x2="221" y2="182" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#ck1boat-c)" />
          {/* Quỹ đạo thực tế 340 m */}
          <line x1="120" y1="182" x2="223" y2="45" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#ck1boat-r)" />

          <circle cx="120" cy="182" r="3.8" fill="#0f172a" />
          <circle cx="225" cy="42" r="3.8" fill="#dc2626" />

          <text x="112" y="202" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">A</text>
          <text x="220" y="32" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">B</text>
          <text x="34" y="114" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="13" fontWeight="bold">v₁ = 15 km/h</text>
          <text x="148" y="203" fill="#0284c7" fontFamily={MATH_SERIF} fontSize="13" fontWeight="bold">v₂ = 8 km/h</text>
          <text x="184" y="122" fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontWeight="bold">s = 340 m</text>
          <text x="320" y="116" fill="#0369a1" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic">Dòng nước →</text>
          <text x="34" y="32" fill="#334155" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">Bờ bên kia</text>
          <text x="28" y="202" fill="#334155" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">Bờ xuất phát</text>
        </svg>
      );
    }

    /* =====================================================================
       11. ĐỀ CK1 02 - PHẦN III - CÂU 4: Hình thang ABCD vuông tại A, B trong Oxyz
           A(1;1;2), B(3;2;0), C(5;0;1), S = 18, D(a;b;c)
       ===================================================================== */
    case 'ck1_d2_p3_q4': {
      // Đúng tỉ lệ hình học: AB = 3, BC = 3, AD = 9 (vẽ AD dài hơn BC trực quan mà không ghi số 9)
      const A: Pt2 = { x: 86, y: 184 };
      const B: Pt2 = { x: 86, y: 74 };
      const C: Pt2 = { x: 196, y: 74 };
      const D: Pt2 = { x: 342, y: 184 };

      return (
        <svg viewBox="0 0 430 235" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <polygon points={pts([A, B, C, D])} fill="#eff6ff" fillOpacity="0.7" stroke="#0f172a" strokeWidth="2.1" />
          {/* Góc vuông tại A và B */}
          <polyline points="86,168 102,168 102,184" fill="none" stroke="#dc2626" strokeWidth="1.6" />
          <polyline points="86,90 102,90 102,74" fill="none" stroke="#dc2626" strokeWidth="1.6" />

          {[A, B, C].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.6" fill="#0f172a" />
          ))}
          <circle cx={D.x} cy={D.y} r="4" fill="#dc2626" />

          <text x={A.x - 42} y={A.y + 20} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">A(1; 1; 2)</text>
          <text x={B.x - 42} y={B.y - 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">B(3; 2; 0)</text>
          <text x={C.x - 10} y={C.y - 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">C(5; 0; 1)</text>
          <text x={D.x - 24} y={D.y + 20} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">D(a; b; c)</text>

          <text x="160" y="140" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontWeight="bold">S = 18</text>
          <text x="242" y="114" fill="#475569" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic">AD ∥ BC (∠A = ∠B = 90°)</text>
        </svg>
      );
    }

    /* =====================================================================
       12. ĐỀ CK1 03 - PHẦN I - CÂU 5: Hình lập phương ABCD.A'B'C'D', tổng BA + BC + BB'
       ===================================================================== */
    case 'ck1_d3_p1_q5': {
      const proj = makeOxyzProjector(145, 168, 36, 42, 42, 142);
      const A = proj(3, 0, 0);
      const B = proj(3, 3, 0);
      const C = proj(0, 3, 0);
      const D = proj(0, 0, 0);
      const A1 = proj(3, 0, 3);
      const B1 = proj(3, 3, 3);
      const C1 = proj(0, 3, 3);
      const D1 = proj(0, 0, 3);

      return (
        <svg viewBox="0 0 400 260" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1d3q5-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* Cạnh khuất */}
          <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={D.x} y1={D.y} x2={D1.x} y2={D1.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />

          {/* Cạnh nhìn thấy */}
          <polyline points={pts([A, A1, D1, C1, C])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <polyline points={pts([A1, B1, C1])} fill="none" stroke="#0f172a" strokeWidth="1.8" />

          {/* Ba vectơ cùng gốc B: BA, BC, BB' */}
          <line x1={B.x} y1={B.y} x2={A.x} y2={A.y} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1d3q5-blue)" />
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1d3q5-blue)" />
          <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1d3q5-blue)" />

          {[A, B, C, D, A1, B1, C1, D1].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill={i === 1 ? '#dc2626' : '#0f172a'} />
          ))}

          <text x={A.x - 16} y={A.y + 14} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 2} y={B.y + 18} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 8} y={C.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={D.x - 16} y={D.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">D</text>
          <text x={A1.x - 20} y={A1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A&apos;</text>
          <text x={B1.x + 6} y={B1.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B&apos;</text>
          <text x={C1.x + 8} y={C1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C&apos;</text>
          <text x={D1.x - 6} y={D1.y - 10} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">D&apos;</text>
        </svg>
      );
    }

    /* =====================================================================
       13. ĐỀ CK1 03 - PHẦN I - CÂU 6: Hình chóp tứ giác đều S.ABCD tất cả cạnh bằng a,
           góc giữa hai vectơ SA và CD
       ===================================================================== */
    case 'ck1_d3_p1_q6': {
      const proj = makeOxyzProjector(196, 185, 58, 66, 62, 144);
      const A = proj(1.2, -1.2, 0);
      const B = proj(1.2, 1.2, 0);
      const C = proj(-1.2, 1.2, 0);
      const D = proj(-1.2, -1.2, 0);
      const O = proj(0, 0, 0);
      const S = proj(0, 0, 2.25);

      return (
        <svg viewBox="0 0 400 255" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1d3q6-red" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1d3q6-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          <polygon points={pts([A, B, C, D])} fill="#eff6ff" fillOpacity="0.5" />
          {/* Đường khuất: AD, SD, AC, BD, SO */}
          <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={S.x} y1={S.y} x2={D.x} y2={D.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={S.x} y1={S.y} x2={O.x} y2={O.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#cbd5e1" strokeWidth="1.1" strokeDasharray="4 3" />
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#cbd5e1" strokeWidth="1.1" strokeDasharray="4 3" />

          {/* Cạnh nhìn thấy */}
          <polyline points={pts([A, B, C])} fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1={S.x} y1={S.y} x2={B.x} y2={B.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={S.x} y1={S.y} x2={C.x} y2={C.y} stroke="#0f172a" strokeWidth="1.8" />

          {/* Hai vectơ SA và CD */}
          <line x1={S.x} y1={S.y} x2={A.x} y2={A.y} stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#ck1d3q6-red)" />
          <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#1d4ed8" strokeWidth="2.4" strokeDasharray="6 3" markerEnd="url(#ck1d3q6-blue)" />

          {[A, B, C, D, S].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}

          <text x={S.x - 5} y={S.y - 10} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="16" fontStyle="italic" fontWeight="bold">S</text>
          <text x={A.x - 16} y={A.y + 14} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x + 2} y={B.y + 16} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 8} y={C.y + 6} fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={D.x - 16} y={D.y - 4} fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">D</text>
          <text x="18" y="34" fill="#334155" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic">Tất cả các cạnh bằng a</text>
        </svg>
      );
    }

    /* =====================================================================
       14. ĐỀ CK1 03 - PHẦN II - CÂU 2: Cột ăng-ten OS với O(0;0;0), S(0;0;12),
           hai dây cáp néo đến A(5;0;0) và B(0;9;0)
       ===================================================================== */
    case 'ck1_d3_p2_q2': {
      const proj = makeOxyzProjector(152, 206, 17, 21, 13.5, 142);
      const O = proj(0, 0, 0);
      const S = proj(0, 0, 12);
      const A = proj(5, 0, 0);
      const B = proj(0, 9, 0);
      const xEnd = proj(7.2, 0, 0);
      const yEnd = proj(0, 11.2, 0);
      const zEnd = proj(0, 0, 14.2);

      // Mặt sân (Oxy)
      const F1 = proj(6.8, -1.0, 0);
      const F2 = proj(6.8, 10.6, 0);
      const F3 = proj(-1.4, 10.6, 0);
      const F4 = proj(-1.4, -1.0, 0);

      return (
        <svg viewBox="0 0 445 305" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1ant-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Mặt sân phẳng (Oxy) */}
          <polygon points={pts([F1, F2, F3, F4])} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1ant-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1ant-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1ant-arr)" />

          {/* Cột ăng-ten OS nổi bật */}
          <line x1={O.x} y1={O.y} x2={S.x} y2={S.y} stroke="#0f172a" strokeWidth="3.6" />
          {/* Ký hiệu vuông góc tại O */}
          <path d={rightAnglePath(O, B, S, 10)} fill="none" stroke="#475569" strokeWidth="1.3" />
          <path d={rightAnglePath(O, A, S, 10)} fill="none" stroke="#475569" strokeWidth="1.3" />

          {/* Hai dây cáp căng thẳng SA và SB */}
          <line x1={S.x} y1={S.y} x2={A.x} y2={A.y} stroke="#dc2626" strokeWidth="2.3" />
          <line x1={S.x} y1={S.y} x2={B.x} y2={B.y} stroke="#1d4ed8" strokeWidth="2.3" />
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="5 3" />

          <circle cx={O.x} cy={O.y} r="3.4" fill="#0f172a" />
          <circle cx={S.x} cy={S.y} r="4.2" fill="#0f172a" />
          <circle cx={A.x} cy={A.y} r="4" fill="#dc2626" />
          <circle cx={B.x} cy={B.y} r="4" fill="#1d4ed8" />

          <text x={O.x - 42} y={O.y - 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">O(0;0;0)</text>
          <text x={S.x + 8} y={S.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">S(0; 0; 12)</text>
          <text x={A.x - 58} y={A.y + 18} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">A(5; 0; 0)</text>
          <text x={B.x - 22} y={B.y + 20} fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">B(0; 9; 0)</text>

          <text x={xEnd.x - 14} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>
        </svg>
      );
    }

    /* =====================================================================
       15. ĐỀ CK1 03 - PHẦN III - CÂU 2: Đèn chùm trọng lượng 30 N treo bằng 3 dây
           hình chóp tam giác đều S.ABC, mỗi dây hợp phương thẳng đứng góc 30°
       ===================================================================== */
    case 'ck1_d3_p3_q2': {
      const S: Pt2 = { x: 196, y: 34 };
      const A: Pt2 = { x: 102, y: 170 };
      const B: Pt2 = { x: 204, y: 194 };
      const C: Pt2 = { x: 292, y: 164 };
      const O: Pt2 = {
        x: Number(((A.x + B.x + C.x) / 3).toFixed(1)),
        y: Number(((A.y + B.y + C.y) / 3).toFixed(1)),
      };
      const PEnd: Pt2 = { x: O.x, y: O.y + 58 };

      return (
        <svg viewBox="0 0 390 252" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1lamp-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
            <marker id="ck1lamp-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          {/* Trần nhà */}
          <line x1="130" y1="30" x2="262" y2="30" stroke="#334155" strokeWidth="2.5" />
          {/* Đèn chùm (mặt tròn/tam giác ABC) */}
          <ellipse cx={O.x} cy={O.y} rx="96" ry="22" fill="#fef3c7" fillOpacity="0.65" stroke="#d97706" strokeWidth="1.5" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#92400e" strokeWidth="1.2" strokeDasharray="5 3" />
          <polyline points={pts([A, B, C])} fill="none" stroke="#92400e" strokeWidth="1.4" />

          {/* Phương thẳng đứng SO */}
          <line x1={S.x} y1={S.y} x2={O.x} y2={O.y} stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Ba sợi dây SA, SB, SC và lực căng T hướng lên S */}
          <line x1={A.x} y1={A.y} x2={S.x} y2={S.y} stroke="#1d4ed8" strokeWidth="2" />
          <line x1={B.x} y1={B.y} x2={S.x} y2={S.y} stroke="#1d4ed8" strokeWidth="2" />
          <line x1={C.x} y1={C.y} x2={S.x} y2={S.y} stroke="#1d4ed8" strokeWidth="2" />
          {/* Mũi tên lực căng T trên dây SA và SC */}
          <line x1={A.x + 12} y1={A.y - 17} x2={A.x + 42} y2={A.y - 60} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1lamp-b)" />
          <line x1={C.x - 12} y1={C.y - 16} x2={C.x - 42} y2={C.y - 57} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1lamp-b)" />

          {/* Cung góc 30° giữa SO và SC */}
          <path d={`M ${S.x} ${S.y + 34} A 34 34 0 0 0 ${S.x + 20} ${S.y + 27}`} fill="none" stroke="#dc2626" strokeWidth="1.6" />
          <text x={S.x + 14} y={S.y + 52} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontWeight="bold">30°</text>

          {/* Trọng lực P = 30 N hướng xuống */}
          <line x1={O.x} y1={O.y} x2={PEnd.x} y2={PEnd.y} stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#ck1lamp-r)" />

          {[S, A, B, C, O].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}

          <text x={S.x - 5} y={S.y - 10} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">S</text>
          <text x={A.x - 16} y={A.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x + 6} y={B.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 10} y={C.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={O.x - 16} y={O.y + 14} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>

          <text x="108" y="102" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">T</text>
          <text x="266" y="102" fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">T</text>
          <text x={PEnd.x + 10} y={PEnd.y - 4} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">P⃗ (30 N)</text>
        </svg>
      );
    }

    /* =====================================================================
       16. ĐỀ CK1 03 - PHẦN III - CÂU 4: Drone cất cánh từ A(2;3;0), v = (3;-4;2), sau 5s ở B
       ===================================================================== */
    case 'ck1_d3_p3_q4': {
      // Tọa độ chính xác: A(2, 3, 0), B(17, -17, 10) -> chia tỷ lệ 1/6 để đặt gọn vào hệ trục
      const proj = makeOxyzProjector(255, 165, 5.2, 5.2, 8.0, 140);
      const O = proj(0, 0, 0);
      const xEnd = proj(24, 0, 0);
      const yEnd = proj(0, 18, 0);
      const zEnd = proj(0, 0, 16);

      const A = proj(2, 3, 0);
      const B = proj(17, -17, 10);
      const B0 = proj(17, -17, 0);
      const VEnd = proj(2 + 4.5, 3 - 6, 3); // hướng vectơ v

      return (
        <svg viewBox="0 0 430 268" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1dr3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="ck1dr3-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#0284c7" />
            </marker>
          </defs>

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1dr3-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1dr3-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1dr3-arr)" />

          {/* Chiếu B xuống (Oxy) */}
          <line x1={B.x} y1={B.y} x2={B0.x} y2={B0.y} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={A.x} y1={A.y} x2={B0.x} y2={B0.y} stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Đường bay A -> B và vectơ vận tốc v */}
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0284c7" strokeWidth="2.1" strokeDasharray="6 3" />
          <line x1={A.x} y1={A.y} x2={VEnd.x} y2={VEnd.y} stroke="#0284c7" strokeWidth="2.8" markerEnd="url(#ck1dr3-blue)" />

          {/* Khoảng cách OB cần tìm */}
          <line x1={O.x} y1={O.y} x2={B.x} y2={B.y} stroke="#dc2626" strokeWidth="2.2" />

          <circle cx={O.x} cy={O.y} r="3.4" fill="#0f172a" />
          <circle cx={A.x} cy={A.y} r="4" fill="#0284c7" />
          <circle cx={B.x} cy={B.y} r="4.5" fill="#dc2626" />

          <text x={O.x - 16} y={O.y - 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 14} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={A.x + 8} y={A.y + 18} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">A(2; 3; 0)</text>
          <text x={B.x - 42} y={B.y - 12} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">B (t = 5 s)</text>
          <text x={VEnd.x - 90} y={VEnd.y + 4} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">v⃗ = (3; −4; 2)</text>
          <text x={(O.x + B.x) / 2 - 4} y={(O.y + B.y) / 2 - 8} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontWeight="bold">OB = ?</text>
        </svg>
      );
    }

    /* =====================================================================
       17. ĐỀ CK1 03 - PHẦN IV - CÂU 3: Mái che sân thượng hình chữ nhật ABCD
           A(0;0;3), B(4;0;3), C(4;6;5), D(0;6;5) và D'(0;6;3) trên mặt phẳng song song (Oxy)
       ===================================================================== */
    case 'ck1_d3_p4_q3': {
      const proj = makeOxyzProjector(160, 206, 22, 26, 26, 140);
      const O = proj(0, 0, 0);
      const A0 = proj(0, 0, 0);
      const B0 = proj(4, 0, 0);
      const C0 = proj(4, 6, 0);
      const D0 = proj(0, 6, 0);

      const A = proj(0, 0, 3);
      const B = proj(4, 0, 3);
      const C = proj(4, 6, 5);
      const D = proj(0, 6, 5);
      const C1 = proj(4, 6, 3);
      const D1 = proj(0, 6, 3);

      const xEnd = proj(6.0, 0, 0);
      const yEnd = proj(0, 8.2, 0);
      const zEnd = proj(0, 0, 6.6);

      return (
        <svg viewBox="0 0 465 322" className="w-full max-w-lg mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1roof-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Mặt sàn (Oxy) */}
          <polygon points={pts([A0, B0, C0, D0])} fill="#e2e8f0" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Mặt phẳng ngang tham chiếu z = 3 (ABC'D') */}
          <polygon points={pts([A, B, C1, D1])} fill="#f8fafc" fillOpacity="0.35" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="5 3" />

          {/* Mái che nâng nghiêng ABCD */}
          <polygon points={pts([A, B, C, D])} fill="#38bdf8" fillOpacity="0.28" stroke="#0284c7" strokeWidth="2.2" />

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1roof-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1roof-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1roof-arr)" />

          {/* Các cột đỡ thẳng đứng */}
          <line x1={B0.x} y1={B0.y} x2={B.x} y2={B.y} stroke="#475569" strokeWidth="1.8" />
          <line x1={C0.x} y1={C0.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.8" />
          <line x1={D0.x} y1={D0.y} x2={D.x} y2={D.y} stroke="#475569" strokeWidth="1.4" strokeDasharray="5 3" />

          {/* Đường AD và AD' thể hiện góc nghiêng alpha */}
          <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#dc2626" strokeWidth="2.3" />
          <line x1={A.x} y1={A.y} x2={D1.x} y2={D1.y} stroke="#dc2626" strokeWidth="2" strokeDasharray="6 3" />
          <path d={rightAnglePath(D1, A, D, 9)} fill="none" stroke="#dc2626" strokeWidth="1.4" />

          {/* Cung góc nghiêng tại A giữa AD' và AD */}
          <path d={`M ${A.x + 34} ${A.y} A 34 34 0 0 0 ${A.x + 32} ${A.y - 11}`} fill="none" stroke="#dc2626" strokeWidth="1.8" />
          <text x={A.x + 40} y={A.y - 3} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">α</text>

          {[O, A, B, C, D, D1].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.4" fill={i >= 1 && i <= 4 ? '#0284c7' : '#0f172a'} />
          ))}

          <text x={O.x + 8} y={O.y + 16} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 14} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={A.x - 56} y={A.y + 4} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">A(0;0;3)</text>
          <text x={B.x - 56} y={B.y + 6} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">B(4;0;3)</text>
          <text x={C.x + 8} y={C.y + 4} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">C(4;6;5)</text>
          <text x={D.x + 8} y={D.y - 6} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">D(0;6;5)</text>
          <text x={D1.x + 10} y={D1.y + 5} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">D&apos;(0;6;3)</text>
        </svg>
      );
    }

    /* =====================================================================
       18. ĐỀ CK1 04 - PHẦN I - CÂU 5: Lăng trụ tam giác ABC.A'B'C', tổng AA' + AB + B'C'
       ===================================================================== */
    case 'ck1_d4_p1_q5': {
      const A: Pt2 = { x: 88, y: 196 };
      const B: Pt2 = { x: 205, y: 226 };
      const C: Pt2 = { x: 312, y: 184 };
      const dx = 18;
      const dy = -126;
      const A1: Pt2 = { x: A.x + dx, y: A.y + dy };
      const B1: Pt2 = { x: B.x + dx, y: B.y + dy };
      const C1: Pt2 = { x: C.x + dx, y: C.y + dy };

      return (
        <svg viewBox="0 0 400 255" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1d4q5-blue" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#1d4ed8" />
            </marker>
          </defs>

          <polygon points={pts([A1, B1, C1])} fill="#eff6ff" fillOpacity="0.6" />
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#475569" strokeWidth="1.5" strokeDasharray="6 4" />
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={A1.x} y1={A1.y} x2={B1.x} y2={B1.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={A1.x} y1={A1.y} x2={C1.x} y2={C1.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={B.x} y1={B.y} x2={B1.x} y2={B1.y} stroke="#0f172a" strokeWidth="1.8" />
          <line x1={C.x} y1={C.y} x2={C1.x} y2={C1.y} stroke="#0f172a" strokeWidth="1.8" />

          {/* Ba vectơ cần cộng: AA', AB, B'C' */}
          <line x1={A.x} y1={A.y} x2={A1.x} y2={A1.y} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1d4q5-blue)" />
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1d4q5-blue)" />
          <line x1={B1.x} y1={B1.y} x2={C1.x} y2={C1.y} stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#ck1d4q5-blue)" />

          {[A, B, C, A1, B1, C1].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.2" fill="#0f172a" />
          ))}

          <text x={A.x - 18} y={A.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A</text>
          <text x={B.x - 5} y={B.y + 18} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B</text>
          <text x={C.x + 9} y={C.y + 6} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C</text>
          <text x={A1.x - 20} y={A1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">A&apos;</text>
          <text x={B1.x - 2} y={B1.y + 16} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">B&apos;</text>
          <text x={C1.x + 8} y={C1.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="15" fontStyle="italic" fontWeight="bold">C&apos;</text>
        </svg>
      );
    }

    /* =====================================================================
       19. ĐỀ CK1 04 - PHẦN II - CÂU 2: Khinh khí cầu bay thẳng đều từ A(100;200;150) đến B(160;280;170) trong 20s
       ===================================================================== */
    case 'ck1_d4_p2_q2': {
      const proj = makeOxyzProjector(112, 206, 0.52, 0.78, 0.72, 142);
      const O = proj(0, 0, 0);
      const xEnd = proj(210, 0, 0);
      const yEnd = proj(0, 340, 0);
      const zEnd = proj(0, 0, 225);

      const A = proj(100, 200, 150);
      const B = proj(160, 280, 170);
      const A0 = proj(100, 200, 0);
      const B0 = proj(160, 280, 0);

      return (
        <svg viewBox="0 0 455 298" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1bal-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="ck1bal-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#dc2626" />
            </marker>
          </defs>

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1bal-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1bal-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1bal-arr)" />

          {/* Chiếu đứng xuống mặt đất (Oxy) */}
          <line x1={A.x} y1={A.y} x2={A0.x} y2={A0.y} stroke="#0284c7" strokeWidth="1.4" strokeDasharray="5 3" />
          <line x1={B.x} y1={B.y} x2={B0.x} y2={B0.y} stroke="#dc2626" strokeWidth="1.4" strokeDasharray="5 3" />
          <line x1={A0.x} y1={A0.y} x2={B0.x} y2={B0.y} stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* Quỹ đạo bay thẳng đều AB (20 giây) */}
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#ck1bal-r)" />

          {/* Biểu tượng khinh khí cầu nhỏ tại A và B */}
          <circle cx={A.x} cy={A.y - 12} r="8" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx={B.x} cy={B.y - 12} r="8" fill="#fecaca" stroke="#dc2626" strokeWidth="1.5" />

          <circle cx={O.x} cy={O.y} r="3.2" fill="#0f172a" />
          <circle cx={A.x} cy={A.y} r="3.8" fill="#0284c7" />
          <circle cx={B.x} cy={B.y} r="3.8" fill="#dc2626" />
          <circle cx={A0.x} cy={A0.y} r="2.8" fill="#64748b" />
          <circle cx={B0.x} cy={B0.y} r="2.8" fill="#64748b" />

          <text x={O.x - 16} y={O.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 12} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={A.x - 108} y={A.y - 24} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">A(100; 200; 150)</text>
          <text x={B.x + 10} y={B.y - 20} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">B(160; 280; 170)</text>
          <text x={(A.x + B.x) / 2 - 4} y={(A.y + B.y) / 2 + 16} fill="#b91c1c" fontFamily={MATH_SERIF} fontSize="12" fontWeight="bold">t = 20 s</text>
          <text x="315" y="226" fill="#64748b" fontFamily={MATH_SERIF} fontSize="12" fontStyle="italic">Mặt đất (Oxy)</text>
        </svg>
      );
    }

    /* =====================================================================
       20. ĐỀ CK1 04 - PHẦN III - CÂU 4: Trạm phát sóng I(1;2;0), bán kính R = 15 km, tàu cá M(13;18;0)
       ===================================================================== */
    case 'ck1_d4_p3_q4': {
      // Cả I và M đều nằm trong mặt phẳng (Oxy) (z = 0), vẽ trực quan hệ trục Oxy với tỉ lệ chính xác 100%
      // Scale: 1 km = 5.6 px; O(122, 178) -> toàn bộ đường tròn phủ sóng R = 15 km nằm gọn trong khung hình
      const ox = 122;
      const oy = 178;
      const sc = 5.6;
      const to2D = (x: number, y: number): Pt2 => ({
        x: Number((ox + x * sc).toFixed(1)),
        y: Number((oy - y * sc).toFixed(1)),
      });
      const O = to2D(0, 0);
      const I = to2D(1, 2);
      const M = to2D(13, 18);
      const Rpx = 15 * sc; // 84 px
      // Giao điểm K của đoạn IM với đường tròn (tâm I, bán kính 15, IM = 20 -> K = I + (15/20)(M-I) = (10, 14))
      const K = to2D(10, 14);

      return (
        <svg viewBox="0 0 430 278" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1rad-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Vùng phủ sóng hình tròn tâm I bán kính 15 km */}
          <circle cx={I.x} cy={I.y} r={Rpx} fill="#bae6fd" fillOpacity="0.35" stroke="#0284c7" strokeWidth="2" strokeDasharray="6 3" />

          {/* Hệ trục Oxy trong mặt phẳng z = 0 */}
          <line x1="25" y1={oy} x2="395" y2={oy} stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#ck1rad-arr)" />
          <line x1={ox} y1="264" x2={ox} y2="18" stroke="#0f172a" strokeWidth="1.6" markerEnd="url(#ck1rad-arr)" />

          {/* Bán kính IK = 15 km và khoảng cách ngắn nhất KM = ? */}
          <line x1={I.x} y1={I.y} x2={K.x} y2={K.y} stroke="#0284c7" strokeWidth="2.2" />
          <line x1={K.x} y1={K.y} x2={M.x} y2={M.y} stroke="#dc2626" strokeWidth="2.6" />

          <circle cx={O.x} cy={O.y} r="3" fill="#0f172a" />
          <circle cx={I.x} cy={I.y} r="4.2" fill="#0284c7" />
          <circle cx={K.x} cy={K.y} r="3.6" fill="#0284c7" />
          <circle cx={M.x} cy={M.y} r="4.4" fill="#dc2626" />

          <text x={O.x - 16} y={O.y + 16} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">O</text>
          <text x="400" y={oy + 5} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={ox - 16} y="24" fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>

          <text x={I.x + 8} y={I.y + 14} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">I(1; 2; 0)</text>
          <text x={(I.x + K.x) / 2 - 58} y={(I.y + K.y) / 2 - 4} fill="#0369a1" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">R = 15 km</text>
          <text x={M.x + 10} y={M.y + 4} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">M(13; 18; 0) (Tàu cá)</text>
          <text x={(K.x + M.x) / 2 + 12} y={(K.y + M.y) / 2 + 14} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontWeight="bold">d = ?</text>
          <text x="248" y="205" fill="#0369a1" fontFamily={MATH_SERIF} fontSize="12" fontStyle="italic">Mặt phẳng (Oxy): z = 0</text>
        </svg>
      );
    }

    /* =====================================================================
       21. ĐỀ CK1 04 - PHẦN IV - CÂU 3: Cần cẩu trong Oxyz, đỉnh C(2;4;10),
           hai chân đế trên mặt đất (Oxy) tại A(0;0;0) và B(6;0;0)
       ===================================================================== */
    case 'ck1_d4_p4_q3': {
      const proj = makeOxyzProjector(192, 206, 17, 23, 15.5, 142);
      const A = proj(0, 0, 0); // trùng O
      const B = proj(6, 0, 0);
      const C = proj(2, 4, 10);
      const H = proj(2, 4, 0); // hình chiếu của C xuống mặt đất (Oxy)
      const Hx = proj(2, 0, 0);
      const Hy = proj(0, 4, 0);

      const xEnd = proj(8.0, 0, 0);
      const yEnd = proj(0, 7.6, 0);
      const zEnd = proj(0, 0, 11.6);

      return (
        <svg viewBox="0 0 445 316" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1crn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
          </defs>

          {/* Hệ trục Oxyz */}
          <line x1={A.x} y1={A.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1crn-arr)" />
          <line x1={A.x} y1={A.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1crn-arr)" />
          <line x1={A.x} y1={A.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1crn-arr)" />

          {/* Các đường gióng tọa độ của đỉnh C(2; 4; 10) */}
          <line x1={C.x} y1={C.y} x2={H.x} y2={H.y} stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 3" />
          <line x1={H.x} y1={H.y} x2={Hx.x} y2={Hx.y} stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1={H.x} y1={H.y} x2={Hy.x} y2={Hy.y} stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Hai đoạn cáp CA và CB */}
          <polygon points={pts([C, A, B])} fill="#fef3c7" fillOpacity="0.45" />
          <line x1={C.x} y1={C.y} x2={A.x} y2={A.y} stroke="#1d4ed8" strokeWidth="2.5" />
          <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke="#dc2626" strokeWidth="2.5" />
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0f172a" strokeWidth="2.2" />

          {/* Cung góc ACB tại đỉnh C */}
          <path d={`M ${C.x - 16} ${C.y + 38} A 40 40 0 0 1 ${C.x - 32} ${C.y + 31}`} fill="none" stroke="#d97706" strokeWidth="2" />

          <circle cx={A.x} cy={A.y} r="4" fill="#1d4ed8" />
          <circle cx={B.x} cy={B.y} r="4" fill="#dc2626" />
          <circle cx={C.x} cy={C.y} r="4.4" fill="#0f172a" />
          <circle cx={H.x} cy={H.y} r="2.8" fill="#64748b" />

          <text x={A.x + 8} y={A.y + 18} fill="#1d4ed8" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">A ≡ O(0;0;0)</text>
          <text x={B.x - 62} y={B.y + 16} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="13" fontStyle="italic" fontWeight="bold">B(6; 0; 0)</text>
          <text x={C.x + 8} y={C.y + 2} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="13.5" fontStyle="italic" fontWeight="bold">C(2; 4; 10)</text>
          <text x={H.x + 6} y={H.y + 14} fill="#64748b" fontFamily={MATH_SERIF} fontSize="12" fontStyle="italic">H(2;4;0)</text>

          <text x={xEnd.x - 14} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>
        </svg>
      );
    }

    /* =====================================================================
       22. ĐỀ CK1 05 - PHẦN III - CÂU 3: Hai drone bay thẳng trong Oxyz
           A(2+t; 1+2t; 10) và B(6-t; 3+t; 10+t) với 0 <= t <= 5
       ===================================================================== */
    case 'ck1_d5_p3_q3': {
      const proj = makeOxyzProjector(132, 202, 12.5, 20.5, 11, 142);
      const O = proj(0, 0, 0);
      const xEnd = proj(9.2, 0, 0);
      const yEnd = proj(0, 13.5, 0);
      const zEnd = proj(0, 0, 16.8);

      // Tọa độ thực tế chính xác theo t ∈ [0; 5]
      const A0 = proj(2, 1, 10);
      const A5 = proj(7, 11, 10);
      const B0 = proj(6, 3, 10);
      const B5 = proj(1, 8, 15);
      // Vị trí tại t = 5/3 (khoảng cách ngắn nhất)
      const At = proj(2 + 5 / 3, 1 + 10 / 3, 10);
      const Bt = proj(6 - 5 / 3, 3 + 5 / 3, 10 + 5 / 3);

      return (
        <svg viewBox="0 0 450 296" className="w-full max-w-md mx-auto h-auto select-none rounded-lg bg-white border border-slate-300 shadow-xs">
          <defs>
            <marker id="ck1dr5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 L 2 5 z" fill="#0f172a" />
            </marker>
            <marker id="ck1dr5-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#0284c7" />
            </marker>
            <marker id="ck1dr5-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M 0 1.5 L 9.5 5 L 0 8.5 L 2 5 z" fill="#059669" />
            </marker>
          </defs>

          {/* Hệ trục Oxyz */}
          <line x1={O.x} y1={O.y} x2={xEnd.x} y2={xEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1dr5-arr)" />
          <line x1={O.x} y1={O.y} x2={yEnd.x} y2={yEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1dr5-arr)" />
          <line x1={O.x} y1={O.y} x2={zEnd.x} y2={zEnd.y} stroke="#0f172a" strokeWidth="1.7" markerEnd="url(#ck1dr5-arr)" />

          {/* Quỹ đạo Drone A và Drone B cho t từ 0 đến 5 */}
          <line x1={A0.x} y1={A0.y} x2={A5.x} y2={A5.y} stroke="#0284c7" strokeWidth="2.3" markerEnd="url(#ck1dr5-b)" />
          <line x1={B0.x} y1={B0.y} x2={B5.x} y2={B5.y} stroke="#059669" strokeWidth="2.3" markerEnd="url(#ck1dr5-g)" />

          {/* Đoạn khoảng cách AB tại thời điểm t */}
          <line x1={At.x} y1={At.y} x2={Bt.x} y2={Bt.y} stroke="#dc2626" strokeWidth="2.2" strokeDasharray="4 3" />

          <circle cx={O.x} cy={O.y} r="3" fill="#0f172a" />
          <circle cx={A0.x} cy={A0.y} r="3.4" fill="#0284c7" />
          <circle cx={B0.x} cy={B0.y} r="3.4" fill="#059669" />
          <circle cx={At.x} cy={At.y} r="4.2" fill="#dc2626" />
          <circle cx={Bt.x} cy={Bt.y} r="4.2" fill="#dc2626" />

          <text x={O.x - 16} y={O.y - 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">O</text>
          <text x={xEnd.x - 12} y={xEnd.y + 12} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">x</text>
          <text x={yEnd.x + 8} y={yEnd.y + 4} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">y</text>
          <text x={zEnd.x - 16} y={zEnd.y + 8} fill="#0f172a" fontFamily={MATH_SERIF} fontSize="14" fontStyle="italic" fontWeight="bold">z</text>

          <text x={A0.x - 62} y={A0.y - 6} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12" fontStyle="italic" fontWeight="bold">A₀(2;1;10)</text>
          <text x={A5.x + 6} y={A5.y + 14} fill="#0284c7" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">Drone A(t)</text>
          <text x={B0.x - 24} y={B0.y + 18} fill="#059669" fontFamily={MATH_SERIF} fontSize="12" fontStyle="italic" fontWeight="bold">B₀(6;3;10)</text>
          <text x={B5.x + 6} y={B5.y - 4} fill="#059669" fontFamily={MATH_SERIF} fontSize="12.5" fontStyle="italic" fontWeight="bold">Drone B(t)</text>
          <text x={At.x + 12} y={(At.y + Bt.y) / 2 - 4} fill="#dc2626" fontFamily={MATH_SERIF} fontSize="12.5" fontWeight="bold">AB_min = ?</text>
        </svg>
      );
    }

    default:
      return null;
  }
}
