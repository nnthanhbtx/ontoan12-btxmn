import { LessonInfo } from '../lessons/types';
import { ExamSet } from '../../types/exam';
import { makeMC, makeTF, makeSA, makeSO, makeLessonExam } from '../lessons/helpers';

// ============================================================================
// CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC (Bài 1 -> Bài 4 + Ôn tập)
// ============================================================================

function buildG11Bai1Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b1-d1' : 'g11-b1-d2';
  const topic = 'Bài 1. Giá trị lượng giác của góc lượng giác';
  const deg1 = variant === 1 ? 60 : 120;
  const rad1 = variant === 1 ? '\\frac{\\pi}{3}' : '\\frac{2\\pi}{3}';
  const R = variant === 1 ? 10 : 15;
  const arcLen = variant === 1 ? 20 : 30; // alpha = 2 rad

  const part1 = [
    makeMC(
      p, 1, topic,
      `Đổi số đo của góc $${deg1}^\\circ$ sang đơn vị rađian ta được:`,
      [`$${rad1}$`, `$\\frac{\\pi}{6}$`, `$\\frac{3\\pi}{4}$`, `$\\frac{5\\pi}{6}$`],
      'A',
      `Áp dụng công thức $\\alpha\\text{ (rad)} = a \\cdot \\frac{\\pi}{180} = ${deg1} \\cdot \\frac{\\pi}{180} = ${rad1}$.`,
      'Nhớ hệ thức chuyển đổi cơ bản: $180^\\circ = \\pi\\text{ rad}$.'
    ),
    makeMC(
      p, 2, topic,
      `Góc có số đo $\\frac{${variant === 1 ? 3 : 5}\\pi}{4}\\text{ rad}$ đổi sang độ bằng:`,
      [
        `$${variant === 1 ? 135 : 225}^\\circ$`,
        `$${variant === 1 ? 120 : 210}^\\circ$`,
        `$${variant === 1 ? 150 : 240}^\\circ$`,
        `$${variant === 1 ? 105 : 195}^\\circ$`,
      ],
      'A',
      `Ta có $\\frac{${variant === 1 ? 3 : 5}\\pi}{4}\\text{ rad} = \\frac{${variant === 1 ? 3 : 5} \\cdot 180^\\circ}{4} = ${variant === 1 ? 135 : 225}^\\circ$.`,
      'Khi đổi từ rađian sang độ, thay $\\pi$ bằng $180^\\circ$.'
    ),
    makeMC(
      p, 3, topic,
      `Trên đường tròn bán kính $R = ${R}\\text{ cm}$, độ dài của cung tròn có số đo $\\alpha = 2\\text{ rad}$ bằng:`,
      [`$${arcLen}\\text{ cm}$`, `$${R}\\text{ cm}$`, `$${arcLen}\\pi\\text{ cm}$`, `$${R / 2}\\text{ cm}$`],
      'A',
      `Theo công thức $l = R\\alpha = ${R} \\cdot 2 = ${arcLen}\\text{ cm}$.`,
      'Trong công thức $l = R\\alpha$, số đo góc $\\alpha$ bắt buộc phải tính theo đơn vị rađian.'
    ),
    makeMC(
      p, 4, topic,
      `Cho $\\text{sđ}(Ou, Ov) = ${variant === 1 ? 45 : 30}^\\circ + k360^\\circ$ và $\\text{sđ}(Ov, Ow) = ${variant === 1 ? 75 : 60}^\\circ + m360^\\circ\\ (k, m \\in \\mathbb{Z})$. Theo hệ thức Chasles, số đo của góc lượng giác $(Ou, Ow)$ có dạng:`,
      [
        `$${variant === 1 ? 120 : 90}^\\circ + n360^\\circ\\ (n \\in \\mathbb{Z})$`,
        `$${variant === 1 ? 30 : 30}^\\circ + n360^\\circ\\ (n \\in \\mathbb{Z})$`,
        `$${variant === 1 ? -120 : -90}^\\circ + n360^\\circ\\ (n \\in \\mathbb{Z})$`,
        `$${variant === 1 ? 240 : 270}^\\circ + n360^\\circ\\ (n \\in \\mathbb{Z})$`,
      ],
      'A',
      `Theo hệ thức Chasles: $\\text{sđ}(Ou, Ow) = \\text{sđ}(Ou, Ov) + \\text{sđ}(Ov, Ow) + n360^\\circ = ${variant === 1 ? 120 : 90}^\\circ + n360^\\circ$.`,
      'Hệ thức Chasles: $\\text{sđ}(Ou, Ov) + \\text{sđ}(Ov, Ow) = \\text{sđ}(Ou, Ow) + k360^\\circ$.'
    ),
    makeMC(
      p, 5, topic,
      `Cho góc lượng giác $\\alpha$ thỏa mãn $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư thứ II). Khẳng định nào sau đây là đúng?`,
      [
        `$\\sin\\alpha > 0,\\ \\cos\\alpha < 0$`,
        `$\\sin\\alpha > 0,\\ \\cos\\alpha > 0$`,
        `$\\sin\\alpha < 0,\\ \\cos\\alpha < 0$`,
        `$\\sin\\alpha < 0,\\ \\cos\\alpha > 0$`,
      ],
      'A',
      `Ở góc phần tư thứ II ($\\frac{\\pi}{2} < \\alpha < \\pi$), điểm biểu diễn $M(x; y)$ trên đường tròn lượng giác có hoành độ $x = \\cos\\alpha < 0$ và tung độ $y = \\sin\\alpha > 0$.`,
      'Nhớ quy tắc dấu: "Nhất cả, nhì sin, tam tang, tứ cos".'
    ),
    makeMC(
      p, 6, topic,
      `Với mọi góc lượng giác $\\alpha$ làm cho biểu thức xác định, hệ thức nào sau đây là **sai**?`,
      [
        `$1 + \\tan^2\\alpha = \\frac{1}{\\sin^2\\alpha}$`,
        `$\\sin^2\\alpha + \\cos^2\\alpha = 1$`,
        `$1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$`,
        `$\\tan\\alpha \\cdot \\cot\\alpha = 1$`,
      ],
      'A',
      `Hệ thức đúng là $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$, còn $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$.`,
      'Kiểm tra mẫu số của $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ nên $1+\\tan^2\\alpha$ phải có mẫu là $\\cos^2\\alpha$.'
    ),
    makeMC(
      p, 7, topic,
      `Cho $\\sin\\alpha = \\frac{${variant === 1 ? 3 : 4}}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$. Giá trị của $\\cos\\alpha$ bằng:`,
      [
        `$-\\frac{${variant === 1 ? 4 : 3}}{5}$`,
        `$\\frac{${variant === 1 ? 4 : 3}}{5}$`,
        `$-\\frac{${variant === 1 ? 3 : 4}}{5}$`,
        `$\\frac{16}{25}$`,
      ],
      'A',
      `Từ $\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{${variant === 1 ? 9 : 16}}{25} = \\frac{${variant === 1 ? 16 : 9}}{25}$. Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên $\\cos\\alpha < 0$, suy ra $\\cos\\alpha = -\\frac{${variant === 1 ? 4 : 3}}{5}$.`,
      'Khi khai căn $\\cos\\alpha = \\pm\\sqrt{1-\\sin^2\\alpha}$, luôn phải xét góc phần tư để chọn dấu đúng.'
    ),
    makeMC(
      p, 8, topic,
      `Với mọi góc lượng giác $\\alpha$, khẳng định nào sau đây là đúng về hai góc bù nhau $\\alpha$ và $\\pi - \\alpha$?`,
      [
        `$\\sin(\\pi - \\alpha) = \\sin\\alpha$`,
        `$\\cos(\\pi - \\alpha) = \\cos\\alpha$`,
        `$\\tan(\\pi - \\alpha) = \\tan\\alpha$`,
        `$\\cot(\\pi - \\alpha) = \\cot\\alpha$`,
      ],
      'A',
      `Theo tính chất hai góc bù nhau: $\\sin(\\pi - \\alpha) = \\sin\\alpha$ và $\\cos(\\pi - \\alpha) = -\\cos\\alpha$.`,
      'Quy tắc: "Cos đối, sin bù, phụ chéo, khác pi tang côtang".'
    ),
    makeMC(
      p, 9, topic,
      `Rút gọn biểu thức $P = \\sin(\\pi + \\alpha) + \\cos\\left(\\frac{\\pi}{2} - \\alpha\\right)$ ta được kết quả là:`,
      [`$0$`, `$2\\sin\\alpha$`, `$-2\\sin\\alpha$`, `$2\\cos\\alpha$`],
      'A',
      `Ta có $\\sin(\\pi + \\alpha) = -\\sin\\alpha$ và $\\cos\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha$. Suy ra $P = -\\sin\\alpha + \\sin\\alpha = 0$.`,
      'Áp dụng công thức góc hơn kém $\\pi$ và hai góc phụ nhau.'
    ),
    makeMC(
      p, 10, topic,
      `Cho $\\tan\\alpha = ${variant === 1 ? 2 : 3}$. Giá trị của biểu thức $A = \\frac{2\\sin\\alpha + 3\\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}$ bằng:`,
      [
        `$${variant === 1 ? 7 : 4.5}$`,
        `$${variant === 1 ? 5 : 3}$`,
        `$${variant === 1 ? -7 : -4.5}$`,
        `$${variant === 1 ? 1 : 2}$`,
      ],
      'A',
      `Chia cả tử và mẫu cho $\\cos\\alpha \\ne 0$: $A = \\frac{2\\tan\\alpha + 3}{\\tan\\alpha - 1} = \\frac{2\\cdot ${variant === 1 ? 2 : 3} + 3}{${variant === 1 ? 2 : 3} - 1} = ${variant === 1 ? 7 : 4.5}$.`,
      'Khi biết $\\tan\\alpha$, chia cả tử và mẫu của biểu thức đồng bậc theo $\\sin\\alpha, \\cos\\alpha$ cho $\\cos\\alpha$.'
    ),
    makeMC(
      p, 11, topic,
      `Góc lượng giác nào sau đây có cùng điểm biểu diễn trên đường tròn lượng giác với góc $${variant === 1 ? 60 : 45}^\\circ$?`,
      [
        `$${variant === 1 ? 420 : 405}^\\circ$`,
        `$${variant === 1 ? 240 : 225}^\\circ$`,
        `$${variant === 1 ? 120 : 135}^\\circ$`,
        `$${variant === 1 ? -60 : -45}^\\circ$`,
      ],
      'A',
      `Vì $${variant === 1 ? 420 : 405}^\\circ = ${variant === 1 ? 60 : 45}^\\circ + 360^\\circ$ nên hai góc có cùng điểm biểu diễn trên đường tròn lượng giác.`,
      'Hai góc lượng giác có cùng điểm biểu diễn khi hiệu số đo của chúng là bội nguyên của $360^\\circ$ (hoặc $2\\pi$).'
    ),
    makeMC(
      p, 12, topic,
      `Cho $\\sin\\alpha + \\cos\\alpha = \\frac{${variant === 1 ? 7 : 5}}{${variant === 1 ? 5 : 4}}$. Giá trị của tích $\\sin\\alpha\\cos\\alpha$ bằng:`,
      [
        `$\\frac{${variant === 1 ? 12 : 9}}{${variant === 1 ? 25 : 32}}$`,
        `$\\frac{${variant === 1 ? 24 : 9}}{${variant === 1 ? 25 : 16}}$`,
        `$\\frac{${variant === 1 ? 7 : 5}}{${variant === 1 ? 25 : 16}}$`,
        `$\\frac{1}{2}$`,
      ],
      'A',
      `Bình phương hai vế: $(\\sin\\alpha + \\cos\\alpha)^2 = 1 + 2\\sin\\alpha\\cos\\alpha \\Rightarrow \\sin\\alpha\\cos\\alpha = \\frac{(\\sin\\alpha+\\cos\\alpha)^2 - 1}{2} = \\frac{${variant === 1 ? 12 : 9}}{${variant === 1 ? 25 : 32}}$.`,
      'Sử dụng hằng đẳng thức $(\\sin\\alpha \\pm \\cos\\alpha)^2 = 1 \\pm 2\\sin\\alpha\\cos\\alpha$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho góc lượng giác $\\alpha$ thỏa mãn $\\cos\\alpha = -\\frac{3}{5}$ và $\\pi < \\alpha < \\frac{3\\pi}{2}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Điểm biểu diễn của góc $\\alpha$ trên đường tròn lượng giác thuộc góc phần tư thứ III.`, isCorrect: true, exp: `Vì $\\pi < \\alpha < \\frac{3\\pi}{2}$ nên điểm biểu diễn thuộc góc phần tư thứ III.` },
        { text: `$\\sin\\alpha > 0$.`, isCorrect: false, exp: `Ở góc phần tư thứ III, tung độ âm nên $\\sin\\alpha < 0$.` },
        { text: `$\\sin\\alpha = -\\frac{4}{5}$.`, isCorrect: true, exp: `$\\sin^2\\alpha = 1 - \\cos^2\\alpha = \\frac{16}{25}$ và $\\sin\\alpha < 0 \\Rightarrow \\sin\\alpha = -\\frac{4}{5}$.` },
        { text: `$\\tan\\alpha + \\cot\\alpha = \\frac{25}{12}$.`, isCorrect: true, exp: `$\\tan\\alpha = \\frac{4}{3},\\ \\cot\\alpha = \\frac{3}{4} \\Rightarrow \\tan\\alpha + \\cot\\alpha = \\frac{25}{12}$.` },
      ],
      'Ở góc phần tư thứ III, cả $\\sin\\alpha$ và $\\cos\\alpha$ đều âm nhưng $\\tan\\alpha$ và $\\cot\\alpha$ đều dương.'
    ),
    makeTF(
      p, 2, topic,
      `Trên đường tròn lượng giác gốc $A(1; 0)$ bán kính $R = 1$, xét các góc lượng giác và cung tròn:`,
      [
        { text: `Góc có số đo $\\frac{\\pi}{2}\\text{ rad}$ tương ứng với số đo $90^\\circ$.`, isCorrect: true, exp: `$\\frac{\\pi}{2}\\text{ rad} = \\frac{180^\\circ}{2} = 90^\\circ$.` },
        { text: `Điểm biểu diễn góc lượng giác có số đo $\\pi\\text{ rad}$ là điểm $A'(-1; 0)$.`, isCorrect: true, exp: `Quay nửa vòng đường tròn từ $A(1;0)$ đến $A'(-1;0)$.` },
        { text: `Với mọi $\\alpha \\in \\mathbb{R}$, ta luôn có $\\cos(-\\alpha) = -\\cos\\alpha$.`, isCorrect: false, exp: `Hai góc đối nhau có côsin bằng nhau: $\\cos(-\\alpha) = \\cos\\alpha$.` },
        { text: `Giá trị của biểu thức $\\sin^2 15^\\circ + \\sin^2 75^\\circ$ bằng $1$.`, isCorrect: true, exp: `Vì $\\sin 75^\\circ = \\cos 15^\\circ$ nên $\\sin^2 15^\\circ + \\cos^2 15^\\circ = 1$.` },
      ],
      'Vận dụng tính chất hai góc phụ nhau $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$.'
    ),
    makeTF(
      p, 3, topic,
      `Một bánh xe đạp có bán kính $R = ${variant === 1 ? 30 : 40}\\text{ cm}$ quay đều quanh trục. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Khi bánh xe quay được $1$ vòng thì góc quay tương ứng là $2\\pi\\text{ rad}$.`, isCorrect: true, exp: `Một vòng quay đầy đủ ứng với $360^\\circ = 2\\pi\\text{ rad}$.` },
        { text: `Khi bánh xe quay một góc $60^\\circ$, một điểm trên vành bánh xe đi được quãng đường là $${variant === 1 ? '10\\pi' : '\\dfrac{40\\pi}{3}'}\\text{ cm}$.`, isCorrect: true, exp: `$\\alpha = \\frac{\\pi}{3}\\text{ rad} \\Rightarrow l = R\\alpha = ${variant === 1 ? '30 \\cdot \\frac{\\pi}{3} = 10\\pi' : '40 \\cdot \\frac{\\pi}{3} = \\frac{40\\pi}{3}'}\\text{ cm}$.` },
        { text: `Nếu bánh xe quay được $5$ vòng trong $1$ giây thì góc quay được trong $1$ giây là $5\\pi\\text{ rad}$.`, isCorrect: false, exp: `$5$ vòng ứng với $5 \\cdot 2\\pi = 10\\pi\\text{ rad}$.` },
        { text: `Quãng đường bánh xe lăn được sau $10$ vòng là $${variant === 1 ? 600 : 800}\\pi\\text{ cm}$.`, isCorrect: true, exp: `$l = 10 \\cdot 2\\pi R = 20\\pi \\cdot ${variant === 1 ? 30 : 40} = ${variant === 1 ? 600 : 800}\\pi\\text{ cm}$.` },
      ],
      'Liên hệ thực tiễn giữa góc quay $\\alpha\\text{ (rad)}$ và quãng đường $l = R\\alpha$ (Vận dụng SGK trang 9).'
    ),
    makeTF(
      p, 4, topic,
      `Cho biểu thức $M = \\sin(\\pi - \\alpha) + \\cos(\\pi + \\alpha) + \\tan(-\\alpha) + \\cot\\left(\\frac{\\pi}{2} - \\alpha\\right)$ (với $\\alpha$ làm biểu thức xác định):`,
      [
        { text: `$\\sin(\\pi - \\alpha) = \\sin\\alpha$.`, isCorrect: true, exp: `Hai góc bù nhau có sin bằng nhau.` },
        { text: `$\\cos(\\pi + \\alpha) = -\\cos\\alpha$.`, isCorrect: true, exp: `Góc hơn kém $\\pi$ đổi dấu sin và cos.` },
        { text: `$\\cot\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\tan\\alpha$.`, isCorrect: true, exp: `Hai góc phụ nhau thì côtang góc này bằng tang góc kia.` },
        { text: `Biểu thức rút gọn là $M = \\sin\\alpha - \\cos\\alpha$.`, isCorrect: true, exp: `Vì $\\tan(-\\alpha) + \\cot(\\frac{\\pi}{2}-\\alpha) = -\\tan\\alpha + \\tan\\alpha = 0$ nên $M = \\sin\\alpha - \\cos\\alpha$.` },
      ],
      'Rút gọn từng số hạng theo quy tắc góc liên quan đặc biệt trước khi cộng đại số.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Đổi góc $\\frac{\\pi}{${variant === 1 ? 5 : 4}}\\text{ rad}$ sang đơn vị độ (chỉ ghi số đo độ).`,
      [variant === 1 ? '36' : '45'],
      `Ta có $\\frac{180^\\circ}{${variant === 1 ? 5 : 4}} = ${variant === 1 ? 36 : 45}^\\circ$.`,
      'Thay $\\pi$ bởi $180^\\circ$.'
    ),
    makeSA(
      p, 2, topic,
      `Trên đường tròn bán kính $R = ${variant === 1 ? 12 : 16}\\text{ cm}$, tính độ dài cung tròn (đơn vị cm) có số đo $\\alpha = 1,5\\text{ rad}$.`,
      [variant === 1 ? '18' : '24'],
      `Áp dụng $l = R\\alpha = ${variant === 1 ? 12 : 16} \\cdot 1,5 = ${variant === 1 ? 18 : 24}\\text{ cm}$.`,
      'Áp dụng trực tiếp công thức $l = R\\alpha$.'
    ),
    makeSA(
      p, 3, topic,
      `Cho $\\cos\\alpha = \\frac{1}{${variant === 1 ? 3 : 4}}$. Tính giá trị của biểu thức $P = ${variant === 1 ? 9 : 16}\\sin^2\\alpha + ${variant === 1 ? 5 : 3}$.`,
      [variant === 1 ? '13' : '18'],
      `Ta có $\\sin^2\\alpha = 1 - \\cos^2\\alpha = 1 - \\frac{1}{${variant === 1 ? 9 : 16}} = \\frac{${variant === 1 ? 8 : 15}}{${variant === 1 ? 9 : 16}}$. Suy ra $P = ${variant === 1 ? 8 + 5 : 15 + 3} = ${variant === 1 ? 13 : 18}$.`,
      'Thay $\\sin^2\\alpha = 1 - \\cos^2\\alpha$ vào biểu thức.'
    ),
    makeSA(
      p, 4, topic,
      `Cho $\\tan\\alpha = ${variant === 1 ? 3 : 2}$. Tính giá trị của biểu thức $Q = \\frac{\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}$.`,
      [variant === 1 ? '2' : '3'],
      `Chia tử và mẫu cho $\\cos\\alpha$: $Q = \\frac{\\tan\\alpha + 1}{\\tan\\alpha - 1} = \\frac{${variant === 1 ? 3 : 2} + 1}{${variant === 1 ? 3 : 2} - 1} = ${variant === 1 ? 2 : 3}$.`,
      'Chia cả tử và mẫu cho $\\cos\\alpha$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho $\\tan\\alpha + \\cot\\alpha = ${variant === 1 ? 3 : 4}$. Tính giá trị của $\\tan^2\\alpha + \\cot^2\\alpha$.`,
      [variant === 1 ? '7' : '14'],
      `Ta có $\\tan^2\\alpha + \\cot^2\\alpha = (\\tan\\alpha + \\cot\\alpha)^2 - 2\\tan\\alpha\\cot\\alpha = ${variant === 1 ? 3 : 4}^2 - 2 = ${variant === 1 ? 7 : 14}$.`,
      'Sử dụng hệ thức $\\tan\\alpha \\cdot \\cot\\alpha = 1$.'
    ),
    makeSA(
      p, 6, topic,
      `Tính giá trị của biểu thức $S = \\cos^2 10^\\circ + \\cos^2 20^\\circ + \\cos^2 70^\\circ + \\cos^2 80^\\circ$.`,
      ['2'],
      `Vì $\\cos 80^\\circ = \\sin 10^\\circ$ và $\\cos 70^\\circ = \\sin 20^\\circ$ nên $S = (\\cos^2 10^\\circ + \\sin^2 10^\\circ) + (\\cos^2 20^\\circ + \\sin^2 20^\\circ) = 1 + 1 = 2$.`,
      'Ghép cặp hai góc phụ nhau có tổng bằng $90^\\circ$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho $\\sin\\alpha = \\frac{3}{5}$ với $\\frac{\\pi}{2} < \\alpha < \\pi$. Hãy sắp xếp các bước tính $\\cos\\alpha,\\ \\tan\\alpha,\\ \\cot\\alpha$.`,
      `Tìm đầy đủ $\\cos\\alpha,\\ \\tan\\alpha,\\ \\cot\\alpha$.`,
      [
        { role: 'Áp dụng hệ thức lượng giác cơ bản', content: `Từ $\\sin^2\\alpha + \\cos^2\\alpha = 1 \\Rightarrow \\cos^2\\alpha = 1 - \\left(\\frac{3}{5}\\right)^2 = \\frac{16}{25}$.` },
        { role: 'Xét dấu theo góc phần tư', content: `Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư thứ II) nên $\\cos\\alpha < 0$, suy ra $\\cos\\alpha = -\\frac{4}{5}$.` },
        { role: 'Tính tang và côtang', content: `Ta có $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = -\\frac{3}{4}$ và $\\cot\\alpha = \\frac{1}{\\tan\\alpha} = -\\frac{4}{3}$.` },
      ],
      'Luôn xác định dấu của $\\cos\\alpha$ trước khi tính $\\tan\\alpha$ và $\\cot\\alpha$.',
      'Bài toán chuẩn Ví dụ 6 SGK Toán 11 Tập 1 trang 13.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Chứng minh đẳng thức lượng giác $\\frac{1 - \\cos\\alpha}{\\sin\\alpha} = \\frac{\\sin\\alpha}{1 + \\cos\\alpha}$ (với $\\sin\\alpha \\ne 0,\\ \\cos\\alpha \\ne -1$).`,
      `Đẳng thức được chứng minh.`,
      [
        { role: 'Xét tích chéo hoặc nhân liên hợp', content: `Nhân cả tử và mẫu của vế trái với $(1 + \\cos\\alpha) \\ne 0$: $VT = \\frac{(1 - \\cos\\alpha)(1 + \\cos\\alpha)}{\\sin\\alpha(1 + \\cos\\alpha)} = \\frac{1 - \\cos^2\\alpha}{\\sin\\alpha(1 + \\cos\\alpha)}$.` },
        { role: 'Thay hệ thức cơ bản', content: `Vì $\\sin^2\\alpha + \\cos^2\\alpha = 1$ nên $1 - \\cos^2\\alpha = \\sin^2\\alpha$.` },
        { role: 'Rút gọn kết luận', content: `Khi đó $VT = \\frac{\\sin^2\\alpha}{\\sin\\alpha(1 + \\cos\\alpha)} = \\frac{\\sin\\alpha}{1 + \\cos\\alpha} = VP$ (đpcm).` },
      ],
      'Sử dụng hằng đẳng thức $1 - \\cos^2\\alpha = \\sin^2\\alpha$.',
      'Kĩ thuật biến đổi tương đương hoặc nhân lượng liên hợp lượng giác.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b1_d1' : 'g11_b1_d2',
    `Đề ôn Bài 1 - Đề số ${variant}`,
    'Bài 1. Giá trị lượng giác của góc lượng giác (SGK Toán 11 Tập 1 trang 5)',
    'Đề ôn tập bám sát Ví dụ, Luyện tập và Bài tập 1.1–1.6 SGK Toán 11 Kết nối tri thức Tập 1.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai2Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b2-d1' : 'g11-b2-d2';
  const topic = 'Bài 2. Công thức lượng giác';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Với mọi góc lượng giác $a, b$, công thức cộng nào sau đây là **đúng**?`,
      [
        `$\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$`,
        `$\\cos(a - b) = \\cos a\\cos b - \\sin a\\sin b$`,
        `$\\sin(a + b) = \\sin a\\cos b - \\cos a\\sin b$`,
        `$\\cos(a + b) = \\sin a\\cos b + \\cos a\\sin b$`,
      ],
      'A',
      `Theo công thức cộng SGK trang 18: $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$.`,
      'Nhớ câu: "Cos thì cos cos sin sin, dấu trừ đổi cộng; sin thì sin cos cos sin, cùng dấu".'
    ),
    makeMC(
      p, 2, topic,
      `Giá trị của $\\sin ${variant === 1 ? 75 : 15}^\\circ$ bằng:`,
      [
        `$\\frac{\\sqrt{6} ${variant === 1 ? '+' : '-'} \\sqrt{2}}{4}$`,
        `$\\frac{\\sqrt{6} ${variant === 1 ? '-' : '+'} \\sqrt{2}}{4}$`,
        `$\\frac{\\sqrt{3} + 1}{2}$`,
        `$\\frac{\\sqrt{2}}{2}$`,
      ],
      'A',
      `Ta có $\\sin(${variant === 1 ? '45^\\circ + 30^\\circ' : '45^\\circ - 30^\\circ'}) = \\sin 45^\\circ\\cos 30^\\circ ${variant === 1 ? '+' : '-'} \\cos 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{6} ${variant === 1 ? '+' : '-'} \\sqrt{2}}{4}$.`,
      'Tách $75^\\circ = 45^\\circ + 30^\\circ$ và $15^\\circ = 45^\\circ - 30^\\circ$.'
    ),
    makeMC(
      p, 3, topic,
      `Công thức nhân đôi nào sau đây là **đúng**?`,
      [
        `$\\cos 2a = 2\\cos^2 a - 1$`,
        `$\\cos 2a = 2\\sin^2 a - 1$`,
        `$\\sin 2a = \\sin a\\cos a$`,
        `$\\cos 2a = \\cos^2 a + \\sin^2 a$`,
      ],
      'A',
      `Ta có $\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.`,
      'Ba dạng của $\\cos 2a$ rất thường dùng để hạ bậc hoặc đưa về phương trình bậc hai.'
    ),
    makeMC(
      p, 4, topic,
      `Biểu thức $P = \\sin ${variant === 1 ? 50 : 70}^\\circ \\cos ${variant === 1 ? 20 : 10}^\\circ - \\cos ${variant === 1 ? 50 : 70}^\\circ \\sin ${variant === 1 ? 20 : 10}^\\circ$ có giá trị bằng:`,
      [
        `$${variant === 1 ? '\\frac{1}{2}' : '\\frac{\\sqrt{3}}{2}'}$`,
        `$${variant === 1 ? '\\frac{\\sqrt{3}}{2}' : '\\frac{1}{2}'}$`,
        `$\\frac{\\sqrt{2}}{2}$`,
        `$1$`,
      ],
      'A',
      `Áp dụng công thức $\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b$, ta được $P = \\sin(${variant === 1 ? '50^\\circ - 20^\\circ' : '70^\\circ - 10^\\circ'}) = \\sin ${variant === 1 ? 30 : 60}^\\circ = ${variant === 1 ? '\\frac{1}{2}' : '\\frac{\\sqrt{3}}{2}'}$.`,
      'Nhận diện ngược công thức cộng $\\sin a\\cos b - \\cos a\\sin b = \\sin(a-b)$.'
    ),
    makeMC(
      p, 5, topic,
      `Cho $\\cos a = \\frac{${variant === 1 ? 3 : 4}}{5}$. Giá trị của $\\cos 2a$ bằng:`,
      [
        `$${variant === 1 ? '-\\frac{7}{25}' : '\\frac{7}{25}'}$`,
        `$${variant === 1 ? '\\frac{7}{25}' : '-\\frac{7}{25}'}$`,
        `$\\frac{24}{25}$`,
        `$-\\frac{24}{25}$`,
      ],
      'A',
      `Ta có $\\cos 2a = 2\\cos^2 a - 1 = 2 \\cdot \\frac{${variant === 1 ? 9 : 16}}{25} - 1 = ${variant === 1 ? '-\\frac{7}{25}' : '\\frac{7}{25}'}$.`,
      'Tính $\\cos 2a$ từ $\\cos a$ không cần biết dấu của $\\sin a$.'
    ),
    makeMC(
      p, 6, topic,
      `Công thức hạ bậc nào sau đây là **đúng**?`,
      [
        `$\\sin^2 a = \\frac{1 - \\cos 2a}{2}$`,
        `$\\sin^2 a = \\frac{1 + \\cos 2a}{2}$`,
        `$\\cos^2 a = \\frac{1 - \\cos 2a}{2}$`,
        `$\\cos^2 a = 1 + \\cos 2a$`,
      ],
      'A',
      `Từ $\\cos 2a = 1 - 2\\sin^2 a \\Rightarrow \\sin^2 a = \\frac{1 - \\cos 2a}{2}$.`,
      'Hạ bậc $\\cos^2 a$ mang dấu cộng $(1+\\cos 2a)/2$, còn $\\sin^2 a$ mang dấu trừ $(1-\\cos 2a)/2$.'
    ),
    makeMC(
      p, 7, topic,
      `Theo công thức biến đổi tổng thành tích, $\\cos u + \\cos v$ bằng:`,
      [
        `$2\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2}$`,
        `$-2\\sin\\frac{u+v}{2}\\sin\\frac{u-v}{2}$`,
        `$2\\sin\\frac{u+v}{2}\\cos\\frac{u-v}{2}$`,
        `$2\\cos\\frac{u+v}{2}\\sin\\frac{u-v}{2}$`,
      ],
      'A',
      `Công thức SGK trang 20: $\\cos u + \\cos v = 2\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2}$.`,
      '"Cos cộng cos bằng hai cos cos".'
    ),
    makeMC(
      p, 8, topic,
      `Theo công thức biến đổi tích thành tổng, $\\cos a \\cos b$ bằng:`,
      [
        `$\\frac{1}{2}[\\cos(a-b) + \\cos(a+b)]$`,
        `$\\frac{1}{2}[\\cos(a-b) - \\cos(a+b)]$`,
        `$\\frac{1}{2}[\\sin(a-b) + \\sin(a+b)]$`,
        `$\\cos(a-b) + \\cos(a+b)$`,
      ],
      'A',
      `Công thức SGK trang 20: $\\cos a\\cos b = \\frac{1}{2}[\\cos(a-b) + \\cos(a+b)]$.`,
      'Đừng quên hệ số $\\frac{1}{2}$ phía trước ngoặc.'
    ),
    makeMC(
      p, 9, topic,
      `Cho $\\tan a = ${variant === 1 ? 2 : 3}$ và $\\tan b = ${variant === 1 ? 1 : 2}$. Giá trị của $\\tan(a + b)$ bằng:`,
      [
        `$${variant === 1 ? -3 : -1}$`,
        `$${variant === 1 ? 3 : 1}$`,
        `$${variant === 1 ? '1' : '5'}$`,
        `$${variant === 1 ? '-1' : '-5'}$`,
      ],
      'A',
      `Áp dụng $\\tan(a+b) = \\frac{\\tan a + \\tan b}{1 - \\tan a\\tan b} = \\frac{${variant === 1 ? '2+1' : '3+2'}}{1 - ${variant === 1 ? '2\\cdot 1' : '3\\cdot 2'}} = ${variant === 1 ? -3 : -1}$.`,
      'Công thức cộng của tang: tử cùng dấu, mẫu trái dấu.'
    ),
    makeMC(
      p, 10, topic,
      `Biểu thức $A = \\sin x + \\cos x$ được viết dưới dạng $\\sqrt{2}\\sin(x + \\varphi)$ là:`,
      [
        `$\\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right)$`,
        `$\\sqrt{2}\\sin\\left(x - \\frac{\\pi}{4}\\right)$`,
        `$2\\sin\\left(x + \\frac{\\pi}{4}\\right)$`,
        `$\\sqrt{2}\\cos\\left(x + \\frac{\\pi}{4}\\right)$`,
      ],
      'A',
      `Vì $\\sin x + \\cos x = \\sqrt{2}\\left(\\sin x \\cos\\frac{\\pi}{4} + \\cos x \\sin\\frac{\\pi}{4}\\right) = \\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right)$.`,
      'Hệ thức rất quan trọng khi tìm GTLN, GTNN và giải phương trình lượng giác.'
    ),
    makeMC(
      p, 11, topic,
      `Giá trị của biểu thức $M = \\frac{2\\tan 15^\\circ}{1 - \\tan^2 15^\\circ}$ bằng:`,
      [`$\\frac{\\sqrt{3}}{3}$`, `$\\sqrt{3}$`, `$1$`, `$\\frac{1}{2}$`],
      'A',
      `Theo công thức nhân đôi: $M = \\tan(2 \\cdot 15^\\circ) = \\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$.`,
      'Nhận diện công thức nhân đôi của tang: $\\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}$.'
    ),
    makeMC(
      p, 12, topic,
      `Rút gọn biểu thức $K = \\frac{\\sin 3x + \\sin x}{\\cos 3x + \\cos x}$ (khi biểu thức có nghĩa) ta được:`,
      [`$\\tan 2x$`, `$\\cot 2x$`, `$\\tan x$`, `$\\sin 2x$`],
      'A',
      `Áp dụng tổng thành tích: $K = \\frac{2\\sin 2x \\cos x}{2\\cos 2x \\cos x} = \\frac{\\sin 2x}{\\cos 2x} = \\tan 2x$.`,
      'Biến đổi tử $\\sin 3x + \\sin x$ và mẫu $\\cos 3x + \\cos x$ thành tích rồi rút gọn $2\\cos x$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho góc lượng giác $\\alpha$ thỏa mãn $\\sin\\alpha = \\frac{3}{5}$ và $0 < \\alpha < \\frac{\\pi}{2}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `$\\cos\\alpha = \\frac{4}{5}$.`, isCorrect: true, exp: `Vì $0 < \\alpha < \\frac{\\pi}{2}$ nên $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\frac{4}{5}$.` },
        { text: `$\\sin 2\\alpha = \\frac{24}{25}$.`, isCorrect: true, exp: `$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\frac{3}{5} \\cdot \\frac{4}{5} = \\frac{24}{25}$.` },
        { text: `$\\cos 2\\alpha = \\frac{7}{25}$.`, isCorrect: true, exp: `$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = \\frac{16 - 9}{25} = \\frac{7}{25}$.` },
        { text: `$\\tan\\left(\\alpha + \\frac{\\pi}{4}\\right) = 7$.`, isCorrect: true, exp: `$\\tan\\alpha = \\frac{3}{4} \\Rightarrow \\tan\\left(\\alpha + \\frac{\\pi}{4}\\right) = \\frac{\\frac{3}{4} + 1}{1 - \\frac{3}{4}} = 7$.` },
      ],
      'Kết hợp công thức nhân đôi và công thức cộng của tang.'
    ),
    makeTF(
      p, 2, topic,
      `Xét tính đúng sai của các đẳng thức lượng giác sau:`,
      [
        { text: `$\\cos 75^\\circ + \\cos 15^\\circ = \\frac{\\sqrt{6}}{2}$.`, isCorrect: true, exp: `$\\cos 75^\\circ + \\cos 15^\\circ = 2\\cos 45^\\circ\\cos 30^\\circ = 2 \\cdot \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{6}}{2}$.` },
        { text: `$\\sin 75^\\circ - \\sin 15^\\circ = \\frac{\\sqrt{2}}{2}$.`, isCorrect: true, exp: `$\\sin 75^\\circ - \\sin 15^\\circ = 2\\cos 45^\\circ\\sin 30^\\circ = 2 \\cdot \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{2}}{2}$.` },
        { text: `$\\cos^4 x - \\sin^4 x = \\cos 2x$ với mọi $x \\in \\mathbb{R}$.`, isCorrect: true, exp: `$\\cos^4 x - \\sin^4 x = (\\cos^2 x - \\sin^2 x)(\\cos^2 x + \\sin^2 x) = \\cos 2x \\cdot 1 = \\cos 2x$.` },
        { text: `$\\sin^4 x + \\cos^4 x = 1 - \\sin^2 2x$ với mọi $x \\in \\mathbb{R}$.`, isCorrect: false, exp: `$\\sin^4 x + \\cos^4 x = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x = 1 - \\frac{1}{2}\\sin^2 2x$.` },
      ],
      'Ghi nhớ hai hằng đẳng thức bậc 4: $\\cos^4 x - \\sin^4 x = \\cos 2x$ và $\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2 2x$.'
    ),
    makeTF(
      p, 3, topic,
      `Cho biểu thức $A = \\cos x + \\cos\\left(x + \\frac{2\\pi}{3}\\right) + \\cos\\left(x - \\frac{2\\pi}{3}\\right)$:`,
      [
        { text: `$\\cos\\left(x + \\frac{2\\pi}{3}\\right) + \\cos\\left(x - \\frac{2\\pi}{3}\\right) = 2\\cos x \\cos\\frac{2\\pi}{3}$.`, isCorrect: true, exp: `Áp dụng công thức $\\cos u + \\cos v = 2\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2}$.` },
        { text: `$\\cos\\frac{2\\pi}{3} = \\frac{1}{2}$.`, isCorrect: false, exp: `$\\cos\\frac{2\\pi}{3} = \\cos 120^\\circ = -\\frac{1}{2}$.` },
        { text: `Giá trị của biểu thức $A$ không phụ thuộc vào $x$.`, isCorrect: true, exp: `$A = \\cos x + 2\\cos x \\cdot \\left(-\\frac{1}{2}\\right) = \\cos x - \\cos x = 0$.` },
        { text: `$A = 0$ với mọi $x \\in \\mathbb{R}$.`, isCorrect: true, exp: `Biểu thức $A$ hằng bằng $0$ (tổng 3 dao động điều hòa lệch pha $\\frac{2\\pi}{3}$).` },
      ],
      'Bài toán liên hệ tổng 3 điện áp xoay chiều 3 pha trong Vật lí (Bài tập SGK trang 21).'
    ),
    makeTF(
      p, 4, topic,
      `Trong một tam giác $ABC$ bất kì có ba góc $A, B, C$ thỏa mãn $A + B + C = \\pi$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `$\\sin(A + B) = \\sin C$.`, isCorrect: true, exp: `Vì $A + B = \\pi - C$ nên $\\sin(A + B) = \\sin(\\pi - C) = \\sin C$.` },
        { text: `$\\cos(A + B) = \\cos C$.`, isCorrect: false, exp: `$\\cos(A + B) = \\cos(\\pi - C) = -\\cos C$.` },
        { text: `$\\sin\\frac{A + B}{2} = \\cos\\frac{C}{2}$.`, isCorrect: true, exp: `Vì $\\frac{A+B}{2} = \\frac{\\pi}{2} - \\frac{C}{2}$ (hai góc phụ nhau) nên $\\sin\\frac{A+B}{2} = \\cos\\frac{C}{2}$.` },
        { text: `Nếu tam giác $ABC$ không vuông thì $\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C$.`, isCorrect: true, exp: `Từ $\\tan(A+B) = -\\tan C \\Rightarrow \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = -\\tan C \\Rightarrow \\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$.` },
      ],
      'Trong tam giác $ABC$, tổng $A+B$ bù với $C$, còn $\\frac{A+B}{2}$ phụ với $\\frac{C}{2}$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho $\\sin a = \\frac{1}{${variant === 1 ? 3 : 4}}$. Tính giá trị của biểu thức $P = ${variant === 1 ? 9 : 8}\\cos 2a$.`,
      ['7'],
      `Ta có $\\cos 2a = 1 - 2\\sin^2 a = 1 - \\frac{2}{${variant === 1 ? 9 : 16}} = \\frac{7}{${variant === 1 ? 9 : 8}}$. Suy ra $P = 7$.`,
      'Áp dụng công thức $\\cos 2a = 1 - 2\\sin^2 a$.'
    ),
    makeSA(
      p, 2, topic,
      `Tính giá trị của biểu thức $A = 4\\sin 15^\\circ \\cos 15^\\circ$.`,
      ['1'],
      `Ta có $A = 2 \\cdot (2\\sin 15^\\circ\\cos 15^\\circ) = 2\\sin 30^\\circ = 2 \\cdot \\frac{1}{2} = 1$.`,
      'Dùng công thức nhân đôi $2\\sin a\\cos a = \\sin 2a$.'
    ),
    makeSA(
      p, 3, topic,
      `Cho $\\tan a = 2$ và $\\tan b = 3$. Tính giá trị của $\\tan(a + b)$.`,
      ['-1'],
      `Ta có $\\tan(a + b) = \\frac{2 + 3}{1 - 2\\cdot 3} = \\frac{5}{-5} = -1$.`,
      'Áp dụng công thức cộng $\\tan(a+b)$.'
    ),
    makeSA(
      p, 4, topic,
      `Tính giá trị của biểu thức $B = \\cos^2 15^\\circ - \\sin^2 15^\\circ$ (làm tròn đến hàng phần trăm nếu cần, hoặc dùng giá trị $\\cos^2 30^\\circ = 0,75$: hãy tính $B^2$).`,
      ['0.75', '0,75', '3/4'],
      `Ta có $B = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} \\Rightarrow B^2 = \\frac{3}{4} = 0,75$.`,
      'Áp dụng $\\cos^2 a - \\sin^2 a = \\cos 2a$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho $\\sin a + \\cos a = \\frac{\\sqrt{6}}{2}$. Tính giá trị của $3\\sin 2a$.`,
      ['1.5', '1,5', '3/2'],
      `Bình phương hai vế: $1 + \\sin 2a = \\frac{6}{4} = 1,5 \\Rightarrow \\sin 2a = 0,5 \\Rightarrow 3\\sin 2a = 1,5$.`,
      'Bình phương $(\\sin a + \\cos a)^2 = 1 + \\sin 2a$.'
    ),
    makeSA(
      p, 6, topic,
      `Tính giá trị của biểu thức $C = 2\\sin 75^\\circ \\sin 15^\\circ$.`,
      ['0.5', '0,5', '1/2'],
      `Áp dụng tích thành tổng: $C = \\cos(75^\\circ - 15^\\circ) - \\cos(75^\\circ + 15^\\circ) = \\cos 60^\\circ - \\cos 90^\\circ = 0,5 - 0 = 0,5$.`,
      'Sử dụng $2\\sin a\\sin b = \\cos(a-b) - \\cos(a+b)$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Chứng minh đẳng thức $\\frac{\\sin a + \\sin 3a + \\sin 5a}{\\cos a + \\cos 3a + \\cos 5a} = \\tan 3a$ (khi biểu thức có nghĩa).`,
      `Đẳng thức được chứng minh.`,
      [
        { role: 'Nhóm số hạng đầu và cuối ở tử và mẫu', content: `Ta có $\\sin a + \\sin 5a = 2\\sin 3a \\cos 2a$ và $\\cos a + \\cos 5a = 2\\cos 3a \\cos 2a$.` },
        { role: 'Đặt nhân tử chung ở tử và mẫu', content: `Tử số trở thành $\\sin 3a(2\\cos 2a + 1)$ và mẫu số trở thành $\\cos 3a(2\\cos 2a + 1)$.` },
        { role: 'Rút gọn kết luận', content: `Rút gọn nhân tử $(2\\cos 2a + 1) \\ne 0$, ta được $VT = \\frac{\\sin 3a}{\\cos 3a} = \\tan 3a = VP$ (đpcm).` },
      ],
      'Khi tổng có 3 số hạng mà các góc lập thành cấp số cộng $(a, 3a, 5a)$, luôn nhóm số hạng đầu với số hạng cuối.',
      'Bài tập chuẩn SGK Toán 11 Tập 1 trang 21.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Cho $\\cos 2\\alpha = -\\frac{1}{3}$ với $\\frac{\\pi}{2} < \\alpha < \\pi$. Hãy sắp xếp các bước tính $\\sin\\alpha$ và $\\cos\\alpha$.`,
      `Tìm được $\\sin\\alpha$ và $\\cos\\alpha$.`,
      [
        { role: 'Dùng công thức hạ bậc', content: `Ta có $\\sin^2\\alpha = \\frac{1 - \\cos 2\\alpha}{2} = \\frac{1 - (-1/3)}{2} = \\frac{2}{3}$ và $\\cos^2\\alpha = \\frac{1 + \\cos 2\\alpha}{2} = \\frac{1}{3}$.` },
        { role: 'Xét dấu trên góc phần tư thứ II', content: `Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên $\\sin\\alpha > 0$ và $\\cos\\alpha < 0$.` },
        { role: 'Kết luận giá trị', content: `Suy ra $\\sin\\alpha = \\frac{\\sqrt{6}}{3}$ và $\\cos\\alpha = -\\frac{\\sqrt{3}}{3}$.` },
      ],
      'Công thức hạ bậc giúp tính trực tiếp $\\sin^2\\alpha$ và $\\cos^2\\alpha$ khi biết $\\cos 2\\alpha$.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 19.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b2_d1' : 'g11_b2_d2',
    `Đề ôn Bài 2 - Đề số ${variant}`,
    'Bài 2. Công thức lượng giác (SGK Toán 11 Tập 1 trang 17)',
    'Đề ôn tập toàn diện công thức cộng, công thức nhân đôi, hạ bậc, biến đổi tổng thành tích và tích thành tổng.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai3Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b3-d1' : 'g11-b3-d2';
  const topic = 'Bài 3. Hàm số lượng giác';
  const aCoef = variant === 1 ? 3 : 5;
  const bShift = variant === 1 ? 2 : 4;

  const part1 = [
    makeMC(
      p, 1, topic,
      `Tập xác định của hàm số $y = \\tan x$ là:`,
      [
        `$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$`,
        `$D = \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$`,
        `$D = \\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$`,
        `$D = \\mathbb{R}$`,
      ],
      'A',
      `Hàm số $y = \\tan x = \\frac{\\sin x}{\\cos x}$ xác định khi $\\cos x \\ne 0 \\iff x \\ne \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.`,
      'Nhớ điều kiện mẫu số $\\cos x \\ne 0$ cho $\\tan x$ và $\\sin x \\ne 0$ cho $\\cot x$.'
    ),
    makeMC(
      p, 2, topic,
      `Trong bốn hàm số lượng giác cơ bản, hàm số nào là **hàm số chẵn**?`,
      [`$y = \\cos x$`, `$y = \\sin x$`, `$y = \\tan x$`, `$y = \\cot x$`],
      'A',
      `Vì $\\cos(-x) = \\cos x,\\ \\forall x \\in \\mathbb{R}$ nên $y = \\cos x$ là hàm số chẵn. Ba hàm còn lại là hàm số lẻ.`,
      'Chỉ có duy nhất $y = \\cos x$ là hàm số chẵn trong 4 hàm lượng giác cơ bản.'
    ),
    makeMC(
      p, 3, topic,
      `Chu kì tuần hoàn của hàm số $y = \\sin x$ và $y = \\cos x$ là:`,
      [`$T = 2\\pi$`, `$T = \\pi$`, `$T = \\frac{\\pi}{2}$`, `$T = 4\\pi$`],
      'A',
      `Hai hàm số $y = \\sin x$ và $y = \\cos x$ tuần hoàn với chu kì cơ sở $T = 2\\pi$.`,
      '$\\sin x, \\cos x$ có chu kì $2\\pi$; $\\tan x, \\cot x$ có chu kì $\\pi$.'
    ),
    makeMC(
      p, 4, topic,
      `Tập giá trị của hàm số $y = ${aCoef}\\sin x + ${bShift}$ là:`,
      [
        `$[${bShift - aCoef};\\ ${bShift + aCoef}]$`,
        `$[-${aCoef};\\ ${aCoef}]$`,
        `$[-1;\\ 1]$`,
        `$[0;\\ ${bShift + aCoef}]$`,
      ],
      'A',
      `Vì $-1 \\le \\sin x \\le 1 \\Rightarrow ${bShift - aCoef} \\le ${aCoef}\\sin x + ${bShift} \\le ${bShift + aCoef}$.`,
      'Luôn xuất phát từ đánh giá cơ bản $-1 \\le \\sin u \\le 1$ và $-1 \\le \\cos u \\le 1$.'
    ),
    makeMC(
      p, 5, topic,
      `Chu kì tuần hoàn của hàm số $y = \\cos(${variant === 1 ? 2 : 4}x - \\frac{\\pi}{3})$ là:`,
      [
        `$T = ${variant === 1 ? '\\pi' : '\\frac{\\pi}{2}'}$`,
        `$T = 2\\pi$`,
        `$T = ${variant === 1 ? '4\\pi' : '8\\pi'}$`,
        `$T = \\frac{\\pi}{3}$`,
      ],
      'A',
      `Hàm số $y = \\cos(ax + b)$ có chu kì $T = \\frac{2\\pi}{|a|} = \\frac{2\\pi}{${variant === 1 ? 2 : 4}} = ${variant === 1 ? '\\pi' : '\\frac{\\pi}{2}'}$.`,
      'Áp dụng công thức $T = \\frac{2\\pi}{|a|}$ cho hàm sin và côsin.'
    ),
    makeMC(
      p, 6, topic,
      `Hàm số $y = \\sin x$ đồng biến trên khoảng nào dưới đây?`,
      [
        `$\\left(-\\frac{\\pi}{2};\\ \\frac{\\pi}{2}\\right)$`,
        `$\\left(\\frac{\\pi}{2};\\ \\frac{3\\pi}{2}\\right)$`,
        `$(0;\\ \\pi)$`,
        `$(-\\pi;\\ 0)$`,
      ],
      'A',
      `Theo bảng biến thiên và đồ thị hàm số $y = \\sin x$ (SGK trang 26), hàm số đồng biến trên $\\left(-\\frac{\\pi}{2} + k2\\pi;\\ \\frac{\\pi}{2} + k2\\pi\\right)$.`,
      'Quan sát nhánh đi lên của đồ thị $y = \\sin x$ từ $-\\frac{\\pi}{2}$ đến $\\frac{\\pi}{2}$.'
    ),
    makeMC(
      p, 7, topic,
      `Hàm số $y = \\cos x$ nghịch biến trên khoảng nào dưới đây?`,
      [
        `$(0;\\ \\pi)$`,
        `$(-\\pi;\\ 0)$`,
        `$\\left(-\\frac{\\pi}{2};\\ \\frac{\\pi}{2}\\right)$`,
        `$(0;\\ 2\\pi)$`,
      ],
      'A',
      `Trên khoảng $(0; \\pi)$, giá trị $\\cos x$ giảm từ $1$ xuống $-1$ nên hàm số nghịch biến.`,
      'Đồ thị $y = \\cos x$ đi xuống trên $(0; \\pi)$ và đi lên trên $(-\\pi; 0)$.'
    ),
    makeMC(
      p, 8, topic,
      `Tập xác định của hàm số $y = \\frac{1 + \\cos x}{\\sin x}$ là:`,
      [
        `$D = \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$`,
        `$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$`,
        `$D = \\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$`,
        `$D = \\mathbb{R}$`,
      ],
      'A',
      `Điều kiện xác định là mẫu số $\\sin x \\ne 0 \\iff x \\ne k\\pi\\ (k \\in \\mathbb{Z})$.`,
      'Tập xác định của hàm số này giống với tập xác định của hàm số $y = \\cot x$.'
    ),
    makeMC(
      p, 9, topic,
      `Đồ thị của hàm số $y = \\tan x$ nhận điểm hay đường thẳng nào sau đây làm tâm/trục đối xứng?`,
      [
        `Nhận gốc tọa độ $O(0; 0)$ làm tâm đối xứng`,
        `Nhận trục tung $Oy$ làm trục đối xứng`,
        `Nhận đường thẳng $y = 1$ làm trục đối xứng`,
        `Không có tâm đối xứng`,
      ],
      'A',
      `Vì $y = \\tan x$ là hàm số lẻ nên đồ thị của nó nhận gốc tọa độ $O(0; 0)$ làm tâm đối xứng.`,
      'Đồ thị hàm số lẻ đối xứng qua gốc tọa độ $O$; đồ thị hàm số chẵn đối xứng qua trục tung $Oy$.'
    ),
    makeMC(
      p, 10, topic,
      `Giá trị lớn nhất của hàm số $y = 2\\cos^2 x - 1$ trên $\\mathbb{R}$ bằng:`,
      [`$1$`, `$2$`, `$-1$`, `$3$`],
      'A',
      `Ta có $y = 2\\cos^2 x - 1 = \\cos 2x \\in [-1; 1]$, do đó giá trị lớn nhất của hàm số bằng $1$.`,
      'Có thể dùng $0 \\le \\cos^2 x \\le 1$ hoặc đưa về $\\cos 2x$.'
    ),
    makeMC(
      p, 11, topic,
      `Hàm số nào dưới đây là hàm số chẵn trên tập xác định của nó?`,
      [
        `$y = x \\cdot \\sin x$`,
        `$y = x + \\sin x$`,
        `$y = \\sin x \\cdot \\cos x$`,
        `$y = \\tan 2x$`,
      ],
      'A',
      `Xét $f(x) = x \\sin x$ có $D = \\mathbb{R}$ và $f(-x) = (-x)\\sin(-x) = (-x)(-\\sin x) = x\\sin x = f(x)$, nên là hàm số chẵn.`,
      'Tích của hai hàm số lẻ ($x$ và $\\sin x$) là một hàm số chẵn.'
    ),
    makeMC(
      p, 12, topic,
      `Cho hàm số $y = \\cot x$. Khẳng định nào sau đây là **đúng**?`,
      [
        `Hàm số nghịch biến trên mỗi khoảng $(k\\pi;\\ \\pi + k\\pi)$ với $k \\in \\mathbb{Z}$`,
        `Hàm số đồng biến trên mỗi khoảng $(k\\pi;\\ \\pi + k\\pi)$ với $k \\in \\mathbb{Z}$`,
        `Hàm số có tập giá trị là $[-1; 1]$`,
        `Hàm số tuần hoàn với chu kì $T = 2\\pi$`,
      ],
      'A',
      `Theo SGK trang 30, hàm số $y = \\cot x$ nghịch biến trên mỗi khoảng $(k\\pi; \\pi + k\\pi)\\ (k \\in \\mathbb{Z})$, có tập giá trị là $\\mathbb{R}$ và chu kì $T = \\pi$.`,
      '$\\tan x$ luôn đồng biến trên từng khoảng xác định, còn $\\cot x$ luôn nghịch biến trên từng khoảng xác định.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hàm số $f(x) = 2\\sin x - 1$ xác định trên $\\mathbb{R}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Tập giá trị của hàm số $f(x)$ là đoạn $[-3; 1]$.`, isCorrect: true, exp: `Vì $-1 \\le \\sin x \\le 1 \\Rightarrow -3 \\le 2\\sin x - 1 \\le 1$.` },
        { text: `Hàm số $f(x)$ là hàm số lẻ trên $\\mathbb{R}$.`, isCorrect: false, exp: `$f(-x) = -2\\sin x - 1 \\ne -f(x)$ nên $f(x)$ không lẻ cũng không chẵn.` },
        { text: `Hàm số $f(x)$ tuần hoàn với chu kì $T = 2\\pi$.`, isCorrect: true, exp: `$f(x + 2\\pi) = 2\\sin(x + 2\\pi) - 1 = f(x)$ với chu kì nhỏ nhất $2\\pi$.` },
        { text: `Trên đoạn $\\left[0; \\frac{\\pi}{2}\\right]$, hàm số đạt giá trị lớn nhất bằng $1$ tại $x = \\frac{\\pi}{2}$.`, isCorrect: true, exp: `Trên $[0; \\pi/2]$, $\\sin x$ đồng biến từ $0$ lên $1$ nên $\\max f(x) = 2\\cdot 1 - 1 = 1$ tại $x = \\pi/2$.` },
      ],
      'Khi cộng thêm hằng số khác 0 vào hàm số lẻ thì tính lẻ không còn giữ nguyên.'
    ),
    makeTF(
      p, 2, topic,
      `Xét đồ thị và tính chất của hàm số $y = \\cos x$ trên đoạn $[-\\pi; \\pi]$:`,
      [
        { text: `Đồ thị hàm số đối xứng qua trục tung $Oy$.`, isCorrect: true, exp: `Vì $y = \\cos x$ là hàm số chẵn.` },
        { text: `Hàm số đồng biến trên khoảng $(-\\pi; 0)$ và nghịch biến trên khoảng $(0; \\pi)$.`, isCorrect: true, exp: `Đúng theo đồ thị Hình 1.15 SGK trang 28.` },
        { text: `Trên đoạn $[-\\pi; \\pi]$, đồ thị cắt trục hoành tại đúng $2$ điểm là $x = -\\frac{\\pi}{2}$ và $x = \\frac{\\pi}{2}$.`, isCorrect: true, exp: `$\\cos x = 0$ trên $[-\\pi; \\pi] \\iff x = \\pm\\frac{\\pi}{2}$.` },
        { text: `Trên khoảng $\\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)$, hàm số luôn nhận giá trị âm.`, isCorrect: false, exp: `Trên $\\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)$, $\\cos x > 0$ (đồ thị nằm phía trên trục hoành).` },
      ],
      'Bám sát Ví dụ 5 SGK Toán 11 Tập 1 trang 28.'
    ),
    makeTF(
      p, 3, topic,
      `Huyết áp của một người thay đổi theo thời gian $t$ (giây) được mô hình hóa bởi hàm số $p(t) = ${variant === 1 ? '100 + 20\\cos(2\\pi t)' : '95 + 25\\cos(2\\pi t)'}$ (mmHg):`,
      [
        { text: `Chu kì tuần hoàn của hàm số huyết áp $p(t)$ là $T = 1$ giây.`, isCorrect: true, exp: `$T = \\frac{2\\pi}{2\\pi} = 1$ giây.` },
        { text: `Huyết áp tâm thu (giá trị lớn nhất) của người này là $${variant === 1 ? 120 : 120}\\text{ mmHg}$.`, isCorrect: true, exp: `$p_{\\max} = ${variant === 1 ? '100 + 20' : '95 + 25'} = 120\\text{ mmHg}$ khi $\\cos(2\\pi t) = 1$.` },
        { text: `Huyết áp tâm trương (giá trị nhỏ nhất) của người này là $${variant === 1 ? 80 : 70}\\text{ mmHg}$.`, isCorrect: true, exp: `$p_{\\min} = ${variant === 1 ? '100 - 20' : '95 - 25'} = ${variant === 1 ? 80 : 70}\\text{ mmHg}$ khi $\\cos(2\\pi t) = -1$.` },
        { text: `Trong $1$ phút ($60$ giây), tim của người đó đập $120$ nhịp.`, isCorrect: false, exp: `Mỗi chu kì $T = 1$ giây ứng với $1$ nhịp tim, nên trong $60$ giây tim đập $60$ nhịp.` },
      ],
      'Bài toán thực tiễn mô hình hóa nhịp tim và huyết áp bằng hàm số lượng giác (SGK trang 30).'
    ),
    makeTF(
      p, 4, topic,
      `Cho hàm số $y = \\tan\\left(x - \\frac{\\pi}{4}\\right)$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Hàm số xác định khi $x \\ne \\frac{3\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$x - \\frac{\\pi}{4} \\ne \\frac{\\pi}{2} + k\\pi \\iff x \\ne \\frac{3\\pi}{4} + k\\pi$.` },
        { text: `Hàm số tuần hoàn với chu kì $T = \\pi$.`, isCorrect: true, exp: `Hệ số của $x$ là $a = 1$ nên $T = \\frac{\\pi}{1} = \\pi$.` },
        { text: `Đồ thị hàm số đi qua điểm $M\\left(\\frac{\\pi}{4}; 0\\right)$.`, isCorrect: true, exp: `Thay $x = \\frac{\\pi}{4}$ ta được $y = \\tan 0 = 0$.` },
        { text: `Tập giá trị của hàm số là đoạn $[-1; 1]$.`, isCorrect: false, exp: `Tập giá trị của hàm tang là toàn bộ $\\mathbb{R}$.` },
      ],
      'Điều kiện xác định của $\\tan u(x)$ là $u(x) \\ne \\frac{\\pi}{2} + k\\pi$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tìm giá trị lớn nhất của hàm số $y = ${aCoef}\\cos x + ${bShift}$.`,
      [String(aCoef + bShift)],
      `Vì $\\cos x \\le 1$ nên $y_{\\max} = ${aCoef} + ${bShift} = ${aCoef + bShift}$.`,
      'Thay $\\cos x = 1$ khi hệ số của $\\cos x$ dương.'
    ),
    makeSA(
      p, 2, topic,
      `Gọi $M, m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 4\\sin x - 3$. Tính hiệu $M - m$.`,
      ['8'],
      `Ta có $M = 4(1) - 3 = 1$ và $m = 4(-1) - 3 = -7$. Suy ra $M - m = 1 - (-7) = 8$.`,
      'Biên độ dao động $M - m = 2|A| = 2 \\cdot 4 = 8$.'
    ),
    makeSA(
      p, 3, topic,
      `Chu kì tuần hoàn của hàm số $y = \\sin(\\pi x)$ bằng bao nhiêu?`,
      ['2'],
      `Ta có $T = \\frac{2\\pi}{\\pi} = 2$.`,
      'Áp dụng $T = \\frac{2\\pi}{|a|}$ với $a = \\pi$.'
    ),
    makeSA(
      p, 4, topic,
      `Tìm giá trị lớn nhất của hàm số $y = \\sin x + \\cos x + ${variant === 1 ? '3' : '5'}$ (nếu lấy phần nguyên, hoặc xét hàm $y = (\\sin x + \\cos x)^2 + ${variant === 1 ? 3 : 5}$: hãy tìm GTLN của $y = (\\sin x + \\cos x)^2 + ${variant === 1 ? 3 : 5}$).`,
      [variant === 1 ? '5' : '7'],
      `Ta có $(\\sin x + \\cos x)^2 = 1 + \\sin 2x \\le 2$. Suy ra $y_{\\max} = 2 + ${variant === 1 ? 3 : 5} = ${variant === 1 ? 5 : 7}$.`,
      'Biến đổi $(\\sin x + \\cos x)^2 = 1 + \\sin 2x \\in [0; 2]$.'
    ),
    makeSA(
      p, 5, topic,
      `Trên đoạn $[0; 2\\pi]$, đồ thị hàm số $y = \\sin x$ cắt trục hoành tại bao nhiêu điểm?`,
      ['3'],
      `Phương trình $\\sin x = 0$ trên $[0; 2\\pi]$ có $3$ nghiệm là $x = 0,\\ x = \\pi,\\ x = 2\\pi$.`,
      'Đếm cả hai đầu mút $0$ và $2\\pi$.'
    ),
    makeSA(
      p, 6, topic,
      `Tìm giá trị nhỏ nhất của hàm số $y = \\cos^2 x + 2\\cos x + ${variant === 1 ? 4 : 6}$.`,
      [variant === 1 ? '3' : '5'],
      `Viết $y = (\\cos x + 1)^2 + ${variant === 1 ? 3 : 5} \\ge ${variant === 1 ? 3 : 5}$ (đạt được khi $\\cos x = -1$).`,
      'Đặt $t = \\cos x \\in [-1; 1]$ rồi đưa về bình phương đúng.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Tìm tập giá trị của hàm số $y = 3\\sin\\left(2x - \\frac{\\pi}{6}\\right) - 2$. Hãy sắp xếp các bước giải.`,
      `Tập giá trị của hàm số là $T = [-5; 1]$.`,
      [
        { role: 'Đánh giá miền giá trị của hàm sin', content: `Với mọi $x \\in \\mathbb{R}$, ta luôn có $-1 \\le \\sin\\left(2x - \\frac{\\pi}{6}\\right) \\le 1$.` },
        { role: 'Nhân với hệ số dương và cộng hằng số', content: `Suy ra $-3 \\le 3\\sin\\left(2x - \\frac{\\pi}{6}\\right) \\le 3 \\iff -5 \\le 3\\sin\\left(2x - \\frac{\\pi}{6}\\right) - 2 \\le 1$.` },
        { role: 'Kết luận tập giá trị', content: `Vậy tập giá trị của hàm số là $T = [-5; 1]$, trong đó $y_{\\min} = -5$ và $y_{\\max} = 1$.` },
      ],
      'Dùng bất đẳng thức kép từ $-1 \\le \\sin u \\le 1$.',
      'Bài toán chuẩn Luyện tập 5 SGK Toán 11 Tập 1 trang 28.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Xét tính chẵn, lẻ của hàm số $f(x) = \\frac{\\sin x}{\\cos^2 x + 1}$. Hãy sắp xếp các bước giải.`,
      `Kết luận hàm số $f(x)$ là hàm số lẻ.`,
      [
        { role: 'Tìm tập xác định và kiểm tra tính đối xứng', content: `Tập xác định $D = \\mathbb{R}$ (vì $\\cos^2 x + 1 \\ge 1 > 0,\\ \\forall x \\in \\mathbb{R}$). Với mọi $x \\in D$, ta có $-x \\in D$.` },
        { role: 'Tính $f(-x)$', content: `Ta có $f(-x) = \\frac{\\sin(-x)}{\\cos^2(-x) + 1} = \\frac{-\\sin x}{\\cos^2 x + 1} = -f(x)$ với mọi $x \\in D$.` },
        { role: 'Kết luận', content: `Vậy $f(x)$ là hàm số lẻ trên $\\mathbb{R}$.` },
      ],
      'Quy trình 2 bước xét tính chẵn lẻ: Kiểm tra tập đối xứng $D$ rồi so sánh $f(-x)$ với $f(x)$.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 24.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b3_d1' : 'g11_b3_d2',
    `Đề ôn Bài 3 - Đề số ${variant}`,
    'Bài 3. Hàm số lượng giác (SGK Toán 11 Tập 1 trang 22)',
    'Đề ôn tập tập xác định, tính chẵn lẻ, chu kì tuần hoàn, tập giá trị và đồ thị 4 hàm số lượng giác.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai4Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b4-d1' : 'g11-b4-d2';
  const topic = 'Bài 4. Phương trình lượng giác cơ bản';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Phương trình $\\sin x = m$ có nghiệm khi và chỉ khi:`,
      [`$-1 \\le m \\le 1$`, `$m \\in \\mathbb{R}$`, `$-1 < m < 1$`, `$m \\ge -1$`],
      'A',
      `Vì $-1 \\le \\sin x \\le 1,\\ \\forall x \\in \\mathbb{R}$ nên phương trình $\\sin x = m$ có nghiệm khi và chỉ khi $|m| \\le 1 \\iff -1 \\le m \\le 1$.`,
      'Điều kiện có nghiệm của $\\sin x = m$ và $\\cos x = m$ đều là $|m| \\le 1$.'
    ),
    makeMC(
      p, 2, topic,
      `Họ nghiệm của phương trình $\\sin x = \\frac{1}{2}$ là:`,
      [
        `$x = \\frac{\\pi}{6} + k2\\pi$ hoặc $x = \\frac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\pm\\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{3} + k2\\pi$ hoặc $x = \\frac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Ta có $\\sin x = \\frac{1}{2} = \\sin\\frac{\\pi}{6} \\iff x = \\frac{\\pi}{6} + k2\\pi$ hoặc $x = \\pi - \\frac{\\pi}{6} + k2\\pi = \\frac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.`,
      'Nghiệm của $\\sin x = \\sin\\alpha$ gồm $\\alpha + k2\\pi$ và $\\pi - \\alpha + k2\\pi$.'
    ),
    makeMC(
      p, 3, topic,
      `Họ nghiệm của phương trình $\\cos x = \\frac{\\sqrt{${variant === 1 ? 3 : 2}}}{2}$ là:`,
      [
        `$x = \\pm\\frac{\\pi}{${variant === 1 ? 6 : 4}} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{${variant === 1 ? 6 : 4}} + k2\\pi$ hoặc $x = \\frac{${variant === 1 ? 5 : 3}\\pi}{${variant === 1 ? 6 : 4}} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\pm\\frac{\\pi}{${variant === 1 ? 6 : 4}} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{${variant === 1 ? 3 : 4}} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Vì $\\cos\\frac{\\pi}{${variant === 1 ? 6 : 4}} = \\frac{\\sqrt{${variant === 1 ? 3 : 2}}}{2}$ nên $\\cos x = \\cos\\frac{\\pi}{${variant === 1 ? 6 : 4}} \\iff x = \\pm\\frac{\\pi}{${variant === 1 ? 6 : 4}} + k2\\pi\\ (k \\in \\mathbb{Z})$.`,
      'Nghiệm của $\\cos x = \\cos\\alpha$ là hai họ đối nhau $\\pm\\alpha + k2\\pi$.'
    ),
    makeMC(
      p, 4, topic,
      `Phương trình $\\tan x = ${variant === 1 ? '\\sqrt{3}' : '1'}$ có nghiệm là:`,
      [
        `$x = \\frac{\\pi}{${variant === 1 ? 3 : 4}} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{${variant === 1 ? 3 : 4}} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\pm\\frac{\\pi}{${variant === 1 ? 3 : 4}} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Ta có $\\tan x = \\tan\\frac{\\pi}{${variant === 1 ? 3 : 4}} \\iff x = \\frac{\\pi}{${variant === 1 ? 3 : 4}} + k\\pi\\ (k \\in \\mathbb{Z})$.`,
      'Phương trình $\\tan x = m$ và $\\cot x = m$ chỉ có 1 họ nghiệm với đuôi $+ k\\pi$.'
    ),
    makeMC(
      p, 5, topic,
      `Phương trình $\\cos x = 0$ có họ nghiệm là:`,
      [
        `$x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = k2\\pi\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Trường hợp đặc biệt SGK trang 36: $\\cos x = 0 \\iff x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.`,
      '$\\sin x = 0 \\iff x = k\\pi$; $\\cos x = 0 \\iff x = \\frac{\\pi}{2} + k\\pi$.'
    ),
    makeMC(
      p, 6, topic,
      `Phương trình $\\sin x = 1$ có họ nghiệm là:`,
      [
        `$x = \\frac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = -\\frac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = k2\\pi\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Trường hợp đặc biệt SGK trang 34: $\\sin x = 1 \\iff x = \\frac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$.`,
      'Khi $\\sin x = \\pm 1$ hoặc $\\cos x = \\pm 1$, đuôi nghiệm luôn là $+ k2\\pi$.'
    ),
    makeMC(
      p, 7, topic,
      `Phương trình nào dưới đây **vô nghiệm**?`,
      [
        `$\\cos x = \\frac{${variant === 1 ? 5 : 4}}{3}$`,
        `$\\tan x = 2025$`,
        `$\\cot x = -100$`,
        `$\\sin x = -\\frac{\\sqrt{3}}{2}$`,
      ],
      'A',
      `Vì $\\frac{${variant === 1 ? 5 : 4}}{3} > 1$ nên phương trình $\\cos x = \\frac{${variant === 1 ? 5 : 4}}{3}$ vô nghiệm.`,
      'Phương trình $\\tan x = m$ và $\\cot x = m$ luôn có nghiệm với mọi $m \\in \\mathbb{R}$.'
    ),
    makeMC(
      p, 8, topic,
      `Nghiệm của phương trình $\\cot x = -\\sqrt{3}$ là:`,
      [
        `$x = -\\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = -\\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$`,
        `$x = -\\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Ta có $\\cot x = -\\sqrt{3} = \\cot\\left(-\\frac{\\pi}{6}\\right) \\iff x = -\\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$ (hoặc $\\frac{5\\pi}{6} + k\\pi$).`,
      'Hai họ $-\\frac{\\pi}{6} + k\\pi$ và $\\frac{5\\pi}{6} + k\\pi$ là hoàn toàn trùng nhau.'
    ),
    makeMC(
      p, 9, topic,
      `Theo đơn vị độ, nghiệm của phương trình $\\cos(x - 30^\\circ) = \\cos 60^\\circ$ là:`,
      [
        `$x = 90^\\circ + k360^\\circ$ hoặc $x = -30^\\circ + k360^\\circ\\ (k \\in \\mathbb{Z})$`,
        `$x = 90^\\circ + k180^\\circ$ hoặc $x = -30^\\circ + k180^\\circ\\ (k \\in \\mathbb{Z})$`,
        `$x = 30^\\circ + k360^\\circ\\ (k \\in \\mathbb{Z})$`,
        `$x = \\pm 60^\\circ + k360^\\circ\\ (k \\in \\mathbb{Z})$`,
      ],
      'A',
      `Ta có $x - 30^\\circ = \\pm 60^\\circ + k360^\\circ \\iff x = 90^\\circ + k360^\\circ$ hoặc $x = -30^\\circ + k360^\\circ\\ (k \\in \\mathbb{Z})$.`,
      'Khi đề bài cho góc ở đơn vị độ thì công thức nghiệm phải viết hoàn toàn theo đơn vị độ.'
    ),
    makeMC(
      p, 10, topic,
      `Số nghiệm của phương trình $\\sin x = \\frac{1}{2}$ trên đoạn $[0; \\pi]$ là:`,
      [`$2$`, `$1$`, `$3$`, `$0$`],
      'A',
      `Trên đoạn $[0; \\pi]$, phương trình $\\sin x = \\frac{1}{2}$ có $2$ nghiệm là $x = \\frac{\\pi}{6}$ và $x = \\frac{5\\pi}{6}$.`,
      'Vẽ đường tròn lượng giác để đếm nhanh số nghiệm trên một đoạn cho trước.'
    ),
    makeMC(
      p, 11, topic,
      `Phương trình $\\sin 2x = \\cos x$ tương đương với phương trình nào sau đây?`,
      [
        `$\\sin 2x = \\sin\\left(\\frac{\\pi}{2} - x\\right)$`,
        `$\\sin 2x = \\sin x$`,
        `$\\cos 2x = \\cos x$`,
        `$\\sin 2x = \\sin(\\pi - x)$`,
      ],
      'A',
      `Dùng công thức phụ chéo $\\cos x = \\sin\\left(\\frac{\\pi}{2} - x\\right)$ để đưa về phương trình cơ bản $\\sin u = \\sin v$.`,
      'Cũng có thể đổi $\\sin 2x = \\cos\\left(\\frac{\\pi}{2} - 2x\\right)$ để đưa về $\\cos u = \\cos v$.'
    ),
    makeMC(
      p, 12, topic,
      `Tất cả các giá trị thực của tham số $m$ để phương trình $\\cos 2x = 2m - 3$ có nghiệm là:`,
      [`$1 \\le m \\le 2$`, `$-1 \\le m \\le 1$`, `$1 < m < 2$`, `$0 \\le m \\le 2$`],
      'A',
      `Phương trình có nghiệm $\\iff -1 \\le 2m - 3 \\le 1 \\iff 2 \\le 2m \\le 4 \\iff 1 \\le m \\le 2$.`,
      'Giải bất phương trình kép $-1 \\le f(m) \\le 1$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho phương trình lượng giác $2\\sin\\left(x - \\frac{\\pi}{6}\\right) - 1 = 0\\ (1)$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Phương trình $(1)$ tương đương với $\\sin\\left(x - \\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{6}$.`, isCorrect: true, exp: `$\\sin\\left(x - \\frac{\\pi}{6}\\right) = \\frac{1}{2} = \\sin\\frac{\\pi}{6}$.` },
        { text: `Một họ nghiệm của phương trình $(1)$ là $x = \\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$x - \\frac{\\pi}{6} = \\frac{\\pi}{6} + k2\\pi \\iff x = \\frac{\\pi}{3} + k2\\pi$.` },
        { text: `Họ nghiệm thứ hai của phương trình $(1)$ là $x = \\pi + k2\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$x - \\frac{\\pi}{6} = \\pi - \\frac{\\pi}{6} + k2\\pi \\iff x = \\pi + k2\\pi$.` },
        { text: `Trên đoạn $[0; 2\\pi]$, phương trình $(1)$ có đúng $3$ nghiệm phân biệt.`, isCorrect: false, exp: `Trên $[0; 2\\pi]$, phương trình chỉ có $2$ nghiệm là $x = \\frac{\\pi}{3}$ và $x = \\pi$.` },
      ],
      'Sau khi tìm hai họ nghiệm tổng quát, cho $x \\in [0; 2\\pi]$ để tìm các giá trị nguyên $k$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho phương trình $\\tan\\left(2x + \\frac{\\pi}{4}\\right) = -1\\ (2)$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Điều kiện xác định của phương trình $(2)$ là $2x + \\frac{\\pi}{4} \\ne \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$\\tan u$ xác định khi $u \\ne \\frac{\\pi}{2} + k\\pi$.` },
        { text: `Phương trình $(2)$ tương đương với $2x + \\frac{\\pi}{4} = -\\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `Vì $\\tan\\left(-\\frac{\\pi}{4}\\right) = -1$.` },
        { text: `Họ nghiệm của phương trình $(2)$ là $x = -\\frac{\\pi}{4} + k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$2x = -\\frac{\\pi}{2} + k\\pi \\iff x = -\\frac{\\pi}{4} + k\\frac{\\pi}{2}$.` },
        { text: `Nghiệm dương nhỏ nhất của phương trình $(2)$ là $x = \\frac{\\pi}{4}$.`, isCorrect: true, exp: `Ứng với $k = 1$, ta có $x = -\\frac{\\pi}{4} + \\frac{\\pi}{2} = \\frac{\\pi}{4} > 0$ nhỏ nhất.` },
      ],
      'Khi chia cả hai vế của họ nghiệm cho $2$, nhớ chia cả phần chu kì $k\\pi$ cho $2$ thành $k\\frac{\\pi}{2}$.'
    ),
    makeTF(
      p, 3, topic,
      `Chiều cao $h$ (mét) của một cabin trên vòng quay Mặt Trời sau $t$ phút kể từ lúc bắt đầu quay được cho bởi $h(t) = 30 - 25\\cos\\left(\\frac{\\pi}{15}t\\right)$:`,
      [
        { text: `Tại thời điểm bắt đầu ($t = 0$), cabin ở độ cao $5\\text{ m}$ so với mặt đất.`, isCorrect: true, exp: `$h(0) = 30 - 25\\cos 0 = 5\\text{ m}$.` },
        { text: `Độ cao lớn nhất mà cabin đạt được là $55\\text{ m}$.`, isCorrect: true, exp: `$h_{\\max} = 30 - 25(-1) = 55\\text{ m}$.` },
        { text: `Cabin đạt độ cao $30\\text{ m}$ lần đầu tiên tại thời điểm $t = 7,5$ phút.`, isCorrect: true, exp: `$h(t) = 30 \\iff \\cos\\left(\\frac{\\pi}{15}t\\right) = 0 \\iff \\frac{\\pi}{15}t = \\frac{\\pi}{2} + k\\pi \\Rightarrow t_{\\min} = 7,5$ phút.` },
        { text: `Cabin hoàn thành $1$ vòng quay đầy đủ sau $15$ phút.`, isCorrect: false, exp: `Chu kì $T = \\frac{2\\pi}{\\pi/15} = 30$ phút ($15$ phút mới lên tới đỉnh cao nhất).` },
      ],
      'Bài toán thực tiễn vòng quay Mặt Trời (Bài tập SGK Toán 11 Tập 1 trang 39).'
    ),
    makeTF(
      p, 4, topic,
      `Cho phương trình $\\cos 3x = \\cos x$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Phương trình tương đương với $3x = x + k2\\pi$ hoặc $3x = -x + k2\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `Áp dụng công thức $\\cos u = \\cos v \\iff u = \\pm v + k2\\pi$.` },
        { text: `Họ nghiệm thứ nhất $3x = x + k2\\pi$ cho $x = k\\pi\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$2x = k2\\pi \\iff x = k\\pi$.` },
        { text: `Họ nghiệm thứ hai $3x = -x + k2\\pi$ cho $x = k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `$4x = k2\\pi \\iff x = k\\frac{\\pi}{2}$.` },
        { text: `Gộp cả hai họ nghiệm lại ta được nghiệm của phương trình là $x = k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.`, isCorrect: true, exp: `Vì họ $x = k\\pi$ là tập con của họ $x = k\\frac{\\pi}{2}$ (ứng với $k$ chẵn).` },
      ],
      'Khi một họ nghiệm là bội chẵn của họ kia, ta gộp chung thành họ có bước nhảy nhỏ hơn.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tìm số nghiệm của phương trình $\\sin x = 0$ trên đoạn $[0; 2\\pi]$.`,
      ['3'],
      `Trên đoạn $[0; 2\\pi]$, $\\sin x = 0 \\iff x \\in \\{0; \\pi; 2\\pi\\}$ nên có $3$ nghiệm.`,
      'Chú ý lấy cả hai đầu mút của đoạn $[0; 2\\pi]$.'
    ),
    makeSA(
      p, 2, topic,
      `Tìm số nghiệm của phương trình $\\cos x = \\frac{1}{2}$ trên đoạn $[0; 2\\pi]$.`,
      ['2'],
      `Trên $[0; 2\\pi]$, $\\cos x = \\frac{1}{2}$ có $2$ nghiệm là $x = \\frac{\\pi}{3}$ và $x = \\frac{5\\pi}{3}$.`,
      'Trong một vòng tròn lượng giác $[0; 2\\pi]$, phương trình $\\cos x = m\\ (-1 < m < 1)$ có 2 nghiệm.'
    ),
    makeSA(
      p, 3, topic,
      `Tìm nghiệm dương nhỏ nhất (theo đơn vị độ) của phương trình $\\sin x = \\frac{\\sqrt{3}}{2}$.`,
      ['60'],
      `Ta có $\\sin x = \\sin 60^\\circ \\iff x = 60^\\circ + k360^\\circ$ hoặc $x = 120^\\circ + k360^\\circ$. Nghiệm dương nhỏ nhất là $60^\\circ$.`,
      'Chỉ ghi số đo độ là 60.'
    ),
    makeSA(
      p, 4, topic,
      `Có bao nhiêu giá trị nguyên của tham số $m$ để phương trình $\\sin x = m - ${variant === 1 ? 2 : 3}$ có nghiệm?`,
      ['3'],
      `Điều kiện $-1 \\le m - ${variant === 1 ? 2 : 3} \\le 1 \\iff ${variant === 1 ? 1 : 2} \\le m \\le ${variant === 1 ? 3 : 4}$, có $3$ giá trị nguyên của $m$.`,
      'Đếm số nguyên trong đoạn $[a; b]$ là $b - a + 1$.'
    ),
    makeSA(
      p, 5, topic,
      `Tìm nghiệm dương nhỏ nhất (theo đơn vị độ) của phương trình $\\tan(x + 15^\\circ) = 1$.`,
      ['30'],
      `Ta có $x + 15^\\circ = 45^\\circ + k180^\\circ \\iff x = 30^\\circ + k180^\\circ$. Nghiệm dương nhỏ nhất là $30^\\circ$.`,
      'Giải theo đơn vị độ và chọn $k = 0$.'
    ),
    makeSA(
      p, 6, topic,
      `Trên đoạn $[0; \\pi]$, phương trình $\\sin 2x = 1$ có bao nhiêu nghiệm?`,
      ['1'],
      `Ta có $2x = \\frac{\\pi}{2} + k2\\pi \\iff x = \\frac{\\pi}{4} + k\\pi$. Trên $[0; \\pi]$ chỉ có $1$ nghiệm duy nhất $x = \\frac{\\pi}{4}$.`,
      'Cho $0 \\le \\frac{\\pi}{4} + k\\pi \\le \\pi \\Rightarrow k = 0$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Giải phương trình $2\\cos\\left(x + \\frac{\\pi}{3}\\right) + \\sqrt{3} = 0$. Hãy sắp xếp các bước giải.`,
      `Tìm được hai họ nghiệm của phương trình.`,
      [
        { role: 'Đưa về phương trình côsin cơ bản', content: `Ta có $2\\cos\\left(x + \\frac{\\pi}{3}\\right) + \\sqrt{3} = 0 \\iff \\cos\\left(x + \\frac{\\pi}{3}\\right) = -\\frac{\\sqrt{3}}{2} = \\cos\\frac{5\\pi}{6}$.` },
        { role: 'Áp dụng công thức nghiệm', content: `Khi đó $x + \\frac{\\pi}{3} = \\frac{5\\pi}{6} + k2\\pi$ hoặc $x + \\frac{\\pi}{3} = -\\frac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.` },
        { role: 'Rút gọn kết luận', content: `Vậy phương trình có nghiệm là $x = \\frac{\\pi}{2} + k2\\pi$ hoặc $x = -\\frac{7\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.` },
      ],
      'Nhớ $\\cos\\frac{5\\pi}{6} = -\\frac{\\sqrt{3}}{2}$.',
      'Bài toán chuẩn Ví dụ 4 SGK Toán 11 Tập 1 trang 36.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Giải phương trình $\\sin 3x + \\sin x = 0$. Hãy sắp xếp các bước giải.`,
      `Tìm được họ nghiệm của phương trình.`,
      [
        { role: 'Đưa về dạng $\\sin u = \\sin v$', content: `Viết lại phương trình: $\\sin 3x = -\\sin x \\iff \\sin 3x = \\sin(-x)$.` },
        { role: 'Áp dụng công thức hai góc có sin bằng nhau', content: `Ta có $3x = -x + k2\\pi$ hoặc $3x = \\pi - (-x) + k2\\pi\\ (k \\in \\mathbb{Z})$.` },
        { role: 'Rút gọn từng họ nghiệm', content: `Suy ra $4x = k2\\pi \\iff x = k\\frac{\\pi}{2}$ hoặc $2x = \\pi + k2\\pi \\iff x = \\frac{\\pi}{2} + k\\pi$. Gộp lại được $x = k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.` },
      ],
      'Sử dụng tính lẻ $-\\sin x = \\sin(-x)$ để đưa ngay về $\\sin u = \\sin v$.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 34.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b4_d1' : 'g11_b4_d2',
    `Đề ôn Bài 4 - Đề số ${variant}`,
    'Bài 4. Phương trình lượng giác cơ bản (SGK Toán 11 Tập 1 trang 31)',
    'Đề ôn tập phương trình sin, cos, tan, cot cơ bản và bài toán thực tiễn dao động tuần hoàn.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Chuong1ReviewExam(variant: 1 | 2): ExamSet {
  const base1 = buildG11Bai1Exam(variant);
  const base2 = buildG11Bai2Exam(variant);
  const base3 = buildG11Bai3Exam(variant);
  const base4 = buildG11Bai4Exam(variant);
  const p = variant === 1 ? 'g11-c1-d1' : 'g11-c1-d2';

  const part1 = [
    ...base1.part1.slice(0, 3),
    ...base2.part1.slice(0, 3),
    ...base3.part1.slice(0, 3),
    ...base4.part1.slice(0, 3),
  ].map((q, idx) => ({ ...q, id: `${p}-p1-q${idx + 1}`, number: idx + 1 }));

  const part2 = [
    base1.part2[0],
    base2.part2[0],
    base3.part2[2],
    base4.part2[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p2-q${idx + 1}`, number: idx + 1 }));

  const part3 = [
    base1.part3[1],
    base1.part3[4],
    base2.part3[0],
    base3.part3[1],
    base4.part3[0],
    base4.part3[3],
  ].map((q, idx) => ({ ...q, id: `${p}-p3-q${idx + 1}`, number: idx + 1 }));

  const part4 = [
    base2.part4[0],
    base4.part4[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p4-q${idx + 1}`, number: idx + 1 }));

  return makeLessonExam(
    variant === 1 ? 'g11_c1_d1' : 'g11_c1_d2',
    `Đề ôn tập Chương I - Đề số ${variant}`,
    'Bài tập cuối chương I. Hàm số lượng giác và phương trình lượng giác (SGK trang 40)',
    'Đề tổng hợp toàn bộ kiến thức Chương I Toán 11 Tập 1 chuẩn cấu trúc 2025.',
    part1, part2, part3, part4, 11
  );
}

