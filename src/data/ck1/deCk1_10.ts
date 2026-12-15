import { ExamSet } from '../../types/exam';

export const DE_CK1_10: ExamSet = {
  id: 'de-ck1-10',
  title: 'Đề ôn CK1 10',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề số 10 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 10 gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ, bảng biến thiên và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d10-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Khoảng đồng biến của hàm phân thức qua đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d10_p1_q1.png',
      options: [
        { key: 'A', content: '$(-\\infty; -1)$.' },
        { key: 'B', content: '$(-\\infty; +\\infty)$.' },
        { key: 'C', content: '$(-2; 0)$.' },
        { key: 'D', content: '$(-\\infty; 2)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Đồ thị có tiệm cận đứng $x = -1$ và đi lên từ trái sang phải trên từng khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$. Các khoảng ở B, C, D đều chứa điểm gián đoạn $x = -1$ nên sai. Vậy hàm số đồng biến trên $(-\\infty; -1)$. Chọn A.',
      pedagogicalTip: 'Khoảng đồng biến của hàm phân thức tuyệt đối không được chứa nghiệm của mẫu số (đường tiệm cận đứng $x = -1$).',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị cực tiểu của hàm số từ đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị như hình bên. Giá trị cực tiểu của hàm số đã cho bằng',
      imageUrl: '/assets/ck1-figures/ck1_d10_p1_q2.png',
      options: [
        { key: 'A', content: '$4$.' },
        { key: 'B', content: '$0$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$-1$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Từ đồ thị, điểm cực tiểu của đồ thị hàm số là $(0; 3)$, nên giá trị cực tiểu của hàm số bằng $f(0) = 3$. Chọn C.',
      pedagogicalTip: 'Giá trị cực tiểu là tung độ $y$ ($3$), còn điểm cực tiểu là hoành độ $x$ ($0$).',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Giá trị lớn nhất của hàm số trên đoạn qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ liên tục trên đoạn $[-1; 3]$ và có bảng biến thiên như sau:\nGiá trị lớn nhất của hàm số trên đoạn $[-1; 3]$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d10_p1_q3.png',
      options: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$-2$.' },
        { key: 'D', content: '$6$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Từ bảng biến thiên trên đoạn $[-1; 3]$, ta có $f(-1) = 2$, $f(1) = -2$, $f(3) = 6$, nên giá trị lớn nhất của hàm số trên $[-1; 3]$ là $f(3) = 6$. Chọn D.',
      pedagogicalTip: 'So sánh giá trị $y$ ở tất cả các đầu mút và điểm cực trị trên dòng $y$ của bảng biến thiên.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Tiệm cận ngang của đồ thị hàm nhất biến',
      prompt: 'Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x + 1}{2x - 6}$ là đường thẳng',
      options: [
        { key: 'A', content: '$y = 4$.' },
        { key: 'B', content: '$y = 2$.' },
        { key: 'C', content: '$x = 3$.' },
        { key: 'D', content: '$y = -\\dfrac{1}{6}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x + 1}{2x - 6} = \\dfrac{4}{2} = 2$, nên tiệm cận ngang là đường thẳng $y = 2$. Chọn B.',
      pedagogicalTip: 'Tiệm cận ngang của $y = \\dfrac{ax + b}{cx + d}$ là $y = \\dfrac{a}{c}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Nhận dạng đồ thị hàm số bậc ba',
      prompt: 'Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d10_p1_q5.png',
      options: [
        { key: 'A', content: '$y = -x^3 - 3x^2 - 2$.' },
        { key: 'B', content: '$y = x^3 - 3x^2 - 2$.' },
        { key: 'C', content: '$y = x^3 + 3x^2 + 2$.' },
        { key: 'D', content: '$y = x^3 + 3x^2 - 2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Nhánh phải đồ thị đi lên nên hệ số $a > 0$ (loại A). Đồ thị cắt trục $Oy$ tại điểm $(0; -2)$ (loại C). Điểm cực đại là $(-2; 2)$: thử vào D được $y(-2) = -8 + 12 - 2 = 2$ (thỏa mãn), còn B cho $y(-2) = -22$. Chọn D.',
      pedagogicalTip: 'Kiểm tra theo thứ tự: dấu của $a$ $\\to$ giao điểm trục $Oy$ $\\to$ tọa độ điểm cực trị.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Hiệu hai vectơ chung gốc trong hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (hình bên). Vectơ $\\overrightarrow{AB} - \\overrightarrow{AD}$ bằng vectơ nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d10_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{DB}$.' },
        { key: 'B', content: '$\\overrightarrow{BD}$.' },
        { key: 'C', content: '$\\overrightarrow{AC}$.' },
        { key: 'D', content: '$\\overrightarrow{B\'D\'}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Theo quy tắc hiệu hai vectơ chung gốc $A$: $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$. Chọn A.',
      pedagogicalTip: 'Nhớ mẹo "sau trừ trước đảo ngọn": $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$ (đi từ ngọn vectơ bị trừ $D$ đến ngọn vectơ thứ nhất $B$).',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Tìm tọa độ điểm cuối khi biết điểm đầu và vectơ',
      prompt: 'Trong không gian $Oxyz$, cho điểm $A(2; -1; 3)$ và vectơ $\\overrightarrow{AB} = (1; 2; -4)$. Tọa độ của điểm $B$ là',
      options: [
        { key: 'A', content: '$(1; -3; 7)$.' },
        { key: 'B', content: '$(-1; -2; 4)$.' },
        { key: 'C', content: '$(3; 1; -1)$.' },
        { key: 'D', content: '$(2; -2; -12)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $B = A + \\overrightarrow{AB} = (2 + 1; -1 + 2; 3 - 4) = (3; 1; -1)$. Chọn C.',
      pedagogicalTip: 'Muốn tìm tọa độ điểm cuối $B$, ta **cộng** tọa độ điểm đầu $A$ với tọa độ vectơ $\\overrightarrow{AB}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Thời gian ngủ mỗi đêm (đơn vị: giờ) của $40$ học sinh lớp 12D được khảo sát như sau:\n[BẢNG_TOÁN]\nThời gian (giờ) | $[6; 7)$ | $[7; 8)$ | $[8; 9)$ | $[9; 10)$ | $[10; 11)$\nSố học sinh | $4$ | $8$ | $16$ | $8$ | $4$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng',
      options: [
        { key: 'A', content: '$5$.' },
        { key: 'B', content: '$11$.' },
        { key: 'C', content: '$16$.' },
        { key: 'D', content: '$4$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Nhóm đầu $[6; 7)$ và nhóm cuối $[10; 11)$ đều có tần số dương, nên khoảng biến thiên là $R = 11 - 6 = 5$. Chọn A.',
      pedagogicalTip: 'Khoảng biến thiên $R = 11 - 6 = 5$.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Nhóm chứa tứ phân vị thứ nhất của mẫu số liệu ghép nhóm',
      prompt:
        'Thời gian ngủ mỗi đêm (đơn vị: giờ) của $40$ học sinh lớp 12D được khảo sát như sau:\n[BẢNG_TOÁN]\nThời gian (giờ) | $[6; 7)$ | $[7; 8)$ | $[8; 9)$ | $[9; 10)$ | $[10; 11)$\nSố học sinh | $4$ | $8$ | $16$ | $8$ | $4$\n[/BẢNG_TOÁN]\nNhóm chứa tứ phân vị thứ nhất của mẫu số liệu trên là',
      options: [
        { key: 'A', content: '$[6; 7)$.' },
        { key: 'B', content: '$[8; 9)$.' },
        { key: 'C', content: '$[9; 10)$.' },
        { key: 'D', content: '$[7; 8)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{n}{4} = 10$. Tần số tích lũy đến hết nhóm $[6; 7)$ là $4 < 10$, đến hết nhóm $[7; 8)$ là $4 + 8 = 12 \\ge 10$. Vậy nhóm chứa $Q_1$ là $[7; 8)$. Chọn D.',
      pedagogicalTip: 'Tìm nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $\\dfrac{n}{4} = 10$.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Ý nghĩa của độ lệch chuẩn trong thống kê',
      prompt: 'Khẳng định nào sau đây đúng về độ lệch chuẩn của một mẫu số liệu ghép nhóm?',
      options: [
        { key: 'A', content: 'Độ lệch chuẩn càng lớn thì các số liệu càng tập trung quanh số trung bình.' },
        { key: 'B', content: 'Độ lệch chuẩn càng lớn thì các số liệu càng phân tán.' },
        { key: 'C', content: 'Độ lệch chuẩn luôn lớn hơn số trung bình.' },
        { key: 'D', content: 'Độ lệch chuẩn có thể nhận giá trị âm.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Độ lệch chuẩn $s \\ge 0$ đo mức độ phân tán của mẫu số liệu quanh số trung bình; $s$ càng lớn thì các số liệu càng phân tán (ít tập trung quanh số trung bình). Chọn B.',
      pedagogicalTip: 'Độ lệch chuẩn nhỏ $\\Leftrightarrow$ dữ liệu đồng đều, ổn định; độ lệch chuẩn lớn $\\Leftrightarrow$ dữ liệu phân tán mạnh.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Điểm cực đại của đồ thị hàm bậc ba',
      prompt: 'Điểm cực đại của đồ thị hàm số $y = -x^3 + 6x^2 - 9x + 4$ là',
      options: [
        { key: 'A', content: '$(1; 0)$.' },
        { key: 'B', content: '$(3; 0)$.' },
        { key: 'C', content: '$(3; 4)$.' },
        { key: 'D', content: '$(4; 3)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $y\' = -3x^2 + 12x - 9 = -3(x - 1)(x - 3) = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$. Vì $y\'$ đổi dấu từ dương sang âm qua $x = 3$, nên hàm số đạt cực đại tại $x = 3$ với $y(3) = -27 + 54 - 27 + 4 = 4$. Vậy điểm cực đại của đồ thị là $(3; 4)$. Chọn C.',
      pedagogicalTip: 'Đừng nhầm thứ tự tọa độ $(x; y)$ của điểm cực đại $(3; 4)$ với $(4; 3)$.',
      points: 0.25,
    },
    {
      id: 'ck1-d10-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Côsin góc giữa hai vectơ trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 1)$, $B(2; 1; 3)$ và $C(0; 2; 1)$. Côsin của góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng',
      options: [
        { key: 'A', content: '$\\dfrac{1}{\\sqrt{30}}$.' },
        { key: 'B', content: '$-\\dfrac{1}{\\sqrt{30}}$.' },
        { key: 'C', content: '$\\dfrac{1}{30}$.' },
        { key: 'D', content: '$\\dfrac{2}{\\sqrt{30}}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\overrightarrow{AB} = (1; 1; 2)$ ($AB = \\sqrt{6}$) và $\\overrightarrow{AC} = (-1; 2; 0)$ ($AC = \\sqrt{5}$). Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -1 + 2 + 0 = 1$. Do đó $\\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\dfrac{1}{\\sqrt{6}\\cdot\\sqrt{5}} = \\dfrac{1}{\\sqrt{30}}$. Chọn A.',
      pedagogicalTip: 'Kiểm tra kỹ dấu của hoành độ $\\overrightarrow{AC} = (0 - 1; 2 - 0; 1 - 1) = (-1; 2; 0)$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d10-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm số bậc bốn trùng phương',
      prompt: 'Cho hàm số $f(x) = x^4 - 8x^2 + 2$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$f\'(x) = 4x^3 - 16x$.',
          isCorrect: true,
          explanation:
            'Đạo hàm của $f(x) = x^4 - 8x^2 + 2$ là $f\'(x) = 4x^3 - 16x$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số đạt cực tiểu tại $x = 0$.',
          isCorrect: false,
          explanation:
            'Ta có $f\'(x) = 4x(x^2 - 4)$ đổi dấu từ dương sang âm khi qua $x = 0$, nên $x = 0$ là điểm cực đại (không phải cực tiểu). Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số nghịch biến trên khoảng $(0; 2)$.',
          isCorrect: true,
          explanation:
            'Với mọi $x \\in (0; 2)$ thì $x > 0$ và $x^2 - 4 < 0$ nên $f\'(x) < 0$, suy ra hàm số nghịch biến trên $(0; 2)$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Giá trị lớn nhất của hàm số trên đoạn $[-1; 3]$ bằng $2$.',
          isCorrect: false,
          explanation:
            'Tính các giá trị trên $[-1; 3]$: $f(-1) = -5$, $f(0) = 2$, $f(2) = -14$, $f(3) = 81 - 72 + 2 = 11$. Vậy GTLN trên $[-1; 3]$ là $11 \\neq 2$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Đừng nhầm $f(0) = 2$ (cực đại địa phương) là GTLN trên đoạn $[-1; 3]$ — luôn phải kiểm tra cả hai đầu mút $x = -1$ và $x = 3$.',
    },
    {
      id: 'ck1-d10-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Tối ưu tổng chi phí vận hành tàu chở hàng',
      prompt:
        'Một tàu chở hàng chạy ngược dòng trên đoạn sông dài $100\\text{ km}$ với vận tốc (so với bờ) không đổi là $v$ (km/h), $v > 0$. Chi phí nhiên liệu mỗi giờ là $0,6v^2$ (nghìn đồng), các chi phí khác là $540$ nghìn đồng mỗi giờ. Gọi $C(v)$ (nghìn đồng) là tổng chi phí cho cả quãng đường (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d10_p2_q2.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Thời gian tàu chạy hết quãng đường là $\\dfrac{100}{v}$ giờ.',
          isCorrect: true,
          explanation:
            'Vì $v$ là vận tốc thực của tàu so với bờ nên thời gian chạy hết $100\\text{ km}$ là $t = \\dfrac{100}{v}$ giờ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Khi $v = 20\\text{ km/h}$ thì tổng chi phí là $3,6$ triệu đồng.',
          isCorrect: false,
          explanation:
            'Tổng chi phí $C(v) = \\dfrac{100}{v}(0,6v^2 + 540) = 60v + \\dfrac{54\\,000}{v}$. Tại $v = 20$: $C(20) = 1200 + 2700 = 3900$ nghìn đồng $= 3,9$ triệu đồng $\\neq 3,6$ triệu đồng. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số $C(v)$ nghịch biến trên khoảng $(0; 30)$.',
          isCorrect: true,
          explanation:
            'Ta có $C\'(v) = 60 - \\dfrac{54\\,000}{v^2} < 0 \\Leftrightarrow v^2 < 900 \\Leftrightarrow 0 < v < 30$, nên $C(v)$ nghịch biến trên $(0; 30)$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Tổng chi phí thấp nhất cho cả quãng đường là $3,6$ triệu đồng.',
          isCorrect: true,
          explanation:
            'Hàm $C(v)$ đạt GTNN tại $v = 30\\text{ km/h}$ với $C(30) = 60\\cdot 30 + \\dfrac{54\\,000}{30} = 3600$ nghìn đồng $= 3,6$ triệu đồng (**đúng**).',
        },
      ],
      pedagogicalTip: 'Áp dụng nhanh Cô-si cho $60v + \\dfrac{54\\,000}{v} \\ge 2\\sqrt{3\\,240\\,000} = 3600$ nghìn đồng, dấu bằng tại $v = 30$.',
    },
    {
      id: 'ck1-d10-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Ứng dụng tọa độ $Oxyz$ cho cột ăng-ten và dây néo',
      prompt:
        'Một cột ăng-ten thẳng đứng cao $12\\text{ m}$ được giữ bởi các dây néo căng thẳng. Chọn hệ trục $Oxyz$ (đơn vị: mét) có gốc $O$ là chân cột, mặt đất là mặt phẳng $(Oxy)$, đỉnh cột là $T(0; 0; 12)$. Hai dây néo nối $T$ với các điểm neo $A(9; 0; 0)$ và $B(0; -16; 0)$ trên mặt đất (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d10_p2_q3.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$\\overrightarrow{TA} = (9; 0; -12)$.',
          isCorrect: true,
          explanation:
            'Với $T(0; 0; 12)$ và $A(9; 0; 0)$ ta có $\\overrightarrow{TA} = (9; 0; -12)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Điểm neo $A$ thuộc trục $Oy$.',
          isCorrect: false,
          explanation:
            'Điểm $A(9; 0; 0)$ có $y = 0, z = 0$ nên thuộc trục $Ox$, không thuộc trục $Oy$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Dây néo $TA$ dài $15\\text{ m}$.',
          isCorrect: true,
          explanation:
            'Ta có $TA = \\sqrt{9^2 + 0^2 + (-12)^2} = \\sqrt{225} = 15\\text{ m}$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Góc giữa hai dây néo $TA$ và $TB$ xấp xỉ $61^\\circ$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{TB} = (0; -16; -12)$, $TB = \\sqrt{256 + 144} = 20$. Suy ra $\\cos\\widehat{ATB} = \\dfrac{0 + 0 + 144}{15 \\cdot 20} = 0,48 \\Rightarrow \\widehat{ATB} \\approx 61,3^\\circ \\approx 61^\\circ$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Hai bộ số Py-ta-go quen thuộc $(9, 12, 15)$ và $(12, 16, 20)$ giúp nhẩm nhanh $TA = 15$ và $TB = 20$.',
    },
    {
      id: 'ck1-d10-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm năng suất lúa',
      prompt:
        'Năng suất lúa (đơn vị: tạ/ha) của $40$ thửa ruộng được thống kê như sau:\n[BẢNG_TOÁN]\nNăng suất (tạ/ha) | $[30; 35)$ | $[35; 40)$ | $[40; 45)$ | $[45; 50)$ | $[50; 55)$\nSố thửa ruộng | $4$ | $12$ | $14$ | $6$ | $4$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Giá trị đại diện của nhóm $[40; 45)$ là $42,5$.',
          isCorrect: true,
          explanation:
            'Giá trị đại diện của nhóm $[40; 45)$ là $\\dfrac{40 + 45}{2} = 42,5$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[35; 40)$.',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{n}{4} = 10$. Tần số tích lũy đến hết $[30; 35)$ là $4 < 10$, đến hết $[35; 40)$ là $16 \\ge 10$, nên $Q_1 \\in [35; 40)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 46$.',
          isCorrect: false,
          explanation:
            'Với $\\dfrac{3n}{4} = 30$, tần số tích lũy đến hết $[40; 45)$ là $4 + 12 + 14 = 30$, nên $Q_3 = 40 + \\dfrac{30 - 16}{14} \\cdot 5 = 45 \\neq 46$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Phương sai của mẫu số liệu xấp xỉ $30,69$.',
          isCorrect: true,
          explanation:
            'Với giá trị đại diện $32,5; 37,5; 42,5; 47,5; 52,5$, ta có $\\bar{x} = 41,75$ và $s^2 = 30,6875 \\approx 30,69$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Tần số tích lũy đến hết nhóm $[40; 45)$ bằng đúng $30 = \\dfrac{3n}{4}$ nên $Q_3$ chính là đầu mút phải $45$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d10-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Giá trị lớn nhất của hàm chứa căn thức',
      prompt: 'Tìm giá trị lớn nhất của hàm số $y = x + \\sqrt{4 - x^2}$ (làm tròn đến hàng phần trăm).',
      acceptableAnswers: ['2.83', '2,83'],
      explanation:
        'Tập xác định là đoạn $[-2; 2]$. Đạo hàm $y\' = 1 - \\dfrac{x}{\\sqrt{4 - x^2}} = 0 \\Leftrightarrow \\sqrt{4 - x^2} = x \\Leftrightarrow x = \\sqrt{2}$ (vì $x \\ge 0$). Tính các giá trị: $y(-2) = -2$, $y(\\sqrt{2}) = 2\\sqrt{2}$, $y(2) = 2$. Vậy giá trị lớn nhất của hàm số là $2\\sqrt{2} \\approx 2,8284 \\approx 2,83$.',
      pedagogicalTip: 'Kiểm tra nhanh bằng bất đẳng thức Bunhiacốpxki: $(1\\cdot x + 1\\cdot\\sqrt{4 - x^2})^2 \\le (1^2 + 1^2)(x^2 + 4 - x^2) = 8 \\Rightarrow y \\le 2\\sqrt{2}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d10-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu diện tích nền nhà hình chữ nhật trong mảnh đất tam giác vuông',
      prompt:
        'Bác Năm có một mảnh đất hình tam giác vuông với hai cạnh góc vuông dài $30\\text{ m}$ và $40\\text{ m}$. Bác muốn xây một ngôi nhà có nền hình chữ nhật, hai cạnh của nền nằm trên hai cạnh góc vuông và một đỉnh của nền nằm trên cạnh huyền của mảnh đất (ảnh minh họa). Diện tích lớn nhất của nền nhà là bao nhiêu mét vuông?',
      imageUrl: '/assets/ck1-figures/ck1_d10_p3_q2.png',
      acceptableAnswers: ['300'],
      unit: 'm²',
      explanation:
        'Đặt hệ trục tọa độ tại đỉnh góc vuông với hai cạnh góc vuông nằm trên hai tia $Ox$ (dài $40\\text{ m}$) và $Oy$ (dài $30\\text{ m}$). Phương trình đường thẳng chứa cạnh huyền là $\\dfrac{x}{40} + \\dfrac{y}{30} = 1 \\Rightarrow y = 30 - \\dfrac{3}{4}x$ ($0 < x < 40$). Diện tích nền nhà hình chữ nhật là $S(x) = xy = x\\left(30 - \\dfrac{3}{4}x\\right) = -\\dfrac{3}{4}x^2 + 30x$, đạt giá trị lớn nhất tại $x = 20$ với $S_{\\max} = 20 \\cdot 15 = 300\\text{ m}^2$.',
      pedagogicalTip: 'Kết quả đẹp đáng nhớ: hình chữ nhật nội tiếp tam giác vuông kiểu này có diện tích lớn nhất luôn bằng đúng một nửa diện tích tam giác ($\\dfrac{1}{2} \\cdot \\dfrac{30\\cdot 40}{2} = 300\\text{ m}^2$).',
      points: 0.5,
    },
    {
      id: 'ck1-d10-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Thể tích lớn nhất của khối trụ nội tiếp khối nón',
      prompt:
        'Một chiếc phễu có dạng hình nón với chiều cao $12\\text{ cm}$ và bán kính đáy $6\\text{ cm}$. Người ta đặt vào trong phễu một khối trụ có trục trùng với trục của phễu, một đáy của khối trụ nằm trên mặt đáy của hình nón và đường tròn đáy kia nằm trên mặt xung quanh của hình nón (hình vẽ). Thể tích lớn nhất của khối trụ là bao nhiêu centimét khối (làm tròn đến hàng đơn vị)?',
      imageUrl: '/assets/ck1-figures/ck1_d10_p3_q3.png',
      acceptableAnswers: ['201'],
      unit: 'cm³',
      explanation:
        'Gọi bán kính đáy và chiều cao khối trụ là $r$ và $h$ ($0 < r < 6$). Theo định lý Ta-lét trên thiết diện qua trục: $\\dfrac{r}{6} = \\dfrac{12 - h}{12} \\Rightarrow h = 12 - 2r$. Thể tích khối trụ là $V(r) = \\pi r^2(12 - 2r) = \\pi(12r^2 - 2r^3)$. Đạo hàm $V\'(r) = \\pi(24r - 6r^2) = 0 \\Leftrightarrow r = 4$ (vì $r > 0$). Khi đó $h = 4$ và $V_{\\max} = \\pi \\cdot 4^2 \\cdot 4 = 64\\pi \\approx 201,06 \\approx 201\\text{ cm}^3$.',
      pedagogicalTip: 'Tỉ số vàng của khối trụ lớn nhất nội tiếp khối nón: $r = \\dfrac{2}{3}R$, $h = \\dfrac{1}{3}H$ và $V_{\\text{trụ max}} = \\dfrac{4}{9}V_{\\text{nón}}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d10-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tìm điểm thuộc trục $Oz$ tạo tam giác vuông trong $Oxyz$',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(-1; 0; 4)$. Điểm $C(0; 0; c)$ thuộc trục $Oz$ sao cho tam giác $ABC$ vuông tại $A$. Tìm $c$.',
      acceptableAnswers: ['-3'],
      explanation:
        'Ta có $\\overrightarrow{AB} = (-2; -2; 1)$ và $\\overrightarrow{AC} = (-1; -2; c - 3)$. Tam giác $ABC$ vuông tại $A$ khi và chỉ khi $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0 \\Leftrightarrow (-2)(-1) + (-2)(-2) + 1(c - 3) = 0 \\Leftrightarrow 2 + 4 + c - 3 = 0 \\Leftrightarrow c = -3$.',
      pedagogicalTip: 'Tam giác vuông tại $A$ thì lấy tích vô hướng hai vectơ cùng gốc $A$: $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$.',
      points: 0.5,
    },
    {
      id: 'ck1-d10-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Tìm cực trị biểu thức độ dài bình phương $MA^2 - 2MB^2$ trong $Oxyz$',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(2; 1; -1)$. Điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Tìm giá trị lớn nhất của biểu thức $T = MA^2 - 2MB^2$.',
      acceptableAnswers: ['11'],
      explanation:
        'Gọi điểm $I$ thỏa mãn $\\overrightarrow{IA} - 2\\overrightarrow{IB} = \\vec{0} \\Leftrightarrow I = 2B - A = (3; 0; -5)$. Ta có $\\overrightarrow{IA} = (-2; 2; 8) \\Rightarrow IA^2 = 72$ và $\\overrightarrow{IB} = (-1; 1; 4) \\Rightarrow IB^2 = 18$. Biến đổi $T = (\\overrightarrow{MI} + \\overrightarrow{IA})^2 - 2(\\overrightarrow{MI} + \\overrightarrow{IB})^2 = -MI^2 + IA^2 - 2IB^2 = -MI^2 + 72 - 36 = 36 - MI^2$. Do đó $T$ lớn nhất khi $MI$ nhỏ nhất, tức $M$ là hình chiếu vuông góc của $I(3; 0; -5)$ lên $(Oxy)$: $M(3; 0; 0)$ với $MI = 5$. Vậy $T_{\\max} = 36 - 25 = 11$.',
      pedagogicalTip: 'Cũng có thể gọi $M(x; y; 0)$ rồi khai triển trực tiếp $T = -(x - 3)^2 - y^2 + 11 \\le 11$, cực kỳ ngắn gọn và ít sai sót.',
      points: 0.5,
    },
    {
      id: 'ck1-d10-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm thời gian dùng điện thoại',
      prompt:
        'Thời gian sử dụng điện thoại sau $22$ giờ mỗi tối (đơn vị: phút) của $40$ học sinh được ghi lại như sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[0; 30)$ | $[30; 60)$ | $[60; 90)$ | $[90; 120)$\nSố học sinh | $10$ | $14$ | $12$ | $4$\n[/BẢNG_TOÁN]\nTính khoảng tứ phân vị của mẫu số liệu.',
      acceptableAnswers: ['45'],
      unit: 'phút',
      explanation:
        'Cỡ mẫu $n = 40$. Ta có $\\dfrac{n}{4} = 10$ bằng đúng tần số nhóm $[0; 30)$ nên $Q_1 = 0 + \\dfrac{10 - 0}{10} \\cdot 30 = 30$. Với $\\dfrac{3n}{4} = 30$, tần số tích lũy đến hết nhóm $[30; 60)$ là $24 < 30$ và đến hết $[60; 90)$ là $36 \\ge 30$, nên $Q_3 = 60 + \\dfrac{30 - 24}{12} \\cdot 30 = 75$. Vậy khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 75 - 30 = 45$.',
      pedagogicalTip: 'Độ dài mỗi nhóm là $30$, tần số tích lũy là $10; 24; 36; 40$.',
      points: 0.5,
    },
  ],
  part4: [],
};
