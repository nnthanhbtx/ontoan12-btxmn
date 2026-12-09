import { LessonInfo } from '../lessons/types';
import { ExamSet } from '../../types/exam';
import { makeMC, makeTF, makeSA, makeSO, makeLessonExam } from '../lessons/helpers';

// ============================================================================
// CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM
// ============================================================================

function buildG11Bai8Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b8-d1' : 'g11-b8-d2';
  const topic = 'Bài 8. Mẫu số liệu ghép nhóm';
  const f1 = variant === 1 ? 5 : 4;
  const f2 = variant === 1 ? 12 : 10;
  const f3 = variant === 1 ? 15 : 16;
  const f4 = variant === 1 ? 8 : 10;
  const totalN = f1 + f2 + f3 + f4; // 40

  const part1 = [
    makeMC(
      p, 1, topic,
      `Cho nhóm số liệu $[150; 160)$. Độ dài của nhóm số liệu này bằng:`,
      [`$10$`, `$155$`, `$150$`, `$160$`],
      'A',
      `Độ dài của nhóm $[a; b)$ là hiệu $b - a = 160 - 150 = 10$ (SGK trang 59).`,
      'Độ dài của nhóm $[a; b)$ bằng $b - a$, còn giá trị đại diện bằng $\\frac{a+b}{2}$.'
    ),
    makeMC(
      p, 2, topic,
      `Trong nhóm số liệu $[40; 50)$, đầu mút trái và đầu mút phải của nhóm lần lượt là:`,
      [`$40$ và $50$`, `$50$ và $40$`, `$45$ và $10$`, `$40$ và $49$`],
      'A',
      `Theo định nghĩa SGK trang 59: Với nhóm $[a; b)$, $a = 40$ là đầu mút trái và $b = 50$ là đầu mút phải.`,
      'Nhóm $[a; b)$ chứa đầu mút trái $a$ và không chứa đầu mút phải $b$.'
    ),
    makeMC(
      p, 3, topic,
      `Giá trị $x = 50$ thuộc nhóm nào trong các nhóm số liệu liên tiếp $[30; 40),\\ [40; 50),\\ [50; 60),\\ [60; 70)$?`,
      [`$[50; 60)$`, `$[40; 50)$`, `Cả hai nhóm $[40; 50)$ và $[50; 60)$`, `$[60; 70)$`],
      'A',
      `Vì nửa khoảng $[40; 50)$ là $40 \\le x < 50$ và $[50; 60)$ là $50 \\le x < 60$ nên $x = 50$ thuộc nhóm $[50; 60)$.`,
      'Đầu mút chung luôn thuộc về nhóm đứng ngay sau (có dấu ngoặc vuông).'
    ),
    makeMC(
      p, 4, topic,
      `Khảo sát thời gian tự học (phút) của một nhóm học sinh thu được bảng tần số ghép nhóm: $[0; 30): ${f1}$; $[30; 60): ${f2}$; $[60; 90): ${f3}$; $[90; 120): ${f4}$. Cỡ mẫu $n$ của mẫu số liệu ghép nhóm trên là:`,
      [`$${totalN}$`, `$${f2 + f3}$`, `$120$`, `$30$`],
      'A',
      `Cỡ mẫu bằng tổng các tần số: $n = ${f1} + ${f2} + ${f3} + ${f4} = ${totalN}$.`,
      'Cỡ mẫu $n = m_1 + m_2 + \\dots + m_k$.'
    ),
    makeMC(
      p, 5, topic,
      `Với bảng số liệu ở câu 4, số học sinh có thời gian tự học từ $60$ phút trở lên là:`,
      [`$${f3 + f4}$`, `$${f3}$`, `$${f1 + f2}$`, `$${f4}$`],
      'A',
      `Thời gian từ $60$ phút trở lên gồm hai nhóm $[60; 90)$ và $[90; 120)$, có tổng tần số là $${f3} + ${f4} = ${f3 + f4}$.`,
      'Cộng tần số của tất cả các nhóm thỏa mãn điều kiện.'
    ),
    makeMC(
      p, 6, topic,
      `Khi hiệu chỉnh các nhóm số liệu nguyên rời rạc $[1; 5],\\ [6; 10],\\ [11; 15]$ thành các nửa khoảng liên tiếp để tính các số đặc trưng (Chú ý SGK trang 60), nhóm $[6; 10]$ được hiệu chỉnh thành:`,
      [
        `$[5,5;\\ 10,5)$`,
        `$[6;\\ 10)$`,
        `$[5,5;\\ 10)$`,
        `$[6;\\ 11)$`,
      ],
      'A',
      `Theo quy tắc hiệu chỉnh SGK trang 60: Nhóm số nguyên $[k_1; k_2]$ được hiệu chỉnh thành nửa khoảng $[k_1 - 0,5;\\ k_2 + 0,5)$, tức là $[5,5;\\ 10,5)$.`,
      'Trừ $0,5$ ở đầu mút trái và cộng $0,5$ ở đầu mút phải.'
    ),
    makeMC(
      p, 7, topic,
      `Sau khi hiệu chỉnh nhóm số nguyên $[6; 10]$ thành $[5,5;\\ 10,5)$, độ dài của nhóm sau hiệu chỉnh bằng:`,
      [`$5$`, `$4$`, `$4,5$`, `$5,5$`],
      'A',
      `Độ dài của nhóm $[5,5;\\ 10,5)$ là $10,5 - 5,5 = 5$ (bằng đúng số giá trị nguyên từ $6$ đến $10$).`,
      'Sau hiệu chỉnh, độ dài nhóm bằng $10,5 - 5,5 = 5$.'
    ),
    makeMC(
      p, 8, topic,
      `Cho các số liệu rời rạc: $12; 15; 18; 19; 20; 22; 25; 29$. Nếu ghép nhóm các số liệu trên vào nhóm $[15; 22)$ thì tần số của nhóm $[15; 22)$ bằng:`,
      [`$4$`, `$5$`, `$3$`, `$6$`],
      'A',
      `Các giá trị thuộc nửa khoảng $[15; 22)$ (tức $15 \\le x < 22$) là $15; 18; 19; 20$, gồm $4$ giá trị (số $22$ không thuộc $[15; 22)$).`,
      'Chú ý loại giá trị bằng đầu mút phải $22$.'
    ),
    makeMC(
      p, 9, topic,
      `Tần số tích lũy của nhóm thứ $m$ trong bảng tần số ghép nhóm là:`,
      [
        `Tổng tần số của các nhóm từ nhóm thứ $1$ đến nhóm thứ $m$: $C_m = n_1 + n_2 + \\dots + n_m$`,
        `Tần số riêng của nhóm thứ $m$`,
        `Hiệu giữa cỡ mẫu $n$ và tần số nhóm $m$`,
        `Tỉ số giữa tần số nhóm $m$ và cỡ mẫu $n$`,
      ],
      'A',
      `Tần số tích lũy đến nhóm $m$ là tổng tất cả các tần số từ nhóm đầu tiên đến nhóm $m$.`,
      'Tần số tích lũy được dùng trực tiếp khi xác định nhóm chứa trung vị và tứ phân vị.'
    ),
    makeMC(
      p, 10, topic,
      `Một mẫu số liệu có giá trị nhỏ nhất là $11$ và giá trị lớn nhất là $48$. Nếu chia thành $4$ nhóm có độ dài đều bằng $10$ bắt đầu từ $10$ thì các nhóm lần lượt là:`,
      [
        `$[10; 20),\\ [20; 30),\\ [30; 40),\\ [40; 50)$`,
        `$[11; 21),\\ [21; 31),\\ [31; 41),\\ [41; 48)$`,
        `$[10; 20],\\ [20; 30],\\ [30; 40],\\ [40; 50]$`,
        `$[0; 10),\\ [10; 20),\\ [20; 30),\\ [30; 40)$`,
      ],
      'A',
      `Bốn nửa khoảng liên tiếp có độ dài $10$ phủ toàn bộ miền giá trị $[11; 48]$ là $[10; 20), [20; 30), [30; 40), [40; 50)$.`,
      'Các nhóm phải rời nhau, liên tiếp và phủ kín toàn bộ miền giá trị của mẫu.'
    ),
    makeMC(
      p, 11, topic,
      `Trong mẫu số liệu ghép nhóm có cỡ mẫu $n = 50$, nhóm $[20; 30)$ có tần số là $15$. Tần số tương đối (tỉ lệ phần trăm) của nhóm $[20; 30)$ bằng:`,
      [`$30\\%$`, `$15\\%$`, `$25\\%$`, `$20\\%$`],
      'A',
      `Tần số tương đối của nhóm là $f = \\frac{15}{50} \\cdot 100\\% = 30\\%$.`,
      'Tần số tương đối bằng $\\frac{m_i}{n} \\cdot 100\\%$.'
    ),
    makeMC(
      p, 12, topic,
      `Khi chuyển từ mẫu số liệu không ghép nhóm sang mẫu số liệu ghép nhóm thì:`,
      [
        `Thuận lợi cho việc tổng hợp, trình bày số liệu lớn nhưng không biết chính xác từng giá trị gốc`,
        `Luôn giữ nguyên chính xác 100% từng giá trị riêng lẻ của mẫu gốc`,
        `Cỡ mẫu của mẫu số liệu bị thay đổi`,
        `Chỉ áp dụng được cho mẫu có dưới $5$ số liệu`,
      ],
      'A',
      `Ghép nhóm giúp thu gọn và làm rõ xu thế của mẫu số liệu lớn, tuy nhiên thông tin chi tiết về từng giá trị riêng lẻ trong nhóm được thay bằng khoảng nhóm.`,
      'Hiểu rõ ưu điểm và đặc điểm của mẫu số liệu ghép nhóm (SGK trang 59).'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Khảo sát cân nặng (kg) của $40$ học sinh lớp 11A thu được bảng tần số ghép nhóm: $[40; 45): 4$; $[45; 50): 11$; $[50; 55): 15$; $[55; 60): 7$; $[60; 65): 3$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Mẫu số liệu được chia thành $5$ nhóm và mỗi nhóm đều có độ dài bằng $5$.`, isCorrect: true, exp: `$45 - 40 = 50 - 45 = \\dots = 5$.` },
        { text: `Nhóm có tần số lớn nhất là nhóm $[50; 55)$ với tần số bằng $15$.`, isCorrect: true, exp: `Tần số $15$ là lớn nhất trong bảng.` },
        { text: `Số học sinh có cân nặng dưới $50\\text{ kg}$ là $15$ học sinh.`, isCorrect: true, exp: `Gồm hai nhóm $[40; 45)$ và $[45; 50)$: $4 + 11 = 15$ học sinh.` },
        { text: `Học sinh nặng đúng $55\\text{ kg}$ được xếp vào nhóm $[50; 55)$.`, isCorrect: false, exp: `Giá trị $55\\text{ kg}$ thuộc nhóm $[55; 60)$ vì $[50; 55)$ không lấy đầu mút $55$.` },
      ],
      'Chú ý dấu ngoặc vuông và ngoặc tròn ở mỗi nhóm $[a; b)$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho dãy số liệu thô về số điểm kiểm tra của $12$ học sinh: $5; 6; 6,5; 7; 7; 7,5; 8; 8; 8,5; 9; 9,5; 9,5$. Ghép dãy số liệu trên thành $3$ nhóm $[5; 7),\\ [7; 9),\\ [9; 10]$:`,
      [
        { text: `Tần số của nhóm $[5; 7)$ là $3$.`, isCorrect: true, exp: `Các giá trị thuộc $[5; 7)$ là $5;\\ 6;\\ 6,5$ (3 giá trị).` },
        { text: `Tần số của nhóm $[7; 9)$ là $6$.`, isCorrect: true, exp: `Các giá trị thuộc $[7; 9)$ là $7;\\ 7;\\ 7,5;\\ 8;\\ 8;\\ 8,5$ (6 giá trị).` },
        { text: `Tần số của nhóm $[9; 10]$ là $3$.`, isCorrect: true, exp: `Các giá trị thuộc $[9; 10]$ là $9;\\ 9,5;\\ 9,5$ (3 giá trị).` },
        { text: `Tỉ lệ học sinh đạt từ $7$ điểm trở lên là $75\\%$.`, isCorrect: true, exp: `Có $6 + 3 = 9$ học sinh trên tổng số $12$ học sinh: $\\frac{9}{12} = 75\\%$.` },
      ],
      'Tổng các tần số sau khi ghép nhóm phải bằng đúng cỡ mẫu ban đầu $3 + 6 + 3 = 12$.'
    ),
    makeTF(
      p, 3, topic,
      `Thống kê số cuộc gọi điện thoại mỗi ngày của một nhân viên tổng đài theo các nhóm số nguyên rời rạc: $[10; 19],\\ [20; 29],\\ [30; 39],\\ [40; 49]$:`,
      [
        { text: `Sau khi hiệu chỉnh theo quy tắc SGK trang 60, nhóm $[10; 19]$ trở thành $[9,5;\\ 19,5)$.`, isCorrect: true, exp: `Lấy đầu mút trái trừ $0,5$ và đầu mút phải cộng $0,5$.` },
        { text: `Sau khi hiệu chỉnh, nhóm $[20; 29]$ trở thành $[19,5;\\ 29,5)$.`, isCorrect: true, exp: `Liên tiếp ngay sau nhóm $[9,5;\\ 19,5)$.` },
        { text: `Độ dài của mỗi nhóm sau khi hiệu chỉnh bằng $9$.`, isCorrect: false, exp: `Độ dài mỗi nhóm sau hiệu chỉnh là $19,5 - 9,5 = 10$.` },
        { text: `Giá trị đại diện của nhóm $[19,5;\\ 29,5)$ bằng $24,5$.`, isCorrect: true, exp: `$\\frac{19,5 + 29,5}{2} = 24,5$.` },
      ],
      'Quy tắc hiệu chỉnh số liệu rời rạc sang mẫu ghép nhóm liên tiếp (SGK trang 60).'
    ),
    makeTF(
      p, 4, topic,
      `Bảng thống kê quãng đường chạy bộ (km) trong tuần của các thành viên câu lạc bộ: $[5; 10): 6$; $[10; 15): 14$; $[15; 20): 18$; $[20; 25): 12$:`,
      [
        { text: `Câu lạc bộ có tất cả $50$ thành viên.`, isCorrect: true, exp: `$n = 6 + 14 + 18 + 12 = 50$.` },
        { text: `Tần số tích lũy của nhóm $[10; 15)$ là $20$.`, isCorrect: true, exp: `$C_2 = 6 + 14 = 20$.` },
        { text: `Tần số tích lũy của nhóm $[15; 20)$ là $38$.`, isCorrect: true, exp: `$C_3 = 6 + 14 + 18 = 38$.` },
        { text: `Số thành viên chạy từ $15\\text{ km}$ trở lên chiếm $60\\%$ tổng số thành viên.`, isCorrect: true, exp: `Có $18 + 12 = 30$ người trên $50$ người, chiếm $\\frac{30}{50} = 60\\%$.` },
      ],
      'Kiểm tra tần số tích lũy của nhóm cuối cùng phải bằng cỡ mẫu $n = 50$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Tính độ dài của nhóm số liệu $[12,5;\\ 17,5)$.`,
      ['5'],
      `Độ dài nhóm là $17,5 - 12,5 = 5$.`,
      'Lấy đầu mút phải trừ đầu mút trái.'
    ),
    makeSA(
      p, 2, topic,
      `Tính giá trị đại diện của nhóm số liệu $[20; 30)$.`,
      ['25'],
      `Giá trị đại diện là $\\frac{20 + 30}{2} = 25$.`,
      'Giá trị đại diện là trung bình cộng hai đầu mút.'
    ),
    makeSA(
      p, 3, topic,
      `Cho bảng tần số ghép nhóm gồm 4 nhóm có tần số lần lượt là $8; 15; 19; 8$. Tính cỡ mẫu $n$.`,
      ['50'],
      `Cỡ mẫu $n = 8 + 15 + 19 + 8 = 50$.`,
      'Cộng tất cả các tần số.'
    ),
    makeSA(
      p, 4, topic,
      `Cho mẫu số liệu thô: $11; 13; 14; 15; 17; 19; 20; 21$. Khi ghép nhóm, tần số của nhóm $[15; 20)$ bằng bao nhiêu?`,
      ['3'],
      `Các giá trị thuộc $[15; 20)$ là $15; 17; 19$ (3 giá trị; số $20$ không thuộc nhóm này).`,
      'Đếm các giá trị thỏa mãn $15 \\le x < 20$.'
    ),
    makeSA(
      p, 5, topic,
      `Khi hiệu chỉnh nhóm số nguyên rời rạc $[11; 20]$ thành nửa khoảng $[a; b)$, giá trị của đầu mút phải $b$ bằng bao nhiêu?`,
      ['20.5', '20,5'],
      `Nhóm $[11; 20]$ được hiệu chỉnh thành $[10,5;\\ 20,5)$ nên $b = 20,5$.`,
      'Đầu mút phải cộng thêm $0,5$.'
    ),
    makeSA(
      p, 6, topic,
      `Trong mẫu số liệu ghép nhóm cỡ mẫu $n = 40$, biết $3$ nhóm đầu có tần số lần lượt là $5; 11; 14$. Tính tần số của nhóm thứ $4$ (nhóm cuối cùng).`,
      ['10'],
      `Tần số nhóm thứ 4 là $40 - (5 + 11 + 14) = 10$.`,
      'Tổng các tần số bằng $n = 40$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho mẫu số liệu về chiều cao (cm) của $10$ cây giống: $12; 14; 15; 16; 18; 19; 21; 22; 24; 27$. Hãy sắp xếp các bước ghép mẫu số liệu trên thành $3$ nhóm $[10; 16),\\ [16; 22),\\ [22; 28)$.`,
      `Lập được bảng tần số ghép nhóm hoàn chỉnh.`,
      [
        { role: 'Xác định các nhóm số liệu', content: `Chia miền giá trị thành $3$ nhóm có cùng độ dài bằng $6$: $[10; 16),\\ [16; 22),\\ [22; 28)$.` },
        { role: 'Đếm tần số của từng nhóm', content: `Nhóm $[10; 16)$ gồm $\\{12; 14; 15\\}$ có tần số $m_1 = 3$; nhóm $[16; 22)$ gồm $\\{16; 18; 19; 21\\}$ có tần số $m_2 = 4$; nhóm $[22; 28)$ gồm $\\{22; 24; 27\\}$ có tần số $m_3 = 3$.` },
        { role: 'Kiểm tra tổng tần số và hoàn thành bảng', content: `Kiểm tra $m_1 + m_2 + m_3 = 3 + 4 + 3 = 10 = n$ và lập bảng tần số ghép nhóm.` },
      ],
      'Thực hiện đúng 3 bước trong Quy trình ghép nhóm mẫu số liệu (SGK trang 60).',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 60.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Hiệu chỉnh bảng tần số ghép nhóm số ngày nghỉ của công nhân theo các đoạn rời rạc $[1; 3],\\ [4; 6],\\ [7; 9]$ để tính các số đặc trưng đo xu thế trung tâm.`,
      `Thu được các nhóm nửa khoảng liên tiếp.`,
      [
        { role: 'Xác định khoảng cách giữa hai nhóm kế tiếp', content: `Các số liệu là số nguyên rời rạc, khoảng trống giữa đầu mút phải nhóm trước và đầu mút trái nhóm sau là $1$ đơn vị.` },
        { role: 'Mở rộng mỗi đầu mút $0,5$ đơn vị', content: `Mở rộng đầu mút trái sang trái $0,5$ và đầu mút phải sang phải $0,5$: $[1; 3] \\to [0,5;\\ 3,5)$; $[4; 6] \\to [3,5;\\ 6,5)$; $[7; 9] \\to [6,5;\\ 9,5)$.` },
        { role: 'Giữ nguyên tần số của từng nhóm', content: `Lập bảng tần số ghép nhóm mới với các nhóm $[0,5;\\ 3,5),\\ [3,5;\\ 6,5),\\ [6,5;\\ 9,5)$ có tần số tương ứng không đổi.` },
      ],
      'Quy tắc hiệu chỉnh Chú ý SGK trang 60.',
      'Bước chuẩn bị bắt buộc trước khi áp dụng công thức Trung vị, Tứ phân vị và Mốt.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b8_d1' : 'g11_b8_d2',
    `Đề ôn Bài 8 - Đề số ${variant}`,
    'Bài 8. Mẫu số liệu ghép nhóm (SGK Toán 11 Tập 1 trang 58)',
    'Đề ôn tập cấu trúc bảng tần số ghép nhóm, quy trình ghép nhóm và hiệu chỉnh số liệu rời rạc.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai9Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b9-d1' : 'g11-b9-d2';
  const topic = 'Bài 9. Các số đặc trưng đo xu thế trung tâm';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Để tính **số trung bình** $\\bar{x}$ của mẫu số liệu ghép nhóm, với mỗi nhóm $[a_i; a_{i+1})$ ta cần xác định giá trị đại diện $x_i$ theo công thức:`,
      [
        `$x_i = \\frac{a_i + a_{i+1}}{2}$`,
        `$x_i = a_{i+1} - a_i$`,
        `$x_i = \\sqrt{a_i \\cdot a_{i+1}}$`,
        `$x_i = a_i$`,
      ],
      'A',
      `Theo SGK trang 62: Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là trung bình cộng hai đầu mút $x_i = \\frac{a_i + a_{i+1}}{2}$.`,
      'Giá trị đại diện là trung điểm của đoạn $[a_i; a_{i+1}]$.'
    ),
    makeMC(
      p, 2, topic,
      `Cho mẫu số liệu ghép nhóm có $3$ nhóm $[0; 10),\\ [10; 20),\\ [20; 30)$ với tần số lần lượt là $2;\\ 5;\\ 3$. Số trung bình cộng $\\bar{x}$ của mẫu số liệu trên bằng:`,
      [`$16$`, `$15$`, `$14$`, `$17$`],
      'A',
      `Các giá trị đại diện là $5;\\ 15;\\ 25$. Cỡ mẫu $n = 10$. Khi đó $\\bar{x} = \\frac{2\\cdot 5 + 5\\cdot 15 + 3\\cdot 25}{10} = \\frac{10 + 75 + 75}{10} = 16$.`,
      'Áp dụng công thức $\\bar{x} = \\frac{m_1 x_1 + m_2 x_2 + m_3 x_3}{n}$.'
    ),
    makeMC(
      p, 3, topic,
      `Công thức tính **trung vị** $M_e$ của mẫu số liệu ghép nhóm (với nhóm chứa trung vị là $[u_m; u_{m+1})$, tần số $n_m$, tần số tích lũy nhóm trước là $C$) là:`,
      [
        `$M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$`,
        `$M_e = u_m + \\frac{\\frac{n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$`,
        `$M_e = u_m + \\frac{n - C}{n_m} \\cdot (u_{m+1} - u_m)$`,
        `$M_e = \\frac{u_m + u_{m+1}}{2}$`,
      ],
      'A',
      `Theo khung kiến thức SGK trang 64: $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$.`,
      '$M_e$ ứng với mốc $\\frac{n}{2}$; $Q_1$ ứng với mốc $\\frac{n}{4}$; $Q_3$ ứng với mốc $\\frac{3n}{4}$.'
    ),
    makeMC(
      p, 4, topic,
      `Cho bảng tần số ghép nhóm cỡ mẫu $n = 40$: $[10; 20): 6$; $[20; 30): 10$; $[30; 40): 16$; $[40; 50): 8$. Nhóm chứa trung vị $M_e$ là:`,
      [`$[30; 40)$`, `$[20; 30)$`, `$[40; 50)$`, `$[10; 20)$`],
      'A',
      `Ta có $\\frac{n}{2} = 20$. Tần số tích lũy lần lượt là $6;\\ 16;\\ 32;\\ 40$. Nhóm đầu tiên có tần số tích lũy $\\ge 20$ là nhóm $[30; 40)$ (với $C_3 = 32 \\ge 20$).`,
      'Nhóm chứa trung vị là nhóm đầu tiên có tần số tích lũy $\\ge \\frac{n}{2}$.'
    ),
    makeMC(
      p, 5, topic,
      `Với bảng tần số ở câu 4 ($[10; 20): 6$; $[20; 30): 10$; $[30; 40): 16$; $[40; 50): 8$), giá trị của trung vị $M_e$ bằng:`,
      [`$32,5$`, `$35$`, `$31,5$`, `$34$`],
      'A',
      `Nhóm chứa trung vị là $[30; 40)$ có $u_m = 30,\\ n_m = 16,\\ C = 6 + 10 = 16,\\ u_{m+1} - u_m = 10$. Suy ra $M_e = 30 + \\frac{20 - 16}{16} \\cdot 10 = 32,5$.`,
      'Thay đúng $C = 16$ (tần số tích lũy của các nhóm đứng TRƯỚC nhóm chứa trung vị).'
    ),
    makeMC(
      p, 6, topic,
      `Với bảng tần số ở câu 4 ($[10; 20): 6$; $[20; 30): 10$; $[30; 40): 16$; $[40; 50): 8$), nhóm chứa **mốt** $M_o$ là:`,
      [`$[30; 40)$`, `$[20; 30)$`, `$[40; 50)$`, `$[10; 20)$`],
      'A',
      `Nhóm chứa mốt là nhóm có tần số lớn nhất ($n_3 = 16$), tức là nhóm $[30; 40)$ (SGK trang 67).`,
      'Nhóm chứa mốt luôn là nhóm có tần số lớn nhất.'
    ),
    makeMC(
      p, 7, topic,
      `Với bảng tần số ở câu 4 ($[10; 20): 6$; $[20; 30): 10$; $[30; 40): 16$; $[40; 50): 8$), giá trị của **mốt** $M_o$ bằng:`,
      [`$34,29$ (xấp xỉ $\\frac{240}{7}$)`, `$35$`, `$32,5$`, `$36$`],
      'A',
      `Nhóm chứa mốt $[30; 40)$ có $n_m = 16,\\ n_{m-1} = 10,\\ n_{m+1} = 8$. Suy ra $M_o = 30 + \\frac{16 - 10}{(16 - 10) + (16 - 8)} \\cdot 10 = 30 + \\frac{6}{14} \\cdot 10 = \\frac{240}{7} \\approx 34,29$.`,
      'Áp dụng công thức $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.'
    ),
    makeMC(
      p, 8, topic,
      `Tứ phân vị thứ hai $Q_2$ của mẫu số liệu ghép nhóm luôn bằng:`,
      [`Trung vị $M_e$`, `Số trung bình $\\bar{x}$`, `Mốt $M_o$`, `$\\frac{Q_1 + Q_3}{2}$`],
      'A',
      `Theo định nghĩa SGK trang 65: Tứ phân vị thứ hai $Q_2$ chính là trung vị $M_e$.`,
      '$Q_2 = M_e$ chia mẫu số liệu thành hai phần 50% – 50%.'
    ),
    makeMC(
      p, 9, topic,
      `Với bảng tần số ở câu 4 ($n = 40$; $[10; 20): 6$; $[20; 30): 10$; $[30; 40): 16$; $[40; 50): 8$), tứ phân vị thứ nhất $Q_1$ bằng:`,
      [`$24$`, `$25$`, `$22$`, `$26$`],
      'A',
      `Ta có $\\frac{n}{4} = 10$. Nhóm chứa $Q_1$ là $[20; 30)$ (tần số tích lũy $6 + 10 = 16 \\ge 10$) với $u_p = 20,\\ n_p = 10,\\ C = 6$. Khi đó $Q_1 = 20 + \\frac{10 - 6}{10} \\cdot 10 = 24$.`,
      'Tìm nhóm đầu tiên có tần số tích lũy $\\ge \\frac{n}{4}$.'
    ),
    makeMC(
      p, 10, topic,
      `Với bảng tần số ở câu 4 ($n = 40$; $[10; 20): 6$; $[20; 30): 10$; $[30; 40): 16$; $[40; 50): 8$), tứ phân vị thứ ba $Q_3$ bằng:`,
      [`$38,75$`, `$37,5$`, `$40$`, `$36,25$`],
      'A',
      `Ta có $\\frac{3n}{4} = 30$. Nhóm chứa $Q_3$ là $[30; 40)$ (tần số tích lũy $32 \\ge 30$) với $u_q = 30,\\ n_q = 16,\\ C = 16$. Khi đó $Q_3 = 30 + \\frac{30 - 16}{16} \\cdot 10 = 38,75$.`,
      'Tìm nhóm đầu tiên có tần số tích lũy $\\ge \\frac{3n}{4}$.'
    ),
    makeMC(
      p, 11, topic,
      `Khi mẫu số liệu có một vài giá trị quá lớn hoặc quá nhỏ (giá trị bất thường / ngoại lệ), số đặc trưng nào sau đây thích hợp nhất để đại diện cho xu thế trung tâm của mẫu?`,
      [`Trung vị $M_e$`, `Số trung bình $\\bar{x}$`, `Cỡ mẫu $n$`, `Độ dài nhóm`],
      'A',
      `Theo Ý nghĩa SGK trang 64: Trung vị không bị ảnh hưởng bởi các giá trị quá lớn hoặc quá nhỏ trong mẫu số liệu.`,
      'Trung vị bền vững trước các giá trị ngoại lệ hơn số trung bình.'
    ),
    makeMC(
      p, 12, topic,
      `Trong công thức tính mốt $M_o$, nếu nhóm chứa mốt là nhóm đầu tiên ($m = 1$) thì tần số $n_0$ của nhóm đứng trước nó được quy ước bằng:`,
      [`$n_0 = 0$`, `$n_0 = 1$`, `$n_0 = n_1$`, `$n_0 = n_2$`],
      'A',
      `Theo Chú ý SGK trang 67: Nếu nhóm chứa mốt là nhóm đầu tiên thì ta lấy $n_0 = 0$; nếu là nhóm cuối cùng thì lấy $n_{k+1} = 0$.`,
      'Quy ước biên $n_0 = 0$ và $n_{k+1} = 0$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Khảo sát điểm thi môn Toán của $40$ học sinh thu được bảng ghép nhóm: $[2; 4): 2$; $[4; 6): 8$; $[6; 8): 20$; $[8; 10): 10$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Giá trị đại diện của $4$ nhóm lần lượt là $3;\\ 5;\\ 7;\\ 9$.`, isCorrect: true, exp: `Trung bình cộng hai đầu mút của từng nhóm.` },
        { text: `Điểm trung bình của $40$ học sinh là $\\bar{x} = 6,9$.`, isCorrect: true, exp: `$\\bar{x} = \\frac{2\\cdot 3 + 8\\cdot 5 + 20\\cdot 7 + 10\\cdot 9}{40} = \\frac{276}{40} = 6,9$.` },
        { text: `Trung vị của mẫu số liệu ghép nhóm trên là $M_e = 7,0$.`, isCorrect: true, exp: `$\\frac{n}{2} = 20$, nhóm chứa $M_e$ là $[6; 8)$ với $C = 10, n_m = 20 \\Rightarrow M_e = 6 + \\frac{20 - 10}{20}\\cdot 2 = 7,0$.` },
        { text: `Mốt của mẫu số liệu ghép nhóm trên là $M_o = 7,09$ (làm tròn đến hàng phần trăm).`, isCorrect: true, exp: `Nhóm chứa mốt $[6; 8)$: $M_o = 6 + \\frac{20 - 8}{(20 - 8) + (20 - 10)}\\cdot 2 = 6 + \\frac{12}{22}\\cdot 2 \\approx 7,09$.` },
      ],
      'Bài toán tổng hợp đầy đủ 3 số đặc trưng $\\bar{x},\\ M_e,\\ M_o$ trên cùng một bảng số liệu.'
    ),
    makeTF(
      p, 2, topic,
      `Với cùng bảng điểm thi của $40$ học sinh ở câu 1 ($[2; 4): 2$; $[4; 6): 8$; $[6; 8): 20$; $[8; 10): 10$), xét các tứ phân vị $Q_1, Q_2, Q_3$:`,
      [
        { text: `Nhóm chứa tứ phân vị thứ nhất $Q_1$ là nhóm $[4; 6)$.`, isCorrect: true, exp: `$\\frac{n}{4} = 10$; tần số tích lũy đến nhóm $[4; 6)$ là $2 + 8 = 10 \\ge 10$.` },
        { text: `Giá trị của tứ phân vị thứ nhất là $Q_1 = 6,0$.`, isCorrect: true, exp: `$Q_1 = 4 + \\frac{10 - 2}{8} \\cdot 2 = 6,0$.` },
        { text: `Nhóm chứa tứ phân vị thứ ba $Q_3$ là nhóm $[6; 8)$.`, isCorrect: true, exp: `$\\frac{3n}{4} = 30$; tần số tích lũy đến nhóm $[6; 8)$ là $2 + 8 + 20 = 30 \\ge 30$.` },
        { text: `Giá trị của tứ phân vị thứ ba là $Q_3 = 8,0$.`, isCorrect: true, exp: `$Q_3 = 6 + \\frac{30 - 10}{20} \\cdot 2 = 8,0$.` },
      ],
      'Khi mốc $\\frac{n}{4}$ hoặc $\\frac{3n}{4}$ bằng đúng tần số tích lũy của một nhóm thì tứ phân vị bằng đúng đầu mút phải của nhóm đó.'
    ),
    makeTF(
      p, 3, topic,
      `Một cửa hàng giày thống kê cỡ giày bán được trong tháng để nhập hàng cho tháng tới. Xét ý nghĩa của các số đặc trưng đo xu thế trung tâm:`,
      [
        { text: `Chủ cửa hàng nên quan tâm nhất đến **Mốt** ($M_o$) để biết cỡ giày nào có nhiều khách mua nhất.`, isCorrect: true, exp: `Mốt đặc trưng cho giá trị/nhóm xuất hiện nhiều nhất.` },
        { text: `Trung vị $M_e$ cho biết mốc chia đôi $50\\%$ số liệu phía dưới và $50\\%$ số liệu phía trên.`, isCorrect: true, exp: `Đúng theo ý nghĩa của trung vị SGK trang 64.` },
        { text: `Ba tứ phân vị $Q_1, Q_2, Q_3$ chia mẫu số liệu đã sắp xếp thành $4$ phần, mỗi phần chứa khoảng $25\\%$ số liệu.`, isCorrect: true, exp: `Đúng theo ý nghĩa của tứ phân vị SGK trang 65.` },
        { text: `Số trung bình cộng $\\bar{x}$ luôn trùng với Mốt $M_o$ trong mọi mẫu số liệu ghép nhóm.`, isCorrect: false, exp: `$\\bar{x}$ và $M_o$ thường khác nhau khi phân bố không đối xứng.` },
      ],
      'Hiểu rõ ý nghĩa thực tiễn để chọn số đặc trưng phù hợp với mục đích thống kê (SGK trang 62–68).'
    ),
    makeTF(
      p, 4, topic,
      `Thời gian chờ khám bệnh (phút) của $20$ bệnh nhân được cho bởi bảng: $[0; 10): 4$; $[10; 20): 6$; $[20; 30): 6$; $[30; 40): 4$:`,
      [
        { text: `Số trung bình thời gian chờ là $\\bar{x} = 20$ phút.`, isCorrect: true, exp: `$\\bar{x} = \\frac{4\\cdot 5 + 6\\cdot 15 + 6\\cdot 25 + 4\\cdot 35}{20} = \\frac{400}{20} = 20$ phút.` },
        { text: `Trung vị của mẫu số liệu là $M_e = 20$ phút.`, isCorrect: true, exp: `$\\frac{n}{2} = 10$ trùng với tần số tích lũy nhóm $[10; 20)$ nên $M_e = 20$.` },
        { text: `Mẫu số liệu có phân bố đối xứng qua giá trị $20$.`, isCorrect: true, exp: `Các tần số $4; 6; 6; 4$ đối xứng hoàn toàn.` },
        { text: `Tứ phân vị thứ nhất là $Q_1 = 15$ phút.`, isCorrect: false, exp: `$\\frac{n}{4} = 5$ thuộc nhóm $[10; 20)$ với $C = 4, n_p = 6 \\Rightarrow Q_1 = 10 + \\frac{5 - 4}{6}\\cdot 10 = \\frac{35}{3} \\approx 11,67$ phút.` },
      ],
      'Khi bảng tần số đối xứng hoàn toàn thì $\\bar{x} = M_e$ nằm đúng tại điểm chính giữa.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho mẫu số liệu ghép nhóm: $[0; 10): 3$; $[10; 20): 5$; $[20; 30): 2$. Tính số trung bình cộng $\\bar{x}$.`,
      ['14'],
      `Ta có $\\bar{x} = \\frac{3\\cdot 5 + 5\\cdot 15 + 2\\cdot 25}{10} = \\frac{15 + 75 + 50}{10} = 14$.`,
      'Tính giá trị đại diện $5; 15; 25$ rồi áp dụng công thức số trung bình.'
    ),
    makeSA(
      p, 2, topic,
      `Cho mẫu số liệu ghép nhóm cỡ mẫu $n = 20$: $[10; 20): 5$; $[20; 30): 10$; $[30; 40): 5$. Tính trung vị $M_e$.`,
      ['25'],
      `Ta có $\\frac{n}{2} = 10$, nhóm chứa trung vị là $[20; 30)$ với $C = 5,\\ n_m = 10 \\Rightarrow M_e = 20 + \\frac{10 - 5}{10}\\cdot 10 = 25$.`,
      'Áp dụng công thức trung vị $M_e$.'
    ),
    makeSA(
      p, 3, topic,
      `Với mẫu số liệu ở câu 2 ($[10; 20): 5$; $[20; 30): 10$; $[30; 40): 5$), tính mốt $M_o$.`,
      ['25'],
      `Nhóm chứa mốt $[20; 30)$ có $n_m = 10,\\ n_{m-1} = 5,\\ n_{m+1} = 5 \\Rightarrow M_o = 20 + \\frac{5}{5 + 5}\\cdot 10 = 25$.`,
      'Áp dụng công thức mốt $M_o$.'
    ),
    makeSA(
      p, 4, topic,
      `Với mẫu số liệu ở câu 2 ($n = 20$; $[10; 20): 5$; $[20; 30): 10$; $[30; 40): 5$), tính tứ phân vị thứ nhất $Q_1$.`,
      ['20'],
      `Ta có $\\frac{n}{4} = 5$. Nhóm $[10; 20)$ có tần số tích lũy đúng bằng $5$ nên $Q_1 = 10 + \\frac{5 - 0}{5}\\cdot 10 = 20$.`,
      'Áp dụng công thức tứ phân vị thứ nhất $Q_1$.'
    ),
    makeSA(
      p, 5, topic,
      `Với mẫu số liệu ở câu 2 ($n = 20$; $[10; 20): 5$; $[20; 30): 10$; $[30; 40): 5$), tính tứ phân vị thứ ba $Q_3$.`,
      ['30'],
      `Ta có $\\frac{3n}{4} = 15$. Nhóm $[20; 30)$ có tần số tích lũy $5 + 10 = 15$ nên $Q_3 = 20 + \\frac{15 - 5}{10}\\cdot 10 = 30$.`,
      'Áp dụng công thức tứ phân vị thứ ba $Q_3$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho mẫu số liệu ghép nhóm: $[0; 20): 4$; $[20; 40): 12$; $[40; 60): 4$. Tính hiệu $Q_3 - Q_1$.`,
      ['10'],
      `Cỡ mẫu $n = 20$. Ta có $\\frac{n}{4} = 5 \\Rightarrow Q_1 = 20 + \\frac{5 - 4}{12}\\cdot 20 = \\frac{65}{3}$; $\\frac{3n}{4} = 15 \\Rightarrow Q_3 = 20 + \\frac{15 - 4}{12}\\cdot 20 = \\frac{95}{3}$. Suy ra $Q_3 - Q_1 = \\frac{30}{3} = 10$.`,
      'Khoảng tứ phân vị $Q_3 - Q_1$ sẽ được dùng tiếp ở chương thống kê lớp 12.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Tính trung vị $M_e$ của mẫu số liệu ghép nhóm: $[10; 20): 4$; $[20; 30): 8$; $[30; 40): 5$; $[40; 50): 3$. Hãy sắp xếp các bước giải.`,
      `Tính được $M_e = 27,5$.`,
      [
        { role: 'Tính cỡ mẫu và xác định nhóm chứa trung vị', content: `Cỡ mẫu $n = 4 + 8 + 5 + 3 = 20 \\Rightarrow \\frac{n}{2} = 10$. Vì $4 < 10 \\le 4 + 8 = 12$ nên nhóm chứa trung vị là nhóm $[20; 30)$.` },
        { role: 'Xác định các tham số trong công thức', content: `Nhóm $[20; 30)$ có đầu mút trái $u_m = 20$, tần số $n_m = 8$, độ dài nhóm $u_{m+1} - u_m = 10$ và tần số tích lũy nhóm trước là $C = 4$.` },
        { role: 'Thay vào công thức tính trung vị', content: `Ta có $M_e = 20 + \\frac{10 - 4}{8} \\cdot 10 = 20 + 7,5 = 27,5$.` },
      ],
      'Quy trình 3 bước chuẩn tính trung vị của mẫu số liệu ghép nhóm (SGK trang 64).',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 64.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Tính mốt $M_o$ của mẫu số liệu ghép nhóm: $[10; 20): 4$; $[20; 30): 10$; $[30; 40): 6$. Hãy sắp xếp các bước giải.`,
      `Tính được $M_o = 26$.`,
      [
        { role: 'Xác định nhóm chứa mốt', content: `Tần số lớn nhất là $10$ nên nhóm chứa mốt là nhóm $[20; 30)$.` },
        { role: 'Xác định các đại lượng trong công thức', content: `Ta có $u_m = 20,\\ n_m = 10,\\ n_{m-1} = 4,\\ n_{m+1} = 6$ và độ dài nhóm $u_{m+1} - u_m = 10$.` },
        { role: 'Thay số tính $M_o$', content: `Áp dụng công thức: $M_o = 20 + \\frac{10 - 4}{(10 - 4) + (10 - 6)} \\cdot 10 = 20 + \\frac{6}{10} \\cdot 10 = 26$.` },
      ],
      'Quy trình 3 bước chuẩn tính mốt của mẫu số liệu ghép nhóm (SGK trang 67).',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 67.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b9_d1' : 'g11_b9_d2',
    `Đề ôn Bài 9 - Đề số ${variant}`,
    'Bài 9. Các số đặc trưng đo xu thế trung tâm (SGK Toán 11 Tập 1 trang 62)',
    'Đề ôn tập Số trung bình, Trung vị, Tứ phân vị và Mốt của mẫu số liệu ghép nhóm.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Chuong3ReviewExam(variant: 1 | 2): ExamSet {
  const base8 = buildG11Bai8Exam(variant);
  const base9 = buildG11Bai9Exam(variant);
  const p = variant === 1 ? 'g11-c3-d1' : 'g11-c3-d2';

  const part1 = [
    ...base8.part1.slice(0, 5),
    ...base9.part1.slice(0, 7),
  ].map((q, idx) => ({ ...q, id: `${p}-p1-q${idx + 1}`, number: idx + 1 }));

  const part2 = [
    base8.part2[0],
    base8.part2[2],
    base9.part2[0],
    base9.part2[1],
  ].map((q, idx) => ({ ...q, id: `${p}-p2-q${idx + 1}`, number: idx + 1 }));

  const part3 = [
    base8.part3[1],
    base8.part3[4],
    base9.part3[0],
    base9.part3[1],
    base9.part3[2],
    base9.part3[5],
  ].map((q, idx) => ({ ...q, id: `${p}-p3-q${idx + 1}`, number: idx + 1 }));

  const part4 = [
    base9.part4[0],
    base9.part4[1],
  ].map((q, idx) => ({ ...q, id: `${p}-p4-q${idx + 1}`, number: idx + 1 }));

  return makeLessonExam(
    variant === 1 ? 'g11_c3_d1' : 'g11_c3_d2',
    `Đề ôn tập Chương III - Đề số ${variant}`,
    'Bài tập cuối chương III. Các số đặc trưng đo xu thế trung tâm (SGK trang 69)',
    'Đề tổng hợp toàn bộ kiến thức Chương III Toán 11 Tập 1.',
    part1, part2, part3, part4, 11
  );
}

// ============================================================================
// CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN (Bài 10 -> Bài 14 + Ôn tập)
// ============================================================================

function buildG11Bai10Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b10-d1' : 'g11-b10-d2';
  const topic = 'Bài 10. Đường thẳng và mặt phẳng trong không gian';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Theo các tính chất thừa nhận của hình học không gian (SGK trang 71), qua ba điểm không thẳng hàng xác định được bao nhiêu mặt phẳng?`,
      [`Một và chỉ một mặt phẳng`, `Hai mặt phẳng`, `Ba mặt phẳng`, `Vô số mặt phẳng`],
      'A',
      `Tính chất thừa nhận: Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng.`,
      'Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng.'
    ),
    makeMC(
      p, 2, topic,
      `Nếu một đường thẳng $d$ có hai điểm phân biệt thuộc mặt phẳng $(\\alpha)$ thì:`,
      [
        `Mọi điểm của đường thẳng $d$ đều thuộc mặt phẳng $(\\alpha)$ ($d \\subset (\\alpha)$)`,
        `Đường thẳng $d$ chỉ cắt $(\\alpha)$ tại hai điểm đó`,
        `Đường thẳng $d$ song song với mặt phẳng $(\\alpha)$`,
        `Đường thẳng $d$ vuông góc với mặt phẳng $(\\alpha)$`,
      ],
      'A',
      `Theo tính chất thừa nhận SGK trang 72: Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.`,
      'Để chứng minh $d \\subset (\\alpha)$, chỉ cần chỉ ra $2$ điểm phân biệt của $d$ thuộc $(\\alpha)$.'
    ),
    makeMC(
      p, 3, topic,
      `Cách nào sau đây **không** xác định duy nhất một mặt phẳng trong không gian?`,
      [
        `Đi qua ba điểm thẳng hàng`,
        `Đi qua ba điểm không thẳng hàng`,
        `Đi qua một đường thẳng và một điểm không thuộc đường thẳng đó`,
        `Đi qua hai đường thẳng cắt nhau`,
      ],
      'A',
      `Có vô số mặt phẳng cùng đi qua ba điểm thẳng hàng (chùm mặt phẳng qua đường thẳng chứa 3 điểm đó).`,
      'Ghi nhớ 3 cách xác định mặt phẳng ở khung kiến thức SGK trang 74.'
    ),
    makeMC(
      p, 4, topic,
      `Hình tứ diện $ABCD$ có tất cả bao nhiêu đỉnh, bao nhiêu cạnh và bao nhiêu mặt?`,
      [
        `$4$ đỉnh, $6$ cạnh, $4$ mặt`,
        `$4$ đỉnh, $4$ cạnh, $4$ mặt`,
        `$5$ đỉnh, $8$ cạnh, $5$ mặt`,
        `$4$ đỉnh, $8$ cạnh, $6$ mặt`,
      ],
      'A',
      `Hình tứ diện $ABCD$ gồm $4$ đỉnh $A, B, C, D$, $6$ cạnh ($AB, AC, AD, BC, BD, CD$) và $4$ mặt tam giác.`,
      'Hình tứ diện chính là hình chóp tam giác.'
    ),
    makeMC(
      p, 5, topic,
      `Hình chóp tứ giác $S.ABCD$ có tất cả bao nhiêu cạnh (gồm cả cạnh bên và cạnh đáy)?`,
      [`$8$ cạnh`, `$4$ cạnh`, `$5$ cạnh`, `$6$ cạnh`],
      'A',
      `Hình chóp tứ giác $S.ABCD$ có $4$ cạnh bên ($SA, SB, SC, SD$) và $4$ cạnh đáy ($AB, BC, CD, DA$), tổng cộng $8$ cạnh.`,
      'Hình chóp $n$-giác có $n+1$ đỉnh, $2n$ cạnh và $n+1$ mặt.'
    ),
    makeMC(
      p, 6, topic,
      `Trong hình tứ diện $ABCD$, cặp cạnh nào sau đây là **hai cạnh đối diện**?`,
      [`$AB$ và $CD$`, `$AB$ và $AC$`, `$BC$ và $BD$`, `$AD$ và $CD$`],
      'A',
      `Hai cạnh không đi qua cùng một đỉnh của tứ diện gọi là hai cạnh đối diện: $AB$ và $CD$ (hoặc $AC$ và $BD$; $AD$ và $BC$).`,
      'Hai cạnh đối diện của tứ diện không có đỉnh chung.'
    ),
    makeMC(
      p, 7, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là tứ giác lồi và $AC \\cap BD = \\{O\\}$. Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là:`,
      [`Đường thẳng $SO$`, `Đường thẳng $SA$`, `Đường thẳng $SC$`, `Đường thẳng $AC$`],
      'A',
      `Điểm $S$ là điểm chung thứ nhất. Vì $O = AC \\cap BD$ nên $O \\in (SAC)$ và $O \\in (SBD)$ là điểm chung thứ hai. Vậy $(SAC) \\cap (SBD) = SO$.`,
      'Muốn tìm giao tuyến của hai mặt phẳng, ta tìm hai điểm chung phân biệt của chúng.'
    ),
    makeMC(
      p, 8, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB$, hai cạnh bên $AD$ và $BC$ cắt nhau tại $I$. Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là:`,
      [`Đường thẳng $SI$`, `Đường thẳng $SO$`, `Đường thẳng $AB$`, `Đường thẳng $CD$`],
      'A',
      `Ta có $S$ là điểm chung thứ nhất; $I = AD \\cap BC$ nên $I \\in (SAD) \\cap (SBC)$. Vậy giao tuyến là đường thẳng $SI$.`,
      'Kéo dài hai đường thẳng cùng nằm trong mặt phẳng đáy $(ABCD)$ để tìm điểm chung thứ hai.'
    ),
    makeMC(
      p, 9, topic,
      `Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Đường thẳng $MN$ nằm trong mặt phẳng nào dưới đây?`,
      [`$(ABC)$`, `$(BCD)$`, `$(ABD)$`, `$(ACD)$`],
      'A',
      `Vì $M \\in AB \\subset (ABC)$ và $N \\in AC \\subset (ABC)$ nên đường thẳng $MN \\subset (ABC)$.`,
      'Đường thẳng có 2 điểm thuộc mặt phẳng thì nằm hoàn toàn trong mặt phẳng đó.'
    ),
    makeMC(
      p, 10, topic,
      `Hình tứ diện đều là hình tứ diện có:`,
      [
        `Bốn mặt là các tam giác đều`,
        `Ba mặt bên là tam giác cân, đáy là tam giác đều`,
        `Bốn mặt là các tam giác vuông cân`,
        `Sáu cạnh đôi một khác nhau`,
      ],
      'A',
      `Theo SGK trang 76: Hình tứ diện có bốn mặt là các tam giác đều được gọi là hình tứ diện đều.`,
      'Trong tứ diện đều, cả 6 cạnh đều bằng nhau và cả 4 mặt đều là tam giác đều.'
    ),
    makeMC(
      p, 11, topic,
      `Cho bốn điểm $A, B, C, D$ không đồng phẳng. Có tất cả bao nhiêu mặt phẳng được xác định bởi từng bộ ba điểm trong bốn điểm đã cho?`,
      [`$4$ mặt phẳng`, `$3$ mặt phẳng`, `$6$ mặt phẳng`, `$1$ mặt phẳng`],
      'A',
      `Bốn điểm không đồng phẳng tạo thành tứ diện $ABCD$ có $4$ mặt phẳng: $(ABC), (ABD), (ACD), (BCD)$.`,
      'Số mặt phẳng qua 3 điểm trong 4 điểm không đồng phẳng là $C_4^3 = 4$.'
    ),
    makeMC(
      p, 12, topic,
      `Cho tam giác $ABC$ và điểm $M$ thuộc phần kéo dài của cạnh $BC$. Khi đó điểm $M$:`,
      [
        `Thuộc mặt phẳng $(ABC)$`,
        `Không thuộc mặt phẳng $(ABC)$`,
        `Nằm trên đường thẳng $AB$`,
        `Nằm trên đường thẳng $AC$`,
      ],
      'A',
      `Vì đường thẳng $BC \\subset (ABC)$ và $M \\in BC$ nên $M \\in (ABC)$.`,
      'Mọi điểm nằm trên đường thẳng thuộc mặt phẳng đều thuộc mặt phẳng đó.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hình chóp tứ giác $S.ABCD$ có đáy $ABCD$ là tứ giác lồi có các cặp cạnh đối không song song. Gọi $O = AC \\cap BD$, $E = AB \\cap CD$, $F = AD \\cap BC$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Hình chóp $S.ABCD$ có $5$ đỉnh, $8$ cạnh và $5$ mặt.`, isCorrect: true, exp: `Đúng theo cấu tạo hình chóp tứ giác (Ví dụ 5 SGK trang 76).` },
        { text: `Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng $SO$.`, isCorrect: true, exp: `$S$ và $O = AC \\cap BD$ là hai điểm chung.` },
        { text: `Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng $SE$.`, isCorrect: true, exp: `$S$ và $E = AB \\cap CD$ là hai điểm chung.` },
        { text: `Giao điểm của đường thẳng $SF$ với mặt phẳng $(ABCD)$ là điểm $O$.`, isCorrect: false, exp: `Vì $F \\in (ABCD)$ nên $SF \\cap (ABCD) = \\{F\\}$.` },
      ],
      'Chỉ được cho hai đường thẳng cắt nhau khi chúng cùng nằm trong một mặt phẳng (như mặt phẳng đáy $(ABCD)$).'
    ),
    makeTF(
      p, 2, topic,
      `Cho tứ diện $ABCD$. Gọi $I, J$ lần lượt là trung điểm của $AC, BC$ và $K$ là một điểm trên cạnh $BD$ sao cho $KB = 2KD$ (không là trung điểm $BD$):`,
      [
        { text: `Giao tuyến của hai mặt phẳng $(IJK)$ và $(ABC)$ là đường thẳng $IJ$.`, isCorrect: true, exp: `$I \\in AC \\subset (ABC)$ và $J \\in BC \\subset (ABC)$ nên $(IJK) \\cap (ABC) = IJ$.` },
        { text: `Giao tuyến của hai mặt phẳng $(IJK)$ và $(BCD)$ là đường thẳng $JK$.`, isCorrect: true, exp: `$J, K \\in (BCD)$ và $J, K \\in (IJK)$.` },
        { text: `Trong mặt phẳng $(BCD)$, đường thẳng $JK$ cắt đường thẳng $CD$ tại một điểm $H$.`, isCorrect: true, exp: `Vì $J$ là trung điểm $BC$ còn $K$ không là trung điểm $BD$ nên $JK$ không song song với $CD$, do đó cắt $CD$ tại $H$.` },
        { text: `Giao điểm của đường thẳng $CD$ với mặt phẳng $(IJK)$ chính là điểm $H = JK \\cap CD$.`, isCorrect: true, exp: `Vì $H \\in JK \\subset (IJK)$ và $H \\in CD$ nên $H = CD \\cap (IJK)$.` },
      ],
      'Phương pháp tìm giao điểm của đường thẳng với mặt phẳng và thiết diện của tứ diện (Ví dụ 6 SGK trang 76).'
    ),
    makeTF(
      p, 3, topic,
      `Xét các mệnh đề về quy tắc biểu diễn hình không gian và các tính chất thừa nhận (SGK trang 71–74):`,
      [
        { text: `Trên hình biểu diễn, đường thẳng nhìn thấy được vẽ bằng nét liền, đường thẳng bị che khuất được vẽ bằng nét đứt.`, isCorrect: true, exp: `Đúng quy tắc vẽ hình biểu diễn không gian.` },
        { text: `Hai đường thẳng cắt nhau xác định duy nhất một mặt phẳng chứa chúng.`, isCorrect: true, exp: `Cách thứ 3 xác định mặt phẳng (SGK trang 74).` },
        { text: `Hai mặt phẳng phân biệt có một điểm chung thì chúng có một đường thẳng chung duy nhất đi qua điểm chung ấy.`, isCorrect: true, exp: `Tính chất thừa nhận về giao tuyến hai mặt phẳng.` },
        { text: `Bốn điểm bất kì trong không gian luôn cùng thuộc một mặt phẳng.`, isCorrect: false, exp: `Tồn tại bốn điểm không cùng thuộc một mặt phẳng (tính chất thừa nhận thứ 4).` },
      ],
      'Nắm vững 6 tính chất thừa nhận của hình học không gian.'
    ),
    makeTF(
      p, 4, topic,
      `Cho tứ diện $ABCD$. Gọi $G$ là trọng tâm tam giác $BCD$ và $M$ là trung điểm của cạnh $CD$:`,
      [
        { text: `Điểm $G$ thuộc đoạn thẳng $BM$ và $BG = \\frac{2}{3}BM$.`, isCorrect: true, exp: `Tính chất trọng tâm tam giác $BCD$.` },
        { text: `Giao tuyến của hai mặt phẳng $(ABM)$ và $(ACD)$ là đường thẳng $AM$.`, isCorrect: true, exp: `$A$ là điểm chung thứ nhất, $M \\in CD \\subset (ACD)$ là điểm chung thứ hai.` },
        { text: `Đường thẳng $AG$ nằm trong mặt phẳng $(ABM)$.`, isCorrect: true, exp: `Vì $A \\in (ABM)$ và $G \\in BM \\subset (ABM)$ nên $AG \\subset (ABM)$.` },
        { text: `Đường thẳng $AG$ cắt cạnh $CD$ tại điểm $M$.`, isCorrect: false, exp: `Trong tam giác $ABM$, $G$ nằm bên trong đoạn $BM$ nên $AG$ chỉ cắt $BM$ tại $G$ chứ không đi qua $M$.` },
      ],
      'Xét mặt phẳng phụ $(ABM)$ chứa đường trung tuyến $BM$ và đỉnh $A$.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Hình chóp ngũ giác $S.ABCDE$ có tất cả bao nhiêu mặt (kể cả mặt bên và mặt đáy)?`,
      ['6'],
      `Hình chóp ngũ giác có $5$ mặt bên và $1$ mặt đáy, tổng cộng $6$ mặt.`,
      'Hình chóp $n$-giác có $n + 1$ mặt.'
    ),
    makeSA(
      p, 2, topic,
      `Hình chóp ngũ giác $S.ABCDE$ có tất cả bao nhiêu cạnh?`,
      ['10'],
      `Hình chóp ngũ giác có $5$ cạnh bên và $5$ cạnh đáy, tổng cộng $10$ cạnh.`,
      'Hình chóp $n$-giác có $2n$ cạnh.'
    ),
    makeSA(
      p, 3, topic,
      `Hình tứ diện $ABCD$ có bao nhiêu cặp cạnh đối diện?`,
      ['3'],
      `Có $3$ cặp cạnh đối diện là: $(AB, CD),\\ (AC, BD),\\ (AD, BC)$.`,
      '$6$ cạnh của tứ diện chia làm $3$ cặp cạnh đối diện.'
    ),
    makeSA(
      p, 4, topic,
      `Cho $4$ điểm không đồng phẳng $A, B, C, D$. Có bao nhiêu đường thẳng đi qua $2$ trong $4$ điểm đã cho?`,
      ['6'],
      `Số đường thẳng chính là số cạnh của tứ diện $ABCD$: $C_4^2 = 6$ đường thẳng.`,
      'Mỗi cặp điểm xác định 1 đường thẳng.'
    ),
    makeSA(
      p, 5, topic,
      `Một hình chóp có tổng số cạnh (cạnh bên và cạnh đáy) là $12$. Hỏi hình chóp đó có bao nhiêu đỉnh?`,
      ['7'],
      `Hình chóp $n$-giác có $2n = 12 \\Rightarrow n = 6$ (hình chóp lục giác), nên có $n + 1 = 7$ đỉnh.`,
      'Từ $2n$ cạnh tìm $n$, rồi suy ra số đỉnh là $n + 1$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho hình chóp $S.ABCD$ có đáy là tứ giác lồi. Mặt phẳng $(\\alpha)$ cắt cả $4$ cạnh bên $SA, SB, SC, SD$ tại $4$ điểm phân biệt. Thiết diện của hình chóp cắt bởi mặt phẳng $(\\alpha)$ là một đa giác có bao nhiêu cạnh?`,
      ['4'],
      `Mặt phẳng $(\\alpha)$ cắt $4$ mặt bên của hình chóp theo $4$ đoạn giao tuyến khép kín tạo thành thiết diện là một tứ giác ($4$ cạnh).`,
      'Số cạnh của thiết diện bằng số mặt của hình chóp bị mặt phẳng $(\\alpha)$ cắt.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M$ là trung điểm của $SC$. Hãy sắp xếp các bước tìm giao điểm $I$ của đường thẳng $AM$ với mặt phẳng $(SBD)$.`,
      `Tìm được giao điểm $I = AM \\cap SO$.`,
      [
        { role: 'Chọn mặt phẳng phụ chứa $AM$', content: `Chọn mặt phẳng phụ $(SAC)$ chứa đường thẳng $AM$.` },
        { role: 'Tìm giao tuyến của $(SAC)$ và $(SBD)$', content: `Gọi $O = AC \\cap BD$. Khi đó hai mặt phẳng $(SAC)$ và $(SBD)$ có giao tuyến là đường thẳng $SO$.` },
        { role: 'Xác định giao điểm trong mặt phẳng phụ', content: `Trong mặt phẳng $(SAC)$, gọi $I = AM \\cap SO$. Vì $I \\in AM$ và $I \\in SO \\subset (SBD)$ nên $I = AM \\cap (SBD)$.` },
      ],
      'Quy trình 3 bước tìm giao điểm của đường thẳng $d$ và mặt phẳng $(P)$: Chọn mặt phẳng phụ $(Q) \\supset d \\to$ tìm giao tuyến $\\Delta = (P)\\cap (Q) \\to$ lấy $I = d \\cap \\Delta$.',
      'Ví dụ 6 SGK Toán 11 Tập 1 trang 76.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt thuộc cạnh $AB, AC$ sao cho $MN$ không song song với $BC$, và $P$ là điểm nằm trong tam giác $BCD$. Hãy sắp xếp các bước tìm giao tuyến của hai mặt phẳng $(MNP)$ và $(BCD)$.`,
      `Tìm được giao tuyến $EF$ của $(MNP)$ và $(BCD)$.`,
      [
        { role: 'Tìm điểm chung thứ nhất $E$', content: `Trong mặt phẳng $(ABC)$, kéo dài $MN$ cắt $BC$ tại $E$. Khi đó $E \\in MN \\subset (MNP)$ và $E \\in BC \\subset (BCD)$ nên $E$ là điểm chung thứ nhất.` },
        { role: 'Kiểm tra điểm chung thứ hai $P$', content: `Theo giả thiết, điểm $P$ nằm trong tam giác $BCD$ nên $P \\in (BCD)$, đồng thời $P \\in (MNP)$ nên $P$ là điểm chung thứ hai.` },
        { role: 'Kết luận giao tuyến', content: `Vậy giao tuyến của hai mặt phẳng $(MNP)$ và $(BCD)$ là đường thẳng $EP$ (cắt các cạnh của tam giác $BCD$ tại $F$).` },
      ],
      'Luôn chỉ rõ hai đường thẳng cùng thuộc một mặt phẳng trước khi cho chúng cắt nhau.',
      'Bài tập chuẩn SGK Toán 11 Tập 1 trang 77.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b10_d1' : 'g11_b10_d2',
    `Đề ôn Bài 10 - Đề số ${variant}`,
    'Bài 10. Đường thẳng và mặt phẳng trong không gian (SGK Toán 11 Tập 1 trang 70)',
    'Đề ôn tập các tính chất thừa nhận, cách xác định mặt phẳng, giao tuyến, giao điểm, hình chóp và tứ diện.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai11Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b11-d1' : 'g11-b11-d2';
  const topic = 'Bài 11. Hai đường thẳng song song';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Trong không gian, hai đường thẳng được gọi là **song song** với nhau nếu:`,
      [
        `Chúng cùng nằm trong một mặt phẳng và không có điểm chung`,
        `Chúng không có điểm chung`,
        `Chúng không cùng nằm trong bất kì mặt phẳng nào`,
        `Chúng có một điểm chung duy nhất`,
      ],
      'A',
      `Theo định nghĩa SGK trang 78: Hai đường thẳng song song là hai đường thẳng cùng nằm trong một mặt phẳng (đồng phẳng) và không có điểm chung.`,
      'Trong không gian, hai đường thẳng không có điểm chung có thể song song hoặc chéo nhau!'
    ),
    makeMC(
      p, 2, topic,
      `Trong không gian, hai đường thẳng được gọi là **chéo nhau** nếu:`,
      [
        `Chúng không cùng nằm trong bất kì mặt phẳng nào`,
        `Chúng cùng nằm trong một mặt phẳng và không có điểm chung`,
        `Chúng cắt nhau tại một điểm`,
        `Chúng trùng nhau`,
      ],
      'A',
      `Theo SGK trang 78: Hai đường thẳng chéo nhau là hai đường thẳng không đồng phẳng.`,
      'Hai đường thẳng chéo nhau vừa không đồng phẳng vừa không có điểm chung.'
    ),
    makeMC(
      p, 3, topic,
      `Cho hình tứ diện $ABCD$. Vị trí tương đối của hai đường thẳng $AB$ và $CD$ là:`,
      [`Chéo nhau`, `Song song`, `Cắt nhau`, `Trùng nhau`],
      'A',
      `Vì bốn điểm $A, B, C, D$ không đồng phẳng nên hai cạnh đối diện $AB$ và $CD$ của tứ diện là hai đường thẳng chéo nhau.`,
      'Hai cạnh đối diện bất kì của một tứ diện luôn chéo nhau.'
    ),
    makeMC(
      p, 4, topic,
      `Trong không gian, qua một điểm $M$ nằm ngoài đường thẳng $a$ cho trước, có bao nhiêu đường thẳng đi qua $M$ và song song với $a$?`,
      [`Có một và chỉ một`, `Có hai`, `Có vô số`, `Không có đường thẳng nào`],
      'A',
      `Theo Định lí 1 SGK trang 80: Qua một điểm không nằm trên đường thẳng cho trước, có một và chỉ một đường thẳng song song với đường thẳng đã cho.`,
      'Tiên đề Euclid vẫn đúng trong mặt phẳng xác định bởi điểm $M$ và đường thẳng $a$.'
    ),
    makeMC(
      p, 5, topic,
      `Cho hai đường thẳng phân biệt $a, b$ cùng song song với đường thẳng thứ ba $c$. Khi đó:`,
      [`$a \\parallel b$`, `$a$ và $b$ chéo nhau`, `$a$ cắt $b$`, `$a \\equiv b$`],
      'A',
      `Theo tính chất bắc cầu SGK trang 82: Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.`,
      'Tính bắc cầu $a \\parallel c,\\ b \\parallel c \\Rightarrow a \\parallel b$.'
    ),
    makeMC(
      p, 6, topic,
      `Nếu hai mặt phẳng phân biệt $(\\alpha)$ và $(\\beta)$ lần lượt chứa hai đường thẳng song song $a$ và $b$ thì giao tuyến $d$ của chúng (nếu có) sẽ:`,
      [
        `Song song với $a, b$ hoặc trùng với một trong hai đường thẳng đó`,
        `Cắt cả hai đường thẳng $a$ và $b$`,
        `Chéo nhau với cả $a$ và $b$`,
        `Vuông góc với cả $a$ và $b$`,
      ],
      'A',
      `Theo Hệ quả SGK trang 81: Giao tuyến của hai mặt phẳng lần lượt chứa hai đường thẳng song song sẽ song song với hai đường thẳng đó (hoặc trùng với một trong hai đường).`,
      'Hệ quả này là công cụ số 1 để tìm giao tuyến song song.'
    ),
    makeMC(
      p, 7, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là:`,
      [
        `Đường thẳng $Sx$ đi qua $S$ và song song với $AB, CD$`,
        `Đường thẳng $SO$ với $O = AC \\cap BD$`,
        `Đường thẳng $AB$`,
        `Đường thẳng $SC$`,
      ],
      'A',
      `Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $AB \\parallel CD$ nên giao tuyến của chúng là đường thẳng $Sx$ qua $S$ và song song với $AB, CD$.`,
      'Ví dụ điển hình áp dụng Hệ quả giao tuyến của hai mặt phẳng chứa hai đường thẳng song song.'
    ),
    makeMC(
      p, 8, topic,
      `Cho tứ diện $ABCD$. Gọi $M, N, P, Q$ lần lượt là trung điểm của các cạnh $AB, BC, CD, DA$. Tứ giác $MNPQ$ là hình gì?`,
      [`Hình bình hành`, `Hình thang không phải hình bình hành`, `Tứ giác không đồng phẳng`, `Hình chữ nhật`],
      'A',
      `Trong $\\triangle ABC$, $MN$ là đường trung bình nên $MN \\parallel AC$ và $MN = \\frac{1}{2}AC$. Tương tự $PQ \\parallel AC$ và $PQ = \\frac{1}{2}AC$. Suy ra $MN \\parallel PQ$ và $MN = PQ$ nên $MNPQ$ là hình bình hành.`,
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 82.'
    ),
    makeMC(
      p, 9, topic,
      `Với tứ diện $ABCD$ và các trung điểm $M, N, P, Q$ ở câu 8, để tứ giác $MNPQ$ là **hình thoi** thì tứ diện $ABCD$ cần có thêm điều kiện gì?`,
      [`$AC = BD$`, `$AB = CD$`, `$AD = BC$`, `$AC \\perp BD$`],
      'A',
      `Vì $MN = \\frac{1}{2}AC$ và $NP = \\frac{1}{2}BD$ nên hình bình hành $MNPQ$ là hình thoi $\\iff MN = NP \\iff AC = BD$.`,
      'Độ dài các cạnh của hình bình hành $MNPQ$ bằng một nửa độ dài hai cạnh đối $AC$ và $BD$.'
    ),
    makeMC(
      p, 10, topic,
      `Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt $a, b, c$ thì ba giao tuyến ấy:`,
      [
        `Hoặc đồng quy tại một điểm, hoặc đôi một song song với nhau`,
        `Luôn đôi một chéo nhau`,
        `Luôn cắt nhau tại ba điểm phân biệt`,
        `Luôn trùng nhau`,
      ],
      'A',
      `Theo Định lí về giao tuyến của ba mặt phẳng (SGK trang 80): Ba giao tuyến phân biệt của ba mặt phẳng đôi một cắt nhau hoặc đồng quy hoặc đôi một song song.`,
      'Định lí này vừa dùng để chứng minh 3 đường thẳng đồng quy vừa dùng để chứng minh song song.'
    ),
    makeMC(
      p, 11, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB \\parallel CD$. Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ và giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ lần lượt là:`,
      [
        `Đường thẳng $SI$ (với $I = AD \\cap BC$) và đường thẳng $Sx \\parallel AB$`,
        `Hai đường thẳng cùng song song với $AB$`,
        `Đường thẳng $SO$ và đường thẳng $SI$`,
        `Hai đường thẳng cùng song song với $AD$`,
      ],
      'A',
      `Vì $AD$ cắt $BC$ tại $I$ nên $(SAD) \\cap (SBC) = SI$; vì $AB \\parallel CD$ nên $(SAB) \\cap (SCD) = Sx \\parallel AB \\parallel CD$.`,
      'Phân biệt cặp cạnh đáy song song ($AB \\parallel CD$) và cặp cạnh bên cắt nhau ($AD \\cap BC = \\{I\\}$).'
    ),
    makeMC(
      p, 12, topic,
      `Cho tứ diện $ABCD$. Gọi $G_1, G_2$ lần lượt là trọng tâm của hai tam giác $ABC$ và $ABD$. Đường thẳng $G_1 G_2$ song song với đường thẳng nào sau đây?`,
      [`$CD$`, `$AB$`, `$BC$`, `$AD$`],
      'A',
      `Gọi $M$ là trung điểm $AB$. Trong $\\triangle MCD$, ta có $\\frac{MG_1}{MC} = \\frac{MG_2}{MD} = \\frac{1}{3}$ nên theo định lí Thalès đảo, $G_1 G_2 \\parallel CD$.`,
      'Nối đỉnh chung hoặc trung điểm chung $M$ của cạnh $AB$ đi qua hai trọng tâm $G_1, G_2$.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N, P$ lần lượt là trung điểm của $SA, SB, SC$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Đường thẳng $MN$ song song với đường thẳng $CD$.`, isCorrect: true, exp: `$MN$ là đường trung bình của $\\triangle SAB$ nên $MN \\parallel AB$, mà $AB \\parallel CD \\Rightarrow MN \\parallel CD$.` },
        { text: `Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng đi qua $S$ và song song với $AB$.`, isCorrect: true, exp: `Vì $AB \\parallel CD$ và $S$ là điểm chung.` },
        { text: `Đường thẳng $MP$ cắt đường thẳng $SO$ tại trung điểm của $SO$.`, isCorrect: true, exp: `Trong $\\triangle SAC$, $MP$ là đường trung bình nên $MP$ đi qua trung điểm của trung tuyến $SO$.` },
        { text: `Hai đường thẳng $MN$ và $SD$ song song với nhau.`, isCorrect: false, exp: `$MN \\parallel AB$, còn $SD$ cắt $(ABCD)$ tại $D \\notin AB$ nên $MN$ và $SD$ chéo nhau.` },
      ],
      'Kết hợp tính chất đường trung bình của tam giác với tính chất bắc cầu của quan hệ song song.'
    ),
    makeTF(
      p, 2, topic,
      `Cho tứ diện $ABCD$ có $AB = CD = 2a$. Gọi $M, N, P, Q, I, J$ lần lượt là trung điểm của $AC, BC, BD, AD, AB, CD$:`,
      [
        { text: `Tứ giác $MNPQ$ là một hình bình hành.`, isCorrect: true, exp: `$MN \\parallel PQ \\parallel AB$ và $MN = PQ = \\frac{1}{2}AB$.` },
        { text: `Độ dài các cạnh của tứ giác $MNPQ$ là $MN = NP = PQ = QM = a$.`, isCorrect: true, exp: `$MN = \\frac{1}{2}AB = a$ và $NP = \\frac{1}{2}CD = a$.` },
        { text: `Tứ giác $MNPQ$ là một hình thoi có chu vi bằng $4a$.`, isCorrect: true, exp: `Hình bình hành có hai cạnh kề $MN = NP = a$ là hình thoi, chu vi $4a$.` },
        { text: `Ba đoạn thẳng nối trung điểm các cặp cạnh đối $MP,\\ NQ,\\ IJ$ đồng quy tại trung điểm của mỗi đường.`, isCorrect: true, exp: `Hai đường chéo $MP, NQ$ của hình bình hành $MNPQ$ cắt nhau tại trung điểm $G$ của mỗi đường; tương tự $IJ$ cũng đi qua $G$.` },
      ],
      'Ba đoạn thẳng nối trung điểm các cặp cạnh đối của tứ diện luôn cắt nhau tại trung điểm của mỗi đoạn (trọng tâm tứ diện).'
    ),
    makeTF(
      p, 3, topic,
      `Xét vị trí tương đối của các đường thẳng trong hình chóp tứ giác $S.ABCD$ có đáy $ABCD$ là hình bình hành:`,
      [
        { text: `Hai đường thẳng $SA$ và $BC$ là hai đường thẳng chéo nhau.`, isCorrect: true, exp: `$S, A, B, C$ không đồng phẳng.` },
        { text: `Hai đường thẳng $AB$ và $CD$ là hai đường thẳng song song.`, isCorrect: true, exp: `Hai cạnh đối của hình bình hành $ABCD$.` },
        { text: `Hai đường thẳng $AC$ và $BD$ là hai đường thẳng cắt nhau.`, isCorrect: true, exp: `Hai đường chéo của hình bình hành $ABCD$ cắt nhau tại trung điểm mỗi đường.` },
        { text: `Hai đường thẳng $SB$ và $CD$ cắt nhau.`, isCorrect: false, exp: `$SB$ và $CD$ không đồng phẳng nên chúng chéo nhau.` },
      ],
      'Bám sát Ví dụ 1 và Luyện tập 1 SGK Toán 11 Tập 1 trang 79.'
    ),
    makeTF(
      p, 4, topic,
      `Cho hai hình bình hành $ABCD$ và $ABEF$ không cùng nằm trong một mặt phẳng. Gọi $O, O'$ lần lượt là tâm của $ABCD$ và $ABEF$:`,
      [
        { text: `Hai đường thẳng $CD$ và $EF$ song song với nhau.`, isCorrect: true, exp: `Vì $CD \\parallel AB$ và $EF \\parallel AB \\Rightarrow CD \\parallel EF$.` },
        { text: `Tứ giác $CDFE$ là một hình bình hành.`, isCorrect: true, exp: `$CD \\parallel EF$ và $CD = EF = AB$.` },
        { text: `Đường thẳng $OO'$ song song với hai đường thẳng $CE$ và $DF$.`, isCorrect: true, exp: `Trong $\\triangle ACE$, $OO'$ là đường trung bình nên $OO' \\parallel CE$; tương tự trong $\\triangle BDF$ có $OO' \\parallel DF$.` },
        { text: `Hai đường thẳng $AD$ và $BE$ cắt nhau.`, isCorrect: false, exp: `$AD$ và $BE$ không đồng phẳng nên chéo nhau.` },
      ],
      'Bài toán hai hình bình hành chung cạnh $AB$ (Ví dụ 1 SGK trang 79).'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho tứ diện $ABCD$ có $AC = ${variant === 1 ? 10 : 14},\\ BD = ${variant === 1 ? 12 : 16}$. Gọi $M, N, P, Q$ lần lượt là trung điểm của $AB, BC, CD, DA$. Tính chu vi của tứ giác $MNPQ$.`,
      [variant === 1 ? '22' : '30'],
      `Ta có $MN = PQ = \\frac{1}{2}AC = ${variant === 1 ? 5 : 7}$ và $NP = QM = \\frac{1}{2}BD = ${variant === 1 ? 6 : 8}$. Chu vi $MNPQ$ là $AC + BD = ${variant === 1 ? 22 : 30}$.`,
      'Chu vi hình bình hành Varignon $MNPQ$ luôn bằng tổng độ dài hai cạnh đối $AC + BD$.'
    ),
    makeSA(
      p, 2, topic,
      `Cho tứ diện $ABCD$ có $CD = ${variant === 1 ? 15 : 21}$. Gọi $G_1, G_2$ lần lượt là trọng tâm của hai tam giác $ABC$ và $ABD$. Tính độ dài đoạn thẳng $G_1 G_2$.`,
      [variant === 1 ? '5' : '7'],
      `Gọi $M$ là trung điểm $AB$. Trong $\\triangle MCD$, $\\frac{G_1 G_2}{CD} = \\frac{MG_1}{MC} = \\frac{1}{3} \\Rightarrow G_1 G_2 = \\frac{1}{3}CD = ${variant === 1 ? 5 : 7}$.`,
      'Tỉ số trọng tâm trên đường trung tuyến bằng $\\frac{1}{3}$.'
    ),
    makeSA(
      p, 3, topic,
      `Trong hình tứ diện $ABCD$, có bao nhiêu cặp cạnh chéo nhau?`,
      ['3'],
      `Có $3$ cặp cạnh đối diện của tứ diện là $3$ cặp đường thẳng chéo nhau: $(AB, CD), (AC, BD), (AD, BC)$.`,
      'Hai cạnh đối diện của tứ diện luôn chéo nhau.'
    ),
    makeSA(
      p, 4, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành có $AB = ${variant === 1 ? 8 : 12}$. Mặt phẳng $(P)$ đi qua trung điểm $M$ của $SA$ và song song với $AB, AD$ cắt $SB$ tại $N$. Tính độ dài đoạn thẳng $MN$.`,
      [variant === 1 ? '4' : '6'],
      `Vì $MN \\parallel AB$ và $M$ là trung điểm $SA$ nên $MN$ là đường trung bình của $\\triangle SAB \\Rightarrow MN = \\frac{1}{2}AB = ${variant === 1 ? 4 : 6}$.`,
      'Giao tuyến song song đi qua trung điểm là đường trung bình của tam giác.'
    ),
    makeSA(
      p, 5, topic,
      `Cho hai hình bình hành $ABCD$ và $ABEF$ không đồng phẳng có $CE = ${variant === 1 ? 16 : 20}$. Gọi $O, O'$ lần lượt là tâm của $ABCD$ và $ABEF$. Tính độ dài đoạn thẳng $OO'$.`,
      [variant === 1 ? '8' : '10'],
      `Trong $\\triangle ACE$, $O$ và $O'$ lần lượt là trung điểm của $AC$ và $AE$ nên $OO' = \\frac{1}{2}CE = ${variant === 1 ? 8 : 10}$.`,
      '$OO\'$ là đường trung bình của tam giác $ACE$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \\parallel CD,\\ AB = 2CD = ${variant === 1 ? 12 : 18}$). Gọi $M, N$ lần lượt là trung điểm của $SA, SB$. Tứ giác $MNCD$ là hình gì? Hãy tính hiệu độ dài hai cạnh $MN - CD$.`,
      ['0'],
      `Ta có $MN \\parallel AB \\parallel CD$ và $MN = \\frac{1}{2}AB = CD$ nên $MNCD$ là hình bình hành và $MN - CD = 0$.`,
      '$MN = \\frac{1}{2}AB = CD$.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho tứ diện $ABCD$. Gọi $M, N, P, Q$ lần lượt là trung điểm của các cạnh $AB, BC, CD, DA$. Hãy sắp xếp các bước chứng minh tứ giác $MNPQ$ là hình bình hành.`,
      `Chứng minh được $MNPQ$ là hình bình hành.`,
      [
        { role: 'Xét đường trung bình trong tam giác $ABC$', content: `Trong $\\triangle ABC$, $M$ và $N$ lần lượt là trung điểm của $AB$ và $BC$ nên $MN$ là đường trung bình $\\Rightarrow MN \\parallel AC$ và $MN = \\frac{1}{2}AC\\ (1)$.` },
        { role: 'Xét đường trung bình trong tam giác $ADC$', content: `Trong $\\triangle ADC$, $Q$ và $P$ lần lượt là trung điểm của $AD$ và $CD$ nên $QP$ là đường trung bình $\\Rightarrow QP \\parallel AC$ và $QP = \\frac{1}{2}AC\\ (2)$.` },
        { role: 'Kết hợp theo tính chất bắc cầu', content: `Từ $(1)$ và $(2)$ suy ra $MN \\parallel QP$ và $MN = QP$. Vậy tứ giác $MNPQ$ là hình bình hành.` },
      ],
      'Chứng minh hai cạnh đối cùng song song và bằng nửa cạnh thứ ba $AC$.',
      'Ví dụ 3 SGK Toán 11 Tập 1 trang 82.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Hãy sắp xếp các bước xác định giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$.`,
      `Tìm được giao tuyến $Sy \\parallel AD \\parallel BC$.`,
      [
        { role: 'Chỉ ra điểm chung của hai mặt phẳng', content: `Hai mặt phẳng $(SAD)$ và $(SBC)$ có điểm chung là đỉnh $S$.` },
        { role: 'Chỉ ra hai đường thẳng song song lần lượt nằm trong hai mặt phẳng', content: `Ta có $AD \\subset (SAD),\\ BC \\subset (SBC)$ và $AD \\parallel BC$ (do $ABCD$ là hình bình hành).` },
        { role: 'Áp dụng hệ quả giao tuyến', content: `Theo hệ quả về giao tuyến của hai mặt phẳng chứa hai đường thẳng song song, giao tuyến của $(SAD)$ và $(SBC)$ là đường thẳng $Sy$ đi qua $S$ và song song với $AD, BC$.` },
      ],
      'Áp dụng Hệ quả SGK trang 81.',
      'Bài toán cơ bản nhất của Chương IV Hình học không gian 11.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b11_d1' : 'g11_b11_d2',
    `Đề ôn Bài 11 - Đề số ${variant}`,
    'Bài 11. Hai đường thẳng song song (SGK Toán 11 Tập 1 trang 78)',
    'Đề ôn tập vị trí tương đối của hai đường thẳng, định lí giao tuyến 3 mặt phẳng và tính chất bắc cầu.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai12Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b12-d1' : 'g11-b12-d2';
  const topic = 'Bài 12. Đường thẳng và mặt phẳng song song';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Đường thẳng $d$ được gọi là **song song với mặt phẳng** $(\\alpha)$ nếu:`,
      [
        `$d$ và $(\\alpha)$ không có điểm chung`,
        `$d$ và $(\\alpha)$ có đúng một điểm chung`,
        `$d$ và $(\\alpha)$ có hai điểm chung`,
        `$d$ nằm trong mặt phẳng $(\\alpha)$`,
      ],
      'A',
      `Theo định nghĩa SGK trang 84: Đường thẳng $d$ song song với mặt phẳng $(\\alpha)$ nếu chúng không có điểm chung, kí hiệu $d \\parallel (\\alpha)$.`,
      'Phân loại 3 vị trí tương đối giữa $d$ và $(\\alpha)$ dựa trên số điểm chung: $0, 1$, hoặc $\\ge 2$.'
    ),
    makeMC(
      p, 2, topic,
      `Cho đường thẳng $d$ không nằm trong mặt phẳng $(\\alpha)$. Điều kiện đủ để $d$ song song với $(\\alpha)$ là:`,
      [
        `$d$ song song với một đường thẳng $d'$ nằm trong $(\\alpha)$`,
        `$d$ cắt một đường thẳng $d'$ nằm trong $(\\alpha)$`,
        `$d$ chéo nhau với một đường thẳng $d'$ nằm trong $(\\alpha)$`,
        `$d$ không trùng với đường thẳng nào trong $(\\alpha)$`,
      ],
      'A',
      `Theo Định lí 1 SGK trang 85: Nếu $d \\not\\subset (\\alpha)$ và $d \\parallel d'$ với $d' \\subset (\\alpha)$ thì $d \\parallel (\\alpha)$.`,
      'Phương pháp chứng minh $d \\parallel (\\alpha)$: Tìm một đường thẳng $d\' \\subset (\\alpha)$ sao cho $d \\parallel d\'$.'
    ),
    makeMC(
      p, 3, topic,
      `Cho đường thẳng $a$ song song với mặt phẳng $(\\alpha)$. Nếu mặt phẳng $(\\beta)$ chứa $a$ và cắt $(\\alpha)$ theo giao tuyến $b$ thì:`,
      [`$b$ song song với $a$`, `$b$ cắt $a$`, `$b$ chéo nhau với $a$`, `$b$ trùng với $a$`],
      'A',
      `Theo Định lí 2 SGK trang 86: Nếu $a \\parallel (\\alpha),\\ a \\subset (\\beta)$ và $(\\alpha) \\cap (\\beta) = b$ thì $b \\parallel a$.`,
      'Định lí này dùng để xác định giao tuyến khi biết một mặt phẳng song song với một đường thẳng.'
    ),
    makeMC(
      p, 4, topic,
      `Nếu hai mặt phẳng phân biệt $(\\alpha)$ và $(\\beta)$ cắt nhau và cùng song song với một đường thẳng $d$ thì giao tuyến $\\Delta$ của chúng sẽ:`,
      [
        `Song song với đường thẳng $d$`,
        `Cắt đường thẳng $d$`,
        `Trùng với đường thẳng $d$`,
        `Vuông góc với đường thẳng $d$`,
      ],
      'A',
      `Theo Hệ quả SGK trang 86: Nếu hai mặt phẳng phân biệt cùng song song với một đường thẳng thì giao tuyến của chúng (nếu có) cũng song song với đường thẳng đó.`,
      'Ghi nhớ hệ quả: $(\\alpha) \\parallel d,\\ (\\beta) \\parallel d,\\ (\\alpha) \\cap (\\beta) = \\Delta \\Rightarrow \\Delta \\parallel d$.'
    ),
    makeMC(
      p, 5, topic,
      `Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Đường thẳng $MN$ song song với mặt phẳng nào dưới đây?`,
      [`$(BCD)$`, `$(ABC)$`, `$(ABD)$`, `$(ACD)$`],
      'A',
      `Vì $MN$ là đường trung bình của $\\triangle ABC$ nên $MN \\parallel BC$. Mà $BC \\subset (BCD)$ và $MN \\not\\subset (BCD)$ nên $MN \\parallel (BCD)$.`,
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 85.'
    ),
    makeMC(
      p, 6, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Đường thẳng $AB$ song song với mặt phẳng nào sau đây?`,
      [`$(SCD)$`, `$(SAB)$`, `$(SAD)$`, `$(SBC)$`],
      'A',
      `Vì $AB \\parallel CD,\\ CD \\subset (SCD)$ và $AB \\not\\subset (SCD)$ nên $AB \\parallel (SCD)$.`,
      'Kiểm tra đủ 3 điều kiện: $AB \\not\\subset (SCD),\\ AB \\parallel CD,\\ CD \\subset (SCD)$.'
    ),
    makeMC(
      p, 7, topic,
      `Cho hai đường thẳng chéo nhau $a$ và $b$. Có bao nhiêu mặt phẳng chứa đường thẳng $a$ và song song với đường thẳng $b$?`,
      [`Có một và chỉ một mặt phẳng`, `Có hai mặt phẳng`, `Có vô số mặt phẳng`, `Không có mặt phẳng nào`],
      'A',
      `Lấy một điểm $M \\in a$, kẻ đường thẳng $b'$ qua $M$ và song song với $b$. Mặt phẳng $(a, b')$ là mặt phẳng duy nhất chứa $a$ và song song với $b$ (SGK trang 86).`,
      'Định lí tồn tại duy nhất mặt phẳng chứa đường này và song song với đường chéo nhau kia.'
    ),
    makeMC(
      p, 8, topic,
      `Cho đường thẳng $a$ song song với mặt phẳng $(\\alpha)$. Khẳng định nào sau đây là **đúng**?`,
      [
        `Trong $(\\alpha)$ có vô số đường thẳng song song với $a$ và vô số đường thẳng chéo nhau với $a$`,
        `Mọi đường thẳng nằm trong $(\\alpha)$ đều song song với $a$`,
        `Trong $(\\alpha)$ không có đường thẳng nào song song với $a$`,
        `Trong $(\\alpha)$ có đường thẳng cắt được $a$`,
      ],
      'A',
      `Vì $a \\parallel (\\alpha)$ nên $a$ không có điểm chung với $(\\alpha)$ (không đường nào trong $(\\alpha)$ cắt $a$). Mọi mặt phẳng chứa $a$ cắt $(\\alpha)$ đều cho giao tuyến song song với $a$, còn các đường thẳng khác trong $(\\alpha)$ sẽ chéo nhau với $a$.`,
      'Cẩn thận bẫy sai lầm: "$a \\parallel (\\alpha)$ thì $a$ song song với mọi đường trong $(\\alpha)$" là SAI!'
    ),
    makeMC(
      p, 9, topic,
      `Cho tứ diện $ABCD$. Gọi $G$ là trọng tâm của tam giác $ABD$ và $M$ là điểm trên cạnh $BC$ sao cho $MB = 2MC$. Đường thẳng $MG$ song song với mặt phẳng nào dưới đây?`,
      [`$(ACD)$`, `$(ABC)$`, `$(ABD)$`, `$(BCD)$`],
      'A',
      `Gọi $I$ là trung điểm $AD$. Trong $\\triangle IBC$, ta có $\\frac{BG}{BI} = \\frac{2}{3} = \\frac{BM}{BC}$ nên $MG \\parallel IC$. Vì $IC \\subset (ACD)$ và $MG \\not\\subset (ACD)$ nên $MG \\parallel (ACD)$.`,
      'Dùng tỉ số trọng tâm $\\frac{2}{3}$ kết hợp định lí Thalès đảo.'
    ),
    makeMC(
      p, 10, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M$ là trung điểm của cạnh $SA$. Đường thẳng $MO$ song song với mặt phẳng nào sau đây?`,
      [
        `Cả hai mặt phẳng $(SBC)$ và $(SCD)$`,
        `Chỉ mặt phẳng $(SAB)$`,
        `Chỉ mặt phẳng $(SAD)$`,
        `Mặt phẳng $(ABCD)$`,
      ],
      'A',
      `Trong $\\triangle SAC$, $MO$ là đường trung bình nên $MO \\parallel SC$. Vì $SC$ là giao tuyến của hai mặt phẳng $(SBC)$ và $(SCD)$ nên $MO$ song song với cả $(SBC)$ và $(SCD)$.`,
      'Khi đường thẳng $d$ song song với giao tuyến của hai mặt phẳng (và không thuộc hai mặt phẳng đó) thì $d$ song song với cả hai mặt phẳng.'
    ),
    makeMC(
      p, 11, topic,
      `Cho tứ diện $ABCD$. Mặt phẳng $(\\alpha)$ đi qua điểm $M$ trên cạnh $AB$ và song song với hai đường thẳng chéo nhau $AC$ và $BD$. Thiết diện của tứ diện $ABCD$ cắt bởi mặt phẳng $(\\alpha)$ là hình gì?`,
      [`Hình bình hành`, `Hình tam giác`, `Hình thang không phải hình bình hành`, `Hình ngũ giác`],
      'A',
      `Mặt phẳng $(\\alpha)$ song song với $AC$ nên cắt $(ABC)$ và $(ACD)$ theo hai giao tuyến $MN \\parallel PQ \\parallel AC$. Tương tự $(\\alpha) \\parallel BD$ nên cắt $(ABD)$ và $(BCD)$ theo hai giao tuyến $MQ \\parallel NP \\parallel BD$. Vậy thiết diện $MNPQ$ là hình bình hành.`,
      'Ví dụ 3 SGK Toán 11 Tập 1 trang 86.'
    ),
    makeMC(
      p, 12, topic,
      `Với bài toán thiết diện hình bình hành $MNPQ$ ở câu 11, nếu thêm điều kiện $AC = BD$ và $M$ là trung điểm của $AB$ thì thiết diện $MNPQ$ là hình gì?`,
      [`Hình thoi`, `Hình tam giác đều`, `Hình thang cân`, `Ngũ giác đều`],
      'A',
      `Khi $M$ là trung điểm $AB$, ta có $MN = \\frac{1}{2}AC$ và $MQ = \\frac{1}{2}BD$. Vì $AC = BD$ nên $MN = MQ$, suy ra hình bình hành $MNPQ$ là hình thoi.`,
      'Tính độ dài các cạnh thiết diện theo định lí Thalès.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SA, SD$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Đường thẳng $MN$ song song với mặt phẳng $(ABCD)$.`, isCorrect: true, exp: `$MN \\parallel AD,\\ AD \\subset (ABCD),\\ MN \\not\\subset (ABCD) \\Rightarrow MN \\parallel (ABCD)$.` },
        { text: `Đường thẳng $MN$ song song với mặt phẳng $(SBC)$.`, isCorrect: true, exp: `Vì $MN \\parallel AD \\parallel BC$ và $BC \\subset (SBC)$ nên $MN \\parallel (SBC)$.` },
        { text: `Đường thẳng $OM$ song song với mặt phẳng $(SCD)$.`, isCorrect: true, exp: `$OM$ là đường trung bình $\\triangle SAC \\Rightarrow OM \\parallel SC \\subset (SCD) \\Rightarrow OM \\parallel (SCD)$.` },
        { text: `Đường thẳng $ON$ cắt mặt phẳng $(SAB)$.`, isCorrect: false, exp: `$ON$ là đường trung bình $\\triangle SBD \\Rightarrow ON \\parallel SB \\subset (SAB) \\Rightarrow ON \\parallel (SAB)$ (không cắt).` },
      ],
      'Tận dụng các đường trung bình của các tam giác có chung đỉnh $S$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho tứ diện $ABCD$ có $AC = 6,\\ BD = 8$. Mặt phẳng $(\\alpha)$ đi qua điểm $M$ trên đoạn $AB$ (với $\\frac{AM}{AB} = k,\\ 0 < k < 1$) và song song với cả hai cạnh $AC, BD$:`,
      [
        { text: `Giao tuyến của $(\\alpha)$ với mặt phẳng $(ABC)$ là đường thẳng qua $M$ song song với $AC$, cắt $BC$ tại $N$.`, isCorrect: true, exp: `Vì $(\\alpha) \\parallel AC$ và $AC \\subset (ABC)$.` },
        { text: `Thiết diện của tứ diện cắt bởi mặt phẳng $(\\alpha)$ là hình bình hành $MNPQ$ (với $P \\in CD,\\ Q \\in AD$).`, isCorrect: true, exp: `$MN \\parallel PQ \\parallel AC$ và $MQ \\parallel NP \\parallel BD$.` },
        { text: `Theo định lí Thalès, ta có $MN = 6(1 - k)$ và $MQ = 8k$.`, isCorrect: true, exp: `$\\frac{MN}{AC} = \\frac{BM}{BA} = 1 - k \\Rightarrow MN = 6(1-k)$; $\\frac{MQ}{BD} = \\frac{AM}{AB} = k \\Rightarrow MQ = 8k$.` },
        { text: `Khi $k = \\frac{3}{7}$ thì thiết diện $MNPQ$ là một hình thoi.`, isCorrect: true, exp: `$MNPQ$ là hình thoi $\\iff MN = MQ \\iff 6(1 - k) = 8k \\iff 14k = 6 \\iff k = \\frac{3}{7}$.` },
      ],
      'Bài toán thiết diện song song với hai đường thẳng chéo nhau (Ví dụ 3 SGK trang 86).'
    ),
    makeTF(
      p, 3, topic,
      `Cho hai hình bình hành $ABCD$ và $ABEF$ không cùng nằm trong một mặt phẳng. Gọi $M, N$ lần lượt thuộc hai đường chéo $AC$ và $BF$ sao cho $\\frac{AM}{AC} = \\frac{BN}{BF} = \\frac{1}{3}$:`,
      [
        { text: `Đường thẳng $CD$ song song với mặt phẳng $(ABEF)$.`, isCorrect: true, exp: `$CD \\parallel AB \\subset (ABEF)$.` },
        { text: `Đường thẳng $EF$ song song với mặt phẳng $(ABCD)$.`, isCorrect: true, exp: `$EF \\parallel AB \\subset (ABCD)$.` },
        { text: `Trong mặt phẳng $(ABCD)$, tia $AM$ cắt cạnh $CD$ tại $C$; trong $(ABEF)$, tia $BN$ cắt $EF$ tại $F$.`, isCorrect: true, exp: `$AC$ và $BF$ là hai đường chéo.` },
        { text: `Đường thẳng $MN$ song song với mặt phẳng $(CDFE)$.`, isCorrect: true, exp: `Gọi $P \\in AB$ sao cho $\\frac{AP}{AB} = \\frac{1}{3} \\Rightarrow MP \\parallel BC \\parallel AD$ và $NP \\parallel AF \\parallel BE$, từ đó $MN \\parallel (CDFE)$.` },
      ],
      'Bài tập nâng cao kinh điển trong SGK Toán 11 Chương IV.'
    ),
    makeTF(
      p, 4, topic,
      `Xét tính đúng sai của các mệnh đề về quan hệ song song giữa đường thẳng và mặt phẳng:`,
      [
        { text: `Nếu đường thẳng $a \\parallel (P)$ thì không có điểm nào chung giữa $a$ và $(P)$.`, isCorrect: true, exp: `Đúng theo định nghĩa SGK trang 84.` },
        { text: `Nếu hai đường thẳng $a$ và $b$ cùng song song với mặt phẳng $(P)$ thì $a$ và $b$ luôn song song với nhau.`, isCorrect: false, exp: `$a$ và $b$ cùng song song với $(P)$ có thể cắt nhau, song song hoặc chéo nhau.` },
        { text: `Nếu $a \\parallel b$ và $b \\subset (P),\\ a \\not\\subset (P)$ thì $a \\parallel (P)$.`, isCorrect: true, exp: `Đúng theo Định lí 1 SGK trang 85.` },
        { text: `Nếu hai mặt phẳng cắt nhau cùng song song với đường thẳng $d$ thì giao tuyến của chúng song song với $d$.`, isCorrect: true, exp: `Đúng theo Hệ quả SGK trang 86.` },
      ],
      'Cẩn thận mệnh đề sai: Hai đường thẳng cùng song song với một mặt phẳng KHÔNG nhất thiết song song với nhau.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho tứ diện $ABCD$ có $AC = BD = ${variant === 1 ? 10 : 12}$. Mặt phẳng $(\\alpha)$ đi qua điểm $M$ trên cạnh $AB$ và song song với cả $AC$ và $BD$, cắt tứ diện theo thiết diện là hình bình hành $MNPQ$. Tính chu vi của hình bình hành $MNPQ$.`,
      [variant === 1 ? '20' : '24'],
      `Đặt $\\frac{AM}{AB} = k \\Rightarrow MQ = k \\cdot BD$ và $MN = (1 - k) \\cdot AC$. Vì $AC = BD = a$ nên $MN + MQ = a$, suy ra chu vi $2(MN + MQ) = 2a = ${variant === 1 ? 20 : 24}$ (không phụ thuộc vị trí điểm $M$).`,
      'Khi $AC = BD = a$, chu vi thiết diện hình bình hành $MNPQ$ luôn không đổi bằng $2a$.'
    ),
    makeSA(
      p, 2, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành cạnh $BC = ${variant === 1 ? 14 : 18}$. Mặt phẳng $(P)$ qua trung điểm $M$ của $SA$, song song với $BC$ và $AB$, cắt mặt phẳng $(SAD)$ theo đoạn giao tuyến $MN$ ($N \\in SD$). Tính độ dài $MN$.`,
      [variant === 1 ? '7' : '9'],
      `Vì $(P) \\parallel BC \\parallel AD$ nên giao tuyến $MN \\parallel AD$. Mà $M$ là trung điểm $SA$ nên $MN = \\frac{1}{2}AD = \\frac{1}{2}BC = ${variant === 1 ? 7 : 9}$.`,
      'Áp dụng định lí giao tuyến của mặt phẳng song song với đường thẳng.'
    ),
    makeSA(
      p, 3, topic,
      `Cho tứ diện $ABCD$. Gọi $G$ là trọng tâm $\\triangle ABD$. Trên cạnh $BC$ lấy điểm $M$ sao cho $MG \\parallel (ACD)$. Tính tỉ số $\\frac{BM}{BC}$ (viết dưới dạng phân số tối giản a/b).`,
      ['2/3'],
      `Gọi $I$ là trung điểm $AD$. Mặt phẳng $(IBC)$ chứa $MG$ cắt $(ACD)$ theo giao tuyến $IC$. Để $MG \\parallel (ACD)$ thì $MG \\parallel IC \\iff \\frac{BM}{BC} = \\frac{BG}{BI} = \\frac{2}{3}$.`,
      'Sử dụng tính chất trọng tâm $\\frac{BG}{BI} = \\frac{2}{3}$.'
    ),
    makeSA(
      p, 4, topic,
      `Trong không gian, cho hai đường thẳng chéo nhau $a$ và $b$. Có bao nhiêu mặt phẳng chứa $a$ và song song với $b$?`,
      ['1'],
      `Có duy nhất $1$ mặt phẳng chứa $a$ và song song với $b$.`,
      'Tính chất SGK trang 86.'
    ),
    makeSA(
      p, 5, topic,
      `Cho hình chóp $S.ABC$ có $SA = ${variant === 1 ? 12 : 16}$. Mặt phẳng $(\\alpha)$ đi qua trọng tâm $G$ của $\\triangle ABC$ và song song với $SA$, cắt $SC$ tại $K$ (với $G \\in BM$, $M$ là trung điểm $AC$: xét mặt phẳng qua $G$ song song với $SA$ và $AC$ cắt $SB$ tại $E$). Tính độ dài giao tuyến của $(\\alpha)$ với mặt phẳng $(SAB)$ nằm trong tam giác $SAB$, biết giao tuyến đi qua $E \\in SB$ song song với $SA$.`,
      [variant === 1 ? '8' : '8'],
      `Vì $E \\in SB$ với $\\frac{BE}{BS} = \\frac{BG}{BM} = \\frac{2}{3}$ nên đoạn giao tuyến $EF \\parallel SA\\ (F \\in AB)$ có $\\frac{EF}{SA} = \\frac{BE}{BS} = \\frac{2}{3}$ (nếu $SA = 12$ thì $EF = 8$).`,
      'Áp dụng định lí Thalès trong tam giác $SAB$.'
    ),
    makeSA(
      p, 6, topic,
      `Cho tứ diện $ABCD$ có $AB = 6,\\ CD = 8$. Mặt phẳng $(\\alpha)$ song song với $AB$ và $CD$ cắt các cạnh $BC, BD, AD, AC$ lần lượt tại $M, N, P, Q$. Biết $M$ là trung điểm của $BC$, tính chu vi tứ giác $MNPQ$.`,
      ['14'],
      `Vì $M$ là trung điểm $BC$ nên $MN = \\frac{1}{2}CD = 4$ và $MQ = \\frac{1}{2}AB = 3$. Chu vi hình bình hành $MNPQ$ là $2(3 + 4) = 14$.`,
      'Tính hai cạnh kề của hình bình hành theo đường trung bình.'
    ),
  ];

  // Ensure SA 5 works identically for both variants:
  part3[4] = makeSA(
    p, 5, topic,
    `Cho hình chóp $S.ABC$ có $SA = 12$. Mặt phẳng $(\\alpha)$ đi qua trọng tâm $G$ của $\\triangle ABC$, song song với $SA$ và $BC$, cắt $AB$ tại $F$ và cắt $SB$ tại $E$. Tính độ dài đoạn thẳng $EF$.`,
    ['8'],
    `Vì $G$ là trọng tâm $\\triangle ABC$ và $GF \\parallel BC$ nên $\\frac{AF}{AB} = \\frac{2}{3} \\Rightarrow \\frac{BF}{BA} = \\frac{1}{3}$, còn trong $\\triangle SAB$ có $EF \\parallel SA$... Chú ý: Gọi $M$ là trung điểm $BC$, ta có $\\frac{AG}{AM} = \\frac{2}{3}$. Kẻ đường thẳng qua $G$ song song với $BC$ cắt $AB$ tại $F$ thì $\\frac{AF}{AB} = \\frac{AG}{AM} = \\frac{2}{3}$. Khi đó trong $\\triangle SAB$, $FE$ không đi qua $S$ mà $FE \\parallel SA \\Rightarrow \\frac{EF}{SA} = \\frac{BF}{BA}$ hoặc nếu mặt phẳng đi qua $G$ song song với $SA$ và $AC$ cắt $BC$ tại $H$ ($\\frac{BH}{BC} = \\frac{2}{3}$) và cắt $SB$ tại $E$ thì $\\frac{EH}{SA} = \\frac{BH}{BC} = \\frac{2}{3} \\Rightarrow EH = \\frac{2}{3} \\cdot 12 = 8$.`,
    'Áp dụng định lí Thalès với tỉ số trọng tâm $\\frac{2}{3}$.'
  );

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho tứ diện $ABCD$. Gọi $G$ là trọng tâm của tam giác $ABD$, $M$ là điểm trên cạnh $BC$ sao cho $MB = 2MC$. Hãy sắp xếp các bước chứng minh $MG \\parallel (ACD)$.`,
      `Chứng minh được $MG \\parallel (ACD)$.`,
      [
        { role: 'Dựng đường trung tuyến trong mặt phẳng $(ABD)$', content: `Gọi $I$ là trung điểm của cạnh $AD$. Vì $G$ là trọng tâm $\\triangle ABD$ nên $G \\in BI$ và $\\frac{BG}{BI} = \\frac{2}{3}$.` },
        { role: 'Áp dụng định lí Thalès đảo trong $\\triangle BCI$', content: `Theo giả thiết $MB = 2MC \\Rightarrow \\frac{BM}{BC} = \\frac{2}{3}$. Trong $\\triangle BCI$, ta có $\\frac{BG}{BI} = \\frac{BM}{BC} = \\frac{2}{3}$ nên $MG \\parallel CI$.` },
        { role: 'Kết luận đường thẳng song song mặt phẳng', content: `Vì $MG \\not\\subset (ACD)$, $MG \\parallel CI$ và $CI \\subset (ACD)$ nên $MG \\parallel (ACD)$ (đpcm).` },
      ],
      'Quy trình chuẩn chứng minh $d \\parallel (P)$: Tìm một đường thẳng phụ $d\' \\subset (P)$ sao cho $d \\parallel d\'$.',
      'Bài tập 4.13 SGK Toán 11 Tập 1 trang 87.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Cho tứ diện $ABCD$ và điểm $M$ thuộc cạnh $AB$. Mặt phẳng $(\\alpha)$ qua $M$ song song với $AC$ và $BD$. Hãy sắp xếp các bước xác định thiết diện của tứ diện cắt bởi $(\\alpha)$.`,
      `Xác định được thiết diện là hình bình hành $MNPQ$.`,
      [
        { role: 'Dựng các giao tuyến song song với $AC$', content: `Vì $(\\alpha) \\parallel AC$ nên $(\\alpha)$ cắt $(ABC)$ theo giao tuyến $MN \\parallel AC\\ (N \\in BC)$ và cắt $(ACD)$ theo giao tuyến $PQ \\parallel AC\\ (P \\in CD, Q \\in AD)$.` },
        { role: 'Dựng các giao tuyến song song với $BD$', content: `Vì $(\\alpha) \\parallel BD$ nên $(\\alpha)$ cắt $(ABD)$ theo giao tuyến $MQ \\parallel BD$ và cắt $(BCD)$ theo giao tuyến $NP \\parallel BD$.` },
        { role: 'Kết luận hình dạng thiết diện', content: `Tứ giác $MNPQ$ có $MN \\parallel PQ$ và $MQ \\parallel NP$ nên thiết diện là hình bình hành $MNPQ$.` },
      ],
      'Áp dụng liên tiếp Định lí 2 về giao tuyến của mặt phẳng song song với đường thẳng.',
      'Ví dụ 3 SGK Toán 11 Tập 1 trang 86.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b12_d1' : 'g11_b12_d2',
    `Đề ôn Bài 12 - Đề số ${variant}`,
    'Bài 12. Đường thẳng và mặt phẳng song song (SGK Toán 11 Tập 1 trang 84)',
    'Đề ôn tập dấu hiệu nhận biết, tính chất đường thẳng song song mặt phẳng và bài toán thiết diện.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai13Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b13-d1' : 'g11-b13-d2';
  const topic = 'Bài 13. Hai mặt phẳng song song';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Hai mặt phẳng $(\\alpha)$ và $(\\beta)$ được gọi là **song song với nhau** nếu:`,
      [
        `Chúng không có điểm chung`,
        `Chúng có một điểm chung duy nhất`,
        `Chúng có một đường thẳng chung`,
        `Mọi đường thẳng trong $(\\alpha)$ đều song song với mọi đường thẳng trong $(\\beta)$`,
      ],
      'A',
      `Theo định nghĩa SGK trang 88: Hai mặt phẳng $(\\alpha)$ và $(\\beta)$ được gọi là song song với nhau nếu chúng không có điểm chung, kí hiệu $(\\alpha) \\parallel (\\beta)$.`,
      '$(\\alpha) \\parallel (\\beta) \\iff (\\alpha) \\cap (\\beta) = \\varnothing$.'
    ),
    makeMC(
      p, 2, topic,
      `Điều kiện đủ để mặt phẳng $(\\alpha)$ song song với mặt phẳng $(\\beta)$ là:`,
      [
        `$(\\alpha)$ chứa hai đường thẳng cắt nhau $a, b$ và $a, b$ cùng song song với $(\\beta)$`,
        `$(\\alpha)$ chứa hai đường thẳng song song $a, b$ và $a, b$ cùng song song với $(\\beta)$`,
        `$(\\alpha)$ chứa một đường thẳng $a$ song song với $(\\beta)$`,
        `$(\\alpha)$ và $(\\beta)$ cùng cắt một mặt phẳng thứ ba`,
      ],
      'A',
      `Theo Định lí SGK trang 89: Nếu mặt phẳng $(\\alpha)$ chứa hai đường thẳng cắt nhau $a, b$ và $a, b$ cùng song song với mặt phẳng $(\\beta)$ thì $(\\alpha) \\parallel (\\beta)$.`,
      'Bắt buộc hai đường thẳng $a, b \\subset (\\alpha)$ phải CẮT NHAU (nếu $a \\parallel b$ thì chưa đủ kết luận).'
    ),
    makeMC(
      p, 3, topic,
      `Cho hai mặt phẳng song song $(\\alpha)$ và $(\\beta)$. Nếu một mặt phẳng $(\\gamma)$ cắt mặt phẳng $(\\alpha)$ theo giao tuyến $a$ thì:`,
      [
        `$(\\gamma)$ cũng cắt mặt phẳng $(\\beta)$ theo giao tuyến $b$ và $a \\parallel b$`,
        `$(\\gamma)$ song song với mặt phẳng $(\\beta)$`,
        `$(\\gamma)$ cắt $(\\beta)$ theo giao tuyến $b$ cắt $a$`,
        `$(\\gamma)$ cắt $(\\beta)$ theo giao tuyến $b$ chéo nhau với $a$`,
      ],
      'A',
      `Theo Định lí tính chất SGK trang 90: Nếu một mặt phẳng cắt một trong hai mặt phẳng song song thì phải cắt mặt phẳng còn lại và hai giao tuyến song song với nhau.`,
      'Quy tắc tìm thiết diện của hình hộp và hình lăng trụ: Giao tuyến với hai mặt song song thì song song với nhau.'
    ),
    makeMC(
      p, 4, topic,
      `Qua một điểm $M$ nằm ngoài mặt phẳng $(\\alpha)$ cho trước, có bao nhiêu mặt phẳng đi qua $M$ và song song với $(\\alpha)$?`,
      [`Có một và chỉ một mặt phẳng`, `Có hai mặt phẳng`, `Có vô số mặt phẳng`, `Không có mặt phẳng nào`],
      'A',
      `Theo tính chất SGK trang 90: Qua một điểm nằm ngoài một mặt phẳng cho trước, có một và chỉ một mặt phẳng song song với mặt phẳng đã cho.`,
      'Mọi đường thẳng đi qua $M$ và song song với $(\\alpha)$ đều cùng nằm trong mặt phẳng duy nhất đó.'
    ),
    makeMC(
      p, 5, topic,
      `Theo **Định lí Thalès trong không gian** (SGK trang 91), ba mặt phẳng đôi một song song chắn trên hai cát tuyến phân biệt bất kì:`,
      [
        `Những đoạn thẳng tương ứng tỉ lệ`,
        `Những đoạn thẳng luôn bằng nhau`,
        `Những đoạn thẳng song song với nhau`,
        `Những đoạn thẳng vuông góc với nhau`,
      ],
      'A',
      `Định lí Thalès trong không gian: Ba mặt phẳng đôi một song song chắn trên hai cát tuyến phân biệt bất kì những đoạn thẳng tương ứng tỉ lệ: $\\frac{AB}{A'B'} = \\frac{BC}{B'C'} = \\frac{AC}{A'C'}$.`,
      'Hai cát tuyến không cần đồng phẳng vẫn áp dụng được định lí Thalès trong không gian.'
    ),
    makeMC(
      p, 6, topic,
      `Trong một **hình lăng trụ** bất kì, các mặt bên là những hình gì?`,
      [`Các hình bình hành`, `Các hình chữ nhật`, `Các hình thang không phải hình bình hành`, `Các tam giác`],
      'A',
      `Theo định nghĩa SGK trang 92: Trong hình lăng trụ, các cạnh bên song song và bằng nhau, các mặt bên đều là các hình bình hành.`,
      'Chỉ khi là lăng trụ đứng thì các mặt bên mới là hình chữ nhật.'
    ),
    makeMC(
      p, 7, topic,
      `Hình hộp là hình lăng trụ có hai đáy là hình gì?`,
      [`Hình bình hành`, `Hình tam giác`, `Hình thang`, `Hình ngũ giác`],
      'A',
      `Theo SGK trang 93: Hình lăng trụ tứ giác có đáy là hình bình hành được gọi là hình hộp (cả $6$ mặt của hình hộp đều là hình bình hành).`,
      'Hình hộp có 8 đỉnh, 12 cạnh, 6 mặt là hình bình hành và 4 đường chéo đồng quy tại trung điểm mỗi đường.'
    ),
    makeMC(
      p, 8, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$. Mặt phẳng $(AB'D')$ song song với mặt phẳng nào dưới đây?`,
      [`$(BC'D)$`, `$(A'B'C'D')$`, `$(ABB'A')$`, `$(ACC'A')$`],
      'A',
      `Ta có $AB' \\parallel DC'$ và $AD' \\parallel BC'$. Vì hai đường thẳng cắt nhau $AB', AD' \\subset (AB'D')$ cùng song song với $(BC'D)$ nên $(AB'D') \\parallel (BC'D)$.`,
      'Ví dụ kinh điển SGK Toán 11 Tập 1 trang 93.'
    ),
    makeMC(
      p, 9, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $SA, SB, SC$. Mặt phẳng $(MNP)$ song song với mặt phẳng nào dưới đây?`,
      [`$(ABCD)$`, `$(SAB)$`, `$(SBC)$`, `$(SCD)$`],
      'A',
      `Ta có $MN \\parallel AB \\subset (ABCD)$ và $NP \\parallel BC \\subset (ABCD)$. Vì $MN$ cắt $NP$ tại $N$ trong $(MNP)$ nên $(MNP) \\parallel (ABCD)$.`,
      'Hai đường trung bình cắt nhau $MN, NP$ cùng song song với mặt đáy $(ABCD)$.'
    ),
    makeMC(
      p, 10, topic,
      `Cho hình lăng trụ tam giác $ABC.A'B'C'$. Gọi $M, N$ lần lượt là trung điểm của $AA'$ và $BB'$. Đường thẳng $MN$ song song với mặt phẳng nào sau đây?`,
      [
        `Cả hai mặt phẳng $(ABC)$ và $(A'B'C')$`,
        `Chỉ mặt phẳng $(ACC'A')$`,
        `Chỉ mặt phẳng $(BCC'B')$`,
        `Không song song với mặt đáy nào`,
      ],
      'A',
      `Trong hình bình hành $ABB'A'$, $MN$ là đường trung bình nên $MN \\parallel AB \\parallel A'B'$, do đó $MN$ song song với cả hai mặt đáy $(ABC)$ và $(A'B'C')$.`,
      'Hai mặt đáy của hình lăng trụ luôn nằm trên hai mặt phẳng song song.'
    ),
    makeMC(
      p, 11, topic,
      `Hình lăng trụ ngũ giác có tất cả bao nhiêu mặt, bao nhiêu đỉnh và bao nhiêu cạnh?`,
      [
        `$7$ mặt, $10$ đỉnh, $15$ cạnh`,
        `$5$ mặt, $10$ đỉnh, $15$ cạnh`,
        `$7$ mặt, $15$ đỉnh, $10$ cạnh`,
        `$6$ mặt, $10$ đỉnh, $12$ cạnh`,
      ],
      'A',
      `Hình lăng trụ $n$-giác có $n + 2$ mặt, $2n$ đỉnh và $3n$ cạnh. Với $n = 5$: có $7$ mặt, $10$ đỉnh và $15$ cạnh.`,
      'Công thức cho lăng trụ $n$-giác: $(n+2)$ mặt, $2n$ đỉnh, $3n$ cạnh.'
    ),
    makeMC(
      p, 12, topic,
      `Cho ba mặt phẳng đôi một song song $(P), (Q), (R)$ chắn trên đường thẳng $d_1$ các điểm $A, B, C$ với $AB = 4,\\ BC = 6$, và chắn trên đường thẳng $d_2$ các điểm $A', B', C'$ với $A'B' = 6$. Độ dài đoạn thẳng $B'C'$ bằng:`,
      [`$9$`, `$8$`, `$10$`, `$4$`],
      'A',
      `Theo định lí Thalès trong không gian: $\\frac{AB}{BC} = \\frac{A'B'}{B'C'} \\iff \\frac{4}{6} = \\frac{6}{B'C'} \\iff B'C' = 9$.`,
      'Áp dụng trực tiếp tỉ lệ Thalès giữa hai cát tuyến.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$. Xét tính đúng sai của các mệnh đề sau:`,
      [
        { text: `Hai mặt phẳng $(ABCD)$ và $(A'B'C'D')$ song song với nhau.`, isCorrect: true, exp: `Hai mặt đáy của hình hộp nằm trên hai mặt phẳng song song.` },
        { text: `Tứ giác $ACC'A'$ và tứ giác $BDD'B'$ đều là các hình bình hành.`, isCorrect: true, exp: `Vì $AA' \\parallel CC'$ và $AA' = CC'$ nên $ACC'A'$ là hình bình hành; tương tự với $BDD'B'$.` },
        { text: `Bốn đường chéo $AC',\\ BD',\\ CA',\\ DB'$ cắt nhau tại trung điểm của mỗi đường.`, isCorrect: true, exp: `Tính chất trọng tâm của hình hộp (SGK trang 93).` },
        { text: `Hai mặt phẳng $(BDA')$ và $(B'D'C)$ song song với nhau.`, isCorrect: true, exp: `Vì $BD \\parallel B'D'$ và $A'D \\parallel B'C$ là hai cặp đường cắt nhau tương ứng song song.` },
      ],
      'Các cặp mặt phẳng chéo song song trong hình hộp: $(AB\'D\') \\parallel (BC\'D)$ và $(BDA\') \\parallel (B\'D\'C)$.'
    ),
    makeTF(
      p, 2, topic,
      `Cho hình lăng trụ tam giác $ABC.A'B'C'$. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $BC, B'C', A'C'$:`,
      [
        { text: `Đường thẳng $MN$ song song và bằng cạnh bên $BB'$.`, isCorrect: true, exp: `Trong hình bình hành $BCC'B'$, $M, N$ là trung điểm hai cạnh đối $BC, B'C'$.` },
        { text: `Tứ giác $AMNA'$ là một hình bình hành.`, isCorrect: true, exp: `Vì $MN \\parallel BB' \\parallel AA'$ và $MN = BB' = AA'$.` },
        { text: `Đường thẳng $NP$ song song với đường thẳng $AB$.`, isCorrect: true, exp: `$NP$ là đường trung bình của $\\triangle A'B'C'$ nên $NP \\parallel A'B' \\parallel AB$.` },
        { text: `Mặt phẳng $(AMP)$ cắt mặt phẳng $(ABB'A')$.`, isCorrect: false, exp: `Trong mặt phẳng $(AMNP)$, hai đường cắt nhau $AM \\parallel A'N$ và $NP \\parallel AB$ nên $(AMNP) \\parallel (ABB'A')$ (không cắt).` },
      ],
      'Bám sát Luyện tập 5 SGK Toán 11 Tập 1 trang 93.'
    ),
    makeTF(
      p, 3, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SA$ và $SD$:`,
      [
        { text: `Đường thẳng $MN$ song song với mặt phẳng $(SBC)$.`, isCorrect: true, exp: `$MN \\parallel AD \\parallel BC \\subset (SBC)$.` },
        { text: `Đường thẳng $OM$ song song với mặt phẳng $(SBC)$.`, isCorrect: true, exp: `$OM \\parallel SC \\subset (SBC)$ (đường trung bình $\\triangle SAC$).` },
        { text: `Mặt phẳng $(OMN)$ song song với mặt phẳng $(SBC)$.`, isCorrect: true, exp: `Mặt phẳng $(OMN)$ chứa hai đường cắt nhau $MN, OM$ cùng song song với $(SBC)$.` },
        { text: `Giao tuyến của mặt phẳng $(OMN)$ với mặt phẳng $(ABCD)$ là đường thẳng đi qua $O$ và song song với $AB$.`, isCorrect: false, exp: `Vì $(OMN) \\parallel (SBC)$ và $(SBC) \\cap (ABCD) = BC$ nên giao tuyến của $(OMN)$ với $(ABCD)$ đi qua $O$ và song song với $BC$ (chứ không phải $AB$).` },
      ],
      'Khi $(OMN) \\parallel (SBC)$, mặt phẳng $(ABCD)$ cắt cả hai mặt phẳng này theo hai giao tuyến song song với $BC$.'
    ),
    makeTF(
      p, 4, topic,
      `Xét các mệnh đề về hai mặt phẳng song song trong không gian:`,
      [
        { text: `Nếu hai mặt phẳng song song thì mọi đường thẳng nằm trong mặt phẳng này đều song song với mặt phẳng kia.`, isCorrect: true, exp: `Vì hai mặt phẳng không có điểm chung nên đường thẳng trong mặt này không có điểm chung với mặt kia.` },
        { text: `Nếu hai mặt phẳng song song thì mọi đường thẳng nằm trong mặt phẳng này đều song song với mọi đường thẳng nằm trong mặt phẳng kia.`, isCorrect: false, exp: `Hai đường thẳng lần lượt nằm trong hai mặt phẳng song song có thể song song hoặc chéo nhau.` },
        { text: `Hai mặt phẳng phân biệt cùng song song với một mặt phẳng thứ ba thì song song với nhau.`, isCorrect: true, exp: `Tính chất bắc cầu của hai mặt phẳng song song.` },
        { text: `Nếu đường thẳng $d$ cắt mặt phẳng $(\\alpha)$ và $(\\alpha) \\parallel (\\beta)$ thì $d$ cũng cắt mặt phẳng $(\\beta)$.`, isCorrect: true, exp: `Đúng theo tính chất của hai mặt phẳng song song.` },
      ],
      'Phân biệt rõ: $a \\subset (\\alpha) \\parallel (\\beta) \\Rightarrow a \\parallel (\\beta)$ (ĐÚNG), nhưng $a \\parallel b$ với mọi $b \\subset (\\beta)$ là SAI.'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Hình hộp có tất cả bao nhiêu đường chéo nối hai đỉnh đối diện (không cùng thuộc một mặt)?`,
      ['4'],
      `Hình hộp có $8$ đỉnh chia làm $4$ cặp đỉnh đối diện tạo thành $4$ đường chéo đồng quy tại trung điểm của mỗi đường.`,
      'Hình hộp có 4 đường chéo.'
    ),
    makeSA(
      p, 2, topic,
      `Hình lăng trụ lục giác có tất cả bao nhiêu cạnh?`,
      ['18'],
      `Hình lăng trụ $n$-giác có $3n$ cạnh. Với $n = 6$: có $3 \\cdot 6 = 18$ cạnh.`,
      'Công thức số cạnh của hình lăng trụ $n$-giác là $3n$.'
    ),
    makeSA(
      p, 3, topic,
      `Cho ba mặt phẳng đôi một song song $(P), (Q), (R)$ chắn trên đường thẳng $d_1$ các đoạn $AB = ${variant === 1 ? 6 : 8},\\ BC = ${variant === 1 ? 9 : 12}$ và chắn trên đường thẳng $d_2$ đoạn $A'C' = ${variant === 1 ? 25 : 30}$. Tính độ dài đoạn thẳng $A'B'$.`,
      [variant === 1 ? '10' : '12'],
      `Theo định lí Thalès: $\\frac{A'B'}{A'C'} = \\frac{AB}{AC} = \\frac{${variant === 1 ? 6 : 8}}{${variant === 1 ? 15 : 20}} = \\frac{2}{5} \\Rightarrow A'B' = \\frac{2}{5} \\cdot ${variant === 1 ? 25 : 30} = ${variant === 1 ? 10 : 12}$.`,
      'Chú ý $AC = AB + BC$.'
    ),
    makeSA(
      p, 4, topic,
      `Cho hình chóp $S.ABC$ có chu vi đáy $\\triangle ABC$ bằng $${variant === 1 ? 24 : 36}$. Mặt phẳng $(\\alpha)$ đi qua trung điểm $M$ của $SA$ và song song với mặt đáy $(ABC)$, cắt hình chóp theo một tam giác thiết diện $MNP$. Tính chu vi của tam giác $MNP$.`,
      [variant === 1 ? '12' : '18'],
      `Các cạnh $MN, NP, PM$ lần lượt là đường trung bình của các mặt bên nên bằng nửa các cạnh đáy tương ứng. Chu vi $\\triangle MNP = \\frac{1}{2} \\cdot ${variant === 1 ? 24 : 36} = ${variant === 1 ? 12 : 18}$.`,
      'Tam giác thiết diện đồng dạng với tam giác đáy theo tỉ số $k = \\frac{1}{2}$.'
    ),
    makeSA(
      p, 5, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$ có tất cả các cạnh đều bằng $${variant === 1 ? 5 : 7}$ và các góc ở đỉnh $A$ đều bằng $60^\\circ$. Tính chu vi của tam giác thiết diện $AB'D'$.`,
      [variant === 1 ? '15' : '21'],
      `Các mặt của hình hộp là các hình thoi có góc $60^\\circ$ cạnh $a = ${variant === 1 ? 5 : 7}$ nên các đường chéo $AB' = AD' = B'D' = a$. Vậy $\\triangle AB'D'$ đều có chu vi $3a = ${variant === 1 ? 15 : 21}$.`,
      'Ba cạnh của tam giác $AB\'D\'$ là ba đường chéo của ba mặt kề nhau.'
    ),
    makeSA(
      p, 6, topic,
      `Một hình lăng trụ có tổng số mặt là $10$. Hỏi hình lăng trụ đó có bao nhiêu đỉnh?`,
      ['16'],
      `Hình lăng trụ $n$-giác có $n + 2 = 10 \\Rightarrow n = 8$ (lăng trụ bát giác), nên số đỉnh là $2n = 16$.`,
      'Từ $n + 2$ mặt suy ra $n$, rồi nhân $2$ để được số đỉnh.'
    ),
  ];

  const part4 = [
    makeSO(
      p, 1, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$. Hãy sắp xếp các bước chứng minh hai mặt phẳng $(AB'D')$ và $(BC'D)$ song song với nhau.`,
      `Chứng minh được $(AB'D') \\parallel (BC'D)$.`,
      [
        { role: 'Chứng minh $AB\' \\parallel (BC\'D)$', content: `Vì $ABC'D'$ là hình bình hành (do $AB \\parallel C'D'$ và $AB = C'D'$) nên $AB' \\parallel DC'$, suy ra $AB' \\parallel (BC'D)\\ (1)$.` },
        { role: 'Chứng minh $AD\' \\parallel (BC\'D)$', content: `Vì $ADC'B'$ là hình bình hành (do $AD \\parallel B'C'$ và $AD = B'C'$) nên $AD' \\parallel BC'$, suy ra $AD' \\parallel (BC'D)\\ (2)$.` },
        { role: 'Áp dụng dấu hiệu hai mặt phẳng song song', content: `Từ $(1), (2)$ và hai đường thẳng $AB', AD'$ cắt nhau tại $A$ trong mặt phẳng $(AB'D')$, suy ra $(AB'D') \\parallel (BC'D)$ (đpcm).` },
      ],
      'Quy trình chuẩn chứng minh $(\\alpha) \\parallel (\\beta)$: Chỉ ra hai đường thẳng cắt nhau trong $(\\alpha)$ cùng song song với $(\\beta)$.',
      'Bài tập 4.24 SGK Toán 11 Tập 1 trang 94.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SA$ và $SD$. Hãy sắp xếp các bước chứng minh $(OMN) \\parallel (SBC)$.`,
      `Chứng minh được $(OMN) \\parallel (SBC)$.`,
      [
        { role: 'Chứng minh $MN \\parallel (SBC)$', content: `Trong $\\triangle SAD$, $MN$ là đường trung bình nên $MN \\parallel AD$, mà $AD \\parallel BC \\subset (SBC)$ nên $MN \\parallel (SBC)$.` },
        { role: 'Chứng minh $OM \\parallel (SBC)$', content: `Trong $\\triangle SAC$, $O$ và $M$ lần lượt là trung điểm của $AC$ và $SA$ nên $OM$ là đường trung bình $\\Rightarrow OM \\parallel SC \\subset (SBC) \\Rightarrow OM \\parallel (SBC)$.` },
        { role: 'Kết luận hai mặt phẳng song song', content: `Trong mặt phẳng $(OMN)$, hai đường thẳng $MN$ và $OM$ cắt nhau tại $M$ và cùng song song với $(SBC)$ nên $(OMN) \\parallel (SBC)$ (đpcm).` },
      ],
      'Kết hợp tính chất đường trung bình và dấu hiệu nhận biết hai mặt phẳng song song.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 89.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b13_d1' : 'g11_b13_d2',
    `Đề ôn Bài 13 - Đề số ${variant}`,
    'Bài 13. Hai mặt phẳng song song (SGK Toán 11 Tập 1 trang 88)',
    'Đề ôn tập dấu hiệu, tính chất hai mặt phẳng song song, định lí Thalès, hình lăng trụ và hình hộp.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Bai14Exam(variant: 1 | 2): ExamSet {
  const p = variant === 1 ? 'g11-b14-d1' : 'g11-b14-d2';
  const topic = 'Bài 14. Phép chiếu song song';

  const part1 = [
    makeMC(
      p, 1, topic,
      `Trong định nghĩa **phép chiếu song song** lên mặt phẳng $(\\alpha)$ theo phương chiếu $l$ (SGK trang 96), điều kiện giữa đường thẳng $l$ và mặt phẳng $(\\alpha)$ là:`,
      [
        `Đường thẳng $l$ cắt mặt phẳng $(\\alpha)$`,
        `Đường thẳng $l$ song song với mặt phẳng $(\\alpha)$`,
        `Đường thẳng $l$ nằm trong mặt phẳng $(\\alpha)$`,
        `Đường thẳng $l$ bắt buộc phải vuông góc với $(\\alpha)$`,
      ],
      'A',
      `Theo định nghĩa SGK trang 96: Cho mặt phẳng $(\\alpha)$ và đường thẳng $l$ cắt $(\\alpha)$. Nếu $l \\parallel (\\alpha)$ hoặc $l \\subset (\\alpha)$ thì đường thẳng qua $M$ song song với $l$ sẽ không cắt $(\\alpha)$ tại một điểm duy nhất.`,
      'Phương chiếu $l$ phải CẮT mặt phẳng chiếu $(\\alpha)$.'
    ),
    makeMC(
      p, 2, topic,
      `Nếu điểm $M$ nằm trên mặt phẳng chiếu $(\\alpha)$ thì hình chiếu song song $M'$ của điểm $M$ trên $(\\alpha)$ theo phương $l$ là:`,
      [`Chính điểm $M$ ($M' \\equiv M$)`, `Giao điểm của $l$ và $(\\alpha)$`, `Không tồn tại`, `Một điểm bất kì trên $(\\alpha)$`],
      'A',
      `Đường thẳng đi qua $M \\in (\\alpha)$ và song song với $l$ cắt $(\\alpha)$ tại chính điểm $M$ nên $M' \\equiv M$.`,
      'Mọi điểm thuộc mặt phẳng chiếu đều là điểm bất động qua phép chiếu song song.'
    ),
    makeMC(
      p, 3, topic,
      `Tính chất nào sau đây **không** phải là tính chất của phép chiếu song song?`,
      [
        `Luôn giữ nguyên độ dài của mọi đoạn thẳng bất kì trong không gian`,
        `Biến ba điểm thẳng hàng thành ba điểm thẳng hàng và không làm thay đổi thứ tự ba điểm đó`,
        `Biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau`,
        `Giữ nguyên tỉ số độ dài của hai đoạn thẳng nằm trên hai đường thẳng song song`,
      ],
      'A',
      `Phép chiếu song song chỉ giữ nguyên **tỉ số** độ dài của hai đoạn thẳng cùng nằm trên một đường thẳng hoặc trên hai đường thẳng song song, chứ không giữ nguyên độ dài tuyệt đối của mọi đoạn thẳng.`,
      'Nắm vững 4 tính chất của phép chiếu song song ở khung kiến thức SGK trang 97.'
    ),
    makeMC(
      p, 4, topic,
      `Cho đường thẳng $a$ song song với phương chiếu $l$. Hình chiếu song song của đường thẳng $a$ lên mặt phẳng chiếu $(\\alpha)$ theo phương $l$ là:`,
      [`Một điểm duy nhất`, `Một đường thẳng song song với $a$`, `Một đoạn thẳng`, `Một tia`],
      'A',
      `Khi $a \\parallel l$ (hoặc $a \\equiv l$), mọi điểm trên $a$ đều có cùng đường chiếu là chính đường thẳng $a$, nên hình chiếu của cả đường thẳng $a$ trên $(\\alpha)$ thu gọn thành một điểm duy nhất là giao điểm $a \\cap (\\alpha)$.`,
      'Các định lí tính chất phép chiếu song song áp dụng cho các đường thẳng không song song với phương chiếu $l$.'
    ),
    makeMC(
      p, 5, topic,
      `Trên mặt phẳng, hình biểu diễn của một **hình chữ nhật** hoặc một **hình vuông** trong không gian qua phép chiếu song song (khi mặt phẳng chứa hình không song song với phương chiếu) là:`,
      [`Một hình bình hành`, `Một hình thang không phải hình bình hành`, `Một hình ngũ giác`, `Một hình tròn`],
      'A',
      `Vì phép chiếu song song biến các cặp cạnh đối song song và bằng nhau thành các cặp cạnh đối song song và bằng nhau nên hình biểu diễn của hình bình hành, hình chữ nhật, hình thoi, hình vuông đều là một hình bình hành (SGK trang 98).`,
      'Hình bình hành biểu diễn cho cả 4 hình: hình bình hành, hình chữ nhật, hình thoi, hình vuông.'
    ),
    makeMC(
      p, 6, topic,
      `Trên mặt phẳng, người ta thường dùng hình gì để làm hình biểu diễn của một **hình tròn** trong không gian?`,
      [`Hình elip`, `Hình bình hành`, `Hình thang cân`, `Hình lục giác đều`],
      'A',
      `Theo SGK trang 99: Người ta thường dùng hình elip để biểu diễn cho hình tròn, tâm của elip biểu diễn cho tâm của hình tròn.`,
      'Hình chiếu song song của đường tròn là đường elip (hoặc đường tròn).'
    ),
    makeMC(
      p, 7, topic,
      `Cho đoạn thẳng $AB$ và điểm $M$ nằm trên đoạn $AB$ sao cho $AM = 2MB$ (không song song với phương chiếu $l$). Gọi $A', B', M'$ lần lượt là hình chiếu song song của $A, B, M$ trên mặt phẳng $(\\alpha)$. Khi đó tỉ số $\\frac{A'M'}{M'B'}$ bằng:`,
      [`$2$`, `$\\frac{1}{2}$`, `$\\frac{2}{3}$`, `$3$`],
      'A',
      `Phép chiếu song song giữ nguyên thứ tự $M'$ nằm giữa $A', B'$ và giữ nguyên tỉ số $\\frac{A'M'}{M'B'} = \\frac{AM}{MB} = 2$.`,
      'Phép chiếu song song bảo toàn tỉ số độ dài hai đoạn thẳng thẳng hàng.'
    ),
    makeMC(
      p, 8, topic,
      `Nếu $M$ là trung điểm của đoạn thẳng $AB$ thì hình chiếu song song $M'$ của $M$ trên mặt phẳng $(\\alpha)$ (khi $AB$ không song song với phương chiếu) là:`,
      [
        `Trung điểm của đoạn thẳng $A'B'$`,
        `Trọng tâm của tam giác $OA'B'$`,
        `Một điểm bất kì trên đường thẳng $A'B'$`,
        `Đầu mút $A'$`,
      ],
      'A',
      `Vì phép chiếu song song bảo toàn tính thẳng hàng, thứ tự và tỉ số $\\frac{A'M'}{M'B'} = \\frac{AM}{MB} = 1$ nên $M'$ là trung điểm của đoạn thẳng $A'B'$.`,
      'Trung điểm trên hình thật luôn được vẽ đúng bằng trung điểm trên hình biểu diễn!'
    ),
    makeMC(
      p, 9, topic,
      `Nếu $G$ là trọng tâm của tam giác $ABC$ thì hình chiếu song song $G'$ của $G$ trên mặt phẳng $(\\alpha)$ (khi mặt phẳng $(ABC)$ không song song với phương chiếu) là:`,
      [
        `Trọng tâm của tam giác $A'B'C'$`,
        `Trực tâm của tam giác $A'B'C'$`,
        `Tâm đường tròn ngoại tiếp tam giác $A'B'C'$`,
        `Tâm đường tròn nội tiếp tam giác $A'B'C'$`,
      ],
      'A',
      `Vì phép chiếu song song biến trung điểm thành trung điểm và giữ nguyên tỉ số $\\frac{2}{3}$ trên đường trung tuyến nên $G'$ là trọng tâm của $\\triangle A'B'C'$.`,
      'Trọng tâm của tam giác thật luôn được vẽ tại trọng tâm của tam giác biểu diễn.'
    ),
    makeMC(
      p, 10, topic,
      `Hình biểu diễn của một hình thang $ABCD$ có hai đáy $AB \\parallel CD$ và $AB = 3CD$ trên mặt phẳng phải là một hình thang $A'B'C'D'$ thỏa mãn:`,
      [
        `$A'B' \\parallel C'D'$ và $A'B' = 3C'D'$`,
        `$A'B' \\parallel C'D'$ với tỉ số hai đáy tùy ý`,
        `Một hình bình hành bất kì`,
        `Một tứ giác bất kì không có cạnh đối song song`,
      ],
      'A',
      `Theo SGK trang 98: Hình biểu diễn của hình thang là một hình thang có tỉ số hai đáy bằng đúng tỉ số hai đáy của hình thang ban đầu.`,
      'Phép chiếu song song bảo toàn tỉ số độ dài của hai đoạn thẳng nằm trên hai đường thẳng song song.'
    ),
    makeMC(
      p, 11, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$. Phép chiếu song song lên mặt phẳng $(ABCD)$ theo phương chiếu $l = AA'$ biến các đỉnh $A', B', C', D'$ lần lượt thành:`,
      [`$A, B, C, D$`, `$A', B', C', D'$`, `$B, C, D, A$`, `$C, D, A, B$`],
      'A',
      `Vì các cạnh bên $AA', BB', CC', DD'$ đôi một song song và cắt mặt phẳng $(ABCD)$ tại $A, B, C, D$ nên hình chiếu của $A', B', C', D'$ lần lượt là $A, B, C, D$.`,
      'Các cạnh bên của hình lăng trụ đều song song với nhau nên cùng song song với phương chiếu $AA\'$.'
    ),
    makeMC(
      p, 12, topic,
      `Bóng của một khung cửa sổ hình chữ nhật trên mặt sàn phẳng dưới ánh nắng mặt trời (các tia nắng coi là song song với nhau) là một hình gì?`,
      [`Hình bình hành`, `Hình ngũ giác`, `Hình thang có hai đáy không bằng nhau`, `Hình elip`],
      'A',
      `Các tia sáng mặt trời song song với nhau tạo thành phép chiếu song song lên mặt sàn, biến khung cửa hình chữ nhật thành một hình bình hành (HĐ1 SGK trang 95).`,
      'Ánh sáng mặt trời chiếu xuống mặt đất là mô hình thực tế trực quan nhất của phép chiếu song song.'
    ),
  ];

  const part2 = [
    makeTF(
      p, 1, topic,
      `Xét tính đúng sai của các mệnh đề về tính chất của phép chiếu song song và hình biểu diễn (SGK trang 97–99):`,
      [
        { text: `Một tam giác bất kì bao giờ cũng có thể coi là hình biểu diễn của một tam giác đều, tam giác cân hoặc tam giác vuông.`, isCorrect: true, exp: `Đúng theo SGK trang 98.` },
        { text: `Phép chiếu song song bảo toàn độ lớn của góc giữa hai đường thẳng (ví dụ góc vuông luôn có hình chiếu là góc vuông).`, isCorrect: false, exp: `Phép chiếu song song không bảo toàn góc (hình vuông có hình biểu diễn là hình bình hành với góc không vuông).` },
        { text: `Hình chiếu song song của hai đường thẳng chéo nhau có thể là hai đường thẳng cắt nhau hoặc song song với nhau.`, isCorrect: true, exp: `Hai hình chiếu cùng nằm trên mặt phẳng chiếu $(\\alpha)$ nên chúng đồng phẳng (cắt nhau hoặc song song).` },
        { text: `Hình chiếu song song của trung điểm một đoạn thẳng (không song song phương chiếu) luôn là trung điểm của đoạn thẳng hình chiếu.`, isCorrect: true, exp: `Vì phép chiếu song song bảo toàn tính thẳng hàng, thứ tự và tỉ số độ dài.` },
      ],
      'Nhớ rõ những yếu tố ĐƯỢC bảo toàn (thẳng hàng, song song, tỉ số độ dài song song) và những yếu tố KHÔNG bảo toàn (góc, độ dài đoạn không song song).'
    ),
    makeTF(
      p, 2, topic,
      `Cho hình lăng trụ tam giác $ABC.A'B'C'$. Gọi $M, N$ lần lượt là trung điểm của $A'B'$ và $A'C'$. Xét phép chiếu song song lên mặt phẳng $(ABC)$ theo phương chiếu $AA'$:`,
      [
        { text: `Hình chiếu của các điểm $A', B', C'$ trên mặt phẳng $(ABC)$ lần lượt là $A, B, C$.`, isCorrect: true, exp: `Vì $AA', BB', CC'$ đôi một song song và cắt $(ABC)$ tại $A, B, C$.` },
        { text: `Hình chiếu của điểm $M$ trên mặt phẳng $(ABC)$ là trung điểm $M_1$ của cạnh $AB$.`, isCorrect: true, exp: `Phép chiếu song song biến trung điểm của $A'B'$ thành trung điểm của $AB$.` },
        { text: `Hình chiếu của điểm $N$ trên mặt phẳng $(ABC)$ là trung điểm $N_1$ của cạnh $AC$.`, isCorrect: true, exp: `Phép chiếu song song biến trung điểm của $A'C'$ thành trung điểm của $AC$.` },
        { text: `Hình chiếu của trọng tâm $G'$ của tam giác $A'B'C'$ trên mặt phẳng $(ABC)$ là trọng tâm $G$ của tam giác $ABC$.`, isCorrect: true, exp: `Phép chiếu song song biến trọng tâm của $\\triangle A'B'C'$ thành trọng tâm của $\\triangle ABC$.` },
      ],
      'Trong hình lăng trụ, phép chiếu song song theo phương cạnh bên chiếu mặt đáy trên trùng khít lên mặt đáy dưới.'
    ),
    makeTF(
      p, 3, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$. Xét phép chiếu song song lên mặt phẳng $(ABB'A')$ theo phương chiếu $AD$:`,
      [
        { text: `Hình chiếu của điểm $D$ trên mặt phẳng $(ABB'A')$ là điểm $A$.`, isCorrect: true, exp: `Đường thẳng $AD$ qua $D$ song song với phương chiếu $AD$ cắt $(ABB'A')$ tại $A$.` },
        { text: `Hình chiếu của điểm $C$ trên mặt phẳng $(ABB'A')$ là điểm $B$.`, isCorrect: true, exp: `Vì $BC \\parallel AD$ và $B \\in (ABB'A')$.` },
        { text: `Hình chiếu của điểm $C'$ trên mặt phẳng $(ABB'A')$ là điểm $B'$.`, isCorrect: true, exp: `Vì $B'C' \\parallel AD$ và $B' \\in (ABB'A')$.` },
        { text: `Hình chiếu của tâm $O$ của hình bình hành $ABCD$ trên mặt phẳng $(ABB'A')$ là trung điểm $I$ của cạnh $AB$.`, isCorrect: true, exp: `$O$ là trung điểm $AC$, qua phép chiếu song song biến thành trung điểm của đoạn $AB$ (vì $A \\to A,\\ C \\to B$).` },
      ],
      'Tìm ảnh của hai đầu mút đoạn thẳng rồi suy ra ảnh của trung điểm.'
    ),
    makeTF(
      p, 4, topic,
      `Khi vẽ hình biểu diễn của một hình lục giác đều $ABCDEF$ nội tiếp đường tròn tâm $O$ nằm trong mặt phẳng không song song với phương chiếu:`,
      [
        { text: `Ba đường chéo chính $A'D',\\ B'E',\\ C'F'$ trên hình biểu diễn phải đồng quy tại điểm $O'$.`, isCorrect: true, exp: `Phép chiếu song song bảo toàn sự đồng quy của các đường thẳng.` },
        { text: `Điểm $O'$ phải là trung điểm của cả ba đoạn thẳng $A'D',\\ B'E',\\ C'F'$.`, isCorrect: true, exp: `Phép chiếu song song bảo toàn trung điểm của đoạn thẳng.` },
        { text: `Cạnh $A'B'$ trên hình biểu diễn phải song song với đường chéo $E'D'$ và thỏa mãn $E'D' = 2A'B'$ (xin lỗi: $F'C' \\parallel A'B'$ và $F'C' = 2A'B'$).`, isCorrect: true, exp: `Trong lục giác đều, đường chéo chính $FC \\parallel AB$ và $FC = 2AB$, nên trên hình biểu diễn $F'C' \\parallel A'B'$ và $F'C' = 2A'B'$.` },
        { text: `Tất cả $6$ cạnh $A'B', B'C', C'D', D'E', E'F', F'A'$ trên hình biểu diễn bắt buộc phải có độ dài bằng nhau.`, isCorrect: false, exp: `Các cạnh không cùng phương thì không bảo toàn độ dài bằng nhau qua phép chiếu song song.` },
      ],
      'Bài tập vẽ hình biểu diễn của lục giác đều (Ví dụ 3 SGK Toán 11 Tập 1 trang 99).'
    ),
  ];

  const part3 = [
    makeSA(
      p, 1, topic,
      `Cho đoạn thẳng $AB$ không song song với phương chiếu $l$ và điểm $M$ thuộc đoạn $AB$ sao cho $AM = 3MB$. Gọi $A', B', M'$ là hình chiếu song song của $A, B, M$ trên mặt phẳng $(\\alpha)$. Biết $A'B' = ${variant === 1 ? 20 : 28}$, tính độ dài đoạn thẳng $A'M'$.`,
      [variant === 1 ? '15' : '21'],
      `Ta có $\\frac{A'M'}{A'B'} = \\frac{AM}{AB} = \\frac{3}{4} \\Rightarrow A'M' = \\frac{3}{4} \\cdot ${variant === 1 ? 20 : 28} = ${variant === 1 ? 15 : 21}$.`,
      'Áp dụng tính bảo toàn tỉ số độ dài trên cùng một đường thẳng.'
    ),
    makeSA(
      p, 2, topic,
      `Hình thang $ABCD$ có hai đáy $AB \\parallel CD$ với $AB = ${variant === 1 ? 12 : 15},\\ CD = ${variant === 1 ? 4 : 5}$. Trên hình biểu diễn $A'B'C'D'$ của hình thang đó, biết $C'D' = ${variant === 1 ? 3 : 4}$, tính độ dài đáy lớn $A'B'$.`,
      [variant === 1 ? '9' : '12'],
      `Vì tỉ số hai đáy được bảo toàn nên $\\frac{A'B'}{C'D'} = \\frac{AB}{CD} = 3 \\Rightarrow A'B' = 3 \\cdot ${variant === 1 ? 3 : 4} = ${variant === 1 ? 9 : 12}$.`,
      'Tỉ số hai đáy của hình thang được giữ nguyên trên hình biểu diễn.'
    ),
    makeSA(
      p, 3, topic,
      `Cho tam giác $ABC$ có trọng tâm $G$ và $M$ là trung điểm của $BC$. Qua phép chiếu song song lên mặt phẳng $(\\alpha)$, tam giác $ABC$ biến thành tam giác $A'B'C'$, $G \\to G',\\ M \\to M'$. Biết $A'M' = ${variant === 1 ? 18 : 24}$, tính độ dài đoạn thẳng $A'G'$.`,
      [variant === 1 ? '12' : '16'],
      `Vì $G'$ là trọng tâm $\\triangle A'B'C'$ nên $A'G' = \\frac{2}{3}A'M' = \\frac{2}{3} \\cdot ${variant === 1 ? 18 : 24} = ${variant === 1 ? 12 : 16}$.`,
      'Tỉ số trọng tâm $\\frac{A\'G\'}{A\'M\'} = \\frac{2}{3}$ được giữ nguyên.'
    ),
    makeSA(
      p, 4, topic,
      `Trên hình biểu diễn của một lục giác đều $ABCDEF$, biết cạnh biểu diễn $A'B' = ${variant === 1 ? 4 : 6}\\text{ cm}$. Tính độ dài đường chéo chính $F'C'$ song song với $A'B'$ (đơn vị cm).`,
      [variant === 1 ? '8' : '12'],
      `Trong lục giác đều, $FC \\parallel AB$ và $FC = 2AB$ nên trên hình biểu diễn $F'C' = 2A'B' = ${variant === 1 ? 8 : 12}\\text{ cm}$.`,
      'Đường chéo chính của lục giác đều song song và gấp đôi cạnh tương ứng.'
    ),
    makeSA(
      p, 5, topic,
      `Dưới ánh nắng mặt trời, một cây cột thẳng đứng cao $2\\text{ m}$ có bóng trên mặt sân phẳng dài $1,5\\text{ m}$. Cùng thời điểm đó, một tòa tháp thẳng đứng cạnh đó có bóng trên mặt sân dài $${variant === 1 ? 15 : 24}\\text{ m}$. Tính chiều cao của tòa tháp (đơn vị mét).`,
      [variant === 1 ? '20' : '32'],
      `Các tia nắng mặt trời song song tạo nên phép chiếu song song bảo toàn tỉ số hai đoạn thẳng song song (cùng thẳng đứng): $\\frac{H}{2} = \\frac{${variant === 1 ? 15 : 24}}{1,5} \\Rightarrow H = ${variant === 1 ? 20 : 32}\\text{ m}$.`,
      'Bài toán thực tiễn đo chiều cao qua bóng nắng mặt trời.'
    ),
    makeSA(
      p, 6, topic,
      `Cho hình hộp $ABCD.A'B'C'D'$ có $AB = ${variant === 1 ? 10 : 14}$. Gọi $M$ là trung điểm của $C'D'$. Tìm độ dài đoạn thẳng $A_1 M_1$, với $A_1, M_1$ là hình chiếu song song của $A, M$ lên mặt phẳng $(ABCD)$ theo phương chiếu $AA'$.`,
      [variant === 1 ? '5' : '7'],
      `Theo phương chiếu $AA'$, điểm $A \\in (ABCD)$ có hình chiếu $A_1 \\equiv A$; điểm $M$ (trung điểm $C'D'$) có hình chiếu $M_1$ là trung điểm của $CD$. Nếu xét hình chiếu của $D'$ và $M$: hãy tính độ dài hình chiếu của đoạn $D'M$ lên $(ABCD)$ theo phương $AA'$. Hình chiếu của $D'M$ là $DM_1 = \\frac{1}{2}CD = \\frac{1}{2}AB = ${variant === 1 ? 5 : 7}$.`,
      'Đoạn $D\'M$ song song và bằng đoạn hình chiếu $DM_1$.'
    ),
  ];

  // Refine SA 6 prompt so it clearly asks for the projection of D'M:
  part3[5] = makeSA(
    p, 6, topic,
    `Cho hình hộp $ABCD.A'B'C'D'$ có $AB = ${variant === 1 ? 10 : 14}$. Gọi $M$ là trung điểm của $C'D'$. Tính độ dài hình chiếu song song của đoạn thẳng $D'M$ lên mặt phẳng $(ABCD)$ theo phương chiếu $AA'$.`,
    [variant === 1 ? '5' : '7'],
    `Theo phương chiếu $AA'$, hình chiếu của $D'$ là $D$ và hình chiếu của trung điểm $M$ của $C'D'$ là trung điểm $M_1$ của $CD$. Do đó độ dài hình chiếu là $DM_1 = \\frac{1}{2}CD = \\frac{1}{2}AB = ${variant === 1 ? 5 : 7}$.`,
    'Phép chiếu song song biến trung điểm $M$ của $C\'D\'$ thành trung điểm $M_1$ của $CD$.'
  );

  const part4 = [
    makeSO(
      p, 1, topic,
      `Chứng minh rằng hình chiếu song song của một hình bình hành $ABCD$ lên mặt phẳng $(\\alpha)$ (khi mặt phẳng $(ABCD)$ không song song với phương chiếu $l$) là một hình bình hành $A'B'C'D'$. Hãy sắp xếp các bước giải.`,
      `Chứng minh được $A'B'C'D'$ là hình bình hành.`,
      [
        { role: 'Xét ảnh của cặp cạnh đối $AB$ và $CD$', content: `Vì $AB \\parallel CD$ và mặt phẳng $(ABCD)$ không song song với phương chiếu $l$ nên hai hình chiếu $A'B'$ và $C'D'$ không trùng nhau và $A'B' \\parallel C'D'\\ (1)$.` },
        { role: 'Xét ảnh của cặp cạnh đối $AD$ và $BC$', content: `Tương tự, vì $AD \\parallel BC$ nên hai hình chiếu $A'D'$ và $B'C'$ thỏa mãn $A'D' \\parallel B'C'\\ (2)$.` },
        { role: 'Kết luận', content: `Từ $(1)$ và $(2)$, tứ giác $A'B'C'D'$ trên mặt phẳng $(\\alpha)$ có các cặp cạnh đối song song nên $A'B'C'D'$ là một hình bình hành.` },
      ],
      'Áp dụng tính chất phép chiếu song song biến hai đường thẳng song song thành hai đường thẳng song song.',
      'Ví dụ chuẩn SGK Toán 11 Tập 1 trang 98.',
      0.5
    ),
    makeSO(
      p, 2, topic,
      `Hãy sắp xếp các bước vẽ hình biểu diễn của một lục giác đều $ABCDEF$ nội tiếp đường tròn tâm $O$ (Ví dụ 3 SGK trang 99).`,
      `Vẽ được hình biểu diễn đúng chuẩn của lục giác đều.`,
      [
        { role: 'Vẽ hình biểu diễn của tam giác đều $ACE$ và trọng tâm $O$', content: `Vẽ tam giác bất kì $A'C'E'$ biểu diễn cho tam giác đều $ACE$, rồi xác định trọng tâm $O'$ của $\\triangle A'C'E'$ (giao điểm các đường trung tuyến).` },
        { role: 'Xác định các đỉnh đối xứng $D\', F\', B\'$ qua tâm $O\'$', content: `Lấy các điểm $D', F', B'$ lần lượt đối xứng với $A', C', E'$ qua điểm $O'$ (sao cho $O'$ là trung điểm của $A'D', C'F', E'B'$).` },
        { role: 'Nối các đỉnh hoàn thiện lục giác biểu diễn', content: `Nối $A'B'C'D'E'F'$ ta được lục giác biểu diễn đúng chuẩn của lục giác đều $ABCDEF$.` },
      ],
      'Dựa vào tính chất trọng tâm và tính đối xứng tâm của lục giác đều.',
      'Ví dụ 3 SGK Toán 11 Tập 1 trang 99.',
      0.5
    ),
  ];

  return makeLessonExam(
    variant === 1 ? 'g11_b14_d1' : 'g11_b14_d2',
    `Đề ôn Bài 14 - Đề số ${variant}`,
    'Bài 14. Phép chiếu song song (SGK Toán 11 Tập 1 trang 95)',
    'Đề ôn tập khái niệm, các tính chất bảo toàn của phép chiếu song song và hình biểu diễn không gian.',
    part1, part2, part3, part4, 11
  );
}

