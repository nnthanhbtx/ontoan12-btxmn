import { ExamSet } from '../../types/exam';

export const DE_CK1_08: ExamSet = {
  id: 'de-ck1-08',
  title: 'Đề ôn CK1 08',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề số 8 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 08 gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ, bảng biến thiên và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d08-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Khoảng nghịch biến của hàm bậc ba qua đồ thị',
      prompt: 'Cho hàm số bậc ba $y = f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d08_p1_q1.png',
      options: [
        { key: 'A', content: '$(-\\infty; 0)$.' },
        { key: 'B', content: '$(2; +\\infty)$.' },
        { key: 'C', content: '$(-4; 0)$.' },
        { key: 'D', content: '$(0; 2)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Quan sát đồ thị từ trái sang phải, đường cong đi xuống trên khoảng $(0; 2)$, nên hàm số nghịch biến trên khoảng $(0; 2)$. Chọn D.',
      pedagogicalTip: 'Khoảng đồng biến, nghịch biến luôn đọc theo trục hoành $Ox$, tránh nhầm với giá trị $y = -4$.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Điểm cực đại của hàm số qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ có bảng biến thiên như sau:\nHàm số đã cho đạt cực đại tại điểm',
      imageUrl: '/assets/ck1-figures/ck1_d08_p1_q2.png',
      options: [
        { key: 'A', content: '$x = -2$.' },
        { key: 'B', content: '$x = 4$.' },
        { key: 'C', content: '$x = 3$.' },
        { key: 'D', content: '$x = -1$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Từ bảng biến thiên, $y\'$ đổi dấu từ dương sang âm khi đi qua $x = -2$, nên hàm số đạt cực đại tại điểm $x = -2$. Chọn A.',
      pedagogicalTip: 'Phân biệt điểm cực đại ($x = -2$) và giá trị cực đại ($y = 4$).',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Giá trị nhỏ nhất của hàm số trên đoạn từ đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị như hình bên. Giá trị nhỏ nhất của hàm số trên đoạn $[-3; 1]$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d08_p1_q3.png',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$-3$.' },
        { key: 'C', content: '$-1$.' },
        { key: 'D', content: '$1$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Quan sát đồ thị trên đoạn $[-3; 1]$, tung độ thấp nhất của đồ thị là $y = -1$ (đạt tại $x = -3$ và $x = 0$). Vậy giá trị nhỏ nhất bằng $-1$. Chọn C.',
      pedagogicalTip: 'Luôn đối chiếu tung độ tại cả điểm cực tiểu bên trong đoạn lẫn hai đầu mút đoạn.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Tiệm cận đứng của đồ thị hàm phân thức bậc nhất',
      prompt: 'Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{x - 5}{2x + 4}$ là đường thẳng',
      options: [
        { key: 'A', content: '$x = 2$.' },
        { key: 'B', content: '$x = -2$.' },
        { key: 'C', content: '$y = \\dfrac{1}{2}$.' },
        { key: 'D', content: '$x = -4$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Mẫu số $2x + 4 = 0 \\Leftrightarrow x = -2$ (không là nghiệm của tử $x - 5$), nên tiệm cận đứng là đường thẳng $x = -2$. Chọn B.',
      pedagogicalTip: 'Đừng quên chia hệ số $2$ của $x$ khi giải $2x + 4 = 0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Nhận dạng đồ thị hàm phân thức bậc nhất trên bậc nhất',
      prompt: 'Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d08_p1_q5.png',
      options: [
        { key: 'A', content: '$y = \\dfrac{x + 1}{x + 2}$.' },
        { key: 'B', content: '$y = \\dfrac{x - 1}{x - 2}$.' },
        { key: 'C', content: '$y = \\dfrac{x + 1}{x - 2}$.' },
        { key: 'D', content: '$y = \\dfrac{2x + 1}{x - 2}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Từ đồ thị: tiệm cận đứng $x = 2$ (loại A), tiệm cận ngang $y = 1$ (loại D). Đồ thị cắt trục $Ox$ tại điểm $(-1; 0)$, thay $x = -1$ vào C được $y = 0$ (thỏa mãn), còn ở B cho $y = \\dfrac{2}{3} \\neq 0$. Chọn C.',
      pedagogicalTip: 'Ba bước nhanh đọc đồ thị hàm nhất biến: tiệm cận đứng $\\to$ tiệm cận ngang $\\to$ giao điểm với trục tọa độ.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Tổng hai vectơ trong hình lăng trụ',
      prompt: 'Cho hình lăng trụ $ABC.A\'B\'C\'$ (hình bên). Vectơ $\\overrightarrow{AB} + \\overrightarrow{B\'C\'}$ bằng vectơ nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d08_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{AC\'}$.' },
        { key: 'B', content: '$\\overrightarrow{A\'C}$.' },
        { key: 'C', content: '$\\overrightarrow{B\'C}$.' },
        { key: 'D', content: '$\\overrightarrow{AC}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Trong hình lăng trụ $ABC.A\'B\'C\'$, hai đáy song song và bằng nhau nên $\\overrightarrow{B\'C\'} = \\overrightarrow{BC}$. Suy ra $\\overrightarrow{AB} + \\overrightarrow{B\'C\'} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$. Chọn D.',
      pedagogicalTip: 'Đưa hai vectơ về nối tiếp nhau bằng cách thay $\\overrightarrow{B\'C\'} = \\overrightarrow{BC}$ rồi áp dụng quy tắc ba điểm.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Tọa độ của vectơ khi biết tọa độ hai đầu mút',
      prompt: 'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; -3)$ và $B(3; -1; 0)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là',
      options: [
        { key: 'A', content: '$(-2; 3; -3)$.' },
        { key: 'B', content: '$(2; -3; 3)$.' },
        { key: 'C', content: '$(4; 1; -3)$.' },
        { key: 'D', content: '$(2; 3; 3)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\overrightarrow{AB} = (3 - 1; -1 - 2; 0 - (-3)) = (2; -3; 3)$. Chọn B.',
      pedagogicalTip: 'Lấy tọa độ điểm cuối $B$ trừ tọa độ điểm đầu $A$, chú ý $0 - (-3) = +3$.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Số tiền (đơn vị: nghìn đồng) mà $50$ học sinh chi cho bữa sáng trong một tuần được thống kê như sau:\n[BẢNG_TOÁN]\nSố tiền (nghìn đồng) | $[0; 50)$ | $[50; 100)$ | $[100; 150)$ | $[150; 200)$ | $[200; 250)$\nSố học sinh | $3$ | $9$ | $18$ | $12$ | $8$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên là',
      options: [
        { key: 'A', content: '$250$.' },
        { key: 'B', content: '$200$.' },
        { key: 'C', content: '$18$.' },
        { key: 'D', content: '$50$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Nhóm đầu $[0; 50)$ và nhóm cuối $[200; 250)$ đều có tần số dương, nên khoảng biến thiên là $R = 250 - 0 = 250$. Chọn A.',
      pedagogicalTip: 'Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Nhóm chứa tứ phân vị thứ nhất của mẫu số liệu ghép nhóm',
      prompt:
        'Số tiền (đơn vị: nghìn đồng) mà $50$ học sinh chi cho bữa sáng trong một tuần được thống kê như sau:\n[BẢNG_TOÁN]\nSố tiền (nghìn đồng) | $[0; 50)$ | $[50; 100)$ | $[100; 150)$ | $[150; 200)$ | $[200; 250)$\nSố học sinh | $3$ | $9$ | $18$ | $12$ | $8$\n[/BẢNG_TOÁN]\nTứ phân vị thứ nhất của mẫu số liệu trên thuộc nhóm nào?',
      options: [
        { key: 'A', content: '$[50; 100)$.' },
        { key: 'B', content: '$[0; 50)$.' },
        { key: 'C', content: '$[100; 150)$.' },
        { key: 'D', content: '$[150; 200)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Cỡ mẫu $n = 50 \\Rightarrow \\dfrac{n}{4} = 12,5$. Tần số tích lũy đến hết nhóm $[50; 100)$ là $3 + 9 = 12 < 12,5$, đến hết nhóm $[100; 150)$ là $12 + 18 = 30 \\ge 12,5$. Do đó $Q_1 \\in [100; 150)$. Chọn C.',
      pedagogicalTip: 'Cẩn thận khi tần số tích lũy $12$ chỉ kém $12,5$ có $0,5$ đơn vị — vẫn phải lấy nhóm kế tiếp $[100; 150)$.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Công thức tính phương sai của mẫu số liệu ghép nhóm',
      prompt: 'Một mẫu số liệu ghép nhóm có cỡ mẫu $n$, số trung bình $\\bar{x} = 10$ và $\\dfrac{1}{n}\\sum\\limits_{i=1}^{k} n_i x_i^2 = 109$. Phương sai của mẫu số liệu đó bằng',
      options: [
        { key: 'A', content: '$99$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$19$.' },
        { key: 'D', content: '$9$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Áp dụng công thức phương sai $s^2 = \\dfrac{1}{n}\\sum\\limits_{i=1}^{k} n_i x_i^2 - \\bar{x}^2 = 109 - 10^2 = 9$. Chọn D.',
      pedagogicalTip: 'Đề hỏi **phương sai** ($s^2 = 9$) chứ không phải độ lệch chuẩn ($s = 3$), chú ý kẻo chọn nhầm B.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Hiệu giá trị cực đại và giá trị cực tiểu của hàm bậc ba',
      prompt: 'Gọi $y_{\\text{CĐ}}$, $y_{\\text{CT}}$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số $y = x^3 - 3x^2 - 9x + 5$. Giá trị của $y_{\\text{CĐ}} - y_{\\text{CT}}$ bằng',
      options: [
        { key: 'A', content: '$-32$.' },
        { key: 'B', content: '$32$.' },
        { key: 'C', content: '$12$.' },
        { key: 'D', content: '$16$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$. Vì $a = 1 > 0$, hàm số đạt cực đại tại $x = -1$ với $y_{\\text{CĐ}} = y(-1) = 10$ và đạt cực tiểu tại $x = 3$ với $y_{\\text{CT}} = y(3) = -22$. Suy ra $y_{\\text{CĐ}} - y_{\\text{CT}} = 10 - (-22) = 32$. Chọn B.',
      pedagogicalTip: 'Với hàm đa thức bậc ba có 2 cực trị, luôn có $y_{\\text{CĐ}} > y_{\\text{CT}}$ nên hiệu $y_{\\text{CĐ}} - y_{\\text{CT}}$ chắc chắn dương.',
      points: 0.25,
    },
    {
      id: 'ck1-d08-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Góc trong tam giác bằng tích vô hướng trong $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho ba điểm $A(1; 1; 1)$, $B(2; 1; 1)$ và $C(1; 2; 2)$. Số đo của góc $\\widehat{BAC}$ bằng',
      options: [
        { key: 'A', content: '$90^\\circ$.' },
        { key: 'B', content: '$60^\\circ$.' },
        { key: 'C', content: '$45^\\circ$.' },
        { key: 'D', content: '$30^\\circ$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\overrightarrow{AB} = (1; 0; 0)$ và $\\overrightarrow{AC} = (0; 1; 1)$. Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 1\\cdot 0 + 0\\cdot 1 + 0\\cdot 1 = 0$, suy ra $\\widehat{BAC} = 90^\\circ$. Chọn A.',
      pedagogicalTip: 'Tích vô hướng bằng $0$ khẳng định ngay hai vectơ vuông góc, góc bằng $90^\\circ$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d08-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm bậc ba có hệ số $a < 0$',
      prompt: 'Cho hàm số $y = f(x) = -x^3 + 3x^2 + 9x - 2$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Hàm số đồng biến trên khoảng $(-1; 3)$.',
          isCorrect: true,
          explanation:
            'Ta có $f\'(x) = -3x^2 + 6x + 9 = -3(x + 1)(x - 3) > 0 \\Leftrightarrow -1 < x < 3$, nên hàm số đồng biến trên $(-1; 3)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số đạt cực tiểu tại $x = -1$.',
          isCorrect: true,
          explanation:
            'Đạo hàm $f\'(x)$ đổi dấu từ âm sang dương khi qua $x = -1$ nên hàm số đạt cực tiểu tại $x = -1$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Điểm cực đại của đồ thị hàm số là $(3; 23)$.',
          isCorrect: false,
          explanation:
            'Hàm số đạt cực đại tại $x = 3$ với $f(3) = -27 + 27 + 27 - 2 = 25$, nên điểm cực đại của đồ thị là $(3; 25) \\neq (3; 23)$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Giá trị nhỏ nhất của hàm số trên đoạn $[-2; 4]$ bằng $0$.',
          isCorrect: false,
          explanation:
            'Trên $[-2; 4]$, tính các giá trị: $f(-2) = 0$, $f(-1) = -7$, $f(3) = 25$, $f(4) = 18$. Suy ra GTNN trên $[-2; 4]$ bằng $-7 \\neq 0$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Đừng quên tính giá trị tại hai điểm cực trị $x = -1$ và $x = 3$ nằm trong đoạn $[-2; 4]$.',
    },
    {
      id: 'ck1-d08-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Ứng dụng đạo hàm vào chuyển động thẳng đổi chiều của xe robot',
      prompt:
        'Một xe robot đồ chơi chuyển động trên một đường ray thẳng với phương trình $s(t) = t^3 - 9t^2 + 24t$, trong đó $s$ (mét) là tọa độ của xe trên đường ray và $t$ (giây) là thời gian, $t \\ge 0$ (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d08_p2_q2.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Vận tốc của xe tại thời điểm $t$ là $v(t) = 3t^2 - 18t + 24$ (m/s).',
          isCorrect: true,
          explanation:
            'Vận tốc tức thời là đạo hàm của tọa độ theo thời gian: $v(t) = s\'(t) = 3t^2 - 18t + 24$ (m/s) (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tại thời điểm $t = 1$, vận tốc của xe bằng $12\\text{ m/s}$.',
          isCorrect: false,
          explanation:
            'Ta có $v(1) = 3(1)^2 - 18(1) + 24 = 9\\text{ m/s} \\neq 12\\text{ m/s}$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Trong khoảng thời gian từ giây thứ $2$ đến giây thứ $4$, xe chuyển động ngược chiều dương.',
          isCorrect: true,
          explanation:
            'Ta có $v(t) = 3(t - 2)(t - 4) < 0$ với mọi $t \\in (2; 4)$, nên xe chuyển động ngược chiều dương trong khoảng thời gian này (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Quãng đường xe đi được trong $5$ giây đầu tiên là $20\\text{ m}$.',
          isCorrect: false,
          explanation:
            'Xe đổi chiều chuyển động tại $t = 2$ và $t = 4$. Ta có $s(0) = 0$, $s(2) = 20$, $s(4) = 16$, $s(5) = 20$. Tổng quãng đường đi được là $|20 - 0| + |16 - 20| + |20 - 16| = 20 + 4 + 4 = 28\\text{ m} \\neq 20\\text{ m}$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Phân biệt độ dời $s(5) - s(0) = 20\\text{ m}$ với tổng quãng đường đi được khi vật đổi chiều chuyển động ($28\\text{ m}$).',
    },
    {
      id: 'ck1-d08-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Tọa độ, khoảng cách và góc quan sát của camera an ninh trong $Oxyz$',
      prompt:
        'Trong một nhà kho, chọn hệ trục $Oxyz$ (đơn vị: mét) có mặt sàn là mặt phẳng $(Oxy)$. Một camera an ninh được lắp tại điểm $C(0; 0; 5)$ để quan sát hai điểm $P(6; 8; 0)$ và $Q(8; 0; 0)$ trên sàn (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d08_p2_q3.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$\\overrightarrow{CP} = (6; 8; -5)$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{CP} = (6 - 0; 8 - 0; 0 - 5) = (6; 8; -5)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Điểm $Q$ thuộc trục $Ox$.',
          isCorrect: true,
          explanation:
            'Điểm $Q(8; 0; 0)$ có tung độ $y = 0$ và cao độ $z = 0$ nên thuộc trục $Ox$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Khoảng cách từ camera đến điểm $P$ bằng $15\\text{ m}$.',
          isCorrect: false,
          explanation:
            'Ta có $CP = \\sqrt{6^2 + 8^2 + (-5)^2} = \\sqrt{125} = 5\\sqrt{5} \\approx 11,18\\text{ m} \\neq 15\\text{ m}$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Góc $\\widehat{PCQ}$ lớn hơn $45^\\circ$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{CQ} = (8; 0; -5)$, $CQ = \\sqrt{89}$, $\\overrightarrow{CP} \\cdot \\overrightarrow{CQ} = 48 + 0 + 25 = 73$. Suy ra $\\cos\\widehat{PCQ} = \\dfrac{73}{\\sqrt{125}\\cdot\\sqrt{89}} \\approx 0,692 < \\dfrac{\\sqrt{2}}{2} \\approx 0,707$, do đó $\\widehat{PCQ} \\approx 46,2^\\circ > 45^\\circ$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Vì hàm $\\cos$ nghịch biến trên $(0^\\circ; 180^\\circ)$, $\\cos\\alpha < \\cos 45^\\circ$ suy ra $\\alpha > 45^\\circ$.',
    },
    {
      id: 'ck1-d08-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm nhiệt độ trung bình',
      prompt:
        'Nhiệt độ trung bình (đơn vị: ${}^\\circ\\text{C}$) của $40$ ngày tại một trạm khí tượng được thống kê như sau:\n[BẢNG_TOÁN]\nNhiệt độ (${}^\\circ\\text{C}$) | $[14; 16)$ | $[16; 18)$ | $[18; 20)$ | $[20; 22)$\nSố ngày | $4$ | $16$ | $12$ | $8$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[16; 18)$.',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{n}{4} = 10$. Tần số tích lũy đến hết nhóm $[14; 16)$ là $4 < 10$, đến hết nhóm $[16; 18)$ là $20 \\ge 10$, nên $Q_1 \\in [16; 18)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Khoảng biến thiên của mẫu số liệu bằng $6\\,{}^\\circ\\text{C}$.',
          isCorrect: false,
          explanation:
            'Khoảng biến thiên là $R = 22 - 14 = 8\\,{}^\\circ\\text{C} \\neq 6\\,{}^\\circ\\text{C}$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Số trung bình của mẫu số liệu bằng $18,2\\,{}^\\circ\\text{C}$.',
          isCorrect: true,
          explanation:
            'Với giá trị đại diện $15; 17; 19; 21$, số trung bình là $\\bar{x} = \\dfrac{4\\cdot 15 + 16\\cdot 17 + 12\\cdot 19 + 8\\cdot 21}{40} = \\dfrac{728}{40} = 18,2\\,{}^\\circ\\text{C}$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Độ lệch chuẩn của mẫu số liệu lớn hơn $2$.',
          isCorrect: false,
          explanation:
            'Phương sai là $s^2 = \\dfrac{4\\cdot 15^2 + 16\\cdot 17^2 + 12\\cdot 19^2 + 8\\cdot 21^2}{40} - 18,2^2 = 334,6 - 331,24 = 3,36$, nên độ lệch chuẩn $s = \\sqrt{3,36} \\approx 1,83 < 2$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Nhận xét nhanh: $s^2 = 3,36 < 4 = 2^2 \\Rightarrow s < 2$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d08-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tìm tham số để GTNN của hàm nhất biến trên đoạn đạt giá trị cho trước',
      prompt: 'Tìm giá trị của tham số $m$ ($m \\neq 1$) để giá trị nhỏ nhất của hàm số $y = \\dfrac{x + m}{x + 1}$ trên đoạn $[1; 2]$ bằng $3$.',
      acceptableAnswers: ['7'],
      explanation:
        'Ta có $y\' = \\dfrac{1 - m}{(x + 1)^2}$. Xét hai trường hợp: nếu $m < 1$ thì hàm số đồng biến trên $[1; 2]$, nên $\\min y = y(1) = \\dfrac{1 + m}{2} = 3 \\Rightarrow m = 5$ (loại vì trái điều kiện $m < 1$); nếu $m > 1$ thì hàm số nghịch biến trên $[1; 2]$, nên $\\min y = y(2) = \\dfrac{2 + m}{3} = 3 \\Rightarrow m = 7$ (thỏa mãn $m > 1$). Vậy $m = 7$.',
      pedagogicalTip: 'Luôn chia hai trường hợp dấu của $y\'$ ($m < 1$ và $m > 1$) và đối chiếu điều kiện của $m$ ở cuối mỗi trường hợp.',
      points: 0.5,
    },
    {
      id: 'ck1-d08-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Cắt dây đồng uốn hình vuông và hình tròn có tổng diện tích nhỏ nhất',
      prompt:
        'Một nghệ nhân cắt một sợi dây đồng dài $60\\text{ cm}$ thành hai đoạn: đoạn thứ nhất uốn thành một hình vuông, đoạn thứ hai uốn thành một đường tròn để làm đồ trang trí (ảnh minh họa). Để tổng diện tích của hình vuông và hình tròn nhỏ nhất thì đoạn uốn thành hình vuông dài bao nhiêu centimét (làm tròn đến hàng phần mười)?',
      imageUrl: '/assets/ck1-figures/ck1_d08_p3_q2.png',
      acceptableAnswers: ['33.6', '33,6'],
      unit: 'cm',
      explanation:
        'Gọi chiều dài đoạn dây uốn thành hình vuông là $x$ ($0 < x < 60$), khi đó cạnh hình vuông là $\\dfrac{x}{4}$ và bán kính hình tròn là $\\dfrac{60 - x}{2\\pi}$. Tổng diện tích là $S(x) = \\dfrac{x^2}{16} + \\dfrac{(60 - x)^2}{4\\pi}$. Đạo hàm $S\'(x) = \\dfrac{x}{8} - \\dfrac{60 - x}{2\\pi} = 0 \\Leftrightarrow \\pi x = 4(60 - x) \\Leftrightarrow x = \\dfrac{240}{4 + \\pi} \\approx 33,606 \\approx 33,6\\text{ cm}$.',
      pedagogicalTip: 'Chu vi hình vuông bằng $4a = x$ và chu vi hình tròn bằng $2\\pi R = 60 - x$.',
      points: 0.5,
    },
    {
      id: 'ck1-d08-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Tối ưu diện tích tiết diện máng thoát nước hình thang cân',
      prompt:
        'Từ một tấm tôn rộng $30\\text{ cm}$, người ta gấp hai mép (mỗi mép rộng $10\\text{ cm}$) lên tạo thành một máng thoát nước có tiết diện là hình thang cân với đáy nhỏ $10\\text{ cm}$, hai cạnh bên $10\\text{ cm}$ hợp với mặt phẳng nằm ngang của đáy một góc $\\theta$ ($0 < \\theta < 90^\\circ$) (hình vẽ). Diện tích tiết diện lớn nhất của máng là bao nhiêu centimét vuông (làm tròn đến hàng đơn vị)?',
      imageUrl: '/assets/ck1-figures/ck1_d08_p3_q3.png',
      acceptableAnswers: ['130'],
      unit: 'cm²',
      explanation:
        'Hình thang cân có đáy nhỏ $10\\text{ cm}$, chiều cao $h = 10\\sin\\theta$ và đáy lớn $10 + 20\\cos\\theta$. Diện tích tiết diện là $S(\\theta) = \\dfrac{(10 + 10 + 20\\cos\\theta)\\cdot 10\\sin\\theta}{2} = 100\\sin\\theta(1 + \\cos\\theta)$. Đạo hàm $S\'(\\theta) = 100[\\cos\\theta(1 + \\cos\\theta) - \\sin^2\\theta] = 100(2\\cos^2\\theta + \\cos\\theta - 1) = 0 \\Leftrightarrow \\cos\\theta = \\dfrac{1}{2} \\Leftrightarrow \\theta = 60^\\circ$ (do $0 < \\theta < 90^\\circ$). Vậy $S_{\\max} = 100\\cdot\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{3}{2} = 75\\sqrt{3} \\approx 129,90 \\approx 130\\text{ cm}^2$.',
      pedagogicalTip: 'Đưa $S\'(\\theta)$ về phương trình bậc hai theo $\\cos\\theta$ bằng cách thay $\\sin^2\\theta = 1 - \\cos^2\\theta$.',
      points: 0.5,
    },
    {
      id: 'ck1-d08-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Trọng tâm tam giác thuộc trục tọa độ trong $Oxyz$',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(2; 3; 1)$ và $B(-1; 2; 0)$. Điểm $C(a; b; 0)$ thuộc mặt phẳng $(Oxy)$ sao cho trọng tâm của tam giác $ABC$ thuộc trục $Oz$. Tính $a \\cdot b$.',
      acceptableAnswers: ['5'],
      explanation:
        'Trọng tâm $G$ của $\\triangle ABC$ có tọa độ $\\left(\\dfrac{2 - 1 + a}{3}; \\dfrac{3 + 2 + b}{3}; \\dfrac{1 + 0 + 0}{3}\\right)$. Vì $G \\in Oz$ nên $x_G = 0$ và $y_G = 0 \\Leftrightarrow 1 + a = 0$ và $5 + b = 0 \\Leftrightarrow a = -1, b = -5$. Vậy $a \\cdot b = (-1)(-5) = 5$.',
      pedagogicalTip: 'Một điểm nằm trên trục $Oz$ khi và chỉ khi cả hoành độ và tung độ của nó đều bằng $0$.',
      points: 0.5,
    },
    {
      id: 'ck1-d08-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Bài toán phản xạ ánh sáng trên gương phẳng trong không gian $Oxyz$',
      prompt:
        'Trong một phòng thí nghiệm quang học, chọn hệ trục $Oxyz$ (đơn vị: dm) có mặt bàn là mặt phẳng $(Oxy)$. Một nguồn sáng đặt tại $A(0; 0; 6)$; một tấm gương phẳng nằm trên mặt bàn. Tia sáng từ $A$ phản xạ trên gương tại điểm $M$ rồi đi đến cảm biến đặt tại $B(8; 6; 2)$. Tính độ dài đoạn $OM$ (dm).',
      acceptableAnswers: ['7.5', '7,5'],
      unit: 'dm',
      explanation:
        'Lấy điểm $A\'(0; 0; -6)$ đối xứng với $A(0; 0; 6)$ qua mặt bàn $(Oxy)$. Theo định luật phản xạ ánh sáng, điểm tới $M$ là giao điểm của đoạn thẳng $A\'B$ với mặt phẳng $(Oxy)$. Ta có $\\overrightarrow{A\'B} = (8; 6; 8)$, nên điểm $M = A\' + t\\overrightarrow{A\'B} = (8t; 6t; -6 + 8t)$ thuộc $(Oxy)$ khi $-6 + 8t = 0 \\Leftrightarrow t = \\dfrac{3}{4}$. Suy ra $M(6; 4,5; 0)$ và $OM = \\sqrt{6^2 + 4,5^2} = \\sqrt{56,25} = 7,5\\text{ dm}$.',
      pedagogicalTip: 'Bài toán phản xạ trên mặt phẳng gương luôn giải nhanh bằng cách lấy đối xứng nguồn sáng qua mặt phẳng gương.',
      points: 0.5,
    },
    {
      id: 'ck1-d08-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Phương sai của mẫu số liệu ghép nhóm số sách đọc trong năm',
      prompt:
        'Số cuốn sách mỗi học sinh đọc trong một năm của $40$ học sinh được ghép nhóm như sau:\n[BẢNG_TOÁN]\nSố cuốn sách | $[1; 3)$ | $[3; 5)$ | $[5; 7)$ | $[7; 9)$ | $[9; 11)$\nSố học sinh | $6$ | $10$ | $14$ | $6$ | $4$\n[/BẢNG_TOÁN]\nTính phương sai của mẫu số liệu ghép nhóm trên.',
      acceptableAnswers: ['5.44', '5,44'],
      explanation:
        'Các giá trị đại diện là $2; 4; 6; 8; 10$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 2 + 10\\cdot 4 + 14\\cdot 6 + 6\\cdot 8 + 4\\cdot 10}{40} = \\dfrac{224}{40} = 5,6$. Phương sai $s^2 = \\dfrac{6\\cdot 4 + 10\\cdot 16 + 14\\cdot 36 + 6\\cdot 64 + 4\\cdot 100}{40} - 5,6^2 = \\dfrac{1472}{40} - 31,36 = 36,8 - 31,36 = 5,44$.',
      pedagogicalTip: 'Bài hỏi **phương sai** ($5,44$), không lấy căn bậc hai.',
      points: 0.5,
    },
  ],
  part4: [],
};

export const DE_CK1_09: ExamSet = {
  id: 'de-ck1-09',
  title: 'Đề ôn CK1 09',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề số 9 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 09 gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ, bảng biến thiên và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d09-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu từ đồ thị đạo hàm $y = f\'(x)$',
      prompt:
        'Cho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$. Đồ thị của hàm số $y = f\'(x)$ là parabol trong hình bên. Hàm số $y = f(x)$ nghịch biến trên khoảng nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d09_p1_q1.png',
      options: [
        { key: 'A', content: '$(2; +\\infty)$.' },
        { key: 'B', content: '$(-1; 2)$.' },
        { key: 'C', content: '$(-\\infty; -1)$.' },
        { key: 'D', content: '$(-2; -1)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Từ đồ thị $y = f\'(x)$, phần đồ thị nằm dưới trục $Ox$ ($f\'(x) < 0$) ứng với $x \\in (-1; 2)$. Do đó hàm số $y = f(x)$ nghịch biến trên khoảng $(-1; 2)$. Chọn B.',
      pedagogicalTip: 'Đọc đồ thị $f\'(x)$ cần nhìn vị trí trên/dưới trục $Ox$ (dấu của $f\'$), không nhìn chiều đi lên/đi xuống của đồ thị $f\'$.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị cực đại của hàm số liên tục qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:\nGiá trị cực đại của hàm số đã cho bằng',
      imageUrl: '/assets/ck1-figures/ck1_d09_p1_q2.png',
      options: [
        { key: 'A', content: '$-1$.' },
        { key: 'B', content: '$0$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$2$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Hàm số liên tục trên $\\mathbb{R}$ và $y\'$ đổi dấu từ dương sang âm khi đi qua $x = 0$ (dù không có đạo hàm tại $x = 0$), nên hàm số đạt cực đại tại $x = 0$ với giá trị cực đại $y_{\\text{CĐ}} = 3$. Chọn C.',
      pedagogicalTip: 'Hàm số vẫn có thể đạt cực trị tại điểm không có đạo hàm miễn là liên tục và $y\'$ đổi dấu qua điểm đó.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Giá trị nhỏ nhất của hàm số trên đoạn từ đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị như hình bên. Giá trị nhỏ nhất của hàm số trên đoạn $[0; 3]$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d09_p1_q3.png',
      options: [
        { key: 'A', content: '$1$.' },
        { key: 'B', content: '$0$.' },
        { key: 'C', content: '$5$.' },
        { key: 'D', content: '$3$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Quan sát phần đồ thị trên đoạn $[0; 3]$, giá trị nhỏ nhất của $f(x)$ là $1$ (đạt tại hai điểm $x = 0$ và $x = 3$). Chọn A.',
      pedagogicalTip: 'Đọc đúng đoạn $[0; 3]$ trên trục hoành $Ox$ và chọn tung độ nhỏ nhất trong vùng đó.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Tổng số tiệm cận đứng và tiệm cận ngang khi phân thức rút gọn được',
      prompt: 'Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\dfrac{x + 2}{x^2 - 4}$ là',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$0$.' },
        { key: 'D', content: '$2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Với $x \\neq \\pm 2$, rút gọn được $y = \\dfrac{x + 2}{(x - 2)(x + 2)} = \\dfrac{1}{x - 2}$. Do $\\lim\\limits_{x \\to -2} y = -\\dfrac{1}{4}$ hữu hạn nên $x = -2$ không là tiệm cận đứng. Đồ thị chỉ có $1$ tiệm cận đứng $x = 2$ và $1$ tiệm cận ngang $y = 0$. Tổng cộng có $2$ đường tiệm cận. Chọn D.',
      pedagogicalTip: 'Luôn phân tích đa thức thành nhân tử và rút gọn trước khi đếm số tiệm cận đứng.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Nhận dạng hàm bậc ba luôn đồng biến qua bảng biến thiên',
      prompt: 'Bảng biến thiên dưới đây là của hàm số nào?',
      imageUrl: '/assets/ck1-figures/ck1_d09_p1_q5.png',
      options: [
        { key: 'A', content: '$y = x^3 - 3x^2 + 3x + 1$.' },
        { key: 'B', content: '$y = -x^3 + 3x^2 - 3x + 1$.' },
        { key: 'C', content: '$y = x^3 - 3x^2 + 1$.' },
        { key: 'D', content: '$y = x^3 + 3x^2 + 3x + 1$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Từ bảng biến thiên: $y\' \\ge 0$ trên $\\mathbb{R}$, $y\' = 0$ tại nghiệm kép $x = 1$ và $y(1) = 2$. Kiểm tra A: $y = (x - 1)^3 + 2$ có $y\' = 3(x - 1)^2 \\ge 0$, $y\'(1) = 0$ và $y(1) = 2$. Chọn A.',
      pedagogicalTip: 'Thử nhanh điều kiện $y\'(1) = 0$ và $y(1) = 2$ giúp chọn chính xác trong vài giây.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Hệ thức trung điểm đoạn nối trung điểm hai cạnh đối tứ diện',
      prompt: 'Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $CD$ (hình bên). Khẳng định nào sau đây đúng?',
      imageUrl: '/assets/ck1-figures/ck1_d09_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{MN} = \\dfrac{1}{2}\\left(\\overrightarrow{AB} + \\overrightarrow{CD}\\right)$.' },
        { key: 'B', content: '$\\overrightarrow{MN} = \\overrightarrow{AD} + \\overrightarrow{BC}$.' },
        { key: 'C', content: '$\\overrightarrow{MN} = \\dfrac{1}{2}\\left(\\overrightarrow{AD} + \\overrightarrow{BC}\\right)$.' },
        { key: 'D', content: '$\\overrightarrow{MN} = \\overrightarrow{AC} + \\overrightarrow{BD}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Vì $N$ là trung điểm $CD$ nên $2\\overrightarrow{MN} = \\overrightarrow{MD} + \\overrightarrow{MC} = (\\overrightarrow{MA} + \\overrightarrow{AD}) + (\\overrightarrow{MB} + \\overrightarrow{BC}) = \\overrightarrow{AD} + \\overrightarrow{BC}$ (do $M$ là trung điểm $AB$ nên $\\overrightarrow{MA} + \\overrightarrow{MB} = \\vec{0}$). Suy ra $\\overrightarrow{MN} = \\dfrac{1}{2}\\left(\\overrightarrow{AD} + \\overrightarrow{BC}\\right)$. Chọn C.',
      pedagogicalTip: 'Ghi nhớ đẳng thức quen thuộc cho đoạn nối trung điểm $M, N$ của $AB, CD$: $\\overrightarrow{MN} = \\dfrac{1}{2}(\\overrightarrow{AD} + \\overrightarrow{BC}) = \\dfrac{1}{2}(\\overrightarrow{AC} + \\overrightarrow{BD})$.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Hình chiếu vuông góc của điểm lên mặt phẳng $(Oyz)$',
      prompt: 'Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(4; -3; 2)$ trên mặt phẳng $(Oyz)$ là điểm',
      options: [
        { key: 'A', content: '$(4; 0; 0)$.' },
        { key: 'B', content: '$(4; -3; 0)$.' },
        { key: 'C', content: '$(4; 0; 2)$.' },
        { key: 'D', content: '$(0; -3; 2)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ lên mặt phẳng $(Oyz)$ có tọa độ $(0; y_0; z_0)$, tức là $(0; -3; 2)$. Chọn D.',
      pedagogicalTip: 'Chiếu lên $(Oyz)$ thì khuyết $x$, cho $x = 0$ và giữ nguyên $y, z$.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Giá trị đại diện của nhóm trong mẫu số liệu ghép nhóm',
      prompt:
        'Lượng nước sinh hoạt tiêu thụ trong một ngày (đơn vị: lít) của $50$ hộ gia đình được thống kê như sau:\n[BẢNG_TOÁN]\nLượng nước (lít) | $[300; 350)$ | $[350; 400)$ | $[400; 450)$ | $[450; 500)$ | $[500; 550)$\nSố hộ | $5$ | $10$ | $15$ | $12$ | $8$\n[/BẢNG_TOÁN]\nGiá trị đại diện của nhóm $[450; 500)$ là',
      options: [
        { key: 'A', content: '$450$.' },
        { key: 'B', content: '$475$.' },
        { key: 'C', content: '$500$.' },
        { key: 'D', content: '$25$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Giá trị đại diện của nhóm $[450; 500)$ là $\\dfrac{450 + 500}{2} = 475$. Chọn B.',
      pedagogicalTip: 'Giá trị đại diện luôn nằm chính giữa hai đầu mút của nhóm.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Nhóm chứa tứ phân vị thứ ba của mẫu số liệu ghép nhóm',
      prompt:
        'Lượng nước sinh hoạt tiêu thụ trong một ngày (đơn vị: lít) của $50$ hộ gia đình được thống kê như sau:\n[BẢNG_TOÁN]\nLượng nước (lít) | $[300; 350)$ | $[350; 400)$ | $[400; 450)$ | $[450; 500)$ | $[500; 550)$\nSố hộ | $5$ | $10$ | $15$ | $12$ | $8$\n[/BẢNG_TOÁN]\nTứ phân vị thứ ba của mẫu số liệu trên thuộc nhóm',
      options: [
        { key: 'A', content: '$[450; 500)$.' },
        { key: 'B', content: '$[400; 450)$.' },
        { key: 'C', content: '$[500; 550)$.' },
        { key: 'D', content: '$[350; 400)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Cỡ mẫu $n = 50 \\Rightarrow \\dfrac{3n}{4} = 37,5$. Tần số tích lũy đến hết nhóm $[400; 450)$ là $5 + 10 + 15 = 30 < 37,5$, đến hết nhóm $[450; 500)$ là $30 + 12 = 42 \\ge 37,5$. Vậy $Q_3 \\in [450; 500)$. Chọn A.',
      pedagogicalTip: 'Tích lũy lần lượt: $5, 15, 30, 42, 50$ rồi đối chiếu vị trí của $37,5$.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'So sánh mức độ phân tán qua độ lệch chuẩn và phương sai',
      prompt: 'Hai mẫu số liệu ghép nhóm $A$ và $B$ có cùng đơn vị đo. Mẫu $A$ có độ lệch chuẩn bằng $2,1$; mẫu $B$ có phương sai bằng $4$. Khẳng định nào sau đây đúng?',
      options: [
        { key: 'A', content: 'Mẫu $B$ phân tán hơn mẫu $A$.' },
        { key: 'B', content: 'Hai mẫu có mức độ phân tán như nhau.' },
        { key: 'C', content: 'Mẫu $A$ phân tán hơn mẫu $B$.' },
        { key: 'D', content: 'Không so sánh được mức độ phân tán của hai mẫu.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Mẫu $B$ có phương sai $s_B^2 = 4 \\Rightarrow$ độ lệch chuẩn $s_B = 2$. Vì $s_A = 2,1 > 2 = s_B$ nên mẫu $A$ phân tán hơn mẫu $B$. Chọn C.',
      pedagogicalTip: 'Phải quy về cùng đại lượng (đều là độ lệch chuẩn hoặc đều là phương sai) trước khi so sánh.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Hiệu giá trị cực tiểu và giá trị cực đại của hàm phân thức',
      prompt: 'Gọi $y_{\\text{CĐ}}$, $y_{\\text{CT}}$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số $y = \\dfrac{x^2 + 2x + 1}{x}$. Giá trị của $y_{\\text{CT}} - y_{\\text{CĐ}}$ bằng',
      options: [
        { key: 'A', content: '$-4$.' },
        { key: 'B', content: '$2$.' },
        { key: 'C', content: '$0$.' },
        { key: 'D', content: '$4$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Ta có $y = x + 2 + \\dfrac{1}{x}$ ($x \\neq 0$), suy ra $y\' = 1 - \\dfrac{1}{x^2} = 0 \\Leftrightarrow x = -1$ hoặc $x = 1$. Hàm số đạt cực đại tại $x = -1$ với $y_{\\text{CĐ}} = 0$ và đạt cực tiểu tại $x = 1$ với $y_{\\text{CT}} = 4$. Vậy $y_{\\text{CT}} - y_{\\text{CĐ}} = 4 - 0 = 4$. Chọn D.',
      pedagogicalTip: 'Đọc kỹ thứ tự phép trừ đề yêu cầu là $y_{\\text{CT}} - y_{\\text{CĐ}}$ chứ không phải $y_{\\text{CĐ}} - y_{\\text{CT}}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d09-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Tìm tham số từ độ dài vectơ trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho vectơ $\\vec{u} = (2; m; 1)$. Giá trị của $m$ để $|\\vec{u}| = 3$ là',
      options: [
        { key: 'A', content: '$m = 2$.' },
        { key: 'B', content: '$m = \\pm 2$.' },
        { key: 'C', content: '$m = 4$.' },
        { key: 'D', content: '$m = \\pm 4$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $|\\vec{u}| = 3 \\Leftrightarrow \\sqrt{2^2 + m^2 + 1^2} = 3 \\Leftrightarrow 5 + m^2 = 9 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$. Chọn B.',
      pedagogicalTip: 'Đừng bỏ sót nghiệm âm khi giải $m^2 = 4$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d09-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Đọc tính chất hàm bậc ba từ đồ thị',
      prompt: 'Cho hàm số bậc ba $y = f(x)$ có đồ thị là đường cong trong hình bên.',
      imageUrl: '/assets/ck1-figures/ck1_d09_p2_q1.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Hàm số đồng biến trên khoảng $(-2; 0)$.',
          isCorrect: true,
          explanation:
            'Quan sát đồ thị, đường cong đi lên từ $x = -2$ đến $x = 0$, nên hàm số đồng biến trên $(-2; 0)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số đạt cực đại tại $x = 4$.',
          isCorrect: false,
          explanation:
            'Hàm số đạt cực đại tại $x = 0$ (còn $4$ là giá trị cực đại $y_{\\text{CĐ}}$). Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Phương trình $f(x) = 2$ có ba nghiệm phân biệt.',
          isCorrect: true,
          explanation:
            'Đường thẳng nằm ngang $y = 2$ nằm giữa $y_{\\text{CT}} = 0$ và $y_{\\text{CĐ}} = 4$ nên cắt đồ thị tại $3$ điểm phân biệt (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Biết $f(x) = -x^3 - 3x^2 + 4$. Giá trị lớn nhất của hàm số trên đoạn $[-3; 1]$ bằng $4$.',
          isCorrect: true,
          explanation:
            'Tính các giá trị trên $[-3; 1]$: $f(-3) = 4$, $f(-2) = 0$, $f(0) = 4$, $f(1) = 0$. Vậy giá trị lớn nhất của hàm số trên $[-3; 1]$ bằng $4$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Đọc thật kỹ câu chữ ở ý b): "đạt cực đại tại $x = \\dots$" là hoành độ điểm cực đại ($x = 0$).',
    },
    {
      id: 'ck1-d09-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Tối ưu lợi nhuận cho thuê phòng khu nghỉ dưỡng',
      prompt:
        'Một khu nghỉ dưỡng có $50$ phòng. Nếu giá thuê là $400$ nghìn đồng/phòng/ngày thì tất cả các phòng đều có khách. Cứ tăng giá thêm $20$ nghìn đồng thì có thêm $1$ phòng trống. Chi phí phục vụ mỗi phòng có khách là $40$ nghìn đồng/ngày. Gọi $x$ là số lần tăng giá ($0 \\le x \\le 50$) và $P(x)$ (nghìn đồng) là lợi nhuận mỗi ngày (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d09_p2_q2.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Khi giá thuê là $440$ nghìn đồng/phòng/ngày thì có $48$ phòng có khách.',
          isCorrect: true,
          explanation:
            'Giá $440$ nghìn đồng ứng với $x = \\dfrac{440 - 400}{20} = 2$ lần tăng giá, nên số phòng có khách là $50 - 2 = 48$ phòng (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: '$P(x) = (50 - x)(400 + 20x)$.',
          isCorrect: false,
          explanation:
            'Biểu thức $(50 - x)(400 + 20x)$ mới là doanh thu; phải trừ đi chi phí phục vụ $40$ nghìn đồng/phòng nên lợi nhuận là $P(x) = (50 - x)(400 + 20x - 40) = (50 - x)(360 + 20x)$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số $P(x)$ đồng biến trên khoảng $(0; 16)$.',
          isCorrect: true,
          explanation:
            'Ta có $P(x) = -20x^2 + 640x + 18000 \\Rightarrow P\'(x) = -40x + 640 > 0 \\Leftrightarrow x < 16$. Do đó $P(x)$ đồng biến trên $(0; 16)$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Lợi nhuận mỗi ngày lớn nhất khi giá thuê phòng là $720$ nghìn đồng/phòng/ngày.',
          isCorrect: true,
          explanation:
            'Lợi nhuận lớn nhất đạt được tại $x = 16$, tương ứng giá thuê là $400 + 20 \\cdot 16 = 720$ nghìn đồng/phòng/ngày (**đúng**).',
        },
      ],
      pedagogicalTip: 'Đừng quên trừ chi phí phục vụ mỗi phòng có khách ($40$ nghìn đồng) khi lập hàm lợi nhuận $P(x)$.',
    },
    {
      id: 'ck1-d09-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Gắn hệ trục tọa độ $Oxyz$ cho hình chóp $S.ABCD$',
      prompt:
        'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2$, cạnh bên $SA$ vuông góc với đáy và $SA = 2$. Chọn hệ trục $Oxyz$ có gốc $O$ trùng $A$, các điểm $B, D, S$ lần lượt thuộc các tia $Ox, Oy, Oz$ (hình vẽ).',
      imageUrl: '/assets/ck1-figures/ck1_d09_p2_q3.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Điểm $C$ có tọa độ $(2; 2; 0)$.',
          isCorrect: true,
          explanation:
            'Ta có $A(0; 0; 0)$, $B(2; 0; 0)$, $D(0; 2; 0)$, nên đỉnh thứ tư của hình vuông đáy là $C(2; 2; 0)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: '$\\overrightarrow{SC} = (2; 2; -2)$.',
          isCorrect: true,
          explanation:
            'Với $S(0; 0; 2)$ và $C(2; 2; 0)$, ta có $\\overrightarrow{SC} = (2; 2; -2)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: '$\\overrightarrow{SB} \\cdot \\overrightarrow{SD} = 0$.',
          isCorrect: false,
          explanation:
            'Ta có $\\overrightarrow{SB} = (2; 0; -2)$ và $\\overrightarrow{SD} = (0; 2; -2)$, nên $\\overrightarrow{SB} \\cdot \\overrightarrow{SD} = 0 + 0 + 4 = 4 \\neq 0$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Góc giữa hai vectơ $\\overrightarrow{SC}$ và $\\overrightarrow{AC}$ xấp xỉ $35,3^\\circ$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{SC} = (2; 2; -2)$, $\\overrightarrow{AC} = (2; 2; 0)$. Suy ra $\\cos(\\overrightarrow{SC}, \\overrightarrow{AC}) = \\dfrac{4 + 4 + 0}{2\\sqrt{3}\\cdot 2\\sqrt{2}} = \\sqrt{\\dfrac{2}{3}} \\Rightarrow (\\overrightarrow{SC}, \\overrightarrow{AC}) \\approx 35,3^\\circ$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Đọc nhanh ở ý c): tam giác $SBD$ là tam giác đều cạnh $2\\sqrt{2}$ nên $\\widehat{BSD} = 60^\\circ$, tích vô hướng không thể bằng $0$.',
    },
    {
      id: 'ck1-d09-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm quãng đường chạy bộ',
      prompt:
        'Quãng đường chạy bộ trong một tuần (đơn vị: km) của $40$ thành viên một câu lạc bộ được ghi lại như sau:\n[BẢNG_TOÁN]\nQuãng đường (km) | $[0; 4)$ | $[4; 8)$ | $[8; 12)$ | $[12; 16)$ | $[16; 20)$\nSố thành viên | $6$ | $8$ | $14$ | $8$ | $4$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu bằng $20\\text{ km}$.',
          isCorrect: true,
          explanation:
            'Khoảng biến thiên là $R = 20 - 0 = 20\\text{ km}$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu thuộc nhóm $[8; 12)$.',
          isCorrect: false,
          explanation:
            'Ta có $\\dfrac{3n}{4} = 30$. Tần số tích lũy đến hết nhóm $[8; 12)$ là $6 + 8 + 14 = 28 < 30$, đến hết nhóm $[12; 16)$ là $36 \\ge 30$, nên $Q_3 \\in [12; 16)$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Khoảng tứ phân vị của mẫu số liệu bằng $7$.',
          isCorrect: true,
          explanation:
            'Ta có $Q_1 = 4 + \\dfrac{10 - 6}{8}\\cdot 4 = 6$ và $Q_3 = 12 + \\dfrac{30 - 28}{8}\\cdot 4 = 13$. Do đó $\\Delta_Q = Q_3 - Q_1 = 13 - 6 = 7$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Độ lệch chuẩn của mẫu số liệu xấp xỉ $4,2$.',
          isCorrect: false,
          explanation:
            'Với giá trị đại diện $2; 6; 10; 14; 18$, ta có $\\bar{x} = 9,6$, $s^2 = 22,24 \\Rightarrow s = \\sqrt{22,24} \\approx 4,72 \\neq 4,2$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Tần số tích lũy đến từng nhóm là $6; 14; 28; 36; 40$ — đối chiếu cẩn thận để không nhầm nhóm chứa $Q_3$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d09-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tìm đường tiệm cận xiên của đồ thị hàm phân thức',
      prompt: 'Đồ thị hàm số $y = \\dfrac{2x^2 + 3x - 1}{x - 1}$ có tiệm cận xiên là đường thẳng $y = ax + b$. Tính $a + b$.',
      acceptableAnswers: ['7'],
      explanation:
        'Thực hiện phép chia đa thức: $2x^2 + 3x - 1 = (x - 1)(2x + 5) + 4$, suy ra $y = 2x + 5 + \\dfrac{4}{x - 1}$. Vậy đường tiệm cận xiên là $y = 2x + 5$, tức $a = 2, b = 5 \\Rightarrow a + b = 7$.',
      pedagogicalTip: 'Chia đa thức tử cho mẫu (hoặc dùng lược đồ Hoocne) để tách nhanh phần thương $ax + b$.',
      points: 0.5,
    },
    {
      id: 'ck1-d09-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu chi phí vật liệu làm hộp đựng trà hình hộp chữ nhật',
      prompt:
        'Một xưởng làm hộp đựng trà dạng hình hộp chữ nhật có nắp, đáy là hình vuông, thể tích $1000\\text{ cm}^3$. Giá vật liệu làm đáy và nắp gấp đôi giá vật liệu làm các mặt bên (tính trên cùng một đơn vị diện tích) (ảnh minh họa). Để chi phí vật liệu thấp nhất thì cạnh đáy của hộp bằng bao nhiêu xentimét (làm tròn đến hàng phần mười)?',
      imageUrl: '/assets/ck1-figures/ck1_d09_p3_q2.png',
      acceptableAnswers: ['7.9', '7,9'],
      unit: 'cm',
      explanation:
        'Gọi cạnh đáy hình vuông là $x$ (cm, $x > 0$), khi đó chiều cao của hộp là $h = \\dfrac{1000}{x^2}$. Diện tích đáy và nắp là $2x^2$, diện tích $4$ mặt bên là $4xh = \\dfrac{4000}{x}$. Vì đơn giá đáy và nắp gấp đôi mặt bên nên chi phí tỉ lệ thuận với $T(x) = 2 \\cdot 2x^2 + \\dfrac{4000}{x} = 4x^2 + \\dfrac{4000}{x}$. Đạo hàm $T\'(x) = 8x - \\dfrac{4000}{x^2} = 0 \\Leftrightarrow x^3 = 500 \\Leftrightarrow x = \\sqrt[3]{500} \\approx 7,937 \\approx 7,9\\text{ cm}$.',
      pedagogicalTip: 'Chú ý hộp **có nắp** nên diện tích phần đáy và nắp là $2x^2$, nhân thêm hệ số giá gấp đôi thành $4x^2$.',
      points: 0.5,
    },
    {
      id: 'ck1-d09-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Bài toán cực trị góc nhìn biển quảng cáo',
      prompt:
        'Một tấm biển quảng cáo cao $4\\text{ m}$ được gắn trên tường, mép dưới của biển cao hơn tầm mắt người quan sát $6\\text{ m}$. Người quan sát đứng cách chân tường một khoảng $x$ (m) (hình vẽ). Để góc nhìn $\\theta$ (góc tạo bởi hai tia từ mắt người đến mép trên và mép dưới của biển) lớn nhất thì $x$ bằng bao nhiêu mét (làm tròn đến hàng phần trăm)?',
      imageUrl: '/assets/ck1-figures/ck1_d09_p3_q3.png',
      acceptableAnswers: ['7.75', '7,75'],
      unit: 'm',
      explanation:
        'Gọi $\\alpha, \\beta$ lần lượt là góc nâng từ mắt tới mép dưới và mép trên của biển, khi đó $\\tan\\alpha = \\dfrac{6}{x}$, $\\tan\\beta = \\dfrac{10}{x}$ và $\\theta = \\beta - \\alpha$. Ta có $\\tan\\theta = \\dfrac{\\tan\\beta - \\tan\\alpha}{1 + \\tan\\beta\\tan\\alpha} = \\dfrac{\\frac{4}{x}}{1 + \\frac{60}{x^2}} = \\dfrac{4x}{x^2 + 60}$. Vì $\\theta \\in (0; 90^\\circ)$ nên $\\theta$ lớn nhất khi và chỉ khi $\\tan\\theta$ lớn nhất. Theo Cô-si: $x^2 + 60 \\ge 2\\sqrt{60}x$, dấu bằng xảy ra khi $x = \\sqrt{60} \\approx 7,746 \\approx 7,75\\text{ m}$.',
      pedagogicalTip: 'Công thức nhớ nhanh: khoảng cách tối ưu bằng trung bình nhân của độ cao mép dưới và mép trên ($x = \\sqrt{6 \\cdot 10} = \\sqrt{60}$).',
      points: 0.5,
    },
    {
      id: 'ck1-d09-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tọa độ chân đường phân giác trong tam giác trong không gian $Oxyz$',
      prompt:
        'Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(0; 0; 0)$, $B(2; 1; 2)$, $C(4; -4; 2)$. Đường phân giác trong của góc $A$ cắt cạnh $BC$ tại $D(a; b; c)$. Tính $a + b + c$.',
      acceptableAnswers: ['4'],
      explanation:
        'Ta có $AB = \\sqrt{2^2 + 1^2 + 2^2} = 3$ và $AC = \\sqrt{4^2 + (-4)^2 + 2^2} = 6$. Theo tính chất đường phân giác trong: $\\dfrac{DB}{DC} = \\dfrac{AB}{AC} = \\dfrac{1}{2}$, nên $\\overrightarrow{BD} = \\dfrac{1}{3}\\overrightarrow{BC}$. Với $\\overrightarrow{BC} = (2; -5; 0)$, suy ra $D = B + \\dfrac{1}{3}\\overrightarrow{BC} = \\left(\\dfrac{8}{3}; -\\dfrac{2}{3}; 2\\right)$. Vậy $a + b + c = \\dfrac{8}{3} - \\dfrac{2}{3} + 2 = 4$.',
      pedagogicalTip: 'Vì $D$ nằm giữa $B$ và $C$ với $\\dfrac{DB}{DC} = \\dfrac{1}{2}$ nên $DB = \\dfrac{1}{3}BC$ hay $\\overrightarrow{BD} = \\dfrac{1}{3}\\overrightarrow{BC}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d09-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Giá trị lớn nhất của $|MA - MB|$ với điểm $M$ thuộc $(Oxy)$',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 1)$ và $B(3; 4; 3)$. Điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Tìm giá trị lớn nhất của $|MA - MB|$ (làm tròn đến hàng phần trăm).',
      acceptableAnswers: ['3.46', '3,46'],
      explanation:
        'Hai điểm $A(1; 2; 1)$ và $B(3; 4; 3)$ có cao độ cùng dương ($z_A = 1 > 0, z_B = 3 > 0$) nên nằm cùng phía đối với mặt phẳng $(Oxy)$ và đường thẳng $AB$ không song song $(Oxy)$. Theo bất đẳng thức tam giác, $|MA - MB| \\le AB = \\sqrt{(3 - 1)^2 + (4 - 2)^2 + (3 - 1)^2} = \\sqrt{12} \\approx 3,464 \\approx 3,46$. Dấu bằng xảy ra khi $M$ là giao điểm của đường thẳng $AB$ với $(Oxy)$, tức $M(0; 1; 0)$.',
      pedagogicalTip: 'Luôn kiểm tra $A, B$ nằm cùng phía hay khác phía với $(Oxy)$: cùng phía thì $\\max|MA - MB| = AB$ (khi $AB$ cắt $(Oxy)$).',
      points: 0.5,
    },
    {
      id: 'ck1-d09-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm chiều cao cây giống',
      prompt:
        'Chiều cao (đơn vị: cm) của $40$ cây giống trong một vườn ươm được cho trong bảng sau:\n[BẢNG_TOÁN]\nChiều cao (cm) | $[150; 160)$ | $[160; 170)$ | $[170; 180)$ | $[180; 190)$\nSố cây | $8$ | $12$ | $14$ | $6$\n[/BẢNG_TOÁN]\nTìm tứ phân vị thứ ba của mẫu số liệu (làm tròn đến hàng đơn vị).',
      acceptableAnswers: ['177'],
      unit: 'cm',
      explanation:
        'Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{3n}{4} = 30$. Tần số tích lũy đến hết nhóm $[160; 170)$ là $8 + 12 = 20 < 30$, đến hết nhóm $[170; 180)$ là $34 \\ge 30$, nên $Q_3 \\in [170; 180)$. Ta có $Q_3 = 170 + \\dfrac{30 - 20}{14} \\cdot 10 = 170 + \\dfrac{50}{7} \\approx 177,14 \\approx 177\\text{ cm}$.',
      pedagogicalTip: 'Đọc kỹ yêu cầu làm tròn đến **hàng đơn vị** ($177$).',
      points: 0.5,
    },
  ],
  part4: [],
};
