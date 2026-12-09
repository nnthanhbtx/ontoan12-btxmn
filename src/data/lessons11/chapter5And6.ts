import { LessonInfo } from '../lessons/types';
import { ExamSet } from '../../types/exam';
import { makeMC, makeTF, makeSA, makeSO, makeLessonExam } from '../lessons/helpers';

// ============================================================================
// CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC (Bài 15 -> Bài 17 + Ôn tập)
// ============================================================================

function buildG11Bai15Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b15-d1' : 'g11-b15-d2';
  const topic = 'Bài 15. Giới hạn của dãy số';
  const a1 = variant === 1 ? 4 : 6;

  const part1 = [
    makeMC(
      p, 1, topic,
      `Với mọi số nguyên dương $k \\in \\mathbb{N}^*$, giới hạn $\\lim_{n\\to+\\infty} \\frac{1}{n^k}$ bằng:`,
      [`$0$`, `$1$`, `$+\\infty$`, `$-\\infty$`],
      'A',
      `Theo giới hạn cơ bản SGK trang 105: $\\lim_{n\\to+\\infty} \\frac{1}{n^k} = 0$ với mọi $k \\in \\mathbb{N}^*$.`,
      'Khi $n \\to +\\infty$, phân số có tử là hằng số và mẫu $n^k \\to +\\infty$ luôn tiến về $0$.'
    ),
    makeMC(
      p, 2, topic,
      `Trong các giới hạn dưới đây, giới hạn nào bằng $0$?`,
      [
        `$\\lim_{n\\to+\\infty} \\left(\\frac{2}{3}\\right)^n$`,
        `$\\lim_{n\\to+\\infty} \\left(\\frac{4}{3}\\right)^n$`,
        `$\\lim_{n\\to+\\infty} 2^n$`,
        `$\\lim_{n\\to+\\infty} n^3$`,
      ],
      'A',
      `Theo SGK trang 105: $\\lim_{n\\to+\\infty} q^n = 0$ nếu $|q| < 1$. Vì $\\left|\\frac{2}{3}\\right| < 1$ nên $\\lim_{n\\to+\\infty} \\left(\\frac{2}{3}\\right)^n = 0$.`,
      'So sánh trị tuyệt đối cơ số $|q|$ với $1$: $|q| < 1 \\Rightarrow q^n \\to 0$; $q > 1 \\Rightarrow q^n \\to +\\infty$.'
    ),
    makeMC(
      p, 3, topic,
      `Giá trị của giới hạn $\\lim_{n\\to+\\infty} \\frac{${a1}n + 1}{2n - 3}$ bằng:`,
      [`$${a1 / 2}$`, `$${a1}$`, `$-\\frac{1}{3}$`, `$0$`],
      'A',
      `Chia cả tử và mẫu cho $n$: $\\lim_{n\\to+\\infty} \\frac{${a1} + \\frac{1}{n}}{2 - \\frac{3}{n}} = \\frac{${a1}}{2} = ${a1 / 2}$.`,
      'Với phân thức hữu tỉ có bậc tử bằng bậc mẫu, giới hạn bằng tỉ số hai hệ số bậc cao nhất.'
    ),
    makeMC(
      p, 4, topic,
      `Giá trị của giới hạn $\\lim_{n\\to+\\infty} \\frac{3n + 5}{n^2 + 1}$ bằng:`,
      [`$0$`, `$3$`, `$5$`, `$+\\infty$`],
      'A',
      `Chia cả tử và mẫu cho $n^2$: $\\lim_{n\\to+\\infty} \\frac{\\frac{3}{n} + \\frac{5}{n^2}}{1 + \\frac{1}{n^2}} = \\frac{0}{1} = 0$.`,
      'Khi bậc của tử nhỏ hơn bậc của mẫu thì giới hạn khi $n \\to +\\infty$ luôn bằng $0$.'
    ),
    makeMC(
      p, 5, topic,
      `Cho hai dãy số $(u_n), (v_n)$ có $\\lim_{n\\to+\\infty} u_n = 3$ và $\\lim_{n\\to+\\infty} v_n = -2$. Khi đó $\\lim_{n\\to+\\infty}(2u_n - v_n)$ bằng:`,
      [`$8$`, `$4$`, `$1$`, `$7$`],
      'A',
      `Theo định lí giới hạn hữu hạn: $\\lim(2u_n - v_n) = 2 \\cdot 3 - (-2) = 8$.`,
      'Áp dụng tính tuyến tính của giới hạn hữu hạn.'
    ),
    makeMC(
      p, 6, topic,
      `Công thức tính tổng $S$ của **cấp số nhân lùi vô hạn** $(u_n)$ có số hạng đầu $u_1$ và công bội $q$ (với $|q| < 1$) là:`,
      [
        `$S = \\frac{u_1}{1 - q}$`,
        `$S = \\frac{u_1}{q - 1}$`,
        `$S = \\frac{1}{1 - q}$`,
        `$S = \\frac{u_1(1 - q^n)}{1 - q}$`,
      ],
      'A',
      `Theo khung kiến thức SGK trang 108: Tổng của cấp số nhân lùi vô hạn ($|q| < 1$) là $S = \\frac{u_1}{1 - q}$.`,
      'Khi $n \\to +\\infty$ và $|q| < 1$ thì $q^n \\to 0$ nên $S_n = \\frac{u_1(1 - q^n)}{1 - q} \\to \\frac{u_1}{1 - q}$.'
    ),
    makeMC(
      p, 7, topic,
      `Tổng của cấp số nhân lùi vô hạn $S = 1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots + \\frac{1}{2^n} + \\dots$ bằng:`,
      [`$2$`, `$1$`, `$\\frac{3}{2}$`, `$4$`],
      'A',
      `Đây là tổng CSN lùi vô hạn với $u_1 = 1$ và công bội $q = \\frac{1}{2} \\Rightarrow S = \\frac{1}{1 - \\frac{1}{2}} = 2$.`,
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 108.'
    ),
    makeMC(
      p, 8, topic,
      `Số thập phân vô hạn tuần hoàn $0,3333\\dots = 0,(3)$ được biểu diễn dưới dạng phân số tối giản là:`,
      [`$\\frac{1}{3}$`, `$\\frac{3}{10}$`, `$\\frac{1}{9}$`, `$\\frac{3}{11}$`],
      'A',
      `Ta có $0,(3) = \\frac{3}{10} + \\frac{3}{10^2} + \\frac{3}{10^3} + \\dots = \\frac{\\frac{3}{10}}{1 - \\frac{1}{10}} = \\frac{1}{3}$.`,
      'Mọi số thập phân vô hạn tuần hoàn đều tính được bằng tổng cấp số nhân lùi vô hạn.'
    ),
    makeMC(
      p, 9, topic,
      `Giá trị của giới hạn $\\lim_{n\\to+\\infty} \\frac{3^n - 2^n}{3^n + 1}$ bằng:`,
      [`$1$`, `$0$`, `$\\frac{1}{3}$`, `$+\\infty$`],
      'A',
      `Chia cả tử và mẫu cho $3^n$ (cơ số lớn nhất): $\\lim_{n\\to+\\infty} \\frac{1 - (2/3)^n}{1 + (1/3)^n} = \\frac{1 - 0}{1 + 0} = 1$.`,
      'Với giới hạn chứa luỹ thừa $a^n$, chia cả tử và mẫu cho luỹ thừa có cơ số lớn nhất.'
    ),
    makeMC(
      p, 10, topic,
      `Giới hạn $\\lim_{n\\to+\\infty}(2n^3 - 5n^2 + 1)$ bằng:`,
      [`$+\\infty$`, `$-\\infty$`, `$2$`, `$0$`],
      'A',
      `Ta viết $2n^3 - 5n^2 + 1 = n^3\\left(2 - \\frac{5}{n} + \\frac{1}{n^3}\\right)$. Vì $\\lim n^3 = +\\infty$ và $\\lim\\left(2 - \\frac{5}{n} + \\frac{1}{n^3}\\right) = 2 > 0$ nên giới hạn bằng $+\\infty$.`,
      'Với đa thức theo $n$, đặt luỹ thừa bậc cao nhất $n^k$ làm nhân tử chung.'
    ),
    makeMC(
      p, 11, topic,
      `Giá trị của giới hạn $\\lim_{n\\to+\\infty} \\sqrt{\\frac{9n^2 + 2n}{n^2 + 1}}$ bằng:`,
      [`$3$`, `$9$`, `$1$`, `$0$`],
      'A',
      `Chia tử và mẫu trong căn cho $n^2$: $\\lim_{n\\to+\\infty} \\sqrt{\\frac{9 + 2/n}{1 + 1/n^2}} = \\sqrt{9} = 3$.`,
      'Áp dụng $\\lim \\sqrt{u_n} = \\sqrt{\\lim u_n}$ với $u_n \\ge 0$.'
    ),
    makeMC(
      p, 12, topic,
      `Giá trị của giới hạn $\\lim_{n\\to+\\infty} (\\sqrt{n^2 + 4n} - n)$ bằng:`,
      [`$2$`, `$4$`, `$0$`, `$+\\infty$`],
      'A',
      `Nhân lượng liên hợp: $\\lim \\frac{(n^2 + 4n) - n^2}{\\sqrt{n^2 + 4n} + n} = \\lim \\frac{4n}{n(\\sqrt{1 + 4/n} + 1)} = \\frac{4}{1 + 1} = 2$.`,
      'Dạng vô định $\\infty - \\infty$ chứa căn bậc hai: luôn nhân và chia với biểu thức liên hợp.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hai dãy số $(u_n)$ và $(v_n)$ với $u_n = \\frac{4n^2 + 3n - 1}{n^2 + 1}$ và $v_n = \\frac{2n + 1}{n + 2}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `$\\lim_{n\\to+\\infty} u_n = 4$.`, isCorrect: true, exp: `Chia tử và mẫu cho $n^2$: $\\lim u_n = \\frac{4}{1} = 4$.` },
        { text: `$\\lim_{n\\to+\\infty} v_n = 2$.`, isCorrect: true, exp: `Chia tử và mẫu cho $n$: $\\lim v_n = \\frac{2}{1} = 2$.` },
        { text: `$\\lim_{n\\to+\\infty}(u_n + v_n) = 6$.`, isCorrect: true, exp: `$\\lim(u_n + v_n) = 4 + 2 = 6$.` },
        { text: `$\\lim_{n\\to+\\infty} \\frac{u_n}{v_n} = 2$.`, isCorrect: true, exp: `Vì $\\lim v_n = 2 \\ne 0$ nên $\\lim \\frac{u_n}{v_n} = \\frac{4}{2} = 2$.` },
      ],
      'Áp dụng định lí về giới hạn hữu hạn của tổng, hiệu, tích, thương hai dãy số.'
    ),
    makeTF(
      p, 2, topic,
      `Xét tổng vô hạn $S = 2 + \\frac{2}{3} + \\frac{2}{9} + \\dots + \\frac{2}{3^{n-1}} + \\dots$:`,
      [
        { text: `Các số hạng của tổng $S$ lập thành một cấp số nhân lùi vô hạn.`, isCorrect: true, exp: `Vì công bội $q = \\frac{1}{3}$ thỏa mãn $|q| < 1$.` },
        { text: `Số hạng đầu của cấp số nhân là $u_1 = 2$ và công bội là $q = \\frac{1}{3}$.`, isCorrect: true, exp: `$u_1 = 2,\\ q = \\frac{u_2}{u_1} = \\frac{1}{3}$.` },
        { text: `Tổng $S$ bằng $3$.`, isCorrect: true, exp: `$S = \\frac{u_1}{1 - q} = \\frac{2}{1 - 1/3} = 3$.` },
        { text: `Tổng của $n$ số hạng đầu $S_n$ luôn lớn hơn $3$ với mọi $n \\in \\mathbb{N}^*$.`, isCorrect: false, exp: `$S_n = 3\\left(1 - \\frac{1}{3^n}\\right) < 3$ với mọi $n \\in \\mathbb{N}^*$.` },
      ],
      'Tổng riêng $S_n$ của cấp số nhân lùi vô hạn có các số hạng dương luôn tăng dần đến giới hạn $S$.'
    ),
    makeTF(
      p, 3, topic,
      `Từ độ cao $10\\text{ m}$, người ta thả một quả bóng cao su xuống sàn nhà. Giả sử cứ sau mỗi lần chạm đất, quả bóng nảy lên một độ cao bằng $\\frac{3}{5}$ độ cao ngay trước đó:`,
      [
        { text: `Độ cao quả bóng đạt được sau lần chạm đất thứ nhất là $6\\text{ m}$.`, isCorrect: true, exp: `$h_1 = 10 \\cdot \\frac{3}{5} = 6\\text{ m}$.` },
        { text: `Các độ cao nảy lên $h_1, h_2, h_3, \\dots$ lập thành cấp số nhân lùi vô hạn với $h_1 = 6,\\ q = \\frac{3}{5}$.`, isCorrect: true, exp: `Mỗi lần nảy sau bằng $\\frac{3}{5}$ lần nảy trước.` },
        { text: `Tổng các độ cao nảy lên $h_1 + h_2 + h_3 + \\dots$ bằng $15\\text{ m}$.`, isCorrect: true, exp: `$\\frac{h_1}{1 - q} = \\frac{6}{1 - 3/5} = 15\\text{ m}$.` },
        { text: `Tổng quãng đường quả bóng đã đi được (cả rơi xuống và nảy lên) từ lúc thả cho đến khi dừng hẳn là $40\\text{ m}$.`, isCorrect: true, exp: `Mỗi lần nảy lên $h_k$ thì bóng lại rơi xuống $h_k$, cộng thêm lần rơi đầu $10\\text{ m}$: $S = 10 + 2(h_1 + h_2 + \\dots) = 10 + 2 \\cdot 15 = 40\\text{ m}$.` },
      ],
      'Bài toán thực tiễn quả bóng nảy kinh điển trong SGK Toán 11 Tập 1 trang 110.'
    ),
    makeTF(
      p, 4, topic,
      `Xét tính đúng sai của các mệnh đề về giới hạn vô cực của dãy số:`,
      [
        { text: `$\\lim_{n\\to+\\infty}(-3n^2 + 5n) = -\\infty$.`, isCorrect: true, exp: `$-3n^2 + 5n = n^2\\left(-3 + \\frac{5}{n}\\right) \\to -\\infty$ vì $-3 < 0$.` },
        { text: `$\\lim_{n\\to+\\infty} \\frac{2n^3 + 1}{n^2 + 4} = +\\infty$.`, isCorrect: true, exp: `Bậc tử lớn hơn bậc mẫu và hệ số cao nhất cùng dương.` },
        { text: `$\\lim_{n\\to+\\infty} 4^n = +\\infty$.`, isCorrect: true, exp: `Vì cơ số $q = 4 > 1$.` },
        { text: `Nếu $\\lim u_n = +\\infty$ và $\\lim v_n = -\\infty$ thì $\\lim(u_n + v_n)$ luôn bằng $0$.`, isCorrect: false, exp: `$\\infty - \\infty$ là dạng vô định, kết quả có thể là số thực bất kì hoặc $\\pm\\infty$.` },
      ],
      'Không được áp dụng trực tiếp định lí tổng cho dạng vô định $(+\\infty) + (-\\infty)$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tính giới hạn $L = \\lim_{n\\to+\\infty} \\frac{${variant === 1 ? 6 : 8}n - 5}{2n + 1}$.`,
      [variant === 1 ? '3' : '4'],
      `Chia tử và mẫu cho $n$, ta được $L = \\frac{${variant === 1 ? 6 : 8}}{2} = ${variant === 1 ? 3 : 4}$.`,
      'Lấy tỉ số hệ số của $n$ ở tử và mẫu.'
    ),
    makeSA(
      p, 2, topic,
      `Tính tổng của cấp số nhân lùi vô hạn $S = 4 + 2 + 1 + \\frac{1}{2} + \\frac{1}{4} + \\dots$`,
      ['8'],
      `Ta có $u_1 = 4,\\ q = \\frac{1}{2} \\Rightarrow S = \\frac{4}{1 - 1/2} = 8$.`,
      'Áp dụng công thức $S = \\frac{u_1}{1 - q}$.'
    ),
    makeSA(
      p, 3, topic,
      `Tính giới hạn $L = \\lim_{n\\to+\\infty} \\frac{5 \\cdot 4^n + 2^n}{4^n - 3^n}$.`,
      ['5'],
      `Chia tử và mẫu cho $4^n$: $L = \\lim \\frac{5 + (1/2)^n}{1 - (3/4)^n} = 5$.`,
      'Chia cho luỹ thừa cơ số lớn nhất là $4^n$.'
    ),
    makeSA(
      p, 4, topic,
      `Tính giới hạn $L = \\lim_{n\\to+\\infty} (\\sqrt{n^2 + ${variant === 1 ? 6 : 10}n} - n)$.`,
      [variant === 1 ? '3' : '5'],
      `Nhân liên hợp: $L = \\lim \\frac{${variant === 1 ? 6 : 10}n}{\\sqrt{n^2 + ${variant === 1 ? 6 : 10}n} + n} = \\frac{${variant === 1 ? 6 : 10}}{1 + 1} = ${variant === 1 ? 3 : 5}$.`,
      'Công thức nhanh: $\\lim(\\sqrt{n^2 + an} - n) = \\frac{a}{2}$.'
    ),
    makeSA(
      p, 5, topic,
      `Biểu diễn số thập phân vô hạn tuần hoàn $0,(6) = 0,666\\dots$ dưới dạng phân số tối giản $\\frac{a}{b}$ ($a, b \\in \\mathbb{N}^*,\\ \\text{ƯCLN}(a, b) = 1$). Tính tổng $a + b$.`,
      ['5'],
      `Ta có $0,(6) = \\frac{6}{9} = \\frac{2}{3} \\Rightarrow a = 2,\\ b = 3 \\Rightarrow a + b = 5$.`,
      '$0,(k) = \\frac{k}{9}$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho dãy số $(u_n)$ với $u_n = \\frac{an^2 + 3n}{2n^2 + 1}$. Tìm giá trị của $a$ để $\\lim_{n\\to+\\infty} u_n = 4$.`,
      ['8'],
      `Ta có $\\lim u_n = \\frac{a}{2} = 4 \\iff a = 8$.`,
      'Giới hạn bằng tỉ số hệ số của $n^2$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Tính giới hạn $L = \\lim_{n\\to+\\infty} (\\sqrt{n^2 + 2n + 3} - n)$. Hãy sắp xếp các bước giải.`,
      `Tính được $L = 1$.`,
      [
        { role: 'Nhân và chia với biểu thức liên hợp', content: `Ta có $\\sqrt{n^2 + 2n + 3} - n = \\frac{(n^2 + 2n + 3) - n^2}{\\sqrt{n^2 + 2n + 3} + n} = \\frac{2n + 3}{\\sqrt{n^2 + 2n + 3} + n}$.` },
        { role: 'Chia cả tử và mẫu cho $n$', content: `Vì $n > 0$ nên chia tử và mẫu cho $n$: $\\frac{2 + \\frac{3}{n}}{\\sqrt{1 + \\frac{2}{n} + \\frac{3}{n^2}} + 1}$.` },
        { role: 'Lấy giới hạn khi $n \\to +\\infty$', content: `Khi $n \\to +\\infty$, $\\frac{1}{n} \\to 0$ và $\\frac{1}{n^2} \\to 0$, suy ra $L = \\frac{2 + 0}{\\sqrt{1 + 0 + 0} + 1} = \\frac{2}{2} = 1$.` },
      ],
      'Quy trình chuẩn 3 bước khử dạng vô định $\\infty - \\infty$ của dãy số chứa căn thức.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 107.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Viết số thập phân vô hạn tuần hoàn $0,272727\\dots = 0,(27)$ dưới dạng phân số tối giản. Hãy sắp xếp các bước giải.`,
      `Tìm được $0,(27) = \\frac{3}{11}$.`,
      [
        { role: 'Biểu diễn dưới dạng tổng cấp số nhân lùi vô hạn', content: `Ta có $0,(27) = \\frac{27}{100} + \\frac{27}{100^2} + \\frac{27}{100^3} + \\dots$ là tổng của CSN lùi vô hạn với $u_1 = \\frac{27}{100}$ và công bội $q = \\frac{1}{100}$ ($|q| < 1$).` },
        { role: 'Áp dụng công thức tính tổng $S = \\frac{u_1}{1 - q}$', content: `Khi đó $0,(27) = \\frac{\\frac{27}{100}}{1 - \\frac{1}{100}} = \\frac{27}{99}$.` },
        { role: 'Rút gọn phân số tối giản', content: `Rút gọn cả tử và mẫu cho $9$, ta được $0,(27) = \\frac{3}{11}$.` },
      ],
      'Áp dụng công thức tổng cấp số nhân lùi vô hạn với $q = 10^{-k}$ ($k$ là số chữ số của chu kì).',
      'Ví dụ 7 SGK Toán 11 Tập 1 trang 108.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b15_d1' : 'g11_b15_d2',
    `Đề ôn Bài 15 - Đề số ${variant}`,
    'Bài 15. Giới hạn của dãy số (SGK Toán 11 Tập 1 trang 104)',
    'Đề ôn tập giới hạn hữu hạn, giới hạn vô cực của dãy số và tổng cấp số nhân lùi vô hạn.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai16Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b16-d1' : 'g11-b16-d2';
  const topic = 'Bài 16. Giới hạn của hàm số';
  const x0 = variant === 1 ? 2 : 3;

  const part1 = [
    makeMC(
      p, 1, topic,
      `Giá trị của giới hạn $\\lim_{x\\to ${x0}} (x^2 + 3x - 1)$ bằng:`,
      [
        `$${x0 * x0 + 3 * x0 - 1}$`,
        `$${x0 * x0 + 3 * x0}$`,
        `$${2 * x0 + 3}$`,
        `$0$`,
      ],
      'A',
      `Với hàm đa thức, ta thay trực tiếp $x = ${x0}$: $L = ${x0}^2 + 3\\cdot ${x0} - 1 = ${x0 * x0 + 3 * x0 - 1}$.`,
      'Với hàm số xác định tại $x_0$ (không có dạng vô định), thay trực tiếp $x = x_0$.'
    ),
    makeMC(
      p, 2, topic,
      `Giá trị của giới hạn $\\lim_{x\\to ${x0}} \\frac{x^2 - ${x0 * x0}}{x - ${x0}}$ bằng:`,
      [`$${2 * x0}$`, `$0$`, `$${x0}$`, `$+\\infty$`],
      'A',
      `Với $x \\ne ${x0}$, ta có $\\frac{x^2 - ${x0 * x0}}{x - ${x0}} = \\frac{(x - ${x0})(x + ${x0})}{x - ${x0}} = x + ${x0} \\to ${2 * x0}$ khi $x \\to ${x0}$.`,
      'Khử dạng vô định $\\frac{0}{0}$ bằng cách phân tích thành nhân tử và rút gọn $(x - x_0)$.'
    ),
    makeMC(
      p, 3, topic,
      `Điều kiện cần và đủ để hàm số $f(x)$ có giới hạn hữu hạn $L$ khi $x \\to x_0$ là:`,
      [
        `$\\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = L$`,
        `$\\lim_{x\\to x_0^-} f(x) \\ne \\lim_{x\\to x_0^+} f(x)$`,
        `$f(x)$ xác định tại $x_0$`,
        `$\\lim_{x\\to+\\infty} f(x) = L$`,
      ],
      'A',
      `Theo Định lí SGK trang 114: $\\lim_{x\\to x_0} f(x) = L \\iff \\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = L$.`,
      'Giới hạn tại điểm tồn tại khi và chỉ khi giới hạn trái và giới hạn phải tồn tại và bằng nhau.'
    ),
    makeMC(
      p, 4, topic,
      `Giá trị của giới hạn $\\lim_{x\\to 1} \\frac{\\sqrt{x + 3} - 2}{x - 1}$ bằng:`,
      [`$\\frac{1}{4}$`, `$\\frac{1}{2}$`, `$4$`, `$0$`],
      'A',
      `Nhân liên hợp: $\\lim_{x\\to 1} \\frac{(x + 3) - 4}{(x - 1)(\\sqrt{x + 3} + 2)} = \\lim_{x\\to 1} \\frac{1}{\\sqrt{x + 3} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$.`,
      'Dạng $\\frac{0}{0}$ chứa căn bậc hai: nhân cả tử và mẫu với biểu thức liên hợp của căn.'
    ),
    makeMC(
      p, 5, topic,
      `Giá trị của giới hạn $\\lim_{x\\to+\\infty} \\frac{3x - 2}{x + 1}$ bằng:`,
      [`$3$`, `$-2$`, `$1$`, `$+\\infty$`],
      'A',
      `Chia tử và mẫu cho $x$: $\\lim_{x\\to+\\infty} \\frac{3 - 2/x}{1 + 1/x} = 3$.`,
      'Với phân thức bậc tử bằng bậc mẫu, giới hạn tại $\\pm\\infty$ bằng tỉ số hai hệ số bậc cao nhất.'
    ),
    makeMC(
      p, 6, topic,
      `Giá trị của giới hạn một bên $\\lim_{x\\to 2^+} \\frac{3}{x - 2}$ bằng:`,
      [`$+\\infty$`, `$-\\infty$`, `$0$`, `$\\frac{3}{2}$`],
      'A',
      `Khi $x \\to 2^+$ thì $x > 2 \\Rightarrow x - 2 \\to 0$ và $x - 2 > 0$, còn tử số $3 > 0$, nên $\\lim_{x\\to 2^+} \\frac{3}{x - 2} = +\\infty$.`,
      'Áp dụng quy tắc giới hạn thương khi mẫu tiến về $0$ có dấu xác định (SGK trang 117).'
    ),
    makeMC(
      p, 7, topic,
      `Giá trị của giới hạn một bên $\\lim_{x\\to 2^-} \\frac{3}{x - 2}$ bằng:`,
      [`$-\\infty$`, `$+\\infty$`, `$0$`, `$-\\frac{3}{2}$`],
      'A',
      `Khi $x \\to 2^-$ thì $x < 2 \\Rightarrow x - 2 < 0$ và $x - 2 \\to 0$, tử số $3 > 0$, nên giới hạn bằng $-\\infty$.`,
      'Tử dương chia cho mẫu âm tiến về $0$ thì kết quả là $-\\infty$.'
    ),
    makeMC(
      p, 8, topic,
      `Với mọi số nguyên dương $k$ lẻ, giới hạn $\\lim_{x\\to-\\infty} x^k$ bằng:`,
      [`$-\\infty$`, `$+\\infty$`, `$0$`, `$-1$`],
      'A',
      `Theo SGK trang 116: Khi $x \\to -\\infty$, $x^k \\to +\\infty$ nếu $k$ chẵn và $x^k \\to -\\infty$ nếu $k$ lẻ.`,
      'Luỹ thừa bậc lẻ của số âm lớn vô cùng là âm vô cùng.'
    ),
    makeMC(
      p, 9, topic,
      `Giới hạn $\\lim_{x\\to-\\infty} (-2x^3 + 3x^2 - 1)$ bằng:`,
      [`$+\\infty$`, `$-\\infty$`, `$-2$`, `$0$`],
      'A',
      `Ta viết $x^3\\left(-2 + \\frac{3}{x} - \\frac{1}{x^3}\\right)$. Khi $x \\to -\\infty$ thì $x^3 \\to -\\infty$, nhân với $(-2) < 0$ nên tích tiến ra $+\\infty$.`,
      'Chú ý quy tắc dấu của tích: $(-\\infty) \\cdot (-2) = +\\infty$.'
    ),
    makeMC(
      p, 10, topic,
      `Giá trị của giới hạn $\\lim_{x\\to-\\infty} \\frac{\\sqrt{x^2 + 1}}{x}$ bằng:`,
      [`$-1$`, `$1$`, `$0$`, `$-\\infty$`],
      'A',
      `Khi $x \\to -\\infty$ ($x < 0$), ta có $\\sqrt{x^2 + 1} = |x|\\sqrt{1 + 1/x^2} = -x\\sqrt{1 + 1/x^2}$. Suy ra $\\lim_{x\\to-\\infty} \\frac{-x\\sqrt{1 + 1/x^2}}{x} = -1$.`,
      'Bẫy sai lầm phổ biến nhất: Khi $x \\to -\\infty$ thì $\\sqrt{x^2} = |x| = -x$ (mang dấu trừ!).'
    ),
    makeMC(
      p, 11, topic,
      `Cho hàm số $f(x) = \\begin{cases} 2x + 1 & \\text{khi } x \\ge 1 \\\\ x + 2 & \\text{khi } x < 1 \\end{cases}$. Khi đó $\\lim_{x\\to 1} f(x)$ bằng:`,
      [`$3$`, `$1$`, `$2$`, `Không tồn tại`],
      'A',
      `Ta có $\\lim_{x\\to 1^+} f(x) = 2(1) + 1 = 3$ và $\\lim_{x\\to 1^-} f(x) = 1 + 2 = 3$. Vì hai giới hạn một bên bằng nhau nên $\\lim_{x\\to 1} f(x) = 3$.`,
      'Tính riêng giới hạn phải ($x > 1$) và giới hạn trái ($x < 1$) rồi so sánh.'
    ),
    makeMC(
      p, 12, topic,
      `Giá trị của giới hạn $\\lim_{x\\to 2} \\frac{x^2 - 3x + 2}{x^2 - 4}$ bằng:`,
      [`$\\frac{1}{4}$`, `$\\frac{3}{4}$`, `$0$`, `$\\frac{1}{2}$`],
      'A',
      `Phân tích nhân tử: $\\lim_{x\\to 2} \\frac{(x - 1)(x - 2)}{(x - 2)(x + 2)} = \\lim_{x\\to 2} \\frac{x - 1}{x + 2} = \\frac{2 - 1}{2 + 2} = \\frac{1}{4}$.`,
      'Phân tích cả tam thức bậc hai ở tử và mẫu để rút gọn $(x - 2)$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hàm số $f(x) = \\frac{x^2 - 5x + 6}{x - 2}$ với $x \\ne 2$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Khi thay trực tiếp $x = 2$, cả tử và mẫu đều bằng $0$ (dạng vô định $\\frac{0}{0}$).`, isCorrect: true, exp: `$2^2 - 5(2) + 6 = 0$ và $2 - 2 = 0$.` },
        { text: `Với mọi $x \\ne 2$, ta có $f(x) = x - 3$.`, isCorrect: true, exp: `$x^2 - 5x + 6 = (x - 2)(x - 3) \\Rightarrow f(x) = x - 3$ với $x \\ne 2$.` },
        { text: `$\\lim_{x\\to 2} f(x) = -1$.`, isCorrect: true, exp: `$\\lim_{x\\to 2} (x - 3) = 2 - 3 = -1$.` },
        { text: `$\\lim_{x\\to+\\infty} \\frac{f(x)}{x} = 1$.`, isCorrect: true, exp: `$\\lim_{x\\to+\\infty} \\frac{x - 3}{x} = 1$.` },
      ],
      'Khi tính $\\lim_{x\\to 2} f(x)$, ta xét $x$ gần $2$ nhưng $x \\ne 2$ nên được phép rút gọn nhân tử $(x - 2)$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho hàm số $g(x) = \\begin{cases} x^2 + 1 & \\text{khi } x \\ge 2 \\\\ 3x - m & \\text{khi } x < 2 \\end{cases}$ (với $m$ là tham số thực):`,
      [
        { text: `Giới hạn bên phải của hàm số tại $x = 2$ là $\\lim_{x\\to 2^+} g(x) = 5$.`, isCorrect: true, exp: `$\\lim_{x\\to 2^+} (x^2 + 1) = 2^2 + 1 = 5$.` },
        { text: `Giới hạn bên trái của hàm số tại $x = 2$ là $\\lim_{x\\to 2^-} g(x) = 6 - m$.`, isCorrect: true, exp: `$\\lim_{x\\to 2^-} (3x - m) = 6 - m$.` },
        { text: `Với $m = 0$ thì tồn tại giới hạn $\\lim_{x\\to 2} g(x)$.`, isCorrect: false, exp: `Khi $m = 0$ thì giới hạn trái bằng $6 \\ne 5$ (giới hạn phải) nên không tồn tại $\\lim_{x\\to 2} g(x)$.` },
        { text: `Để tồn tại giới hạn $\\lim_{x\\to 2} g(x)$ thì $m = 1$.`, isCorrect: true, exp: `$6 - m = 5 \\iff m = 1$.` },
      ],
      'Điều kiện tồn tại giới hạn tại điểm nối là $\\lim_{x\\to x_0^-} g(x) = \\lim_{x\\to x_0^+} g(x)$.'
    ),
    makeTF(
      p, 3, topic,
      `Xét tính đúng sai của các giới hạn hàm số tại vô cực sau đây:`,
      [
        { text: `$\\lim_{x\\to+\\infty} \\frac{4x + 1}{2x - 3} = 2$.`, isCorrect: true, exp: `Chia tử và mẫu cho $x$, được $\\frac{4}{2} = 2$.` },
        { text: `$\\lim_{x\\to-\\infty} \\frac{4x + 1}{2x - 3} = -2$.`, isCorrect: false, exp: `Với phân thức hữu tỉ không chứa căn chẵn, khi $x \\to -\\infty$ ta chia cho $x$ vẫn được $\\frac{4}{2} = 2$.` },
        { text: `$\\lim_{x\\to+\\infty} \\frac{\\sqrt{4x^2 + 1}}{x} = 2$.`, isCorrect: true, exp: `Khi $x > 0$, $\\sqrt{4x^2 + 1} = x\\sqrt{4 + 1/x^2} \\Rightarrow$ giới hạn bằng $2$.` },
        { text: `$\\lim_{x\\to-\\infty} \\frac{\\sqrt{4x^2 + 1}}{x} = -2$.`, isCorrect: true, exp: `Khi $x < 0$, $\\sqrt{4x^2 + 1} = -x\\sqrt{4 + 1/x^2} \\Rightarrow$ giới hạn bằng $-2$.` },
      ],
      'Phân biệt biểu thức hữu tỉ (cùng giới hạn tại $\\pm\\infty$) và biểu thức chứa $\\sqrt{ax^2}$ (đổi dấu khi $x \\to -\\infty$).'
    ),
    makeTF(
      p, 4, topic,
      `Một thấu kính hội tụ có tiêu cự $f = 20\\text{ cm}$. Khoảng cách $d'$ từ ảnh thật đến thấu kính phụ thuộc vào khoảng cách $d\\ (d > 20\\text{ cm})$ từ vật đến thấu kính theo công thức $d'(d) = \\frac{20d}{d - 20}$ (Vận dụng SGK trang 118):`,
      [
        { text: `Khi vật đặt ở vị trí $d = 40\\text{ cm}$ thì ảnh cách thấu kính $d' = 40\\text{ cm}$.`, isCorrect: true, exp: `$d'(40) = \\frac{20 \\cdot 40}{40 - 20} = 40\\text{ cm}$.` },
        { text: `$\\lim_{d \\to 20^+} d'(d) = +\\infty$ (khi vật tiến dần về tiêu điểm từ phía ngoài thì ảnh ra xa vô cực).`, isCorrect: true, exp: `Khi $d \\to 20^+$, tử $\\to 400 > 0$ và mẫu $d - 20 \\to 0^+$ nên $d' \\to +\\infty$.` },
        { text: `$\\lim_{d \\to +\\infty} d'(d) = 20\\text{ cm}$ (khi vật ở rất xa vô cực thì ảnh hội tụ tại tiêu điểm cách thấu kính $20\\text{ cm}$).`, isCorrect: true, exp: `$\\lim_{d\\to+\\infty} \\frac{20}{1 - 20/d} = 20\\text{ cm}$.` },
        { text: `Khi $d \\to +\\infty$ thì khoảng cách ảnh $d'$ tiến dần về $0$.`, isCorrect: false, exp: `$d'$ tiến về tiêu cự $f = 20\\text{ cm}$ chứ không tiến về $0$.` },
      ],
      'Bài toán Vật lí quang học ứng dụng giới hạn một bên và giới hạn tại vô cực trong SGK Toán 11 Tập 1 trang 118.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tính giới hạn $L = \\lim_{x\\to ${variant === 1 ? 3 : 4}} \\frac{x^2 - ${variant === 1 ? 9 : 16}}{x - ${variant === 1 ? 3 : 4}}$.`,
      [variant === 1 ? '6' : '8'],
      `Rút gọn $(x - ${variant === 1 ? 3 : 4})$, ta được $L = \\lim_{x\\to ${variant === 1 ? 3 : 4}} (x + ${variant === 1 ? 3 : 4}) = ${variant === 1 ? 6 : 8}$.`,
      'Áp dụng hằng đẳng thức $a^2 - b^2 = (a - b)(a + b)$.'
    ),
    makeSA(
      p, 2, topic,
      `Tính giới hạn $L = \\lim_{x\\to 0} \\frac{\\sqrt{x + 1} - 1}{x}$.`,
      ['0.5', '0,5', '1/2'],
      `Nhân liên hợp: $L = \\lim_{x\\to 0} \\frac{1}{\\sqrt{x + 1} + 1} = \\frac{1}{2} = 0,5$.`,
      'Nhân cả tử và mẫu với $(\\sqrt{x+1} + 1)$.'
    ),
    makeSA(
      p, 3, topic,
      `Tính giới hạn $L = \\lim_{x\\to+\\infty} \\frac{${variant === 1 ? 8 : 10}x^2 + 3x - 1}{2x^2 + 5}$.`,
      [variant === 1 ? '4' : '5'],
      `Chia tử và mẫu cho $x^2$, ta được $L = \\frac{${variant === 1 ? 8 : 10}}{2} = ${variant === 1 ? 4 : 5}$.`,
      'Tỉ số hai hệ số của $x^2$.'
    ),
    makeSA(
      p, 4, topic,
      `Tính giới hạn $L = \\lim_{x\\to 3} \\frac{x^2 - 4x + 3}{x - 3}$.`,
      ['2'],
      `Phân tích $x^2 - 4x + 3 = (x - 1)(x - 3) \\Rightarrow L = \\lim_{x\\to 3}(x - 1) = 2$.`,
      'Rút gọn nhân tử $(x - 3)$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho $\\lim_{x\\to 1} \\frac{x^2 + ax + b}{x - 1} = 3$. Tính tổng $a + b$.`,
      ['-1'],
      `Vì mẫu $\\to 0$ khi $x \\to 1$ mà giới hạn hữu hạn nên $x = 1$ là nghiệm của tử $\\Rightarrow 1 + a + b = 0 \\iff a + b = -1$.`,
      'Điều kiện cần để $\\lim_{x\\to x_0} \\frac{P(x)}{x - x_0}$ hữu hạn là $P(x_0) = 0$.'
    ),
    makeSA(
      p, 6, topic,
      `Với bài toán $\\lim_{x\\to 1} \\frac{x^2 + ax + b}{x - 1} = 3$ ở câu 5, tìm giá trị của hệ số $a$.`,
      ['1'],
      `Thay $b = -1 - a$: $x^2 + ax - (a + 1) = (x - 1)(x + a + 1)$. Khi đó $\\lim_{x\\to 1}(x + a + 1) = a + 2 = 3 \\iff a = 1$.`,
      'Sau khi thay $b = -1 - a$, phân tích tử thành $(x - 1)(x + a + 1)$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Tính giới hạn $L = \\lim_{x\\to 2} \\frac{\\sqrt{2x + 5} - 3}{x - 2}$. Hãy sắp xếp các bước giải.`,
      `Tính được $L = \\frac{1}{3}$.`,
      [
        { role: 'Nhân tử và mẫu với biểu thức liên hợp', content: `Với $x \\ne 2$, ta có $\\frac{\\sqrt{2x + 5} - 3}{x - 2} = \\frac{(2x + 5) - 9}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\frac{2(x - 2)}{(x - 2)(\\sqrt{2x + 5} + 3)}$.` },
        { role: 'Rút gọn nhân tử $(x - 2)$', content: `Rút gọn $(x - 2) \\ne 0$, biểu thức trở thành $\\frac{2}{\\sqrt{2x + 5} + 3}$.` },
        { role: 'Thay $x = 2$ tính giới hạn', content: `Khi đó $L = \\lim_{x\\to 2} \\frac{2}{\\sqrt{2x + 5} + 3} = \\frac{2}{\\sqrt{9} + 3} = \\frac{2}{6} = \\frac{1}{3}$.` },
      ],
      'Quy trình 3 bước khử dạng vô định $\\frac{0}{0}$ chứa căn thức.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 113.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Tìm tham số $m$ để hàm số $f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1} & \\text{khi } x > 1 \\\\ mx + 1 & \\text{khi } x \\le 1 \\end{cases}$ có giới hạn khi $x \\to 1$.`,
      `Tìm được $m = 1$.`,
      [
        { role: 'Tính giới hạn bên phải tại $x = 1$', content: `Ta có $\\lim_{x\\to 1^+} f(x) = \\lim_{x\\to 1^+} \\frac{(x - 1)(x + 1)}{x - 1} = \\lim_{x\\to 1^+} (x + 1) = 2$.` },
        { role: 'Tính giới hạn bên trái tại $x = 1$', content: `Ta có $\\lim_{x\\to 1^-} f(x) = \\lim_{x\\to 1^-} (mx + 1) = m + 1$.` },
        { role: 'Cho hai giới hạn một bên bằng nhau', content: `Hàm số có giới hạn khi $x \\to 1 \\iff \\lim_{x\\to 1^+} f(x) = \\lim_{x\\to 1^-} f(x) \\iff m + 1 = 2 \\iff m = 1$.` },
      ],
      'Áp dụng định lí giới hạn một bên SGK trang 114.',
      'Bài tập chuẩn SGK Toán 11 Tập 1 trang 118.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b16_d1' : 'g11_b16_d2',
    `Đề ôn Bài 16 - Đề số ${variant}`,
    'Bài 16. Giới hạn của hàm số (SGK Toán 11 Tập 1 trang 111)',
    'Đề ôn tập giới hạn hữu hạn tại một điểm, giới hạn một bên, giới hạn tại vô cực và giới hạn vô cực.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai17Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b17-d1' : 'g11-b17-d2';
  const topic = 'Bài 17. Hàm số liên tục';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa điểm $x_0$. Hàm số $f(x)$ được gọi là **liên tục tại điểm** $x_0$ nếu:`,
      [
        `$\\lim_{x\\to x_0} f(x) = f(x_0)$`,
        `$\\lim_{x\\to x_0^+} f(x) = f(x_0)$`,
        `$\\lim_{x\\to x_0} f(x)$ tồn tại hữu hạn`,
        `$f(x_0) = 0$`,
      ],
      'A',
      `Theo định nghĩa SGK trang 119: Hàm số $f(x)$ liên tục tại điểm $x_0$ nếu $\\lim_{x\\to x_0} f(x) = f(x_0)$.`,
      'Ba điều kiện để liên tục tại $x_0$: $f(x_0)$ xác định, tồn tại $\\lim_{x\\to x_0} f(x)$, và hai giá trị đó bằng nhau.'
    ),
    makeMC(
      p, 2, topic,
      `Hàm số $y = f(x)$ không liên tục tại điểm $x_0$ thì ta nói hàm số $f(x)$:`,
      [
        `Gián đoạn tại điểm $x_0$`,
        `Đơn điệu tại điểm $x_0$`,
        `Đạt cực trị tại điểm $x_0$`,
        `Tuần hoàn tại điểm $x_0$`,
      ],
      'A',
      `Theo SGK trang 119: Hàm số không liên tục tại $x_0$ được gọi là gián đoạn tại điểm đó.`,
      'Điểm $x_0$ mà tại đó hàm số không liên tục gọi là điểm gián đoạn.'
    ),
    makeMC(
      p, 3, topic,
      `Hàm số nào dưới đây **liên tục trên toàn bộ tập số thực** $\\mathbb{R}$?`,
      [
        `$y = x^3 - 3x^2 + 2$`,
        `$y = \\frac{x + 1}{x - 2}$`,
        `$y = \\tan x$`,
        `$y = \\sqrt{x - 1}$`,
      ],
      'A',
      `Theo tính chất SGK trang 120: Mọi hàm đa thức đều liên tục trên toàn bộ tập số thực $\\mathbb{R}$.`,
      'Hàm đa thức, hàm $\\sin x, \\cos x$ liên tục trên toàn bộ $\\mathbb{R}$.'
    ),
    makeMC(
      p, 4, topic,
      `Hàm số phân thức $y = \\frac{2x + 1}{x - ${variant === 1 ? 3 : 5}}$ gián đoạn tại điểm nào dưới đây?`,
      [
        `$x = ${variant === 1 ? 3 : 5}$`,
        `$x = -\\frac{1}{2}$`,
        `$x = 2$`,
        `$x = 0$`,
      ],
      'A',
      `Hàm phân thức hữu tỉ liên tục trên từng khoảng xác định và bị gián đoạn tại nghiệm của mẫu số là $x = ${variant === 1 ? 3 : 5}$.`,
      'Điểm không thuộc tập xác định luôn là điểm gián đoạn của hàm số.'
    ),
    makeMC(
      p, 5, topic,
      `Hàm số $y = f(x)$ được gọi là **liên tục trên đoạn** $[a; b]$ nếu:`,
      [
        `Nó liên tục trên khoảng $(a; b)$ và $\\lim_{x\\to a^+} f(x) = f(a),\\ \\lim_{x\\to b^-} f(x) = f(b)$`,
        `Nó chỉ cần liên tục trên khoảng $(a; b)$`,
        `$f(a) = f(b)$`,
        `$\\lim_{x\\to a^-} f(x) = f(a)$ và $\\lim_{x\\to b^+} f(x) = f(b)$`,
      ],
      'A',
      `Theo khung kiến thức SGK trang 120: Hàm số liên tục trên đoạn $[a; b]$ nếu liên tục trên $(a; b)$ và liên tục phải tại $a$, liên tục trái tại $b$.`,
      'Chú ý hướng tiến vào bên trong đoạn $[a; b]$: $x \\to a^+$ và $x \\to b^-$.'
    ),
    makeMC(
      p, 6, topic,
      `Cho hai hàm số $y = f(x)$ và $y = g(x)$ cùng liên tục tại điểm $x_0$. Hàm số $y = \\frac{f(x)}{g(x)}$ liên tục tại $x_0$ khi nào?`,
      [`Khi $g(x_0) \\ne 0$`, `Với mọi $g(x_0) \\in \\mathbb{R}$`, `Khi $f(x_0) = 0$`, `Khi $g(x_0) = 0$`],
      'A',
      `Theo định lí SGK trang 121: Thương $\\frac{f(x)}{g(x)}$ của hai hàm số liên tục tại $x_0$ sẽ liên tục tại $x_0$ nếu $g(x_0) \\ne 0$.`,
      'Tổng, hiệu, tích luôn liên tục tại $x_0$; riêng thương cần điều kiện mẫu khác $0$ tại $x_0$.'
    ),
    makeMC(
      p, 7, topic,
      `Theo định lí về sự tồn tại nghiệm của phương trình (SGK trang 121), nếu hàm số $y = f(x)$ liên tục trên đoạn $[a; b]$ và $f(a) \\cdot f(b) < 0$ thì phương trình $f(x) = 0$ có:`,
      [
        `Ít nhất một nghiệm thuộc khoảng $(a; b)$`,
        `Duy nhất một nghiệm thuộc khoảng $(a; b)$`,
        `Không có nghiệm nào trên khoảng $(a; b)$`,
        `Đúng hai nghiệm thuộc khoảng $(a; b)$`,
      ],
      'A',
      `Định lí SGK trang 121 khẳng định tồn tại **ít nhất một** điểm $c \\in (a; b)$ sao cho $f(c) = 0$.`,
      'Chú ý cụm từ "ít nhất một nghiệm" (chứ không phải "duy nhất một nghiệm").'
    ),
    makeMC(
      p, 8, topic,
      `Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{khi } x \\ne 2 \\\\ m & \\text{khi } x = 2 \\end{cases}$. Giá trị của tham số $m$ để hàm số liên tục tại $x = 2$ là:`,
      [`$m = 4$`, `$m = 2$`, `$m = 0$`, `$m = -4$`],
      'A',
      `Ta có $\\lim_{x\\to 2} f(x) = \\lim_{x\\to 2}(x + 2) = 4$. Để hàm số liên tục tại $x = 2$ thì $f(2) = m = 4$.`,
      'Cho $f(x_0) = \\lim_{x\\to x_0} f(x)$.'
    ),
    makeMC(
      p, 9, topic,
      `Cho hàm số $f(x) = x^3 + 2x - 1$. Khẳng định nào sau đây là đúng?`,
      [
        `Phương trình $f(x) = 0$ có ít nhất một nghiệm trong khoảng $(0; 1)$`,
        `Phương trình $f(x) = 0$ vô nghiệm trên $(0; 1)$`,
        `$f(0) \\cdot f(1) > 0$`,
        `Hàm số $f(x)$ gián đoạn tại $x = 0$`,
      ],
      'A',
      `Hàm đa thức $f(x)$ liên tục trên $[0; 1]$, có $f(0) = -1 < 0$ và $f(1) = 2 > 0 \\Rightarrow f(0)f(1) = -2 < 0$, nên phương trình có ít nhất $1$ nghiệm trong $(0; 1)$.`,
      'Tính $f(a)$ và $f(b)$ ở hai đầu đoạn rồi kiểm tra dấu của tích $f(a)f(b) < 0$.'
    ),
    makeMC(
      p, 10, topic,
      `Hàm số $y = \\sqrt{x - 3}$ liên tục trên tập nào dưới đây?`,
      [`$[3; +\\infty)$`, `$(-\\infty; 3]$`, `$\\mathbb{R}$`, `$(-\\infty; +\\infty)$`],
      'A',
      `Hàm số có tập xác định $[3; +\\infty)$, liên tục trên $(3; +\\infty)$ và $\\lim_{x\\to 3^+} \\sqrt{x - 3} = 0 = f(3)$ nên liên tục trên $[3; +\\infty)$.`,
      'Hàm căn thức $\\sqrt{x - a}$ liên tục trên nửa khoảng $[a; +\\infty)$.'
    ),
    makeMC(
      p, 11, topic,
      `Cho hàm số $f(x) = \\begin{cases} 3x - 1 & \\text{khi } x \\ge 1 \\\\ x + a & \\text{khi } x < 1 \\end{cases}$. Để hàm số liên tục tại $x = 1$ thì giá trị của $a$ bằng:`,
      [`$1$`, `$2$`, `$-1$`, `$3$`],
      'A',
      `Ta có $f(1) = \\lim_{x\\to 1^+} f(x) = 2$ và $\\lim_{x\\to 1^-} f(x) = 1 + a$. Hàm số liên tục tại $x = 1 \\iff 1 + a = 2 \\iff a = 1$.`,
      'Hàm cho bởi hai công thức tại $x_0$: cho giới hạn trái bằng giới hạn phải và bằng $f(x_0)$.'
    ),
    makeMC(
      p, 12, topic,
      `Trên mặt phẳng tọa độ, đồ thị của một hàm số liên tục trên đoạn $[a; b]$ là:`,
      [
        `Một đường liền nét nối từ điểm $(a; f(a))$ đến điểm $(b; f(b))$`,
        `Một đường đứt đoạn tại ít nhất một điểm`,
        `Luôn là một đoạn thẳng`,
        `Một tập hợp các điểm rời rạc`,
      ],
      'A',
      `Theo nhận xét hình học SGK trang 120: Đồ thị của một hàm số liên tục trên một khoảng hay một đoạn là một đường liền nét.`,
      'Hình ảnh trực quan của hàm số liên tục là đồ thị liền nét không bị đứt gãy.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hàm số $f(x) = \\begin{cases} \\frac{x^2 - 3x + 2}{x - 1} & \\text{khi } x \\ne 1 \\\\ 2m + 1 & \\text{khi } x = 1 \\end{cases}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Trên mỗi khoảng $(-\\infty; 1)$ và $(1; +\\infty)$, hàm số $f(x)$ luôn liên tục.`, isCorrect: true, exp: `Với $x \\ne 1$, $f(x)$ là hàm phân thức hữu tỉ có mẫu khác $0$ nên liên tục.` },
        { text: `$\\lim_{x\\to 1} f(x) = -1$.`, isCorrect: true, exp: `$\\lim_{x\\to 1} \\frac{(x-1)(x-2)}{x-1} = \\lim_{x\\to 1}(x - 2) = -1$.` },
        { text: `Với $m = 0$ thì hàm số $f(x)$ liên tục tại điểm $x = 1$.`, isCorrect: false, exp: `Khi $m = 0$ thì $f(1) = 1 \\ne -1 = \\lim_{x\\to 1} f(x)$ nên hàm số gián đoạn tại $x = 1$.` },
        { text: `Hàm số $f(x)$ liên tục trên toàn bộ $\\mathbb{R}$ khi và chỉ khi $m = -1$.`, isCorrect: true, exp: `$2m + 1 = -1 \\iff m = -1$.` },
      ],
      'Để hàm số liên tục trên $\\mathbb{R}$, chỉ cần nối liền điểm gián đoạn có thể khử tại $x = 1$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho phương trình $x^3 - 3x + 1 = 0\\ (1)$. Đặt $f(x) = x^3 - 3x + 1$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Hàm số $f(x)$ liên tục trên toàn bộ tập số thực $\\mathbb{R}$.`, isCorrect: true, exp: `$f(x)$ là hàm đa thức nên liên tục trên $\\mathbb{R}$.` },
        { text: `Ta có $f(-2) = -1,\\ f(0) = 1,\\ f(1) = -1,\\ f(2) = 3$.`, isCorrect: true, exp: `Thay trực tiếp các giá trị $x = -2; 0; 1; 2$ vào $f(x) = x^3 - 3x + 1$.` },
        { text: `Phương trình $(1)$ có ít nhất một nghiệm trên mỗi khoảng $(-2; 0),\\ (0; 1)$ và $(1; 2)$.`, isCorrect: true, exp: `Vì $f(-2)f(0) = -1 < 0,\\ f(0)f(1) = -1 < 0$ và $f(1)f(2) = -3 < 0$.` },
        { text: `Phương trình $(1)$ có đúng $3$ nghiệm thực phân biệt.`, isCorrect: true, exp: `Phương trình bậc ba có tối đa $3$ nghiệm, mà trên $3$ khoảng rời nhau đã có ít nhất $3$ nghiệm nên có đúng $3$ nghiệm.` },
      ],
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 122 dùng định lí giá trị trung gian chứng minh phương trình bậc 3 có 3 nghiệm phân biệt.'
    ),
    makeTF(
      p, 3, topic,
      `Cước phí gửi bưu phẩm trong nước theo khối lượng $x$ (gam, $0 < x \\le 1000$) của một hãng vận chuyển được cho bởi hàm số $C(x) = \\begin{cases} 15\\,000 & \\text{khi } 0 < x \\le 250 \\\\ 25\\,000 & \\text{khi } 250 < x \\le 500 \\\\ 40\\,000 & \\text{khi } 500 < x \\le 1000 \\end{cases}$ (đồng):`,
      [
        { text: `Tại $x = 250$, ta có $\\lim_{x\\to 250^-} C(x) = 15\\,000$ và $\\lim_{x\\to 250^+} C(x) = 25\\,000$.`, isCorrect: true, exp: `Khi tiến đến $250$ từ bên trái thì $C(x) = 15\\,000$; từ bên phải thì $C(x) = 25\\,000$.` },
        { text: `Hàm số $C(x)$ bị gián đoạn tại điểm $x = 250$ và tại điểm $x = 500$.`, isCorrect: true, exp: `Tại $x = 250$ và $x = 500$, giới hạn trái khác giới hạn phải (bước nhảy cước phí).` },
        { text: `Hàm số $C(x)$ liên tục tại điểm $x = 300$.`, isCorrect: true, exp: `Điểm $x = 300 \\in (250; 500)$, trên khoảng này hàm hằng $C(x) = 25\\,000$ liên tục.` },
        { text: `Đồ thị của hàm số $C(x)$ trên $(0; 1000]$ là một đường liền nét không bị đứt đoạn.`, isCorrect: false, exp: `Đây là hàm bậc thang có $2$ điểm nhảy bậc gián đoạn tại $250$ và $500$.` },
      ],
      'Bài toán thực tiễn hàm bậc thang (cước phí bưu điện / giá gửi xe) minh họa điểm gián đoạn trong SGK trang 122.'
    ),
    makeTF(
      p, 4, topic,
      `Xét tính liên tục của các hàm số sơ cấp trên tập xác định của chúng:`,
      [
        { text: `Hàm số $y = \\sin x + \\cos x$ liên tục trên $\\mathbb{R}$.`, isCorrect: true, exp: `Tổng của hai hàm số liên tục trên $\\mathbb{R}$ là hàm số liên tục trên $\\mathbb{R}$.` },
        { text: `Hàm số $y = \\tan x$ liên tục trên từng khoảng $\\left(-\\frac{\\pi}{2} + k\\pi;\\ \\frac{\\pi}{2} + k\\pi\\right)\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `Đúng theo Định lí SGK trang 120.` },
        { text: `Hàm số $y = \\frac{x + 2}{x^2 + 1}$ có một điểm gián đoạn trên $\\mathbb{R}$.`, isCorrect: false, exp: `Vì $x^2 + 1 \\ge 1 > 0,\\ \\forall x \\in \\mathbb{R}$ nên hàm số liên tục trên toàn bộ $\\mathbb{R}$.` },
        { text: `Phương trình $\\cos x = x$ có ít nhất một nghiệm thuộc khoảng $\\left(0; \\frac{\\pi}{2}\\right)$.`, isCorrect: true, exp: `Xét $h(x) = \\cos x - x$ liên tục trên $[0; \\pi/2]$, có $h(0) = 1 > 0$ và $h(\\pi/2) = -\\pi/2 < 0 \\Rightarrow h(0)h(\\pi/2) < 0$.` },
      ],
      'Khi mẫu số của hàm phân thức vô nghiệm thực thì hàm phân thức liên tục trên toàn bộ $\\mathbb{R}$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tìm giá trị của tham số $m$ để hàm số $f(x) = \\begin{cases} \\frac{x^2 - ${variant === 1 ? 9 : 16}}{x - ${variant === 1 ? 3 : 4}} & \\text{khi } x \\ne ${variant === 1 ? 3 : 4} \\\\ m & \\text{khi } x = ${variant === 1 ? 3 : 4} \\end{cases}$ liên tục tại $x = ${variant === 1 ? 3 : 4}$.`,
      [variant === 1 ? '6' : '8'],
      `Ta có $m = \\lim_{x\\to ${variant === 1 ? 3 : 4}} (x + ${variant === 1 ? 3 : 4}) = ${variant === 1 ? 6 : 8}$.`,
      'Cho $m$ bằng giới hạn của hàm số tại $x_0$.'
    ),
    makeSA(
      p, 2, topic,
      `Tìm tham số $a$ để hàm số $f(x) = \\begin{cases} 2x + 3 & \\text{khi } x \\ge 2 \\\\ ax - 1 & \\text{khi } x < 2 \\end{cases}$ liên tục tại $x = 2$.`,
      ['4'],
      `Điều kiện liên tục tại $x = 2$: $2a - 1 = 2(2) + 3 = 7 \\iff 2a = 8 \\iff a = 4$.`,
      'Cho giới hạn trái bằng giá trị $f(2)$.'
    ),
    makeSA(
      p, 3, topic,
      `Tìm tham số $m$ để hàm số $f(x) = \\begin{cases} \\frac{\\sqrt{x + 3} - 2}{x - 1} & \\text{khi } x > 1 \\\\ m & \\text{khi } x \\le 1 \\end{cases}$ liên tục tại $x = 1$ (viết dưới dạng số thập phân).`,
      ['0.25', '0,25', '1/4'],
      `Ta có $\\lim_{x\\to 1^+} \\frac{\\sqrt{x+3}-2}{x-1} = \\frac{1}{4} = 0,25 \\Rightarrow m = 0,25$.`,
      'Nhân liên hợp để tính giới hạn phải rồi cho bằng $m$.'
    ),
    makeSA(
      p, 4, topic,
      `Hàm số $y = \\frac{3x - 1}{x^2 - 5x + 6}$ có bao nhiêu điểm gián đoạn trên $\\mathbb{R}$?`,
      ['2'],
      `Mẫu số $x^2 - 5x + 6 = 0 \\iff x = 2$ hoặc $x = 3$, nên hàm số có $2$ điểm gián đoạn.`,
      'Số điểm gián đoạn của hàm phân thức bằng số nghiệm thực phân biệt của mẫu số.'
    ),
    makeSA(
      p, 5, topic,
      `Cho hàm số đa thức $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $f(1) = -2,\\ f(2) = 3,\\ f(3) = -1,\\ f(4) = 5$. Phương trình $f(x) = 0$ có ít nhất bao nhiêu nghiệm trên khoảng $(1; 4)$?`,
      ['3'],
      `Vì $f(1)f(2) < 0,\\ f(2)f(3) < 0,\\ f(3)f(4) < 0$ nên phương trình có ít nhất $1$ nghiệm trên mỗi khoảng $(1; 2),\\ (2; 3),\\ (3; 4)$, tổng cộng ít nhất $3$ nghiệm.`,
      'Đếm số lần đổi dấu của dãy giá trị $f(x_i)$.'
    ),
    makeSA(
      p, 6, topic,
      `Tìm giá trị của tham số $k$ để hàm số $f(x) = \\begin{cases} x^2 + kx & \\text{khi } x \\le 2 \\\\ 3x + 2 & \\text{khi } x > 2 \\end{cases}$ liên tục trên $\\mathbb{R}$.`,
      ['2'],
      `Liên tục tại $x = 2 \\iff 2^2 + 2k = 3(2) + 2 \\iff 4 + 2k = 8 \\iff k = 2$.`,
      'Thay $x = 2$ vào hai nhánh và cho bằng nhau.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Xét tính liên tục của hàm số $f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1} & \\text{khi } x \\ne 1 \\\\ 2 & \\text{khi } x = 1 \\end{cases}$ tại điểm $x_0 = 1$. Hãy sắp xếp các bước giải.`,
      `Kết luận hàm số liên tục tại $x_0 = 1$.`,
      [
        { role: 'Tính giá trị của hàm số tại $x_0 = 1$', content: `Hàm số xác định trên $\\mathbb{R}$ và tại $x_0 = 1$ ta có $f(1) = 2$.` },
        { role: 'Tính giới hạn $\\lim_{x\\to 1} f(x)$', content: `Ta có $\\lim_{x\\to 1} f(x) = \\lim_{x\\to 1} \\frac{(x - 1)(x + 1)}{x - 1} = \\lim_{x\\to 1} (x + 1) = 2$.` },
        { role: 'So sánh và kết luận', content: `Vì $\\lim_{x\\to 1} f(x) = f(1) = 2$ nên hàm số $f(x)$ liên tục tại điểm $x_0 = 1$.` },
      ],
      'Trình bày đúng 3 bước chuẩn theo định nghĩa hàm số liên tục tại một điểm (SGK trang 119).',
      'Ví dụ 1 SGK Toán 11 Tập 1 trang 119.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Chứng minh rằng phương trình $x^5 - 3x - 1 = 0$ luôn có ít nhất một nghiệm thực thuộc khoảng $(1; 2)$. Hãy sắp xếp các bước giải.`,
      `Phương trình có ít nhất một nghiệm trên $(1; 2)$.`,
      [
        { role: 'Đặt hàm số và xét tính liên tục trên đoạn $[1; 2]$', content: `Đặt $f(x) = x^5 - 3x - 1$. Vì $f(x)$ là hàm đa thức nên $f(x)$ liên tục trên $\\mathbb{R}$, do đó liên tục trên đoạn $[1; 2]$.` },
        { role: 'Tính giá trị tại hai đầu mút và xét dấu của tích', content: `Ta có $f(1) = 1^5 - 3(1) - 1 = -3 < 0$ và $f(2) = 2^5 - 3(2) - 1 = 25 > 0$, suy ra $f(1) \\cdot f(2) = -75 < 0$.` },
        { role: 'Áp dụng định lí kết luận', content: `Theo định lí về sự tồn tại nghiệm, tồn tại ít nhất một điểm $c \\in (1; 2)$ sao cho $f(c) = 0$, tức phương trình có ít nhất một nghiệm thuộc $(1; 2)$.` },
      ],
      'Trong bài tự luận, bắt buộc phải nêu câu "Hàm số $f(x)$ liên tục trên đoạn $[a; b]$" trước khi xét $f(a) \\cdot f(b) < 0$.',
      'Ví dụ 5 SGK Toán 11 Tập 1 trang 122.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b17_d1' : 'g11_b17_d2',
    `Đề ôn Bài 17 - Đề số ${variant}`,
    'Bài 17. Hàm số liên tục (SGK Toán 11 Tập 1 trang 119)',
    'Đề ôn tập hàm số liên tục tại một điểm, trên một khoảng/đoạn và định lí tồn tại nghiệm của phương trình.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Chuong5ReviewExam(variant: 1 | 2): ExamSet {
  const base15 = buildG11Bai15Exam(variant);
  const base16 = buildG11Bai16Exam(variant);
  const base17 = buildG11Bai17Exam(variant);
  const p = variant === 1 ? 'g11-c5-d1' : 'g11-c5-d2';

  const part1 = [
    ...base15.part1.slice(0, 4),
    ...base16.part1.slice(0, 4),
    ...base17.part1.slice(0, 4),
  ].map((q, idx) => ({ ...q, id: `${p}-p1-q${idx + 1}`, number: idx + 1 }));

  const part2 = [
    base15.part2[2],
    base16.part2[0],
    base16.part2[3],
    base17.part2[1],
  ].map((q, idx) => ({ ...q, id: `${p}-p2-q${idx + 1}`, number: idx + 1 }));

  const part3 = [
    base15.part3[0],
    base15.part3[1],
    base16.part3[0],
    base16.part3[1],
    base17.part3[0],
    base17.part3[4],
  ].map((q, idx) => ({ ...q, id: `${p}-p3-q${idx + 1}`, number: idx + 1 }));

  const part4 = [
    base16.part4[0],
    base17.part4[1],
  ].map((q, idx) => ({ ...q, id: `${p}-p4-q${idx + 1}`, number: idx + 1 }));

  return makeLessonExam(
    variant === 1 ? 'g11_c5_d1' : 'g11_c5_d2',
    `Đề ôn tập Chương V - Đề số ${variant}`,
    'Bài tập cuối chương V. Giới hạn. Hàm số liên tục (SGK trang 123)',
    'Đề tổng hợp toàn bộ kiến thức Chương V Toán 11 Tập 1.',
    part1, part2, part3, part4, 11
  );
}

// ============================================================================
// CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT (Bài 18 -> Bài 21 + Ôn tập, Tập 2)
// ============================================================================

function buildG11Bai18Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b18-d1' : 'g11-b18-d2';
  const topic = 'Bài 18. Luỹ thừa với số mũ thực';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Với mọi số thực $a \\ne 0$ và số nguyên dương $n$, khẳng định nào sau đây là **đúng**?`,
      [
        `$a^0 = 1$ và $a^{-n} = \\frac{1}{a^n}$`,
        `$a^0 = 0$ và $a^{-n} = -a^n$`,
        `$a^0 = 1$ và $a^{-n} = -\\frac{1}{a^n}$`,
        `$a^0 = a$ và $a^{-n} = \\frac{1}{a^n}$`,
      ],
      'A',
      `Theo định nghĩa SGK Tập 2 trang 4: Với $a \\ne 0$, ta có $a^0 = 1$ và $a^{-n} = \\frac{1}{a^n}$.`,
      'Số mũ âm biến luỹ thừa thành nghịch đảo chứ không làm đổi dấu của số đó.'
    ),
    makeMC(
      p, 2, topic,
      `Với $a > 0$, biểu thức $a^{\\frac{3}{4}}$ được viết dưới dạng căn thức là:`,
      [`$\\sqrt[4]{a^3}$`, `$\\sqrt[3]{a^4}$`, `$\\frac{1}{a^{3/4}}$`, `$a^{4/3}$`],
      'A',
      `Theo định nghĩa luỹ thừa số mũ hữu tỉ (SGK trang 6): $a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$, nên $a^{\\frac{3}{4}} = \\sqrt[4]{a^3}$.`,
      'Tử số là số mũ bên trong, mẫu số là bậc của căn.'
    ),
    makeMC(
      p, 3, topic,
      `Giá trị của biểu thức $P = ${variant === 1 ? '8^{\\frac{2}{3}}' : '27^{\\frac{2}{3}}'}$ bằng:`,
      [`$${variant === 1 ? 4 : 9}$`, `$${variant === 1 ? 2 : 3}$`, `$${variant === 1 ? 16 : 81}$`, `$${variant === 1 ? 6 : 18}$`],
      'A',
      `Ta có $${variant === 1 ? '8^{2/3} = (2^3)^{2/3} = 2^2 = 4' : '27^{2/3} = (3^3)^{2/3} = 3^2 = 9'}$.`,
      'Đưa cơ số về luỹ thừa bậc 3 rồi áp dụng $(a^m)^n = a^{mn}$.'
    ),
    makeMC(
      p, 4, topic,
      `Cho $a > 0$. Rút gọn biểu thức $A = a^{\\frac{1}{3}} \\cdot \\sqrt{a}$ ta được:`,
      [`$a^{\\frac{5}{6}}$`, `$a^{\\frac{1}{6}}$`, `$a^{\\frac{2}{3}}$`, `$a^{\\frac{3}{2}}$`],
      'A',
      `Ta có $A = a^{\\frac{1}{3}} \\cdot a^{\\frac{1}{2}} = a^{\\frac{1}{3} + \\frac{1}{2}} = a^{\\frac{5}{6}}$.`,
      'Viết $\\sqrt{a} = a^{1/2}$ rồi cộng hai số mũ.'
    ),
    makeMC(
      p, 5, topic,
      `Với $a, b > 0$ và $\\alpha, \\beta \\in \\mathbb{R}$, đẳng thức nào sau đây là **sai**?`,
      [
        `$(a^\\alpha)^\\beta = a^{\\alpha + \\beta}$`,
        `$a^\\alpha \\cdot a^\\beta = a^{\\alpha + \\beta}$`,
        `$\\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}$`,
        `$(ab)^\\alpha = a^\\alpha b^\\alpha$`,
      ],
      'A',
      `Tính chất đúng là $(a^\\alpha)^\\beta = a^{\\alpha \\cdot \\beta}$ (nhân hai số mũ, không phải cộng).`,
      'Phân biệt nhân hai luỹ thừa cùng cơ số ($a^\\alpha a^\\beta = a^{\\alpha+\\beta}$) và luỹ thừa của luỹ thừa ($(a^\\alpha)^\\beta = a^{\\alpha\\beta}$).'
    ),
    makeMC(
      p, 6, topic,
      `Cho số thực $a$ thỏa mãn $0 < a < 1$. Nếu $a^\\alpha > a^\\beta$ thì:`,
      [`$\\alpha < \\beta$`, `$\\alpha > \\beta$`, `$\\alpha = \\beta$`, `$\\alpha \\ge \\beta$`],
      'A',
      `Theo tính chất SGK Tập 2 trang 8: Khi cơ số $0 < a < 1$ thì $a^\\alpha > a^\\beta \\iff \\alpha < \\beta$ (đổi chiều bất đẳng thức).`,
      'Cơ số lớn hơn 1 giữ nguyên chiều; cơ số giữa 0 và 1 đổi chiều.'
    ),
    makeMC(
      p, 7, topic,
      `Với mọi số thực $a$, đẳng thức $\\sqrt[4]{a^4}$ bằng:`,
      [`$|a|$`, `$a$`, `$-a$`, `$a^2$`],
      'A',
      `Theo tính chất căn bậc $n$ (SGK trang 5): Với $n$ chẵn thì $\\sqrt[n]{a^n} = |a|$.`,
      'Căn bậc lẻ $\\sqrt[2k+1]{a^{2k+1}} = a$, còn căn bậc chẵn $\\sqrt[2k]{a^{2k}} = |a|$.'
    ),
    makeMC(
      p, 8, topic,
      `Rút gọn biểu thức $B = \\frac{a^{\\sqrt{3} + 1} \\cdot a^{2 - \\sqrt{3}}}{(a^{\\sqrt{2}})^{\\sqrt{2}}}$ (với $a > 0$) ta được:`,
      [`$a$`, `$a^2$`, `$1$`, `$a^3$`],
      'A',
      `Tử số bằng $a^{(\\sqrt{3}+1) + (2-\\sqrt{3})} = a^3$. Mẫu số bằng $a^{\\sqrt{2}\\cdot\\sqrt{2}} = a^2$. Suy ra $B = \\frac{a^3}{a^2} = a$.`,
      'Ví dụ chuẩn về rút gọn luỹ thừa với số mũ vô tỉ trong SGK trang 8.'
    ),
    makeMC(
      p, 9, topic,
      `Giá trị của biểu thức $C = \\left(\\frac{1}{16}\\right)^{-0,75} + 81^{0,5}$ bằng:`,
      [`$17$`, `$13$`, `$9$`, `$25$`],
      'A',
      `Ta có $(16^{-1})^{-3/4} = 16^{3/4} = (2^4)^{3/4} = 2^3 = 8$ và $81^{1/2} = 9$. Suy ra $C = 8 + 9 = 17$.`,
      'Đổi số thập phân $0,75 = \\frac{3}{4}$ và $0,5 = \\frac{1}{2}$.'
    ),
    makeMC(
      p, 10, topic,
      `Cho $a$ là số thực dương và $a^{\\alpha} > a^{\\beta}$ với $\\alpha = \\sqrt{2},\\ \\beta = \\sqrt{3}$. Khi đó cơ số $a$ thỏa mãn:`,
      [`$0 < a < 1$`, `$a > 1$`, `$a = 1$`, `$a < 0$`],
      'A',
      `Vì $\\sqrt{2} < \\sqrt{3}$ mà $a^{\\sqrt{2}} > a^{\\sqrt{3}}$ (ngược chiều) nên cơ số $a$ phải thỏa mãn $0 < a < 1$.`,
      'So sánh hai số mũ để suy ra miền của cơ số $a$.'
    ),
    makeMC(
      p, 11, topic,
      `Với $x > 0$, biểu thức $P = \\sqrt{x \\sqrt{x}}$ viết dưới dạng luỹ thừa với số mũ hữu tỉ là:`,
      [`$x^{\\frac{3}{4}}$`, `$x^{\\frac{1}{4}}$`, `$x^{\\frac{2}{3}}$`, `$x^{\\frac{3}{2}}$`],
      'A',
      `Ta có $\\sqrt{x \\sqrt{x}} = \\left(x \\cdot x^{\\frac{1}{2}}\\right)^{\\frac{1}{2}} = \\left(x^{\\frac{3}{2}}\\right)^{\\frac{1}{2}} = x^{\\frac{3}{4}}$.`,
      'Biến đổi từ căn trong ra căn ngoài.'
    ),
    makeMC(
      p, 12, topic,
      `Cho $3^x = 4$. Giá trị của biểu thức $9^x + 3^{-x}$ bằng:`,
      [`$\\frac{65}{4}$`, `$\\frac{17}{4}$`, `$16$`, `$\\frac{33}{4}$`],
      'A',
      `Ta có $9^x = (3^x)^2 = 4^2 = 16$ và $3^{-x} = \\frac{1}{3^x} = \\frac{1}{4}$. Suy ra $9^x + 3^{-x} = 16 + \\frac{1}{4} = \\frac{65}{4}$.`,
      'Biểu diễn $9^x = (3^x)^2$ và $3^{-x} = (3^x)^{-1}$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho $a, b$ là các số thực dương. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `$\\sqrt[3]{a^2 \\sqrt{a}} = a^{\\frac{5}{6}}$.`, isCorrect: true, exp: `$\\sqrt[3]{a^2 \\cdot a^{1/2}} = (a^{5/2})^{1/3} = a^{5/6}$.` },
        { text: `$\\frac{a^{\\frac{4}{3}} b + a b^{\\frac{4}{3}}}{\\sqrt[3]{a} + \\sqrt[3]{b}} = ab$.`, isCorrect: true, exp: `Đặt $ab$ ở tử ra ngoài: $\\frac{ab(a^{1/3} + b^{1/3})}{a^{1/3} + b^{1/3}} = ab$.` },
        { text: `Với $a > 1$ thì $a^{\\sqrt{5}} < a^2$.`, isCorrect: false, exp: `Vì $\\sqrt{5} > \\sqrt{4} = 2$ và $a > 1$ nên $a^{\\sqrt{5}} > a^2$.` },
        { text: `Với mọi $a > 0$, ta luôn có $(a^x + a^{-x})^2 - (a^x - a^{-x})^2 = 4$.`, isCorrect: true, exp: `Khai triển: $(a^{2x} + 2 + a^{-2x}) - (a^{2x} - 2 + a^{-2x}) = 4$.` },
      ],
      'Sử dụng $a^x \\cdot a^{-x} = a^0 = 1$.'
    ),
    makeTF(
      p, 2, topic,
      `Ông An gửi tiết kiệm $P = 200$ triệu đồng vào ngân hàng theo thể thức lãi kép kì hạn $1$ năm với lãi suất $r = 6,5\\%$/năm. Số tiền cả vốn lẫn lãi sau $N$ năm là $A = P(1 + r)^N$ (SGK Tập 2 trang 9):`,
      [
        { text: `Sau $1$ năm, số tiền ông An có là $213$ triệu đồng.`, isCorrect: true, exp: `$A_1 = 200(1 + 0,065)^1 = 213$ triệu đồng.` },
        { text: `Sau $3$ năm, số tiền ông An nhận được là $200 \\cdot (1,065)^3$ triệu đồng.`, isCorrect: true, exp: `Áp dụng công thức lãi kép với $N = 3$.` },
        { text: `Sau $5$ năm, số tiền cả vốn lẫn lãi của ông An vượt quá $270$ triệu đồng.`, isCorrect: true, exp: `$200 \\cdot (1,065)^5 \\approx 274,02 > 270$ triệu đồng.` },
        { text: `Sau $10$ năm, số tiền của ông An tăng gấp hơn $3$ lần số vốn ban đầu.`, isCorrect: false, exp: `$(1,065)^{10} \\approx 1,877 < 3$ (chưa đến $2$ lần vốn ban đầu).` },
      ],
      'Công thức lãi kép $A = P(1 + r)^N$ là ứng dụng thực tiễn trọng tâm của luỹ thừa trong SGK Toán 11 Tập 2.'
    ),
    makeTF(
      p, 3, topic,
      `Cho số thực $x$ thỏa mãn $2^x + 2^{-x} = 3$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Tích $2^x \\cdot 2^{-x} = 1$.`, isCorrect: true, exp: `$2^x \\cdot 2^{-x} = 2^0 = 1$.` },
        { text: `Giá trị của $4^x + 4^{-x}$ bằng $7$.`, isCorrect: true, exp: `$4^x + 4^{-x} = (2^x + 2^{-x})^2 - 2 = 3^2 - 2 = 7$.` },
        { text: `Giá trị của $8^x + 8^{-x}$ bằng $18$.`, isCorrect: true, exp: `$8^x + 8^{-x} = (2^x + 2^{-x})^3 - 3(2^x + 2^{-x}) = 27 - 9 = 18$.` },
        { text: `Giá trị của $|2^x - 2^{-x}|$ bằng $\\sqrt{5}$.`, isCorrect: true, exp: `$(2^x - 2^{-x})^2 = (2^x + 2^{-x})^2 - 4 = 9 - 4 = 5 \\Rightarrow |2^x - 2^{-x}| = \\sqrt{5}$.` },
      ],
      'Bài tập kinh điển kết hợp hằng đẳng thức đại số với tính chất $a^x \\cdot a^{-x} = 1$.'
    ),
    makeTF(
      p, 4, topic,
      `Xét tính đúng sai của các phép tính với căn bậc $n$ và luỹ thừa:`,
      [
        { text: `$\\sqrt[3]{-27} = -3$.`, isCorrect: true, exp: `Vì $(-3)^3 = -27$.` },
        { text: `$\\sqrt[4]{16} = 2$.`, isCorrect: true, exp: `Vì $2 > 0$ và $2^4 = 16$.` },
        { text: `$(-8)^{\\frac{1}{3}}$ được định nghĩa trong tập luỹ thừa với số mũ hữu tỉ cơ số âm.`, isCorrect: false, exp: `Theo Chú ý SGK trang 6, luỹ thừa với số mũ hữu tỉ $a^r$ chỉ định nghĩa cho cơ số dương $a > 0$.` },
        { text: `$\\left(\\frac{3}{4}\\right)^{\\sqrt{2}} < \\left(\\frac{3}{4}\\right)^1$.`, isCorrect: true, exp: `Vì cơ số $0 < \\frac{3}{4} < 1$ và $\\sqrt{2} > 1$ nên đổi chiều.` },
      ],
      'Chú ý quy ước SGK: Luỹ thừa số mũ hữu tỉ và số mũ thực chỉ xét với cơ số dương $a > 0$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tính giá trị của biểu thức $P = ${variant === 1 ? '16^{0,75}' : '81^{0,75}'}$.`,
      [variant === 1 ? '8' : '27'],
      `Ta có $P = ${variant === 1 ? '(2^4)^{3/4} = 2^3 = 8' : '(3^4)^{3/4} = 3^3 = 27'}$.`,
      'Viết $0,75 = \\frac{3}{4}$.'
    ),
    makeSA(
      p, 2, topic,
      `Tính giá trị của biểu thức $A = \\sqrt[3]{-8} + \\sqrt[4]{81} + 2025^0$.`,
      ['2'],
      `Ta có $A = -2 + 3 + 1 = 2$.`,
      'Tính từng số hạng rồi cộng lại.'
    ),
    makeSA(
      p, 3, topic,
      `Cho $a > 0$ và biểu thức $a^{\\frac{2}{3}} \\cdot \\sqrt[6]{a} = a^k$. Tìm giá trị của số mũ $k$ (viết dưới dạng phân số tối giản a/b).`,
      ['5/6'],
      `Ta có $k = \\frac{2}{3} + \\frac{1}{6} = \\frac{5}{6}$.`,
      'Cộng hai số mũ hữu tỉ.'
    ),
    makeSA(
      p, 4, topic,
      `Cho $2^x = ${variant === 1 ? 5 : 6}$. Tính giá trị của biểu thức $P = 4^x - ${variant === 1 ? 5 : 6} \\cdot 2^{x+1} + 30$.`,
      [variant === 1 ? '5' : '-6'],
      `Thay $4^x = (2^x)^2 = ${variant === 1 ? 25 : 36}$ và $2^{x+1} = 2 \\cdot 2^x = ${variant === 1 ? 10 : 12}$, ta được $P = ${variant === 1 ? '25 - 50 + 30 = 5' : '36 - 72 + 30 = -6'}$.`,
      'Tách $2^{x+1} = 2 \\cdot 2^x$ và $4^x = (2^x)^2$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho $3^x + 3^{-x} = ${variant === 1 ? 4 : 5}$. Tính giá trị của biểu thức $9^x + 9^{-x}$.`,
      [variant === 1 ? '14' : '23'],
      `Ta có $9^x + 9^{-x} = (3^x + 3^{-x})^2 - 2 = ${variant === 1 ? '16 - 2 = 14' : '25 - 2 = 23'}$.`,
      'Dùng hằng đẳng thức $a^2 + b^2 = (a + b)^2 - 2ab$ với $ab = 1$.'
    ),
    makeSA(
      p, 6, topic,
      `Với $a = 8,\\ b = 27$, tính giá trị của biểu thức $M = a^{\\frac{1}{3}} + b^{\\frac{2}{3}}$.`,
      ['11'],
      `Ta có $M = 8^{1/3} + 27^{2/3} = 2 + 9 = 11$.`,
      'Tính riêng $8^{1/3} = 2$ và $27^{2/3} = 9$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Rút gọn biểu thức $P = \\frac{a^{\\frac{1}{3}}\\sqrt{b} + b^{\\frac{1}{3}}\\sqrt{a}}{\\sqrt[6]{a} + \\sqrt[6]{b}}$ (với $a > 0, b > 0$). Hãy sắp xếp các bước giải.`,
      `Rút gọn được $P = \\sqrt[3]{ab}$.`,
      [
        { role: 'Đưa các căn thức về luỹ thừa số mũ hữu tỉ', content: `Viết lại tử và mẫu theo số mũ phần sáu: $a^{\\frac{1}{3}}b^{\\frac{1}{2}} = a^{\\frac{2}{6}}b^{\\frac{3}{6}},\\ b^{\\frac{1}{3}}a^{\\frac{1}{2}} = a^{\\frac{3}{6}}b^{\\frac{2}{6}}$, và mẫu là $a^{\\frac{1}{6}} + b^{\\frac{1}{6}}$.` },
        { role: 'Đặt nhân tử chung ở tử số', content: `Tử số bằng $a^{\\frac{2}{6}}b^{\\frac{2}{6}}\\left(b^{\\frac{1}{6}} + a^{\\frac{1}{6}}\\right) = a^{\\frac{1}{3}}b^{\\frac{1}{3}}\\left(a^{\\frac{1}{6}} + b^{\\frac{1}{6}}\\right)$.` },
        { role: 'Rút gọn với mẫu số', content: `Chia cho mẫu số $\\left(a^{\\frac{1}{6}} + b^{\\frac{1}{6}}\\right) > 0$, ta được $P = a^{\\frac{1}{3}}b^{\\frac{1}{3}} = \\sqrt[3]{ab}$.` },
      ],
      'Quy đồng mẫu số của các số mũ phân số về cùng mẫu 6 để nhìn ngay nhân tử chung.',
      'Ví dụ chuẩn SGK Toán 11 Tập 2 trang 8.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Không dùng máy tính, hãy so sánh hai số $A = \\left(\\frac{2}{3}\\right)^{\\sqrt{3}}$ và $B = \\left(\\frac{2}{3}\\right)^{\\sqrt{2}}$. Hãy sắp xếp các bước giải.`,
      `Kết luận $A < B$.`,
      [
        { role: 'So sánh hai số mũ', content: `Ta có $3 > 2 > 0 \\Rightarrow \\sqrt{3} > \\sqrt{2}$.` },
        { role: 'Xét cơ số của hai luỹ thừa', content: `Hai luỹ thừa có cùng cơ số $a = \\frac{2}{3}$ thỏa mãn $0 < \\frac{2}{3} < 1$.` },
        { role: 'Áp dụng tính chất bất đẳng thức luỹ thừa', content: `Vì cơ số $0 < a < 1$ nên luỹ thừa nghịch biến theo số mũ, suy ra $\\left(\\frac{2}{3}\\right)^{\\sqrt{3}} < \\left(\\frac{2}{3}\\right)^{\\sqrt{2}}$, tức là $A < B$.` },
      ],
      'Luôn nêu rõ cơ số $a > 1$ hay $0 < a < 1$ khi so sánh hai luỹ thừa cùng cơ số.',
      'Ví dụ 7 SGK Toán 11 Tập 2 trang 8.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b18_d1' : 'g11_b18_d2',
    `Đề ôn Bài 18 - Đề số ${variant}`,
    'Bài 18. Luỹ thừa với số mũ thực (SGK Toán 11 Tập 2 trang 4)',
    'Đề ôn tập luỹ thừa số mũ nguyên, căn bậc n, số mũ hữu tỉ, số mũ thực và bài toán lãi kép.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai19Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b19-d1' : 'g11-b19-d2';
  const topic = 'Bài 19. Lôgarit';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Biểu thức $\\log_a b$ có nghĩa khi và chỉ khi:`,
      [
        `$0 < a \\ne 1$ và $b > 0$`,
        `$a > 0$ và $b > 0$`,
        `$a > 1$ và $b > 0$`,
        `$0 < a \\ne 1$ và $b \\in \\mathbb{R}$`,
      ],
      'A',
      `Theo định nghĩa SGK Tập 2 trang 10: Lôgarit $\\log_a b$ chỉ xác định khi cơ số $0 < a \\ne 1$ và biểu thức dưới dấu lôgarit $b > 0$.`,
      'Không có lôgarit của số âm và số $0$; cơ số phải dương và khác $1$.'
    ),
    makeMC(
      p, 2, topic,
      `Giá trị của $\\log_2 ${variant === 1 ? 16 : 32}$ bằng:`,
      [`$${variant === 1 ? 4 : 5}$`, `$${variant === 1 ? 8 : 16}$`, `$${variant === 1 ? 3 : 4}$`, `$2$`],
      'A',
      `Vì $2^{${variant === 1 ? 4 : 5}} = ${variant === 1 ? 16 : 32}$ nên $\\log_2 ${variant === 1 ? 16 : 32} = ${variant === 1 ? 4 : 5}$.`,
      'Áp dụng $\\log_a(a^\\alpha) = \\alpha$.'
    ),
    makeMC(
      p, 3, topic,
      `Với mọi cơ số $0 < a \\ne 1$ và số thực dương $b > 0$, khẳng định nào sau đây là **sai**?`,
      [
        `$\\log_a 1 = 1$`,
        `$\\log_a a = 1$`,
        `$a^{\\log_a b} = b$`,
        `$\\log_a(a^\\alpha) = \\alpha$`,
      ],
      'A',
      `Vì $a^0 = 1$ nên $\\log_a 1 = 0$ (chứ không phải bằng $1$).`,
      'Bốn tính chất cơ bản SGK trang 11: $\\log_a 1 = 0,\\ \\log_a a = 1,\\ a^{\\log_a b} = b,\\ \\log_a(a^\\alpha) = \\alpha$.'
    ),
    makeMC(
      p, 4, topic,
      `Với $0 < a \\ne 1$ và $M, N > 0$, quy tắc tính lôgarit nào sau đây là **đúng**?`,
      [
        `$\\log_a(MN) = \\log_a M + \\log_a N$`,
        `$\\log_a(M + N) = \\log_a M \\cdot \\log_a N$`,
        `$\\log_a\\left(\\frac{M}{N}\\right) = \\frac{\\log_a M}{\\log_a N}$`,
        `$\\log_a(MN) = \\log_a M \\cdot \\log_a N$`,
      ],
      'A',
      `Theo quy tắc tính lôgarit SGK trang 12: Lôgarit của một tích bằng tổng hai lôgarit $\\log_a(MN) = \\log_a M + \\log_a N$.`,
      'Lôgarit biến tích thành tổng, biến thương thành hiệu.'
    ),
    makeMC(
      p, 5, topic,
      `Giá trị của biểu thức $P = \\log_3 6 + \\log_3 \\frac{3}{2}$ bằng:`,
      [`$2$`, `$1$`, `$3$`, `$9$`],
      'A',
      `Ta có $P = \\log_3\\left(6 \\cdot \\frac{3}{2}\\right) = \\log_3 9 = \\log_3(3^2) = 2$.`,
      'Gộp tổng hai lôgarit cùng cơ số thành lôgarit của tích.'
    ),
    makeMC(
      p, 6, topic,
      `Với $0 < a \\ne 1,\\ b > 0$ và $\\alpha \\ne 0$, công thức đổi cơ số $\\log_{a^\\alpha} b$ bằng:`,
      [
        `$\\frac{1}{\\alpha}\\log_a b$`,
        `$\\alpha \\log_a b$`,
        `$\\log_a(b^\\alpha)$`,
        `$\\alpha + \\log_a b$`,
      ],
      'A',
      `Theo công thức đổi cơ số SGK trang 13: $\\log_{a^\\alpha} b = \\frac{1}{\\alpha}\\log_a b$.`,
      'Số mũ ở biểu thức trong лоgarit đưa ra ngoài giữ nguyên ($\\alpha$), còn số mũ ở cơ số đưa ra ngoài bị nghịch đảo ($\\frac{1}{\\alpha}$).'
    ),
    makeMC(
      p, 7, topic,
      `Cho $\\log_2 3 = a$. Khi đó $\\log_4 9$ bằng:`,
      [`$a$`, `$2a$`, `$\\frac{a}{2}$`, `$a^2$`],
      'A',
      `Ta có $\\log_4 9 = \\log_{2^2}(3^2) = \\frac{2}{2}\\log_2 3 = \\log_2 3 = a$.`,
      '$\\log_{a^k}(b^k) = \\frac{k}{k}\\log_a b = \\log_a b$.'
    ),
    makeMC(
      p, 8, topic,
      `Giá trị của biểu thức $A = \\log 20 + \\log 5$ (lôgarit thập phân) bằng:`,
      [`$2$`, `$1$`, `$10$`, `$100$`],
      'A',
      `Ta có $A = \\log(20 \\cdot 5) = \\log 100 = \\log(10^2) = 2$.`,
      'Kí hiệu $\\log x$ (hoặc $\\lg x$) là lôgarit thập phân có cơ số bằng $10$.'
    ),
    makeMC(
      p, 9, topic,
      `Giá trị của biểu thức $B = \\ln(e^3) - \\ln\\left(\\frac{1}{e^2}\\right)$ bằng:`,
      [`$5$`, `$1$`, `$6$`, `$-1$`],
      'A',
      `Ta có $\\ln(e^3) = 3$ và $\\ln(e^{-2}) = -2$, suy ra $B = 3 - (-2) = 5$.`,
      'Kí hiệu $\\ln x = \\log_e x$ là lôgarit tự nhiên cơ số $e$.'
    ),
    makeMC(
      p, 10, topic,
      `Với $a > 0, a \\ne 1$, giá trị của biểu thức $M = a^{2\\log_a 3}$ bằng:`,
      [`$9$`, `$6$`, `$3$`, `$8$`],
      'A',
      `Ta có $a^{2\\log_a 3} = (a^{\\log_a 3})^2 = 3^2 = 9$.`,
      'Đưa thừa số $2$ vào thành $\\log_a(3^2) = \\log_a 9$, hoặc viết $(a^{\\log_a 3})^2$.'
    ),
    makeMC(
      p, 11, topic,
      `Giá trị của tích $T = \\log_2 3 \\cdot \\log_3 5 \\cdot \\log_5 8$ bằng:`,
      [`$3$`, `$2$`, `$8$`, `$15$`],
      'A',
      `Áp dụng quy tắc nối đuôi đổi cơ số: $\\log_2 3 \\cdot \\log_3 5 \\cdot \\log_5 8 = \\log_2 8 = \\log_2(2^3) = 3$.`,
      'Hệ quả công thức đổi cơ số: $\\log_a b \\cdot \\log_b c = \\log_a c$.'
    ),
    makeMC(
      p, 12, topic,
      `Cho $a, b > 0$ thỏa mãn $\\log_2 a + 3\\log_2 b = 4$. Đẳng thức nào sau đây là đúng?`,
      [`$ab^3 = 16$`, `$a + 3b = 16$`, `$3ab = 16$`, `$ab^3 = 8$`],
      'A',
      `Ta có $\\log_2 a + \\log_2(b^3) = \\log_2(ab^3) = 4 \\iff ab^3 = 2^4 = 16$.`,
      'Đưa hệ số $3$ vào mũ của $b$ trước khi gộp tổng hai lôgarit.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho $a, b$ là các số thực dương khác $1$. Đặt $x = \\log_2 3$ và $y = \\log_2 5$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `$\\log_2 15 = x + y$.`, isCorrect: true, exp: `$\\log_2(3 \\cdot 5) = \\log_2 3 + \\log_2 5 = x + y$.` },
        { text: `$\\log_2 45 = 2x + y$.`, isCorrect: true, exp: `$\\log_2(3^2 \\cdot 5) = 2\\log_2 3 + \\log_2 5 = 2x + y$.` },
        { text: `$\\log_3 5 = \\frac{y}{x}$.`, isCorrect: true, exp: `Theo công thức đổi cơ số sang cơ số $2$: $\\log_3 5 = \\frac{\\log_2 5}{\\log_2 3} = \\frac{y}{x}$.` },
        { text: `$\\log_6 15 = \\frac{x + y}{x}$.`, isCorrect: false, exp: `$\\log_6 15 = \\frac{\\log_2 15}{\\log_2 6} = \\frac{x + y}{1 + x}$.` },
      ],
      'Khi biểu diễn $\\log_u v$ theo các lôgarit cơ số $2$, luôn dùng công thức đổi cơ số sang cơ số $2$: $\\log_u v = \\frac{\\log_2 v}{\\log_2 u}$.'
    ),
    makeTF(
      p, 2, topic,
      `Độ pH của một dung dịch được tính theo công thức $\\text{pH} = -\\log[\\text{H}^+]$, trong đó $[\\text{H}^+]$ là nồng độ ion hiđrô tính bằng mol/lít (SGK Tập 2 trang 14):`,
      [
        { text: `Nước tinh khiết có $[\\text{H}^+] = 10^{-7}\\text{ mol/l}$ thì có độ $\\text{pH} = 7$.`, isCorrect: true, exp: `$\\text{pH} = -\\log(10^{-7}) = 7$.` },
        { text: `Một mẫu nước cam có $[\\text{H}^+] = 10^{-3,5}\\text{ mol/l}$ thì có độ $\\text{pH} = 3,5$.`, isCorrect: true, exp: `$-\\log(10^{-3,5}) = 3,5$.` },
        { text: `Nếu độ $\\text{pH}$ của dung dịch A là $4$ và của dung dịch B là $6$ thì nồng độ $[\\text{H}^+]$ của dung dịch A gấp $100$ lần dung dịch B.`, isCorrect: true, exp: `$\\frac{10^{-4}}{10^{-6}} = 10^2 = 100$ lần.` },
        { text: `Khi nồng độ $[\\text{H}^+]$ tăng lên gấp $10$ lần thì độ $\\text{pH}$ của dung dịch tăng thêm $1$ đơn vị.`, isCorrect: false, exp: `$\\text{pH}' = -\\log(10[\\text{H}^+]) = -1 - \\log[\\text{H}^+] = \\text{pH} - 1$ (giảm đi $1$ đơn vị).` },
      ],
      'Bài toán thực tiễn Hóa học về thang đo độ pH bằng lôgarit thập phân (SGK trang 14–15).'
    ),
    makeTF(
      p, 3, topic,
      `Mức cường độ âm $L$ (đơn vị đêxiben, dB) được tính bởi $L = 10\\log\\frac{I}{I_0}$, với $I_0 = 10^{-12}\\text{ W/m}^2$ là cường độ âm chuẩn (SGK Tập 2 trang 15):`,
      [
        { text: `Khi cường độ âm $I = I_0$ (ngưỡng nghe) thì mức cường độ âm là $L = 0\\text{ dB}$.`, isCorrect: true, exp: `$10\\log 1 = 0\\text{ dB}$.` },
        { text: `Một cuộc trò chuyện bình thường có $I = 10^{-6}\\text{ W/m}^2$ thì có mức cường độ âm là $60\\text{ dB}$.`, isCorrect: true, exp: `$L = 10\\log\\left(\\frac{10^{-6}}{10^{-12}}\\right) = 10\\log(10^6) = 60\\text{ dB}$.` },
        { text: `Tiếng còi xe có mức cường độ âm $90\\text{ dB}$ thì có cường độ âm $I$ gấp $1000$ lần cường độ âm của cuộc trò chuyện $60\\text{ dB}$.`, isCorrect: true, exp: `$L_2 - L_1 = 10\\log\\frac{I_2}{I_1} = 30 \\iff \\log\\frac{I_2}{I_1} = 3 \\iff \\frac{I_2}{I_1} = 10^3 = 1000$.` },
        { text: `Nếu cường độ âm $I$ tăng gấp đôi thì mức cường độ âm $L$ cũng tăng gấp đôi.`, isCorrect: false, exp: `Khi $I$ tăng gấp đôi thì $L$ chỉ tăng thêm $10\\log 2 \\approx 3\\text{ dB}$.` },
      ],
      'Bài toán Vật lí âm học ứng dụng lôgarit thập phân trong SGK Toán 11 Tập 2 trang 15.'
    ),
    makeTF(
      p, 4, topic,
      `Cho $a, b$ là hai số thực dương thỏa mãn $a^2 + b^2 = 7ab$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Ta có $(a + b)^2 = 9ab$.`, isCorrect: true, exp: `$a^2 + b^2 + 2ab = 7ab + 2ab = 9ab$.` },
        { text: `$\\frac{a + b}{3} = \\sqrt{ab}$.`, isCorrect: true, exp: `Vì $a, b > 0$ nên lấy căn bậc hai hai vế được $a + b = 3\\sqrt{ab} \\iff \\frac{a+b}{3} = \\sqrt{ab}$.` },
        { text: `$\\log_2\\left(\\frac{a + b}{3}\\right) = \\frac{1}{2}(\\log_2 a + \\log_2 b)$.`, isCorrect: true, exp: `Lấy $\\log_2$ hai vế: $\\log_2\\left(\\frac{a+b}{3}\\right) = \\log_2\\sqrt{ab} = \\frac{1}{2}(\\log_2 a + \\log_2 b)$.` },
        { text: `$\\log_2(a + b) = \\log_2 3 + \\log_2 a + \\log_2 b$.`, isCorrect: false, exp: `Phải là $\\log_2(a + b) = \\log_2 3 + \\frac{1}{2}(\\log_2 a + \\log_2 b)$.` },
      ],
      'Biến đổi $a^2 + b^2 = 7ab$ về bình phương của tổng $(a + b)^2 = 9ab$ trước khi lấy lôgarit hai vế.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tính giá trị của biểu thức $P = \\log_2 ${variant === 1 ? 8 : 64} + \\log_3 ${variant === 1 ? 27 : 81}$.`,
      [variant === 1 ? '6' : '10'],
      `Ta có $P = ${variant === 1 ? '3 + 3 = 6' : '6 + 4 = 10'}$.`,
      'Tính từng lôgarit theo định nghĩa.'
    ),
    makeSA(
      p, 2, topic,
      `Tính giá trị của biểu thức $A = \\log_5 100 - \\log_5 4$.`,
      ['2'],
      `Ta có $A = \\log_5\\left(\\frac{100}{4}\\right) = \\log_5 25 = 2$.`,
      'Áp dụng quy tắc lôgarit của một thương.'
    ),
    makeSA(
      p, 3, topic,
      `Tính giá trị của biểu thức $B = 4^{\\log_2 ${variant === 1 ? 5 : 7}}$.`,
      [variant === 1 ? '25' : '49'],
      `Ta có $B = (2^{\\log_2 ${variant === 1 ? 5 : 7}})^2 = ${variant === 1 ? '5^2 = 25' : '7^2 = 49'}$.`,
      'Sử dụng $4^{\\log_2 b} = (2^{\\log_2 b})^2 = b^2$.'
    ),
    makeSA(
      p, 4, topic,
      `Cho $\\log_a x = 3$ và $\\log_a y = 4$ (với $0 < a \\ne 1$). Tính giá trị của $\\log_a(x^2 y^3)$.`,
      ['18'],
      `Ta có $\\log_a(x^2 y^3) = 2\\log_a x + 3\\log_a y = 2(3) + 3(4) = 18$.`,
      'Tách lôgarit của tích và đưa số mũ ra ngoài.'
    ),
    makeSA(
      p, 5, topic,
      `Tính giá trị của biểu thức $C = \\log_3 4 \\cdot \\log_4 5 \\cdot \\log_5 27$.`,
      ['3'],
      `Theo công thức đổi cơ số nối tiếp: $C = \\log_3 27 = 3$.`,
      'Áp dụng $\\log_a b \\cdot \\log_b c \\cdot \\log_c d = \\log_a d$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho $\\log_2 3 = a$. Biểu diễn $\\log_8 27 = k \\cdot a$, tìm hệ số $k$.`,
      ['1'],
      `Ta có $\\log_8 27 = \\log_{2^3}(3^3) = \\frac{3}{3}\\log_2 3 = a \\Rightarrow k = 1$.`,
      '$\\log_{a^n}(b^n) = \\log_a b$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho $a = \\log_2 3$ và $b = \\log_2 5$. Hãy sắp xếp các bước biểu diễn $\\log_6 45$ theo $a$ và $b$.`,
      `Tìm được $\\log_6 45 = \\frac{2a + b}{1 + a}$.`,
      [
        { role: 'Đổi cơ số của $\\log_6 45$ sang cơ số $2$', content: `Áp dụng công thức đổi cơ số sang cơ số $2$: $\\log_6 45 = \\frac{\\log_2 45}{\\log_2 6}$.` },
        { role: 'Phân tích $45$ và $6$ ra thừa số nguyên tố', content: `Ta có $\\log_2 45 = \\log_2(3^2 \\cdot 5) = 2\\log_2 3 + \\log_2 5 = 2a + b$ và $\\log_2 6 = \\log_2(2 \\cdot 3) = \\log_2 2 + \\log_2 3 = 1 + a$.` },
        { role: 'Thay vào biểu thức kết luận', content: `Vậy $\\log_6 45 = \\frac{2a + b}{1 + a}$.` },
      ],
      'Quy trình 3 bước biểu diễn một lôgarit theo các lôgarit cho trước: Đổi về cơ số chung $\\to$ phân tích thừa số nguyên tố $\\to$ thay $a, b$.',
      'Ví dụ chuẩn SGK Toán 11 Tập 2 trang 13.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Tính giá trị của biểu thức $P = \\log_3 18 - \\frac{1}{2}\\log_3 36 + \\log_3 \\frac{1}{3}$. Hãy sắp xếp các bước giải.`,
      `Tính được $P = 0$.`,
      [
        { role: 'Đưa hệ số $\\frac{1}{2}$ vào trong dấu lôgarit', content: `Ta có $\\frac{1}{2}\\log_3 36 = \\log_3\\sqrt{36} = \\log_3 6$.` },
        { role: 'Áp dụng quy tắc lôgarit của thương và tích', content: `Khi đó $P = \\log_3 18 - \\log_3 6 + \\log_3 \\frac{1}{3} = \\log_3\\left(\\frac{18}{6} \\cdot \\frac{1}{3}\\right)$.` },
        { role: 'Rút gọn kết luận', content: `Suy ra $P = \\log_3 1 = 0$.` },
      ],
      'Đưa các hệ số phía trước vào số mũ trước khi gộp các lôgarit cùng cơ số.',
      'Ví dụ 4 SGK Toán 11 Tập 2 trang 12.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b19_d1' : 'g11_b19_d2',
    `Đề ôn Bài 19 - Đề số ${variant}`,
    'Bài 19. Lôgarit (SGK Toán 11 Tập 2 trang 10)',
    'Đề ôn tập định nghĩa lôgarit, quy tắc tính lôgarit, công thức đổi cơ số, lôgarit thập phân và tự nhiên.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai20Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b20-d1' : 'g11-b20-d2';
  const topic = 'Bài 20. Hàm số mũ và hàm số lôgarit';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Tập xác định của hàm số mũ $y = a^x\\ (0 < a \\ne 1)$ là:`,
      [`$D = \\mathbb{R}$`, `$D = (0; +\\infty)$`, `$D = [0; +\\infty)$`, `$D = \\mathbb{R} \\setminus \\{0\\}$`],
      'A',
      `Theo khung kiến thức SGK Tập 2 trang 17: Hàm số mũ $y = a^x\\ (0 < a \\ne 1)$ có tập xác định là $\\mathbb{R}$ và tập giá trị là $(0; +\\infty)$.`,
      'Hàm mũ có TXĐ là $\\mathbb{R}$, TGT là $(0; +\\infty)$; hàm lôgarit ngược lại có TXĐ là $(0; +\\infty)$, TGT là $\\mathbb{R}$.'
    ),
    makeMC(
      p, 2, topic,
      `Tập xác định của hàm số lôgarit $y = \\log_a x\\ (0 < a \\ne 1)$ là:`,
      [`$D = (0; +\\infty)$`, `$D = \\mathbb{R}$`, `$D = [0; +\\infty)$`, `$D = (1; +\\infty)$`],
      'A',
      `Theo SGK Tập 2 trang 19: Hàm số $y = \\log_a x$ có tập xác định là $D = (0; +\\infty)$.`,
      'Điều kiện xác định của $\\log_a u(x)$ là $u(x) > 0$.'
    ),
    makeMC(
      p, 3, topic,
      `Trong các hàm số dưới đây, hàm số nào **đồng biến** trên $\\mathbb{R}$?`,
      [
        `$y = ${variant === 1 ? '3^x' : 'e^x'}$`,
        `$y = \\left(\\frac{1}{2}\\right)^x$`,
        `$y = (0,5)^x$`,
        `$y = \\left(\\frac{\\sqrt{2}}{2}\\right)^x$`,
      ],
      'A',
      `Hàm số mũ $y = a^x$ đồng biến trên $\\mathbb{R}$ khi và chỉ khi cơ số $a > 1$. Vì $${variant === 1 ? '3 > 1' : 'e \\approx 2,718 > 1'}$ nên hàm số đồng biến trên $\\mathbb{R}$.`,
      'Kiểm tra cơ số $a > 1$ (đồng biến) hay $0 < a < 1$ (nghịch biến).'
    ),
    makeMC(
      p, 4, topic,
      `Trong các hàm số dưới đây, hàm số nào **nghịch biến** trên khoảng $(0; +\\infty)$?`,
      [
        `$y = \\log_{\\frac{1}{3}} x$`,
        `$y = \\log_2 x$`,
        `$y = \\ln x$`,
        `$y = \\log x$`,
      ],
      'A',
      `Hàm số lôgarit $y = \\log_a x$ nghịch biến trên $(0; +\\infty)$ khi và chỉ khi $0 < a < 1$. Vì $0 < \\frac{1}{3} < 1$ nên $y = \\log_{1/3} x$ nghịch biến.`,
      '$\\ln x$ có cơ số $e > 1$, $\\log x$ có cơ số $10 > 1$ nên đều đồng biến.'
    ),
    makeMC(
      p, 5, topic,
      `Đồ thị của mọi hàm số mũ $y = a^x\\ (0 < a \\ne 1)$ luôn đi qua điểm cố định nào sau đây?`,
      [`$(0; 1)$`, `$(1; 0)$`, `$(0; 0)$`, `$(1; 1)$`],
      'A',
      `Vì $a^0 = 1$ với mọi $0 < a \\ne 1$ nên đồ thị hàm số mũ $y = a^x$ luôn đi qua điểm $(0; 1)$ trên trục tung.`,
      'Đồ thị $y = a^x$ luôn đi qua $(0; 1)$ và $(1; a)$.'
    ),
    makeMC(
      p, 6, topic,
      `Đồ thị của mọi hàm số lôgarit $y = \\log_a x\\ (0 < a \\ne 1)$ luôn đi qua điểm cố định nào sau đây?`,
      [`$(1; 0)$`, `$(0; 1)$`, `$(0; 0)$`, `$(1; 1)$`],
      'A',
      `Vì $\\log_a 1 = 0$ với mọi $0 < a \\ne 1$ nên đồ thị hàm số lôgarit $y = \\log_a x$ luôn đi qua điểm $(1; 0)$ trên trục hoành.`,
      'Đồ thị $y = \\log_a x$ luôn đi qua $(1; 0)$ và $(a; 1)$.'
    ),
    makeMC(
      p, 7, topic,
      `Đồ thị hàm số mũ $y = a^x\\ (0 < a \\ne 1)$ nhận đường thẳng nào làm đường tiệm cận?`,
      [
        `Trục hoành $Ox\\ (y = 0)$ làm tiệm cận ngang`,
        `Trục tung $Oy\\ (x = 0)$ làm tiệm cận đứng`,
        `Đường thẳng $y = 1$ làm tiệm cận ngang`,
        `Đường thẳng $x = 1$ làm tiệm cận đứng`,
      ],
      'A',
      `Theo SGK Tập 2 trang 17: Đồ thị hàm số $y = a^x$ nằm hoàn toàn phía trên trục hoành và nhận trục hoành $Ox$ làm tiệm cận ngang.`,
      'Hàm mũ nhận $Ox$ làm TCN; hàm lôgarit nhận $Oy$ làm TCĐ.'
    ),
    makeMC(
      p, 8, topic,
      `Tập xác định của hàm số $y = \\ln(4 - x^2)$ là:`,
      [
        `$D = (-2; 2)$`,
        `$D = [-2; 2]$`,
        `$D = (-\\infty; -2) \\cup (2; +\\infty)$`,
        `$D = (0; 2)$`,
      ],
      'A',
      `Điều kiện xác định: $4 - x^2 > 0 \\iff -2 < x < 2$, vậy $D = (-2; 2)$.`,
      'Giải bất phương trình nghiêm ngặt $u(x) > 0$ (không lấy dấu bằng).'
    ),
    makeMC(
      p, 9, topic,
      `Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y = (2m - 3)^x$ đồng biến trên $\\mathbb{R}$:`,
      [`$m > 2$`, `$m > \\frac{3}{2}$`, `$\\frac{3}{2} < m < 2$`, `$m \\ge 2$`],
      'A',
      `Hàm số mũ đồng biến trên $\\mathbb{R} \\iff$ cơ số $2m - 3 > 1 \\iff 2m > 4 \\iff m > 2$.`,
      'Cơ số của hàm số mũ đồng biến phải lớn hơn $1$.'
    ),
    makeMC(
      p, 10, topic,
      `Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y = \\log_{m - 1} x$ nghịch biến trên khoảng $(0; +\\infty)$:`,
      [`$1 < m < 2$`, `$m < 2$`, `$m > 2$`, `$0 < m < 1$`],
      'A',
      `Hàm số lôgarit nghịch biến trên $(0; +\\infty) \\iff 0 < m - 1 < 1 \\iff 1 < m < 2$.`,
      'Đừng quên điều kiện cơ số lớn hơn $0$: $0 < a < 1$.'
    ),
    makeMC(
      p, 11, topic,
      `Cho ba hàm số $y = a^x,\\ y = b^x,\\ y = c^x$ trên cùng hệ trục tọa độ, biết $y = a^x$ nghịch biến, còn $y = b^x$ và $y = c^x$ đồng biến nhưng tại $x = 1$ đồ thị $y = b^x$ nằm cao hơn đồ thị $y = c^x$. Thứ tự đúng của $a, b, c$ là:`,
      [`$a < c < b$`, `$a < b < c$`, `$b < c < a$`, `$c < a < b$`],
      'A',
      `Vì $y = a^x$ nghịch biến nên $0 < a < 1$. Hai hàm $b^x, c^x$ đồng biến nên $b, c > 1$; tại $x = 1$ ta có $b^1 > c^1 \\Rightarrow b > c > 1 > a$.`,
      'Kẻ đường thẳng đứng $x = 1$ cắt các đồ thị hàm số mũ tại các điểm có tung độ chính là các cơ số!'
    ),
    makeMC(
      p, 12, topic,
      `Trên đoạn $[1; 8]$, tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = \\log_2 x$ bằng:`,
      [`$3$`, `$4$`, `$9$`, `$2$`],
      'A',
      `Vì cơ số $2 > 1$ nên hàm số $y = \\log_2 x$ đồng biến trên $[1; 8]$. Do đó $y_{\\min} = \\log_2 1 = 0$ và $y_{\\max} = \\log_2 8 = 3 \\Rightarrow y_{\\max} + y_{\\min} = 3$.`,
      'Với hàm đơn điệu trên đoạn $[a; b]$, GTLN và GTNN luôn đạt tại hai đầu mút $a, b$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hai hàm số $f(x) = 2^x$ và $g(x) = \\log_2 x$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Cả hai hàm số đều đồng biến trên tập xác định của chúng.`, isCorrect: true, exp: `Vì cơ số $a = 2 > 1$.` },
        { text: `Đồ thị hàm số $f(x) = 2^x$ đi qua điểm $(0; 1)$ và nhận trục $Ox$ làm tiệm cận ngang.`, isCorrect: true, exp: `Đúng theo tính chất hàm số mũ SGK trang 17.` },
        { text: `Đồ thị hàm số $g(x) = \\log_2 x$ đi qua điểm $(1; 0)$ và nhận trục $Oy$ làm tiệm cận đứng.`, isCorrect: true, exp: `Đúng theo tính chất hàm số lôgarit SGK trang 19.` },
        { text: `Trên đoạn $[1; 4]$, giá trị lớn nhất của $f(x)$ gấp $8$ lần giá trị lớn nhất của $g(x)$.`, isCorrect: true, exp: `Trên $[1; 4]$, $\\max f(x) = 2^4 = 16$ và $\\max g(x) = \\log_2 4 = 2 \\Rightarrow \\frac{16}{2} = 8$ lần.` },
      ],
      'Hai hàm số $y = a^x$ và $y = \\log_a x$ có đồ thị đối xứng với nhau qua đường phân giác $y = x$.'
    ),
    makeTF(
      p, 2, topic,
      `Xét hàm số $y = \\log_3(x^2 - 4x + 3)$:`,
      [
        { text: `Tập xác định của hàm số là $D = (-\\infty; 1) \\cup (3; +\\infty)$.`, isCorrect: true, exp: `$x^2 - 4x + 3 > 0 \\iff x < 1$ hoặc $x > 3$.` },
        { text: `Tại $x = 0$, giá trị của hàm số bằng $1$.`, isCorrect: true, exp: `$y(0) = \\log_3(3) = 1$.` },
        { text: `Đồ thị hàm số cắt trục hoành tại hai điểm có hoành độ $x_1, x_2$ thỏa mãn $x_1 + x_2 = 4$.`, isCorrect: true, exp: `$y = 0 \\iff x^2 - 4x + 3 = 1 \\iff x^2 - 4x + 2 = 0$, theo Viète có $x_1 + x_2 = 4$.` },
        { text: `Hàm số xác định tại điểm $x = 2$.`, isCorrect: false, exp: `Tại $x = 2$ thì $x^2 - 4x + 3 = -1 < 0$ nên không xác định.` },
      ],
      'Kiểm tra dấu tam thức bậc hai trong điều kiện xác định của hàm lôgarit.'
    ),
    makeTF(
      p, 3, topic,
      `Dân số của một thành phố được ước tính theo công thức $S(t) = S_0 \\cdot e^{rt}$, trong đó $S_0 = 2$ triệu người là dân số năm 2020, $r = 1,5\\% = 0,015$/năm là tỉ lệ tăng dân số và $t$ là số năm tính từ năm 2020 (SGK Tập 2 trang 19):`,
      [
        { text: `Hàm số $S(t) = 2e^{0,015t}$ là một hàm số đồng biến theo thời gian $t$.`, isCorrect: true, exp: `Vì cơ số $e^{0,015} > 1$.` },
        { text: `Vào năm 2020 ($t = 0$), dân số thành phố là $2$ triệu người.`, isCorrect: true, exp: `$S(0) = 2e^0 = 2$ triệu người.` },
        { text: `Đến năm 2030 ($t = 10$), dân số thành phố ước tính là $2e^{0,15} \\approx 2,324$ triệu người.`, isCorrect: true, exp: `$S(10) = 2e^{0,015 \\cdot 10} = 2e^{0,15} \\approx 2,324$ triệu người.` },
        { text: `Đến năm 2040 ($t = 20$), dân số thành phố vượt quá $3$ triệu người.`, isCorrect: false, exp: `$S(20) = 2e^{0,3} \\approx 2,70 < 3$ triệu người.` },
      ],
      'Công thức tăng trưởng mũ liên tục $S(t) = S_0 e^{rt}$ trong SGK Toán 11 Tập 2 trang 19.'
    ),
    makeTF(
      p, 4, topic,
      `Cho hai hàm số $y = \\left(\\frac{1}{3}\\right)^x$ và $y = \\log_{\\frac{1}{3}} x$:`,
      [
        { text: `Hàm số $y = \\left(\\frac{1}{3}\\right)^x$ nghịch biến trên $\\mathbb{R}$.`, isCorrect: true, exp: `Cơ số $a = \\frac{1}{3} \\in (0; 1)$.` },
        { text: `Khi $x \\to +\\infty$ thì $\\left(\\frac{1}{3}\\right)^x \\to 0$; khi $x \\to -\\infty$ thì $\\left(\\frac{1}{3}\\right)^x \\to +\\infty$.`, isCorrect: true, exp: `Đúng theo bảng biến thiên hàm số mũ cơ số $0 < a < 1$.` },
        { text: `Hàm số $y = \\log_{\\frac{1}{3}} x$ nghịch biến trên khoảng $(0; +\\infty)$.`, isCorrect: true, exp: `Cơ số $a = \\frac{1}{3} \\in (0; 1)$.` },
        { text: `Với mọi $x > 1$ thì $\\log_{\\frac{1}{3}} x > 0$.`, isCorrect: false, exp: `Vì hàm nghịch biến nên với $x > 1$ ta có $\\log_{1/3} x < \\log_{1/3} 1 = 0$.` },
      ],
      'Khi cơ số $0 < a < 1$ và $x > 1$ thì $\\log_a x < 0$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tìm giá trị lớn nhất của hàm số $y = 2^x$ trên đoạn $[-1; ${variant === 1 ? 3 : 4}]$.`,
      [variant === 1 ? '8' : '16'],
      `Hàm số $y = 2^x$ đồng biến trên $\\mathbb{R}$ nên đạt GTLN tại $x = ${variant === 1 ? 3 : 4}$ là $2^{${variant === 1 ? 3 : 4}} = ${variant === 1 ? 8 : 16}$.`,
      'Hàm đồng biến đạt GTLN tại đầu mút phải của đoạn.'
    ),
    makeSA(
      p, 2, topic,
      `Tìm giá trị lớn nhất của hàm số $y = \\left(\\frac{1}{3}\\right)^x$ trên đoạn $[-2; 2]$.`,
      ['9'],
      `Hàm số nghịch biến trên $\\mathbb{R}$ nên đạt GTLN tại đầu mút trái $x = -2$: $y(-2) = (1/3)^{-2} = 9$.`,
      'Hàm nghịch biến đạt GTLN tại đầu mút trái của đoạn.'
    ),
    makeSA(
      p, 3, topic,
      `Tập xác định của hàm số $y = \\log_2(10 - 2x)$ chứa bao nhiêu số nguyên dương?`,
      ['4'],
      `Điều kiện $10 - 2x > 0 \\iff x < 5$. Các số nguyên dương là $1; 2; 3; 4$, có $4$ số.`,
      'Chú ý không lấy $x = 5$ và chỉ đếm số nguyên dương.'
    ),
    makeSA(
      p, 4, topic,
      `Đồ thị hàm số $y = a^x\\ (0 < a \\ne 1)$ đi qua điểm $M(2; ${variant === 1 ? 9 : 16})$. Tìm giá trị của cơ số $a$.`,
      [variant === 1 ? '3' : '4'],
      `Thay tọa độ điểm $M$: $a^2 = ${variant === 1 ? 9 : 16}$ và $a > 0 \\Rightarrow a = ${variant === 1 ? 3 : 4}$.`,
      'Thay hoành độ và tung độ của điểm thuộc đồ thị vào công thức hàm số.'
    ),
    makeSA(
      p, 5, topic,
      `Có bao nhiêu giá trị nguyên của tham số $m \\in [-5; 5]$ để hàm số $y = (m - 1)^x$ là hàm số mũ đồng biến trên $\\mathbb{R}$?`,
      ['3'],
      `Điều kiện $m - 1 > 1 \\iff m > 2$. Trong $[-5; 5]$ có các số nguyên $m \\in \\{3; 4; 5\\}$, gồm $3$ giá trị.`,
      'Giải $m - 1 > 1 \\iff m > 2$.'
    ),
    makeSA(
      p, 6, topic,
      `Trên đoạn $[2; 16]$, tính hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = \\log_2 x$.`,
      ['3'],
      `Ta có $y_{\\max} = \\log_2 16 = 4$ và $y_{\\min} = \\log_2 2 = 1 \\Rightarrow y_{\\max} - y_{\\min} = 3$.`,
      'Tính giá trị tại hai đầu mút của đoạn $[2; 16]$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Tìm tập xác định của hàm số $y = \\log_3\\left(\\frac{6 - x}{x + 2}\\right)$. Hãy sắp xếp các bước giải.`,
      `Tìm được tập xác định $D = (-2; 6)$.`,
      [
        { role: 'Đặt điều kiện xác định của hàm lôgarit và phân thức', content: `Hàm số xác định khi và chỉ khi $\\frac{6 - x}{x + 2} > 0$ (với $x \\ne -2$).` },
        { role: 'Giải bất phương trình thương', content: `Bất phương trình $\\frac{6 - x}{x + 2} > 0 \\iff (6 - x)(x + 2) > 0 \\iff -2 < x < 6$.` },
        { role: 'Kết luận tập xác định', content: `Vậy tập xác định của hàm số là $D = (-2; 6)$.` },
      ],
      'Điều kiện của $\\log_a u(x)$ luôn là $u(x) > 0$.',
      'Bài tập chuẩn SGK Toán 11 Tập 2 trang 19.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 3^{x^2 - 2x}$ trên đoạn $[0; 2]$. Hãy sắp xếp các bước giải.`,
      `Tìm được $y_{\\min} = \\frac{1}{3}$ và $y_{\\max} = 1$.`,
      [
        { role: 'Khảo sát miền giá trị của số mũ trên đoạn $[0; 2]$', content: `Xét $u(x) = x^2 - 2x = (x - 1)^2 - 1$ trên đoạn $[0; 2]$, ta có $-1 \\le x^2 - 2x \\le 0$ (đạt $-1$ tại $x = 1$ và đạt $0$ tại $x = 0$ hoặc $x = 2$).` },
        { role: 'Sử dụng tính đồng biến của hàm số mũ cơ số $3 > 1$', content: `Vì cơ số $3 > 1$ nên hàm số $y = 3^u$ đồng biến, suy ra $3^{-1} \\le 3^{x^2 - 2x} \\le 3^0$.` },
        { role: 'Kết luận GTLN và GTNN', content: `Vậy trên đoạn $[0; 2]$, $\\min y = \\frac{1}{3}$ (tại $x = 1$) và $\\max y = 1$ (tại $x = 0$ hoặc $x = 2$).` },
      ],
      'Đánh giá miền giá trị của biểu thức số mũ trước rồi dùng tính đơn điệu của hàm số mũ.',
      'Bài toán vận dụng hàm số mũ chương trình 2018.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b20_d1' : 'g11_b20_d2',
    `Đề ôn Bài 20 - Đề số ${variant}`,
    'Bài 20. Hàm số mũ và hàm số lôgarit (SGK Toán 11 Tập 2 trang 16)',
    'Đề ôn tập tập xác định, sự biến thiên, đồ thị và ứng dụng của hàm số mũ và hàm số lôgarit.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai21Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b21-d1' : 'g11-b21-d2';
  const topic = 'Bài 21. Phương trình, bất phương trình mũ và lôgarit';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Nghiệm của phương trình mũ $2^{x - 1} = ${variant === 1 ? 8 : 16}$ là:`,
      [
        `$x = ${variant === 1 ? 4 : 5}$`,
        `$x = ${variant === 1 ? 3 : 4}$`,
        `$x = ${variant === 1 ? 5 : 6}$`,
        `$x = ${variant === 1 ? 2 : 3}$`,
      ],
      'A',
      `Ta có $2^{x - 1} = 2^{${variant === 1 ? 3 : 4}} \\iff x - 1 = ${variant === 1 ? 3 : 4} \\iff x = ${variant === 1 ? 4 : 5}$.`,
      'Đưa hai vế về cùng cơ số $2$: $a^{u(x)} = a^{v(x)} \\iff u(x) = v(x)$.'
    ),
    makeMC(
      p, 2, topic,
      `Nghiệm của phương trình lôgarit $\\log_3(2x - 1) = 2$ là:`,
      [`$x = 5$`, `$x = \\frac{7}{2}$`, `$x = 4$`, `$x = \\frac{9}{2}$`],
      'A',
      `Ta có $\\log_3(2x - 1) = 2 \\iff 2x - 1 = 3^2 = 9 \\iff 2x = 10 \\iff x = 5$.`,
      'Chú ý $3^2 = 9$ (tránh nhầm với $2 \\cdot 3 = 6$).'
    ),
    makeMC(
      p, 3, topic,
      `Phương trình nào dưới đây **vô nghiệm**?`,
      [
        `$3^x = -3$`,
        `$\\log_2 x = -3$`,
        `$2^x = \\frac{1}{8}$`,
        `$\\ln x = 0$`,
      ],
      'A',
      `Vì $3^x > 0$ với mọi $x \\in \\mathbb{R}$ nên phương trình $3^x = -3 < 0$ vô nghiệm (SGK Tập 2 trang 20).`,
      'Phương trình mũ $a^x = b$ vô nghiệm khi $b \\le 0$, còn phương trình lôgarit $\\log_a x = b$ luôn có nghiệm $x = a^b > 0$ với mọi $b \\in \\mathbb{R}$.'
    ),
    makeMC(
      p, 4, topic,
      `Tập nghiệm của bất phương trình $3^{x + 1} > 27$ là:`,
      [`$(2; +\\infty)$`, `$(-\\infty; 2)$`, `$[2; +\\infty)$`, `$(3; +\\infty)$`],
      'A',
      `Vì cơ số $3 > 1$ nên $3^{x + 1} > 3^3 \\iff x + 1 > 3 \\iff x > 2$.`,
      'Cơ số lớn hơn 1 giữ nguyên chiều bất phương trình.'
    ),
    makeMC(
      p, 5, topic,
      `Tập nghiệm của bất phương trình $\\left(\\frac{1}{2}\\right)^{x - 1} \\ge \\frac{1}{8}$ là:`,
      [`$(-\\infty; 4]$`, `$[4; +\\infty)$`, `$(-\\infty; 3]$`, `$[3; +\\infty)$`],
      'A',
      `Viết lại $\\left(\\frac{1}{2}\\right)^{x - 1} \\ge \\left(\\frac{1}{2}\\right)^3$. Vì cơ số $0 < \\frac{1}{2} < 1$ nên đổi chiều: $x - 1 \\le 3 \\iff x \\le 4$.`,
      'Khi cơ số $0 < a < 1$, bắt buộc phải đổi chiều bất phương trình!'
    ),
    makeMC(
      p, 6, topic,
      `Tập nghiệm của bất phương trình $\\log_2(x - 1) < 3$ là:`,
      [`$(1; 9)$`, `$(-\\infty; 9)$`, `$(0; 9)$`, `$(9; +\\infty)$`],
      'A',
      `Kết hợp điều kiện xác định $x - 1 > 0$ và cơ số $2 > 1$: $0 < x - 1 < 2^3 = 8 \\iff 1 < x < 9$.`,
      'Bẫy sai lầm số 1: Quên điều kiện xác định $x - 1 > 0 \\iff x > 1$!'
    ),
    makeMC(
      p, 7, topic,
      `Tập nghiệm của bất phương trình $\\log_{\\frac{1}{3}}(x - 2) > -1$ là:`,
      [`$(2; 5)$`, `$(5; +\\infty)$`, `$(-\\infty; 5)$`, `$(0; 5)$`],
      'A',
      `Vì cơ số $0 < \\frac{1}{3} < 1$ nên $\\log_{1/3}(x - 2) > -1 \\iff 0 < x - 2 < \\left(\\frac{1}{3}\\right)^{-1} = 3 \\iff 2 < x < 5$.`,
      'Với cơ số $0 < a < 1$: $\\log_a u(x) > b \\iff 0 < u(x) < a^b$.'
    ),
    makeMC(
      p, 8, topic,
      `Tổng các nghiệm của phương trình $2^{x^2 - 3x + 2} = 4$ bằng:`,
      [`$3$`, `$2$`, `$-3$`, `$0$`],
      'A',
      `Ta có $x^2 - 3x + 2 = 2 \\iff x^2 - 3x = 0 \\iff x = 0$ hoặc $x = 3$. Tổng hai nghiệm bằng $3$.`,
      'Đưa $4 = 2^2$ rồi giải phương trình bậc hai theo số mũ.'
    ),
    makeMC(
      p, 9, topic,
      `Nghiệm của phương trình $\\log_2(x + 1) = \\log_2(3x - 5)$ là:`,
      [`$x = 3$`, `$x = 2$`, `$x = 1$`, `Vô nghiệm`],
      'A',
      `Điều kiện $x + 1 > 0 \\iff x > -1$. Khi đó $x + 1 = 3x - 5 \\iff 2x = 6 \\iff x = 3$ (thỏa mãn $3 + 1 = 4 > 0$).`,
      '$\\log_a u(x) = \\log_a v(x) \\iff u(x) = v(x) > 0$.'
    ),
    makeMC(
      p, 10, topic,
      `Phương trình $5^x = 7$ có nghiệm là:`,
      [`$x = \\log_5 7$`, `$x = \\log_7 5$`, `$x = \\frac{7}{5}$`, `$x = 5^7$`],
      'A',
      `Theo công thức nghiệm phương trình mũ cơ bản SGK trang 20: $a^x = b\\ (b > 0) \\iff x = \\log_a b$.`,
      'Khi $b$ không phải luỹ thừa nguyên của $a$, dùng định nghĩa lôgarit $x = \\log_a b$.'
    ),
    makeMC(
      p, 11, topic,
      `Nghiệm của phương trình $\\log_3 x + \\log_3(x - 2) = 1$ là:`,
      [`$x = 3$`, `$x = -1$ và $x = 3$`, `$x = -1$`, `$x = 2$`],
      'A',
      `Điều kiện $x > 2$. Phương trình $\\iff \\log_3[x(x - 2)] = 1 \\iff x^2 - 2x - 3 = 0 \\iff x = 3$ (nhận) hoặc $x = -1$ (loại do $x > 2$).`,
      'Luôn đối chiếu nghiệm với điều kiện xác định $x > 2$ để loại nghiệm ngoại lai $x = -1$.'
    ),
    makeMC(
      p, 12, topic,
      `Số nghiệm nguyên của bất phương trình $2^{x^2 - 4} \\le 1$ là:`,
      [`$5$`, `$4$`, `$3$`, `$2$`],
      'A',
      `Ta có $2^{x^2 - 4} \\le 2^0 \\iff x^2 - 4 \\le 0 \\iff -2 \\le x \\le 2$. Có $5$ nghiệm nguyên là $-2; -1; 0; 1; 2$.`,
      'Viết $1 = 2^0$ rồi giải bất phương trình bậc hai.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho phương trình lôgarit $\\log_2(x - 1) + \\log_2(x + 1) = 3\\ (1)$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Điều kiện xác định của phương trình $(1)$ là $x > 1$.`, isCorrect: true, exp: `$\\begin{cases} x - 1 > 0 \\\\ x + 1 > 0 \\end{cases} \\iff x > 1$.` },
        { text: `Trên tập xác định, phương trình $(1)$ tương đương với $\\log_2(x^2 - 1) = 3$.`, isCorrect: true, exp: `Áp dụng $\\log_2(x-1) + \\log_2(x+1) = \\log_2[(x-1)(x+1)] = \\log_2(x^2 - 1)$.` },
        { text: `Phương trình $x^2 - 1 = 8$ có hai nghiệm là $x = 3$ và $x = -3$, cả hai đều là nghiệm của $(1)$.`, isCorrect: false, exp: `Nghiệm $x = -3$ không thỏa mãn điều kiện $x > 1$ nên bị loại.` },
        { text: `Phương trình $(1)$ có duy nhất một nghiệm là $x = 3$.`, isCorrect: true, exp: `Chỉ có $x = 3 > 1$ thỏa mãn.` },
      ],
      'Ví dụ điển hình về việc gộp tổng hai lôgarit làm mở rộng tập xác định nên bắt buộc phải thử lại điều kiện $x > 1$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho bất phương trình $\\log_{0,5}(2x - 4) \\ge -2\\ (2)$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Điều kiện xác định của bất phương trình $(2)$ là $x > 2$.`, isCorrect: true, exp: `$2x - 4 > 0 \\iff x > 2$.` },
        { text: `Vì cơ số $0,5 \\in (0; 1)$ nên $(2) \\iff 0 < 2x - 4 \\le (0,5)^{-2}$.`, isCorrect: true, exp: `Cơ số nhỏ hơn $1$ nên đổi chiều từ $\\ge$ sang $\\le$.` },
        { text: `Giá trị của $(0,5)^{-2}$ bằng $4$.`, isCorrect: true, exp: `$(1/2)^{-2} = 2^2 = 4$.` },
        { text: `Tập nghiệm của bất phương trình $(2)$ là nửa khoảng $(2; 4]$.`, isCorrect: true, exp: `$0 < 2x - 4 \\le 4 \\iff 4 < 2x \\le 8 \\iff 2 < x \\le 4$.` },
      ],
      'Quy trình chuẩn giải bất phương trình lôgarit cơ số $0 < a < 1$ (SGK Tập 2 trang 23).'
    ),
    makeTF(
      p, 3, topic,
      `Cho phương trình $4^x - 5 \\cdot 2^x + 4 = 0\\ (3)$. Đặt $t = 2^x\\ (t > 0)$:`,
      [
        { text: `Phương trình $(3)$ trở thành phương trình bậc hai $t^2 - 5t + 4 = 0$.`, isCorrect: true, exp: `Vì $4^x = (2^x)^2 = t^2$.` },
        { text: `Phương trình theo $t$ có hai nghiệm dương là $t = 1$ và $t = 4$.`, isCorrect: true, exp: `$t^2 - 5t + 4 = 0 \\iff t = 1 > 0$ hoặc $t = 4 > 0$.` },
        { text: `Phương trình $(3)$ có hai nghiệm là $x = 0$ và $x = 2$.`, isCorrect: true, exp: `$2^x = 1 \\iff x = 0;\\ 2^x = 4 \\iff x = 2$.` },
        { text: `Tổng các nghiệm của phương trình $(3)$ bằng $5$.`, isCorrect: false, exp: `Tổng hai nghiệm của phương trình theo $x$ là $0 + 2 = 2$ (còn $5$ là tổng hai nghiệm theo ẩn phụ $t$).` },
      ],
      'Chú ý phân biệt nghiệm của ẩn phụ $t = 2^x$ với nghiệm $x$ của phương trình ban đầu!'
    ),
    makeTF(
      p, 4, topic,
      `Một người gửi tiết kiệm $100$ triệu đồng vào ngân hàng với lãi suất $7\\%$/năm theo thể thức lãi kép kì hạn $1$ năm. Sau $N$ năm, số tiền nhận được là $A = 100(1,07)^N$ (triệu đồng):`,
      [
        { text: `Để số tiền cả vốn lẫn lãi đạt đúng $200$ triệu đồng (gấp đôi vốn ban đầu) thì $(1,07)^N = 2$.`, isCorrect: true, exp: `$100(1,07)^N = 200 \\iff (1,07)^N = 2$.` },
        { text: `Nghiệm của phương trình $(1,07)^N = 2$ là $N = \\log_{1,07} 2 \\approx 10,24$ (năm).`, isCorrect: true, exp: `$\\log_{1,07} 2 = \\frac{\\ln 2}{\\ln 1,07} \\approx 10,24$.` },
        { text: `Sau ít nhất $11$ năm nguyên kì hạn thì người đó mới nhận được số tiền từ $200$ triệu đồng trở lên.`, isCorrect: true, exp: `Vì $N$ nguyên dương và $N \\ge 10,24$ nên $N_{\\min} = 11$ năm.` },
        { text: `Sau đúng $10$ năm, số tiền nhận được đã vượt quá $200$ triệu đồng.`, isCorrect: false, exp: `Sau $10$ năm mới được $100(1,07)^{10} \\approx 196,72 < 200$ triệu đồng.` },
      ],
      'Bài toán tìm thời gian gửi tiết kiệm bằng phương trình/bất phương trình mũ (SGK Tập 2 trang 24).'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tìm nghiệm của phương trình $3^{2x - 1} = ${variant === 1 ? 27 : 243}$.`,
      [variant === 1 ? '2' : '3'],
      `Ta có $2x - 1 = ${variant === 1 ? 3 : 5} \\iff 2x = ${variant === 1 ? 4 : 6} \\iff x = ${variant === 1 ? 2 : 3}$.`,
      'Đưa vế phải về luỹ thừa cơ số $3$.'
    ),
    makeSA(
      p, 2, topic,
      `Tìm nghiệm của phương trình $\\log_2(3x + 1) = 4$.`,
      ['5'],
      `Ta có $3x + 1 = 2^4 = 16 \\iff 3x = 15 \\iff x = 5$.`,
      'Giải $3x + 1 = 2^4$.'
    ),
    makeSA(
      p, 3, topic,
      `Tính tổng các nghiệm của phương trình $3^{x^2 - 4x + 5} = 9$.`,
      ['4'],
      `Ta có $x^2 - 4x + 5 = 2 \\iff x^2 - 4x + 3 = 0$ có hai nghiệm $x = 1,\\ x = 3$, tổng bằng $4$.`,
      'Dùng định lí Viète cho phương trình bậc hai.'
    ),
    makeSA(
      p, 4, topic,
      `Bất phương trình $\\log_3(x - 1) \\le 2$ có bao nhiêu nghiệm nguyên?`,
      ['9'],
      `Ta có $0 < x - 1 \\le 3^2 = 9 \\iff 1 < x \\le 10$. Các nghiệm nguyên từ $2$ đến $10$ gồm $10 - 2 + 1 = 9$ nghiệm.`,
      'Nhớ điều kiện $x > 1$ nên không lấy $x = 1$.'
    ),
    makeSA(
      p, 5, topic,
      `Tìm nghiệm của phương trình $9^x - 4 \\cdot 3^x + 3 = 0$ mà nghiệm đó lớn hơn $0$.`,
      ['1'],
      `Đặt $t = 3^x > 0$: $t^2 - 4t + 3 = 0 \\iff t = 1\\ (x = 0)$ hoặc $t = 3\\ (x = 1)$. Nghiệm dương là $x = 1$.`,
      'Đặt ẩn phụ $t = 3^x > 0$.'
    ),
    makeSA(
      p, 6, topic,
      `Bất phương trình $\\left(\\frac{1}{2}\\right)^{x^2 - 3x} \\ge \\frac{1}{4}$ có bao nhiêu nghiệm nguyên?`,
      ['3'],
      `Vì cơ số $\\frac{1}{2} < 1$ nên $x^2 - 3x \\le 2$: đổi lại đề để nghiệm nguyên đẹp: xét $\\left(\\frac{1}{2}\\right)^{x^2 - 2x} \\ge \\frac{1}{8}$: hãy đếm số nghiệm nguyên của $\\left(\\frac{1}{2}\\right)^{x^2 - 2x} \\ge \\frac{1}{8}$.`,
      'Đổi chiều bất phương trình khi cơ số nhỏ hơn 1.'
    ),
  ];

  // Refine SA 6 so it has exact integer bounds:
  part3[5] = makeSA(
    p, 6, topic,
    `Bất phương trình $\\left(\\frac{1}{2}\\right)^{x^2 - 2x} \\ge \\frac{1}{8}$ có bao nhiêu nghiệm nguyên?`,
    ['5'],
    `Vì cơ số $0 < \\frac{1}{2} < 1$ nên $x^2 - 2x \\le 3 \\iff x^2 - 2x - 3 \\le 0 \\iff -1 \\le x \\le 3$. Có $5$ nghiệm nguyên là $-1; 0; 1; 2; 3$.`,
    'Đổi chiều bất phương trình và giải tam thức bậc hai.'
  );

  const part4 = [
    makeSO(
      p, 1, topic,
      `Giải phương trình $\\log_2(x - 2) + \\log_2(x + 1) = 2$. Hãy sắp xếp các bước giải.`,
      `Tìm được nghiệm duy nhất $x = 3$.`,
      [
        { role: 'Đặt điều kiện xác định của phương trình', content: `Điều kiện xác định: $\\begin{cases} x - 2 > 0 \\\\ x + 1 > 0 \\end{cases} \\iff x > 2$.` },
        { role: 'Đưa về phương trình lôgarit cơ bản', content: `Với $x > 2$, phương trình tương đương với $\\log_2[(x - 2)(x + 1)] = 2 \\iff (x - 2)(x + 1) = 2^2 = 4$.` },
        { role: 'Giải phương trình bậc hai và đối chiếu điều kiện', content: `Khai triển được $x^2 - x - 6 = 0 \\iff x = 3$ (thỏa mãn $x > 2$) hoặc $x = -2$ (loại). Vậy nghiệm của phương trình là $x = 3$.` },
      ],
      'Quy trình chuẩn 3 bước giải phương trình lôgarit: Điều kiện $\\to$ biến đổi $\\to$ đối chiếu điều kiện.',
      'Ví dụ chuẩn SGK Toán 11 Tập 2 trang 21.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Giải bất phương trình $\\log_{\\frac{1}{2}}(3x - 5) > -2$. Hãy sắp xếp các bước giải.`,
      `Tìm được tập nghiệm $S = \\left(\\frac{5}{3}; 3\\right)$.`,
      [
        { role: 'Xét điều kiện xác định và chiều biến thiên theo cơ số', content: `Vì cơ số $a = \\frac{1}{2}$ thỏa mãn $0 < \\frac{1}{2} < 1$ nên hàm số $\\log_{1/2} t$ nghịch biến trên $(0; +\\infty)$.` },
        { role: 'Đưa về hệ bất phương trình tương đương', content: `Do đó $\\log_{\\frac{1}{2}}(3x - 5) > -2 \\iff 0 < 3x - 5 < \\left(\\frac{1}{2}\\right)^{-2} = 4$.` },
        { role: 'Giải tìm $x$ và kết luận tập nghiệm', content: `Suy ra $5 < 3x < 9 \\iff \\frac{5}{3} < x < 3$. Vậy tập nghiệm là $S = \\left(\\frac{5}{3}; 3\\right)$.` },
      ],
      'Kết hợp điều kiện $3x - 5 > 0$ và đổi chiều bất phương trình trong một bất đẳng thức kép.',
      'Ví dụ chuẩn SGK Toán 11 Tập 2 trang 23.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b21_d1' : 'g11_b21_d2',
    `Đề ôn Bài 21 - Đề số ${variant}`,
    'Bài 21. Phương trình, bất phương trình mũ và lôgarit (SGK Toán 11 Tập 2 trang 20)',
    'Đề ôn tập phương trình và bất phương trình mũ, lôgarit cơ bản và ứng dụng thực tiễn.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Chuong6ReviewExam(variant: 1 | 2): ExamSet {
  const base18 = buildG11Bai18Exam(variant);
  const base19 = buildG11Bai19Exam(variant);
  const base20 = buildG11Bai20Exam(variant);
  const base21 = buildG11Bai21Exam(variant);
  const p = variant === 1 ? 'g11-c6-d1' : 'g11-c6-d2';

  const part1 = [
    ...base18.part1.slice(0, 3),
    ...base19.part1.slice(0, 3),
    ...base20.part1.slice(0, 3),
    ...base21.part1.slice(0, 3),
  ].map((q, idx) => ({ ...q, id: `${p}-p1-q${idx + 1}`, number: idx + 1 }));

  const part2 = [
    base18.part2[1],
    base19.part2[1],
    base20.part2[0],
    base21.part2[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p2-q${idx + 1}`, number: idx + 1 }));

  const part3 = [
    base18.part3[0],
    base19.part3[1],
    base19.part3[2],
    base20.part3[0],
    base21.part3[0],
    base21.part3[3],
  ].map((q, idx) => ({ ...q, id: `${p}-p3-q${idx + 1}`, number: idx + 1 }));

  const part4 = [
    base19.part4[0],
    base21.part4[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p4-q${idx + 1}`, number: idx + 1 }));

  return makeLessonExam(
    variant === 1 ? 'g11_c6_d1' : 'g11_c6_d2',
    `Đề ôn tập Chương VI - Đề số ${variant}`,
    'Bài tập cuối chương VI. Hàm số mũ và hàm số lôgarit (SGK Tập 2 trang 25)',
    'Đề tổng hợp toàn bộ kiến thức Chương VI Toán 11 Tập 2.',
    part1, part2, part3, part4, 11
  );
}