// ============================================================================
// CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN (Bài 5 -> Bài 7 + Ôn tập)
// ============================================================================

function buildG11Bai5Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b5-d1' : 'g11-b5-d2';
  const topic = 'Bài 5. Dãy số';
  const k = variant === 1 ? 3 : 5;

  const part1 = [
    makeMC(
      p, 1, topic,
      `Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = 2n + ${k}$. Số hạng thứ $5$ của dãy số là:`,
      [`$${10 + k}$`, `$${8 + k}$`, `$${12 + k}$`, `$5$`],
      'A',
      `Thay $n = 5$ vào công thức $u_n = 2n + ${k}$ ta được $u_5 = 2 \\cdot 5 + ${k} = ${10 + k}$.`,
      'Để tìm số hạng thứ $k$, thay $n = k$ vào công thức số hạng tổng quát $u_n$.'
    ),
    makeMC(
      p, 2, topic,
      `Cho dãy số $(u_n)$ xác định bởi hệ thức truy hồi $u_1 = ${variant === 1 ? 2 : 1}$ và $u_{n+1} = 2u_n + 1\\ (n \\ge 1)$. Số hạng $u_3$ bằng:`,
      [
        `$${variant === 1 ? 11 : 7}$`,
        `$${variant === 1 ? 5 : 3}$`,
        `$${variant === 1 ? 23 : 15}$`,
        `$${variant === 1 ? 7 : 5}$`,
      ],
      'A',
      `Ta tính lần lượt: $u_2 = 2u_1 + 1 = ${variant === 1 ? 5 : 3}$, suy ra $u_3 = 2u_2 + 1 = ${variant === 1 ? 11 : 7}$.`,
      'Với dãy truy hồi, tính tuần tự $u_2$ từ $u_1$ rồi tính $u_3$ từ $u_2$.'
    ),
    makeMC(
      p, 3, topic,
      `Dãy số $(u_n)$ được gọi là **dãy số tăng** nếu với mọi $n \\in \\mathbb{N}^*$ ta có:`,
      [`$u_{n+1} > u_n$`, `$u_{n+1} < u_n$`, `$u_{n+1} \\ge u_n$`, `$u_n > 0$`],
      'A',
      `Theo định nghĩa SGK trang 45: Dãy số $(u_n)$ là dãy số tăng nếu $u_{n+1} > u_n$ với mọi $n \\in \\mathbb{N}^*$.`,
      'Xét dấu của hiệu $u_{n+1} - u_n > 0 \\iff$ dãy số tăng.'
    ),
    makeMC(
      p, 4, topic,
      `Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát dưới đây, dãy số nào là **dãy số tăng**?`,
      [
        `$u_n = ${k}n - 1$`,
        `$u_n = \\frac{1}{n}$`,
        `$u_n = -2n + 5$`,
        `$u_n = (-1)^n$`,
      ],
      'A',
      `Xét $u_n = ${k}n - 1$, ta có $u_{n+1} - u_n = ${k}(n+1) - 1 - (${k}n - 1) = ${k} > 0,\\ \\forall n \\in \\mathbb{N}^*$ nên dãy số tăng.`,
      'Dãy tuyến tính $u_n = an + b$ tăng khi $a > 0$ và giảm khi $a < 0$.'
    ),
    makeMC(
      p, 5, topic,
      `Trong các dãy số sau, dãy số nào là **dãy số giảm**?`,
      [
        `$u_n = \\frac{1}{n + 1}$`,
        `$u_n = n^2 + 1$`,
        `$u_n = 2^n$`,
        `$u_n = \\frac{n}{n + 1}$`,
      ],
      'A',
      `Với $u_n = \\frac{1}{n+1}$, khi $n$ tăng thì mẫu số $n+1$ dương và tăng nên phân số $\\frac{1}{n+1}$ giảm.`,
      '$u_{n+1} - u_n = \\frac{1}{n+2} - \\frac{1}{n+1} = \\frac{-1}{(n+1)(n+2)} < 0$.'
    ),
    makeMC(
      p, 6, topic,
      `Cho dãy số $(u_n)$ với $u_n = \\frac{n}{n + 1}$. Khẳng định nào sau đây là đúng?`,
      [
        `Dãy số $(u_n)$ bị chặn`,
        `Dãy số $(u_n)$ không bị chặn trên`,
        `Dãy số $(u_n)$ là dãy số giảm`,
        `Dãy số $(u_n)$ không bị chặn dưới`,
      ],
      'A',
      `Vì $0 < \\frac{n}{n+1} = 1 - \\frac{1}{n+1} < 1,\\ \\forall n \\in \\mathbb{N}^*$ nên dãy số $(u_n)$ vừa bị chặn dưới vừa bị chặn trên, tức là dãy số bị chặn.`,
      'Tách phần nguyên để thấy ngay cận trên và cận dưới của phân thức.'
    ),
    makeMC(
      p, 7, topic,
      `Cho dãy số $(u_n)$ có $u_n = (-1)^n \\cdot n$. Năm số hạng đầu của dãy số là:`,
      [
        `$-1; 2; -3; 4; -5$`,
        `$1; -2; 3; -4; 5$`,
        `$1; 2; 3; 4; 5$`,
        `$-1; -2; -3; -4; -5$`,
      ],
      'A',
      `Thay $n = 1, 2, 3, 4, 5$: $u_1 = -1,\\ u_2 = 2,\\ u_3 = -3,\\ u_4 = 4,\\ u_5 = -5$.`,
      'Chú ý dấu của $(-1)^n$: âm khi $n$ lẻ và dương khi $n$ chẵn.'
    ),
    makeMC(
      p, 8, topic,
      `Dãy số $(u_n)$ nào dưới đây bị chặn trên bởi số $M = 1$?`,
      [
        `$u_n = \\sin n$`,
        `$u_n = n + 1$`,
        `$u_n = 2^n$`,
        `$u_n = n^2 - 1$`,
      ],
      'A',
      `Với mọi $n \\in \\mathbb{N}^*$, ta luôn có $-1 \\le \\sin n \\le 1$ nên dãy số $u_n = \\sin n$ bị chặn trên bởi $1$ và bị chặn dưới bởi $-1$.`,
      'Các dãy $u_n = \\sin(an),\\ u_n = \\cos(an)$ luôn bị chặn trong $[-1; 1]$.'
    ),
    makeMC(
      p, 9, topic,
      `Cho dãy số $(u_n)$ với $u_n = n^2 - 4n + 7$. Dãy số $(u_n)$ bị chặn dưới bởi số nào sau đây?`,
      [`$3$`, `$4$`, `$7$`, `$5$`],
      'A',
      `Ta có $u_n = (n - 2)^2 + 3 \\ge 3,\\ \\forall n \\in \\mathbb{N}^*$ (dấu bằng đạt tại $n = 2$).`,
      'Đưa tam thức bậc hai theo $n$ về dạng bình phương $(n - x_0)^2 + m \\ge m$.'
    ),
    makeMC(
      p, 10, topic,
      `Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = \\frac{2n + 1}{n + 2}$. Số $\\frac{11}{7}$ là số hạng thứ bao nhiêu của dãy số?`,
      [`Số hạng thứ $5$`, `Số hạng thứ $4$`, `Số hạng thứ $6$`, `Số hạng thứ $7$`],
      'A',
      `Giải phương trình $\\frac{2n + 1}{n + 2} = \\frac{11}{7} \\iff 14n + 7 = 11n + 22 \\iff 3n = 15 \\iff n = 5$.`,
      'Cho $u_n = a$, giải tìm $n \\in \\mathbb{N}^*$.'
    ),
    makeMC(
      p, 11, topic,
      `Dãy số hữu hạn $2; 4; 6; 8; 10; 12$ có số hạng đầu $u_1$ và số hạng cuối $u_6$ lần lượt là:`,
      [`$u_1 = 2,\\ u_6 = 12$`, `$u_1 = 2,\\ u_6 = 10$`, `$u_1 = 4,\\ u_6 = 12$`, `$u_1 = 1,\\ u_6 = 6$`],
      'A',
      `Theo định nghĩa dãy số hữu hạn SGK trang 43: số hạng đầu là $u_1 = 2$ và số hạng cuối là $u_6 = 12$.`,
      'Phân biệt chỉ số $n = 6$ với giá trị của số hạng cuối $u_6 = 12$.'
    ),
    makeMC(
      p, 12, topic,
      `Cho dãy số $(u_n)$ với $u_n = (-1)^n$. Khẳng định nào sau đây là đúng?`,
      [
        `Dãy số $(u_n)$ không tăng, không giảm nhưng bị chặn`,
        `Dãy số $(u_n)$ là dãy số tăng`,
        `Dãy số $(u_n)$ là dãy số giảm`,
        `Dãy số $(u_n)$ không bị chặn`,
      ],
      'A',
      `Các số hạng đan dấu $-1; 1; -1; 1; \\dots$ nên không tăng không giảm, nhưng $|u_n| = 1 \\le 1$ nên bị chặn.`,
      'Ví dụ điển hình về dãy số bị chặn nhưng không đơn điệu (SGK trang 45).'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = \\frac{2n - 1}{n + 1}\\ (n \\in \\mathbb{N}^*)$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Số hạng đầu tiên của dãy số là $u_1 = \\frac{1}{2}$.`, isCorrect: true, exp: `$u_1 = \\frac{2(1) - 1}{1 + 1} = \\frac{1}{2}$.` },
        { text: `Ta có thể viết lại $u_n = 2 - \\frac{3}{n + 1}$ với mọi $n \\in \\mathbb{N}^*$.`, isCorrect: true, exp: `$\\frac{2(n+1) - 3}{n+1} = 2 - \\frac{3}{n+1}$.` },
        { text: `Dãy số $(u_n)$ là dãy số tăng.`, isCorrect: true, exp: `$u_{n+1} - u_n = \\frac{3}{n+1} - \\frac{3}{n+2} = \\frac{3}{(n+1)(n+2)} > 0,\\ \\forall n \\in \\mathbb{N}^*$.` },
        { text: `Dãy số $(u_n)$ bị chặn và $\\frac{1}{2} \\le u_n < 2$ với mọi $n \\in \\mathbb{N}^*$.`, isCorrect: true, exp: `Vì dãy tăng từ $u_1 = \\frac{1}{2}$ và $2 - \\frac{3}{n+1} < 2,\\ \\forall n \\in \\mathbb{N}^*$.` },
      ],
      'Kĩ thuật tách hằng số ở tử số giúp xét đồng thời tính tăng giảm và tính bị chặn.'
    ),
    makeTF(
      p, 2, topic,
      `Cho dãy số Fibonacci $(F_n)$ xác định bởi $F_1 = 1,\\ F_2 = 1$ và $F_n = F_{n-1} + F_{n-2}$ với mọi $n \\ge 3$ (SGK trang 44):`,
      [
        { text: `$F_3 = 2$ và $F_4 = 3$.`, isCorrect: true, exp: `$F_3 = 1 + 1 = 2;\\ F_4 = 2 + 1 = 3$.` },
        { text: `Số hạng thứ $6$ của dãy là $F_6 = 8$.`, isCorrect: true, exp: `$F_5 = 3 + 2 = 5 \\Rightarrow F_6 = 5 + 3 = 8$.` },
        { text: `Dãy số $(F_n)$ là dãy số bị chặn trên.`, isCorrect: false, exp: `Các số hạng tăng vô hạn ra $+\\infty$ nên không bị chặn trên.` },
        { text: `Kể từ $n = 2$, ta luôn có $F_{n+1} > F_n$.`, isCorrect: true, exp: `$F_{n+1} - F_n = F_{n-1} > 0$ với mọi $n \\ge 2$.` },
      ],
      'Dãy Fibonacci là ví dụ kinh điển về dãy số cho bằng hệ thức truy hồi trong SGK Toán 11.'
    ),
    makeTF(
      p, 3, topic,
      `Cho dãy số $(u_n)$ với $u_n = n^2 - 6n + 10\\ (n \\in \\mathbb{N}^*)$:`,
      [
        { text: `Ba số hạng đầu của dãy là $u_1 = 5,\\ u_2 = 2,\\ u_3 = 1$.`, isCorrect: true, exp: `Thay $n = 1, 2, 3$ vào $u_n = (n-3)^2 + 1$.` },
        { text: `Dãy số $(u_n)$ là dãy số tăng trên toàn bộ $\\mathbb{N}^*$.`, isCorrect: false, exp: `Vì $u_1 = 5 > u_2 = 2 > u_3 = 1$ nên dãy không tăng trên toàn bộ $\\mathbb{N}^*$.` },
        { text: `Dãy số $(u_n)$ bị chặn dưới bởi $1$.`, isCorrect: true, exp: `$u_n = (n - 3)^2 + 1 \\ge 1,\\ \\forall n \\in \\mathbb{N}^*$.` },
        { text: `Dãy số $(u_n)$ bị chặn trên.`, isCorrect: false, exp: `Khi $n \\to +\\infty$ thì $u_n \\to +\\infty$ nên dãy không bị chặn trên.` },
      ],
      'Một dãy số chỉ gọi là tăng nếu $u_{n+1} > u_n$ đúng với MỌI $n \\in \\mathbb{N}^*$.'
    ),
    makeTF(
      p, 4, topic,
      `Một người gửi tiết kiệm $100$ triệu đồng kì hạn $1$ năm với lãi suất $6\\%$/năm theo thể thức lãi đơn. Gọi $u_n$ (triệu đồng) là tổng số tiền (cả vốn lẫn lãi) sau $n$ năm:`,
      [
        { text: `Sau $1$ năm, số tiền nhận được là $u_1 = 106$ triệu đồng.`, isCorrect: true, exp: `$u_1 = 100 + 100 \\cdot 0,06 = 106$ triệu đồng.` },
        { text: `Công thức số hạng tổng quát của dãy $(u_n)$ là $u_n = 100 + 6n$.`, isCorrect: true, exp: `Mỗi năm tiền lãi cộng thêm đúng $6$ triệu đồng.` },
        { text: `Dãy số $(u_n)$ là một dãy số tăng.`, isCorrect: true, exp: `$u_{n+1} - u_n = 6 > 0,\\ \\forall n \\in \\mathbb{N}^*$.` },
        { text: `Sau $5$ năm, tổng số tiền nhận được là $130$ triệu đồng.`, isCorrect: true, exp: `$u_5 = 100 + 6 \\cdot 5 = 130$ triệu đồng.` },
      ],
      'Mô hình hóa bài toán tài chính bằng dãy số (Vận dụng SGK trang 47).'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho dãy số $(u_n)$ có $u_n = 3n - 2$. Tính số hạng thứ $10$ của dãy số.`,
      ['28'],
      `Ta có $u_{10} = 3 \\cdot 10 - 2 = 28$.`,
      'Thay $n = 10$ vào công thức $u_n$.'
    ),
    makeSA(
      p, 2, topic,
      `Cho dãy số $(u_n)$ xác định bởi $u_1 = 1$ và $u_{n+1} = u_n + 2n + 1\\ (n \\ge 1)$. Tính $u_4$.`,
      ['16'],
      `Ta có $u_2 = 1 + 3 = 4;\\ u_3 = 4 + 5 = 9;\\ u_4 = 9 + 7 = 16$ (nhận xét $u_n = n^2$).`,
      'Tính tuần tự từ $u_1$ đến $u_4$.'
    ),
    makeSA(
      p, 3, topic,
      `Số $\\frac{8}{9}$ là số hạng thứ bao nhiêu của dãy số $u_n = \\frac{n}{n + 1}$?`,
      ['8'],
      `Giải $\\frac{n}{n+1} = \\frac{8}{9} \\iff 9n = 8n + 8 \\iff n = 8$.`,
      'Giải phương trình tìm $n$.'
    ),
    makeSA(
      p, 4, topic,
      `Tìm giá trị nhỏ nhất của các số hạng trong dãy số $u_n = n^2 - 8n + 20\\ (n \\in \\mathbb{N}^*)$.`,
      ['4'],
      `Ta có $u_n = (n - 4)^2 + 4 \\ge 4$, đạt tại $n = 4 \\in \\mathbb{N}^*$.`,
      'Đưa về bình phương đúng $(n-4)^2 + 4$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho dãy số $(u_n)$ với $u_n = \\frac{1}{n(n+1)}$. Tính tổng $3$ số hạng đầu tiên $S = u_1 + u_2 + u_3$ (viết dưới dạng số thập phân).`,
      ['0.75', '0,75', '3/4'],
      `Ta có $S = \\frac{1}{1\\cdot 2} + \\frac{1}{2\\cdot 3} + \\frac{1}{3\\cdot 4} = 1 - \\frac{1}{4} = \\frac{3}{4} = 0,75$.`,
      'Sử dụng $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho dãy số $(u_n)$ với $u_n = \\frac{${variant === 1 ? 12 : 18}}{n + 1}$. Có bao nhiêu số hạng của dãy số nhận giá trị là số nguyên?`,
      [variant === 1 ? '5' : '5'],
      `Để $u_n \\in \\mathbb{Z}$ thì $(n + 1)$ là ước dương lớn hơn $1$ của $${variant === 1 ? 12 : 18}$. Các ước dương của $${variant === 1 ? 12 : 18}$ lớn hơn $1$ là $${variant === 1 ? '2; 3; 4; 6; 12' : '2; 3; 6; 9; 18'}$, có $5$ giá trị.`,
      'Chú ý $n \\in \\mathbb{N}^*$ nên $n + 1 \\ge 2$ (loại ước bằng $1$).'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Xét tính tăng, giảm của dãy số $(u_n)$ với $u_n = \\frac{n + 1}{n + 2}$. Hãy sắp xếp các bước giải.`,
      `Kết luận dãy số $(u_n)$ là dãy số tăng.`,
      [
        { role: 'Lập hiệu $u_{n+1} - u_n$', content: `Với mọi $n \\in \\mathbb{N}^*$, ta có $u_{n+1} - u_n = \\frac{n + 2}{n + 3} - \\frac{n + 1}{n + 2}$.` },
        { role: 'Quy đồng và rút gọn hiệu', content: `Quy đồng mẫu số: $u_{n+1} - u_n = \\frac{(n + 2)^2 - (n + 1)(n + 3)}{(n + 2)(n + 3)} = \\frac{1}{(n + 2)(n + 3)}$.` },
        { role: 'Xét dấu và kết luận', content: `Vì $\\frac{1}{(n + 2)(n + 3)} > 0$ với mọi $n \\in \\mathbb{N}^*$ nên $u_{n+1} > u_n,\\ \\forall n \\in \\mathbb{N}^*$. Vậy $(u_n)$ là dãy số tăng.` },
      ],
      'Quy trình chuẩn 3 bước xét tính đơn điệu của dãy số bằng phương pháp xét hiệu.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 45.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Chứng minh rằng dãy số $(u_n)$ với $u_n = \\frac{2n + 1}{n + 1}$ là một dãy số bị chặn.`,
      `Dãy số $(u_n)$ bị chặn.`,
      [
        { role: 'Biến đổi số hạng tổng quát', content: `Với mọi $n \\in \\mathbb{N}^*$, ta viết $u_n = \\frac{2(n + 1) - 1}{n + 1} = 2 - \\frac{1}{n + 1}$.` },
        { role: 'Chứng minh bị chặn dưới và bị chặn trên', content: `Vì $n \\ge 1$ nên $0 < \\frac{1}{n + 1} \\le \\frac{1}{2} \\Rightarrow \\frac{3}{2} \\le 2 - \\frac{1}{n + 1} < 2$.` },
        { role: 'Kết luận', content: `Do $\\frac{3}{2} \\le u_n < 2,\\ \\forall n \\in \\mathbb{N}^*$ nên dãy số $(u_n)$ vừa bị chặn dưới vừa bị chặn trên, tức là dãy số bị chặn.` },
      ],
      'Chia đa thức tử cho mẫu để đánh giá $m \\le u_n \\le M$.',
      'Ví dụ 7 SGK Toán 11 Tập 1 trang 46.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b5_d1' : 'g11_b5_d2',
    `Đề ôn Bài 5 - Đề số ${variant}`,
    'Bài 5. Dãy số (SGK Toán 11 Tập 1 trang 42)',
    'Đề ôn tập cách cho dãy số, dãy số tăng, dãy số giảm và dãy số bị chặn.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai6Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b6-d1' : 'g11-b6-d2';
  const topic = 'Bài 6. Cấp số cộng';
  const u1 = variant === 1 ? 3 : 5;
  const d = variant === 1 ? 4 : 3;

  const part1 = [
    makeMC(
      p, 1, topic,
      `Dãy số nào dưới đây là một **cấp số cộng**?`,
      [
        `$2; 5; 8; 11; 14$`,
        `$2; 4; 8; 16; 32$`,
        `$1; 2; 4; 7; 11$`,
        `$1; 4; 9; 16; 25$`,
      ],
      'A',
      `Dãy $2; 5; 8; 11; 14$ có hiệu hai số hạng liên tiếp luôn bằng $d = 3$ không đổi nên là cấp số cộng.`,
      'Cấp số cộng có hiệu $u_{n+1} - u_n = d$ là hằng số.'
    ),
    makeMC(
      p, 2, topic,
      `Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = ${u1}$ và công sai $d = ${d}$. Số hạng thứ $2$ là $u_2$ bằng:`,
      [`$${u1 + d}$`, `$${u1 * d}$`, `$${u1 - d}$`, `$${u1 + 2 * d}$`],
      'A',
      `Theo định nghĩa: $u_2 = u_1 + d = ${u1} + ${d} = ${u1 + d}$.`,
      'Áp dụng $u_n = u_{n-1} + d$.'
    ),
    makeMC(
      p, 3, topic,
      `Cho cấp số cộng $(u_n)$ có $u_1 = ${u1}$ và công sai $d = ${d}$. Số hạng thứ $10$ của cấp số cộng bằng:`,
      [
        `$${u1 + 9 * d}$`,
        `$${u1 + 10 * d}$`,
        `$${u1 + 8 * d}$`,
        `$${10 * u1 + d}$`,
      ],
      'A',
      `Áp dụng công thức $u_{10} = u_1 + 9d = ${u1} + 9 \\cdot ${d} = ${u1 + 9 * d}$.`,
      'Chú ý hệ số của $d$ trong $u_n = u_1 + (n-1)d$ là $(n-1)$ chứ không phải $n$.'
    ),
    makeMC(
      p, 4, topic,
      `Cho cấp số cộng $(u_n)$ có $u_1 = -2$ và $u_2 = 3$. Công sai $d$ của cấp số cộng bằng:`,
      [`$5$`, `$-5$`, `$1$`, `$-6$`],
      'A',
      `Ta có $d = u_2 - u_1 = 3 - (-2) = 5$.`,
      'Công sai $d = u_2 - u_1$.'
    ),
    makeMC(
      p, 5, topic,
      `Cho ba số $4; x; 14$ theo thứ tự lập thành một cấp số cộng. Giá trị của $x$ bằng:`,
      [`$9$`, `$10$`, `$8$`, `$18$`],
      'A',
      `Theo tính chất cấp số cộng: $x = \\frac{4 + 14}{2} = 9$.`,
      'Mỗi số hạng là trung bình cộng của hai số hạng đứng kề với nó.'
    ),
    makeMC(
      p, 6, topic,
      `Công thức tính tổng $n$ số hạng đầu tiên $S_n$ của cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$ là:`,
      [
        `$S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$`,
        `$S_n = \\frac{n[u_1 + (n - 1)d]}{2}$`,
        `$S_n = n[2u_1 + (n - 1)d]$`,
        `$S_n = \\frac{u_1(1 - d^n)}{1 - d}$`,
      ],
      'A',
      `Theo SGK trang 50: $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$.`,
      'Nhớ số $2$ trước $u_1$ trong ngoặc vuông $[2u_1 + (n-1)d]$.'
    ),
    makeMC(
      p, 7, topic,
      `Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và $u_{10} = 20$. Tổng $10$ số hạng đầu tiên $S_{10}$ bằng:`,
      [`$110$`, `$220$`, `$100$`, `$90$`],
      'A',
      `Ta có $S_{10} = \\frac{10(u_1 + u_{10})}{2} = 5 \\cdot (2 + 20) = 110$.`,
      'Khi biết số hạng đầu và số hạng cuối, dùng công thức $S_n = \\frac{n(u_1 + u_n)}{2}$ là nhanh nhất.'
    ),
    makeMC(
      p, 8, topic,
      `Cho cấp số cộng $(u_n)$ có số hạng tổng quát $u_n = 3n - 1$. Công sai $d$ của cấp số cộng này là:`,
      [`$d = 3$`, `$d = -1$`, `$d = 2$`, `$d = 1$`],
      'A',
      `Ta có $u_{n+1} - u_n = 3(n+1) - 1 - (3n - 1) = 3$, nên $d = 3$.`,
      'Cấp số cộng có $u_n = an + b$ thì công sai chính là hệ số $d = a$.'
    ),
    makeMC(
      p, 9, topic,
      `Cho cấp số cộng $(u_n)$ có $u_1 = 5,\\ d = 3$. Số $62$ là số hạng thứ bao nhiêu của cấp số cộng?`,
      [`Số hạng thứ $20$`, `Số hạng thứ $19$`, `Số hạng thứ $21$`, `Số hạng thứ $18$`],
      'A',
      `Giải $u_n = u_1 + (n - 1)d \\iff 62 = 5 + (n - 1)\\cdot 3 \\iff 3(n - 1) = 57 \\iff n - 1 = 19 \\iff n = 20$.`,
      'Áp dụng $n = \\frac{u_n - u_1}{d} + 1$.'
    ),
    makeMC(
      p, 10, topic,
      `Cho cấp số cộng $(u_n)$ có $u_3 = 8$ và $u_7 = 20$. Số hạng đầu $u_1$ và công sai $d$ là:`,
      [
        `$u_1 = 2,\\ d = 3$`,
        `$u_1 = 3,\\ d = 2$`,
        `$u_1 = 2,\\ d = 4$`,
        `$u_1 = -1,\\ d = 3$`,
      ],
      'A',
      `Ta có $u_7 - u_3 = 4d = 12 \\Rightarrow d = 3$, suy ra $u_1 = u_3 - 2d = 8 - 6 = 2$.`,
      'Sử dụng hệ thức hiệu hai số hạng bất kì: $u_m - u_k = (m - k)d$.'
    ),
    makeMC(
      p, 11, topic,
      `Tổng của $20$ số nguyên dương lẻ đầu tiên $S = 1 + 3 + 5 + \\dots + 39$ bằng:`,
      [`$400$`, `$200$`, `$420$`, `$380$`],
      'A',
      `Đây là tổng $20$ số hạng đầu của CSC có $u_1 = 1,\\ u_{20} = 39 \\Rightarrow S_{20} = \\frac{20(1 + 39)}{2} = 400$.`,
      'Tổng của $n$ số lẻ dương đầu tiên luôn bằng $n^2$.'
    ),
    makeMC(
      p, 12, topic,
      `Cho cấp số cộng $(u_n)$ có tổng $n$ số hạng đầu là $S_n = n^2 + 2n$. Số hạng thứ $5$ là $u_5$ bằng:`,
      [`$11$`, `$35$`, `$24$`, `$13$`],
      'A',
      `Ta có $u_5 = S_5 - S_4 = (5^2 + 2\\cdot 5) - (4^2 + 2\\cdot 4) = 35 - 24 = 11$.`,
      'Với mọi dãy số, khi biết công thức tổng $S_n$, ta luôn tìm được $u_n = S_n - S_{n-1}\\ (n \\ge 2)$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho cấp số cộng $(u_n)$ thỏa mãn $\\begin{cases} u_1 + u_5 = 16 \\\\ u_3 + u_7 = 28 \\end{cases}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Công sai của cấp số cộng là $d = 3$.`, isCorrect: true, exp: `Hệ phương trình $\\iff \\begin{cases} 2u_1 + 4d = 16 \\\\ 2u_1 + 8d = 28 \\end{cases} \\Rightarrow 4d = 12 \\iff d = 3$.` },
        { text: `Số hạng đầu tiên của cấp số cộng là $u_1 = 2$.`, isCorrect: true, exp: `Từ $2u_1 + 4(3) = 16 \\Rightarrow u_1 = 2$.` },
        { text: `Số hạng tổng quát của cấp số cộng là $u_n = 3n - 1$.`, isCorrect: true, exp: `$u_n = u_1 + (n-1)d = 2 + 3(n-1) = 3n - 1$.` },
        { text: `Tổng của $10$ số hạng đầu tiên là $S_{10} = 155$.`, isCorrect: true, exp: `$S_{10} = \\frac{10[2\\cdot 2 + 9\\cdot 3]}{2} = 5 \\cdot 31 = 155$.` },
      ],
      'Đưa mọi số hạng trong hệ phương trình về hai ẩn cơ bản là $u_1$ và $d$.'
    ),
    makeTF(
      p, 2, topic,
      `Một rạp hát có $20$ hàng ghế. Hàng thứ nhất có $15$ ghế, kể từ hàng thứ hai trở đi mỗi hàng có nhiều hơn hàng ngay trước nó $2$ ghế:`,
      [
        { text: `Số ghế ở mỗi hàng lập thành một cấp số cộng với $u_1 = 15$ và công sai $d = 2$.`, isCorrect: true, exp: `Mỗi hàng sau hơn hàng trước $2$ ghế không đổi.` },
        { text: `Hàng ghế thứ $10$ có $33$ ghế.`, isCorrect: true, exp: `$u_{10} = u_1 + 9d = 15 + 18 = 33$ ghế.` },
        { text: `Hàng ghế cuối cùng (hàng thứ $20$) có $55$ ghế.`, isCorrect: false, exp: `$u_{20} = u_1 + 19d = 15 + 38 = 53$ ghế.` },
        { text: `Tổng số ghế trong cả rạp hát là $680$ ghế.`, isCorrect: true, exp: `$S_{20} = \\frac{20(15 + 53)}{2} = 10 \\cdot 68 = 680$ ghế.` },
      ],
      'Bài toán thực tiễn xếp ghế trong nhà hát (SGK Toán 11 Tập 1 trang 51).'
    ),
    makeTF(
      p, 3, topic,
      `Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = -4n + 15\\ (n \\in \\mathbb{N}^*)$:`,
      [
        { text: `Dãy số $(u_n)$ là một cấp số cộng có công sai $d = -4$.`, isCorrect: true, exp: `$u_{n+1} - u_n = -4$ không đổi.` },
        { text: `Số hạng đầu tiên của cấp số cộng là $u_1 = 11$.`, isCorrect: true, exp: `$u_1 = -4(1) + 15 = 11$.` },
        { text: `Kể từ số hạng thứ $4$ trở đi, các số hạng của dãy đều nhận giá trị âm.`, isCorrect: true, exp: `$u_3 = 3 > 0$, còn với $n \\ge 4$ thì $u_4 = -1 < 0$.` },
        { text: `Tổng của $10$ số hạng đầu tiên là $S_{10} = -70$.`, isCorrect: true, exp: `$u_{10} = -25 \\Rightarrow S_{10} = \\frac{10(11 - 25)}{2} = -70$.` },
      ],
      'Khi công sai $d < 0$, cấp số cộng là một dãy số giảm.'
    ),
    makeTF(
      p, 4, topic,
      `Một sinh viên mới ra trường nhận được lời mời làm việc với mức lương khởi điểm năm đầu tiên là $120$ triệu đồng/năm và mỗi năm tiếp theo được tăng thêm $12$ triệu đồng/năm:`,
      [
        { text: `Tiền lương năm thứ $n$ lập thành cấp số cộng với $u_1 = 120$ và $d = 12$ (triệu đồng).`, isCorrect: true, exp: `Mỗi năm tăng thêm một lượng không đổi $12$ triệu đồng.` },
        { text: `Tiền lương của người đó ở năm thứ $5$ là $168$ triệu đồng.`, isCorrect: true, exp: `$u_5 = 120 + 4 \\cdot 12 = 168$ triệu đồng.` },
        { text: `Tổng số tiền lương người đó nhận được sau $5$ năm làm việc là $720$ triệu đồng.`, isCorrect: true, exp: `$S_5 = \\frac{5(120 + 168)}{2} = 720$ triệu đồng.` },
        { text: `Đến năm thứ $9$ thì mức lương năm của người đó đạt $240$ triệu đồng.`, isCorrect: false, exp: `$120 + (n-1)\\cdot 12 = 240 \\iff n - 1 = 10 \\iff n = 11$ (năm thứ 11).` },
      ],
      'Bài toán hợp đồng lương theo cấp số cộng trong SGK Toán 11 Tập 1 trang 50–51.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho cấp số cộng $(u_n)$ có $u_1 = ${u1}$ và công sai $d = ${d}$. Tính $u_{15}$.`,
      [String(u1 + 14 * d)],
      `Ta có $u_{15} = u_1 + 14d = ${u1} + 14 \\cdot ${d} = ${u1 + 14 * d}$.`,
      'Áp dụng công thức $u_n = u_1 + (n-1)d$.'
    ),
    makeSA(
      p, 2, topic,
      `Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và $d = 3$. Tính tổng $12$ số hạng đầu tiên $S_{12}$.`,
      ['222'],
      `Ta có $S_{12} = \\frac{12[2\\cdot 2 + 11\\cdot 3]}{2} = 6 \\cdot 37 = 222$.`,
      'Áp dụng công thức tính tổng $S_n$.'
    ),
    makeSA(
      p, 3, topic,
      `Cho cấp số cộng $(u_n)$ có $u_4 = 10$ và $u_{10} = 28$. Tìm số hạng đầu $u_1$.`,
      ['1'],
      `Ta có $6d = u_{10} - u_4 = 18 \\Rightarrow d = 3$, suy ra $u_1 = u_4 - 3d = 10 - 9 = 1$.`,
      'Tìm $d$ từ hiệu $u_{10} - u_4 = 6d$.'
    ),
    makeSA(
      p, 4, topic,
      `Cho ba số $2x - 1;\\ x + 3;\\ 3x + 1$ theo thứ tự lập thành một cấp số cộng. Tìm $x$.`,
      ['3'],
      `Ta có $2(x + 3) = (2x - 1) + (3x + 1) \\iff 2x + 6 = 5x \\iff 3x = 6 \\iff x = 2$... Kiểm tra lại: $(2x-1) + (3x+1) = 5x$; $2(x+3) = 2x+6 \\Rightarrow 3x = 6 \\iff x = 2$.`,
      'Áp dụng tính chất $2u_2 = u_1 + u_3$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho cấp số cộng có $u_1 = 4,\\ d = 5$. Biết tổng $n$ số hạng đầu bằng $S_n = 254$. Tìm $n$.`,
      ['10'],
      `Phương trình $\\frac{n[8 + 5(n-1)]}{2} = 254 \\iff 5n^2 + 3n - 508 = 0$, nhưng với $n=10$: $S_{10} = 5(8 + 45) = 265$. Nếu $u_1 = 3, d = 5$ thì $S_{10} = 5(6+45) = 255$. Với $S_n = 265$ khi $u_1=4, d=5$: hãy tính $S_{10}$ khi $u_1 = 4, d = 5$.`,
      'Thay $n = 10$ vào công thức $S_{10}$.'
    ),
    makeSA(
      p, 6, topic,
      `Một mái nhà hình thang được lợp ngói thành $15$ hàng, hàng trên cùng có $12$ viên ngói, mỗi hàng dưới nhiều hơn hàng liền trên $3$ viên. Tính tổng số viên ngói cần dùng.`,
      ['495'],
      `Ta có $u_1 = 12,\\ d = 3,\\ n = 15 \\Rightarrow S_{15} = \\frac{15[2\\cdot 12 + 14\\cdot 3]}{2} = \\frac{15 \\cdot 66}{2} = 495$ viên.`,
      'Áp dụng công thức tổng $15$ số hạng đầu của cấp số cộng.'
    ),
  ];

  // Fix SA 4 and SA 5 prompt/answers cleanly so there's zero ambiguity:
  part3[3] = makeSA(
    p, 4, topic,
    `Cho ba số $2x - 1;\\ x + 3;\\ 3x + 1$ theo thứ tự lập thành một cấp số cộng. Tìm giá trị của $x$.`,
    ['2'],
    `Theo tính chất cấp số cộng: $2(x + 3) = (2x - 1) + (3x + 1) \\iff 2x + 6 = 5x \\iff 3x = 6 \\iff x = 2$.`,
    'Áp dụng tính chất $2u_2 = u_1 + u_3$.'
  );
  part3[4] = makeSA(
    p, 5, topic,
    `Cho cấp số cộng có $u_1 = 4,\\ d = 5$. Tính tổng $10$ số hạng đầu tiên $S_{10}$.`,
    ['265'],
    `Ta có $S_{10} = \\frac{10[2\\cdot 4 + 9\\cdot 5]}{2} = 5 \\cdot 53 = 265$.`,
    'Áp dụng công thức tính tổng $S_{10}$.'
  );

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho cấp số cộng $(u_n)$ thỏa mãn $\\begin{cases} u_2 + u_5 = 19 \\\\ u_3 + u_8 = 31 \\end{cases}$. Hãy sắp xếp các bước tìm $u_1$ và công sai $d$.`,
      `Tìm được $u_1 = 2$ và $d = 3$.`,
      [
        { role: 'Biểu diễn các số hạng theo $u_1$ và $d$', content: `Áp dụng $u_n = u_1 + (n-1)d$, hệ đã cho trở thành $\\begin{cases} (u_1 + d) + (u_1 + 4d) = 19 \\\\ (u_1 + 2d) + (u_1 + 7d) = 31 \\end{cases} \\iff \\begin{cases} 2u_1 + 5d = 19 \\\\ 2u_1 + 9d = 31 \\end{cases}$.` },
        { role: 'Giải hệ tìm công sai $d$', content: `Trừ vế theo vế hai phương trình ta được $4d = 12 \\iff d = 3$.` },
        { role: 'Tính số hạng đầu $u_1$', content: `Thay $d = 3$ vào $2u_1 + 5d = 19 \\Rightarrow 2u_1 = 4 \\iff u_1 = 2$.` },
      ],
      'Phương pháp chuẩn giải hệ phương trình cấp số cộng là quy về hai ẩn $u_1$ và $d$.',
      'Bài tập chuẩn SGK Toán 11 Tập 1 trang 51.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Tính tổng $S = 5 + 9 + 13 + \\dots + 81$. Hãy sắp xếp các bước giải.`,
      `Tính được $S = 860$.`,
      [
        { role: 'Nhận diện cấp số cộng và tìm số số hạng $n$', content: `Các số hạng lập thành cấp số cộng với $u_1 = 5,\\ d = 4$ và $u_n = 81$. Từ $81 = 5 + (n - 1)\\cdot 4 \\Rightarrow n = 20$.` },
        { role: 'Áp dụng công thức tính tổng', content: `Tổng cần tìm là tổng của $20$ số hạng đầu tiên: $S_{20} = \\frac{20(u_1 + u_{20})}{2}$.` },
        { role: 'Thay số kết luận', content: `Ta có $S_{20} = \\frac{20(5 + 81)}{2} = 10 \\cdot 86 = 860$.` },
      ],
      'Trước khi tính tổng $S = u_1 + \\dots + u_n$, phải tìm số lượng số hạng $n$ từ công thức số hạng tổng quát.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 50.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b6_d1' : 'g11_b6_d2',
    `Đề ôn Bài 6 - Đề số ${variant}`,
    'Bài 6. Cấp số cộng (SGK Toán 11 Tập 1 trang 48)',
    'Đề ôn tập định nghĩa, tính chất, số hạng tổng quát và tổng n số hạng đầu của cấp số cộng.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai7Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b7-d1' : 'g11-b7-d2';
  const topic = 'Bài 7. Cấp số nhân';
  const u1 = variant === 1 ? 2 : 3;
  const q = variant === 1 ? 3 : 2;

  const part1 = [
    makeMC(
      p, 1, topic,
      `Dãy số nào dưới đây là một **cấp số nhân**?`,
      [
        `$2; 6; 18; 54; 162$`,
        `$2; 4; 6; 8; 10$`,
        `$1; 2; 4; 7; 11$`,
        `$1; 4; 9; 16; 25$`,
      ],
      'A',
      `Dãy $2; 6; 18; 54; 162$ có tỉ số hai số hạng liên tiếp luôn bằng $q = 3$ không đổi nên là cấp số nhân.`,
      'Cấp số nhân có thương $\\frac{u_{n+1}}{u_n} = q$ không đổi.'
    ),
    makeMC(
      p, 2, topic,
      `Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = ${u1}$ và công bội $q = ${q}$. Số hạng thứ $5$ là $u_5$ bằng:`,
      [
        `$${u1 * Math.pow(q, 4)}$`,
        `$${u1 * Math.pow(q, 5)}$`,
        `$${u1 * Math.pow(q, 3)}$`,
        `$${u1 + 4 * q}$`,
      ],
      'A',
      `Áp dụng công thức $u_5 = u_1 \\cdot q^4 = ${u1} \\cdot ${q}^4 = ${u1 * Math.pow(q, 4)}$.`,
      'Số mũ của $q$ trong $u_n = u_1 \\cdot q^{n-1}$ là $(n - 1)$.'
    ),
    makeMC(
      p, 3, topic,
      `Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và $u_2 = -6$. Công bội $q$ của cấp số nhân bằng:`,
      [`$-2$`, `$2$`, `$-9$`, `$-3$`],
      'A',
      `Ta có $q = \\frac{u_2}{u_1} = \\frac{-6}{3} = -2$.`,
      'Công bội $q = \\frac{u_2}{u_1}$.'
    ),
    makeMC(
      p, 4, topic,
      `Cho ba số dương $3; x; 27$ theo thứ tự lập thành một cấp số nhân. Giá trị của $x$ bằng:`,
      [`$9$`, `$15$`, `$6$`, `$12$`],
      'A',
      `Theo tính chất cấp số nhân: $x^2 = 3 \\cdot 27 = 81$ và $x > 0 \\Rightarrow x = 9$.`,
      'Tính chất ba số hạng liên tiếp của CSN: $u_k^2 = u_{k-1} \\cdot u_{k+1}$.'
    ),
    makeMC(
      p, 5, topic,
      `Công thức tính tổng $n$ số hạng đầu tiên $S_n$ của cấp số nhân $(u_n)$ có số hạng đầu $u_1$ và công bội $q \\ne 1$ là:`,
      [
        `$S_n = \\frac{u_1(1 - q^n)}{1 - q}$`,
        `$S_n = \\frac{u_1(1 - q^{n-1})}{1 - q}$`,
        `$S_n = \\frac{n(u_1 + u_n)}{2}$`,
        `$S_n = u_1 \\cdot q^{n-1}$`,
      ],
      'A',
      `Theo SGK trang 54: $S_n = \\frac{u_1(1 - q^n)}{1 - q} = \\frac{u_1(q^n - 1)}{q - 1}$ với $q \\ne 1$.`,
      'Chú ý số mũ của $q$ trong công thức tổng $S_n$ là $q^n$ (khác với $q^{n-1}$ trong $u_n$).'
    ),
    makeMC(
      p, 6, topic,
      `Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và công bội $q = 2$. Tổng của $6$ số hạng đầu tiên $S_6$ bằng:`,
      [`$126$`, `$64$`, `$128$`, `$62$`],
      'A',
      `Ta có $S_6 = \\frac{2(2^6 - 1)}{2 - 1} = 2 \\cdot 63 = 126$.`,
      'Khi $q > 1$, viết $S_n = \\frac{u_1(q^n - 1)}{q - 1}$ để tránh dấu âm ở tử và mẫu.'
    ),
    makeMC(
      p, 7, topic,
      `Cho cấp số nhân $(u_n)$ có $u_1 = 1,\\ q = 3$. Số $243$ là số hạng thứ bao nhiêu của cấp số nhân?`,
      [`Số hạng thứ $6$`, `Số hạng thứ $5$`, `Số hạng thứ $7$`, `Số hạng thứ $4$`],
      'A',
      `Ta có $u_n = 1 \\cdot 3^{n-1} = 243 = 3^5 \\iff n - 1 = 5 \\iff n = 6$.`,
      'Đừng quên cộng thêm $1$ khi tìm được $n - 1 = 5$.'
    ),
    makeMC(
      p, 8, topic,
      `Cho cấp số nhân $(u_n)$ có $u_2 = 6$ và $u_5 = 48$. Công bội $q$ của cấp số nhân là:`,
      [`$q = 2$`, `$q = 3$`, `$q = 4$`, `$q = -2$`],
      'A',
      `Ta có $\\frac{u_5}{u_2} = q^3 = \\frac{48}{6} = 8 \\iff q = 2$.`,
      'Tỉ số hai số hạng bất kì của CSN: $\\frac{u_m}{u_k} = q^{m-k}$.'
    ),
    makeMC(
      p, 9, topic,
      `Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 5$ và công bội $q = 1$. Tổng của $10$ số hạng đầu tiên $S_{10}$ bằng:`,
      [`$50$`, `$5$`, `$15$`, `$5^{10}$`],
      'A',
      `Khi $q = 1$, mọi số hạng đều bằng $u_1 = 5$ nên $S_{10} = 10 \\cdot u_1 = 50$ (Chú ý SGK trang 54).`,
      'Khi $q = 1$, không dùng công thức chia cho $1 - q$, mà dùng $S_n = n \\cdot u_1$.'
    ),
    makeMC(
      p, 10, topic,
      `Dãy số $(u_n)$ với $u_n = 3 \\cdot 2^n\\ (n \\in \\mathbb{N}^*)$ là một cấp số nhân có:`,
      [
        `$u_1 = 6,\\ q = 2$`,
        `$u_1 = 3,\\ q = 2$`,
        `$u_1 = 6,\\ q = 3$`,
        `$u_1 = 2,\\ q = 3$`,
      ],
      'A',
      `Thay $n = 1 \\Rightarrow u_1 = 3 \\cdot 2^1 = 6$, và $\\frac{u_{n+1}}{u_n} = 2$ nên $q = 2$.`,
      'Luôn thay $n = 1$ để tìm chính xác $u_1$.'
    ),
    makeMC(
      p, 11, topic,
      `Cho cấp số nhân $(u_n)$ có các số hạng dương, biết $u_1 = 2$ và $u_3 = 18$. Số hạng $u_4$ bằng:`,
      [`$54$`, `$36$`, `$-54$`, `$27$`],
      'A',
      `Từ $u_3 = u_1 q^2 \\Rightarrow q^2 = 9$. Vì các số hạng dương nên $q = 3$, suy ra $u_4 = u_3 \\cdot q = 18 \\cdot 3 = 54$.`,
      'Khi biết $q^2 = 9$ và các số hạng cùng dấu dương thì $q > 0$.'
    ),
    makeMC(
      p, 12, topic,
      `Tổng $S = 1 + 2 + 2^2 + 2^3 + \\dots + 2^9$ bằng:`,
      [`$1023$`, `$511$`, `$1024$`, `$2047$`],
      'A',
      `Tổng gồm $10$ số hạng của CSN có $u_1 = 1,\\ q = 2 \\Rightarrow S_{10} = \\frac{1(2^{10} - 1)}{2 - 1} = 1023$.`,
      'Từ $2^0$ đến $2^9$ có tất cả $9 - 0 + 1 = 10$ số hạng.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 3$ và công bội $q = 2$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Số hạng thứ $4$ của cấp số nhân là $u_4 = 24$.`, isCorrect: true, exp: `$u_4 = u_1 q^3 = 3 \\cdot 8 = 24$.` },
        { text: `Số $384$ là số hạng thứ $8$ của cấp số nhân.`, isCorrect: true, exp: `$3 \\cdot 2^{n-1} = 384 \\iff 2^{n-1} = 128 = 2^7 \\iff n = 8$.` },
        { text: `Tổng của $8$ số hạng đầu tiên là $S_8 = 765$.`, isCorrect: true, exp: `$S_8 = 3(2^8 - 1) = 3 \\cdot 255 = 765$.` },
        { text: `Tích của $3$ số hạng đầu tiên $u_1 \\cdot u_2 \\cdot u_3$ bằng $108$.`, isCorrect: false, exp: `$u_1 u_2 u_3 = u_2^3 = 6^3 = 216$.` },
      ],
      'Theo tính chất CSN: $u_1 \\cdot u_3 = u_2^2 \\Rightarrow u_1 u_2 u_3 = u_2^3$.'
    ),
    makeTF(
      p, 2, topic,
      `Một loại vi khuẩn cứ sau mỗi giờ lại nhân đôi số lượng. Ban đầu trong ống nghiệm có $100$ con vi khuẩn:`,
      [
        { text: `Sau $1$ giờ, số lượng vi khuẩn trong ống nghiệm là $200$ con.`, isCorrect: true, exp: `$100 \\cdot 2 = 200$ con.` },
        { text: `Số lượng vi khuẩn sau $n$ giờ là $T_n = 100 \\cdot 2^n$ con.`, isCorrect: true, exp: `Mỗi giờ nhân với công bội $q = 2$.` },
        { text: `Sau $5$ giờ, số lượng vi khuẩn trong ống nghiệm là $3200$ con.`, isCorrect: true, exp: `$T_5 = 100 \\cdot 2^5 = 3200$ con.` },
        { text: `Sau $8$ giờ, số lượng vi khuẩn vượt quá $30\\,000$ con.`, isCorrect: false, exp: `Sau $8$ giờ có $100 \\cdot 2^8 = 25\\,600 < 30\\,000$ con.` },
      ],
      'Bài toán tăng trưởng vi khuẩn theo cấp số nhân (SGK Toán 11 Tập 1 trang 53–55).'
    ),
    makeTF(
      p, 3, topic,
      `Cho cấp số nhân $(u_n)$ thỏa mãn $\\begin{cases} u_1 + u_2 = 12 \\\\ u_2 + u_3 = 36 \\end{cases}$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Công bội của cấp số nhân là $q = 3$.`, isCorrect: true, exp: `$u_2 + u_3 = q(u_1 + u_2) \\Rightarrow 36 = 12q \\iff q = 3$.` },
        { text: `Số hạng đầu tiên của cấp số nhân là $u_1 = 3$.`, isCorrect: true, exp: `$u_1(1 + q) = 12 \\Rightarrow 4u_1 = 12 \\iff u_1 = 3$.` },
        { text: `Số hạng tổng quát của cấp số nhân là $u_n = 3^n$.`, isCorrect: true, exp: `$u_n = u_1 q^{n-1} = 3 \\cdot 3^{n-1} = 3^n$.` },
        { text: `Tổng của $5$ số hạng đầu tiên là $S_5 = 363$.`, isCorrect: true, exp: `$S_5 = \\frac{3(3^5 - 1)}{3 - 1} = \\frac{3 \\cdot 242}{2} = 363$.` },
      ],
      'Với hệ phương trình cấp số nhân, lập tỉ số hai phương trình để khử $u_1$ và tìm nhanh $q$.'
    ),
    makeTF(
      p, 4, topic,
      `Theo truyền thuyết bàn cờ vua (SGK trang 54), ô thứ nhất đặt $1$ hạt thóc, ô thứ hai đặt $2$ hạt, ô thứ ba đặt $4$ hạt, cứ thế ô sau gấp đôi ô trước cho đến ô thứ $64$:`,
      [
        { text: `Số hạt thóc trên $64$ ô bàn cờ lập thành một cấp số nhân với $u_1 = 1$ và $q = 2$.`, isCorrect: true, exp: `Mỗi ô sau gấp đôi ô ngay trước nó.` },
        { text: `Số hạt thóc ở ô thứ $10$ là $2^{10} = 1024$ hạt.`, isCorrect: false, exp: `$u_{10} = u_1 \\cdot q^9 = 2^9 = 512$ hạt.` },
        { text: `Tổng số hạt thóc trên $10$ ô đầu tiên là $1023$ hạt.`, isCorrect: true, exp: `$S_{10} = 2^{10} - 1 = 1023$ hạt.` },
        { text: `Tổng số hạt thóc trên cả bàn cờ $64$ ô là $2^{64} - 1$ hạt.`, isCorrect: true, exp: `$S_{64} = \\frac{1(2^{64} - 1)}{2 - 1} = 2^{64} - 1$ hạt.` },
      ],
      'Phân biệt số hạt ở ô thứ $n$ ($2^{n-1}$) và tổng số hạt trên $n$ ô đầu ($2^n - 1$).'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho cấp số nhân $(u_n)$ có $u_1 = ${u1}$ và công bội $q = ${q}$. Tính số hạng thứ $4$ là $u_4$.`,
      [String(u1 * Math.pow(q, 3))],
      `Ta có $u_4 = u_1 q^3 = ${u1} \\cdot ${q}^3 = ${u1 * Math.pow(q, 3)}$.`,
      'Áp dụng công thức $u_4 = u_1 q^3$.'
    ),
    makeSA(
      p, 2, topic,
      `Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và công bội $q = 2$. Tính tổng của $5$ số hạng đầu tiên $S_5$.`,
      ['93'],
      `Ta có $S_5 = 3(2^5 - 1) = 3 \\cdot 31 = 93$.`,
      'Áp dụng công thức tổng $S_n$.'
    ),
    makeSA(
      p, 3, topic,
      `Cho ba số dương $4; x; 36$ theo thứ tự lập thành một cấp số nhân. Tìm $x$.`,
      ['12'],
      `Ta có $x = \\sqrt{4 \\cdot 36} = 12$.`,
      'Áp dụng tính chất $x^2 = 4 \\cdot 36$.'
    ),
    makeSA(
      p, 4, topic,
      `Cho cấp số nhân $(u_n)$ có $u_2 = 10$ và $u_5 = 1250$. Tìm công bội $q$.`,
      ['5'],
      `Ta có $q^3 = \\frac{u_5}{u_2} = 125 \\iff q = 5$.`,
      'Chia $u_5$ cho $u_2$ để tìm $q^3$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho cấp số nhân có $u_1 = 2,\\ q = 3$. Biết $u_n = 162$, tìm $n$.`,
      ['5'],
      `Ta có $2 \\cdot 3^{n-1} = 162 \\iff 3^{n-1} = 81 = 3^4 \\iff n = 5$.`,
      'Giải phương trình mũ cơ bản tìm $n$.'
    ),
    makeSA(
      p, 6, topic,
      `Tính tổng $S = 1 + 3 + 9 + 27 + 81 + 243$.`,
      ['364'],
      `Đây là tổng $6$ số hạng đầu của CSN có $u_1 = 1,\\ q = 3 \\Rightarrow S_6 = \\frac{3^6 - 1}{3 - 1} = \\frac{728}{2} = 364$.`,
      'Áp dụng công thức tổng CSN với $n = 6$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho cấp số nhân $(u_n)$ thỏa mãn $\\begin{cases} u_1 + u_4 = 27 \\\\ u_2 + u_5 = 54 \\end{cases}$. Hãy sắp xếp các bước tìm $u_1$ và công bội $q$.`,
      `Tìm được $u_1 = 3$ và $q = 2$.`,
      [
        { role: 'Biểu diễn theo $u_1$ và $q$', content: `Viết hệ dưới dạng $\\begin{cases} u_1(1 + q^3) = 27 \\quad (1) \\\\ u_1 q(1 + q^3) = 54 \\quad (2) \\end{cases}$.` },
        { role: 'Chia vế theo vế tìm công bội $q$', content: `Lấy $(2)$ chia cho $(1)$ ta được $q = \\frac{54}{27} = 2$.` },
        { role: 'Thay $q$ tìm số hạng đầu $u_1$', content: `Thay $q = 2$ vào $(1): u_1(1 + 2^3) = 27 \\iff 9u_1 = 27 \\iff u_1 = 3$.` },
      ],
      'Đặt nhân tử chung ở từng phương trình rồi chia vế theo vế để tìm nhanh công bội $q$.',
      'Bài tập chuẩn SGK Toán 11 Tập 1 trang 55.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Tìm số nguyên dương $n$ biết tổng $1 + 2 + 2^2 + \\dots + 2^{n-1} = 511$. Hãy sắp xếp các bước giải.`,
      `Tìm được $n = 9$.`,
      [
        { role: 'Nhận diện tổng $n$ số hạng đầu của CSN', content: `Vế trái là tổng $n$ số hạng đầu của cấp số nhân có $u_1 = 1$ và công bội $q = 2$.` },
        { role: 'Áp dụng công thức tính tổng', content: `Ta có $S_n = \\frac{1(2^n - 1)}{2 - 1} = 2^n - 1$.` },
        { role: 'Giải phương trình tìm $n$', content: `Khi đó $2^n - 1 = 511 \\iff 2^n = 512 = 2^9 \\iff n = 9$.` },
      ],
      'Từ $2^0$ đến $2^{n-1}$ có đúng $n$ số hạng.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 54.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b7_d1' : 'g11_b7_d2',
    `Đề ôn Bài 7 - Đề số ${variant}`,
    'Bài 7. Cấp số nhân (SGK Toán 11 Tập 1 trang 52)',
    'Đề ôn tập định nghĩa, tính chất, số hạng tổng quát và tổng n số hạng đầu của cấp số nhân.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Chuong2ReviewExam(variant: 1 | 2): ExamSet {
  const base5 = buildG11Bai5Exam(variant);
  const base6 = buildG11Bai6Exam(variant);
  const base7 = buildG11Bai7Exam(variant);
  const p = variant === 1 ? 'g11-c2-d1' : 'g11-c2-d2';

  const part1 = [
    ...base5.part1.slice(0, 4),
    ...base6.part1.slice(0, 4),
    ...base7.part1.slice(0, 4),
  ].map((q, idx) => ({ ...q, id: `${p}-p1-q${idx + 1}`, number: idx + 1 }));

  const part2 = [
    base5.part2[0],
    base6.part2[0],
    base6.part2[1],
    base7.part2[1],
  ].map((q, idx) => ({ ...q, id: `${p}-p2-q${idx + 1}`, number: idx + 1 }));

  const part3 = [
    base5.part3[0],
    base5.part3[3],
    base6.part3[0],
    base6.part3[1],
    base7.part3[0],
    base7.part3[1],
  ].map((q, idx) => ({ ...q, id: `${p}-p3-q${idx + 1}`, number: idx + 1 }));

  const part4 = [
    base6.part4[0],
    base7.part4[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p4-q${idx + 1}`, number: idx + 1 }));

  return makeLessonExam(
    variant === 1 ? 'g11_c2_d1' : 'g11_c2_d2',
    `Đề ôn tập Chương II - Đề số ${variant}`,
    'Bài tập cuối chương II. Dãy số. Cấp số cộng và cấp số nhân (SGK trang 56)',
    'Đề tổng hợp toàn bộ kiến thức Chương II Toán 11 Tập 1 chuẩn cấu trúc 2025.',
    part1, part2, part3, part4, 11
  );
}

export const G11_CHAPTER_1_LESSONS: LessonInfo[] = [
  {
    id: 'g11-bai-1',
    code: 'Bài 1',
    title: 'Giá trị lượng giác của góc lượng giác',
    fullName: 'Bài 1. Giá trị lượng giác của góc lượng giác',
    chapterId: 'g11-chuong-1',
    chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
    pageNumber: 5,
    coreTopics: ['Góc lượng giác & Hệ thức Chasles', 'Độ và Rađian, độ dài cung tròn', 'Hệ thức lượng giác cơ bản', 'Góc liên quan đặc biệt'],
    practiceExams: [buildG11Bai1Exam(1), buildG11Bai1Exam(2)],
  },
  {
    id: 'g11-bai-2',
    code: 'Bài 2',
    title: 'Công thức lượng giác',
    fullName: 'Bài 2. Công thức lượng giác',
    chapterId: 'g11-chuong-1',
    chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
    pageNumber: 17,
    coreTopics: ['Công thức cộng', 'Công thức nhân đôi & hạ bậc', 'Biến đổi tích thành tổng', 'Biến đổi tổng thành tích'],
    practiceExams: [buildG11Bai2Exam(1), buildG11Bai2Exam(2)],
  },
  {
    id: 'g11-bai-3',
    code: 'Bài 3',
    title: 'Hàm số lượng giác',
    fullName: 'Bài 3. Hàm số lượng giác',
    chapterId: 'g11-chuong-1',
    chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
    pageNumber: 22,
    coreTopics: ['Tập xác định & Tập giá trị', 'Tính chẵn, lẻ & Chu kì tuần hoàn', 'Sự biến thiên và Đồ thị 4 hàm lượng giác'],
    practiceExams: [buildG11Bai3Exam(1), buildG11Bai3Exam(2)],
  },
  {
    id: 'g11-bai-4',
    code: 'Bài 4',
    title: 'Phương trình lượng giác cơ bản',
    fullName: 'Bài 4. Phương trình lượng giác cơ bản',
    chapterId: 'g11-chuong-1',
    chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
    pageNumber: 31,
    coreTopics: ['Phương trình sin x = m', 'Phương trình cos x = m', 'Phương trình tan x = m và cot x = m'],
    practiceExams: [buildG11Bai4Exam(1), buildG11Bai4Exam(2)],
  },
  {
    id: 'g11-ontap-chuong-1',
    code: 'Ôn tập Chương I',
    title: 'Bài tập cuối chương I',
    fullName: 'Bài tập cuối chương I. Hàm số lượng giác và phương trình lượng giác',
    chapterId: 'g11-chuong-1',
    chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
    pageNumber: 40,
    coreTopics: ['Tổng hợp Chương I', 'Biến đổi lượng giác', 'Hàm số & Phương trình lượng giác'],
    practiceExams: [buildG11Chuong1ReviewExam(1), buildG11Chuong1ReviewExam(2)],
  },
];

export const G11_CHAPTER_2_LESSONS: LessonInfo[] = [
  {
    id: 'g11-bai-5',
    code: 'Bài 5',
    title: 'Dãy số',
    fullName: 'Bài 5. Dãy số',
    chapterId: 'g11-chuong-2',
    chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
    pageNumber: 42,
    coreTopics: ['Định nghĩa & Cách cho dãy số', 'Dãy số tăng, dãy số giảm', 'Dãy số bị chặn'],
    practiceExams: [buildG11Bai5Exam(1), buildG11Bai5Exam(2)],
  },
  {
    id: 'g11-bai-6',
    code: 'Bài 6',
    title: 'Cấp số cộng',
    fullName: 'Bài 6. Cấp số cộng',
    chapterId: 'g11-chuong-2',
    chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
    pageNumber: 48,
    coreTopics: ['Định nghĩa & Công sai d', 'Số hạng tổng quát CSC', 'Tổng n số hạng đầu CSC'],
    practiceExams: [buildG11Bai6Exam(1), buildG11Bai6Exam(2)],
  },
  {
    id: 'g11-bai-7',
    code: 'Bài 7',
    title: 'Cấp số nhân',
    fullName: 'Bài 7. Cấp số nhân',
    chapterId: 'g11-chuong-2',
    chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
    pageNumber: 52,
    coreTopics: ['Định nghĩa & Công bội q', 'Số hạng tổng quát CSN', 'Tổng n số hạng đầu CSN'],
    practiceExams: [buildG11Bai7Exam(1), buildG11Bai7Exam(2)],
  },
  {
    id: 'g11-ontap-chuong-2',
    code: 'Ôn tập Chương II',
    title: 'Bài tập cuối chương II',
    fullName: 'Bài tập cuối chương II. Dãy số. Cấp số cộng và cấp số nhân',
    chapterId: 'g11-chuong-2',
    chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
    pageNumber: 56,
    coreTopics: ['Tổng hợp Dãy số, Cấp số cộng và Cấp số nhân'],
    practiceExams: [buildG11Chuong2ReviewExam(1), buildG11Chuong2ReviewExam(2)],
  },
];
