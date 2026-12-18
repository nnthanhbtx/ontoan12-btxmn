import type { ChapterTheoryGroup } from './theoryCatalog';

export const THEORY_CATALOG_11_VOL2: ChapterTheoryGroup[] = [
  {
    chapterId: 'g11-chuong-6',
    chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
    volume: 2,
    lessons: [
      {
        lessonId: 'g11-bai-18',
        lessonNumber: 18,
        title: 'Bài 18. Luỹ thừa với số mũ thực',
        chapterId: 'g11-chuong-6',
        chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
        volume: 2,
        pageNumber: 4,
        keyConcepts: [
          'Luỹ thừa với số mũ nguyên ($a^0 = 1,\\ a^{-n} = \\frac{1}{a^n}$), căn bậc $n$ và luỹ thừa với số mũ hữu tỉ $a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$',
          'Khái niệm và 5 tính chất của luỹ thừa với số mũ thực ($a > 0$)',
          'Các tính chất của căn bậc $n$ ($\\sqrt[n]{ab},\\ \\sqrt[n]{\\frac{a}{b}},\\ \\sqrt[n]{a^m},\\ \\sqrt[n]{\\sqrt[k]{a}}$)',
          'Quy tắc so sánh hai luỹ thừa cùng cơ số khi $a > 1$ và khi $0 < a < 1$'
        ],
        examIds: ['g11_b18_d1', 'g11_b18_d2'],
        sections: [
          {
            heading: '1. Luỹ thừa với số mũ nguyên, căn bậc $n$ và số mũ hữu tỉ',
            summary: 'Định nghĩa luỹ thừa số mũ nguyên âm, căn bậc n và luỹ thừa số mũ phân số.',
            boxes: [
              {
                title: 'Khung kiến thức: Luỹ thừa với số mũ nguyên và số mũ hữu tỉ (SGK trang 4–6)',
                kind: 'formula',
                content: 'Cho $n$ là một số nguyên dương:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Với } a \\ne 0:\\quad a^0 = 1; \\qquad a^{-n} = \\frac{1}{a^n}. \\\\ &\\bullet\\ \\textbf{Căn bậc } n:\\text{ Cho số thực } a \\text{ và số nguyên } n \\ge 2.\\text{ Số } b \\text{ được gọi là căn bậc } n \\text{ của } a \\text{ nếu } b^n = a. \\\\ &\\bullet\\ \\textbf{Luỹ thừa số mũ hữu tỉ:}\\text{ Cho số thực } a > 0 \\text{ và số hữu tỉ } r = \\frac{m}{n}\\ (m \\in \\mathbb{Z}, n \\in \\mathbb{N}, n \\ge 2):\\quad a^r = a^{\\frac{m}{n}} = \\sqrt[n]{a^m}. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý điều kiện tồn tại (SGK trang 5–6)',
                    items: [
                      '$0^0$ và $0^{-n}\\ (n \\in \\mathbb{N}^*)$ không có nghĩa.',
                      'Khi $n$ lẻ, mỗi số thực $a$ chỉ có một căn bậc $n$ duy nhất kí hiệu $\\sqrt[n]{a}$. Khi $n$ chẵn, mỗi số thực dương $a > 0$ có đúng hai căn bậc $n$ là hai số đối nhau, trong đó giá trị dương kí hiệu là $\\sqrt[n]{a}$ và giá trị âm là $-\\sqrt[n]{a}$.',
                      '$\\sqrt[n]{a^n} = a$ nếu $n$ lẻ; $\\sqrt[n]{a^n} = |a|$ nếu $n$ chẵn.'
                    ]
                  }
                ]
              }
            ]
          },
          {
            heading: '2. Luỹ thừa với số mũ thực và các tính chất',
            summary: 'Năm quy tắc phép toán luỹ thừa với số mũ thực và tính đơn điệu theo cơ số.',
            boxes: [
              {
                title: 'Khung kiến thức: Tính chất của luỹ thừa với số mũ thực (SGK trang 7–8)',
                kind: 'formula',
                content: 'Cho $a, b$ là những số thực dương ($a > 0, b > 0$); $\\alpha, \\beta$ là những số thực bất kì. Khi đó:',
                formula: '$$\\begin{aligned} &1)\\ a^\\alpha \\cdot a^\\beta = a^{\\alpha + \\beta}; \\qquad 2)\\ \\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}; \\qquad 3)\\ (a^\\alpha)^\\beta = a^{\\alpha\\beta}; \\\\ &4)\\ (ab)^\\alpha = a^\\alpha b^\\alpha; \\qquad 5)\\ \\left(\\frac{a}{b}\\right)^\\alpha = \\frac{a^\\alpha}{b^\\alpha}. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Tính chất bất đẳng thức luỹ thừa (SGK trang 8)',
                    items: [
                      'Nếu $a > 1$ thì $a^\\alpha > a^\\beta \\iff \\alpha > \\beta$ (cùng chiều).',
                      'Nếu $0 < a < 1$ thì $a^\\alpha > a^\\beta \\iff \\alpha < \\beta$ (ngược chiều).'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-19',
        lessonNumber: 19,
        title: 'Bài 19. Lôgarit',
        chapterId: 'g11-chuong-6',
        chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
        volume: 2,
        pageNumber: 10,
        keyConcepts: [
          'Định nghĩa lôgarit cơ số $a$ của $b$: $\\alpha = \\log_a b \\iff a^\\alpha = b\\ (0 < a \\ne 1,\\ b > 0)$',
          'Các tính chất cơ bản: $\\log_a 1 = 0,\\ \\log_a a = 1,\\ a^{\\log_a b} = b,\\ \\log_a(a^\\alpha) = \\alpha$',
          'Quy tắc tính lôgarit của một tích, một thương, một luỹ thừa và công thức đổi cơ số',
          'Lôgarit thập phân $\\log x$ (cơ số $10$) và lôgarit tự nhiên $\\ln x$ (cơ số $e$)'
        ],
        examIds: ['g11_b19_d1', 'g11_b19_d2'],
        sections: [
          {
            heading: '1. Khái niệm lôgarit và Quy tắc tính lôgarit',
            summary: 'Định nghĩa lôgarit, 4 tính chất trực tiếp và 3 quy tắc tính lôgarit.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa và Tính chất cơ bản của lôgarit (SGK trang 10–11)',
                kind: 'knowledge',
                content: 'Cho $a$ là một số thực dương khác $1$ ($0 < a \\ne 1$) và $b$ là một số thực dương ($b > 0$). Số thực $\\alpha$ để $a^\\alpha = b$ được gọi là **lôgarit cơ số $a$ của $b$** và kí hiệu là $\\log_a b$.',
                formula: '$$\\alpha = \\log_a b \\iff a^\\alpha = b \\qquad (0 < a \\ne 1,\\ b > 0)$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Bốn tính chất suy trực tiếp từ định nghĩa (SGK trang 11)',
                    items: [
                      'Với $0 < a \\ne 1,\\ b > 0$ và $\\alpha \\in \\mathbb{R}$ bất kì, ta có: $\\log_a 1 = 0;\\quad \\log_a a = 1;\\quad a^{\\log_a b} = b;\\quad \\log_a(a^\\alpha) = \\alpha$.',
                      'Chú ý: Không có lôgarit của số âm và số $0$. Cơ số của lôgarit phải dương và khác $1$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Quy tắc tính lôgarit (SGK trang 12)',
                kind: 'formula',
                content: 'Giả sử $a$ là số thực dương khác $1$, $M$ và $N$ là các số thực dương, $\\alpha$ là số thực tùy ý. Khi đó:',
                formula: '$$\\begin{aligned} &1)\\ \\textbf{Lôgarit của một tích:}\\quad \\log_a(MN) = \\log_a M + \\log_a N \\\\ &2)\\ \\textbf{Lôgarit của một thương:}\\quad \\log_a\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N \\quad \\left(\\text{đặc biệt: } \\log_a\\frac{1}{N} = -\\log_a N\\right) \\\\ &3)\\ \\textbf{Lôgarit của một luỹ thừa:}\\quad \\log_a M^\\alpha = \\alpha \\log_a M \\quad \\left(\\text{đặc biệt: } \\log_a\\sqrt[n]{M} = \\frac{1}{n}\\log_a M\\right) \\end{aligned}$$'
              }
            ]
          },
          {
            heading: '2. Đổi cơ số của lôgarit, Lôgarit thập phân và Lôgarit tự nhiên',
            summary: 'Công thức đổi cơ số cùng hai loại lôgarit đặc biệt cơ số 10 và cơ số e.',
            boxes: [
              {
                title: 'Khung kiến thức: Công thức đổi cơ số và Lôgarit thập phân, tự nhiên (SGK trang 13–14)',
                kind: 'formula',
                content: 'Với mọi cơ số $0 < a \\ne 1,\\ 0 < c \\ne 1$ và $b > 0$, $\\alpha \\ne 0$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\log_a b = \\frac{\\log_c b}{\\log_c a}; \\qquad \\log_a b = \\frac{1}{\\log_b a}\\ (b \\ne 1); \\qquad \\log_{a^\\alpha} b = \\frac{1}{\\alpha}\\log_a b. \\\\ &\\bullet\\ \\textbf{Lôgarit thập phân} \\text{ (cơ số } 10\\text{): kí hiệu } \\log x \\text{ hoặc } \\lg x\\ (x > 0). \\\\ &\\bullet\\ \\textbf{Lôgarit tự nhiên} \\text{ (cơ số } e \\approx 2,71828\\dots\\text{): kí hiệu } \\ln x = \\log_e x\\ (x > 0). \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-20',
        lessonNumber: 20,
        title: 'Bài 20. Hàm số mũ và hàm số lôgarit',
        chapterId: 'g11-chuong-6',
        chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
        volume: 2,
        pageNumber: 16,
        keyConcepts: [
          'Định nghĩa, tập xác định $D = \\mathbb{R}$, tập giá trị $(0; +\\infty)$ của hàm số mũ $y = a^x\\ (0 < a \\ne 1)$',
          'Định nghĩa, tập xác định $D = (0; +\\infty)$, tập giá trị $\\mathbb{R}$ của hàm số lôgarit $y = \\log_a x\\ (0 < a \\ne 1)$',
          'Sự biến thiên và đồ thị của hàm số mũ và hàm số lôgarit trong hai trường hợp $a > 1$ và $0 < a < 1$',
          'Bài toán lãi kép và tăng trưởng mũ $A = P(1 + r)^N,\\ A = P e^{rt}$'
        ],
        examIds: ['g11_b20_d1', 'g11_b20_d2'],
        sections: [
          {
            heading: '1. Hàm số mũ $y = a^x$ và Hàm số lôgarit $y = \\log_a x$',
            summary: 'Bảng tổng hợp đầy đủ tập xác định, tập giá trị, chiều biến thiên, tiệm cận và đồ thị.',
            boxes: [
              {
                title: 'Khung kiến thức: Hàm số mũ $y = a^x\\ (0 < a \\ne 1)$ (SGK trang 16–17)',
                kind: 'knowledge',
                content: 'Cho số thực $a > 0$ và $a \\ne 1$. Hàm số $y = a^x$ được gọi là **hàm số mũ** cơ số $a$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Tập xác định: } D = \\mathbb{R}; \\qquad \\text{Tập giá trị: } T = (0; +\\infty)\\ (\\text{đồ thị nằm hoàn toàn phía trên trục hoành } Ox). \\\\ &\\bullet\\ \\text{Khi } a > 1:\\text{ hàm số } \\textbf{đồng biến} \\text{ trên } \\mathbb{R},\\ \\lim_{x\\to-\\infty} a^x = 0,\\ \\lim_{x\\to+\\infty} a^x = +\\infty. \\\\ &\\bullet\\ \\text{Khi } 0 < a < 1:\\text{ hàm số } \\textbf{nghịch biến} \\text{ trên } \\mathbb{R},\\ \\lim_{x\\to-\\infty} a^x = +\\infty,\\ \\lim_{x\\to+\\infty} a^x = 0. \\\\ &\\bullet\\ \\text{Đồ thị luôn đi qua hai điểm đặc biệt } (0; 1) \\text{ và } (1; a),\\text{ nhận trục } Ox\\ (y = 0) \\text{ làm tiệm cận ngang.} \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Hàm số lôgarit $y = \\log_a x\\ (0 < a \\ne 1)$ (SGK trang 18–19)',
                kind: 'knowledge',
                content: 'Cho số thực $a > 0$ và $a \\ne 1$. Hàm số $y = \\log_a x$ được gọi là **hàm số lôgarit** cơ số $a$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Tập xác định: } D = (0; +\\infty); \\qquad \\text{Tập giá trị: } T = \\mathbb{R}\\ (\\text{đồ thị nằm hoàn toàn bên phải trục tung } Oy). \\\\ &\\bullet\\ \\text{Khi } a > 1:\\text{ hàm số } \\textbf{đồng biến} \\text{ trên } (0; +\\infty),\\ \\lim_{x\\to 0^+} \\log_a x = -\\infty,\\ \\lim_{x\\to+\\infty} \\log_a x = +\\infty. \\\\ &\\bullet\\ \\text{Khi } 0 < a < 1:\\text{ hàm số } \\textbf{nghịch biến} \\text{ trên } (0; +\\infty),\\ \\lim_{x\\to 0^+} \\log_a x = +\\infty,\\ \\lim_{x\\to+\\infty} \\log_a x = -\\infty. \\\\ &\\bullet\\ \\text{Đồ thị luôn đi qua hai điểm đặc biệt } (1; 0) \\text{ và } (a; 1),\\text{ nhận trục } Oy\\ (x = 0) \\text{ làm tiệm cận đứng.} \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-21',
        lessonNumber: 21,
        title: 'Bài 21. Phương trình, bất phương trình mũ và lôgarit',
        chapterId: 'g11-chuong-6',
        chapterTitle: 'CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT',
        volume: 2,
        pageNumber: 20,
        keyConcepts: [
          'Phương trình mũ cơ bản $a^x = b\\ (0 < a \\ne 1)$ và phương pháp đưa về cùng cơ số $a^{u(x)} = a^{v(x)} \\iff u(x) = v(x)$',
          'Phương trình lôgarit cơ bản $\\log_a x = b$ và $\\log_a u(x) = \\log_a v(x) \\iff u(x) = v(x) > 0$',
          'Bất phương trình mũ cơ bản: giữ chiều khi $a > 1$, đổi chiều khi $0 < a < 1$',
          'Bất phương trình lôgarit cơ bản: kết hợp điều kiện xác định $u(x) > 0$ và chiều biến thiên theo cơ số $a$'
        ],
        examIds: ['g11_b21_d1', 'g11_b21_d2'],
        sections: [
          {
            heading: '1. Phương trình mũ và Phương trình lôgarit',
            summary: 'Công thức nghiệm và phép biến đổi tương đương cho phương trình mũ, lôgarit.',
            boxes: [
              {
                title: 'Khung kiến thức: Phương trình mũ và Phương trình lôgarit cơ bản (SGK trang 20–21)',
                kind: 'formula',
                content: 'Với cơ số $0 < a \\ne 1$:',
                formula: '$$\\begin{aligned} &\\mathbf{1.\\ Phương\\ trình\\ mũ:}\\quad a^x = b \\iff \\begin{cases} x = \\log_a b & \\text{nếu } b > 0 \\\\ \\text{vô nghiệm} & \\text{nếu } b \\le 0 \\end{cases}; \\qquad a^{u(x)} = a^{v(x)} \\iff u(x) = v(x). \\\\ &\\mathbf{2.\\ Phương\\ trình\\ lôgarit:}\\quad \\log_a x = b \\iff x = a^b\\ (\\forall b \\in \\mathbb{R}); \\qquad \\log_a u(x) = \\log_a v(x) \\iff \\begin{cases} u(x) > 0\\ (\\text{hoặc } v(x) > 0) \\\\ u(x) = v(x). \\end{cases} \\end{aligned}$$'
              }
            ]
          },
          {
            heading: '2. Bất phương trình mũ và Bất phương trình lôgarit',
            summary: 'Quy tắc giải bất phương trình mũ và lôgarit theo hai trường hợp cơ số a > 1 và 0 < a < 1.',
            boxes: [
              {
                title: 'Khung kiến thức: Bất phương trình mũ và Bất phương trình lôgarit (SGK trang 22–23)',
                kind: 'formula',
                content: 'Cho cơ số $0 < a \\ne 1$:',
                formula: '$$\\begin{aligned} &\\mathbf{1.\\ Bất\\ phương\\ trình\\ mũ:}\\quad a^{u(x)} > a^{v(x)} \\iff \\begin{cases} u(x) > v(x) & \\text{khi } a > 1 \\\\ u(x) < v(x) & \\text{khi } 0 < a < 1. \\end{cases} \\\\ &\\mathbf{2.\\ Bất\\ phương\\ trình\\ lôgarit:}\\quad \\log_a u(x) > \\log_a v(x) \\iff \\begin{cases} u(x) > v(x) > 0 & \\text{khi } a > 1 \\\\ 0 < u(x) < v(x) & \\text{khi } 0 < a < 1. \\end{cases} \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Bẫy sai lầm thường gặp khi giải bất phương trình lôgarit',
                    items: [
                      'Khi giải $\\log_a u(x) < b$ với $a > 1$, học sinh rất dễ quên điều kiện xác định $u(x) > 0$. Phép biến đổi đúng là: $\\log_a u(x) < b \\iff 0 < u(x) < a^b$ (với $a > 1$) và $\\log_a u(x) < b \\iff u(x) > a^b$ (với $0 < a < 1$).'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'g11-chuong-7',
    chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
    volume: 2,
    lessons: [
      {
        lessonId: 'g11-bai-22',
        lessonNumber: 22,
        title: 'Bài 22. Hai đường thẳng vuông góc',
        chapterId: 'g11-chuong-7',
        chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
        volume: 2,
        pageNumber: 27,
        keyConcepts: [
          'Định nghĩa góc giữa hai đường thẳng bất kì trong không gian ($0^\\circ \\le (a, b) \\le 90^\\circ$)',
          'Định nghĩa hai đường thẳng vuông góc trong không gian: $a \\perp b \\iff (a, b) = 90^\\circ$',
          'Tính chất: nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó vuông góc với đường thẳng còn lại',
          'Hai đường thẳng vuông góc trong không gian có thể cắt nhau hoặc chéo nhau'
        ],
        examIds: ['g11_b22_d1', 'g11_b22_d2'],
        sections: [
          {
            heading: '1. Góc giữa hai đường thẳng và Hai đường thẳng vuông góc',
            summary: 'Định nghĩa góc giữa hai đường thẳng chéo nhau và quan hệ vuông góc giữa hai đường thẳng.',
            boxes: [
              {
                title: 'Khung kiến thức: Góc giữa hai đường thẳng và Hai đường thẳng vuông góc (SGK trang 27–29)',
                kind: 'knowledge',
                content: '**Góc giữa hai đường thẳng** $a$ và $b$ trong không gian, kí hiệu $(a, b)$, là góc giữa hai đường thẳng $a\'$ và $b\'$ cùng đi qua một điểm $O$ và lần lượt song song (hoặc trùng) với $a$ và $b$.',
                formula: '$$0^\\circ \\le (a, b) \\le 90^\\circ; \\qquad a \\perp b \\iff (a, b) = 90^\\circ.$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Nhận xét (SGK trang 28–29)',
                    items: [
                      'Để xác định góc giữa hai đường thẳng $a$ và $b$, ta thường lấy một điểm $O$ nằm trên một trong hai đường thẳng đó (chẳng hạn $O \\in a$) rồi kẻ đường thẳng $b\'$ qua $O$ song song với $b$.',
                      'Nếu $a \\parallel b$ và $c \\perp a$ thì $c \\perp b$.',
                      'Hai đường thẳng vuông góc với nhau có thể **cắt nhau** hoặc **chéo nhau**.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-23',
        lessonNumber: 23,
        title: 'Bài 23. Đường thẳng vuông góc với mặt phẳng',
        chapterId: 'g11-chuong-7',
        chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
        volume: 2,
        pageNumber: 31,
        keyConcepts: [
          'Định nghĩa đường thẳng vuông góc với mặt phẳng: $d \\perp (\\alpha) \\iff d \\perp a,\\ \\forall a \\subset (\\alpha)$',
          'Định lí điều kiện cần và đủ: $d$ vuông góc với hai đường thẳng cắt nhau nằm trong $(\\alpha)$ thì $d \\perp (\\alpha)$',
          'Các tính chất liên hệ giữa quan hệ song song và quan hệ vuông góc',
          'Khái niệm mặt phẳng trung trực của một đoạn thẳng'
        ],
        examIds: ['g11_b23_d1', 'g11_b23_d2'],
        sections: [
          {
            heading: '1. Định nghĩa, Điều kiện và Tính chất đường thẳng vuông góc mặt phẳng',
            summary: 'Định nghĩa, dấu hiệu chứng minh đường thẳng vuông góc mặt phẳng và các tính chất liên hệ.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa và Điều kiện để đường thẳng vuông góc mặt phẳng (SGK trang 31–32)',
                kind: 'knowledge',
                content: 'Đường thẳng $d$ được gọi là **vuông góc với mặt phẳng** $(\\alpha)$ nếu $d$ vuông góc với mọi đường thẳng $a$ nằm trong $(\\alpha)$, kí hiệu $d \\perp (\\alpha)$.',
                formula: '$$\\mathbf{Định\\ lí\\ (Dấu\\ hiệu\\ nhận\\ biết):}\\ \\text{Nếu một đường thẳng vuông góc với hai đường thẳng cắt nhau cùng thuộc một mặt phẳng thì nó vuông góc với mặt phẳng ấy: } \\begin{cases} d \\perp a,\\ d \\perp b \\\\ a \\subset (\\alpha),\\ b \\subset (\\alpha) \\\\ a \\cap b = \\{I\\} \\end{cases} \\Longrightarrow d \\perp (\\alpha).$$'
              },
              {
                title: 'Khung kiến thức: Liên hệ giữa tính song song và tính vuông góc (SGK trang 34–35)',
                kind: 'knowledge',
                content: 'Các mệnh đề đúng thường dùng trong bài toán trắc nghiệm Đúng/Sai:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song với nhau.} \\\\ &\\bullet\\ \\text{Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau.} \\\\ &\\bullet\\ \\text{Nếu } a \\parallel b \\text{ và } (\\alpha) \\perp a \\text{ thì } (\\alpha) \\perp b.\\text{ Nếu } (\\alpha) \\parallel (\\beta) \\text{ và } d \\perp (\\alpha) \\text{ thì } d \\perp (\\beta). \\\\ &\\bullet\\ \\text{Nếu } d \\parallel (\\alpha) \\text{ và } b \\perp (\\alpha) \\text{ thì } b \\perp d. \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-24',
        lessonNumber: 24,
        title: 'Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
        chapterId: 'g11-chuong-7',
        chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
        volume: 2,
        pageNumber: 38,
        keyConcepts: [
          'Khái niệm phép chiếu vuông góc lên một mặt phẳng',
          'Định lí ba đường vuông góc',
          'Định nghĩa và quy trình xác định góc giữa đường thẳng $d$ và mặt phẳng $(\\alpha)$ ($0^\\circ \\le \\varphi \\le 90^\\circ$)',
          'Ứng dụng tính góc giữa cạnh bên của hình chóp/lăng trụ với mặt đáy hoặc mặt bên'
        ],
        examIds: ['g11_b24_d1', 'g11_b24_d2'],
        sections: [
          {
            heading: '1. Phép chiếu vuông góc, Định lí ba đường vuông góc & Góc giữa đường thẳng và mặt phẳng',
            summary: 'Định lí ba đường vuông góc và phương pháp xác định góc giữa đường thẳng và mặt phẳng.',
            boxes: [
              {
                title: 'Khung kiến thức: Phép chiếu vuông góc và Định lí ba đường vuông góc (SGK trang 38–39)',
                kind: 'knowledge',
                content: 'Phép chiếu song song lên mặt phẳng $(\\alpha)$ theo phương $l$ vuông góc với $(\\alpha)$ được gọi là **phép chiếu vuông góc** lên mặt phẳng $(\\alpha)$.',
                formula: '$$\\mathbf{Định\\ lí\\ ba\\ đường\\ vuông\\ góc:}\\ \\text{Cho đường thẳng } a \\text{ nằm trong mặt phẳng } (\\alpha) \\text{ và } b \\text{ là đường thẳng không thuộc } (\\alpha) \\text{ đồng thời không vuông góc với } (\\alpha).\\text{ Gọi } b\' \\text{ là hình chiếu vuông góc của } b \\text{ trên } (\\alpha).\\text{ Khi đó: } a \\perp b \\iff a \\perp b\'.$$'
              },
              {
                title: 'Khung kiến thức: Góc giữa đường thẳng và mặt phẳng (SGK trang 40–41)',
                kind: 'knowledge',
                content: 'Cho đường thẳng $d$ và mặt phẳng $(\\alpha)$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Nếu } d \\perp (\\alpha) \\text{ thì góc giữa } d \\text{ và } (\\alpha) \\text{ bằng } 90^\\circ. \\\\ &\\bullet\\ \\text{Nếu } d \\text{ không vuông góc với } (\\alpha) \\text{ thì góc giữa } d \\text{ và } (\\alpha) \\text{ là góc giữa } d \\text{ và hình chiếu vuông góc } d\' \\text{ của nó trên } (\\alpha):\\quad (d, (\\alpha)) = (d, d\'), \\quad 0^\\circ \\le (d, (\\alpha)) \\le 90^\\circ. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'ghi-nho',
                    title: 'Ba bước tìm góc giữa đường thẳng $AM$ và mặt phẳng $(\\alpha)$ (với $A = AM \\cap (\\alpha)$)',
                    items: [
                      '**Bước 1:** Tìm giao điểm $A = AM \\cap (\\alpha)$.',
                      '**Bước 2:** Tìm hình chiếu vuông góc $H$ của điểm $M$ lên mặt phẳng $(\\alpha)$ (tức là $MH \\perp (\\alpha)$ tại $H$).',
                      '**Bước 3:** Khi đó $AH$ là hình chiếu vuông góc của $AM$ trên $(\\alpha)$ nên $(AM, (\\alpha)) = (AM, AH) = \\widehat{MAH}$, và $\\sin\\widehat{MAH} = \\frac{MH}{AM}$.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-25',
        lessonNumber: 25,
        title: 'Bài 25. Hai mặt phẳng vuông góc',
        chapterId: 'g11-chuong-7',
        chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
        volume: 2,
        pageNumber: 44,
        keyConcepts: [
          'Góc giữa hai mặt phẳng ($0^\\circ \\le ((\\alpha), (\\beta)) \\le 90^\\circ$) và góc nhị diện $[P, d, Q]$ ($0^\\circ \\le \\text{sđ} \\le 180^\\circ$)',
          'Điều kiện và tính chất của hai mặt phẳng vuông góc',
          'Hình lăng trụ đứng, lăng trụ đều, hình hộp đứng, hình hộp chữ nhật, hình lập phương',
          'Hình chóp đều và hình chóp cụt đều'
        ],
        examIds: ['g11_b25_d1', 'g11_b25_d2'],
        sections: [
          {
            heading: '1. Góc nhị diện, Góc giữa hai mặt phẳng và Hai mặt phẳng vuông góc',
            summary: 'Phân biệt góc phẳng nhị diện và góc giữa hai mặt phẳng; các định lí hai mặt phẳng vuông góc.',
            boxes: [
              {
                title: 'Khung kiến thức: Góc giữa hai mặt phẳng và Góc nhị diện (SGK trang 44–46)',
                kind: 'knowledge',
                content: '**Góc nhị diện** là hình gồm hai nửa mặt phẳng có chung bờ $d$, kí hiệu $[P, d, Q]$. Lấy điểm $O \\in d$, kẻ tia $Ox \\subset P$ với $Ox \\perp d$ và tia $Oy \\subset Q$ với $Oy \\perp d$, góc $\\widehat{xOy}$ gọi là **góc phẳng nhị diện** của góc nhị diện đã cho.',
                formula: '$$0^\\circ \\le \\text{số đo góc nhị diện} \\le 180^\\circ; \\qquad 0^\\circ \\le ((\\alpha), (\\beta)) \\le 90^\\circ.$$'
              },
              {
                title: 'Khung kiến thức: Điều kiện và Tính chất của hai mặt phẳng vuông góc (SGK trang 47–48)',
                kind: 'knowledge',
                content: 'Hai mặt phẳng $(\\alpha), (\\beta)$ gọi là vuông góc với nhau nếu góc giữa chúng bằng $90^\\circ$, kí hiệu $(\\alpha) \\perp (\\beta)$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\mathbf{Định\\ lí\\ 1\\ (Dấu\\ hiệu):}\\ \\text{Điều kiện cần và đủ để hai mặt phẳng vuông góc với nhau là mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia.} \\\\ &\\bullet\\ \\mathbf{Định\\ lí\\ 2:}\\ \\text{Nếu hai mặt phẳng vuông góc với nhau thì bất cứ đường thẳng nào nằm trong mặt phẳng này và vuông góc với giao tuyến cũng vuông góc với mặt phẳng kia.} \\\\ &\\bullet\\ \\mathbf{Định\\ lí\\ 3:}\\ \\text{Nếu hai mặt phẳng cắt nhau và cùng vuông góc với một mặt phẳng thứ ba thì giao tuyến của chúng vuông góc với mặt phẳng thứ ba đó.} \\end{aligned}$$'
              }
            ]
          },
          {
            heading: '2. Hình lăng trụ đứng, Hình hộp chữ nhật, Hình chóp đều và Hình chóp cụt đều',
            summary: 'Định nghĩa và tính chất các hình khối đa diện đặc biệt trong không gian.',
            boxes: [
              {
                title: 'Khung kiến thức: Các hình lăng trụ đặc biệt và Hình chóp đều (SGK trang 49–52)',
                kind: 'knowledge',
                content: 'Hệ thống phân loại các hình khối thường gặp:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\textbf{Hình lăng trụ đứng:}\\text{ có cạnh bên vuông góc với mặt đáy (các mặt bên là hình chữ nhật).} \\\\ &\\bullet\\ \\textbf{Hình lăng trụ đều:}\\text{ là hình lăng trụ đứng có đáy là đa giác đều.} \\\\ &\\bullet\\ \\textbf{Hình hộp chữ nhật:}\\text{ là hình hộp đứng có đáy là hình chữ nhật (đường chéo } d = \\sqrt{a^2 + b^2 + c^2}\\text{).} \\\\ &\\bullet\\ \\textbf{Hình chóp đều:}\\text{ có đáy là đa giác đều và các cạnh bên bằng nhau (chân đường cao trùng với tâm của mặt đáy).} \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-26',
        lessonNumber: 26,
        title: 'Bài 26. Khoảng cách',
        chapterId: 'g11-chuong-7',
        chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
        volume: 2,
        pageNumber: 54,
        keyConcepts: [
          'Khoảng cách từ một điểm đến một đường thẳng và từ một điểm đến một mặt phẳng $d(M, (P)) = MH$',
          'Khoảng cách giữa đường thẳng và mặt phẳng song song, giữa hai mặt phẳng song song',
          'Đường vuông góc chung và khoảng cách giữa hai đường thẳng chéo nhau',
          'Phương pháp đổi điểm và dựng mặt phẳng song song để tính khoảng cách'
        ],
        examIds: ['g11_b26_d1', 'g11_b26_d2'],
        sections: [
          {
            heading: '1. Khoảng cách từ điểm đến đường thẳng, mặt phẳng & Khoảng cách giữa hai đường thẳng chéo nhau',
            summary: 'Định nghĩa các loại khoảng cách trong không gian và công thức đổi khoảng cách.',
            boxes: [
              {
                title: 'Khung kiến thức: Các khái niệm khoảng cách trong không gian (SGK trang 54–58)',
                kind: 'knowledge',
                content: 'Tổng hợp định nghĩa khoảng cách trong không gian:',
                formula: '$$\\begin{aligned} &1)\\ \\textbf{Từ điểm } M \\textbf{ đến mặt phẳng } (P):\\ d(M, (P)) = MH,\\text{ với } H \\text{ là hình chiếu vuông góc của } M \\text{ trên } (P). \\\\ &2)\\ \\textbf{Giữa đường thẳng } a \\parallel (P):\\ d(a, (P)) = d(M, (P))\\text{ với } M \\in a \\text{ bất kì.} \\\\ &3)\\ \\textbf{Giữa hai mặt phẳng song song } (P) \\parallel (Q):\\ d((P), (Q)) = d(M, (Q))\\text{ với } M \\in (P) \\text{ bất kì.} \\\\ &4)\\ \\textbf{Giữa hai đường thẳng chéo nhau } a, b:\\ d(a, b) = MN\\text{ (độ dài đoạn vuông góc chung } MN \\text{ với } M \\in a, N \\in b\\text{), hoặc } d(a, b) = d(a, (P))\\text{ với } b \\subset (P) \\text{ và } a \\parallel (P). \\end{aligned}$$',
                callouts: [
                  {
                    type: 'ghi-nho',
                    title: 'Công thức tỉ số khoảng cách và hệ thức trong tam giác vuông',
                    items: [
                      '**Đổi điểm:** Nếu $AB \\cap (P) = \\{I\\}$ thì $\\frac{d(A, (P))}{d(B, (P))} = \\frac{IA}{IB}$. Nếu $AB \\parallel (P)$ thì $d(A, (P)) = d(B, (P))$.',
                      '**Khoảng cách từ chân đường cao $H$ của hình chóp $S.ABC$ ($SH \\perp (ABC)$) đến mặt bên $(SAB)$:** Kẻ $HK \\perp AB$ tại $K$, kẻ $HI \\perp SK$ tại $I$ thì $d(H, (SAB)) = HI = \\frac{SH \\cdot HK}{\\sqrt{SH^2 + HK^2}}$, hay $\\frac{1}{HI^2} = \\frac{1}{SH^2} + \\frac{1}{HK^2}$.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-27',
        lessonNumber: 27,
        title: 'Bài 27. Thể tích',
        chapterId: 'g11-chuong-7',
        chapterTitle: 'CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN',
        volume: 2,
        pageNumber: 61,
        keyConcepts: [
          'Công thức tính thể tích khối chóp $V = \\frac{1}{3}S \\cdot h$',
          'Công thức tính thể tích khối chóp cụt đều $V = \\frac{1}{3}h(S + \\sqrt{SS\'} + S\')$',
          'Công thức tính thể tích khối lăng trụ $V = S \\cdot h$',
          'Thể tích khối hộp chữ nhật $V = abc$ và khối lập phương $V = a^3$'
        ],
        examIds: ['g11_b27_d1', 'g11_b27_d2'],
        sections: [
          {
            heading: '1. Công thức tính thể tích khối chóp, khối chóp cụt đều và khối lăng trụ',
            summary: 'Bốn công thức thể tích trọng tâm của hình học không gian lớp 11.',
            boxes: [
              {
                title: 'Khung kiến thức: Công thức thể tích khối đa diện (SGK trang 61–63)',
                kind: 'formula',
                content: 'Tổng hợp các công thức tính thể tích khối đa diện:',
                formula: '$$\\begin{aligned} &1)\\ \\textbf{Thể tích khối chóp:}\\quad V = \\frac{1}{3}S \\cdot h \\quad (S:\\text{ diện tích đáy},\\ h:\\text{ chiều cao}). \\\\ &2)\\ \\textbf{Thể tích khối chóp cụt đều:}\\quad V = \\frac{1}{3}h\\left(S + \\sqrt{S \\cdot S\'} + S\'\\right) \\quad (S, S\':\\text{ diện tích hai đáy},\\ h:\\text{ chiều cao}). \\\\ &3)\\ \\textbf{Thể tích khối lăng trụ:}\\quad V = S \\cdot h \\quad (S:\\text{ diện tích đáy},\\ h:\\text{ chiều cao}). \\\\ &4)\\ \\textbf{Thể tích khối hộp chữ nhật và khối lập phương:}\\quad V_{\\text{hộp CN}} = a \\cdot b \\cdot c; \\qquad V_{\\text{lập phương}} = a^3. \\end{aligned}$$'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'g11-chuong-8',
    chapterTitle: 'CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT',
    volume: 2,
    lessons: [
      {
        lessonId: 'g11-bai-28',
        lessonNumber: 28,
        title: 'Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập',
        chapterId: 'g11-chuong-8',
        chapterTitle: 'CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT',
        volume: 2,
        pageNumber: 66,
        keyConcepts: [
          'Định nghĩa biến cố hợp $A \\cup B$ ("$A$ hoặc $B$ xảy ra")',
          'Định nghĩa biến cố giao $A \\cap B$ hay $AB$ ("cả $A$ và $B$ cùng xảy ra")',
          'Khái niệm hai biến cố xung khắc ($A \\cap B = \\varnothing$) và biến cố đối $\\bar{A}$',
          'Khái niệm hai biến cố độc lập'
        ],
        examIds: ['g11_b28_d1', 'g11_b28_d2'],
        sections: [
          {
            heading: '1. Biến cố hợp, Biến cố giao và Biến cố độc lập',
            summary: 'Định nghĩa và biểu diễn tập hợp của biến cố hợp, biến cố giao, biến cố xung khắc và biến cố độc lập.',
            boxes: [
              {
                title: 'Khung kiến thức: Biến cố hợp, Biến cố giao và Biến cố độc lập (SGK trang 66–69)',
                kind: 'knowledge',
                content: 'Cho hai biến cố $A$ và $B$ cùng liên quan đến một phép thử:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\textbf{Biến cố hợp } A \\cup B:\\text{ biến cố \"} A \\text{ hoặc } B \\text{ xảy ra\" (xảy ra khi có ít nhất một trong hai biến cố } A, B \\text{ xảy ra).} \\\\ &\\bullet\\ \\textbf{Biến cố giao } A \\cap B\\ (\\text{viết gọn là } AB):\\text{ biến cố \"Cả } A \\text{ và } B \\text{ đều xảy ra\".} \\\\ &\\bullet\\ \\textbf{Hai biến cố xung khắc:}\\ A \\text{ và } B \\text{ xung khắc nếu } A \\cap B = \\varnothing\\text{ (không bao giờ đồng thời xảy ra).} \\\\ &\\bullet\\ \\textbf{Hai biến cố độc lập:}\\ A \\text{ và } B \\text{ độc lập nếu việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng tới xác suất xảy ra của biến cố kia.} \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý về tính độc lập của các biến cố đối (SGK trang 70)',
                    items: [
                      'Nếu hai biến cố $A$ và $B$ độc lập với nhau thì các cặp biến cố $(A \\text{ và } \\bar{B})$, $(\\bar{A} \\text{ và } B)$, $(\\bar{A} \\text{ và } \\bar{B})$ cũng độc lập với nhau.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-29',
        lessonNumber: 29,
        title: 'Bài 29. Công thức cộng xác suất',
        chapterId: 'g11-chuong-8',
        chapterTitle: 'CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT',
        volume: 2,
        pageNumber: 72,
        keyConcepts: [
          'Công thức cộng xác suất cho hai biến cố xung khắc: $P(A \\cup B) = P(A) + P(B)$',
          'Công thức cộng xác suất cho hai biến cố bất kì: $P(A \\cup B) = P(A) + P(B) - P(AB)$',
          'Công thức xác suất biến cố đối $P(\\bar{A}) = 1 - P(A)$',
          'Ứng dụng sơ đồ Venn giải bài toán xác suất thực tiễn'
        ],
        examIds: ['g11_b29_d1', 'g11_b29_d2'],
        sections: [
          {
            heading: '1. Công thức cộng xác suất cho hai biến cố xung khắc và hai biến cố bất kì',
            summary: 'Hai công thức cộng xác suất trọng tâm và mối liên hệ với biến cố giao.',
            boxes: [
              {
                title: 'Khung kiến thức: Công thức cộng xác suất (SGK trang 72–73)',
                kind: 'formula',
                content: 'Cho hai biến cố $A$ và $B$:',
                formula: '$$\\begin{aligned} &1)\\ \\text{Nếu } A \\text{ và } B \\text{ là } \\textbf{hai biến cố xung khắc} \\ (A \\cap B = \\varnothing) \\text{ thì: } P(A \\cup B) = P(A) + P(B). \\\\ &2)\\ \\text{Với } \\textbf{hai biến cố } A \\text{ và } B \\textbf{ bất kì} \\text{ thì: } P(A \\cup B) = P(A) + P(B) - P(AB). \\end{aligned}$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Nhận xét (SGK trang 73)',
                    items: [
                      'Từ công thức cộng xác suất tổng quát, ta cũng rút ra được công thức tính xác suất của biến cố giao: $P(AB) = P(A) + P(B) - P(A \\cup B)$.',
                      'Vì $A$ và $\\bar{A}$ là hai biến cố xung khắc và $A \\cup \\bar{A} = \\Omega$ nên $P(\\bar{A}) = 1 - P(A)$.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-30',
        lessonNumber: 30,
        title: 'Bài 30. Công thức nhân xác suất cho hai biến cố độc lập',
        chapterId: 'g11-chuong-8',
        chapterTitle: 'CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT',
        volume: 2,
        pageNumber: 76,
        keyConcepts: [
          'Công thức nhân xác suất cho hai biến cố độc lập: $P(AB) = P(A) \\cdot P(B)$',
          'Dấu hiệu kiểm tra tính độc lập: nếu $P(AB) \\ne P(A) \\cdot P(B)$ thì $A, B$ không độc lập',
          'Kết hợp quy tắc nhân xác suất, quy tắc cộng xác suất và biến cố đối ("ít nhất một")',
          'Vận dụng sơ đồ hình cây tính xác suất của các phép thử độc lập'
        ],
        examIds: ['g11_b30_d1', 'g11_b30_d2'],
        sections: [
          {
            heading: '1. Công thức nhân xác suất cho hai biến cố độc lập',
            summary: 'Quy tắc nhân xác suất và phương pháp giải bài toán xác suất biến cố hợp của hai biến cố độc lập.',
            boxes: [
              {
                title: 'Khung kiến thức: Công thức nhân xác suất cho hai biến cố độc lập (SGK trang 76)',
                kind: 'formula',
                content: 'Nếu hai biến cố $A$ và $B$ **độc lập** với nhau thì:',
                formula: '$$P(AB) = P(A) \\cdot P(B)$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý và Mở rộng (SGK trang 76–77)',
                    items: [
                      'Từ công thức nhân xác suất ta thấy: Nếu $P(AB) \\ne P(A) \\cdot P(B)$ thì hai biến cố $A$ và $B$ **không độc lập**.',
                      'Khi $A, B$ độc lập: Xác suất để có **ít nhất một** trong hai biến cố $A, B$ xảy ra là $P(A \\cup B) = 1 - P(\\bar{A}\\bar{B}) = 1 - P(\\bar{A})P(\\bar{B})$ (hoặc $P(A \\cup B) = P(A) + P(B) - P(A)P(B)$).'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    chapterId: 'g11-chuong-9',
    chapterTitle: 'CHƯƠNG IX. ĐẠO HÀM',
    volume: 2,
    lessons: [
      {
        lessonId: 'g11-bai-31',
        lessonNumber: 31,
        title: 'Bài 31. Định nghĩa và ý nghĩa của đạo hàm',
        chapterId: 'g11-chuong-9',
        chapterTitle: 'CHƯƠNG IX. ĐẠO HÀM',
        volume: 2,
        pageNumber: 81,
        keyConcepts: [
          'Định nghĩa đạo hàm của hàm số tại một điểm: $f\'(x_0) = \\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\lim_{\\Delta x \\to 0} \\frac{\\Delta y}{\\Delta x}$',
          'Ý nghĩa vật lí của đạo hàm: vận tốc tức thời $v(t_0) = s\'(t_0)$, cường độ dòng điện tức thời $I(t_0) = Q\'(t_0)$',
          'Ý nghĩa hình học của đạo hàm: $f\'(x_0)$ là hệ số góc của tiếp tuyến đồ thị tại $M(x_0; f(x_0))$',
          'Phương trình tiếp tuyến của đồ thị hàm số tại điểm $M(x_0; y_0)$: $y - y_0 = f\'(x_0)(x - x_0)$'
        ],
        examIds: ['g11_b31_d1', 'g11_b31_d2'],
        sections: [
          {
            heading: '1. Định nghĩa đạo hàm, Ý nghĩa vật lí và Ý nghĩa hình học của đạo hàm',
            summary: 'Định nghĩa đạo hàm qua giới hạn tỉ số số gia, vận tốc tức thời và phương trình tiếp tuyến.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa đạo hàm tại một điểm (SGK trang 83)',
                kind: 'knowledge',
                content: 'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ và điểm $x_0 \\in (a; b)$. Nếu tồn tại giới hạn hữu hạn $\\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}$ thì giới hạn đó được gọi là **đạo hàm** của hàm số $y = f(x)$ tại điểm $x_0$, kí hiệu bởi $f\'(x_0)$ (hoặc $y\'(x_0)$).',
                formula: '$$f\'(x_0) = \\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x} = \\lim_{\\Delta x \\to 0} \\frac{\\Delta y}{\\Delta x}$$',
                callouts: [
                  {
                    type: 'y-nghia',
                    title: 'Ý nghĩa vật lí của đạo hàm (SGK trang 81–83)',
                    items: [
                      'Quãng đường chuyển động $s = s(t)$ có đạo hàm tại $t_0$ chính là **vận tốc tức thời** của chuyển động tại thời điểm $t_0$: $v(t_0) = s\'(t_0)$.',
                      'Điện lượng $Q = Q(t)$ có đạo hàm tại $t_0$ chính là **cường độ dòng điện tức thời** tại thời điểm $t_0$: $I(t_0) = Q\'(t_0)$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Ý nghĩa hình học của đạo hàm và Phương trình tiếp tuyến (SGK trang 85–86)',
                kind: 'formula',
                content: 'Đạo hàm của hàm số $y = f(x)$ tại điểm $x_0$ là **hệ số góc** của tiếp tuyến $M_0 T$ của đồ thị $(C)$ tại điểm $M_0(x_0; f(x_0))$: $k = f\'(x_0)$. Phương trình tiếp tuyến của đồ thị tại điểm $M_0(x_0; f(x_0))$ là:',
                formula: '$$y - f(x_0) = f\'(x_0)(x - x_0) \\iff y = f\'(x_0)(x - x_0) + f(x_0)$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-32',
        lessonNumber: 32,
        title: 'Bài 32. Các quy tắc tính đạo hàm',
        chapterId: 'g11-chuong-9',
        chapterTitle: 'CHƯƠNG IX. ĐẠO HÀM',
        volume: 2,
        pageNumber: 88,
        keyConcepts: [
          'Bảng đạo hàm của các hàm số sơ cấp cơ bản ($x^n,\\ \\sqrt{x},\\ \\sin x,\\ \\cos x,\\ \\tan x,\\ \\cot x,\\ e^x,\\ a^x,\\ \\ln x,\\ \\log_a x$)',
          'Quy tắc đạo hàm của tổng, hiệu, tích, thương hai hàm số',
          'Khái niệm hàm số hợp và quy tắc tính đạo hàm của hàm số hợp $y\'_x = y\'_u \\cdot u\'_x$',
          'Vận dụng tính đạo hàm để giải phương trình, bất phương trình và bài toán thực tiễn'
        ],
        examIds: ['g11_b32_d1', 'g11_b32_d2'],
        sections: [
          {
            heading: '1. Bảng đạo hàm cơ bản, Quy tắc tổng hiệu tích thương và Đạo hàm hàm hợp',
            summary: 'Hệ thống toàn bộ công thức đạo hàm hàm sơ cấp, hàm hợp và các quy tắc đại số.',
            boxes: [
              {
                title: 'Khung kiến thức: Đạo hàm của các hàm số sơ cấp cơ bản và hàm hợp (SGK trang 88–92)',
                kind: 'formula',
                content: 'Bảng công thức đạo hàm của hàm cơ bản và hàm hợp $u = u(x)$:',
                formula: '$$\\begin{aligned} &1)\\ (c)\' = 0;\\quad (x)\' = 1;\\quad (x^n)\' = n x^{n-1};\\quad (u^n)\' = n u^{n-1} \\cdot u\' \\\\ &2)\\ (\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}\\ (x > 0);\\quad (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}\\ (u > 0);\\quad \\left(\\frac{1}{x}\\right)\' = -\\frac{1}{x^2} \\\\ &3)\\ (\\sin x)\' = \\cos x,\\ (\\sin u)\' = u\'\\cos u; \\qquad (\\cos x)\' = -\\sin x,\\ (\\cos u)\' = -u\'\\sin u \\\\ &4)\\ (\\tan x)\' = \\frac{1}{\\cos^2 x},\\ (\\tan u)\' = \\frac{u\'}{\\cos^2 u}; \\qquad (\\cot x)\' = -\\frac{1}{\\sin^2 x},\\ (\\cot u)\' = -\\frac{u\'}{\\sin^2 u} \\\\ &5)\\ (e^x)\' = e^x,\\ (e^u)\' = u\' e^u; \\qquad (a^x)\' = a^x \\ln a,\\ (a^u)\' = u\' a^u \\ln a\\ (0 < a \\ne 1) \\\\ &6)\\ (\\ln x)\' = \\frac{1}{x},\\ (\\ln u)\' = \\frac{u\'}{u}\\ (u > 0); \\qquad (\\log_a x)\' = \\frac{1}{x\\ln a},\\ (\\log_a u)\' = \\frac{u\'}{u\\ln a} \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Quy tắc đạo hàm của tổng, hiệu, tích, thương (SGK trang 91)',
                kind: 'formula',
                content: 'Giả sử $u = u(x),\\ v = v(x)$ là các hàm số có đạo hàm tại điểm $x$ thuộc khoảng xác định:',
                formula: '$$\\begin{aligned} &\\bullet\\ (u + v)\' = u\' + v\'; \\qquad (u - v)\' = u\' - v\' \\\\ &\\bullet\\ (u \\cdot v)\' = u\'v + uv\'; \\qquad (k \\cdot u)\' = k \\cdot u\' \\ (k \\text{ là hằng số}) \\\\ &\\bullet\\ \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2} \\ (v = v(x) \\ne 0); \\qquad \\left(\\frac{1}{v}\\right)\' = -\\frac{v\'}{v^2} \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-33',
        lessonNumber: 33,
        title: 'Bài 33. Đạo hàm cấp hai',
        chapterId: 'g11-chuong-9',
        chapterTitle: 'CHƯƠNG IX. ĐẠO HÀM',
        volume: 2,
        pageNumber: 95,
        keyConcepts: [
          'Định nghĩa đạo hàm cấp hai $f\'\'(x) = [f\'(x)]\'$ của hàm số $y = f(x)$',
          'Ý nghĩa cơ học của đạo hàm cấp hai: gia tốc tức thời $a(t) = v\'(t) = s\'\'(t)$',
          'Tính đạo hàm cấp hai của các hàm đa thức, lượng giác, mũ, lôgarit',
          'Vận dụng đạo hàm cấp hai trong bài toán dao động điều hòa và chuyển động cơ học'
        ],
        examIds: ['g11_b33_d1', 'g11_b33_d2'],
        sections: [
          {
            heading: '1. Định nghĩa và Ý nghĩa cơ học của đạo hàm cấp hai',
            summary: 'Định nghĩa đạo hàm cấp hai và công thức tính gia tốc tức thời của chất điểm.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa và Ý nghĩa cơ học của đạo hàm cấp hai (SGK trang 95–96)',
                kind: 'knowledge',
                content: 'Cho hàm số $y = f(x)$ có đạo hàm tại mọi điểm $x \\in (a; b)$. Nếu hàm số $y\' = f\'(x)$ lại có đạo hàm tại $x$ thì ta gọi đạo hàm của $y\'$ là **đạo hàm cấp hai** của hàm số $y = f(x)$ tại $x$, kí hiệu là $y\'\'$ hoặc $f\'\'(x)$.',
                formula: '$$f\'\'(x) = [f\'(x)]\'; \\qquad \\textbf{Gia tốc tức thời: } a(t) = v\'(t) = s\'\'(t).$$'
              }
            ]
          }
        ]
      }
    ]
  }
];