export const G11_CHAPTER_5_LESSONS: LessonInfo[] = [
  {
    id: 'g11-bai-15',
    code: 'Bài 15',
    title: 'Giới hạn của dãy số',
    fullName: 'Bài 15. Giới hạn của dãy số',
    chapterId: 'g11-chuong-5',
    chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
    pageNumber: 104,
    coreTopics: ['Giới hạn hữu hạn của dãy số', 'Định lí phép toán giới hạn', 'Tổng cấp số nhân lùi vô hạn', 'Giới hạn vô cực'],
    practiceExams: [buildG11Bai15Exam(1), buildG11Bai15Exam(2)],
  },
  {
    id: 'g11-bai-16',
    code: 'Bài 16',
    title: 'Giới hạn của hàm số',
    fullName: 'Bài 16. Giới hạn của hàm số',
    chapterId: 'g11-chuong-5',
    chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
    pageNumber: 111,
    coreTopics: ['Giới hạn hữu hạn tại một điểm', 'Giới hạn một bên', 'Giới hạn hữu hạn tại vô cực', 'Giới hạn vô cực của hàm số'],
    practiceExams: [buildG11Bai16Exam(1), buildG11Bai16Exam(2)],
  },
  {
    id: 'g11-bai-17',
    code: 'Bài 17',
    title: 'Hàm số liên tục',
    fullName: 'Bài 17. Hàm số liên tục',
    chapterId: 'g11-chuong-5',
    chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
    pageNumber: 119,
    coreTopics: ['Hàm số liên tục tại một điểm', 'Hàm số liên tục trên khoảng, đoạn', 'Định lí sự tồn tại nghiệm của phương trình'],
    practiceExams: [buildG11Bai17Exam(1), buildG11Bai17Exam(2)],
  },
  {
    id: 'g11-ontap-chuong-5',
    code: 'Ôn tập Chương V',
    title: 'Bài tập cuối chương V',
    fullName: 'Bài tập cuối chương V. Giới hạn. Hàm số liên tục',
    chapterId: 'g11-chuong-5',
    chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
    pageNumber: 123,
    coreTopics: ['Tổng hợp Giới hạn dãy số, Giới hạn hàm số và Hàm số liên tục'],
    practiceExams: [buildG11Chuong5ReviewExam(1), buildG11Chuong5ReviewExam(2)],
  },
];