function buildG11Chuong4ReviewExam(variant: 1 | 2): ExamSet {
  const base10 = buildG11Bai10Exam(variant);
  const base11 = buildG11Bai11Exam(variant);
  const base12 = buildG11Bai12Exam(variant);
  const base13 = buildG11Bai13Exam(variant);
  const base14 = buildG11Bai14Exam(variant);
  const p = variant === 1 ? 'g11-c4-d1' : 'g11-c4-d2';

  const part1 = [
    ...base10.part1.slice(0, 2),
    ...base11.part1.slice(0, 3),
    ...base12.part1.slice(0, 3),
    ...base13.part1.slice(0, 2),
    ...base14.part1.slice(0, 2),
  ].map((q, idx) => ({ ...q, id: `${p}-p1-q${idx + 1}`, number: idx + 1 }));

  const part2 = [
    base10.part2[0],
    base11.part2[1],
    base12.part2[1],
    base13.part2[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p2-q${idx + 1}`, number: idx + 1 }));

  const part3 = [
    base10.part3[0],
    base11.part3[0],
    base12.part3[0],
    base13.part3[2],
    base13.part3[3],
    base14.part3[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p3-q${idx + 1}`, number: idx + 1 }));

  const part4 = [
    base12.part4[0],
    base13.part4[0],
  ].map((q, idx) => ({ ...q, id: `${p}-p4-q${idx + 1}`, number: idx + 1 }));

  return makeLessonExam(
    variant === 1 ? 'g11_c4_d1' : 'g11_c4_d2',
    `Đề ôn tập Chương IV - Đề số ${variant}`,
    'Bài tập cuối chương IV. Quan hệ song song trong không gian (SGK trang 102)',
    'Đề tổng hợp toàn bộ kiến thức Chương IV Hình học không gian Toán 11 Tập 1.',
    part1, part2, part3, part4, 11
  );
}

