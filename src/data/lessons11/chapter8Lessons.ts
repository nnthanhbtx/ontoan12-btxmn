import { LessonInfo } from '../lessons/types';
import { mc, tf, sa, makeLessonExam, normalizeG11Lessons } from '../lessons/helpers';

export const G11_CHAPTER_8_LESSONS: LessonInfo[] = normalizeG11Lessons([
  // =========================================================================
  // BÀI 28. BIẾN CỐ HỢP, BIẾN CỐ GIAO, BIẾN CỐ ĐỘC LẬP
  // =========================================================================
  {
    id: 'g11-bai-28',
    chapterId: 'g11-c8',
    title: 'Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập',
    description: 'Khái niệm biến cố hợp A ∪ B, biến cố giao AB (A ∩ B), hai biến cố xung khắc và hai biến cố độc lập.',
    pageRange: 'Trang 66 – 71 (Tập 2)',
    keyTopics: [
      'Biến cố hợp $A \\cup B$: xảy ra khi và chỉ khi có ít nhất một trong hai biến cố $A$ và $B$ xảy ra',
      'Biến cố giao $AB$ ($A \\cap B$): xảy ra khi và chỉ khi cả hai biến cố $A$ và $B$ đồng thời xảy ra',
      'Hai biến cố độc lập: việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng tới xác suất xảy ra của biến cố kia'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-28-de-1',
        'Đề ôn số 1 — Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 28 (trang 66–71 Tập 2).',
        [
          mc('g11-b28-d1-mc1', 'Cho hai biến cố $A$ và $B$. Biến cố "$A$ hoặc $B$ xảy ra" được gọi là:', ['Biến cố giao của $A$ và $B$', 'Biến cố hợp của $A$ và $B$', 'Biến cố đối của $A$', 'Biến cố xung khắc'], 1, 'Theo SGK trang 67: Biến cố "$A$ hoặc $B$ xảy ra" được gọi là biến cố hợp của $A$ và $B$, kí hiệu là $A \\cup B$.'),
          mc('g11-b28-d1-mc2', 'Cho hai biến cố $A$ và $B$. Biến cố "Cả $A$ và $B$ đều xảy ra" được gọi là:', ['Biến cố hợp của $A$ và $B$', 'Biến cố giao của $A$ và $B$', 'Biến cố đối của $B$', 'Hai biến cố độc lập'], 1, 'Theo SGK trang 68: Biến cố "Cả $A$ và $B$ đều xảy ra" được gọi là biến cố giao của $A$ và $B$, kí hiệu là $AB$ hoặc $A \\cap B$.'),
          mc('g11-b28-d1-mc3', 'Gieo một con xúc xắc cân đối và đồng chất một lần. Gọi $A$ là biến cố "Số chấm xuất hiện là số chẵn", $B$ là biến cố "Số chấm xuất hiện chia hết cho 3". Tập hợp mô tả biến cố hợp $A \\cup B$ là:', ['$\\{6\\}$', '$\\{2; 3; 4; 6\\}$', '$\\{2; 4; 6\\}$', '$\\{1; 2; 3; 4; 6\\}$'], 1, 'Ta có $A = \\{2; 4; 6\\}$ và $B = \\{3; 6\\}$, suy ra $A \\cup B = \\{2; 3; 4; 6\\}$.'),
          mc('g11-b28-d1-mc4', 'Trong phép thử gieo một con xúc xắc ở câu trên với $A = \\{2; 4; 6\\}$ và $B = \\{3; 6\\}$, tập hợp mô tả biến cố giao $AB$ là:', ['$\\{6\\}$', '$\\{2; 3; 4; 6\\}$', '$\\varnothing$', '$\\{3; 6\\}$'], 0, 'Ta có $AB = A \\cap B = \\{6\\}$.'),
          mc('g11-b28-d1-mc5', 'Hai biến cố $A$ và $B$ được gọi là độc lập với nhau nếu:', ['$A$ và $B$ không thể đồng thời xảy ra', 'Việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng tới xác suất xảy ra của biến cố kia', '$A \\cup B = \\Omega$', '$A \\cap B = \\varnothing$'], 1, 'Theo định nghĩa SGK trang 69: Hai biến cố $A$ và $B$ được gọi là độc lập nếu việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng tới xác suất xảy ra của biến cố kia.'),
          mc('g11-b28-d1-mc6', 'Nếu hai biến cố $A$ và $B$ độc lập với nhau thì cặp biến cố nào sau đây cũng độc lập với nhau?', ['$A$ và $\\overline{B}$', '$\\overline{A}$ và $B$', '$\\overline{A}$ và $\\overline{B}$', 'Cả ba cặp trên đều độc lập'], 3, 'Theo Nhận xét SGK trang 70: Nếu $A$ và $B$ độc lập thì các cặp $(A, \\overline{B})$, $(\\overline{A}, B)$ và $(\\overline{A}, \\overline{B})$ cũng độc lập.'),
          mc('g11-b28-d1-mc7', 'Hai xạ thủ cùng bắn vào bia một cách độc lập (mỗi người bắn 1 viên đạn). Gọi $A$ là biến cố "Xạ thủ thứ nhất bắn trúng", $B$ là biến cố "Xạ thủ thứ hai bắn trúng". Biến cố "Có ít nhất một xạ thủ bắn trúng" là:', ['$A \\cup B$', '$AB$', '$\\overline{A}B$', '$A\\overline{B}$'], 0, '"Có ít nhất một xạ thủ bắn trúng" nghĩa là xạ thủ thứ nhất trúng hoặc xạ thủ thứ hai trúng, chính là biến cố hợp $A \\cup B$.'),
          mc('g11-b28-d1-mc8', 'Với $A, B$ là biến cố xạ thủ thứ nhất và thứ hai bắn trúng bia, biến cố "Cả hai xạ thủ đều bắn trượt" được biểu diễn là:', ['$\\overline{A} \\cup \\overline{B}$', '$\\overline{A}\\,\\overline{B}$', '$\\overline{AB}$', '$AB$'], 1, '"Cả hai xạ thủ đều bắn trượt" tức là $\\overline{A}$ và $\\overline{B}$ đồng thời xảy ra, nên là biến cố giao $\\overline{A}\\,\\overline{B}$.'),
          mc('g11-b28-d1-mc9', 'Với $A, B$ là biến cố xạ thủ thứ nhất và thứ hai bắn trúng bia, biến cố "Chỉ có đúng một xạ thủ bắn trúng" được biểu diễn là:', ['$A \\cup B$', '$AB$', '$A\\overline{B} \\cup \\overline{A}B$', '$\\overline{A}\\,\\overline{B}$'], 2, '"Đúng một người bắn trúng" gồm hai trường hợp: người 1 trúng và người 2 trượt ($A\\overline{B}$) hoặc người 1 trượt và người 2 trúng ($\\overline{A}B$), tức là $A\\overline{B} \\cup \\overline{A}B$.'),
          mc('g11-b28-d1-mc10', 'Một hộp có 5 viên bi xanh và 4 viên bi đỏ. Lấy ngẫu nhiên đồng thời 2 viên bi. Gọi $A$ là biến cố "Hai viên bi lấy ra cùng màu xanh", $B$ là biến cố "Hai viên bi lấy ra cùng màu đỏ". Khi đó biến cố hợp $A \\cup B$ là:', ['"Hai viên bi lấy ra khác màu"', '"Hai viên bi lấy ra cùng màu"', '"Có ít nhất một viên bi xanh"', '"Có ít nhất một viên bi đỏ"'], 1, 'Cùng màu xanh hoặc cùng màu đỏ chính là biến cố "Hai viên bi lấy ra cùng màu".'),
          mc('g11-b28-d1-mc11', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $20$. Gọi $A$ là biến cố "Số được chọn chia hết cho 3", $B$ là biến cố "Số được chọn chia hết cho 4". Số phần tử của biến cố giao $AB$ là:', ['$1$', '$2$', '$6$', '$11$'], 0, 'Biến cố $AB$ là "Số được chọn chia hết cho cả 3 và 4 (tức chia hết cho 12)". Từ 1 đến 20 chỉ có duy nhất số $12$, nên $n(AB) = 1$.'),
          mc('g11-b28-d1-mc12', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $20$. Gọi $A$ là biến cố "Số được chọn chia hết cho 3", $B$ là biến cố "Số được chọn chia hết cho 4". Số phần tử của biến cố hợp $A \\cup B$ là:', ['$10$', '$11$', '$12$', '$9$'], 0, 'Ta có $n(A) = 6$ ($3,6,9,12,15,18$), $n(B) = 5$ ($4,8,12,16,20$) và $n(AB) = 1$ ($12$). Vậy $n(A \\cup B) = 6 + 5 - 1 = 10$.'),
          tf('g11-b28-d1-tf1', 'Một hộp chứa 10 tấm thẻ được đánh số từ 1 đến 10. Lấy ngẫu nhiên 1 tấm thẻ từ hộp. Gọi $A$ là biến cố "Số trên thẻ là số nguyên tố", $B$ là biến cố "Số trên thẻ là số lẻ".', [
            '$A = \\{2; 3; 5; 7\\}$ và $B = \\{1; 3; 5; 7; 9\\}$.',
            'Biến cố giao $AB = \\{3; 5; 7\\}$.',
            'Biến cố hợp $A \\cup B = \\{1; 2; 3; 5; 7; 9\\}$.',
            'Xác suất của biến cố giao $AB$ bằng $0{,}3$.'
          ], [true, true, true, true], 'Không gian mẫu có $n(\\Omega) = 10$. Các tập hợp $A, B, AB, A \\cup B$ đều chính xác và $P(AB) = \\dfrac{3}{10} = 0{,}3$.'),
          tf('g11-b28-d1-tf2', 'Hai bạn An và Bình mỗi người gieo một đồng xu cân đối và đồng chất một cách độc lập. Gọi $A$ là biến cố "Đồng xu của An xuất hiện mặt sấp", $B$ là biến cố "Đồng xu của Bình xuất hiện mặt sấp".', [
            'Hai biến cố $A$ và $B$ là hai biến cố độc lập.',
            'Biến cố $A \\cup B$ là "Có ít nhất một đồng xu xuất hiện mặt sấp".',
            'Biến cố $AB$ là "Cả hai đồng xu đều xuất hiện mặt sấp".',
            'Hai biến cố $A$ và $B$ không thể đồng thời xảy ra.'
          ], [true, true, true, false], 'a, b, c) Đúng. d) Sai vì cả hai đồng xu hoàn toàn có thể cùng xuất hiện mặt sấp.'),
          tf('g11-b28-d1-tf3', 'Một hộp có 3 quả bóng màu xanh và 2 quả bóng màu đỏ. Xét hai cách lấy bóng từ hộp:', [
            'Nếu lấy lần thứ nhất 1 quả bóng, có hoàn lại vào hộp rồi mới lấy lần thứ hai 1 quả bóng thì biến cố "Lần 1 lấy được bóng xanh" và "Lần 2 lấy được bóng đỏ" là độc lập.',
            'Nếu lấy lần thứ nhất 1 quả bóng, KHÔNG hoàn lại vào hộp rồi lấy tiếp lần thứ hai 1 quả bóng thì biến cố "Lần 1 lấy được bóng xanh" và "Lần 2 lấy được bóng đỏ" là độc lập.',
            'Khi lấy không hoàn lại, xác suất lần 2 lấy được bóng đỏ phụ thuộc vào kết quả của lần lấy thứ nhất.',
            'Khi lấy có hoàn lại, xác suất lấy được bóng xanh ở mỗi lần đều bằng $\\dfrac{3}{5}$.'
          ], [true, false, true, true], 'Theo Ví dụ SGK trang 69–70: Lấy có hoàn lại thì hai lần lấy độc lập; lấy không hoàn lại thì kết quả lần 1 làm thay đổi tỉ lệ bóng trong hộp ở lần 2 nên hai biến cố không độc lập.'),
          tf('g11-b28-d1-tf4', 'Cho hai biến cố $A$ và $B$ liên quan đến cùng một phép thử.', [
            'Biến cố $A \\cup B$ xảy ra khi có ít nhất một trong hai biến cố $A, B$ xảy ra.',
            'Biến cố đối của biến cố $A \\cup B$ là biến cố $\\overline{A}\\,\\overline{B}$ (cả $A$ và $B$ đều không xảy ra).',
            'Biến cố đối của biến cố $AB$ là biến cố $\\overline{A} \\cup \\overline{B}$ (ít nhất một trong hai biến cố $A, B$ không xảy ra).',
            'Nếu $A \\cap B = \\varnothing$ thì $A$ và $B$ luôn là hai biến cố độc lập.'
          ], [true, true, true, false], 'a, b, c) Đúng theo luật De Morgan cho biến cố. d) Sai: Nếu $A, B$ có xác suất dương và $A \\cap B = \\varnothing$ (xung khắc) thì khi $A$ xảy ra chắc chắn $B$ không xảy ra, nên chúng phụ thuộc nhau chứ không độc lập.'),
          sa('g11-b28-d1-sa1', 'Gieo một con xúc xắc cân đối và đồng chất. Gọi $A$ là biến cố "Số chấm xuất hiện nhỏ hơn 4", $B$ là biến cố "Số chấm xuất hiện là số chẵn". Biến cố hợp $A \\cup B$ có bao nhiêu kết quả thuận lợi?', 5, '$A = \\{1; 2; 3\\}, B = \\{2; 4; 6\\} \\Rightarrow A \\cup B = \\{1; 2; 3; 4; 6\\}$ có $5$ kết quả thuận lợi.'),
          sa('g11-b28-d1-sa2', 'Gieo một con xúc xắc cân đối và đồng chất. Gọi $A$ là biến cố "Số chấm xuất hiện lớn hơn 2", $B$ là biến cố "Số chấm xuất hiện là số nguyên tố". Biến cố giao $AB$ có bao nhiêu kết quả thuận lợi?', 2, '$A = \\{3; 4; 5; 6\\}, B = \\{2; 3; 5\\} \\Rightarrow AB = \\{3; 5\\}$ có $2$ kết quả thuận lợi.'),
          sa('g11-b28-d1-sa3', 'Chọn ngẫu nhiên một số tự nhiên có một chữ số (từ $0$ đến $9$). Gọi $A$ là biến cố "Số được chọn là số chẵn", $B$ là biến cố "Số được chọn lớn hơn hoặc bằng 5". Tính số kết quả thuận lợi cho biến cố giao $AB$.', 2, '$A = \\{0; 2; 4; 6; 8\\}, B = \\{5; 6; 7; 8; 9\\} \\Rightarrow AB = \\{6; 8\\}$ có $2$ phần tử.'),
          sa('g11-b28-d1-sa4', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $30$. Gọi $A$ là biến cố "Số được chọn chia hết cho 2", $B$ là biến cố "Số được chọn chia hết cho 5". Tính xác suất của biến cố giao $AB$ (viết dưới dạng số thập phân).', 0.1, 'Biến cố $AB$ là "Số được chọn chia hết cho 10", gồm $\\{10; 20; 30\\}$ (3 số). Vậy $P(AB) = \\dfrac{3}{30} = 0{,}1$.'),
          sa('g11-b28-d1-sa5', 'Một lớp học có 40 học sinh, trong đó có 25 học sinh thích môn Toán, 20 học sinh thích môn Lý và 10 học sinh thích cả hai môn Toán và Lý. Chọn ngẫu nhiên 1 học sinh trong lớp. Có bao nhiêu kết quả thuận lợi cho biến cố "Học sinh được chọn thích ít nhất một trong hai môn Toán hoặc Lý"?', 35, 'Số học sinh thích ít nhất một trong hai môn là $n(A \\cup B) = 25 + 20 - 10 = 35$.'),
          sa('g11-b28-d1-sa6', 'Gieo đồng thời hai đồng xu cân đối và đồng chất. Gọi $A$ là biến cố "Đồng xu thứ nhất xuất hiện mặt ngửa", $B$ là biến cố "Đồng xu thứ hai xuất hiện mặt ngửa". Tính xác suất của biến cố hợp $A \\cup B$ (viết dưới dạng số thập phân).', 0.75, 'Không gian mẫu $\\Omega = \\{NN, NS, SN, SS\\}$ có 4 phần tử. $A \\cup B = \\{NN, NS, SN\\}$ có 3 phần tử $\\Rightarrow P(A \\cup B) = \\dfrac{3}{4} = 0{,}75$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-28-de-2',
        'Đề ôn số 2 — Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập',
        'Đề ôn tập số 2 nâng cao kỹ năng phân tích biến cố hợp, biến cố giao và nhận biết tính độc lập của hai biến cố.',
        [
          mc('g11-b28-d2-mc1', 'Cho ba biến cố $A, B, C$. Biến cố "Cả ba biến cố $A, B, C$ đều xảy ra" được kí hiệu là:', ['$A \\cup B \\cup C$', '$ABC$', '$A \\cup BC$', '$\\overline{A}\\,\\overline{B}\\,\\overline{C}$'], 1, 'Biến cố cả ba biến cố đồng thời xảy ra là biến cố giao $ABC$ (hay $A \\cap B \\cap C$).'),
          mc('g11-b28-d2-mc2', 'Cho ba biến cố $A, B, C$. Biến cố "Có ít nhất một trong ba biến cố $A, B, C$ xảy ra" được kí hiệu là:', ['$ABC$', '$A \\cup B \\cup C$', '$A\\overline{B}\\,\\overline{C}$', '$\\overline{A}\\,\\overline{B}\\,\\overline{C}$'], 1, 'Biến cố có ít nhất một trong ba biến cố xảy ra là biến cố hợp $A \\cup B \\cup C$.'),
          mc('g11-b28-d2-mc3', 'Một hộp chứa 4 viên bi trắng và 5 viên bi đen. Lấy ngẫu nhiên đồng thời 3 viên bi. Gọi $A$ là biến cố "Trong 3 viên bi lấy ra có ít nhất 1 viên bi trắng", $B$ là biến cố "Trong 3 viên bi lấy ra có ít nhất 1 viên bi đen". Biến cố giao $AB$ là:', ['"Cả 3 viên bi lấy ra đều màu trắng"', '"Cả 3 viên bi lấy ra đều màu đen"', '"Trong 3 viên bi lấy ra có cả bi trắng và bi đen"', '"Trong 3 viên bi lấy ra có đúng 1 viên bi trắng"'], 2, 'Có ít nhất 1 bi trắng VÀ có ít nhất 1 bi đen nghĩa là trong 3 viên bi lấy ra có cả hai màu trắng và đen.'),
          mc('g11-b28-d2-mc4', 'Gieo một con xúc xắc cân đối và đồng chất hai lần liên tiếp. Gọi $A$ là biến cố "Lần đầu xuất hiện mặt 6 chấm", $B$ là biến cố "Lần hai xuất hiện mặt 6 chấm". Khẳng định nào sau đây ĐÚNG?', ['$A$ và $B$ là hai biến cố độc lập', '$A$ và $B$ không thể đồng thời xảy ra', '$A \\cup B = \\Omega$', 'Khi $A$ xảy ra thì $B$ không thể xảy ra'], 0, 'Kết quả của hai lần gieo xúc xắc độc lập với nhau nên $A$ và $B$ là hai biến cố độc lập.'),
          mc('g11-b28-d2-mc5', 'Rút ngẫu nhiên một lá bài từ bộ bài tú lơ khơ 52 lá. Gọi $A$ là biến cố "Rút được lá bài chất Cơ", $B$ là biến cố "Rút được lá Át (A)". Biến cố giao $AB$ là:', ['"Rút được lá bài chất Cơ hoặc lá Át"', '"Rút được lá Át Cơ"', '"Rút được một trong 4 lá Át"', '"Rút được lá bài màu đỏ"'], 1, 'Vừa là chất Cơ vừa là lá Át chính là lá Át Cơ.'),
          mc('g11-b28-d2-mc6', 'Trong bài toán rút 1 lá bài từ bộ bài 52 lá với $A$: "Rút được lá chất Cơ" (13 lá) và $B$: "Rút được lá Át" (4 lá), số kết quả thuận lợi của biến cố hợp $A \\cup B$ là:', ['$17$', '$16$', '$15$', '$1$'], 1, 'Vì có 13 lá Cơ và 4 lá Át, trong đó chung 1 lá Át Cơ nên $n(A \\cup B) = 13 + 4 - 1 = 16$.'),
          mc('g11-b28-d2-mc7', 'Hai bệnh nhân cùng điều trị một loại bệnh tại hai bệnh viện khác nhau. Gọi $A$ là biến cố "Bệnh nhân thứ nhất khỏi bệnh", $B$ là biến cố "Bệnh nhân thứ hai khỏi bệnh". Biến cố $A\\overline{B}$ có ý nghĩa là:', ['Cả hai bệnh nhân đều khỏi bệnh', 'Bệnh nhân thứ nhất khỏi bệnh và bệnh nhân thứ hai không khỏi bệnh', 'Ít nhất một bệnh nhân khỏi bệnh', 'Cả hai bệnh nhân đều không khỏi bệnh'], 1, '$A\\overline{B}$ là biến cố giao của $A$ (người 1 khỏi bệnh) và $\\overline{B}$ (người 2 không khỏi bệnh).'),
          mc('g11-b28-d2-mc8', 'Một hệ thống gồm 2 linh kiện hoạt động độc lập. Gọi $A_1, A_2$ lần lượt là biến cố linh kiện 1 và linh kiện 2 hoạt động tốt. Hệ thống hoạt động tốt nếu có ít nhất một linh kiện hoạt động tốt. Biến cố "Hệ thống hoạt động tốt" là:', ['$A_1 A_2$', '$A_1 \\cup A_2$', '$\\overline{A_1}\\,\\overline{A_2}$', '$A_1 \\overline{A_2}$'], 1, '"Có ít nhất một linh kiện hoạt động tốt" là biến cố hợp $A_1 \\cup A_2$.'),
          mc('g11-b28-d2-mc9', 'Chọn ngẫu nhiên một số tự nhiên có hai chữ số (từ $10$ đến $99$). Gọi $A$ là biến cố "Số được chọn chia hết cho 9", $B$ là biến cố "Số được chọn chia hết cho 15". Số phần tử của biến cố giao $AB$ là:', ['$1$', '$2$', '$3$', '$4$'], 1, 'Biến cố $AB$ là "Số có hai chữ số chia hết cho $\\text{BCNN}(9, 15) = 45$", gồm $\\{45; 90\\}$, nên có $2$ phần tử.'),
          mc('g11-b28-d2-mc10', 'Một tổ có 6 học sinh nam và 4 học sinh nữ. Chọn ngẫu nhiên 3 học sinh. Gọi $A$ là biến cố "3 học sinh được chọn có cả nam và nữ", $B$ là biến cố "3 học sinh được chọn toàn là nam". Khi đó $A \\cap B$ bằng:', ['$\\Omega$', '$\\varnothing$', '$A$', '$B$'], 1, 'Hai biến cố "có cả nam và nữ" và "toàn là nam" không thể đồng thời xảy ra nên $A \\cap B = \\varnothing$.'),
          mc('g11-b28-d2-mc11', 'Gieo một con xúc xắc cân đối và đồng chất một lần. Gọi $A = \\{1; 2; 3; 4\\}$ và $B = \\{2; 4; 6\\}$. Hai biến cố $A$ và $B$ có độc lập với nhau không?', ['Có, vì $P(A) = \\dfrac{2}{3}, P(B) = \\dfrac{1}{2}$ và $P(AB) = \\dfrac{1}{3} = P(A)P(B)$', 'Không, vì chúng cùng liên quan đến một lần gieo', 'Không, vì $A \\cap B \\ne \\varnothing$', 'Có, vì $A$ và $B$ xung khắc'], 0, 'Khi $B$ xảy ra ($\\{2; 4; 6\\}$), có 2 kết quả thuộc $A$ ($\\{2; 4\\}$) trên 3 kết quả nên xác suất của $A$ vẫn là $\\dfrac{2}{3} = P(A)$. Vậy $A$ và $B$ độc lập!'),
          mc('g11-b28-d2-mc12', 'Cho hai biến cố $A$ và $B$. Biểu thức nào sau đây biểu diễn biến cố "Có đúng một trong hai biến cố $A$ hoặc $B$ xảy ra"?', ['$A \\cup B$', '$AB$', '$A\\overline{B} \\cup \\overline{A}B$', '$\\overline{A} \\cup \\overline{B}$'], 2, 'Đúng một trong hai biến cố xảy ra nghĩa là ($A$ xảy ra và $B$ không xảy ra) hoặc ($A$ không xảy ra và $B$ xảy ra), tức là $A\\overline{B} \\cup \\overline{A}B$.'),
          tf('g11-b28-d2-tf1', 'Ba xạ thủ $X, Y, Z$ cùng bắn vào một tấm bia một cách độc lập, mỗi người bắn 1 viên đạn. Gọi $A, B, C$ lần lượt là biến cố xạ thủ $X, Y, Z$ bắn trúng bia.', [
            'Các biến cố $A, B, C$ đôi một độc lập với nhau.',
            'Biến cố "Cả ba xạ thủ đều bắn trúng bia" là $ABC$.',
            'Biến cố "Có ít nhất một xạ thủ bắn trúng bia" là $A \\cup B \\cup C$.',
            'Biến cố "Chỉ có xạ thủ $X$ bắn trúng bia" là $A\\overline{B}\\,\\overline{C}$.'
          ], [true, true, true, true], 'Cả 4 mệnh đề đều biểu diễn đúng các biến cố theo ngôn ngữ tập hợp.'),
          tf('g11-b28-d2-tf2', 'Một hộp có 12 quả cầu được đánh số từ 1 đến 12. Lấy ngẫu nhiên 1 quả cầu. Gọi $A$ là biến cố "Số trên quả cầu chia hết cho 2", $B$ là biến cố "Số trên quả cầu chia hết cho 3".', [
            'Số phần tử của biến cố $A$ là $6$ và số phần tử của biến cố $B$ là $4$.',
            'Biến cố giao $AB$ là "Số trên quả cầu chia hết cho 6" và có $2$ phần tử.',
            'Biến cố hợp $A \\cup B$ có $8$ phần tử.',
            'Hai biến cố $A$ và $B$ độc lập với nhau.'
          ], [true, true, true, true], 'a) $n(A)=6, n(B)=4$. b) $AB = \\{6; 12\\} \\Rightarrow n(AB)=2$. c) $n(A \\cup B) = 6 + 4 - 2 = 8$. d) Khi $B = \\{3; 6; 9; 12\\}$ xảy ra, xác suất $A$ xảy ra là $\\dfrac{2}{4} = \\dfrac{1}{2} = P(A)$, nên $A$ và $B$ độc lập.'),
          tf('g11-b28-d2-tf3', 'Một mạch điện có hai công tắc $K_1$ và $K_2$ hoạt động độc lập. Gọi $A$ là biến cố "Công tắc $K_1$ đóng", $B$ là biến cố "Công tắc $K_2$ đóng".', [
            'Nếu $K_1$ và $K_2$ mắc nối tiếp thì biến cố "Mạch có dòng điện chạy qua" là $AB$.',
            'Nếu $K_1$ và $K_2$ mắc song song thì biến cố "Mạch có dòng điện chạy qua" là $A \\cup B$.',
            'Biến cố "Cả hai công tắc đều mở (ngắt)" là $\\overline{A}\\,\\overline{B}$.',
            'Hai biến cố $\\overline{A}$ và $\\overline{B}$ không độc lập với nhau.'
          ], [true, true, true, false], 'a, b, c) Đúng theo nguyên lí mạch nối tiếp và song song. d) Sai vì $A, B$ độc lập nên $\\overline{A}, \\overline{B}$ cũng độc lập.'),
          tf('g11-b28-d2-tf4', 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Gọi $A$ là biến cố "Con xúc xắc thứ nhất xuất hiện mặt 1 chấm", $B$ là biến cố "Tổng số chấm của hai con xúc xắc bằng 7".', [
            'Số phần tử của không gian mẫu là $n(\\Omega) = 36$.',
            'Số kết quả thuận lợi của biến cố $A$ là $6$ và của biến cố $B$ là $6$.',
            'Biến cố giao $AB$ chỉ có duy nhất $1$ kết quả thuận lợi là $(1; 6)$.',
            'Hai biến cố $A$ và $B$ độc lập với nhau.'
          ], [true, true, true, true], 'Dù $B$ là tổng số chấm hai xúc xắc, với bất kì kết quả nào của xúc xắc 1 thì luôn có đúng 1 mặt của xúc xắc 2 để tổng bằng 7, nên xác suất tổng bằng 7 luôn là $\\dfrac{1}{6}$, do đó $A$ và $B$ độc lập.'),
          sa('g11-b28-d2-sa1', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $50$. Gọi $A$ là biến cố "Số được chọn chia hết cho 4", $B$ là biến cố "Số được chọn chia hết cho 6". Biến cố giao $AB$ có bao nhiêu kết quả thuận lợi?', 4, 'Biến cố $AB$ là "Số được chọn chia hết cho $\\text{BCNN}(4, 6) = 12$", gồm $\\{12; 24; 36; 48\\}$, có $4$ phần tử.'),
          sa('g11-b28-d2-sa2', 'Trong câu trên (chọn số từ $1$ đến $50$, $A$: chia hết cho 4, $B$: chia hết cho 6), biến cố hợp $A \\cup B$ có bao nhiêu kết quả thuận lợi?', 16, 'Ta có $n(A) = 12, n(B) = 8, n(AB) = 4 \\Rightarrow n(A \\cup B) = 12 + 8 - 4 = 16$.'),
          sa('g11-b28-d2-sa3', 'Một hộp có 4 viên bi đỏ và 3 viên bi xanh. Lấy ngẫu nhiên đồng thời 2 viên bi. Gọi $A$ là biến cố "Lấy được 2 viên bi đỏ", $B$ là biến cố "Lấy được 2 viên bi xanh". Tính số kết quả thuận lợi của biến cố hợp $A \\cup B$.', 9, '$n(A) = C_4^2 = 6, n(B) = C_3^2 = 3$ và $A \\cap B = \\varnothing \\Rightarrow n(A \\cup B) = 6 + 3 = 9$.'),
          sa('g11-b28-d2-sa4', 'Gieo một con xúc xắc cân đối và đồng chất hai lần. Gọi $A$ là biến cố "Lần thứ nhất xuất hiện mặt chẵn chấm", $B$ là biến cố "Lần thứ hai xuất hiện mặt chia hết cho 3". Có bao nhiêu kết quả thuận lợi cho biến cố giao $AB$?', 6, 'Lần 1 có 3 cách ($\\{2; 4; 6\\}$), lần 2 có 2 cách ($\\{3; 6\\}$), nên $n(AB) = 3 \\cdot 2 = 6$.'),
          sa('g11-b28-d2-sa5', 'Trong phép thử gieo một con xúc xắc hai lần ở câu trên, tính xác suất của biến cố giao $AB$ (làm tròn đến hàng phần trăm).', 0.17, '$P(AB) = \\dfrac{6}{36} = \\dfrac{1}{6} \\approx 0{,}17$.'),
          sa('g11-b28-d2-sa6', 'Một nhóm có 30 sinh viên, trong đó 18 người biết tiếng Anh, 12 người biết tiếng Pháp và 5 người không biết cả hai thứ tiếng này. Chọn ngẫu nhiên 1 sinh viên. Có bao nhiêu kết quả thuận lợi cho biến cố "Sinh viên được chọn biết cả tiếng Anh và tiếng Pháp"?', 5, 'Số sinh viên biết ít nhất một trong hai thứ tiếng là $n(A \\cup B) = 30 - 5 = 25$. Vậy số sinh viên biết cả hai thứ tiếng là $n(AB) = 18 + 12 - 25 = 5$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 29. CÔNG THỨC CỘNG XÁC SUẤT
  // =========================================================================
  {
    id: 'g11-bai-29',
    chapterId: 'g11-c8',
    title: 'Bài 29. Công thức cộng xác suất',
    description: 'Hai biến cố xung khắc, công thức cộng xác suất cho hai biến cố xung khắc và công thức cộng xác suất tổng quát.',
    pageRange: 'Trang 72 – 75 (Tập 2)',
    keyTopics: [
      'Hai biến cố xung khắc: $A \\cap B = \\varnothing$ ($A$ và $B$ không bao giờ đồng thời xảy ra)',
      'Công thức cộng cho hai biến cố xung khắc: $P(A \\cup B) = P(A) + P(B)$',
      'Công thức cộng xác suất tổng quát: $P(A \\cup B) = P(A) + P(B) - P(AB)$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-29-de-1',
        'Đề ôn số 1 — Bài 29. Công thức cộng xác suất',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 29 (trang 72–75 Tập 2).',
        [
          mc('g11-b29-d1-mc1', 'Hai biến cố $A$ và $B$ được gọi là xung khắc nếu:', ['$A$ và $B$ độc lập với nhau', '$A \\cap B = \\varnothing$', '$A \\cup B = \\Omega$', '$P(A) = P(B)$'], 1, 'Theo định nghĩa SGK trang 72: Hai biến cố $A$ và $B$ được gọi là xung khắc nếu $A$ và $B$ không đồng thời xảy ra, tức là $A \\cap B = \\varnothing$.'),
          mc('g11-b29-d1-mc2', 'Nếu hai biến cố $A$ và $B$ xung khắc thì công thức tính $P(A \\cup B)$ là:', ['$P(A \\cup B) = P(A) \\cdot P(B)$', '$P(A \\cup B) = P(A) + P(B)$', '$P(A \\cup B) = P(A) - P(B)$', '$P(A \\cup B) = 1 - P(A)P(B)$'], 1, 'Theo SGK trang 72: Nếu $A$ và $B$ là hai biến cố xung khắc thì $P(A \\cup B) = P(A) + P(B)$.'),
          mc('g11-b29-d1-mc3', 'Với hai biến cố $A$ và $B$ bất kì, công thức cộng xác suất tổng quát là:', ['$P(A \\cup B) = P(A) + P(B)$', '$P(A \\cup B) = P(A) + P(B) - P(AB)$', '$P(A \\cup B) = P(A) + P(B) + P(AB)$', '$P(A \\cup B) = P(A) \\cdot P(B) - P(AB)$'], 1, 'Theo Định lí SGK trang 73: Với hai biến cố $A$ và $B$ bất kì, ta có $P(A \\cup B) = P(A) + P(B) - P(AB)$.'),
          mc('g11-b29-d1-mc4', 'Cho hai biến cố xung khắc $A$ và $B$ có $P(A) = 0{,}3$ và $P(B) = 0{,}45$. Khi đó $P(A \\cup B)$ bằng:', ['$0{,}15$', '$0{,}75$', '$0{,}135$', '$0{,}615$'], 1, 'Vì $A$ và $B$ xung khắc nên $P(A \\cup B) = P(A) + P(B) = 0{,}3 + 0{,}45 = 0{,}75$.'),
          mc('g11-b29-d1-mc5', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}5$, $P(B) = 0{,}6$ và $P(AB) = 0{,}3$. Khi đó $P(A \\cup B)$ bằng:', ['$1{,}1$', '$0{,}8$', '$0{,}9$', '$0{,}2$'], 1, '$P(A \\cup B) = P(A) + P(B) - P(AB) = 0{,}5 + 0{,}6 - 0{,}3 = 0{,}8$.'),
          mc('g11-b29-d1-mc6', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}4$, $P(B) = 0{,}5$ và $P(A \\cup B) = 0{,}7$. Khi đó $P(AB)$ bằng:', ['$0{,}2$', '$0{,}9$', '$0{,}1$', '$0{,}3$'], 0, 'Ta có $P(AB) = P(A) + P(B) - P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}7 = 0{,}2$.'),
          mc('g11-b29-d1-mc7', 'Một hộp có 5 viên bi xanh, 4 viên bi đỏ và 3 viên bi vàng. Lấy ngẫu nhiên 1 viên bi. Xác suất để lấy được viên bi màu xanh hoặc màu đỏ là:', ['$\\dfrac{5}{12}$', '$\\dfrac{1}{3}$', '$\\dfrac{3}{4}$', '$\\dfrac{7}{12}$'], 2, 'Gọi $A$: "Lấy được bi xanh", $B$: "Lấy được bi đỏ". $A, B$ xung khắc nên $P(A \\cup B) = P(A) + P(B) = \\dfrac{5}{12} + \\dfrac{4}{12} = \\dfrac{9}{12} = \\dfrac{3}{4}$.'),
          mc('g11-b29-d1-mc8', 'Một hộp có 6 viên bi đỏ và 4 viên bi xanh. Lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để lấy được 2 viên bi cùng màu bằng:', ['$\\dfrac{7}{15}$', '$\\dfrac{8}{15}$', '$\\dfrac{1}{3}$', '$\\dfrac{2}{15}$'], 0, 'Gọi $A$: "2 bi cùng đỏ", $B$: "2 bi cùng xanh". $A$ và $B$ xung khắc nên $P(A \\cup B) = \\dfrac{C_6^2}{C_{10}^2} + \\dfrac{C_4^2}{C_{10}^2} = \\dfrac{15 + 6}{45} = \\dfrac{21}{45} = \\dfrac{7}{15}$.'),
          mc('g11-b29-d1-mc9', 'Trong một lớp học có 40 học sinh, trong đó có 22 học sinh giỏi Toán, 18 học sinh giỏi Anh và 10 học sinh giỏi cả hai môn Toán và Anh. Chọn ngẫu nhiên 1 học sinh. Xác suất để chọn được học sinh giỏi ít nhất một trong hai môn Toán hoặc Anh là:', ['$\\dfrac{3}{4}$', '$\\dfrac{1}{2}$', '$1$', '$\\dfrac{4}{5}$'], 0, '$P(A \\cup B) = P(A) + P(B) - P(AB) = \\dfrac{22}{40} + \\dfrac{18}{40} - \\dfrac{10}{40} = \\dfrac{30}{40} = \\dfrac{3}{4}$.'),
          mc('g11-b29-d1-mc10', 'Cho biến cố $A$ và biến cố đối $\\overline{A}$. Khẳng định nào sau đây là SAI?', ['$A$ và $\\overline{A}$ là hai biến cố xung khắc', '$P(A) + P(\\overline{A}) = 1$', '$A \\cup \\overline{A} = \\Omega$', '$A$ và $\\overline{A}$ luôn là hai biến cố độc lập khi $0 < P(A) < 1$'], 3, '$A$ và $\\overline{A}$ là hai biến cố xung khắc, có $P(A) + P(\\overline{A}) = 1$, không độc lập khi $0 < P(A) < 1$.'),
          mc('g11-b29-d1-mc11', 'Chọn ngẫu nhiên một số nguyên dương không vượt quá $100$. Xác suất để số được chọn chia hết cho $3$ hoặc chia hết cho $5$ bằng:', ['$0{,}47$', '$0{,}53$', '$0{,}46$', '$0{,}54$'], 0, 'Từ 1 đến 100 có $33$ số chia hết cho 3, $20$ số chia hết cho 5 và $6$ số chia hết cho 15. Vậy $P(A \\cup B) = \\dfrac{33 + 20 - 6}{100} = 0{,}47$.'),
          mc('g11-b29-d1-mc12', 'Một xạ thủ bắn 1 viên đạn vào bia gồm các vòng điểm 10, 9, 8, 7. Biết xác suất bắn trúng các vòng 10, 9, 8 lần lượt là $0{,}2$; $0{,}35$ và $0{,}25$. Xác suất để xạ thủ đó đạt được ít nhất 8 điểm là:', ['$0{,}8$', '$0{,}55$', '$0{,}6$', '$0{,}75$'], 0, 'Các biến cố bắn trúng vòng 10, 9, 8 đôi một xung khắc nên $P = 0{,}2 + 0{,}35 + 0{,}25 = 0{,}8$.'),
          tf('g11-b29-d1-tf1', 'Tại một phòng khám, tỉ lệ bệnh nhân mắc bệnh $X$ là $0{,}25$, tỉ lệ bệnh nhân mắc bệnh $Y$ là $0{,}35$ và tỉ lệ bệnh nhân mắc cả hai bệnh $X$ và $Y$ là $0{,}10$. Chọn ngẫu nhiên 1 bệnh nhân tại phòng khám.', [
            'Hai biến cố "Bệnh nhân mắc bệnh $X$" và "Bệnh nhân mắc bệnh $Y$" không xung khắc.',
            'Xác suất bệnh nhân mắc ít nhất một trong hai bệnh $X$ hoặc $Y$ là $0{,}50$.',
            'Xác suất bệnh nhân không mắc cả hai bệnh $X$ và $Y$ là $0{,}50$.',
            'Xác suất bệnh nhân chỉ mắc bệnh $X$ mà không mắc bệnh $Y$ là $0{,}15$.'
          ], [true, true, true, true], 'a) Đúng vì $P(AB) = 0{,}10 > 0$. b) $P(A \\cup B) = 0{,}25 + 0{,}35 - 0{,}10 = 0{,}50$. c) $1 - 0{,}50 = 0{,}50$. d) $P(A\\overline{B}) = P(A) - P(AB) = 0{,}25 - 0{,}10 = 0{,}15$.'),
          tf('g11-b29-d1-tf2', 'Một hộp chứa 5 quả cầu trắng, 6 quả cầu xanh và 4 quả cầu đỏ. Lấy ngẫu nhiên đồng thời 3 quả cầu từ hộp.', [
            'Số phần tử của không gian mẫu là $C_{15}^3 = 455$.',
            'Biến cố $A$: "3 quả cầu lấy ra cùng màu trắng", $B$: "3 quả cầu lấy ra cùng màu xanh", $C$: "3 quả cầu lấy ra cùng màu đỏ" đôi một xung khắc.',
            'Số kết quả thuận lợi của biến cố "3 quả cầu lấy ra cùng màu" là $C_5^3 + C_6^3 + C_4^3 = 34$.',
            'Xác suất để 3 quả cầu lấy ra có ít nhất hai màu khác nhau là $\\dfrac{421}{455}$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) Biến cố đối của "3 quả cùng màu" là "có ít nhất 2 màu khác nhau", có xác suất $1 - \\dfrac{34}{455} = \\dfrac{421}{455}$.'),
          tf('g11-b29-d1-tf3', 'Xét tính đúng sai của các mệnh đề về hai biến cố xung khắc và hai biến cố độc lập (với $P(A) > 0, P(B) > 0$):', [
            'Hai biến cố xung khắc thì không thể đồng thời xảy ra trong cùng một phép thử.',
            'Nếu $A$ và $B$ xung khắc thì $P(AB) = 0$.',
            'Hai biến cố có xác suất dương mà xung khắc với nhau thì không thể độc lập với nhau.',
            'Với mọi biến cố $A$ và $B$, ta luôn có $P(A \\cup B) \\le P(A) + P(B)$.'
          ], [true, true, true, true], 'Tất cả 4 khẳng định đều đúng theo lý thuyết xác suất SGK Bài 29.'),
          tf('g11-b29-d1-tf4', 'Rút ngẫu nhiên một lá bài từ bộ bài tú lơ khơ 52 lá. Gọi $A$ là biến cố "Rút được lá bài màu đỏ", $B$ là biến cố "Rút được lá bài hình người (J, Q, K)".', [
            '$P(A) = \\dfrac{26}{52} = \\dfrac{1}{2}$.',
            '$P(B) = \\dfrac{12}{52} = \\dfrac{3}{13}$.',
            'Biến cố giao $AB$ là "Rút được lá bài hình người màu đỏ" có $P(AB) = \\dfrac{6}{52} = \\dfrac{3}{26}$.',
            'Xác suất rút được lá bài màu đỏ hoặc lá bài hình người là $P(A \\cup B) = \\dfrac{8}{13}$.'
          ], [true, true, true, true], '$P(A \\cup B) = \\dfrac{26}{52} + \\dfrac{12}{52} - \\dfrac{6}{52} = \\dfrac{32}{52} = \\dfrac{8}{13}$.'),
          sa('g11-b29-d1-sa1', 'Cho hai biến cố xung khắc $A$ và $B$ với $P(A) = 0{,}28$ và $P(B) = 0{,}52$. Tính $P(A \\cup B)$ (viết dưới dạng số thập phân).', 0.8, '$P(A \\cup B) = P(A) + P(B) = 0{,}28 + 0{,}52 = 0{,}8$.'),
          sa('g11-b29-d1-sa2', 'Cho hai biến cố $A$ và $B$ với $P(A) = 0{,}65$, $P(B) = 0{,}45$ và $P(AB) = 0{,}25$. Tính $P(A \\cup B)$ (viết dưới dạng số thập phân).', 0.85, '$P(A \\cup B) = 0{,}65 + 0{,}45 - 0{,}25 = 0{,}85$.'),
          sa('g11-b29-d1-sa3', 'Một khu phố có $60\\%$ hộ gia đình dùng báo giấy, $50\\%$ hộ gia đình đọc báo điện tử và $30\\%$ hộ gia đình dùng cả hai loại báo trên. Chọn ngẫu nhiên một hộ gia đình. Tính xác suất để hộ gia đình đó dùng ít nhất một trong hai loại báo trên (viết dưới dạng số thập phân).', 0.8, '$P(A \\cup B) = 0{,}6 + 0{,}5 - 0{,}3 = 0{,}8$.'),
          sa('g11-b29-d1-sa4', 'Một hộp có 5 viên bi xanh và 5 viên bi đỏ. Lấy ngẫu nhiên đồng thời 3 viên bi. Tính xác suất để 3 viên bi lấy ra có cùng màu (làm tròn đến hàng phần trăm).', 0.17, '$P(A \\cup B) = \\dfrac{C_5^3 + C_5^3}{C_{10}^3} = \\dfrac{10 + 10}{120} = \\dfrac{1}{6} \\approx 0{,}17$.'),
          sa('g11-b29-d1-sa5', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $40$. Tính xác suất để số được chọn chia hết cho $4$ hoặc chia hết cho $5$ (viết dưới dạng số thập phân).', 0.4, 'Có $10$ số chia hết cho 4, $8$ số chia hết cho 5 và $2$ số chia hết cho 20. Vậy $P = \\dfrac{10 + 8 - 2}{40} = \\dfrac{16}{40} = 0{,}4$.'),
          sa('g11-b29-d1-sa6', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}5$, $P(B) = 0{,}4$ và $P(\\overline{A}\\,\\overline{B}) = 0{,}25$. Tính $P(AB)$ (viết dưới dạng số thập phân).', 0.15, 'Ta có $P(A \\cup B) = 1 - P(\\overline{A}\\,\\overline{B}) = 1 - 0{,}25 = 0{,}75$. Suy ra $P(AB) = P(A) + P(B) - P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}75 = 0{,}15$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-29-de-2',
        'Đề ôn số 2 — Bài 29. Công thức cộng xác suất',
        'Đề ôn tập số 2 nâng cao kỹ năng vận dụng công thức cộng xác suất và bài toán thực tiễn.',
        [
          mc('g11-b29-d2-mc1', 'Cho ba biến cố $A, B, C$ đôi một xung khắc. Công thức nào sau đây ĐÚNG?', ['$P(A \\cup B \\cup C) = P(A) + P(B) + P(C)$', '$P(A \\cup B \\cup C) = P(A) \\cdot P(B) \\cdot P(C)$', '$P(A \\cup B \\cup C) = 1 - P(A) - P(B) - P(C)$', '$P(ABC) = P(A) + P(B) + P(C)$'], 0, 'Công thức cộng xác suất mở rộng cho ba biến cố đôi một xung khắc: $P(A \\cup B \\cup C) = P(A) + P(B) + P(C)$.'),
          mc('g11-b29-d2-mc2', 'Cho hai biến cố $A$ và $B$ với $P(A) = 0{,}7$, $P(B) = 0{,}5$ và $P(A \\cup B) = 0{,}9$. Xác suất để biến cố $A$ xảy ra nhưng biến cố $B$ không xảy ra, tức $P(A\\overline{B})$, bằng:', ['$0{,}2$', '$0{,}4$', '$0{,}3$', '$0{,}35$'], 1, 'Ta có $P(AB) = 0{,}7 + 0{,}5 - 0{,}9 = 0{,}3$. Vì $A = AB \\cup A\\overline{B}$ (hai biến cố xung khắc) nên $P(A\\overline{B}) = P(A) - P(AB) = 0{,}7 - 0{,}3 = 0{,}4$.'),
          mc('g11-b29-d2-mc3', 'Một đoàn khách du lịch gồm 50 người, trong đó có 30 người đã từng đến Đà Nẵng, 25 người đã từng đến Nha Trang và 10 người chưa từng đến cả hai thành phố này. Chọn ngẫu nhiên 1 người trong đoàn. Xác suất để người đó đã từng đến cả Đà Nẵng và Nha Trang là:', ['$0{,}3$', '$0{,}2$', '$0{,}4$', '$0{,}5$'], 0, 'Xác suất đã đến ít nhất 1 trong 2 nơi là $P(A \\cup B) = 1 - \\dfrac{10}{50} = 0{,}8$. Suy ra $P(AB) = \\dfrac{30}{50} + \\dfrac{25}{50} - 0{,}8 = 0{,}6 + 0{,}5 - 0{,}8 = 0{,}3$.'),
          mc('g11-b29-d2-mc4', 'Một hộp đựng 4 viên bi đỏ, 5 viên bi trắng và 6 viên bi vàng. Lấy ngẫu nhiên đồng thời 4 viên bi. Xác suất để 4 viên bi lấy ra KHÔNG có đủ cả 3 màu bằng:', ['$\\dfrac{43}{91}$', '$\\dfrac{48}{91}$', '$\\dfrac{11}{91}$', '$\\dfrac{50}{91}$'], 0, 'Số phần tử không gian mẫu $C_{15}^4 = 1365$. Số cách lấy 4 viên có đủ 3 màu: $(C_4^2 C_5^1 C_6^1) + (C_4^1 C_5^2 C_6^1) + (C_4^1 C_5^1 C_6^2) = 180 + 240 + 300 = 720$. Vậy số cách không đủ 3 màu là $1365 - 720 = 645 \\Rightarrow P = \\dfrac{645}{1365} = \\dfrac{43}{91}$.'),
          mc('g11-b29-d2-mc5', 'Một lớp có 35 học sinh, gồm 15 học sinh nam và 20 học sinh nữ. Chọn ngẫu nhiên 3 học sinh tham gia trực nhật. Xác suất để 3 học sinh được chọn có ít nhất 2 học sinh nữ là:', ['$\\dfrac{38}{67}$', '$\\dfrac{57}{91}$', '$\\dfrac{55}{91}$', '$\\dfrac{34}{91}$'], 1, 'Gọi $A$: "Có đúng 2 nữ, 1 nam", $B$: "Có cả 3 nữ". $A, B$ xung khắc nên $P(A \\cup B) = \\dfrac{C_{20}^2 C_{15}^1 + C_{20}^3}{C_{35}^3} = \\dfrac{2850 + 1140}{6545} = \\dfrac{3990}{6545} = \\dfrac{57}{91}$.'),
          mc('g11-b29-d2-mc6', 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Gọi $A$ là biến cố "Tổng số chấm bằng 8", $B$ là biến cố "Hiệu số chấm bằng 2". Xác suất của biến cố $A \\cup B$ bằng:', ['$\\dfrac{13}{36}$', '$\\dfrac{11}{36}$', '$\\dfrac{7}{18}$', '$\\dfrac{5}{12}$'], 1, '$A = \\{(2;6), (3;5), (4;4), (5;3), (6;2)\\}$ ($5$ phần tử); $B = \\{(1;3), (2;4), (3;5), (4;6), (3;1), (4;2), (5;3), (6;4)\\}$ ($8$ phần tử); $AB = \\{(3;5), (5;3)\\}$ ($2$ phần tử). Vậy $P(A \\cup B) = \\dfrac{5 + 8 - 2}{36} = \\dfrac{11}{36}$.'),
          mc('g11-b29-d2-mc7', 'Một túi có 10 tấm thẻ đánh số từ 1 đến 10. Rút ngẫu nhiên đồng thời 2 tấm thẻ. Xác suất để tích hai số ghi trên hai tấm thẻ là một số chẵn bằng:', ['$\\dfrac{7}{9}$', '$\\dfrac{2}{9}$', '$\\dfrac{5}{9}$', '$\\dfrac{4}{9}$'], 0, 'Biến cố đối là "Tích hai số là số lẻ" (cả 2 thẻ đều ghi số lẻ): $P(\\overline{A}) = \\dfrac{C_5^2}{C_{10}^2} = \\dfrac{10}{45} = \\dfrac{2}{9} \\Rightarrow P(A) = 1 - \\dfrac{2}{9} = \\dfrac{7}{9}$.'),
          mc('g11-b29-d2-mc8', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}6$ và $P(B) = 0{,}7$. Giá trị nhỏ nhất có thể có của $P(AB)$ là:', ['$0$', '$0{,}3$', '$0{,}1$', '$0{,}42$'], 1, 'Vì $P(A \\cup B) \\le 1$ nên $P(AB) = P(A) + P(B) - P(A \\cup B) \\ge 0{,}6 + 0{,}7 - 1 = 0{,}3$.'),
          mc('g11-b29-d2-mc9', 'Trong một kì thi, xác suất một thí sinh đậu môn Toán là $0{,}7$, đậu môn Văn là $0{,}6$ và đậu ít nhất một trong hai môn là $0{,}85$. Xác suất thí sinh đó đậu cả hai môn Toán và Văn là:', ['$0{,}45$', '$0{,}42$', '$0{,}55$', '$0{,}15$'], 0, '$P(AB) = P(A) + P(B) - P(A \\cup B) = 0{,}7 + 0{,}6 - 0{,}85 = 0{,}45$.'),
          mc('g11-b29-d2-mc10', 'Trong kì thi ở câu trên ($P(A) = 0{,}7, P(B) = 0{,}6, P(AB) = 0{,}45$), xác suất để thí sinh đó đậu đúng một trong hai môn bằng:', ['$0{,}40$', '$0{,}45$', '$0{,}85$', '$0{,}25$'], 0, 'Xác suất đậu đúng một môn là $P(A\\overline{B}) + P(\\overline{A}B) = P(A \\cup B) - P(AB) = 0{,}85 - 0{,}45 = 0{,}40$.'),
          mc('g11-b29-d2-mc11', 'Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Xác suất để số được chọn có chữ số hàng chục là số chẵn hoặc chữ số hàng đơn vị là số chia hết cho 3 bằng:', ['$\\dfrac{11}{18}$', '$\\dfrac{7}{18}$', '$\\dfrac{2}{3}$', '$\\dfrac{5}{9}$'], 2, 'Có 90 số có 2 chữ số. $A$: hàng chục chẵn ($\\{2,4,6,8\\}$) có $4 \\cdot 10 = 40$ số. $B$: hàng đơn vị $\\in \\{0,3,6,9\\}$ có $9 \\cdot 4 = 36$ số. $AB$ có $4 \\cdot 4 = 16$ số. Vậy $P(A \\cup B) = \\dfrac{40 + 36 - 16}{90} = \\dfrac{60}{90} = \\dfrac{2}{3}$.'),
          mc('g11-b29-d2-mc12', 'Xác suất sinh viên đạt chứng chỉ Tin học là $0{,}8$, đạt chứng chỉ Ngoại ngữ là $0{,}7$ và trượt cả hai chứng chỉ là $0{,}1$. Xác suất sinh viên đạt cả hai chứng chỉ là:', ['$0{,}6$', '$0{,}5$', '$0{,}56$', '$0{,}9$'], 0, 'Ta có $P(A \\cup B) = 1 - 0{,}1 = 0{,}9 \\Rightarrow P(AB) = 0{,}8 + 0{,}7 - 0{,}9 = 0{,}6$.'),
          tf('g11-b29-d2-tf1', 'Khảo sát 200 khách hàng tại một siêu thị cho thấy có 120 người mua sữa tươi, 90 người mua bánh mì và 50 người mua cả sữa tươi và bánh mì. Chọn ngẫu nhiên 1 khách hàng.', [
            'Xác suất khách hàng đó mua sữa tươi là $0{,}60$.',
            'Xác suất khách hàng đó mua bánh mì là $0{,}45$.',
            'Xác suất khách hàng đó mua sữa tươi hoặc bánh mì là $0{,}80$.',
            'Xác suất khách hàng đó chỉ mua đúng một trong hai mặt hàng trên là $0{,}55$.'
          ], [true, true, true, true], 'a) $\\dfrac{120}{200} = 0{,}60$. b) $\\dfrac{90}{200} = 0{,}45$. c) $0{,}60 + 0{,}45 - 0{,}25 = 0{,}80$. d) $P(A \\cup B) - P(AB) = 0{,}80 - 0{,}25 = 0{,}55$.'),
          tf('g11-b29-d2-tf2', 'Một hộp có 6 quả cầu xanh và 4 quả cầu đỏ. Lấy ngẫu nhiên đồng thời 3 quả cầu.', [
            'Biến cố $A$: "Có đúng 2 quả cầu xanh" và biến cố $B$: "Có đúng 3 quả cầu xanh" là hai biến cố xung khắc.',
            'Biến cố hợp $A \\cup B$ là biến cố "Có ít nhất 2 quả cầu xanh".',
            '$P(A) = \\dfrac{1}{2}$ và $P(B) = \\dfrac{1}{6}$.',
            'Xác suất lấy được ít nhất 2 quả cầu xanh là $\\dfrac{2}{3}$.'
          ], [true, true, true, true], '$C_{10}^3 = 120$. $P(A) = \\dfrac{C_6^2 C_4^1}{120} = \\dfrac{60}{120} = \\dfrac{1}{2}$, $P(B) = \\dfrac{C_6^3}{120} = \\dfrac{20}{120} = \\dfrac{1}{6} \\Rightarrow P(A \\cup B) = \\dfrac{2}{3}$.'),
          tf('g11-b29-d2-tf3', 'Cho hai biến cố $A$ và $B$ với $P(A) = 0{,}45, P(B) = 0{,}35$ và $P(AB) = 0{,}15$.', [
            '$P(A \\cup B) = 0{,}65$.',
            '$P(\\overline{A}\\,\\overline{B}) = 0{,}35$.',
            '$P(A\\overline{B}) = 0{,}30$.',
            '$P(\\overline{A}B) = 0{,}20$.'
          ], [true, true, true, true], 'a) $0{,}45 + 0{,}35 - 0{,}15 = 0{,}65$. b) $1 - 0{,}65 = 0{,}35$. c) $0{,}45 - 0{,}15 = 0{,}30$. d) $0{,}35 - 0{,}15 = 0{,}20$.'),
          tf('g11-b29-d2-tf4', 'Gieo một con xúc xắc cân đối và đồng chất một lần. Gọi $A$ là biến cố "Xuất hiện mặt chẵn chấm", $B$ là biến cố "Xuất hiện mặt lớn hơn 4 chấm", $C$ là biến cố "Xuất hiện mặt 1 chấm".', [
            'Hai biến cố $A$ và $C$ xung khắc với nhau.',
            'Hai biến cố $B$ và $C$ xung khắc với nhau.',
            'Hai biến cố $A$ và $B$ không xung khắc và $P(AB) = \\dfrac{1}{6}$.',
            '$P(A \\cup B) = \\dfrac{2}{3}$.'
          ], [true, true, true, true], '$A = \\{2;4;6\\}, B = \\{5;6\\}, C = \\{1\\} \\Rightarrow AB = \\{6\\} \\Rightarrow P(A \\cup B) = \\dfrac{3+2-1}{6} = \\dfrac{2}{3}$.'),
          sa('g11-b29-d2-sa1', 'Cho ba biến cố đôi một xung khắc $A, B, C$ với $P(A) = 0{,}2$, $P(B) = 0{,}35$ và $P(C) = 0{,}25$. Tính $P(A \\cup B \\cup C)$ (viết dưới dạng số thập phân).', 0.8, '$P(A \\cup B \\cup C) = 0{,}2 + 0{,}35 + 0{,}25 = 0{,}8$.'),
          sa('g11-b29-d2-sa2', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}55$, $P(B) = 0{,}45$ và $P(A \\cup B) = 0{,}8$. Tính xác suất để có đúng một trong hai biến cố $A$ hoặc $B$ xảy ra (viết dưới dạng số thập phân).', 0.6, 'Ta có $P(AB) = 0{,}55 + 0{,}45 - 0{,}8 = 0{,}2$. Xác suất có đúng một biến cố xảy ra là $P(A \\cup B) - P(AB) = 0{,}8 - 0{,}2 = 0{,}6$.'),
          sa('g11-b29-d2-sa3', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $50$. Tính xác suất để số được chọn chia hết cho $5$ hoặc chia hết cho $8$ (viết dưới dạng số thập phân).', 0.3, 'Từ 1 đến 50 có $10$ số chia hết cho 5, $6$ số chia hết cho 8 và $1$ số chia hết cho 40. Vậy $P = \\dfrac{10 + 6 - 1}{50} = \\dfrac{15}{50} = 0{,}3$.'),
          sa('g11-b29-d2-sa4', 'Một lớp có 45 học sinh, trong đó có 25 học sinh tham gia câu lạc bộ Cầu lông, 20 học sinh tham gia câu lạc bộ Bóng rổ và 10 học sinh không tham gia cả hai câu lạc bộ trên. Chọn ngẫu nhiên 1 học sinh. Tính xác suất để học sinh đó tham gia cả hai câu lạc bộ (làm tròn đến hàng phần trăm).', 0.22, 'Số học sinh tham gia ít nhất 1 CLB là $45 - 10 = 35$. Số học sinh tham gia cả 2 CLB là $25 + 20 - 35 = 10$. Vậy $P = \\dfrac{10}{45} = \\dfrac{2}{9} \\approx 0{,}22$.'),
          sa('g11-b29-d2-sa5', 'Một hộp có 4 viên bi xanh, 3 viên bi đỏ và 2 viên bi vàng. Lấy ngẫu nhiên đồng thời 2 viên bi. Tính xác suất để 2 viên bi lấy ra có cùng màu (làm tròn đến hàng phần trăm).', 0.28, 'Số cách lấy 2 bi cùng màu là $C_4^2 + C_3^2 + C_2^2 = 6 + 3 + 1 = 10$. Không gian mẫu $C_9^2 = 36$. Vậy $P = \\dfrac{10}{36} = \\dfrac{5}{18} \\approx 0{,}28$.'),
          sa('g11-b29-d2-sa6', 'Cho hai biến cố $A$ và $B$ thỏa mãn $P(A) = 0{,}4$, $P(A \\cup B) = 0{,}7$ và $A, B$ xung khắc. Tính $P(B)$ (viết dưới dạng số thập phân).', 0.3, 'Vì $A, B$ xung khắc nên $P(A \\cup B) = P(A) + P(B) \\Rightarrow P(B) = 0{,}7 - 0{,}4 = 0{,}3$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 30. CÔNG THỨC NHÂN XÁC SUẤT CHO HAI BIẾN CỐ ĐỘC LẬP
  // =========================================================================
  {
    id: 'g11-bai-30',
    chapterId: 'g11-c8',
    title: 'Bài 30. Công thức nhân xác suất cho hai biến cố độc lập',
    description: 'Công thức nhân xác suất P(AB) = P(A)P(B) cho hai biến cố độc lập, cách kiểm tra tính độc lập và vận dụng giải toán xác suất kết hợp quy tắc cộng và nhân.',
    pageRange: 'Trang 76 – 78 (Tập 2)',
    keyTopics: [
      'Công thức nhân xác suất: Nếu hai biến cố $A$ và $B$ độc lập với nhau thì $P(AB) = P(A) \\cdot P(B)$',
      'Nhận biết hai biến cố không độc lập: Nếu $P(AB) \\ne P(A) \\cdot P(B)$ thì $A$ và $B$ không độc lập',
      'Kết hợp công thức cộng, công thức nhân và biến cố đối: $P(A \\cup B) = 1 - P(\\overline{A})P(\\overline{B})$ (khi $A, B$ độc lập)'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-30-de-1',
        'Đề ôn số 1 — Bài 30. Công thức nhân xác suất cho hai biến cố độc lập',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 30 (trang 76–78 Tập 2).',
        [
          mc('g11-b30-d1-mc1', 'Nếu hai biến cố $A$ và $B$ độc lập với nhau thì công thức tính xác suất của biến cố giao $AB$ là:', ['$P(AB) = P(A) + P(B)$', '$P(AB) = P(A) \\cdot P(B)$', '$P(AB) = P(A) - P(B)$', '$P(AB) = 1 - P(A)P(B)$'], 1, 'Theo SGK trang 76: Nếu hai biến cố $A$ và $B$ độc lập với nhau thì $P(AB) = P(A) \\cdot P(B)$.'),
          mc('g11-b30-d1-mc2', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}4$ và $P(B) = 0{,}5$. Khi đó $P(AB)$ bằng:', ['$0{,}9$', '$0{,}2$', '$0{,}1$', '$0{,}7$'], 1, 'Vì $A$ và $B$ độc lập nên $P(AB) = P(A) \\cdot P(B) = 0{,}4 \\cdot 0{,}5 = 0{,}2$.'),
          mc('g11-b30-d1-mc3', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}4$ và $P(B) = 0{,}5$. Khi đó $P(A \\cup B)$ bằng:', ['$0{,}9$', '$0{,}7$', '$0{,}2$', '$0{,}3$'], 1, 'Ta có $P(AB) = 0{,}4 \\cdot 0{,}5 = 0{,}2 \\Rightarrow P(A \\cup B) = P(A) + P(B) - P(AB) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$.'),
          mc('g11-b30-d1-mc4', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}6$ và $P(B) = 0{,}7$. Xác suất $P(A\\overline{B})$ bằng:', ['$0{,}42$', '$0{,}18$', '$0{,}28$', '$0{,}12$'], 1, 'Vì $A$ và $B$ độc lập nên $A$ và $\\overline{B}$ cũng độc lập, với $P(\\overline{B}) = 1 - 0{,}7 = 0{,}3$. Vậy $P(A\\overline{B}) = P(A) \\cdot P(\\overline{B}) = 0{,}6 \\cdot 0{,}3 = 0{,}18$.'),
          mc('g11-b30-d1-mc5', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}6$ và $P(B) = 0{,}7$. Xác suất $P(\\overline{A}\\,\\overline{B})$ bằng:', ['$0{,}12$', '$0{,}42$', '$0{,}88$', '$0{,}30$'], 0, '$P(\\overline{A}\\,\\overline{B}) = P(\\overline{A}) \\cdot P(\\overline{B}) = (1 - 0{,}6)(1 - 0{,}7) = 0{,}4 \\cdot 0{,}3 = 0{,}12$.'),
          mc('g11-b30-d1-mc6', 'Hai xạ thủ bắn vào bia một cách độc lập, mỗi người bắn 1 viên đạn. Xác suất bắn trúng bia của xạ thủ thứ nhất và thứ hai lần lượt là $0{,}8$ và $0{,}7$. Xác suất để cả hai xạ thủ đều bắn trúng bia là:', ['$0{,}56$', '$0{,}94$', '$0{,}38$', '$0{,}06$'], 0, '$P(AB) = 0{,}8 \\cdot 0{,}7 = 0{,}56$.'),
          mc('g11-b30-d1-mc7', 'Hai xạ thủ bắn vào bia một cách độc lập với xác suất bắn trúng lần lượt là $0{,}8$ và $0{,}7$. Xác suất để có ít nhất một xạ thủ bắn trúng bia là:', ['$0{,}56$', '$0{,}94$', '$0{,}38$', '$0{,}86$'], 1, 'Xác suất cả hai cùng bắn trượt là $P(\\overline{A}\\,\\overline{B}) = 0{,}2 \\cdot 0{,}3 = 0{,}06$. Vậy xác suất có ít nhất một người trúng là $1 - 0{,}06 = 0{,}94$.'),
          mc('g11-b30-d1-mc8', 'Hai xạ thủ bắn vào bia một cách độc lập với xác suất bắn trúng lần lượt là $0{,}8$ và $0{,}7$. Xác suất để có đúng một xạ thủ bắn trúng bia là:', ['$0{,}38$', '$0{,}56$', '$0{,}24$', '$0{,}14$'], 0, '$P(A\\overline{B} \\cup \\overline{A}B) = P(A)P(\\overline{B}) + P(\\overline{A})P(B) = 0{,}8 \\cdot 0{,}3 + 0{,}2 \\cdot 0{,}7 = 0{,}24 + 0{,}14 = 0{,}38$.'),
          mc('g11-b30-d1-mc9', 'Một máy bay có hai động cơ hoạt động độc lập. Xác suất để động cơ I và động cơ II hoạt động tốt trong suốt chuyến bay lần lượt là $0{,}95$ và $0{,}90$. Xác suất để cả hai động cơ đều hoạt động tốt là:', ['$0{,}855$', '$0{,}995$', '$0{,}14$', '$0{,}005$'], 0, '$P = 0{,}95 \\cdot 0{,}90 = 0{,}855$.'),
          mc('g11-b30-d1-mc10', 'Gieo một đồng xu cân đối và một con xúc xắc cân đối một cách độc lập. Xác suất để đồng xu xuất hiện mặt sấp và con xúc xắc xuất hiện mặt 6 chấm là:', ['$\\dfrac{1}{12}$', '$\\dfrac{1}{6}$', '$\\dfrac{2}{3}$', '$\\dfrac{7}{12}$'], 0, '$P(AB) = P(A) \\cdot P(B) = \\dfrac{1}{2} \\cdot \\dfrac{1}{6} = \\dfrac{1}{12}$.'),
          mc('g11-b30-d1-mc11', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}5$, $P(B) = 0{,}4$ và $P(AB) = 0{,}15$. Khẳng định nào sau đây ĐÚNG?', ['$A$ và $B$ độc lập với nhau', '$A$ và $B$ không độc lập với nhau', '$A$ và $B$ xung khắc với nhau', '$P(A \\cup B) = 0{,}9$'], 1, 'Vì $P(A) \\cdot P(B) = 0{,}5 \\cdot 0{,}4 = 0{,}20 \\ne P(AB) = 0{,}15$ nên theo Chú ý SGK trang 76, hai biến cố $A$ và $B$ không độc lập.'),
          mc('g11-b30-d1-mc12', 'Cho hai biến cố độc lập $A$ và $B$. Biết $P(A) = 0{,}4$ và $P(A \\cup B) = 0{,}7$. Khi đó $P(B)$ bằng:', ['$0{,}3$', '$0{,}5$', '$0{,}6$', '$0{,}45$'], 1, 'Ta có $P(A \\cup B) = P(A) + P(B) - P(A)P(B) \\Rightarrow 0{,}7 = 0{,}4 + 0{,}6 P(B) \\Rightarrow 0{,}6 P(B) = 0{,}3 \\Rightarrow P(B) = 0{,}5$.'),
          tf('g11-b30-d1-tf1', 'Hai vận động viên bắn cung $A$ và $B$ độc lập với nhau, mỗi người bắn 1 mũi tên vào bia. Xác suất bắn trúng tâm bia của $A$ là $0{,}7$ và của $B$ là $0{,}6$.', [
            'Xác suất cả hai vận động viên đều bắn trúng tâm bia là $0{,}42$.',
            'Xác suất cả hai vận động viên đều bắn trượt tâm bia là $0{,}12$.',
            'Xác suất có ít nhất một vận động viên bắn trúng tâm bia là $0{,}88$.',
            'Xác suất chỉ có đúng một vận động viên bắn trúng tâm bia là $0{,}46$.'
          ], [true, true, true, true], 'a) $0{,}7 \\cdot 0{,}6 = 0{,}42$. b) $0{,}3 \\cdot 0{,}4 = 0{,}12$. c) $1 - 0{,}12 = 0{,}88$. d) $0{,}88 - 0{,}42 = 0{,}46$.'),
          tf('g11-b30-d1-tf2', 'Hộp thứ nhất có 3 viên bi xanh và 2 viên bi đỏ. Hộp thứ hai có 2 viên bi xanh và 4 viên bi đỏ. Lấy ngẫu nhiên từ mỗi hộp ra 1 viên bi.', [
            'Xác suất lấy được bi xanh từ hộp thứ nhất là $\\dfrac{3}{5}$.',
            'Xác suất lấy được bi xanh từ hộp thứ hai là $\\dfrac{1}{3}$.',
            'Xác suất để cả hai viên bi lấy ra đều màu xanh là $\\dfrac{1}{5}$.',
            'Xác suất để hai viên bi lấy ra có cùng màu là $\\dfrac{7}{15}$.'
          ], [true, true, true, true], 'a) $\\dfrac{3}{5}$. b) $\\dfrac{2}{6} = \\dfrac{1}{3}$. c) $\\dfrac{3}{5} \\cdot \\dfrac{1}{3} = \\dfrac{1}{5}$. d) Cùng xanh hoặc cùng đỏ: $\\dfrac{3}{5} \\cdot \\dfrac{1}{3} + \\dfrac{2}{5} \\cdot \\dfrac{2}{3} = \\dfrac{3 + 4}{15} = \\dfrac{7}{15}$.'),
          tf('g11-b30-d1-tf3', 'Một đề trắc nghiệm gồm 3 câu hỏi độc lập, mỗi câu có 4 phương án trả lời trong đó chỉ có 1 phương án đúng. Một học sinh khoanh ngẫu nhiên cả 3 câu.', [
            'Xác suất trả lời đúng mỗi câu là $\\dfrac{1}{4}$ và trả lời sai mỗi câu là $\\dfrac{3}{4}$.',
            'Xác suất trả lời đúng cả 3 câu là $\\dfrac{1}{64}$.',
            'Xác suất trả lời sai cả 3 câu là $\\dfrac{27}{64}$.',
            'Xác suất trả lời đúng ít nhất 1 câu là $\\dfrac{37}{64}$.'
          ], [true, true, true, true], 'a) Đúng. b) $\\left(\\dfrac{1}{4}\\right)^3 = \\dfrac{1}{64}$. c) $\\left(\\dfrac{3}{4}\\right)^3 = \\dfrac{27}{64}$. d) $1 - \\dfrac{27}{64} = \\dfrac{37}{64}$.'),
          tf('g11-b30-d1-tf4', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}3$ và $P(B) = 0{,}8$.', [
            '$P(AB) = 0{,}24$.',
            '$P(\\overline{A}B) = 0{,}56$.',
            '$P(A\\overline{B}) = 0{,}06$.',
            '$P(A \\cup B) = 0{,}86$.'
          ], [true, true, true, true], 'a) $0{,}3 \\cdot 0{,}8 = 0{,}24$. b) $0{,}7 \\cdot 0{,}8 = 0{,}56$. c) $0{,}3 \\cdot 0{,}2 = 0{,}06$. d) $0{,}24 + 0{,}56 + 0{,}06 = 0{,}86$.'),
          sa('g11-b30-d1-sa1', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}6$ và $P(B) = 0{,}45$. Tính $P(AB)$ (viết dưới dạng số thập phân).', 0.27, '$P(AB) = 0{,}6 \\cdot 0{,}45 = 0{,}27$.'),
          sa('g11-b30-d1-sa2', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}5$ và $P(B) = 0{,}7$. Tính $P(A \\cup B)$ (viết dưới dạng số thập phân).', 0.85, '$P(A \\cup B) = 1 - P(\\overline{A})P(\\overline{B}) = 1 - 0{,}5 \\cdot 0{,}3 = 0{,}85$.'),
          sa('g11-b30-d1-sa3', 'Ba cầu thủ sút phạt đền 11m một cách độc lập, mỗi người sút 1 quả. Xác suất sút vào lưới của ba cầu thủ lần lượt là $0{,}8$; $0{,}7$ và $0{,}9$. Tính xác suất để có ít nhất một cầu thủ sút vào lưới (viết dưới dạng số thập phân).', 0.994, 'Xác suất cả 3 đều sút trượt là $0{,}2 \\cdot 0{,}3 \\cdot 0{,}1 = 0{,}006$. Vậy xác suất có ít nhất 1 cầu thủ sút vào là $1 - 0{,}006 = 0{,}994$.'),
          sa('g11-b30-d1-sa4', 'Gieo một con xúc xắc cân đối và đồng chất $3$ lần liên tiếp. Tính xác suất để trong $3$ lần gieo có ít nhất một lần xuất hiện mặt $6$ chấm (làm tròn đến hàng phần trăm).', 0.42, 'Xác suất không có lần nào ra mặt 6 chấm là $\\left(\\dfrac{5}{6}\\right)^3 = \\dfrac{125}{216}$. Vậy xác suất có ít nhất 1 lần ra 6 chấm là $1 - \\dfrac{125}{216} = \\dfrac{91}{216} \\approx 0{,}42$.'),
          sa('g11-b30-d1-sa5', 'Cho hai biến cố độc lập $A$ và $B$ biết $P(A) = 0{,}5$ và $P(A \\cup B) = 0{,}8$. Tính $P(B)$ (viết dưới dạng số thập phân).', 0.6, 'Ta có $0{,}8 = 0{,}5 + P(B) - 0{,}5 P(B) \\Rightarrow 0{,}5 P(B) = 0{,}3 \\Rightarrow P(B) = 0{,}6$.'),
          sa('g11-b30-d1-sa6', 'Hai hạt giống được gieo độc lập. Xác suất nảy mầm của hạt thứ nhất là $0{,}9$ và của hạt thứ hai là $0{,}8$. Tính xác suất để có đúng một trong hai hạt nảy mầm (viết dưới dạng số thập phân).', 0.26, '$P = 0{,}9 \\cdot 0{,}2 + 0{,}1 \\cdot 0{,}8 = 0{,}18 + 0{,}08 = 0{,}26$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-30-de-2',
        'Đề ôn số 2 — Bài 30. Công thức nhân xác suất cho hai biến cố độc lập',
        'Đề ôn tập số 2 nâng cao kỹ năng kết hợp công thức cộng và công thức nhân xác suất.',
        [
          mc('g11-b30-d2-mc1', 'Nếu ba biến cố $A, B, C$ độc lập từng đôi và độc lập toàn phần thì xác suất để có ít nhất một trong ba biến cố xảy ra là:', ['$P(A) + P(B) + P(C)$', '$1 - P(A)P(B)P(C)$', '$1 - P(\\overline{A})P(\\overline{B})P(\\overline{C})$', '$P(A)P(B)P(C)$'], 2, 'Biến cố đối của $A \\cup B \\cup C$ là $\\overline{A}\\,\\overline{B}\\,\\overline{C}$, nên $P(A \\cup B \\cup C) = 1 - P(\\overline{A})P(\\overline{B})P(\\overline{C})$.'),
          mc('g11-b30-d2-mc2', 'Một hệ thống bảo vệ gồm 3 thiết bị báo động hoạt động độc lập. Xác suất mỗi thiết bị phát tín hiệu khi có sự cố đều bằng $0{,}9$. Xác suất để hệ thống phát tín hiệu (có ít nhất 1 thiết bị báo động) khi có sự cố là:', ['$0{,}999$', '$0{,}729$', '$0{,}99$', '$0{,}271$'], 0, '$P = 1 - (1 - 0{,}9)^3 = 1 - 0{,}001 = 0{,}999$.'),
          mc('g11-b30-d2-mc3', 'Một xạ thủ bắn liên tiếp 3 viên đạn vào bia một cách độc lập. Xác suất bắn trúng bia ở mỗi viên đều là $0{,}7$. Xác suất để xạ thủ đó bắn trúng bia đúng 2 viên là:', ['$0{,}441$', '$0{,}147$', '$0{,}49$', '$0{,}343$'], 0, 'Có $C_3^2 = 3$ trường hợp trúng đúng 2 viên (ví dụ Trúng-Trúng-Trượt), mỗi trường hợp có xác suất $0{,}7^2 \\cdot 0{,}3 = 0{,}147$. Vậy $P = 3 \\cdot 0{,}147 = 0{,}441$.'),
          mc('g11-b30-d2-mc4', 'Cho hai biến cố độc lập $A$ và $B$ có $P(AB) = 0{,}15$ và $P(\\overline{A}\\,\\overline{B}) = 0{,}35$. Biết $P(A) > P(B)$, khi đó $P(A)$ bằng:', ['$0{,}8$', '$0{,}5$', '$0{,}4$', '$0{,}6$'], 1, 'Đặt $x = P(A), y = P(B)$. Ta có $xy = 0{,}15$ và $(1-x)(1-y) = 1 - (x+y) + xy = 0{,}35 \\Rightarrow x + y = 1 + 0{,}15 - 0{,}35 = 0{,}8$. Vì $x > y$ nên $x = 0{,}5, y = 0{,}3$.'),
          mc('g11-b30-d2-mc5', 'Gieo một đồng xu cân đối và đồng chất $4$ lần liên tiếp. Xác suất để cả $4$ lần gieo đều xuất hiện mặt ngửa là:', ['$\\dfrac{1}{16}$', '$\\dfrac{1}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{15}{16}$'], 0, '$P = \\left(\\dfrac{1}{2}\\right)^4 = \\dfrac{1}{16}$.'),
          mc('g11-b30-d2-mc6', 'Gieo một đồng xu cân đối và đồng chất $4$ lần liên tiếp. Xác suất để có ít nhất một lần xuất hiện mặt sấp là:', ['$\\dfrac{15}{16}$', '$\\dfrac{1}{16}$', '$\\dfrac{3}{4}$', '$\\dfrac{7}{8}$'], 0, 'Biến cố đối là cả 4 lần đều ra mặt ngửa có xác suất $\\dfrac{1}{16}$, nên xác suất cần tìm là $1 - \\dfrac{1}{16} = \\dfrac{15}{16}$.'),
          mc('g11-b30-d2-mc7', 'Hai túi I và II chứa các tấm thẻ. Túi I có 3 thẻ đỏ, 7 thẻ xanh; túi II có 4 thẻ đỏ, 6 thẻ xanh. Rút ngẫu nhiên từ mỗi túi ra 1 tấm thẻ. Xác suất để rút được 2 tấm thẻ khác màu là:', ['$0{,}46$', '$0{,}54$', '$0{,}12$', '$0{,}42$'], 0, 'Đỏ I - Xanh II hoặc Xanh I - Đỏ II: $P = 0{,}3 \\cdot 0{,}6 + 0{,}7 \\cdot 0{,}4 = 0{,}18 + 0{,}28 = 0{,}46$.'),
          mc('g11-b30-d2-mc8', 'Ba người cùng đi câu cá một cách độc lập. Xác suất câu được cá của ba người lần lượt là $0{,}6$; $0{,}7$ và $0{,}8$. Xác suất để chỉ có đúng một người câu được cá là:', ['$0{,}188$', '$0{,}452$', '$0{,}336$', '$0{,}024$'], 0, '$P = 0{,}6 \\cdot 0{,}3 \\cdot 0{,}2 + 0{,}4 \\cdot 0{,}7 \\cdot 0{,}2 + 0{,}4 \\cdot 0{,}3 \\cdot 0{,}8 = 0{,}036 + 0{,}056 + 0{,}096 = 0{,}188$.'),
          mc('g11-b30-d2-mc9', 'Một mạch điện gồm hai bóng đèn $Đ_1$ và $Đ_2$ mắc song song. Xác suất bị hỏng của $Đ_1$ là $0{,}1$ và của $Đ_2$ là $0{,}2$ (hai bóng hỏng độc lập nhau). Mạch điện vẫn sáng nếu có ít nhất một bóng đèn không hỏng. Xác suất để mạch điện vẫn sáng là:', ['$0{,}98$', '$0{,}72$', '$0{,}02$', '$0{,}90$'], 0, 'Xác suất cả hai bóng cùng hỏng là $0{,}1 \\cdot 0{,}2 = 0{,}02$. Vậy xác suất mạch vẫn sáng là $1 - 0{,}02 = 0{,}98$.'),
          mc('g11-b30-d2-mc10', 'Một xạ thủ có xác suất bắn trúng mục tiêu trong mỗi phát bắn là $0{,}6$ (các phát bắn độc lập). Hỏi xạ thủ phải bắn tối thiểu bao nhiêu phát để xác suất bắn trúng mục tiêu ít nhất một lần lớn hơn $0{,}95$?', ['$3$ phát', '$4$ phát', '$5$ phát', '$2$ phát'], 1, 'Gọi $n$ là số phát bắn: $1 - (1 - 0{,}6)^n > 0{,}95 \\iff 0{,}4^n < 0{,}05$. Với $n = 3: 0{,}4^3 = 0{,}064 > 0{,}05$; với $n = 4: 0{,}4^4 = 0{,}0256 < 0{,}05$. Vậy cần tối thiểu $4$ phát.'),
          mc('g11-b30-d2-mc11', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}5$. Biết xác suất để có đúng một trong hai biến cố xảy ra bằng $0{,}5$. Khi đó $P(B)$ bằng:', ['$0{,}5$', '$0{,}25$', '$0{,}75$', 'Mọi giá trị $P(B) \\in [0; 1]$ đều thỏa mãn'], 3, 'Ta có $P(A\\overline{B}) + P(\\overline{A}B) = 0{,}5(1 - P(B)) + 0{,}5 P(B) = 0{,}5$ luôn đúng với mọi $P(B) \\in [0; 1]$!'),
          mc('g11-b30-d2-mc12', 'Một bài kiểm tra có 5 câu hỏi Đúng/Sai. Một học sinh làm bài bằng cách chọn ngẫu nhiên Đúng hoặc Sai ở mỗi câu. Xác suất để học sinh đó trả lời đúng ít nhất 1 câu là:', ['$\\dfrac{31}{32}$', '$\\dfrac{1}{32}$', '$\\dfrac{5}{32}$', '$\\dfrac{15}{16}$'], 0, 'Xác suất sai cả 5 câu là $\\left(\\dfrac{1}{2}\\right)^5 = \\dfrac{1}{32} \\Rightarrow P(\\text{đúng ít nhất 1 câu}) = 1 - \\dfrac{1}{32} = \\dfrac{31}{32}$.'),
          tf('g11-b30-d2-tf1', 'Một bệnh viện có hai máy phát điện dự phòng $M_1$ và $M_2$ hoạt động độc lập khi mất điện lưới. Xác suất máy $M_1$ khởi động thành công là $0{,}95$, xác suất máy $M_2$ khởi động thành công là $0{,}92$.', [
            'Xác suất cả hai máy đều khởi động thành công là $0{,}874$.',
            'Xác suất cả hai máy đều không khởi động được là $0{,}004$.',
            'Xác suất có ít nhất một máy khởi động thành công là $0{,}996$.',
            'Xác suất chỉ có đúng một máy khởi động thành công là $0{,}122$.'
          ], [true, true, true, true], 'a) $0{,}95 \\cdot 0{,}92 = 0{,}874$. b) $0{,}05 \\cdot 0{,}08 = 0{,}004$. c) $1 - 0{,}004 = 0{,}996$. d) $0{,}996 - 0{,}874 = 0{,}122$.'),
          tf('g11-b30-d2-tf2', 'Hai hộp A và B đựng các quả cầu. Hộp A có 4 quả cầu đỏ và 6 quả cầu trắng. Hộp B có 5 quả cầu đỏ và 3 quả cầu trắng. Lấy ngẫu nhiên từ mỗi hộp ra 2 quả cầu.', [
            'Xác suất lấy được 2 quả cầu đỏ từ hộp A là $\\dfrac{C_4^2}{C_{10}^2} = \\dfrac{2}{15}$.',
            'Xác suất lấy được 2 quả cầu đỏ từ hộp B là $\\dfrac{C_5^2}{C_8^2} = \\dfrac{5}{14}$.',
            'Xác suất để cả 4 quả cầu lấy ra từ hai hộp đều là màu đỏ bằng $\\dfrac{1}{21}$.',
            'Xác suất để cả 4 quả cầu lấy ra từ hai hộp đều là màu trắng bằng $\\dfrac{1}{28}$.'
          ], [true, true, true, true], 'c) $\\dfrac{2}{15} \\cdot \\dfrac{5}{14} = \\dfrac{1}{21}$. d) $P(\\text{2 trắng A}) = \\dfrac{C_6^2}{45} = \\dfrac{1}{3}$, $P(\\text{2 trắng B}) = \\dfrac{C_3^2}{28} = \\dfrac{3}{28} \\Rightarrow \\dfrac{1}{3} \\cdot \\dfrac{3}{28} = \\dfrac{1}{28}$.'),
          tf('g11-b30-d2-tf3', 'Ba xạ thủ $A, B, C$ độc lập cùng bắn vào một mục tiêu (mỗi người bắn 1 viên). Xác suất bắn trúng của $A, B, C$ lần lượt là $0{,}5$; $0{,}6$ và $0{,}8$.', [
            'Xác suất cả ba xạ thủ đều bắn trúng là $0{,}24$.',
            'Xác suất cả ba xạ thủ đều bắn trượt là $0{,}04$.',
            'Xác suất có ít nhất một xạ thủ bắn trúng là $0{,}96$.',
            'Xác suất có đúng hai xạ thủ bắn trúng là $0{,}46$.'
          ], [true, true, true, true], 'a) $0{,}5 \\cdot 0{,}6 \\cdot 0{,}8 = 0{,}24$. b) $0{,}5 \\cdot 0{,}4 \\cdot 0{,}2 = 0{,}04$. c) $1 - 0{,}04 = 0{,}96$. d) $0{,}5\\cdot 0{,}6\\cdot 0{,}2 + 0{,}5\\cdot 0{,}4\\cdot 0{,}8 + 0{,}5\\cdot 0{,}6\\cdot 0{,}8 = 0{,}06 + 0{,}16 + 0{,}24 = 0{,}46$.'),
          tf('g11-b30-d2-tf4', 'Cho hai biến cố độc lập $A$ và $B$ biết $P(AB) = 0{,}12$ và $P(A\\overline{B}) = 0{,}18$.', [
            '$P(A) = 0{,}30$.',
            '$P(B) = 0{,}40$.',
            '$P(\\overline{A}B) = 0{,}28$.',
            '$P(A \\cup B) = 0{,}58$.'
          ], [true, true, true, true], 'a) $P(A) = P(AB) + P(A\\overline{B}) = 0{,}12 + 0{,}18 = 0{,}30$. b) $P(B) = \\dfrac{P(AB)}{P(A)} = \\dfrac{0{,}12}{0{,}30} = 0{,}40$. c) $0{,}70 \\cdot 0{,}40 = 0{,}28$. d) $0{,}30 + 0{,}40 - 0{,}12 = 0{,}58$.'),
          sa('g11-b30-d2-sa1', 'Cho hai biến cố độc lập $A$ và $B$ biết $P(AB) = 0{,}18$ và $P(A\\overline{B}) = 0{,}42$. Tính $P(A)$ (viết dưới dạng số thập phân).', 0.6, '$P(A) = P(AB) + P(A\\overline{B}) = 0{,}18 + 0{,}42 = 0{,}6$.'),
          sa('g11-b30-d2-sa2', 'Với hai biến cố độc lập $A$ và $B$ ở câu trên ($P(AB) = 0{,}18, P(A) = 0{,}6$), tính $P(B)$ (viết dưới dạng số thập phân).', 0.3, '$P(B) = \\dfrac{P(AB)}{P(A)} = \\dfrac{0{,}18}{0{,}6} = 0{,}3$.'),
          sa('g11-b30-d2-sa3', 'Một cầu thủ bóng rổ ném bóng vào rổ $3$ lần độc lập với nhau. Xác suất ném trúng rổ ở mỗi lần đều là $0{,}6$. Tính xác suất để cầu thủ đó ném trúng rổ đúng $2$ lần (làm tròn đến hàng phần nghìn).', 0.432, '$P = C_3^2 \\cdot 0{,}6^2 \\cdot 0{,}4 = 3 \\cdot 0{,}36 \\cdot 0{,}4 = 0{,}432$.'),
          sa('g11-b30-d2-sa4', 'Hai người độc lập cùng giải một bài toán. Xác suất giải đúng bài toán của người thứ nhất là $0{,}75$ và của người thứ hai là $0{,}8$. Tính xác suất để bài toán được giải đúng (có ít nhất một người giải đúng, viết dưới dạng số thập phân).', 0.95, '$P = 1 - (1 - 0{,}75)(1 - 0{,}8) = 1 - 0{,}25 \\cdot 0{,}2 = 0{,}95$.'),
          sa('g11-b30-d2-sa5', 'Một thiết bị gồm 3 bộ phận hoạt động độc lập. Xác suất các bộ phận bị hỏng trong một ca làm việc lần lượt là $0{,}1$; $0{,}2$ và $0{,}25$. Thiết bị ngừng hoạt động nếu có ít nhất một bộ phận bị hỏng. Tính xác suất để thiết bị hoạt động bình thường trong suốt ca làm việc (viết dưới dạng số thập phân).', 0.54, 'Thiết bị hoạt động bình thường khi cả 3 bộ phận đều không hỏng: $P = 0{,}9 \\cdot 0{,}8 \\cdot 0{,}75 = 0{,}54$.'),
          sa('g11-b30-d2-sa6', 'Gieo một đồng xu cân đối và đồng chất $n$ lần liên tiếp. Biết xác suất để có ít nhất một lần xuất hiện mặt ngửa bằng $\\dfrac{63}{64}$. Tìm $n$.', 6, 'Ta có $1 - \\left(\\dfrac{1}{2}\\right)^n = \\dfrac{63}{64} \\iff \\left(\\dfrac{1}{2}\\right)^n = \\dfrac{1}{64} \\iff n = 6$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI TẬP CUỐI CHƯƠNG VIII
  // =========================================================================
  {
    id: 'g11-ontap-chuong-8',
    chapterId: 'g11-c8',
    title: 'Bài tập cuối chương VIII — Các quy tắc tính xác suất',
    description: 'Tổng hợp toàn bộ kiến thức về biến cố hợp, biến cố giao, biến cố xung khắc, biến cố độc lập, công thức cộng xác suất và công thức nhân xác suất.',
    pageRange: 'Trang 79 – 80 (Tập 2)',
    keyTopics: [
      'Phân biệt hai biến cố xung khắc ($A \\cap B = \\varnothing$) và hai biến cố độc lập ($P(AB) = P(A)P(B)$)',
      'Công thức cộng xác suất: $P(A \\cup B) = P(A) + P(B) - P(AB)$',
      'Công thức nhân xác suất cho các biến cố độc lập và phương pháp dùng biến cố đối'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-ontap-c8-de-1',
        'Đề ôn số 1 — Ôn tập cuối chương VIII',
        'Đề ôn tập tổng hợp Chương VIII số 1 bám sát Bài tập cuối chương VIII SGK (trang 79–80 Tập 2).',
        [
          mc('g11-oc8-d1-mc1', 'Cho hai biến cố $A$ và $B$ bất kì. Khẳng định nào sau đây luôn ĐÚNG?', ['$P(A \\cup B) = P(A) + P(B)$', '$P(A \\cup B) = P(A) + P(B) - P(AB)$', '$P(AB) = P(A) \\cdot P(B)$', '$P(A \\cup B) = 1 - P(AB)$'], 1, 'Công thức cộng xác suất tổng quát đúng với mọi biến cố $A, B$ là $P(A \\cup B) = P(A) + P(B) - P(AB)$.'),
          mc('g11-oc8-d1-mc2', 'Cho hai biến cố $A$ và $B$ độc lập với nhau, biết $P(A) = 0{,}3$ và $P(B) = 0{,}6$. Xác suất $P(A \\cup B)$ bằng:', ['$0{,}90$', '$0{,}72$', '$0{,}18$', '$0{,}54$'], 1, '$P(A \\cup B) = P(A) + P(B) - P(A)P(B) = 0{,}3 + 0{,}6 - 0{,}18 = 0{,}72$.'),
          mc('g11-oc8-d1-mc3', 'Cho hai biến cố $A$ và $B$ xung khắc với nhau, biết $P(A) = 0{,}25$ và $P(B) = 0{,}45$. Xác suất $P(A \\cup B)$ bằng:', ['$0{,}70$', '$0{,}1125$', '$0{,}5875$', '$0{,}20$'], 0, 'Vì $A$ và $B$ xung khắc nên $P(A \\cup B) = P(A) + P(B) = 0{,}25 + 0{,}45 = 0{,}70$.'),
          mc('g11-oc8-d1-mc4', 'Một hộp có 6 viên bi xanh và 4 viên bi đỏ. Lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để lấy được ít nhất 1 viên bi xanh là:', ['$\\dfrac{13}{15}$', '$\\dfrac{2}{15}$', '$\\dfrac{1}{3}$', '$\\dfrac{8}{15}$'], 0, 'Biến cố đối là cả 2 viên bi đều đỏ: $P(\\overline{A}) = \\dfrac{C_4^2}{C_{10}^2} = \\dfrac{6}{45} = \\dfrac{2}{15} \\Rightarrow P(A) = 1 - \\dfrac{2}{15} = \\dfrac{13}{15}$.'),
          mc('g11-oc8-d1-mc5', 'Hai người cùng bắn vào một bia một cách độc lập. Xác suất bắn trúng của người thứ nhất là $0{,}8$ và của người thứ hai là $0{,}9$. Xác suất để có đúng một người bắn trúng bia là:', ['$0{,}26$', '$0{,}72$', '$0{,}98$', '$0{,}02$'], 0, '$P = 0{,}8 \\cdot 0{,}1 + 0{,}2 \\cdot 0{,}9 = 0{,}08 + 0{,}18 = 0{,}26$.'),
          mc('g11-oc8-d1-mc6', 'Một lớp có 40 học sinh, trong đó 24 em thích bóng đá, 18 em thích bơi lội và 10 em thích cả bóng đá và bơi lội. Chọn ngẫu nhiên 1 học sinh. Xác suất để học sinh được chọn không thích cả bóng đá và bơi lội là:', ['$0{,}2$', '$0{,}8$', '$0{,}25$', '$0{,}3$'], 0, 'Số học sinh thích ít nhất 1 môn là $24 + 18 - 10 = 32$. Số học sinh không thích cả 2 môn là $40 - 32 = 8 \\Rightarrow P = \\dfrac{8}{40} = 0{,}2$.'),
          mc('g11-oc8-d1-mc7', 'Gieo một con xúc xắc cân đối và đồng chất hai lần. Xác suất để ít nhất một lần xuất hiện mặt 6 chấm là:', ['$\\dfrac{11}{36}$', '$\\dfrac{25}{36}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{36}$'], 0, 'Xác suất cả 2 lần đều không ra 6 chấm là $\\dfrac{5}{6} \\cdot \\dfrac{5}{6} = \\dfrac{25}{36} \\Rightarrow P = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$.'),
          mc('g11-oc8-d1-mc8', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $30$. Xác suất để số được chọn chia hết cho $3$ hoặc chia hết cho $4$ là:', ['$\\dfrac{1}{2}$', '$\\dfrac{17}{30}$', '$\\dfrac{13}{30}$', '$\\dfrac{3}{5}$'], 0, 'Từ 1 đến 30 có $10$ số chia hết cho 3, $7$ số chia hết cho 4 và $2$ số chia hết cho 12 ($12, 24$). Vậy $P = \\dfrac{10 + 7 - 2}{30} = \\dfrac{15}{30} = \\dfrac{1}{2}$.'),
          mc('g11-oc8-d1-mc9', 'Một hộp có 5 tấm thẻ màu vàng và 4 tấm thẻ màu xanh. Lấy ngẫu nhiên lần lượt 2 tấm thẻ có hoàn lại. Xác suất để thẻ thứ nhất màu vàng và thẻ thứ hai màu xanh là:', ['$\\dfrac{20}{81}$', '$\\dfrac{5}{18}$', '$\\dfrac{40}{81}$', '$\\dfrac{5}{9}$'], 0, 'Vì lấy có hoàn lại nên hai lần lấy độc lập: $P = \\dfrac{5}{9} \\cdot \\dfrac{4}{9} = \\dfrac{20}{81}$.'),
          mc('g11-oc8-d1-mc10', 'Cho hai biến cố $A$ và $B$ với $P(A) = 0{,}4$, $P(B) = 0{,}5$ và $P(A \\cup B) = 0{,}7$. Hai biến cố $A$ và $B$ có tính chất gì?', ['Vừa độc lập vừa xung khắc', 'Độc lập nhưng không xung khắc', 'Xung khắc nhưng không độc lập', 'Không độc lập và không xung khắc'], 1, 'Ta có $P(AB) = 0{,}4 + 0{,}5 - 0{,}7 = 0{,}2$. Vì $P(AB) = 0{,}2 = P(A)P(B)$ và $P(AB) \\ne 0$ nên $A$ và $B$ độc lập nhưng không xung khắc.'),
          mc('g11-oc8-d1-mc11', 'Ba động cơ hoạt động độc lập có xác suất không bị hỏng trong ngày làm việc lần lượt là $0{,}9$; $0{,}8$ và $0{,}7$. Xác suất để có ít nhất một động cơ không bị hỏng là:', ['$0{,}994$', '$0{,}504$', '$0{,}006$', '$0{,}98$'], 0, 'Xác suất cả 3 động cơ cùng hỏng là $0{,}1 \\cdot 0{,}2 \\cdot 0{,}3 = 0{,}006$. Vậy xác suất có ít nhất 1 động cơ hoạt động tốt là $1 - 0{,}006 = 0{,}994$.'),
          mc('g11-oc8-d1-mc12', 'Một đề kiểm tra có 4 câu trắc nghiệm, mỗi câu có 4 đáp án (1 đáp án đúng). Nếu học sinh chọn ngẫu nhiên từng câu thì xác suất để học sinh đó làm đúng từ 3 câu trở lên là:', ['$\\dfrac{13}{256}$', '$\\dfrac{3}{64}$', '$\\dfrac{1}{256}$', '$\\dfrac{15}{256}$'], 0, 'Đúng 3 câu hoặc đúng cả 4 câu: $P = C_4^3 \\left(\\dfrac{1}{4}\\right)^3 \\left(\\dfrac{3}{4}\\right) + \\left(\\dfrac{1}{4}\\right)^4 = \\dfrac{12}{256} + \\dfrac{1}{256} = \\dfrac{13}{256}$.'),
          tf('g11-oc8-d1-tf1', 'Hai bạn Nam và Bắc cùng tham gia một trò chơi ném vòng độc lập với nhau. Xác suất ném trúng cổ chai của Nam là $0{,}65$ và của Bắc là $0{,}60$.', [
            'Xác suất cả hai bạn cùng ném trúng là $0{,}39$.',
            'Xác suất cả hai bạn cùng ném trượt là $0{,}14$.',
            'Xác suất có ít nhất một bạn ném trúng là $0{,}86$.',
            'Xác suất chỉ có bạn Nam ném trúng còn bạn Bắc ném trượt là $0{,}26$.'
          ], [true, true, true, true], 'a) $0{,}65 \\cdot 0{,}60 = 0{,}39$. b) $0{,}35 \\cdot 0{,}40 = 0{,}14$. c) $1 - 0{,}14 = 0{,}86$. d) $0{,}65 \\cdot 0{,}40 = 0{,}26$.'),
          tf('g11-oc8-d1-tf2', 'Một hộp có 5 quả cầu xanh, 4 quả cầu đỏ và 3 quả cầu vàng. Lấy ngẫu nhiên đồng thời 3 quả cầu.', [
            'Số phần tử của không gian mẫu là $C_{12}^3 = 220$.',
            'Xác suất lấy được 3 quả cầu cùng màu là $\\dfrac{3}{44}$.',
            'Xác suất lấy được 3 quả cầu đôi một khác màu là $\\dfrac{3}{11}$.',
            'Xác suất lấy được ít nhất 1 quả cầu xanh là $\\dfrac{37}{44}$.'
          ], [true, true, true, true], 'a) $C_{12}^3 = 220$. b) $\\dfrac{C_5^3 + C_4^3 + C_3^3}{220} = \\dfrac{15}{220} = \\dfrac{3}{44}$. c) $\\dfrac{5 \\cdot 4 \\cdot 3}{220} = \\dfrac{60}{220} = \\dfrac{3}{11}$. d) $1 - \\dfrac{C_7^3}{220} = 1 - \\dfrac{35}{220} = \\dfrac{37}{44}$.'),
          tf('g11-oc8-d1-tf3', 'Tại một trường THPT, tỉ lệ học sinh biết bơi là $0{,}75$, tỉ lệ học sinh biết đi xe đạp là $0{,}85$ và tỉ lệ học sinh biết cả bơi và đi xe đạp là $0{,}65$. Chọn ngẫu nhiên 1 học sinh của trường.', [
            'Xác suất học sinh đó biết bơi hoặc biết đi xe đạp là $0{,}95$.',
            'Xác suất học sinh đó không biết cả bơi lẫn đi xe đạp là $0{,}05$.',
            'Xác suất học sinh đó biết bơi nhưng không biết đi xe đạp là $0{,}10$.',
            'Hai biến cố "Học sinh biết bơi" và "Học sinh biết đi xe đạp" là độc lập.'
          ], [true, true, true, false], 'a) $0{,}75 + 0{,}85 - 0{,}65 = 0{,}95$. b) $1 - 0{,}95 = 0{,}05$. c) $0{,}75 - 0{,}65 = 0{,}10$. d) Sai vì $0{,}75 \\cdot 0{,}85 = 0{,}6375 \\ne 0{,}65$.'),
          tf('g11-oc8-d1-tf4', 'Hai hộp I và II đựng các viên bi. Hộp I có 4 bi trắng, 6 bi đen. Hộp II có 5 bi trắng, 5 bi đen. Lấy ngẫu nhiên từ mỗi hộp 1 viên bi.', [
            'Xác suất lấy được bi trắng từ hộp I là $0{,}4$.',
            'Xác suất lấy được bi trắng từ hộp II là $0{,}5$.',
            'Xác suất lấy được 2 viên bi cùng màu trắng là $0{,}2$.',
            'Xác suất lấy được 2 viên bi cùng màu là $0{,}5$.'
          ], [true, true, true, true], 'd) Cùng trắng ($0{,}4 \\cdot 0{,}5 = 0{,}2$) hoặc cùng đen ($0{,}6 \\cdot 0{,}5 = 0{,}3$), tổng bằng $0{,}5$.'),
          sa('g11-oc8-d1-sa1', 'Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}4$ và $P(B) = 0{,}6$. Tính $P(A \\cup B)$ (viết dưới dạng số thập phân).', 0.76, '$P(A \\cup B) = 0{,}4 + 0{,}6 - 0{,}4 \\cdot 0{,}6 = 0{,}76$.'),
          sa('g11-oc8-d1-sa2', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}5$, $P(B) = 0{,}6$ và $P(A \\cup B) = 0{,}85$. Tính $P(AB)$ (viết dưới dạng số thập phân).', 0.25, '$P(AB) = 0{,}5 + 0{,}6 - 0{,}85 = 0{,}25$.'),
          sa('g11-oc8-d1-sa3', 'Hai xạ thủ bắn độc lập vào bia, mỗi người 1 viên đạn. Xác suất bắn trúng của hai người lần lượt là $0{,}75$ và $0{,}8$. Tính xác suất để có đúng một người bắn trúng (viết dưới dạng số thập phân).', 0.35, '$P = 0{,}75 \\cdot 0{,}2 + 0{,}25 \\cdot 0{,}8 = 0{,}15 + 0{,}20 = 0{,}35$.'),
          sa('g11-oc8-d1-sa4', 'Một hộp có 6 viên bi đỏ và 4 viên bi xanh. Lấy ngẫu nhiên đồng thời 3 viên bi. Tính xác suất để lấy được ít nhất 2 viên bi đỏ (làm tròn đến hàng phần trăm).', 0.67, 'Lấy được 2 đỏ 1 xanh hoặc 3 đỏ: $P = \\dfrac{C_6^2 C_4^1 + C_6^3}{C_{10}^3} = \\dfrac{60 + 20}{120} = \\dfrac{2}{3} \\approx 0{,}67$.'),
          sa('g11-oc8-d1-sa5', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $100$. Tính xác suất để số được chọn chia hết cho $4$ hoặc chia hết cho $10$ (viết dưới dạng số thập phân).', 0.3, 'Có $25$ số chia hết cho 4, $10$ số chia hết cho 10 và $5$ số chia hết cho 20. Vậy $P = \\dfrac{25 + 10 - 5}{100} = 0{,}3$.'),
          sa('g11-oc8-d1-sa6', 'Một hạt giống có xác suất nảy mầm là $0{,}8$. Gieo độc lập $3$ hạt giống loại đó. Tính xác suất để có ít nhất $2$ hạt giống nảy mầm (viết dưới dạng số thập phân).', 0.896, 'Có đúng 2 hạt nảy mầm hoặc cả 3 hạt nảy mầm: $P = C_3^2 (0{,}8)^2 (0{,}2) + (0{,}8)^3 = 0{,}384 + 0{,}512 = 0{,}896$.')
        ]
      ),
      makeLessonExam(
        'g11-ontap-c8-de-2',
        'Đề ôn số 2 — Ôn tập cuối chương VIII',
        'Đề ôn tập tổng hợp Chương VIII số 2 nâng cao kỹ năng giải toán xác suất tổng hợp.',
        [
          mc('g11-oc8-d2-mc1', 'Cho hai biến cố $A$ và $B$ độc lập với nhau, biết $P(A) = 0{,}7$ và $P(AB) = 0{,}21$. Khi đó $P(B)$ bằng:', ['$0{,}3$', '$0{,}49$', '$0{,}147$', '$0{,}91$'], 0, 'Vì $A$ và $B$ độc lập nên $P(B) = \\dfrac{P(AB)}{P(A)} = \\dfrac{0{,}21}{0{,}7} = 0{,}3$.'),
          mc('g11-oc8-d2-mc2', 'Với $A, B$ độc lập có $P(A) = 0{,}7$ và $P(B) = 0{,}3$, xác suất $P(\\overline{A} \\cup \\overline{B})$ bằng:', ['$0{,}79$', '$0{,}21$', '$0{,}91$', '$0{,}09$'], 0, 'Biến cố $\\overline{A} \\cup \\overline{B}$ là biến cố đối của $AB$, nên $P(\\overline{A} \\cup \\overline{B}) = 1 - P(AB) = 1 - 0{,}21 = 0{,}79$.'),
          mc('g11-oc8-d2-mc3', 'Một hộp chứa 4 quả cầu xanh và 5 quả cầu đỏ. Lấy ngẫu nhiên lần lượt 2 quả cầu (lần 1 lấy 1 quả, có hoàn lại rồi lấy tiếp quả thứ 2). Xác suất để 2 quả cầu lấy ra có cùng màu là:', ['$\\dfrac{41}{81}$', '$\\dfrac{40}{81}$', '$\\dfrac{4}{9}$', '$\\dfrac{5}{9}$'], 0, 'Cùng xanh hoặc cùng đỏ: $P = \\left(\\dfrac{4}{9}\\right)^2 + \\left(\\dfrac{5}{9}\\right)^2 = \\dfrac{16 + 25}{81} = \\dfrac{41}{81}$.'),
          mc('g11-oc8-d2-mc4', 'Một hộp chứa 4 quả cầu xanh và 5 quả cầu đỏ. Lấy ngẫu nhiên đồng thời 2 quả cầu (không hoàn lại). Xác suất để 2 quả cầu lấy ra có cùng màu là:', ['$\\dfrac{4}{9}$', '$\\dfrac{5}{9}$', '$\\dfrac{41}{81}$', '$\\dfrac{1}{2}$'], 0, 'Cùng xanh hoặc cùng đỏ: $P = \\dfrac{C_4^2 + C_5^2}{C_9^2} = \\dfrac{6 + 10}{36} = \\dfrac{16}{36} = \\dfrac{4}{9}$.'),
          mc('g11-oc8-d2-mc5', 'Trong một vùng dân cư, tỉ lệ người mắc bệnh tim là $8\\%$, mắc bệnh huyết áp là $12\\%$ và mắc cả hai bệnh là $5\\%$. Chọn ngẫu nhiên một người trong vùng. Xác suất để người đó mắc bệnh tim hoặc bệnh huyết áp là:', ['$15\\%$', '$20\\%$', '$25\\%$', '$10\\%$'], 0, '$P(A \\cup B) = 8\\% + 12\\% - 5\\% = 15\\%$.'),
          mc('g11-oc8-d2-mc6', 'Ba học sinh độc lập giải một bài toán khó với xác suất giải được lần lượt là $0{,}4$; $0{,}5$ và $0{,}6$. Xác suất để không có học sinh nào giải được bài toán đó là:', ['$0{,}12$', '$0{,}88$', '$0{,}15$', '$0{,}24$'], 0, '$P(\\overline{A}\\,\\overline{B}\\,\\overline{C}) = (1 - 0{,}4)(1 - 0{,}5)(1 - 0{,}6) = 0{,}6 \\cdot 0{,}5 \\cdot 0{,}4 = 0{,}12$.'),
          mc('g11-oc8-d2-mc7', 'Với ba học sinh giải toán ở câu trên ($0{,}4$; $0{,}5$; $0{,}6$), xác suất để bài toán được giải (có ít nhất một học sinh giải được) là:', ['$0{,}88$', '$0{,}12$', '$0{,}76$', '$0{,}85$'], 0, '$P = 1 - 0{,}12 = 0{,}88$.'),
          mc('g11-oc8-d2-mc8', 'Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất để tổng số chấm xuất hiện trên hai con xúc xắc bằng 7 hoặc bằng 11 là:', ['$\\dfrac{2}{9}$', '$\\dfrac{1}{6}$', '$\\dfrac{1}{18}$', '$\\dfrac{5}{18}$'], 0, 'Biến cố $A$: "Tổng bằng 7" có 6 kết quả; $B$: "Tổng bằng 11" có 2 kết quả ($(5;6), (6;5)$). $A, B$ xung khắc nên $P(A \\cup B) = \\dfrac{6 + 2}{36} = \\dfrac{8}{36} = \\dfrac{2}{9}$.'),
          mc('g11-oc8-d2-mc9', 'Một tổ gồm 7 nam và 3 nữ. Chọn ngẫu nhiên 2 người. Xác suất để 2 người được chọn có ít nhất 1 nữ là:', ['$\\dfrac{8}{15}$', '$\\dfrac{7}{15}$', '$\\dfrac{1}{15}$', '$\\dfrac{7}{10}$'], 0, 'Biến cố đối là cả 2 người đều nam: $P(\\overline{A}) = \\dfrac{C_7^2}{C_{10}^2} = \\dfrac{21}{45} = \\dfrac{7}{15} \\Rightarrow P(A) = 1 - \\dfrac{7}{15} = \\dfrac{8}{15}$.'),
          mc('g11-oc8-d2-mc10', 'Hai trạm phát sóng A và B hoạt động độc lập với xác suất phát sóng tốt lần lượt là $0{,}9$ và $0{,}85$. Xác suất để chỉ có đúng một trạm phát sóng tốt là:', ['$0{,}22$', '$0{,}765$', '$0{,}985$', '$0{,}015$'], 0, '$P = 0{,}9 \\cdot 0{,}15 + 0{,}1 \\cdot 0{,}85 = 0{,}135 + 0{,}085 = 0{,}22$.'),
          mc('g11-oc8-d2-mc11', 'Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}5$, $P(B) = 0{,}6$ và $P(AB) = 0{,}2$. Xác suất $P(\\overline{A}\\,\\overline{B})$ bằng:', ['$0{,}1$', '$0{,}9$', '$0{,}2$', '$0{,}3$'], 0, '$P(A \\cup B) = 0{,}5 + 0{,}6 - 0{,}2 = 0{,}9 \\Rightarrow P(\\overline{A}\\,\\overline{B}) = 1 - P(A \\cup B) = 1 - 0{,}9 = 0{,}1$.'),
          mc('g11-oc8-d2-mc12', 'Gieo một con xúc xắc cân đối và đồng chất $n$ lần độc lập. Để xác suất xuất hiện mặt 6 chấm ít nhất một lần lớn hơn $0{,}5$ thì số lần gieo $n$ nhỏ nhất là:', ['$4$', '$3$', '$5$', '$2$'], 0, 'Ta có $1 - \\left(\\dfrac{5}{6}\\right)^n > 0{,}5 \\iff \\left(\\dfrac{5}{6}\\right)^n < 0{,}5$. Với $n = 3: (5/6)^3 \\approx 0{,}5787$; với $n = 4: (5/6)^4 \\approx 0{,}4823 < 0{,}5$. Vậy $n = 4$.'),
          tf('g11-oc8-d2-tf1', 'Một chiếc máy có hai bộ phận A và B hoạt động độc lập. Xác suất trong một năm bộ phận A bị hỏng là $0{,}15$, bộ phận B bị hỏng là $0{,}20$.', [
            'Xác suất cả hai bộ phận đều bị hỏng trong năm là $0{,}03$.',
            'Xác suất cả hai bộ phận đều hoạt động tốt trong năm là $0{,}68$.',
            'Xác suất có ít nhất một bộ phận bị hỏng trong năm là $0{,}32$.',
            'Xác suất chỉ có đúng một bộ phận bị hỏng trong năm là $0{,}29$.'
          ], [true, true, true, true], 'a) $0{,}15 \\cdot 0{,}20 = 0{,}03$. b) $0{,}85 \\cdot 0{,}80 = 0{,}68$. c) $1 - 0{,}68 = 0{,}32$. d) $0{,}32 - 0{,}03 = 0{,}29$.'),
          tf('g11-oc8-d2-tf2', 'Chọn ngẫu nhiên một số tự nhiên từ $1$ đến $24$. Gọi $A$ là biến cố "Số được chọn chia hết cho 3", $B$ là biến cố "Số được chọn chia hết cho 4".', [
            '$P(A) = \\dfrac{8}{24} = \\dfrac{1}{3}$ và $P(B) = \\dfrac{6}{24} = \\dfrac{1}{4}$.',
            'Biến cố giao $AB$ là "Số được chọn chia hết cho 12" và có $P(AB) = \\dfrac{1}{12}$.',
            'Hai biến cố $A$ và $B$ độc lập với nhau.',
            'Xác suất số được chọn chia hết cho 3 hoặc chia hết cho 4 là $\\dfrac{1}{2}$.'
          ], [true, true, true, true], 'c) $P(A)P(B) = \\dfrac{1}{3} \\cdot \\dfrac{1}{4} = \\dfrac{1}{12} = P(AB)$ nên $A, B$ độc lập. d) $P(A \\cup B) = \\dfrac{1}{3} + \\dfrac{1}{4} - \\dfrac{1}{12} = \\dfrac{1}{2}$.'),
          tf('g11-oc8-d2-tf3', 'Một hộp có 10 sản phẩm gồm 7 chính phẩm và 3 phế phẩm. Lấy ngẫu nhiên đồng thời 2 sản phẩm để kiểm tra.', [
            'Số phần tử của không gian mẫu là $45$.',
            'Xác suất lấy được cả 2 chính phẩm là $\\dfrac{7}{15}$.',
            'Xác suất lấy được cả 2 phế phẩm là $\\dfrac{1}{15}$.',
            'Xác suất lấy được ít nhất 1 chính phẩm là $\\dfrac{14}{15}$.'
          ], [true, true, true, true], 'a) $C_{10}^2 = 45$. b) $\\dfrac{C_7^2}{45} = \\dfrac{21}{45} = \\dfrac{7}{15}$. c) $\\dfrac{C_3^2}{45} = \\dfrac{3}{45} = \\dfrac{1}{15}$. d) $1 - \\dfrac{1}{15} = \\dfrac{14}{15}$.'),
          tf('g11-oc8-d2-tf4', 'Cho hai biến cố $A$ và $B$ biết $P(A) = 0{,}6$, $P(B) = 0{,}5$ và $P(A \\cup B) = 0{,}8$.', [
            '$P(AB) = 0{,}3$.',
            'Hai biến cố $A$ và $B$ độc lập với nhau.',
            '$P(A\\overline{B}) = 0{,}3$.',
            '$P(\\overline{A}\\,\\overline{B}) = 0{,}2$.'
          ], [true, true, true, true], 'a) $0{,}6 + 0{,}5 - 0{,}8 = 0{,}3$. b) $P(A)P(B) = 0{,}3 = P(AB)$ nên $A, B$ độc lập. c) $0{,}6 - 0{,}3 = 0{,}3$. d) $1 - 0{,}8 = 0{,}2$.'),
          sa('g11-oc8-d2-sa1', 'Cho hai biến cố độc lập $A$ và $B$ với $P(\\overline{A}) = 0{,}3$ và $P(\\overline{B}) = 0{,}4$. Tính $P(AB)$ (viết dưới dạng số thập phân).', 0.42, '$P(A) = 0{,}7, P(B) = 0{,}6 \\Rightarrow P(AB) = 0{,}7 \\cdot 0{,}6 = 0{,}42$.'),
          sa('g11-oc8-d2-sa2', 'Với hai biến cố độc lập ở câu trên ($P(\\overline{A}) = 0{,}3, P(\\overline{B}) = 0{,}4$), tính $P(A \\cup B)$ (viết dưới dạng số thập phân).', 0.88, '$P(A \\cup B) = 1 - P(\\overline{A})P(\\overline{B}) = 1 - 0{,}3 \\cdot 0{,}4 = 0{,}88$.'),
          sa('g11-oc8-d2-sa3', 'Một lớp có 50 học sinh, trong đó 35 em đạt điểm giỏi môn Toán, 30 em đạt điểm giỏi môn Lý và 20 em đạt điểm giỏi cả hai môn. Chọn ngẫu nhiên 1 học sinh. Tính xác suất để học sinh đó đạt điểm giỏi ít nhất một trong hai môn (viết dưới dạng số thập phân).', 0.9, '$P(A \\cup B) = \\dfrac{35 + 30 - 20}{50} = \\dfrac{45}{50} = 0{,}9$.'),
          sa('g11-oc8-d2-sa4', 'Ba xạ thủ độc lập cùng bắn vào bia (mỗi người 1 viên) với xác suất trúng lần lượt là $0{,}6$; $0{,}7$ và $0{,}8$. Tính xác suất để có ít nhất hai xạ thủ bắn trúng bia (làm tròn đến hàng phần nghìn).', 0.788, 'Trúng đúng 2 người hoặc cả 3 người: $P = (0{,}6\\cdot 0{,}7\\cdot 0{,}2 + 0{,}6\\cdot 0{,}3\\cdot 0{,}8 + 0{,}4\\cdot 0{,}7\\cdot 0{,}8) + 0{,}6\\cdot 0{,}7\\cdot 0{,}8 = (0{,}084 + 0{,}144 + 0{,}224) + 0{,}336 = 0{,}788$.'),
          sa('g11-oc8-d2-sa5', 'Một hộp có 5 bi đỏ, 4 bi xanh và 3 bi vàng. Lấy ngẫu nhiên đồng thời 2 viên bi. Tính xác suất để 2 viên bi lấy ra khác màu (làm tròn đến hàng phần trăm).', 0.71, 'Số cách lấy 2 bi cùng màu là $C_5^2 + C_4^2 + C_3^2 = 10 + 6 + 3 = 19$ trên $C_{12}^2 = 66$. Vậy xác suất lấy 2 bi khác màu là $1 - \\dfrac{19}{66} = \\dfrac{47}{66} \\approx 0{,}71$.'),
          sa('g11-oc8-d2-sa6', 'Gieo một đồng xu cân đối và một con xúc xắc cân đối một cách độc lập. Tính xác suất để đồng xu xuất hiện mặt ngửa hoặc con xúc xắc xuất hiện mặt chia hết cho 3 (làm tròn đến hàng phần trăm).', 0.67, '$P(A) = \\dfrac{1}{2}, P(B) = \\dfrac{2}{6} = \\dfrac{1}{3}$. Vì $A, B$ độc lập nên $P(A \\cup B) = \\dfrac{1}{2} + \\dfrac{1}{3} - \\dfrac{1}{6} = \\dfrac{2}{3} \\approx 0{,}67$.')
        ]
      )
    ]
  }
], 'g11-c8', 'CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT');

