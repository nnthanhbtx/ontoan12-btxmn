import { ExamSet } from '../../types/exam';

export const DE_CK1_05: ExamSet = {
  id: 'de-ck1-05',
  title: 'Đề ôn CK1 05',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề Minh Họa Số 5 (Chương trình GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 05 gồm 4 phần chuẩn cấu trúc kiểm tra cuối kì 1 Toán 12 kèm đầy đủ hình vẽ minh họa chính xác từ đề gốc: Phần I (12 câu trắc nghiệm - 3,0đ), Phần II (3 câu Đúng/Sai - 3,0đ), Phần III (4 câu trả lời ngắn - 2,0đ), Phần IV (3 câu tự luận ghép bước - 2,0đ).',
  part1: [
    {
      id: 'ck1-d5-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ có bảng biến thiên như sau. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d5_p1_q1.png',
      options: [
        { key: 'A', content: '$(-2; 4)$.' },
        { key: 'B', content: '$(1; +\\infty)$.' },
        { key: 'C', content: '$(-2; 1)$.' },
        { key: 'D', content: '$(-\\infty; -2)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Dựa vào bảng biến thiên, $y\' < 0$ trên khoảng $(-2; 1)$. Vậy hàm số nghịch biến trên khoảng $(-2; 1)$.',
      pedagogicalTip:
        'Tránh nhầm lẫn giữa giá trị của $y$ (từ $4$ xuống $-2$) với khoảng của biến $x$ là $(-2; 1)$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị lớn nhất của hàm số trên đoạn qua đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị như hình vẽ bên dưới. Giá trị lớn nhất của hàm số trên đoạn $[-2; 1]$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d5_p1_q2.png',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$-1$.' },
        { key: 'C', content: '$-2$.' },
        { key: 'D', content: '$1$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Quan sát đồ thị trên đoạn $[-2; 1]$, điểm cao nhất của đồ thị có tọa độ $(-1; 3)$. Vậy giá trị lớn nhất của hàm số trên $[-2; 1]$ bằng $3$.',
      pedagogicalTip:
        'Giá trị lớn nhất là tung độ $y$ của điểm cao nhất trên phần đồ thị ứng với $x \\in [-2; 1]$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Định nghĩa đường tiệm cận ngang của đồ thị hàm số',
      prompt:
        'Cho hàm số $y = f(x)$ thoả mãn $\\lim\\limits_{x \\to -\\infty} f(x) = 3$ và $\\lim\\limits_{x \\to +\\infty} f(x) = 3$. Khẳng định nào sau đây đúng?',
      options: [
        { key: 'A', content: 'Đồ thị hàm số có tiệm cận ngang là đường thẳng $x = 3$.' },
        { key: 'B', content: 'Đồ thị hàm số có tiệm cận ngang là đường thẳng $y = 3$.' },
        { key: 'C', content: 'Đồ thị hàm số có tiệm cận đứng là đường thẳng $x = 3$.' },
        { key: 'D', content: 'Đồ thị hàm số có tiệm cận ngang là đường thẳng $y = -3$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Theo định nghĩa, nếu $\\lim\\limits_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim\\limits_{x \\to -\\infty} f(x) = y_0$ thì đường thẳng $y = y_0$ là tiệm cận ngang. Vậy tiệm cận ngang là $y = 3$.',
      pedagogicalTip: 'Tiệm cận ngang luôn có phương trình $y = y_0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Nhận dạng đồ thị hàm số bậc ba',
      prompt: 'Đường cong trong hình vẽ bên dưới là đồ thị của hàm số nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d5_p1_q4.png',
      options: [
        { key: 'A', content: '$y = x^3 - 3x - 1$.' },
        { key: 'B', content: '$y = -x^3 + 3x^2 - 1$.' },
        { key: 'C', content: '$y = -x^3 - 3x - 1$.' },
        { key: 'D', content: '$y = -x^3 + 3x - 1$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Nhánh phải đồ thị đi xuống nên hệ số $a < 0$ (loại A). Đồ thị có hai điểm cực trị là $(-1; -3)$ và $(1; 1)$, cắt trục tung tại $(0; -1)$. Kiểm tra đáp án D: $y = -x^3 + 3x - 1$ có $y\' = -3x^2 + 3 = 0 \\Leftrightarrow x = \\pm 1$, $y(-1) = -3$, $y(1) = 1$, hoàn toàn khớp đồ thị.',
      pedagogicalTip:
        'Dùng 3 bước nhận dạng đồ thị bậc ba: chiều nhánh phải ($a$), giao điểm trục $Oy$ ($d$), và tọa độ hai điểm cực trị.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Quy tắc hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (hình vẽ bên dưới). Vectơ $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'}$ bằng vectơ nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d5_p1_q5.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{BD}$.' },
        { key: 'B', content: '$\\overrightarrow{B\'D}$.' },
        { key: 'C', content: '$\\overrightarrow{BD\'}$.' },
        { key: 'D', content: '$\\overrightarrow{AC\'}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Theo quy tắc hình hộp tại đỉnh $B$: $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'} = \\overrightarrow{BD\'}$.',
      pedagogicalTip: 'Ba cạnh chung gốc $B$ tổng hợp thành đường chéo $\\overrightarrow{BD\'}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Quy tắc trọng tâm tam giác trong tứ diện',
      prompt: 'Cho tứ diện $ABCD$ có $G$ là trọng tâm của tam giác $BCD$ (hình vẽ bên dưới). Khẳng định nào sau đây đúng?',
      imageUrl: '/assets/ck1-figures/ck1_d5_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG}$.' },
        { key: 'B', content: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = \\overrightarrow{AG}$.' },
        { key: 'C', content: '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$.' },
        { key: 'D', content: '$\\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = 3\\overrightarrow{GA}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Vì $G$ là trọng tâm tam giác $BCD$ nên $\\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$, suy ra với điểm $A$ bất kì ta có $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG}$.',
      pedagogicalTip:
        'Phân biệt trọng tâm tam giác $BCD$ ($\\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$) với trọng tâm tứ diện $ABCD$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Tọa độ vectơ trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho vectơ $\\vec{v} = -4\\vec{j} + 5\\vec{k}$. Toạ độ của vectơ $\\vec{v}$ là',
      options: [
        { key: 'A', content: '$(-4; 5; 0)$.' },
        { key: 'B', content: '$(0; -4; 5)$.' },
        { key: 'C', content: '$(-4; 0; 5)$.' },
        { key: 'D', content: '$(0; 4; -5)$.' },
      ],
      correctAnswer: 'B',
      explanation: 'Vì $\\vec{v} = 0\\vec{i} - 4\\vec{j} + 5\\vec{k}$ nên tọa độ của $\\vec{v}$ là $(0; -4; 5)$.',
      pedagogicalTip: 'Khuyết $\\vec{i}$ nên hoành độ bằng $0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ đỉnh hình bình hành trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho ba điểm $A(2; -1; 3)$, $B(4; 1; -1)$ và $C(1; 5; 2)$. Toạ độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành là',
      options: [
        { key: 'A', content: '$D(3; 7; -2)$.' },
        { key: 'B', content: '$D(5; -5; 0)$.' },
        { key: 'C', content: '$D(-1; 3; 6)$.' },
        { key: 'D', content: '$D(1; -3; -6)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Vì $ABCD$ là hình bình hành nên $D = A + C - B = (2 + 1 - 4; -1 + 5 - 1; 3 + 2 - (-1)) = (-1; 3; 6)$.',
      pedagogicalTip: 'Công thức nhanh hình bình hành $ABCD$: $D = A + C - B$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Tọa độ trung điểm đoạn thẳng trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho hai điểm $A(2; -5; 1)$ và $B(-4; 1; 5)$. Trung điểm của đoạn thẳng $AB$ có toạ độ là',
      options: [
        { key: 'A', content: '$(-2; -4; 6)$.' },
        { key: 'B', content: '$(-3; 3; 2)$.' },
        { key: 'C', content: '$(3; -3; -2)$.' },
        { key: 'D', content: '$(-1; -2; 3)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Trung điểm $I$ của $AB$ có tọa độ $I\\left(\\dfrac{2 - 4}{2}; \\dfrac{-5 + 1}{2}; \\dfrac{1 + 5}{2}\\right) = (-1; -2; 3)$.',
      pedagogicalTip: 'Lấy trung bình cộng từng tọa độ tương ứng của hai đầu mút $A, B$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Góc giữa hai vectơ trong Oxyz',
      prompt: 'Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; -1; 0)$ và $\\vec{b} = (0; 1; 1)$. Góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng',
      options: [
        { key: 'A', content: '$120^\\circ$.' },
        { key: 'B', content: '$60^\\circ$.' },
        { key: 'C', content: '$45^\\circ$.' },
        { key: 'D', content: '$135^\\circ$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\cos(\\vec{a}, \\vec{b}) = \\dfrac{1\\cdot 0 + (-1)\\cdot 1 + 0\\cdot 1}{\\sqrt{2}\\cdot\\sqrt{2}} = -\\dfrac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 120^\\circ$.',
      pedagogicalTip: 'Khi $\\cos\\alpha = -\\dfrac{1}{2}$ thì góc giữa hai vectơ là $120^\\circ$ (góc tù).',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng biến thiên đọc từ biểu đồ cột ghép nhóm',
      prompt:
        'Biểu đồ dưới đây biểu diễn lượng nước sạch tiêu thụ trong một tháng (đơn vị: $\\text{m}^3$) của $50$ hộ gia đình tại một khu dân cư. Khoảng biến thiên của mẫu số liệu ghép nhóm trên là',
      imageUrl: '/assets/ck1-figures/ck1_d5_p1_q11.png',
      options: [
        { key: 'A', content: '$35$.' },
        { key: 'B', content: '$25$.' },
        { key: 'C', content: '$5$.' },
        { key: 'D', content: '$50$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Quan sát trục hoành biểu đồ, nhóm đầu tiên là $[10; 15)$ (tần số $5$) và nhóm cuối cùng là $[30; 35)$ (tần số $6$). Khoảng biến thiên $R = 35 - 10 = 25$ ($\\text{m}^3$).',
      pedagogicalTip:
        'Đọc đúng hai đầu mút trên trục hoành ($10$ và $35$), không nhầm với tổng số hộ $50$ hay độ dài nhóm $5$.',
      points: 0.25,
    },
    {
      id: 'ck1-d5-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'So sánh mức độ đồng đều dựa vào độ lệch chuẩn',
      prompt:
        'Điểm kiểm tra môn Vật lí của hai lớp 12C và 12D có cùng số trung bình. Độ lệch chuẩn điểm của lớp 12C là $0,9$; của lớp 12D là $1,4$. Kết luận nào sau đây đúng?',
      options: [
        { key: 'A', content: 'Điểm của lớp 12D đồng đều hơn lớp 12C.' },
        { key: 'B', content: 'Mức độ phân tán điểm của hai lớp như nhau.' },
        { key: 'C', content: 'Lớp 12C có điểm trung bình cao hơn lớp 12D.' },
        { key: 'D', content: 'Điểm của lớp 12C đồng đều hơn lớp 12D.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Vì độ lệch chuẩn của lớp 12C nhỏ hơn lớp 12D ($0,9 < 1,4$) nên điểm kiểm tra của lớp 12C ít phân tán hơn, tức đồng đều hơn lớp 12D.',
      pedagogicalTip: 'Độ lệch chuẩn càng nhỏ thì mẫu số liệu càng tập trung quanh giá trị trung bình (đồng đều hơn).',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d5-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm phân thức bậc hai trên bậc nhất',
      prompt: 'Cho hàm số $y = f(x) = \\dfrac{x^2 - 5x + 10}{x - 3}$. Xét tính đúng sai của các mệnh đề sau:',
      statements: [
        {
          id: 'ck1-d5-p2-q1-a',
          label: 'a',
          statement: 'Đồ thị hàm số có tiệm cận đứng là đường thẳng $x = 3$.',
          isCorrect: true,
          explanation:
            'Ta có $y = x - 2 + \\dfrac{4}{x - 3}$, suy ra $\\lim\\limits_{x \\to 3^+} y = +\\infty$. Vậy $x = 3$ là đường tiệm cận đứng. Mệnh đề a) Đúng.',
        },
        {
          id: 'ck1-d5-p2-q1-b',
          label: 'b',
          statement: 'Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x + 2$.',
          isCorrect: false,
          explanation:
            'Từ $y = x - 2 + \\dfrac{4}{x - 3}$, đường tiệm cận xiên là $y = x - 2$, không phải $y = x + 2$. Vậy b) Sai.',
        },
        {
          id: 'ck1-d5-p2-q1-c',
          label: 'c',
          statement: 'Hàm số nghịch biến trên mỗi khoảng $(1; 3)$ và $(3; 5)$.',
          isCorrect: true,
          explanation:
            'Ta có $y\' = 1 - \\dfrac{4}{(x - 3)^2} = \\dfrac{(x - 1)(x - 5)}{(x - 3)^2} < 0 \\Leftrightarrow x \\in (1; 3) \\cup (3; 5)$. Vậy hàm số nghịch biến trên mỗi khoảng $(1; 3)$ và $(3; 5)$, c) Đúng.',
        },
        {
          id: 'ck1-d5-p2-q1-d',
          label: 'd',
          statement: 'Đồ thị hàm số nhận điểm $I(3; 1)$ làm tâm đối xứng và khoảng cách giữa hai điểm cực trị của đồ thị hàm số bằng $4\\sqrt{5}$.',
          isCorrect: true,
          explanation:
            'Giao điểm hai tiệm cận $x = 3$ và $y = x - 2$ là $I(3; 1)$ (tâm đối xứng). Hai điểm cực trị là $A(1; -3)$ và $B(5; 5)$, khoảng cách $AB = \\sqrt{(5 - 1)^2 + (5 - (-3))^2} = \\sqrt{16 + 64} = \\sqrt{80} = 4\\sqrt{5}$. Vậy d) Đúng.',
        },
      ],
      pedagogicalTip:
        'Tâm đối xứng đồ thị hàm phân thức bậc 2 trên bậc 1 luôn là giao điểm của tiệm cận đứng và tiệm cận xiên.',
    },
    {
      id: 'ck1-d5-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Gắn hệ trục Oxyz vào hình lập phương',
      prompt:
        'Trong không gian $Oxyz$, cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $4$, đỉnh $A$ trùng với gốc toạ độ $O$, các đỉnh $B, D, A\'$ lần lượt thuộc các tia $Ox, Oy, Oz$. Gọi $N$ là trung điểm của cạnh $C\'D\'$ (như hình vẽ bên dưới). Xét tính đúng sai của các mệnh đề sau:',
      imageUrl: '/assets/ck1-figures/ck1_d5_p2_q2.png',
      statements: [
        {
          id: 'ck1-d5-p2-q2-a',
          label: 'a',
          statement: 'Toạ độ của đỉnh $C\'$ là $(4; 4; 4)$ và toạ độ của vectơ $\\overrightarrow{AC\'}$ là $(4; 4; 4)$.',
          isCorrect: true,
          explanation:
            'Ta có $A(0; 0; 0)$, $B(4; 0; 0)$, $D(0; 4; 0)$, $A\'(0; 0; 4)$ nên $C\'(4; 4; 4)$ và $\\overrightarrow{AC\'} = (4; 4; 4)$. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d5-p2-q2-b',
          label: 'b',
          statement: 'Trung điểm $N$ của cạnh $C\'D\'$ có toạ độ là $(4; 2; 4)$.',
          isCorrect: false,
          explanation:
            'Ta có $C\'(4; 4; 4)$ và $D\'(0; 4; 4)$, nên trung điểm $N$ của $C\'D\'$ có tọa độ $N(2; 4; 4)$, không phải $(4; 2; 4)$. Vậy b) Sai.',
        },
        {
          id: 'ck1-d5-p2-q2-c',
          label: 'c',
          statement: 'Tích vô hướng $\\overrightarrow{AC\'} \\cdot \\overrightarrow{B\'D\'} = 0$.',
          isCorrect: true,
          explanation:
            'Ta có $B\'(4; 0; 4), D\'(0; 4; 4) \\Rightarrow \\overrightarrow{B\'D\'} = (-4; 4; 0)$. Suy ra $\\overrightarrow{AC\'} \\cdot \\overrightarrow{B\'D\'} = 4(-4) + 4\\cdot 4 + 4\\cdot 0 = 0$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d5-p2-q2-d',
          label: 'd',
          statement: 'Góc giữa hai vectơ $\\overrightarrow{AN}$ và $\\overrightarrow{BD\'}$ xấp xỉ $62^\\circ$ (làm tròn đến hàng đơn vị của độ).',
          isCorrect: false,
          explanation:
            'Ta có $\\overrightarrow{AN} = (2; 4; 4)$ ($|\\overrightarrow{AN}| = 6$) và $\\overrightarrow{BD\'} = (-4; 4; 4)$ ($|\\overrightarrow{BD\'}| = 4\\sqrt{3}$). Suy ra $\\cos(\\overrightarrow{AN}, \\overrightarrow{BD\'}) = \\dfrac{-8 + 16 + 16}{6 \\cdot 4\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow (\\overrightarrow{AN}, \\overrightarrow{BD\'}) \\approx 55^\\circ \\neq 62^\\circ$. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Nhìn kỹ vị trí $B \\in Ox$ và $D \\in Oy$ trên hình vẽ để không bị đảo hoành độ và tung độ của điểm $N(2; 4; 4)$.',
    },
    {
      id: 'ck1-d5-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Các số đặc trưng phân tán của mẫu số liệu ghép nhóm',
      prompt:
        'Thời gian tập thể dục buổi sáng (đơn vị: phút) của $40$ hội viên một câu lạc bộ dưỡng sinh được thống kê trong bảng mẫu số liệu ghép nhóm sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[15; 25)$ | $[25; 35)$ | $[35; 45)$ | $[45; 55)$\nSố hội viên | $4$ | $12$ | $16$ | $8$\n[/BẢNG_TOÁN]\nXét tính đúng sai của các mệnh đề sau:',
      statements: [
        {
          id: 'ck1-d5-p2-q3-a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $30$ phút.',
          isCorrect: false,
          explanation: 'Khoảng biến thiên là $R = 55 - 15 = 40$ (phút) $\\neq 30$ phút. Vậy a) Sai.',
        },
        {
          id: 'ck1-d5-p2-q3-b',
          label: 'b',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm trên là $Q_3 = 43,75$.',
          isCorrect: true,
          explanation:
            'Với $n = 40$, $\\dfrac{3n}{4} = 30$. Tần số tích lũy các nhóm là $4; 16; 32; 40$, nên $Q_3$ thuộc $[35; 45)$. Suy ra $Q_3 = 35 + \\dfrac{30 - 16}{16}\\cdot 10 = 35 + 8,75 = 43,75$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d5-p2-q3-c',
          label: 'c',
          statement: 'Giá trị đại diện của nhóm $[35; 45)$ là $40$.',
          isCorrect: true,
          explanation: 'Giá trị đại diện của nhóm $[35; 45)$ là $\\dfrac{35 + 45}{2} = 40$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d5-p2-q3-d',
          label: 'd',
          statement: 'Phương sai của mẫu số liệu ghép nhóm trên bằng $75$.',
          isCorrect: false,
          explanation:
            'Các giá trị đại diện là $20; 30; 40; 50$. Số trung bình $\\bar{x} = \\dfrac{4\\cdot 20 + 12\\cdot 30 + 16\\cdot 40 + 8\\cdot 50}{40} = 37$. Phương sai $s^2 = \\dfrac{4(20-37)^2 + 12(30-37)^2 + 16(40-37)^2 + 8(50-37)^2}{40} = 81 \\neq 75$. Vậy d) Sai.',
        },
      ],
      pedagogicalTip: 'Độ dài mẫu là $4$ nhóm từ $15$ đến $55$ nên $R = 40$ phút; phương sai là $81$ (độ lệch chuẩn $s = 9$).',
    },
  ],
  part3: [
    {
      id: 'ck1-d5-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tối ưu chi phí kéo dây cáp điện qua sông',
      prompt:
        'Một trạm cấp điện ở vị trí $A$ trên bờ một con sông thẳng rộng $2$ km. Cần kéo đường dây cáp điện từ $A$ đến nhà máy $B$ ở bờ bên kia; điểm $B$ cách điểm $H$ (đối diện $A$) một khoảng $6$ km dọc theo bờ. Đường dây đi ngầm dưới sông từ $A$ đến điểm $M$ trên bờ bên kia rồi đi trên bờ từ $M$ đến $B$ (xem hình vẽ). Chi phí lắp đặt mỗi kilômét dây cáp dưới sông là $500$ triệu đồng, trên bờ là $400$ triệu đồng. Chi phí nhỏ nhất để lắp đặt đường dây cáp điện là bao nhiêu trăm triệu đồng?',
      imageUrl: '/assets/ck1-figures/ck1_d5_p3_q1.png',
      acceptableAnswers: ['30'],
      explanation:
        'Đặt $HM = x$ ($0 \\le x \\le 6$). Khi đó $AM = \\sqrt{4 + x^2}$ và $MB = 6 - x$. Hàm chi phí (đơn vị: trăm triệu đồng) là $C(x) = 5\\sqrt{4 + x^2} + 4(6 - x)$. Đạo hàm $C\'(x) = \\dfrac{5x}{\\sqrt{4 + x^2}} - 4 = 0 \\Leftrightarrow 5x = 4\\sqrt{4 + x^2} \\Leftrightarrow 9x^2 = 64 \\Leftrightarrow x = \\dfrac{8}{3} \\in [0; 6]$. Chi phí nhỏ nhất là $C\\left(\\dfrac{8}{3}\\right) = 5 \\cdot \\dfrac{10}{3} + 4 \\cdot \\dfrac{10}{3} = 30$ (trăm triệu đồng).',
      pedagogicalTip:
        'Chú ý đơn vị đề hỏi là "bao nhiêu trăm triệu đồng" ($3000$ triệu $= 30$ trăm triệu).',
      points: 0.5,
    },
    {
      id: 'ck1-d5-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Góc giữa hai vectơ đường chéo mặt trong hình lập phương',
      prompt:
        'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ (xem hình vẽ bên dưới). Tính số đo góc giữa hai vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{A\'B}$ (đơn vị: độ).',
      imageUrl: '/assets/ck1-figures/ck1_d5_p3_q2.png',
      acceptableAnswers: ['60'],
      explanation:
        'Vì $\\overrightarrow{A\'B} = \\overrightarrow{D\'C}$ (hoặc gắn hệ trục $A(0;0;0), B(1;0;0), C(1;1;0), A\'(0;0;1)$), ta có $\\overrightarrow{AC} = (1; 1; 0)$ và $\\overrightarrow{A\'B} = (1; 0; -1)$. Khi đó $\\cos(\\overrightarrow{AC}, \\overrightarrow{A\'B}) = \\dfrac{1\\cdot 1 + 1\\cdot 0 + 0\\cdot(-1)}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow (\\overrightarrow{AC}, \\overrightarrow{A\'B}) = 60^\\circ$.',
      pedagogicalTip:
        'Có thể tịnh tiến $\\overrightarrow{A\'B} = \\overrightarrow{D\'C}$ hoặc gắn tọa độ lập phương cạnh $1$ để tránh nhầm giữa $60^\\circ$ và $120^\\circ$.',
      points: 0.5,
    },
    {
      id: 'ck1-d5-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Khoảng cách ngắn nhất giữa hai drone chuyển động trong Oxyz',
      prompt:
        'Hai thiết bị bay không người lái (drone) trình diễn ánh sáng bay theo đường thẳng với vận tốc không đổi. Trong hệ trục toạ độ $Oxyz$ (đơn vị trên mỗi trục là mét), tại thời điểm $t$ (giây) vị trí của chúng lần lượt là $A(2 + t; 1 + 2t; 10)$ và $B(6 - t; 3 + t; 10 + t)$ với $0 \\le t \\le 5$. Khoảng cách ngắn nhất giữa hai thiết bị bay trong khoảng thời gian đó là bao nhiêu mét (làm tròn kết quả đến hàng phần trăm)?',
      tikzType: 'ck1_d5_p3_q3',
      acceptableAnswers: ['1.83', '1,83'],
      explanation:
        'Ta có $\\overrightarrow{AB} = (4 - 2t; 2 - t; t)$. Bình phương khoảng cách $AB^2 = (4 - 2t)^2 + (2 - t)^2 + t^2 = 5(2 - t)^2 + t^2 = 6t^2 - 20t + 20$. Hàm bậc hai này đạt giá trị nhỏ nhất tại $t = \\dfrac{20}{12} = \\dfrac{5}{3} \\in [0; 5]$ với $AB^2_{\\min} = \\dfrac{10}{3}$. Do đó $AB_{\\min} = \\sqrt{\\dfrac{10}{3}} \\approx 1,8257 \\approx 1,83$ (m).',
      pedagogicalTip:
        'Tìm GTNN của $f(t) = AB^2$ (tam thức bậc hai) trên $[0; 5]$ rồi mới lấy căn bậc hai.',
      points: 0.5,
    },
    {
      id: 'ck1-d5-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Để đánh giá mức độ ổn định của dịch vụ giao hàng trong giờ cao điểm, một đơn vị vận chuyển khảo sát thời gian giao hàng (đơn vị: phút) của $40$ đơn hàng và thu được bảng mẫu số liệu ghép nhóm sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[10; 15)$ | $[15; 20)$ | $[20; 25)$ | $[25; 30)$ | $[30; 35)$\nSố đơn hàng | $6$ | $14$ | $10$ | $6$ | $4$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (đơn vị: phút, làm tròn kết quả đến hàng phần trăm).',
      acceptableAnswers: ['5.94', '5,94'],
      explanation:
        'Giá trị đại diện là $12,5; 17,5; 22,5; 27,5; 32,5$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 12,5 + 14\\cdot 17,5 + 10\\cdot 22,5 + 6\\cdot 27,5 + 4\\cdot 32,5}{40} = 21$. Phương sai $s^2 = 35,25 \\Rightarrow s = \\sqrt{35,25} \\approx 5,937 \\approx 5,94$ (phút).',
      pedagogicalTip:
        'Kiểm tra nhanh tổng tần số $6 + 14 + 10 + 6 + 4 = 40$ và $\\bar{x} = 21$ chẵn đẹp.',
      points: 0.5,
    },
  ],
  part4: [
    {
      id: 'ck1-d5-p4-q1',
      part: 'part4',
      number: 1,
      topic: 'Tìm GTLN và GTNN của hàm số trên đoạn',
      problemStatement: 'Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = x + \\dfrac{9}{x}$ trên đoạn $[2; 4]$.',
      conclusionTarget: '$\\max\\limits_{[2; 4]} y = \\dfrac{13}{2}$ (tại $x = 2$) và $\\min\\limits_{[2; 4]} y = 6$ (tại $x = 3$).',
      steps: [
        {
          id: 'ck1-d5-p4-q1-s1',
          originalIndex: 1,
          roleDescription: 'Tính đạo hàm và tìm điểm tới hạn trên (2; 4)',
          content:
            'Hàm số liên tục trên đoạn $[2; 4]$. Ta có $y\' = 1 - \\dfrac{9}{x^2} = \\dfrac{x^2 - 9}{x^2}$. Giải $y\' = 0 \\Leftrightarrow x = 3 \\in (2; 4)$ (loại $x = -3$).',
        },
        {
          id: 'ck1-d5-p4-q1-s2',
          originalIndex: 2,
          roleDescription: 'Tính giá trị hàm số tại hai đầu mút và điểm x = 3',
          content:
            'Ta tính được $y(2) = 2 + \\dfrac{9}{2} = \\dfrac{13}{2} = 6,5$; $y(3) = 3 + \\dfrac{9}{3} = 6$; và $y(4) = 4 + \\dfrac{9}{4} = \\dfrac{25}{4} = 6,25$.',
        },
        {
          id: 'ck1-d5-p4-q1-s3',
          originalIndex: 3,
          roleDescription: 'So sánh và kết luận GTLN, GTNN',
          content:
            'So sánh các giá trị trên, ta kết luận $\\max\\limits_{[2; 4]} y = \\dfrac{13}{2}$ đạt được khi $x = 2$, và $\\min\\limits_{[2; 4]} y = 6$ đạt được khi $x = 3$.',
        },
      ],
      pedagogicalTip: 'Chú ý so sánh $\\dfrac{13}{2} = 6,5 > \\dfrac{25}{4} = 6,25 > 6$.',
      teacherAnalysis: 'Câu tự luận cơ bản kiểm tra quy trình tìm GTLN, GTNN trên đoạn đóng.',
      points: 0.5,
    },
    {
      id: 'ck1-d5-p4-q2',
      part: 'part4',
      number: 2,
      topic: 'Chứng minh đẳng thức vectơ trong hình chóp đáy hình bình hành',
      problemStatement:
        'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$ (xem hình vẽ bên dưới). Chứng minh rằng $\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC} + \\overrightarrow{SD} = 4\\overrightarrow{SO}$.',
      imageUrl: '/assets/ck1-figures/ck1_d5_p4_q2.png',
      conclusionTarget: 'Chứng minh được $\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC} + \\overrightarrow{SD} = 4\\overrightarrow{SO}$.',
      steps: [
        {
          id: 'ck1-d5-p4-q2-s1',
          originalIndex: 1,
          roleDescription: 'Áp dụng tính chất tâm hình bình hành O là trung điểm AC',
          content:
            'Vì $ABCD$ là hình bình hành tâm $O$ nên $O$ là trung điểm của đường chéo $AC$. Theo quy tắc trung điểm ta có $\\overrightarrow{SA} + \\overrightarrow{SC} = 2\\overrightarrow{SO}$.',
        },
        {
          id: 'ck1-d5-p4-q2-s2',
          originalIndex: 2,
          roleDescription: 'Áp dụng tính chất O là trung điểm BD',
          content:
            'Tương tự, $O$ cũng là trung điểm của đường chéo $BD$, nên theo quy tắc trung điểm ta có $\\overrightarrow{SB} + \\overrightarrow{SD} = 2\\overrightarrow{SO}$.',
        },
        {
          id: 'ck1-d5-p4-q2-s3',
          originalIndex: 3,
          roleDescription: 'Cộng vế theo vế để kết luận',
          content:
            'Cộng vế theo vế hai đẳng thức trên, ta được $\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC} + \\overrightarrow{SD} = 2\\overrightarrow{SO} + 2\\overrightarrow{SO} = 4\\overrightarrow{SO}$ (điều phải chứng minh).',
        },
      ],
      pedagogicalTip: 'Tâm hình bình hành là trung điểm đồng thời của cả hai đường chéo $AC$ và $BD$.',
      teacherAnalysis: 'Củng cố quy tắc trung điểm vectơ trong không gian.',
      points: 0.5,
    },
    {
      id: 'ck1-d5-p4-q3',
      part: 'part4',
      number: 3,
      topic: 'Ứng dụng Oxyz vào khung thép mái chòi hình chóp tứ giác đều',
      problemStatement:
        'Một mái chòi nghỉ mát ngoài trời có phần khung thép dạng hình chóp tứ giác đều $S.ABCD$ với đáy $ABCD$ là hình vuông cạnh $6$ m nằm trên mặt phẳng ngang và chiều cao $SO = 4$ m. Người ta chọn hệ trục toạ độ $Oxyz$ có gốc $O$ là tâm của đáy, đơn vị trên mỗi trục là mét, sao cho $A(3; -3; 0)$, $B(3; 3; 0)$ và đỉnh $S$ thuộc tia $Oz$ (như hình vẽ bên dưới).\na) Xác định toạ độ của đỉnh $C$, đỉnh $S$, toạ độ các vectơ $\\overrightarrow{SA}$, $\\overrightarrow{SC}$ và tính độ dài thanh thép $SA$ (làm tròn kết quả đến hàng phần trăm).\nb) Tính góc giữa hai thanh thép $SA$ và $SC$ (đơn vị: độ, làm tròn kết quả đến hàng phần mười).',
      imageUrl: '/assets/ck1-figures/ck1_d5_p4_q3.png',
      conclusionTarget:
        '$C(-3; 3; 0)$, $S(0; 0; 4)$, $\\overrightarrow{SA} = (3; -3; -4)$, $\\overrightarrow{SC} = (-3; 3; -4)$, $SA \\approx 5,83$ m và góc giữa hai thanh thép $\\widehat{ASC} \\approx 93,4^\\circ$ (góc nhọn giữa hai đường thẳng là $86,6^\\circ$).',
      steps: [
        {
          id: 'ck1-d5-p4-q3-s1',
          originalIndex: 1,
          roleDescription: 'Xác định tọa độ đỉnh C và đỉnh S (ý a)',
          content:
            'Vì $O(0; 0; 0)$ là trung điểm $AC$ nên $C$ đối xứng với $A(3; -3; 0)$ qua $O$, suy ra $C(-3; 3; 0)$. Đỉnh $S$ thuộc tia $Oz$ và chiều cao $SO = 4$ m nên $S(0; 0; 4)$.',
        },
        {
          id: 'ck1-d5-p4-q3-s2',
          originalIndex: 2,
          roleDescription: 'Tìm tọa độ vectơ SA, SC và độ dài thanh thép SA (ý a)',
          content:
            'Ta có $\\overrightarrow{SA} = (3; -3; -4)$ và $\\overrightarrow{SC} = (-3; 3; -4)$. Độ dài thanh thép $SA = \\sqrt{3^2 + (-3)^2 + (-4)^2} = \\sqrt{34} \\approx 5,83$ (m) (và tương tự $SC = \\sqrt{34}$ m).',
        },
        {
          id: 'ck1-d5-p4-q3-s3',
          originalIndex: 3,
          roleDescription: 'Tính tích vô hướng và cosin góc tại đỉnh S (ý b)',
          content:
            'Ta có $\\overrightarrow{SA} \\cdot \\overrightarrow{SC} = 3(-3) + (-3)\\cdot 3 + (-4)(-4) = -9 - 9 + 16 = -2$. Do đó $\\cos\\widehat{ASC} = \\dfrac{\\overrightarrow{SA} \\cdot \\overrightarrow{SC}}{SA \\cdot SC} = \\dfrac{-2}{\\sqrt{34} \\cdot \\sqrt{34}} = -\\dfrac{1}{17}$.',
        },
        {
          id: 'ck1-d5-p4-q3-s4',
          originalIndex: 4,
          roleDescription: 'Suy ra góc giữa hai thanh thép SA và SC (ý b)',
          content:
            'Từ $\\cos\\widehat{ASC} = -\\dfrac{1}{17}$, góc $\\widehat{ASC}$ tạo bởi hai thanh thép $SA$ và $SC$ bằng $\\arccos\\left(-\\dfrac{1}{17}\\right) \\approx 93,4^\\circ$ (nếu xét theo góc giữa hai đường thẳng $SA, SC$ thì bằng $180^\\circ - 93,4^\\circ = 86,6^\\circ$).',
        },
      ],
      pedagogicalTip:
        'Vì $O$ là tâm hình vuông nên $C = -A = (-3; 3; 0)$ rất nhanh chóng; lưu ý $\\overrightarrow{SA} \\cdot \\overrightarrow{SC} = -2 < 0$ nên góc $\\widehat{ASC}$ là góc tù ($\\approx 93,4^\\circ$).',
      teacherAnalysis:
        'Bài tự luận vận dụng thực tế tổng hợp toàn bộ kỹ năng gắn tọa độ Oxyz, tính độ dài và góc trong hình chóp đều.',
      points: 1.0,
    },
  ],
};
