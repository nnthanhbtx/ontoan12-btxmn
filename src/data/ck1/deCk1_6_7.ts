import { ExamSet } from '../../types/exam';

export const DE_CK1_06: ExamSet = {
  id: 'de-ck1-06',
  title: 'Đề ôn CK1 06',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề số 6 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 06 gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ, bảng biến thiên và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d06-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ có bảng biến thiên như sau:\nMệnh đề nào sau đây đúng?',
      imageUrl: '/assets/ck1-figures/ck1_d06_p1_q1.png',
      options: [
        { key: 'A', content: 'Hàm số nghịch biến trên mỗi khoảng $(-\\infty; -2)$ và $(-2; +\\infty)$.' },
        { key: 'B', content: 'Hàm số nghịch biến trên $\\mathbb{R}$.' },
        { key: 'C', content: 'Hàm số đồng biến trên khoảng $(-\\infty; -2)$.' },
        { key: 'D', content: 'Hàm số đồng biến trên khoảng $(-2; +\\infty)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Từ bảng biến thiên, $y\' < 0$ trên từng khoảng $(-\\infty; -2)$ và $(-2; +\\infty)$, hàm số không xác định tại $x = -2$. Do đó hàm số nghịch biến trên mỗi khoảng $(-\\infty; -2)$ và $(-2; +\\infty)$. Chọn A.',
      pedagogicalTip: 'Không được kết luận hàm số nghịch biến trên $\\mathbb{R}$ khi có điểm gián đoạn $x = -2$.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Số điểm cực trị của hàm số qua bảng xét dấu đạo hàm',
      prompt: 'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng xét dấu đạo hàm như sau:\nSố điểm cực trị của hàm số đã cho là',
      imageUrl: '/assets/ck1-figures/ck1_d06_p1_q2.png',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$0$.' },
        { key: 'D', content: '$2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Đạo hàm $f\'(x)$ đổi dấu khi đi qua $x = -1$ (từ $+$ sang $-$) và $x = 2$ (từ $-$ sang $+$), không đổi dấu khi đi qua $x = 0$. Vậy hàm số có $2$ điểm cực trị. Chọn D.',
      pedagogicalTip: 'Chỉ những điểm mà đạo hàm **đổi dấu** qua đó mới là điểm cực trị của hàm số liên tục.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Giá trị nhỏ nhất của hàm số trên đoạn từ đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị như hình bên. Giá trị nhỏ nhất của hàm số trên đoạn $[0; 2]$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d06_p1_q3.png',
      options: [
        { key: 'A', content: '$1$.' },
        { key: 'B', content: '$-7$.' },
        { key: 'C', content: '$0$.' },
        { key: 'D', content: '$2$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Quan sát phần đồ thị trên đoạn $[0; 2]$, điểm thấp nhất của đồ thị là $(2; -7)$, nên giá trị nhỏ nhất của hàm số trên $[0; 2]$ là $f(2) = -7$. Chọn B.',
      pedagogicalTip: 'Nhớ khoanh vùng đúng đoạn $x \\in [0; 2]$ và đọc tung độ $y$ thấp nhất trên đoạn đó.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Tiệm cận xiên của đồ thị hàm phân thức',
      prompt: 'Tiệm cận xiên của đồ thị hàm số $y = x - 1 + \\dfrac{2}{x + 1}$ là đường thẳng',
      options: [
        { key: 'A', content: '$y = x + 1$.' },
        { key: 'B', content: '$x = -1$.' },
        { key: 'C', content: '$y = x - 1$.' },
        { key: 'D', content: '$y = x$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $\\lim\\limits_{x \\to \\pm\\infty} [y - (x - 1)] = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{2}{x + 1} = 0$, nên đường thẳng $y = x - 1$ là tiệm cận xiên của đồ thị hàm số. Chọn C.',
      pedagogicalTip: 'Với hàm dạng $y = ax + b + \\dfrac{c}{x - x_0}$ ($a \\neq 0, c \\neq 0$), tiệm cận xiên chính là $y = ax + b$.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Nhận dạng đồ thị hàm phân thức bậc nhất trên bậc nhất',
      prompt: 'Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d06_p1_q5.png',
      options: [
        { key: 'A', content: '$y = \\dfrac{x + 2}{x - 1}$.' },
        { key: 'B', content: '$y = \\dfrac{-x + 2}{x + 1}$.' },
        { key: 'C', content: '$y = \\dfrac{x - 2}{x - 1}$.' },
        { key: 'D', content: '$y = \\dfrac{-x + 2}{x - 1}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Từ đồ thị: tiệm cận đứng $x = 1$ (loại B), tiệm cận ngang $y = -1$ (loại A, C). Kiểm tra D: $y = \\dfrac{-x + 2}{x - 1}$ đi qua $(2; 0)$ và $(0; -2)$, hoàn toàn khớp với đồ thị. Chọn D.',
      pedagogicalTip: 'Xác định nhanh tiệm cận đứng $x = 1$ và tiệm cận ngang $y = -1$ để loại ngay 3 đáp án nhiễu.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Hai vectơ bằng nhau trong hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (hình bên). Vectơ nào dưới đây bằng vectơ $\\overrightarrow{AB}$?',
      imageUrl: '/assets/ck1-figures/ck1_d06_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{D\'C\'}$.' },
        { key: 'B', content: '$\\overrightarrow{C\'D\'}$.' },
        { key: 'C', content: '$\\overrightarrow{B\'A\'}$.' },
        { key: 'D', content: '$\\overrightarrow{CD}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $\\overrightarrow{D\'C\'} = \\overrightarrow{DC} = \\overrightarrow{AB}$ (cùng độ dài và cùng hướng). Chọn A.',
      pedagogicalTip: 'Hai vectơ bằng nhau cần thỏa mãn cả hai điều kiện: cùng độ dài và cùng hướng.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Tọa độ của điểm từ phân tích vectơ đơn vị',
      prompt: 'Trong không gian $Oxyz$, cho điểm $M$ thỏa mãn $\\overrightarrow{OM} = 3\\vec{i} - \\vec{j} + 2\\vec{k}$. Tọa độ của điểm $M$ là',
      options: [
        { key: 'A', content: '$(3; 1; 2)$.' },
        { key: 'B', content: '$(-3; 1; -2)$.' },
        { key: 'C', content: '$(3; -1; 2)$.' },
        { key: 'D', content: '$(3; 2; -1)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Từ $\\overrightarrow{OM} = 3\\vec{i} - 1\\vec{j} + 2\\vec{k}$ suy ra tọa độ của điểm $M$ là $(3; -1; 2)$. Chọn C.',
      pedagogicalTip: 'Chú ý dấu trừ ở $-\\vec{j}$ tương ứng với tung độ $y = -1$.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Giá trị đại diện của nhóm trong mẫu số liệu ghép nhóm',
      prompt:
        'Cân nặng (đơn vị: kg) của $40$ trẻ sơ sinh tại một bệnh viện được ghi lại như sau:\n[BẢNG_TOÁN]\nCân nặng (kg) | $[1,5; 2)$ | $[2; 2,5)$ | $[2,5; 3)$ | $[3; 3,5)$ | $[3,5; 4)$\nSố trẻ | $4$ | $10$ | $16$ | $6$ | $4$\n[/BẢNG_TOÁN]\nGiá trị đại diện của nhóm $[2,5; 3)$ là',
      options: [
        { key: 'A', content: '$2,5$.' },
        { key: 'B', content: '$2,75$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$0,5$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Giá trị đại diện của nhóm $[2,5; 3)$ là trung bình cộng hai đầu mút: $\\dfrac{2,5 + 3}{2} = 2,75$. Chọn B.',
      pedagogicalTip: 'Giá trị đại diện của nhóm $[a; b)$ luôn bằng $\\dfrac{a + b}{2}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Nhóm chứa tứ phân vị thứ nhất của mẫu số liệu ghép nhóm',
      prompt:
        'Cân nặng (đơn vị: kg) của $40$ trẻ sơ sinh tại một bệnh viện được ghi lại như sau:\n[BẢNG_TOÁN]\nCân nặng (kg) | $[1,5; 2)$ | $[2; 2,5)$ | $[2,5; 3)$ | $[3; 3,5)$ | $[3,5; 4)$\nSố trẻ | $4$ | $10$ | $16$ | $6$ | $4$\n[/BẢNG_TOÁN]\nNhóm chứa tứ phân vị thứ nhất của mẫu số liệu trên là',
      options: [
        { key: 'A', content: '$[1,5; 2)$.' },
        { key: 'B', content: '$[2,5; 3)$.' },
        { key: 'C', content: '$[3; 3,5)$.' },
        { key: 'D', content: '$[2; 2,5)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{n}{4} = 10$. Tần số tích lũy đến hết nhóm $[1,5; 2)$ là $4 < 10$, đến hết nhóm $[2; 2,5)$ là $4 + 10 = 14 \\ge 10$. Do đó nhóm chứa tứ phân vị thứ nhất $Q_1$ là $[2; 2,5)$. Chọn D.',
      pedagogicalTip: 'Tìm nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $\\dfrac{n}{4}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Ý nghĩa của phương sai và độ lệch chuẩn',
      prompt: 'Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm được dùng để đo',
      options: [
        { key: 'A', content: 'mức độ phân tán của các số liệu so với số trung bình.' },
        { key: 'B', content: 'giá trị trung tâm của mẫu số liệu.' },
        { key: 'C', content: 'giá trị có tần số lớn nhất của mẫu số liệu.' },
        { key: 'D', content: 'giá trị lớn nhất của mẫu số liệu.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Phương sai và độ lệch chuẩn là các số đặc trưng dùng để đo mức độ phân tán của các số liệu trong mẫu so với số trung bình. Chọn A.',
      pedagogicalTip: 'Phân biệt nhóm số đặc trưng đo xu thế trung tâm (số trung bình, trung vị, mốt) và đo mức độ phân tán (khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn).',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Giá trị cực đại và giá trị cực tiểu của hàm phân thức',
      prompt: 'Tích giá trị cực đại và giá trị cực tiểu của hàm số $y = \\dfrac{x^2 - x + 4}{x - 1}$ bằng',
      options: [
        { key: 'A', content: '$15$.' },
        { key: 'B', content: '$-8$.' },
        { key: 'C', content: '$-15$.' },
        { key: 'D', content: '$8$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $y = x + \\dfrac{4}{x - 1}$ ($x \\neq 1$). Đạo hàm $y\' = 1 - \\dfrac{4}{(x - 1)^2} = 0 \\Leftrightarrow (x - 1)^2 = 4 \\Leftrightarrow x = -1$ hoặc $x = 3$. Tính giá trị: $y_{\\text{CĐ}} = y(-1) = -3$, $y_{\\text{CT}} = y(3) = 5$. Tích bằng $(-3) \\cdot 5 = -15$. Chọn C.',
      pedagogicalTip: 'Đừng bất ngờ khi ở hàm phân thức bậc hai trên bậc nhất có thể xảy ra $y_{\\text{CĐ}} < y_{\\text{CT}}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d06-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Góc giữa hai vectơ trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -1; 0)$ và $\\vec{v} = (0; 1; -1)$. Góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ bằng',
      options: [
        { key: 'A', content: '$60^\\circ$.' },
        { key: 'B', content: '$120^\\circ$.' },
        { key: 'C', content: '$45^\\circ$.' },
        { key: 'D', content: '$150^\\circ$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\vec{u} \\cdot \\vec{v} = 1\\cdot 0 + (-1)\\cdot 1 + 0\\cdot(-1) = -1$, $|\\vec{u}| = \\sqrt{2}$, $|\\vec{v}| = \\sqrt{2}$. Suy ra $\\cos(\\vec{u}, \\vec{v}) = \\dfrac{-1}{\\sqrt{2} \\cdot \\sqrt{2}} = -\\dfrac{1}{2} \\Rightarrow (\\vec{u}, \\vec{v}) = 120^\\circ$. Chọn B.',
      pedagogicalTip: 'Cosin âm cho biết góc giữa hai vectơ là góc tù ($120^\\circ$ chứ không phải $60^\\circ$).',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d06-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát sự biến thiên, cực trị và GTLN của hàm bậc ba',
      prompt: 'Cho hàm số $f(x) = 2x^3 - 3x^2 - 12x + 1$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$f\'(x) = 6x^2 - 6x - 12$.',
          isCorrect: true,
          explanation:
            'Đạo hàm của $f(x) = 2x^3 - 3x^2 - 12x + 1$ là $f\'(x) = 6x^2 - 6x - 12$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số nghịch biến trên khoảng $(-1; 2)$.',
          isCorrect: true,
          explanation:
            'Ta có $f\'(x) = 6(x + 1)(x - 2) < 0 \\Leftrightarrow -1 < x < 2$, nên hàm số nghịch biến trên $(-1; 2)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tổng giá trị cực đại và giá trị cực tiểu của hàm số bằng $-11$.',
          isCorrect: true,
          explanation:
            'Hai điểm cực trị là $x = -1$ ($f(-1) = 8$) và $x = 2$ ($f(2) = -19$). Tổng giá trị cực đại và cực tiểu bằng $8 + (-19) = -11$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Giá trị lớn nhất của hàm số trên đoạn $[-2; 0]$ bằng $1$.',
          isCorrect: false,
          explanation:
            'Trên $[-2; 0]$, điểm dừng thuộc đoạn là $x = -1$. Ta có $f(-2) = -3$, $f(-1) = 8$, $f(0) = 1$, nên $\\max\\limits_{[-2; 0]} f(x) = 8 \\neq 1$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Khi tìm GTLN trên đoạn $[-2; 0]$, đừng bỏ quên điểm cực đại $x = -1$ nằm bên trong đoạn.',
    },
    {
      id: 'ck1-d06-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Bài toán tối ưu năng lượng cá hồi bơi ngược dòng',
      prompt:
        'Mỗi năm, cá hồi bơi ngược dòng một quãng đường $300\\text{ km}$ để đẻ trứng. Vận tốc dòng nước là $6\\text{ km/h}$. Nếu vận tốc bơi của cá khi nước đứng yên là $v$ (km/h) thì năng lượng tiêu hao của cá trong $t$ giờ được cho bởi $E(v) = c\\,v^3 t$, trong đó $c > 0$ là hằng số (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d06_p2_q2.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Thời gian cá bơi hết quãng đường là $t = \\dfrac{300}{v - 6}$ (giờ), với $v > 6$.',
          isCorrect: true,
          explanation:
            'Vận tốc thực của cá khi bơi ngược dòng là $v - 6$ (với $v > 6$), nên thời gian bơi hết $300\\text{ km}$ là $t = \\dfrac{300}{v - 6}$ giờ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Nếu $v = 10\\text{ km/h}$ thì cá bơi hết quãng đường trong $30$ giờ.',
          isCorrect: false,
          explanation:
            'Với $v = 10\\text{ km/h}$, vận tốc thực là $10 - 6 = 4\\text{ km/h}$, nên thời gian là $t = \\dfrac{300}{4} = 75$ giờ $\\neq 30$ giờ. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số $E(v) = \\dfrac{300c\\,v^3}{v - 6}$ nghịch biến trên khoảng $(6; 9)$.',
          isCorrect: true,
          explanation:
            'Ta có $E\'(v) = 300c \\cdot \\dfrac{3v^2(v - 6) - v^3}{(v - 6)^2} = 300c \\cdot \\dfrac{v^2(2v - 18)}{(v - 6)^2}$. Với $v \\in (6; 9)$ thì $2v - 18 < 0$ nên $E\'(v) < 0$, suy ra $E(v)$ nghịch biến trên $(6; 9)$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Để năng lượng tiêu hao ít nhất, cá phải bơi với vận tốc (khi nước đứng yên) bằng $9\\text{ km/h}$.',
          isCorrect: true,
          explanation:
            'Vì $E\'(v) < 0$ trên $(6; 9)$ và $E\'(v) > 0$ trên $(9; +\\infty)$, năng lượng tiêu hao $E(v)$ đạt giá trị nhỏ nhất khi $v = 9\\text{ km/h}$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Khi bơi ngược dòng, luôn lấy vận tốc thực bằng $v_{\\text{bơi}} - v_{\\text{nước}}$ chứ không dùng trực tiếp $v$.',
    },
    {
      id: 'ck1-d06-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Tọa độ vectơ, trọng tâm và diện tích tam giác trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 2)$, $B(3; 2; 1)$ và $C(2; -1; 2)$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$\\overrightarrow{AB} = (2; 2; -1)$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{AB} = (3 - 1; 2 - 0; 1 - 2) = (2; 2; -1)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Trọng tâm của tam giác $ABC$ là $G\\left(2; 1; \\dfrac{5}{3}\\right)$.',
          isCorrect: false,
          explanation:
            'Trọng tâm $G$ có tọa độ $\\left(\\dfrac{1 + 3 + 2}{3}; \\dfrac{0 + 2 - 1}{3}; \\dfrac{2 + 1 + 2}{3}\\right) = \\left(2; \\dfrac{1}{3}; \\dfrac{5}{3}\\right) \\neq \\left(2; 1; \\dfrac{5}{3}\\right)$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tam giác $ABC$ vuông tại $A$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{AC} = (1; -1; 0)$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2\\cdot 1 + 2\\cdot(-1) + (-1)\\cdot 0 = 0$, nên $\\triangle ABC$ vuông tại $A$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Diện tích tam giác $ABC$ bằng $\\dfrac{3\\sqrt{2}}{2}$.',
          isCorrect: true,
          explanation:
            'Vì $\\triangle ABC$ vuông tại $A$ với $AB = \\sqrt{4 + 4 + 1} = 3$ và $AC = \\sqrt{1 + 1 + 0} = \\sqrt{2}$, nên $S_{\\triangle ABC} = \\dfrac{1}{2}AB \\cdot AC = \\dfrac{3\\sqrt{2}}{2}$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Tận dụng kết quả tam giác vuông tại $A$ ở ý c) để tính nhanh diện tích ở ý d) bằng $\\dfrac{1}{2}AB\\cdot AC$.',
    },
    {
      id: 'ck1-d06-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm điểm đánh giá năng lực',
      prompt:
        'Điểm bài thi đánh giá năng lực (thang điểm $100$) của $40$ học sinh được cho trong bảng sau:\n[BẢNG_TOÁN]\nĐiểm | $[60; 65)$ | $[65; 70)$ | $[70; 75)$ | $[75; 80)$ | $[80; 85)$\nSố học sinh | $5$ | $12$ | $15$ | $6$ | $2$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Cỡ mẫu của mẫu số liệu là $40$.',
          isCorrect: true,
          explanation:
            'Tổng tần số $n = 5 + 12 + 15 + 6 + 2 = 40$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu thuộc nhóm $[75; 80)$.',
          isCorrect: false,
          explanation:
            'Ta có $\\dfrac{3n}{4} = 30$. Tần số tích lũy đến hết nhóm $[65; 70)$ là $17 < 30$, đến hết nhóm $[70; 75)$ là $17 + 15 = 32 \\ge 30$, nên $Q_3 \\in [70; 75)$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Khoảng tứ phân vị của mẫu số liệu bằng $7,25$.',
          isCorrect: true,
          explanation:
            'Ta có $Q_1 = 65 + \\dfrac{10 - 5}{12} \\cdot 5 = 65 + \\dfrac{25}{12} = \\dfrac{805}{12}$, $Q_3 = 70 + \\dfrac{30 - 17}{15} \\cdot 5 = 70 + \\dfrac{13}{3} = \\dfrac{223}{3}$. Do đó $\\Delta_Q = Q_3 - Q_1 = \\dfrac{892 - 805}{12} = \\dfrac{87}{12} = 7,25$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Độ lệch chuẩn của mẫu số liệu xấp xỉ $5,15$.',
          isCorrect: true,
          explanation:
            'Với giá trị đại diện $62,5; 67,5; 72,5; 77,5; 82,5$, ta tính được $\\bar{x} = 71$, $s^2 = 26,5 \\Rightarrow s = \\sqrt{26,5} \\approx 5,15$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Nên giữ dạng phân số cho $Q_1$ và $Q_3$ khi tính $\\Delta_Q = Q_3 - Q_1$ để ra kết quả chính xác $7,25$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d06-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tìm tham số để GTLN của hàm bậc ba trên đoạn đạt giá trị cho trước',
      prompt: 'Tìm giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y = x^3 - 3x^2 + m$ trên đoạn $[-1; 1]$ bằng $5$.',
      acceptableAnswers: ['5'],
      explanation:
        'Ta có $y\' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0 \\in [-1; 1]$ hoặc $x = 2 \\notin [-1; 1]$. Tính giá trị tại các điểm: $y(-1) = m - 4$, $y(0) = m$, $y(1) = m - 2$. Suy ra $\\max\\limits_{[-1; 1]} y = m$. Theo đề bài, $m = 5$.',
      pedagogicalTip: 'Vì $m$ chỉ là hằng số cộng thêm, tìm GTLN của $g(x) = x^3 - 3x^2$ trên $[-1; 1]$ được $0$, nên $\\max y = 0 + m = 5$.',
      points: 0.5,
    },
    {
      id: 'ck1-d06-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu diện tích chuồng gà ngăn 3 ô',
      prompt:
        'Bác Hùng dùng $160\\text{ m}$ lưới thép để làm một chuồng gà hình chữ nhật, bên trong ngăn thành $3$ ô bằng hai vách lưới song song với chiều rộng (ảnh minh họa). Hỏi diện tích lớn nhất của chuồng gà là bao nhiêu mét vuông?',
      imageUrl: '/assets/ck1-figures/ck1_d06_p3_q2.png',
      acceptableAnswers: ['800'],
      unit: 'm²',
      explanation:
        'Gọi chiều rộng là $x$ (m) và chiều dài là $y$ (m) ($x, y > 0$). Tổng chiều dài lưới gồm $2$ cạnh chiều dài và $4$ đoạn song song chiều rộng (2 cạnh ngoài + 2 vách ngăn): $2y + 4x = 160 \\Rightarrow y = 80 - 2x$ ($0 < x < 40$). Diện tích chuồng gà là $S(x) = x(80 - 2x) = -2x^2 + 80x$, đạt giá trị lớn nhất tại $x = 20$ với $S_{\\max} = 20 \\cdot 40 = 800\\text{ m}^2$.',
      pedagogicalTip: 'Đếm đủ số đoạn theo chiều rộng: 2 cạnh biên + 2 vách ngăn = 4 đoạn chiều rộng ($4x$).',
      points: 0.5,
    },
    {
      id: 'ck1-d06-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Thể tích lớn nhất của khối nón tạo từ tấm bìa tròn',
      prompt:
        'Từ một tấm bìa hình tròn bán kính $10\\text{ cm}$, bạn Lan cắt bỏ một hình quạt rồi dán phần còn lại thành mặt xung quanh của một chiếc mũ hình nón (hình vẽ). Thể tích lớn nhất của khối nón tạo thành là bao nhiêu centimét khối (làm tròn đến hàng đơn vị)?',
      imageUrl: '/assets/ck1-figures/ck1_d06_p3_q3.png',
      acceptableAnswers: ['403'],
      unit: 'cm³',
      explanation:
        'Khi dán hình quạt thành mặt xung quanh hình nón, bán kính tấm bìa tròn chính là đường sinh của hình nón: $l = 10\\text{ cm}$. Gọi chiều cao hình nón là $h$ ($0 < h < 10$), bán kính đáy là $r = \\sqrt{100 - h^2}$. Thể tích khối nón $V(h) = \\dfrac{\\pi}{3}(100 - h^2)h = \\dfrac{\\pi}{3}(100h - h^3)$. Ta có $V\'(h) = \\dfrac{\\pi}{3}(100 - 3h^2) = 0 \\Leftrightarrow h = \\dfrac{10}{\\sqrt{3}}$. Do đó $V_{\\max} = \\dfrac{\\pi}{3}\\cdot \\dfrac{200}{3}\\cdot \\dfrac{10}{\\sqrt{3}} = \\dfrac{2000\\pi}{9\\sqrt{3}} \\approx 403,07 \\approx 403\\text{ cm}^3$.',
      pedagogicalTip: 'Ghi nhớ: bán kính hình tròn ban đầu bằng đúng độ dài đường sinh $l$ của hình nón.',
      points: 0.5,
    },
    {
      id: 'ck1-d06-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Điểm thuộc trục tọa độ tạo tam giác vuông trong $Oxyz$',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 1)$ và $B(3; -2; 1)$. Có hai điểm $M$ thuộc trục $Ox$ sao cho tam giác $MAB$ vuông tại $M$. Tính tổng hoành độ của hai điểm đó.',
      acceptableAnswers: ['4'],
      explanation:
        'Vì $M \\in Ox$ nên $M(x; 0; 0)$. Ta có $\\overrightarrow{MA} = (1 - x; 2; 1)$ và $\\overrightarrow{MB} = (3 - x; -2; 1)$. Tam giác $MAB$ vuông tại $M$ khi và chỉ khi $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0 \\Leftrightarrow (1 - x)(3 - x) - 4 + 1 = 0 \\Leftrightarrow x^2 - 4x = 0 \\Leftrightarrow x = 0$ hoặc $x = 4$. Tổng hoành độ hai điểm là $0 + 4 = 4$.',
      pedagogicalTip: 'Có thể kiểm tra nhanh tổng hai nghiệm theo định lý Vi-ét $x_1 + x_2 = -\\dfrac{b}{a} = 4$.',
      points: 0.5,
    },
    {
      id: 'ck1-d06-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Khoảng cách ngắn nhất từ khinh khí cầu đến đỉnh tháp truyền hình',
      prompt:
        'Trong hệ trục $Oxyz$ (đơn vị: km), một khinh khí cầu bay thẳng từ điểm $A(-4; 2; 3)$ theo hướng của vectơ $\\vec{u} = (2; 1; 1)$. Đỉnh của một tháp truyền hình ở điểm $T(4; 6; 5)$ (ảnh minh họa). Trong quá trình bay, khoảng cách ngắn nhất từ khinh khí cầu đến đỉnh tháp là bao nhiêu kilômét (làm tròn đến hàng phần trăm)?',
      imageUrl: '/assets/ck1-figures/ck1_d06_p3_q5.png',
      acceptableAnswers: ['1.83', '1,83'],
      unit: 'km',
      explanation:
        'Vị trí khinh khí cầu tại tham số $t \\ge 0$ là $P(-4 + 2t; 2 + t; 3 + t)$. Khi đó $\\overrightarrow{TP} = (2t - 8; t - 4; t - 2)$, suy ra $TP^2 = (2t - 8)^2 + (t - 4)^2 + (t - 2)^2 = 6t^2 - 44t + 84$. Tam thức bậc hai này đạt giá trị nhỏ nhất tại $t = \\dfrac{44}{12} = \\dfrac{11}{3} > 0$, với $TP_{\\min}^2 = 6\\left(\\dfrac{11}{3}\\right)^2 - 44\\left(\\dfrac{11}{3}\\right) + 84 = \\dfrac{10}{3}$. Vậy khoảng cách ngắn nhất là $TP_{\\min} = \\sqrt{\\dfrac{10}{3}} \\approx 1,8257 \\approx 1,83\\text{ km}$.',
      pedagogicalTip: 'Luôn kiểm tra điều kiện $t \\ge 0$ (bay theo hướng của $\\vec{u}$ kể từ điểm xuất phát $A$).',
      points: 0.5,
    },
    {
      id: 'ck1-d06-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm thời gian chờ khám bệnh',
      prompt:
        'Thời gian chờ khám bệnh (đơn vị: phút) của $40$ người tại một phòng khám được ghi lại như sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[0; 10)$ | $[10; 20)$ | $[20; 30)$ | $[30; 40)$\nSố người | $4$ | $16$ | $14$ | $6$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).',
      acceptableAnswers: ['8.65', '8,65'],
      unit: 'phút',
      explanation:
        'Các giá trị đại diện là $5; 15; 25; 35$. Số trung bình $\\bar{x} = \\dfrac{4\\cdot 5 + 16\\cdot 15 + 14\\cdot 25 + 6\\cdot 35}{40} = \\dfrac{820}{40} = 20,5$. Phương sai $s^2 = \\dfrac{4\\cdot 5^2 + 16\\cdot 15^2 + 14\\cdot 25^2 + 6\\cdot 35^2}{40} - 20,5^2 = 495 - 420,25 = 74,75$. Vậy độ lệch chuẩn $s = \\sqrt{74,75} \\approx 8,6458 \\approx 8,65$.',
      pedagogicalTip: 'Đừng quên khai căn phương sai $74,75$ để thu được độ lệch chuẩn.',
      points: 0.5,
    },
  ],
  part4: [],
};

export const DE_CK1_07: ExamSet = {
  id: 'de-ck1-07',
  title: 'Đề ôn CK1 07',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề số 7 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 07 gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ, bảng biến thiên và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d07-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ có bảng biến thiên như sau:\nMệnh đề nào dưới đây **sai**?',
      imageUrl: '/assets/ck1-figures/ck1_d07_p1_q1.png',
      options: [
        { key: 'A', content: 'Hàm số nghịch biến trên khoảng $(2; +\\infty)$.' },
        { key: 'B', content: 'Hàm số đồng biến trên khoảng $(0; 2)$.' },
        { key: 'C', content: 'Hàm số nghịch biến trên khoảng $(-2; 2)$.' },
        { key: 'D', content: 'Hàm số nghịch biến trên khoảng $(-\\infty; 0)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Từ bảng biến thiên: hàm số nghịch biến trên $(-\\infty; 0)$ và $(2; +\\infty)$, đồng biến trên $(0; 2)$. Trên khoảng $(-2; 2)$, hàm số vừa nghịch biến trên $(-2; 0)$ vừa đồng biến trên $(0; 2)$, nên mệnh đề C sai. Chọn C.',
      pedagogicalTip: 'Đọc kỹ yêu cầu "Mệnh đề nào dưới đây sai?" để tránh chọn nhầm mệnh đề đúng.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Số điểm cực trị của hàm số từ đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho có bao nhiêu điểm cực trị?',
      imageUrl: '/assets/ck1-figures/ck1_d07_p1_q2.png',
      options: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$1$.' },
        { key: 'D', content: '$4$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Đồ thị có $2$ điểm cực tiểu (tại $x = -1$ và $x = 1$) và $1$ điểm cực đại (tại $x = 0$), tổng cộng có $3$ điểm cực trị. Chọn B.',
      pedagogicalTip: 'Đếm tổng số "đỉnh" và "đáy" trên đường cong đồ thị.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Giá trị lớn nhất của hàm số trên đoạn từ đồ thị',
      prompt: 'Cho hàm số $y = f(x)$ có đồ thị như hình bên. Giá trị lớn nhất của hàm số trên đoạn $[-1; 2]$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d07_p1_q3.png',
      options: [
        { key: 'A', content: '$4$.' },
        { key: 'B', content: '$0$.' },
        { key: 'C', content: '$2$.' },
        { key: 'D', content: '$1$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Trên đoạn $[-1; 2]$, điểm cao nhất của đồ thị là $(1; 4)$, nên giá trị lớn nhất của hàm số trên $[-1; 2]$ bằng $f(1) = 4$. Chọn A.',
      pedagogicalTip: 'Giá trị lớn nhất là tung độ $y$ cao nhất trên đoạn xét, không phải hoành độ $x$.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Đọc phương trình tiệm cận từ đồ thị hàm phân thức',
      prompt: 'Đường cong trong hình bên là đồ thị của hàm số $y = f(x)$. Tiệm cận đứng và tiệm cận ngang của đồ thị hàm số lần lượt là các đường thẳng',
      imageUrl: '/assets/ck1-figures/ck1_d07_p1_q4.png',
      options: [
        { key: 'A', content: '$x = 1$ và $y = 2$.' },
        { key: 'B', content: '$x = 2$ và $y = -1$.' },
        { key: 'C', content: '$x = -1$ và $y = -2$.' },
        { key: 'D', content: '$x = -1$ và $y = 2$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Quan sát hai đường nét đứt trên hình: tiệm cận đứng đi qua $(-1; 0)$ nên là $x = -1$, tiệm cận ngang đi qua $(0; 2)$ nên là $y = 2$. Chọn D.',
      pedagogicalTip: 'Đường nét đứt thẳng đứng cắt trục $Ox$ tại $x_0$ là tiệm cận đứng $x = x_0$; đường nét đứt nằm ngang cắt trục $Oy$ tại $y_0$ là tiệm cận ngang $y = y_0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Nhận dạng đồ thị hàm bậc ba đơn điệu trên $\\mathbb{R}$',
      prompt: 'Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d07_p1_q5.png',
      options: [
        { key: 'A', content: '$y = x^3 - 3x + 1$.' },
        { key: 'B', content: '$y = x^3 + 1$.' },
        { key: 'C', content: '$y = -x^3 + 1$.' },
        { key: 'D', content: '$y = x^3 - 3x^2 + 1$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Đồ thị luôn đi lên (đồng biến trên $\\mathbb{R}$, không có cực trị), loại A, D (có 2 cực trị) và C (nghịch biến). Kiểm tra B: $y = x^3 + 1$ đồng biến trên $\\mathbb{R}$, đi qua $(0; 1)$ và $(-1; 0)$, khớp hoàn toàn với đồ thị. Chọn B.',
      pedagogicalTip: 'Đồ thị hàm bậc ba không có cực trị đi từ dưới lên có $a > 0$ và $y\' \\ge 0$ với mọi $x$.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Tích vô hướng hai vectơ trong hình lập phương',
      prompt: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $a$ (hình bên). Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{A\'C\'}$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d07_p1_q6.png',
      options: [
        { key: 'A', content: '$a^2\\sqrt{2}$.' },
        { key: 'B', content: '$0$.' },
        { key: 'C', content: '$a^2$.' },
        { key: 'D', content: '$2a^2$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $\\overrightarrow{A\'C\'} = \\overrightarrow{AC}$, suy ra $\\overrightarrow{AB} \\cdot \\overrightarrow{A\'C\'} = \\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos 45^\\circ = a \\cdot a\\sqrt{2} \\cdot \\dfrac{\\sqrt{2}}{2} = a^2$. Chọn C.',
      pedagogicalTip: 'Tịnh tiến vectơ $\\overrightarrow{A\'C\'}$ về cùng mặt đáy thành $\\overrightarrow{AC}$ để xác định góc dễ dàng.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Điểm đối xứng qua mặt phẳng tọa độ trong $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, điểm đối xứng với điểm $M(1; -2; 3)$ qua mặt phẳng $(Oxz)$ có tọa độ là',
      options: [
        { key: 'A', content: '$(1; 2; 3)$.' },
        { key: 'B', content: '$(-1; -2; 3)$.' },
        { key: 'C', content: '$(1; -2; -3)$.' },
        { key: 'D', content: '$(-1; 2; -3)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Đối xứng qua mặt phẳng $(Oxz)$ giữ nguyên hoành độ $x$ và cao độ $z$, đổi dấu tung độ $y$: điểm đối xứng là $(1; 2; 3)$. Chọn A.',
      pedagogicalTip: 'Đối xứng qua mặt phẳng nào thì giữ nguyên các tọa độ có tên trong mặt phẳng đó và đổi dấu tọa độ còn lại.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Giá trị đại diện của nhóm trong mẫu số liệu ghép nhóm',
      prompt:
        'Tuổi của $40$ công nhân trong một phân xưởng được thống kê như sau:\n[BẢNG_TOÁN]\nTuổi | $[25; 30)$ | $[30; 35)$ | $[35; 40)$ | $[40; 45)$ | $[45; 50)$\nSố công nhân | $6$ | $12$ | $10$ | $8$ | $4$\n[/BẢNG_TOÁN]\nGiá trị đại diện của nhóm $[30; 35)$ là',
      options: [
        { key: 'A', content: '$30$.' },
        { key: 'B', content: '$35$.' },
        { key: 'C', content: '$5$.' },
        { key: 'D', content: '$32,5$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Giá trị đại diện của nhóm $[30; 35)$ là $\\dfrac{30 + 35}{2} = 32,5$. Chọn D.',
      pedagogicalTip: 'Tránh nhầm giá trị đại diện ($32,5$) với độ dài nhóm ($5$).',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Nhóm chứa tứ phân vị thứ ba của mẫu số liệu ghép nhóm',
      prompt:
        'Tuổi của $40$ công nhân trong một phân xưởng được thống kê như sau:\n[BẢNG_TOÁN]\nTuổi | $[25; 30)$ | $[30; 35)$ | $[35; 40)$ | $[40; 45)$ | $[45; 50)$\nSố công nhân | $6$ | $12$ | $10$ | $8$ | $4$\n[/BẢNG_TOÁN]\nNhóm chứa tứ phân vị thứ ba của mẫu số liệu trên là',
      options: [
        { key: 'A', content: '$[35; 40)$.' },
        { key: 'B', content: '$[40; 45)$.' },
        { key: 'C', content: '$[45; 50)$.' },
        { key: 'D', content: '$[30; 35)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{3n}{4} = 30$. Tần số tích lũy đến hết nhóm $[35; 40)$ là $6 + 12 + 10 = 28 < 30$, đến hết nhóm $[40; 45)$ là $28 + 8 = 36 \\ge 30$. Vậy nhóm chứa $Q_3$ là $[40; 45)$. Chọn B.',
      pedagogicalTip: 'Tứ phân vị thứ ba $Q_3$ nằm ở nhóm đầu tiên có tần số tích lũy $\\ge \\dfrac{3n}{4}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Tính chất của phương sai và độ lệch chuẩn',
      prompt: 'Cho một mẫu số liệu ghép nhóm có phương sai $s^2$ và độ lệch chuẩn $s$. Mệnh đề nào dưới đây **sai**?',
      options: [
        { key: 'A', content: '$s \\ge 0$.' },
        { key: 'B', content: '$s = \\sqrt{s^2}$.' },
        { key: 'C', content: 'Phương sai luôn nhỏ hơn độ lệch chuẩn.' },
        { key: 'D', content: 'Độ lệch chuẩn có cùng đơn vị đo với số liệu.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Mối quan hệ giữa $s^2$ và $s$ phụ thuộc giá trị của $s$: chẳng hạn khi $s = 2$ thì $s^2 = 4 > s$, còn khi $s = 0,5$ thì $s^2 = 0,25 < s$. Do đó khẳng định "Phương sai luôn nhỏ hơn độ lệch chuẩn" là sai. Chọn C.',
      pedagogicalTip: 'Với mọi số không âm $s$, $s^2 > s$ khi $s > 1$ và $s^2 < s$ khi $0 < s < 1$.',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Trung điểm đoạn nối hai điểm cực trị của đồ thị hàm bậc ba',
      prompt: 'Trung điểm của đoạn thẳng nối hai điểm cực trị của đồ thị hàm số $y = x^3 - 3x^2 + 4$ có tọa độ là',
      options: [
        { key: 'A', content: '$(1; 2)$.' },
        { key: 'B', content: '$(2; 1)$.' },
        { key: 'C', content: '$(1; 0)$.' },
        { key: 'D', content: '$(0; 2)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $y\' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ ($y = 4$) hoặc $x = 2$ ($y = 0$). Hai điểm cực trị là $(0; 4)$ và $(2; 0)$, trung điểm là $\\left(\\dfrac{0 + 2}{2}; \\dfrac{4 + 0}{2}\\right) = (1; 2)$. Chọn A.',
      pedagogicalTip: 'Trung điểm đoạn nối hai điểm cực trị của đồ thị hàm bậc ba chính là điểm uốn (nghiệm của $y\'\' = 0$).',
      points: 0.25,
    },
    {
      id: 'ck1-d07-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Độ dài vectơ tổng hợp trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; 0; 2)$ và $\\vec{b} = (0; 2; 1)$. Độ dài của vectơ $2\\vec{a} - \\vec{b}$ bằng',
      options: [
        { key: 'A', content: '$17$.' },
        { key: 'B', content: '$3$.' },
        { key: 'C', content: '$\\sqrt{13}$.' },
        { key: 'D', content: '$\\sqrt{17}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Ta có $2\\vec{a} - \\vec{b} = (2 - 0; 0 - 2; 4 - 1) = (2; -2; 3)$. Suy ra $|2\\vec{a} - \\vec{b}| = \\sqrt{2^2 + (-2)^2 + 3^2} = \\sqrt{17}$. Chọn D.',
      pedagogicalTip: 'Nhớ lấy căn bậc hai khi tính độ dài để tránh chọn nhầm phương án nhiễu $17$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d07-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm phân thức bậc hai trên bậc nhất',
      prompt: 'Cho hàm số $y = f(x) = \\dfrac{x^2 + 2x + 2}{x + 1}$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Tập xác định của hàm số là $\\mathbb{R} \\setminus \\{-1\\}$.',
          isCorrect: true,
          explanation:
            'Điều kiện xác định $x + 1 \\neq 0 \\Leftrightarrow x \\neq -1$, nên tập xác định là $\\mathbb{R} \\setminus \\{-1\\}$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x + 1$.',
          isCorrect: true,
          explanation:
            'Ta phân tích $f(x) = x + 1 + \\dfrac{1}{x + 1}$, suy ra tiệm cận xiên là $y = x + 1$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số đạt cực tiểu tại $x = -2$.',
          isCorrect: false,
          explanation:
            'Ta có $f\'(x) = 1 - \\dfrac{1}{(x + 1)^2} = 0 \\Leftrightarrow x = 0$ hoặc $x = -2$. Đạo hàm đổi dấu từ dương sang âm khi qua $x = -2$ nên $x = -2$ là điểm cực đại (không phải cực tiểu). Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Giá trị nhỏ nhất của hàm số trên khoảng $(-1; +\\infty)$ bằng $2$.',
          isCorrect: true,
          explanation:
            'Trên $(-1; +\\infty)$, theo bất đẳng thức Cô-si: $f(x) = (x + 1) + \\dfrac{1}{x + 1} \\ge 2$, dấu bằng xảy ra tại $x = 0 \\in (-1; +\\infty)$. Vậy GTNN bằng $2$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Tách thành $(x + 1) + \\dfrac{1}{x + 1}$ giúp xác định đồng thời tiệm cận xiên, đạo hàm và GTNN rất nhanh.',
    },
    {
      id: 'ck1-d07-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Ứng dụng đạo hàm vào bài toán tốc độ truyền bệnh',
      prompt:
        'Theo dõi một đợt cúm mùa ở một địa phương, người ta ước tính số người nhiễm bệnh tính từ ngày đầu tiên đến ngày thứ $t$ là $f(t) = 45t^2 - t^3$ với $0 \\le t \\le 30$. Đạo hàm $f\'(t)$ biểu thị tốc độ truyền bệnh (người/ngày) tại thời điểm $t$ (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d07_p2_q2.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Đến hết ngày thứ $5$ có $1000$ người nhiễm bệnh.',
          isCorrect: true,
          explanation:
            'Ta có $f(5) = 45 \\cdot 5^2 - 5^3 = 1125 - 125 = 1000$ người (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tốc độ truyền bệnh vào ngày thứ $10$ là $600$ người/ngày.',
          isCorrect: true,
          explanation:
            'Ta có $f\'(t) = 90t - 3t^2 \\Rightarrow f\'(10) = 900 - 300 = 600$ người/ngày (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tốc độ truyền bệnh lớn nhất vào ngày thứ $20$.',
          isCorrect: false,
          explanation:
            'Hàm bậc hai $f\'(t) = -3t^2 + 90t$ đạt giá trị lớn nhất tại $t = \\dfrac{-90}{2\\cdot(-3)} = 15 \\neq 20$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Khoảng thời gian tốc độ truyền bệnh lớn hơn $600$ người/ngày kéo dài $15$ ngày.',
          isCorrect: false,
          explanation:
            'Giải $f\'(t) > 600 \\Leftrightarrow -3t^2 + 90t - 600 > 0 \\Leftrightarrow t^2 - 30t + 200 < 0 \\Leftrightarrow 10 < t < 20$. Khoảng thời gian này kéo dài $20 - 10 = 10$ ngày $\\neq 15$ ngày. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Đọc kỹ đại lượng được hỏi là số người nhiễm $f(t)$ hay tốc độ truyền bệnh $f\'(t)$.',
    },
    {
      id: 'ck1-d07-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Ứng dụng tọa độ $Oxyz$ tính bóng cột cờ trên sân trường',
      prompt:
        'Trên sân trường, một cột cờ cao $8\\text{ m}$ được dựng thẳng đứng. Chọn hệ trục $Oxyz$ (đơn vị: mét) có gốc $O$ là chân cột cờ, mặt sân là mặt phẳng $(Oxy)$ và đỉnh cột cờ là điểm $A$ thuộc tia $Oz$. Tại một thời điểm, các tia nắng mặt trời song song với vectơ $\\vec{u} = (1; 2; -2)$ (ảnh minh họa).',
      imageUrl: '/assets/ck1-figures/ck1_d07_p2_q3.png',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Đỉnh cột cờ có tọa độ $A(0; 0; 8)$.',
          isCorrect: true,
          explanation:
            'Vì $A$ nằm trên tia $Oz$ và $OA = 8\\text{ m}$ nên $A(0; 0; 8)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Vectơ $\\vec{u}$ có độ dài bằng $5$.',
          isCorrect: false,
          explanation:
            'Ta có $|\\vec{u}| = \\sqrt{1^2 + 2^2 + (-2)^2} = \\sqrt{9} = 3 \\neq 5$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Bóng của đỉnh cột cờ trên mặt sân là điểm $A\'(4; 8; 0)$.',
          isCorrect: true,
          explanation:
            'Tia nắng qua $A$ có dạng $A\' = A + t\\vec{u} = (t; 2t; 8 - 2t)$. Điểm $A\'$ thuộc mặt sân $(Oxy)$ khi $8 - 2t = 0 \\Leftrightarrow t = 4$, suy ra $A\'(4; 8; 0)$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Bóng của cột cờ trên mặt sân dài hơn $9\\text{ m}$.',
          isCorrect: false,
          explanation:
            'Độ dài bóng cột cờ là $OA\' = \\sqrt{4^2 + 8^2 + 0^2} = \\sqrt{80} \\approx 8,94\\text{ m} < 9\\text{ m}$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'So sánh $\\sqrt{80}$ với $9 = \\sqrt{81}$ giúp kết luận ngay $\\sqrt{80} < 9$ mà không cần bấm máy.',
    },
    {
      id: 'ck1-d07-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm quãng đường đi làm',
      prompt:
        'Quãng đường từ nhà đến nơi làm việc (đơn vị: km) của $40$ công nhân được cho trong bảng sau:\n[BẢNG_TOÁN]\nQuãng đường (km) | $[8; 10)$ | $[10; 12)$ | $[12; 14)$ | $[14; 16)$ | $[16; 18)$\nSố công nhân | $3$ | $7$ | $16$ | $10$ | $4$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu bằng $10\\text{ km}$.',
          isCorrect: true,
          explanation:
            'Khoảng biến thiên là $R = 18 - 8 = 10\\text{ km}$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Trung vị của mẫu số liệu thuộc nhóm $[12; 14)$.',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{n}{2} = 20$. Tần số tích lũy đến hết nhóm $[10; 12)$ là $3 + 7 = 10 < 20$, đến hết nhóm $[12; 14)$ là $26 \\ge 20$, nên $M_e \\in [12; 14)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 = 11$.',
          isCorrect: false,
          explanation:
            'Với $\\dfrac{n}{4} = 10$, tần số tích lũy đến hết nhóm $[10; 12)$ bằng đúng $3 + 7 = 10$, nên $Q_1 = 10 + \\dfrac{10 - 3}{7} \\cdot 2 = 12 \\neq 11$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Khoảng tứ phân vị của mẫu số liệu bằng $2,8$.',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{3n}{4} = 30 \\in (26; 36] \\Rightarrow Q_3 = 14 + \\dfrac{30 - 26}{10} \\cdot 2 = 14,8$. Do đó $\\Delta_Q = Q_3 - Q_1 = 14,8 - 12 = 2,8$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Khi $\\dfrac{n}{4}$ bằng đúng tần số tích lũy tại đầu mút nhóm ($10$), $Q_1$ bằng đầu mút phải của nhóm đó ($12$).',
    },
  ],
  part3: [
    {
      id: 'ck1-d07-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Xác định tham số của hàm nhất biến từ đường tiệm cận',
      prompt: 'Biết đồ thị hàm số $y = \\dfrac{ax + 1}{x + b}$ có tiệm cận đứng là đường thẳng $x = 2$ và tiệm cận ngang là đường thẳng $y = 3$. Tính $a + b$.',
      acceptableAnswers: ['1'],
      explanation:
        'Đồ thị có tiệm cận đứng $x = -b = 2 \\Rightarrow b = -2$ và tiệm cận ngang $y = a = 3$ (thỏa mãn $2a + 1 = 7 \\neq 0$). Vậy $a + b = 3 + (-2) = 1$.',
      pedagogicalTip: 'Cẩn thận dấu ở mẫu số: $x + b = 0 \\Leftrightarrow x = -b = 2 \\Rightarrow b = -2$.',
      points: 0.5,
    },
    {
      id: 'ck1-d07-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu diện tích tấm áp phích có chừa lề',
      prompt:
        'Một tấm áp phích hình chữ nhật có phần in nội dung rộng $384\\text{ cm}^2$; lề trên và lề dưới đều rộng $3\\text{ cm}$, lề trái và lề phải đều rộng $2\\text{ cm}$ (ảnh minh họa). Diện tích nhỏ nhất của tấm áp phích là bao nhiêu centimét vuông?',
      imageUrl: '/assets/ck1-figures/ck1_d07_p3_q2.png',
      acceptableAnswers: ['600'],
      unit: 'cm²',
      explanation:
        'Gọi chiều ngang phần in là $x$ ($x > 0$), khi đó chiều dọc phần in là $\\dfrac{384}{x}$. Kích thước tấm áp phích là $x + 4$ (ngang) và $\\dfrac{384}{x} + 6$ (dọc). Diện tích áp phích $S(x) = (x + 4)\\left(\\dfrac{384}{x} + 6\\right) = 408 + 6x + \\dfrac{1536}{x}$. Áp dụng Cô-si (hoặc đạo hàm $S\'(x) = 6 - \\dfrac{1536}{x^2} = 0 \\Leftrightarrow x = 16$): $S(x) \\ge 408 + 2\\sqrt{6\\cdot 1536} = 408 + 192 = 600\\text{ cm}^2$.',
      pedagogicalTip: 'Nhớ cộng cả hai lề: lề trái + lề phải = $4\\text{ cm}$, lề trên + lề dưới = $6\\text{ cm}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d07-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Tối ưu độ bền cây xà xẻ từ khúc gỗ hình trụ',
      prompt:
        'Từ một khúc gỗ hình trụ có đường kính $40\\text{ cm}$, người ta xẻ ra một cây xà có tiết diện là hình chữ nhật nội tiếp hình tròn đáy, chiều rộng $b$, chiều cao $h$ (hình vẽ). Biết độ bền của xà tỉ lệ thuận với $b \\cdot h^2$. Để xà có độ bền lớn nhất thì chiều cao $h$ bằng bao nhiêu centimét (làm tròn đến hàng phần mười)?',
      imageUrl: '/assets/ck1-figures/ck1_d07_p3_q3.png',
      acceptableAnswers: ['32.7', '32,7'],
      unit: 'cm',
      explanation:
        'Hình chữ nhật nội tiếp đường tròn đường kính $40\\text{ cm}$ nên $b^2 + h^2 = 40^2 = 1600 \\Rightarrow h^2 = 1600 - b^2$ ($0 < b < 40$). Độ bền tỉ lệ thuận với $g(b) = b(1600 - b^2) = 1600b - b^3$. Đạo hàm $g\'(b) = 1600 - 3b^2 = 0 \\Leftrightarrow b = \\dfrac{40}{\\sqrt{3}}$. Khi đó chiều cao $h = \\sqrt{1600 - \\dfrac{1600}{3}} = 40\\sqrt{\\dfrac{2}{3}} \\approx 32,66 \\approx 32,7\\text{ cm}$.',
      pedagogicalTip: 'Thế $h^2 = 1600 - b^2$ để thu được đa thức bậc ba theo $b$ thay vì giữ căn thức theo $h$, đạo hàm sẽ gọn hơn nhiều.',
      points: 0.5,
    },
    {
      id: 'ck1-d07-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tìm tọa độ đỉnh của hình hộp trong không gian $Oxyz$',
      prompt:
        'Trong không gian $Oxyz$, cho hình hộp $ABCD.A\'B\'C\'D\'$ có $A(1; 0; 1)$, $B(2; 1; 2)$, $D(1; -1; 1)$ và $C\'(4; 5; -5)$. Gọi $A\'(a; b; c)$. Tính $a + b + c$.',
      acceptableAnswers: ['2'],
      explanation:
        'Trong hình bình hành $ABCD$, ta có $\\overrightarrow{AB} = \\overrightarrow{DC} \\Rightarrow C = B + D - A = (2 + 1 - 1; 1 - 1 - 0; 2 + 1 - 1) = (2; 0; 2)$. Lại có $\\overrightarrow{AA\'} = \\overrightarrow{CC\'} = (4 - 2; 5 - 0; -5 - 2) = (2; 5; -7)$, suy ra $A\' = A + \\overrightarrow{AA\'} = (3; 5; -6)$. Vậy $a + b + c = 3 + 5 - 6 = 2$.',
      pedagogicalTip: 'Có thể dùng trực tiếp đẳng thức đường chéo hình hộp: $A\' + C = B + D + (C\' - C)$ hay $A\' = C\' + 2A - B - D$.',
      points: 0.5,
    },
    {
      id: 'ck1-d07-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Độ lớn nhỏ nhất của hợp lực trong không gian $Oxyz$',
      prompt:
        'Hai người cùng kéo một thùng hàng bằng hai sợi dây. Trong hệ trục $Oxyz$ gắn với thùng hàng, lực kéo của người thứ nhất là $\\overrightarrow{F_1} = (3; -2; 1)$ (N) không đổi; lực kéo của người thứ hai là $\\overrightarrow{F_2} = t \\cdot (1; 2; -1)$ (N), với $t$ thay đổi. Tìm độ lớn nhỏ nhất của hợp lực $\\overrightarrow{F_1} + \\overrightarrow{F_2}$ (đơn vị: N, làm tròn đến hàng phần trăm).',
      acceptableAnswers: ['3.65', '3,65'],
      unit: 'N',
      explanation:
        'Ta có $\\overrightarrow{F_1} + \\overrightarrow{F_2} = (3 + t; -2 + 2t; 1 - t)$. Bình phương độ lớn hợp lực là $f(t) = (3 + t)^2 + (-2 + 2t)^2 + (1 - t)^2 = 6t^2 - 4t + 14$. Tam thức bậc hai đạt GTNN tại $t = \\dfrac{4}{12} = \\dfrac{1}{3}$, với $f\\left(\\dfrac{1}{3}\\right) = \\dfrac{40}{3}$. Vậy độ lớn nhỏ nhất của hợp lực là $\\sqrt{\\dfrac{40}{3}} \\approx 3,6515 \\approx 3,65\\text{ N}$.',
      pedagogicalTip: 'Cực tiểu hóa bình phương độ dài $f(t) = |\\overrightarrow{F_1} + \\overrightarrow{F_2}|^2$ rồi lấy căn bậc hai ở bước cuối.',
      points: 0.5,
    },
    {
      id: 'ck1-d07-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm thời gian chơi thể thao',
      prompt:
        'Thời gian chơi thể thao trong một tuần (đơn vị: giờ) của $40$ học sinh được cho trong bảng sau:\n[BẢNG_TOÁN]\nThời gian (giờ) | $[2; 4)$ | $[4; 6)$ | $[6; 8)$ | $[8; 10)$\nSố học sinh | $10$ | $14$ | $10$ | $6$\n[/BẢNG_TOÁN]\nTính khoảng tứ phân vị của mẫu số liệu.',
      acceptableAnswers: ['3.2', '3,2'],
      unit: 'giờ',
      explanation:
        'Cỡ mẫu $n = 40$. Ta có $\\dfrac{n}{4} = 10$ trùng đúng tần số nhóm đầu $[2; 4)$ nên $Q_1 = 2 + \\dfrac{10 - 0}{10}\\cdot 2 = 4$. Với $\\dfrac{3n}{4} = 30$, tần số tích lũy đến hết nhóm $[4; 6)$ là $10 + 14 = 24 < 30$ và đến hết $[6; 8)$ là $34 \\ge 30$, nên $Q_3 = 6 + \\dfrac{30 - 24}{10}\\cdot 2 = 7,2$. Vậy khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 7,2 - 4 = 3,2$.',
      pedagogicalTip: 'Kiểm tra tần số tích lũy từng nhóm: $10; 24; 34; 40$ để thay đúng $cf$ vào công thức $Q_3$.',
      points: 0.5,
    },
  ],
  part4: [],
};
