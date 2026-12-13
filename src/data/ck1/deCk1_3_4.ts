import { ExamSet } from '../../types/exam';

export const DE_CK1_03: ExamSet = {
  id: 'de-ck1-03',
  title: 'Đề ôn CK1 03',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề Minh Họa Số 3 (Chương trình GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 03 gồm 4 phần chuẩn cấu trúc kiểm tra cuối kì 1 Toán 12: Phần I (12 câu trắc nghiệm - 3,0đ), Phần II (3 câu Đúng/Sai - 3,0đ), Phần III (4 câu trả lời ngắn - 2,0đ), Phần IV (3 câu tự luận ghép bước - 2,0đ).',
  part1: [
    {
      id: 'ck1-d3-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Số điểm cực trị của hàm số trùng phương',
      prompt: 'Cho hàm số $y = x^4 - 2x^2 + 3$. Số điểm cực trị của hàm số đã cho là',
      options: [
        { key: 'A', content: '$0$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$2$.' },
        { key: 'D', content: '$3$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Ta có $y\' = 4x^3 - 4x = 4x(x^2 - 1) = 0 \\Leftrightarrow x \\in \\{-1; 0; 1\\}$. Đạo hàm có $3$ nghiệm đơn nên hàm số có $3$ điểm cực trị.',
      pedagogicalTip:
        'Với hàm trùng phương $y = ax^4 + bx^2 + c$: nếu $ab < 0$ hàm có $3$ cực trị, nếu $ab \\ge 0$ hàm có $1$ cực trị.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị nhỏ nhất của hàm số phân thức trên đoạn',
      prompt: 'Giá trị nhỏ nhất của hàm số $y = \\dfrac{x + 2}{x - 1}$ trên đoạn $[2; 4]$ bằng',
      options: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: '$4$.' },
        { key: 'C', content: '$1$.' },
        { key: 'D', content: '$\\dfrac{3}{2}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $y\' = \\dfrac{-3}{(x - 1)^2} < 0, \\forall x \\in [2; 4]$ nên hàm số nghịch biến trên $[2; 4]$. Do đó $\\min\\limits_{[2; 4]} y = y(4) = \\dfrac{4 + 2}{4 - 1} = 2$.',
      pedagogicalTip:
        'Hàm nhất biến liên tục trên $[a; b]$ luôn đạt GTLN và GTNN tại hai đầu mút $a, b$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Đường tiệm cận xiên của đồ thị hàm số',
      prompt: 'Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^2 - 3x + 5}{x + 1}$ là đường thẳng có phương trình',
      options: [
        { key: 'A', content: '$y = x - 4$.' },
        { key: 'B', content: '$y = x - 2$.' },
        { key: 'C', content: '$y = x + 4$.' },
        { key: 'D', content: '$y = x - 3$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Chia đa thức ta được $y = \\dfrac{x^2 - 3x + 5}{x + 1} = x - 4 + \\dfrac{9}{x + 1}$. Vì $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{9}{x + 1} = 0$ nên đường tiệm cận xiên là $y = x - 4$.',
      pedagogicalTip:
        'Thực hiện phép chia đa thức tử cho mẫu là cách nhanh và ít sai dấu nhất để tìm tiệm cận xiên.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Tâm đối xứng của đồ thị hàm số bậc ba',
      prompt: 'Đồ thị hàm số $y = x^3 - 3x^2 + 2$ nhận điểm nào sau đây làm tâm đối xứng?',
      options: [
        { key: 'A', content: '$(1; 0)$.' },
        { key: 'B', content: '$(-1; -2)$.' },
        { key: 'C', content: '$(1; 2)$.' },
        { key: 'D', content: '$(0; 2)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Tâm đối xứng (điểm uốn) của đồ thị hàm bậc ba thỏa mãn $y\'\' = 6x - 6 = 0 \\Leftrightarrow x = 1$. Khi đó $y(1) = 1 - 3 + 2 = 0$. Vậy tâm đối xứng là $I(1; 0)$.',
      pedagogicalTip:
        'Hoành độ tâm đối xứng đồ thị hàm bậc ba $y = ax^3 + bx^2 + cx + d$ luôn là $x_I = -\\dfrac{b}{3a}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Quy tắc hình hộp trong không gian',
      prompt: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Vectơ $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'}$ bằng vectơ nào sau đây?',
      tikzType: 'ck1_d3_p1_q5',
      options: [
        { key: 'A', content: '$\\overrightarrow{BD\'}$.' },
        { key: 'B', content: '$\\overrightarrow{AC\'}$.' },
        { key: 'C', content: '$\\overrightarrow{BD}$.' },
        { key: 'D', content: '$\\overrightarrow{B\'D}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Theo quy tắc hình hộp xuất phát từ đỉnh $B$, tổng ba vectơ cạnh cùng gốc $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'} = \\overrightarrow{BD\'}$.',
      pedagogicalTip:
        'Ba cạnh chung đỉnh $B$ cộng lại bằng vectơ đường chéo xuất phát từ $B$ đến đỉnh đối diện $D\'$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Góc giữa hai vectơ trong hình chóp tứ giác đều',
      prompt: 'Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh bằng $a$. Số đo góc giữa hai vectơ $\\overrightarrow{SA}$ và $\\overrightarrow{CD}$ bằng',
      tikzType: 'ck1_d3_p1_q6',
      options: [
        { key: 'A', content: '$60^\\circ$.' },
        { key: 'B', content: '$120^\\circ$.' },
        { key: 'C', content: '$90^\\circ$.' },
        { key: 'D', content: '$45^\\circ$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Vì $ABCD$ là hình vuông nên $\\overrightarrow{CD} = \\overrightarrow{BA}$. Do đó $(\\overrightarrow{SA}, \\overrightarrow{CD}) = (\\overrightarrow{SA}, \\overrightarrow{BA}) = (\\overrightarrow{AS}, \\overrightarrow{AB}) = \\widehat{SAB}$. Tam giác $SAB$ đều cạnh $a$ nên $\\widehat{SAB} = 60^\\circ$.',
      pedagogicalTip:
        'Nhớ tính chất $(-\\vec{u}, -\\vec{v}) = (\\vec{u}, \\vec{v})$: $(\\overrightarrow{SA}, \\overrightarrow{BA}) = (\\overrightarrow{AS}, \\overrightarrow{AB}) = \\widehat{SAB} = 60^\\circ$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Tọa độ vectơ theo các vectơ đơn vị trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho vectơ $\\vec{u} = -3\\vec{i} + 5\\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là',
      options: [
        { key: 'A', content: '$(-3; 0; 5)$.' },
        { key: 'B', content: '$(-3; 5; 0)$.' },
        { key: 'C', content: '$(0; -3; 5)$.' },
        { key: 'D', content: '$(3; 0; -5)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\vec{u} = -3\\vec{i} + 0\\vec{j} + 5\\vec{k}$, suy ra tọa độ của $\\vec{u}$ là $(-3; 0; 5)$.',
      pedagogicalTip:
        'Khi khuyết vectơ đơn vị $\\vec{j}$ thì tung độ bằng $0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Hình chiếu vuông góc của điểm lên trục tọa độ',
      prompt: 'Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $P(-2; 4; 7)$ lên trục $Oz$ có tọa độ là',
      options: [
        { key: 'A', content: '$(0; 0; 7)$.' },
        { key: 'B', content: '$(-2; 4; 0)$.' },
        { key: 'C', content: '$(0; 4; 7)$.' },
        { key: 'D', content: '$(-2; 0; 0)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Hình chiếu vuông góc của $P(x; y; z)$ lên trục $Oz$ giữ nguyên cao độ $z$ và cho $x = 0, y = 0$, nên tọa độ là $(0; 0; 7)$.',
      pedagogicalTip:
        'Chiếu lên trục nào thì giữ nguyên tọa độ trục đó, hai tọa độ còn lại bằng $0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Phép toán tọa độ vectơ trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2; -1; 4)$ và $\\vec{b} = (-1; 3; 2)$. Tọa độ của vectơ $2\\vec{a} - \\vec{b}$ là',
      options: [
        { key: 'A', content: '$(5; -5; 6)$.' },
        { key: 'B', content: '$(3; 2; 6)$.' },
        { key: 'C', content: '$(5; 1; 6)$.' },
        { key: 'D', content: '$(3; -5; 6)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $2\\vec{a} = (4; -2; 8)$, do đó $2\\vec{a} - \\vec{b} = (4 - (-1); -2 - 3; 8 - 2) = (5; -5; 6)$.',
      pedagogicalTip:
        'Tính từng hoành độ, tung độ, cao độ cẩn thận với phép trừ số âm.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Tọa độ trọng tâm tam giác trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(2; 1; -3)$, $B(0; 3; 1)$ và trọng tâm $G(1; 2; 0)$. Tọa độ đỉnh $C$ là',
      options: [
        { key: 'A', content: '$(1; 2; 2)$.' },
        { key: 'B', content: '$(1; 2; -2)$.' },
        { key: 'C', content: '$(3; 6; 0)$.' },
        { key: 'D', content: '$(-1; 0; 2)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $C = 3G - A - B = (3\\cdot 1 - 2 - 0; 3\\cdot 2 - 1 - 3; 3\\cdot 0 - (-3) - 1) = (1; 2; 2)$.',
      pedagogicalTip:
        'Từ $G = \\dfrac{A + B + C}{3}$ suy ra nhanh $C = 3G - A - B$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Thống kê lượng điện tiêu thụ (đơn vị: kWh) trong một tháng của một nhóm hộ gia đình được ghép thành các nhóm $[50; 100)$, $[100; 150)$, $[150; 200)$, $[200; 250)$ (tần số các nhóm đều khác $0$). Khoảng biến thiên của mẫu số liệu ghép nhóm trên là',
      options: [
        { key: 'A', content: '$200$.' },
        { key: 'B', content: '$50$.' },
        { key: 'C', content: '$150$.' },
        { key: 'D', content: '$250$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Khoảng biến thiên là $R = 250 - 50 = 200$ (kWh).',
      pedagogicalTip: 'Lấy đầu mút lớn nhất trừ đầu mút nhỏ nhất: $250 - 50 = 200$.',
      points: 0.25,
    },
    {
      id: 'ck1-d3-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Tính độ lệch chuẩn từ phương sai',
      prompt: 'Một mẫu số liệu ghép nhóm có phương sai $s^2 = 12,25$. Độ lệch chuẩn $s$ của mẫu số liệu đó bằng',
      options: [
        { key: 'A', content: '$3,5$.' },
        { key: 'B', content: '$6,125$.' },
        { key: 'C', content: '$150,06$.' },
        { key: 'D', content: '$2,5$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Độ lệch chuẩn $s = \\sqrt{s^2} = \\sqrt{12,25} = 3,5$.',
      pedagogicalTip: 'Độ lệch chuẩn là căn bậc hai số học của phương sai.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d3-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Bài toán tối ưu hóa lợi nhuận kinh tế',
      prompt:
        'Một trang trại nuôi cá hồi ước tính tổng chi phí (triệu đồng) để nuôi $x$ tấn cá trong một vụ là $C(x) = \\dfrac{1}{3}x^3 - 5x^2 + 45x + 100$ (với $0 < x \\le 30$). Giá bán cá hồi trên thị trường ổn định ở mức $69$ triệu đồng/tấn.',
      statements: [
        {
          id: 'ck1-d3-p2-q1-a',
          label: 'a',
          statement: 'Doanh thu khi bán $x$ tấn cá là $R(x) = 69x$ (triệu đồng).',
          isCorrect: true,
          explanation: 'Giá bán $69$ triệu đồng/tấn nên doanh thu bán $x$ tấn là $R(x) = 69x$. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q1-b',
          label: 'b',
          statement: 'Hàm lợi nhuận của trang trại là $P(x) = -\\dfrac{1}{3}x^3 + 5x^2 + 24x - 100$ (triệu đồng).',
          isCorrect: true,
          explanation:
            'Ta có $P(x) = R(x) - C(x) = 69x - \\left(\\dfrac{1}{3}x^3 - 5x^2 + 45x + 100\\right) = -\\dfrac{1}{3}x^3 + 5x^2 + 24x - 100$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q1-c',
          label: 'c',
          statement: 'Đạo hàm của hàm lợi nhuận là $P\'(x) = -x^2 + 10x + 24$.',
          isCorrect: true,
          explanation: 'Đạo hàm $P\'(x) = -x^2 + 10x + 24$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q1-d',
          label: 'd',
          statement: 'Để lợi nhuận thu được là lớn nhất, trang trại cần nuôi đúng $10$ tấn cá trong vụ đó.',
          isCorrect: false,
          explanation:
            'Giải $P\'(x) = 0 \\Leftrightarrow -x^2 + 10x + 24 = 0 \\Leftrightarrow x = 12$ (nhận) hoặc $x = -2$ (loại). Lập bảng biến thiên trên $(0; 30]$ thấy $P(x)$ đạt cực đại duy nhất tại $x = 12$ tấn, không phải $10$ tấn. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Kiểm tra nghiệm $P\'(x) = 0$: $-x^2 + 10x + 24 = -(x - 12)(x + 2) = 0 \\Rightarrow x = 12$.',
    },
    {
      id: 'ck1-d3-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Ứng dụng tọa độ Oxyz vào bài toán cột ăng-ten và dây cáp',
      prompt:
        'Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị: mét), mặt phẳng $(Oxy)$ là mặt sân phẳng, trục $Oz$ hướng thẳng đứng lên trên. Một cột ăng-ten dựng thẳng đứng tại vị trí $O(0; 0; 0)$ có đỉnh $S(0; 0; 12)$. Hai dây cáp néo cột được căng thẳng từ đỉnh $S$ đến hai điểm neo trên mặt sân là $A(5; 0; 0)$ và $B(0; 9; 0)$.',
      tikzType: 'ck1_d3_p2_q2',
      statements: [
        {
          id: 'ck1-d3-p2-q2-a',
          label: 'a',
          statement: 'Chiều cao của cột ăng-ten là $12$ m.',
          isCorrect: true,
          explanation: 'Đỉnh cột là $S(0; 0; 12)$ và chân cột tại $O(0; 0; 0)$ nên chiều cao $OS = 12$ m. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q2-b',
          label: 'b',
          statement: 'Tọa độ vectơ $\\overrightarrow{SA} = (5; 0; -12)$.',
          isCorrect: true,
          explanation: 'Ta có $\\overrightarrow{SA} = (5 - 0; 0 - 0; 0 - 12) = (5; 0; -12)$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q2-c',
          label: 'c',
          statement: 'Tổng độ dài của hai dây cáp $SA + SB$ bằng $28$ m.',
          isCorrect: true,
          explanation:
            'Ta có $SA = \\sqrt{5^2 + 0^2 + (-12)^2} = 13$ (m) và $SB = \\sqrt{0^2 + 9^2 + (-12)^2} = 15$ (m). Suy ra $SA + SB = 13 + 15 = 28$ (m). Vậy c) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q2-d',
          label: 'd',
          statement: 'Góc giữa hai dây cáp $SA$ và $SB$ bằng $60^\\circ$.',
          isCorrect: false,
          explanation:
            'Ta có $\\overrightarrow{SA} = (5; 0; -12)$ và $\\overrightarrow{SB} = (0; 9; -12)$, suy ra $\\cos\\widehat{ASB} = \\dfrac{0 + 0 + 144}{13 \\cdot 15} = \\dfrac{48}{65} \\neq \\dfrac{1}{2}$ (góc xấp xỉ $42,4^\\circ \\neq 60^\\circ$). Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Dùng bộ ba Pytago $(5; 12; 13)$ và $(9; 12; 15)$ để tính nhanh $SA = 13, SB = 15$.',
    },
    {
      id: 'ck1-d3-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Các số đặc trưng phân tán của mẫu số liệu ghép nhóm',
      prompt:
        'Thống kê tốc độ (đơn vị: km/h) của $40$ ô tô đi qua một trạm kiểm soát giao thông trên đường cao tốc được cho trong bảng ghép nhóm sau:\n[BẢNG_TOÁN]\nTốc độ (km/h) | $[60; 70)$ | $[70; 80)$ | $[80; 90)$ | $[90; 100)$ | $[100; 110)$\nSố ô tô | $4$ | $10$ | $16$ | $7$ | $3$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'ck1-d3-p2-q3-a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 50$ km/h.',
          isCorrect: true,
          explanation: 'Khoảng biến thiên $R = 110 - 60 = 50$ (km/h). Vậy a) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q3-b',
          label: 'b',
          statement: 'Nhóm chứa tứ phân vị thứ nhất $Q_1$ là $[70; 80)$.',
          isCorrect: true,
          explanation:
            'Với $n = 40$, $\\dfrac{n}{4} = 10$. Tần số tích lũy nhóm 1 là $4$, nhóm 2 là $4 + 10 = 14 \\ge 10$ nên nhóm chứa $Q_1$ là $[70; 80)$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q3-c',
          label: 'c',
          statement: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $\\Delta_Q = 14$.',
          isCorrect: true,
          explanation:
            'Ta có $Q_1 = 70 + \\dfrac{10 - 4}{10}\\cdot 10 = 76$. Với $\\dfrac{3n}{4} = 30$, tần số tích lũy đến hết nhóm $[80; 90)$ đúng bằng $4 + 10 + 16 = 30$ nên $Q_3 = 90$. Vậy $\\Delta_Q = 90 - 76 = 14$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d3-p2-q3-d',
          label: 'd',
          statement: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm trên nhỏ hơn $11$ km/h.',
          isCorrect: true,
          explanation:
            'Giá trị đại diện là $65; 75; 85; 95; 105$. Số trung bình $\\bar{x} = 83,75$. Phương sai $s^2 = 110,9375 \\Rightarrow s = \\sqrt{110,9375} \\approx 10,53 < 11$ (km/h). Vậy d) Đúng.',
        },
      ],
      pedagogicalTip:
        'Cả 4 mệnh đề đều đúng; kiểm tra kỹ $10,53 < 11$ (hoặc $s^2 = 110,9375 < 121$).',
    },
  ],
  part3: [
    {
      id: 'ck1-d3-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tối ưu diện tích khu đất rào 3 mặt',
      prompt:
        'Một bác nông dân có $240$ m lưới thép B40 và muốn dùng toàn bộ số lưới đó để rào ba mặt của một khu đất hình chữ nhật, mặt còn lại tận dụng bức tường gạch có sẵn (không cần rào). Hỏi diện tích lớn nhất có thể rào được của khu đất là bao nhiêu mét vuông?',
      acceptableAnswers: ['7200'],
      explanation:
        'Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với bức tường ($0 < x < 120$). Độ dài cạnh song song bức tường là $y = 240 - 2x$. Diện tích khu đất là $S(x) = x(240 - 2x) = -2x^2 + 240x$. Ta có $S\'(x) = -4x + 240 = 0 \\Leftrightarrow x = 60$. Diện tích lớn nhất là $S(60) = 60 \\cdot 120 = 7200$ ($\\text{m}^2$).',
      pedagogicalTip:
        'Với hình chữ nhật rào 3 mặt có tổng độ dài $L$, diện tích lớn nhất luôn đạt khi $2x = y = \\dfrac{L}{2}$, tức $S_{\\max} = \\dfrac{L^2}{8}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d3-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Ứng dụng tổng hợp lực vectơ trong không gian (cân bằng đèn chùm)',
      prompt:
        'Một chiếc đèn chùm có trọng lượng $30$ N được treo cân bằng bởi ba sợi dây cáp tạo thành một hình chóp tam giác đều $S.ABC$ với đỉnh $S$ là móc treo trên trần nhà. Biết ba sợi dây $SA, SB, SC$ đều hợp với phương thẳng đứng một góc $30^\\circ$ và lực căng trên mỗi sợi dây có độ lớn bằng nhau là $T$ (N). Tính giá trị của $T$ (làm tròn kết quả đến hàng phần mười).',
      tikzType: 'ck1_d3_p3_q2',
      acceptableAnswers: ['11.5', '11,5'],
      explanation:
        'Do đèn chùm ở trạng thái cân bằng, tổng thành phần thẳng đứng của ba lực căng cân bằng với trọng lực $P = 30$ N: $3T\\cos 30^\\circ = 30 \\Leftrightarrow T \\cdot \\dfrac{\\sqrt{3}}{2} = 10 \\Leftrightarrow T = \\dfrac{20}{\\sqrt{3}} \\approx 11,55 \\approx 11,5$ (N).',
      pedagogicalTip:
        'Chiếu phương trình cân bằng $\\vec{T}_1 + \\vec{T}_2 + \\vec{T}_3 + \\vec{P} = \\vec{0}$ lên phương thẳng đứng được ngay $3T\\cos\\alpha = P$.',
      points: 0.5,
    },
    {
      id: 'ck1-d3-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Tính phương sai mẫu số liệu ghép nhóm',
      prompt:
        'Thống kê số cuộc gọi chăm sóc khách hàng trong mỗi ngày của một tổng đài viên trong $30$ ngày được cho ở bảng sau:\n[BẢNG_TOÁN]\nSố cuộc gọi | $[10; 15)$ | $[15; 20)$ | $[20; 25)$ | $[25; 30)$ | $[30; 35)$\nSố ngày | $3$ | $8$ | $12$ | $5$ | $2$\n[/BẢNG_TOÁN]\nTính phương sai của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần mười).',
      acceptableAnswers: ['26.8', '26,8'],
      explanation:
        'Giá trị đại diện các nhóm là $12,5; 17,5; 22,5; 27,5; 32,5$. Số trung bình $\\bar{x} = \\dfrac{3\\cdot 12,5 + 8\\cdot 17,5 + 12\\cdot 22,5 + 5\\cdot 27,5 + 2\\cdot 32,5}{30} = \\dfrac{650}{30} = \\dfrac{65}{3}$. Phương sai $s^2 = \\dfrac{1}{30}\\sum n_i c_i^2 - \\left(\\dfrac{65}{3}\\right)^2 = \\dfrac{14887,5}{30} - \\dfrac{4225}{9} = 496,25 - 469,444... = 26,8055... \\approx 26,8$.',
      pedagogicalTip:
        'Giữ phân số $\\bar{x} = \\dfrac{65}{3}$ khi tính phương sai để tránh sai số làm tròn.',
      points: 0.5,
    },
    {
      id: 'ck1-d3-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tọa độ chuyển động của drone trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$ (đơn vị: mét), một thiết bị bay không người lái (drone) cất cánh từ điểm $A(2; 3; 0)$ bay thẳng đều với vectơ vận tốc $\\vec{v} = (3; -4; 2)$ (m/s). Sau $5$ giây bay, drone ở vị trí $B$. Tính khoảng cách $OB$ từ gốc tọa độ $O$ đến drone lúc đó (làm tròn kết quả đến hàng phần mười theo đơn vị mét).',
      tikzType: 'ck1_d3_p3_q4',
      acceptableAnswers: ['26.0', '26,0', '26'],
      explanation:
        'Sau $5$ giây, tọa độ điểm $B$ thỏa mãn $\\overrightarrow{AB} = 5\\vec{v} = (15; -20; 10) \\Rightarrow B = (2 + 15; 3 - 20; 0 + 10) = (17; -17; 10)$. Khoảng cách $OB = \\sqrt{17^2 + (-17)^2 + 10^2} = \\sqrt{289 + 289 + 100} = \\sqrt{678} \\approx 26,038 \\approx 26,0$ (m).',
      pedagogicalTip:
        'Vị trí sau $t$ giây bay thẳng đều từ $A$ với vận tốc $\\vec{v}$ là $B = A + t\\vec{v}$.',
      points: 0.5,
    },
  ],
  part4: [
    {
      id: 'ck1-d3-p4-q1',
      part: 'part4',
      number: 1,
      topic: 'Tối ưu diện tích inox làm bể nước không nắp',
      problemStatement:
        'Một xưởng cơ khí muốn gia công một bể nước hình hộp chữ nhật không nắp bằng inox có đáy là hình vuông và thể tích chứa là $32\\text{ m}^3$. Tìm độ dài cạnh đáy của bể nước để diện tích inox cần dùng là nhỏ nhất.',
      conclusionTarget: 'Độ dài cạnh đáy của bể nước là $x = 4$ m.',
      steps: [
        {
          id: 'ck1-d3-p4-q1-s1',
          originalIndex: 1,
          roleDescription: 'Đặt ẩn cạnh đáy và biểu diễn chiều cao bể theo thể tích',
          content:
            'Gọi $x > 0$ (m) là độ dài cạnh đáy hình vuông và $h > 0$ (m) là chiều cao của bể nước. Vì thể tích bể là $V = x^2 h = 32$ nên $h = \\dfrac{32}{x^2}$.',
        },
        {
          id: 'ck1-d3-p4-q1-s2',
          originalIndex: 2,
          roleDescription: 'Lập hàm diện tích toàn phần (không nắp) theo x',
          content:
            'Diện tích inox cần dùng gồm $1$ đáy và $4$ mặt bên: $S(x) = x^2 + 4xh = x^2 + 4x \\cdot \\dfrac{32}{x^2} = x^2 + \\dfrac{128}{x}$ với $x \\in (0; +\\infty)$.',
        },
        {
          id: 'ck1-d3-p4-q1-s3',
          originalIndex: 3,
          roleDescription: 'Tính đạo hàm và tìm điểm tới hạn',
          content:
            'Ta có $S\'(x) = 2x - \\dfrac{128}{x^2} = \\dfrac{2(x^3 - 64)}{x^2}$. Giải $S\'(x) = 0 \\Leftrightarrow x^3 = 64 \\Leftrightarrow x = 4$ (nhận).',
        },
        {
          id: 'ck1-d3-p4-q1-s4',
          originalIndex: 4,
          roleDescription: 'Xét dấu đạo hàm và kết luận',
          content:
            'Trên $(0; 4)$ có $S\'(x) < 0$ và trên $(4; +\\infty)$ có $S\'(x) > 0$, nên $S(x)$ đạt giá trị nhỏ nhất tại $x = 4$. Vậy độ dài cạnh đáy của bể nước cần tìm là $4$ m.',
        },
      ],
      pedagogicalTip:
        'Bể không nắp chỉ có $1$ mặt đáy nên $S = x^2 + 4xh$ (không phải $2x^2 + 4xh$).',
      teacherAnalysis: 'Bài toán tối ưu hóa hình học không gian cơ bản trong Chương I Toán 12.',
      points: 0.5,
    },
    {
      id: 'ck1-d3-p4-q2',
      part: 'part4',
      number: 2,
      topic: 'Tọa độ trung điểm, độ dài và điều kiện vuông góc trong Oxyz',
      problemStatement:
        'Trong không gian $Oxyz$, cho ba điểm $A(1; -2; 3)$, $B(3; 0; 1)$ và $C(2; 2; -1)$.\na) Tìm tọa độ trung điểm $M$ của đoạn thẳng $AB$ và tính độ dài đoạn thẳng $AB$.\nb) Tìm tọa độ điểm $D$ thuộc mặt phẳng $(Oxy)$ sao cho đường thẳng $CD$ vuông góc với cả đường thẳng $AB$ và trục $Ox$.',
      conclusionTarget: '$M(2; -1; 2)$, $AB = 2\\sqrt{3}$ và $D(2; 3; 0)$.',
      steps: [
        {
          id: 'ck1-d3-p4-q2-s1',
          originalIndex: 1,
          roleDescription: 'Tìm tọa độ trung điểm M của AB (ý a)',
          content:
            'Trung điểm $M$ của đoạn thẳng $AB$ có tọa độ $M\\left(\\dfrac{1 + 3}{2}; \\dfrac{-2 + 0}{2}; \\dfrac{3 + 1}{2}\\right) = (2; -1; 2)$.',
        },
        {
          id: 'ck1-d3-p4-q2-s2',
          originalIndex: 2,
          roleDescription: 'Tính vectơ AB và độ dài đoạn AB (ý a)',
          content:
            'Ta có $\\overrightarrow{AB} = (2; 2; -2)$, suy ra độ dài đoạn thẳng $AB = \\sqrt{2^2 + 2^2 + (-2)^2} = \\sqrt{12} = 2\\sqrt{3}$.',
        },
        {
          id: 'ck1-d3-p4-q2-s3',
          originalIndex: 3,
          roleDescription: 'Tham số hóa điểm D thuộc (Oxy) và lập hệ điều kiện vuông góc (ý b)',
          content:
            'Vì $D \\in (Oxy)$ nên gọi $D(x; y; 0)$, suy ra $\\overrightarrow{CD} = (x - 2; y - 2; 1)$. Đường thẳng $CD$ vuông góc với trục $Ox$ (có vectơ chỉ phương $\\vec{i} = (1; 0; 0)$) và vuông góc với $AB$ nên $\\overrightarrow{CD} \\cdot \\vec{i} = 0$ và $\\overrightarrow{CD} \\cdot \\overrightarrow{AB} = 0$.',
        },
        {
          id: 'ck1-d3-p4-q2-s4',
          originalIndex: 4,
          roleDescription: 'Giải hệ phương trình tìm tọa độ điểm D (ý b)',
          content:
            'Ta có $x - 2 = 0 \\Leftrightarrow x = 2$, và $2(x - 2) + 2(y - 2) - 2\\cdot 1 = 0 \\Leftrightarrow 2(y - 2) - 2 = 0 \\Leftrightarrow y = 3$. Vậy tọa độ điểm cần tìm là $D(2; 3; 0)$.',
        },
      ],
      pedagogicalTip:
        'Điểm thuộc mặt phẳng $(Oxy)$ luôn có cao độ $z = 0$, nên chỉ cần giải $2$ phương trình cho $2$ ẩn $x, y$.',
      teacherAnalysis: 'Củng cố toàn diện các phép toán tọa độ điểm, độ dài và điều kiện vuông góc trong $Oxyz$.',
      points: 0.75,
    },
    {
      id: 'ck1-d3-p4-q3',
      part: 'part4',
      number: 3,
      topic: 'Ứng dụng Oxyz tính diện tích và góc nghiêng mái che sân thượng',
      problemStatement:
        'Một mái che sân thượng có dạng hình chữ nhật $ABCD$ được nâng nghiêng so với mặt sàn nằm ngang. Chọn hệ trục tọa độ $Oxyz$ (đơn vị: mét) với mặt sàn là $(Oxy)$, trục $Oz$ hướng thẳng đứng lên trên, biết tọa độ các đỉnh của mái che là $A(0; 0; 3)$, $B(4; 0; 3)$, $C(4; 6; 5)$ và $D(0; 6; 5)$.\na) Chứng minh $ABCD$ là hình chữ nhật và tính diện tích của mái che.\nb) Tính góc nghiêng của mái che so với mặt sàn nằm ngang (tức là góc giữa hai vectơ $\\overrightarrow{AD}$ và $\\overrightarrow{AD\'}$ với $D\'(0; 6; 3)$ là hình chiếu của $D$ lên mặt phẳng $(ABCD\')$ song song với mặt sàn), làm tròn kết quả đến hàng phần mười của độ.',
      tikzType: 'ck1_d3_p4_q3',
      conclusionTarget: 'Diện tích mái che $S = 8\\sqrt{10}\\text{ m}^2$ và góc nghiêng $\\approx 18,4^\\circ$.',
      steps: [
        {
          id: 'ck1-d3-p4-q3-s1',
          originalIndex: 1,
          roleDescription: 'Chứng minh ABCD là hình chữ nhật (ý a)',
          content:
            'Ta có $\\overrightarrow{AB} = (4; 0; 0)$, $\\overrightarrow{DC} = (4; 0; 0) \\Rightarrow \\overrightarrow{AB} = \\overrightarrow{DC}$ nên $ABCD$ là hình bình hành. Lại có $\\overrightarrow{AD} = (0; 6; 2)$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 4\\cdot 0 + 0\\cdot 6 + 0\\cdot 2 = 0 \\Rightarrow AB \\perp AD$. Vậy $ABCD$ là hình chữ nhật.',
        },
        {
          id: 'ck1-d3-p4-q3-s2',
          originalIndex: 2,
          roleDescription: 'Tính độ dài hai cạnh và diện tích mái che (ý a)',
          content:
            'Ta có $AB = 4$ (m) và $AD = \\sqrt{0^2 + 6^2 + 2^2} = \\sqrt{40} = 2\\sqrt{10}$ (m). Do đó diện tích mái che là $S = AB \\cdot AD = 8\\sqrt{10} \\approx 25,30$ ($\\text{m}^2$).',
        },
        {
          id: 'ck1-d3-p4-q3-s3',
          originalIndex: 3,
          roleDescription: 'Tính cosin góc giữa hai vectơ AD và AD\' (ý b)',
          content:
            'Với $D\'(0; 6; 3)$, ta có $\\overrightarrow{AD\'} = (0; 6; 0)$ nên $AD\' = 6$. Khi đó $\\cos(\\overrightarrow{AD}, \\overrightarrow{AD\'}) = \\dfrac{\\overrightarrow{AD} \\cdot \\overrightarrow{AD\'}}{AD \\cdot AD\'} = \\dfrac{0\\cdot 0 + 6\\cdot 6 + 2\\cdot 0}{2\\sqrt{10} \\cdot 6} = \\dfrac{3}{\\sqrt{10}}$.',
        },
        {
          id: 'ck1-d3-p4-q3-s4',
          originalIndex: 4,
          roleDescription: 'Suy ra góc nghiêng của mái che (ý b)',
          content:
            'Từ $\\cos\\alpha = \\dfrac{3}{\\sqrt{10}}$, suy ra góc nghiêng của mái che so với mặt sàn nằm ngang là $\\alpha = \\arccos\\left(\\dfrac{3}{\\sqrt{10}}\\right) \\approx 18,4^\\circ$.',
        },
      ],
      pedagogicalTip:
        'Muốn chứng minh tứ giác là hình chữ nhật bằng vectơ: chứng minh là hình bình hành ($\\overrightarrow{AB} = \\overrightarrow{DC}$) và có một góc vuông ($\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$).',
      teacherAnalysis: 'Bài toán thực tế chuẩn chương trình GDPT 2018 về hình học tọa độ Oxyz.',
      points: 0.75,
    },
  ],
};

export const DE_CK1_04: ExamSet = {
  id: 'de-ck1-04',
  title: 'Đề ôn CK1 04',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề Minh Họa Số 4 (Chương trình GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 04 gồm 4 phần chuẩn cấu trúc kiểm tra cuối kì 1 Toán 12: Phần I (12 câu trắc nghiệm - 3,0đ), Phần II (3 câu Đúng/Sai - 3,0đ), Phần III (4 câu trả lời ngắn - 2,0đ), Phần IV (3 câu tự luận ghép bước - 2,0đ).',
  part1: [
    {
      id: 'ck1-d4-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số nhất biến',
      prompt: 'Cho hàm số $y = \\dfrac{2x - 1}{x + 2}$. Phát biểu nào sau đây đúng?',
      options: [
        { key: 'A', content: 'Hàm số đồng biến trên $(-\\infty; -2)$ và $(-2; +\\infty)$.' },
        { key: 'B', content: 'Hàm số nghịch biến trên $(-\\infty; -2)$ và $(-2; +\\infty)$.' },
        { key: 'C', content: 'Hàm số đồng biến trên $\\mathbb{R}$.' },
        { key: 'D', content: 'Hàm số có một điểm cực trị.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $y\' = \\dfrac{2\\cdot 2 - (-1)\\cdot 1}{(x + 2)^2} = \\dfrac{5}{(x + 2)^2} > 0, \\forall x \\neq -2$. Vậy hàm số đồng biến trên từng khoảng $(-\\infty; -2)$ và $(-2; +\\infty)$.',
      pedagogicalTip:
        'Hàm nhất biến $y = \\dfrac{ax + b}{cx + d}$ không bao giờ có cực trị và luôn đơn điệu trên từng khoảng xác định.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị lớn nhất của hàm bậc ba trên đoạn',
      prompt: 'Giá trị lớn nhất của hàm số $y = x^3 - 3x^2 + 5$ trên đoạn $[0; 3]$ bằng',
      options: [
        { key: 'A', content: '$5$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$9$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $y\' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$ (đều thuộc $[0; 3]$). Tính $y(0) = 5$, $y(2) = 1$, $y(3) = 5$. Vậy $\\max\\limits_{[0; 3]} y = 5$.',
      pedagogicalTip:
        'Tính trực tiếp giá trị hàm số tại các điểm đầu mút và nghiệm đạo hàm nằm trong đoạn $[0; 3]$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Tổng số đường tiệm cận của đồ thị hàm số phân thức',
      prompt: 'Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\dfrac{x - 1}{x^2 - 4}$ là',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$2$.' },
        { key: 'C', content: '$1$.' },
        { key: 'D', content: '$4$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\lim\\limits_{x \\to \\pm\\infty} y = 0$ nên có $1$ tiệm cận ngang $y = 0$. Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = \\pm 2$ đều không là nghiệm của tử số $x - 1$, nên có $2$ tiệm cận đứng $x = 2$ và $x = -2$. Tổng cộng có $3$ đường tiệm cận.',
      pedagogicalTip:
        'Kiểm tra kỹ nghiệm của mẫu có trùng với nghiệm của tử hay không trước khi đếm tiệm cận đứng.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Nhận biết đường tiệm cận xiên',
      prompt: 'Đường thẳng nào sau đây là tiệm cận xiên của đồ thị hàm số $y = 2x - 1 + \\dfrac{3}{x - 2}$?',
      options: [
        { key: 'A', content: '$y = 2x - 1$.' },
        { key: 'B', content: '$y = 2x + 1$.' },
        { key: 'C', content: '$y = x - 2$.' },
        { key: 'D', content: '$y = 3x - 1$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Vì $\\lim\\limits_{x \\to \\pm\\infty} [y - (2x - 1)] = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{3}{x - 2} = 0$ nên tiệm cận xiên là $y = 2x - 1$.',
      pedagogicalTip:
        'Khi hàm số đã viết sẵn dưới dạng $y = ax + b + \\dfrac{k}{x - x_0}$ ($a \\neq 0, k \\neq 0$) thì tiệm cận xiên là $y = ax + b$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Tổng ba vectơ trong hình lăng trụ tam giác',
      prompt: 'Cho hình lăng trụ tam giác $ABC.A\'B\'C\'$. Vectơ $\\overrightarrow{AA\'} + \\overrightarrow{AB} + \\overrightarrow{B\'C\'}$ bằng vectơ nào sau đây?',
      tikzType: 'ck1_d4_p1_q5',
      options: [
        { key: 'A', content: '$\\overrightarrow{AC\'}$.' },
        { key: 'B', content: '$\\overrightarrow{A\'C}$.' },
        { key: 'C', content: '$\\overrightarrow{BC\'}$.' },
        { key: 'D', content: '$\\overrightarrow{AB\'}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\overrightarrow{AA\'} + \\overrightarrow{AB} = \\overrightarrow{AB\'}$ (quy tắc hình bình hành trong mặt bên $ABB\'A\'$). Do đó $\\overrightarrow{AA\'} + \\overrightarrow{AB} + \\overrightarrow{B\'C\'} = \\overrightarrow{AB\'} + \\overrightarrow{B\'C\'} = \\overrightarrow{AC\'}$.',
      pedagogicalTip:
        'Dùng $\\overrightarrow{AA\'} = \\overrightarrow{BB\'}$ để nối đuôi nhanh: $\\overrightarrow{AB} + \\overrightarrow{BB\'} + \\overrightarrow{B\'C\'} = \\overrightarrow{AC\'}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Tích vô hướng hai vectơ từ độ dài và góc',
      prompt:
        'Trong không gian, cho hai vectơ $\\vec{a}, \\vec{b}$ khác $\\vec{0}$ thỏa mãn $|\\vec{a}| = 3$, $|\\vec{b}| = 4$ và $(\\vec{a}, \\vec{b}) = 120^\\circ$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng',
      options: [
        { key: 'A', content: '$-6$.' },
        { key: 'B', content: '$6$.' },
        { key: 'C', content: '$-6\\sqrt{3}$.' },
        { key: 'D', content: '$6\\sqrt{3}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\vec{a} \\cdot \\vec{b} = |\\vec{a}| \\cdot |\\vec{b}| \\cdot \\cos 120^\\circ = 3 \\cdot 4 \\cdot \\left(-\\dfrac{1}{2}\\right) = -6$.',
      pedagogicalTip:
        'Góc tù $120^\\circ$ có $\\cos 120^\\circ = -\\dfrac{1}{2} < 0$ nên tích vô hướng mang dấu âm.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Điểm đối xứng qua mặt phẳng tọa độ trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, điểm đối xứng với điểm $M(1; -3; 4)$ qua mặt phẳng $(Oyz)$ có tọa độ là',
      options: [
        { key: 'A', content: '$(-1; -3; 4)$.' },
        { key: 'B', content: '$(1; 3; -4)$.' },
        { key: 'C', content: '$(0; -3; 4)$.' },
        { key: 'D', content: '$(-1; 3; -4)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Đối xứng qua mặt phẳng $(Oyz)$ giữ nguyên $y, z$ và đổi dấu $x$. Vậy điểm đối xứng với $M(1; -3; 4)$ là $(-1; -3; 4)$.',
      pedagogicalTip:
        'Phân biệt: hình chiếu qua $(Oyz)$ cho $x = 0$, còn đối xứng qua $(Oyz)$ đổi $x$ thành $-x$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ điểm từ vectơ vị trí OM',
      prompt: 'Trong không gian $Oxyz$, cho $\\overrightarrow{OM} = 2\\vec{i} - \\vec{j} + 4\\vec{k}$. Tọa độ điểm $M$ là',
      options: [
        { key: 'A', content: '$(2; -1; 4)$.' },
        { key: 'B', content: '$(-2; 1; -4)$.' },
        { key: 'C', content: '$(2; 1; 4)$.' },
        { key: 'D', content: '$(4; -1; 2)$.' },
      ],
      correctAnswer: 'A',
      explanation: 'Tọa độ điểm $M$ trùng với tọa độ vectơ $\\overrightarrow{OM}$ nên $M(2; -1; 4)$.',
      pedagogicalTip: 'Đọc lần lượt hệ số trước $\\vec{i}, \\vec{j}, \\vec{k}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Độ dài đoạn thẳng trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 0)$ và $B(-2; 3; 2)$. Độ dài đoạn thẳng $AB$ bằng',
      options: [
        { key: 'A', content: '$6$.' },
        { key: 'B', content: '$36$.' },
        { key: 'C', content: '$2\\sqrt{5}$.' },
        { key: 'D', content: '$4\\sqrt{2}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\overrightarrow{AB} = (-4; 4; 2) \\Rightarrow AB = \\sqrt{(-4)^2 + 4^2 + 2^2} = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6$.',
      pedagogicalTip: 'Nhớ khai căn bậc hai sau khi tính tổng bình phương $36$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Điều kiện hai vectơ vuông góc trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; m; -2)$ và $\\vec{b} = (2; -1; 3)$. Giá trị của tham số $m$ để $\\vec{a} \\perp \\vec{b}$ là',
      options: [
        { key: 'A', content: '$-4$.' },
        { key: 'B', content: '$4$.' },
        { key: 'C', content: '$-2$.' },
        { key: 'D', content: '$2$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow 1\\cdot 2 + m(-1) + (-2)\\cdot 3 = 0 \\Leftrightarrow 2 - m - 6 = 0 \\Leftrightarrow m = -4$.',
      pedagogicalTip: 'Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Ý nghĩa các số đặc trưng đo mức độ phân tán',
      prompt:
        'Trong các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm, số đặc trưng nào không bị ảnh hưởng bởi các giá trị bất thường (ngoại lệ)?',
      options: [
        { key: 'A', content: 'Khoảng tứ phân vị.' },
        { key: 'B', content: 'Khoảng biến thiên.' },
        { key: 'C', content: 'Phương sai.' },
        { key: 'D', content: 'Độ lệch chuẩn.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ chỉ phụ thuộc vào $50\\%$ số liệu ở giữa nên không bị ảnh hưởng bởi các giá trị bất thường (ngoại lệ) ở hai đầu mẫu số liệu.',
      pedagogicalTip:
        'Đây là kiến thức trọng tâm SGK Toán 12 Chương III: ưu điểm nổi bật của khoảng tứ phân vị so với khoảng biến thiên và phương sai.',
      points: 0.25,
    },
    {
      id: 'ck1-d4-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Độ lệch chuẩn từ phương sai',
      prompt:
        'Thống kê thời gian sử dụng điện thoại mỗi ngày (giờ) của một nhóm học sinh thu được số trung bình $\\bar{x} = 2,5$ giờ và phương sai $s^2 = 0,64$. Độ lệch chuẩn $s$ của mẫu số liệu đó bằng',
      options: [
        { key: 'A', content: '$0,8$ giờ.' },
        { key: 'B', content: '$0,4$ giờ.' },
        { key: 'C', content: '$0,64$ giờ.' },
        { key: 'D', content: '$1,6$ giờ.' },
      ],
      correctAnswer: 'A',
      explanation: 'Độ lệch chuẩn $s = \\sqrt{s^2} = \\sqrt{0,64} = 0,8$ (giờ).',
      pedagogicalTip: 'Độ lệch chuẩn có cùng đơn vị đo với số liệu gốc (giờ).',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d4-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Ứng dụng đạo hàm vào mô hình nồng độ thuốc trong máu',
      prompt:
        'Nồng độ thuốc $C(t)$ (mg/lít) trong máu của một bệnh nhân sau $t$ giờ tiêm ($t \\ge 0$) được mô hình hóa bởi hàm số $C(t) = \\dfrac{12t}{t^2 + 4}$.',
      statements: [
        {
          id: 'ck1-d4-p2-q1-a',
          label: 'a',
          statement: 'Ngay tại thời điểm tiêm ($t = 0$), nồng độ thuốc trong máu bằng $0$ mg/lít.',
          isCorrect: true,
          explanation: 'Thay $t = 0$ vào công thức được $C(0) = \\dfrac{12 \\cdot 0}{0^2 + 4} = 0$ (mg/lít). Vậy a) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q1-b',
          label: 'b',
          statement: 'Đạo hàm của hàm số là $C\'(t) = \\dfrac{12(4 - t^2)}{(t^2 + 4)^2}$.',
          isCorrect: true,
          explanation:
            'Ta có $C\'(t) = \\dfrac{12(t^2 + 4) - 12t(2t)}{(t^2 + 4)^2} = \\dfrac{12(4 - t^2)}{(t^2 + 4)^2}$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q1-c',
          label: 'c',
          statement: 'Nồng độ thuốc trong máu đạt cực đại tại thời điểm $t = 2$ giờ với nồng độ lớn nhất là $3$ mg/lít.',
          isCorrect: true,
          explanation:
            'Với $t \\ge 0$, $C\'(t) = 0 \\Leftrightarrow t = 2$; $C\'(t) > 0$ trên $(0; 2)$ và $C\'(t) < 0$ trên $(2; +\\infty)$. Vậy nồng độ đạt cực đại và lớn nhất tại $t = 2$ với $C(2) = \\dfrac{24}{8} = 3$ (mg/lít). Vậy c) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q1-d',
          label: 'd',
          statement: 'Sau một khoảng thời gian rất dài ($t \\to +\\infty$), nồng độ thuốc trong máu tiến dần về $1$ mg/lít.',
          isCorrect: false,
          explanation:
            'Ta có $\\lim\\limits_{t \\to +\\infty} \\dfrac{12t}{t^2 + 4} = 0$, nên nồng độ thuốc tiến dần về $0$ mg/lít, không phải $1$ mg/lít. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Bậc tử ($1$) nhỏ hơn bậc mẫu ($2$) nên giới hạn khi $t \\to +\\infty$ luôn bằng $0$ (thuốc đào thải hết theo thời gian).',
    },
    {
      id: 'ck1-d4-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Ứng dụng Oxyz vào chuyển động khinh khí cầu',
      prompt:
        'Một khinh khí cầu đang lơ lửng tại vị trí $A(100; 200; 150)$ trong không gian $Oxyz$ (đơn vị: mét, mặt đất là $(Oxy)$, trục $Oz$ hướng thẳng đứng lên trên). Dưới tác động của gió, khinh khí cầu bay thẳng đều đến vị trí $B(160; 280; 170)$ trong $20$ giây.',
      tikzType: 'ck1_d4_p2_q2',
      statements: [
        {
          id: 'ck1-d4-p2-q2-a',
          label: 'a',
          statement: 'Độ cao của khinh khí cầu so với mặt đất tại vị trí $A$ là $150$ m.',
          isCorrect: true,
          explanation: 'Cao độ của $A$ là $z_A = 150$ nên độ cao so với mặt đất $(Oxy)$ là $150$ m. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q2-b',
          label: 'b',
          statement: 'Vectơ biểu diễn độ dịch chuyển của khinh khí cầu từ $A$ đến $B$ là $\\overrightarrow{AB} = (60; 80; 20)$.',
          isCorrect: true,
          explanation: 'Ta có $\\overrightarrow{AB} = (160 - 100; 280 - 200; 170 - 150) = (60; 80; 20)$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q2-c',
          label: 'c',
          statement: 'Tốc độ bay của khinh khí cầu (làm tròn đến hàng phần mười) là $5,1$ m/s.',
          isCorrect: true,
          explanation:
            'Quãng đường $AB = \\sqrt{60^2 + 80^2 + 20^2} = \\sqrt{10400} \\approx 101,98$ (m). Tốc độ $v = \\dfrac{AB}{20} \\approx 5,099 \\approx 5,1$ (m/s). Vậy c) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q2-d',
          label: 'd',
          statement: 'Nếu giữ nguyên vận tốc và hướng gió, sau $10$ giây tiếp theo (tính từ vị trí $B$), khinh khí cầu ở độ cao $190$ m.',
          isCorrect: false,
          explanation:
            'Trong $20$ giây độ cao tăng $20$ m (từ $150$ lên $170$), nên trong $10$ giây tiếp theo độ cao chỉ tăng thêm $10$ m, đạt $170 + 10 = 180$ m $\\neq 190$ m. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Vectơ vận tốc là $\\vec{v} = \\dfrac{1}{20}\\overrightarrow{AB} = (3; 4; 1)$ m/s, suy ra mỗi giây cao độ tăng thêm $1$ m.',
    },
    {
      id: 'ck1-d4-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm',
      prompt:
        'Kết quả đo chiều cao (đơn vị: cm) của $50$ cây giống sau $3$ tháng trồng tại một vườn ươm được thống kê như sau:\n[BẢNG_TOÁN]\nChiều cao (cm) | $[20; 25)$ | $[25; 30)$ | $[30; 35)$ | $[35; 40)$ | $[40; 45)$\nSố cây giống | $5$ | $12$ | $18$ | $10$ | $5$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'ck1-d4-p2-q3-a',
          label: 'a',
          statement: 'Cỡ mẫu là $n = 50$ và khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 25$ cm.',
          isCorrect: true,
          explanation: 'Tổng tần số $n = 5 + 12 + 18 + 10 + 5 = 50$ và $R = 45 - 20 = 25$ cm. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q3-b',
          label: 'b',
          statement: 'Chiều cao trung bình của $50$ cây giống trên là $\\bar{x} = 32,3$ cm.',
          isCorrect: true,
          explanation:
            'Giá trị đại diện là $22,5; 27,5; 32,5; 37,5; 42,5$. Số trung bình $\\bar{x} = \\dfrac{5\\cdot 22,5 + 12\\cdot 27,5 + 18\\cdot 32,5 + 10\\cdot 37,5 + 5\\cdot 42,5}{50} = \\dfrac{1615}{50} = 32,3$ (cm). Vậy b) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q3-c',
          label: 'c',
          statement: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm) là $\\Delta_Q \\approx 8,13$.',
          isCorrect: true,
          explanation:
            'Tần số tích lũy: $5; 17; 35; 45; 50$. Với $\\dfrac{n}{4} = 12,5 \\Rightarrow Q_1 = 25 + \\dfrac{12,5 - 5}{12}\\cdot 5 = 28,125$. Với $\\dfrac{3n}{4} = 37,5 \\Rightarrow Q_3 = 35 + \\dfrac{37,5 - 35}{10}\\cdot 5 = 36,25$. Suy ra $\\Delta_Q = 36,25 - 28,125 = 8,125 \\approx 8,13$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d4-p2-q3-d',
          label: 'd',
          statement: 'Phương sai của mẫu số liệu ghép nhóm trên lớn hơn $32$.',
          isCorrect: false,
          explanation:
            'Phương sai $s^2 = \\dfrac{1}{50}\\sum n_i c_i^2 - 32,3^2 = 1074,25 - 1043,29 = 30,96 < 32$. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Kiểm tra chính xác $\\Delta_Q = 8,125$ làm tròn đến hàng phần trăm là $8,13$, còn $s^2 = 30,96 < 32$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d4-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tối ưu chi phí trung bình trên mỗi sản phẩm',
      prompt:
        'Một doanh nghiệp sản xuất $x$ sản phẩm ($x \\ge 1$) với tổng chi phí sản xuất là $C(x) = x^2 + 10x + 900$ (triệu đồng). Để chi phí trung bình trên mỗi sản phẩm $\\overline{C}(x) = \\dfrac{C(x)}{x}$ đạt giá trị nhỏ nhất thì doanh nghiệp cần sản xuất bao nhiêu sản phẩm?',
      acceptableAnswers: ['30'],
      explanation:
        'Chi phí trung bình $\\overline{C}(x) = x + 10 + \\dfrac{900}{x}$ với $x \\ge 1$. Đạo hàm $\\overline{C}\'(x) = 1 - \\dfrac{900}{x^2} = 0 \\Leftrightarrow x = 30$ (nhận vì $x \\ge 1$). Lập bảng biến thiên thấy $\\overline{C}(x)$ đạt GTNN tại $x = 30$ sản phẩm.',
      pedagogicalTip:
        'Có thể nhẩm nhanh bằng bất đẳng thức AM-GM: $x + \\dfrac{900}{x} \\ge 2\\sqrt{900} = 60$, dấu bằng xảy ra khi $x = \\dfrac{900}{x} \\Leftrightarrow x = 30$.',
      points: 0.5,
    },
    {
      id: 'ck1-d4-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Độ lớn hợp lực của hai lực đồng quy',
      prompt:
        'Một vật chịu tác dụng đồng thời của hai lực $\\vec{F}_1$ và $\\vec{F}_2$ có độ lớn lần lượt là $30$ N và $40$ N. Biết góc giữa hai lực này bằng $60^\\circ$. Tính độ lớn của hợp lực $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$ (làm tròn kết quả đến hàng phần mười theo đơn vị Newton).',
      acceptableAnswers: ['60.8', '60,8'],
      explanation:
        'Ta có $|\\vec{F}|^2 = |\\vec{F}_1 + \\vec{F}_2|^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos 60^\\circ = 30^2 + 40^2 + 2\\cdot 30\\cdot 40\\cdot \\dfrac{1}{2} = 900 + 1600 + 1200 = 3700$. Suy ra $|\\vec{F}| = \\sqrt{3700} \\approx 60,827 \\approx 60,8$ (N).',
      pedagogicalTip:
        'Công thức tổng hợp hai lực: $F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\alpha}$ (dấu cộng trước $2F_1F_2\\cos\\alpha$).',
      points: 0.5,
    },
    {
      id: 'ck1-d4-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Thống kê thời gian chờ khám bệnh (đơn vị: phút) của $40$ bệnh nhân tại một phòng khám được ghi lại trong bảng sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[0; 5)$ | $[5; 10)$ | $[10; 15)$ | $[15; 20)$ | $[20; 25)$\nSố bệnh nhân | $6$ | $14$ | $12$ | $6$ | $2$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn $s$ của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).',
      acceptableAnswers: ['5.34', '5,34'],
      explanation:
        'Giá trị đại diện là $2,5; 7,5; 12,5; 17,5; 22,5$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 2,5 + 14\\cdot 7,5 + 12\\cdot 12,5 + 6\\cdot 17,5 + 2\\cdot 22,5}{40} = \\dfrac{420}{40} = 10,5$. Phương sai $s^2 = 28,5 \\Rightarrow s = \\sqrt{28,5} \\approx 5,3385 \\approx 5,34$ (phút).',
      pedagogicalTip:
        'Cẩn thận phân biệt phương sai $s^2 = 28,5$ với độ lệch chuẩn $s = \\sqrt{28,5} \\approx 5,34$.',
      points: 0.5,
    },
    {
      id: 'ck1-d4-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Khoảng cách ngắn nhất từ điểm đến vùng phủ sóng trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$ (đơn vị: km), một trạm phát sóng đặt tại $I(1; 2; 0)$ có bán kính phủ sóng tối đa là $15$ km. Một chiếc tàu cá đang ở vị trí $M(13; 18; 0)$. Tính khoảng cách ngắn nhất từ vị trí tàu cá đến ranh giới vùng phủ sóng của trạm (đơn vị: km).',
      tikzType: 'ck1_d4_p3_q4',
      acceptableAnswers: ['5'],
      explanation:
        'Khoảng cách từ tàu cá $M$ đến trạm phát sóng $I$ là $IM = \\sqrt{(13 - 1)^2 + (18 - 2)^2 + 0^2} = \\sqrt{12^2 + 16^2} = \\sqrt{400} = 20$ (km). Vì $IM = 20 > R = 15$ nên khoảng cách ngắn nhất từ tàu cá đến ranh giới vùng phủ sóng là $IM - R = 20 - 15 = 5$ (km).',
      pedagogicalTip:
        'Với điểm $M$ nằm ngoài mặt cầu tâm $I$ bán kính $R$, khoảng cách ngắn nhất đến mặt cầu là $IM - R$.',
      points: 0.5,
    },
  ],
  part4: [
    {
      id: 'ck1-d4-p4-q1',
      part: 'part4',
      number: 1,
      topic: 'Bài toán cắt góc tấm tôn tối ưu thể tích chiếc hộp',
      problemStatement:
        'Từ một tấm tôn hình vuông có cạnh bằng $12$ dm, người ta cắt bỏ bốn hình vuông bằng nhau ở bốn góc có cạnh bằng $x$ (dm) rồi gập lại thành một chiếc hộp hình hộp chữ nhật không nắp. Tìm giá trị của $x$ để thể tích của chiếc hộp thu được là lớn nhất.',
      conclusionTarget: 'Giá trị cần tìm là $x = 2$ dm.',
      steps: [
        {
          id: 'ck1-d4-p4-q1-s1',
          originalIndex: 1,
          roleDescription: 'Xác định điều kiện của x và lập hàm thể tích',
          content:
            'Điều kiện $0 < x < 6$. Sau khi cắt và gập, đáy hộp là hình vuông cạnh $12 - 2x$ (dm) và chiều cao là $x$ (dm), nên thể tích chiếc hộp là $V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$.',
        },
        {
          id: 'ck1-d4-p4-q1-s2',
          originalIndex: 2,
          roleDescription: 'Tính đạo hàm và giải phương trình V\'(x) = 0',
          content:
            'Ta có $V\'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6)$. Trên khoảng $(0; 6)$, $V\'(x) = 0 \\Leftrightarrow x = 2$.',
        },
        {
          id: 'ck1-d4-p4-q1-s3',
          originalIndex: 3,
          roleDescription: 'Lập bảng biến thiên và kết luận',
          content:
            'Trên $(0; 2)$ có $V\'(x) > 0$ và trên $(2; 6)$ có $V\'(x) < 0$, nên hàm số $V(x)$ đạt giá trị lớn nhất trên $(0; 6)$ tại $x = 2$ (với $V_{\\max} = 128\\text{ dm}^3$). Vậy cần cắt hình vuông cạnh $x = 2$ dm.',
        },
      ],
      pedagogicalTip:
        'Luôn đặt điều kiện $12 - 2x > 0 \\Leftrightarrow 0 < x < 6$ để loại nghiệm $x = 6$.',
      teacherAnalysis: 'Bài toán tối ưu hóa kinh điển trong SGK Toán 12 Chương I.',
      points: 0.5,
    },
    {
      id: 'ck1-d4-p4-q2',
      part: 'part4',
      number: 2,
      topic: 'Tọa độ vectơ và cosin góc trong tam giác Oxyz',
      problemStatement:
        'Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1; 2; -1)$, $B(2; -1; 3)$ và $C(-1; 0; 1)$.\na) Tìm tọa độ của các vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.\nb) Tính giá trị $\\cos\\widehat{BAC}$ (làm tròn kết quả đến hàng phần trăm).',
      conclusionTarget: '$\\overrightarrow{AB} = (1; -3; 4)$, $\\overrightarrow{AC} = (-2; -2; 2)$ và $\\cos\\widehat{BAC} \\approx 0,68$.',
      steps: [
        {
          id: 'ck1-d4-p4-q2-s1',
          originalIndex: 1,
          roleDescription: 'Tìm tọa độ vectơ AB và AC (ý a)',
          content:
            'Ta có $\\overrightarrow{AB} = (2 - 1; -1 - 2; 3 - (-1)) = (1; -3; 4)$ và $\\overrightarrow{AC} = (-1 - 1; 0 - 2; 1 - (-1)) = (-2; -2; 2)$.',
        },
        {
          id: 'ck1-d4-p4-q2-s2',
          originalIndex: 2,
          roleDescription: 'Tính tích vô hướng và độ dài hai vectơ (ý b)',
          content:
            'Ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 1(-2) + (-3)(-2) + 4\\cdot 2 = -2 + 6 + 8 = 12$. Độ dài $|\\overrightarrow{AB}| = \\sqrt{1^2 + (-3)^2 + 4^2} = \\sqrt{26}$ và $|\\overrightarrow{AC}| = \\sqrt{(-2)^2 + (-2)^2 + 2^2} = 2\\sqrt{3}$.',
        },
        {
          id: 'ck1-d4-p4-q2-s3',
          originalIndex: 3,
          roleDescription: 'Tính cos(BAC) và làm tròn (ý b)',
          content:
            'Suy ra $\\cos\\widehat{BAC} = \\dfrac{\\overrightarrow{AB} \\cdot \\overrightarrow{AC}}{|\\overrightarrow{AB}| \\cdot |\\overrightarrow{AC}|} = \\dfrac{12}{\\sqrt{26} \\cdot 2\\sqrt{3}} = \\dfrac{6}{\\sqrt{78}} = \\dfrac{\\sqrt{78}}{13} \\approx 0,68$.',
        },
      ],
      pedagogicalTip:
        'Góc $\\widehat{BAC}$ chính là góc giữa hai vectơ cùng gốc $A$ là $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
      teacherAnalysis: 'Kiểm tra kỹ năng tính toán vectơ và tích vô hướng trong không gian tọa độ.',
      points: 0.75,
    },
    {
      id: 'ck1-d4-p4-q3',
      part: 'part4',
      number: 3,
      topic: 'Ứng dụng Oxyz tính chiều dài cáp và góc tại đỉnh cần cẩu',
      problemStatement:
        'Trong không gian $Oxyz$ (đơn vị: mét), một cần cẩu đang nâng một thùng hàng. Đỉnh cần cẩu đặt tại điểm $C(2; 4; 10)$, hai chân đế cố định trên mặt đất $(Oxy)$ tại $A(0; 0; 0)$ và $B(6; 0; 0)$.\na) Tính độ dài các đoạn cáp $CA$ và $CB$ (làm tròn kết quả đến hàng phần trăm).\nb) Tính góc $\\widehat{ACB}$ tạo bởi hai đoạn cáp $CA$ và $CB$ (làm tròn kết quả đến hàng phần mười của độ).',
      tikzType: 'ck1_d4_p4_q3',
      conclusionTarget: '$CA \\approx 10,95$ m, $CB \\approx 11,49$ m và $\\widehat{ACB} \\approx 30,9^\\circ$.',
      steps: [
        {
          id: 'ck1-d4-p4-q3-s1',
          originalIndex: 1,
          roleDescription: 'Tìm tọa độ vectơ CA, CB và độ dài hai đoạn cáp (ý a)',
          content:
            'Ta có $\\overrightarrow{CA} = (-2; -4; -10) \\Rightarrow CA = \\sqrt{4 + 16 + 100} = \\sqrt{120} = 2\\sqrt{30} \\approx 10,95$ (m). Và $\\overrightarrow{CB} = (4; -4; -10) \\Rightarrow CB = \\sqrt{16 + 16 + 100} = \\sqrt{132} = 2\\sqrt{33} \\approx 11,49$ (m).',
        },
        {
          id: 'ck1-d4-p4-q3-s2',
          originalIndex: 2,
          roleDescription: 'Tính tích vô hướng CA.CB và cos(ACB) (ý b)',
          content:
            'Ta có $\\overrightarrow{CA} \\cdot \\overrightarrow{CB} = (-2)\\cdot 4 + (-4)(-4) + (-10)(-10) = -8 + 16 + 100 = 108$. Do đó $\\cos\\widehat{ACB} = \\dfrac{108}{\\sqrt{120} \\cdot \\sqrt{132}} = \\dfrac{9}{\\sqrt{110}}$.',
        },
        {
          id: 'ck1-d4-p4-q3-s3',
          originalIndex: 3,
          roleDescription: 'Suy ra số đo góc ACB (ý b)',
          content:
            'Từ $\\cos\\widehat{ACB} = \\dfrac{9}{\\sqrt{110}} \\approx 0,8581$, suy ra $\\widehat{ACB} \\approx 30,9^\\circ$.',
        },
      ],
      pedagogicalTip:
        'Giữ nguyên giá trị căn chính xác $\\sqrt{120}$ và $\\sqrt{132}$ khi tính $\\cos\\widehat{ACB}$ để góc làm tròn chuẩn xác nhất.',
      teacherAnalysis: 'Bài toán ứng dụng kỹ thuật xây dựng giúp học sinh vận dụng trực tiếp công thức góc giữa hai vectơ.',
      points: 0.75,
    },
  ],
};
