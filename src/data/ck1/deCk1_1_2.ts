import { ExamSet } from '../../types/exam';

export const DE_CK1_01: ExamSet = {
  id: 'de-ck1-01',
  title: 'Đề ôn CK1 01',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề Minh Họa Số 1 (Chương trình GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 01 gồm 4 phần chuẩn cấu trúc kiểm tra cuối kì 1 Toán 12: Phần I (12 câu trắc nghiệm - 3,0đ), Phần II (3 câu Đúng/Sai - 3,0đ), Phần III (4 câu trả lời ngắn - 2,0đ), Phần IV (2 câu tự luận ghép bước - 2,0đ).',
  part1: [
    {
      id: 'ck1-d1-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Đường tiệm cận ngang của đồ thị hàm số phân thức',
      prompt: 'Đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2026x - 5}{x + 3}$ là',
      options: [
        { key: 'A', content: '$y = -5$.' },
        { key: 'B', content: '$y = 2026$.' },
        { key: 'C', content: '$y = 1$.' },
        { key: 'D', content: '$y = -3$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{2026x - 5}{x + 3} = \\dfrac{2026}{1} = 2026$. Vậy đường tiệm cận ngang của đồ thị hàm số là $y = 2026$.',
      pedagogicalTip:
        'Với hàm số $y = \\dfrac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$), đường tiệm cận ngang luôn là $y = \\dfrac{a}{c}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Đường tiệm cận đứng của đồ thị hàm số phân thức',
      prompt: 'Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{3x + 2027}{x - 2}$ là',
      options: [
        { key: 'A', content: '$x = 3$.' },
        { key: 'B', content: '$x = -2$.' },
        { key: 'C', content: '$x = 2$.' },
        { key: 'D', content: '$y = 3$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Mẫu số $x - 2 = 0 \\Leftrightarrow x = 2$, tại $x = 2$ tử số bằng $3 \\cdot 2 + 2027 = 2033 \\neq 0$ nên $\\lim\\limits_{x \\to 2^+} y = +\\infty$. Vậy tiệm cận đứng là $x = 2$.',
      pedagogicalTip:
        'Tiệm cận đứng có dạng $x = x_0$ là nghiệm của mẫu thức không làm triệt tiêu tử thức.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Tính đơn điệu của hàm số bậc ba',
      prompt: 'Hàm số $y = -x^3 + 6x^2 - 5$ đồng biến trên khoảng nào sau đây?',
      options: [
        { key: 'A', content: '$(0; 4)$.' },
        { key: 'B', content: '$(-\\infty; 0)$.' },
        { key: 'C', content: '$(4; +\\infty)$.' },
        { key: 'D', content: '$(2; 6)$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $y\' = -3x^2 + 12x = -3x(x - 4)$. Suy ra $y\' > 0 \\Leftrightarrow 0 < x < 4$. Vậy hàm số đồng biến trên khoảng $(0; 4)$.',
      pedagogicalTip:
        'Xét dấu tam thức bậc hai $y\' = -3x^2 + 12x$ (hệ số $a = -3 < 0$): trong khoảng hai nghiệm $(0; 4)$ đạo hàm mang dấu dương.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Ứng dụng đạo hàm tìm cực đại tốc độ tăng trưởng',
      prompt:
        'Số lượng vi khuẩn trong một mẻ nuôi cấy sau $t$ giờ được ước tính bởi $N(t) = 500 + 36t^2 - t^3$ với $0 \\le t \\le 36$. Tốc độ tăng trưởng $N\'(t)$ của mẻ vi khuẩn đạt cực đại tại thời điểm',
      options: [
        { key: 'A', content: '$t = 12$ giờ.' },
        { key: 'B', content: '$t = 24$ giờ.' },
        { key: 'C', content: '$t = 18$ giờ.' },
        { key: 'D', content: '$t = 6$ giờ.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Tốc độ tăng trưởng là $v(t) = N\'(t) = 72t - 3t^2$. Ta có $v\'(t) = N\'\'(t) = 72 - 6t = 0 \\Leftrightarrow t = 12$. Vì parabol $v(t)$ có hệ số $a = -3 < 0$ nên $N\'(t)$ đạt cực đại tại $t = 12$ giờ.',
      pedagogicalTip:
        'Đọc kỹ yêu cầu: tìm cực đại của tốc độ tăng trưởng $N\'(t)$ (tức giải $N\'\'(t) = 0$), không phải cực đại của $N(t)$.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Tính chất trọng tâm tam giác bằng vectơ trong không gian',
      prompt:
        'Cho tứ diện $ABCD$. Đặt $\\overrightarrow{AB} = \\vec{a}, \\overrightarrow{AC} = \\vec{b}, \\overrightarrow{AD} = \\vec{c}$. Gọi $G$ là trọng tâm tam giác $BCD$. Đẳng thức nào sau đây đúng?',
      tikzType: 'ck1_d1_p1_q5',
      options: [
        { key: 'A', content: '$\\overrightarrow{AG} = \\dfrac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})$.' },
        { key: 'B', content: '$\\overrightarrow{AG} = \\vec{a} + \\vec{b} + \\vec{c}$.' },
        { key: 'C', content: '$\\overrightarrow{AG} = \\dfrac{1}{2}(\\vec{a} + \\vec{b} + \\vec{c})$.' },
        { key: 'D', content: '$\\overrightarrow{AG} = \\dfrac{1}{4}(\\vec{a} + \\vec{b} + \\vec{c})$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Vì $G$ là trọng tâm tam giác $BCD$ nên với mọi điểm $A$ ta có $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG} \\Rightarrow \\overrightarrow{AG} = \\dfrac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})$.',
      pedagogicalTip:
        'Ghi nhớ quy tắc trọng tâm tam giác $BCD$: $3\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Hai vectơ bằng nhau trong hình hộp',
      prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Vectơ $\\overrightarrow{AD}$ bằng vectơ nào sau đây?',
      tikzType: 'ck1_d1_p1_q6',
      options: [
        { key: 'A', content: '$\\overrightarrow{AA\'}$.' },
        { key: 'B', content: '$\\overrightarrow{BC}$.' },
        { key: 'C', content: '$\\overrightarrow{CB}$.' },
        { key: 'D', content: '$\\overrightarrow{A\'C\'}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Đáy $ABCD$ của hình hộp là hình bình hành nên $AD \\parallel BC$, $AD = BC$ và hai vectơ $\\overrightarrow{AD}, \\overrightarrow{BC}$ cùng hướng. Vậy $\\overrightarrow{AD} = \\overrightarrow{BC}$.',
      pedagogicalTip:
        'Hai vectơ bằng nhau khi và chỉ khi chúng cùng hướng và cùng độ dài.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Phép cộng trừ vectơ trong hình lăng trụ',
      prompt: 'Cho hình lăng trụ $ABC.A\'B\'C\'$. Phát biểu nào sau đây đúng?',
      tikzType: 'ck1_d1_p1_q7',
      options: [
        { key: 'A', content: '$\\overrightarrow{C\'B} = \\overrightarrow{AA\'} + \\overrightarrow{AB} - \\overrightarrow{AC}$.' },
        { key: 'B', content: '$\\overrightarrow{C\'B} = -\\overrightarrow{AA\'} + \\overrightarrow{AB} - \\overrightarrow{AC}$.' },
        { key: 'C', content: '$\\overrightarrow{C\'B} = -\\overrightarrow{AA\'} - \\overrightarrow{AB} + \\overrightarrow{AC}$.' },
        { key: 'D', content: '$\\overrightarrow{C\'B} = \\overrightarrow{AA\'} - \\overrightarrow{AB} + \\overrightarrow{AC}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $\\overrightarrow{C\'B} = \\overrightarrow{C\'C} + \\overrightarrow{CB} = -\\overrightarrow{CC\'} + (\\overrightarrow{AB} - \\overrightarrow{AC}) = -\\overrightarrow{AA\'} + \\overrightarrow{AB} - \\overrightarrow{AC}$.',
      pedagogicalTip:
        'Chèn điểm $C$ rồi dùng $\\overrightarrow{C\'C} = -\\overrightarrow{AA\'}$ và quy tắc hiệu $\\overrightarrow{CB} = \\overrightarrow{AB} - \\overrightarrow{AC}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Tọa độ đỉnh hình bình hành trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho ba điểm $A(1; 2; -1)$, $B(3; 0; 2)$, $C(-2; 4; 1)$. Tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành là',
      options: [
        { key: 'A', content: '$D(4; -2; 4)$.' },
        { key: 'B', content: '$D(-4; 6; -2)$.' },
        { key: 'C', content: '$D(0; 2; 4)$.' },
        { key: 'D', content: '$D(-4; 2; -2)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Tứ giác $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}$. Ta có $\\overrightarrow{AB} = (2; -2; 3)$, suy ra $D = C - \\overrightarrow{AB} = (-2 - 2; 4 - (-2); 1 - 3) = (-4; 6; -2)$.',
      pedagogicalTip:
        'Công thức nhanh cho hình bình hành $ABCD$: tọa độ $D = A + C - B$.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Tuổi thọ (đơn vị: năm) của $25$ cá thể động vật tại một khu bảo tồn được ghi lại như sau:\n[BẢNG_TOÁN]\nTuổi thọ (năm) | $[12; 14)$ | $[14; 16)$ | $[16; 18)$ | $[18; 20)$ | $[20; 22)$\nSố cá thể | $2$ | $5$ | $9$ | $6$ | $3$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên là',
      options: [
        { key: 'A', content: '$10$.' },
        { key: 'B', content: '$8$.' },
        { key: 'C', content: '$12$.' },
        { key: 'D', content: '$2$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Đầu mút phải của nhóm cuối cùng là $22$ và đầu mút trái của nhóm đầu tiên là $12$ (cả hai nhóm đều có tần số khác $0$). Do đó khoảng biến thiên là $R = 22 - 12 = 10$.',
      pedagogicalTip:
        'Khoảng biến thiên $R = u_{k+1} - u_1$ là hiệu giữa đầu mút phải của nhóm cuối và đầu mút trái của nhóm đầu có chứa dữ liệu.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Quan hệ giữa phương sai và độ lệch chuẩn',
      prompt: 'Một mẫu số liệu ghép nhóm có độ lệch chuẩn bằng $4$ thì có phương sai bằng',
      options: [
        { key: 'A', content: '$s^2 = 2$.' },
        { key: 'B', content: '$s^2 = 8$.' },
        { key: 'C', content: '$s^2 = 16$.' },
        { key: 'D', content: '$s^2 = 4$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Độ lệch chuẩn $s = 4$ nên phương sai của mẫu số liệu là $s^2 = 4^2 = 16$.',
      pedagogicalTip:
        'Phương sai bằng bình phương của độ lệch chuẩn: $s^2 = (s)^2$.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Phương sai của mẫu số liệu ghép nhóm',
      prompt:
        'Cân nặng (kg) của $40$ học sinh lớp 12 được thống kê trong bảng sau:\n[BẢNG_TOÁN]\nCân nặng (kg) | $[40; 50)$ | $[50; 60)$ | $[60; 70)$ | $[70; 80)$ | $[80; 90)$\nSố học sinh | $4$ | $12$ | $16$ | $6$ | $2$\n[/BẢNG_TOÁN]\nPhương sai của mẫu số liệu ghép nhóm trên bằng',
      options: [
        { key: 'A', content: '$98,75$.' },
        { key: 'B', content: '$99,5$.' },
        { key: 'C', content: '$96,25$.' },
        { key: 'D', content: '$102,5$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Giá trị đại diện các nhóm lần lượt là $45; 55; 65; 75; 85$. Số trung bình $\\bar{x} = \\dfrac{4\\cdot 45 + 12\\cdot 55 + 16\\cdot 65 + 6\\cdot 75 + 2\\cdot 85}{40} = 62,5$. Phương sai $s^2 = \\dfrac{4(45-62,5)^2 + 12(55-62,5)^2 + 16(65-62,5)^2 + 6(75-62,5)^2 + 2(85-62,5)^2}{40} = 98,75$.',
      pedagogicalTip:
        'Sử dụng công thức $s^2 = \\dfrac{1}{n}\\sum n_i c_i^2 - \\bar{x}^2$ giúp tính nhanh và chính xác hơn.',
      points: 0.25,
    },
    {
      id: 'ck1-d1-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Khoảng biến thiên và độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Lượng mưa trong từng tháng của một năm (đơn vị: mm) tại một trạm khí tượng được thống kê như sau:\n[BẢNG_TOÁN]\nLượng mưa (mm) | $[0; 40)$ | $[40; 80)$ | $[80; 120)$ | $[120; 160)$ | $[160; 200)$\nSố tháng | $2$ | $4$ | $3$ | $2$ | $1$\n[/BẢNG_TOÁN]\nGọi $R$ là khoảng biến thiên và $s$ là độ lệch chuẩn của mẫu số liệu trên. Giá trị tỉ số $\\dfrac{R}{s}$ (làm tròn đến hàng phần trăm) là',
      options: [
        { key: 'A', content: '$3,85$.' },
        { key: 'B', content: '$4,24$.' },
        { key: 'C', content: '$4,12$.' },
        { key: 'D', content: '$3,62$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Khoảng biến thiên $R = 200 - 0 = 200$. Giá trị đại diện lần lượt là $20; 60; 100; 140; 180$ với $n = 12$. Số trung bình $\\bar{x} = \\dfrac{1040}{12} = \\dfrac{260}{3}$. Phương sai $s^2 = \\dfrac{20000}{9} \\Rightarrow s = \\dfrac{100\\sqrt{2}}{3} \\approx 47,14$. Do đó $\\dfrac{R}{s} = \\dfrac{200}{100\\sqrt{2}/3} = 3\\sqrt{2} \\approx 4,24$.',
      pedagogicalTip:
        'Tính chính xác $s = \\dfrac{100\\sqrt{2}}{3}$ rồi rút gọn tỉ số $\\dfrac{R}{s} = 3\\sqrt{2} \\approx 4,24$ để tránh sai số làm tròn trung gian.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d1-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Khảo sát hàm số phân thức bậc hai trên bậc nhất',
      prompt: 'Cho hàm số $y = \\dfrac{x^2 - 2x + 2}{x - 1}$ có đồ thị $(C)$.',
      statements: [
        {
          id: 'ck1-d1-p2-q1-a',
          label: 'a',
          statement: 'Hàm số đạt cực đại tại $x = 0$ và đạt cực tiểu tại $x = 2$.',
          isCorrect: true,
          explanation:
            'Ta có $y = x - 1 + \\dfrac{1}{x - 1}$, suy ra $y\' = 1 - \\dfrac{1}{(x - 1)^2} = \\dfrac{x(x - 2)}{(x - 1)^2}$. Đạo hàm đổi dấu từ $+$ sang $-$ qua $x = 0$ (cực đại) và từ $-$ sang $+$ qua $x = 2$ (cực tiểu). Vậy a) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q1-b',
          label: 'b',
          statement: 'Hàm số nghịch biến trên khoảng $(0; 2)$.',
          isCorrect: false,
          explanation:
            'Hàm số không xác định tại $x = 1 \\in (0; 2)$ nên chỉ nghịch biến trên từng khoảng $(0; 1)$ và $(1; 2)$, không nghịch biến trên $(0; 2)$. Vậy b) Sai.',
        },
        {
          id: 'ck1-d1-p2-q1-c',
          label: 'c',
          statement: 'Đồ thị $(C)$ có đường tiệm cận đứng là $x = 1$.',
          isCorrect: true,
          explanation:
            'Ta có $\\lim\\limits_{x \\to 1^+} y = +\\infty$ và $\\lim\\limits_{x \\to 1^-} y = -\\infty$, nên $x = 1$ là đường tiệm cận đứng của $(C)$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q1-d',
          label: 'd',
          statement: 'Đường tiệm cận xiên của đồ thị $(C)$ song song với đường thẳng $x - y + 5 = 0$.',
          isCorrect: true,
          explanation:
            'Từ $y = x - 1 + \\dfrac{1}{x - 1}$, ta có tiệm cận xiên $y = x - 1 \\Leftrightarrow x - y - 1 = 0$, có cùng hệ số góc $k = 1$ và khác tung độ gốc với $x - y + 5 = 0$ nên hai đường thẳng song song. Vậy d) Đúng.',
        },
      ],
      pedagogicalTip:
        'Cẩn thận bẫy kinh điển ở ý b): hàm phân thức bị gián đoạn tại $x = 1$ không được gộp hai khoảng đơn điệu thành $(0; 2)$.',
    },
    {
      id: 'ck1-d1-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Ứng dụng tọa độ Oxyz vào mô hình ngôi nhà',
      prompt:
        'Mô hình một ngôi nhà trong hệ trục tọa độ $Oxyz$ (nền nhà, bốn bức tường và hai mái nhà đều là hình chữ nhật) có các đỉnh $O(0; 0; 0)$, $A(6; 0; 0)$, $B(6; 8; 0)$, $C(0; 8; 0)$, $E(0; 0; 4)$, $F(6; 0; 4)$, $G(6; 8; 4)$, $H$ là đỉnh tường phía trên $C$, nóc nhà là đoạn thẳng $PQ$ với $P(3; 0; 6)$ và $Q(3; 8; 6)$.',
      tikzType: 'ck1_d1_p2_q2',
      statements: [
        {
          id: 'ck1-d1-p2-q2-a',
          label: 'a',
          statement: 'Tọa độ của điểm $H$ là $(0; 8; 4)$.',
          isCorrect: true,
          explanation:
            'Vì $H$ là đỉnh tường nằm thẳng đứng phía trên $C(0; 8; 0)$ và có cùng độ cao $z = 4$ với $E, F, G$ nên $H(0; 8; 4)$. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q2-b',
          label: 'b',
          statement: 'Chiều cao của ngôi nhà tính từ nền đến nóc nhà là $6$.',
          isCorrect: true,
          explanation:
            'Nền nhà nằm trên mặt phẳng $(Oxy)$ ($z = 0$), nóc nhà $PQ$ có cao độ $z = 6$. Do đó chiều cao ngôi nhà là $6$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q2-c',
          label: 'c',
          statement: 'Độ dài dốc mái nhà $PE$ bằng $\\sqrt{13}$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{PE} = (0 - 3; 0 - 0; 4 - 6) = (-3; 0; -2) \\Rightarrow PE = \\sqrt{(-3)^2 + 0^2 + (-2)^2} = \\sqrt{13}$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q2-d',
          label: 'd',
          statement:
            'Số đo góc nhị diện của mái nhà (góc giữa hai mặt phẳng $(PQGF)$ và $(PQHE)$) bằng $67,4^\\circ$ (làm tròn đến hàng phần mười của độ).',
          isCorrect: true,
          explanation:
            'Giao tuyến hai mái là $PQ$ có vectơ chỉ phương $\\overrightarrow{PQ} = (0; 8; 0)$, các vectơ $\\overrightarrow{PE} = (-3; 0; -2)$ và $\\overrightarrow{PF} = (3; 0; -2)$ đều vuông góc với $PQ$. Do đó góc giữa hai mặt phẳng $(PQGF)$ và $(PQHE)$ thỏa mãn $\\cos\\alpha = \\dfrac{|\\overrightarrow{PE}\\cdot\\overrightarrow{PF}|}{PE\\cdot PF} = \\dfrac{|-9 + 4|}{\\sqrt{13}\\cdot\\sqrt{13}} = \\dfrac{5}{13} \\Rightarrow \\alpha \\approx 67,4^\\circ$. Vậy d) Đúng.',
        },
      ],
      pedagogicalTip:
        'Do mặt cắt ngôi nhà song song mặt phẳng $(Oxz)$, góc giữa hai mặt phẳng mái chính là góc giữa hai đường thẳng $PE$ và $PF$.',
    },
    {
      id: 'ck1-d1-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
      prompt:
        'Khảo sát chi tiêu hằng tháng (đơn vị: triệu đồng) của $100$ hộ gia đình tại một khu dân cư, người ta thu được bảng số liệu ghép nhóm sau:\n[BẢNG_TOÁN]\nMức chi tiêu (triệu đồng) | $[10; 15)$ | $[15; 20)$ | $[20; 25)$ | $[25; 30)$ | $[30; 35)$\nSố hộ gia đình | $12$ | $28$ | $35$ | $15$ | $10$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'ck1-d1-p2-q3-a',
          label: 'a',
          statement: 'Khoảng biến thiên của mẫu số liệu là $25$ triệu đồng.',
          isCorrect: true,
          explanation:
            'Khoảng biến thiên $R = 35 - 10 = 25$ (triệu đồng). Vậy a) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q3-b',
          label: 'b',
          statement: 'Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 \\approx 17,32$ (làm tròn đến hàng phần trăm).',
          isCorrect: true,
          explanation:
            'Với $n = 100$, $\\dfrac{n}{4} = 25$ thuộc nhóm $[15; 20)$ (tần số tích lũy trước là $12$, tần số nhóm là $28$). Do đó $Q_1 = 15 + \\dfrac{25 - 12}{28} \\cdot 5 = 15 + \\dfrac{65}{28} \\approx 17,32$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q3-c',
          label: 'c',
          statement: 'Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 25$.',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{3n}{4} = 75$. Tần số tích lũy đến hết nhóm $[20; 25)$ là $12 + 28 + 35 = 75$. Do đó $Q_3 = 20 + \\dfrac{75 - 40}{35} \\cdot 5 = 25$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d1-p2-q3-d',
          label: 'd',
          statement: 'Phương sai của mẫu số liệu trên lớn hơn $35$.',
          isCorrect: false,
          explanation:
            'Các giá trị đại diện là $12,5; 17,5; 22,5; 27,5; 32,5$. Số trung bình $\\bar{x} = 21,65$. Phương sai $s^2 = \\dfrac{1}{100}\\sum n_i c_i^2 - 21,65^2 = 500,75 - 468,7225 = 32,0275 < 35$. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Khi tính tứ phân vị, luôn lập nhanh dòng tần số tích lũy $12; 40; 75; 90; 100$ để xác định chính xác nhóm chứa $Q_1, Q_3$.',
    },
  ],
  part3: [
    {
      id: 'ck1-d1-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Bài toán tối ưu hóa lợi nhuận nhà hàng',
      prompt:
        'Một nhà hàng có tổng cộng $40$ nhân viên. Mỗi nhân viên làm tăng ca được trả mức lương cố định $500$ USD/tháng. Nếu có $k$ nhân viên tăng ca thì mức lương của mỗi nhân viên tăng ca sẽ được tăng thêm $2k\\%$ so với mức lương cố định. Chi phí điện nước và mặt bằng cố định là $10\\,000$ USD/tháng. Doanh thu trung bình từ khách hàng (chưa tính tiền tip) là $12\\,000$ USD/tháng. Ngoài ra, mỗi nhân viên tăng ca mang về trung bình $900$ USD/tháng tiền tip (nộp lại vào doanh thu nhà hàng). Để lợi nhuận nhà hàng đạt lớn nhất thì số nhân viên tăng ca là bao nhiêu?',
      acceptableAnswers: ['20'],
      explanation:
        'Gọi $k$ là số nhân viên tăng ca ($0 \\le k \\le 40, k \\in \\mathbb{N}$). Mức lương mỗi nhân viên tăng ca là $500(1 + 0,02k) = 500 + 10k$ (USD). Tổng chi phí là $C(k) = 10\\,000 + k(500 + 10k) = 10k^2 + 500k + 10\\,000$. Tổng doanh thu là $R(k) = 12\\,000 + 900k$. Hàm lợi nhuận $P(k) = R(k) - C(k) = -10k^2 + 400k + 2000$. Đạo hàm $P\'(k) = -20k + 400 = 0 \\Leftrightarrow k = 20$ (thỏa mãn). Vậy số nhân viên tăng ca cần chọn là $20$.',
      pedagogicalTip:
        'Viết rõ hàm Doanh thu $R(k)$ và Chi phí $C(k)$ rồi rút gọn hàm Lợi nhuận $P(k) = R(k) - C(k)$.',
      points: 0.5,
    },
    {
      id: 'ck1-d1-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Ứng dụng vectơ Oxyz vào chuyển động thẳng đều của máy bay',
      prompt:
        'Trong không gian $Oxyz$ (đơn vị: km), ra đa phát hiện một máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(1000; 400; 10)$ đến điểm $B(a; b; c)$ trong $30$ phút. Nếu giữ nguyên vận tốc và hướng bay thì sau $10$ phút tiếp theo, máy bay ở vị trí $C(1800; 800; 14)$. Tính $a + b + c$.',
      tikzType: 'ck1_d1_p3_q2',
      acceptableAnswers: ['2313'],
      explanation:
        'Tổng thời gian bay từ $A$ đến $C$ là $30 + 10 = 40$ phút. Vì máy bay bay thẳng đều nên $\\overrightarrow{AB} = \\dfrac{30}{40}\\overrightarrow{AC} = \\dfrac{3}{4}\\overrightarrow{AC}$. Ta có $\\overrightarrow{AC} = (800; 400; 4) \\Rightarrow \\overrightarrow{AB} = (600; 300; 3)$. Suy ra $B = (1000 + 600; 400 + 300; 10 + 3) = (1600; 700; 13)$. Vậy $a + b + c = 1600 + 700 + 13 = 2313$.',
      pedagogicalTip:
        'Chuyển động thẳng đều có quãng đường và vectơ dịch chuyển tỉ lệ thuận với thời gian: $\\overrightarrow{AB} = \\dfrac{t_{AB}}{t_{AC}}\\overrightarrow{AC}$.',
      points: 0.5,
    },
    {
      id: 'ck1-d1-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm',
      prompt:
        'Cự li nhảy xa (đơn vị: mét) của $40$ học sinh lớp 12 được ghi lại ở bảng sau:\n[BẢNG_TOÁN]\nĐộ dài (m) | $[4,0; 4,5)$ | $[4,5; 5,0)$ | $[5,0; 5,5)$ | $[5,5; 6,0)$ | $[6,0; 6,5)$\nSố học sinh | $6$ | $14$ | $12$ | $5$ | $3$\n[/BẢNG_TOÁN]\nTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).',
      acceptableAnswers: ['0.56', '0,56'],
      explanation:
        'Giá trị đại diện các nhóm là $4,25; 4,75; 5,25; 5,75; 6,25$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 4,25 + 14\\cdot 4,75 + 12\\cdot 5,25 + 5\\cdot 5,75 + 3\\cdot 6,25}{40} = 5,0625$. Phương sai $s^2 = 0,30859375 \\Rightarrow s = \\sqrt{0,30859375} \\approx 0,5555 \\approx 0,56$.',
      pedagogicalTip:
        'Chú ý đề hỏi độ lệch chuẩn $s = \\sqrt{s^2}$ và yêu cầu làm tròn đến hàng phần trăm ($0,56$).',
      points: 0.5,
    },
    {
      id: 'ck1-d1-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tích vô hướng của hai vectơ trong không gian Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (3; 1; -2)$ và $\\vec{v} = (2; -3; 1)$. Tính tích vô hướng $\\vec{u} \\cdot \\vec{v}$.',
      acceptableAnswers: ['1'],
      explanation:
        'Ta có $\\vec{u} \\cdot \\vec{v} = 3 \\cdot 2 + 1 \\cdot (-3) + (-2) \\cdot 1 = 6 - 3 - 2 = 1$.',
      pedagogicalTip:
        'Công thức tích vô hướng trong $Oxyz$: $\\vec{u} \\cdot \\vec{v} = x_1x_2 + y_1y_2 + z_1z_2$.',
      points: 0.5,
    },
  ],
  part4: [
    {
      id: 'ck1-d1-p4-q1',
      part: 'part4',
      number: 1,
      topic: 'Khoảng biến thiên và khoảng tứ phân vị để so sánh độ đồng đều',
      problemStatement:
        'Thời gian (phút) tập thể dục buổi sáng của hai bạn An và Bình trong $30$ ngày được cho ở bảng sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[15; 20)$ | $[20; 25)$ | $[25; 30)$ | $[30; 35)$ | $[35; 40)$\nBạn An | $4$ | $9$ | $11$ | $4$ | $2$\nBạn Bình | $9$ | $8$ | $6$ | $4$ | $3$\n[/BẢNG_TOÁN]\na) Tìm khoảng biến thiên của mỗi mẫu số liệu.\nb) Tìm khoảng tứ phân vị của mẫu số liệu về thời gian tập của bạn An và bạn Bình (làm tròn đến hàng phần trăm).\nc) Theo khoảng tứ phân vị, thời gian tập của bạn nào đồng đều hơn?',
      conclusionTarget:
        '$R_{\\text{An}} = R_{\\text{Bình}} = 25$; $\\Delta_{Q(\\text{An})} \\approx 7,37$; $\\Delta_{Q(\\text{Bình})} \\approx 10,42$; thời gian tập của bạn An đồng đều hơn.',
      steps: [
        {
          id: 'ck1-d1-p4-q1-s1',
          originalIndex: 1,
          roleDescription: 'Tính khoảng biến thiên của hai mẫu số liệu (ý a)',
          content:
            'Cả hai mẫu số liệu đều có nhóm đầu là $[15; 20)$ và nhóm cuối là $[35; 40)$ (đều có tần số khác $0$), nên khoảng biến thiên của cả bạn An và bạn Bình đều bằng $R_{\\text{An}} = R_{\\text{Bình}} = 40 - 15 = 25$ (phút).',
        },
        {
          id: 'ck1-d1-p4-q1-s2',
          originalIndex: 2,
          roleDescription: 'Tính tứ phân vị và khoảng tứ phân vị của bạn An (ý b)',
          content:
            'Với bạn An ($n = 30$, $\\dfrac{n}{4} = 7,5$, $\\dfrac{3n}{4} = 22,5$): $Q_1 = 20 + \\dfrac{7,5 - 4}{9}\\cdot 5 = \\dfrac{197,5}{9} \\approx 21,94$; $Q_3 = 25 + \\dfrac{22,5 - 13}{11}\\cdot 5 = \\dfrac{322,5}{11} \\approx 29,32$. Suy ra $\\Delta_{Q(\\text{An})} = Q_3 - Q_1 \\approx 7,37$ (phút).',
        },
        {
          id: 'ck1-d1-p4-q1-s3',
          originalIndex: 3,
          roleDescription: 'Tính tứ phân vị và khoảng tứ phân vị của bạn Bình (ý b)',
          content:
            'Với bạn Bình ($n = 30$): $Q_1 = 15 + \\dfrac{7,5 - 0}{9}\\cdot 5 = \\dfrac{115}{6} \\approx 19,17$; $Q_3 = 25 + \\dfrac{22,5 - 17}{6}\\cdot 5 = \\dfrac{355}{12} \\approx 29,58$. Suy ra $\\Delta_{Q(\\text{Bình})} = Q_3 - Q_1 = \\dfrac{125}{12} \\approx 10,42$ (phút).',
        },
        {
          id: 'ck1-d1-p4-q1-s4',
          originalIndex: 4,
          roleDescription: 'So sánh và kết luận (ý c)',
          content:
            'Vì $\\Delta_{Q(\\text{An})} \\approx 7,37 < \\Delta_{Q(\\text{Bình})} \\approx 10,42$ nên theo khoảng tứ phân vị, thời gian tập thể dục buổi sáng của bạn An đồng đều hơn bạn Bình.',
        },
      ],
      pedagogicalTip:
        'Khoảng tứ phân vị $\\Delta_Q$ càng nhỏ thì mức độ phân tán của $50\\%$ số liệu ở giữa càng thấp, tức dữ liệu càng đồng đều.',
      teacherAnalysis:
        'Bài tự luận kiểm tra kỹ năng tính $R$, $Q_1$, $Q_3$, $\\Delta_Q$ và ý nghĩa thực tiễn của khoảng tứ phân vị.',
      points: 1.0,
    },
    {
      id: 'ck1-d1-p4-q2',
      part: 'part4',
      number: 2,
      topic: 'Ứng dụng tọa độ Oxyz tính vị trí và vận tốc máy bay',
      problemStatement:
        'Trong không gian $Oxyz$ (đơn vị đo là km), một máy bay di chuyển với vận tốc và hướng không đổi từ điểm $M(1200; 400; 10)$ đến điểm $N(a; b; c)$ trong $20$ phút. Tiếp tục giữ nguyên vận tốc và hướng bay, sau $10$ phút tiếp theo máy bay ở vị trí $Q(1500; 700; 16)$.\na) Tìm tọa độ vectơ $\\overrightarrow{MQ}$.\nb) Tìm tọa độ điểm $N$ và tính $T = a - b + 2c$.\nc) Tính vận tốc của máy bay (đơn vị: km/h, làm tròn đến hàng đơn vị).',
      tikzType: 'ck1_d1_p4_q2',
      conclusionTarget:
        '$\\overrightarrow{MQ} = (300; 300; 6)$, $N(1400; 600; 14)$, $T = 828$ và vận tốc $v \\approx 849$ km/h.',
      steps: [
        {
          id: 'ck1-d1-p4-q2-s1',
          originalIndex: 1,
          roleDescription: 'Tìm tọa độ vectơ MQ (ý a)',
          content:
            'Ta có $\\overrightarrow{MQ} = (1500 - 1200; 700 - 400; 16 - 10) = (300; 300; 6)$.',
        },
        {
          id: 'ck1-d1-p4-q2-s2',
          originalIndex: 2,
          roleDescription: 'Tìm tọa độ điểm N theo tỉ lệ thời gian (ý b)',
          content:
            'Thời gian bay từ $M$ đến $N$ là $20$ phút và từ $M$ đến $Q$ là $20 + 10 = 30$ phút. Do chuyển động thẳng đều nên $\\overrightarrow{MN} = \\dfrac{20}{30}\\overrightarrow{MQ} = \\dfrac{2}{3}(300; 300; 6) = (200; 200; 4)$. Suy ra $N(1200 + 200; 400 + 200; 10 + 4) = (1400; 600; 14)$.',
        },
        {
          id: 'ck1-d1-p4-q2-s3',
          originalIndex: 3,
          roleDescription: 'Tính giá trị biểu thức T (ý b)',
          content:
            'Với $a = 1400$, $b = 600$, $c = 14$, ta có $T = a - b + 2c = 1400 - 600 + 2 \\cdot 14 = 828$.',
        },
        {
          id: 'ck1-d1-p4-q2-s4',
          originalIndex: 4,
          roleDescription: 'Tính vận tốc máy bay theo km/h (ý c)',
          content:
            'Quãng đường bay trong $30$ phút ($0,5$ giờ) là $MQ = \\sqrt{300^2 + 300^2 + 6^2} = \\sqrt{180036} \\approx 424,31$ (km). Do đó vận tốc của máy bay là $v = \\dfrac{MQ}{0,5} = 2\\sqrt{180036} \\approx 849$ (km/h).',
        },
      ],
      pedagogicalTip:
        'Đừng quên đổi $30$ phút $= 0,5$ giờ khi tính vận tốc theo đơn vị km/h.',
      teacherAnalysis:
        'Bài toán tích hợp vectơ Oxyz với chuyển động thực tế, kiểm tra cả kỹ năng tỉ lệ vectơ và tính độ dài đoạn thẳng.',
      points: 1.0,
    },
  ],
};

export const DE_CK1_02: ExamSet = {
  id: 'de-ck1-02',
  title: 'Đề ôn CK1 02',
  subtitle: 'Ôn tập Cuối Học Kì 1 Toán 12 — Đề Minh Họa Số 2 (Chương trình GDPT 2018)',
  grade: 12,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Đề ôn CK1 02 gồm 4 phần chuẩn cấu trúc kiểm tra cuối kì 1 Toán 12: Phần I (12 câu trắc nghiệm - 3,0đ), Phần II (3 câu Đúng/Sai - 3,0đ), Phần III (4 câu trả lời ngắn - 2,0đ), Phần IV (2 câu tự luận ghép bước - 2,0đ).',
  part1: [
    {
      id: 'ck1-d2-p1-q1',
      part: 'part1',
      number: 1,
      topic: 'Tính đơn điệu của hàm số qua bảng biến thiên',
      prompt: 'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có bảng biến thiên như sau. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?',
      imageUrl: '/assets/ck1-figures/ck1_d2_p1_q1.png',
      options: [
        { key: 'A', content: '$(0; +\\infty)$.' },
        { key: 'B', content: '$(-2; 0)$.' },
        { key: 'C', content: '$(-2; +\\infty)$.' },
        { key: 'D', content: '$(-\\infty; -2)$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dựa vào bảng biến thiên, ta thấy $y\' < 0$ trên khoảng $(-2; 0)$ và mũi tên chiều biến thiên đi xuống từ $2$ xuống $-2$. Vậy hàm số nghịch biến trên khoảng $(-2; 0)$.',
      pedagogicalTip:
        'Luôn đọc khoảng đơn điệu theo dòng giá trị của biến $x$, ứng với phần $y\' < 0$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q2',
      part: 'part1',
      number: 2,
      topic: 'Nhận biết hàm số nghịch biến trên R',
      prompt: 'Trong các hàm số dưới đây, hàm số nào sau đây nghịch biến trên $\\mathbb{R}$?',
      options: [
        { key: 'A', content: '$y = -x^3 - 3x^2 + 3$.' },
        { key: 'B', content: '$y = \\dfrac{x + 4}{x - 1}$.' },
        { key: 'C', content: '$y = -x^3 - 2x - 3$.' },
        { key: 'D', content: '$y = -x^4 + 2x^2 + 3$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Xét hàm số $y = -x^3 - 2x - 3$ có tập xác định $\\mathbb{R}$ và $y\' = -3x^2 - 2 < 0$ với mọi $x \\in \\mathbb{R}$. Vậy hàm số nghịch biến trên $\\mathbb{R}$.',
      pedagogicalTip:
        'Hàm bậc bốn và hàm phân thức có điểm gián đoạn không thể đơn điệu trên toàn $\\mathbb{R}$; chỉ cần kiểm tra nhanh hàm bậc ba có $y\' \\le 0, \\forall x \\in \\mathbb{R}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q3',
      part: 'part1',
      number: 3,
      topic: 'Ứng dụng đạo hàm tính chi phí biên trong kinh tế',
      prompt:
        'Giả sử chi phí $C(x)$ (nghìn đồng) để sản xuất $x$ đơn vị hàng hóa được cho bởi $C(x) = 5x^2 + 30x + 1200$. Chi phí biên để sản xuất đơn vị hàng hóa thứ $50$ (xấp xỉ bởi $C\'(49)$) bằng',
      options: [
        { key: 'A', content: '$520$ (nghìn đồng).' },
        { key: 'B', content: '$530$ (nghìn đồng).' },
        { key: 'C', content: '$490$ (nghìn đồng).' },
        { key: 'D', content: '$620$ (nghìn đồng).' },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $C\'(x) = 10x + 30$. Do đó chi phí biên sản xuất đơn vị hàng hóa thứ $50$ là $C\'(49) = 10 \\cdot 49 + 30 = 520$ (nghìn đồng).',
      pedagogicalTip:
        'Đề đã nêu rõ công thức xấp xỉ $C\'(49)$, chỉ cần tính đạo hàm $C\'(x)$ rồi thay $x = 49$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q4',
      part: 'part1',
      number: 4,
      topic: 'Tìm số điểm cực trị từ biểu thức đạo hàm',
      prompt:
        'Cho hàm số $f(x)$ có đạo hàm $f\'(x) = (x - 1)(x + 2)^2(5 - 2x)$. Số điểm cực trị của hàm số $y = f(x)$ là',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$1$.' },
        { key: 'C', content: '$2$.' },
        { key: 'D', content: '$0$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Phương trình $f\'(x) = 0$ có các nghiệm đơn $x = 1$, $x = \\dfrac{5}{2}$ và nghiệm bội chẵn $x = -2$. Vì $f\'(x)$ chỉ đổi dấu qua các nghiệm bội lẻ nên hàm số có $2$ điểm cực trị.',
      pedagogicalTip:
        'Nghiệm bội chẵn như $(x + 2)^2 = 0$ không làm đạo hàm đổi dấu nên không phải là điểm cực trị.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q5',
      part: 'part1',
      number: 5,
      topic: 'Quy tắc hiệu vectơ trong tứ diện',
      prompt: 'Cho tứ diện $ABCD$. Mệnh đề nào dưới đây đúng?',
      options: [
        { key: 'A', content: '$\\overrightarrow{AC} + \\overrightarrow{BA} = \\overrightarrow{DA} - \\overrightarrow{DC}$.' },
        { key: 'B', content: '$\\overrightarrow{BC} - \\overrightarrow{BD} = \\overrightarrow{AC} - \\overrightarrow{AD}$.' },
        { key: 'C', content: '$\\overrightarrow{DC} - \\overrightarrow{DB} = \\overrightarrow{AB} - \\overrightarrow{AC}$.' },
        { key: 'D', content: '$\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{CD} + \\overrightarrow{BC}$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Theo quy tắc hiệu hai vectơ chung gốc, ta có $\\overrightarrow{BC} - \\overrightarrow{BD} = \\overrightarrow{DC}$ và $\\overrightarrow{AC} - \\overrightarrow{AD} = \\overrightarrow{DC}$. Vậy $\\overrightarrow{BC} - \\overrightarrow{BD} = \\overrightarrow{AC} - \\overrightarrow{AD}$.',
      pedagogicalTip:
        'Áp dụng quy tắc hiệu $\\overrightarrow{OX} - \\overrightarrow{OY} = \\overrightarrow{YX}$ cho cả hai vế để kiểm tra nhanh.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q6',
      part: 'part1',
      number: 6,
      topic: 'Công thức cosin góc giữa hai vectơ trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho $\\vec{a} = (a_1; -a_2; a_3)$ và $\\vec{b} = (b_1; b_2; b_3)$ khác vectơ không. Khẳng định nào sau đây đúng?',
      options: [
        {
          key: 'A',
          content: '$\\cos(\\vec{a}, \\vec{b}) = \\dfrac{a_1b_1 - a_2b_2 + a_3b_3}{\\sqrt{a_1^2 + a_2^2 + a_3^2} \\cdot \\sqrt{b_1^2 + b_2^2 + b_3^2}}$.',
        },
        {
          key: 'B',
          content: '$\\cos(\\vec{a}, \\vec{b}) = \\dfrac{a_1b_1 + a_2b_2 + a_3b_3}{\\sqrt{a_1^2 + a_2^2 + a_3^2} \\cdot \\sqrt{b_1^2 + b_2^2 + b_3^2}}$.',
        },
        {
          key: 'C',
          content: '$\\cos(\\vec{a}, \\vec{b}) = \\dfrac{a_1b_1 - a_2b_2 + a_3b_3}{\\sqrt{a_1^2 - a_2^2 + a_3^2} \\cdot \\sqrt{b_1^2 + b_2^2 + b_3^2}}$.',
        },
        {
          key: 'D',
          content: '$\\cos(\\vec{a}, \\vec{b}) = \\dfrac{a_1b_1 - a_2b_2 + a_3b_3}{\\sqrt{a_1^2 + a_2^2 + a_3^2} + \\sqrt{b_1^2 + b_2^2 + b_3^2}}$.',
        },
      ],
      correctAnswer: 'A',
      explanation:
        'Ta có $\\vec{a} \\cdot \\vec{b} = a_1b_1 + (-a_2)b_2 + a_3b_3 = a_1b_1 - a_2b_2 + a_3b_3$ và $|\\vec{a}| = \\sqrt{a_1^2 + (-a_2)^2 + a_3^2} = \\sqrt{a_1^2 + a_2^2 + a_3^2}$. Vậy chọn A.',
      pedagogicalTip:
        'Chú ý dấu âm ở tung độ của $\\vec{a}$ là $-a_2$: khi bình phương thành $+a_2^2$, còn trong tích vô hướng thành $-a_2b_2$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q7',
      part: 'part1',
      number: 7,
      topic: 'Ứng dụng vectơ Oxyz vào chuyển động tàu ngầm',
      prompt:
        'Trong không gian $Oxyz$ (đơn vị: mét, mặt phẳng $(Oxy)$ là mặt nước biển, trục $Oz$ hướng lên trên), một tàu ngầm xuất phát từ $O$ và lặn thẳng theo hướng của vectơ $\\vec{u} = (1; -2; -2)$. Sau khi đi được quãng đường $450$ m, tàu ngầm ở độ sâu bao nhiêu mét so với mặt nước biển?',
      tikzType: 'ck1_d2_p1_q7',
      options: [
        { key: 'A', content: '$150$ m.' },
        { key: 'B', content: '$300$ m.' },
        { key: 'C', content: '$225$ m.' },
        { key: 'D', content: '$450$ m.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Ta có $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + (-2)^2} = 3$. Vectơ dịch chuyển của tàu ngầm là $\\overrightarrow{OM} = \\dfrac{450}{3}\\vec{u} = 150(1; -2; -2) = (150; -300; -300)$. Vì $z = -300$ nên tàu ngầm ở độ sâu $300$ m so với mặt nước biển.',
      pedagogicalTip:
        'Độ sâu so với mặt phẳng $(Oxy)$ chính là giá trị tuyệt đối cao độ $|z|$ của điểm $M$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q8',
      part: 'part1',
      number: 8,
      topic: 'Quy tắc trung điểm trong tứ diện',
      prompt:
        'Cho tứ diện $ABCD$ có $M$ và $N$ lần lượt là trung điểm của $BC$ và $AC$. Khẳng định nào sau đây đúng?',
      tikzType: 'ck1_d2_p1_q8',
      options: [
        { key: 'A', content: '$\\overrightarrow{AB} = 2\\overrightarrow{MN}$.' },
        { key: 'B', content: '$\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng.' },
        { key: 'C', content: '$\\overrightarrow{AN} + \\overrightarrow{NC} = \\vec{0}$.' },
        { key: 'D', content: '$\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}$.' },
      ],
      correctAnswer: 'D',
      explanation:
        'Vì $M$ là trung điểm của đoạn thẳng $BC$ nên theo quy tắc trung điểm ta có $\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}$. (Lưu ý ở A: $\\overrightarrow{MN} = \\dfrac{1}{2}\\overrightarrow{BA} = -\\dfrac{1}{2}\\overrightarrow{AB}$ nên A sai).',
      pedagogicalTip:
        'Kiểm tra kỹ chiều của vectơ đường trung bình: đi từ trung điểm $M$ (của $BC$) sang $N$ (của $AC$) cùng hướng với $\\overrightarrow{BA}$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q9',
      part: 'part1',
      number: 9,
      topic: 'Khoảng biến thiên của mẫu số liệu ghép nhóm',
      prompt:
        'Giả sử kết quả khảo sát của khu vực $A$ về độ tuổi kết hôn của một số phụ nữ vừa lập gia đình được cho ở bảng sau:\n[BẢNG_TOÁN]\nTuổi kết hôn | $[19; 22)$ | $[22; 25)$ | $[25; 28)$ | $[28; 31)$ | $[31; 34)$\nSố phụ nữ khu vực A | $10$ | $27$ | $31$ | $25$ | $7$\n[/BẢNG_TOÁN]\nKhoảng biến thiên của mẫu số liệu là',
      options: [
        { key: 'A', content: '$3$.' },
        { key: 'B', content: '$18$.' },
        { key: 'C', content: '$15$.' },
        { key: 'D', content: '$12$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 34 - 19 = 15$.',
      pedagogicalTip:
        'Lấy đầu mút phải lớn nhất trừ đầu mút trái nhỏ nhất: $34 - 19 = 15$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q10',
      part: 'part1',
      number: 10,
      topic: 'Phương sai từ độ lệch chuẩn',
      prompt: 'Mẫu số liệu ghép nhóm có độ lệch chuẩn bằng $7$. Phương sai của mẫu số liệu ghép nhóm đó bằng',
      options: [
        { key: 'A', content: '$14$.' },
        { key: 'B', content: '$\\sqrt{7}$.' },
        { key: 'C', content: '$49$.' },
        { key: 'D', content: '$7$.' },
      ],
      correctAnswer: 'C',
      explanation:
        'Phương sai bằng bình phương độ lệch chuẩn: $s^2 = 7^2 = 49$.',
      pedagogicalTip:
        'Độ lệch chuẩn là $s$, phương sai là $s^2$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q11',
      part: 'part1',
      number: 11,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm',
      prompt:
        'Một trung tâm ngoại ngữ thống kê điểm môn Tiếng Anh của $80$ học viên như sau:\n[BẢNG_TOÁN]\nĐiểm | $[0; 2)$ | $[2; 4)$ | $[4; 6)$ | $[6; 8)$ | $[8; 10)$\nSố học viên | $5$ | $15$ | $30$ | $20$ | $10$\n[/BẢNG_TOÁN]\nKhoảng tứ phân vị của mẫu số liệu ghép nhóm trên là',
      options: [
        { key: 'A', content: '$2,5$.' },
        { key: 'B', content: '$3,0$.' },
        { key: 'C', content: '$3,5$.' },
        { key: 'D', content: '$4,0$.' },
      ],
      correctAnswer: 'B',
      explanation:
        'Với $n = 80$, tần số tích lũy các nhóm là $5; 20; 50; 70; 80$. Ta có $\\dfrac{n}{4} = 20 \\Rightarrow Q_1 = 2 + \\dfrac{20 - 5}{15}\\cdot 2 = 4$; $\\dfrac{3n}{4} = 60 \\Rightarrow Q_3 = 6 + \\dfrac{60 - 50}{20}\\cdot 2 = 7$. Vậy khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 7 - 4 = 3,0$.',
      pedagogicalTip:
        'Khi tần số tích lũy đúng bằng $\\dfrac{n}{4} = 20$, $Q_1$ chính là đầu mút phải của nhóm $[2; 4)$ tức $Q_1 = 4$.',
      points: 0.25,
    },
    {
      id: 'ck1-d2-p1-q12',
      part: 'part1',
      number: 12,
      topic: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm',
      prompt:
        'Thời gian ngủ hằng đêm (đơn vị: phút) của một bệnh nhân trong $30$ ngày được thống kê ở bảng sau:\n[BẢNG_TOÁN]\nThời gian (phút) | $[300; 360)$ | $[360; 420)$ | $[420; 480)$ | $[480; 540)$ | $[540; 600)$\nSố ngày | $3$ | $8$ | $11$ | $6$ | $2$\n[/BẢNG_TOÁN]\nKhoảng tứ phân vị của mẫu số liệu ghép nhóm trên là',
      options: [
        { key: 'A', content: '$91,25$.' },
        { key: 'B', content: '$85,50$.' },
        { key: 'C', content: '$95,75$.' },
        { key: 'D', content: '$88,25$.' },
      ],
      correctAnswer: 'A',
      explanation:
        'Với $n = 30$, tần số tích lũy là $3; 11; 22; 28; 30$. Ta có $\\dfrac{n}{4} = 7,5 \\Rightarrow Q_1 = 360 + \\dfrac{7,5 - 3}{8}\\cdot 60 = 393,75$. Với $\\dfrac{3n}{4} = 22,5 \\Rightarrow Q_3 = 480 + \\dfrac{22,5 - 22}{6}\\cdot 60 = 485$. Suy ra $\\Delta_Q = 485 - 393,75 = 91,25$.',
      pedagogicalTip:
        'Độ dài mỗi nhóm là $h = 60$ phút. Kiểm tra kỹ tần số tích lũy $22 < 22,5 \\le 28$ nên $Q_3$ thuộc nhóm $[480; 540)$.',
      points: 0.25,
    },
  ],
  part2: [
    {
      id: 'ck1-d2-p2-q1',
      part: 'part2',
      number: 1,
      topic: 'Tính đơn điệu, cực trị và GTLN của hàm số bậc ba',
      prompt: 'Cho hàm số $y = -x^3 + 3x^2 - 2$.',
      statements: [
        {
          id: 'ck1-d2-p2-q1-a',
          label: 'a',
          statement: 'Đạo hàm của hàm số là $y\' = -3x^2 + 6x$.',
          isCorrect: true,
          explanation: 'Ta có $y\' = (-x^3 + 3x^2 - 2)\' = -3x^2 + 6x$. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q1-b',
          label: 'b',
          statement: 'Hàm số đồng biến trên khoảng $(0; 2)$.',
          isCorrect: true,
          explanation:
            'Ta có $y\' = -3x(x - 2) > 0 \\Leftrightarrow 0 < x < 2$. Vậy hàm số đồng biến trên $(0; 2)$, b) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q1-c',
          label: 'c',
          statement: 'Giá trị cực tiểu của hàm số bằng $0$.',
          isCorrect: false,
          explanation:
            'Hàm số đạt cực tiểu tại $x = 0$, khi đó giá trị cực tiểu là $y_{\\text{CT}} = y(0) = -2 \\neq 0$. Vậy c) Sai.',
        },
        {
          id: 'ck1-d2-p2-q1-d',
          label: 'd',
          statement: 'Trên đoạn $[-1; 3]$, giá trị lớn nhất của hàm số bằng $2$.',
          isCorrect: true,
          explanation:
            'Tính giá trị tại các điểm biên và điểm tới hạn thuộc $[-1; 3]$: $y(-1) = 2$, $y(0) = -2$, $y(2) = 2$, $y(3) = -2$. Do đó $\\max\\limits_{[-1; 3]} y = 2$. Vậy d) Đúng.',
        },
      ],
      pedagogicalTip:
        'Phân biệt rõ điểm cực tiểu $x_{\\text{CT}} = 0$ và giá trị cực tiểu $y_{\\text{CT}} = -2$.',
    },
    {
      id: 'ck1-d2-p2-q2',
      part: 'part2',
      number: 2,
      topic: 'Biểu diễn và tích vô hướng vectơ trong hình lăng trụ',
      prompt:
        'Cho hình lăng trụ $ABC.A\'B\'C\'$ có tất cả các cạnh đều bằng $a$, $\\widehat{A\'AB} = 60^\\circ$, $\\widehat{A\'AC} = 120^\\circ$. Gọi $M$ là trung điểm $BC$, $N$ là điểm trên cạnh $BB\'$ sao cho $BN = \\dfrac{1}{3}BB\'$.',
      tikzType: 'ck1_d2_p2_q2',
      statements: [
        {
          id: 'ck1-d2-p2-q2-a',
          label: 'a',
          statement: '$\\overrightarrow{AB} + \\overrightarrow{CC\'} = \\overrightarrow{AB\'}$.',
          isCorrect: true,
          explanation:
            'Vì $\\overrightarrow{CC\'} = \\overrightarrow{BB\'}$ nên $\\overrightarrow{AB} + \\overrightarrow{CC\'} = \\overrightarrow{AB} + \\overrightarrow{BB\'} = \\overrightarrow{AB\'}$. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q2-b',
          label: 'b',
          statement: '$\\overrightarrow{NB\'} = -2\\overrightarrow{NB}$.',
          isCorrect: true,
          explanation:
            'Vì $N$ nằm trên đoạn $BB\'$ và $BN = \\dfrac{1}{3}BB\'$ nên $NB\' = 2NB$ và hai vectơ $\\overrightarrow{NB\'}, \\overrightarrow{NB}$ ngược hướng. Suy ra $\\overrightarrow{NB\'} = -2\\overrightarrow{NB}$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q2-c',
          label: 'c',
          statement: 'Nếu $\\overrightarrow{A\'M} = x\\overrightarrow{AB} + y\\overrightarrow{AC} + z\\overrightarrow{AA\'}$ thì $x + y + z = 0$.',
          isCorrect: true,
          explanation:
            'Ta có $\\overrightarrow{A\'M} = \\overrightarrow{AM} - \\overrightarrow{AA\'} = \\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AC} - \\overrightarrow{AA\'}$. Suy ra $x = \\dfrac{1}{2}, y = \\dfrac{1}{2}, z = -1 \\Rightarrow x + y + z = 0$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q2-d',
          label: 'd',
          statement: '$\\overrightarrow{A\'M} \\cdot \\overrightarrow{C\'N} = \\dfrac{a^2}{3}$.',
          isCorrect: false,
          explanation:
            'Đặt $\\vec{b} = \\overrightarrow{AB}, \\vec{c} = \\overrightarrow{AC}, \\vec{d} = \\overrightarrow{AA\'}$ với $|\\vec{b}| = |\\vec{c}| = |\\vec{d}| = a$, $\\vec{b}\\cdot\\vec{c} = \\dfrac{a^2}{2}$, $\\vec{b}\\cdot\\vec{d} = \\dfrac{a^2}{2}$, $\\vec{c}\\cdot\\vec{d} = -\\dfrac{a^2}{2}$. Ta có $\\overrightarrow{A\'M} = \\dfrac{1}{2}\\vec{b} + \\dfrac{1}{2}\\vec{c} - \\vec{d}$ và $\\overrightarrow{C\'N} = \\vec{b} - \\vec{c} - \\dfrac{2}{3}\\vec{d}$. Khai triển thu được $\\overrightarrow{A\'M} \\cdot \\overrightarrow{C\'N} = \\dfrac{2}{3}a^2 - \\dfrac{4}{3}\\left(\\dfrac{a^2}{2}\\right) + \\dfrac{2}{3}\\left(-\\dfrac{a^2}{2}\\right) = -\\dfrac{a^2}{3} \\neq \\dfrac{a^2}{3}$. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Biểu diễn mọi vectơ theo 3 vectơ cơ sở $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AA\'}$ giúp tính chính xác tích vô hướng.',
    },
    {
      id: 'ck1-d2-p2-q3',
      part: 'part2',
      number: 3,
      topic: 'Tứ phân vị và phương sai của mẫu số liệu ghép nhóm',
      prompt:
        'Một công ty bất động sản khảo sát nhu cầu mức giá mua nhà (triệu đồng/$\\text{m}^2$) của $400$ khách hàng và thu được bảng sau:\n[BẢNG_TOÁN]\nMức giá (triệu đồng/$\\text{m}^2$) | $[12; 16)$ | $[16; 20)$ | $[20; 24)$ | $[24; 28)$ | $[28; 32)$\nSố khách hàng | $40$ | $80$ | $140$ | $90$ | $50$\n[/BẢNG_TOÁN]',
      statements: [
        {
          id: 'ck1-d2-p2-q3-a',
          label: 'a',
          statement: 'Độ dài mỗi nhóm là $4$.',
          isCorrect: true,
          explanation: 'Mỗi nhóm có độ dài $h = 16 - 12 = 4$. Vậy a) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q3-b',
          label: 'b',
          statement: 'Tứ phân vị thứ nhất là $Q_1 = 19$.',
          isCorrect: true,
          explanation:
            'Với $n = 400$, $\\dfrac{n}{4} = 100$ thuộc nhóm $[16; 20)$. Do đó $Q_1 = 16 + \\dfrac{100 - 40}{80}\\cdot 4 = 16 + 3 = 19$. Vậy b) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q3-c',
          label: 'c',
          statement: 'Độ chênh lệch giá (khoảng tứ phân vị) của $50\\%$ khách hàng ở phân khúc tầm trung là $6,8$ triệu đồng/$\\text{m}^2$ (làm tròn đến hàng phần mười).',
          isCorrect: true,
          explanation:
            'Ta có $\\dfrac{3n}{4} = 300$ thuộc nhóm $[24; 28)$ (tần số tích lũy trước là $260$). Suy ra $Q_3 = 24 + \\dfrac{300 - 260}{90}\\cdot 4 = 24 + \\dfrac{16}{9} \\approx 25,78$. Do đó $\\Delta_Q = Q_3 - Q_1 = \\dfrac{61}{9} \\approx 6,8$. Vậy c) Đúng.',
        },
        {
          id: 'ck1-d2-p2-q3-d',
          label: 'd',
          statement: 'Phương sai của mẫu số liệu trên là $s^2 = 25,11$.',
          isCorrect: false,
          explanation:
            'Giá trị đại diện là $14; 18; 22; 26; 30$. Số trung bình $\\bar{x} = 22,3$. Phương sai $s^2 = \\dfrac{1}{400}(40\\cdot 14^2 + 80\\cdot 18^2 + 140\\cdot 22^2 + 90\\cdot 26^2 + 50\\cdot 30^2) - 22,3^2 = 518,4 - 497,29 = 21,11 \\neq 25,11$. Vậy d) Sai.',
        },
      ],
      pedagogicalTip:
        'Chú ý phân biệt $21,11$ và $25,11$ khi bấm máy tính chế độ thống kê 1-VAR.',
    },
  ],
  part3: [
    {
      id: 'ck1-d2-p3-q1',
      part: 'part3',
      number: 1,
      topic: 'Tổng hợp vectơ vận tốc thuyền qua sông',
      prompt:
        'Một chiếc thuyền máy qua sông, mũi thuyền luôn hướng vuông góc với bờ. Vận tốc của thuyền so với nước là $15$ km/h, vận tốc dòng nước là $8$ km/h và song song với bờ. Biết thuyền chuyển động thẳng đều và quãng đường thực tế đi được là $340$ m. Tính thời gian (đơn vị: giây) thuyền qua sông.',
      tikzType: 'ck1_d2_p3_q1',
      acceptableAnswers: ['72'],
      explanation:
        'Vì hai vectơ vận tốc vuông góc nhau nên độ lớn vận tốc thực tế của thuyền là $v = \\sqrt{15^2 + 8^2} = \\sqrt{289} = 17$ (km/h) $= \\dfrac{17}{3,6}$ (m/s). Thời gian thuyền qua sông là $t = \\dfrac{340}{17 / 3,6} = 20 \\cdot 3,6 = 72$ (giây).',
      pedagogicalTip:
        'Bộ ba Pytago $(8; 15; 17)$ cho $v = 17$ km/h; nhớ đổi km/h sang m/s bằng cách chia cho $3,6$.',
      points: 0.5,
    },
    {
      id: 'ck1-d2-p3-q2',
      part: 'part3',
      number: 2,
      topic: 'Khôi phục hàm số bậc ba từ hai điểm cực trị',
      prompt:
        'Một vật chuyển động với vận tốc $v(t)$ (km/h) theo thời gian $t$ (giờ) là một hàm số bậc ba. Biết đồ thị hàm số $v(t)$ đạt cực đại tại $(1; 5)$ và đạt cực tiểu tại $(3; 1)$. Tính vận tốc của vật tại thời điểm $t = 5$ giờ.',
      acceptableAnswers: ['21'],
      explanation:
        'Vì $v(t)$ là hàm bậc ba đạt cực trị tại $t = 1$ và $t = 3$ nên $v\'(t) = k(t - 1)(t - 3) = k(t^2 - 4t + 3)$ ($k > 0$ do $t = 1$ là cực đại, $t = 3$ là cực tiểu). Suy ra $v(t) = k\\left(\\dfrac{t^3}{3} - 2t^2 + 3t\\right) + d$. Từ $v(1) = \\dfrac{4}{3}k + d = 5$ và $v(3) = d = 1$, ta giải được $d = 1, k = 3$. Do đó $v(t) = t^3 - 6t^2 + 9t + 1$. Tại $t = 5$: $v(5) = 125 - 150 + 45 + 1 = 21$ (km/h).',
      pedagogicalTip:
        'Viết đạo hàm dạng $v\'(t) = k(t - 1)(t - 3)$ rồi lấy nguyên hàm giúp tìm hệ số nhanh hơn nhiều so với giải hệ 4 ẩn.',
      points: 0.5,
    },
    {
      id: 'ck1-d2-p3-q3',
      part: 'part3',
      number: 3,
      topic: 'Tính tổng khoảng tứ phân vị, phương sai và độ lệch chuẩn',
      prompt:
        'Khảo sát trọng lượng (kg) của $100$ trẻ em $6$ tuổi ở một khu vực thu được bảng sau:\n[BẢNG_TOÁN]\nTrọng lượng (kg) | $[14; 16)$ | $[16; 18)$ | $[18; 20)$ | $[20; 22)$ | $[22; 24)$\nSố trẻ | $10$ | $25$ | $35$ | $20$ | $10$\n[/BẢNG_TOÁN]\nGọi $\\Delta_Q, s^2, s$ lần lượt là khoảng tứ phân vị, phương sai và độ lệch chuẩn của mẫu số liệu sau khi đã làm tròn mỗi số đến hàng phần mười. Tính giá trị biểu thức $P = \\Delta_Q + s^2 + s$.',
      acceptableAnswers: ['10.5', '10,5'],
      explanation:
        'Tần số tích lũy: $10; 35; 70; 90; 100$. Ta có $Q_1 = 16 + \\dfrac{25 - 10}{25}\\cdot 2 = 17,2$; $Q_3 = 20 + \\dfrac{75 - 70}{20}\\cdot 2 = 20,5 \\Rightarrow \\Delta_Q = 3,3$. Giá trị đại diện $15; 17; 19; 21; 23$ cho $\\bar{x} = 18,9$, phương sai $s^2 = 4,99 \\approx 5,0$, độ lệch chuẩn $s = \\sqrt{4,99} \\approx 2,23 \\approx 2,2$. Vậy $P = 3,3 + 5,0 + 2,2 = 10,5$.',
      pedagogicalTip:
        'Đọc kỹ yêu cầu: làm tròn MỖI số $\\Delta_Q, s^2, s$ đến hàng phần mười trước khi cộng lại ($3,3 + 5,0 + 2,2 = 10,5$).',
      points: 0.5,
    },
    {
      id: 'ck1-d2-p3-q4',
      part: 'part3',
      number: 4,
      topic: 'Tọa độ đỉnh hình thang vuông trong không gian Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho hình thang $ABCD$ vuông tại $A$ và $B$ với $A(1; 1; 2)$, $B(3; 2; 0)$, $C(5; 0; 1)$ và diện tích hình thang bằng $18$. Biết $D(a; b; c)$, tính $a + b + c$.',
      tikzType: 'ck1_d2_p3_q4',
      acceptableAnswers: ['7'],
      explanation:
        'Ta có $\\overrightarrow{AB} = (2; 1; -2) \\Rightarrow AB = 3$ và $\\overrightarrow{BC} = (2; -2; 1) \\Rightarrow BC = 3$ (kiểm tra $\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 0$). Vì $ABCD$ là hình thang vuông tại $A, B$ nên hai đáy là $AD \\parallel BC$ và cùng hướng: $\\overrightarrow{AD} = k\\overrightarrow{BC}$ ($k > 0$). Diện tích $S = \\dfrac{(BC + AD)\\cdot AB}{2} = \\dfrac{(3 + 3k)\\cdot 3}{2} = 18 \\Leftrightarrow 3 + 3k = 12 \\Leftrightarrow k = 3$. Suy ra $\\overrightarrow{AD} = 3(2; -2; 1) = (6; -6; 3) \\Rightarrow D(7; -5; 5)$. Vậy $a + b + c = 7 + (-5) + 5 = 7$.',
      pedagogicalTip:
        'Trong hình thang $ABCD$ vuông tại $A, B$, chiều cao là $AB$, hai đáy là $BC$ và $AD$ cùng hướng nên $\\overrightarrow{AD} = k\\overrightarrow{BC}$ với $k > 0$.',
      points: 0.5,
    },
  ],
  part4: [
    {
      id: 'ck1-d2-p4-q1',
      part: 'part4',
      number: 1,
      topic: 'Số trung bình và độ lệch chuẩn của hai mẫu số liệu ghép nhóm',
      problemStatement:
        'Thời gian chạy tập luyện cự li $100$ m (giây) của hai vận động viên A và B trong $25$ lần chạy được cho ở bảng sau:\n[BẢNG_TOÁN]\nThời gian (giây) | $[10,0; 10,2)$ | $[10,2; 10,4)$ | $[10,4; 10,6)$ | $[10,6; 10,8)$ | $[10,8; 11,0)$\nVận động viên A | $3$ | $9$ | $7$ | $4$ | $2$\nVận động viên B | $2$ | $6$ | $9$ | $5$ | $3$\n[/BẢNG_TOÁN]\na) Tính số trung bình của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần nghìn).\nb) Tính độ lệch chuẩn của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần nghìn) và cho biết vận động viên nào chạy nhanh hơn (theo số trung bình).',
      conclusionTarget:
        '$\\bar{x}_A = 10,444$; $\\bar{x}_B = 10,508$; $s_A \\approx 0,223$; $s_B \\approx 0,223$; vận động viên A chạy nhanh hơn.',
      steps: [
        {
          id: 'ck1-d2-p4-q1-s1',
          originalIndex: 1,
          roleDescription: 'Xác định các giá trị đại diện và tính số trung bình của VĐV A (ý a)',
          content:
            'Giá trị đại diện của $5$ nhóm lần lượt là $10,1; 10,3; 10,5; 10,7; 10,9$. Với VĐV A ($n = 25$): $\\bar{x}_A = \\dfrac{3\\cdot 10,1 + 9\\cdot 10,3 + 7\\cdot 10,5 + 4\\cdot 10,7 + 2\\cdot 10,9}{25} = \\dfrac{261,1}{25} = 10,444$ (giây).',
        },
        {
          id: 'ck1-d2-p4-q1-s2',
          originalIndex: 2,
          roleDescription: 'Tính số trung bình của VĐV B (ý a)',
          content:
            'Với VĐV B ($n = 25$): $\\bar{x}_B = \\dfrac{2\\cdot 10,1 + 6\\cdot 10,3 + 9\\cdot 10,5 + 5\\cdot 10,7 + 3\\cdot 10,9}{25} = \\dfrac{262,7}{25} = 10,508$ (giây).',
        },
        {
          id: 'ck1-d2-p4-q1-s3',
          originalIndex: 3,
          roleDescription: 'Tính phương sai và độ lệch chuẩn của hai VĐV (ý b)',
          content:
            'Phương sai và độ lệch chuẩn của VĐV A: $s_A^2 = 0,049664 \\Rightarrow s_A = \\sqrt{0,049664} \\approx 0,223$ (giây). Của VĐV B: $s_B^2 = 0,049536 \\Rightarrow s_B = \\sqrt{0,049536} \\approx 0,223$ (giây).',
        },
        {
          id: 'ck1-d2-p4-q1-s4',
          originalIndex: 4,
          roleDescription: 'Kết luận vận động viên chạy nhanh hơn (ý b)',
          content:
            'Vì thời gian chạy trung bình của VĐV A nhỏ hơn của VĐV B ($10,444 < 10,508$) nên theo số trung bình, vận động viên A chạy nhanh hơn vận động viên B.',
        },
      ],
      pedagogicalTip:
        'Trong môn chạy tốc độ, thời gian hoàn thành quãng đường càng nhỏ thì vận động viên chạy càng nhanh.',
      teacherAnalysis:
        'Bài tự luận giúp học sinh thực hành tính $\\bar{x}, s$ với số thập phân nhỏ và diễn giải kết quả đúng ngữ cảnh thể thao.',
      points: 1.0,
    },
    {
      id: 'ck1-d2-p4-q2',
      part: 'part4',
      number: 2,
      topic: 'Ứng dụng đạo hàm vào bài toán chuyển động cơ học',
      problemStatement:
        'Một vật chuyển động theo quy luật $s(t) = -t^3 + 15t^2$, với $t$ (giây) là thời gian tính từ lúc bắt đầu chuyển động và $s$ (mét) là quãng đường đi được.\na) Viết công thức vận tốc $v(t)$ và tính vận tốc tại thời điểm $t = 2$ giây.\nb) Tính quãng đường vật đi được từ lúc bắt đầu đến lúc dừng hẳn.\nc) Tìm vận tốc lớn nhất của vật trong $8$ giây đầu tiên.',
      conclusionTarget:
        '$v(t) = -3t^2 + 30t$, $v(2) = 48$ m/s; quãng đường đến khi dừng là $500$ m; vận tốc lớn nhất trong $8$ giây đầu là $75$ m/s.',
      steps: [
        {
          id: 'ck1-d2-p4-q2-s1',
          originalIndex: 1,
          roleDescription: 'Tìm công thức vận tốc và tính v(2) (ý a)',
          content:
            'Vận tốc tức thời của vật tại thời điểm $t$ là $v(t) = s\'(t) = -3t^2 + 30t$ (m/s). Tại thời điểm $t = 2$ giây, vận tốc của vật là $v(2) = -3 \\cdot 2^2 + 30 \\cdot 2 = 48$ (m/s).',
        },
        {
          id: 'ck1-d2-p4-q2-s2',
          originalIndex: 2,
          roleDescription: 'Tìm thời điểm dừng hẳn và quãng đường đi được (ý b)',
          content:
            'Vật dừng hẳn khi $v(t) = 0 \\Leftrightarrow -3t^2 + 30t = 0 \\Leftrightarrow t = 0$ (lúc bắt đầu) hoặc $t = 10$ (giây). Quãng đường vật đi được đến khi dừng hẳn là $s(10) = -10^3 + 15 \\cdot 10^2 = 500$ (m).',
        },
        {
          id: 'ck1-d2-p4-q2-s3',
          originalIndex: 3,
          roleDescription: 'Tính đạo hàm của v(t) để tìm cực trị trên [0; 8] (ý c)',
          content:
            'Xét hàm vận tốc $v(t) = -3t^2 + 30t$ trên đoạn $[0; 8]$. Ta có $v\'(t) = -6t + 30 = 0 \\Leftrightarrow t = 5 \\in [0; 8]$.',
        },
        {
          id: 'ck1-d2-p4-q2-s4',
          originalIndex: 4,
          roleDescription: 'So sánh giá trị và kết luận vận tốc lớn nhất (ý c)',
          content:
            'Ta có $v(0) = 0$, $v(5) = -3\\cdot 25 + 30\\cdot 5 = 75$, $v(8) = -3\\cdot 64 + 30\\cdot 8 = 48$. Vậy vận tốc lớn nhất của vật trong $8$ giây đầu tiên là $75$ m/s (đạt được tại $t = 5$ giây).',
        },
      ],
      pedagogicalTip:
        'Nhớ công thức vật lý cơ bản: $v(t) = s\'(t)$, vật dừng lại khi $v(t) = 0$, vận tốc đạt cực đại khi $v\'(t) = a(t) = 0$.',
      teacherAnalysis:
        'Bài toán liên môn Toán - Vật lý chuẩn yêu cầu cần đạt của Chương trình GDPT 2018.',
      points: 1.0,
    },
  ],
};
