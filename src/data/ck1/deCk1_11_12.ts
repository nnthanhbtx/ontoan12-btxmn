import { ExamSet } from '../../types/exam';

export const DE_CK1_11: ExamSet = {
  id: 'de-ck1-11',
  title: 'Đề ôn CK1 11',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Mã đề 1201 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 11 (Mã đề 1201) gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d11-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số khi biết đạo hàm',
      prompt: 'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x) = x^3 - 4x$. Chọn khẳng định đúng?',
      options: [
        { key: 'A', content: 'Hàm số đồng biến trên $(-\\infty; 2)$.' },
        { key: 'B', content: 'Hàm số đồng biến trên $(2; +\\infty)$.' },
        { key: 'C', content: 'Hàm số đồng biến trên $(-2; 2)$.' },
        { key: 'D', content: 'Hàm số đồng biến trên $(0; +\\infty)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $f\'(x) = x(x^2 - 4) = 0 \\Leftrightarrow x \\in \\{-2; 0; 2\\}$. Xét dấu $f\'(x)$: $f\'(x) > 0 \\Leftrightarrow x \\in (-2; 0) \\cup (2; +\\infty)$. Vậy hàm số đồng biến trên khoảng $(2; +\\infty)$.',
      pedagogicalTip: 'Lập trục xét dấu với 3 nghiệm đơn $-2, 0, 2$ và hệ số bậc cao nhất dương ($+1$) nên khoảng ngoài cùng bên phải $(2; +\\infty)$ mang dấu $+$.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị lớn nhất của hàm số trên đoạn',
      prompt: 'Tìm giá trị lớn nhất của hàm số $y = x^4 - 2x^2 - 15$ trên đoạn $[-3; 2]$.',
      options: [
        { key: 'A', content: '$\\max\\limits_{[-3; 2]} y = 7$.' },
        { key: 'B', content: '$\\max\\limits_{[-3; 2]} y = 54$.' },
        { key: 'C', content: '$\\max\\limits_{[-3; 2]} y = 48$.' },
        { key: 'D', content: '$\\max\\limits_{[-3; 2]} y = 16$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $y\' = 4x^3 - 4x = 0 \\Leftrightarrow x \\in \\{-1; 0; 1\\} \\subset [-3; 2]$. Tính giá trị tại các điểm tới hạn và hai đầu mút: $y(-3) = 81 - 18 - 15 = 48$; $y(-1) = -16$; $y(0) = -15$; $y(1) = -16$; $y(2) = -7$. Vậy $\\max\\limits_{[-3; 2]} y = 48$.',
      pedagogicalTip: 'Đừng quên tính giá trị tại hai đầu mút $x = -3$ và $x = 2$, đặc biệt chú ý $(-3)^4 = 81$ và $-2(-3)^2 = -18$.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Tiệm cận đứng và tiệm cận ngang từ đồ thị',
      prompt:
        'Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ ($ad - bc \\neq 0, ac \\neq 0$) có đồ thị như hình vẽ bên. Tìm phương trình đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số.',
      imageUrl: '/assets/ck1-figures/ck1_d11_p1_q3.png',
      options: [
        { key: 'A', content: '$x = 1$, $y = 1$.' },
        { key: 'B', content: '$x = -1$, $y = 1$.' },
        { key: 'C', content: '$x = 1$, $y = 2$.' },
        { key: 'D', content: '$x = 2$, $y = 1$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Quan sát đồ thị: đường thẳng đứng là đường tiệm cận đứng đi qua hoành độ $x = 1$, đường thẳng nằm ngang là tiệm cận ngang đi qua tung độ $y = 1$.',
      pedagogicalTip: 'Phân biệt rõ giao điểm với các trục $(0; 2)$, $(2; 0)$ với vị trí hai đường tiệm cận $x = 1$ và $y = 1$.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Nhận dạng hàm phân thức bậc hai trên bậc nhất qua bảng biến thiên',
      prompt:
        'Bảng biến thiên trong hình vẽ dưới đây là của một trong các hàm số cho ở các phương án A, B, C, D. Hỏi đó là hàm số nào?',
      imageUrl: '/assets/ck1-figures/ck1_d11_p1_q4.png',
      options: [
        { key: 'A', content: '$y = \\dfrac{x^2 - x - 1}{x - 2}$.' },
        { key: 'B', content: '$y = \\dfrac{x^2 - 2x + 9}{x - 2}$.' },
        { key: 'C', content: '$y = \\dfrac{-x^2 + 2x - 5}{x - 2}$.' },
        { key: 'D', content: '$y = \\dfrac{x^2 - 2x + 1}{x - 2}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Từ bảng biến thiên: tiệm cận đứng là $x = 2$, đồ thị đi qua hai điểm cực trị $(1; 1)$ và $(3; 5)$. Kiểm tra phương án A: tại $x = 1 \\Rightarrow y = \\dfrac{1 - 1 - 1}{1 - 2} = 1$; tại $x = 3 \\Rightarrow y = \\dfrac{9 - 3 - 1}{3 - 2} = 5$, và $y\' = \\dfrac{x^2 - 4x + 3}{(x - 2)^2} = 0 \\Leftrightarrow x = 1; x = 3$. Chọn A.',
      pedagogicalTip: 'Thay trực tiếp tọa độ hai điểm cực trị $(1; 1)$ và $(3; 5)$ từ bảng biến thiên vào 4 phương án để loại nhanh.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Phân tích vectơ trong hình hộp',
      prompt:
        'Cho hình hộp $ABCD.A\'B\'C\'D\'$ có $\\overrightarrow{AB} = \\vec{a}$, $\\overrightarrow{AD} = \\vec{b}$, $\\overrightarrow{AA\'} = \\vec{c}$. Khẳng định nào sau đây là đúng?',
      options: [
        { key: 'A', content: '$\\overrightarrow{BD\'} = -\\vec{a} + \\vec{b} + \\vec{c}$.' },
        { key: 'B', content: '$\\overrightarrow{BD\'} = -\\vec{a} - \\vec{b} + \\vec{c}$.' },
        { key: 'C', content: '$\\overrightarrow{BD\'} = \\vec{a} + \\vec{b} + \\vec{c}$.' },
        { key: 'D', content: '$\\overrightarrow{BD\'} = \\vec{a} - \\vec{b} + \\vec{c}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Theo quy tắc hình hộp tại đỉnh $B$: $\\overrightarrow{BD\'} = \\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'} = -\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'} = -\\vec{a} + \\vec{b} + \\vec{c}$.',
      pedagogicalTip: 'Lưu ý $\\overrightarrow{BA} = -\\overrightarrow{AB} = -\\vec{a}$, còn $\\overrightarrow{BC} = \\overrightarrow{AD} = \\vec{b}$ và $\\overrightarrow{BB\'} = \\overrightarrow{AA\'} = \\vec{c}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Hai vectơ bằng nhau trong hình hộp',
      prompt:
        'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Các véc-tơ có điểm đầu và điểm cuối là các đỉnh của hình hộp và bằng véc-tơ $\\overrightarrow{B\'B}$ là các véc-tơ nào sau đây?',
      imageUrl: '/assets/ck1-figures/ck1_d11_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{A\'A}$, $\\overrightarrow{C\'C}$, $\\overrightarrow{D\'D}$.' },
        { key: 'B', content: '$\\overrightarrow{BC}$, $\\overrightarrow{C\'B\'}$, $\\overrightarrow{B\'D\'}$.' },
        { key: 'C', content: '$\\overrightarrow{B\'A\'}$, $\\overrightarrow{AC}$, $\\overrightarrow{D\'C\'}$.' },
        { key: 'D', content: '$\\overrightarrow{A\'A}$, $\\overrightarrow{C\'C}$, $\\overrightarrow{DD\'}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Các cạnh bên của hình hộp song song và bằng nhau, hướng từ mặt trên $A\'B\'C\'D\'$ xuống mặt dưới $ABCD$ giống vectơ $\\overrightarrow{B\'B}$ gồm: $\\overrightarrow{A\'A}$, $\\overrightarrow{C\'C}$, $\\overrightarrow{D\'D}$.',
      pedagogicalTip: 'Chú ý hướng mũi tên: phương án D có $\\overrightarrow{DD\'}$ bị ngược hướng so với $\\overrightarrow{B\'B}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Quy tắc hình hộp',
      prompt:
        'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$. Véc-tơ $\\overrightarrow{AA\'} + \\overrightarrow{AD} + \\overrightarrow{AB}$ bằng véc-tơ nào dưới đây?',
      options: [
        { key: 'A', content: '$\\overrightarrow{AB\'}$.' },
        { key: 'B', content: '$\\overrightarrow{A\'B\'}$.' },
        { key: 'C', content: '$\\overrightarrow{AC}$.' },
        { key: 'D', content: '$\\overrightarrow{AC\'}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Theo quy tắc hình hộp xuất phát từ đỉnh $A$: $\\overrightarrow{AA\'} + \\overrightarrow{AD} + \\overrightarrow{AB} = \\overrightarrow{AC\'}$.',
      pedagogicalTip: 'Tổng ba vectơ cạnh chung gốc $A$ luôn bằng vectơ đường chéo $\\overrightarrow{AC\'}$ của hình hộp.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ điểm từ biểu diễn vectơ đơn vị',
      prompt:
        'Trong không gian $Oxyz$, cho vectơ $\\overrightarrow{OM} = 2\\cdot\\vec{i} - \\vec{k} + 3\\cdot\\vec{j}$. Khẳng định nào sau đây đúng?',
      options: [
        { key: 'A', content: '$M(-2; -3; -1)$.' },
        { key: 'B', content: '$M(-2; 3; 1)$.' },
        { key: 'C', content: '$M(2; 3; -1)$.' },
        { key: 'D', content: '$M(2; -1; 3)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Sắp xếp lại theo thứ tự $\\vec{i}, \\vec{j}, \\vec{k}$: $\\overrightarrow{OM} = 2\\vec{i} + 3\\vec{j} - 1\\vec{k}$, suy ra $M(2; 3; -1)$.',
      pedagogicalTip: 'Cẩn thận bẫy đảo thứ tự $\\vec{k}$ đứng trước $\\vec{j}$ trong đề bài!',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Điểm đối xứng qua mặt phẳng tọa độ',
      prompt:
        'Trong không gian với hệ tọa độ $Oxyz$, tọa độ điểm đối xứng của $M(1; 2; 3)$ qua mặt phẳng $(Oyz)$ là',
      options: [
        { key: 'A', content: '$(0; 2; 3)$.' },
        { key: 'B', content: '$(-1; -2; -3)$.' },
        { key: 'C', content: '$(-1; 2; 3)$.' },
        { key: 'D', content: '$(1; 2; -3)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Điểm đối xứng của $M(x; y; z)$ qua mặt phẳng $(Oyz)$ giữ nguyên $y, z$ và đổi dấu $x$, tức $M\'(-x; y; z) = (-1; 2; 3)$.',
      pedagogicalTip: 'Quy tắc nhớ nhanh: đối xứng qua $(Oyz)$ thì thiếu $x$ nên đổi dấu hoành độ $x$.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Tích vô hướng của hai vectơ trong Oxyz',
      prompt:
        'Trong hệ tọa độ $Oxyz$, cho $\\vec{u} = \\vec{i} + 3\\vec{j} + 2\\vec{k}$ và $\\vec{v} = (2; -1; -4)$. Tính $\\vec{u}\\cdot\\vec{v}$.',
      options: [
        { key: 'A', content: '$\\vec{u}\\cdot\\vec{v} = -9$.' },
        { key: 'B', content: '$\\vec{u}\\cdot\\vec{v} = 9$.' },
        { key: 'C', content: '$\\vec{u}\\cdot\\vec{v} = (2; -3; 1)$.' },
        { key: 'D', content: '$\\vec{u}\\cdot\\vec{v} = \\sqrt{14}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\vec{u} = (1; 3; 2)$ và $\\vec{v} = (2; -1; -4)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v} = 1\\cdot 2 + 3\\cdot(-1) + 2\\cdot(-4) = 2 - 3 - 8 = -9$.',
      pedagogicalTip: 'Tích vô hướng là một số thực, tính bằng tổng các tích hoành độ, tung độ và cao độ tương ứng.',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Cho mẫu số liệu ghép nhóm như sau:\n[BẢNG_TOÁN]\nNhóm | $[40; 47)$ | $[47; 54)$ | $[54; 61)$ | $[61; 68)$ | $[68; 75)$ | \nTần số | $1$ | $6$ | $21$ | $21$ | $11$ | $n = 60$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm đã cho bằng',
      options: [
        { key: 'A', content: '$7$.' },
        { key: 'B', content: '$60$.' },
        { key: 'C', content: '$35$.' },
        { key: 'D', content: '$20$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Nhóm đầu tiên có tần số khác $0$ là $[40; 47)$ và nhóm cuối cùng có tần số khác $0$ là $[68; 75)$. Khoảng biến thiên là $R = 75 - 40 = 35$.',
      pedagogicalTip: 'Khoảng biến thiên bằng đầu mút phải nhóm cuối trừ đầu mút trái nhóm đầu (có tần số khác $0$).',
      points: 0.25,
    },
    {
      id: 'ck1-d11-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Bảng dưới đây ghi lại tốc độ của một số xe ô tô khi đi qua điểm đo tốc độ:\n[BẢNG_TOÁN]\nTốc độ (km/h) | $[50; 52)$ | $[52; 54)$ | $[54; 56)$ | $[56; 58)$ | $[58; 60)$\nSố xe ô tô | $40$ | $32$ | $25$ | $20$ | $8$\n[/BẢNG_TOÁN]\nĐộ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần nghìn) là',
      options: [
        { key: 'A', content: '$6,329$.' },
        { key: 'B', content: '$6,328$.' },
        { key: 'C', content: '$2,515$.' },
        { key: 'D', content: '$2,516$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Cỡ mẫu $n = 40 + 32 + 25 + 20 + 8 = 125$. Giá trị đại diện lần lượt là $51; 53; 55; 57; 59$.\nSố trung bình: $\\bar{x} = \\dfrac{40\\cdot 51 + 32\\cdot 53 + 25\\cdot 55 + 20\\cdot 57 + 8\\cdot 59}{125} = 53{,}784$.\nPhương sai: $s^2 = 6{,}329344 \\Rightarrow$ Độ lệch chuẩn $s = \\sqrt{6{,}329344} \\approx 2{,}5158 \\approx 2{,}516$.',
      pedagogicalTip: 'Chú ý phân biệt phương sai $s^2 \\approx 6{,}329$ (phương án A) với độ lệch chuẩn $s = \\sqrt{s^2} \\approx 2{,}516$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d11-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm số chứa căn thức',
      prompt: 'Cho hàm số $f(x) = x + \\sqrt{2 - x^2}$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Hàm số $f(x)$ đồng biến trên khoảng $(-\\sqrt{2}; 1)$.',
          isCorrect: true,
          explanation:
            'Đúng. Tập xác định $D = [-\\sqrt{2}; \\sqrt{2}]$. Đạo hàm $f\'(x) = 1 - \\dfrac{x}{\\sqrt{2 - x^2}}$. Giải $f\'(x) = 0 \\Leftrightarrow \\sqrt{2 - x^2} = x \\Leftrightarrow x = 1$. Với $x \\in (-\\sqrt{2}; 1)$, ta có $f\'(x) > 0$ nên hàm số đồng biến trên $(-\\sqrt{2}; 1)$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số $f(x)$ đạt cực tiểu tại điểm $x_0 = 1$.',
          isCorrect: false,
          explanation:
            'Sai. Khi qua $x = 1$, $f\'(x)$ đổi dấu từ dương sang âm nên hàm số đạt cực đại (không phải cực tiểu) tại $x_0 = 1$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số $f(x)$ có $2$ điểm cực trị.',
          isCorrect: false,
          explanation:
            'Sai. Phương trình $f\'(x) = 0$ chỉ có đúng $1$ nghiệm $x = 1 \\in (-\\sqrt{2}; \\sqrt{2})$ nên hàm số chỉ có $1$ điểm cực trị.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ là $(2 - \\sqrt{2})$.',
          isCorrect: true,
          explanation:
            'Đúng. Ta có $f(-\\sqrt{2}) = -\\sqrt{2}$, $f(1) = 2$, $f(\\sqrt{2}) = \\sqrt{2}$. Suy ra $M = 2$, $m = -\\sqrt{2}$, do đó $M + m = 2 - \\sqrt{2}$.',
        },
      ],
      pedagogicalTip: 'Khi giải $\\sqrt{2 - x^2} = x$, nhớ điều kiện $x \\ge 0$ để loại nghiệm ngoại lai $x = -1$.',
    },
    {
      id: 'ck1-d11-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Tọa độ điểm và phép toán vectơ trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho ba điểm $A(-2; 1; 3)$, $B(1; 2; -1)$ và $C(3; -1; 2)$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Điểm đối xứng với điểm $C$ qua mặt phẳng $(Oyz)$ có tọa độ là $(-3; -1; 2)$.',
          isCorrect: true,
          explanation: 'Đúng. Đối xứng qua $(Oyz)$ đổi dấu hoành độ $x$: $C\'(-3; -1; 2)$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Khoảng cách từ điểm $A$ đến trục $Oy$ bằng $1$.',
          isCorrect: false,
          explanation:
            'Sai. Hình chiếu của $A(-2; 1; 3)$ lên trục $Oy$ là $H(0; 1; 0)$, nên $d(A, Oy) = \\sqrt{(-2)^2 + 3^2} = \\sqrt{13} \\neq 1$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Biết $AB$ cắt mặt phẳng $(Oxy)$ tại điểm $I$. Tung độ của điểm $I$ là $y = \\dfrac{7}{4}$.',
          isCorrect: true,
          explanation:
            'Đúng. $\\overrightarrow{AB} = (3; 1; -4)$. Điểm $I(x; y; 0) \\in AB \\Rightarrow \\overrightarrow{AI} = t\\overrightarrow{AB} \\Rightarrow 3 - 4t = 0 \\Leftrightarrow t = \\dfrac{3}{4}$. Suy ra $y_I = 1 + \\dfrac{3}{4} = \\dfrac{7}{4}$.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Biết rằng điểm $M$ thỏa mãn điều kiện $\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC} = \\vec{0}$. Tung độ của điểm $M$ là $y = 1$.',
          isCorrect: true,
          explanation:
            'Đúng. Ta có $y_M = \\dfrac{y_A + 2y_B + y_C}{1 + 2 + 1} = \\dfrac{1 + 2\\cdot 2 + (-1)}{4} = \\dfrac{4}{4} = 1$.',
        },
      ],
      pedagogicalTip: 'Khoảng cách từ điểm $A(x_0; y_0; z_0)$ đến trục $Oy$ là $\\sqrt{x_0^2 + z_0^2}$, không phải $|y_0|$.',
    },
    {
      id: 'ck1-d11-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Biểu thức tọa độ các phép toán vectơ',
      prompt: 'Trong không gian $Oxyz$, cho hai véc-tơ $\\vec{a} = \\vec{i} + \\vec{j} - 2\\vec{k}$ và $\\vec{b} = -2\\vec{i} + \\vec{j} + 4\\vec{k}$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Tọa độ của véc-tơ $\\vec{a}$ là $(1; 1; -2)$.',
          isCorrect: true,
          explanation: 'Đúng. Từ $\\vec{a} = 1\\vec{i} + 1\\vec{j} - 2\\vec{k}$ suy ra $\\vec{a} = (1; 1; -2)$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tọa độ của véc-tơ $\\vec{b}$ là $(-2; 1; -4)$.',
          isCorrect: false,
          explanation: 'Sai. Từ $\\vec{b} = -2\\vec{i} + 1\\vec{j} + 4\\vec{k}$ suy ra $\\vec{b} = (-2; 1; 4)$, cao độ là $4$ chứ không phải $-4$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tọa độ của véc-tơ $-2\\vec{b}$ là $(4; -2; -8)$.',
          isCorrect: true,
          explanation: 'Đúng. $-2\\vec{b} = -2(-2; 1; 4) = (4; -2; -8)$.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Tọa độ của véc-tơ $\\vec{u} = \\vec{a} - 2\\vec{b}$ là $(5; -1; -10)$.',
          isCorrect: true,
          explanation: 'Đúng. $\\vec{u} = (1; 1; -2) + (4; -2; -8) = (5; -1; -10)$.',
        },
      ],
      pedagogicalTip: 'Đọc kỹ dấu $+4\\vec{k}$ của vectơ $\\vec{b}$ trước khi tính các tổ hợp tuyến tính.',
    },
    {
      id: 'ck1-d11-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
      prompt:
        'Kiểm tra khối lượng của $30$ bao thạch cao (đơn vị: kg) được chọn ngẫu nhiên trước khi xuất xưởng cho kết quả như bảng ghép lớp sau:\n[BẢNG_TOÁN]\nNhóm số liệu | $[48,5; 49)$ | $[49; 49,5)$ | $[49,5; 50)$ | $[50; 50,5)$ | $[50,5; 51)$ | $[51; 51,5)$\nSố bao thạch cao | $6$ | $2$ | $4$ | $4$ | $6$ | $8$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu ghép nhóm trên là $3$.',
          isCorrect: true,
          explanation: 'Đúng. Khoảng biến thiên $R = 51{,}5 - 48{,}5 = 3$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Khoảng tứ phân vị của bảng ghép nhóm là $3$.',
          isCorrect: false,
          explanation:
            'Sai. Với $n = 30$: $\\dfrac{n}{4} = 7{,}5 \\Rightarrow Q_1 \\in [49; 49{,}5)$ và $Q_1 = 49 + \\dfrac{7{,}5 - 6}{2}\\cdot 0{,}5 = 49{,}375$; $\\dfrac{3n}{4} = 22{,}5 \\Rightarrow Q_3 \\in [51; 51{,}5)$ và $Q_3 = 51 + \\dfrac{22{,}5 - 22}{8}\\cdot 0{,}5 = 51{,}03125$. Do đó $\\Delta_Q = Q_3 - Q_1 = 1{,}65625 \\neq 3$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Giá trị trung bình của mẫu ghép nhóm là $50,32$.',
          isCorrect: false,
          explanation:
            'Sai. Giá trị đại diện là $48{,}75; 49{,}25; 49{,}75; 50{,}25; 50{,}75; 51{,}25$. Số trung bình $\\bar{x} = \\dfrac{1505{,}5}{30} \\approx 50{,}183 \\neq 50{,}32$.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Phương sai và độ lệch chuẩn của mẫu ghép nhóm là $0,7009$; $\\sqrt{0,7009}$.',
          isCorrect: false,
          explanation:
            'Sai. Phương sai đúng là $s^2 = \\dfrac{1}{30}\\sum n_i(c_i - \\bar{x})^2 \\approx 0{,}8622$ và độ lệch chuẩn $s \\approx 0{,}9286$.',
        },
      ],
      pedagogicalTip: 'Khoảng tứ phân vị luôn nhỏ hơn hoặc bằng khoảng biến thiên và được tính bằng công thức nội suy tuyến tính trên nhóm chứa $Q_1, Q_3$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d11-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tối ưu hóa lợi nhuận sản xuất cá hộp',
      prompt:
        'Một nhà máy chế biến cá hộp nhận thấy rằng chi phí sản xuất phụ thuộc vào số lượng sản phẩm chế biến mỗi ngày do có các yếu tố như: chi phí cố định (máy móc, nhân công thường trực); chi phí biến đổi (nguyên liệu, điện, nước, nhân công thời vụ); chi phí tăng nhanh khi vượt quá năng lực xử lý (lãng phí nguyên liệu, giảm hiệu suất, tăng giờ làm)... Dựa trên dữ liệu thống kê thực tế trong 6 tháng, người ta ước lượng được hàm chi phí (đơn vị triệu đồng) theo số lượng sản phẩm $x$ (đơn vị nghìn hộp cá) là $C(x) = 0,02x^3 - 0,9x^2 + 12x + 100$. Biết rằng nhà máy có năng lực sản xuất tối đa là $40$ nghìn hộp cá mỗi ngày và giá bán trung bình một hộp cá là $20\\,000$ đồng. Để đảm bảo lợi nhuận cao nhất, nhà máy nên sản xuất bao nhiêu nghìn hộp cá mỗi ngày (kết quả làm tròn đến hàng phần mười)?',
      acceptableAnswers: ['33.9', '33,9'],
      unit: 'nghìn hộp',
      explanation:
        'Giá bán một hộp cá là $20\\,000$ đồng nên doanh thu khi bán $x$ nghìn hộp cá là $R(x) = 20x$ (triệu đồng), với $0 \\le x \\le 40$.\nHàm lợi nhuận: $L(x) = R(x) - C(x) = -0{,}02x^3 + 0{,}9x^2 + 8x - 100$.\nĐạo hàm: $L\'(x) = -0{,}06x^2 + 1{,}8x + 8 = 0 \\Leftrightarrow x = \\dfrac{1{,}8 + \\sqrt{1{,}8^2 + 1{,}92}}{0{,}12} \\approx 33{,}93$ (nhận vì thuộc $[0; 40]$; nghiệm âm loại).\nVậy để lợi nhuận cao nhất, nhà máy nên sản xuất khoảng $33{,}9$ nghìn hộp cá mỗi ngày.',
      pedagogicalTip: 'Đồng nhất đơn vị trước khi lập hàm: $x$ tính bằng nghìn hộp, giá $20\\,000$ đồng/hộp tương đương $20$ triệu đồng/nghìn hộp.',
      points: 0.5,
    },
    {
      id: 'ck1-d11-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu hóa lợi nhuận sau thuế GTGT',
      prompt:
        'Nhà máy A chuyên sản xuất một loại sản phẩm cho nhà máy B. Hai nhà máy thỏa thuận rằng, hàng tháng nhà máy A cung cấp cho nhà máy B số lượng sản phẩm theo đơn đặt hàng của nhà máy B (tối đa $100$ tấn sản phẩm). Nếu số lượng đặt hàng là $x$ tấn sản phẩm ($0 \\le x \\le 100$) thì giá bán cho mỗi tấn sản phẩm là $p(x) = 90 - 0,01x^2$ (triệu đồng). Chi phí để nhà máy A sản xuất $x$ tấn sản phẩm trong một tháng là $C(x) = \\dfrac{1}{2}(200 + 27x)$ (triệu đồng), thuế giá trị gia tăng mà nhà máy A phải đóng cho nhà nước là $10\\%$ tổng doanh thu mỗi tháng. Hỏi nhà máy A bán cho nhà máy B bao nhiêu tấn sản phẩm mỗi tháng để thu được lợi nhuận (sau khi đã trừ thuế giá trị gia tăng) cao nhất?',
      acceptableAnswers: ['50'],
      unit: 'tấn',
      explanation:
        'Tổng doanh thu: $R(x) = x\\cdot p(x) = 90x - 0{,}01x^3$ (triệu đồng).\nSau khi trừ thuế GTGT $10\\%$, doanh thu còn lại là $0{,}9 R(x) = 81x - 0{,}009x^3$.\nLợi nhuận sau thuế: $L(x) = 0{,}9 R(x) - C(x) = -0{,}009x^3 + 81x - 100 - 13{,}5x = -0{,}009x^3 + 67{,}5x - 100$.\nTa có $L\'(x) = -0{,}027x^2 + 67{,}5 = 0 \\Leftrightarrow x^2 = 2500 \\Leftrightarrow x = 50 \\in [0; 100]$.\nĐạo hàm đổi dấu từ dương sang âm qua $x = 50$ nên lợi nhuận lớn nhất khi $x = 50$ tấn.',
      pedagogicalTip: 'Trừ $10\\%$ doanh thu nghĩa là giữ lại $90\\%$ doanh thu, rồi mới trừ đi chi phí sản xuất $C(x)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d11-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Ứng dụng tọa độ vectơ trong không gian Oxyz',
      prompt:
        'Một chiếc xe đang kéo căng sợi dây cáp $AB$ trong công trường xây dựng. Ta thiết lập hệ tọa độ Descartes vuông góc $Oxyz$ như hình vẽ với độ dài đơn vị trên các trục tọa độ bằng $1\\text{ m}$. Tìm được tọa độ của vectơ $\\overrightarrow{AB} = (a; b; c)$. Tính $a + c$.',
      imageUrl: '/assets/ck1-figures/ck1_d11_p3_q3.png',
      acceptableAnswers: ['-2.5', '-2,5', '-5/2'],
      explanation:
        'Từ hình vẽ ta có $A(0; 0; 10)$. Điểm $B$ nằm trong mặt phẳng $(Oxy)$ với $OB = 15\\text{ m}$ và $\\widehat{BOy} = 30^\\circ$.\nSuy ra $x_B = OB\\sin 30^\\circ = 15\\cdot\\dfrac{1}{2} = 7{,}5$, $y_B = OB\\cos 30^\\circ = \\dfrac{15\\sqrt{3}}{2}$, $z_B = 0$.\nDo đó $\\overrightarrow{AB} = \\left(7{,}5;\\ \\dfrac{15\\sqrt{3}}{2};\\ -10\\right)$, suy ra $a = 7{,}5$, $c = -10$.\nVậy $a + c = 7{,}5 - 10 = -2{,}5$.',
      pedagogicalTip: 'Chú ý góc $30^\\circ$ là góc tạo bởi $OB$ và trục $Oy$, nên hoành độ $x_B = OB\\sin 30^\\circ$ còn tung độ $y_B = OB\\cos 30^\\circ$.',
      points: 0.5,
    },
    {
      id: 'ck1-d11-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Chuyển động thẳng đều của flycam trong không gian Oxyz',
      prompt:
        'Để theo dõi một chiếc flycam khảo sát đồng ruộng, người ta thiết lập hệ trục tọa độ $Oxyz$ có gốc $O$ đặt tại trạm điều khiển trên mặt đất (coi mặt đất là mặt phẳng $(Oxy)$), trục $Ox$ hướng về phía Đông, trục $Oy$ hướng về phía Bắc, trục $Oz$ hướng thẳng đứng lên trên; đơn vị trên mỗi trục là mét. Tại một thời điểm, flycam ở vị trí $A$ cách trạm $120\\text{ m}$ về phía Tây, $50\\text{ m}$ về phía Bắc và ở độ cao $60\\text{ m}$. Sau $1$ phút, flycam ở vị trí $B$ cách trạm $40\\text{ m}$ về phía Đông, $90\\text{ m}$ về phía Nam và ở độ cao $75\\text{ m}$. Trong mỗi phút tiếp theo, flycam đều thực hiện đúng một độ dịch chuyển như trong phút đầu tiên (biểu diễn bởi vectơ $\\overrightarrow{AB}$). Gọi $M(a; b; c)$ là vị trí của flycam sau đúng $3$ phút kể từ khi ở vị trí $A$. Tính $a + b + c$.',
      acceptableAnswers: ['95'],
      explanation:
        'Theo quy ước hệ trục ($Ox$: Đông, $Oy$: Bắc, $Oz$: lên trên):\n- $A(-120; 50; 60)$ (phía Tây nên $x < 0$, phía Bắc nên $y > 0$).\n- $B(40; -90; 75)$ (phía Đông nên $x > 0$, phía Nam nên $y < 0$).\nVectơ độ dịch chuyển mỗi phút: $\\overrightarrow{AB} = (160; -140; 15)$.\nSau $3$ phút kể từ $A$: $\\overrightarrow{AM} = 3\\overrightarrow{AB} = (480; -420; 45)$.\nSuy ra $M = (-120 + 480;\\ 50 - 420;\\ 60 + 45) = (360; -370; 105)$.\nVậy $a + b + c = 360 - 370 + 105 = 95$.',
      pedagogicalTip: 'Đọc kỹ mốc thời gian: "sau đúng 3 phút kể từ khi ở vị trí A" tức $\\overrightarrow{AM} = 3\\overrightarrow{AB}$ (không phải từ $B$).',
      points: 0.5,
    },
    {
      id: 'ck1-d11-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Ghép nhóm và tính độ lệch chuẩn của mẫu số liệu',
      prompt:
        'Thanh tra kiểm tra độ lệch chuẩn về khối lượng của $20$ túi đường (đơn vị: kg) của một công ty. Các túi được chọn ngẫu nhiên trước khi bán cho người tiêu dùng cho kết quả như sau:\n[BẢNG_TOÁN]\n$0,95$ | $0,99$ | $1,05$ | $1,00$ | $0,97$ | $0,99$ | $1,03$ | $0,98$ | $1,04$ | $1,01$\n$1,05$ | $1,00$ | $1,02$ | $0,96$ | $0,94$ | $0,98$ | $1,02$ | $1,01$ | $0,99$ | $0,94$\n[/BẢNG_TOÁN]\nĐưa mẫu số liệu trên về mẫu số liệu ghép nhóm biết các nhóm có độ dài bằng nhau với nhóm đầu tiên là $[0,94; 0,97)$. Dựa vào bảng mẫu số liệu ghép nhóm đó, tính độ lệch chuẩn (làm tròn kết quả đến hàng phần trăm).',
      acceptableAnswers: ['0.03', '0,03'],
      unit: 'kg',
      explanation:
        'Ghép $20$ giá trị vào $4$ nhóm độ dài $0{,}03$:\n- $[0{,}94; 0{,}97)$: $0{,}94; 0{,}94; 0{,}95; 0{,}96$ ($n_1 = 4$, $c_1 = 0{,}955$).\n- $[0{,}97; 1{,}00)$: $0{,}97; 0{,}98; 0{,}98; 0{,}99; 0{,}99; 0{,}99$ ($n_2 = 6$, $c_2 = 0{,}985$).\n- $[1{,}00; 1{,}03)$: $1{,}00; 1{,}00; 1{,}01; 1{,}01; 1{,}02; 1{,}02$ ($n_3 = 6$, $c_3 = 1{,}015$).\n- $[1{,}03; 1{,}06)$: $1{,}03; 1{,}04; 1{,}05; 1{,}05$ ($n_4 = 4$, $c_4 = 1{,}045$).\nTa có $\\bar{x} = 1{,}00$; phương sai $s^2 = \\dfrac{4(-0{,}045)^2 + 6(-0{,}015)^2 + 6(0{,}015)^2 + 4(0{,}045)^2}{20} = 0{,}000945$.\nĐộ lệch chuẩn $s = \\sqrt{0{,}000945} \\approx 0{,}0307 \\approx 0{,}03$.',
      pedagogicalTip: 'Kiểm tra tổng các tần số $4 + 6 + 6 + 4 = 20$ để chắc chắn không đếm sót hoặc đếm trùng giá trị ở đầu mút nửa khoảng $[a; b)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d11-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm',
      prompt:
        'Bảng sau biểu diễn mẫu số liệu ghép nhóm về số phút mà $50$ người sử dụng dịch vụ internet trong một ngày:\n[BẢNG_TOÁN]\nNhóm | $[20; 30)$ | $[30; 40)$ | $[40; 50)$ | $[50; 60)$ | $[60; 70)$\nTần số | $5$ | $12$ | $15$ | $10$ | $8$\n[/BẢNG_TOÁN]\nKhoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng bao nhiêu (làm tròn đến $1$ chữ số thập phân)?',
      acceptableAnswers: ['19.3', '19,3', '19.25', '19,25'],
      unit: 'phút',
      explanation:
        'Cỡ mẫu $n = 50$.\n- Tứ phân vị thứ nhất $Q_1$: $\\dfrac{n}{4} = 12{,}5 \\in (5; 17]$ nên nhóm chứa $Q_1$ là $[30; 40)$.\n$$Q_1 = 30 + \\dfrac{12{,}5 - 5}{12}\\cdot 10 = 36{,}25.$$\n- Tứ phân vị thứ ba $Q_3$: $\\dfrac{3n}{4} = 37{,}5 \\in (32; 42]$ nên nhóm chứa $Q_3$ là $[50; 60)$.\n$$Q_3 = 50 + \\dfrac{37{,}5 - 32}{10}\\cdot 10 = 55{,}5.$$\nVậy khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 55{,}5 - 36{,}25 = 19{,}25 \\approx 19{,}3$.',
      pedagogicalTip: 'Lập nhanh cột tần số tích lũy: $5, 17, 32, 42, 50$ để xác định chính xác nhóm chứa $Q_1$ ($12{,}5$) và $Q_3$ ($37{,}5$).',
      points: 0.5,
    },
  ],
  part4: [],
};

export const DE_CK1_12: ExamSet = {
  id: 'de-ck1-12',
  title: 'Đề ôn CK1 12',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Mã đề 1202 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 12 (Mã đề 1202) gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d12-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số bậc ba',
      prompt: 'Cho hàm số $y = -x^3 - 3x^2 + 4$. Mệnh đề nào dưới đây đúng?',
      options: [
        { key: 'A', content: 'Hàm số nghịch biến trên khoảng $(-2; 0)$.' },
        { key: 'B', content: 'Hàm số đồng biến trên khoảng $(0; +\\infty)$.' },
        { key: 'C', content: 'Hàm số đồng biến trên khoảng $(-\\infty; -2)$.' },
        { key: 'D', content: 'Hàm số đồng biến trên khoảng $(-2; 0)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Ta có $y\' = -3x^2 - 6x = -3x(x + 2)$. Giải $y\' = 0 \\Leftrightarrow x = -2$ hoặc $x = 0$. Vì hệ số bậc hai của $y\'$ âm ($-3 < 0$), nên $y\' > 0 \\Leftrightarrow x \\in (-2; 0)$. Vậy hàm số đồng biến trên khoảng $(-2; 0)$.',
      pedagogicalTip: 'Tam thức bậc hai $y\' = -3x^2 - 6x$ có $a = -3 < 0$ nên mang dấu dương trong khoảng hai nghiệm $(-2; 0)$.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'GTLN và GTNN của hàm số trên đoạn qua đồ thị',
      prompt:
        'Cho hàm số $y = f(x)$ xác định và liên tục trên $\\mathbb{R}$ có đồ thị như hình vẽ bên dưới. Tìm giá trị nhỏ nhất $m$ và giá trị lớn nhất $M$ của hàm số trên đoạn $[-2; 2]$.',
      imageUrl: '/assets/ck1-figures/ck1_d12_p1_q2.png',
      options: [
        { key: 'A', content: '$m = -5$; $M = -1$.' },
        { key: 'B', content: '$m = -2$; $M = 2$.' },
        { key: 'C', content: '$m = -1$; $M = 0$.' },
        { key: 'D', content: '$m = -5$; $M = 0$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Quan sát phần đồ thị ứng với $x \\in [-2; 2]$, tung độ nhỏ nhất là $m = -2$ (đạt tại $x = -2$ và $x = 1$), tung độ lớn nhất là $M = 2$ (đạt tại $x = -1$ và $x = 2$).',
      pedagogicalTip: 'GTLN và GTNN là tung độ (giá trị $y$) cao nhất và thấp nhất trên đoạn đang xét.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Tiệm cận đứng và tiệm cận ngang từ đồ thị',
      prompt:
        'Đường cong trong hình bên là đồ thị của hàm số $y = f(x)$. Tiệm cận đứng và tiệm cận ngang của đồ thị hàm số lần lượt là các đường thẳng',
      imageUrl: '/assets/ck1-figures/ck1_d12_p1_q3.png',
      options: [
        { key: 'A', content: '$x = 1$ và $y = 2$.' },
        { key: 'B', content: '$x = 2$ và $y = -1$.' },
        { key: 'C', content: '$x = -1$ và $y = -2$.' },
        { key: 'D', content: '$x = -1$ và $y = 2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Từ hình vẽ, đường nét đứt thẳng đứng đi qua $x = -1$ (tiệm cận đứng $x = -1$) và đường nét đứt nằm ngang đi qua $y = 2$ (tiệm cận ngang $y = 2$).',
      pedagogicalTip: 'Đọc đúng thứ tự đề hỏi: tiệm cận đứng ($x = x_0$) trước, tiệm cận ngang ($y = y_0$) sau.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Nhận diện đồ thị hàm số bậc ba từ bảng biến thiên',
      prompt:
        'Cho hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ có bảng biến thiên và bốn phương án đồ thị A, B, C, D như hình dưới. Đồ thị nào thể hiện hàm số $y = f(x)$?',
      imageUrl: '/assets/ck1-figures/ck1_d12_p1_q4.png',
      options: [
        { key: 'A', content: 'Đồ thị A.' },
        { key: 'B', content: 'Đồ thị B.' },
        { key: 'C', content: 'Đồ thị C.' },
        { key: 'D', content: 'Đồ thị D.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Từ bảng biến thiên: nhánh phải đi lên ($a > 0$), điểm cực đại là $(-1; 2)$ và điểm cực tiểu là $(1; -2)$. Đối chiếu bốn hình vẽ, chỉ có đồ thị A thỏa mãn chính xác hai điểm cực trị $(-1; 2)$ và $(1; -2)$.',
      pedagogicalTip: 'Nhanh nhất là kiểm tra vị trí cực đại $(-1; 2)$ và cực tiểu $(1; -2)$ trên từng hình vẽ.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Quy tắc hình hộp',
      prompt:
        'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (như hình vẽ bên). Tổng $\\overrightarrow{B\'A\'} + \\overrightarrow{B\'C\'} + \\overrightarrow{B\'B}$ bằng vectơ nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d12_p1_q5.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{B\'D\'}$.' },
        { key: 'B', content: '$\\overrightarrow{B\'D}$.' },
        { key: 'C', content: '$\\overrightarrow{BD\'}$.' },
        { key: 'D', content: '$\\overrightarrow{DB\'}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ba vectơ $\\overrightarrow{B\'A\'}$, $\\overrightarrow{B\'C\'}$, $\\overrightarrow{B\'B}$ là ba cạnh hình hộp chung đỉnh $B\'$. Theo quy tắc hình hộp, tổng của chúng bằng đường chéo $\\overrightarrow{B\'D}$.',
      pedagogicalTip: 'Đỉnh đối diện với $B\'$ qua tâm hình hộp là $D$, nên vectơ tổng là $\\overrightarrow{B\'D}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Quy tắc hình hộp tại đỉnh D',
      prompt:
        'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (xem hình dưới), tổng của $\\overrightarrow{DA} + \\overrightarrow{DC} + \\overrightarrow{DD\'}$ là vectơ nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d12_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{DB}$.' },
        { key: 'B', content: '$\\overrightarrow{BD}$.' },
        { key: 'C', content: '$\\overrightarrow{DB\'}$.' },
        { key: 'D', content: '$\\overrightarrow{BD\'}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Áp dụng quy tắc hình hộp tại đỉnh $D$: $\\overrightarrow{DA} + \\overrightarrow{DC} + \\overrightarrow{DD\'} = \\overrightarrow{DB\'}$.',
      pedagogicalTip: 'Điểm đầu chung là $D$, đỉnh đối diện chéo của hình hộp là $B\'$.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Quy tắc hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Trong các khẳng định dưới đây, đâu là khẳng định đúng?',
      options: [
        { key: 'A', content: '$\\overrightarrow{AB} + \\overrightarrow{AA\'} + \\overrightarrow{AD} = \\overrightarrow{AC\'}$.' },
        { key: 'B', content: '$\\overrightarrow{AB} + \\overrightarrow{AA\'} + \\overrightarrow{AD} = \\vec{0}$.' },
        { key: 'C', content: '$\\overrightarrow{AB} + \\overrightarrow{AA\'} + \\overrightarrow{AD} = \\overrightarrow{AC}$.' },
        { key: 'D', content: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = \\overrightarrow{AC\'}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Theo quy tắc hình hộp tại đỉnh $A$, tổng ba vectơ cạnh $\\overrightarrow{AB} + \\overrightarrow{AA\'} + \\overrightarrow{AD} = \\overrightarrow{AC\'}$.',
      pedagogicalTip: 'Phân biệt tổng ba cạnh $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA\'}$ với $\\overrightarrow{AC}$ (đường chéo mặt đáy).',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ điểm từ vectơ vị trí',
      prompt:
        'Trong không gian với hệ tọa độ $Oxyz$, cho vectơ $\\vec{w} = (-9; -7; 7)$. Tọa độ điểm $D$ thỏa mãn $\\overrightarrow{OD} = \\vec{w}$ là',
      options: [
        { key: 'A', content: '$(0; -9; 7)$.' },
        { key: 'B', content: '$(9; 7; 7)$.' },
        { key: 'C', content: '$(-9; 7; -7)$.' },
        { key: 'D', content: '$(-9; -7; 7)$.' },
      ],
      correctAnswer: 'D',
      explanation: 'Vì $\\overrightarrow{OD} = \\vec{w} = (-9; -7; 7)$ nên tọa độ điểm $D$ chính là $(-9; -7; 7)$.',
      pedagogicalTip: 'Tọa độ của điểm $D$ luôn trùng với tọa độ của vectơ $\\overrightarrow{OD}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Điểm đối xứng qua một điểm trong Oxyz',
      prompt:
        'Trong không gian với hệ trục tọa độ $Oxyz$, cho hai điểm $A(2; 1; 1)$ và $B(-1; 2; 1)$. Tìm tọa độ $A\'$ đối xứng với $A$ qua $B$.',
      options: [
        { key: 'A', content: '$A\'(3; 4; -3)$.' },
        { key: 'B', content: '$A\'(-4; 3; 1)$.' },
        { key: 'C', content: '$A\'(4; -3; 3)$.' },
        { key: 'D', content: '$A\'(4; 3; 3)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Vì $A\'$ đối xứng với $A$ qua $B$ nên $B$ là trung điểm của đoạn $AA\'$.\nDo đó $A\' = 2B - A = (2(-1) - 2;\\ 2(2) - 1;\\ 2(1) - 1) = (-4; 3; 1)$.',
      pedagogicalTip: 'Công thức nhanh điểm đối xứng $A\'$ của $A$ qua tâm $B$: $x_{A\'} = 2x_B - x_A$, tương tự cho $y$ và $z$.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Góc giữa hai vectơ trong không gian Oxyz',
      prompt:
        'Trong không gian với hệ trục tọa độ $Oxyz$, cho hai vectơ $\\vec{a} = (2; 1; 3)$ và $\\vec{b} = (3; -2; 1)$. Góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng',
      options: [
        { key: 'A', content: '$60^\\circ$.' },
        { key: 'B', content: '$120^\\circ$.' },
        { key: 'C', content: '$45^\\circ$.' },
        { key: 'D', content: '$30^\\circ$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\vec{a}\\cdot\\vec{b} = 2\\cdot 3 + 1\\cdot(-2) + 3\\cdot 1 = 7$; $|\\vec{a}| = \\sqrt{4 + 1 + 9} = \\sqrt{14}$; $|\\vec{b}| = \\sqrt{9 + 4 + 1} = \\sqrt{14}$.\nSuy ra $\\cos(\\vec{a}, \\vec{b}) = \\dfrac{7}{\\sqrt{14}\\cdot\\sqrt{14}} = \\dfrac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 60^\\circ$.',
      pedagogicalTip: 'Kiểm tra dấu tích vô hướng: dương thì góc nhọn, âm thì góc tù.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Thời gian công tác của $50$ nhân viên một công ty được ghi lại ở bảng số liệu ghép nhóm sau (đơn vị năm):\n[BẢNG_TOÁN]\nNhóm | $[2; 6)$ | $[6; 10)$ | $[10; 14)$ | $[14; 18)$ | $[18; 22)$ | $[22; 26)$\nTần số | $10$ | $20$ | $16$ | $3$ | $0$ | $1$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên là',
      options: [
        { key: 'A', content: '$18$.' },
        { key: 'B', content: '$24$.' },
        { key: 'C', content: '$14$.' },
        { key: 'D', content: '$21$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Nhóm đầu tiên có tần số khác $0$ là $[2; 6)$ (tần số $10$), nhóm cuối cùng có tần số khác $0$ là $[22; 26)$ (tần số $1$). Khoảng biến thiên $R = 26 - 2 = 24$.',
      pedagogicalTip: 'Nhóm $[18; 22)$ có tần số bằng $0$ nằm ở giữa không ảnh hưởng đến đầu mút trái $2$ và đầu mút phải $26$.',
      points: 0.25,
    },
    {
      id: 'ck1-d12-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Để đánh giá chất lượng của một loại pin điện thoại mới, người ta ghi lại thời gian nghe nhạc liên tục của điện thoại được sạc đầy pin cho đến khi hết pin cho kết quả sau:\n[BẢNG_TOÁN]\nThời gian (giờ) | $[5; 5,5)$ | $[5,5; 6)$ | $[6; 6,5)$ | $[6,5; 7)$ | $[7; 7,5)$\nSố chiếc điện thoại (tần số) | $2$ | $8$ | $15$ | $10$ | $5$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến $4$ chữ số thập phân)',
      options: [
        { key: 'A', content: '$0,4252$.' },
        { key: 'B', content: '$0,5314$.' },
        { key: 'C', content: '$0,6214$.' },
        { key: 'D', content: '$0,5268$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Cỡ mẫu $n = 40$. Giá trị đại diện là $5{,}25; 5{,}75; 6{,}25; 6{,}75; 7{,}25$.\nSố trung bình: $\\bar{x} = \\dfrac{2\\cdot 5{,}25 + 8\\cdot 5{,}75 + 15\\cdot 6{,}25 + 10\\cdot 6{,}75 + 5\\cdot 7{,}25}{40} = 6{,}35$.\nPhương sai: $s^2 = 0{,}2775 \\Rightarrow$ Độ lệch chuẩn $s = \\sqrt{0{,}2775} \\approx 0{,}52678 \\approx 0{,}5268$.',
      pedagogicalTip: 'Sử dụng chế độ thống kê (1-Variable) trên máy tính cầm tay nhập giá trị đại diện và tần số để tính nhanh $\\sigma_x$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d12-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Cực trị và đường thẳng đi qua hai điểm cực trị hàm bậc ba',
      prompt: 'Cho hàm số $y = f(x) = x^3 + bx^2 + cx + 2$ đạt cực trị bằng $0$ tại $x = 1$ (với $b$ và $c$ là hằng số).',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$f\'(x) = 3x^2 + 2bx + c,\\ \\forall x \\in \\mathbb{R}$.',
          isCorrect: true,
          explanation: 'Đúng. Lấy đạo hàm trực tiếp $f(x) = x^3 + bx^2 + cx + 2$ được $f\'(x) = 3x^2 + 2bx + c$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Đồ thị hàm số đi qua điểm $I(2; 4)$.',
          isCorrect: true,
          explanation:
            'Đúng. Từ điều kiện đạt cực trị bằng $0$ tại $x = 1$: $\\begin{cases} f(1) = 0 \\\\ f\'(1) = 0 \\end{cases} \\Leftrightarrow \\begin{cases} b + c = -3 \\\\ 2b + c = -3 \\end{cases} \\Leftrightarrow b = 0, c = -3$. Khi đó $f(x) = x^3 - 3x + 2$ có $f(2) = 8 - 6 + 2 = 4$, nên đồ thị đi qua $I(2; 4)$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Đồ thị hàm số có hai điểm cực trị là $A, B$ và độ dài $AB = 5\\sqrt{2}$.',
          isCorrect: false,
          explanation:
            'Sai. $f\'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = -1$ ($y = 4$) hoặc $x = 1$ ($y = 0$). Hai điểm cực trị là $A(-1; 4)$ và $B(1; 0)$, nên $AB = \\sqrt{2^2 + (-4)^2} = \\sqrt{20} = 2\\sqrt{5} \\neq 5\\sqrt{2}$.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Điểm $M$ thay đổi trên đường thẳng nối hai điểm cực trị của đồ thị hàm số. Với $O$ là gốc tọa độ thì độ dài $OM$ nhỏ nhất bằng $\\dfrac{4}{5}$.',
          isCorrect: false,
          explanation:
            'Sai. Đường thẳng $AB$ đi qua $A(-1; 4)$ và $B(1; 0)$ có phương trình $2x + y - 2 = 0$. Độ dài $OM$ nhỏ nhất là $d(O, AB) = \\dfrac{|-2|}{\\sqrt{2^2 + 1^2}} = \\dfrac{2}{\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5} \\neq \\dfrac{4}{5}$.',
        },
      ],
      pedagogicalTip: 'Độ dài $OM$ nhỏ nhất với $M \\in AB$ chính là khoảng cách từ $O$ đến đường thẳng $AB$.',
    },
    {
      id: 'ck1-d12-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Tọa độ hình lập phương trong không gian Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh bằng $2$ có $A$ trùng gốc tọa độ $O$, các điểm $B, D, A\'$ lần lượt thuộc các tia $Ox, Oy, Oz$. Gọi $M$ là trung điểm của cạnh $B\'C\'$.',
      imageUrl: '/assets/ck1-figures/ck1_d12_p2_q2.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Điểm $C\'$ có tọa độ $(2; 2; 2)$.',
          isCorrect: true,
          explanation: 'Đúng. Vì hình lập phương cạnh $2$ và $B(2;0;0), D(0;2;0), A\'(0;0;2)$ nên $C\'(2; 2; 2)$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Điểm $D\'$ có tọa độ $(2; 0; 2)$.',
          isCorrect: false,
          explanation: 'Sai. Điểm $D\'$ nằm trong mặt phẳng $(Oyz)$ phía trên $D(0; 2; 0)$ nên $D\'(0; 2; 2)$ (còn $(2; 0; 2)$ là tọa độ của $B\'$).',
        },
        {
          id: 'c',
          label: 'c',
          statement: '$\\overrightarrow{AC\'}\\cdot\\overrightarrow{BD} = 0$.',
          isCorrect: true,
          explanation: 'Đúng. Ta có $\\overrightarrow{AC\'} = (2; 2; 2)$ và $\\overrightarrow{BD} = (-2; 2; 0)$, suy ra $\\overrightarrow{AC\'}\\cdot\\overrightarrow{BD} = -4 + 4 + 0 = 0$.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Góc giữa hai vectơ $\\overrightarrow{AM}$ và $\\overrightarrow{BD\'}$ xấp xỉ $72^\\circ$.',
          isCorrect: false,
          explanation:
            'Sai. Trung điểm $M$ của $B\'(2;0;2)$ và $C\'(2;2;2)$ là $M(2; 1; 2) \\Rightarrow \\overrightarrow{AM} = (2; 1; 2)$, $|\\overrightarrow{AM}| = 3$.\nTa có $\\overrightarrow{BD\'} = (-2; 2; 2)$, $|\\overrightarrow{BD\'}| = 2\\sqrt{3}$.\nSuy ra $\\cos(\\overrightarrow{AM}, \\overrightarrow{BD\'}) = \\dfrac{-4 + 2 + 4}{3\\cdot 2\\sqrt{3}} = \\dfrac{1}{3\\sqrt{3}} \\Rightarrow (\\overrightarrow{AM}, \\overrightarrow{BD\'}) \\approx 78{,}9^\\circ \\neq 72^\\circ$.',
        },
      ],
      pedagogicalTip: 'Viết rõ tọa độ đủ 8 đỉnh hình lập phương trước khi tính tích vô hướng và góc giữa hai vectơ.',
    },
    {
      id: 'ck1-d12-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Độ dài và tích vô hướng của ba vectơ trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho ba vectơ $\\vec{a} = (-1; 1; 0)$, $\\vec{b} = (1; 1; 0)$, $\\vec{c} = (1; 1; 1)$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Độ dài vectơ $\\vec{a}$ bằng $\\sqrt{2}$.',
          isCorrect: true,
          explanation: 'Đúng. $|\\vec{a}| = \\sqrt{(-1)^2 + 1^2 + 0^2} = \\sqrt{2}$.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Vectơ $\\vec{b}$ vuông góc với $\\vec{a}$.',
          isCorrect: true,
          explanation: 'Đúng. $\\vec{a}\\cdot\\vec{b} = (-1)\\cdot 1 + 1\\cdot 1 + 0\\cdot 0 = 0 \\Rightarrow \\vec{b} \\perp \\vec{a}$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Vectơ $\\vec{b}$ vuông góc với $\\vec{c}$.',
          isCorrect: false,
          explanation: 'Sai. $\\vec{b}\\cdot\\vec{c} = 1\\cdot 1 + 1\\cdot 1 + 0\\cdot 1 = 2 \\neq 0$ nên không vuông góc.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Tọa độ vectơ $3\\vec{a} + 2\\vec{b} - \\vec{c}$ bằng $(-2; 4; -1)$.',
          isCorrect: true,
          explanation: 'Đúng. $3(-1; 1; 0) + 2(1; 1; 0) - (1; 1; 1) = (-3 + 2 - 1;\\ 3 + 2 - 1;\\ 0 + 0 - 1) = (-2; 4; -1)$.',
        },
      ],
      pedagogicalTip: 'Hai vectơ khác $\\vec{0}$ vuông góc với nhau khi và chỉ khi tích vô hướng của chúng bằng $0$.',
    },
    {
      id: 'ck1-d12-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Mẫu số liệu ghép nhóm về chiều cao học sinh',
      prompt:
        'Kết quả đo chiều cao (đơn vị: centimét) của $25$ học sinh nam lớp $12$ ở một trường THPT được biểu diễn bởi mẫu số liệu ghép nhóm ở bảng sau:\n[BẢNG_TOÁN]\nNhóm | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$ | $[175; 180)$\nTần số | $2$ | $5$ | $10$ | $5$ | $3$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 5\\text{ (cm)}$.',
          isCorrect: false,
          explanation: 'Sai. Khoảng biến thiên là $R = 180 - 155 = 25\\text{ (cm)}$ ($5$ chỉ là độ dài mỗi nhóm).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm trên là $Q_3 = 171,75$.',
          isCorrect: true,
          explanation:
            'Đúng. $\\dfrac{3n}{4} = 18{,}75 \\in (17; 22]$ nên nhóm chứa $Q_3$ là $[170; 175)$: $Q_3 = 170 + \\dfrac{18{,}75 - 17}{5}\\cdot 5 = 171{,}75$.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên là $\\Delta_Q = 7,5$.',
          isCorrect: true,
          explanation:
            'Đúng. $\\dfrac{n}{4} = 6{,}25 \\in (2; 7]$ nên nhóm chứa $Q_1$ là $[160; 165)$: $Q_1 = 160 + \\dfrac{6{,}25 - 2}{5}\\cdot 5 = 164{,}25$. Suy ra $\\Delta_Q = 171{,}75 - 164{,}25 = 7{,}5$.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Phương sai của mẫu số liệu ghép nhóm trên là $S^2 = 29,84$.',
          isCorrect: true,
          explanation:
            'Đúng. Giá trị đại diện là $157{,}5; 162{,}5; 167{,}5; 172{,}5; 177{,}5$. Trung bình $\\bar{x} = 167{,}9$, phương sai $S^2 = 29{,}84$.',
        },
      ],
      pedagogicalTip: 'Đừng nhầm độ dài mỗi nhóm ($5$) với khoảng biến thiên toàn mẫu ($180 - 155 = 25$).',
    },
  ],
  part3: [
    {
      id: 'ck1-d12-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tối ưu hóa lợi nhuận sản xuất có chiết khấu nguyên vật liệu',
      prompt:
        'Một doanh nghiệp dự định sản xuất không quá $400$ sản phẩm. Nếu doanh nghiệp sản xuất $x$ sản phẩm ($1 \\le x \\le 400$) thì doanh thu nhận được khi bán hết số sản phẩm đó là $F(x) = x^3 - 1\\,999x^2 + 1\\,001\\,000x + 250\\,000$ (đồng). Trong đó chi phí vận hành máy móc cho mỗi sản phẩm là $G(x) = \\dfrac{100\\,000x}{\\frac{3}{2}x + 1}$ (đồng). Tổng chi phí mua nguyên vật liệu là $H(x) = 2x^3 + 100\\,000x - 50\\,000$ (đồng) nhưng do doanh nghiệp đó mua nguyên vật liệu với số lượng lớn nên được giảm $1\\%$ cho $200$ sản phẩm đầu tiên doanh nghiệp sản xuất và giảm $2\\%$ cho sản phẩm tiếp theo. Doanh nghiệp cần sản xuất bao nhiêu sản phẩm để lợi nhuận thu được là lớn nhất?',
      acceptableAnswers: ['184'],
      unit: 'sản phẩm',
      explanation:
        'Tổng chi phí vận hành máy móc cho $x$ sản phẩm là $x\\cdot G(x) = \\dfrac{100\\,000x^2}{\\frac{3}{2}x + 1}$.\n- Với $1 \\le x \\le 200$: chi phí nguyên vật liệu sau giảm $1\\%$ là $0{,}99H(x)$.\nLợi nhuận $L_1(x) = F(x) - xG(x) - 0{,}99H(x) = -0{,}98x^3 - 1999x^2 + 902000x + 299500 - \\dfrac{100000x^2}{1{,}5x + 1}$.\nKhảo sát $L_1(x)$ trên $[1; 200]$, $L_1\'(x) = 0$ tại $x \\approx 184{,}09$; kiểm tra các giá trị nguyên lân cận thấy $L_1(184) \\approx 80\\,262\\,059$ (đồng) là lớn nhất.\n- Với $200 < x \\le 400$: do hệ số bậc ba âm lớn ($-0{,}96x^3 - 1999x^2$), lợi nhuận giảm mạnh nhỏ hơn $L_1(200) < L_1(184)$.\nVậy doanh nghiệp cần sản xuất $184$ sản phẩm.',
      pedagogicalTip: 'Chú ý $G(x)$ là chi phí vận hành cho MỖI sản phẩm nên tổng chi phí vận hành phải là $x\\cdot G(x)$, và cần xét riêng hai miền $1 \\le x \\le 200$ và $200 < x \\le 400$.',
      points: 0.5,
    },
    {
      id: 'ck1-d12-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu hóa lợi nhuận giữa hai nhà máy',
      prompt:
        'Nhà máy $A$ chuyên sản xuất một loại sản phẩm cho nhà máy $B$. Hai nhà máy thoả thuận rằng, hàng tháng $A$ cung cấp cho $B$ số lượng sản phẩm theo đơn đặt hàng của $B$ (tối đa $100$ tấn sản phẩm). Nếu số lượng đặt hàng là $x$ tấn sản phẩm thì giá bán cho mỗi tấn sản phẩm là $p(x) = 90 - 0,01x^2$ (triệu đồng). Chi phí để $A$ sản xuất $x$ tấn sản phẩm trong một tháng là $C(x) = 100 + 15x$ (triệu đồng) (gồm $100$ triệu đồng chi phí cố định và $15$ triệu đồng cho mỗi tấn sản phẩm). Hỏi $A$ bán cho $B$ bao nhiêu tấn sản phẩm mỗi tháng để thu được lợi nhuận cao nhất?',
      acceptableAnswers: ['50'],
      unit: 'tấn',
      explanation:
        'Hàm lợi nhuận với $0 \\le x \\le 100$:\n$$L(x) = x\\cdot p(x) - C(x) = x(90 - 0{,}01x^2) - (100 + 15x) = -0{,}01x^3 + 75x - 100.$$\nĐạo hàm: $L\'(x) = -0{,}03x^2 + 75 = 0 \\Leftrightarrow x^2 = 2500 \\Leftrightarrow x = 50 \\in [0; 100]$.\nTa thấy $L\'(x)$ đổi dấu từ dương sang âm qua $x = 50$, nên lợi nhuận cao nhất khi bán $50$ tấn sản phẩm.',
      pedagogicalTip: 'Đừng quên nhân đơn giá $p(x)$ với số lượng $x$ để được doanh thu $R(x) = x\\cdot p(x)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d12-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Chuyển động đổi chiều và giảm tốc trong không gian Oxyz',
      prompt:
        'Trong không gian với hệ trục tọa độ $Oxyz$ cho trước, đơn vị đo là kilômét. Rađa phát hiện một vật thể $Y$ di chuyển với vận tốc và hướng không đổi từ điểm $A(800; 500; 7)$ đến điểm $B(940; 550; 8)$ trong $10$ phút. Nếu vật thể trên đột ngột di chuyển ngược hướng trở lại và giảm vận tốc xuống bằng nửa vận tốc trước đó thì $6$ phút tiếp theo vật thể $Y$ đến điểm $C(a; b; c)$. Tổng $a + b + 10c$ bằng bao nhiêu?',
      imageUrl: '/assets/ck1-figures/ck1_d12_p3_q3.png',
      acceptableAnswers: ['1510'],
      explanation:
        'Vectơ độ dịch chuyển từ $A$ đến $B$ trong $10$ phút là $\\overrightarrow{AB} = (140; 50; 1)$, nên vectơ vận tốc ban đầu (km/phút) là $\\vec{v}_1 = (14; 5; 0{,}1)$.\nKhi di chuyển ngược hướng với vận tốc bằng một nửa: $\\vec{v}_2 = -\\dfrac{1}{2}\\vec{v}_1 = (-7; -2{,}5; -0{,}05)$.\nTrong $6$ phút tiếp theo từ $B$: $\\overrightarrow{BC} = 6\\vec{v}_2 = (-42; -15; -0{,}3)$.\nSuy ra $C = (940 - 42;\\ 550 - 15;\\ 8 - 0{,}3) = (898; 535; 7{,}7)$.\nVậy $a + b + 10c = 898 + 535 + 77 = 1510$.',
      pedagogicalTip: 'Chuyển động ngược hướng nghĩa là vectơ $\\overrightarrow{BC}$ ngược chiều với $\\overrightarrow{AB}$: $\\overrightarrow{BC} = -\\dfrac{6}{20}\\overrightarrow{AB} = -0{,}3\\overrightarrow{AB}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d12-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Khoảng cách giữa hai flycam trong không gian Oxyz',
      prompt:
        'Hai chiếc Flycam được điều khiển cùng bay lên tại một địa điểm. Sau một thời gian bay, chiếc flycam thứ nhất bay đến vị trí điểm $A$, chiếc flycam thứ hai bay đến điểm $B$. Chọn hệ trục tọa độ $Oxyz$ với gốc $O$ đặt tại điểm xuất phát của hai chiếc flycam, mặt phẳng $Oxy$ trùng với mặt đất (coi như phẳng) có trục $Ox$ hướng về phía nam, trục $Oy$ hướng về phía đông và trục $Oz$ hướng thẳng đứng lên trời (đơn vị đo mỗi trục là mét). Biết điểm $A$ cách mặt đất $4\\text{ m}$, cách điểm xuất phát $5\\text{ m}$ về phía nam và $6\\text{ m}$ về phía đông. Vectơ $\\overrightarrow{OB}$ có độ dài bằng $10$ và hợp với các vectơ đơn vị trên các trục tọa độ $Ox, Oy, Oz$ các góc lần lượt là $135^\\circ$, $120^\\circ$, $60^\\circ$. Khoảng cách giữa hai chiếc flycam lúc đó là bao nhiêu mét? (làm tròn đến hàng phần mười).',
      imageUrl: '/assets/ck1-figures/ck1_d12_p3_q4.png',
      acceptableAnswers: ['16.4', '16,4'],
      unit: 'm',
      explanation:
        'Ta có tọa độ điểm $A(5; 6; 4)$.\nGọi $B(x; y; z)$. Vì $|\\overrightarrow{OB}| = 10$ và $\\overrightarrow{OB}$ tạo với $\\vec{i}, \\vec{j}, \\vec{k}$ các góc $135^\\circ, 120^\\circ, 60^\\circ$:\n- $x = 10\\cos 135^\\circ = -5\\sqrt{2}$;\n- $y = 10\\cos 120^\\circ = -5$;\n- $z = 10\\cos 60^\\circ = 5$.\nDo đó $B(-5\\sqrt{2}; -5; 5)$. Khoảng cách giữa hai chiếc flycam:\n$$AB = \\sqrt{(-5\\sqrt{2} - 5)^2 + (-5 - 6)^2 + (5 - 4)^2} = \\sqrt{(5 + 5\\sqrt{2})^2 + 121 + 1} \\approx 16{,}36 \\approx 16{,}4\\text{ m}.$$',
      pedagogicalTip: 'Tọa độ của vectơ $\\vec{u}$ có độ dài $r$ tạo với các trục $Ox, Oy, Oz$ các góc $\\alpha, \\beta, \\gamma$ là $(r\\cos\\alpha; r\\cos\\beta; r\\cos\\gamma)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d12-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Phương sai của mẫu số liệu ghép nhóm',
      prompt:
        'Cho mẫu số liệu ghép nhóm về điểm kiểm tra giữa kỳ I môn Toán của các học sinh lớp $12$ như sau:\n[BẢNG_TOÁN]\nĐiểm | $[5; 6)$ | $[6; 7)$ | $[7; 8)$ | $[8; 9)$ | $[9; 10)$\nSố học sinh | $4$ | $8$ | $12$ | $6$ | $10$\n[/BẢNG_TOÁN]\nPhương sai của mẫu số liệu ghép nhóm trên bằng bao nhiêu (kết quả làm tròn đến hàng phần trăm)?',
      acceptableAnswers: ['1.69', '1,69'],
      explanation:
        'Cỡ mẫu $n = 4 + 8 + 12 + 6 + 10 = 40$. Giá trị đại diện lần lượt là $5{,}5; 6{,}5; 7{,}5; 8{,}5; 9{,}5$.\nSố trung bình: $\\bar{x} = \\dfrac{4\\cdot 5{,}5 + 8\\cdot 6{,}5 + 12\\cdot 7{,}5 + 6\\cdot 8{,}5 + 10\\cdot 9{,}5}{40} = \\dfrac{310}{40} = 7{,}75$.\nPhương sai: $s^2 = \\dfrac{4(5{,}5-7{,}75)^2 + 8(6{,}5-7{,}75)^2 + 12(7{,}5-7{,}75)^2 + 6(8{,}5-7{,}75)^2 + 10(9{,}5-7{,}75)^2}{40} = 1{,}6875 \\approx 1{,}69$.',
      pedagogicalTip: 'Lưu ý đề hỏi PHƯƠNG SAI ($s^2 = 1{,}6875 \\approx 1{,}69$), không lấy căn bậc hai.',
      points: 0.5,
    },
    {
      id: 'ck1-d12-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm',
      prompt:
        'Mỗi ngày bác Hương đều đi bộ để rèn luyện sức khỏe. Quãng đường đi bộ mỗi ngày (đơn vị: km) của bác Hương trong $20$ ngày được thống kê lại ở bảng sau:\n[BẢNG_TOÁN]\nQuãng đường (km) | $[2,7; 3,0)$ | $[3,0; 3,3)$ | $[3,3; 3,6)$ | $[3,6; 3,9)$ | $[3,9; 4,2)$\nSố ngày | $3$ | $6$ | $5$ | $4$ | $2$\n[/BẢNG_TOÁN]\nTính gần đúng đến hàng phần trăm khoảng tứ phân vị của mẫu số liệu ghép nhóm trên.',
      acceptableAnswers: ['0.58', '0,58', '0.575', '0,575', '0.57', '0,57'],
      unit: 'km',
      explanation:
        'Cỡ mẫu $n = 20$.\n- $\\dfrac{n}{4} = 5 \\in (3; 9] \\Rightarrow Q_1 \\in [3{,}0; 3{,}3)$: $Q_1 = 3{,}0 + \\dfrac{5 - 3}{6}\\cdot 0{,}3 = 3{,}1$.\n- $\\dfrac{3n}{4} = 15 \\in (14; 18] \\Rightarrow Q_3 \\in [3{,}6; 3{,}9)$: $Q_3 = 3{,}6 + \\dfrac{15 - 14}{4}\\cdot 0{,}3 = 3{,}675$.\nVậy khoảng tứ phân vị là $\\Delta_Q = 3{,}675 - 3{,}1 = 0{,}575 \\approx 0{,}58$.',
      pedagogicalTip: 'Số $0{,}575$ khi làm tròn đến hàng phần trăm theo quy tắc làm tròn chuẩn (chữ số hàng phần nghìn là $5$) được $0{,}58$.',
      points: 0.5,
    },
  ],
  part4: [],
};