export const G11_CHAPTER_3_LESSONS: LessonInfo[] = [
  {
    id: 'g11-bai-8',
    code: 'Bài 8',
    title: 'Mẫu số liệu ghép nhóm',
    fullName: 'Bài 8. Mẫu số liệu ghép nhóm',
    chapterId: 'g11-chuong-3',
    chapterTitle: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM',
    pageNumber: 58,
    coreTopics: ['Bảng tần số ghép nhóm & Độ dài nhóm', 'Quy trình ghép nhóm mẫu số liệu', 'Hiệu chỉnh nhóm số liệu rời rạc'],
    practiceExams: [buildG11Bai8Exam(1), buildG11Bai8Exam(2)],
  },
  {
    id: 'g11-bai-9',
    code: 'Bài 9',
    title: 'Các số đặc trưng đo xu thế trung tâm',
    fullName: 'Bài 9. Các số đặc trưng đo xu thế trung tâm',
    chapterId: 'g11-chuong-3',
    chapterTitle: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM',
    pageNumber: 62,
    coreTopics: ['Số trung bình cộng', 'Trung vị Me', 'Tứ phân vị Q1, Q2, Q3', 'Mốt Mo'],
    practiceExams: [buildG11Bai9Exam(1), buildG11Bai9Exam(2)],
  },
  {
    id: 'g11-ontap-chuong-3',
    code: 'Ôn tập Chương III',
    title: 'Bài tập cuối chương III',
    fullName: 'Bài tập cuối chương III. Các số đặc trưng đo xu thế trung tâm',
    chapterId: 'g11-chuong-3',
    chapterTitle: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM',
    pageNumber: 69,
    coreTopics: ['Tổng hợp Mẫu số liệu ghép nhóm & Các số đặc trưng đo xu thế trung tâm'],
    practiceExams: [buildG11Chuong3ReviewExam(1), buildG11Chuong3ReviewExam(2)],
  },
];

