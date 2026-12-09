import { LessonInfo } from '../lessons/types';
import { mc, tf, sa, makeLessonExam, normalizeG11Lessons } from '../lessons/helpers';

export const G11_CHAPTER_9_LESSONS: LessonInfo[] = normalizeG11Lessons([
  // =========================================================================
  // BÀI 31. ĐỊNH NGHĨA VÀ Ý NGHĨA CỦA ĐẠO HÀM
  // =========================================================================
  {
    id: 'g11-bai-31',
    chapterId: 'g11-c9',
    title: 'Bài 31. Định nghĩa và ý nghĩa của đạo hàm',
    description: 'Định nghĩa đạo hàm tại một điểm bằng giới hạn, ý nghĩa vật lí (vận tốc tức thời, cường độ dòng điện tức thời), ý nghĩa hình học (hệ số góc của tiếp tuyến) và phương trình tiếp tuyến của đồ thị hàm số.',
    pageRange: 'Trang 81 – 87 (Tập 2)',
    keyTopics: [
      'Định nghĩa đạo hàm tại một điểm: $f\'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0} = \\lim_{\\Delta x \\to 0} \\dfrac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$',
      'Ý nghĩa vật lí: Vận tốc tức thời $v(t_0) = s\'(t_0)$; cường độ dòng điện tức thời $I(t_0) = Q\'(t_0)$',
      'Ý nghĩa hình học & Phương trình tiếp tuyến tại $M(x_0; f(x_0))$: hệ số góc $k = f\'(x_0)$, phương trình $y - f(x_0) = f\'(x_0)(x - x_0)$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-31-de-1',
        'Đề ôn số 1 — Bài 31. Định nghĩa và ý nghĩa của đạo hàm',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 31 (trang 81–87 Tập 2).',
        [
          mc('g11-b31-d1-mc1', 'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ và điểm $x_0 \\in (a; b)$. Đạo hàm của hàm số $y = f(x)$ tại điểm $x_0$ được định nghĩa là:', ['$f\'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) + f(x_0)}{x - x_0}$', '$f\'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}$', '$f\'(x_0) = \\lim_{x \\to 0} \\dfrac{f(x) - f(x_0)}{x - x_0}$', '$f\'(x_0) = \\dfrac{f(x) - f(x_0)}{x - x_0}$'], 1, 'Theo định nghĩa SGK trang 82: $f\'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}$ (nếu giới hạn này tồn tại hữu hạn).'),
          mc('g11-b31-d1-mc2', 'Nếu đặt $\\Delta x = x - x_0$ và $\\Delta y = f(x_0 + \\Delta x) - f(x_0)$ thì đạo hàm $f\'(x_0)$ bằng:', ['$\\lim_{\\Delta x \\to 0} \\dfrac{\\Delta y}{\\Delta x}$', '$\\lim_{\\Delta x \\to x_0} \\dfrac{\\Delta y}{\\Delta x}$', '$\\lim_{\\Delta x \\to 0} (\\Delta y \\cdot \\Delta x)$', '$\\lim_{\\Delta x \\to +\\infty} \\dfrac{\\Delta y}{\\Delta x}$'], 0, 'Theo Chú ý SGK trang 82: $f\'(x_0) = \\lim_{\\Delta x \\to 0} \\dfrac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x} = \\lim_{\\Delta x \\to 0} \\dfrac{\\Delta y}{\\Delta x}$.'),
          mc('g11-b31-d1-mc3', 'Đạo hàm của hàm số $y = f(x)$ tại điểm $x_0$ là hệ số góc của tiếp tuyến với đồ thị $(C)$ của hàm số tại điểm $M_0(x_0; f(x_0))$. Hệ số góc $k$ đó bằng:', ['$k = f(x_0)$', '$k = f\'(x_0)$', '$k = -f\'(x_0)$', '$k = \\dfrac{1}{f\'(x_0)}$'], 1, 'Theo Định lí SGK trang 85: Đạo hàm của hàm số $y = f(x)$ tại điểm $x_0$ là hệ số góc của tiếp tuyến $M_0T$ với đồ thị $(C)$ tại điểm $M_0(x_0; f(x_0))$, tức $k = f\'(x_0)$.'),
          mc('g11-b31-d1-mc4', 'Phương trình tiếp tuyến của đồ thị hàm số $y = f(x)$ tại điểm $M_0(x_0; f(x_0))$ là:', ['$y - x_0 = f\'(x_0)(x - f(x_0))$', '$y - f(x_0) = f(x_0)(x - x_0)$', '$y - f(x_0) = f\'(x_0)(x - x_0)$', '$y + f(x_0) = f\'(x_0)(x + x_0)$'], 2, 'Theo Định lí SGK trang 86: Phương trình tiếp tuyến tại điểm $M_0(x_0; f(x_0))$ là $y - f(x_0) = f\'(x_0)(x - x_0)$.'),
          mc('g11-b31-d1-mc5', 'Bằng định nghĩa, đạo hàm của hàm số $f(x) = x^2$ tại điểm $x_0 = 3$ bằng:', ['$3$', '$6$', '$9$', '$2$'], 1, '$f\'(3) = \\lim_{x \\to 3} \\dfrac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$.'),
          mc('g11-b31-d1-mc6', 'Cho hàm số $y = f(x)$ có đạo hàm tại $x_0 = 2$ là $f\'(2) = -4$. Giá trị của $\\lim_{x \\to 2} \\dfrac{f(x) - f(2)}{x - 2}$ bằng:', ['$2$', '$-4$', '$4$', '$-2$'], 1, 'Theo định nghĩa đạo hàm, $\\lim_{x \\to 2} \\dfrac{f(x) - f(2)}{x - 2} = f\'(2) = -4$.'),
          mc('g11-b31-d1-mc7', 'Một chất điểm chuyển động thẳng có phương trình quãng đường $s(t) = t^2 + 2t$ ($t$ tính bằng giây, $s$ tính bằng mét). Vận tốc tức thời của chất điểm tại thời điểm $t_0 = 3$ giây là:', ['$6\\text{ m/s}$', '$8\\text{ m/s}$', '$15\\text{ m/s}$', '$11\\text{ m/s}$'], 1, 'Ta có $v(t) = s\'(t) = 2t + 2 \\Rightarrow v(3) = 2 \\cdot 3 + 2 = 8\\text{ m/s}$.'),
          mc('g11-b31-d1-mc8', 'Điện lượng $Q$ truyền trong dây dẫn theo thời gian $t$ được cho bởi công thức $Q(t) = 3t^2 + t$ ($t$ tính bằng giây, $Q$ tính bằng culông). Cường độ dòng điện tức thời tại thời điểm $t_0 = 2$ giây bằng:', ['$12\\text{ A}$', '$13\\text{ A}$', '$14\\text{ A}$', '$7\\text{ A}$'], 1, 'Cường độ dòng điện tức thời là $I(t_0) = Q\'(t_0)$. Vì $Q\'(t) = 6t + 1$ nên $I(2) = 6 \\cdot 2 + 1 = 13\\text{ A}$.'),
          mc('g11-b31-d1-mc9', 'Hệ số góc của tiếp tuyến với parabol $(P): y = x^2 - 2x + 3$ tại điểm có hoành độ $x_0 = 2$ bằng:', ['$2$', '$3$', '$4$', '$0$'], 0, 'Ta có $f\'(x) = 2x - 2 \\Rightarrow k = f\'(2) = 2 \\cdot 2 - 2 = 2$.'),
          mc('g11-b31-d1-mc10', 'Phương trình tiếp tuyến của đồ thị hàm số $y = x^2$ tại điểm $M(-1; 1)$ là:', ['$y = -2x - 1$', '$y = -2x + 1$', '$y = 2x + 3$', '$y = -x$'], 0, 'Ta có $y\'(-1) = 2(-1) = -2$. Phương trình tiếp tuyến tại $M(-1; 1)$ là $y - 1 = -2(x + 1) \\iff y = -2x - 1$.'),
          mc('g11-b31-d1-mc11', 'Phương trình tiếp tuyến của đồ thị hàm số $y = x^3$ tại điểm có hoành độ $x_0 = 1$ là:', ['$y = 3x - 2$', '$y = 3x + 2$', '$y = x$', '$y = 3x - 1$'], 0, 'Với $x_0 = 1 \\Rightarrow y_0 = 1$. Bằng định nghĩa ta có $f\'(x) = 3x^2 \\Rightarrow f\'(1) = 3$. Phương trình tiếp tuyến là $y - 1 = 3(x - 1) \\iff y = 3x - 2$.'),
          mc('g11-b31-d1-mc12', 'Cho hàm số $f(x) = \\dfrac{1}{x}$. Đạo hàm của hàm số tại điểm $x_0 = 2$ bằng:', ['$-\\dfrac{1}{4}$', '$\\dfrac{1}{4}$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$'], 0, '$f\'(2) = \\lim_{x \\to 2} \\dfrac{\\frac{1}{x} - \\frac{1}{2}}{x - 2} = \\lim_{x \\to 2} \\dfrac{2 - x}{2x(x - 2)} = \\lim_{x \\to 2} \\dfrac{-1}{2x} = -\\dfrac{1}{4}$.'),
          tf('g11-b31-d1-tf1', 'Cho hàm số $f(x) = x^2 - 4x + 3$ có đồ thị là parabol $(P)$.', [
            'Với mọi $x_0 \\in \\mathbb{R}$, đạo hàm của hàm số tại $x_0$ là $f\'(x_0) = 2x_0 - 4$.',
            'Tại điểm có hoành độ $x_0 = 2$, tiếp tuyến của $(P)$ song song với trục hoành $Ox$.',
            'Hệ số góc của tiếp tuyến với $(P)$ tại điểm $M(3; 0)$ bằng $2$.',
            'Phương trình tiếp tuyến của $(P)$ tại điểm $M(3; 0)$ là $y = 2x - 6$.'
          ], [true, true, true, true], 'a) $f\'(x_0) = 2x_0 - 4$. b) $f\'(2) = 0, f(2) = -1 \\ne 0$ nên tiếp tuyến $y = -1 \\parallel Ox$. c) $f\'(3) = 2$. d) $y - 0 = 2(x - 3) \\iff y = 2x - 6$.'),
          tf('g11-b31-d1-tf2', 'Một vật rơi tự do theo phương thẳng đứng có phương trình quãng đường $s(t) = 4{,}9t^2$ (trong đó $t$ tính bằng giây, $s$ tính bằng mét).', [
            'Quãng đường vật rơi được sau $2$ giây đầu tiên là $19{,}6\\text{ m}$.',
            'Vận tốc trung bình của vật trong khoảng thời gian từ $t = 1\\text{ s}$ đến $t = 2\\text{ s}$ là $14{,}7\\text{ m/s}$.',
            'Vận tốc tức thời của vật tại thời điểm $t_0$ là $v(t_0) = s\'(t_0) = 9{,}8t_0$ (m/s).',
            'Vận tốc tức thời của vật tại thời điểm $t_0 = 3$ giây là $29{,}4\\text{ m/s}$.'
          ], [true, true, true, true], 'a) $s(2) = 4{,}9 \\cdot 4 = 19{,}6\\text{ m}$. b) $\\dfrac{s(2) - s(1)}{2 - 1} = 19{,}6 - 4{,}9 = 14{,}7\\text{ m/s}$. c) $s\'(t_0) = 9{,}8t_0$. d) $v(3) = 9{,}8 \\cdot 3 = 29{,}4\\text{ m/s}$.'),
          tf('g11-b31-d1-tf3', 'Xét tính đúng sai của các mệnh đề về định nghĩa và ý nghĩa của đạo hàm:', [
            'Nếu hàm số $y = f(x)$ có đạo hàm tại điểm $x_0$ thì nó liên tục tại điểm $x_0$.',
            'Mọi hàm số liên tục tại điểm $x_0$ đều có đạo hàm tại điểm $x_0$.',
            'Nếu tiếp tuyến của đồ thị hàm số $y = f(x)$ tại điểm $M(x_0; f(x_0))$ vuông góc với đường thẳng $y = -\\dfrac{1}{3}x + 1$ thì $f\'(x_0) = 3$.',
            'Nếu tiếp tuyến tại $M(x_0; f(x_0))$ tạo với chiều dương trục $Ox$ một góc $45^\\circ$ thì $f\'(x_0) = 1$.'
          ], [true, false, true, true], 'a) Đúng (SGK trang 83). b) Sai (ví dụ $f(x) = |x|$ liên tục tại $x = 0$ nhưng không có đạo hàm tại $x = 0$). c) Đúng vì $k \\cdot (-1/3) = -1 \\Rightarrow k = 3$. d) Đúng vì $k = \\tan 45^\\circ = 1$.'),
          tf('g11-b31-d1-tf4', 'Cho hàm số $f(x) = x^3 - 3x + 1$ có đồ thị $(C)$.', [
            'Đạo hàm của hàm số tại điểm $x$ bất kì là $f\'(x) = 3x^2 - 3$.',
            'Hệ số góc của tiếp tuyến với $(C)$ tại giao điểm của $(C)$ với trục tung bằng $-3$.',
            'Phương trình tiếp tuyến của $(C)$ tại điểm $A(0; 1)$ là $y = -3x + 1$.',
            'Có đúng 2 điểm trên đồ thị $(C)$ mà tiếp tuyến tại đó có hệ số góc bằng $9$.'
          ], [true, true, true, true], 'a) Đúng. b, c) Giao điểm với $Oy$ là $A(0; 1)$, $f\'(0) = -3 \\Rightarrow y = -3x + 1$. d) $3x^2 - 3 = 9 \\iff x^2 = 4 \\iff x = \\pm 2$ (2 điểm).'),
          sa('g11-b31-d1-sa1', 'Tính đạo hàm của hàm số $f(x) = 2x^2 + 3x - 1$ tại điểm $x_0 = 2$.', 11, '$f\'(x) = 4x + 3 \\Rightarrow f\'(2) = 4 \\cdot 2 + 3 = 11$.'),
          sa('g11-b31-d1-sa2', 'Một chất điểm chuyển động có phương trình quãng đường $s(t) = t^3 + 3t$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính vận tốc tức thời của chất điểm tại thời điểm $t_0 = 2$ giây (đơn vị: m/s).', 15, '$v(t) = s\'(t) = 3t^2 + 3 \\Rightarrow v(2) = 3 \\cdot 4 + 3 = 15\\text{ m/s}$.'),
          sa('g11-b31-d1-sa3', 'Cho đồ thị $(C)$ của hàm số $y = x^2 - 3x + 5$. Tiếp tuyến của $(C)$ tại điểm có hoành độ $x_0 = 4$ đi qua điểm $A(5; m)$. Tìm giá trị của $m$.', 14, 'Ta có $y(4) = 16 - 12 + 5 = 9$ và $y\'(x) = 2x - 3 \\Rightarrow y\'(4) = 5$. Phương trình tiếp tuyến là $y - 9 = 5(x - 4) \\iff y = 5x - 11$. Với $x = 5 \\Rightarrow m = 5 \\cdot 5 - 11 = 14$.'),
          sa('g11-b31-d1-sa4', 'Biết tiếp tuyến của parabol $y = x^2 + 2x$ tại điểm $M(x_0; y_0)$ có hệ số góc bằng $6$. Tìm hoành độ $x_0$ của tiếp điểm $M$.', 2, 'Ta có $y\'(x_0) = 2x_0 + 2 = 6 \\iff x_0 = 2$.'),
          sa('g11-b31-d1-sa5', 'Cho hàm số $f(x) = \\sqrt{x}$. Tính giá trị của $f\'(4)$ (viết dưới dạng số thập phân).', 0.25, 'Bằng định nghĩa: $f\'(4) = \\lim_{x \\to 4} \\dfrac{\\sqrt{x} - 2}{x - 4} = \\lim_{x \\to 4} \\dfrac{1}{\\sqrt{x} + 2} = \\dfrac{1}{4} = 0{,}25$.'),
          sa('g11-b31-d1-sa6', 'Cho hàm số $y = f(x)$ có đạo hàm tại $x_0 = 1$ thỏa mãn $f(1) = 2$ và $f\'(1) = 5$. Tính giá trị của giới hạn $\\lim_{\\Delta x \\to 0} \\dfrac{f(1 + 3\\Delta x) - f(1)}{\\Delta x}$.', 15, '$\\lim_{\\Delta x \\to 0} 3 \\cdot \\dfrac{f(1 + 3\\Delta x) - f(1)}{3\\Delta x} = 3 f\'(1) = 3 \\cdot 5 = 15$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-31-de-2',
        'Đề ôn số 2 — Bài 31. Định nghĩa và ý nghĩa của đạo hàm',
        'Đề ôn tập số 2 nâng cao kỹ năng viết phương trình tiếp tuyến và vận dụng ý nghĩa vật lí, hình học của đạo hàm.',
        [
          mc('g11-b31-d2-mc1', 'Cho hàm số $y = f(x)$ có đạo hàm tại điểm $x_0$. Giới hạn $\\lim_{h \\to 0} \\dfrac{f(x_0 + 2h) - f(x_0)}{h}$ bằng:', ['$f\'(x_0)$', '$2f\'(x_0)$', '$\\dfrac{1}{2}f\'(x_0)$', '$f\'(2x_0)$'], 1, 'Ta có $\\lim_{h \\to 0} 2 \\cdot \\dfrac{f(x_0 + 2h) - f(x_0)}{2h} = 2f\'(x_0)$.'),
          mc('g11-b31-d2-mc2', 'Hàm số nào sau đây KHÔNG có đạo hàm tại điểm $x_0 = 0$?', ['$y = x^2$', '$y = x^3$', '$y = |x|$', '$y = 2x + 1$'], 2, 'Hàm số $y = |x|$ có giới hạn phải $\\lim_{x \\to 0^+} \\dfrac{|x|}{x} = 1$ và giới hạn trái $\\lim_{x \\to 0^-} \\dfrac{|x|}{x} = -1$ khác nhau nên không có đạo hàm tại $x_0 = 0$.'),
          mc('g11-b31-d2-mc3', 'Tiếp tuyến của đồ thị hàm số $y = x^3 - 3x^2 + 2$ tại điểm có hoành độ $x_0 = -1$ có hệ số góc bằng:', ['$9$', '$-9$', '$3$', '$-2$'], 0, 'Ta có $y\'(x) = 3x^2 - 6x \\Rightarrow y\'(-1) = 3(-1)^2 - 6(-1) = 9$.'),
          mc('g11-b31-d2-mc4', 'Phương trình tiếp tuyến của đồ thị hàm số $y = \\dfrac{2}{x}$ tại điểm có hoành độ $x_0 = 1$ là:', ['$y = -2x + 4$', '$y = -2x$', '$y = 2x$', '$y = -2x + 2$'], 0, 'Với $x_0 = 1 \\Rightarrow y_0 = 2$. Bằng định nghĩa $y\'(x) = -\\dfrac{2}{x^2} \\Rightarrow y\'(1) = -2$. Tiếp tuyến: $y - 2 = -2(x - 1) \\iff y = -2x + 4$.'),
          mc('g11-b31-d2-mc5', 'Tiếp tuyến của parabol $(P): y = x^2 - 4x + 5$ song song với đường thẳng $d: y = 2x + 1$ có phương trình là:', ['$y = 2x - 4$', '$y = 2x + 4$', '$y = 2x - 2$', '$y = 2x - 3$'], 0, 'Tiếp tuyến song song với $d$ nên có hệ số góc $k = 2 \\iff 2x_0 - 4 = 2 \\iff x_0 = 3 \\Rightarrow y_0 = 2$. Phương trình tiếp tuyến: $y - 2 = 2(x - 3) \\iff y = 2x - 4$.'),
          mc('g11-b31-d2-mc6', 'Tiếp tuyến của parabol $(P): y = x^2 + 1$ vuông góc với đường thẳng $d: x + 4y - 5 = 0$ có tiếp điểm là:', ['$M(2; 5)$', '$M(-2; 5)$', '$M(1; 2)$', '$M(4; 17)$'], 0, 'Đường thẳng $d: y = -\\dfrac{1}{4}x + \\dfrac{5}{4}$ có hệ số góc $k_d = -\\dfrac{1}{4}$. Tiếp tuyến vuông góc với $d$ nên có hệ số góc $k = 4 \\iff 2x_0 = 4 \\iff x_0 = 2 \\Rightarrow y_0 = 5$, tiếp điểm $M(2; 5)$.'),
          mc('g11-b31-d2-mc7', 'Một vật chuyển động thẳng theo phương trình $s(t) = 12t - t^2$ ($t$ tính bằng giây, $s$ tính bằng mét). Tại thời điểm nào thì vật dừng lại (vận tốc tức thời bằng $0$)?', ['$t = 6\\text{ s}$', '$t = 12\\text{ s}$', '$t = 3\\text{ s}$', '$t = 4\\text{ s}$'], 0, '$v(t) = s\'(t) = 12 - 2t = 0 \\iff t = 6\\text{ s}$.'),
          mc('g11-b31-d2-mc8', 'Với chuyển động $s(t) = 12t - t^2$ ở câu trên, quãng đường vật đi được từ lúc bắt đầu chuyển động ($t = 0$) đến lúc dừng lại ($t = 6\\text{ s}$) bằng:', ['$36\\text{ m}$', '$72\\text{ m}$', '$24\\text{ m}$', '$12\\text{ m}$'], 0, '$s(6) = 12 \\cdot 6 - 6^2 = 72 - 36 = 36\\text{ m}$.'),
          mc('g11-b31-d2-mc9', 'Phương trình tiếp tuyến của đồ thị hàm số $y = \\sqrt{x}$ tại điểm $M(9; 3)$ là:', ['$y = \\dfrac{1}{6}x + \\dfrac{3}{2}$', '$y = \\dfrac{1}{3}x$', '$y = \\dfrac{1}{6}x - \\dfrac{3}{2}$', '$y = \\dfrac{1}{2}x - \\dfrac{3}{2}$'], 0, 'Ta có $y\'(x) = \\dfrac{1}{2\\sqrt{x}} \\Rightarrow y\'(9) = \\dfrac{1}{6}$. Phương trình tiếp tuyến: $y - 3 = \\dfrac{1}{6}(x - 9) \\iff y = \\dfrac{1}{6}x + \\dfrac{3}{2}$.'),
          mc('g11-b31-d2-mc10', 'Cho hàm số $f(x)$ thỏa mãn $\\lim_{x \\to 1} \\dfrac{f(x) - 3}{x - 1} = 4$. Phương trình tiếp tuyến của đồ thị hàm số $y = f(x)$ tại điểm có hoành độ $x_0 = 1$ là:', ['$y = 4x - 1$', '$y = 4x + 1$', '$y = 3x + 1$', '$y = 4x - 3$'], 0, 'Vì giới hạn hữu hạn khi $x \\to 1$ nên tử thức phải tiến tới $0$, tức $f(1) = 3$, và $f\'(1) = 4$. Phương trình tiếp tuyến: $y - 3 = 4(x - 1) \\iff y = 4x - 1$.'),
          mc('g11-b31-d2-mc11', 'Chi phí sản xuất $x$ đơn vị sản phẩm của một nhà máy được cho bởi $C(x) = 0{,}02x^2 + 5x + 100$ (triệu đồng). Tốc độ tăng chi phí tức thời (chi phí cận biên $C\'(x)$) khi sản xuất ở mức $x = 50$ sản phẩm là:', ['$7\\text{ triệu đồng/sản phẩm}$', '$6\\text{ triệu đồng/sản phẩm}$', '$5\\text{ triệu đồng/sản phẩm}$', '$9\\text{ triệu đồng/sản phẩm}$'], 0, 'Ta có $C\'(x) = 0{,}04x + 5 \\Rightarrow C\'(50) = 0{,}04 \\cdot 50 + 5 = 7$ (triệu đồng/sản phẩm).'),
          mc('g11-b31-d2-mc12', 'Số tiếp tuyến của đồ thị hàm số $y = x^3 - 3x$ song song với trục hoành $Ox$ là:', ['$0$', '$1$', '$2$', '$3$'], 2, '$y\'(x) = 3x^2 - 3 = 0 \\iff x = \\pm 1$. Với $x = 1 \\Rightarrow y = -2 \\ne 0$; với $x = -1 \\Rightarrow y = 2 \\ne 0$. Cả hai tiếp tuyến $y = -2$ và $y = 2$ đều song song với $Ox$.'),
          tf('g11-b31-d2-tf1', 'Cho đồ thị $(C)$ của hàm số $y = f(x) = -x^2 + 4x - 1$.', [
            'Đạo hàm của hàm số tại điểm $x_0$ là $f\'(x_0) = -2x_0 + 4$.',
            'Tại đỉnh $I(2; 3)$ của parabol $(C)$, tiếp tuyến có hệ số góc bằng $0$.',
            'Phương trình tiếp tuyến của $(C)$ tại giao điểm của $(C)$ với trục tung là $y = 4x - 1$.',
            'Tiếp tuyến của $(C)$ tại điểm có hoành độ $x_0 = 3$ tạo với hai trục tọa độ một tam giác có diện tích bằng $16$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) Với $x_0 = 3 \\Rightarrow y_0 = 2, f\'(3) = -2 \\Rightarrow$ tiếp tuyến $d: y = -2x + 8$ cắt $Ox$ tại $(4; 0)$ và cắt $Oy$ tại $(0; 8)$, diện tích tam giác bằng $\\dfrac{1}{2} \\cdot 4 \\cdot 8 = 16$.'),
          tf('g11-b31-d2-tf2', 'Một viên đạn được bắn thẳng đứng lên trên từ mặt đất với phương trình độ cao $h(t) = 40t - 5t^2$ ($t$ tính bằng giây, $h$ tính bằng mét).', [
            'Vận tốc tức thời của viên đạn tại thời điểm $t$ là $v(t) = h\'(t) = 40 - 10t$ (m/s).',
            'Vận tốc ban đầu của viên đạn tại thời điểm $t = 0$ là $40\\text{ m/s}$.',
            'Viên đạn đạt độ cao lớn nhất tại thời điểm $t = 4$ giây.',
            'Độ cao lớn nhất mà viên đạn đạt được là $80\\text{ m}$.'
          ], [true, true, true, true], 'Khi đạt độ cao lớn nhất thì $v(t) = 40 - 10t = 0 \\iff t = 4\\text{ s}$, và $h_{\\max} = h(4) = 40 \\cdot 4 - 5 \\cdot 16 = 80\\text{ m}$.'),
          tf('g11-b31-d2-tf3', 'Cho hàm số $f(x) = \\dfrac{1}{x + 1}$ có đồ thị $(H)$.', [
            'Bằng định nghĩa, đạo hàm của hàm số tại $x_0 \\ne -1$ là $f\'(x_0) = -\\dfrac{1}{(x_0 + 1)^2}$.',
            'Hệ số góc của tiếp tuyến với $(H)$ tại mọi điểm thuộc $(H)$ luôn là số âm.',
            'Phương trình tiếp tuyến của $(H)$ tại điểm $A(0; 1)$ là $y = -x + 1$.',
            'Có đúng 2 tiếp tuyến của $(H)$ có hệ số góc bằng $-\\dfrac{1}{4}$.'
          ], [true, true, true, true], 'd) $-\\dfrac{1}{(x_0 + 1)^2} = -\\dfrac{1}{4} \\iff (x_0 + 1)^2 = 4 \\iff x_0 = 1$ hoặc $x_0 = -3$ (2 tiếp tuyến).'),
          tf('g11-b31-d2-tf4', 'Cho hàm số $f(x) = \\begin{cases} x^2 + 1 & \\text{khi } x \\ge 1 \\\\ 2x & \\text{khi } x < 1 \\end{cases}$.', [
            'Giá trị của hàm số tại $x_0 = 1$ là $f(1) = 2$.',
            'Hàm số liên tục tại điểm $x_0 = 1$.',
            '$\\lim_{x \\to 1^+} \\dfrac{f(x) - f(1)}{x - 1} = 2$ và $\\lim_{x \\to 1^-} \\dfrac{f(x) - f(1)}{x - 1} = 2$.',
            'Hàm số có đạo hàm tại điểm $x_0 = 1$ và $f\'(1) = 2$.'
          ], [true, true, true, true], 'Vì giới hạn trái và phải của tỉ số $\\dfrac{f(x) - f(1)}{x - 1}$ khi $x \\to 1$ đều bằng $2$ nên hàm số khả vi tại $x_0 = 1$ và $f\'(1) = 2$.'),
          sa('g11-b31-d2-sa1', 'Tiếp tuyến của đồ thị hàm số $y = x^3 - 2x + 1$ tại điểm $M(1; 0)$ có hệ số góc bằng bao nhiêu?', 1, '$y\'(x) = 3x^2 - 2 \\Rightarrow k = y\'(1) = 3 - 2 = 1$.'),
          sa('g11-b31-d2-sa2', 'Gọi $y = kx + b$ là phương trình tiếp tuyến của parabol $y = x^2 - 3x + 4$ tại điểm có hoành độ $x_0 = 3$. Tính giá trị của $k + b$.', -2, 'Với $x_0 = 3 \\Rightarrow y_0 = 4, k = y\'(3) = 2 \\cdot 3 - 3 = 3$. Phương trình tiếp tuyến: $y - 4 = 3(x - 3) \\iff y = 3x - 5 \\Rightarrow k = 3, b = -5 \\Rightarrow k + b = -2$.'),
          sa('g11-b31-d2-sa3', 'Một chất điểm chuyển động theo phương trình $s(t) = t^3 - 3t^2 + 10t + 2$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính vận tốc nhỏ nhất của chất điểm trong quá trình chuyển động (đơn vị: m/s).', 7, '$v(t) = s\'(t) = 3t^2 - 6t + 10 = 3(t - 1)^2 + 7 \\ge 7\\text{ m/s}$ (đạt tại $t = 1\\text{ s}$).'),
          sa('g11-b31-d2-sa4', 'Tìm hoành độ tiếp điểm $x_0 > 0$ của tiếp tuyến với đồ thị hàm số $y = x^3 + 1$, biết tiếp tuyến đó vuông góc với đường thẳng $d: x + 12y - 3 = 0$.', 2, 'Tiếp tuyến vuông góc với $d$ ($k_d = -\\dfrac{1}{12}$) nên có hệ số góc $k = 12 \\iff 3x_0^2 = 12 \\iff x_0^2 = 4$. Vì $x_0 > 0$ nên $x_0 = 2$.'),
          sa('g11-b31-d2-sa5', 'Cho hàm số $y = f(x)$ có tiếp tuyến tại điểm có hoành độ $x_0 = 2$ là đường thẳng $y = 3x - 1$. Tính giá trị của biểu thức $T = f(2) + f\'(2)$.', 8, 'Vì điểm tiếp xúc thuộc tiếp tuyến nên $f(2) = 3 \\cdot 2 - 1 = 5$, và hệ số góc $f\'(2) = 3$. Vậy $T = 5 + 3 = 8$.'),
          sa('g11-b31-d2-sa6', 'Tiếp tuyến của đồ thị hàm số $y = \\dfrac{4}{x}$ tại điểm $M(2; 2)$ cắt trục hoành tại điểm $A$ và cắt trục tung tại điểm $B$. Tính diện tích tam giác $OAB$ ($O$ là gốc tọa độ).', 8, 'Ta có $y\'(x) = -\\dfrac{4}{x^2} \\Rightarrow y\'(2) = -1$. Tiếp tuyến tại $M(2; 2)$ là $y - 2 = -1(x - 2) \\iff y = -x + 4$, cắt $Ox$ tại $A(4; 0)$ và $Oy$ tại $B(0; 4) \\Rightarrow S_{\\triangle OAB} = \\dfrac{1}{2} \\cdot 4 \\cdot 4 = 8$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 32. CÁC QUY TẮC TÍNH ĐẠO HÀM
  // =========================================================================
  {
    id: 'g11-bai-32',
    chapterId: 'g11-c9',
    title: 'Bài 32. Các quy tắc tính đạo hàm',
    description: 'Bảng đạo hàm của các hàm số sơ cấp cơ bản (lũy thừa, căn thức, lượng giác, mũ, lôgarit), quy tắc đạo hàm của tổng, hiệu, tích, thương và đạo hàm của hàm số hợp.',
    pageRange: 'Trang 88 – 94 (Tập 2)',
    keyTopics: [
      'Đạo hàm hàm sơ cấp: $(x^n)\' = nx^{n-1}$, $(\\sqrt{x})\' = \\dfrac{1}{2\\sqrt{x}}$, $(\\sin x)\' = \\cos x$, $(\\cos x)\' = -\\sin x$, $(\\tan x)\' = \\dfrac{1}{\\cos^2 x}$, $(\\cot x)\' = -\\dfrac{1}{\\sin^2 x}$',
      'Đạo hàm hàm số mũ và lôgarit: $(e^x)\' = e^x$, $(a^x)\' = a^x \\ln a$, $(\\ln x)\' = \\dfrac{1}{x}$, $(\\log_a x)\' = \\dfrac{1}{x \\ln a}$',
      'Quy tắc tổng, hiệu, tích, thương: $(u \\pm v)\' = u\' \\pm v\'$, $(uv)\' = u\'v + uv\'$, $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$ và đạo hàm hàm hợp $y\'_x = y\'_u \\cdot u\'_x$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-32-de-1',
        'Đề ôn số 1 — Bài 32. Các quy tắc tính đạo hàm',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 32 (trang 88–94 Tập 2).',
        [
          mc('g11-b32-d1-mc1', 'Với $n \\in \\mathbb{N}^*, n \\ge 2$, đạo hàm của hàm số $y = x^n$ trên $\\mathbb{R}$ là:', ['$y\' = x^{n-1}$', '$y\' = nx^{n-1}$', '$y\' = (n-1)x^n$', '$y\' = nx^{n+1}$'], 1, 'Theo công thức SGK trang 88: $(x^n)\' = nx^{n-1}$.'),
          mc('g11-b32-d1-mc2', 'Trên khoảng $(0; +\\infty)$, đạo hàm của hàm số $y = \\sqrt{x}$ là:', ['$y\' = \\dfrac{1}{\\sqrt{x}}$', '$y\' = \\dfrac{1}{2\\sqrt{x}}$', '$y\' = 2\\sqrt{x}$', '$y\' = -\\dfrac{1}{2\\sqrt{x}}$'], 1, 'Theo công thức SGK trang 88: $(\\sqrt{x})\' = \\dfrac{1}{2\\sqrt{x}}$ với $x > 0$.'),
          mc('g11-b32-d1-mc3', 'Khẳng định nào sau đây là SAI?', ['$(\\sin x)\' = \\cos x$', '$(\\cos x)\' = \\sin x$', '$(\\tan x)\' = \\dfrac{1}{\\cos^2 x}$', '$(\\cot x)\' = -\\dfrac{1}{\\sin^2 x}$'], 1, 'Theo bảng đạo hàm lượng giác SGK trang 89: $(\\cos x)\' = -\\sin x$, nên khẳng định "$(\\cos x)\' = \\sin x$" là sai.'),
          mc('g11-b32-d1-mc4', 'Đạo hàm của hàm số $y = a^x$ ($0 < a \\ne 1$) trên $\\mathbb{R}$ là:', ['$y\' = a^x$', '$y\' = a^x \\ln a$', '$y\' = \\dfrac{a^x}{\\ln a}$', '$y\' = x a^{x-1}$'], 1, 'Theo SGK trang 90: $(a^x)\' = a^x \\ln a$, và đặc biệt $(e^x)\' = e^x$.'),
          mc('g11-b32-d1-mc5', 'Trên khoảng $(0; +\\infty)$, đạo hàm của hàm số $y = \\log_a x$ ($0 < a \\ne 1$) là:', ['$y\' = \\dfrac{1}{x}$', '$y\' = \\dfrac{\\ln a}{x}$', '$y\' = \\dfrac{1}{x \\ln a}$', '$y\' = \\dfrac{1}{a \\ln x}$'], 2, 'Theo SGK trang 90: $(\\log_a x)\' = \\dfrac{1}{x \\ln a}$, và đặc biệt $(\\ln x)\' = \\dfrac{1}{x}$.'),
          mc('g11-b32-d1-mc6', 'Cho hai hàm số $u = u(x)$ và $v = v(x)$ có đạo hàm trên khoảng $J$ và $v(x) \\ne 0$. Công thức đạo hàm của một thương $\\left(\\dfrac{u}{v}\\right)\'$ là:', ['$\\dfrac{u\'}{v\'}$', '$\\dfrac{u\'v + uv\'}{v^2}$', '$\\dfrac{u\'v - uv\'}{v^2}$', '$\\dfrac{uv\' - u\'v}{v^2}$'], 2, 'Theo Định lí SGK trang 91: $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$.'),
          mc('g11-b32-d1-mc7', 'Đạo hàm của hàm số $y = x^4 - 3x^2 + 2x - 5$ là:', ['$y\' = 4x^3 - 6x + 2$', '$y\' = 4x^3 - 3x + 2$', '$y\' = 4x^3 - 6x - 5$', '$y\' = x^3 - 6x + 2$'], 0, '$y\' = (x^4)\' - 3(x^2)\' + 2(x)\' - (5)\' = 4x^3 - 6x + 2$.'),
          mc('g11-b32-d1-mc8', 'Đạo hàm của hàm số $y = \\dfrac{2x + 1}{x - 1}$ ($x \\ne 1$) là:', ['$y\' = \\dfrac{-3}{(x - 1)^2}$', '$y\' = \\dfrac{3}{(x - 1)^2}$', '$y\' = \\dfrac{-1}{(x - 1)^2}$', '$y\' = \\dfrac{1}{(x - 1)^2}$'], 0, '$y\' = \\dfrac{2(x - 1) - 1(2x + 1)}{(x - 1)^2} = \\dfrac{-3}{(x - 1)^2}$.'),
          mc('g11-b32-d1-mc9', 'Đạo hàm của hàm số $y = \\sin 2x$ là:', ['$y\' = \\cos 2x$', '$y\' = 2\\cos 2x$', '$y\' = -2\\cos 2x$', '$y\' = \\dfrac{1}{2}\\cos 2x$'], 1, 'Áp dụng quy tắc đạo hàm hàm hợp $(\\sin u)\' = u\' \\cos u$: $(\\sin 2x)\' = (2x)\' \\cos 2x = 2\\cos 2x$.'),
          mc('g11-b32-d1-mc10', 'Đạo hàm của hàm số $y = e^{2x + 1}$ là:', ['$y\' = e^{2x + 1}$', '$y\' = 2e^{2x + 1}$', '$y\' = (2x + 1)e^{2x}$', '$y\' = \\dfrac{1}{2}e^{2x + 1}$'], 1, 'Áp dụng công thức $(e^u)\' = u\' e^u$: $(e^{2x + 1})\' = (2x + 1)\' e^{2x + 1} = 2e^{2x + 1}$.'),
          mc('g11-b32-d1-mc11', 'Trên khoảng $(0; +\\infty)$, đạo hàm của hàm số $y = x \\ln x$ là:', ['$y\' = 1$', '$y\' = \\ln x + 1$', '$y\' = \\ln x$', '$y\' = \\dfrac{1}{x}$'], 1, 'Áp dụng quy tắc đạo hàm của tích: $y\' = (x)\' \\ln x + x (\\ln x)\' = 1 \\cdot \\ln x + x \\cdot \\dfrac{1}{x} = \\ln x + 1$.'),
          mc('g11-b32-d1-mc12', 'Đạo hàm của hàm số $y = \\sqrt{x^2 + 1}$ là:', ['$y\' = \\dfrac{1}{2\\sqrt{x^2 + 1}}$', '$y\' = \\dfrac{x}{\\sqrt{x^2 + 1}}$', '$y\' = \\dfrac{2x}{\\sqrt{x^2 + 1}}$', '$y\' = \\dfrac{1}{\\sqrt{x^2 + 1}}$'], 1, 'Áp dụng công thức $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$: $y\' = \\dfrac{(x^2 + 1)\'}{2\\sqrt{x^2 + 1}} = \\dfrac{2x}{2\\sqrt{x^2 + 1}} = \\dfrac{x}{\\sqrt{x^2 + 1}}$.'),
          tf('g11-b32-d1-tf1', 'Cho hàm số $f(x) = x^3 - 3x^2 - 9x + 5$.', [
            'Đạo hàm của hàm số là $f\'(x) = 3x^2 - 6x - 9$.',
            'Giá trị của $f\'(0)$ bằng $-9$.',
            'Phương trình $f\'(x) = 0$ có hai nghiệm là $x = -1$ và $x = 3$.',
            'Tập nghiệm của bất phương trình $f\'(x) < 0$ là khoảng $(-1; 3)$.'
          ], [true, true, true, true], '$f\'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$, nên $f\'(x) = 0 \\iff x = -1$ hoặc $x = 3$, và $f\'(x) < 0 \\iff x \\in (-1; 3)$.'),
          tf('g11-b32-d1-tf2', 'Xét tính đúng sai của các công thức tính đạo hàm hàm số hợp sau (trên tập xác định tương ứng):', [
            'Nếu $y = (2x - 1)^5$ thì $y\' = 10(2x - 1)^4$.',
            'Nếu $y = \\cos(3x + 1)$ thì $y\' = -3\\sin(3x + 1)$.',
            'Nếu $y = \\ln(x^2 + 1)$ thì $y\' = \\dfrac{2x}{x^2 + 1}$.',
            'Nếu $y = 2^{x^2}$ thì $y\' = 2x \\cdot 2^{x^2}$.'
          ], [true, true, true, false], 'a, b, c) Đúng. d) Sai vì $(2^{x^2})\' = (x^2)\' \\cdot 2^{x^2} \\ln 2 = 2x \\cdot 2^{x^2} \\ln 2$ (thiếu thừa số $\\ln 2$).'),
          tf('g11-b32-d1-tf3', 'Cho hàm số $f(x) = x e^x$.', [
            'Đạo hàm của hàm số là $f\'(x) = (x + 1)e^x$.',
            'Giá trị của $f\'(0)$ bằng $1$.',
            'Phương trình $f\'(x) = 0$ có nghiệm duy nhất $x = -1$.',
            'Với mọi $x \\in \\mathbb{R}$, ta luôn có $f\'(x) - f(x) = e^x$.'
          ], [true, true, true, true], '$f\'(x) = (x)\'e^x + x(e^x)\' = e^x + xe^x = (x + 1)e^x$, nên $f\'(x) - f(x) = e^x$ và $f\'(x) = 0 \\iff x = -1$.'),
          tf('g11-b32-d1-tf4', 'Cho hàm số $f(x) = \\sin^2 x$.', [
            'Đạo hàm của hàm số là $f\'(x) = 2\\sin x \\cos x = \\sin 2x$.',
            'Giá trị của $f\'\\left(\\dfrac{\\pi}{4}\\right)$ bằng $1$.',
            'Nếu $g(x) = \\cos^2 x$ thì $g\'(x) = -\\sin 2x$.',
            'Với mọi $x \\in \\mathbb{R}$, tổng $f\'(x) + g\'(x) = 0$.'
          ], [true, true, true, true], 'Vì $f(x) + g(x) = \\sin^2 x + \\cos^2 x = 1$ (hằng số) nên $f\'(x) + g\'(x) = (1)\' = 0$.'),
          sa('g11-b32-d1-sa1', 'Cho hàm số $f(x) = x^3 - 2x^2 + 5x - 1$. Tính giá trị của $f\'(2)$.', 9, '$f\'(x) = 3x^2 - 4x + 5 \\Rightarrow f\'(2) = 3 \\cdot 4 - 4 \\cdot 2 + 5 = 9$.'),
          sa('g11-b32-d1-sa2', 'Cho hàm số $f(x) = \\dfrac{x + 2}{x - 1}$. Tính giá trị của $f\'(2)$.', -3, '$f\'(x) = \\dfrac{-3}{(x - 1)^2} \\Rightarrow f\'(2) = -3$.'),
          sa('g11-b32-d1-sa3', 'Cho hàm số $f(x) = \\sqrt{2x + 1}$. Tính giá trị của $f\'(4)$ (làm tròn đến hàng phần trăm).', 0.33, '$f\'(x) = \\dfrac{1}{\\sqrt{2x + 1}} \\Rightarrow f\'(4) = \\dfrac{1}{3} \\approx 0{,}33$.'),
          sa('g11-b32-d1-sa4', 'Cho hàm số $f(x) = \\sin x + \\cos x$. Tính giá trị của $f\'(0)$.', 1, '$f\'(x) = \\cos x - \\sin x \\Rightarrow f\'(0) = \\cos 0 - \\sin 0 = 1$.'),
          sa('g11-b32-d1-sa5', 'Cho hàm số $f(x) = \\ln(x^2 + 3)$. Tính giá trị của $f\'(1)$ (viết dưới dạng số thập phân).', 0.5, '$f\'(x) = \\dfrac{2x}{x^2 + 3} \\Rightarrow f\'(1) = \\dfrac{2}{4} = 0{,}5$.'),
          sa('g11-b32-d1-sa6', 'Tính tổng các nghiệm của phương trình $f\'(x) = 0$ biết $f(x) = x^3 - 6x^2 + 9x + 1$.', 4, '$f\'(x) = 3x^2 - 12x + 9 = 0 \\iff x^2 - 4x + 3 = 0$, có hai nghiệm $x_1 = 1, x_2 = 3$, tổng bằng $4$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-32-de-2',
        'Đề ôn số 2 — Bài 32. Các quy tắc tính đạo hàm',
        'Đề ôn tập số 2 nâng cao kỹ năng tính đạo hàm hàm hợp, hàm lượng giác, mũ, lôgarit và ứng dụng giải phương trình, bất phương trình đạo hàm.',
        [
          mc('g11-b32-d2-mc1', 'Đạo hàm của hàm số $y = \\tan 3x$ (với $\\cos 3x \\ne 0$) là:', ['$y\' = \\dfrac{1}{\\cos^2 3x}$', '$y\' = \\dfrac{3}{\\cos^2 3x}$', '$y\' = -\\dfrac{3}{\\cos^2 3x}$', '$y\' = \\dfrac{3}{\\sin^2 3x}$'], 1, 'Áp dụng công thức $(\\tan u)\' = \\dfrac{u\'}{\\cos^2 u}$: $(\\tan 3x)\' = \\dfrac{3}{\\cos^2 3x}$.'),
          mc('g11-b32-d2-mc2', 'Đạo hàm của hàm số $y = (x^2 - 3x + 2)^4$ là:', ['$y\' = 4(x^2 - 3x + 2)^3$', '$y\' = 4(2x - 3)(x^2 - 3x + 2)^3$', '$y\' = (2x - 3)(x^2 - 3x + 2)^3$', '$y\' = 4(2x - 3)^3$'], 1, 'Áp dụng công thức $(u^4)\' = 4u^3 \\cdot u\' = 4(2x - 3)(x^2 - 3x + 2)^3$.'),
          mc('g11-b32-d2-mc3', 'Đạo hàm của hàm số $y = x^2 e^{-x}$ là:', ['$y\' = 2x e^{-x}$', '$y\' = (2x - x^2)e^{-x}$', '$y\' = (2x + x^2)e^{-x}$', '$y\' = -2x e^{-x}$'], 1, '$y\' = (x^2)\'e^{-x} + x^2(e^{-x})\' = 2xe^{-x} - x^2e^{-x} = (2x - x^2)e^{-x}$.'),
          mc('g11-b32-d2-mc4', 'Trên khoảng $(0; +\\infty)$, đạo hàm của hàm số $y = \\dfrac{\\ln x}{x}$ là:', ['$y\' = \\dfrac{1 - \\ln x}{x^2}$', '$y\' = \\dfrac{1 + \\ln x}{x^2}$', '$y\' = \\dfrac{\\ln x - 1}{x^2}$', '$y\' = \\dfrac{1}{x^2}$'], 0, '$y\' = \\dfrac{(\\ln x)\' \\cdot x - \\ln x \\cdot (x)\'}{x^2} = \\dfrac{\\frac{1}{x} \\cdot x - \\ln x}{x^2} = \\dfrac{1 - \\ln x}{x^2}$.'),
          mc('g11-b32-d2-mc5', 'Đạo hàm của hàm số $y = \\log_2 (3x + 1)$ trên khoảng $\\left(-\\dfrac{1}{3}; +\\infty\\right)$ là:', ['$y\' = \\dfrac{3}{(3x + 1)\\ln 2}$', '$y\' = \\dfrac{1}{(3x + 1)\\ln 2}$', '$y\' = \\dfrac{3}{3x + 1}$', '$y\' = \\dfrac{3\\ln 2}{3x + 1}$'], 0, 'Áp dụng công thức $(\\log_a u)\' = \\dfrac{u\'}{u \\ln a}$: $y\' = \\dfrac{3}{(3x + 1)\\ln 2}$.'),
          mc('g11-b32-d2-mc6', 'Cho hàm số $y = \\dfrac{x^2 + 2x + 2}{x + 1}$ ($x \\ne -1$). Đạo hàm của hàm số là:', ['$y\' = \\dfrac{x^2 + 2x}{(x + 1)^2}$', '$y\' = \\dfrac{x^2 + 2x + 4}{(x + 1)^2}$', '$y\' = \\dfrac{2x + 2}{(x + 1)^2}$', '$y\' = \\dfrac{1}{(x + 1)^2}$'], 0, 'Ta có thể viết $y = x + 1 + \\dfrac{1}{x + 1} \\Rightarrow y\' = 1 - \\dfrac{1}{(x + 1)^2} = \\dfrac{x^2 + 2x}{(x + 1)^2}$.'),
          mc('g11-b32-d2-mc7', 'Tập nghiệm của bất phương trình $f\'(x) \\ge 0$ với $f(x) = \\dfrac{1}{3}x^3 - x^2 - 3x + 2$ là:', ['$[-1; 3]$', '$(-\\infty; -1] \\cup [3; +\\infty)$', '$(-1; 3)$', '$[1; 3]$'], 1, '$f\'(x) = x^2 - 2x - 3 \\ge 0 \\iff x \\le -1$ hoặc $x \\ge 3$.'),
          mc('g11-b32-d2-mc8', 'Cho hai hàm số $f(x)$ và $g(x)$ có đạo hàm tại $x = 1$ thỏa mãn $f(1) = 2, f\'(1) = 3, g(1) = -1, g\'(1) = 4$. Đạo hàm của hàm số $h(x) = f(x) \\cdot g(x)$ tại $x = 1$ bằng:', ['$5$', '$12$', '$-5$', '$11$'], 0, '$h\'(1) = f\'(1)g(1) + f(1)g\'(1) = 3(-1) + 2 \\cdot 4 = 5$.'),
          mc('g11-b32-d2-mc9', 'Đạo hàm của hàm số $y = \\sin^3 x$ là:', ['$y\' = 3\\sin^2 x$', '$y\' = 3\\sin^2 x \\cos x$', '$y\' = 3\\cos^2 x$', '$y\' = -3\\sin^2 x \\cos x$'], 1, 'Áp dụng công thức $(u^3)\' = 3u^2 u\'$ với $u = \\sin x$: $y\' = 3\\sin^2 x \\cos x$.'),
          mc('g11-b32-d2-mc10', 'Phương trình tiếp tuyến của đồ thị hàm số $y = e^x$ tại điểm có hoành độ $x_0 = 0$ là:', ['$y = x + 1$', '$y = x$', '$y = ex + 1$', '$y = x - 1$'], 0, 'Ta có $y(0) = e^0 = 1$ và $y\'(x) = e^x \\Rightarrow y\'(0) = 1$. Phương trình tiếp tuyến là $y - 1 = 1(x - 0) \\iff y = x + 1$.'),
          mc('g11-b32-d2-mc11', 'Phương trình tiếp tuyến của đồ thị hàm số $y = \\ln x$ tại điểm có hoành độ $x_0 = e$ là:', ['$y = \\dfrac{1}{e}x$', '$y = \\dfrac{1}{e}x + 1$', '$y = \\dfrac{1}{e}x - 1$', '$y = ex - e + 1$'], 0, 'Ta có $y(e) = \\ln e = 1$ và $y\'(x) = \\dfrac{1}{x} \\Rightarrow y\'(e) = \\dfrac{1}{e}$. Phương trình tiếp tuyến: $y - 1 = \\dfrac{1}{e}(x - e) \\iff y = \\dfrac{1}{e}x$.'),
          mc('g11-b32-d2-mc12', 'Dân số của một thị trấn sau $t$ năm kể từ năm 2020 được ước tính bởi công thức $P(t) = \\dfrac{26t + 10}{t + 5}$ (nghìn người). Tốc độ tăng dân số tức thời $P\'(t)$ của thị trấn vào năm 2025 ($t = 5$) là:', ['$1{,}2\\text{ nghìn người/năm}$', '$1{,}4\\text{ nghìn người/năm}$', '$2{,}4\\text{ nghìn người/năm}$', '$0{,}8\\text{ nghìn người/năm}$'], 0, 'Ta có $P\'(t) = \\dfrac{26(t + 5) - 1(26t + 10)}{(t + 5)^2} = \\dfrac{120}{(t + 5)^2}$. Với $t = 5 \\Rightarrow P\'(5) = \\dfrac{120}{10^2} = 1{,}2$ (nghìn người/năm).'),
          tf('g11-b32-d2-tf1', 'Cho hàm số $f(x) = \\dfrac{x - 1}{x + 1}$ có đồ thị $(C)$.', [
            'Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{-1\\}$.',
            'Đạo hàm của hàm số là $f\'(x) = \\dfrac{2}{(x + 1)^2}$ với mọi $x \\ne -1$.',
            'Với mọi $x \\ne -1$, ta luôn có $f\'(x) > 0$.',
            'Phương trình tiếp tuyến của đồ thị $(C)$ tại điểm $M(1; 0)$ là $y = \\dfrac{1}{2}x - \\dfrac{1}{2}$.'
          ], [true, true, true, true], '$f\'(1) = \\dfrac{2}{2^2} = \\dfrac{1}{2} \\Rightarrow$ tiếp tuyến tại $M(1; 0)$ là $y = \\dfrac{1}{2}(x - 1) = \\dfrac{1}{2}x - \\dfrac{1}{2}$.'),
          tf('g11-b32-d2-tf2', 'Cho hàm số $f(x) = e^x \\cdot \\sin x$.', [
            'Đạo hàm của hàm số là $f\'(x) = e^x(\\sin x + \\cos x)$.',
            'Giá trị của $f\'(0)$ bằng $1$.',
            'Giá trị của $f\'\\left(\\dfrac{\\pi}{2}\\right)$ bằng $e^{\\pi/2}$.',
            'Phương trình $f\'(x) = 0$ tương đương với $\\tan x = -1$.'
          ], [true, true, true, true], '$f\'(x) = (e^x)\'\\sin x + e^x(\\sin x)\' = e^x(\\sin x + \\cos x)$. Vì $e^x > 0$ nên $f\'(x) = 0 \\iff \\sin x + \\cos x = 0 \\iff \\tan x = -1$.'),
          tf('g11-b32-d2-tf3', 'Cho hàm số $y = \\sqrt{4 - x^2}$ xác định trên đoạn $[-2; 2]$.', [
            'Hàm số có đạo hàm trên khoảng $(-2; 2)$ là $y\' = \\dfrac{-x}{\\sqrt{4 - x^2}}$.',
            'Tại $x = 0$, đạo hàm của hàm số bằng $0$.',
            'Với mọi $x \\in (-2; 2)$, ta luôn có hệ thức $y \\cdot y\' + x = 0$.',
            'Hệ số góc của tiếp tuyến với đồ thị hàm số tại điểm có hoành độ $x_0 = 1$ bằng $-\\dfrac{\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'c) $y \\cdot y\' = \\sqrt{4 - x^2} \\cdot \\dfrac{-x}{\\sqrt{4 - x^2}} = -x \\Rightarrow y \\cdot y\' + x = 0$. d) $y\'(1) = \\dfrac{-1}{\\sqrt{3}} = -\\dfrac{\\sqrt{3}}{3}$.'),
          tf('g11-b32-d2-tf4', 'Một chất điểm dao động điều hòa có phương trình li độ $x(t) = 4\\cos\\left(2\\pi t + \\dfrac{\\pi}{3}\\right)$ (trong đó $t$ tính bằng giây, $x$ tính bằng cm).', [
            'Vận tốc tức thời của chất điểm tại thời điểm $t$ là $v(t) = x\'(t) = -8\\pi \\sin\\left(2\\pi t + \\dfrac{\\pi}{3}\\right)$ (cm/s).',
            'Tại thời điểm $t = 0$, li độ của chất điểm là $x(0) = 2\\text{ cm}$.',
            'Tại thời điểm $t = 0$, vận tốc của chất điểm là $v(0) = -4\\pi\\sqrt{3}\\text{ cm/s}$.',
            'Tốc độ cực đại (giá trị lớn nhất của $|v(t)|$) của chất điểm bằng $8\\pi\\text{ cm/s}$.'
          ], [true, true, true, true], 'Đây là bài toán thực tiễn vật lí SGK Bài 32: $v(t) = x\'(t) = -8\\pi \\sin\\left(2\\pi t + \\dfrac{\\pi}{3}\\right)$, nên $|v(t)|_{\\max} = 8\\pi\\text{ cm/s}$.'),
          sa('g11-b32-d2-sa1', 'Cho hàm số $f(x) = (2x - 3)^4$. Tính giá trị của $f\'(2)$.', 8, '$f\'(x) = 8(2x - 3)^3 \\Rightarrow f\'(2) = 8(1)^3 = 8$.'),
          sa('g11-b32-d2-sa2', 'Cho hàm số $f(x) = x^2 \\ln x$. Tính giá trị của $f\'(e)$ (làm tròn đến hàng phần trăm, biết $e \\approx 2{,}718$).', 8.15, '$f\'(x) = 2x \\ln x + x \\Rightarrow f\'(e) = 2e \\ln e + e = 3e \\approx 8{,}15$.'),
          sa('g11-b32-d2-sa3', 'Cho hàm số $f(x) = \\dfrac{x^2 - 2x + 5}{x - 1}$. Tính tổng các nghiệm của phương trình $f\'(x) = 0$.', 2, '$f\'(x) = \\dfrac{(2x - 2)(x - 1) - (x^2 - 2x + 5)}{(x - 1)^2} = \\dfrac{x^2 - 2x - 3}{(x - 1)^2} = 0 \\iff x^2 - 2x - 3 = 0$, có hai nghiệm $x_1 = -1, x_2 = 3$, tổng bằng $2$.'),
          sa('g11-b32-d2-sa4', 'Cho hàm số $f(x) = \\tan x$. Tính giá trị của $f\'\\left(\\dfrac{\\pi}{3}\\right)$.', 4, '$f\'(x) = \\dfrac{1}{\\cos^2 x} \\Rightarrow f\'\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{(1/2)^2} = 4$.'),
          sa('g11-b32-d2-sa5', 'Cho hàm số $f(x)$ có đạo hàm trên $\\mathbb{R}$ thỏa mãn $f(2) = 3$ và $f\'(2) = 5$. Tính đạo hàm của hàm số $g(x) = [f(x)]^2$ tại điểm $x = 2$.', 30, '$g\'(x) = 2f(x)f\'(x) \\Rightarrow g\'(2) = 2 \\cdot 3 \\cdot 5 = 30$.'),
          sa('g11-b32-d2-sa6', 'Cho hàm số $f(x) = e^{x^2 - 2x}$. Tìm nghiệm của phương trình $f\'(x) = 0$.', 1, '$f\'(x) = (2x - 2)e^{x^2 - 2x} = 0 \\iff 2x - 2 = 0 \\iff x = 1$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 33. ĐẠO HÀM CẤP HAI
  // =========================================================================
  {
    id: 'g11-bai-33',
    chapterId: 'g11-c9',
    title: 'Bài 33. Đạo hàm cấp hai',
    description: 'Định nghĩa đạo hàm cấp hai f\'\'(x) của hàm số và ý nghĩa cơ học của đạo hàm cấp hai (gia tốc tức thời a(t) = s\'\'(t)).',
    pageRange: 'Trang 95 – 96 (Tập 2)',
    keyTopics: [
      'Định nghĩa đạo hàm cấp hai: $f\'\'(x) = [f\'(x)]\'$ (đạo hàm của hàm số $f\'(x)$)',
      'Ý nghĩa cơ học: Gia tốc tức thời của chuyển động $s = s(t)$ tại thời điểm $t_0$ là $a(t_0) = v\'(t_0) = s\'\'(t_0)$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-33-de-1',
        'Đề ôn số 1 — Bài 33. Đạo hàm cấp hai',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 33 (trang 95–96 Tập 2).',
        [
          mc('g11-b33-d1-mc1', 'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x)$ tại mọi $x \\in (a; b)$. Nếu hàm số $y = f\'(x)$ lại có đạo hàm tại $x$ thì đạo hàm đó được gọi là:', ['Đạo hàm của hàm hợp', 'Đạo hàm cấp hai của hàm số $y = f(x)$, kí hiệu $f\'\'(x)$ hoặc $y\'\'$', 'Bình phương đạo hàm $[f\'(x)]^2$', 'Đạo hàm ngược'], 1, 'Theo định nghĩa SGK trang 95: Đạo hàm của hàm số $f\'(x)$ được gọi là đạo hàm cấp hai của hàm số $y = f(x)$, kí hiệu là $f\'\'(x)$ hoặc $y\'\'$.'),
          mc('g11-b33-d1-mc2', 'Một chất điểm chuyển động có phương trình quãng đường $s = s(t)$ theo thời gian $t$. Gia tốc tức thời $a(t_0)$ của chuyển động tại thời điểm $t_0$ bằng:', ['$a(t_0) = s(t_0)$', '$a(t_0) = s\'(t_0)$', '$a(t_0) = s\'\'(t_0)$', '$a(t_0) = [s\'(t_0)]^2$'], 2, 'Theo Ý nghĩa cơ học SGK trang 96: Đạo hàm cấp hai $s\'\'(t_0)$ là gia tốc tức thời của chuyển động tại thời điểm $t_0$.'),
          mc('g11-b33-d1-mc3', 'Đạo hàm cấp hai của hàm số $y = x^3 - 2x^2 + 5x - 1$ là:', ['$y\'\' = 3x^2 - 4x + 5$', '$y\'\' = 6x - 4$', '$y\'\' = 6$', '$y\'\' = 6x - 2$'], 1, 'Ta có $y\' = 3x^2 - 4x + 5 \\Rightarrow y\'\' = (3x^2 - 4x + 5)\' = 6x - 4$.'),
          mc('g11-b33-d1-mc4', 'Đạo hàm cấp hai của hàm số $y = \\sin x$ là:', ['$y\'\' = \\cos x$', '$y\'\' = -\\cos x$', '$y\'\' = -\\sin x$', '$y\'\' = \\sin x$'], 2, 'Ta có $y\' = \\cos x \\Rightarrow y\'\' = (\\cos x)\' = -\\sin x$.'),
          mc('g11-b33-d1-mc5', 'Đạo hàm cấp hai của hàm số $y = \\cos 2x$ là:', ['$y\'\' = -2\\sin 2x$', '$y\'\' = -4\\cos 2x$', '$y\'\' = 4\\cos 2x$', '$y\'\' = -2\\cos 2x$'], 1, 'Ta có $y\' = -2\\sin 2x \\Rightarrow y\'\' = -4\\cos 2x$.'),
          mc('g11-b33-d1-mc6', 'Đạo hàm cấp hai của hàm số $y = e^{3x}$ là:', ['$y\'\' = 3e^{3x}$', '$y\'\' = 6e^{3x}$', '$y\'\' = 9e^{3x}$', '$y\'\' = e^{3x}$'], 2, 'Ta có $y\' = 3e^{3x} \\Rightarrow y\'\' = 9e^{3x}$.'),
          mc('g11-b33-d1-mc7', 'Trên khoảng $(0; +\\infty)$, đạo hàm cấp hai của hàm số $y = \\ln x$ là:', ['$y\'\' = \\dfrac{1}{x}$', '$y\'\' = \\dfrac{1}{x^2}$', '$y\'\' = -\\dfrac{1}{x^2}$', '$y\'\' = -\\dfrac{2}{x^2}$'], 2, 'Ta có $y\' = \\dfrac{1}{x} \\Rightarrow y\'\' = \\left(\\dfrac{1}{x}\\right)\' = -\\dfrac{1}{x^2}$.'),
          mc('g11-b33-d1-mc8', 'Cho hàm số $f(x) = x^4 - 3x^2 + 1$. Giá trị của $f\'\'(2)$ bằng:', ['$42$', '$20$', '$48$', '$36$'], 0, 'Ta có $f\'(x) = 4x^3 - 6x \\Rightarrow f\'\'(x) = 12x^2 - 6 \\Rightarrow f\'\'(2) = 12 \\cdot 4 - 6 = 42$.'),
          mc('g11-b33-d1-mc9', 'Một chất điểm chuyển động thẳng có phương trình $s(t) = t^3 - 3t^2 + 5t$ ($t$ tính bằng giây, $s$ tính bằng mét). Gia tốc tức thời của chất điểm tại thời điểm $t = 3$ giây là:', ['$12\\text{ m/s}^2$', '$14\\text{ m/s}^2$', '$18\\text{ m/s}^2$', '$6\\text{ m/s}^2$'], 0, '$v(t) = s\'(t) = 3t^2 - 6t + 5 \\Rightarrow a(t) = s\'\'(t) = 6t - 6 \\Rightarrow a(3) = 6 \\cdot 3 - 6 = 12\\text{ m/s}^2$.'),
          mc('g11-b33-d1-mc10', 'Đạo hàm cấp hai của hàm số $y = \\dfrac{1}{x}$ ($x \\ne 0$) là:', ['$y\'\' = -\\dfrac{1}{x^2}$', '$y\'\' = \\dfrac{2}{x^3}$', '$y\'\' = -\\dfrac{2}{x^3}$', '$y\'\' = \\dfrac{1}{x^3}$'], 1, 'Ta có $y\' = -\\dfrac{1}{x^2} = -x^{-2} \\Rightarrow y\'\' = 2x^{-3} = \\dfrac{2}{x^3}$.'),
          mc('g11-b33-d1-mc11', 'Cho hàm số $y = x e^x$. Đạo hàm cấp hai của hàm số là:', ['$y\'\' = (x + 1)e^x$', '$y\'\' = (x + 2)e^x$', '$y\'\' = xe^x$', '$y\'\' = 2e^x$'], 1, 'Ta có $y\' = (x + 1)e^x \\Rightarrow y\'\' = (x + 1)\'e^x + (x + 1)(e^x)\' = e^x + (x + 1)e^x = (x + 2)e^x$.'),
          mc('g11-b33-d1-mc12', 'Một vật rơi tự do theo phương trình $s(t) = \\dfrac{1}{2}gt^2$ (với $g \\approx 9{,}8\\text{ m/s}^2$). Gia tốc tức thời của vật tại mọi thời điểm $t$ bằng:', ['$0$', '$\\dfrac{1}{2}g$', '$g$', '$gt$'], 2, 'Ta có $s\'(t) = gt \\Rightarrow s\'\'(t) = g$ (không đổi tại mọi thời điểm $t$).'),
          tf('g11-b33-d1-tf1', 'Cho hàm số $f(x) = x^3 - 6x^2 + 9x + 2$.', [
            'Đạo hàm cấp một của hàm số là $f\'(x) = 3x^2 - 12x + 9$.',
            'Đạo hàm cấp hai của hàm số là $f\'\'(x) = 6x - 12$.',
            'Nghiệm của phương trình $f\'\'(x) = 0$ là $x = 2$.',
            'Tại các nghiệm của phương trình $f\'(x) = 0$, giá trị của $f\'\'(x)$ lần lượt bằng $-6$ và $6$.'
          ], [true, true, true, true], 'd) $f\'(x) = 0 \\iff x = 1$ hoặc $x = 3$. Khi đó $f\'\'(1) = -6$ và $f\'\'(3) = 6$.'),
          tf('g11-b33-d1-tf2', 'Một chất điểm chuyển động thẳng theo phương trình $s(t) = t^3 - 6t^2 + 15t + 1$ ($t$ tính bằng giây, $s$ tính bằng mét).', [
            'Vận tốc tức thời tại thời điểm $t$ là $v(t) = 3t^2 - 12t + 15$ (m/s).',
            'Gia tốc tức thời tại thời điểm $t$ là $a(t) = 6t - 12$ ($\\text{m/s}^2$).',
            'Tại thời điểm gia tốc bằng $0$, vận tốc của chất điểm bằng $3\\text{ m/s}$.',
            'Vận tốc của chất điểm tại thời điểm $t = 2$ giây đạt giá trị nhỏ nhất.'
          ], [true, true, true, true], '$a(t) = 6t - 12 = 0 \\iff t = 2\\text{ s}$, khi đó $v(t) = 3(t - 2)^2 + 3 \\ge 3\\text{ m/s}$ đạt giá trị nhỏ nhất bằng $3\\text{ m/s}$ tại $t = 2\\text{ s}$.'),
          tf('g11-b33-d1-tf3', 'Cho hàm số $y = A\\cos(\\omega t + \\varphi)$ (với $A, \\omega, \\varphi$ là các hằng số).', [
            'Đạo hàm cấp một của hàm số theo biến $t$ là $y\' = -\\omega A\\sin(\\omega t + \\varphi)$.',
            'Đạo hàm cấp hai của hàm số theo biến $t$ là $y\'\' = -\\omega^2 A\\cos(\\omega t + \\varphi)$.',
            'Với mọi $t \\in \\mathbb{R}$, hệ thức $y\'\' + \\omega^2 y = 0$ luôn đúng.',
            'Nếu $A = 5, \\omega = 2$ thì giá trị lớn nhất của $|y\'\'|$ bằng $10$.'
          ], [true, true, true, false], 'a, b, c) Đúng (Ві dụ 2 SGK trang 96). d) Sai vì $|y\'\'|_{\\max} = \\omega^2 |A| = 2^2 \\cdot 5 = 20 \\ne 10$.'),
          tf('g11-b33-d1-tf4', 'Xét tính đúng sai của các công thức đạo hàm cấp hai sau:', [
            'Nếu $y = (2x + 1)^3$ thì $y\'\' = 24(2x + 1)$.',
            'Nếu $y = e^{-x}$ thì $y\'\' = e^{-x}$.',
            'Nếu $y = \\sin^2 x$ thì $y\'\' = 2\\cos 2x$.',
            'Nếu $y = \\dfrac{1}{x + 1}$ thì $y\'\' = \\dfrac{2}{(x + 1)^3}$.'
          ], [true, true, true, true], 'a) $y\' = 6(2x+1)^2 \\Rightarrow y\'\' = 24(2x+1)$. b) $y\' = -e^{-x} \\Rightarrow y\'\' = e^{-x}$. c) $y\' = \\sin 2x \\Rightarrow y\'\' = 2\\cos 2x$. d) $y\' = -(x+1)^{-2} \\Rightarrow y\'\' = 2(x+1)^{-3}$.'),
          sa('g11-b33-d1-sa1', 'Cho hàm số $f(x) = 2x^3 - 3x^2 + 4x - 5$. Tính giá trị của $f\'\'(2)$.', 18, '$f\'(x) = 6x^2 - 6x + 4 \\Rightarrow f\'\'(x) = 12x - 6 \\Rightarrow f\'\'(2) = 18$.'),
          sa('g11-b33-d1-sa2', 'Một chất điểm chuyển động có phương trình $s(t) = 2t^3 + t^2 - 4t + 3$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính gia tốc tức thời của chất điểm tại thời điểm $t = 2$ giây (đơn vị: $\\text{m/s}^2$).', 26, '$v(t) = 6t^2 + 2t - 4 \\Rightarrow a(t) = 12t + 2 \\Rightarrow a(2) = 26\\text{ m/s}^2$.'),
          sa('g11-b33-d1-sa3', 'Cho hàm số $f(x) = e^{2x}$. Tính giá trị của $f\'\'(0)$.', 4, '$f\'(x) = 2e^{2x} \\Rightarrow f\'\'(x) = 4e^{2x} \\Rightarrow f\'\'(0) = 4$.'),
          sa('g11-b33-d1-sa4', 'Cho hàm số $f(x) = \\cos 3x$. Tính giá trị của $f\'\'(\\pi)$.', 9, '$f\'\'(x) = -9\\cos 3x \\Rightarrow f\'\'(\\pi) = -9\\cos(3\\pi) = -9(-1) = 9$.'),
          sa('g11-b33-d1-sa5', 'Cho hàm số $f(x) = \\ln(x + 1)$. Tính giá trị của $f\'\'(1)$ (viết dưới dạng số thập phân).', -0.25, '$f\'(x) = \\dfrac{1}{x + 1} \\Rightarrow f\'\'(x) = -\\dfrac{1}{(x + 1)^2} \\Rightarrow f\'\'(1) = -\\dfrac{1}{4} = -0{,}25$.'),
          sa('g11-b33-d1-sa6', 'Tìm nghiệm của phương trình $f\'\'(x) = 0$ biết $f(x) = x^3 - 9x^2 + 15x - 3$.', 3, '$f\'(x) = 3x^2 - 18x + 15 \\Rightarrow f\'\'(x) = 6x - 18 = 0 \\iff x = 3$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-33-de-2',
        'Đề ôn số 2 — Bài 33. Đạo hàm cấp hai',
        'Đề ôn tập số 2 nâng cao kỹ năng tính đạo hàm cấp hai và bài toán vận tốc, gia tốc trong vật lí.',
        [
          mc('g11-b33-d2-mc1', 'Đạo hàm cấp hai của hàm số $y = \\tan x$ (với $\\cos x \\ne 0$) là:', ['$y\'\' = \\dfrac{2\\sin x}{\\cos^3 x}$', '$y\'\' = -\\dfrac{2\\sin x}{\\cos^3 x}$', '$y\'\' = \\dfrac{2}{\\cos^3 x}$', '$y\'\' = \\dfrac{1}{\\cos^4 x}$'], 0, 'Ta có $y\' = \\dfrac{1}{\\cos^2 x} = (\\cos x)^{-2} \\Rightarrow y\'\' = -2(\\cos x)^{-3} \\cdot (-\\sin x) = \\dfrac{2\\sin x}{\\cos^3 x}$.'),
          mc('g11-b33-d2-mc2', 'Đạo hàm cấp hai của hàm số $y = \\sqrt{x}$ ($x > 0$) là:', ['$y\'\' = -\\dfrac{1}{4x\\sqrt{x}}$', '$y\'\' = \\dfrac{1}{4x\\sqrt{x}}$', '$y\'\' = -\\dfrac{1}{2x\\sqrt{x}}$', '$y\'\' = \\dfrac{1}{4\\sqrt{x}}$'], 0, 'Ta có $y = x^{1/2} \\Rightarrow y\' = \\dfrac{1}{2}x^{-1/2} \\Rightarrow y\'\' = -\\dfrac{1}{4}x^{-3/2} = -\\dfrac{1}{4x\\sqrt{x}}$.'),
          mc('g11-b33-d2-mc3', 'Cho hàm số $y = e^x \\cos x$. Hệ thức nào sau đây ĐÚNG với mọi $x \\in \\mathbb{R}$?', ['$y\'\' - 2y\' + 2y = 0$', '$y\'\' + 2y\' + 2y = 0$', '$y\'\' - 2y = 0$', '$y\'\' + 2y = 0$'], 0, 'Ta có $y\' = e^x(\\cos x - \\sin x)$ và $y\'\' = -2e^x \\sin x$. Khi đó $y\'\' - 2y\' + 2y = -2e^x\\sin x - 2e^x\\cos x + 2e^x\\sin x + 2e^x\\cos x = 0$.'),
          mc('g11-b33-d2-mc4', 'Cho hàm số $f(x) = \\dfrac{1}{2x - 1}$ ($x \\ne \\dfrac{1}{2}$). Đạo hàm cấp hai $f\'\'(x)$ là:', ['$f\'\'(x) = \\dfrac{8}{(2x - 1)^3}$', '$f\'\'(x) = \\dfrac{4}{(2x - 1)^3}$', '$f\'\'(x) = -\\dfrac{8}{(2x - 1)^3}$', '$f\'\'(x) = \\dfrac{2}{(2x - 1)^3}$'], 0, '$f\'(x) = -2(2x - 1)^{-2} \\Rightarrow f\'\'(x) = 4 \\cdot 2(2x - 1)^{-3} = \\dfrac{8}{(2x - 1)^3}$.'),
          mc('g11-b33-d2-mc5', 'Một chất điểm chuyển động thẳng có phương trình $s(t) = t^3 - 9t^2 + 24t + 5$ ($t$ tính bằng giây, $s$ tính bằng mét). Gia tốc của chất điểm tại thời điểm vận tốc bằng $0$ lần đầu tiên là:', ['$-6\\text{ m/s}^2$', '$6\\text{ m/s}^2$', '$0\\text{ m/s}^2$', '$-12\\text{ m/s}^2$'], 0, '$v(t) = 3t^2 - 18t + 24 = 0 \\iff t = 2\\text{ s}$ hoặc $t = 4\\text{ s}$. Lần đầu tiên ứng với $t = 2\\text{ s}$. Khi đó $a(t) = 6t - 18 \\Rightarrow a(2) = -6\\text{ m/s}^2$.'),
          mc('g11-b33-d2-mc6', 'Cho hàm số $y = x \\ln x$ ($x > 0$). Đạo hàm cấp hai $y\'\'$ bằng:', ['$\\dfrac{1}{x}$', '$-\\dfrac{1}{x}$', '$\\dfrac{1}{x^2}$', '$\\ln x + 2$'], 0, 'Ta có $y\' = \\ln x + 1 \\Rightarrow y\'\' = (\\ln x + 1)\' = \\dfrac{1}{x}$.'),
          mc('g11-b33-d2-mc7', 'Đạo hàm cấp hai của hàm số $y = \\sqrt{x^2 + 1}$ là:', ['$y\'\' = \\dfrac{1}{(x^2 + 1)\\sqrt{x^2 + 1}}$', '$y\'\' = \\dfrac{x}{(x^2 + 1)\\sqrt{x^2 + 1}}$', '$y\'\' = \\dfrac{-1}{(x^2 + 1)\\sqrt{x^2 + 1}}$', '$y\'\' = \\dfrac{2x}{(x^2 + 1)\\sqrt{x^2 + 1}}$'], 0, 'Ta có $y\' = \\dfrac{x}{\\sqrt{x^2 + 1}} \\Rightarrow y\'\' = \\dfrac{1 \\cdot \\sqrt{x^2 + 1} - x \\cdot \\frac{x}{\\sqrt{x^2 + 1}}}{x^2 + 1} = \\dfrac{1}{(x^2 + 1)\\sqrt{x^2 + 1}}$.'),
          mc('g11-b33-d2-mc8', 'Tập nghiệm của bất phương trình $f\'\'(x) < 0$ với $f(x) = x^4 - 6x^2 + 5$ là:', ['$(-1; 1)$', '$(-\\infty; -1) \\cup (1; +\\infty)$', '$(-\\sqrt{3}; \\sqrt{3})$', '$(0; 1)$'], 0, '$f\'(x) = 4x^3 - 12x \\Rightarrow f\'\'(x) = 12x^2 - 12 < 0 \\iff x^2 < 1 \\iff x \\in (-1; 1)$.'),
          mc('g11-b33-d2-mc9', 'Đạo hàm cấp hai của hàm số $y = 2^x$ là:', ['$y\'\' = 2^x \\ln 2$', '$y\'\' = 2^x (\\ln 2)^2$', '$y\'\' = x(x - 1)2^{x - 2}$', '$y\'\' = 2^x$'], 1, '$y\' = 2^x \\ln 2 \\Rightarrow y\'\' = 2^x (\\ln 2)^2$.'),
          mc('g11-b33-d2-mc10', 'Một chất điểm dao động điều hòa có phương trình $x(t) = 6\\sin\\left(\\pi t + \\dfrac{\\pi}{6}\\right)$ (cm). Gia tốc của chất điểm tại thời điểm $t = \\dfrac{1}{3}$ giây bằng:', ['$-3\\pi^2\\sqrt{3}\\text{ cm/s}^2$', '$3\\pi^2\\sqrt{3}\\text{ cm/s}^2$', '$-6\\pi^2\\text{ cm/s}^2$', '$-3\\pi^2\\text{ cm/s}^2$'], 2, '$a(t) = x\'\'(t) = -6\\pi^2 \\sin\\left(\\pi t + \\dfrac{\\pi}{6}\\right)$. Tại $t = \\dfrac{1}{3}$: $a\\left(\\dfrac{1}{3}\\right) = -6\\pi^2 \\sin\\left(\\dfrac{\\pi}{2}\\right) = -6\\pi^2\\text{ cm/s}^2$.'),
          mc('g11-b33-d2-mc11', 'Cho hàm số $y = \\cos^2 x$. Đạo hàm cấp hai $y\'\'$ bằng:', ['$-2\\cos 2x$', '$2\\cos 2x$', '$-\\sin 2x$', '$-2\\sin 2x$'], 0, 'Ta có $y\' = -2\\cos x \\sin x = -\\sin 2x \\Rightarrow y\'\' = -2\\cos 2x$.'),
          mc('g11-b33-d2-mc12', 'Tổng các nghiệm của phương trình $f\'\'(x) = 0$ với $f(x) = x^4 - 4x^3 + 6x^2 - 12x + 1$ bằng:', ['$2$', '$1$', '$4$', '$0$'], 1, '$f\'(x) = 4x^3 - 12x^2 + 12x - 12 \\Rightarrow f\'\'(x) = 12x^2 - 24x + 12 = 12(x - 1)^2 = 0 \\iff x = 1$ (nghiệm duy nhất $x = 1$).'),
          tf('g11-b33-d2-tf1', 'Cho hàm số $f(x) = e^{2x - 1}$.', [
            'Đạo hàm cấp một của hàm số là $f\'(x) = 2e^{2x - 1}$.',
            'Đạo hàm cấp hai của hàm số là $f\'\'(x) = 4e^{2x - 1}$.',
            'Với mọi $x \\in \\mathbb{R}$, ta luôn có $f\'\'(x) - 4f(x) = 0$.',
            'Giá trị của biểu thức $f\'\'\\left(\\dfrac{1}{2}\\right) + f\'\\left(\\dfrac{1}{2}\\right)$ bằng $6$.'
          ], [true, true, true, true], 'Tại $x = \\dfrac{1}{2}$, $e^{2x-1} = e^0 = 1$, nên $f\'\'(1/2) + f\'(1/2) = 4 + 2 = 6$.'),
          tf('g11-b33-d2-tf2', 'Một chiếc xe ô tô đang chạy thì hãm phanh và chuyển động chậm dần với quãng đường đi được sau khi hãm phanh $t$ giây là $s(t) = 20t - 2t^2$ (m) cho đến khi dừng hẳn.', [
            'Vận tốc tức thời của xe sau khi hãm phanh $t$ giây là $v(t) = 20 - 4t$ (m/s).',
            'Gia tốc tức thời của xe trong quá trình hãm phanh là $a(t) = -4\\text{ m/s}^2$.',
            'Thời gian từ lúc bắt đầu hãm phanh đến khi xe dừng hẳn là $5$ giây.',
            'Quãng đường xe đi thêm được từ lúc bắt đầu hãm phanh đến khi dừng hẳn là $50\\text{ m}$.'
          ], [true, true, true, true], 'Xe dừng hẳn khi $v(t) = 20 - 4t = 0 \\iff t = 5\\text{ s}$, quãng đường đi được là $s(5) = 20 \\cdot 5 - 2 \\cdot 25 = 50\\text{ m}$.'),
          tf('g11-b33-d2-tf3', 'Cho hàm số $y = \\ln(x^2 + 1)$.', [
            'Đạo hàm cấp một của hàm số là $y\' = \\dfrac{2x}{x^2 + 1}$.',
            'Đạo hàm cấp hai của hàm số là $y\'\' = \\dfrac{2 - 2x^2}{(x^2 + 1)^2}$.',
            'Giá trị của $y\'\'(0)$ bằng $2$.',
            'Phương trình $y\'\' = 0$ có đúng hai nghiệm là $x = 1$ và $x = -1$.'
          ], [true, true, true, true], '$y\'\' = \\dfrac{2(x^2 + 1) - 2x(2x)}{(x^2 + 1)^2} = \\dfrac{2 - 2x^2}{(x^2 + 1)^2} = 0 \\iff x = \\pm 1$.'),
          tf('g11-b33-d2-tf4', 'Cho hàm số $f(x) = x^2 e^x$.', [
            '$f\'(x) = (x^2 + 2x)e^x$.',
            '$f\'\'(x) = (x^2 + 4x + 2)e^x$.',
            'Giá trị của $f\'\'(0)$ bằng $2$.',
            'Tổng các nghiệm của phương trình $f\'\'(x) = 0$ bằng $-4$.'
          ], [true, true, true, true], '$f\'\'(x) = 0 \\iff x^2 + 4x + 2 = 0$ (có $\\Delta\' = 2 > 0$), tổng hai nghiệm theo định lí Viète là $x_1 + x_2 = -4$.'),
          sa('g11-b33-d2-sa1', 'Cho hàm số $f(x) = x^4 - 2x^3 + 3x^2 - 5x + 1$. Tính giá trị của $f\'\'(1)$.', 6, '$f\'(x) = 4x^3 - 6x^2 + 6x - 5 \\Rightarrow f\'\'(x) = 12x^2 - 12x + 6 \\Rightarrow f\'\'(1) = 6$.'),
          sa('g11-b33-d2-sa2', 'Cho hàm số $f(x) = \\dfrac{2}{x - 1}$. Tính giá trị của $f\'\'(2)$.', 4, '$f\'(x) = -\\dfrac{2}{(x - 1)^2} \\Rightarrow f\'\'(x) = \\dfrac{4}{(x - 1)^3} \\Rightarrow f\'\'(2) = 4$.'),
          sa('g11-b33-d2-sa3', 'Một chất điểm chuyển động theo phương trình $s(t) = t^3 - 12t^2 + 36t$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính thời điểm $t$ (giây) mà tại đó gia tốc của chất điểm bằng $0$.', 4, '$v(t) = 3t^2 - 24t + 36 \\Rightarrow a(t) = 6t - 24 = 0 \\iff t = 4$ (giây).'),
          sa('g11-b33-d2-sa4', 'Cho hàm số $f(x) = \\sin 2x + \\cos 2x$. Tính giá trị của biểu thức $T = f\'\'(x) + 4f(x)$.', 0, '$f\'(x) = 2\\cos 2x - 2\\sin 2x \\Rightarrow f\'\'(x) = -4\\sin 2x - 4\\cos 2x = -4f(x) \\Rightarrow f\'\'(x) + 4f(x) = 0$.'),
          sa('g11-b33-d2-sa5', 'Cho hàm số $f(x) = (x^2 - 1)^3$. Tính giá trị của $f\'\'(1)$.', 0, '$f\'(x) = 6x(x^2 - 1)^2 \\Rightarrow f\'\'(x) = 6(x^2 - 1)^2 + 24x^2(x^2 - 1) \\Rightarrow f\'\'(1) = 0$.'),
          sa('g11-b33-d2-sa6', 'Cho hàm số $f(x) = x \\ln x$. Tính giá trị của $f\'\'(4)$ (viết dưới dạng số thập phân).', 0.25, '$f\'(x) = \\ln x + 1 \\Rightarrow f\'\'(x) = \\dfrac{1}{x} \\Rightarrow f\'\'(4) = 0{,}25$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI TẬP CUỐI CHƯƠNG IX
  // =========================================================================
  {
    id: 'g11-ontap-chuong-9',
    chapterId: 'g11-c9',
    title: 'Bài tập cuối chương IX — Đạo hàm',
    description: 'Tổng hợp toàn bộ kiến thức Chương IX: Định nghĩa đạo hàm, ý nghĩa vật lí và hình học của đạo hàm, phương trình tiếp tuyến, các quy tắc tính đạo hàm và đạo hàm cấp hai.',
    pageRange: 'Trang 97 – 98 (Tập 2)',
    keyTopics: [
      'Định nghĩa đạo hàm và phương trình tiếp tuyến: $y - f(x_0) = f\'(x_0)(x - x_0)$',
      'Bảng đạo hàm các hàm số sơ cấp, quy tắc đạo hàm tổng, hiệu, tích, thương và hàm số hợp',
      'Đạo hàm cấp hai $f\'\'(x)$ và bài toán vận tốc $v(t) = s\'(t)$, gia tốc $a(t) = s\'\'(t)$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-ontap-c9-de-1',
        'Đề ôn số 1 — Ôn tập cuối chương IX',
        'Đề ôn tập tổng hợp Chương IX số 1 bám sát Bài tập cuối chương IX SGK (trang 97–98 Tập 2).',
        [
          mc('g11-oc9-d1-mc1', 'Đạo hàm của hàm số $y = x^3 - 3x^2 + 2$ tại điểm $x_0 = -1$ bằng:', ['$9$', '$-3$', '$3$', '$-2$'], 0, '$y\' = 3x^2 - 6x \\Rightarrow y\'(-1) = 3 + 6 = 9$.'),
          mc('g11-oc9-d1-mc2', 'Phương trình tiếp tuyến của đồ thị hàm số $y = x^4 - 2x^2 + 3$ tại điểm có hoành độ $x_0 = 1$ là:', ['$y = 2$', '$y = 2x$', '$y = 4x - 2$', '$y = 0$'], 0, 'Ta có $y(1) = 2$ và $y\' = 4x^3 - 4x \\Rightarrow y\'(1) = 0$. Phương trình tiếp tuyến là $y = 2$.'),
          mc('g11-oc9-d1-mc3', 'Đạo hàm của hàm số $y = \\dfrac{3x - 1}{x + 2}$ ($x \\ne -2$) là:', ['$y\' = \\dfrac{7}{(x + 2)^2}$', '$y\' = \\dfrac{5}{(x + 2)^2}$', '$y\' = \\dfrac{-7}{(x + 2)^2}$', '$y\' = \\dfrac{3}{(x + 2)^2}$'], 0, '$y\' = \\dfrac{3(x + 2) - 1(3x - 1)}{(x + 2)^2} = \\dfrac{7}{(x + 2)^2}$.'),
          mc('g11-oc9-d1-mc4', 'Đạo hàm của hàm số $y = \\sin 3x - 2\\cos x$ là:', ['$y\' = 3\\cos 3x + 2\\sin x$', '$y\' = 3\\cos 3x - 2\\sin x$', '$y\' = \\cos 3x + 2\\sin x$', '$y\' = -3\\cos 3x + 2\\sin x$'], 0, '$y\' = (\\sin 3x)\' - 2(\\cos x)\' = 3\\cos 3x + 2\\sin x$.'),
          mc('g11-oc9-d1-mc5', 'Đạo hàm của hàm số $y = e^{x^2}$ là:', ['$y\' = e^{x^2}$', '$y\' = 2x e^{x^2}$', '$y\' = x^2 e^{x^2 - 1}$', '$y\' = 2e^{x^2}$'], 1, 'Áp dụng công thức $(e^u)\' = u\' e^u$: $y\' = 2x e^{x^2}$.'),
          mc('g11-oc9-d1-mc6', 'Trên khoảng $(0; +\\infty)$, đạo hàm của hàm số $y = \\log_3 x$ là:', ['$y\' = \\dfrac{1}{x \\ln 3}$', '$y\' = \\dfrac{\\ln 3}{x}$', '$y\' = \\dfrac{1}{x}$', '$y\' = \\dfrac{1}{3 \\ln x}$'], 0, '$(\\log_3 x)\' = \\dfrac{1}{x \\ln 3}$.'),
          mc('g11-oc9-d1-mc7', 'Đạo hàm cấp hai của hàm số $y = x^4 - 2x^2 + 1$ là:', ['$y\'\' = 12x^2 - 4$', '$y\'\' = 4x^3 - 4x$', '$y\'\' = 24x$', '$y\'\' = 12x^2 - 2$'], 0, '$y\' = 4x^3 - 4x \\Rightarrow y\'\' = 12x^2 - 4$.'),
          mc('g11-oc9-d1-mc8', 'Một chất điểm chuyển động theo phương trình $s(t) = t^3 - 3t^2 + 9t + 2$ ($t$ tính bằng giây, $s$ tính bằng mét). Vận tốc nhỏ nhất của chất điểm trong quá trình chuyển động bằng:', ['$6\\text{ m/s}$', '$9\\text{ m/s}$', '$3\\text{ m/s}$', '$0\\text{ m/s}$'], 0, '$v(t) = s\'(t) = 3t^2 - 6t + 9 = 3(t - 1)^2 + 6 \\ge 6\\text{ m/s}$.'),
          mc('g11-oc9-d1-mc9', 'Với chuyển động $s(t) = t^3 - 3t^2 + 9t + 2$ ở câu trên, gia tốc của chất điểm tại thời điểm vận tốc đạt giá trị nhỏ nhất bằng:', ['$0\\text{ m/s}^2$', '$6\\text{ m/s}^2$', '$3\\text{ m/s}^2$', '$-6\\text{ m/s}^2$'], 0, 'Vận tốc đạt GTNN tại $t = 1\\text{ s}$. Khi đó gia tốc $a(t) = v\'(t) = 6t - 6 \\Rightarrow a(1) = 0\\text{ m/s}^2$.'),
          mc('g11-oc9-d1-mc10', 'Tập nghiệm của bất phương trình $f\'(x) \\le 0$ với $f(x) = x^3 - 3x^2 + 4$ là:', ['$[0; 2]$', '$(-\\infty; 0] \\cup [2; +\\infty)$', '$(0; 2)$', '$[-2; 0]$'], 0, '$f\'(x) = 3x^2 - 6x \\le 0 \\iff 3x(x - 2) \\le 0 \\iff x \\in [0; 2]$.'),
          mc('g11-oc9-d1-mc11', 'Đạo hàm của hàm số $y = \\sqrt{2x^2 - 3x + 5}$ tại điểm $x = 2$ bằng:', ['$\\dfrac{5}{2\\sqrt{7}}$', '$\\dfrac{5}{\\sqrt{7}}$', '$\\dfrac{1}{2\\sqrt{7}}$', '$\\dfrac{8}{2\\sqrt{7}}$'], 0, '$y\' = \\dfrac{4x - 3}{2\\sqrt{2x^2 - 3x + 5}} \\Rightarrow y\'(2) = \\dfrac{5}{2\\sqrt{7}}$.'),
          mc('g11-oc9-d1-mc12', 'Cho hàm số $y = \\sin 2x$. Giá trị của $y\'\'\\left(\\dfrac{\\pi}{4}\\right)$ bằng:', ['$-4$', '$4$', '$0$', '$-2$'], 0, '$y\' = 2\\cos 2x \\Rightarrow y\'\' = -4\\sin 2x \\Rightarrow y\'\'\\left(\\dfrac{\\pi}{4}\\right) = -4\\sin\\left(\\dfrac{\\pi}{2}\\right) = -4$.'),
          tf('g11-oc9-d1-tf1', 'Cho hàm số $f(x) = x^3 - 3x + 2$ có đồ thị $(C)$.', [
            'Đạo hàm cấp một của hàm số là $f\'(x) = 3x^2 - 3$ và đạo hàm cấp hai là $f\'\'(x) = 6x$.',
            'Phương trình tiếp tuyến của $(C)$ tại điểm có hoành độ $x_0 = 2$ là $y = 9x - 14$.',
            'Có đúng hai tiếp tuyến của $(C)$ song song với đường thẳng $y = 9x + 1$.',
            'Tại điểm $I(0; 2)$ thuộc $(C)$ (nghiệm của $f\'\'(x) = 0$), tiếp tuyến của $(C)$ có hệ số góc bằng $-3$.'
          ], [true, true, true, true], 'a) Đúng. b) $f(2) = 4, f\'(2) = 9 \\Rightarrow y - 4 = 9(x - 2) \\iff y = 9x - 14$. c) $3x^2 - 3 = 9 \\iff x = \\pm 2$, hai tiếp tuyến là $y = 9x - 14$ và $y = 9x + 16$ đều song song với $y = 9x + 1$. d) $f\'(0) = -3$.'),
          tf('g11-oc9-d1-tf2', 'Một vật được ném thẳng đứng lên trên từ độ cao $1{,}5\\text{ m}$ so với mặt đất với phương trình độ cao $h(t) = 1{,}5 + 19{,}6t - 4{,}9t^2$ ($t$ tính bằng giây, $h$ tính bằng mét).', [
            'Vận tốc tức thời của vật tại thời điểm $t$ là $v(t) = 19{,}6 - 9{,}8t$ (m/s).',
            'Gia tốc tức thời của vật tại mọi thời điểm là $a(t) = -9{,}8\\text{ m/s}^2$.',
            'Vật đạt độ cao lớn nhất tại thời điểm $t = 2$ giây.',
            'Độ cao lớn nhất của vật so với mặt đất là $21{,}1\\text{ m}$.'
          ], [true, true, true, true], 'd) $h(2) = 1{,}5 + 19{,}6 \\cdot 2 - 4{,}9 \\cdot 4 = 1{,}5 + 39{,}2 - 19{,}6 = 21{,}1\\text{ m}$.'),
          tf('g11-oc9-d1-tf3', 'Cho hàm số $f(x) = (x - 1)e^x$.', [
            '$f\'(x) = x e^x$.',
            '$f\'\'(x) = (x + 1)e^x$.',
            'Tập nghiệm của bất phương trình $f\'(x) > 0$ là $(0; +\\infty)$.',
            'Phương trình tiếp tuyến của đồ thị hàm số tại điểm có hoành độ $x_0 = 1$ là $y = ex - e$.'
          ], [true, true, true, true], 'a) $f\'(x) = e^x + (x - 1)e^x = xe^x$. b) $f\'\'(x) = (x + 1)e^x$. c) Vì $e^x > 0$ nên $xe^x > 0 \\iff x > 0$. d) $f(1) = 0, f\'(1) = e \\Rightarrow y = e(x - 1) = ex - e$.'),
          tf('g11-oc9-d1-tf4', 'Cho hàm số $f(x) = \\ln(2x + 1)$ trên khoảng $\\left(-\\dfrac{1}{2}; +\\infty\\right)$.', [
            '$f\'(x) = \\dfrac{2}{2x + 1}$.',
            '$f\'\'(x) = -\\dfrac{4}{(2x + 1)^2}$.',
            'Giá trị của $f\'(0)$ bằng $2$ và $f\'\'(0)$ bằng $-4$.',
            'Phương trình tiếp tuyến của đồ thị hàm số tại gốc tọa độ $O(0; 0)$ là $y = 2x$.'
          ], [true, true, true, true], 'Tại $x_0 = 0$: $f(0) = \\ln 1 = 0, f\'(0) = 2 \\Rightarrow$ tiếp tuyến là $y = 2x$.'),
          sa('g11-oc9-d1-sa1', 'Cho hàm số $f(x) = x^3 - 3x^2 + 5x + 1$. Tính giá trị của biểu thức $P = f\'(1) + f\'\'(1)$.', 2, '$f\'(x) = 3x^2 - 6x + 5 \\Rightarrow f\'(1) = 2$; $f\'\'(x) = 6x - 6 \\Rightarrow f\'\'(1) = 0$. Vậy $P = 2 + 0 = 2$.'),
          sa('g11-oc9-d1-sa2', 'Tiếp tuyến của đồ thị hàm số $y = \\dfrac{2x + 1}{x - 1}$ tại điểm $M(2; 5)$ cắt trục tung tại điểm $B(0; b)$. Tìm $b$.', 11, 'Ta có $y\'(x) = \\dfrac{-3}{(x - 1)^2} \\Rightarrow y\'(2) = -3$. Tiếp tuyến: $y - 5 = -3(x - 2) \\iff y = -3x + 11$, cắt $Oy$ tại $B(0; 11) \\Rightarrow b = 11$.'),
          sa('g11-oc9-d1-sa3', 'Một chất điểm chuyển động theo phương trình $s(t) = 2t^3 - 9t^2 + 12t + 1$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính tổng các thời điểm $t$ mà tại đó vận tốc tức thời của chất điểm bằng $0$.', 3, '$v(t) = 6t^2 - 18t + 12 = 0 \\iff t^2 - 3t + 2 = 0$, có hai nghiệm $t_1 = 1\\text{ s}, t_2 = 2\\text{ s}$, tổng bằng $3$.'),
          sa('g11-oc9-d1-sa4', 'Cho hàm số $f(x) = \\sqrt{x^2 + 5}$. Tính giá trị của $f\'(2)$ (làm tròn đến hàng phần trăm).', 0.67, '$f\'(x) = \\dfrac{x}{\\sqrt{x^2 + 5}} \\Rightarrow f\'(2) = \\dfrac{2}{3} \\approx 0{,}67$.'),
          sa('g11-oc9-d1-sa5', 'Cho hàm số $f(x) = \\sin x - \\sqrt{3}\\cos x$. Tính giá trị của $f\'\\left(\\dfrac{\\pi}{6}\\right)$ (làm tròn đến hàng phần trăm).', 1.73, '$f\'(x) = \\cos x + \\sqrt{3}\\sin x \\Rightarrow f\'\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{3}}{2} = \\sqrt{3} \\approx 1{,}73$.'),
          sa('g11-oc9-d1-sa6', 'Biết tiếp tuyến của parabol $y = x^2 - 4x + m$ tại điểm có hoành độ $x_0 = 3$ đi qua điểm $A(1; 0)$. Tìm giá trị của tham số $m$.', 7, 'Ta có $y(3) = m - 3$ và $y\'(x) = 2x - 4 \\Rightarrow y\'(3) = 2$. Tiếp tuyến tại $x_0 = 3$ là $y - (m - 3) = 2(x - 3)$. Vì tiếp tuyến đi qua $A(1; 0)$ nên $-(m - 3) = 2(1 - 3) = -4 \\iff m - 3 = 4 \\iff m = 7$.')
        ]
      ),
      makeLessonExam(
        'g11-ontap-c9-de-2',
        'Đề ôn số 2 — Ôn tập cuối chương IX',
        'Đề ôn tập tổng hợp Chương IX số 2 rèn luyện thành thạo đạo hàm và ứng dụng.',
        [
          mc('g11-oc9-d2-mc1', 'Cho hàm số $f(x)$ có đạo hàm tại $x_0 = 3$ và $f\'(3) = 5$. Giá trị của $\\lim_{x \\to 3} \\dfrac{f(x) - f(3)}{x^2 - 9}$ bằng:', ['$\\dfrac{5}{6}$', '$5$', '$\\dfrac{5}{3}$', '$30$'], 0, '$\\lim_{x \\to 3} \\dfrac{f(x) - f(3)}{(x - 3)(x + 3)} = f\'(3) \\cdot \\dfrac{1}{3 + 3} = \\dfrac{5}{6}$.'),
          mc('g11-oc9-d2-mc2', 'Đạo hàm của hàm số $y = (x^2 + 1)(2x - 1)$ tại điểm $x = 1$ bằng:', ['$4$', '$2$', '$6$', '$3$'], 2, '$y\' = 2x(2x - 1) + (x^2 + 1) \\cdot 2 \\Rightarrow y\'(1) = 2 \\cdot 1 \\cdot 1 + 2 \\cdot 2 = 6$.'),
          mc('g11-oc9-d2-mc3', 'Đạo hàm của hàm số $y = \\cot 2x$ (với $\\sin 2x \\ne 0$) là:', ['$y\' = -\\dfrac{2}{\\sin^2 2x}$', '$y\' = -\\dfrac{1}{\\sin^2 2x}$', '$y\' = \\dfrac{2}{\\sin^2 2x}$', '$y\' = -\\dfrac{2}{\\cos^2 2x}$'], 0, 'Áp dụng công thức $(\\cot u)\' = -\\dfrac{u\'}{\\sin^2 u}$: $(\\cot 2x)\' = -\\dfrac{2}{\\sin^2 2x}$.'),
          mc('g11-oc9-d2-mc4', 'Cho hàm số $y = \\dfrac{x^2 - x + 1}{x - 1}$ ($x \\ne 1$). Tập nghiệm của phương trình $y\' = 0$ là:', ['$\\{0; 2\\}$', '$\\{-1; 1\\}$', '$\\{0; 1\\}$', '$\\varnothing$'], 0, 'Ta viết $y = x + \\dfrac{1}{x - 1} \\Rightarrow y\' = 1 - \\dfrac{1}{(x - 1)^2} = 0 \\iff (x - 1)^2 = 1 \\iff x = 0$ hoặc $x = 2$.'),
          mc('g11-oc9-d2-mc5', 'Tiếp tuyến của đồ thị hàm số $y = \\dfrac{x + 1}{x - 1}$ tại điểm $M(2; 3)$ tạo với hai trục tọa độ một tam giác vuông có diện tích bằng:', ['$\\dfrac{49}{4}$', '$\\dfrac{49}{2}$', '$7$', '$\\dfrac{25}{4}$'], 0, 'Ta có $y\' = \\dfrac{-2}{(x - 1)^2} \\Rightarrow y\'(2) = -2$. Tiếp tuyến tại $M(2; 3)$ là $y - 3 = -2(x - 2) \\iff y = -2x + 7$, cắt $Ox$ tại $A\\left(\\dfrac{7}{2}; 0\\right)$ và $Oy$ tại $B(0; 7) \\Rightarrow S_{\\triangle OAB} = \\dfrac{1}{2} \\cdot \\dfrac{7}{2} \\cdot 7 = \\dfrac{49}{4}$.'),
          mc('g11-oc9-d2-mc6', 'Cho hàm số $y = 3^x$. Đạo hàm của hàm số tại $x = 2$ là:', ['$9 \\ln 3$', '$9$', '$6$', '$\\dfrac{9}{\\ln 3}$'], 0, '$y\' = 3^x \\ln 3 \\Rightarrow y\'(2) = 9 \\ln 3$.'),
          mc('g11-oc9-d2-mc7', 'Đạo hàm của hàm số $y = \\ln(\\cos x)$ trên khoảng $\\left(0; \\dfrac{\\pi}{2}\\right)$ là:', ['$-\\tan x$', '$\\tan x$', '$\\dfrac{1}{\\cos x}$', '$-\\cot x$'], 0, '$y\' = \\dfrac{(\\cos x)\'}{\\cos x} = \\dfrac{-\\sin x}{\\cos x} = -\\tan x$.'),
          mc('g11-oc9-d2-mc8', 'Cho hàm số $y = \\sin x \\cos x$. Đạo hàm cấp hai của hàm số là:', ['$y\'\' = -2\\sin 2x$', '$y\'\' = 2\\sin 2x$', '$y\'\' = -4\\sin 2x$', '$y\'\' = \\cos 2x$'], 0, 'Ta có $y = \\dfrac{1}{2}\\sin 2x \\Rightarrow y\' = \\cos 2x \\Rightarrow y\'\' = -2\\sin 2x$.'),
          mc('g11-oc9-d2-mc9', 'Một vật chuyển động theo quy luật $s(t) = -\\dfrac{1}{3}t^3 + 6t^2$ với $t$ (giây) là khoảng thời gian tính từ khi vật bắt đầu chuyển động và $s$ (mét) là quãng đường vật đi được. Trong khoảng thời gian $10$ giây kể từ lúc bắt đầu chuyển động, vận tốc lớn nhất của vật đạt được bằng:', ['$36\\text{ m/s}$', '$72\\text{ m/s}$', '$24\\text{ m/s}$', '$144\\text{ m/s}$'], 0, '$v(t) = s\'(t) = -t^2 + 12t = -(t - 6)^2 + 36 \\le 36\\text{ m/s}$ (đạt tại $t = 6\\text{ s}$).'),
          mc('g11-oc9-d2-mc10', 'Cho hàm số $f(x) = \\dfrac{1}{3}x^3 - mx^2 + (m + 2)x - 1$. Tìm tất cả các giá trị của tham số $m$ để $f\'(x) \\ge 0$ với mọi $x \\in \\mathbb{R}$.', ['$-1 \\le m \\le 2$', '$m \\le -1$ hoặc $m \\ge 2$', '$-2 \\le m \\le 1$', '$0 \\le m \\le 2$'], 0, '$f\'(x) = x^2 - 2mx + m + 2 \\ge 0, \\forall x \\in \\mathbb{R} \\iff \\Delta\' = m^2 - m - 2 \\le 0 \\iff -1 \\le m \\le 2$.'),
          mc('g11-oc9-d2-mc11', 'Đạo hàm cấp hai của hàm số $y = x e^{-x}$ là:', ['$y\'\' = (x - 2)e^{-x}$', '$y\'\' = (2 - x)e^{-x}$', '$y\'\' = (x - 1)e^{-x}$', '$y\'\' = (1 - x)e^{-x}$'], 0, '$y\' = (1 - x)e^{-x} \\Rightarrow y\'\' = -e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}$.'),
          mc('g11-oc9-d2-mc12', 'Cho hàm số $f(x) = \\sqrt{x + 1}$. Giá trị của biểu thức $2f(3) \\cdot f\'(3)$ bằng:', ['$1$', '$2$', '$\\dfrac{1}{2}$', '$4$'], 0, 'Với mọi $x > -1$, ta có $2f(x)f\'(x) = 2\\sqrt{x + 1} \\cdot \\dfrac{1}{2\\sqrt{x + 1}} = 1$.'),
          tf('g11-oc9-d2-tf1', 'Cho hàm số $f(x) = \\dfrac{2x - 1}{x + 1}$ có đồ thị $(C)$.', [
            'Đạo hàm của hàm số là $f\'(x) = \\dfrac{3}{(x + 1)^2}$ với mọi $x \\ne -1$.',
            'Đạo hàm cấp hai của hàm số là $f\'\'(x) = -\\dfrac{6}{(x + 1)^3}$ với mọi $x \\ne -1$.',
            'Tiếp tuyến của $(C)$ tại giao điểm của $(C)$ với trục tung có phương trình là $y = 3x - 1$.',
            'Có đúng hai điểm thuộc $(C)$ mà tiếp tuyến tại đó song song với đường thẳng $y = \\dfrac{3}{4}x + 2$.'
          ], [true, true, true, true], 'd) $\\dfrac{3}{(x + 1)^2} = \\dfrac{3}{4} \\iff (x + 1)^2 = 4 \\iff x = 1$ hoặc $x = -3$, cả hai tiếp tuyến đều không trùng với $y = \\dfrac{3}{4}x + 2$.'),
          tf('g11-oc9-d2-tf2', 'Một chất điểm chuyển động thẳng trên trục $Ox$ với tọa độ tại thời điểm $t \\ge 0$ (giây) là $x(t) = t^3 - 6t^2 + 9t$ (mét).', [
            'Vận tốc tức thời của chất điểm là $v(t) = 3t^2 - 12t + 9$ (m/s).',
            'Chất điểm đổi chiều chuyển động tại các thời điểm $t = 1$ giây và $t = 3$ giây.',
            'Gia tốc của chất điểm tại thời điểm $t = 1$ giây bằng $-6\\text{ m/s}^2$.',
            'Gia tốc của chất điểm dương khi $t > 2$ giây.'
          ], [true, true, true, true], '$v(t) = 3(t - 1)(t - 3)$ đổi dấu tại $t = 1$ và $t = 3$; $a(t) = 6t - 12 > 0 \\iff t > 2$.'),
          tf('g11-oc9-d2-tf3', 'Cho hàm số $f(x) = e^x - x - 1$.', [
            'Đạo hàm cấp một là $f\'(x) = e^x - 1$.',
            'Đạo hàm cấp hai là $f\'\'(x) = e^x > 0$ với mọi $x \\in \\mathbb{R}$.',
            'Phương trình $f\'(x) = 0$ có nghiệm duy nhất $x = 0$.',
            'Tiếp tuyến của đồ thị hàm số tại điểm $O(0; 0)$ trùng với trục hoành $Ox$.'
          ], [true, true, true, true], 'Tại $x_0 = 0$: $f(0) = 0, f\'(0) = 0 \\Rightarrow$ phương trình tiếp tuyến là $y = 0$ (trục $Ox$).'),
          tf('g11-oc9-d2-tf4', 'Cho hàm số $y = \\sin^4 x + \\cos^4 x$.', [
            'Có thể rút gọn hàm số thành $y = 1 - \\dfrac{1}{2}\\sin^2 2x$.',
            'Đạo hàm cấp một của hàm số là $y\' = -\\sin 4x$.',
            'Đạo hàm cấp hai của hàm số là $y\'\' = -4\\cos 4x$.',
            'Nghiệm của phương trình $y\' = 0$ là $x = \\dfrac{k\\pi}{4}$ ($k \\in \\mathbb{Z}$).'
          ], [true, true, true, true], '$y = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x \\cos^2 x = 1 - \\dfrac{1}{2}\\sin^2 2x \\Rightarrow y\' = -\\sin 2x \\cos 2x \\cdot 2 = -\\sin 4x \\Rightarrow y\'\' = -4\\cos 4x$.'),
          sa('g11-oc9-d2-sa1', 'Cho hàm số $f(x) = x^3 - 3x^2 + 2$. Hệ số góc nhỏ nhất của các tiếp tuyến với đồ thị hàm số bằng bao nhiêu?', -3, 'Hệ số góc tiếp tuyến tại điểm có hoành độ $x_0$ là $k = f\'(x_0) = 3x_0^2 - 6x_0 = 3(x_0 - 1)^2 - 3 \\ge -3$.'),
          sa('g11-oc9-d2-sa2', 'Cho hàm số $f(x) = \\dfrac{x^2 + 3}{x + 1}$. Tính giá trị của $f\'(1)$.', 0, '$f\'(x) = \\dfrac{2x(x + 1) - (x^2 + 3)}{(x + 1)^2} = \\dfrac{x^2 + 2x - 3}{(x + 1)^2} \\Rightarrow f\'(1) = 0$.'),
          sa('g11-oc9-d2-sa3', 'Cho hàm số $f(x) = \\ln(x^2 - 2x + 5)$. Tính giá trị của $f\'\'(1)$ (viết dưới dạng số thập phân).', 0.5, '$f\'(x) = \\dfrac{2x - 2}{x^2 - 2x + 5} \\Rightarrow f\'\'(x) = \\dfrac{2(x^2 - 2x + 5) - (2x - 2)^2}{(x^2 - 2x + 5)^2} \\Rightarrow f\'\'(1) = \\dfrac{2 \\cdot 4 - 0}{16} = 0{,}5$.'),
          sa('g11-oc9-d2-sa4', 'Một vật chuyển động theo phương trình $s(t) = -t^3 + 9t^2 + 15t$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính vận tốc cực đại của vật trong quá trình chuyển động (đơn vị: m/s).', 42, '$v(t) = s\'(t) = -3t^2 + 18t + 15 = -3(t - 3)^2 + 42 \\le 42\\text{ m/s}$ (đạt tại $t = 3\\text{ s}$).'),
          sa('g11-oc9-d2-sa5', 'Cho hai hàm số $f(x) = x^2 + 1$ và $g(x) = 3x - 2$. Tính đạo hàm của hàm hợp $h(x) = f(g(x))$ tại điểm $x = 1$.', 6, 'Theo quy tắc đạo hàm hàm hợp: $h\'(x) = f\'(g(x)) \\cdot g\'(x)$. Tại $x = 1$: $g(1) = 1, g\'(1) = 3$ và $f\'(u) = 2u \\Rightarrow f\'(1) = 2 \\Rightarrow h\'(1) = 2 \\cdot 3 = 6$.'),
          sa('g11-oc9-d2-sa6', 'Có bao nhiêu giá trị nguyên của tham số $m \\in [-5; 5]$ để hàm số $f(x) = x^3 - 3mx^2 + 3(2m - 1)x + 1$ có $f\'(x) \\ge 0$ với mọi $x \\in \\mathbb{R}$?', 1, '$f\'(x) = 3[x^2 - 2mx + (2m - 1)] \\ge 0, \\forall x \\in \\mathbb{R} \\iff \\Delta\' = m^2 - 2m + 1 = (m - 1)^2 \\le 0 \\iff m = 1$ (có duy nhất $1$ giá trị).')
        ]
      )
    ]
  }
], 'g11-c9', 'CHƯƠNG IX. ĐẠO HÀM & ÔN TẬP CUỐI NĂM');

export const G11_YEAR_END_REVIEW_LESSONS: LessonInfo[] = normalizeG11Lessons([
  // =========================================================================
  // BÀI TẬP ÔN TẬP CUỐI NĂM TOÁN 11
  // =========================================================================
  {
    id: 'g11-ontap-cuoi-nam',
    chapterId: 'g11-c9',
    title: 'Bài tập ôn tập cuối năm Toán 11',
    description: 'Hệ thống hóa toàn bộ kiến thức trọng tâm Toán 11 Kết nối tri thức với cuộc sống (Tập 1 & Tập 2): Lượng giác, Dãy số - Cấp số, Thống kê ghép nhóm, Giới hạn - Liên tục, Mũ - Lôgarit, Đạo hàm, Quan hệ song song và vuông góc trong không gian, Xác suất.',
    pageRange: 'Trang 105 – 110 (Tập 2)',
    keyTopics: [
      'Đại số & Giải tích: Hàm số và phương trình lượng giác; Cấp số cộng, cấp số nhân; Giới hạn và hàm số liên tục; Hàm số mũ và lôgarit; Đạo hàm và phương trình tiếp tuyến',
      'Hình học không gian: Quan hệ song song, phép chiếu song song; Quan hệ vuông góc, góc, khoảng cách và thể tích khối chóp, chóp cụt đều, lăng trụ',
      'Thống kê & Xác suất: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm; Biến cố hợp, giao, độc lập, công thức cộng và nhân xác suất'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-ontap-cn-de-1',
        'Đề ôn số 1 — Ôn tập cuối năm Toán 11 (Tổng hợp cả năm)',
        'Đề thi tổng hợp cuối năm Toán 11 số 1 bao quát toàn bộ 9 chương SGK Toán 11 theo chuẩn cấu trúc 2025.',
        [
          mc('g11-ocn-d1-mc1', 'Tập nghiệm của phương trình $\\cos x = \\dfrac{1}{2}$ là:', ['$x = \\pm \\dfrac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$', '$x = \\pm \\dfrac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$', '$x = \\dfrac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$', '$x = \\dfrac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$'], 0, 'Vì $\\cos\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$ nên $\\cos x = \\dfrac{1}{2} \\iff x = \\pm \\dfrac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.'),
          mc('g11-ocn-d1-mc2', 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và công sai $d = 4$. Số hạng thứ $10$ của cấp số cộng đó bằng:', ['$39$', '$43$', '$36$', '$40$'], 0, '$u_{10} = u_1 + 9d = 3 + 9 \\cdot 4 = 39$.'),
          mc('g11-ocn-d1-mc3', 'Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và công bội $q = 3$. Tổng $5$ số hạng đầu tiên của cấp số nhân đó bằng:', ['$242$', '$162$', '$80$', '$484$'], 0, '$S_5 = u_1 \\dfrac{1 - q^5}{1 - q} = 2 \\cdot \\dfrac{3^5 - 1}{3 - 1} = 242$.'),
          mc('g11-ocn-d1-mc4', 'Giá trị của giới hạn $\\lim_{n \\to +\\infty} \\dfrac{3n^2 + 2n - 1}{n^2 + 4}$ bằng:', ['$3$', '$2$', '$\\dfrac{3}{4}$', '$0$'], 0, '$\\lim_{n \\to +\\infty} \\dfrac{3 + \\frac{2}{n} - \\frac{1}{n^2}}{1 + \\frac{4}{n^2}} = 3$.'),
          mc('g11-ocn-d1-mc5', 'Giá trị của giới hạn $\\lim_{x \\to 2} \\dfrac{x^2 - 5x + 6}{x - 2}$ bằng:', ['$-1$', '$1$', '$0$', '$5$'], 0, '$\\lim_{x \\to 2} \\dfrac{(x - 2)(x - 3)}{x - 2} = \\lim_{x \\to 2} (x - 3) = -1$.'),
          mc('g11-ocn-d1-mc6', 'Với $a > 0, a \\ne 1$, giá trị của biểu thức $P = \\log_a (a^3 \\sqrt{a})$ bằng:', ['$\\dfrac{7}{2}$', '$\\dfrac{5}{2}$', '$3$', '$\\dfrac{3}{2}$'], 0, '$P = \\log_a \\left(a^{3 + 1/2}\\right) = \\log_a \\left(a^{7/2}\\right) = \\dfrac{7}{2}$.'),
          mc('g11-ocn-d1-mc7', 'Tập nghiệm của bất phương trình $\\left(\\dfrac{1}{2}\\right)^{x - 1} \\ge \\dfrac{1}{8}$ là:', ['$(-\\infty; 4]$', '$[4; +\\infty)$', '$(-\\infty; 3]$', '$[3; +\\infty)$'], 0, 'Vì cơ số $\\dfrac{1}{2} \\in (0; 1)$ nên $\\left(\\dfrac{1}{2}\\right)^{x - 1} \\ge \\left(\\dfrac{1}{2}\\right)^3 \\iff x - 1 \\le 3 \\iff x \\le 4$.'),
          mc('g11-ocn-d1-mc8', 'Đạo hàm của hàm số $y = x^3 - 2\\sin x + e^x$ là:', ['$y\' = 3x^2 - 2\\cos x + e^x$', '$y\' = 3x^2 + 2\\cos x + e^x$', '$y\' = x^2 - 2\\cos x + e^x$', '$y\' = 3x^2 - 2\\cos x + xe^{x-1}$'], 0, '$y\' = 3x^2 - 2\\cos x + e^x$.'),
          mc('g11-ocn-d1-mc9', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là đường thẳng đi qua $S$ và:', ['Song song với $AD$ và $BC$', 'Song song với $AB$ và $CD$', 'Cắt $AC$', 'Vuông góc với $BC$'], 0, 'Hai mặt phẳng $(SAD)$ và $(SBC)$ lần lượt chứa hai đường thẳng song song $AD$ và $BC$, nên giao tuyến của chúng đi qua $S$ và song song với $AD, BC$.'),
          mc('g11-ocn-d1-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Góc giữa đường thẳng $SD$ và mặt phẳng $(ABCD)$ bằng:', ['$60^\\circ$', '$30^\\circ$', '$45^\\circ$', '$90^\\circ$'], 0, 'Hình chiếu của $SD$ trên $(ABCD)$ là $AD$. Ta có $\\tan \\widehat{SDA} = \\dfrac{SA}{AD} = \\sqrt{3} \\Rightarrow \\widehat{SDA} = 60^\\circ$.'),
          mc('g11-ocn-d1-mc11', 'Cho khối chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $2a$ và chiều cao bằng $3a$. Thể tích của khối chóp $S.ABCD$ bằng:', ['$4a^3$', '$12a^3$', '$6a^3$', '$2a^3$'], 0, '$V = \\dfrac{1}{3} S_{ABCD} \\cdot h = \\dfrac{1}{3} (2a)^2 \\cdot 3a = 4a^3$.'),
          mc('g11-ocn-d1-mc12', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}6$ và $P(B) = 0{,}5$. Xác suất của biến cố hợp $A \\cup B$ bằng:', ['$0{,}8$', '$0{,}3$', '$1{,}1$', '$0{,}7$'], 0, '$P(A \\cup B) = P(A) + P(B) - P(A)P(B) = 0{,}6 + 0{,}5 - 0{,}3 = 0{,}8$.'),
          tf('g11-ocn-d1-tf1', 'Cho hàm số $f(x) = \\ln(x^2 + 1) - x$.', [
            'Tập xác định của hàm số là $D = \\mathbb{R}$.',
            'Đạo hàm cấp một của hàm số là $f\'(x) = \\dfrac{2x}{x^2 + 1} - 1 = -\\dfrac{(x - 1)^2}{x^2 + 1}$.',
            'Phương trình $f\'(x) = 0$ có nghiệm duy nhất $x = 1$.',
            'Đạo hàm cấp hai của hàm số tại $x = 1$ bằng $0$.'
          ], [true, true, true, true], 'd) $f\'\'(x) = \\dfrac{2 - 2x^2}{(x^2 + 1)^2} \\Rightarrow f\'\'(1) = 0$.'),
          tf('g11-ocn-d1-tf2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2a$, tâm $O$, cạnh bên $SA \\perp (ABCD)$ và $SA = 2a$.', [
            'Đường thẳng $BD \\perp (SAC)$.',
            'Góc giữa hai mặt phẳng $(SBC)$ và $(ABCD)$ bằng $45^\\circ$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng $a\\sqrt{2}$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $\\dfrac{8a^3}{3}$.'
          ], [true, true, true, true], 'a) $BD \\perp AC, BD \\perp SA \\Rightarrow BD \\perp (SAC)$. b) $\\widehat{SBA} = 45^\\circ$. c) $d(A, (SBC)) = \\dfrac{2a\\sqrt{2}}{2} = a\\sqrt{2}$. d) $V = \\dfrac{1}{3} (4a^2) \\cdot 2a = \\dfrac{8a^3}{3}$.'),
          tf('g11-ocn-d1-tf3', 'Thống kê thời gian tự học mỗi ngày (đơn vị: phút) của 40 học sinh lớp 11A được cho bởi bảng ghép nhóm: $[30; 60)$: 6 học sinh; $[60; 90)$: 14 học sinh; $[90; 120)$: 12 học sinh; $[120; 150)$: 8 học sinh.', [
            'Giá trị đại diện của các nhóm lần lượt là $45; 75; 105; 135$.',
            'Thời gian tự học trung bình của học sinh lớp 11A là $91{,}5$ phút.',
            'Nhóm chứa mốt của mẫu số liệu là nhóm $[60; 90)$.',
            'Trung vị của mẫu số liệu ghép nhóm bằng $90$ phút.'
          ], [true, true, true, true], 'b) $\\bar{x} = \\dfrac{6\\cdot 45 + 14\\cdot 75 + 12\\cdot 105 + 8\\cdot 135}{40} = \\dfrac{3660}{40} = 91{,}5$. d) Tần số tích lũy của 2 nhóm đầu là $6 + 14 = 20 = \\dfrac{n}{2}$, nên $M_e = 90$ phút.'),
          tf('g11-ocn-d1-tf4', 'Hai xạ thủ $A$ và $B$ bắn độc lập vào mục tiêu (mỗi người bắn 1 viên). Xác suất bắn trúng của $A$ là $0{,}75$ và của $B$ là $0{,}80$.', [
            'Xác suất cả hai xạ thủ đều bắn trúng mục tiêu là $0{,}60$.',
            'Xác suất cả hai xạ thủ đều bắn trượt mục tiêu là $0{,}05$.',
            'Xác suất có ít nhất một xạ thủ bắn trúng mục tiêu là $0{,}95$.',
            'Xác suất chỉ có đúng một xạ thủ bắn trúng mục tiêu là $0{,}35$.'
          ], [true, true, true, true], 'a) $0{,}75 \\cdot 0{,}80 = 0{,}60$. b) $0{,}25 \\cdot 0{,}20 = 0{,}05$. c) $1 - 0{,}05 = 0{,}95$. d) $0{,}95 - 0{,}60 = 0{,}35$.'),
          sa('g11-ocn-d1-sa1', 'Tìm nghiệm của phương trình $\\log_2 (x - 1) + \\log_2 (x + 1) = 3$.', 3, 'Điều kiện $x > 1$. Phương trình tương đương $\\log_2 (x^2 - 1) = 3 \\iff x^2 - 1 = 8 \\iff x^2 = 9 \\Rightarrow x = 3$ (do $x > 1$).'),
          sa('g11-ocn-d1-sa2', 'Tính tổng của cấp số nhân lùi vô hạn $S = 4 + 2 + 1 + \\dfrac{1}{2} + \\dots$', 8, 'Cấp số nhân lùi vô hạn có $u_1 = 4$, công bội $q = \\dfrac{1}{2} \\Rightarrow S = \\dfrac{u_1}{1 - q} = \\dfrac{4}{1 - 1/2} = 8$.'),
          sa('g11-ocn-d1-sa3', 'Tìm giá trị của tham số $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{x^2 - 9}{x - 3} & \\text{khi } x \\ne 3 \\\\ 2m & \\text{khi } x = 3 \\end{cases}$ liên tục tại điểm $x_0 = 3$.', 3, '$\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3} (x + 3) = 6$. Hàm số liên tục tại $x_0 = 3 \\iff 2m = 6 \\iff m = 3$.'),
          sa('g11-ocn-d1-sa4', 'Một chất điểm chuyển động theo phương trình $s(t) = t^3 - 3t^2 + 8t + 1$ ($t$ tính bằng giây, $s$ tính bằng mét). Tính gia tốc tức thời của chất điểm tại thời điểm $t = 4$ giây (đơn vị: $\\text{m/s}^2$).', 18, '$v(t) = 3t^2 - 6t + 8 \\Rightarrow a(t) = 6t - 6 \\Rightarrow a(4) = 18\\text{ m/s}^2$.'),
          sa('g11-ocn-d1-sa5', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $A$ với $AB = 3, AC = 4$ và cạnh bên $AA\' = 6$. Tính thể tích của khối lăng trụ $ABC.A\'B\'C\'$.', 36, '$S_{\\triangle ABC} = \\dfrac{1}{2} \\cdot 3 \\cdot 4 = 6 \\Rightarrow V = 6 \\cdot 6 = 36$.'),
          sa('g11-ocn-d1-sa6', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $6$. Tính khoảng cách giữa hai đường thẳng chéo nhau $A\'B\'$ và $CD$ (làm tròn đến hàng phần trăm).', 8.49, 'Đoạn vuông góc chung của $A\'B\'$ và $CD$ là $B\'C$ (hoặc $A\'D$) có độ dài $6\\sqrt{2} \\approx 8{,}49$.')
        ]
      ),
      makeLessonExam(
        'g11-ontap-cn-de-2',
        'Đề ôn số 2 — Ôn tập cuối năm Toán 11 (Tổng hợp cả năm)',
        'Đề thi tổng hợp cuối năm Toán 11 số 2 rèn luyện toàn diện kiến thức chương trình Toán 11.',
        [
          mc('g11-ocn-d2-mc1', 'Chu kì tuần hoàn của hàm số $y = \\sin 2x$ là:', ['$T = \\pi$', '$T = 2\\pi$', '$T = \\dfrac{\\pi}{2}$', '$T = 4\\pi$'], 0, 'Hàm số $y = \\sin(ax + b)$ có chu kì $T = \\dfrac{2\\pi}{|a|} = \\dfrac{2\\pi}{2} = \\pi$.'),
          mc('g11-ocn-d2-mc2', 'Cho cấp số cộng $(u_n)$ biết $u_1 = -2$ và $u_5 = 10$. Công sai $d$ của cấp số cộng bằng:', ['$3$', '$2$', '$4$', '$-3$'], 0, 'Ta có $u_5 = u_1 + 4d \\iff 10 = -2 + 4d \\iff d = 3$.'),
          mc('g11-ocn-d2-mc3', 'Giá trị của giới hạn $\\lim_{x \\to +\\infty} \\dfrac{2x - 3}{x + 1}$ bằng:', ['$2$', '$-3$', '$1$', '$0$'], 0, '$\\lim_{x \\to +\\infty} \\dfrac{2 - \\frac{3}{x}}{1 + \\frac{1}{x}} = 2$.'),
          mc('g11-ocn-d2-mc4', 'Tập xác định của hàm số $y = \\log_3 (4 - x)$ là:', ['$(-\\infty; 4)$', '$(4; +\\infty)$', '$(-\\infty; 4]$', '$\\mathbb{R} \\setminus \\{4\\}$'], 0, 'Điều kiện xác định: $4 - x > 0 \\iff x < 4$.'),
          mc('g11-ocn-d2-mc5', 'Nghiệm của phương trình $3^{2x - 1} = 27$ là:', ['$x = 2$', '$x = 1$', '$x = 3$', '$x = \\dfrac{3}{2}$'], 0, '$3^{2x - 1} = 3^3 \\iff 2x - 1 = 3 \\iff x = 2$.'),
          mc('g11-ocn-d2-mc6', 'Hệ số góc của tiếp tuyến với đồ thị hàm số $y = x^3 - 3x + 1$ tại điểm có hoành độ $x_0 = -2$ bằng:', ['$9$', '$-9$', '$3$', '$-5$'], 0, '$y\' = 3x^2 - 3 \\Rightarrow k = y\'(-2) = 3(-2)^2 - 3 = 9$.'),
          mc('g11-ocn-d2-mc7', 'Đạo hàm của hàm số $y = \\ln(x^2 + 2x + 3)$ tại điểm $x = 0$ bằng:', ['$\\dfrac{2}{3}$', '$\\dfrac{1}{3}$', '$2$', '$1$'], 0, '$y\' = \\dfrac{2x + 2}{x^2 + 2x + 3} \\Rightarrow y\'(0) = \\dfrac{2}{3}$.'),
          mc('g11-ocn-d2-mc8', 'Cho tứ diện $ABCD$. Gọi $G_1, G_2$ lần lượt là trọng tâm của các tam giác $ABC$ và $ABD$. Đường thẳng $G_1G_2$ song song với đường thẳng nào sau đây?', ['$CD$', '$AB$', '$BC$', '$AD$'], 0, 'Gọi $M$ là trung điểm $AB$. Trong $\\triangle MCD$ có $\\dfrac{MG_1}{MC} = \\dfrac{MG_2}{MD} = \\dfrac{1}{3} \\Rightarrow G_1G_2 \\parallel CD$.'),
          mc('g11-ocn-d2-mc9', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $A\'B$ và $B\'C$ bằng:', ['$60^\\circ$', '$45^\\circ$', '$90^\\circ$', '$30^\\circ$'], 0, 'Vì $A\'B \\parallel D\'C$ và $\\triangle B\'CD\'$ là tam giác đều nên $(A\'B, B\'C) = (D\'C, B\'C) = 60^\\circ$.'),
          mc('g11-ocn-d2-mc10', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $2a$, $SA \\perp (ABC)$ và $SA = 3a$. Góc giữa hai mặt phẳng $(SBC)$ và $(ABC)$ bằng:', ['$60^\\circ$', '$45^\\circ$', '$30^\\circ$', '$90^\\circ$'], 0, 'Gọi $M$ là trung điểm $BC \\Rightarrow AM = a\\sqrt{3}$ và $\\tan \\widehat{SMA} = \\dfrac{SA}{AM} = \\dfrac{3a}{a\\sqrt{3}} = \\sqrt{3} \\Rightarrow \\widehat{SMA} = 60^\\circ$.'),
          mc('g11-ocn-d2-mc11', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = 2a, OB = 3a, OC = 4a$. Thể tích của khối tứ diện $OABC$ bằng:', ['$4a^3$', '$24a^3$', '$8a^3$', '$12a^3$'], 0, '$V = \\dfrac{1}{6} OA \\cdot OB \\cdot OC = \\dfrac{1}{6} \\cdot 2a \\cdot 3a \\cdot 4a = 4a^3$.'),
          mc('g11-ocn-d2-mc12', 'Một hộp có 5 viên bi đỏ và 4 viên bi xanh. Lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để lấy được 2 viên bi cùng màu bằng:', ['$\\dfrac{4}{9}$', '$\\dfrac{5}{9}$', '$\\dfrac{5}{18}$', '$\\dfrac{1}{6}$'], 0, '$P = \\dfrac{C_5^2 + C_4^2}{C_9^2} = \\dfrac{10 + 6}{36} = \\dfrac{16}{36} = \\dfrac{4}{9}$.'),
          tf('g11-ocn-d2-tf1', 'Cho hàm số $f(x) = e^{2x} - 2x$.', [
            'Đạo hàm cấp một của hàm số là $f\'(x) = 2e^{2x} - 2$.',
            'Đạo hàm cấp hai của hàm số là $f\'\'(x) = 4e^{2x}$.',
            'Phương trình $f\'(x) = 0$ có nghiệm duy nhất $x = 0$.',
            'Phương trình tiếp tuyến của đồ thị hàm số tại điểm có hoành độ $x_0 = 0$ là $y = 1$.'
          ], [true, true, true, true], 'Tại $x_0 = 0$: $f(0) = e^0 - 0 = 1$ và $f\'(0) = 0$, nên tiếp tuyến là đường thẳng $y = 1$.'),
          tf('g11-ocn-d2-tf2', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $2a$ và chiều cao $SO = a\\sqrt{3}$. Gọi $M$ là trung điểm của $BC$.', [
            'Góc giữa mặt bên $(SBC)$ và mặt đáy $(ABCD)$ bằng $60^\\circ$.',
            'Độ dài trung đoạn $SM$ bằng $2a$.',
            'Khoảng cách từ tâm $O$ đến mặt bên $(SBC)$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $\\dfrac{4a^3\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'a) $\\tan \\widehat{SMO} = \\dfrac{SO}{OM} = \\dfrac{a\\sqrt{3}}{a} = \\sqrt{3} \\Rightarrow 60^\\circ$. b) $SM = \\sqrt{3a^2 + a^2} = 2a$. c) $d(O, (SBC)) = a \\sin 60^\\circ = \\dfrac{a\\sqrt{3}}{2}$. d) $V = \\dfrac{1}{3} (4a^2) \\cdot a\\sqrt{3} = \\dfrac{4a^3\\sqrt{3}}{3}$.'),
          tf('g11-ocn-d2-tf3', 'Một người gửi tiết kiệm $100$ triệu đồng vào ngân hàng theo hình thức lãi kép kì hạn 1 năm với lãi suất $r = 6\\%$/năm.', [
            'Số tiền cả vốn lẫn lãi sau $n$ năm được tính theo công thức $A_n = 100(1 + 0{,}06)^n$ (triệu đồng).',
            'Dãy số $(A_n)$ lập thành một cấp số nhân có công bội $q = 1{,}06$.',
            'Sau $5$ năm, số tiền người đó nhận được xấp xỉ $133{,}82$ triệu đồng.',
            'Để số tiền cả vốn lẫn lãi tăng gấp đôi (đạt $200$ triệu đồng), người đó cần gửi ít nhất $12$ năm.'
          ], [true, true, true, true], 'c) $100 \\cdot (1{,}06)^5 \\approx 133{,}82$. d) $n = \\log_{1{,}06} 2 \\approx 11{,}90$ năm $\\Rightarrow$ ít nhất $12$ năm.'),
          tf('g11-ocn-d2-tf4', 'Một mạch điện gồm hai linh kiện $L_1$ và $L_2$ hoạt động độc lập. Xác suất hoạt động tốt trong ca làm việc của $L_1$ là $0{,}9$ và của $L_2$ là $0{,}8$.', [
            'Xác suất cả hai linh kiện đều hoạt động tốt là $0{,}72$.',
            'Xác suất cả hai linh kiện đều bị hỏng là $0{,}02$.',
            'Xác suất có ít nhất một linh kiện hoạt động tốt là $0{,}98$.',
            'Xác suất chỉ có đúng một linh kiện hoạt động tốt là $0{,}26$.'
          ], [true, true, true, true], 'a) $0{,}9 \\cdot 0{,}8 = 0{,}72$. b) $0{,}1 \\cdot 0{,}2 = 0{,}02$. c) $1 - 0{,}02 = 0{,}98$. d) $0{,}98 - 0{,}72 = 0{,}26$.'),
          sa('g11-ocn-d2-sa1', 'Phương trình $\\sin x = \\dfrac{1}{2}$ có bao nhiêu nghiệm thuộc đoạn $[0; 2\\pi]$?', 2, 'Trên đoạn $[0; 2\\pi]$, phương trình $\\sin x = \\dfrac{1}{2}$ có $2$ nghiệm là $x = \\dfrac{\\pi}{6}$ và $x = \\dfrac{5\\pi}{6}$.'),
          sa('g11-ocn-d2-sa2', 'Tính tổng $10$ số hạng đầu tiên của cấp số cộng có số hạng đầu $u_1 = 2$ và công sai $d = 3$.', 155, '$S_{10} = \\dfrac{10}{2} [2u_1 + 9d] = 5(4 + 27) = 155$.'),
          sa('g11-ocn-d2-sa3', 'Tính giá trị của giới hạn $\\lim_{x \\to 1} \\dfrac{\\sqrt{x + 3} - 2}{x - 1}$ (viết dưới dạng số thập phân).', 0.25, '$\\lim_{x \\to 1} \\dfrac{x - 1}{(x - 1)(\\sqrt{x + 3} + 2)} = \\dfrac{1}{2 + 2} = 0{,}25$.'),
          sa('g11-ocn-d2-sa4', 'Cho hàm số $f(x) = \\dfrac{2x + 3}{x + 1}$. Tính giá trị của $f\'(0)$.', -1, '$f\'(x) = \\dfrac{-1}{(x + 1)^2} \\Rightarrow f\'(0) = -1$.'),
          sa('g11-ocn-d2-sa5', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, $SA \\perp (ABCD)$ và $SA = 8$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SCD)$ (viết dưới dạng số thập phân).', 4.8, 'Kẻ $AK \\perp SD \\Rightarrow AK \\perp (SCD)$ và $d(A, (SCD)) = AK = \\dfrac{SA \\cdot AD}{\\sqrt{SA^2 + AD^2}} = \\dfrac{8 \\cdot 6}{10} = 4{,}8$.'),
          sa('g11-ocn-d2-sa6', 'Cho khối chóp cụt đều có diện tích hai đáy lần lượt là $9$ và $36$, chiều cao bằng $4$. Tính thể tích của khối chóp cụt đều đó.', 84, '$V = \\dfrac{1}{3} \\cdot 4 \\cdot (9 + \\sqrt{9 \\cdot 36} + 36) = \\dfrac{4}{3} \\cdot 63 = 84$.')
        ]
      )
    ]
  }
], 'g11-c9', 'CHƯƠNG IX. ĐẠO HÀM & ÔN TẬP CUỐI NĂM');

