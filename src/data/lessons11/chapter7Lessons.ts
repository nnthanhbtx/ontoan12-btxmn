import { LessonInfo } from '../lessons/types';
import { mc, tf, sa, makeLessonExam, normalizeG11Lessons } from '../lessons/helpers';

export const G11_CHAPTER_7_LESSONS: LessonInfo[] = normalizeG11Lessons([
  // =========================================================================
  // BÀI 22. HAI ĐƯỜNG THẲNG VUÔNG GÓC
  // =========================================================================
  {
    id: 'g11-bai-22',
    chapterId: 'g11-c7',
    title: 'Bài 22. Hai đường thẳng vuông góc',
    description: 'Góc giữa hai đường thẳng trong không gian, định nghĩa và tính chất hai đường thẳng vuông góc.',
    pageRange: 'Trang 27 – 30 (Tập 2)',
    keyTopics: [
      'Góc giữa hai đường thẳng $a$ và $b$ trong không gian: $(a, b) = (a\', b\')$ với $a\' \\parallel a, b\' \\parallel b$ cùng đi qua điểm $O$, $0^\\circ \\le (a, b) \\le 90^\\circ$',
      'Hai đường thẳng vuông góc: $a \\perp b \\iff (a, b) = 90^\\circ$ (có thể cắt nhau hoặc chéo nhau)',
      'Tính chất: Nếu $a \\parallel b$ và $c \\perp a$ thì $c \\perp b$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-22-de-1',
        'Đề ôn số 1 — Bài 22. Hai đường thẳng vuông góc',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 22 (trang 27–30 Tập 2).',
        [
          mc('g11-b22-d1-mc1', 'Góc giữa hai đường thẳng bất kì trong không gian có số đo $\\alpha$ thỏa mãn điều kiện nào?', ['$0^\\circ \\le \\alpha \\le 180^\\circ$', '$0^\\circ < \\alpha < 90^\\circ$', '$0^\\circ \\le \\alpha \\le 90^\\circ$', '$0^\\circ \\le \\alpha < 180^\\circ$'], 2, 'Theo định nghĩa SGK trang 27: Góc giữa hai đường thẳng trong không gian không vượt quá $90^\\circ$, tức $0^\\circ \\le \\alpha \\le 90^\\circ$.'),
          mc('g11-b22-d1-mc2', 'Hai đường thẳng vuông góc với nhau trong không gian là hai đường thẳng:', ['Cắt nhau và tạo thành góc $90^\\circ$', 'Chéo nhau và tạo thành góc $90^\\circ$', 'Có góc giữa chúng bằng $90^\\circ$ (có thể cắt nhau hoặc chéo nhau)', 'Cùng nằm trong một mặt phẳng và vuông góc'], 2, 'Hai đường thẳng vuông góc trong không gian có góc giữa chúng bằng $90^\\circ$, chúng có thể cắt nhau hoặc chéo nhau.'),
          mc('g11-b22-d1-mc3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $AB$ và $B\'C\'$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Vì $B\'C\' \\parallel BC$ nên $(AB, B\'C\') = (AB, BC) = 90^\\circ$.'),
          mc('g11-b22-d1-mc4', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $AC$ và $B\'D\'$ bằng:', ['$90^\\circ$', '$60^\\circ$', '$45^\\circ$', '$0^\\circ$'], 0, 'Vì $B\'D\' \\parallel BD$ nên $(AC, B\'D\') = (AC, BD) = 90^\\circ$ (hai đường chéo hình vuông $ABCD$).'),
          mc('g11-b22-d1-mc5', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $AB\'$ và $BC\'$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Vì $AB\' \\parallel DC\'$ nên $(AB\', BC\') = (DC\', BC\') = \\widehat{BC\'D}$. Tam giác $BC\'D$ có ba cạnh đều là đường chéo các mặt hình vuông bằng nhau nên là tam giác đều, suy ra góc bằng $60^\\circ$.'),
          mc('g11-b22-d1-mc6', 'Cho tứ diện đều $ABCD$. Góc giữa hai đường thẳng $AB$ và $CD$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Trong tứ diện đều $ABCD$, các cặp cạnh đối diện đôi một vuông góc với nhau nên $(AB, CD) = 90^\\circ$.'),
          mc('g11-b22-d1-mc7', 'Cho hình chóp $S.ABC$ có $SA = SB = SC = AB = AC = a$ và $BC = a\\sqrt{2}$. Góc giữa hai đường thẳng $AB$ và $SC$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Gọi $M, N, P$ lần lượt là trung điểm $BC, SB, SA$. Hoặc dùng định lí côsin/tích vô hướng: $\\triangle ABC$ và $\\triangle SBC$ vuông cân tại $A$ và $S$. Tính được $\\cos(AB, SC) = \\dfrac{1}{2} \\Rightarrow (AB, SC) = 60^\\circ$.'),
          mc('g11-b22-d1-mc8', 'Trong không gian, cho ba đường thẳng $a, b, c$. Khẳng định nào sau đây ĐÚNG?', ['Nếu $a \\perp b$ và $b \\perp c$ thì $a \\parallel c$', 'Nếu $a \\perp b$ và $b \\perp c$ thì $a \\perp c$', 'Nếu $a \\parallel b$ và $c \\perp a$ thì $c \\perp b$', 'Nếu $a$ và $b$ cùng tạo với $c$ góc $60^\\circ$ thì $a \\parallel b$'], 2, 'Tính chất SGK trang 29: Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó vuông góc với đường thẳng còn lại.'),
          mc('g11-b22-d1-mc9', 'Cho hình lăng trụ tam giác đều $ABC.A\'B\'C\'$ có tất cả các cạnh đều bằng $a$. Góc giữa hai đường thẳng $AB$ và $B\'C\'$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Vì $B\'C\' \\parallel BC$ nên $(AB, B\'C\') = (AB, BC) = \\widehat{ABC} = 60^\\circ$ (do $\\triangle ABC$ đều).'),
          mc('g11-b22-d1-mc10', 'Cho tứ diện $ABCD$ có $AB = CD = 2a$. Gọi $M, N$ lần lượt là trung điểm của $BC$ và $AD$, biết $MN = a\\sqrt{3}$. Góc giữa hai đường thẳng $AB$ và $CD$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Gọi $P$ là trung điểm $AC$. Khi đó $PM \\parallel AB, PM = a$ và $PN \\parallel CD, PN = a$. Trong $\\triangle PMN$: $\\cos \\widehat{MPN} = \\dfrac{a^2 + a^2 - 3a^2}{2a^2} = -\\dfrac{1}{2} \\Rightarrow \\widehat{MPN} = 120^\\circ \\Rightarrow (AB, CD) = 180^\\circ - 120^\\circ = 60^\\circ$.'),
          mc('g11-b22-d1-mc11', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = a, AD = a\\sqrt{3}$. Góc giữa hai đường thẳng $A\'C\'$ và $AD$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 0, 'Vì $A\'C\' \\parallel AC$ nên $(A\'C\', AD) = \\widehat{CAD}$. Trong $\\triangle ACD$ vuông tại $D$: $\\tan \\widehat{CAD} = \\dfrac{CD}{AD} = \\dfrac{a}{a\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\widehat{CAD} = 30^\\circ$.'),
          mc('g11-b22-d1-mc12', 'Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $a$. Góc giữa hai đường thẳng $SA$ và $CD$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Vì $CD \\parallel AB$ nên $(SA, CD) = (SA, AB) = \\widehat{SAB}$. Do $\\triangle SAB$ đều cạnh $a$ nên $\\widehat{SAB} = 60^\\circ$.'),
          tf('g11-b22-d1-tf1', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Xét tính đúng sai của các khẳng định sau:', [
            'Góc giữa hai đường thẳng $AA\'$ và $BC$ bằng $90^\\circ$.',
            'Góc giữa hai đường thẳng $A\'B$ và $B\'C$ bằng $60^\\circ$.',
            'Hai đường thẳng $AC$ và $A\'B$ vuông góc với nhau.',
            'Góc giữa hai đường thẳng $AC\'$ và $B\'D\'$ bằng $90^\\circ$.'
          ], [true, true, false, true], 'a) Đúng vì $AA\' \\perp (ABCD)$. b) Đúng vì $A\'B \\parallel D\'C$ và $\\triangle B\'CD\'$ đều. c) Sai vì $(AC, A\'B) = 60^\\circ$. d) Đúng vì $B\'D\' \\perp (ACC\'A\') \\Rightarrow B\'D\' \\perp AC\'$.'),
          tf('g11-b22-d1-tf2', 'Cho tứ diện $ABCD$ có $AB \\perp CD$ và $AB = 4, CD = 6$. Gọi $M, N, P, Q$ lần lượt là trung điểm của $AC, BC, BD, AD$.', [
            'Tứ giác $MNPQ$ là hình chữ nhật.',
            'Độ dài đoạn thẳng $MN$ bằng $3$.',
            'Độ dài đường chéo $MP$ bằng $\\sqrt{13}$.',
            'Diện tích tứ giác $MNPQ$ bằng $12$.'
          ], [true, false, true, false], 'a) Đúng vì $MN \\parallel PQ \\parallel AB$ và $NP \\parallel MQ \\parallel CD$, mà $AB \\perp CD$ nên $MN \\perp NP$. b) Sai vì $MN = \\dfrac{AB}{2} = 2$. c) Đúng vì $NP = \\dfrac{CD}{2} = 3 \\Rightarrow MP = \\sqrt{2^2 + 3^2} = \\sqrt{13}$. d) Sai vì $S = 2 \\cdot 3 = 6$.'),
          tf('g11-b22-d1-tf3', 'Xét các mệnh đề về quan hệ vuông góc giữa các đường thẳng trong không gian:', [
            'Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song với nhau.',
            'Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia.',
            'Hai đường thẳng vuông góc với nhau thì không có điểm chung.',
            'Nếu hai đường thẳng $a$ và $b$ song song hoặc trùng nhau thì góc giữa chúng bằng $0^\\circ$.'
          ], [false, true, false, true], 'a) Sai trong không gian (chúng có thể cắt nhau, song song hoặc chéo nhau). b) Đúng. c) Sai (có thể cắt nhau). d) Đúng.'),
          tf('g11-b22-d1-tf4', 'Cho tứ diện đều $ABCD$ cạnh $a$. Gọi $M$ là trung điểm của $CD$.', [
            '$AB \\perp BM$ và $AB \\perp AM$ là sai, nhưng $CD \\perp AM$ và $CD \\perp BM$ là đúng.',
            'Góc giữa hai đường thẳng $AB$ và $CD$ bằng $90^\\circ$.',
            'Giá trị $\\cos(AB, DM) = 0$.',
            'Góc giữa hai đường thẳng $AC$ và $BM$ có côsin bằng $\\dfrac{\\sqrt{3}}{6}$.'
          ], [true, true, true, true], 'a) Đúng vì $\\triangle ACD, \\triangle BCD$ đều nên $AM \\perp CD, BM \\perp CD$. b, c) Đúng vì $AB \\perp CD$. d) Gọi $N$ là trung điểm $AD$, $MN \\parallel AC, MN = \\dfrac{a}{2}, BM = BN = \\dfrac{a\\sqrt{3}}{2}$, định lí côsin trong $\\triangle BMN$ cho $\\cos \\widehat{BMN} = \\dfrac{\\sqrt{3}}{6}$.'),
          sa('g11-b22-d1-sa1', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Số đo góc giữa hai đường thẳng $A\'C\'$ và $B\'C$ bằng bao nhiêu độ?', 60, 'Vì $A\'C\' \\parallel AC$ nên $(A\'C\', B\'C) = (AC, B\'C) = \\widehat{ACB\'}$. Tam giác $ACB\'$ đều nên góc bằng $60^\\circ$.'),
          sa('g11-b22-d1-sa2', 'Cho tứ diện $ABCD$ có $AB = CD = 6$. Gọi $M, N$ lần lượt là trung điểm của $BC$ và $AD$. Biết góc giữa hai đường thẳng $AB$ và $CD$ bằng $60^\\circ$ và độ dài $MN < 4$. Tính độ dài đoạn thẳng $MN$.', 3, 'Gọi $P$ là trung điểm $AC \\Rightarrow PM = PN = 3$. Góc $\\widehat{MPN}$ bằng $60^\\circ$ hoặc $120^\\circ$. Vì $MN < 4$ nên $\\widehat{MPN} = 60^\\circ \\Rightarrow \\triangle PMN$ đều cạnh $3 \\Rightarrow MN = 3$.'),
          sa('g11-b22-d1-sa3', 'Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$ và các cạnh bên đều bằng $a$. Số đo góc giữa hai đường thẳng $SB$ và $AD$ bằng bao nhiêu độ?', 60, 'Vì $AD \\parallel BC$ nên $(SB, AD) = (SB, BC) = \\widehat{SBC}$. Do $\\triangle SBC$ đều cạnh $a$ nên $\\widehat{SBC} = 60^\\circ$.'),
          sa('g11-b22-d1-sa4', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông cân tại $A$. Số đo góc giữa hai đường thẳng $BC$ và $A\'B\'$ bằng bao nhiêu độ?', 45, 'Vì $A\'B\' \\parallel AB$ nên $(BC, A\'B\') = (BC, AB) = \\widehat{ABC} = 45^\\circ$.'),
          sa('g11-b22-d1-sa5', 'Cho tứ diện $ABCD$ có $AB \\perp CD$, $AB = 6, CD = 8$. Gọi $M, N, P, Q$ lần lượt là trung điểm của $AC, BC, BD, AD$. Tính độ dài đường chéo $MP$ của tứ giác $MNPQ$.', 5, '$MNPQ$ là hình chữ nhật có $MN = \\dfrac{AB}{2} = 3, NP = \\dfrac{CD}{2} = 4 \\Rightarrow MP = \\sqrt{3^2 + 4^2} = 5$.'),
          sa('g11-b22-d1-sa6', 'Cho hình hộp $ABCD.A\'B\'C\'D\'$ có tất cả các mặt đều là hình thoi cạnh $a$ và $\\widehat{BAD} = \\widehat{BAA\'} = \\widehat{DAA\'} = 60^\\circ$. Số đo góc giữa hai đường thẳng $AA\'$ và $BD$ bằng bao nhiêu độ?', 90, 'Vì $AB = AD = AA\'$ và các góc tại $A$ bằng nhau nên hình chiếu của $A$ lên $(A\'BD)$ là tâm $\\triangle A\'BD$, suy ra $AA\' \\perp BD$, góc bằng $90^\\circ$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-22-de-2',
        'Đề ôn số 2 — Bài 22. Hai đường thẳng vuông góc',
        'Đề ôn tập số 2 nâng cao kỹ năng tính góc giữa hai đường thẳng và chứng minh hai đường thẳng vuông góc.',
        [
          mc('g11-b22-d2-mc1', 'Nếu hai đường thẳng $a$ và $b$ song song với nhau thì góc giữa chúng bằng:', ['$0^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'], 0, 'Hai đường thẳng song song hoặc trùng nhau có góc giữa chúng bằng $0^\\circ$.'),
          mc('g11-b22-d2-mc2', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$. Đường thẳng $AA\'$ KHÔNG vuông góc với đường thẳng nào sau đây?', ['$AB$', '$CD$', '$B\'D\'$', '$A\'C$'], 3, '$AA\'$ vuông góc với mọi đường thẳng nằm trong hai mặt đáy $(ABCD)$ và $(A\'B\'C\'D\')$, nhưng $A\'C$ là đường chéo hình hộp nên $AA\'$ không vuông góc với $A\'C$.'),
          mc('g11-b22-d2-mc3', 'Cho hình chóp $S.ABC$ có $SA \\perp AB$, $SA \\perp AC$ và $MN$ là đường trung bình của tam giác $ABC$ ($M \\in AB, N \\in AC$). Góc giữa hai đường thẳng $SA$ và $MN$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Tính được $SA \\perp BC$ (hoặc dùng tích vô hướng $\\overrightarrow{SA} \\cdot \\overrightarrow{BC} = \\overrightarrow{SA} \\cdot (\\overrightarrow{AC} - \\overrightarrow{AB}) = 0$), mà $MN \\parallel BC$ nên $SA \\perp MN$.'),
          mc('g11-b22-d2-mc4', 'Cho tứ diện đều $ABCD$ cạnh $a$. Gọi $I, J$ lần lượt là trung điểm của $AC$ và $BC$. Góc giữa hai đường thẳng $IJ$ và $CD$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Vì $IJ$ là đường trung bình $\\triangle ABC$ nên $IJ \\parallel AB$. Mà trong tứ diện đều $AB \\perp CD$ nên $IJ \\perp CD$, góc bằng $90^\\circ$.'),
          mc('g11-b22-d2-mc5', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Gọi $M, N$ lần lượt là trung điểm của $AD$ và $CD$. Góc giữa hai đường thẳng $MN$ và $B\'D\'$ bằng:', ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Vì $MN \\parallel AC$ và $B\'D\' \\parallel BD$, mà $AC \\perp BD$ nên $(MN, B\'D\') = (AC, BD) = 90^\\circ$.'),
          mc('g11-b22-d2-mc6', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $A\'D$ và $AC$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Vì $A\'D \\parallel B\'C$ nên $(A\'D, AC) = (B\'C, AC) = \\widehat{ACB\'} = 60^\\circ$ (do $\\triangle ACB\'$ đều).'),
          mc('g11-b22-d2-mc7', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc với nhau. Góc giữa hai đường thẳng $OA$ và $BC$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Ta có $\\overrightarrow{OA} \\cdot \\overrightarrow{BC} = \\overrightarrow{OA} \\cdot (\\overrightarrow{OC} - \\overrightarrow{OB}) = \\overrightarrow{OA}\\cdot\\overrightarrow{OC} - \\overrightarrow{OA}\\cdot\\overrightarrow{OB} = 0 \\Rightarrow OA \\perp BC$.'),
          mc('g11-b22-d2-mc8', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi tâm $O$ và $SA = SC$. Góc giữa hai đường thẳng $SO$ và $AC$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, 'Vì $\\triangle SAC$ cân tại $S$ và $O$ là trung điểm $AC$ nên $SO \\perp AC$, góc bằng $90^\\circ$.'),
          mc('g11-b22-d2-mc9', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có tất cả các cạnh đều bằng $a$. Góc giữa hai đường thẳng $AB\'$ và $CC\'$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Vì $CC\' \\parallel BB\'$ nên $(AB\', CC\') = (AB\', BB\') = \\widehat{AB\'B}$. Mặt bên $ABB\'A\'$ là hình vuông cạnh $a$ nên $\\widehat{AB\'B} = 45^\\circ$.'),
          mc('g11-b22-d2-mc10', 'Cho tứ diện $ABCD$ có $AB = AC = AD = a$, $\\widehat{BAC} = \\widehat{BAD} = 60^\\circ, \\widehat{CAD} = 90^\\circ$. Góc giữa hai đường thẳng $AB$ và $CD$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 3, '$\\overrightarrow{AB} \\cdot \\overrightarrow{CD} = \\overrightarrow{AB} \\cdot (\\overrightarrow{AD} - \\overrightarrow{AC}) = a^2 \\cos 60^\\circ - a^2 \\cos 60^\\circ = 0 \\Rightarrow AB \\perp CD$.'),
          mc('g11-b22-d2-mc11', 'Cho tứ diện đều $ABCD$ cạnh $a$. Gọi $M$ là trung điểm của $BC$. Giá trị của $\\cos(AB, DM)$ bằng:', ['$\\dfrac{\\sqrt{3}}{6}$', '$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$'], 0, 'Gọi $N$ là trung điểm $AC \\Rightarrow MN \\parallel AB, MN = \\dfrac{a}{2}, DM = DN = \\dfrac{a\\sqrt{3}}{2}$. Trong $\\triangle DMN$: $\\cos \\widehat{DMN} = \\dfrac{MN/2}{DM} = \\dfrac{a/4}{a\\sqrt{3}/2} = \\dfrac{1}{2\\sqrt{3}} = \\dfrac{\\sqrt{3}}{6}$.'),
          mc('g11-b22-d2-mc12', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = a, AD = a\\sqrt{3}$. Cạnh bên $SA = a$ và $SA \\perp AD$. Góc giữa hai đường thẳng $SD$ và $BC$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 0, 'Vì $BC \\parallel AD$ nên $(SD, BC) = (SD, AD) = \\widehat{SDA}$. Trong $\\triangle SAD$ vuông tại $A$: $\\tan \\widehat{SDA} = \\dfrac{SA}{AD} = \\dfrac{a}{a\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\widehat{SDA} = 30^\\circ$.'),
          tf('g11-b22-d2-tf1', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = a$. Gọi $M$ là trung điểm của $AB$.', [
            '$OM \\perp AB$ và $CM \\perp AB$.',
            'Góc giữa hai đường thẳng $OA$ và $BC$ bằng $90^\\circ$.',
            'Tam giác $ABC$ là tam giác đều cạnh $a\\sqrt{2}$.',
            'Góc giữa hai đường thẳng $OM$ và $BC$ bằng $60^\\circ$.'
          ], [true, true, true, true], 'a) Đúng vì $\\triangle OAB$ và $\\triangle CAB$ cân tại $O$ và $C$. b) Đúng. c) Đúng vì $AB = BC = CA = a\\sqrt{2}$. d) Gọi $N$ là trung điểm $AC \\Rightarrow MN \\parallel BC$, $\\triangle OMN$ đều cạnh $\\dfrac{a\\sqrt{2}}{2}$ nên $(OM, BC) = \\widehat{OMN} = 60^\\circ$.'),
          tf('g11-b22-d2-tf2', 'Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $a$. Gọi $O$ là tâm của đáy $ABCD$.', [
            'Góc giữa hai đường thẳng $SA$ và $BC$ bằng $60^\\circ$.',
            'Hai đường thẳng $SO$ và $BD$ vuông góc với nhau.',
            'Hai đường thẳng $SB$ và $AC$ vuông góc với nhau.',
            'Góc giữa hai đường thẳng $SA$ và $SC$ bằng $60^\\circ$.'
          ], [true, true, true, false], 'a) Đúng vì $BC \\parallel AD$ và $\\triangle SAD$ đều. b) Đúng vì $\\triangle SBD$ cân tại $S$. c) Đúng vì $AC \\perp BD, AC \\perp SO$. d) Sai vì $AC = a\\sqrt{2}, SA = SC = a \\Rightarrow SA^2 + SC^2 = AC^2 \\Rightarrow (SA, SC) = 90^\\circ$.'),
          tf('g11-b22-d2-tf3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Gọi $M, N, P$ lần lượt là trung điểm của $AB, BC, C\'D\'$.', [
            'Đường thẳng $MN$ vuông góc với đường thẳng $B\'D\'$.',
            'Góc giữa hai đường thẳng $MN$ và $A\'D\'$ bằng $45^\\circ$.',
            'Góc giữa hai đường thẳng $MP$ và $AA\'$ bằng $90^\\circ$.',
            'Góc giữa hai đường thẳng $A\'B$ và $AD\'$ bằng $60^\\circ$.'
          ], [true, true, false, true], 'a) Đúng vì $MN \\parallel AC \\perp B\'D\'$. b) Đúng vì $(MN, A\'D\') = (AC, AD) = 45^\\circ$. c) Sai. d) Đúng vì $AD\' \\parallel BC\'$ và $\\triangle A\'BC\'$ đều.'),
          tf('g11-b22-d2-tf4', 'Cho tứ diện $ABCD$ có $AB = CD = 2a$, $M$ và $N$ lần lượt là trung điểm của $AD$ và $BC$.', [
            'Nếu $MN = a\\sqrt{2}$ thì hai đường thẳng $AB$ và $CD$ vuông góc với nhau.',
            'Nếu $MN = a\\sqrt{3}$ thì góc giữa hai đường thẳng $AB$ và $CD$ bằng $60^\\circ$.',
            'Nếu $MN = a$ thì góc giữa hai đường thẳng $AB$ và $CD$ bằng $30^\\circ$.',
            'Độ dài đoạn thẳng $MN$ luôn thỏa mãn $MN \\le 2a$.'
          ], [true, true, false, true], 'Gọi $P$ là trung điểm $AC \\Rightarrow PM = PN = a$. a) $MN = a\\sqrt{2} \\Rightarrow \\triangle PMN$ vuông tại $P \\Rightarrow (AB, CD) = 90^\\circ$. b) Đúng. c) Nếu $MN = a$ thì $\\triangle PMN$ đều $\\Rightarrow \\widehat{MPN} = 60^\\circ \\Rightarrow (AB, CD) = 60^\\circ$. d) Đúng vì $MN \\le PM + PN = 2a$.'),
          sa('g11-b22-d2-sa1', 'Cho tứ diện đều $ABCD$. Số đo góc giữa hai đường thẳng $AC$ và $BD$ bằng bao nhiêu độ?', 90, 'Trong tứ diện đều, các cặp cạnh đối diện vuông góc với nhau nên $(AC, BD) = 90^\\circ$.'),
          sa('g11-b22-d2-sa2', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Số đo góc giữa hai đường thẳng $AD\'$ và $BD$ bằng bao nhiêu độ?', 60, 'Vì $AD\' \\parallel BC\'$ nên $(AD\', BD) = (BC\', BD) = \\widehat{DBC\'} = 60^\\circ$ (do $\\triangle DBC\'$ đều).'),
          sa('g11-b22-d2-sa3', 'Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $a$, các cạnh bên đều bằng $a$. Số đo góc giữa hai đường thẳng $SA$ và $SC$ bằng bao nhiêu độ?', 90, 'Ta có $AC = a\\sqrt{2}$ và $SA = SC = a \\Rightarrow SA^2 + SC^2 = AC^2 \\Rightarrow \\triangle SAC$ vuông tại $S$, nên $(SA, SC) = 90^\\circ$.'),
          sa('g11-b22-d2-sa4', 'Cho tứ diện $ABCD$ có $AB = CD = 8$, $M$ và $N$ lần lượt là trung điểm của $BC$ và $AD$. Biết $AB \\perp CD$, tính độ dài đoạn thẳng $MN$ (làm tròn đến hàng phần trăm).', 5.66, 'Gọi $P$ là trung điểm $AC \\Rightarrow PM = PN = 4$ và $PM \\perp PN \\Rightarrow MN = 4\\sqrt{2} \\approx 5,66$.'),
          sa('g11-b22-d2-sa5', 'Cho hình lăng trụ tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy bằng $a$ và cạnh bên bằng $a$. Số đo góc giữa hai đường thẳng $AB\'$ và $BC\'$ có giá trị $\\cos \\alpha = \\dfrac{1}{k}$. Tìm $k$.', 4, 'Dùng tích vô hướng hoặc dựng đường song song: $AB\' = BC\' = a\\sqrt{2}$, tính được $\\cos(AB\', BC\') = \\dfrac{1}{4} \\Rightarrow k = 4$.'),
          sa('g11-b22-d2-sa6', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 3, AD = 4, AA\' = 5$. Số đo góc giữa hai đường thẳng $AC$ và $A\'C\'$ bằng bao nhiêu độ?', 0, 'Vì $AC \\parallel A\'C\'$ nên góc giữa chúng bằng $0^\\circ$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 23. ĐƯỜNG THẲNG VUÔNG GÓC VỚI MẶT PHẲNG
  // =========================================================================
  {
    id: 'g11-bai-23',
    chapterId: 'g11-c7',
    title: 'Bài 23. Đường thẳng vuông góc với mặt phẳng',
    description: 'Định nghĩa, điều kiện để đường thẳng vuông góc với mặt phẳng, tính chất và liên hệ giữa quan hệ song song với quan hệ vuông góc.',
    pageRange: 'Trang 31 – 37 (Tập 2)',
    keyTopics: [
      'Định nghĩa: $d \\perp (P) \\iff d \\perp a$ với mọi đường thẳng $a \\subset (P)$',
      'Định lí (Điều kiện): Nếu $d$ vuông góc với hai đường thẳng cắt nhau nằm trong $(P)$ thì $d \\perp (P)$',
      'Tính chất mặt phẳng trung trực và liên hệ giữa tính song song và tính vuông góc của đường thẳng và mặt phẳng'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-23-de-1',
        'Đề ôn số 1 — Bài 23. Đường thẳng vuông góc với mặt phẳng',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 23 (trang 31–37 Tập 2).',
        [
          mc('g11-b23-d1-mc1', 'Đường thẳng $d$ được gọi là vuông góc với mặt phẳng $(P)$ nếu:', ['$d$ vuông góc với một đường thẳng nằm trong $(P)$', '$d$ vuông góc với hai đường thẳng song song nằm trong $(P)$', '$d$ vuông góc với mọi đường thẳng nằm trong $(P)$', '$d$ cắt mặt phẳng $(P)$'], 2, 'Theo định nghĩa SGK trang 31: Đường thẳng $d$ vuông góc với mặt phẳng $(P)$ nếu $d$ vuông góc với mọi đường thẳng nằm trong $(P)$.'),
          mc('g11-b23-d1-mc2', 'Điều kiện đủ để đường thẳng $d$ vuông góc với mặt phẳng $(P)$ là:', ['$d$ vuông góc với một đường thẳng nằm trong $(P)$', '$d$ vuông góc với hai đường thẳng phân biệt nằm trong $(P)$', '$d$ vuông góc với hai đường thẳng cắt nhau cùng nằm trong $(P)$', '$d$ song song với một đường thẳng nằm trong $(P)$'], 2, 'Theo Định lí SGK trang 32: Nếu một đường thẳng vuông góc với hai đường thẳng cắt nhau thuộc cùng một mặt phẳng thì nó vuông góc với mặt phẳng đó.'),
          mc('g11-b23-d1-mc3', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$. Khẳng định nào sau đây ĐÚNG?', ['$SA \\perp BC$', '$SB \\perp BC$', '$SC \\perp AB$', '$AB \\perp BC$'], 0, 'Vì $SA \\perp (ABC)$ và $BC \\subset (ABC)$ nên $SA \\perp BC$.'),
          mc('g11-b23-d1-mc4', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$ và tam giác $ABC$ vuông tại $B$. Đường thẳng $BC$ vuông góc với mặt phẳng nào sau đây?', ['$(SAC)$', '$(SAB)$', '$(SBC)$', '$(ABC)$'], 1, 'Ta có $BC \\perp AB$ (gt) và $BC \\perp SA$ (do $SA \\perp (ABC)$). Vì $SA$ và $AB$ cắt nhau trong $(SAB)$ nên $BC \\perp (SAB)$.'),
          mc('g11-b23-d1-mc5', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA \\perp (ABCD)$. Đường thẳng $BD$ vuông góc với mặt phẳng nào sau đây?', ['$(SAB)$', '$(SAD)$', '$(SAC)$', '$(SBC)$'], 2, 'Ta có $BD \\perp AC$ (đáy là hình vuông) và $BD \\perp SA$ (do $SA \\perp (ABCD)$), suy ra $BD \\perp (SAC)$.'),
          mc('g11-b23-d1-mc6', 'Qua một điểm $O$ cho trước trong không gian, có bao nhiêu mặt phẳng vuông góc với một đường thẳng $d$ cho trước?', ['0', '1', '2', 'Vô số'], 1, 'Theo Tính chất 1 SGK trang 33: Có duy nhất một mặt phẳng đi qua một điểm cho trước và vuông góc với một đường thẳng cho trước.'),
          mc('g11-b23-d1-mc7', 'Qua một điểm $O$ cho trước trong không gian, có bao nhiêu đường thẳng vuông góc với một mặt phẳng $(P)$ cho trước?', ['1', '2', '3', 'Vô số'], 0, 'Theo Tính chất 2 SGK trang 34: Có duy nhất một đường thẳng đi qua một điểm cho trước và vuông góc với một mặt phẳng cho trước.'),
          mc('g11-b23-d1-mc8', 'Trong không gian, hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì:', ['Cắt nhau', 'Song song với nhau', 'Chéo nhau', 'Vuông góc với nhau'], 1, 'Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song với nhau (SGK trang 34).'),
          mc('g11-b23-d1-mc9', 'Trong không gian, hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì:', ['Cắt nhau', 'Song song với nhau', 'Vuông góc với nhau', 'Trùng nhau'], 1, 'Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau (SGK trang 35).'),
          mc('g11-b23-d1-mc10', 'Cho tứ diện $ABCD$ có $AB = AC$ và $DB = DC$. Gọi $I$ là trung điểm của $BC$. Mặt phẳng nào sau đây vuông góc với đường thẳng $BC$?', ['$(ABD)$', '$(ACD)$', '$(AID)$', '$(ABC)$'], 2, 'Vì $\\triangle ABC$ cân tại $A$ nên $AI \\perp BC$; $\\triangle DBC$ cân tại $D$ nên $DI \\perp BC$. Suy ra $BC \\perp (AID)$.'),
          mc('g11-b23-d1-mc11', 'Tập hợp các điểm trong không gian cách đều hai đầu mút của đoạn thẳng $AB$ là:', ['Đường trung trực của $AB$', 'Mặt phẳng trung trực của đoạn thẳng $AB$', 'Mặt cầu đường kính $AB$', 'Mặt phẳng đi qua $A$ và vuông góc với $AB$'], 1, 'Mặt phẳng trung trực của đoạn thẳng $AB$ là tập hợp tất cả các điểm cách đều hai điểm $A$ và $B$ (SGK trang 33).'),
          mc('g11-b23-d1-mc12', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, tam giác $ABC$ vuông tại $B$. Gọi $AH$ là đường cao của tam giác $SAB$. Khẳng định nào sau đây ĐÚNG?', ['$AH \\perp (SBC)$', '$AH \\perp (SAC)$', '$AH \\perp (ABC)$', '$AH \\perp AC$'], 0, 'Ta có $BC \\perp (SAB) \\Rightarrow BC \\perp AH$. Lại có $AH \\perp SB$ (gt), suy ra $AH \\perp (SBC)$.'),
          tf('g11-b23-d1-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$ và $SA \\perp (ABCD)$. Gọi $H, K$ lần lượt là hình chiếu vuông góc của $A$ lên $SB, SD$.', [
            '$BC \\perp (SAB)$ và $CD \\perp (SAD)$.',
            '$BD \\perp (SAC)$ và $BD \\perp SC$.',
            '$AH \\perp (SBC)$ và $AK \\perp (SDC)$.',
            '$SC \\perp (AHK)$.'
          ], [true, true, true, true], 'a) Đúng. b) Đúng. c) Vì $BC \\perp (SAB) \\Rightarrow BC \\perp AH$, mà $AH \\perp SB \\Rightarrow AH \\perp (SBC) \\Rightarrow AH \\perp SC$. Tương tự $AK \\perp SC$. d) Do đó $SC \\perp (AHK)$.'),
          tf('g11-b23-d1-tf2', 'Xét tính đúng sai của các mệnh đề về quan hệ song song và vuông góc trong không gian:', [
            'Nếu hai đường thẳng song song thì mặt phẳng nào vuông góc với đường thẳng này cũng vuông góc với đường thẳng kia.',
            'Nếu một đường thẳng và một mặt phẳng (không chứa đường thẳng đó) cùng vuông góc với một đường thẳng khác thì chúng song song với nhau.',
            'Nếu hai mặt phẳng song song thì đường thẳng nào vuông góc với mặt phẳng này cũng vuông góc với mặt phẳng kia.',
            'Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau.'
          ], [true, true, true, false], 'a, b, c) Đúng theo định lí SGK trang 34–35. d) Sai vì hai đường thẳng cùng vuông góc với một đường thẳng có thể cắt nhau, song song hoặc chéo nhau.'),
          tf('g11-b23-d1-tf3', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc với nhau. Gọi $H$ là trực tâm của tam giác $ABC$.', [
            '$OA \\perp (OBC)$, $OB \\perp (OAC)$ và $OC \\perp (OAB)$.',
            '$BC \\perp (OAH)$.',
            '$OH \\perp (ABC)$.',
            '$\\dfrac{1}{OH^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2}$.'
          ], [true, true, true, true], 'Đây là bài toán kinh điển về tứ diện vuông trong SGK Bài 23: $OH \\perp (ABC)$ và $\\dfrac{1}{OH^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2}$.'),
          tf('g11-b23-d1-tf4', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác cân tại $A$, $M$ là trung điểm của $BC$.', [
            'Cạnh bên $AA\' \\perp (ABC)$.',
            'Đường thẳng $AM \\perp BC$.',
            'Đường thẳng $BC \\perp (AA\'M)$.',
            'Đường thẳng $AM \\perp (BCC\'B\')$.'
          ], [true, true, true, true], 'a) Đúng vì lăng trụ đứng. b) Đúng vì $\\triangle ABC$ cân tại $A$. c) Đúng vì $BC \\perp AM$ và $BC \\perp AA\'$. d) Đúng vì $AM \\perp BC$ và $AM \\perp BB\'$.'),
          sa('g11-b23-d1-sa1', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = 3$, đáy $ABC$ là tam giác vuông tại $B$ có $AB = 4, BC = 12$. Tính độ dài cạnh $SC$.', 13, 'Trong $\\triangle ABC$ vuông tại $B$: $AC^2 = AB^2 + BC^2 = 16 + 144 = 160$. Trong $\\triangle SAC$ vuông tại $A$: $SC = \\sqrt{SA^2 + AC^2} = \\sqrt{9 + 160} = 13$.'),
          sa('g11-b23-d1-sa2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = 3, AD = 4$, $SA \\perp (ABCD)$ và $SA = 12$. Tính độ dài đoạn thẳng $SC$.', 13, 'Đường chéo đáy $AC = \\sqrt{3^2 + 4^2} = 5$. Vì $SA \\perp AC$ nên $SC = \\sqrt{12^2 + 5^2} = 13$.'),
          sa('g11-b23-d1-sa3', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, tam giác $ABC$ vuông tại $B$ với $AB = 3, BC = 4$ và $SA = 4$. Tính diện tích tam giác $SBC$.', 10, 'Vì $BC \\perp (SAB)$ nên $BC \\perp SB$, tức $\\triangle SBC$ vuông tại $B$. Ta có $SB = \\sqrt{SA^2 + AB^2} = \\sqrt{4^2 + 3^2} = 5 \\Rightarrow S_{\\triangle SBC} = \\dfrac{1}{2} SB \\cdot BC = \\dfrac{1}{2} \\cdot 5 \\cdot 4 = 10$.'),
          sa('g11-b23-d1-sa4', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc với nhau và $OA = 3, OB = 3, OC = 6$. Gọi $H$ là hình chiếu vuông góc của $O$ lên mặt phẳng $(ABC)$. Tính độ dài đoạn thẳng $OH$.', 2, 'Áp dụng công thức $\\dfrac{1}{OH^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2} = \\dfrac{1}{9} + \\dfrac{1}{9} + \\dfrac{1}{36} = \\dfrac{9}{36} = \\dfrac{1}{4} \\Rightarrow OH = 2$.'),
          sa('g11-b23-d1-sa5', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và cạnh bên bằng $5$. Gọi $O$ là tâm của đáy $ABCD$. Tính độ dài đường cao $SO$ của hình chóp (làm tròn đến hàng phần trăm).', 2.65, 'Nửa đường chéo đáy $OA = \\dfrac{6\\sqrt{2}}{2} = 3\\sqrt{2}$. Vì $SO \\perp (ABCD)$ nên $SO = \\sqrt{SA^2 - OA^2} = \\sqrt{25 - 18} = \\sqrt{7} \\approx 2,65$.'),
          sa('g11-b23-d1-sa6', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = 6$. Gọi $H$ là hình chiếu vuông góc của $A$ lên $SB$, biết $SB = 10$. Tính độ dài đoạn thẳng $AH$ (viết dưới dạng số thập phân).', 4.8, 'Trong $\\triangle SAB$ vuông tại $A$: $AB = \\sqrt{SB^2 - SA^2} = \\sqrt{100 - 36} = 8$. Đường cao $AH = \\dfrac{SA \\cdot AB}{SB} = \\dfrac{6 \\cdot 8}{10} = 4,8$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-23-de-2',
        'Đề ôn số 2 — Bài 23. Đường thẳng vuông góc với mặt phẳng',
        'Đề ôn tập số 2 nâng cao kỹ năng chứng minh đường thẳng vuông góc với mặt phẳng và ứng dụng thực tiễn.',
        [
          mc('g11-b23-d2-mc1', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Đường thẳng $AC\'$ vuông góc với mặt phẳng nào sau đây?', ['$(A\'BD)$', '$(ABCD)$', '$(ABB\'A\')$', '$(BCC\'B\')$'], 0, 'Trong hình lập phương, đường chéo $AC\'$ vuông góc với mặt phẳng $(A\'BD)$ và $(B\'CD\')$.'),
          mc('g11-b23-d2-mc2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi tâm $O$, biết $SA = SC$ và $SB = SD$. Đường thẳng nào sau đây vuông góc với mặt phẳng $(ABCD)$?', ['$SA$', '$SB$', '$SO$', '$SC$'], 2, 'Vì $\\triangle SAC$ cân tại $S \\Rightarrow SO \\perp AC$; $\\triangle SBD$ cân tại $S \\Rightarrow SO \\perp BD$. Do $AC$ và $BD$ cắt nhau tại $O$ nên $SO \\perp (ABCD)$.'),
          mc('g11-b23-d2-mc3', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $a$, $SA \\perp (ABC)$. Gọi $M$ là trung điểm của $BC$. Đường thẳng $BC$ vuông góc với mặt phẳng nào sau đây?', ['$(SAB)$', '$(SAC)$', '$(SAM)$', '$(SBC)$'], 2, 'Vì $\\triangle ABC$ đều nên $BC \\perp AM$. Lại có $BC \\perp SA$ (do $SA \\perp (ABC)$), suy ra $BC \\perp (SAM)$.'),
          mc('g11-b23-d2-mc4', 'Cho hai đường thẳng phân biệt $a, b$ và mặt phẳng $(P)$, trong đó $a \\perp (P)$. Khẳng định nào sau đây là SAI?', ['Nếu $b \\parallel a$ thì $b \\perp (P)$', 'Nếu $b \\perp (P)$ thì $b \\parallel a$', 'Nếu $b \\perp a$ thì $b \\parallel (P)$', 'Nếu $b \\parallel (P)$ thì $b \\perp a$'], 2, 'Nếu $b \\perp a$ và $a \\perp (P)$ thì $b$ có thể song song với $(P)$ hoặc nằm trong $(P)$, nên khẳng định "$b \\parallel (P)$" là sai.'),
          mc('g11-b23-d2-mc5', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật và $SA \\perp (ABCD)$. Tam giác nào sau đây KHÔNG phải là tam giác vuông?', ['$\\triangle SBC$', '$\\triangle SCD$', '$\\triangle SBD$', '$\\triangle SAC$'], 2, '$\\triangle SBC$ vuông tại $B$, $\\triangle SCD$ vuông tại $D$, $\\triangle SAC$ vuông tại $A$, còn $\\triangle SBD$ không vuông.'),
          mc('g11-b23-d2-mc6', 'Cho tứ diện đều $ABCD$. Gọi $G$ là trọng tâm của tam giác $BCD$. Đường thẳng nào sau đây vuông góc với mặt phẳng $(BCD)$?', ['$AB$', '$AC$', '$AG$', '$AD$'], 2, 'Trong tứ diện đều $ABCD$, chân đường cao hạ từ đỉnh $A$ xuống mặt đáy $(BCD)$ trùng với tâm (trọng tâm) $G$ của tam giác đều $BCD$.'),
          mc('g11-b23-d2-mc7', 'Cho hình chóp $S.ABC$ có $SA = SB = SC$. Gọi $O$ là hình chiếu vuông góc của $S$ trên mặt phẳng $(ABC)$. Khi đó điểm $O$ là:', ['Trọng tâm tam giác $ABC$', 'Trực tâm tam giác $ABC$', 'Tâm đường tròn ngoại tiếp tam giác $ABC$', 'Tâm đường tròn nội tiếp tam giác $ABC$'], 2, 'Vì $SA = SB = SC$ và $SO \\perp (ABC)$ nên $OA = OB = OC$, tức $O$ là tâm đường tròn ngoại tiếp tam giác $ABC$.'),
          mc('g11-b23-d2-mc8', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $B$. Đường thẳng $B\'C\'$ vuông góc với mặt phẳng nào sau đây?', ['$(ABB\'A\')$', '$(ACC\'A\')$', '$(ABC)$', '$(A\'B\'C\')$'], 0, 'Ta có $B\'C\' \\perp A\'B\'$ (do đáy vuông tại $B\'$) và $B\'C\' \\perp BB\'$ (lăng trụ đứng), suy ra $B\'C\' \\perp (ABB\'A\')$.'),
          mc('g11-b23-d2-mc9', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang vuông tại $A$ và $B$, $AD = 2AB = 2BC = 2a$, $SA \\perp (ABCD)$. Đường thẳng $CD$ vuông góc với mặt phẳng nào sau đây?', ['$(SAB)$', '$(SAC)$', '$(SAD)$', '$(SBC)$'], 1, 'Trong hình thang vuông $ABCD$, ta có $AC = CD = a\\sqrt{2}$ và $AD = 2a \\Rightarrow AC^2 + CD^2 = AD^2 \\Rightarrow CD \\perp AC$. Lại có $CD \\perp SA \\Rightarrow CD \\perp (SAC)$.'),
          mc('g11-b23-d2-mc10', 'Một cột cờ được dựng thẳng đứng trên sân phẳng. Để kiểm tra cột cờ đã vuông góc với mặt sân chưa, người ta dùng ê-ke kiểm tra góc giữa cột cờ với bao nhiêu đường thẳng cắt nhau trên mặt sân đi qua chân cột?', ['1 đường thẳng', '2 đường thẳng cắt nhau', '2 đường thẳng song song', 'Không cần đường thẳng nào'], 1, 'Theo định lí điều kiện đường thẳng vuông góc với mặt phẳng, chỉ cần kiểm tra cột cờ vuông góc với 2 đường thẳng cắt nhau trên mặt sân đi qua chân cột.'),
          mc('g11-b23-d2-mc11', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$. Gọi $H, K$ lần lượt là trực tâm của các tam giác $ABC$ và $SBC$. Khẳng định nào sau đây ĐÚNG?', ['$HK \\perp (SBC)$', '$HK \\perp (ABC)$', '$BC \\perp (SAHK)$', '$HK \\parallel SA$'], 2, 'Kéo dài $AH$ và $SK$ cùng cắt $BC$ tại $D$ (vì $BC \\perp AH$ và $BC \\perp SA \\Rightarrow BC \\perp SD$). Khi đó $BC \\perp (SAD)$ chứa $S, A, H, K$. Hơn nữa $HK \\perp (SBC)$.'),
          mc('g11-b23-d2-mc12', 'Cho tứ diện $ABCD$ có $AB \\perp (BCD)$, biết $BC = 3, CD = 4, BD = 5$. Số mặt của tứ diện $ABCD$ là tam giác vuông bằng:', ['1', '2', '3', '4'], 3, '$AB \\perp (BCD) \\Rightarrow \\triangle ABC, \\triangle ABD$ vuông tại $B$. Vì $3^2 + 4^2 = 5^2 \\Rightarrow \\triangle BCD$ vuông tại $C$, kéo theo $CD \\perp (ABC) \\Rightarrow \\triangle ACD$ vuông tại $C$. Vậy cả 4 mặt đều là tam giác vuông.'),
          tf('g11-b23-d2-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang vuông tại $A$ và $B$ với $AB = BC = a, AD = 2a$, cạnh bên $SA \\perp (ABCD)$ và $SA = a\\sqrt{2}$.', [
            '$BC \\perp (SAB)$.',
            'Tam giác $ACD$ vuông cân tại $C$.',
            '$CD \\perp (SAC)$.',
            'Tam giác $SCD$ là tam giác vuông tại $C$ với $SC = 2a$.'
          ], [true, true, true, true], 'a) Đúng. b) $AC = CD = a\\sqrt{2}, AD = 2a \\Rightarrow \\triangle ACD$ vuông cân tại $C$. c) $CD \\perp AC, CD \\perp SA \\Rightarrow CD \\perp (SAC)$. d) $SC = \\sqrt{SA^2 + AC^2} = \\sqrt{2a^2 + 2a^2} = 2a$ và $CD \\perp SC$.'),
          tf('g11-b23-d2-tf2', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $a$, $SA \\perp (ABC)$ và $SA = a$. Gọi $M$ là trung điểm của $BC$ và $H$ là hình chiếu vuông góc của $A$ lên $SM$.', [
            '$BC \\perp (SAM)$.',
            '$AH \\perp (SBC)$.',
            'Độ dài đoạn thẳng $AM$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Độ dài đoạn thẳng $AH$ bằng $\\dfrac{a\\sqrt{21}}{7}$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) Trong $\\triangle SAM$ vuông tại $A$: $\\dfrac{1}{AH^2} = \\dfrac{1}{SA^2} + \\dfrac{1}{AM^2} = \\dfrac{1}{a^2} + \\dfrac{4}{3a^2} = \\dfrac{7}{3a^2} \\Rightarrow AH = a\\sqrt{\\dfrac{3}{7}} = \\dfrac{a\\sqrt{21}}{7}$.'),
          tf('g11-b23-d2-tf3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$.', [
            '$AA\' \\perp (ABCD)$ và $BD \\perp (ACC\'A\')$.',
            '$A\'B \\perp (AB\'C\'D)$.',
            'Đường chéo $AC\'$ vuông góc với hai đường thẳng $A\'B$ và $A\'D$.',
            'Đường chéo $AC\'$ vuông góc với mặt phẳng $(A\'BD)$.'
          ], [true, true, true, true], 'Tất cả các mệnh đề đều đúng dựa trên tính chất hình vuông của các mặt hình lập phương.'),
          tf('g11-b23-d2-tf4', 'Cho tứ diện đều $ABCD$ cạnh $a$. Gọi $M$ là trung điểm của $CD$ và $G$ là trọng tâm tam giác $BCD$.', [
            '$CD \\perp (ABM)$.',
            '$AG \\perp (BCD)$.',
            'Độ dài đoạn thẳng $BM$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Độ dài đường cao $AG$ của tứ diện đều bằng $\\dfrac{a\\sqrt{6}}{3}$.'
          ], [true, true, true, true], 'a) $CD \\perp AM, CD \\perp BM \\Rightarrow CD \\perp (ABM)$. b, c) Đúng. d) $BG = \\dfrac{2}{3} BM = \\dfrac{a\\sqrt{3}}{3} \\Rightarrow AG = \\sqrt{a^2 - \\dfrac{a^2}{3}} = \\dfrac{a\\sqrt{6}}{3}$.'),
          sa('g11-b23-d2-sa1', 'Cho tứ diện đều $ABCD$ có cạnh bằng $\\sqrt{6}$. Gọi $G$ là trọng tâm của tam giác $BCD$. Tính độ dài đoạn thẳng $AG$.', 2, 'Đường cao tứ diện đều cạnh $a$ là $AG = \\dfrac{a\\sqrt{6}}{3} = \\dfrac{\\sqrt{6} \\cdot \\sqrt{6}}{3} = 2$.'),
          sa('g11-b23-d2-sa2', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $4\\sqrt{2}$ và cạnh bên bằng $5$. Tính chiều cao $SO$ của hình chóp.', 3, 'Đường chéo đáy $AC = 4\\sqrt{2} \\cdot \\sqrt{2} = 8 \\Rightarrow OA = 4$. Khi đó $SO = \\sqrt{SA^2 - OA^2} = \\sqrt{25 - 16} = 3$.'),
          sa('g11-b23-d2-sa3', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $3$, $SA \\perp (ABCD)$ và $SA = 4$. Tính diện tích tam giác $SBC$ (viết dưới dạng số thập phân).', 7.5, 'Vì $BC \\perp (SAB) \\Rightarrow BC \\perp SB$. Ta có $SB = \\sqrt{SA^2 + AB^2} = \\sqrt{16 + 9} = 5 \\Rightarrow S_{\\triangle SBC} = \\dfrac{1}{2} \\cdot 5 \\cdot 3 = 7,5$.'),
          sa('g11-b23-d2-sa4', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, $SA \\perp (ABCD)$ và $SA = 8$. Gọi $H$ là hình chiếu vuông góc của $A$ lên $SB$. Tính độ dài đoạn thẳng $AH$ (viết dưới dạng số thập phân).', 4.8, 'Trong $\\triangle SAB$ vuông tại $A$: $SB = \\sqrt{8^2 + 6^2} = 10 \\Rightarrow AH = \\dfrac{SA \\cdot AB}{SB} = \\dfrac{8 \\cdot 6}{10} = 4,8$.'),
          sa('g11-b23-d2-sa5', 'Cho tứ diện $ABCD$ có $AB \\perp (BCD)$, $\\triangle BCD$ vuông tại $C$, biết $AB = 3, BC = 4, CD = 12$. Tính độ dài cạnh $AD$.', 13, 'Trong $\\triangle BCD$ vuông tại $C$: $BD^2 = 4^2 + 12^2 = 160$. Trong $\\triangle ABD$ vuông tại $B$: $AD = \\sqrt{AB^2 + BD^2} = \\sqrt{9 + 160} = 13$.'),
          sa('g11-b23-d2-sa6', 'Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy bằng $6$ và cạnh bên bằng $4$. Tính bình phương độ dài đường cao $SO$ của hình chóp.', 4, 'Bán kính đường tròn ngoại tiếp tam giác đều $ABC$ cạnh $6$ là $OA = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. Khi đó $SO^2 = SA^2 - OA^2 = 16 - 12 = 4$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 24. PHÉP CHIẾU VUÔNG GÓC. GÓC GIỮA ĐƯỜNG THẲNG VÀ MẶT PHẲNG
  // =========================================================================
  {
    id: 'g11-bai-24',
    chapterId: 'g11-c7',
    title: 'Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
    description: 'Phép chiếu vuông góc, định lí ba đường vuông góc và cách xác định, tính góc giữa đường thẳng và mặt phẳng.',
    pageRange: 'Trang 38 – 43 (Tập 2)',
    keyTopics: [
      'Phép chiếu vuông góc lên mặt phẳng $(P)$ (là phép chiếu song song theo phương vuông góc với $(P)$)',
      'Định lí ba đường vuông góc: $a \\subset (P)$, $b \\not\\subset (P)$ có hình chiếu $b\'$ trên $(P)$ thì $a \\perp b \\iff a \\perp b\'$',
      'Góc giữa đường thẳng $d$ và mặt phẳng $(P)$: Nếu $d \\perp (P)$ thì góc bằng $90^\\circ$; nếu $d$ không vuông góc với $(P)$ thì $(d, (P)) = (d, d\')$ với $d\'$ là hình chiếu vuông góc của $d$ trên $(P)$, $0^\\circ \\le (d, (P)) \\le 90^\\circ$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-24-de-1',
        'Đề ôn số 1 — Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 24 (trang 38–43 Tập 2).',
        [
          mc('g11-b24-d1-mc1', 'Nếu đường thẳng $d$ không vuông góc với mặt phẳng $(P)$ thì góc giữa đường thẳng $d$ và mặt phẳng $(P)$ là:', ['Góc giữa $d$ và một đường thẳng bất kì nằm trong $(P)$', 'Góc giữa $d$ và đường thẳng vuông góc với $(P)$', 'Góc giữa $d$ và hình chiếu vuông góc $d\'$ của $d$ trên $(P)$', 'Luôn bằng $45^\\circ$'], 2, 'Theo định nghĩa SGK trang 40: Nếu $d$ không vuông góc với $(P)$ thì góc giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu vuông góc $d\'$ của nó trên $(P)$.'),
          mc('g11-b24-d1-mc2', 'Nếu đường thẳng $d$ vuông góc với mặt phẳng $(P)$ thì góc giữa $d$ và $(P)$ bằng:', ['$0^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'], 2, 'Khi $d \\perp (P)$, góc giữa $d$ và $(P)$ bằng $90^\\circ$.'),
          mc('g11-b24-d1-mc3', 'Nếu đường thẳng $d$ song song hoặc nằm trong mặt phẳng $(P)$ thì góc giữa $d$ và $(P)$ bằng:', ['$0^\\circ$', '$30^\\circ$', '$60^\\circ$', '$90^\\circ$'], 0, 'Khi $d \\parallel (P)$ hoặc $d \\subset (P)$, hình chiếu $d\'$ song song hoặc trùng với $d$ nên góc bằng $0^\\circ$.'),
          mc('g11-b24-d1-mc4', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$. Hình chiếu vuông góc của đường thẳng $SB$ trên mặt phẳng $(ABC)$ là:', ['$SA$', '$AB$', '$AC$', '$BC$'], 1, 'Vì $SA \\perp (ABC)$ nên hình chiếu vuông góc của $S$ trên $(ABC)$ là $A$, suy ra hình chiếu của $SB$ trên $(ABC)$ là $AB$.'),
          mc('g11-b24-d1-mc5', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$. Góc giữa đường thẳng $SC$ và mặt phẳng $(ABC)$ là góc nào sau đây?', ['$\\widehat{SAC}$', '$\\widehat{SCA}$', '$\\widehat{SCB}$', '$\\widehat{ASC}$'], 1, 'Hình chiếu của $SC$ trên $(ABC)$ là $AC$, nên góc giữa $SC$ và $(ABC)$ là $\\widehat{SCA}$.'),
          mc('g11-b24-d1-mc6', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Góc giữa đường thẳng $SB$ và mặt phẳng $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Góc giữa $SB$ và $(ABCD)$ là $\\widehat{SBA}$. Trong $\\triangle SAB$ vuông tại $A$: $\\tan \\widehat{SBA} = \\dfrac{SA}{AB} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ$.'),
          mc('g11-b24-d1-mc7', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{2}$. Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Hình chiếu của $SC$ lên $(ABCD)$ là $AC = a\\sqrt{2}$. Trong $\\triangle SAC$ vuông tại $A$ có $SA = AC = a\\sqrt{2}$ nên $\\widehat{SCA} = 45^\\circ$.'),
          mc('g11-b24-d1-mc8', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa đường thẳng $A\'C\'$ và mặt phẳng $(ABCD)$ bằng:', ['$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$90^\\circ$'], 0, 'Vì $A\'C\' \\parallel (ABCD)$ nên góc giữa $A\'C\'$ và $(ABCD)$ bằng $0^\\circ$.'),
          mc('g11-b24-d1-mc9', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Góc giữa đường thẳng $AB\'$ và mặt phẳng $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Hình chiếu của $AB\'$ lên $(ABCD)$ là $AB$, nên góc là $\\widehat{B\'AB} = 45^\\circ$.'),
          mc('g11-b24-d1-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA \\perp (ABCD)$. Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ là góc nào sau đây?', ['$\\widehat{SCA}$', '$\\widehat{SCB}$', '$\\widehat{CSA}$', '$\\widehat{CSB}$'], 3, 'Vì $BC \\perp (SAB)$ nên $B$ là hình chiếu vuông góc của $C$ lên $(SAB)$. Do đó hình chiếu của $SC$ lên $(SAB)$ là $SB$, góc giữa $SC$ và $(SAB)$ là $\\widehat{CSB}$.'),
          mc('g11-b24-d1-mc11', 'Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $a$. Góc giữa cạnh bên $SA$ và mặt phẳng đáy $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Gọi $O$ là tâm đáy $\\Rightarrow SO \\perp (ABCD)$. Góc giữa $SA$ và $(ABCD)$ là $\\widehat{SAO}$. Ta có $\\cos \\widehat{SAO} = \\dfrac{OA}{SA} = \\dfrac{a\\sqrt{2}/2}{a} = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\widehat{SAO} = 45^\\circ$.'),
          mc('g11-b24-d1-mc12', 'Cho đường thẳng $a$ nằm trong mặt phẳng $(P)$ và đường thẳng $b$ không nằm trong $(P)$, đồng thời không vuông góc với $(P)$. Gọi $b\'$ là hình chiếu vuông góc của $b$ trên $(P)$. Theo định lí ba đường vuông góc, khẳng định nào sau đây ĐÚNG?', ['$a \\perp b \\iff a \\parallel b\'$', '$a \\perp b \\iff a \\perp b\'$', '$a \\parallel b \\iff a \\perp b\'$', '$a \\perp b\' \\iff b \\perp (P)$'], 1, 'Theo Định lí ba đường vuông góc (SGK trang 39): $a \\perp b$ khi và chỉ khi $a \\perp b\'$.'),
          tf('g11-b24-d1-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{2}$.', [
            'Hình chiếu vuông góc của $SC$ trên mặt phẳng $(ABCD)$ là $AC$.',
            'Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng $45^\\circ$.',
            'Hình chiếu vuông góc của $SC$ trên mặt phẳng $(SAB)$ là $SB$.',
            'Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ bằng $30^\\circ$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) Trong $\\triangle SBC$ vuông tại $B$: $BC = a, SB = \\sqrt{SA^2 + AB^2} = a\\sqrt{3} \\Rightarrow \\tan \\widehat{CSB} = \\dfrac{BC}{SB} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\widehat{CSB} = 30^\\circ$.'),
          tf('g11-b24-d1-tf2', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $a$, $SA \\perp (ABC)$ và $SA = \\dfrac{a\\sqrt{3}}{2}$. Gọi $M$ là trung điểm của $BC$.', [
            'Góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ là góc $\\widehat{SBA}$.',
            'Số đo góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ bằng $60^\\circ$.',
            'Hình chiếu vuông góc của $SM$ trên mặt phẳng $(ABC)$ là $AM$.',
            'Góc giữa đường thẳng $SM$ và mặt phẳng $(ABC)$ bằng $45^\\circ$.'
          ], [true, false, true, true], 'a) Đúng. b) Sai vì $\\tan \\widehat{SBA} = \\dfrac{SA}{AB} = \\dfrac{\\sqrt{3}}{2} \\ne \\sqrt{3}$. c) Đúng. d) Đúng vì $AM = \\dfrac{a\\sqrt{3}}{2} = SA$ nên $\\triangle SAM$ vuông cân tại $A \\Rightarrow \\widehat{SMA} = 45^\\circ$.'),
          tf('g11-b24-d1-tf3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Gọi $\\alpha$ là góc giữa đường chéo $AC\'$ và mặt phẳng $(ABCD)$.', [
            'Hình chiếu vuông góc của $AC\'$ trên mặt phẳng $(ABCD)$ là $AC$.',
            '$\\alpha = \\widehat{C\'AC}$.',
            '$\\tan \\alpha = \\dfrac{\\sqrt{2}}{2}$.',
            '$\\sin \\alpha = \\dfrac{\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'Trong $\\triangle ACC\'$ vuông tại $C$: $CC\' = a, AC = a\\sqrt{2}, AC\' = a\\sqrt{3} \\Rightarrow \\tan \\alpha = \\dfrac{a}{a\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$ và $\\sin \\alpha = \\dfrac{a}{a\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$.'),
          tf('g11-b24-d1-tf4', 'Cho tứ diện đều $ABCD$ cạnh $a$. Gọi $G$ là trọng tâm tam giác $BCD$ và $\\varphi$ là góc giữa cạnh bên $AB$ và mặt đáy $(BCD)$.', [
            'Hình chiếu vuông góc của $AB$ trên mặt phẳng $(BCD)$ là $BG$.',
            '$\\varphi = \\widehat{ABG}$.',
            'Độ dài đoạn thẳng $BG$ bằng $\\dfrac{a\\sqrt{3}}{3}$.',
            '$\\cos \\varphi = \\dfrac{\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'Vì $AG \\perp (BCD)$ nên $(AB, (BCD)) = \\widehat{ABG}$ và $\\cos \\varphi = \\dfrac{BG}{AB} = \\dfrac{a\\sqrt{3}/3}{a} = \\dfrac{\\sqrt{3}}{3}$.'),
          sa('g11-b24-d1-sa1', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $AB = 4$ và $SA = 4\\sqrt{3}$. Số đo góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ bằng bao nhiêu độ?', 60, '$\\tan \\widehat{SBA} = \\dfrac{SA}{AB} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ$.'),
          sa('g11-b24-d1-sa2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = 3, AD = 4$, $SA \\perp (ABCD)$ và $SA = 5$. Số đo góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng bao nhiêu độ?', 45, 'Đường chéo $AC = \\sqrt{3^2 + 4^2} = 5 = SA \\Rightarrow \\triangle SAC$ vuông cân tại $A \\Rightarrow \\widehat{SCA} = 45^\\circ$.'),
          sa('g11-b24-d1-sa3', 'Một cái thang dài $6\\text{ m}$ tựa vào tường thẳng đứng, chân thang cách chân tường $3\\text{ m}$. Góc tạo bởi cái thang và mặt đất phẳng bằng bao nhiêu độ?', 60, 'Gọi $\\alpha$ là góc giữa thang và mặt đất: $\\cos \\alpha = \\dfrac{3}{6} = \\dfrac{1}{2} \\Rightarrow \\alpha = 60^\\circ$.'),
          sa('g11-b24-d1-sa4', 'Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy bằng $3\\sqrt{3}$ và cạnh bên bằng $6$. Số đo góc giữa cạnh bên và mặt đáy $(ABC)$ bằng bao nhiêu độ?', 60, 'Bán kính ngoại tiếp đáy $OA = \\dfrac{3\\sqrt{3} \\cdot \\sqrt{3}}{3} = 3$. Khi đó $\\cos \\widehat{SAO} = \\dfrac{OA}{SA} = \\dfrac{3}{6} = \\dfrac{1}{2} \\Rightarrow \\widehat{SAO} = 60^\\circ$.'),
          sa('g11-b24-d1-sa5', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác đều cạnh $4$, cạnh bên $AA\' = 4\\sqrt{3}$. Số đo góc giữa đường thẳng $A\'B$ và mặt phẳng $(ABC)$ bằng bao nhiêu độ?', 60, 'Hình chiếu của $A\'B$ lên $(ABC)$ là $AB$. Ta có $\\tan \\widehat{A\'BA} = \\dfrac{AA\'}{AB} = \\sqrt{3} \\Rightarrow \\widehat{A\'BA} = 60^\\circ$.'),
          sa('g11-b24-d1-sa6', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Gọi $\\alpha$ là góc giữa đường thẳng $AC$ và mặt phẳng $(SBD)$. Tính $\\sin \\alpha$ (làm tròn đến hàng phần trăm).', 0.58, 'Gọi $O$ là tâm đáy. Vì $BD \\perp (SAC)$ nên hình chiếu của $AC$ lên $(SBD)$ là $SO$, suy ra $\\alpha = \\widehat{ASO}$. Trong $\\triangle SAO$ vuông tại $A$: $SA = a, AO = \\dfrac{a\\sqrt{2}}{2}, SO = \\dfrac{a\\sqrt{6}}{2} \\Rightarrow \\sin \\alpha = \\dfrac{AO}{SO} = \\dfrac{1}{\\sqrt{3}} \\approx 0,58$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-24-de-2',
        'Đề ôn số 2 — Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
        'Đề ôn tập số 2 nâng cao kỹ năng xác định hình chiếu vuông góc và tính góc giữa đường thẳng với mặt phẳng.',
        [
          mc('g11-b24-d2-mc1', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$ và tam giác $ABC$ vuông tại $B$. Hình chiếu vuông góc của đường thẳng $SC$ trên mặt phẳng $(SAB)$ là:', ['$SA$', '$SB$', '$AB$', '$AC$'], 1, 'Vì $BC \\perp (SAB)$ nên $B$ là hình chiếu vuông góc của $C$ trên $(SAB)$. Do đó hình chiếu của $SC$ trên $(SAB)$ là $SB$.'),
          mc('g11-b24-d2-mc2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$ và $SA \\perp (ABCD)$. Hình chiếu vuông góc của đường thẳng $SB$ trên mặt phẳng $(SAC)$ là:', ['$SA$', '$SC$', '$SO$', '$AC$'], 2, 'Vì $BD \\perp (SAC)$ tại $O$ nên $O$ là hình chiếu vuông góc của $B$ trên $(SAC)$. Vậy hình chiếu của $SB$ trên $(SAC)$ là $SO$.'),
          mc('g11-b24-d2-mc3', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông cân tại $A$ với $AB = AC = a$ và $AA\' = a\\sqrt{2}$. Góc giữa đường thẳng $BC\'$ và mặt phẳng $(ABC)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Hình chiếu của $BC\'$ trên $(ABC)$ là $BC = a\\sqrt{2}$. Vì $CC\' = a\\sqrt{2} = BC$ nên $\\triangle BCC\'$ vuông cân tại $C \\Rightarrow \\widehat{C\'BC} = 45^\\circ$.'),
          mc('g11-b24-d2-mc4', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $a$, $SA \\perp (ABC)$ và $SA = a\\sqrt{3}$. Gọi $M$ là trung điểm của $BC$. Góc giữa đường thẳng $SC$ và mặt phẳng $(SAM)$ có tang bằng:', ['$\\dfrac{1}{\\sqrt{7}}$', '$\\dfrac{1}{\\sqrt{15}}$', '$\\dfrac{1}{3}$', '$\\dfrac{\\sqrt{3}}{3}$'], 1, 'Vì $BC \\perp (SAM)$ tại $M$ nên hình chiếu của $SC$ trên $(SAM)$ là $SM$, góc là $\\widehat{CSM}$. Ta có $CM = \\dfrac{a}{2}$ và $SM = \\sqrt{SA^2 + AM^2} = \\sqrt{3a^2 + \\dfrac{3a^2}{4}} = \\dfrac{a\\sqrt{15}}{2} \\Rightarrow \\tan \\widehat{CSM} = \\dfrac{CM}{SM} = \\dfrac{1}{\\sqrt{15}}$.'),
          mc('g11-b24-d2-mc5', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = a, AD = a, AA\' = a\\sqrt{6}$. Góc giữa đường chéo $AC\'$ và mặt phẳng $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'], 2, 'Hình chiếu của $AC\'$ trên $(ABCD)$ là $AC = a\\sqrt{2}$. Khi đó $\\tan \\widehat{C\'AC} = \\dfrac{CC\'}{AC} = \\dfrac{a\\sqrt{6}}{a\\sqrt{2}} = \\sqrt{3} \\Rightarrow \\widehat{C\'AC} = 60^\\circ$.'),
          mc('g11-b24-d2-mc6', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $a$ và chiều cao $SO = \\dfrac{a\\sqrt{6}}{2}$. Góc giữa cạnh bên $SB$ và mặt đáy $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'], 2, 'Ta có $OB = \\dfrac{a\\sqrt{2}}{2}$. Khi đó $\\tan \\widehat{SBO} = \\dfrac{SO}{OB} = \\dfrac{a\\sqrt{6}/2}{a\\sqrt{2}/2} = \\sqrt{3} \\Rightarrow \\widehat{SBO} = 60^\\circ$.'),
          mc('g11-b24-d2-mc7', 'Cho hình chóp $S.ABC$ có $SA = SB = SC$ và hợp với đáy $(ABC)$ các góc bằng nhau. Khẳng định nào sau đây selalu ĐÚNG với mọi hình chóp có $SA = SB = SC$?', ['Các cạnh bên luôn tạo với đáy các góc bằng nhau', 'Hình chiếu của $S$ trên đáy là trọng tâm tam giác $ABC$', 'Tam giác $ABC$ phải là tam giác đều', 'Góc giữa cạnh bên và đáy luôn bằng $60^\\circ$'], 0, 'Gọi $O$ là hình chiếu của $S$ lên $(ABC)$. Vì $SA = SB = SC$ nên $\\triangle SOA = \\triangle SOB = \\triangle SOC$ (cạnh huyền - cạnh góc vuông), suy ra $\\widehat{SAO} = \\widehat{SBO} = \\widehat{SCO}$.'),
          mc('g11-b24-d2-mc8', 'Ngọn tháp nghiêng Pisa ở Ý có độ dài từ chân tháp đến đỉnh tháp khoảng $56\\text{ m}$ và nghiêng một góc khoảng $4^\\circ$ so với phương thẳng đứng. Góc tạo bởi trục của tháp và mặt đất nằm ngang xấp xỉ bằng:', ['$4^\\circ$', '$86^\\circ$', '$90^\\circ$', '$94^\\circ$'], 1, 'Vì phương thẳng đứng tạo với mặt đất góc $90^\\circ$, tháp nghiêng $4^\\circ$ so với phương thẳng đứng nên góc giữa trục tháp và mặt đất bằng $90^\\circ - 4^\\circ = 86^\\circ$.'),
          mc('g11-b24-d2-mc9', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Giá trị côsin của góc giữa đường thẳng $A\'B$ và mặt phẳng $(ACC\'A\')$ bằng:', ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\sqrt{3}}{3}$'], 2, 'Gọi $O$ là tâm $ABCD \\Rightarrow BO \\perp (ACC\'A\')$. Hình chiếu của $A\'B$ lên $(ACC\'A\')$ là $A\'O$, góc là $\\widehat{BA\'O}$. Ta có $\\sin \\widehat{BA\'O} = \\dfrac{BO}{A\'B} = \\dfrac{a\\sqrt{2}/2}{a\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\widehat{BA\'O} = 30^\\circ \\Rightarrow \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$.'),
          mc('g11-b24-d2-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Góc giữa đường thẳng $SD$ và mặt phẳng $(SAC)$ có sin bằng:', ['$\\dfrac{\\sqrt{2}}{4}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}}{2}$'], 0, 'Gọi $O$ là tâm đáy $\\Rightarrow DO \\perp (SAC)$. Hình chiếu của $SD$ lên $(SAC)$ là $SO$, góc là $\\alpha = \\widehat{DSO}$. Ta có $DO = \\dfrac{a\\sqrt{2}}{2}, SD = 2a \\Rightarrow \\sin \\alpha = \\dfrac{DO}{SD} = \\dfrac{\\sqrt{2}}{4}$.'),
          mc('g11-b24-d2-mc11', 'Phép chiếu vuông góc lên mặt phẳng $(P)$ bảo toàn tính chất nào sau đây đối với hai đường thẳng không vuông góc với $(P)$?', ['Độ dài của mọi đoạn thẳng', 'Số đo của mọi góc', 'Tính song song và tỉ số độ dài của hai đoạn thẳng cùng nằm trên một đường thẳng', 'Khoảng cách giữa hai điểm bất kì'], 2, 'Phép chiếu vuông góc là trường hợp đặc biệt của phép chiếu song song nên bảo toàn tính song song (nếu đường thẳng không vuông góc với $(P)$) và tỉ số độ dài hai đoạn thẳng cùng nằm trên một đường thẳng.'),
          mc('g11-b24-d2-mc12', 'Cho tam giác $ABC$ nằm trong mặt phẳng $(P)$ và đoạn thẳng $SA \\perp (P)$. Biết $SB \\perp BC$, khi đó tam giác $ABC$ là tam giác gì?', ['Vuông tại $A$', 'Vuông tại $B$', 'Vuông tại $C$', 'Cân tại $B$'], 1, 'Hình chiếu của $SB$ trên $(P)$ là $AB$. Vì $BC \\subset (P)$ và $BC \\perp SB$ nên theo định lí ba đường vuông góc ta có $BC \\perp AB$, tức $\\triangle ABC$ vuông tại $B$.'),
          tf('g11-b24-d2-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2a$, tâm $O$, cạnh bên $SA \\perp (ABCD)$ và $SA = 2a$.', [
            'Góc giữa đường thẳng $SB$ và mặt phẳng $(ABCD)$ bằng $45^\\circ$.',
            'Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ có tang bằng $\\dfrac{\\sqrt{2}}{2}$.',
            'Hình chiếu vuông góc của đường thẳng $SB$ trên mặt phẳng $(SAC)$ là đường thẳng $SO$.',
            'Góc giữa đường thẳng $SB$ và mặt phẳng $(SAC)$ bằng $30^\\circ$.'
          ], [true, true, true, true], 'a) $SA = AB = 2a \\Rightarrow \\widehat{SBA} = 45^\\circ$. b) $\\tan \\widehat{SCA} = \\dfrac{SA}{AC} = \\dfrac{2a}{2a\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$. c) Đúng vì $BO \\perp (SAC)$. d) $\\sin \\widehat{BSO} = \\dfrac{BO}{SB} = \\dfrac{a\\sqrt{2}}{2a\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\widehat{BSO} = 30^\\circ$.'),
          tf('g11-b24-d2-tf2', 'Cho hình lăng trụ tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy bằng $2a$ và cạnh bên $AA\' = a\\sqrt{3}$. Gọi $M$ là trung điểm của $BC$.', [
            'Góc giữa đường thẳng $A\'B$ và mặt phẳng $(ABC)$ là góc $\\widehat{A\'BA}$.',
            'Tang của góc giữa đường thẳng $A\'B$ và mặt phẳng $(ABC)$ bằng $\\dfrac{\\sqrt{3}}{2}$.',
            'Hình chiếu vuông góc của đường thẳng $A\'M$ trên mặt phẳng $(ABC)$ là $AM$.',
            'Góc giữa đường thẳng $A\'M$ và mặt phẳng $(ABC)$ bằng $45^\\circ$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) $AM = \\dfrac{2a\\sqrt{3}}{2} = a\\sqrt{3} = AA\' \\Rightarrow \\triangle A\'AM$ vuông cân tại $A \\Rightarrow \\widehat{A\'MA} = 45^\\circ$.'),
          tf('g11-b24-d2-tf3', 'Xét tính đúng sai của các mệnh đề về phép chiếu vuông góc và góc giữa đường thẳng với mặt phẳng:', [
            'Hình chiếu vuông góc của một đường thẳng lên mặt phẳng $(P)$ có thể là một điểm.',
            'Góc giữa đường thẳng $d$ và mặt phẳng $(P)$ luôn nhỏ hơn hoặc bằng góc giữa $d$ và bất kì đường thẳng nào nằm trong $(P)$.',
            'Nếu hai đường thẳng tạo với mặt phẳng $(P)$ hai góc bằng nhau thì hai đường thẳng đó song song với nhau.',
            'Nếu hai đường thẳng song song với nhau thì chúng tạo với mặt phẳng $(P)$ hai góc bằng nhau.'
          ], [true, true, false, true], 'a) Đúng (khi $d \\perp (P)$). b) Đúng. c) Sai (ví dụ các đường sinh của hình nón). d) Đúng.'),
          tf('g11-b24-d2-tf4', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = a$.', [
            'Góc giữa đường thẳng $AB$ và mặt phẳng $(OAC)$ bằng $45^\\circ$.',
            'Góc giữa đường thẳng $BC$ và mặt phẳng $(OAB)$ bằng $45^\\circ$.',
            'Hình chiếu vuông góc của $O$ trên mặt phẳng $(ABC)$ là trọng tâm $G$ của tam giác đều $ABC$.',
            'Góc giữa đường thẳng $OA$ và mặt phẳng $(ABC)$ có sin bằng $\\dfrac{\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'a) Hình chiếu của $AB$ lên $(OAC)$ là $OA \\Rightarrow \\widehat{BAO} = 45^\\circ$. b) Đúng. c) Đúng vì $OA=OB=OC$. d) $OG = \\dfrac{a\\sqrt{3}}{3} \\Rightarrow \\sin \\widehat{OAG} = \\dfrac{OG}{OA} = \\dfrac{\\sqrt{3}}{3}$.'),
          sa('g11-b24-d2-sa1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $4$, $SA \\perp (ABCD)$ và $SA = 4$. Số đo góc giữa đường thẳng $SB$ và mặt phẳng $(SAC)$ bằng bao nhiêu độ?', 30, 'Gọi $O$ là tâm đáy $\\Rightarrow BO \\perp (SAC)$. Ta có $BO = 2\\sqrt{2}, SB = 4\\sqrt{2} \\Rightarrow \\sin \\widehat{BSO} = \\dfrac{BO}{SB} = \\dfrac{1}{2} \\Rightarrow \\widehat{BSO} = 30^\\circ$.'),
          sa('g11-b24-d2-sa2', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Số đo góc giữa đường thẳng $A\'B$ và mặt phẳng $(ACC\'A\')$ bằng bao nhiêu độ?', 30, 'Gọi $O$ là tâm $ABCD \\Rightarrow BO \\perp (ACC\'A\')$. Khi đó $\\sin \\widehat{BA\'O} = \\dfrac{BO}{A\'B} = \\dfrac{1}{2} \\Rightarrow \\widehat{BA\'O} = 30^\\circ$.'),
          sa('g11-b24-d2-sa3', 'Một con dốc nghiêng một góc $15^\\circ$ so với mặt phẳng nằm ngang. Một người đi bộ lên dốc được quãng đường dài $100\\text{ m}$. Khi đó người ấy đã lên cao được bao nhiêu mét so với chân dốc (làm tròn đến hàng phần mười)?', 25.9, 'Độ cao $h = 100 \\cdot \\sin 15^\\circ \\approx 25,9\\text{ m}$.'),
          sa('g11-b24-d2-sa4', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và chiều cao $SO = 3\\sqrt{2}$. Số đo góc giữa cạnh bên $SA$ và mặt đáy $(ABCD)$ bằng bao nhiêu độ?', 45, 'Nửa đường chéo đáy $OA = 3\\sqrt{2} = SO \\Rightarrow \\triangle SOA$ vuông cân tại $O \\Rightarrow \\widehat{SAO} = 45^\\circ$.'),
          sa('g11-b24-d2-sa5', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác vuông tại $B$, $AB = 3, BC = 2\\sqrt{3}$, $SA \\perp (ABC)$ và $SA = 3\\sqrt{3}$. Số đo góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ bằng bao nhiêu độ?', 30, 'Vì $BC \\perp (SAB)$ nên góc giữa $SC$ và $(SAB)$ là $\\widehat{CSB}$. Ta có $SB = \\sqrt{SA^2 + AB^2} = \\sqrt{27 + 9} = 6 \\Rightarrow \\tan \\widehat{CSB} = \\dfrac{BC}{SB} = \\dfrac{2\\sqrt{3}}{6} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\widehat{CSB} = 30^\\circ$.'),
          sa('g11-b24-d2-sa6', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 6, AD = 8, AA\' = 10$. Số đo góc giữa đường chéo $AC\'$ và mặt phẳng $(ABCD)$ bằng bao nhiêu độ?', 45, 'Đường chéo đáy $AC = \\sqrt{6^2 + 8^2} = 10 = CC\' \\Rightarrow \\triangle ACC\'$ vuông cân tại $C \\Rightarrow \\widehat{C\'AC} = 45^\\circ$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 25. HAI MẶT PHẲNG VUÔNG GÓC
  // =========================================================================
  {
    id: 'g11-bai-25',
    chapterId: 'g11-c7',
    title: 'Bài 25. Hai mặt phẳng vuông góc',
    description: 'Góc giữa hai mặt phẳng, góc nhị diện, điều kiện hai mặt phẳng vuông góc, tính chất hình lăng trụ đứng, hình hộp chữ nhật, hình chóp đều và hình chóp cụt đều.',
    pageRange: 'Trang 44 – 53 (Tập 2)',
    keyTopics: [
      'Góc giữa hai mặt phẳng $(P)$ và $(Q)$: $0^\\circ \\le ((P), (Q)) \\le 90^\\circ$',
      'Góc nhị diện $[P, d, Q]$ và góc phẳng nhị diện $\\widehat{xOy}$ ($0^\\circ \\le \\widehat{xOy} \\le 180^\\circ$)',
      'Điều kiện hai mặt phẳng vuông góc: $(P)` chứa một đường thẳng vuông góc với $(Q)$ thì $(P) \\perp (Q)$',
      'Tính chất hai mặt phẳng vuông góc và các hình khối đặc biệt: lăng trụ đứng, lăng trụ đều, hình hộp chữ nhật, hình lập phương, hình chóp đều, hình chóp cụt đều'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-25-de-1',
        'Đề ôn số 1 — Bài 25. Hai mặt phẳng vuông góc',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 25 (trang 44–53 Tập 2).',
        [
          mc('g11-b25-d1-mc1', 'Góc giữa hai mặt phẳng bất kì trong không gian có số đo $\\alpha$ thỏa mãn:', ['$0^\\circ \\le \\alpha \\le 90^\\circ$', '$0^\\circ \\le \\alpha \\le 180^\\circ$', '$0^\\circ < \\alpha < 90^\\circ$', '$0^\\circ < \\alpha < 180^\\circ$'], 0, 'Theo định nghĩa SGK trang 44: Góc giữa hai mặt phẳng luôn thỏa mãn $0^\\circ \\le \\alpha \\le 90^\\circ$.'),
          mc('g11-b25-d1-mc2', 'Số đo của một góc phẳng nhị diện nhận giá trị trong khoảng nào sau đây?', ['Từ $0^\\circ$ đến $90^\\circ$', 'Từ $0^\\circ$ đến $180^\\circ$', 'Từ $0^\\circ$ đến $360^\\circ$', 'Lớn hơn $90^\\circ$'], 1, 'Theo SGK trang 46: Số đo của một góc nhị diện (bằng số đo góc phẳng nhị diện) có thể nhận giá trị từ $0^\\circ$ đến $180^\\circ$.'),
          mc('g11-b25-d1-mc3', 'Điều kiện để mặt phẳng $(P)$ vuông góc với mặt phẳng $(Q)$ là:', ['$(P)$ chứa một đường thẳng song song với $(Q)$', '$(P)$ chứa một đường thẳng vuông góc với $(Q)$', 'Mọi đường thẳng trong $(P)$ đều vuông góc với $(Q)$', '$(P)$ và $(Q)$ cắt nhau'], 1, 'Theo Định lí 1 SGK trang 47: Nếu một mặt phẳng chứa một đường thẳng vuông góc với một mặt phẳng khác thì hai mặt phẳng đó vuông góc với nhau.'),
          mc('g11-b25-d1-mc4', 'Cho hai mặt phẳng $(P)$ và $(Q)$ vuông góc với nhau theo giao tuyến $\\Delta$. Nếu đường thẳng $d$ nằm trong $(P)$ và $d \\perp \\Delta$ thì:', ['$d \\parallel (Q)$', '$d \\subset (Q)$', '$d \\perp (Q)$', '$d$ tạo với $(Q)$ góc $45^\\circ$'], 2, 'Theo Định lí 2 SGK trang 47: Với hai mặt phẳng vuông góc, bất kì đường thẳng nào nằm trong mặt phẳng này mà vuông góc với giao tuyến thì vuông góc với mặt phẳng kia.'),
          mc('g11-b25-d1-mc5', 'Nếu hai mặt phẳng cắt nhau $(P)$ và $(Q)$ cùng vuông góc với mặt phẳng thứ ba $(R)$ thì giao tuyến $d$ của $(P)$ và $(Q)$ có tính chất gì?', ['$d \\parallel (R)$', '$d \\subset (R)$', '$d \\perp (R)$', '$d$ tạo với $(R)$ góc $60^\\circ$'], 2, 'Theo Định lí 3 SGK trang 48: Nếu hai mặt phẳng cắt nhau và cùng vuông góc với mặt phẳng thứ ba thì giao tuyến của chúng vuông góc với mặt phẳng thứ ba đó.'),
          mc('g11-b25-d1-mc6', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$. Mặt phẳng $(ABC)$ KHÔNG vuông góc với mặt phẳng nào sau đây?', ['$(SAB)$', '$(SAC)$', '$(SBC)$', 'Mọi mặt phẳng chứa $SA$'], 2, 'Vì $SA \\perp (ABC)$ nên mọi mặt phẳng chứa $SA$ như $(SAB), (SAC)$ đều vuông góc với $(ABC)$, còn $(SBC)$ không chứa $SA$.'),
          mc('g11-b25-d1-mc7', 'Hình lăng trụ đều là hình lăng trụ đứng có đáy là:', ['Đa giác bất kì', 'Đa giác đều', 'Tam giác vuông', 'Hình bình hành'], 1, 'Theo định nghĩa SGK trang 49: Hình lăng trụ đứng có đáy là đa giác đều được gọi là hình lăng trụ đều.'),
          mc('g11-b25-d1-mc8', 'Các mặt bên của một hình chóp cụt đều là những hình gì?', ['Hình chữ nhật', 'Hình bình hành', 'Hình thang cân', 'Hình thang vuông'], 2, 'Theo Tính chất SGK trang 51: Các mặt bên của hình chóp cụt đều là những hình thang cân.'),
          mc('g11-b25-d1-mc9', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Số đo của góc nhị diện $[B, SA, D]$ bằng:', ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'], 2, 'Vì $AB \\perp SA$ và $AD \\perp SA$ nên góc phẳng nhị diện của $[B, SA, D]$ là $\\widehat{BAD} = 90^\\circ$.'),
          mc('g11-b25-d1-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Góc giữa hai mặt phẳng $(SBC)$ và $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Giao tuyến là $BC$. Vì $AB \\perp BC$ và $SB \\perp BC$ nên góc giữa $(SBC)$ và $(ABCD)$ là $\\widehat{SBA} = 45^\\circ$ (do $SA = AB = a$).'),
          mc('g11-b25-d1-mc11', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có ba kích thước $AB = a, AD = b, AA\' = c$. Độ dài đường chéo $AC\'$ của hình hộp chữ nhật bằng:', ['$a + b + c$', '$\\sqrt{a^2 + b^2 + c^2}$', '$\\sqrt{a^2 + b^2}$', '$a^2 + b^2 + c^2$'], 1, 'Độ dài đường chéo hình hộp chữ nhật có ba kích thước $a, b, c$ là $d = \\sqrt{a^2 + b^2 + c^2}$.'),
          mc('g11-b25-d1-mc12', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $a$ và chiều cao $SO = \\dfrac{a\\sqrt{3}}{2}$. Góc giữa mặt bên $(SBC)$ và mặt đáy $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM \\perp BC, SM \\perp BC$, nên góc là $\\widehat{SMO}$. Ta có $OM = \\dfrac{a}{2} \\Rightarrow \\tan \\widehat{SMO} = \\dfrac{SO}{OM} = \\sqrt{3} \\Rightarrow \\widehat{SMO} = 60^\\circ$.'),
          tf('g11-b25-d1-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$ cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$.', [
            'Mặt phẳng $(SAC)$ vuông góc với mặt phẳng $(SBD)$.',
            'Mặt phẳng $(SBC)$ vuông góc với mặt phẳng $(SAB)$.',
            'Góc giữa mặt phẳng $(SCD)$ và mặt phẳng $(ABCD)$ là góc $\\widehat{SDA}$.',
            'Số đo góc giữa mặt phẳng $(SCD)$ và mặt phẳng $(ABCD)$ bằng $60^\\circ$.'
          ], [true, true, true, true], 'a) Đúng vì $BD \\perp (SAC)$. b) Đúng vì $BC \\perp (SAB)$. c) Đúng vì $AD \\perp CD, SD \\perp CD$. d) $\\tan \\widehat{SDA} = \\dfrac{SA}{AD} = \\sqrt{3} \\Rightarrow \\widehat{SDA} = 60^\\circ$.'),
          tf('g11-b25-d1-tf2', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $2a$, hai mặt bên $(SAB)$ và $(SAC)$ cùng vuông góc với mặt đáy $(ABC)$, biết $SA = a\\sqrt{3}$. Gọi $M$ là trung điểm của $BC$.', [
            '$SA \\perp (ABC)$.',
            'Mặt phẳng $(SBC)$ vuông góc với mặt phẳng $(SAM)$.',
            'Góc phẳng nhị diện của góc nhị diện $[S, BC, A]$ là góc $\\widehat{SMA}$.',
            'Số đo của góc nhị diện $[S, BC, A]$ bằng $45^\\circ$.'
          ], [true, true, true, true], 'a) Đúng theo Định lí 3. b) Đúng vì $BC \\perp (SAM)$. c) Đúng vì $AM \\perp BC, SM \\perp BC$. d) $AM = \\dfrac{2a\\sqrt{3}}{2} = a\\sqrt{3} = SA \\Rightarrow \\widehat{SMA} = 45^\\circ$.'),
          tf('g11-b25-d1-tf3', 'Xét tính đúng sai của các mệnh đề về các hình khối đặc biệt trong SGK Bài 25:', [
            'Hình hộp đứng có đáy là hình chữ nhật được gọi là hình hộp chữ nhật.',
            'Hình lập phương là hình hộp chữ nhật có tất cả các cạnh bằng nhau.',
            'Trong hình chóp đều, chân đường cao hạ từ đỉnh xuống mặt đáy trùng với tâm của đa giác đáy.',
            'Các cạnh bên của hình chóp cụt đều đôi một song song với nhau.'
          ], [true, true, true, false], 'a, b, c) Đúng. d) Sai vì các cạnh bên của hình chóp cụt đều đồng quy tại đỉnh của hình chóp đều sinh ra nó.'),
          tf('g11-b25-d1-tf4', 'Cho tứ diện đều $ABCD$ cạnh $a$. Gọi $M$ là trung điểm của $CD$ và $\\alpha$ là góc giữa hai mặt phẳng $(ACD)$ và $(BCD)$.', [
            'Góc $\\alpha$ chính là góc $\\widehat{AMB}$.',
            '$AM = BM = \\dfrac{a\\sqrt{3}}{2}$.',
            '$\\cos \\alpha = \\dfrac{1}{3}$.',
            'Hai mặt phẳng $(ABM)$ và $(ACD)$ vuông góc với nhau.'
          ], [true, true, true, true], 'a, b) Đúng vì $AM \\perp CD, BM \\perp CD$. c) Định lí côsin trong $\\triangle ABM$: $\\cos \\widehat{AMB} = \\dfrac{3a^2/4 + 3a^2/4 - a^2}{2 \\cdot 3a^2/4} = \\dfrac{1}{3}$. d) Đúng vì $CD \\perp (ABM)$.'),
          sa('g11-b25-d1-sa1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $4$, $SA \\perp (ABCD)$ và $SA = 4\\sqrt{3}$. Số đo góc giữa hai mặt phẳng $(SBC)$ và $(ABCD)$ bằng bao nhiêu độ?', 60, 'Góc giữa $(SBC)$ và $(ABCD)$ là $\\widehat{SBA}$. Ta có $\\tan \\widehat{SBA} = \\dfrac{SA}{AB} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ$.'),
          sa('g11-b25-d1-sa2', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và chiều cao $SO = 3$. Số đo góc giữa mặt bên và mặt đáy của hình chóp bằng bao nhiêu độ?', 45, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM = 3 = SO$. Góc giữa $(SBC)$ và $(ABCD)$ là $\\widehat{SMO} = 45^\\circ$.'),
          sa('g11-b25-d1-sa3', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 2, AD = 3, AA\' = 6$. Tính độ dài đường chéo $AC\'$ của hình hộp chữ nhật.', 7, '$AC\' = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = 7$.'),
          sa('g11-b25-d1-sa4', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Số đo của góc nhị diện $[A\', BC, D]$ bằng bao nhiêu độ?', 45, 'Vì $AB \\perp BC$ và $A\'B \\perp BC$ nên góc phẳng nhị diện của $[A\', BC, D]$ là $\\widehat{A\'BA} = 45^\\circ$.'),
          sa('g11-b25-d1-sa5', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $6$, $SA \\perp (ABC)$ và $SA = 3$. Số đo của góc nhị diện $[B, SA, C]$ bằng bao nhiêu độ?', 60, 'Vì $AB \\perp SA$ và $AC \\perp SA$ nên góc phẳng nhị diện của $[B, SA, C]$ là $\\widehat{BAC} = 60^\\circ$.'),
          sa('g11-b25-d1-sa6', 'Cho hình chóp cụt tứ giác đều $ABCD.A\'B\'C\'D\'$ có cạnh đáy lớn $AB = 8$, cạnh đáy nhỏ $A\'B\' = 2$ và cạnh bên $AA\' = 5$. Tính chiều cao của mặt bên hình chóp cụt đều.', 4, 'Mặt bên $ABB\'A\'$ là hình thang cân có hai đáy $8$ và $2$, cạnh bên $5$. Chiều cao mặt bên là $h_b = \\sqrt{5^2 - \\left(\\dfrac{8-2}{2}\\right)^2} = \\sqrt{25 - 9} = 4$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-25-de-2',
        'Đề ôn số 2 — Bài 25. Hai mặt phẳng vuông góc',
        'Đề ôn tập số 2 nâng cao kỹ năng tính góc nhị diện, góc giữa hai mặt phẳng và bài toán hình chóp đều, chóp cụt đều.',
        [
          mc('g11-b25-d2-mc1', 'Cho hình chóp $S.ABC$ có hai mặt bên $(SAB)$ và $(SAC)$ cùng vuông góc với mặt đáy $(ABC)$. Khẳng định nào sau đây ĐÚNG?', ['$SB \\perp (ABC)$', '$SC \\perp (ABC)$', '$SA \\perp (ABC)$', '$BC \\perp (SAB)$'], 2, 'Hai mặt phẳng $(SAB)$ và $(SAC)$ cắt nhau theo giao tuyến $SA$ và cùng vuông góc với $(ABC)$ nên $SA \\perp (ABC)$.'),
          mc('g11-b25-d2-mc2', 'Cho hình chóp $S.ABC$ có tam giác $SAB$ đều cạnh $a$ và nằm trong mặt phẳng vuông góc với đáy $(ABC)$. Gọi $H$ là trung điểm của $AB$. Khi đó đường thẳng nào vuông góc với mặt phẳng $(ABC)$?', ['$SA$', '$SB$', '$SH$', '$SC$'], 2, 'Vì $(SAB) \\perp (ABC)$ theo giao tuyến $AB$, mà $SH \\subset (SAB)$ và $SH \\perp AB$ nên $SH \\perp (ABC)$.'),
          mc('g11-b25-d2-mc3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Số đo của góc nhị diện $[A, BB\', C]$ bằng:', ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'], 2, 'Vì $AB \\perp BB\'$ và $CB \\perp BB\'$ nên góc phẳng nhị diện của $[A, BB\', C]$ là $\\widehat{ABC} = 90^\\circ$.'),
          mc('g11-b25-d2-mc4', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = \\dfrac{a\\sqrt{6}}{2}$. Góc giữa hai mặt phẳng $(SBD)$ và $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'], 2, 'Gọi $O$ là tâm đáy $\\Rightarrow AO \\perp BD, SO \\perp BD$, nên góc giữa $(SBD)$ và $(ABCD)$ là $\\widehat{SOA}$. Ta có $AO = \\dfrac{a\\sqrt{2}}{2} \\Rightarrow \\tan \\widehat{SOA} = \\dfrac{SA}{AO} = \\sqrt{3} \\Rightarrow \\widehat{SOA} = 60^\\circ$.'),
          mc('g11-b25-d2-mc5', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác đều cạnh $a$ và $AA\' = \\dfrac{3a}{2}$. Góc giữa hai mặt phẳng $(A\'BC)$ và $(ABC)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Gọi $M$ là trung điểm $BC \\Rightarrow AM \\perp BC, A\'M \\perp BC$, nên góc là $\\widehat{A\'MA}$. Ta có $AM = \\dfrac{a\\sqrt{3}}{2} \\Rightarrow \\tan \\widehat{A\'MA} = \\dfrac{AA\'}{AM} = \\sqrt{3} \\Rightarrow \\widehat{A\'MA} = 60^\\circ$.'),
          mc('g11-b25-d2-mc6', 'Cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $a$. Côsin của góc giữa mặt bên $(SBC)$ và mặt đáy $(ABCD)$ bằng:', ['$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}}{2}$'], 0, 'Gọi $O$ là tâm đáy, $M$ là trung điểm $BC$. Ta có $OM = \\dfrac{a}{2}$ và $SM = \\dfrac{a\\sqrt{3}}{2}$ (do $\\triangle SBC$ đều). Vậy $\\cos \\widehat{SMO} = \\dfrac{OM}{SM} = \\dfrac{1}{\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$.'),
          mc('g11-b25-d2-mc7', 'Số mặt phẳng đối xứng của một hình hộp chữ nhật có ba kích thước đôi một khác nhau là:', ['1', '2', '3', '6'], 2, 'Hình hộp chữ nhật có 3 kích thước khác nhau có đúng 3 mặt phẳng đối xứng đi qua trung điểm các cặp cạnh song song.'),
          mc('g11-b25-d2-mc8', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $ABC$ là tam giác vuông cân tại $B$ với $AB = BC = a$ và $SA = a$. Góc giữa hai mặt phẳng $(SBC)$ và $(ABC)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 1, 'Vì $BC \\perp AB$ và $BC \\perp SB$ nên góc giữa $(SBC)$ và $(ABC)$ là $\\widehat{SBA}$. Do $SA = AB = a$ nên $\\widehat{SBA} = 45^\\circ$.'),
          mc('g11-b25-d2-mc9', 'Trong các mệnh đề sau, mệnh đề nào ĐÚNG?', ['Hai mặt phẳng cùng vuông góc với mặt phẳng thứ ba thì song song với nhau', 'Hai mặt phẳng cùng vuông góc với mặt phẳng thứ ba thì vuông góc với nhau', 'Mọi mặt phẳng đi qua một đường thẳng vuông góc với $(P)$ đều vuông góc với $(P)$', 'Nếu $(P) \\perp (Q)$ thì mọi đường thẳng trong $(P)$ đều vuông góc với $(Q)$'], 2, 'Theo Định lí 1 SGK trang 47: Mọi mặt phẳng chứa đường thẳng $d \\perp (P)$ đều vuông góc với $(P)$.'),
          mc('g11-b25-d2-mc10', 'Một mái nhà hình chóp tứ giác đều có đáy là hình vuông cạnh $6\\text{ m}$ và các mặt bên nghiêng đều một góc $60^\\circ$ so với mặt phẳng nằm ngang. Chiều cao của mái nhà bằng:', ['$3\\text{ m}$', '$3\\sqrt{3}\\text{ m}$', '$6\\text{ m}$', '$2\\sqrt{3}\\text{ m}$'], 1, 'Khoảng cách từ tâm đáy đến cạnh đáy là $OM = 3\\text{ m}$. Chiều cao mái nhà là $SO = OM \\cdot \\tan 60^\\circ = 3\\sqrt{3}\\text{ m}$.'),
          mc('g11-b25-d2-mc11', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = a$. Côsin của góc giữa hai mặt phẳng $(ABC)$ và $(OBC)$ bằng:', ['$\\dfrac{1}{3}$', '$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{2}$'], 1, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM \\perp BC, AM \\perp BC$. Góc là $\\widehat{AMO}$. Ta có $OM = \\dfrac{a\\sqrt{2}}{2}, AM = \\dfrac{a\\sqrt{6}}{2} \\Rightarrow \\cos \\widehat{AMO} = \\dfrac{OM}{AM} = \\dfrac{\\sqrt{3}}{3}$.'),
          mc('g11-b25-d2-mc12', 'Cho hình chóp cụt tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy lớn $AB = 6a$, cạnh đáy nhỏ $A\'B\' = 3a$ và cạnh bên $AA\' = 2a$. Chiều cao $OO\'$ của hình chóp cụt đều bằng:', ['$a$', '$a\\sqrt{2}$', '$a\\sqrt{3}$', '$2a$'], 0, 'Bán kính ngoại tiếp hai đáy là $OA = 2a\\sqrt{3}$ và $O\'A\' = a\\sqrt{3} \\Rightarrow OA - O\'A\' = a\\sqrt{3}$. Chiều cao $OO\' = \\sqrt{AA\'^2 - (OA - O\'A\')^2} = \\sqrt{4a^2 - 3a^2} = a$.'),
          tf('g11-b25-d2-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2a$, tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy $(ABCD)$. Gọi $H, M$ lần lượt là trung điểm của $AB$ và $CD$.', [
            '$SH \\perp (ABCD)$ và $SH = a\\sqrt{3}$.',
            'Hai mặt phẳng $(SAD)$ và $(SBC)$ cùng vuông góc với mặt phẳng $(SAB)$.',
            'Góc phẳng nhị diện của góc nhị diện $[S, CD, A]$ là góc $\\widehat{SMH}$.',
            'Tang của góc giữa mặt phẳng $(SCD)$ và mặt phẳng $(ABCD)$ bằng $\\dfrac{\\sqrt{3}}{2}$.'
          ], [true, true, true, true], 'a) Đúng vì $\\triangle SAB$ đều cạnh $2a$. b) Đúng vì $AD \\perp (SAB)$ và $BC \\perp (SAB)$. c) Đúng vì $HM \\perp CD, SM \\perp CD$. d) $\\tan \\widehat{SMH} = \\dfrac{SH}{HM} = \\dfrac{a\\sqrt{3}}{2a} = \\dfrac{\\sqrt{3}}{2}$.'),
          tf('g11-b25-d2-tf2', 'Cho hình chóp cụt tứ giác đều $ABCD.A\'B\'C\'D\'$ có tâm hai đáy là $O, O\'$, cạnh đáy lớn $AB = 4a$, cạnh đáy nhỏ $A\'B\' = 2a$ và chiều cao $OO\' = a\\sqrt{3}$. Gọi $M, M\'$ lần lượt là trung điểm của $BC$ và $B\'C\'$.', [
            'Đường thẳng $OO\' \\perp (ABCD)$ và $OO\' \\perp (A\'B\'C\'D\')$.',
            'Độ dài đoạn thẳng $MM\'$ (chiều cao mặt bên) bằng $2a$.',
            'Góc giữa mặt bên $(BCC\'B\')$ và mặt đáy $(ABCD)$ bằng $60^\\circ$.',
            'Độ dài cạnh bên $BB\'$ bằng $a\\sqrt{5}$.'
          ], [true, true, true, true], 'a) Đúng. b) $OM = 2a, O\'M\' = a \\Rightarrow MM\' = \\sqrt{OO\'^2 + (OM - O\'M\')^2} = \\sqrt{3a^2 + a^2} = 2a$. c) $\\cos \\alpha = \\dfrac{a}{2a} = \\dfrac{1}{2} \\Rightarrow 60^\\circ$. d) $BB\' = \\sqrt{MM\'^2 + a^2} = a\\sqrt{5}$.'),
          tf('g11-b25-d2-tf3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Gọi $O$ là tâm của đáy $ABCD$.', [
            'Hai mặt phẳng $(ACC\'A\')$ và $(BDD\'B\')$ vuông góc với nhau.',
            'Số đo của góc nhị diện $[B, AC, D]$ bằng $180^\\circ$.',
            'Góc phẳng nhị diện của góc nhị diện $[A\', BD, A]$ là góc $\\widehat{A\'OA}$.',
            'Tang của góc giữa hai mặt phẳng $(A\'BD)$ và $(ABCD)$ bằng $\\sqrt{2}$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) Trong $\\triangle A\'AO$ vuông tại $A$: $AA\' = a, AO = \\dfrac{a\\sqrt{2}}{2} \\Rightarrow \\tan \\widehat{A\'OA} = \\dfrac{AA\'}{AO} = \\sqrt{2}$.'),
          tf('g11-b25-d2-tf4', 'Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy bằng $a$ và chiều cao $SO = \\dfrac{a\\sqrt{3}}{6}$. Gọi $M$ là trung điểm của $BC$.', [
            'Độ dài đoạn thẳng $AM$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Độ dài đoạn thẳng $OM$ bằng $\\dfrac{a\\sqrt{3}}{6}$.',
            'Góc giữa mặt bên $(SBC)$ và mặt đáy $(ABC)$ bằng $45^\\circ$.',
            'Diện tích xung quanh của hình chóp $S.ABC$ bằng $\\dfrac{a^2\\sqrt{6}}{4}$.'
          ], [true, true, true, true], 'a) Đúng. b) $OM = \\dfrac{1}{3} AM = \\dfrac{a\\sqrt{3}}{6}$. c) Vì $SO = OM$ nên $\\widehat{SMO} = 45^\\circ$. d) $SM = OM\\sqrt{2} = \\dfrac{a\\sqrt{6}}{6} \\Rightarrow S_{xq} = 3 \\cdot \\dfrac{1}{2} a \\cdot \\dfrac{a\\sqrt{6}}{6} = \\dfrac{a^2\\sqrt{6}}{4}$.'),
          sa('g11-b25-d2-sa1', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $8$ và trung đoạn (chiều cao mặt bên) $SM = 8$. Số đo góc giữa mặt bên và mặt đáy của hình chóp bằng bao nhiêu độ?', 60, 'Ta có $OM = \\dfrac{8}{2} = 4$ và $SM = 8 \\Rightarrow \\cos \\widehat{SMO} = \\dfrac{OM}{SM} = \\dfrac{1}{2} \\Rightarrow \\widehat{SMO} = 60^\\circ$.'),
          sa('g11-b25-d2-sa2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy. Tính độ dài đường cao $SH$ của hình chóp (làm tròn đến hàng phần trăm).', 5.2, 'Đường cao của tam giác đều $SAB$ cạnh $6$ là $SH = \\dfrac{6\\sqrt{3}}{2} = 3\\sqrt{3} \\approx 5,20$.'),
          sa('g11-b25-d2-sa3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có độ dài đường chéo $AC\' = 5\\sqrt{3}$. Tính độ dài cạnh của hình lập phương.', 5, 'Đường chéo hình lập phương cạnh $a$ là $a\\sqrt{3} = 5\\sqrt{3} \\Rightarrow a = 5$.'),
          sa('g11-b25-d2-sa4', 'Cho hình chóp cụt tứ giác đều có cạnh đáy lớn bằng $10$, cạnh đáy nhỏ bằng $4$ và chiều cao bằng $4$. Tính độ dài trung đoạn (chiều cao mặt bên) của hình chóp cụt đều.', 5, 'Hiệu hai bán kính nội tiếp đáy là $\\dfrac{10 - 4}{2} = 3$. Trung đoạn $d = \\sqrt{4^2 + 3^2} = 5$.'),
          sa('g11-b25-d2-sa5', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc, biết $OB = OC = 4$ và $OA = 2\\sqrt{6}$. Số đo góc giữa hai mặt phẳng $(ABC)$ và $(OBC)$ bằng bao nhiêu độ?', 60, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM = 2\\sqrt{2}$. Khi đó $\\tan \\widehat{AMO} = \\dfrac{OA}{OM} = \\dfrac{2\\sqrt{6}}{2\\sqrt{2}} = \\sqrt{3} \\Rightarrow \\widehat{AMO} = 60^\\circ$.'),
          sa('g11-b25-d2-sa6', 'Một quyển sách được mở ra đặt trên bàn sao cho hai bìa sách hợp với nhau một góc nhị diện có số đo $120^\\circ$. Khi đó góc giữa hai mặt phẳng chứa hai bìa sách bằng bao nhiêu độ?', 60, 'Góc giữa hai mặt phẳng luôn nhỏ hơn hoặc bằng $90^\\circ$, nên bằng $180^\\circ - 120^\\circ = 60^\\circ$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 26. KHOẢNG CÁCH
  // =========================================================================
  {
    id: 'g11-bai-26',
    chapterId: 'g11-c7',
    title: 'Bài 26. Khoảng cách',
    description: 'Khoảng cách từ một điểm đến một đường thẳng, đến một mặt phẳng; khoảng cách giữa đường thẳng và mặt phẳng song song, giữa hai mặt phẳng song song; đường vuông góc chung và khoảng cách giữa hai đường thẳng chéo nhau.',
    pageRange: 'Trang 54 – 60 (Tập 2)',
    keyTopics: [
      'Khoảng cách từ điểm $M$ đến đường thẳng $\\Delta$: $d(M, \\Delta) = MH$ ($H$ là hình chiếu vuông góc của $M$ trên $\\Delta$)',
      'Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$: $d(M, (P)) = MH$ ($H$ là hình chiếu vuông góc của $M$ trên $(P)$)',
      'Khoảng cách giữa đường thẳng và mặt phẳng song song, giữa hai mặt phẳng song song',
      'Đường vuông góc chung và khoảng cách giữa hai đường thẳng chéo nhau: $d(a, b) = MN = d(a, (P))$ với $b \\subset (P) \\parallel a$'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-26-de-1',
        'Đề ôn số 1 — Bài 26. Khoảng cách',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 26 (trang 54–60 Tập 2).',
        [
          mc('g11-b26-d1-mc1', 'Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là:', ['Độ dài đoạn thẳng $MA$ với $A$ là điểm bất kì thuộc $(P)$', 'Độ dài đoạn thẳng $MH$ với $H$ là hình chiếu vuông góc của $M$ trên $(P)$', 'Lớn nhất trong các khoảng cách từ $M$ đến một điểm thuộc $(P)$', 'Luôn bằng $0$ với mọi điểm $M$'], 1, 'Theo định nghĩa SGK trang 54: Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là độ dài đoạn thẳng $MH$, với $H$ là hình chiếu vuông góc của $M$ trên $(P)$.'),
          mc('g11-b26-d1-mc2', 'Cho đường thẳng $a$ song song với mặt phẳng $(P)$. Khoảng cách giữa đường thẳng $a$ và mặt phẳng $(P)$ là:', ['Khoảng cách từ một điểm bất kì trên $a$ đến mặt phẳng $(P)$', 'Độ dài đoạn thẳng nối một điểm trên $a$ và một điểm trên $(P)$', 'Luôn bằng $0$', 'Phụ thuộc vào vị trí điểm lấy trên $a$'], 0, 'Theo SGK trang 55: Khoảng cách giữa đường thẳng $a$ và mặt phẳng $(P)$ song song với $a$ là khoảng cách từ một điểm bất kì trên $a$ đến $(P)$.'),
          mc('g11-b26-d1-mc3', 'Đoạn vuông góc chung của hai đường thẳng chéo nhau $a$ và $b$ là đoạn thẳng $MN$ ($M \\in a, N \\in b$) thỏa mãn:', ['$MN \\parallel a$ và $MN \\parallel b$', '$MN \\perp a$ và $MN \\perp b$', '$MN$ cắt $a$ nhưng không vuông góc với $b$', '$MN$ có độ dài lớn nhất trong các đoạn nối từ $a$ đến $b$'], 1, 'Theo SGK trang 57: Đường thẳng $\\Delta$ cắt hai đường thẳng chéo nhau $a, b$ tại $M, N$ và cùng vuông góc với cả $a$ và $b$ thì $MN$ là đoạn vuông góc chung của $a$ và $b$.'),
          mc('g11-b26-d1-mc4', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách từ điểm $A$ đến mặt phẳng $(A\'B\'C\'D\')$ bằng:', ['$a$', '$a\\sqrt{2}$', '$a\\sqrt{3}$', '$\\dfrac{a}{2}$'], 0, 'Vì $AA\' \\perp (A\'B\'C\'D\')$ nên $d(A, (A\'B\'C\'D\')) = AA\' = a$.'),
          mc('g11-b26-d1-mc5', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách giữa hai mặt phẳng song song $(ABCD)$ và $(A\'B\'C\'D\')$ bằng:', ['$\\dfrac{a\\sqrt{2}}{2}$', '$a$', '$a\\sqrt{2}$', '$a\\sqrt{3}$'], 1, 'Khoảng cách giữa hai mặt đáy của hình lập phương cạnh $a$ bằng độ dài cạnh bên $AA\' = a$.'),
          mc('g11-b26-d1-mc6', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Đoạn vuông góc chung của hai đường thẳng chéo nhau $AA\'$ và $BC$ là:', ['$AB$', '$AC$', '$A\'B$', '$AD$'], 0, 'Ta có $AB \\perp AA\'$ (tại $A$) và $AB \\perp BC$ (tại $B$), nên $AB$ là đoạn vuông góc chung của $AA\'$ và $BC$, và $d(AA\', BC) = AB = a$.'),
          mc('g11-b26-d1-mc7', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách từ điểm $B$ đến mặt phẳng $(ACC\'A\')$ bằng:', ['$a$', '$\\dfrac{a}{2}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$a\\sqrt{2}$'], 2, 'Gọi $O$ là tâm hình vuông $ABCD \\Rightarrow BO \\perp (ACC\'A\')$. Vậy $d(B, (ACC\'A\')) = BO = \\dfrac{a\\sqrt{2}}{2}$.'),
          mc('g11-b26-d1-mc8', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng:', ['$a$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a\\sqrt{3}}{2}$', '$a\\sqrt{2}$'], 1, 'Kẻ $AH \\perp SB$ tại $H$. Vì $BC \\perp (SAB) \\Rightarrow BC \\perp AH \\Rightarrow AH \\perp (SBC)$. Trong $\\triangle SAB$ vuông cân tại $A$: $AH = \\dfrac{a\\sqrt{2}}{2}$.'),
          mc('g11-b26-d1-mc9', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = 3a, AD = 4a$ và $SA \\perp (ABCD)$. Khoảng cách giữa đường thẳng $CD$ và mặt phẳng $(SAB)$ bằng:', ['$3a$', '$4a$', '$5a$', '$\\dfrac{12a}{5}$'], 1, 'Vì $CD \\parallel (SAB)$ nên $d(CD, (SAB)) = d(D, (SAB)) = AD = 4a$ (do $AD \\perp (SAB)$).'),
          mc('g11-b26-d1-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$ và $SA \\perp (ABCD)$. Khoảng cách giữa hai đường thẳng chéo nhau $SA$ và $BC$ bằng:', ['$a$', '$a\\sqrt{2}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a}{2}$'], 0, 'Ta có $AB \\perp SA$ (tại $A$) và $AB \\perp BC$ (tại $B$), nên $AB$ là đoạn vuông góc chung của $SA$ và $BC$. Vậy $d(SA, BC) = AB = a$.'),
          mc('g11-b26-d1-mc11', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = a$, đáy $ABC$ là tam giác đều cạnh $a$. Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng:', ['$\\dfrac{a\\sqrt{21}}{7}$', '$\\dfrac{a\\sqrt{3}}{2}$', '$\\dfrac{a\\sqrt{7}}{7}$', '$\\dfrac{a\\sqrt{3}}{3}$'], 0, 'Gọi $M$ là trung điểm $BC \\Rightarrow BC \\perp (SAM)$. Kẻ $AH \\perp SM \\Rightarrow AH \\perp (SBC)$. Ta có $\\dfrac{1}{AH^2} = \\dfrac{1}{SA^2} + \\dfrac{1}{AM^2} = \\dfrac{1}{a^2} + \\dfrac{4}{3a^2} = \\dfrac{7}{3a^2} \\Rightarrow AH = \\dfrac{a\\sqrt{21}}{7}$.'),
          mc('g11-b26-d1-mc12', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = a$. Khoảng cách từ điểm $O$ đến mặt phẳng $(ABC)$ bằng:', ['$\\dfrac{a\\sqrt{3}}{3}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a\\sqrt{6}}{3}$', '$\\dfrac{a}{3}$'], 0, 'Áp dụng công thức $\\dfrac{1}{d^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2} = \\dfrac{3}{a^2} \\Rightarrow d = \\dfrac{a\\sqrt{3}}{3}$.'),
          tf('g11-b26-d1-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, tâm $O$, cạnh bên $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$.', [
            'Khoảng cách từ điểm $S$ đến mặt phẳng $(ABCD)$ bằng $a\\sqrt{3}$.',
            'Khoảng cách từ điểm $C$ đến mặt phẳng $(SAB)$ bằng $a$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Khoảng cách từ điểm $O$ đến mặt phẳng $(SBC)$ bằng $\\dfrac{a\\sqrt{3}}{4}$.'
          ], [true, true, true, true], 'a, b) Đúng. c) Kẻ $AH \\perp SB \\Rightarrow AH = \\dfrac{SA \\cdot AB}{SB} = \\dfrac{a\\sqrt{3} \\cdot a}{2a} = \\dfrac{a\\sqrt{3}}{2}$. d) Vì $O$ là trung điểm $AC$ nên $d(O, (SBC)) = \\dfrac{1}{2} d(A, (SBC)) = \\dfrac{a\\sqrt{3}}{4}$.'),
          tf('g11-b26-d1-tf2', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 3a, AD = 4a, AA\' = 5a$.', [
            'Khoảng cách từ điểm $A$ đến đường thẳng $BD$ bằng $\\dfrac{12a}{5}$.',
            'Khoảng cách giữa hai mặt phẳng $(ABB\'A\')$ và $(CDD\'C\')$ bằng $4a$.',
            'Đoạn vuông góc chung của $AA\'$ và $B\'C\'$ là $A\'B\'$.',
            'Khoảng cách giữa hai đường thẳng chéo nhau $AA\'$ và $BD$ bằng $\\dfrac{12a}{5}$.'
          ], [true, true, true, true], 'a) Đường cao $AH$ của $\\triangle ABD$ vuông tại $A$ là $AH = \\dfrac{3a \\cdot 4a}{5a} = \\dfrac{12a}{5}$. b, c) Đúng. d) Vì $AA\' \\perp (ABCD)$ nên $AH$ là đoạn vuông góc chung của $AA\'$ và $BD$, suy ra $d(AA\', BD) = AH = \\dfrac{12a}{5}$.'),
          tf('g11-b26-d1-tf3', 'Xét tính đúng sai của các mệnh đề về khoảng cách trong không gian:', [
            'Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là khoảng cách nhỏ nhất từ $M$ đến một điểm bất kì thuộc $(P)$.',
            'Khoảng cách giữa hai đường thẳng chéo nhau $a$ và $b$ là khoảng cách nhỏ nhất giữa một điểm trên $a$ và một điểm trên $b$.',
            'Nếu đường thẳng $a$ song song với mặt phẳng $(P)$ chứa đường thẳng $b$ thì $d(a, b) = d(a, (P))$.',
            'Giữa hai đường thẳng chéo nhau luôn có duy nhất một đường vuông góc chung.'
          ], [true, true, true, true], 'Tất cả 4 mệnh đề đều đúng theo nội dung SGK Bài 26 (trang 54–59).'),
          tf('g11-b26-d1-tf4', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $2a$ và chiều cao $SO = a\\sqrt{3}$.', [
            'Khoảng cách từ điểm $S$ đến mặt phẳng $(ABCD)$ bằng $a\\sqrt{3}$.',
            'Khoảng cách từ tâm $O$ đến mặt bên $(SBC)$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Khoảng cách từ điểm $A$ đến mặt bên $(SBC)$ bằng $a\\sqrt{3}$.',
            'Khoảng cách giữa đường thẳng $AD$ và mặt phẳng $(SBC)$ bằng $a\\sqrt{3}$.'
          ], [true, true, true, true], 'a) Đúng. b) Gọi $M$ là trung điểm $BC \\Rightarrow OM = a, SO = a\\sqrt{3} \\Rightarrow SM = 2a$. Kẻ $OH \\perp SM \\Rightarrow d(O, (SBC)) = OH = \\dfrac{a\\sqrt{3}}{2}$. c, d) Vì $AD \\parallel (SBC)$ và $O$ là trung điểm $AC$ nên $d(AD, (SBC)) = d(A, (SBC)) = 2 d(O, (SBC)) = a\\sqrt{3}$.'),
          sa('g11-b26-d1-sa1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, $SA \\perp (ABCD)$ và $SA = 8$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ (viết dưới dạng số thập phân).', 4.8, '$d(A, (SBC)) = AH = \\dfrac{SA \\cdot AB}{\\sqrt{SA^2 + AB^2}} = \\dfrac{8 \\cdot 6}{10} = 4,8$.'),
          sa('g11-b26-d1-sa2', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = 3\\sqrt{3}$. Tính khoảng cách từ điểm $O$ đến mặt phẳng $(ABC)$.', 3, 'Áp dụng công thức $\\dfrac{1}{d^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2} = \\dfrac{3}{27} = \\dfrac{1}{9} \\Rightarrow d = 3$.'),
          sa('g11-b26-d1-sa3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $4$. Tính khoảng cách giữa hai đường thẳng chéo nhau $A\'B\'$ và $BC$.', 4, 'Đoạn vuông góc chung của $A\'B\'$ và $BC$ là $BB\' = 4$.'),
          sa('g11-b26-d1-sa4', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 6, AD = 8, AA\' = 5$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AA\'$ và $BD$ (viết dưới dạng số thập phân).', 4.8, 'Khoảng cách giữa $AA\'$ và $BD$ bằng đường cao $AH$ của $\\triangle ABD$ vuông tại $A$: $AH = \\dfrac{6 \\cdot 8}{10} = 4,8$.'),
          sa('g11-b26-d1-sa5', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $4$, $SA \\perp (ABCD)$ và $SA = 4$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AB$ và $SC$ (làm tròn đến hàng phần trăm).', 2.83, 'Vì $AB \\parallel (SCD)$ nên $d(AB, SC) = d(AB, (SCD)) = d(A, (SCD)) = \\dfrac{4\\sqrt{2}}{2} = 2\\sqrt{2} \\approx 2,83$.'),
          sa('g11-b26-d1-sa6', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác đều cạnh $4$ và cạnh bên $AA\' = 6$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(BCC\'B\')$ (làm tròn đến hàng phần trăm).', 3.46, 'Gọi $M$ là trung điểm $BC \\Rightarrow AM \\perp (BCC\'B\')$. Vậy $d(A, (BCC\'B\')) = AM = \\dfrac{4\\sqrt{3}}{2} = 2\\sqrt{3} \\approx 3,46$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-26-de-2',
        'Đề ôn số 2 — Bài 26. Khoảng cách',
        'Đề ôn tập số 2 nâng cao kỹ năng tính khoảng cách từ điểm đến mặt phẳng và khoảng cách giữa hai đường thẳng chéo nhau.',
        [
          mc('g11-b26-d2-mc1', 'Cho đường thẳng $d$ cắt mặt phẳng $(P)$ tại điểm $I$. Nếu hai điểm $A, B$ trên $d$ thỏa mãn $IA = k \\cdot IB$ ($k > 0$) thì tỉ số khoảng cách $\\dfrac{d(A, (P))}{d(B, (P))}$ bằng:', ['$k$', '$\\dfrac{1}{k}$', '$k^2$', '$\\sqrt{k}$'], 0, 'Theo định lí Thales (hai tam giác vuông đồng dạng), tỉ số khoảng cách từ $A$ và $B$ đến $(P)$ đúng bằng $\\dfrac{IA}{IB} = k$.'),
          mc('g11-b26-d2-mc2', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách từ điểm $A$ đến đường thẳng $B\'D\'$ bằng:', ['$a$', '$\\dfrac{a\\sqrt{6}}{2}$', '$a\\sqrt{2}$', '$\\dfrac{a\\sqrt{3}}{2}$'], 1, 'Gọi $O\'$ là tâm $A\'B\'C\'D\'$. Ta có $B\'D\' \\perp (ACC\'A\') \\Rightarrow B\'D\' \\perp AO\'$. Vậy $d(A, B\'D\') = AO\' = \\sqrt{AA\'^2 + A\'O\'^2} = \\sqrt{a^2 + \\dfrac{a^2}{2}} = \\dfrac{a\\sqrt{6}}{2}$.'),
          mc('g11-b26-d2-mc3', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách giữa hai đường thẳng chéo nhau $AC$ và $B\'D\'$ bằng:', ['$\\dfrac{a\\sqrt{2}}{2}$', '$a$', '$a\\sqrt{2}$', '$\\dfrac{a}{2}$'], 1, 'Gọi $O, O\'$ là tâm hai đáy. Khi đó $OO\' \\perp AC$ và $OO\' \\perp B\'D\'$, nên $OO\'$ là đoạn vuông góc chung của $AC$ và $B\'D\'$. Vậy $d(AC, B\'D\') = OO\' = a$.'),
          mc('g11-b26-d2-mc4', 'Cho tứ diện đều $ABCD$ cạnh $a$. Khoảng cách từ đỉnh $A$ đến mặt phẳng $(BCD)$ bằng:', ['$\\dfrac{a\\sqrt{6}}{3}$', '$\\dfrac{a\\sqrt{3}}{3}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a\\sqrt{3}}{2}$'], 0, 'Đường cao của tứ diện đều cạnh $a$ là $AG = \\sqrt{a^2 - \\left(\\dfrac{a\\sqrt{3}}{3}\\right)^2} = \\dfrac{a\\sqrt{6}}{3}$.'),
          mc('g11-b26-d2-mc5', 'Cho tứ diện đều $ABCD$ cạnh $a$. Khoảng cách giữa hai cạnh đối diện $AB$ và $CD$ bằng:', ['$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a\\sqrt{3}}{2}$', '$\\dfrac{a\\sqrt{6}}{3}$', '$\\dfrac{a}{2}$'], 0, 'Gọi $M, N$ lần lượt là trung điểm của $AB$ và $CD$. Khi đó $MN$ là đoạn vuông góc chung của $AB$ và $CD$, và $MN = \\sqrt{AN^2 - AM^2} = \\sqrt{\\dfrac{3a^2}{4} - \\dfrac{a^2}{4}} = \\dfrac{a\\sqrt{2}}{2}$.'),
          mc('g11-b26-d2-mc6', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Khoảng cách giữa hai đường thẳng chéo nhau $BD$ và $SC$ bằng:', ['$\\dfrac{a\\sqrt{6}}{6}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a\\sqrt{3}}{3}$', '$\\dfrac{a\\sqrt{6}}{3}$'], 0, 'Gọi $O$ là tâm đáy. Vì $BD \\perp (SAC)$ tại $O$, kẻ $OH \\perp SC$ tại $H$ thì $OH$ là đoạn vuông góc chung của $BD$ và $SC$. Ta có $OH = \\dfrac{1}{2} d(A, SC) = \\dfrac{1}{2} \\cdot \\dfrac{SA \\cdot AC}{SC} = \\dfrac{1}{2} \\cdot \\dfrac{a \\cdot a\\sqrt{2}}{a\\sqrt{3}} = \\dfrac{a\\sqrt{6}}{6}$.'),
          mc('g11-b26-d2-mc7', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Khoảng cách giữa hai đường thẳng chéo nhau $AB$ và $SD$ bằng:', ['$a$', '$\\dfrac{a\\sqrt{2}}{2}$', '$a\\sqrt{2}$', '$\\dfrac{a\\sqrt{3}}{2}$'], 0, 'Ta có $AD \\perp AB$ và $AD \\perp SD$ (do $CD \\perp (SAD)$), nên $AD$ là đoạn vuông góc chung của $AB$ và $SD$. Vậy $d(AB, SD) = AD = a$.'),
          mc('g11-b26-d2-mc8', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Khoảng cách giữa hai đường thẳng chéo nhau $AD$ và $SC$ bằng:', ['$a$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a\\sqrt{3}}{2}$', '$\\dfrac{a}{2}$'], 1, 'Vì $AD \\parallel (SBC)$ nên $d(AD, SC) = d(AD, (SBC)) = d(A, (SBC)) = \\dfrac{a\\sqrt{2}}{2}$.'),
          mc('g11-b26-d2-mc9', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $A$ với $AB = 3a, AC = 4a$. Khoảng cách giữa đường thẳng $AA\'$ và mặt phẳng $(BCC\'B\')$ bằng:', ['$3a$', '$4a$', '$5a$', '$\\dfrac{12a}{5}$'], 3, 'Kẻ $AH \\perp BC$ tại $H \\Rightarrow AH \\perp (BCC\'B\')$. Vì $AA\' \\parallel (BCC\'B\')$ nên $d(AA\', (BCC\'B\')) = AH = \\dfrac{3a \\cdot 4a}{5a} = \\dfrac{12a}{5}$.'),
          mc('g11-b26-d2-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$ cạnh $2a$, $SO \\perp (ABCD)$ và $SO = a\\sqrt{3}$. Khoảng cách từ điểm $O$ đến mặt phẳng $(SCD)$ bằng:', ['$\\dfrac{a\\sqrt{3}}{2}$', '$a\\sqrt{3}$', '$a$', '$\\dfrac{a\\sqrt{2}}{2}$'], 0, 'Gọi $M$ là trung điểm $CD \\Rightarrow OM = a, SO = a\\sqrt{3} \\Rightarrow OH = \\dfrac{SO \\cdot OM}{\\sqrt{SO^2 + OM^2}} = \\dfrac{a\\sqrt{3}}{2}$.'),
          mc('g11-b26-d2-mc11', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $G$ là trọng tâm tam giác $ABC$. Tỉ số khoảng cách $\\dfrac{d(G, (SBC))}{d(A, (SBC))}$ bằng:', ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$'], 1, 'Gọi $M$ là trung điểm $BC$. Đường thẳng $AG$ cắt $(SBC)$ tại $M$ và $GM = \\dfrac{1}{3} AM$, nên $\\dfrac{d(G, (SBC))}{d(A, (SBC))} = \\dfrac{GM}{AM} = \\dfrac{1}{3}$.'),
          mc('g11-b26-d2-mc12', 'Một căn phòng hình hộp chữ nhật có chiều dài $5\\text{ m}$, chiều rộng $4\\text{ m}$ và chiều cao $3\\text{ m}$. Khoảng cách từ một góc sàn nhà đến đường thẳng chứa cạnh trần đối diện chéo phía trên bằng:', ['$5\\text{ m}$', '$3\\text{ m}$', '$4\\text{ m}$', '$\\sqrt{34}\\text{ m}$'], 0, 'Chẳng hạn khoảng cách từ $A$ đến cạnh trần $C\'D\'$: Vì $C\'D\' \\perp (ADD\'A\')$ tại $D\'$ nên $d(A, C\'D\') = AD\' = \\sqrt{AD^2 + DD\'^2} = \\sqrt{4^2 + 3^2} = 5\\text{ m}$.'),
          tf('g11-b26-d2-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2a$, tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy. Gọi $H, M$ lần lượt là trung điểm của $AB$ và $CD$.', [
            'Khoảng cách từ điểm $S$ đến mặt phẳng $(ABCD)$ bằng $a\\sqrt{3}$.',
            'Khoảng cách từ điểm $H$ đến mặt phẳng $(SCD)$ bằng $\\dfrac{2a\\sqrt{21}}{7}$.',
            'Khoảng cách giữa đường thẳng $AB$ và mặt phẳng $(SCD)$ bằng $\\dfrac{2a\\sqrt{21}}{7}$.',
            'Khoảng cách giữa hai đường thẳng chéo nhau $AB$ và $SC$ bằng $\\dfrac{2a\\sqrt{21}}{7}$.'
          ], [true, true, true, true], 'a) $SH = a\\sqrt{3}$. b) Trong $\\triangle SHM$ vuông tại $H$: $SH = a\\sqrt{3}, HM = 2a, SM = a\\sqrt{7} \\Rightarrow d(H, (SCD)) = \\dfrac{SH \\cdot HM}{SM} = \\dfrac{2a\\sqrt{3}}{\\sqrt{7}} = \\dfrac{2a\\sqrt{21}}{7}$. c, d) Vì $AB \\parallel (SCD)$ nên $d(AB, SC) = d(AB, (SCD)) = d(H, (SCD))$.'),
          tf('g11-b26-d2-tf2', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$.', [
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(BDD\'B\')$ bằng $\\dfrac{a\\sqrt{2}}{2}$.',
            'Khoảng cách giữa đường thẳng $AA\'$ và mặt phẳng $(BDD\'B\')$ bằng $\\dfrac{a\\sqrt{2}}{2}$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(A\'BD)$ bằng $\\dfrac{a\\sqrt{3}}{3}$.',
            'Khoảng cách giữa hai mặt phẳng song song $(A\'BD)$ và $(CB\'D\')$ bằng $\\dfrac{a\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'a, b) Đúng (bằng $AO = \\dfrac{a\\sqrt{2}}{2}$). c) Tứ diện vuông $A.A\'BD$ có $AA\'=AB=AD=a \\Rightarrow d(A, (A\'BD)) = \\dfrac{a\\sqrt{3}}{3}$. d) Đường chéo $AC\' = a\\sqrt{3}$ bị hai mặt phẳng $(A\'BD)$ và $(CB\'D\')$ chia làm 3 phần bằng nhau nên khoảng cách giữa chúng bằng $\\dfrac{a\\sqrt{3}}{3}$.'),
          tf('g11-b26-d2-tf3', 'Cho tứ diện đều $ABCD$ cạnh $2a$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $CD$, $G$ là trọng tâm tam giác $BCD$.', [
            'Độ dài đoạn thẳng $AN$ bằng $a\\sqrt{3}$.',
            'Khoảng cách từ đỉnh $A$ đến mặt phẳng $(BCD)$ là $AG = \\dfrac{2a\\sqrt{6}}{3}$.',
            'Đoạn thẳng $MN$ là đoạn vuông góc chung của hai đường thẳng $AB$ và $CD$.',
            'Khoảng cách giữa hai đường thẳng $AB$ và $CD$ bằng $a\\sqrt{2}$.'
          ], [true, true, true, true], 'Theo công thức tứ diện đều cạnh $x = 2a$: $AN = \\dfrac{x\\sqrt{3}}{2} = a\\sqrt{3}$, $AG = \\dfrac{x\\sqrt{6}}{3} = \\dfrac{2a\\sqrt{6}}{3}$, $MN = \\dfrac{x\\sqrt{2}}{2} = a\\sqrt{2}$.'),
          tf('g11-b26-d2-tf4', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $B$ với $AB = a, BC = a\\sqrt{3}$ và cạnh bên $AA\' = a\\sqrt{3}$.', [
            'Khoảng cách giữa hai mặt đáy $(ABC)$ và $(A\'B\'C\')$ bằng $a\\sqrt{3}$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(BCC\'B\')$ bằng $a$.',
            'Khoảng cách từ điểm $B$ đến mặt phẳng $(ACC\'A\')$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Khoảng cách từ điểm $B$ đến mặt phẳng $(A\'BC)$ bằng $\\dfrac{a\\sqrt{3}}{2}$.'
          ], [true, true, true, false], 'a, b, c) Đúng. d) Vì $B \\in (A\'BC)$ nên $d(B, (A\'BC)) = 0$ (còn $d(A, (A\'BC)) = \\dfrac{a\\sqrt{3}}{2}$).'),
          sa('g11-b26-d2-sa1', 'Cho tứ diện đều $ABCD$ có cạnh bằng $4\\sqrt{2}$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AB$ và $CD$.', 4, 'Khoảng cách giữa hai cạnh đối của tứ diện đều cạnh $a$ là $d = \\dfrac{a\\sqrt{2}}{2} = \\dfrac{4\\sqrt{2} \\cdot \\sqrt{2}}{2} = 4$.'),
          sa('g11-b26-d2-sa2', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $3\\sqrt{3}$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(A\'BD)$.', 3, '$d(A, (A\'BD)) = \\dfrac{a\\sqrt{3}}{3} = \\dfrac{3\\sqrt{3} \\cdot \\sqrt{3}}{3} = 3$.'),
          sa('g11-b26-d2-sa3', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và chiều cao $SO = 4$. Tính khoảng cách từ tâm $O$ của đáy đến mặt bên $(SBC)$ (viết dưới dạng số thập phân).', 2.4, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM = 3, SO = 4 \\Rightarrow SM = 5$. Khi đó $d(O, (SBC)) = \\dfrac{SO \\cdot OM}{SM} = \\dfrac{4 \\cdot 3}{5} = 2,4$.'),
          sa('g11-b26-d2-sa4', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và chiều cao $SO = 4$. Tính khoảng cách từ điểm $A$ đến mặt bên $(SBC)$ (viết dưới dạng số thập phân).', 4.8, 'Vì $O$ là trung điểm $AC$ nên $d(A, (SBC)) = 2 d(O, (SBC)) = 2 \\cdot 2,4 = 4,8$.'),
          sa('g11-b26-d2-sa5', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, $SA \\perp (ABCD)$ và $SA = 8$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AD$ và $SC$ (viết dưới dạng số thập phân).', 4.8, 'Vì $AD \\parallel (SBC)$ nên $d(AD, SC) = d(AD, (SBC)) = d(A, (SBC)) = \\dfrac{SA \\cdot AB}{\\sqrt{SA^2 + AB^2}} = \\dfrac{8 \\cdot 6}{10} = 4,8$.'),
          sa('g11-b26-d2-sa6', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $ABC$ là tam giác vuông tại $B$, biết khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng $6$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến mặt phẳng $(SBC)$.', 2, 'Vì $AG$ cắt $(SBC)$ tại trung điểm $M$ của $BC$ và $GM = \\dfrac{1}{3} AM$ nên $d(G, (SBC)) = \\dfrac{1}{3} d(A, (SBC)) = \\dfrac{6}{3} = 2$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI 27. THỂ TÍCH
  // =========================================================================
  {
    id: 'g11-bai-27',
    chapterId: 'g11-c7',
    title: 'Bài 27. Thể tích',
    description: 'Công thức tính thể tích khối chóp, khối chóp cụt đều, khối lăng trụ, khối hộp chữ nhật và khối lập phương.',
    pageRange: 'Trang 61 – 63 (Tập 2)',
    keyTopics: [
      'Thể tích khối chóp: $V = \\dfrac{1}{3} S \\cdot h$',
      'Thể tích khối chóp cụt đều: $V = \\dfrac{1}{3} h (S + \\sqrt{SS\'} + S\')$',
      'Thể tích khối lăng trụ: $V = S \\cdot h$ (khối hộp chữ nhật: $V = abc$; khối lập phương: $V = a^3$)'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-bai-27-de-1',
        'Đề ôn số 1 — Bài 27. Thể tích',
        'Đề ôn tập số 1 bám sát Ví dụ, Luyện tập và Bài tập SGK Bài 27 (trang 61–63 Tập 2).',
        [
          mc('g11-b27-d1-mc1', 'Công thức tính thể tích $V$ của khối chóp có diện tích đáy $S$ và chiều cao $h$ là:', ['$V = S \\cdot h$', '$V = \\dfrac{1}{2} S \\cdot h$', '$V = \\dfrac{1}{3} S \\cdot h$', '$V = \\dfrac{1}{6} S \\cdot h$'], 2, 'Theo SGK trang 61: Thể tích khối chóp bằng một phần ba tích của diện tích đáy và chiều cao: $V = \\dfrac{1}{3} S \\cdot h$.'),
          mc('g11-b27-d1-mc2', 'Công thức tính thể tích $V$ của khối lăng trụ có diện tích đáy $S$ và chiều cao $h$ là:', ['$V = S \\cdot h$', '$V = \\dfrac{1}{3} S \\cdot h$', '$V = 3 S \\cdot h$', '$V = \\dfrac{1}{2} S \\cdot h$'], 0, 'Theo SGK trang 62: Thể tích khối lăng trụ bằng tích của diện tích đáy và chiều cao: $V = S \\cdot h$.'),
          mc('g11-b27-d1-mc3', 'Công thức tính thể tích $V$ của khối chóp cụt đều có chiều cao $h$ và diện tích hai đáy lần lượt là $S, S\'$ là:', ['$V = \\dfrac{1}{2} h (S + S\')$', '$V = \\dfrac{1}{3} h (S + S\')$', '$V = \\dfrac{1}{3} h (S + \\sqrt{SS\'} + S\')$', '$V = h (S + \\sqrt{SS\'} + S\')$'], 2, 'Theo SGK trang 61: $V = \\dfrac{1}{3} h (S + \\sqrt{SS\'} + S\')$.'),
          mc('g11-b27-d1-mc4', 'Cho khối chóp có diện tích đáy $S = 12a^2$ và chiều cao $h = 5a$. Thể tích của khối chóp đã cho bằng:', ['$60a^3$', '$30a^3$', '$20a^3$', '$15a^3$'], 2, '$V = \\dfrac{1}{3} S \\cdot h = \\dfrac{1}{3} \\cdot 12a^2 \\cdot 5a = 20a^3$.'),
          mc('g11-b27-d1-mc5', 'Cho khối lăng trụ có diện tích đáy $S = 8a^2$ và chiều cao $h = 3a$. Thể tích của khối lăng trụ đã cho bằng:', ['$8a^3$', '$12a^3$', '$24a^3$', '$72a^3$'], 2, '$V = S \\cdot h = 8a^2 \\cdot 3a = 24a^3$.'),
          mc('g11-b27-d1-mc6', 'Cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = 3a$. Thể tích của khối chóp $S.ABCD$ bằng:', ['$a^3$', '$3a^3$', '$\\dfrac{a^3}{3}$', '$2a^3$'], 0, '$V = \\dfrac{1}{3} S_{ABCD} \\cdot SA = \\dfrac{1}{3} a^2 \\cdot 3a = a^3$.'),
          mc('g11-b27-d1-mc7', 'Cho khối chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $2a$, $SA \\perp (ABC)$ và $SA = a\\sqrt{3}$. Thể tích của khối chóp $S.ABC$ bằng:', ['$a^3$', '$3a^3$', '$a^3\\sqrt{3}$', '$\\dfrac{a^3}{3}$'], 0, 'Diện tích đáy $S_{\\triangle ABC} = \\dfrac{(2a)^2\\sqrt{3}}{4} = a^2\\sqrt{3}$. Thể tích $V = \\dfrac{1}{3} a^2\\sqrt{3} \\cdot a\\sqrt{3} = a^3$.'),
          mc('g11-b27-d1-mc8', 'Cho khối lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông cân tại $A$ với $AB = AC = 2a$ và cạnh bên $AA\' = 3a$. Thể tích của khối lăng trụ đã cho bằng:', ['$2a^3$', '$6a^3$', '$12a^3$', '$4a^3$'], 1, '$S_{\\triangle ABC} = \\dfrac{1}{2} \\cdot 2a \\cdot 2a = 2a^2 \\Rightarrow V = S_{\\triangle ABC} \\cdot AA\' = 2a^2 \\cdot 3a = 6a^3$.'),
          mc('g11-b27-d1-mc9', 'Thể tích của khối tứ diện đều có cạnh bằng $a$ là:', ['$\\dfrac{a^3\\sqrt{2}}{12}$', '$\\dfrac{a^3\\sqrt{3}}{12}$', '$\\dfrac{a^3\\sqrt{2}}{4}$', '$\\dfrac{a^3\\sqrt{6}}{12}$'], 0, 'Diện tích đáy $S = \\dfrac{a^2\\sqrt{3}}{4}$, chiều cao $h = \\dfrac{a\\sqrt{6}}{3} \\Rightarrow V = \\dfrac{1}{3} \\cdot \\dfrac{a^2\\sqrt{3}}{4} \\cdot \\dfrac{a\\sqrt{6}}{3} = \\dfrac{a^3\\sqrt{2}}{12}$.'),
          mc('g11-b27-d1-mc10', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = a, OB = 2a, OC = 3a$. Thể tích của khối tứ diện $OABC$ bằng:', ['$6a^3$', '$3a^3$', '$2a^3$', '$a^3$'], 3, '$V = \\dfrac{1}{6} OA \\cdot OB \\cdot OC = \\dfrac{1}{6} \\cdot a \\cdot 2a \\cdot 3a = a^3$.'),
          mc('g11-b27-d1-mc11', 'Cho khối chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $a$. Thể tích của khối chóp $S.ABCD$ bằng:', ['$\\dfrac{a^3\\sqrt{2}}{6}$', '$\\dfrac{a^3\\sqrt{2}}{3}$', '$\\dfrac{a^3\\sqrt{3}}{6}$', '$\\dfrac{a^3\\sqrt{2}}{2}$'], 0, 'Chiều cao $SO = \\sqrt{a^2 - \\left(\\dfrac{a\\sqrt{2}}{2}\\right)^2} = \\dfrac{a\\sqrt{2}}{2}$. Thể tích $V = \\dfrac{1}{3} a^2 \\cdot \\dfrac{a\\sqrt{2}}{2} = \\dfrac{a^3\\sqrt{2}}{6}$.'),
          mc('g11-b27-d1-mc12', 'Cho khối chóp cụt tứ giác đều có cạnh đáy lớn bằng $3a$, cạnh đáy nhỏ bằng $a$ và chiều cao bằng $3a$. Thể tích của khối chóp cụt đều đã cho bằng:', ['$13a^3$', '$10a^3$', '$39a^3$', '$9a^3$'], 0, 'Ta có $S = 9a^2, S\' = a^2, h = 3a \\Rightarrow V = \\dfrac{1}{3} \\cdot 3a (9a^2 + \\sqrt{9a^4} + a^2) = 13a^3$.'),
          tf('g11-b27-d1-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = a, AD = a\\sqrt{3}$, cạnh bên $SA \\perp (ABCD)$ và góc giữa $SC$ và mặt đáy bằng $60^\\circ$.', [
            'Độ dài đường chéo đáy $AC$ bằng $2a$.',
            'Chiều cao của hình chóp là $SA = 2a\\sqrt{3}$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $2a^3$.',
            'Thể tích của khối chóp $S.ABC$ bằng $a^3$.'
          ], [true, true, true, true], 'a) $AC = \\sqrt{a^2 + 3a^2} = 2a$. b) $SA = AC \\cdot \\tan 60^\\circ = 2a\\sqrt{3}$. c) $V_{S.ABCD} = \\dfrac{1}{3} (a \\cdot a\\sqrt{3}) \\cdot 2a\\sqrt{3} = 2a^3$. d) $V_{S.ABC} = \\dfrac{1}{2} V_{S.ABCD} = a^3$.'),
          tf('g11-b27-d1-tf2', 'Cho hình lăng trụ tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy bằng $2a$ và góc giữa đường thẳng $A\'B$ và mặt đáy $(ABC)$ bằng $60^\\circ$.', [
            'Diện tích đáy $S_{\\triangle ABC} = a^2\\sqrt{3}$.',
            'Chiều cao của khối lăng trụ là $AA\' = 2a\\sqrt{3}$.',
            'Thể tích của khối lăng trụ $ABC.A\'B\'C\'$ bằng $6a^3$.',
            'Thể tích của khối chóp $A\'.ABC$ bằng $2a^3$.'
          ], [true, true, true, true], 'a) $S_{\\triangle ABC} = \\dfrac{(2a)^2\\sqrt{3}}{4} = a^2\\sqrt{3}$. b) $AA\' = AB \\cdot \\tan 60^\\circ = 2a\\sqrt{3}$. c) $V = a^2\\sqrt{3} \\cdot 2a\\sqrt{3} = 6a^3$. d) $V_{A\'.ABC} = \\dfrac{1}{3} V = 2a^3$.'),
          tf('g11-b27-d1-tf3', 'Kim tự tháp Cheops ở Ai Cập có dạng hình chóp tứ giác đều với chiều cao khoảng $147\\text{ m}$ và đáy là hình vuông có cạnh dài khoảng $230\\text{ m}$ (Bài tập 7.28 SGK trang 63).', [
            'Diện tích đáy của kim tự tháp là $52\\,900\\text{ m}^2$.',
            'Thể tích của kim tự tháp được tính theo công thức $V = \\dfrac{1}{3} S \\cdot h$.',
            'Thể tích của kim tự tháp bằng $2\\,592\\,100\\text{ m}^3$.',
            'Nếu chiều cao giảm đi một nửa và giữ nguyên đáy thì thể tích giảm đi $4$ lần.'
          ], [true, true, true, false], 'a) $S = 230^2 = 52\\,900\\text{ m}^2$. b, c) $V = \\dfrac{1}{3} \\cdot 52\\,900 \\cdot 147 = 2\\,592\\,100\\text{ m}^3$. d) Sai vì nếu chiều cao giảm một nửa thì thể tích giảm 2 lần.'),
          tf('g11-b27-d1-tf4', 'Cho khối lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $a$.', [
            'Thể tích của khối lập phương bằng $a^3$.',
            'Thể tích của khối chóp $A\'.ABCD$ bằng $\\dfrac{a^3}{3}$.',
            'Thể tích của khối tứ diện $A\'ABD$ bằng $\\dfrac{a^3}{6}$.',
            'Thể tích của khối tứ diện đều $ACB\'D\'$ bằng $\\dfrac{a^3}{3}$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) Khối tứ diện đều $ACB\'D\'$ bằng khối lập phương trừ đi 4 khối tứ diện vuông góc ở 4 đỉnh (mỗi khối có thể tích $\\dfrac{a^3}{6}$): $V = a^3 - 4 \\cdot \\dfrac{a^3}{6} = \\dfrac{a^3}{3}$.'),
          sa('g11-b27-d1-sa1', 'Cho khối chóp có diện tích đáy bằng $15$ và chiều cao bằng $8$. Tính thể tích của khối chóp đó.', 40, '$V = \\dfrac{1}{3} \\cdot 15 \\cdot 8 = 40$.'),
          sa('g11-b27-d1-sa2', 'Cho khối hộp chữ nhật có ba kích thước lần lượt là $3, 4, 5$. Tính thể tích của khối hộp chữ nhật đó.', 60, '$V = 3 \\cdot 4 \\cdot 5 = 60$.'),
          sa('g11-b27-d1-sa3', 'Cho khối lập phương có độ dài đường chéo bằng $4\\sqrt{3}$. Tính thể tích của khối lập phương đó.', 64, 'Độ dài cạnh khối lập phương là $a = 4 \\Rightarrow V = 4^3 = 64$.'),
          sa('g11-b27-d1-sa4', 'Cho khối chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và cạnh bên bằng $5$. Tính thể tích của khối chóp (làm tròn đến hàng phần mười).', 31.7, 'Nửa đường chéo đáy $OA = 3\\sqrt{2} \\Rightarrow SO = \\sqrt{25 - 18} = \\sqrt{7}$. Thể tích $V = \\dfrac{1}{3} \\cdot 36 \\cdot \\sqrt{7} = 12\\sqrt{7} \\approx 31,7$.'),
          sa('g11-b27-d1-sa5', 'Cho khối chóp cụt đều có diện tích hai đáy lần lượt là $4\\text{ cm}^2$ và $16\\text{ cm}^2$, chiều cao bằng $6\\text{ cm}$. Tính thể tích của khối chóp cụt đều đó (đơn vị: $\\text{cm}^3$).', 56, '$V = \\dfrac{1}{3} \\cdot 6 \\cdot (4 + \\sqrt{4 \\cdot 16} + 16) = 2 \\cdot (4 + 8 + 16) = 56\\text{ cm}^3$.'),
          sa('g11-b27-d1-sa6', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = 3, OB = 4, OC = 6$. Tính thể tích của khối tứ diện $OABC$.', 12, '$V = \\dfrac{1}{6} \\cdot 3 \\cdot 4 \\cdot 6 = 12$.')
        ]
      ),
      makeLessonExam(
        'g11-bai-27-de-2',
        'Đề ôn số 2 — Bài 27. Thể tích',
        'Đề ôn tập số 2 nâng cao kỹ năng tính thể tích khối chóp, khối lăng trụ, khối chóp cụt đều và ứng dụng tính khoảng cách.',
        [
          mc('g11-b27-d2-mc1', 'Nếu tăng mỗi cạnh của một khối lập phương lên gấp $2$ lần thì thể tích của khối lập phương đó tăng lên gấp bao nhiêu lần?', ['$2$ lần', '$4$ lần', '$6$ lần', '$8$ lần'], 3, 'Vì $V\' = (2a)^3 = 8a^3 = 8V$ nên thể tích tăng gấp $8$ lần.'),
          mc('g11-b27-d2-mc2', 'Cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2a$, tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy. Thể tích của khối chóp $S.ABCD$ bằng:', ['$\\dfrac{4a^3\\sqrt{3}}{3}$', '$4a^3\\sqrt{3}$', '$\\dfrac{2a^3\\sqrt{3}}{3}$', '$\\dfrac{a^3\\sqrt{3}}{3}$'], 0, 'Đường cao của khối chóp là đường cao $SH$ của tam giác đều $SAB$ cạnh $2a$: $SH = a\\sqrt{3}$. Thể tích $V = \\dfrac{1}{3} (2a)^2 \\cdot a\\sqrt{3} = \\dfrac{4a^3\\sqrt{3}}{3}$.'),
          mc('g11-b27-d2-mc3', 'Cho khối chóp tam giác đều $S.ABC$ có cạnh đáy bằng $a$ và cạnh bên bằng $2a$. Thể tích của khối chóp $S.ABC$ bằng:', ['$\\dfrac{a^3\\sqrt{11}}{12}$', '$\\dfrac{a^3\\sqrt{11}}{4}$', '$\\dfrac{a^3\\sqrt{3}}{12}$', '$\\dfrac{a^3\\sqrt{33}}{12}$'], 0, 'Bán kính ngoại tiếp đáy $OA = \\dfrac{a\\sqrt{3}}{3} \\Rightarrow SO = \\sqrt{4a^2 - \\dfrac{a^2}{3}} = \\dfrac{a\\sqrt{33}}{3}$. Thể tích $V = \\dfrac{1}{3} \\cdot \\dfrac{a^2\\sqrt{3}}{4} \\cdot \\dfrac{a\\sqrt{33}}{3} = \\dfrac{a^3\\sqrt{11}}{12}$.'),
          mc('g11-b27-d2-mc4', 'Cho khối lăng trụ $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác đều cạnh $a$, hình chiếu vuông góc của $A\'$ trên mặt phẳng $(ABC)$ trùng với trọng tâm $G$ của tam giác $ABC$, biết cạnh bên $AA\' = a$. Thể tích của khối lăng trụ đã cho bằng:', ['$\\dfrac{a^3\\sqrt{2}}{4}$', '$\\dfrac{a^3\\sqrt{2}}{12}$', '$\\dfrac{a^3\\sqrt{3}}{4}$', '$\\dfrac{a^3\\sqrt{6}}{4}$'], 0, 'Ta có $AG = \\dfrac{a\\sqrt{3}}{3} \\Rightarrow A\'G = \\sqrt{a^2 - \\dfrac{a^2}{3}} = \\dfrac{a\\sqrt{6}}{3}$. Thể tích $V = S_{\\triangle ABC} \\cdot A\'G = \\dfrac{a^2\\sqrt{3}}{4} \\cdot \\dfrac{a\\sqrt{6}}{3} = \\dfrac{a^3\\sqrt{2}}{4}$.'),
          mc('g11-b27-d2-mc5', 'Cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình thoi cạnh $a$, $\\widehat{BAD} = 60^\\circ$, $SA \\perp (ABCD)$ và $SA = a$. Thể tích của khối chóp $S.ABCD$ bằng:', ['$\\dfrac{a^3\\sqrt{3}}{6}$', '$\\dfrac{a^3\\sqrt{3}}{3}$', '$\\dfrac{a^3\\sqrt{3}}{2}$', '$\\dfrac{a^3}{6}$'], 0, 'Diện tích hình thoi $S_{ABCD} = a^2 \\sin 60^\\circ = \\dfrac{a^2\\sqrt{3}}{2} \\Rightarrow V = \\dfrac{1}{3} \\cdot \\dfrac{a^2\\sqrt{3}}{2} \\cdot a = \\dfrac{a^3\\sqrt{3}}{6}$.'),
          mc('g11-b27-d2-mc6', 'Cho khối hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có diện tích các mặt $(ABCD), (ABB\'A\'), (ADD\'A\')$ lần lượt bằng $6a^2, 8a^2, 12a^2$. Thể tích của khối hộp chữ nhật đã cho bằng:', ['$24a^3$', '$48a^3$', '$16a^3$', '$576a^3$'], 0, 'Gọi ba kích thước là $x, y, z$. Ta có $xy = 6a^2, xz = 8a^2, yz = 12a^2 \\Rightarrow (xyz)^2 = 6 \\cdot 8 \\cdot 12 a^6 = 576a^6 \\Rightarrow V = xyz = 24a^3$.'),
          mc('g11-b27-d2-mc7', 'Cho khối chóp $S.ABC$ có thể tích bằng $V$. Gọi $M, N$ lần lượt là trung điểm của $SB$ và $SC$. Thể tích của khối chóp $S.AMN$ bằng:', ['$\\dfrac{V}{2}$', '$\\dfrac{V}{3}$', '$\\dfrac{V}{4}$', '$\\dfrac{V}{6}$'], 2, 'Theo tỉ số thể tích (hoặc tỉ số diện tích đáy $\\dfrac{S_{\\triangle SMN}}{S_{\\triangle SBC}} = \\dfrac{1}{4}$ và chung đường cao từ $A$), ta có $V_{S.AMN} = \\dfrac{1}{4} V$.'),
          mc('g11-b27-d2-mc8', 'Cho khối lăng trụ $ABC.A\'B\'C\'$ có thể tích bằng $V$. Thể tích của khối tứ diện $A\'.ABC$ bằng:', ['$\\dfrac{V}{2}$', '$\\dfrac{V}{3}$', '$\\dfrac{2V}{3}$', '$\\dfrac{V}{6}$'], 1, 'Khối chóp $A\'.ABC$ có cùng đáy và cùng chiều cao với khối lăng trụ nên $V_{A\'.ABC} = \\dfrac{1}{3} V$.'),
          mc('g11-b27-d2-mc9', 'Cho khối lăng trụ $ABC.A\'B\'C\'$ có thể tích bằng $V$. Thể tích của khối chóp tứ giác $A\'.BCC\'B\'$ bằng:', ['$\\dfrac{V}{3}$', '$\\dfrac{V}{2}$', '$\\dfrac{2V}{3}$', '$\\dfrac{3V}{4}$'], 2, '$V_{A\'.BCC\'B\'} = V - V_{A\'.ABC} = V - \\dfrac{1}{3} V = \\dfrac{2}{3} V$.'),
          mc('g11-b27-d2-mc10', 'Cho khối chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $ABC$ là tam giác vuông tại $B$ với $AB = 3a, BC = 4a$ và góc giữa mặt phẳng $(SBC)$ và mặt đáy bằng $60^\\circ$. Thể tích của khối chóp $S.ABC$ bằng:', ['$6a^3\\sqrt{3}$', '$18a^3\\sqrt{3}$', '$6a^3$', '$12a^3\\sqrt{3}$'], 0, 'Góc giữa $(SBC)$ và $(ABC)$ là $\\widehat{SBA} = 60^\\circ \\Rightarrow SA = AB \\tan 60^\\circ = 3a\\sqrt{3}$. Thể tích $V = \\dfrac{1}{3} \\cdot \\left(\\dfrac{1}{2} \\cdot 3a \\cdot 4a\\right) \\cdot 3a\\sqrt{3} = 6a^3\\sqrt{3}$.'),
          mc('g11-b27-d2-mc11', 'Một cái xô có dạng hình chóp cụt tứ giác đều với cạnh đáy lớn ở miệng xô là $30\\text{ cm}$, cạnh đáy nhỏ ở đáy xô là $20\\text{ cm}$ và chiều cao của xô là $30\\text{ cm}$. Dung tích của cái xô đó bằng bao nhiêu lít ($1\\text{ lít} = 1000\\text{ cm}^3$)?', ['$19\\text{ lít}$', '$15\\text{ lít}$', '$21\\text{ lít}$', '$18\\text{ lít}$'], 0, '$V = \\dfrac{1}{3} \\cdot 30 \\cdot (30^2 + 30 \\cdot 20 + 20^2) = 10 \\cdot (900 + 600 + 400) = 19\\,000\\text{ cm}^3 = 19\\text{ lít}$.'),
          mc('g11-b27-d2-mc12', 'Cho khối chóp có thể tích $V = 12a^3$ và diện tích mặt bên $(SBC)$ bằng $6a^2$. Khoảng cách từ đỉnh $A$ đến mặt phẳng $(SBC)$ bằng:', ['$2a$', '$3a$', '$6a$', '$4a$'], 2, 'Ta có $V = \\dfrac{1}{3} S_{\\triangle SBC} \\cdot d(A, (SBC)) \\Rightarrow d(A, (SBC)) = \\dfrac{3V}{S_{\\triangle SBC}} = \\dfrac{36a^3}{6a^2} = 6a$.'),
          tf('g11-b27-d2-tf1', 'Cho hình chóp cụt tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy lớn $AB = 4a$, cạnh đáy nhỏ $A\'B\' = 2a$ và chiều cao $OO\' = 3a$.', [
            'Diện tích đáy lớn $S_{\\triangle ABC} = 4a^2\\sqrt{3}$.',
            'Diện tích đáy nhỏ $S_{\\triangle A\'B\'C\'} = a^2\\sqrt{3}$.',
            'Trung bình nhân diện tích hai đáy là $\\sqrt{S \\cdot S\'} = 2a^2\\sqrt{3}$.',
            'Thể tích của khối chóp cụt đều đã cho bằng $7a^3\\sqrt{3}$.'
          ], [true, true, true, true], 'Theo công thức: $V = \\dfrac{1}{3} \\cdot 3a (4a^2\\sqrt{3} + 2a^2\\sqrt{3} + a^2\\sqrt{3}) = 7a^3\\sqrt{3}$.'),
          tf('g11-b27-d2-tf2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang vuông tại $A$ và $B$ với $AB = BC = a, AD = 2a$, cạnh bên $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$.', [
            'Diện tích hình thang $ABCD$ bằng $\\dfrac{3a^2}{2}$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $\\dfrac{a^3\\sqrt{3}}{2}$.',
            'Thể tích của khối chóp $S.ACD$ bằng $\\dfrac{a^3\\sqrt{3}}{3}$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng $\\dfrac{a\\sqrt{3}}{2}$.'
          ], [true, true, true, true], 'a) $S_{ABCD} = \\dfrac{(a + 2a)a}{2} = \\dfrac{3a^2}{2}$. b) $V_{S.ABCD} = \\dfrac{1}{3} \\cdot \\dfrac{3a^2}{2} \\cdot a\\sqrt{3} = \\dfrac{a^3\\sqrt{3}}{2}$. c) $S_{\\triangle ACD} = a^2 \\Rightarrow V_{S.ACD} = \\dfrac{a^3\\sqrt{3}}{3}$. d) Kẻ $AH \\perp SB \\Rightarrow AH \\perp (SBC)$ và $AH = \\dfrac{SA \\cdot AB}{SB} = \\dfrac{a\\sqrt{3} \\cdot a}{2a} = \\dfrac{a\\sqrt{3}}{2}$.'),
          tf('g11-b27-d2-tf3', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = 2a, OB = 3a, OC = 6a$.', [
            'Thể tích của khối tứ diện $OABC$ bằng $6a^3$.',
            'Khoảng cách từ điểm $O$ đến mặt phẳng $(ABC)$ là $h = \\dfrac{6a}{\\sqrt{14}}$.',
            'Diện tích tam giác $ABC$ được tính bởi công thức $S_{\\triangle ABC} = \\dfrac{3V}{h}$.',
            'Diện tích tam giác $ABC$ bằng $3a^2\\sqrt{14}$.'
          ], [true, true, true, true], 'a) $V = \\dfrac{1}{6} \\cdot 2a \\cdot 3a \\cdot 6a = 6a^3$. b) $\\dfrac{1}{h^2} = \\dfrac{1}{4a^2} + \\dfrac{1}{9a^2} + \\dfrac{1}{36a^2} = \\dfrac{14}{36a^2} \\Rightarrow h = \\dfrac{6a}{\\sqrt{14}}$. c, d) $S_{\\triangle ABC} = \\dfrac{3V}{h} = \\dfrac{18a^3}{6a/\\sqrt{14}} = 3a^2\\sqrt{14}$.'),
          tf('g11-b27-d2-tf4', 'Cho khối lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $B$ với $AB = 3, BC = 4$ và diện tích mặt bên $ACC\'A\'$ bằng $35$.', [
            'Độ dài cạnh $AC$ bằng $5$.',
            'Độ dài cạnh bên $AA\'$ bằng $7$.',
            'Diện tích đáy $S_{\\triangle ABC} = 6$.',
            'Thể tích của khối lăng trụ $ABC.A\'B\'C\'$ bằng $42$.'
          ], [true, true, true, true], 'a) $AC = \\sqrt{3^2 + 4^2} = 5$. b) $AA\' = \\dfrac{35}{5} = 7$. c) $S_{\\triangle ABC} = \\dfrac{1}{2} \\cdot 3 \\cdot 4 = 6$. d) $V = 6 \\cdot 7 = 42$.'),
          sa('g11-b27-d2-sa1', 'Cho khối lăng trụ có thể tích bằng $36$. Gọi $M$ là một điểm bất kì trên cạnh bên $AA\'$. Tính thể tích của khối chóp tứ giác $M.BCC\'B\'$.', 24, 'Khối chóp $M.BCC\'B\'$ luôn có thể tích bằng $\\dfrac{2}{3} V_{\\text{lăng trụ}} = \\dfrac{2}{3} \\cdot 36 = 24$.'),
          sa('g11-b27-d2-sa2', 'Cho khối tứ diện đều $ABCD$ có cạnh bằng $2\\sqrt{3}$. Tính thể tích của khối tứ diện đều đó (làm tròn đến hàng phần trăm).', 4.9, '$V = \\dfrac{a^3\\sqrt{2}}{12} = \\dfrac{24\\sqrt{3} \\cdot \\sqrt{2}}{12} = 2\\sqrt{6} \\approx 4,90$.'),
          sa('g11-b27-d2-sa3', 'Cho khối hộp chữ nhật có diện tích ba mặt chung một đỉnh lần lượt là $12, 15, 20$. Tính thể tích của khối hộp chữ nhật đó.', 60, '$V = \\sqrt{12 \\cdot 15 \\cdot 20} = \\sqrt{3600} = 60$.'),
          sa('g11-b27-d2-sa4', 'Cho khối chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $6$ và góc giữa mặt bên và mặt đáy bằng $60^\\circ$. Tính thể tích của khối chóp (làm tròn đến hàng phần mười).', 62.4, '$OM = 3 \\Rightarrow SO = 3\\sqrt{3} \\Rightarrow V = \\dfrac{1}{3} \\cdot 36 \\cdot 3\\sqrt{3} = 36\\sqrt{3} \\approx 62,4$.'),
          sa('g11-b27-d2-sa5', 'Một bể cá hình hộp chữ nhật có chiều dài $80\\text{ cm}$, chiều rộng $40\\text{ cm}$ và mực nước trong bể cao $30\\text{ cm}$. Khi thả một hòn đá cảnh ngập hoàn toàn vào bể thì mực nước dâng lên thành $35\\text{ cm}$. Thể tích của hòn đá cảnh bằng bao nhiêu đề-xi-mét khối ($\\text{dm}^3$)?', 16, 'Thể tích hòn đá bằng phần nước dâng lên: $V = 8 \\cdot 4 \\cdot (3,5 - 3,0) = 16\\text{ dm}^3$.'),
          sa('g11-b27-d2-sa6', 'Cho khối chóp $S.ABC$ có thể tích bằng $48$ và diện tích tam giác $SBC$ bằng $18$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$.', 8, '$d(A, (SBC)) = \\dfrac{3V}{S_{\\triangle SBC}} = \\dfrac{3 \\cdot 48}{18} = 8$.')
        ]
      )
    ]
  },

  // =========================================================================
  // BÀI TẬP CUỐI CHƯƠNG VII
  // =========================================================================
  {
    id: 'g11-ontap-chuong-7',
    chapterId: 'g11-c7',
    title: 'Bài tập cuối chương VII — Quan hệ vuông góc trong không gian',
    description: 'Tổng hợp toàn bộ lý thuyết, phương pháp chứng minh vuông góc, tính góc, khoảng cách và thể tích khối đa diện.',
    pageRange: 'Trang 64 – 65 (Tập 2)',
    keyTopics: [
      'Góc giữa hai đường thẳng, giữa đường thẳng và mặt phẳng, góc nhị diện và góc giữa hai mặt phẳng',
      'Chứng minh đường thẳng vuông góc với mặt phẳng, hai mặt phẳng vuông góc',
      'Khoảng cách từ điểm đến mặt phẳng, khoảng cách giữa hai đường thẳng chéo nhau và thể tích khối chóp, chóp cụt đều, lăng trụ'
    ],
    practiceExams: [
      makeLessonExam(
        'g11-ontap-c7-de-1',
        'Đề ôn số 1 — Ôn tập cuối chương VII',
        'Đề ôn tập tổng hợp Chương VII số 1 bám sát Bài tập cuối chương VII SGK (trang 64–65 Tập 2).',
        [
          mc('g11-oc7-d1-mc1', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai đường thẳng $AC$ và $DA\'$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Vì $DA\' \\parallel CB\'$ nên $(AC, DA\') = (AC, CB\') = \\widehat{ACB\'} = 60^\\circ$ (do $\\triangle ACB\'$ đều).'),
          mc('g11-oc7-d1-mc2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi tâm $O$ và $SA \\perp (ABCD)$. Khẳng định nào sau đây ĐÚNG?', ['$BD \\perp (SAC)$', '$AC \\perp (SBD)$', '$AB \\perp (SAD)$', '$CD \\perp (SBC)$'], 0, 'Vì $BD \\perp AC$ (đáy là hình thoi) và $BD \\perp SA$ (do $SA \\perp (ABCD)$) nên $BD \\perp (SAC)$.'),
          mc('g11-oc7-d1-mc3', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $ABC$ là tam giác đều cạnh $a$ và $SA = a\\sqrt{3}$. Góc giữa đường thẳng $SB$ và mặt phẳng $(ABC)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Hình chiếu của $SB$ trên $(ABC)$ là $AB$. Ta có $\\tan \\widehat{SBA} = \\dfrac{SA}{AB} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ$.'),
          mc('g11-oc7-d1-mc4', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $a$ và chiều cao $SO = \\dfrac{a}{2}$. Góc giữa mặt bên và mặt đáy của hình chóp bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'], 1, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM = \\dfrac{a}{2} = SO$. Do đó góc giữa $(SBC)$ và $(ABCD)$ là $\\widehat{SMO} = 45^\\circ$.'),
          mc('g11-oc7-d1-mc5', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Khoảng cách từ điểm $A$ đến mặt phẳng $(SCD)$ bằng:', ['$\\dfrac{a\\sqrt{3}}{2}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$a$', '$\\dfrac{a\\sqrt{3}}{4}$'], 0, 'Kẻ $AK \\perp SD \\Rightarrow AK \\perp (SCD)$. Ta có $d(A, (SCD)) = AK = \\dfrac{SA \\cdot AD}{\\sqrt{SA^2 + AD^2}} = \\dfrac{a\\sqrt{3}}{2}$.'),
          mc('g11-oc7-d1-mc6', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = a, AD = 2a, AA\' = 3a$. Khoảng cách giữa hai đường thẳng chéo nhau $AB$ và $B\'C\'$ bằng:', ['$a$', '$2a$', '$3a$', '$a\\sqrt{5}$'], 2, 'Đoạn vuông góc chung của $AB$ và $B\'C\'$ là $BB\' = 3a$.'),
          mc('g11-oc7-d1-mc7', 'Cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và góc giữa $SC$ và mặt đáy bằng $45^\\circ$. Thể tích của khối chóp $S.ABCD$ bằng:', ['$\\dfrac{a^3\\sqrt{2}}{3}$', '$\\dfrac{a^3}{3}$', '$a^3\\sqrt{2}$', '$\\dfrac{a^3\\sqrt{3}}{3}$'], 0, 'Góc giữa $SC$ và $(ABCD)$ là $\\widehat{SCA} = 45^\\circ \\Rightarrow SA = AC = a\\sqrt{2}$. Thể tích $V = \\dfrac{1}{3} a^2 \\cdot a\\sqrt{2} = \\dfrac{a^3\\sqrt{2}}{3}$.'),
          mc('g11-oc7-d1-mc8', 'Cho khối lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác đều cạnh $2a$ và diện tích mặt bên $ABB\'A\'$ bằng $6a^2$. Thể tích của khối lăng trụ đã cho bằng:', ['$3a^3\\sqrt{3}$', '$6a^3\\sqrt{3}$', '$2a^3\\sqrt{3}$', '$a^3\\sqrt{3}$'], 0, 'Cạnh bên $AA\' = \\dfrac{6a^2}{2a} = 3a$. Diện tích đáy $S_{\\triangle ABC} = a^2\\sqrt{3} \\Rightarrow V = 3a^3\\sqrt{3}$.'),
          mc('g11-oc7-d1-mc9', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = a$. Số đo của góc nhị diện $[A, BC, O]$ có côsin bằng:', ['$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$'], 0, 'Gọi $M$ là trung điểm $BC \\Rightarrow OM = \\dfrac{a\\sqrt{2}}{2}, AM = \\dfrac{a\\sqrt{6}}{2} \\Rightarrow \\cos \\widehat{AMO} = \\dfrac{OM}{AM} = \\dfrac{\\sqrt{3}}{3}$.'),
          mc('g11-oc7-d1-mc10', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Góc giữa đường thẳng $AC$ và mặt phẳng $(SBD)$ có sin bằng:', ['$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{\\sqrt{6}}{3}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{2}$'], 0, 'Gọi $O$ là tâm đáy $\\Rightarrow BD \\perp (SAC)$, nên hình chiếu của $AC$ lên $(SBD)$ là $SO$. Góc giữa $AC$ và $(SBD)$ là $\\widehat{ASO}$. Trong $\\triangle SAO$ vuông tại $A$: $AO = \\dfrac{a\\sqrt{2}}{2}, SO = \\dfrac{a\\sqrt{6}}{2} \\Rightarrow \\sin \\widehat{ASO} = \\dfrac{AO}{SO} = \\dfrac{\\sqrt{3}}{3}$.'),
          mc('g11-oc7-d1-mc11', 'Cho khối chóp cụt tứ giác đều có diện tích hai đáy lần lượt là $9\\text{ cm}^2$ và $25\\text{ cm}^2$, chiều cao bằng $6\\text{ cm}$. Thể tích của khối chóp cụt đều đó bằng:', ['$98\\text{ cm}^3$', '$68\\text{ cm}^3$', '$102\\text{ cm}^3$', '$147\\text{ cm}^3$'], 0, '$V = \\dfrac{1}{3} \\cdot 6 \\cdot (9 + \\sqrt{9 \\cdot 25} + 25) = 2 \\cdot (9 + 15 + 25) = 98\\text{ cm}^3$.'),
          mc('g11-oc7-d1-mc12', 'Trong không gian, cho hai mặt phẳng $(P)$ và $(Q)$ vuông góc với nhau. Khẳng định nào sau đây ĐÚNG?', ['Mọi đường thẳng nằm trong $(P)$ đều vuông góc với $(Q)$', 'Góc giữa $(P)$ và $(Q)$ bằng $90^\\circ$', 'Không có đường thẳng nào trong $(P)$ song song với $(Q)$', 'Giao tuyến của $(P)$ và $(Q)$ vuông góc với cả $(P)$ và $(Q)$'], 1, 'Hai mặt phẳng vuông góc với nhau thì góc giữa chúng bằng $90^\\circ$.'),
          tf('g11-oc7-d1-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2a$, tâm $O$, $SA \\perp (ABCD)$ và $SA = 2a\\sqrt{3}$.', [
            'Góc giữa đường thẳng $SB$ và mặt phẳng $(ABCD)$ bằng $60^\\circ$.',
            'Góc giữa mặt phẳng $(SCD)$ và mặt phẳng $(ABCD)$ bằng $60^\\circ$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ bằng $a\\sqrt{3}$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $\\dfrac{8a^3\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'a) $\\tan \\widehat{SBA} = \\sqrt{3} \\Rightarrow 60^\\circ$. b) $\\tan \\widehat{SDA} = \\sqrt{3} \\Rightarrow 60^\\circ$. c) $d(A, (SBC)) = \\dfrac{2a\\sqrt{3} \\cdot 2a}{4a} = a\\sqrt{3}$. d) $V = \\dfrac{1}{3} (4a^2) \\cdot 2a\\sqrt{3} = \\dfrac{8a^3\\sqrt{3}}{3}$.'),
          tf('g11-oc7-d1-tf2', 'Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông cân tại $B$ với $AB = BC = a$ và cạnh bên $AA\' = a\\sqrt{2}$.', [
            'Đường thẳng $BC \\perp (ABB\'A\')$.',
            'Góc giữa đường thẳng $A\'C$ và mặt phẳng $(ABC)$ bằng $45^\\circ$.',
            'Khoảng cách giữa hai đường thẳng chéo nhau $AA\'$ và $BC$ bằng $a$.',
            'Thể tích của khối lăng trụ $ABC.A\'B\'C\'$ bằng $\\dfrac{a^3\\sqrt{2}}{2}$.'
          ], [true, true, true, true], 'a) Đúng. b) $AC = a\\sqrt{2} = AA\' \\Rightarrow \\widehat{A\'CA} = 45^\\circ$. c) Đoạn vuông góc chung là $AB = a$. d) $V = \\dfrac{1}{2} a^2 \\cdot a\\sqrt{2} = \\dfrac{a^3\\sqrt{2}}{2}$.'),
          tf('g11-oc7-d1-tf3', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $2a$ và cạnh bên bằng $a\\sqrt{5}$. Gọi $O$ là tâm của đáy $ABCD$.', [
            'Chiều cao của hình chóp là $SO = a\\sqrt{3}$.',
            'Góc giữa mặt bên và mặt đáy của hình chóp bằng $60^\\circ$.',
            'Khoảng cách từ tâm $O$ đến mặt bên $(SBC)$ bằng $\\dfrac{a\\sqrt{3}}{2}$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $\\dfrac{4a^3\\sqrt{3}}{3}$.'
          ], [true, true, true, true], 'a) $OA = a\\sqrt{2} \\Rightarrow SO = \\sqrt{5a^2 - 2a^2} = a\\sqrt{3}$. b) $\\tan \\widehat{SMO} = \\dfrac{a\\sqrt{3}}{a} = \\sqrt{3} \\Rightarrow 60^\\circ$. c) $d(O, (SBC)) = a \\sin 60^\\circ = \\dfrac{a\\sqrt{3}}{2}$. d) $V = \\dfrac{1}{3} (4a^2) \\cdot a\\sqrt{3} = \\dfrac{4a^3\\sqrt{3}}{3}$.'),
          tf('g11-oc7-d1-tf4', 'Cho tứ diện đều $ABCD$ có cạnh bằng $a$.', [
            'Góc giữa hai cạnh đối diện $AB$ và $CD$ bằng $90^\\circ$.',
            'Côsin của góc giữa cạnh bên $AB$ và mặt đáy $(BCD)$ bằng $\\dfrac{\\sqrt{3}}{3}$.',
            'Khoảng cách giữa hai đường thẳng $AB$ và $CD$ bằng $\\dfrac{a\\sqrt{2}}{2}$.',
            'Thể tích của khối tứ diện đều $ABCD$ bằng $\\dfrac{a^3\\sqrt{2}}{12}$.'
          ], [true, true, true, true], 'Tất cả 4 khẳng định đều là các kết quả chuẩn của tứ diện đều cạnh $a$.'),
          sa('g11-oc7-d1-sa1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $6$, $SA \\perp (ABCD)$ và $SA = 6\\sqrt{3}$. Số đo góc giữa hai mặt phẳng $(SBC)$ và $(ABCD)$ bằng bao nhiêu độ?', 60, '$\\tan \\widehat{SBA} = \\dfrac{SA}{AB} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ$.'),
          sa('g11-oc7-d1-sa2', 'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 3, AD = 4, AA\' = 12$. Tính độ dài đường chéo $AC\'$.', 13, '$AC\' = \\sqrt{3^2 + 4^2 + 12^2} = 13$.'),
          sa('g11-oc7-d1-sa3', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $3$, $SA \\perp (ABCD)$ và $SA = 4$. Tính khoảng cách từ điểm $A$ đến mặt phẳng $(SBC)$ (viết dưới dạng số thập phân).', 2.4, '$d(A, (SBC)) = \\dfrac{SA \\cdot AB}{\\sqrt{SA^2 + AB^2}} = \\dfrac{4 \\cdot 3}{5} = 2,4$.'),
          sa('g11-oc7-d1-sa4', 'Cho khối chóp tứ giác đều có cạnh đáy bằng $6$ và chiều cao bằng $5$. Tính thể tích của khối chóp đó.', 60, '$V = \\dfrac{1}{3} \\cdot 6^2 \\cdot 5 = 60$.'),
          sa('g11-oc7-d1-sa5', 'Cho khối lăng trụ tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy bằng $4$ và cạnh bên bằng $3\\sqrt{3}$. Tính thể tích của khối lăng trụ đó.', 36, 'Diện tích đáy $S = \\dfrac{4^2\\sqrt{3}}{4} = 4\\sqrt{3}$. Thể tích $V = 4\\sqrt{3} \\cdot 3\\sqrt{3} = 36$.'),
          sa('g11-oc7-d1-sa6', 'Cho khối chóp cụt đều có diện tích hai đáy lần lượt là $16$ và $36$, chiều cao bằng $9$. Tính thể tích của khối chóp cụt đều đó.', 228, '$V = \\dfrac{1}{3} \\cdot 9 \\cdot (16 + \\sqrt{16 \\cdot 36} + 36) = 3 \\cdot (16 + 24 + 36) = 228$.')
        ]
      ),
      makeLessonExam(
        'g11-ontap-c7-de-2',
        'Đề ôn số 2 — Ôn tập cuối chương VII',
        'Đề ôn tập tổng hợp Chương VII số 2 củng cố toàn diện hình học không gian lớp 11.',
        [
          mc('g11-oc7-d2-mc1', 'Cho hình lăng trụ tam giác đều $ABC.A\'B\'C\'$ có tất cả các cạnh đều bằng $a$. Góc giữa hai đường thẳng $A\'B$ và $AC$ có côsin bằng:', ['$\\dfrac{\\sqrt{2}}{4}$', '$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{4}$'], 0, 'Gọi $M, N$ lần lượt là trung điểm $AA\', CC\'$. Hoặc dùng định lí côsin trong $\\triangle A\'BC\'$ với $A\'C\' \\parallel AC$: $A\'C\' = a, A\'B = BC\' = a\\sqrt{2} \\Rightarrow \\cos \\widehat{BA\'C\'} = \\dfrac{a/2}{a\\sqrt{2}} = \\dfrac{\\sqrt{2}}{4}$.'),
          mc('g11-oc7-d2-mc2', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$ và $H$ là hình chiếu vuông góc của $A$ lên $BC$. Khẳng định nào sau đây ĐÚNG?', ['$BC \\perp (SAH)$', '$AB \\perp (SAC)$', '$AC \\perp (SAB)$', '$AH \\perp (SBC)$'], 0, 'Vì $BC \\perp AH$ và $BC \\perp SA$ (do $SA \\perp (ABC)$) nên $BC \\perp (SAH)$.'),
          mc('g11-oc7-d2-mc3', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, tâm $O$, $SO \\perp (ABCD)$ và $SO = \\dfrac{a\\sqrt{6}}{2}$. Góc giữa cạnh bên $SC$ và mặt đáy $(ABCD)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$75^\\circ$'], 2, 'Ta có $OC = \\dfrac{a\\sqrt{2}}{2} \\Rightarrow \\tan \\widehat{SCO} = \\dfrac{SO}{OC} = \\sqrt{3} \\Rightarrow \\widehat{SCO} = 60^\\circ$.'),
          mc('g11-oc7-d2-mc4', 'Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $2a$, $SA \\perp (ABC)$ và $SA = 3a$. Góc giữa hai mặt phẳng $(SBC)$ và $(ABC)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 2, 'Gọi $M$ là trung điểm $BC \\Rightarrow AM = a\\sqrt{3}$ và góc là $\\widehat{SMA}$. Ta có $\\tan \\widehat{SMA} = \\dfrac{SA}{AM} = \\dfrac{3a}{a\\sqrt{3}} = \\sqrt{3} \\Rightarrow \\widehat{SMA} = 60^\\circ$.'),
          mc('g11-oc7-d2-mc5', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách giữa hai đường thẳng chéo nhau $AD\'$ và $CC\'$ bằng:', ['$a$', '$\\dfrac{a\\sqrt{2}}{2}$', '$a\\sqrt{2}$', '$\\dfrac{a}{2}$'], 0, 'Đoạn vuông góc chung của $AD\'$ và $CC\'$ là $C\'D\' = a$ (vì $C\'D\' \\perp (ADD\'A\')$ và $C\'D\' \\perp CC\'$).'),
          mc('g11-oc7-d2-mc6', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Khoảng cách từ tâm $O$ của đáy đến mặt phẳng $(SCD)$ bằng:', ['$\\dfrac{a\\sqrt{2}}{4}$', '$\\dfrac{a\\sqrt{2}}{2}$', '$\\dfrac{a}{2}$', '$\\dfrac{a\\sqrt{3}}{4}$'], 0, 'Vì $O$ là trung điểm $AC$ nên $d(O, (SCD)) = \\dfrac{1}{2} d(A, (SCD)) = \\dfrac{1}{2} \\cdot \\dfrac{a\\sqrt{2}}{2} = \\dfrac{a\\sqrt{2}}{4}$.'),
          mc('g11-oc7-d2-mc7', 'Cho khối chóp $S.ABC$ có đáy $ABC$ là tam giác vuông tại $B$ với $AB = 3a, AC = 5a$, cạnh bên $SA \\perp (ABC)$ và $SA = 2a$. Thể tích của khối chóp $S.ABC$ bằng:', ['$4a^3$', '$5a^3$', '$12a^3$', '$6a^3$'], 0, 'Trong $\\triangle ABC$ vuông tại $B$: $BC = \\sqrt{25a^2 - 9a^2} = 4a \\Rightarrow S_{\\triangle ABC} = 6a^2$. Thể tích $V = \\dfrac{1}{3} \\cdot 6a^2 \\cdot 2a = 4a^3$.'),
          mc('g11-oc7-d2-mc8', 'Cho khối hộp đứng $ABCD.A\'B\'C\'D\'$ có đáy $ABCD$ là hình thoi cạnh $a$, $\\widehat{BAD} = 120^\\circ$ và cạnh bên $AA\' = 2a\\sqrt{3}$. Thể tích của khối hộp đã cho bằng:', ['$3a^3$', '$a^3$', '$\\dfrac{3a^3}{2}$', '$a^3\\sqrt{3}$'], 0, 'Diện tích đáy $S_{ABCD} = a^2 \\sin 120^\\circ = \\dfrac{a^2\\sqrt{3}}{2}$. Thể tích $V = \\dfrac{a^2\\sqrt{3}}{2} \\cdot 2a\\sqrt{3} = 3a^3$.'),
          mc('g11-oc7-d2-mc9', 'Cho khối chóp tam giác đều $S.ABC$ có tất cả các cạnh đều bằng $a$. Thể tích của khối chóp $S.ABC$ bằng:', ['$\\dfrac{a^3\\sqrt{2}}{12}$', '$\\dfrac{a^3\\sqrt{3}}{12}$', '$\\dfrac{a^3\\sqrt{2}}{4}$', '$\\dfrac{a^3\\sqrt{6}}{12}$'], 0, 'Khối chóp tam giác đều có tất cả các cạnh bằng $a$ chính là khối tứ diện đều cạnh $a$, có thể tích $V = \\dfrac{a^3\\sqrt{2}}{12}$.'),
          mc('g11-oc7-d2-mc10', 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, đáy $ABC$ là tam giác vuông cân tại $B$ với $AB = BC = a$ và $SA = a\\sqrt{2}$. Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ bằng:', ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'], 0, 'Vì $BC \\perp (SAB)$ nên góc giữa $SC$ và $(SAB)$ là $\\widehat{CSB}$. Ta có $SB = \\sqrt{SA^2 + AB^2} = a\\sqrt{3} \\Rightarrow \\tan \\widehat{CSB} = \\dfrac{BC}{SB} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\widehat{CSB} = 30^\\circ$.'),
          mc('g11-oc7-d2-mc11', 'Cho hình chóp cụt tứ giác đều có cạnh đáy lớn bằng $4a$, cạnh đáy nhỏ bằng $2a$ và cạnh bên tạo với mặt đáy một góc $45^\\circ$. Chiều cao của hình chóp cụt đều bằng:', ['$a\\sqrt{2}$', '$a$', '$2a$', '$2a\\sqrt{2}$'], 0, 'Hiệu hai nửa đường chéo đáy là $OA - O\'A\' = 2a\\sqrt{2} - a\\sqrt{2} = a\\sqrt{2}$. Vì góc giữa cạnh bên và đáy bằng $45^\\circ$ nên chiều cao $h = OA - O\'A\' = a\\sqrt{2}$.'),
          mc('g11-oc7-d2-mc12', 'Cho khối lăng trụ $ABC.A\'B\'C\'$ có thể tích bằng $30$. Gọi $G$ là trọng tâm tam giác $A\'B\'C\'$. Thể tích của khối chóp $G.ABC$ bằng:', ['$10$', '$15$', '$20$', '$5$'], 0, 'Vì $G \\in (A\'B\'C\')$ nên $d(G, (ABC)) = h_{\\text{lăng trụ}}$, suy ra $V_{G.ABC} = \\dfrac{1}{3} V_{\\text{lăng trụ}} = 10$.'),
          tf('g11-oc7-d2-tf1', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = a, AD = a\\sqrt{3}$, tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy. Gọi $H$ là trung điểm của $AB$.', [
            '$SH \\perp (ABCD)$ và $SH = \\dfrac{a\\sqrt{3}}{2}$.',
            'Đường thẳng $BC \\perp (SAB)$ và $AD \\perp (SAB)$.',
            'Thể tích của khối chóp $S.ABCD$ bằng $\\dfrac{a^3}{2}$.',
            'Khoảng cách giữa hai đường thẳng chéo nhau $SH$ và $CD$ bằng $a\\sqrt{3}$.'
          ], [true, true, true, true], 'a, b) Đúng. c) $V = \\dfrac{1}{3} (a \\cdot a\\sqrt{3}) \\cdot \\dfrac{a\\sqrt{3}}{2} = \\dfrac{a^3}{2}$. d) Gọi $M$ là trung điểm $CD \\Rightarrow HM \\perp SH$ và $HM \\perp CD$, nên $d(SH, CD) = HM = AD = a\\sqrt{3}$.'),
          tf('g11-oc7-d2-tf2', 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $2a$. Gọi $O$ là tâm của hình vuông $ABCD$.', [
            'Đường thẳng $BD \\perp (ACC\'A\')$.',
            'Góc giữa đường thẳng $A\'C\'$ và đường thẳng $B\'C$ bằng $60^\\circ$.',
            'Tang của góc giữa hai mặt phẳng $(A\'BD)$ và $(ABCD)$ bằng $\\sqrt{2}$.',
            'Thể tích của khối chóp $A\'.ABCD$ bằng $\\dfrac{8a^3}{3}$.'
          ], [true, true, true, true], 'a, b, c) Đúng. d) $V_{A\'.ABCD} = \\dfrac{1}{3} (2a)^2 \\cdot 2a = \\dfrac{8a^3}{3}$.'),
          tf('g11-oc7-d2-tf3', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc với nhau và $OA = a, OB = 2a, OC = 2a$. Gọi $M$ là trung điểm của $BC$.', [
            'Độ dài đoạn thẳng $OM$ bằng $a\\sqrt{2}$.',
            'Góc giữa hai mặt phẳng $(ABC)$ và $(OBC)$ là góc $\\widehat{AMO}$.',
            'Khoảng cách từ điểm $O$ đến mặt phẳng $(ABC)$ bằng $\\dfrac{a\\sqrt{6}}{3}$.',
            'Thể tích của khối tứ diện $OABC$ bằng $\\dfrac{2a^3}{3}$.'
          ], [true, true, true, true], 'a, b) Đúng. c) $\\dfrac{1}{h^2} = \\dfrac{1}{a^2} + \\dfrac{1}{4a^2} + \\dfrac{1}{4a^2} = \\dfrac{3}{2a^2} \\Rightarrow h = \\dfrac{a\\sqrt{6}}{3}$. d) $V = \\dfrac{1}{6} a \\cdot 2a \\cdot 2a = \\dfrac{2a^3}{3}$.'),
          tf('g11-oc7-d2-tf4', 'Cho khối lăng trụ tam giác đều $ABC.A\'B\'C\'$ có cạnh đáy bằng $2a$ và chiều cao bằng $3a$.', [
            'Diện tích đáy của khối lăng trụ bằng $a^2\\sqrt{3}$.',
            'Thể tích của khối lăng trụ bằng $3a^3\\sqrt{3}$.',
            'Khoảng cách từ điểm $A$ đến mặt phẳng $(BCC\'B\')$ bằng $a\\sqrt{3}$.',
            'Thể tích của khối chóp $A.BCC\'B\'$ bằng $2a^3\\sqrt{3}$.'
          ], [true, true, true, true], 'a) $S = a^2\\sqrt{3}$. b) $V = 3a^3\\sqrt{3}$. c) $d(A, (BCC\'B\')) = AM = a\\sqrt{3}$. d) $V_{A.BCC\'B\'} = \\dfrac{2}{3} V = 2a^3\\sqrt{3}$.'),
          sa('g11-oc7-d2-sa1', 'Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = 3, OB = 3, OC = 6$. Tính khoảng cách từ điểm $O$ đến mặt phẳng $(ABC)$.', 2, '$\\dfrac{1}{h^2} = \\dfrac{1}{9} + \\dfrac{1}{9} + \\dfrac{1}{36} = \\dfrac{4 + 4 + 1}{36} = \\dfrac{9}{36} = \\dfrac{1}{4} \\Rightarrow h = 2$.'),
          sa('g11-oc7-d2-sa2', 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $4$, $SA \\perp (ABCD)$ và $SA = 4\\sqrt{2}$. Số đo góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng bao nhiêu độ?', 45, 'Đường chéo đáy $AC = 4\\sqrt{2} = SA \\Rightarrow \\widehat{SCA} = 45^\\circ$.'),
          sa('g11-oc7-d2-sa3', 'Cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB = 4, AD = 6$, cạnh bên $SA \\perp (ABCD)$ và $SA = 5$. Tính thể tích của khối chóp $S.ABCD$.', 40, '$V = \\dfrac{1}{3} \\cdot (4 \\cdot 6) \\cdot 5 = 40$.'),
          sa('g11-oc7-d2-sa4', 'Cho khối lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác vuông tại $A$ với $AB = 6, AC = 8$ và cạnh bên $AA\' = 5$. Tính thể tích của khối lăng trụ đó.', 120, '$S_{\\triangle ABC} = \\dfrac{1}{2} \\cdot 6 \\cdot 8 = 24 \\Rightarrow V = 24 \\cdot 5 = 120$.'),
          sa('g11-oc7-d2-sa5', 'Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $10$ và chiều cao $SO = 12$. Tính độ dài trung đoạn (chiều cao mặt bên) của hình chóp.', 13, 'Khoảng cách từ tâm $O$ đến cạnh đáy là $OM = 5$. Trung đoạn $SM = \\sqrt{12^2 + 5^2} = 13$.'),
          sa('g11-oc7-d2-sa6', 'Cho khối chóp $S.ABC$ có thể tích bằng $60$. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $SA, SB, SC$. Tính thể tích của khối chóp $S.MNP$ (viết dưới dạng số thập phân).', 7.5, 'Theo tỉ số thể tích: $V_{S.MNP} = \\dfrac{1}{2} \\cdot \\dfrac{1}{2} \\cdot \\dfrac{1}{2} V_{S.ABC} = \\dfrac{60}{8} = 7,5$.')
        ]
      )
    ]
  }
], 'g11-c7', 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN');