export const G11_CHAPTER_4_LESSONS: LessonInfo[] = [
  {
    id: 'g11-bai-10',
    code: 'Bài 10',
    title: 'Đường thẳng và mặt phẳng trong không gian',
    fullName: 'Bài 10. Đường thẳng và mặt phẳng trong không gian',
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    pageNumber: 70,
    coreTopics: ['Các tính chất thừa nhận', 'Ba cách xác định mặt phẳng', 'Giao tuyến & Giao điểm', 'Hình chóp và Hình tứ diện'],
    practiceExams: [buildG11Bai10Exam(1), buildG11Bai10Exam(2)],
  },
  {
    id: 'g11-bai-11',
    code: 'Bài 11',
    title: 'Hai đường thẳng song song',
    fullName: 'Bài 11. Hai đường thẳng song song',
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    pageNumber: 78,
    coreTopics: ['Vị trí tương đối của hai đường thẳng', 'Định lí giao tuyến 3 mặt phẳng', 'Tính chất bắc cầu song song'],
    practiceExams: [buildG11Bai11Exam(1), buildG11Bai11Exam(2)],
  },
  {
    id: 'g11-bai-12',
    code: 'Bài 12',
    title: 'Đường thẳng và mặt phẳng song song',
    fullName: 'Bài 12. Đường thẳng và mặt phẳng song song',
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    pageNumber: 84,
    coreTopics: ['Vị trí tương đối đường thẳng & mặt phẳng', 'Điều kiện & Tính chất đường thẳng song song mặt phẳng'],
    practiceExams: [buildG11Bai12Exam(1), buildG11Bai12Exam(2)],
  },
  {
    id: 'g11-bai-13',
    code: 'Bài 13',
    title: 'Hai mặt phẳng song song',
    fullName: 'Bài 13. Hai mặt phẳng song song',
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    pageNumber: 88,
    coreTopics: ['Điều kiện & Tính chất hai mặt phẳng song song', 'Định lí Thalès trong không gian', 'Hình lăng trụ và Hình hộp'],
    practiceExams: [buildG11Bai13Exam(1), buildG11Bai13Exam(2)],
  },
  {
    id: 'g11-bai-14',
    code: 'Bài 14',
    title: 'Phép chiếu song song',
    fullName: 'Bài 14. Phép chiếu song song',
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    pageNumber: 95,
    coreTopics: ['Định nghĩa phép chiếu song song', '4 tính chất bảo toàn', 'Hình biểu diễn của một hình không gian'],
    practiceExams: [buildG11Bai14Exam(1), buildG11Bai14Exam(2)],
  },
  {
    id: 'g11-ontap-chuong-4',
    code: 'Ôn tập Chương IV',
    title: 'Bài tập cuối chương IV',
    fullName: 'Bài tập cuối chương IV. Quan hệ song song trong không gian',
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    pageNumber: 102,
    coreTopics: ['Tổng hợp Quan hệ song song trong không gian, Thiết diện, Hình chóp, Lăng trụ & Hình hộp'],
    practiceExams: [buildG11Chuong4ReviewExam(1), buildG11Chuong4ReviewExam(2)],
  },
];
