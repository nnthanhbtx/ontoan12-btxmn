import { ExamSet } from '../../types/exam';

export const DE_CK1_19: ExamSet = {
  id: 'de-ck1-19',
  title: 'Đề ôn CK1 19',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Mã đề 1209 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 19 (Mã đề 1209) gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d19-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số qua dấu đạo hàm',
      prompt:
        'Cho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$ thỏa mãn $f\'(x) > 0, \\forall x \\in (0; 1)$, $f\'(x) < 0, \\forall x \\in (1; 2)$. Khẳng định nào sau đây là đúng?',
      options: [
        { key: 'A', content: 'Hàm số $f(x)$ đồng biến trên các khoảng $(0; 1)$ và $(1; 2)$.' },
        { key: 'B', content: 'Hàm số $f(x)$ đồng biến trên khoảng $(0; 1)$ và nghịch biến trên khoảng $(1; 2)$.' },
        { key: 'C', content: 'Hàm số $f(x)$ nghịch biến trên các khoảng $(0; 1)$ và $(1; 2)$.' },
        { key: 'D', content: 'Hàm số $f(x)$ nghịch biến trên khoảng $(0; 1)$ và đồng biến trên khoảng $(1; 2)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Vì $f\'(x) > 0, \\forall x \\in (0; 1)$ nên $f(x)$ đồng biến trên $(0; 1)$; vì $f\'(x) < 0, \\forall x \\in (1; 2)$ nên $f(x)$ nghịch biến trên $(1; 2)$. Chọn B.',
      pedagogicalTip: 'Đạo hàm dương trên khoảng nào thì hàm số đồng biến trên khoảng đó, đạo hàm âm thì nghịch biến.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị lớn nhất, giá trị nhỏ nhất của hàm bậc ba trên đoạn',
      prompt:
        'Cho hàm số $y = x^3 + 3x^2 - 45x + 3$. Tích giữa giá trị nhỏ nhất và giá trị lớn nhất của hàm số trên đoạn $[-2; 4]$ bằng',
      options: [
        { key: 'A', content: '$-6\\,305$.' },
        { key: 'B', content: '$-7\\,566$.' },
        { key: 'C', content: '$-7\\,546$.' },
        { key: 'D', content: '$-7\\,656$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $y\' = 3x^2 + 6x - 45 = 0 \\Leftrightarrow x = 3 \\in [-2; 4]$ hoặc $x = -5 \\notin [-2; 4]$. Tính giá trị: $y(-2) = 97$, $y(3) = -78$, $y(4) = -65$. Suy ra $\\max = 97$, $\\min = -78$. Tích là $97 \\cdot (-78) = -7\\,566$. Chọn B.',
      pedagogicalTip: 'Nhớ loại nghiệm $x = -5$ không thuộc đoạn $[-2; 4]$ trước khi so sánh các giá trị biên và cực trị.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Tiệm cận đứng và tiệm cận ngang từ giới hạn',
      prompt:
        'Cho hàm số $y = f(x)$ xác định trên $\\mathbb{R} \\setminus \\{1\\}$ và thỏa mãn $\\lim\\limits_{x \\to 1^-} f(x) = -\\infty$, $\\lim\\limits_{x \\to 1^+} f(x) = +\\infty$, $\\lim\\limits_{x \\to -\\infty} f(x) = \\lim\\limits_{x \\to +\\infty} f(x) = -2$. Đường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số đã cho lần lượt có phương trình là',
      options: [
        { key: 'A', content: '$x = -2$ và $y = 1$.' },
        { key: 'B', content: '$x = 1$ và $y = 2$.' },
        { key: 'C', content: '$x = 1$ và $y = -2$.' },
        { key: 'D', content: '$x = -1$ và $y = -2$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Do $\\lim\\limits_{x \\to 1^+} f(x) = +\\infty$ nên đường tiệm cận đứng là $x = 1$. Do $\\lim\\limits_{x \\to \\pm\\infty} f(x) = -2$ nên đường tiệm cận ngang là $y = -2$. Chọn C.',
      pedagogicalTip: 'Tiệm cận đứng có dạng $x = x_0$, tiệm cận ngang có dạng $y = y_0$ — chú ý đúng thứ tự câu hỏi.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Nhận dạng hàm phân thức bậc hai trên bậc nhất qua bảng biến thiên',
      prompt: 'Hàm số nào dưới đây có bảng biến thiên như sau?',
      imageUrl: '/assets/ck1-figures/ck1_d19_p1_q4.png',
      options: [
        { key: 'A', content: '$y = \\dfrac{x^2 + 3x - 6}{1 - x}$.' },
        { key: 'B', content: '$y = \\dfrac{x^2 - 3x + 6}{x + 1}$.' },
        { key: 'C', content: '$y = \\dfrac{x^2 + 3x + 6}{x - 1}$.' },
        { key: 'D', content: '$y = \\dfrac{x^2 - 3x + 6}{x - 1}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Từ bảng biến thiên: hàm số không xác định tại $x = 1$ (loại B) và có điểm cực đại $(-1; -5)$, điểm cực tiểu $(3; 3)$. Kiểm tra D: $y = \\dfrac{x^2 - 3x + 6}{x - 1} = x - 2 + \\dfrac{4}{x - 1} \\Rightarrow y\' = 1 - \\dfrac{4}{(x - 1)^2} = 0 \\Leftrightarrow x = -1$ ($y = -5$) hoặc $x = 3$ ($y = 3$). Chọn D.',
      pedagogicalTip: 'Thay trực tiếp tọa độ hai điểm cực trị $(-1; -5)$ và $(3; 3)$ vào các phương án để chọn nhanh.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Quy tắc hình hộp trong không gian',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Chọn đẳng thức vectơ đúng:',
      options: [
        { key: 'A', content: '$\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DD\'} + \\overrightarrow{DC}$.' },
        { key: 'B', content: '$\\overrightarrow{AC\'} = \\overrightarrow{AC} + \\overrightarrow{AB} + \\overrightarrow{AD}$.' },
        { key: 'C', content: '$\\overrightarrow{DB} = \\overrightarrow{DA} + \\overrightarrow{DD\'} + \\overrightarrow{DC}$.' },
        { key: 'D', content: '$\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AB\'} + \\overrightarrow{AD}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Theo quy tắc hình hộp xuất phát từ đỉnh $D$, ba cạnh chung đỉnh $D$ là $DA, DC, DD\'$ và đường chéo tương ứng là $DB\'$, nên $\\overrightarrow{DA} + \\overrightarrow{DC} + \\overrightarrow{DD\'} = \\overrightarrow{DB\'}$. Chọn A.',
      pedagogicalTip: 'Quy tắc hình hộp: tổng 3 vectơ dọc theo 3 cạnh xuất phát từ cùng một đỉnh bằng vectơ đường chéo xuất phát từ đỉnh đó.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Phép toán vectơ trong hình hộp',
      prompt: 'Cho hình hộp $ABCD.A_1B_1C_1D_1$. Chọn đẳng thức **sai**?',
      imageUrl: '/assets/ck1-figures/ck1_d19_p1_q6.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{BC} - \\overrightarrow{B_1C_1} = \\overrightarrow{B_1A_1} - \\overrightarrow{BA}$.' },
        { key: 'B', content: '$\\overrightarrow{AD} + \\overrightarrow{D_1C_1} + \\overrightarrow{D_1A_1} = \\overrightarrow{DC}$.' },
        { key: 'C', content: '$\\overrightarrow{BC} + \\overrightarrow{BA} + \\overrightarrow{BB_1} = \\overrightarrow{BD_1}$.' },
        { key: 'D', content: '$\\overrightarrow{BA} + \\overrightarrow{DD_1} + \\overrightarrow{BD_1} = \\overrightarrow{BC}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Ta kiểm tra từng đẳng thức: (A) $\\overrightarrow{BC} = \\overrightarrow{B_1C_1}$ và $\\overrightarrow{B_1A_1} = \\overrightarrow{BA}$ nên hai vế đều bằng $\\vec{0}$ (đúng); (B) $\\overrightarrow{AD} + \\overrightarrow{D_1A_1} = \\overrightarrow{AD} + \\overrightarrow{DA} = \\vec{0}$ nên vế trái bằng $\\overrightarrow{D_1C_1} = \\overrightarrow{DC}$ (đúng); (C) đúng theo quy tắc hình hộp tại đỉnh $B$; (D) $\\overrightarrow{BA} + \\overrightarrow{DD_1} + \\overrightarrow{BD_1} = \\overrightarrow{BA} + \\overrightarrow{BB_1} + (\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB_1}) \\neq \\overrightarrow{BC}$ (sai). Chọn D.',
      pedagogicalTip: 'Đọc kỹ yêu cầu "Chọn đẳng thức sai" và dùng phép thế các vectơ cạnh song song bằng nhau.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Hai vectơ bằng nhau trong hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Khi đó, vectơ $\\overrightarrow{AB}$ bằng vectơ',
      imageUrl: '/assets/ck1-figures/ck1_d19_p1_q7.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{BA}$.' },
        { key: 'B', content: '$\\overrightarrow{D\'C\'}$.' },
        { key: 'C', content: '$\\overrightarrow{B\'A\'}$.' },
        { key: 'D', content: '$\\overrightarrow{CD}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $\\overrightarrow{AB} = \\overrightarrow{DC} = \\overrightarrow{A\'B\'} = \\overrightarrow{D\'C\'}$ (cùng hướng và cùng độ dài). Các vectơ $\\overrightarrow{BA}$, $\\overrightarrow{B\'A\'}$, $\\overrightarrow{CD}$ đều ngược hướng với $\\overrightarrow{AB}$. Chọn B.',
      pedagogicalTip: 'Hai vectơ bằng nhau phải vừa cùng độ dài vừa cùng hướng.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ của điểm từ phân tích vectơ đơn vị',
      prompt: 'Trong không gian $Oxyz$, cho vectơ $\\overrightarrow{OM} = \\vec{i} - 2\\vec{k}$. Khi đó, tọa độ điểm $M$ là:',
      options: [
        { key: 'A', content: '$M(1; -2; 0)$.' },
        { key: 'B', content: '$M(1; 0; -2)$.' },
        { key: 'C', content: '$M(1; 2; 0)$.' },
        { key: 'D', content: '$M(1; 0; 2)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\overrightarrow{OM} = 1\\vec{i} + 0\\vec{j} - 2\\vec{k}$, suy ra tọa độ điểm $M$ là $(1; 0; -2)$. Chọn B.',
      pedagogicalTip: 'Khuyết thành phần $\\vec{j}$ nghĩa là tung độ $y = 0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Hình chiếu vuông góc của điểm lên trục tọa độ',
      prompt: 'Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(1; 2; -4)$ trên trục $Ox$ là điểm có tọa độ',
      options: [
        { key: 'A', content: '$(0; 2; 0)$.' },
        { key: 'B', content: '$(1; 0; 0)$.' },
        { key: 'C', content: '$(0; 0; -4)$.' },
        { key: 'D', content: '$(1; 2; -4)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Hình chiếu vuông góc của $M(x_0; y_0; z_0)$ lên trục $Ox$ có tọa độ $(x_0; 0; 0)$. Với $M(1; 2; -4)$ ta được $(1; 0; 0)$. Chọn B.',
      pedagogicalTip: 'Chiếu lên trục nào thì giữ nguyên tọa độ của trục đó, cho hai tọa độ còn lại bằng $0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Tích vô hướng của hai vectơ trong không gian',
      prompt: 'Trong không gian với hệ tọa độ $Oxyz$, cho véc-tơ $\\vec{u} = (3; 0; 1)$ và $\\vec{v} = (2; 1; 0)$. Tính $\\vec{u} \\cdot \\vec{v}$.',
      options: [
        { key: 'A', content: '$\\vec{u} \\cdot \\vec{v} = 8$.' },
        { key: 'B', content: '$\\vec{u} \\cdot \\vec{v} = 6$.' },
        { key: 'C', content: '$\\vec{u} \\cdot \\vec{v} = 0$.' },
        { key: 'D', content: '$\\vec{u} \\cdot \\vec{v} = -6$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\vec{u} \\cdot \\vec{v} = 3 \\cdot 2 + 0 \\cdot 1 + 1 \\cdot 0 = 6$. Chọn B.',
      pedagogicalTip: 'Tích vô hướng: $\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2 + z_1z_2$.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Khảo sát quãng đường di chuyển từ nhà đến trường (đơn vị: km) của $45$ học sinh lớp 12A ở một trường THPT, người ta thu được mẫu số liệu ghép nhóm sau:\n[BẢNG_TOÁN]\nQuãng đường (km) | $[1,5; 3)$ | $[3; 4,5)$ | $[4,5; 6)$ | $[6; 7,5)$ | $[7,5; 9)$\nSố học sinh | $14$ | $6$ | $15$ | $7$ | $3$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên là:',
      options: [
        { key: 'A', content: '$9$.' },
        { key: 'B', content: '$7,5$.' },
        { key: 'C', content: '$1,5$.' },
        { key: 'D', content: '$12$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Cả nhóm đầu tiên $[1,5; 3)$ và nhóm cuối cùng $[7,5; 9)$ đều có tần số dương nên khoảng biến thiên là $R = 9 - 1,5 = 7,5$. Chọn B.',
      pedagogicalTip: 'Khoảng biến thiên $R = u_{k+1} - u_1$ với nhóm đầu và nhóm cuối có tần số khác $0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d19-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Phương sai của mẫu số liệu ghép nhóm',
      prompt:
        'Bạn Chi rất thích nhảy hiện đại. Thời gian tập nhảy mỗi ngày trong thời gian gần đây của bạn Chi được thống kê lại ở bảng sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[20; 25)$ | $[25; 30)$ | $[30; 35)$ | $[35; 40)$ | $[40; 45)$\nSố ngày | $6$ | $6$ | $4$ | $1$ | $1$\n[/BẢNG_TOÁN]\nPhương sai của mẫu số liệu ghép nhóm là (làm tròn đến hàng phần trăm).',
      options: [
        { key: 'A', content: '$31,77$.' },
        { key: 'B', content: '$31,25$.' },
        { key: 'C', content: '$31,44$.' },
        { key: 'D', content: '$32,25$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Cỡ mẫu $n = 6 + 6 + 4 + 1 + 1 = 18$. Giá trị đại diện lần lượt là $22,5; 27,5; 32,5; 37,5; 42,5$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 22,5 + 6\\cdot 27,5 + 4\\cdot 32,5 + 1\\cdot 37,5 + 1\\cdot 42,5}{18} = \\dfrac{510}{18} = \\dfrac{85}{3}$. Phương sai $s^2 = \\dfrac{1}{18}\\sum n_i c_i^2 - \\bar{x}^2 = \\dfrac{15012,5}{18} - \\left(\\dfrac{85}{3}\\right)^2 = 31,25$. Chọn B.',
      pedagogicalTip: 'Sử dụng công thức $s^2 = \\dfrac{1}{n}\\sum n_i c_i^2 - \\bar{x}^2$ để tránh sai số làm tròn trung gian.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d19-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm số bậc ba',
      prompt: 'Cho hàm số $y = -x^3 + 3x^2 + 4$ có đồ thị $(C)$. Xét tính đúng sai các mệnh đề sau:',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Tập xác định của hàm số là $\\mathscr{D} = \\mathbb{R}$ và $y\' = -3x^3 + 6x$',
          isCorrect: false,
          explanation:
            'Tập xác định đúng là $\\mathbb{R}$, nhưng đạo hàm là $y\' = -3x^2 + 6x$, không phải $-3x^3 + 6x$. Do đó mệnh đề **sai**.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số đồng biến trên khoảng $(0; 2)$',
          isCorrect: true,
          explanation:
            'Ta có $y\' = -3x^2 + 6x = -3x(x - 2) > 0 \\Leftrightarrow 0 < x < 2$. Do đó hàm số đồng biến trên $(0; 2)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Đồ thị $(C)$ có hai điểm cực trị và phương trình đường thẳng đi qua hai điểm cực trị đó là $2x + y - 4 = 0$',
          isCorrect: false,
          explanation:
            'Hai điểm cực trị là $A(0; 4)$ và $B(2; 8)$. Phương trình đường thẳng $AB$ là $y = 2x + 4 \\Leftrightarrow 2x - y + 4 = 0$, khác với $2x + y - 4 = 0$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Diện tích của tam giác $OAB$ bằng $4$, với $O$ là gốc tọa độ và $A, B$ là các điểm cực trị của $(C)$',
          isCorrect: true,
          explanation:
            'Với $O(0; 0)$, $A(0; 4)$, $B(2; 8)$ ta có $OA = 4$ nằm trên trục $Oy$ và khoảng cách từ $B$ đến $Oy$ bằng $|x_B| = 2$. Suy ra $S_{\\triangle OAB} = \\dfrac{1}{2} \\cdot 4 \\cdot 2 = 4$ (**đúng**).',
        },
      ],
      pedagogicalTip: 'Đọc thật kỹ số mũ của $y\'$ ở ý a) và dấu của $y$ trong phương trình đường thẳng ở ý c).',
    },
    {
      id: 'ck1-d19-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Độ dài, tích vô hướng và góc giữa hai vectơ trong $Oxyz$',
      prompt: 'Trong không gian tọa độ $Oxyz$, cho hai véc-tơ $\\vec{u} = (-1; 2; 2)$ và $\\vec{v} = (-3; -4; 0)$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Nếu một véc-tơ có tọa độ là $(x; y; z)$ thì véc-tơ đó có độ dài là $\\sqrt{x^2 + y^2 + z^2}$',
          isCorrect: true,
          explanation:
            'Đây là công thức chuẩn tính độ dài của vectơ trong không gian $Oxyz$. Mệnh đề **đúng**.',
        },
        {
          id: 'b',
          label: 'b',
          statement: '$\\vec{u}, \\vec{v}$ cùng phương',
          isCorrect: false,
          explanation:
            'Ta có $\\dfrac{-1}{-3} = \\dfrac{1}{3} \\neq \\dfrac{2}{-4} = -\\dfrac{1}{2}$, nên $\\vec{u}$ và $\\vec{v}$ không cùng phương. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: '$\\vec{u} \\cdot \\vec{v} = 5$',
          isCorrect: false,
          explanation:
            'Ta có $\\vec{u} \\cdot \\vec{v} = (-1)(-3) + 2(-4) + 2\\cdot 0 = 3 - 8 + 0 = -5 \\neq 5$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Góc giữa hai véc-tơ $\\vec{u}$ và $\\vec{v}$ (làm tròn đến hàng đơn vị của độ) là $115^\\circ$',
          isCorrect: false,
          explanation:
            'Ta có $|\\vec{u}| = \\sqrt{1 + 4 + 4} = 3$, $|\\vec{v}| = \\sqrt{9 + 16 + 0} = 5$, nên $\\cos(\\vec{u}, \\vec{v}) = \\dfrac{-5}{3 \\cdot 5} = -\\dfrac{1}{3} \\Rightarrow (\\vec{u}, \\vec{v}) \\approx 109^\\circ \\neq 115^\\circ$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Tích vô hướng âm báo hiệu góc giữa hai vectơ là góc tù, kiểm tra kỹ bằng máy tính ở chế độ độ (DEG).',
    },
    {
      id: 'ck1-d19-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Tọa độ vectơ và góc trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho $\\vec{a} = (2; 0; 2)$, $\\vec{b} = 2\\vec{j} + 2\\vec{k}$. Dựng $\\overrightarrow{OA} = \\vec{a}$ và $\\overrightarrow{OB} = \\vec{b}$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$\\vec{a} = 2\\vec{i} + 2\\vec{k}$',
          isCorrect: true,
          explanation:
            'Vì $\\vec{a} = (2; 0; 2)$ nên $\\vec{a} = 2\\vec{i} + 0\\vec{j} + 2\\vec{k} = 2\\vec{i} + 2\\vec{k}$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tọa độ $\\vec{b} = (0; 2; 2)$',
          isCorrect: true,
          explanation:
            'Vì $\\vec{b} = 0\\vec{i} + 2\\vec{j} + 2\\vec{k}$ nên $\\vec{b} = (0; 2; 2)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tọa độ $\\overrightarrow{AB} = (-2; 2; 0)$',
          isCorrect: true,
          explanation:
            'Ta có $A(2; 0; 2)$, $B(0; 2; 2) \\Rightarrow \\overrightarrow{AB} = (0 - 2; 2 - 0; 2 - 2) = (-2; 2; 0)$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Góc $\\widehat{AOB} = 45^\\circ$',
          isCorrect: false,
          explanation:
            'Ta có $OA = |\\vec{a}| = 2\\sqrt{2}$, $OB = |\\vec{b}| = 2\\sqrt{2}$, $AB = |\\overrightarrow{AB}| = 2\\sqrt{2}$, nên $\\triangle OAB$ đều, suy ra $\\widehat{AOB} = 60^\\circ \\neq 45^\\circ$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Ngoài công thức tích vô hướng, tính trực tiếp 3 cạnh $OA = OB = AB = 2\\sqrt{2}$ cho thấy ngay $\\widehat{AOB} = 60^\\circ$.',
    },
    {
      id: 'ck1-d19-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
      prompt:
        'Bảng sau thống kê chiều cao của $32$ em học sinh lớp 12A.\n[BẢNG_TOÁN]\nChiều cao (cm) | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$\nSố học sinh | $5$ | $7$ | $8$ | $10$ | $2$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu trên là $25$',
          isCorrect: true,
          explanation:
            'Khoảng biến thiên $R = 175 - 150 = 25$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu trên thuộc nhóm $[165; 170)$',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{3n}{4} = \\dfrac{3 \\cdot 32}{4} = 24$. Tần số tích lũy đến hết nhóm $[160; 165)$ là $5 + 7 + 8 = 20 < 24$, đến hết nhóm $[165; 170)$ là $30 \\ge 24$, nên $Q_3 \\in [165; 170)$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu trên (làm tròn đến hàng đơn vị) là $157$',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{n}{4} = 8 \\in (5; 12]$, nên $Q_1 = 155 + \\dfrac{8 - 5}{7} \\cdot 5 = 155 + \\dfrac{15}{7} \\approx 157,14 \\approx 157$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Độ lệch chuẩn của mẫu số liệu trên (làm tròn đến $2$ chữ số thập phân) là $5,19$',
          isCorrect: false,
          explanation:
            'Với giá trị đại diện $152,5; 157,5; 162,5; 167,5; 172,5$, ta có $\\bar{x} = 162,03125$, $s^2 \\approx 34,9365 \\Rightarrow s \\approx 5,91 \\neq 5,19$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Chú ý bẫy đảo chữ số: kết quả đúng là $5,91$ chứ không phải $5,19$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d19-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Bài toán tối ưu hóa lợi nhuận sản xuất',
      prompt:
        'Tại một nhà máy, khi sản xuất và bán ra $x$ sản phẩm $A$ ($0 \\le x \\le 250$) trong một tháng thì tổng chi phí mà nhà máy phải trả là $C(x) = 0,00024x^3 - 0,03x^2 + 5x + 30$ (triệu đồng) và doanh thu tương ứng là $D(x) = -0,01x^2 + 16x - 25$ (triệu đồng). Hỏi trong một tháng, lợi nhuận lớn nhất mà nhà máy đó có thể thu được nhờ vào sản xuất và bán sản phẩm $A$ bằng bao nhiêu triệu đồng (làm tròn kết quả đến hàng đơn vị).',
      acceptableAnswers: ['1237'],
      unit: 'triệu đồng',
      explanation:
        'Hàm lợi nhuận là $L(x) = D(x) - C(x) = -0,00024x^3 + 0,02x^2 + 11x - 55$ (triệu đồng) trên $[0; 250]$. Đạo hàm $L\'(x) = -0,00072x^2 + 0,04x + 11 = 0 \\Leftrightarrow x \\approx 154,46 \\in [0; 250]$ (loại nghiệm âm). Kiểm tra giá trị nguyên lân cận: $L(154) \\approx 1236,78$, $L(155) \\approx 1236,77$ (và $L(154,46) \\approx 1236,79$). Làm tròn đến hàng đơn vị thu được $1237$ triệu đồng.',
      pedagogicalTip: 'Lợi nhuận = Doanh thu − Chi phí; luôn kiểm tra xem bài hỏi số sản phẩm $x$ hay giá trị lợi nhuận lớn nhất.',
      points: 0.5,
    },
    {
      id: 'ck1-d19-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu hóa lợi nhuận công ty nông sản',
      prompt:
        'Một công ty nông sản có công suất chế biến không quá $200$ tấn nguyên liệu một tháng. Nếu công ty chế biến $x$ tấn nguyên liệu trong một tháng ($1 \\le x \\le 200$) thì chi phí sản xuất và doanh thu lần lượt là $C(x) = 0,001x^3 + 30x + 10$ (triệu đồng) và $R(x) = 60x$ (triệu đồng). Lợi nhuận lớn nhất mà công ty đạt được trong một tháng là bao nhiêu triệu đồng?',
      acceptableAnswers: ['1990'],
      unit: 'triệu đồng',
      explanation:
        'Hàm lợi nhuận là $L(x) = R(x) - C(x) = -0,001x^3 + 30x - 10$ trên $[1; 200]$. Ta có $L\'(x) = -0,003x^2 + 30 = 0 \\Leftrightarrow x = 100 \\in [1; 200]$. Vì $L\'(x)$ đổi dấu từ dương sang âm qua $x = 100$ nên lợi nhuận lớn nhất là $L(100) = -0,001\\cdot 100^3 + 30\\cdot 100 - 10 = -1000 + 3000 - 10 = 1990$ triệu đồng.',
      pedagogicalTip: 'Đừng quên trừ chi phí cố định $10$ triệu đồng trong $C(x)$ khi tính $L(100)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d19-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Tọa độ vị trí máy bay trong không gian $Oxyz$',
      prompt:
        'Ở một sân bay, vị trí của máy bay được xác định bởi điểm $M$ trong không gian $Oxyz$ (như hình vẽ). Gọi $H$ là hình chiếu vuông góc của $M(a; b; c)$ xuống mặt phẳng $(Oxy)$. Cho biết $OM = 50$, $(\\vec{i}, \\overrightarrow{OH}) = 64^\\circ$, $(\\overrightarrow{OH}, \\overrightarrow{OM}) = 48^\\circ$. Tìm $S = a + b + c$ (kết quả làm tròn đến hàng phần mười).',
      imageUrl: '/assets/ck1-figures/ck1_d19_p3_q3.png',
      acceptableAnswers: ['81.9', '81,9'],
      explanation:
        'Từ hình vẽ, điểm $M(a; b; c)$ có $a, b, c > 0$. Trong tam giác vuông $OHM$ vuông tại $H$: $c = MH = OM \\sin 48^\\circ = 50 \\sin 48^\\circ \\approx 37,157$ và $OH = OM \\cos 48^\\circ = 50 \\cos 48^\\circ \\approx 33,457$. Chiếu $H$ xuống $Ox, Oy$: $a = OH \\cos 64^\\circ = 50 \\cos 48^\\circ \\cos 64^\\circ \\approx 14,666$, $b = OH \\sin 64^\\circ = 50 \\cos 48^\\circ \\sin 64^\\circ \\approx 30,071$. Suy ra $S = a + b + c \\approx 81,894 \\approx 81,9$.',
      pedagogicalTip: 'Giữ nguyên biểu thức lượng giác chính xác cho đến phép cộng cuối cùng rồi mới làm tròn đến hàng phần mười.',
      points: 0.5,
    },
    {
      id: 'ck1-d19-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Chuyển động thẳng đều của máy bay trong không gian $Oxyz$',
      prompt:
        'Tại một sân bay, để theo dõi và định vị máy bay, người ta thiết lập một hệ trục tọa độ $Oxyz$ với gốc tọa độ $O$ đặt tại chân của đài kiểm soát không lưu, mặt phẳng $(Oxy)$ trùng với mặt đất, trục $Oz$ hướng thẳng đứng lên trời (đơn vị đo trên mỗi trục tọa độ là $100\\text{ m}$). Một máy bay đang bay trên quỹ đạo là một đường thẳng với vận tốc và hướng bay không đổi. Tại thời điểm ban đầu, máy bay được ghi nhận ở vị trí $A$ có tọa độ $(50; 10; 100)$. Sau $30$ giây, độ cao của máy bay so với mặt đất tăng thêm $1\\,800\\text{ m}$. Hỏi sau $70$ giây tiếp theo, khoảng cách từ chân của đài kiểm soát không lưu tới máy bay là bao nhiêu kilômét? Biết rằng trong suốt quá trình bay này, máy bay có đi qua điểm $B$ có tọa độ $(20; 70; 106)$. (Kết quả làm tròn đến hàng phần mười).',
      acceptableAnswers: ['67.8', '67,8'],
      unit: 'km',
      explanation:
        'Đơn vị trên mỗi trục là $100\\text{ m} = 0,1\\text{ km}$. Vectơ chỉ phương chuyển động là $\\overrightarrow{AB} = (-30; 60; 6)$, có cao độ tăng $6$ đơn vị (ứng với $600\\text{ m}$). Sau $30$ giây, độ cao tăng $1\\,800\\text{ m} = 18$ đơn vị $= 3 \\cdot 6$, suy ra vận tốc theo cao độ là $0,6$ đơn vị/giây, tức mỗi giây máy bay dời thêm $\\vec{v} = \\dfrac{1}{10}\\overrightarrow{AB} = (-3; 6; 0,6)$. Sau tổng cộng $30 + 70 = 100$ giây, máy bay ở vị trí $M = A + 100\\vec{v} = (50 - 300; 10 + 600; 100 + 60) = (-250; 610; 160)$. Khoảng cách $OM = \\sqrt{(-250)^2 + 610^2 + 160^2} = \\sqrt{460200} \\approx 678,38$ đơn vị $\\approx 67,838\\text{ km} \\approx 67,8\\text{ km}$.',
      pedagogicalTip: 'Chú ý tổng thời gian là $30 + 70 = 100$ giây và nhớ đổi đơn vị cuối cùng từ $100\\text{ m}$ sang $\\text{km}$ (nhân $0,1$).',
      points: 0.5,
    },
    {
      id: 'ck1-d19-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Ghép nhóm số liệu và tính độ lệch chuẩn',
      prompt:
        'Thống kê lượng khách du lịch đến tỉnh $A$ từ năm $2007$ đến năm $2023$ cho kết quả như sau (đơn vị: triệu người):\n[BẢNG_TOÁN]\n$3,4$ | $4,2$ | $5,0$ | $5,4$ | $6,2$ | $7$ | $7,5$ | $7,5$ | $7,8$\n$8,3$ | $9,87$ | $12,2$ | $14$ | $8,4$ | $4,4$ | $9,5$ | $15,5$ | \n[/BẢNG_TOÁN]\nGhép nhóm dãy số liệu trên thành các nhóm có độ dài bằng nhau với nhóm đầu tiên là $[1; 5)$. Độ lệch chuẩn của mẫu số liệu ghép nhóm là bao nhiêu (làm tròn đến hàng phần mười)?',
      acceptableAnswers: ['3.5', '3,5'],
      explanation:
        'Dãy gồm $n = 17$ giá trị, giá trị lớn nhất là $15,5$. Ghép thành $4$ nhóm độ dài $4$: $[1; 5)$ có $3$ giá trị ($3,4; 4,2; 4,4$); $[5; 9)$ có $9$ giá trị ($5,0; 5,4; 6,2; 7; 7,5; 7,5; 7,8; 8,3; 8,4$); $[9; 13)$ có $3$ giá trị ($9,5; 9,87; 12,2$); $[13; 17)$ có $2$ giá trị ($14; 15,5$). Giá trị đại diện lần lượt là $3; 7; 11; 15$. Ta có $\\bar{x} = \\dfrac{3\\cdot 3 + 9\\cdot 7 + 3\\cdot 11 + 2\\cdot 15}{17} = \\dfrac{135}{17} \\approx 7,9412$, $s^2 = \\dfrac{3\\cdot 9 + 9\\cdot 49 + 3\\cdot 121 + 2\\cdot 225}{17} - \\left(\\dfrac{135}{17}\\right)^2 = \\dfrac{1281}{17} - \\dfrac{18225}{289} = \\dfrac{3552}{289} \\approx 12,2907 \\Rightarrow s \\approx 3,5058 \\approx 3,5$.',
      pedagogicalTip: 'Đếm cẩn thận giá trị $5,0$ thuộc nhóm $[5; 9)$ chứ không thuộc $[1; 5)$, và kiểm tra tổng tần số $3 + 9 + 3 + 2 = 17$.',
      points: 0.5,
    },
    {
      id: 'ck1-d19-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Khoảng tứ phân vị từ biểu đồ lượng mưa',
      prompt:
        'Hình 3.1 là biểu đồ biểu diễn lượng mưa trung bình của các tháng trong năm ở thành phố $A$. Xác định khoảng tứ phân vị của mẫu số liệu (làm tròn kết quả đến hàng đơn vị).',
      imageUrl: '/assets/ck1-figures/ck1_d19_p3_q6.png',
      acceptableAnswers: ['225'],
      unit: 'mm',
      explanation:
        'Đọc lượng mưa trung bình $12$ tháng từ biểu đồ (đơn vị mm): tháng I đến XII lần lượt là $20; 40; 50; 80; 130; 210; 260; 310; 340; 290; 170; 50$. Sắp xếp theo thứ tự không giảm: $20; 40; 50; 50; 80; 130; 170; 210; 260; 290; 310; 340$. Tứ phân vị thứ nhất $Q_1 = \\dfrac{50 + 50}{2} = 50$, tứ phân vị thứ ba $Q_3 = \\dfrac{260 + 290}{2} = 275$. Vậy khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 275 - 50 = 225$.',
      pedagogicalTip: 'Mỗi ô nhỏ trên trục tung ứng với $10\\text{ mm}$; nhớ sắp xếp $12$ giá trị theo thứ tự tăng dần trước khi tìm $Q_1, Q_3$.',
      points: 0.5,
    },
  ],
  part4: [],
};

export const DE_CK1_20: ExamSet = {
  id: 'de-ck1-20',
  title: 'Đề ôn CK1 20',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Mã đề 1210 (Chuẩn cấu trúc GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 20 (Mã đề 1210) gồm 22 câu hỏi chuẩn cấu trúc 3 phần Bộ GD&ĐT 2025 kèm đầy đủ hình vẽ và bảng số liệu từ đề gốc: Phần I (12 câu trắc nghiệm nhiều phương án - 3,0đ), Phần II (4 câu trắc nghiệm Đúng/Sai - 4,0đ), Phần III (6 câu trả lời ngắn - 3,0đ).',
  part1: [
    {
      id: 'ck1-d20-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu khi đạo hàm không âm trên $\\mathbb{R}$',
      prompt: 'Cho hàm số $y = f(x)$ xác định trên $\\mathbb{R}$ và có đạo hàm $f\'(x) = (x - 1)^2$. Khẳng định nào dưới đây đúng?',
      options: [
        { key: 'A', content: 'Hàm số $y = f(x)$ đồng biến trên khoảng $(-\\infty; 1)$ và nghịch biến trên khoảng $(1; +\\infty)$.' },
        { key: 'B', content: 'Hàm số $y = f(x)$ nghịch biến trên khoảng $(-\\infty; 1)$ và đồng biến trên khoảng $(1; +\\infty)$.' },
        { key: 'C', content: 'Hàm số $y = f(x)$ đồng biến trên $\\mathbb{R}$.' },
        { key: 'D', content: 'Hàm số $y = f(x)$ nghịch biến trên $\\mathbb{R}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $f\'(x) = (x - 1)^2 \\ge 0, \\forall x \\in \\mathbb{R}$ và $f\'(x) = 0$ chỉ tại một điểm hữu hạn $x = 1$. Do đó hàm số đồng biến trên $\\mathbb{R}$. Chọn C.',
      pedagogicalTip: 'Đạo hàm $\\ge 0$ trên $\\mathbb{R}$ và chỉ bằng $0$ tại hữu hạn điểm thì hàm số đồng biến trên toàn bộ $\\mathbb{R}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Giá trị nhỏ nhất của hàm phân thức bậc nhất trên đoạn',
      prompt: 'Giá trị nhỏ nhất của hàm số $f(x) = \\dfrac{-2x + 3}{x + 1}$ trên đoạn $[1; 4]$ bằng',
      options: [
        { key: 'A', content: '$-\\dfrac{1}{2}$.' },
        { key: 'B', content: '$\\dfrac{1}{2}$.' },
        { key: 'C', content: '$-1$.' },
        { key: 'D', content: '$1$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $f\'(x) = \\dfrac{-2\\cdot 1 - 3\\cdot 1}{(x + 1)^2} = \\dfrac{-5}{(x + 1)^2} < 0, \\forall x \\in [1; 4]$. Hàm số nghịch biến trên $[1; 4]$ nên $\\min\\limits_{[1; 4]} f(x) = f(4) = \\dfrac{-8 + 3}{4 + 1} = -1$. Chọn C.',
      pedagogicalTip: 'Hàm nhất biến $y = \\dfrac{ax + b}{cx + d}$ liên tục trên đoạn $[\\alpha; \\beta]$ luôn đạt GTLN và GTNN tại hai đầu mút.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Tổng số đường tiệm cận đứng và ngang của đồ thị hàm phân thức',
      prompt: 'Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x + 3}{x^2 - 9}$ là bao nhiêu?',
      options: [
        { key: 'A', content: '$2$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$3$.' },
        { key: 'D', content: '$0$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Mẫu số $x^2 - 9 = 0 \\Leftrightarrow x = \\pm 3$, và tại $x = \\pm 3$ tử số $2x + 3 \\neq 0$, nên đồ thị có $2$ đường tiệm cận đứng là $x = 3$ và $x = -3$. Ngoài ra $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{2x + 3}{x^2 - 9} = 0$ nên có $1$ đường tiệm cận ngang là $y = 0$. Tổng cộng có $3$ đường tiệm cận. Chọn C.',
      pedagogicalTip: 'Luôn kiểm tra nghiệm của mẫu có làm tử bằng $0$ hay không trước khi kết luận tiệm cận đứng.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Nhận dạng hàm số bậc ba từ bảng biến thiên',
      prompt: 'Bảng biến thiên sau đây là của hàm số nào trong các hàm số sau?',
      imageUrl: '/assets/ck1-figures/ck1_d20_p1_q4.png',
      options: [
        { key: 'A', content: '$y = -x^3 + 6x^2 - 9x$.' },
        { key: 'B', content: '$y = x^3 - 6x^2 - 9x - 4$.' },
        { key: 'C', content: '$y = x^3 - 6x^2 + 9x$.' },
        { key: 'D', content: '$y = -x^3 + 6x^2 + 9x - 4$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Từ bảng biến thiên: $\\lim\\limits_{x \\to +\\infty} y = -\\infty$ nên hệ số bậc ba $a < 0$ (loại B, C). Hàm số đạt cực tiểu tại $(1; -4)$ và cực đại tại $(3; 0)$. Kiểm tra A: $y = -x^3 + 6x^2 - 9x \\Rightarrow y(1) = -4, y(3) = 0$ và $y\' = -3x^2 + 12x - 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$. Chọn A.',
      pedagogicalTip: 'Nhìn dấu của $f\'(x)$ ở khoảng $(3; +\\infty)$ âm suy ra ngay $a < 0$, rồi thử $y(3) = 0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Quy tắc hình hộp trong không gian',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Vectơ $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{CC\'}$ bằng',
      options: [
        { key: 'A', content: '$\\overrightarrow{B\'D}$.' },
        { key: 'B', content: '$\\overrightarrow{BD\'}$.' },
        { key: 'C', content: '$\\overrightarrow{BC\'}$.' },
        { key: 'D', content: '$\\overrightarrow{BD}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Vì $\\overrightarrow{CC\'} = \\overrightarrow{BB\'}$ nên theo quy tắc hình hộp ta có $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{CC\'} = \\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'} = \\overrightarrow{BD\'}$. Chọn B.',
      pedagogicalTip: 'Đưa các cạnh bên về cùng gốc $B$ bằng cách thay $\\overrightarrow{CC\'} = \\overrightarrow{BB\'}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Hai vectơ bằng nhau trong hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$, vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?',
      options: [
        { key: 'A', content: '$\\overrightarrow{B\'A\'}$.' },
        { key: 'B', content: '$\\overrightarrow{D\'C\'}$.' },
        { key: 'C', content: '$\\overrightarrow{BA}$.' },
        { key: 'D', content: '$\\overrightarrow{CD}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $\\overrightarrow{AB} = \\overrightarrow{DC} = \\overrightarrow{A\'B\'} = \\overrightarrow{D\'C\'}$. Chọn B.',
      pedagogicalTip: 'Các vectơ bằng $\\overrightarrow{AB}$ phải có hướng đi từ mặt $(ADD\'A\')$ sang mặt $(BCC\'B\')$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Tổng ba vectơ cạnh chung đỉnh của hình hộp',
      prompt: 'Cho hình hộp $ABCD.EFGH$. Tổng ba vectơ $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AE}$ bằng',
      imageUrl: '/assets/ck1-figures/ck1_d20_p1_q7.png',
      options: [
        { key: 'A', content: '$\\overrightarrow{AH}$.' },
        { key: 'B', content: '$\\overrightarrow{AC}$.' },
        { key: 'C', content: '$\\overrightarrow{AG}$.' },
        { key: 'D', content: '$\\overrightarrow{AF}$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Theo quy tắc hình hộp tại đỉnh $A$, tổng ba vectơ $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AE}$ bằng vectơ đường chéo $\\overrightarrow{AG}$. Chọn C.',
      pedagogicalTip: 'Đỉnh đối diện với $A$ qua tâm hình hộp $ABCD.EFGH$ là $G$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ của điểm từ biểu diễn vectơ đơn vị',
      prompt: 'Trong không gian $Oxyz$, cho $\\overrightarrow{OM} = 2\\vec{i} - 3\\vec{k}$. Tọa độ của điểm $M$ là',
      options: [
        { key: 'A', content: '$(2; 1; -3)$.' },
        { key: 'B', content: '$(2; -3; 0)$.' },
        { key: 'C', content: '$(2; 0; -3)$.' },
        { key: 'D', content: '$(2; 1; 0)$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ta có $\\overrightarrow{OM} = 2\\vec{i} + 0\\vec{j} - 3\\vec{k}$, suy ra $M(2; 0; -3)$. Chọn C.',
      pedagogicalTip: 'Khi biểu thức không có $\\vec{j}$ thì tung độ $y_M = 0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Hình chiếu vuông góc của điểm lên mặt phẳng tọa độ',
      prompt: 'Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(1; 2; -4)$ trên mặt phẳng $(Oxy)$ là điểm có tọa độ',
      options: [
        { key: 'A', content: '$(1; 2; -4)$.' },
        { key: 'B', content: '$(0; 2; -4)$.' },
        { key: 'C', content: '$(1; 0; -4)$.' },
        { key: 'D', content: '$(1; 2; 0)$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Hình chiếu vuông góc của $M(x_0; y_0; z_0)$ lên mặt phẳng $(Oxy)$ có tọa độ $(x_0; y_0; 0)$, tức là $(1; 2; 0)$. Chọn D.',
      pedagogicalTip: 'Chiếu lên mặt phẳng $(Oxy)$ thì giữ nguyên $x, y$ và cho $z = 0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Tích vô hướng biểu thức vectơ trong không gian',
      prompt: 'Cho véc-tơ $\\vec{a} = (1; 2; 3)$, $\\vec{b} = (-2; -1; 2)$. Khi đó, tích vô hướng $(\\vec{a} + \\vec{b}) \\cdot \\vec{b}$ bằng',
      options: [
        { key: 'A', content: '$-11$.' },
        { key: 'B', content: '$-7$.' },
        { key: 'C', content: '$7$.' },
        { key: 'D', content: '$11$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Ta có $\\vec{a} + \\vec{b} = (1 - 2; 2 - 1; 3 + 2) = (-1; 1; 5)$. Suy ra $(\\vec{a} + \\vec{b}) \\cdot \\vec{b} = (-1)(-2) + 1(-1) + 5\\cdot 2 = 2 - 1 + 10 = 11$. Chọn D.',
      pedagogicalTip: 'Tính tọa độ $\\vec{a} + \\vec{b}$ trước rồi mới nhân vô hướng với $\\vec{b}$ để hạn chế nhầm dấu.',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Thầy Dũng khảo sát chiều cao của $52$ học sinh khối $12$ của một trường THPT thu được mẫu số liệu ghép nhóm sau:\n[BẢNG_TOÁN]\nKhoảng chiều cao (cm) | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$ | $[175; 180)$\nSố học sinh | $7$ | $14$ | $10$ | $12$ | $9$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm này là',
      options: [
        { key: 'A', content: '$25$.' },
        { key: 'B', content: '$24$.' },
        { key: 'C', content: '$7$.' },
        { key: 'D', content: '$20$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Cả nhóm đầu tiên $[155; 160)$ và nhóm cuối cùng $[175; 180)$ đều có tần số dương, nên khoảng biến thiên là $R = 180 - 155 = 25$. Chọn A.',
      pedagogicalTip: 'Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu (khi tần số khác $0$).',
      points: 0.25,
    },
    {
      id: 'ck1-d20-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Bảng số liệu ghép nhóm về chiều cao đo được (đơn vị: cm) của $30$ học sinh nam lớp 12A2 đầu năm học 2024 – 2025 của một trường THPT được cho như sau:\n[BẢNG_TOÁN]\nChiều cao | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$\nTần số | $3$ | $7$ | $10$ | $7$ | $3$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên.',
      options: [
        { key: 'A', content: '$\\dfrac{\\sqrt{285}}{3}$.' },
        { key: 'B', content: '$\\dfrac{\\sqrt{287}}{3}$.' },
        { key: 'C', content: '$4\\sqrt{2}$.' },
        { key: 'D', content: '$\\sqrt{71}$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Bảng tần số đối xứng quanh nhóm $[160; 165)$ nên số trung bình là $\\bar{x} = 162,5$. Các độ lệch $c_i - \\bar{x}$ lần lượt là $-10; -5; 0; 5; 10$. Phương sai $s^2 = \\dfrac{3\\cdot(-10)^2 + 7\\cdot(-5)^2 + 10\\cdot 0^2 + 7\\cdot 5^2 + 3\\cdot 10^2}{30} = \\dfrac{950}{30} = \\dfrac{95}{3}$. Do đó độ lệch chuẩn $s = \\sqrt{\\dfrac{95}{3}} = \\dfrac{\\sqrt{285}}{3}$. Chọn A.',
      pedagogicalTip: 'Khi bảng tần số đối xứng, số trung bình chính là trung điểm của nhóm ở giữa, giúp tính nhanh $s^2$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d20-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Cực trị của hàm số chứa căn thức',
      prompt: 'Cho hàm số $y = \\sqrt{x^2 + 1}$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Hàm số cực đại tại $x = 0$',
          isCorrect: false,
          explanation:
            'Ta có $y\' = \\dfrac{x}{\\sqrt{x^2 + 1}} = 0 \\Leftrightarrow x = 0$. Đạo hàm đổi dấu từ âm sang dương qua $x = 0$ nên hàm số đạt cực tiểu (không phải cực đại) tại $x = 0$. Mệnh đề **sai**.',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Hàm số không có cực trị',
          isCorrect: false,
          explanation:
            'Hàm số có $1$ điểm cực tiểu là $x = 0$, nên mệnh đề "không có cực trị" là **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Hàm số đạt cực tiểu tại $x = 0$',
          isCorrect: true,
          explanation:
            'Vì $y\' < 0$ với $x < 0$ và $y\' > 0$ với $x > 0$ nên hàm số đạt cực tiểu tại $x = 0$ với $y_{\\text{CT}} = 1$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Hàm số có hai điểm cực trị',
          isCorrect: false,
          explanation:
            'Phương trình $y\' = 0$ chỉ có duy nhất $1$ nghiệm $x = 0$, nên hàm số chỉ có $1$ điểm cực trị. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Nhận xét nhanh $y = \\sqrt{x^2 + 1} \\ge 1 = y(0)$ với mọi $x \\in \\mathbb{R}$, nên $x = 0$ là điểm cực tiểu duy nhất.',
    },
    {
      id: 'ck1-d20-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Quan hệ độ dài, trung điểm, vuông góc và song song trong $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho $4$ điểm $A(1; 2; 0)$, $B(5; 1; 4)$, $C(7; -2; -2)$, $D(3; m; 2)$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Độ dài đoạn $AB$ lớn hơn độ dài đoạn $AC$',
          isCorrect: false,
          explanation:
            'Ta có $\\overrightarrow{AB} = (4; -1; 4) \\Rightarrow AB = \\sqrt{16 + 1 + 16} = \\sqrt{33}$; $\\overrightarrow{AC} = (6; -4; -2) \\Rightarrow AC = \\sqrt{36 + 16 + 4} = \\sqrt{56}$. Vì $\\sqrt{33} < \\sqrt{56}$ nên $AB < AC$. Mệnh đề **sai**.',
        },
        {
          id: 'b',
          label: 'b',
          statement: '$m = \\dfrac{3}{2}$ thì $D$ là trung điểm của $AB$',
          isCorrect: true,
          explanation:
            'Trung điểm của $AB$ có tọa độ $\\left(\\dfrac{1 + 5}{2}; \\dfrac{2 + 1}{2}; \\dfrac{0 + 4}{2}\\right) = \\left(3; \\dfrac{3}{2}; 2\\right)$. Do đó khi $m = \\dfrac{3}{2}$ thì $D$ là trung điểm $AB$ (**đúng**).',
        },
        {
          id: 'c',
          label: 'c',
          statement: '$m = 5$ thì $AB \\perp AD$',
          isCorrect: false,
          explanation:
            'Ta có $\\overrightarrow{AB} = (4; -1; 4)$ và $\\overrightarrow{AD} = (2; m - 2; 2)$. Điều kiện $AB \\perp AD \\Leftrightarrow \\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0 \\Leftrightarrow 8 - (m - 2) + 8 = 0 \\Leftrightarrow m = 18 \\neq 5$. Mệnh đề **sai**.',
        },
        {
          id: 'd',
          label: 'd',
          statement: '$m = -1$ thì $AB \\parallel CD$',
          isCorrect: false,
          explanation:
            'Ta có $\\overrightarrow{AB} = (4; -1; 4)$ và $\\overrightarrow{CD} = (-4; m + 2; 4)$. Tỉ số hoành độ là $\\dfrac{4}{-4} = -1$, trong khi tỉ số cao độ là $\\dfrac{4}{4} = 1 \\neq -1$, nên $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ không bao giờ cùng phương với mọi $m$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Khi xét song song hai vectơ, kiểm tra tỉ số cả ba tọa độ tương ứng — chỉ cần hai tỉ số khác nhau là kết luận ngay không cùng phương.',
    },
    {
      id: 'ck1-d20-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Các phép toán tọa độ vectơ trong không gian $Oxyz$',
      prompt: 'Trong không gian $Oxyz$, cho các véc-tơ $\\vec{a} = (-2; 3; 1)$, $\\vec{b} = (1; -1; 2)$, $\\vec{c} = (-7; 9; -4)$.',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: '$2\\vec{a} = (-4; 6; 2)$',
          isCorrect: true,
          explanation:
            'Ta có $2\\vec{a} = 2(-2; 3; 1) = (-4; 6; 2)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: '$\\vec{a} + 2\\vec{b} = (0; 1; 3)$',
          isCorrect: false,
          explanation:
            'Ta có $\\vec{a} + 2\\vec{b} = (-2 + 2; 3 - 2; 1 + 4) = (0; 1; 5) \\neq (0; 1; 3)$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: '$\\vec{c} = 2\\vec{a} - 3\\vec{b}$',
          isCorrect: true,
          explanation:
            'Ta có $2\\vec{a} - 3\\vec{b} = (-4 - 3; 6 + 3; 2 - 6) = (-7; 9; -4) = \\vec{c}$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: '$\\vec{a} \\cdot \\vec{b} = 7$',
          isCorrect: false,
          explanation:
            'Ta có $\\vec{a} \\cdot \\vec{b} = (-2)\\cdot 1 + 3\\cdot(-1) + 1\\cdot 2 = -2 - 3 + 2 = -3 \\neq 7$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Kiểm tra đủ cả ba tọa độ $x, y, z$ vì lỗi bẫy thường nằm ở cao độ $z$.',
    },
    {
      id: 'ck1-d20-p2-q4',
      part: 'part2',
      number: 4,
      topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm về nhịp tim',
      prompt:
        'Nhịp tim lúc nghỉ (đơn vị: lần/phút) của $40$ vận động viên được ghi lại như sau:\n[BẢNG_TOÁN]\nNhịp tim | $[45; 50)$ | $[50; 55)$ | $[55; 60)$ | $[60; 65)$ | $[65; 70)$\nSố vận động viên | $2$ | $6$ | $12$ | $14$ | $6$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'a',
          label: 'a',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[55; 60)$',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{n}{4} = \\dfrac{40}{4} = 10$. Tần số tích lũy đến hết nhóm $[50; 55)$ là $2 + 6 = 8 < 10$, đến hết nhóm $[55; 60)$ là $20 \\ge 10$, nên $Q_1 \\in [55; 60)$ (**đúng**).',
        },
        {
          id: 'b',
          label: 'b',
          statement: 'Khoảng biến thiên của mẫu số liệu bằng $20$',
          isCorrect: false,
          explanation:
            'Khoảng biến thiên là $R = 70 - 45 = 25 \\neq 20$. Mệnh đề **sai**.',
        },
        {
          id: 'c',
          label: 'c',
          statement: 'Số trung bình của mẫu số liệu bằng $59,5$',
          isCorrect: true,
          explanation:
            'Với các giá trị đại diện $47,5; 52,5; 57,5; 62,5; 67,5$, ta có $\\bar{x} = \\dfrac{2\\cdot 47,5 + 6\\cdot 52,5 + 12\\cdot 57,5 + 14\\cdot 62,5 + 6\\cdot 67,5}{40} = \\dfrac{2380}{40} = 59,5$ (**đúng**).',
        },
        {
          id: 'd',
          label: 'd',
          statement: 'Độ lệch chuẩn của mẫu số liệu xấp xỉ $28,5$',
          isCorrect: false,
          explanation:
            'Phương sai $s^2 = 28,5$, còn độ lệch chuẩn là $s = \\sqrt{28,5} \\approx 5,34 \\neq 28,5$. Mệnh đề **sai**.',
        },
      ],
      pedagogicalTip: 'Cảnh giác bẫy kinh điển ở ý d): $28,5$ là phương sai $s^2$, phải lấy căn bậc hai mới ra độ lệch chuẩn $s$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d20-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tối ưu hóa sản lượng sản xuất trong tháng',
      prompt:
        'Một nhà máy dự định sản xuất không quá $200$ sản phẩm trong mỗi tháng. Chi phí sản xuất $x$ sản phẩm ($1 \\le x \\le 200$) được cho bởi hàm chi phí $C(x) = 20\\,000 + 800x - 3,6x^2 + 0,004x^3$ (nghìn đồng). Biết giá bán của mỗi sản phẩm là một hàm số phụ thuộc vào số lượng sản phẩm $x$ và được cho bởi công thức $p(x) = 2\\,000 - 9x$ (nghìn đồng). Hỏi mỗi tháng nhà máy sản xuất bao nhiêu sản phẩm để lợi nhuận thu được là lớn nhất? Biết rằng kết quả khảo sát thị trường cho thấy sản phẩm sản xuất ra sẽ được tiêu thụ hết.',
      acceptableAnswers: ['100'],
      unit: 'sản phẩm',
      explanation:
        'Doanh thu là $R(x) = x \\cdot p(x) = 2000x - 9x^2$. Hàm lợi nhuận là $L(x) = R(x) - C(x) = -0,004x^3 - 5,4x^2 + 1200x - 20000$ trên $[1; 200]$. Đạo hàm $L\'(x) = -0,012x^2 - 10,8x + 1200 = 0 \\Leftrightarrow x^2 + 900x - 100000 = 0 \\Leftrightarrow x = 100 \\in [1; 200]$ (loại $x = -1000$). Vì $L\'(x)$ đổi dấu từ dương sang âm qua $x = 100$ nên lợi nhuận lớn nhất khi sản xuất $100$ sản phẩm.',
      pedagogicalTip: 'Đừng quên nhân $x$ với giá bán đơn vị $p(x)$ để lập hàm doanh thu $R(x) = x\\cdot p(x)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d20-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Tối ưu hóa lợi nhuận sau thuế thu nhập đặc biệt',
      prompt:
        'Một doanh nghiệp dự định sản xuất một loại áo khoác mùa đông cao cấp với định mức tối đa $400$ chiếc. Do thị trường có tính cạnh tranh, nếu doanh nghiệp sản xuất và bán ra $x$ chiếc áo ($10 \\le x \\le 400$) thì giá bán của mỗi chiếc áo sẽ giảm dần theo số lượng để kích cầu, được xác định bởi công thức: $$P(x) = 2400 - 0,6x \\text{ (nghìn đồng/chiếc)}$$ Biết rằng chi phí sản xuất bình quân cho một chiếc áo bao gồm chi phí nguyên vật liệu cố định và chi phí vận hành máy móc tăng dần theo quy mô, được mô hình hóa bởi hàm số: $$G(x) = 0,03x^2 - 15,6x + 1440 + \\dfrac{36000}{x} \\text{ (nghìn đồng/chiếc)}$$ Ngoài ra, nếu tổng lợi nhuận của doanh nghiệp vượt quá $100$ triệu đồng, doanh nghiệp phải nộp thuế thu nhập đặc biệt bằng $10\\%$ cho phần lợi nhuận vượt quá $100$ triệu đồng đó. Hỏi doanh nghiệp có thể thu về lợi nhuận sau thuế lớn nhất bằng bao nhiêu triệu đồng (làm tròn kết quả đến hàng đơn vị)?',
      acceptableAnswers: ['779'],
      unit: 'triệu đồng',
      explanation:
        'Tổng lợi nhuận trước thuế (tính theo nghìn đồng) là $L(x) = x[P(x) - G(x)] = -0,03x^3 + 15x^2 + 960x - 36000$ với $x \\in [10; 400]$. Đạo hàm $L\'(x) = -0,09x^2 + 30x + 960 = 0 \\Leftrightarrow 3x^2 - 1000x - 32000 = 0 \\Rightarrow x = \\dfrac{1000 + \\sqrt{1384000}}{6} \\approx 362,74$. Với số áo nguyên $x = 363$, lợi nhuận trước thuế lớn nhất là $L(363) = 854\\,049,81$ nghìn đồng $\\approx 854,05$ triệu đồng (lớn hơn $100$ triệu đồng). Vì hàm lợi nhuận sau thuế đồng biến theo lợi nhuận trước thuế nên lợi nhuận sau thuế lớn nhất là $100 + 0,9\\cdot(854,05 - 100) = 778,645 \\approx 779$ triệu đồng.',
      pedagogicalTip: 'Chú ý thuế $10\\%$ chỉ đánh trên phần lợi nhuận vượt quá $100$ triệu đồng, không phải toàn bộ lợi nhuận.',
      points: 0.5,
    },
    {
      id: 'ck1-d20-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Chuyển động của máy bay không người lái trong không gian $Oxyz$',
      prompt:
        'Trong không gian với một hệ trục tọa độ cho trước (đơn vị đo lấy theo km), một ra-đa phát hiện một máy bay không người lái tại điểm $A(800; 500; 7)$. Từ điểm $A$, máy bay này di chuyển với vận tốc và hướng không đổi đến điểm $B(940; 550; 8)$ trong $10$ phút để tiếp cận mục tiêu. Sau khi đến $B$, máy bay nhanh chóng quay bay ngược từ $B$ về $A$ để trở lại căn cứ $C(a; b; c)$ với vận tốc như lúc ban đầu. Biết rằng trong hành trình quay về, máy bay này cũng không đổi hướng thì sau $30$ phút, máy bay đã về căn cứ $C$. Hãy xác định $T = 3a + 2b + c - 339$.',
      acceptableAnswers: ['2026'],
      explanation:
        'Từ $A$ đến $B$ hết $10$ phút với độ dời $\\overrightarrow{AB} = (140; 50; 1)$. Khi quay ngược hướng từ $B$ về $A$ với cùng tốc độ trong $30$ phút (gấp $3$ lần thời gian đi), độ dời là $\\overrightarrow{BC} = -3\\overrightarrow{AB} = (-420; -150; -3)$. Suy ra tọa độ căn cứ $C$ là: $a = 940 - 420 = 520$, $b = 550 - 150 = 400$, $c = 8 - 3 = 5$. Vậy $T = 3\\cdot 520 + 2\\cdot 400 + 5 - 339 = 1560 + 800 + 5 - 339 = 2026$.',
      pedagogicalTip: 'Vì thời gian quay về gấp $3$ lần thời gian đi với cùng tốc độ và ngược hướng nên $\\overrightarrow{BC} = -3\\overrightarrow{AB}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d20-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tọa độ vectơ trong mô hình phòng học hình hộp chữ nhật',
      prompt:
        'Một phòng học có dạng hình hộp chữ nhật $OABC.O\'A\'B\'C\'$ với chiều dài $OA = 8\\text{ m}$, chiều rộng $OC = 6\\text{ m}$ và chiều cao $OO\' = 3,6\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ (điểm $A$ thuộc tia $Ox$, điểm $C$ thuộc tia $Oy$, điểm $O\'$ thuộc tia $Oz$, đơn vị trên mỗi trục là mét). Một bóng đèn $L$ được treo bằng một sợi dây thẳng đứng dài $0,6\\text{ m}$ có đầu dây gắn tại tâm $I$ của trần nhà $O\'A\'B\'C\'$. Một camera an ninh được gắn tại góc trần $B\'$. Gọi $\\vec{u} = (a; b; c)$ là tọa độ của vectơ $\\overrightarrow{B\'L}$ (vectơ có điểm đầu là camera, điểm cuối là bóng đèn). Tính $a + b + c$.',
      imageUrl: '/assets/ck1-figures/ck1_d20_p3_q4.png',
      acceptableAnswers: ['-7.6', '-7,6'],
      explanation:
        'Ta có $A(8; 0; 0)$, $C(0; 6; 0)$, $O\'(0; 0; 3,6)$, suy ra góc trần $B\'(8; 6; 3,6)$ và tâm trần nhà $I(4; 3; 3,6)$. Bóng đèn $L$ treo thẳng đứng dưới $I$ một đoạn $0,6\\text{ m}$ nên $L(4; 3; 3)$. Do đó $\\overrightarrow{B\'L} = (4 - 8; 3 - 6; 3 - 3,6) = (-4; -3; -0,6)$. Suy ra $a + b + c = -4 - 3 - 0,6 = -7,6$.',
      pedagogicalTip: 'Chú ý thứ tự điểm đầu là $B\'$ và điểm cuối là $L$: $\\overrightarrow{B\'L} = L - B\'$, đừng lấy ngược dấu.',
      points: 0.5,
    },
    {
      id: 'ck1-d20-p3-q5',
      part: 'part3',
      number: 5,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm thời gian dùng pin',
      prompt:
        'Kết quả khảo sát thời gian sử dụng liên tục (đơn vị: giờ) từ lúc sạc đầy cho đến khi hết của pin một số máy vi tính cùng loại được thống kê ở bảng sau\n[BẢNG_TOÁN]\nThời gian sử dụng | $[7,2; 7,4)$ | $[7,4; 7,6)$ | $[7,6; 7,8)$ | $[7,8; 8,0)$\nSố máy | $2$ | $4$ | $7$ | $6$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).',
      acceptableAnswers: ['0.19', '0,19'],
      unit: 'giờ',
      explanation:
        'Cỡ mẫu $n = 2 + 4 + 7 + 6 = 19$. Giá trị đại diện của các nhóm lần lượt là $7,3; 7,5; 7,7; 7,9$. Số trung bình $\\bar{x} = \\dfrac{2\\cdot 7,3 + 4\\cdot 7,5 + 7\\cdot 7,7 + 6\\cdot 7,9}{19} = \\dfrac{145,9}{19} \\approx 7,67895$. Phương sai $s^2 = \\dfrac{2\\cdot 7,3^2 + 4\\cdot 7,5^2 + 7\\cdot 7,7^2 + 6\\cdot 7,9^2}{19} - \\bar{x}^2 \\approx 0,0374515$. Độ lệch chuẩn $s = \\sqrt{s^2} \\approx 0,1935 \\approx 0,19$.',
      pedagogicalTip: 'Giữ tối thiểu $5$ chữ số thập phân cho $\\bar{x}$ khi tính phương sai để tránh sai số ở chữ số hàng phần trăm.',
      points: 0.5,
    },
    {
      id: 'ck1-d20-p3-q6',
      part: 'part3',
      number: 6,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm từ biểu đồ tần số',
      prompt:
        'Biểu đồ dưới đây biểu diễn số lượt khách hàng đặt bàn qua hình thức trực tuyến mỗi ngày trong quý III năm $2022$ của một nhà hàng. Cột thứ nhất biểu diễn số ngày có từ $1$ đến dưới $6$ lượt đặt bàn; cột thứ hai biểu diễn số ngày có từ $6$ đến dưới $11$ lượt đặt bàn; ...\nHãy tìm khoảng tứ phân vị của mẫu số liệu ghép nhóm cho bởi biểu đồ trên.',
      imageUrl: '/assets/ck1-figures/ck1_d20_p3_q6.png',
      acceptableAnswers: ['8.5', '8,5'],
      explanation:
        'Từ biểu đồ ta có bảng tần số ghép nhóm: $[1; 6): 14$, $[6; 11): 30$, $[11; 16): 25$, $[16; 21): 18$, $[21; 26): 5$. Cỡ mẫu $n = 14 + 30 + 25 + 18 + 5 = 92$. Với $\\dfrac{n}{4} = 23 \\in (14; 44]$, ta có $Q_1 = 6 + \\dfrac{23 - 14}{30} \\cdot 5 = 7,5$. Với $\\dfrac{3n}{4} = 69$, tần số tích lũy đến hết nhóm $[11; 16)$ là $14 + 30 + 25 = 69$, nên $Q_3 = 11 + \\dfrac{69 - 44}{25} \\cdot 5 = 16$. Vậy khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 16 - 7,5 = 8,5$.',
      pedagogicalTip: 'Khi $\\dfrac{3n}{4}$ rơi đúng bằng tần số tích lũy tại đầu mút giữa hai nhóm kề nhau ($69$), $Q_3$ chính là đầu mút chung $16$.',
      points: 0.5,
    },
  ],
  part4: [],
};