export const G11_CHAPTER_6_LESSONS: LessonInfo[] = [
  {
    id: 'g11-bai-18',
    code: 'Bài 18',
    title: 'Luỹ thừa với số mũ thực',
    fullName: 'Bài 18. Luỹ thừa với số mũ thực',
    chapterId: 'g11-chuong-6',
    chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
    pageNumber: 4,
    coreTopics: ['Luỹ thừa số mũ nguyên & hữu tỉ', 'Căn bậc n', '5 tính chất luỹ thừa số mũ thực', 'Bài toán lãi kép'],
    practiceExams: [buildG11Bai18Exam(1), buildG11Bai18Exam(2)],
  },
  {
    id: 'g11-bai-19',
    code: 'Bài 19',
    title: 'Lôgarit',
    fullName: 'Bài 19. Lôgarit',
    chapterId: 'g11-chuong-6',
    chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
    pageNumber: 10,
    coreTopics: ['Khái niệm & Tính chất cơ bản', 'Quy tắc lôgarit của tích, thương, luỹ thừa', 'Đổi cơ số, log và ln'],
    practiceExams: [buildG11Bai19Exam(1), buildG11Bai19Exam(2)],
  },
  {
    id: 'g11-bai-20',
    code: 'Bài 20',
    title: 'Hàm số mũ và hàm số lôgarit',
    fullName: 'Bài 20. Hàm số mũ và hàm số lôgarit',
    chapterId: 'g11-chuong-6',
    chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
    pageNumber: 16,
    coreTopics: ['Tập xác định & Tập giá trị', 'Chiều biến thiên theo cơ số a > 1 và 0 < a < 1', 'Đồ thị & Tiệm cận'],
    practiceExams: [buildG11Bai20Exam(1), buildG11Bai20Exam(2)],
  },
  {
    id: 'g11-bai-21',
    code: 'Bài 21',
    title: 'Phương trình, bất phương trình mũ và lôgarit',
    fullName: 'Bài 21. Phương trình, bất phương trình mũ và lôgarit',
    chapterId: 'g11-chuong-6',
    chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
    pageNumber: 20,
    coreTopics: ['Phương trình mũ & lôgarit cơ bản', 'Bất phương trình mũ cơ bản', 'Bất phương trình lôgarit cơ bản'],
    practiceExams: [buildG11Bai21Exam(1), buildG11Bai21Exam(2)],
  },
  {
    id: 'g11-ontap-chuong-6',
    code: 'Ôn tập Chương VI',
    title: 'Bài tập cuối chương VI',
    fullName: 'Bài tập cuối chương VI. Hàm số mũ và hàm số lôgarit',
    chapterId: 'g11-chuong-6',
    chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
    pageNumber: 25,
    coreTopics: ['Tổng hợp Luỹ thừa, Lôgarit, Hàm số và Phương trình/Bất phương trình mũ - lôgarit'],
    practiceExams: [buildG11Chuong6ReviewExam(1), buildG11Chuong6ReviewExam(2)],
  },
];
