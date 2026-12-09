import type { ChapterTheoryGroup } from './theoryCatalog';

export const THEORY_CATALOG_11_VOL1: ChapterTheoryGroup[] = [
  {
    chapterId: 'g11-chuong-1',
    chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
    volume: 1,
    lessons: [
      {
        lessonId: 'g11-bai-1',
        lessonNumber: 1,
        title: 'Bài 1. Giá trị lượng giác của góc lượng giác',
        chapterId: 'g11-chuong-1',
        chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
        volume: 1,
        pageNumber: 5,
        keyConcepts: [
          'Khái niệm góc lượng giác $(Ou, Ov)$, hệ thức Chasles và đường tròn lượng giác',
          'Đổi đơn vị độ và rađian ($180^\\circ = \\pi\\text{ rad}$), công thức độ dài cung tròn $l = R\\alpha$',
          'Định nghĩa $\\sin\\alpha, \\cos\\alpha, \\tan\\alpha, \\cot\\alpha$ trên đường tròn lượng giác và các hệ thức cơ bản',
          'Giá trị lượng giác của các góc liên quan đặc biệt: đối nhau, bù nhau, phụ nhau, hơn kém $\\pi$'
        ],
        examIds: ['g11_b1_d1', 'g11_b1_d2'],
        sections: [
          {
            heading: '1. Góc lượng giác',
            summary: 'Khái niệm góc lượng giác, đơn vị đo độ và rađian, hệ thức Chasles và đường tròn lượng giác.',
            boxes: [
              {
                title: 'Khung kiến thức: Khái niệm góc lượng giác và số đo của góc lượng giác (SGK trang 6)',
                kind: 'knowledge',
                content: 'Trong mặt phẳng, cho hai tia $Ou, Ov$. Xét tia $Om$ cùng nằm trong mặt phẳng này. Nếu tia $Om$ quay quanh điểm $O$, theo một chiều nhất định từ $Ou$ đến $Ov$, thì ta nói nó quét một **góc lượng giác** với tia đầu $Ou$, tia cuối $Ov$ và kí hiệu là $(Ou, Ov)$. Số đo của góc lượng giác có tia đầu $Ou$, tia cuối $Ov$ được kí hiệu là $\\text{sđ}(Ou, Ov)$.',
                formula: '$$\\text{Nếu một góc lượng giác có số đo } \\alpha^\\circ \\text{ (hoặc } \\alpha\\text{ rad) thì mọi góc lượng giác có cùng tia đầu, tia cuối với nó có số đo dạng: } \\alpha^\\circ + k360^\\circ \\text{ (hoặc } \\alpha + k2\\pi\\text{ rad)},\\ k \\in \\mathbb{Z}.$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý quy ước chiều quay (SGK trang 6)',
                    items: [
                      'Ta quy ước: Chiều quay **ngược với chiều quay của kim đồng hồ** là **chiều dương**, chiều quay **cùng chiều kim đồng hồ** là **chiều âm**.',
                      'Cho hai tia $Ou, Ov$ thì có vô số góc lượng giác tia đầu $Ou$, tia cuối $Ov$. Mỗi góc lượng giác như thế đều được kí hiệu là $(Ou, Ov)$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Hệ thức Chasles (SGK trang 7)',
                kind: 'knowledge',
                content: 'Với ba tia $Ou, Ov, Ow$ bất kì, ta luôn có:',
                formula: '$$\\text{sđ}(Ou, Ov) + \\text{sđ}(Ov, Ow) = \\text{sđ}(Ou, Ow) + k360^\\circ \\quad (k \\in \\mathbb{Z})$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Nhận xét (SGK trang 7)',
                    items: [
                      'Từ hệ thức Chasles, ta suy ra: Với ba tia $Ou, Ov, Ow$ tùy ý: $\\text{sđ}(Ou, Ov) = \\text{sđ}(Ow, Ov) - \\text{sđ}(Ow, Ou) + k360^\\circ\\ (k \\in \\mathbb{Z})$.',
                      'Hệ thức này đóng vai trò quan trọng trong việc tính toán số đo của góc lượng giác thông qua một tia trung gian $Ow$ (thường chọn tia $Ox$ trên đường tròn lượng giác).'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Đơn vị đo góc và độ dài cung tròn (SGK trang 8)',
                kind: 'formula',
                content: 'Quan hệ giữa độ và rađian, cùng công thức tính độ dài cung tròn bán kính $R$:',
                formula: '$$1^\\circ = \\frac{\\pi}{180}\\text{ rad}, \\qquad 1\\text{ rad} = \\left(\\frac{180}{\\pi}\\right)^\\circ, \\qquad l = R\\alpha \\ (\\alpha \\text{ tính bằng rad}).$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý (SGK trang 8)',
                    items: [
                      'Khi viết số đo của một góc theo đơn vị rađian, người ta thường không viết chữ $\\text{rad}$ sau số đo. Chẳng hạn góc $\\frac{\\pi}{2}$ được hiểu là góc $\\frac{\\pi}{2}\\text{ rad}$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Đường tròn lượng giác (SGK trang 9)',
                kind: 'knowledge',
                content: '**Đường tròn lượng giác** là đường tròn có tâm tại gốc tọa độ $O$, bán kính bằng $1$, được định hướng và lấy điểm $A(1; 0)$ làm điểm gốc của đường tròn.',
                formula: '$$\\text{Điểm trên đường tròn lượng giác biểu diễn góc lượng giác có số đo } \\alpha \\text{ là điểm } M \\text{ trên đường tròn lượng giác sao cho } \\text{sđ}(OA, OM) = \\alpha.$$'
              }
            ]
          },
          {
            heading: '2. Giá trị lượng giác của góc lượng giác & Các hệ thức cơ bản',
            summary: 'Định nghĩa sin, côsin, tang, côtang; các hệ thức lượng giác cơ bản và giá trị lượng giác của các góc liên quan đặc biệt.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa giá trị lượng giác của góc lượng giác (SGK trang 10–11)',
                kind: 'knowledge',
                content: 'Giả sử $M(x; y)$ là điểm trên đường tròn lượng giác, biểu diễn góc lượng giác có số đo $\\alpha$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Hoành độ } x \\text{ của điểm } M \\text{ gọi là } \\textbf{côsin} \\text{ của } \\alpha,\\text{ kí hiệu } \\cos\\alpha = x. \\\\ &\\bullet\\ \\text{Tung độ } y \\text{ của điểm } M \\text{ gọi là } \\textbf{sin} \\text{ của } \\alpha,\\text{ kí hiệu } \\sin\\alpha = y. \\\\ &\\bullet\\ \\text{Nếu } \\cos\\alpha \\ne 0,\\ \\textbf{tang} \\text{ của } \\alpha \\text{ là } \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{y}{x}. \\\\ &\\bullet\\ \\text{Nếu } \\sin\\alpha \\ne 0,\\ \\textbf{côtang} \\text{ của } \\alpha \\text{ là } \\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha} = \\frac{x}{y}. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý tập giá trị và tính tuần hoàn (SGK trang 11)',
                    items: [
                      'Ta luôn có $-1 \\le \\cos\\alpha \\le 1$ và $-1 \\le \\sin\\alpha \\le 1$ với mọi $\\alpha \\in \\mathbb{R}$.',
                      '$\\sin(\\alpha + k2\\pi) = \\sin\\alpha$; $\\cos(\\alpha + k2\\pi) = \\cos\\alpha\\ (\\forall k \\in \\mathbb{Z})$.',
                      '$\\tan\\alpha$ xác định khi $\\alpha \\ne \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$; $\\cot\\alpha$ xác định khi $\\alpha \\ne k\\pi\\ (k \\in \\mathbb{Z})$.',
                      '$\\tan(\\alpha + k\\pi) = \\tan\\alpha$; $\\cot(\\alpha + k\\pi) = \\cot\\alpha\\ (\\forall k \\in \\mathbb{Z})$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Các hệ thức lượng giác cơ bản (SGK trang 13)',
                kind: 'formula',
                content: 'Bốn hệ thức lượng giác cơ bản liên hệ giữa $\\sin\\alpha, \\cos\\alpha, \\tan\\alpha, \\cot\\alpha$:',
                formula: '$$\\begin{aligned} &1)\\ \\sin^2\\alpha + \\cos^2\\alpha = 1 \\\\ &2)\\ 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha} \\quad \\left(\\alpha \\ne \\frac{\\pi}{2} + k\\pi,\\ k \\in \\mathbb{Z}\\right) \\\\ &3)\\ 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha} \\quad (\\alpha \\ne k\\pi,\\ k \\in \\mathbb{Z}) \\\\ &4)\\ \\tan\\alpha \\cdot \\cot\\alpha = 1 \\quad \\left(\\alpha \\ne \\frac{k\\pi}{2},\\ k \\in \\mathbb{Z}\\right) \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Giá trị lượng giác của các góc liên quan đặc biệt (SGK trang 14–15)',
                kind: 'formula',
                content: 'Quy tắc ghi nhớ: **"Cos đối, sin bù, phụ chéo, khác pi tang côtang"**:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\textbf{Góc đối nhau } (\\alpha \\text{ và } -\\alpha):\\quad \\cos(-\\alpha) = \\cos\\alpha,\\ \\sin(-\\alpha) = -\\sin\\alpha,\\ \\tan(-\\alpha) = -\\tan\\alpha,\\ \\cot(-\\alpha) = -\\cot\\alpha. \\\\ &\\bullet\\ \\textbf{Góc bù nhau } (\\alpha \\text{ và } \\pi - \\alpha):\\quad \\sin(\\pi - \\alpha) = \\sin\\alpha,\\ \\cos(\\pi - \\alpha) = -\\cos\\alpha,\\ \\tan(\\pi - \\alpha) = -\\tan\\alpha,\\ \\cot(\\pi - \\alpha) = -\\cot\\alpha. \\\\ &\\bullet\\ \\textbf{Góc phụ nhau } \\left(\\alpha \\text{ và } \\frac{\\pi}{2} - \\alpha\\right):\\quad \\sin\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha,\\ \\cos\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha,\\ \\tan\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cot\\alpha,\\ \\cot\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\tan\\alpha. \\\\ &\\bullet\\ \\textbf{Góc hơn kém } \\pi\\ (\\alpha \\text{ và } \\pi + \\alpha):\\quad \\sin(\\pi + \\alpha) = -\\sin\\alpha,\\ \\cos(\\pi + \\alpha) = -\\cos\\alpha,\\ \\tan(\\pi + \\alpha) = \\tan\\alpha,\\ \\cot(\\pi + \\alpha) = \\cot\\alpha. \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-2',
        lessonNumber: 2,
        title: 'Bài 2. Công thức lượng giác',
        chapterId: 'g11-chuong-1',
        chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
        volume: 1,
        pageNumber: 17,
        keyConcepts: [
          'Công thức cộng cho $\\cos(a \\pm b), \\sin(a \\pm b), \\tan(a \\pm b)$',
          'Công thức nhân đôi cho $\\sin 2a, \\cos 2a, \\tan 2a$ và công thức hạ bậc',
          'Công thức biến đổi tích thành tổng',
          'Công thức biến đổi tổng thành tích'
        ],
        examIds: ['g11_b2_d1', 'g11_b2_d2'],
        sections: [
          {
            heading: '1. Công thức cộng & Công thức nhân đôi',
            summary: 'Hệ thống công thức cộng hai góc lượng giác, công thức nhân đôi và công thức hạ bậc.',
            boxes: [
              {
                title: 'Khung kiến thức: Công thức cộng (SGK trang 18)',
                kind: 'formula',
                content: 'Với mọi góc lượng giác $a, b$ (giả sử các biểu thức đều có nghĩa), ta có:',
                formula: '$$\\begin{aligned} &\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b \\\\ &\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b \\\\ &\\sin(a - b) = \\sin a \\cos b - \\cos a \\sin b \\\\ &\\sin(a + b) = \\sin a \\cos b + \\cos a \\sin b \\\\ &\\tan(a - b) = \\frac{\\tan a - \\tan b}{1 + \\tan a \\tan b}, \\qquad \\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a \\tan b} \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Công thức nhân đôi và Công thức hạ bậc (SGK trang 19)',
                kind: 'formula',
                content: 'Cho $b = a$ trong các công thức cộng, ta được **công thức nhân đôi** và suy ra **công thức hạ bậc**:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\sin 2a = 2\\sin a \\cos a \\\\ &\\bullet\\ \\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a \\\\ &\\bullet\\ \\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a} \\\\ &\\bullet\\ \\textbf{Công thức hạ bậc:}\\quad \\cos^2 a = \\frac{1 + \\cos 2a}{2}, \\quad \\sin^2 a = \\frac{1 - \\cos 2a}{2}, \\quad \\tan^2 a = \\frac{1 - \\cos 2a}{1 + \\cos 2a}. \\end{aligned}$$'
              }
            ]
          },
          {
            heading: '2. Công thức biến đổi tích thành tổng & tổng thành tích',
            summary: 'Các công thức chuyển đổi qua lại giữa tích và tổng của các giá trị lượng giác.',
            boxes: [
              {
                title: 'Khung kiến thức: Công thức biến đổi tích thành tổng (SGK trang 20)',
                kind: 'formula',
                content: 'Từ các công thức cộng, ta suy ra công thức biến đổi tích thành tổng:',
                formula: '$$\\begin{aligned} &\\cos a \\cos b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)] \\\\ &\\sin a \\sin b = \\frac{1}{2}[\\cos(a - b) - \\cos(a + b)] \\\\ &\\sin a \\cos b = \\frac{1}{2}[\\sin(a - b) + \\sin(a + b)] \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Công thức biến đổi tổng thành tích (SGK trang 20)',
                kind: 'formula',
                content: 'Đặt $u = a - b,\\ v = a + b$, ta thu được công thức biến đổi tổng thành tích:',
                formula: '$$\\begin{aligned} &\\cos u + \\cos v = 2\\cos\\frac{u + v}{2}\\cos\\frac{u - v}{2} \\\\ &\\cos u - \\cos v = -2\\sin\\frac{u + v}{2}\\sin\\frac{u - v}{2} \\\\ &\\sin u + \\sin v = 2\\sin\\frac{u + v}{2}\\cos\\frac{u - v}{2} \\\\ &\\sin u - \\sin v = 2\\cos\\frac{u + v}{2}\\sin\\frac{u - v}{2} \\end{aligned}$$',
                callouts: [
                  {
                    type: 'ghi-nho',
                    title: 'Ghi nhớ nhanh',
                    items: [
                      '**Cos cộng cos** bằng hai cos cos; **cos trừ cos** bằng trừ hai sin sin.',
                      '**Sin cộng sin** bằng hai sin cos; **sin trừ sin** bằng hai cos sin.',
                      'Hai hệ thức đặc biệt rất hay dùng: $\\sin x + \\cos x = \\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right) = \\sqrt{2}\\cos\\left(x - \\frac{\\pi}{4}\\right)$ và $\\sin x - \\cos x = \\sqrt{2}\\sin\\left(x - \\frac{\\pi}{4}\\right)$.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-3',
        lessonNumber: 3,
        title: 'Bài 3. Hàm số lượng giác',
        chapterId: 'g11-chuong-1',
        chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
        volume: 1,
        pageNumber: 22,
        keyConcepts: [
          'Định nghĩa và tập xác định của 4 hàm số lượng giác $y=\\sin x, y=\\cos x, y=\\tan x, y=\\cot x$',
          'Tính chẵn, lẻ và tính tuần hoàn (chu kì $T=2\\pi$ của $\\sin x, \\cos x$; chu kì $T=\\pi$ của $\\tan x, \\cot x$)',
          'Tập giá trị và khoảng đồng biến, nghịch biến của từng hàm số lượng giác',
          'Đồ thị của các hàm số $y=\\sin x, y=\\cos x, y=\\tan x, y=\\cot x$'
        ],
        examIds: ['g11_b3_d1', 'g11_b3_d2'],
        sections: [
          {
            heading: '1. Định nghĩa, tính chẵn lẻ và tính tuần hoàn của hàm số lượng giác',
            summary: 'Tập xác định, tính chất đối xứng (chẵn/lẻ) và chu kì cơ sở của bốn hàm số lượng giác.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa các hàm số lượng giác (SGK trang 23)',
                kind: 'knowledge',
                content: 'Bốn hàm số lượng giác cơ bản và tập xác định của chúng:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Hàm số } y = \\sin x \\text{ có tập xác định là } D = \\mathbb{R}. \\\\ &\\bullet\\ \\text{Hàm số } y = \\cos x \\text{ có tập xác định là } D = \\mathbb{R}. \\\\ &\\bullet\\ \\text{Hàm số } y = \\tan x = \\frac{\\sin x}{\\cos x} \\text{ có tập xác định là } D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}. \\\\ &\\bullet\\ \\text{Hàm số } y = \\cot x = \\frac{\\cos x}{\\sin x} \\text{ có tập xác định là } D = \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}. \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Hàm số chẵn, hàm số lẻ và hàm số tuần hoàn (SGK trang 24–25)',
                kind: 'knowledge',
                content: 'Cho hàm số $y = f(x)$ có tập xác định $D$ sao cho $\\forall x \\in D \\Rightarrow -x \\in D$:',
                formula: '$$\\begin{aligned} &\\bullet\\ f(-x) = f(x),\\ \\forall x \\in D \\iff f(x) \\text{ là } \\textbf{hàm số chẵn} \\text{ (đồ thị nhận trục } Oy \\text{ làm trục đối xứng)}. \\\\ &\\bullet\\ f(-x) = -f(x),\\ \\forall x \\in D \\iff f(x) \\text{ là } \\textbf{hàm số lẻ} \\text{ (đồ thị nhận gốc tọa độ } O \\text{ làm tâm đối xứng)}. \\\\ &\\bullet\\ \\text{Hàm số } y = f(x) \\text{ tuần hoàn nếu tồn tại số } T \\ne 0 \\text{ sao cho } \\forall x \\in D:\\ x \\pm T \\in D \\text{ và } f(x + T) = f(x).\\text{ Số } T > 0 \\text{ nhỏ nhất thỏa mãn gọi là } \\textbf{chu kì} \\text{ của hàm số.} \\end{aligned}$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Nhận xét tính chẵn lẻ và chu kì (SGK trang 24–25)',
                    items: [
                      'Hàm số $y = \\cos x$ là **hàm số chẵn**; các hàm số $y = \\sin x,\\ y = \\tan x,\\ y = \\cot x$ là các **hàm số lẻ**.',
                      'Hai hàm số $y = \\sin x$ và $y = \\cos x$ tuần hoàn với chu kì $T = 2\\pi$. Hai hàm số $y = \\tan x$ và $y = \\cot x$ tuần hoàn với chu kì $T = \\pi$.',
                      'Tổng quát: Hàm số $y = \\sin(ax + b)$ và $y = \\cos(ax + b)\\ (a \\ne 0)$ tuần hoàn với chu kì $T = \\frac{2\\pi}{|a|}$; hàm số $y = \\tan(ax + b)$ và $y = \\cot(ax + b)\\ (a \\ne 0)$ tuần hoàn với chu kì $T = \\frac{\\pi}{|a|}$.'
                    ]
                  }
                ]
              }
            ]
          },
          {
            heading: '2. Đồ thị và tính chất của các hàm số lượng giác',
            summary: 'Tập giá trị, sự biến thiên và đặc điểm đồ thị của bốn hàm số lượng giác cơ bản.',
            boxes: [
              {
                title: 'Khung kiến thức: Tính chất của hàm số $y = \\sin x$ và $y = \\cos x$ (SGK trang 26–28)',
                kind: 'knowledge',
                content: 'Tổng hợp tính chất trọng tâm của hai hàm số $y = \\sin x$ và $y = \\cos x$:',
                formula: '$$\\begin{aligned} &\\mathbf{1.\\ Hàm\\ số\\ y = \\sin x:}\\ \\text{TXĐ } D = \\mathbb{R},\\ \\text{Tập giá trị } [-1; 1],\\ \\text{lẻ, chu kì } T = 2\\pi. \\\\ &\\quad \\bullet\\ \\text{Đồng biến trên mỗi khoảng } \\left(-\\frac{\\pi}{2} + k2\\pi;\\ \\frac{\\pi}{2} + k2\\pi\\right),\\ \\text{nghịch biến trên } \\left(\\frac{\\pi}{2} + k2\\pi;\\ \\frac{3\\pi}{2} + k2\\pi\\right)\\ (k \\in \\mathbb{Z}). \\\\ &\\mathbf{2.\\ Hàm\\ số\\ y = \\cos x:}\\ \\text{TXĐ } D = \\mathbb{R},\\ \\text{Tập giá trị } [-1; 1],\\ \\text{chẵn, chu kì } T = 2\\pi. \\\\ &\\quad \\bullet\\ \\text{Đồng biến trên mỗi khoảng } (-\\pi + k2\\pi;\\ k2\\pi),\\ \\text{nghịch biến trên } (k2\\pi;\\ \\pi + k2\\pi)\\ (k \\in \\mathbb{Z}). \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Tính chất của hàm số $y = \\tan x$ và $y = \\cot x$ (SGK trang 29–30)',
                kind: 'knowledge',
                content: 'Tổng hợp tính chất trọng tâm của hai hàm số $y = \\tan x$ và $y = \\cot x$:',
                formula: '$$\\begin{aligned} &\\mathbf{3.\\ Hàm\\ số\\ y = \\tan x:}\\ \\text{Tập giá trị } \\mathbb{R},\\ \\text{lẻ, chu kì } T = \\pi,\\ \\text{luôn đồng biến trên mỗi khoảng } \\left(-\\frac{\\pi}{2} + k\\pi;\\ \\frac{\\pi}{2} + k\\pi\\right)\\ (k \\in \\mathbb{Z}). \\\\ &\\mathbf{4.\\ Hàm\\ số\\ y = \\cot x:}\\ \\text{Tập giá trị } \\mathbb{R},\\ \\text{lẻ, chu kì } T = \\pi,\\ \\text{luôn nghịch biến trên mỗi khoảng } (k\\pi;\\ \\pi + k\\pi)\\ (k \\in \\mathbb{Z}). \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-4',
        lessonNumber: 4,
        title: 'Bài 4. Phương trình lượng giác cơ bản',
        chapterId: 'g11-chuong-1',
        chapterTitle: 'CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC',
        volume: 1,
        pageNumber: 31,
        keyConcepts: [
          'Khái niệm hai phương trình tương đương',
          'Công thức nghiệm của phương trình $\\sin x = m$ và $\\cos x = m$ (điều kiện có nghiệm $|m| \\le 1$)',
          'Công thức nghiệm của phương trình $\\tan x = m$ và $\\cot x = m$ (luôn có nghiệm với mọi $m \\in \\mathbb{R}$)',
          'Các trường hợp nghiệm đặc biệt khi $m \\in \\{0; 1; -1\\}$ và công thức nghiệm theo đơn vị độ'
        ],
        examIds: ['g11_b4_d1', 'g11_b4_d2'],
        sections: [
          {
            heading: '1. Phương trình $\\sin x = m$ và $\\cos x = m$',
            summary: 'Điều kiện có nghiệm và công thức nghiệm tổng quát của hai phương trình sin và côsin cơ bản.',
            boxes: [
              {
                title: 'Khung kiến thức: Phương trình $\\sin x = m$ (SGK trang 33–34)',
                kind: 'knowledge',
                content: 'Xét phương trình $\\sin x = m$. Nếu $|m| > 1$ thì phương trình **vô nghiệm**. Nếu $|m| \\le 1$ thì tồn tại duy nhất $\\alpha \\in \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]$ sao cho $\\sin\\alpha = m$, khi đó:',
                formula: '$$\\sin x = \\sin\\alpha \\iff \\left[\\begin{aligned} &x = \\alpha + k2\\pi \\\\ &x = \\pi - \\alpha + k2\\pi \\end{aligned}\\right. \\quad (k \\in \\mathbb{Z})$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý các trường hợp đặc biệt và đơn vị độ (SGK trang 34)',
                    items: [
                      '$\\sin x = 1 \\iff x = \\frac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
                      '$\\sin x = -1 \\iff x = -\\frac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
                      '$\\sin x = 0 \\iff x = k\\pi\\ (k \\in \\mathbb{Z})$.',
                      'Theo đơn vị độ: $\\sin x = \\sin a^\\circ \\iff x = a^\\circ + k360^\\circ$ hoặc $x = 180^\\circ - a^\\circ + k360^\\circ\\ (k \\in \\mathbb{Z})$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Phương trình $\\cos x = m$ (SGK trang 35–36)',
                kind: 'knowledge',
                content: 'Xét phương trình $\\cos x = m$. Nếu $|m| > 1$ thì phương trình **vô nghiệm**. Nếu $|m| \\le 1$ thì tồn tại duy nhất $\\alpha \\in [0; \\pi]$ sao cho $\\cos\\alpha = m$, khi đó:',
                formula: '$$\\cos x = \\cos\\alpha \\iff \\left[\\begin{aligned} &x = \\alpha + k2\\pi \\\\ &x = -\\alpha + k2\\pi \\end{aligned}\\right. \\quad (k \\in \\mathbb{Z})$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý các trường hợp đặc biệt và đơn vị độ (SGK trang 36)',
                    items: [
                      '$\\cos x = 1 \\iff x = k2\\pi\\ (k \\in \\mathbb{Z})$.',
                      '$\\cos x = -1 \\iff x = \\pi + k2\\pi\\ (k \\in \\mathbb{Z})$.',
                      '$\\cos x = 0 \\iff x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
                      'Theo đơn vị độ: $\\cos x = \\cos a^\\circ \\iff x = \\pm a^\\circ + k360^\\circ\\ (k \\in \\mathbb{Z})$.'
                    ]
                  }
                ]
              }
            ]
          },
          {
            heading: '2. Phương trình $\\tan x = m$ và $\\cot x = m$',
            summary: 'Công thức nghiệm của hai phương trình tang và côtang cơ bản.',
            boxes: [
              {
                title: 'Khung kiến thức: Phương trình $\\tan x = m$ và $\\cot x = m$ (SGK trang 37–38)',
                kind: 'knowledge',
                content: 'Với mọi số thực $m \\in \\mathbb{R}$, hai phương trình $\\tan x = m$ và $\\cot x = m$ **luôn có nghiệm**:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\tan x = m \\iff \\tan x = \\tan\\alpha \\iff x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z}),\\text{ với } \\alpha \\in \\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right) \\text{ sao cho } \\tan\\alpha = m. \\\\ &\\bullet\\ \\cot x = m \\iff \\cot x = \\cot\\alpha \\iff x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z}),\\text{ với } \\alpha \\in (0; \\pi) \\text{ sao cho } \\cot\\alpha = m. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý quan trọng khi giải phương trình lượng giác (SGK trang 38)',
                    items: [
                      'Không được dùng đồng thời cả hai đơn vị độ và rađian trong cùng một công thức nghiệm.',
                      'Với phương trình chứa $\\tan u(x)$ hoặc $\\cot u(x)$, cần đặt điều kiện xác định ($\\cos u(x) \\ne 0$ hoặc $\\sin u(x) \\ne 0$) trước khi biến đổi.'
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
    chapterId: 'g11-chuong-2',
    chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
    volume: 1,
    lessons: [
      {
        lessonId: 'g11-bai-5',
        lessonNumber: 5,
        title: 'Bài 5. Dãy số',
        chapterId: 'g11-chuong-2',
        chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
        volume: 1,
        pageNumber: 42,
        keyConcepts: [
          'Định nghĩa dãy số vô hạn $(u_n)$ và dãy số hữu hạn',
          'Ba cách cho một dãy số: liệt kê, công thức của số hạng tổng quát $u_n$, hệ thức truy hồi',
          'Khái niệm và cách xét dãy số tăng ($u_{n+1} > u_n$), dãy số giảm ($u_{n+1} < u_n$)',
          'Dãy số bị chặn trên, bị chặn dưới và dãy số bị chặn'
        ],
        examIds: ['g11_b5_d1', 'g11_b5_d2'],
        sections: [
          {
            heading: '1. Định nghĩa và cách cho một dãy số',
            summary: 'Khái niệm dãy số, số hạng đầu, số hạng tổng quát và các phương pháp xác định dãy số.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa dãy số (SGK trang 43)',
                kind: 'knowledge',
                content: 'Mỗi hàm số $u$ xác định trên tập các số nguyên dương $\\mathbb{N}^*$ được gọi là một **dãy số vô hạn** (gọi tắt là **dãy số**), kí hiệu là $u = u(n)$ hay $(u_n)$. Người ta thường viết dãy số dưới dạng khai triển $u_1, u_2, u_3, \\dots, u_n, \\dots$, trong đó $u_1$ là **số hạng đầu**, $u_n$ là **số hạng thứ $n$** hay **số hạng tổng quát** của dãy số.',
                formula: '$$\\text{Mỗi hàm số } u \\text{ xác định trên tập } M = \\{1; 2; 3; \\dots; m\\}\\ (m \\in \\mathbb{N}^*) \\text{ được gọi là một } \\textbf{dãy số hữu hạn} \\text{ với số hạng đầu } u_1 \\text{ và số hạng cuối } u_m.$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Các cách cho một dãy số (SGK trang 44)',
                    items: [
                      '**Cách 1:** Liệt kê các số hạng (đối với các dãy số hữu hạn có ít số hạng).',
                      '**Cách 2:** Cho công thức của số hạng tổng quát $u_n$ theo $n$.',
                      '**Cách 3:** Cho bằng hệ thức truy hồi (cho số hạng đầu hoặc vài số hạng đầu và hệ thức tính $u_n$ theo $u_{n-1}$ hoặc một vài số hạng đứng ngay trước nó).',
                      '**Cách 4:** Cho bằng cách mô tả.'
                    ]
                  }
                ]
              }
            ]
          },
          {
            heading: '2. Dãy số tăng, dãy số giảm và dãy số bị chặn',
            summary: 'Tiêu chuẩn nhận biết tính đơn điệu và tính bị chặn của dãy số.',
            boxes: [
              {
                title: 'Khung kiến thức: Dãy số tăng, dãy số giảm (SGK trang 45)',
                kind: 'knowledge',
                content: 'Cho dãy số $(u_n)$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Dãy số } (u_n) \\text{ được gọi là } \\textbf{dãy số tăng} \\text{ nếu ta có } u_{n+1} > u_n \\text{ với mọi } n \\in \\mathbb{N}^*. \\\\ &\\bullet\\ \\text{Dãy số } (u_n) \\text{ được gọi là } \\textbf{dãy số giảm} \\text{ nếu ta có } u_{n+1} < u_n \\text{ với mọi } n \\in \\mathbb{N}^*. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Phương pháp xét tính tăng, giảm của dãy số $(u_n)$',
                    items: [
                      '**Cách 1 (Xét hiệu):** Xét dấu của hiệu $H = u_{n+1} - u_n$. Nếu $H > 0,\\ \\forall n \\in \\mathbb{N}^*$ thì dãy tăng; nếu $H < 0,\\ \\forall n \\in \\mathbb{N}^*$ thì dãy giảm.',
                      '**Cách 2 (Xét thương khi $u_n > 0$):** Nếu $u_n > 0,\\ \\forall n \\in \\mathbb{N}^*$, ta so sánh tỉ số $\\frac{u_{n+1}}{u_n}$ với $1$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Dãy số bị chặn (SGK trang 46)',
                kind: 'knowledge',
                content: 'Khái niệm dãy số bị chặn trên, bị chặn dưới và bị chặn:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Dãy số } (u_n) \\text{ được gọi là } \\textbf{bị chặn trên} \\text{ nếu tồn tại một số } M \\text{ sao cho } u_n \\le M,\\ \\forall n \\in \\mathbb{N}^*. \\\\ &\\bullet\\ \\text{Dãy số } (u_n) \\text{ được gọi là } \\textbf{bị chặn dưới} \\text{ nếu tồn tại một số } m \\text{ sao cho } u_n \\ge m,\\ \\forall n \\in \\mathbb{N}^*. \\\\ &\\bullet\\ \\text{Dãy số } (u_n) \\text{ được gọi là } \\textbf{bị chặn} \\text{ nếu nó vừa bị chặn trên vừa bị chặn dưới, tức là tồn tại các số } m, M \\text{ sao cho } m \\le u_n \\le M,\\ \\forall n \\in \\mathbb{N}^*. \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-6',
        lessonNumber: 6,
        title: 'Bài 6. Cấp số cộng',
        chapterId: 'g11-chuong-2',
        chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
        volume: 1,
        pageNumber: 48,
        keyConcepts: [
          'Định nghĩa cấp số cộng và công sai $d = u_n - u_{n-1}$',
          'Tính chất ba số hạng liên tiếp của cấp số cộng: $u_k = \\frac{u_{k-1} + u_{k+1}}{2}$',
          'Công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$',
          'Công thức tính tổng $n$ số hạng đầu tiên $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}$'
        ],
        examIds: ['g11_b6_d1', 'g11_b6_d2'],
        sections: [
          {
            heading: '1. Định nghĩa và số hạng tổng quát của cấp số cộng',
            summary: 'Khái niệm cấp số cộng, công sai d và công thức tìm số hạng thứ n.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa cấp số cộng (SGK trang 48)',
                kind: 'knowledge',
                content: '**Cấp số cộng** là một dãy số (hữu hạn hay vô hạn), trong đó kể từ số hạng thứ hai, mỗi số hạng đều bằng số hạng đứng ngay trước nó cộng với một số không đổi $d$. Số $d$ được gọi là **công sai** của cấp số cộng.',
                formula: '$$u_n = u_{n-1} + d \\quad \\text{với } n \\ge 2.$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Tính chất đặc trưng của cấp số cộng',
                    items: [
                      'Nếu $(u_n)$ là cấp số cộng thì kể từ số hạng thứ hai, mỗi số hạng (trừ số hạng cuối đối với cấp số cộng hữu hạn) đều là trung bình cộng của hai số hạng đứng kề nó: $u_k = \\frac{u_{k-1} + u_{k+1}}{2}\\ (k \\ge 2)$.',
                      'Đặc biệt, khi $d = 0$ thì cấp số cộng là một dãy số không đổi.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Số hạng tổng quát của cấp số cộng (SGK trang 49)',
                kind: 'formula',
                content: 'Nếu cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$ thì số hạng tổng quát $u_n$ của nó được xác định theo công thức:',
                formula: '$$u_n = u_1 + (n - 1)d \\quad (n \\ge 2)$$'
              }
            ]
          },
          {
            heading: '2. Tổng $n$ số hạng đầu của một cấp số cộng',
            summary: 'Hai công thức tương đương tính tổng $S_n = u_1 + u_2 + \\dots + u_n$.',
            boxes: [
              {
                title: 'Khung kiến thức: Tổng $n$ số hạng đầu của cấp số cộng (SGK trang 50)',
                kind: 'formula',
                content: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$. Đặt $S_n = u_1 + u_2 + u_3 + \\dots + u_n$. Khi đó:',
                formula: '$$S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-7',
        lessonNumber: 7,
        title: 'Bài 7. Cấp số nhân',
        chapterId: 'g11-chuong-2',
        chapterTitle: 'CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN',
        volume: 1,
        pageNumber: 52,
        keyConcepts: [
          'Định nghĩa cấp số nhân và công bội $q$',
          'Tính chất ba số hạng liên tiếp của cấp số nhân: $u_k^2 = u_{k-1} \\cdot u_{k+1}$',
          'Công thức số hạng tổng quát $u_n = u_1 \\cdot q^{n-1}\\ (n \\ge 2)$',
          'Công thức tổng $n$ số hạng đầu tiên $S_n = \\frac{u_1(1 - q^n)}{1 - q}\\ (q \\ne 1)$'
        ],
        examIds: ['g11_b7_d1', 'g11_b7_d2'],
        sections: [
          {
            heading: '1. Định nghĩa và số hạng tổng quát của cấp số nhân',
            summary: 'Khái niệm cấp số nhân, công bội q và công thức số hạng tổng quát.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa cấp số nhân (SGK trang 52)',
                kind: 'knowledge',
                content: '**Cấp số nhân** là một dãy số (hữu hạn hay vô hạn), trong đó kể từ số hạng thứ hai, mỗi số hạng đều bằng tích của số hạng đứng ngay trước nó với một số không đổi $q$. Số $q$ được gọi là **công bội** của cấp số nhân.',
                formula: '$$u_n = u_{n-1} \\cdot q \\quad \\text{với } n \\ge 2.$$',
                callouts: [
                  {
                    type: 'nhan-xet',
                    title: 'Tính chất đặc trưng của cấp số nhân',
                    items: [
                      'Trong một cấp số nhân, bình phương của mỗi số hạng (trừ số hạng đầu và cuối) đều là tích của hai số hạng đứng kề với nó: $u_k^2 = u_{k-1} \\cdot u_{k+1}\\ (k \\ge 2)$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Số hạng tổng quát của cấp số nhân (SGK trang 53)',
                kind: 'formula',
                content: 'Nếu một cấp số nhân có số hạng đầu $u_1$ và công bội $q$ thì số hạng tổng quát $u_n$ của nó được xác định bởi công thức:',
                formula: '$$u_n = u_1 \\cdot q^{n-1} \\quad \\text{với } n \\ge 2.$$'
              }
            ]
          },
          {
            heading: '2. Tổng $n$ số hạng đầu của một cấp số nhân',
            summary: 'Công thức tính tổng $S_n = u_1 + u_2 + \\dots + u_n$ của cấp số nhân.',
            boxes: [
              {
                title: 'Khung kiến thức: Tổng $n$ số hạng đầu của cấp số nhân (SGK trang 54)',
                kind: 'formula',
                content: 'Cho cấp số nhân $(u_n)$ với công bội $q \\ne 1$. Đặt $S_n = u_1 + u_2 + \\dots + u_n$. Khi đó:',
                formula: '$$S_n = \\frac{u_1(1 - q^n)}{1 - q} \\quad (q \\ne 1)$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý (SGK trang 54)',
                    items: [
                      'Nếu $q = 1$ thì cấp số nhân là dãy số không đổi $u_1, u_1, u_1, \\dots$ nên $S_n = n \\cdot u_1$.'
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
    chapterId: 'g11-chuong-3',
    chapterTitle: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM',
    volume: 1,
    lessons: [
      {
        lessonId: 'g11-bai-8',
        lessonNumber: 8,
        title: 'Bài 8. Mẫu số liệu ghép nhóm',
        chapterId: 'g11-chuong-3',
        chapterTitle: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM',
        volume: 1,
        pageNumber: 58,
        keyConcepts: [
          'Khái niệm mẫu số liệu ghép nhóm và bảng tần số ghép nhóm',
          'Đầu mút trái, đầu mút phải, độ dài nhóm $L = a_{i+1} - a_i$ và tần số của mỗi nhóm',
          'Quy trình 3 bước ghép nhóm mẫu số liệu không ghép nhóm thành mẫu số liệu ghép nhóm',
          'Quy tắc hiệu chỉnh các nhóm rời rạc thành các nhóm liên tiếp dạng $[a_i; a_{i+1})$'
        ],
        examIds: ['g11_b8_d1', 'g11_b8_d2'],
        sections: [
          {
            heading: '1. Giới thiệu về mẫu số liệu ghép nhóm & Ghép nhóm mẫu số liệu',
            summary: 'Cấu trúc bảng tần số ghép nhóm, độ dài nhóm và cách chuyển từ mẫu số liệu thô sang mẫu ghép nhóm.',
            boxes: [
              {
                title: 'Khung kiến thức: Mẫu số liệu ghép nhóm (SGK trang 59)',
                kind: 'knowledge',
                content: '**Mẫu số liệu ghép nhóm** là mẫu số liệu cho dưới dạng bảng tần số của các nhóm số liệu. Mỗi nhóm số liệu là tập hợp gồm các giá trị của số liệu được ghép nhóm theo một tiêu chí xác định. Nhóm số liệu thường được cho dưới dạng $[a; b)$, trong đó $a$ là **đầu mút trái**, $b$ là **đầu mút phải** và hiệu $b - a$ là **độ dài của nhóm**.',
                formula: '$$\\text{Kích thước mẫu (cỡ mẫu): } n = m_1 + m_2 + \\dots + m_k \\text{ (tổng các tần số của tất cả các nhóm)}.$$'
              },
              {
                title: 'Quy trình: Các bước ghép nhóm mẫu số liệu (SGK trang 60)',
                kind: 'process',
                content: 'Để chuyển mẫu số liệu không ghép nhóm sang mẫu số liệu ghép nhóm, ta thực hiện:',
                formula: '$$\\begin{aligned} &\\text{Bước 1. Chia miền giá trị của mẫu số liệu thành một số nhóm theo tiêu chí cho trước (thường có cùng độ dài).} \\\\ &\\text{Bước 2. Đếm số giá trị của mẫu số liệu thuộc mỗi nhóm (tần số của nhóm).} \\\\ &\\text{Bước 3. Lập bảng tần số ghép nhóm của mẫu số liệu.} \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý hiệu chỉnh số liệu rời rạc (SGK trang 60)',
                    items: [
                      'Khi ghép nhóm các số liệu nguyên rời rạc theo các đoạn $[k_1; k_2],\\ [k_2+1; k_3],\\dots$, để tiện tính các số đặc trưng, người ta hiệu chỉnh thành các nửa khoảng liên tiếp $[k_1 - 0,5;\\ k_2 + 0,5),\\ [k_2 + 0,5;\\ k_3 + 0,5),\\dots$'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-9',
        lessonNumber: 9,
        title: 'Bài 9. Các số đặc trưng đo xu thế trung tâm',
        chapterId: 'g11-chuong-3',
        chapterTitle: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM',
        volume: 1,
        pageNumber: 62,
        keyConcepts: [
          'Giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ và số trung bình cộng $\\bar{x}$ của mẫu số liệu ghép nhóm',
          'Công thức tính trung vị $M_e$ của mẫu số liệu ghép nhóm',
          'Công thức tính các tứ phân vị $Q_1, Q_2, Q_3$ của mẫu số liệu ghép nhóm',
          'Công thức tính mốt $M_o$ của mẫu số liệu ghép nhóm và ý nghĩa thực tiễn'
        ],
        examIds: ['g11_b9_d1', 'g11_b9_d2'],
        sections: [
          {
            heading: '1. Số trung bình và Trung vị của mẫu số liệu ghép nhóm',
            summary: 'Công thức tính số trung bình cộng và trung vị cho mẫu số liệu ghép nhóm.',
            boxes: [
              {
                title: 'Khung kiến thức: Số trung bình của mẫu số liệu ghép nhóm (SGK trang 62)',
                kind: 'formula',
                content: 'Cho mẫu số liệu ghép nhóm có các nhóm $[a_i; a_{i+1})$ với tần số $m_i\\ (i = 1, \\dots, k)$ và cỡ mẫu $n = m_1 + \\dots + m_k$. Gọi $x_i = \\frac{a_i + a_{i+1}}{2}$ là **giá trị đại diện** của nhóm thứ $i$. **Số trung bình** của mẫu số liệu ghép nhóm, kí hiệu $\\bar{x}$, được tính bởi:',
                formula: '$$\\bar{x} = \\frac{m_1 x_1 + m_2 x_2 + \\dots + m_k x_k}{n}$$'
              },
              {
                title: 'Khung kiến thức: Trung vị của mẫu số liệu ghép nhóm (SGK trang 64)',
                kind: 'formula',
                content: 'Để tính **trung vị** $M_e$ của mẫu số liệu ghép nhóm cỡ mẫu $n$: Gọi $[u_m; u_{m+1})$ là **nhóm chứa trung vị** (nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $\\frac{n}{2}$), $n_m$ là tần số của nhóm chứa trung vị và $C = n_1 + n_2 + \\dots + n_{m-1}$ là tần số tích lũy của các nhóm đứng trước nhóm $m$. Khi đó:',
                formula: '$$M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$$',
                callouts: [
                  {
                    type: 'y-nghia',
                    title: 'Ý nghĩa của trung vị (SGK trang 64)',
                    items: [
                      'Trung vị của mẫu số liệu ghép nhóm xấp xỉ cho trung vị của mẫu số liệu gốc, nó chia mẫu số liệu thành hai phần, mỗi phần chứa $50\\%$ giá trị và không bị ảnh hưởng bởi các giá trị quá lớn hoặc quá nhỏ (giá trị ngoại lệ).'
                    ]
                  }
                ]
              }
            ]
          },
          {
            heading: '2. Tứ phân vị và Mốt của mẫu số liệu ghép nhóm',
            summary: 'Công thức xác định ba tứ phân vị Q1, Q2, Q3 và mốt Mo của mẫu số liệu ghép nhóm.',
            boxes: [
              {
                title: 'Khung kiến thức: Tứ phân vị của mẫu số liệu ghép nhóm (SGK trang 65–66)',
                kind: 'formula',
                content: 'Tứ phân vị thứ hai $Q_2$ chính là trung vị $M_e$. Để tìm tứ phân vị thứ nhất $Q_1$ (ứng với mốc $\\frac{n}{4}$) thuộc nhóm $[u_p; u_{p+1})$ và tứ phân vị thứ ba $Q_3$ (ứng với mốc $\\frac{3n}{4}$) thuộc nhóm $[u_q; u_{q+1})$:',
                formula: '$$Q_1 = u_p + \\frac{\\frac{n}{4} - (n_1 + \\dots + n_{p-1})}{n_p} \\cdot (u_{p+1} - u_p), \\qquad Q_3 = u_q + \\frac{\\frac{3n}{4} - (n_1 + \\dots + n_{q-1})}{n_q} \\cdot (u_{q+1} - u_q)$$'
              },
              {
                title: 'Khung kiến thức: Mốt của mẫu số liệu ghép nhóm (SGK trang 67)',
                kind: 'formula',
                content: 'Để tìm **mốt** $M_o$ của mẫu số liệu ghép nhóm (với các nhóm có độ dài bằng nhau): Xác định **nhóm chứa mốt** $[u_m; u_{m+1})$ là nhóm có tần số lớn nhất $n_m$. Khi đó:',
                formula: '$$M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý quy ước (SGK trang 67)',
                    items: [
                      'Nếu nhóm chứa mốt là nhóm đầu tiên ($m = 1$) thì lấy $n_0 = 0$; nếu nhóm chứa mốt là nhóm cuối cùng ($m = k$) thì lấy $n_{k+1} = 0$.',
                      'Mốt của mẫu số liệu ghép nhóm đặc trưng cho giá trị xuất hiện nhiều nhất trong mẫu.'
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
    chapterId: 'g11-chuong-4',
    chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
    volume: 1,
    lessons: [
      {
        lessonId: 'g11-bai-10',
        lessonNumber: 10,
        title: 'Bài 10. Đường thẳng và mặt phẳng trong không gian',
        chapterId: 'g11-chuong-4',
        chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
        volume: 1,
        pageNumber: 70,
        keyConcepts: [
          'Các tính chất thừa nhận của hình học không gian và giao tuyến của hai mặt phẳng',
          'Ba cách xác định một mặt phẳng trong không gian',
          'Khái niệm hình chóp, đỉnh, mặt đáy, mặt bên, cạnh bên, thiết diện',
          'Khái niệm hình tứ diện, hai cạnh đối diện và tứ diện đều'
        ],
        examIds: ['g11_b10_d1', 'g11_b10_d2'],
        sections: [
          {
            heading: '1. Các tính chất thừa nhận và Cách xác định một mặt phẳng',
            summary: 'Các tiên đề nền tảng của hình học không gian, giao tuyến hai mặt phẳng và 3 cách xác định duy nhất một mặt phẳng.',
            boxes: [
              {
                title: 'Khung kiến thức: Các tính chất thừa nhận của hình học không gian (SGK trang 71–73)',
                kind: 'knowledge',
                content: 'Sáu tính chất cơ bản được thừa nhận trong hình học không gian:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.} \\\\ &\\bullet\\ \\text{Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng.} \\\\ &\\bullet\\ \\text{Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó } (d \\subset (P)). \\\\ &\\bullet\\ \\text{Tồn tại bốn điểm không cùng thuộc một mặt phẳng (không đồng phẳng).} \\\\ &\\bullet\\ \\text{Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng có một đường thẳng chung duy nhất đi qua điểm chung ấy (gọi là } \\textbf{giao tuyến}\\text{).} \\\\ &\\bullet\\ \\text{Trong mỗi mặt phẳng, các kết quả đã biết của hình học phẳng đều đúng.} \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Ba cách xác định một mặt phẳng (SGK trang 74)',
                kind: 'knowledge',
                content: 'Một mặt phẳng hoàn toàn được xác định khi biết:',
                formula: '$$\\begin{aligned} &1)\\ \\text{Nó đi qua ba điểm không thẳng hàng: kí hiệu } (ABC). \\\\ &2)\\ \\text{Nó đi qua một đường thẳng } d \\text{ và một điểm } A \\text{ không thuộc } d:\\text{ kí hiệu } (A, d). \\\\ &3)\\ \\text{Nó đi qua hai đường thẳng cắt nhau } a \\text{ và } b:\\text{ kí hiệu } (a, b). \\end{aligned}$$'
              }
            ]
          },
          {
            heading: '2. Hình chóp và Hình tứ diện',
            summary: 'Định nghĩa hình chóp đa giác, hình tứ diện và tứ diện đều.',
            boxes: [
              {
                title: 'Khung kiến thức: Hình chóp và Hình tứ diện (SGK trang 75–76)',
                kind: 'knowledge',
                content: 'Cho đa giác lồi $A_1 A_2 \\dots A_n$ nằm trong mặt phẳng $(\\alpha)$ và điểm $S \\notin (\\alpha)$. Nối $S$ với các đỉnh $A_1, A_2, \\dots, A_n$ ta được $n$ tam giác $SA_1A_2, SA_2A_3, \\dots, SA_nA_1$. Hình gồm đa giác $A_1 A_2 \\dots A_n$ và $n$ tam giác đó gọi là **hình chóp**, kí hiệu $S.A_1 A_2 \\dots A_n$.',
                formula: '$$\\text{Cho bốn điểm } A, B, C, D \\text{ không đồng phẳng. Hình gồm bốn tam giác } ABC, ACD, ABD, BCD \\text{ được gọi là } \\textbf{hình tứ diện } ABCD.$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý về hình tứ diện (SGK trang 76)',
                    items: [
                      'Hình tứ diện có $4$ đỉnh, $6$ cạnh và $4$ mặt là các tam giác. Hai cạnh không đi qua cùng một đỉnh gọi là **hai cạnh đối diện** (ví dụ $AB$ và $CD$; $AC$ và $BD$; $AD$ và $BC$).',
                      'Hình tứ diện có bốn mặt là các tam giác đều được gọi là **hình tứ diện đều**.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-11',
        lessonNumber: 11,
        title: 'Bài 11. Hai đường thẳng song song',
        chapterId: 'g11-chuong-4',
        chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
        volume: 1,
        pageNumber: 78,
        keyConcepts: [
          'Bốn vị trí tương đối của hai đường thẳng trong không gian: cắt nhau, song song, trùng nhau, chéo nhau',
          'Định nghĩa hai đường thẳng song song (cùng nằm trong một mặt phẳng và không có điểm chung)',
          'Định lí về giao tuyến của ba mặt phẳng đôi một cắt nhau',
          'Tính chất bắc cầu của hai đường thẳng song song trong không gian'
        ],
        examIds: ['g11_b11_d1', 'g11_b11_d2'],
        sections: [
          {
            heading: '1. Vị trí tương đối của hai đường thẳng trong không gian',
            summary: 'Phân loại hai đường thẳng đồng phẳng và không đồng phẳng (chéo nhau).',
            boxes: [
              {
                title: 'Khung kiến thức: Vị trí tương đối của hai đường thẳng (SGK trang 78–79)',
                kind: 'knowledge',
                content: 'Cho hai đường thẳng $a$ và $b$ trong không gian:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\textbf{Hai đường thẳng song song } (a \\parallel b):\\text{ cùng nằm trong một mặt phẳng và không có điểm chung.} \\\\ &\\bullet\\ \\textbf{Hai đường thẳng chéo nhau}:\\text{ không cùng nằm trong bất kì mặt phẳng nào (không đồng phẳng).} \\\\ &\\bullet\\ \\text{Nếu } a, b \\text{ cùng thuộc một mặt phẳng (đồng phẳng) thì } a, b \\text{ có thể: } \\textbf{cắt nhau},\\ \\textbf{song song} \\text{ hoặc } \\textbf{trùng nhau}. \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Chú ý xác định mặt phẳng từ hai đường thẳng song song (SGK trang 79)',
                    items: [
                      'Hai đường thẳng song song $a$ và $b$ xác định một mặt phẳng duy nhất, kí hiệu là $\\text{mp}(a, b)$ hay $(a, b)$.'
                    ]
                  }
                ]
              }
            ]
          },
          {
            heading: '2. Tính chất cơ bản về hai đường thẳng song song',
            summary: 'Các định lí về đường thẳng song song và giao tuyến của ba mặt phẳng.',
            boxes: [
              {
                title: 'Khung kiến thức: Các định lí về hai đường thẳng song song (SGK trang 80–82)',
                kind: 'knowledge',
                content: 'Ba định lí trọng tâm về quan hệ song song giữa các đường thẳng trong không gian:',
                formula: '$$\\begin{aligned} &\\mathbf{Định\\ lí\\ 1:}\\ \\text{Trong không gian, qua một điểm không nằm trên đường thẳng cho trước, có một và chỉ một đường thẳng song song với đường thẳng đã cho.} \\\\ &\\mathbf{Định\\ lí\\ 2\\ (Giao\\ tuyến\\ 3\\ mặt\\ phẳng):}\\ \\text{Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến ấy hoặc đồng quy hoặc đôi một song song.} \\\\ &\\mathbf{Hệ\\ quả:}\\ \\text{Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) cũng song song với hai đường thẳng đó hoặc trùng với một trong hai đường thẳng đó.} \\\\ &\\mathbf{Định\\ lí\\ 3\\ (Tính\\ bắc\\ cầu):}\\ \\text{Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau } (a \\parallel c,\\ b \\parallel c \\Rightarrow a \\parallel b). \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-12',
        lessonNumber: 12,
        title: 'Bài 12. Đường thẳng và mặt phẳng song song',
        chapterId: 'g11-chuong-4',
        chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
        volume: 1,
        pageNumber: 84,
        keyConcepts: [
          'Ba vị trí tương đối giữa đường thẳng $d$ và mặt phẳng $(\\alpha)$',
          'Định lí điều kiện để đường thẳng song song với mặt phẳng: $d \\not\\subset (\\alpha),\\ d \\parallel d\' \\subset (\\alpha) \\Rightarrow d \\parallel (\\alpha)$',
          'Định lí tính chất: $d \\parallel (\\alpha),\\ d \\subset (\\beta),\\ (\\alpha) \\cap (\\beta) = d\' \\Rightarrow d \\parallel d\'$',
          'Hệ quả hai mặt phẳng cắt nhau cùng song song với một đường thẳng thì giao tuyến của chúng song song với đường thẳng đó'
        ],
        examIds: ['g11_b12_d1', 'g11_b12_d2'],
        sections: [
          {
            heading: '1. Vị trí tương đối, Điều kiện và Tính chất của đường thẳng song song với mặt phẳng',
            summary: 'Định nghĩa, dấu hiệu chứng minh đường thẳng song song mặt phẳng và tính chất tìm giao tuyến.',
            boxes: [
              {
                title: 'Khung kiến thức: Vị trí tương đối của đường thẳng và mặt phẳng (SGK trang 84)',
                kind: 'knowledge',
                content: 'Cho đường thẳng $d$ và mặt phẳng $(\\alpha)$. Tùy theo số điểm chung của $d$ và $(\\alpha)$, ta có ba trường hợp:',
                formula: '$$\\begin{aligned} &1)\\ d \\text{ và } (\\alpha) \\text{ không có điểm chung } \\iff d \\text{ song song với } (\\alpha),\\text{ kí hiệu } d \\parallel (\\alpha). \\\\ &2)\\ d \\text{ và } (\\alpha) \\text{ có một điểm chung duy nhất } M \\iff d \\text{ cắt } (\\alpha) \\text{ tại } M,\\text{ kí hiệu } d \\cap (\\alpha) = \\{M\\}. \\\\ &3)\\ d \\text{ và } (\\alpha) \\text{ có từ hai điểm chung trở lên } \\iff d \\text{ nằm trong } (\\alpha),\\text{ kí hiệu } d \\subset (\\alpha). \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Điều kiện và Tính chất của đường thẳng song song mặt phẳng (SGK trang 85–86)',
                kind: 'knowledge',
                content: 'Các định lí nền tảng để chứng minh đường thẳng song song với mặt phẳng và xác định giao tuyến:',
                formula: '$$\\begin{aligned} &\\mathbf{Định\\ lí\\ 1\\ (Dấu\\ hiệu\\ nhận\\ biết):}\\ \\text{Nếu đường thẳng } d \\text{ không nằm trong mặt phẳng } (\\alpha) \\text{ và } d \\text{ song song với đường thẳng } d\' \\text{ nằm trong } (\\alpha) \\text{ thì } d \\text{ song song với } (\\alpha):\\quad \\begin{cases} d \\not\\subset (\\alpha) \\\\ d \\parallel d\' \\\\ d\' \\subset (\\alpha) \\end{cases} \\Longrightarrow d \\parallel (\\alpha). \\\\ &\\mathbf{Định\\ lí\\ 2\\ (Tính\\ chất):}\\ \\text{Cho đường thẳng } a \\text{ song song với mặt phẳng } (\\alpha).\\text{ Nếu mặt phẳng } (\\beta) \\text{ chứa } a \\text{ và cắt } (\\alpha) \\text{ theo giao tuyến } b \\text{ thì } b \\text{ song song với } a. \\\\ &\\mathbf{Hệ\\ quả:}\\ \\text{Nếu hai mặt phẳng phân biệt cùng song song với một đường thẳng thì giao tuyến của chúng (nếu có) cũng song song với đường thẳng đó.} \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-13',
        lessonNumber: 13,
        title: 'Bài 13. Hai mặt phẳng song song',
        chapterId: 'g11-chuong-4',
        chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
        volume: 1,
        pageNumber: 88,
        keyConcepts: [
          'Định nghĩa hai mặt phẳng song song $(\\alpha) \\parallel (\\beta) \\iff (\\alpha) \\cap (\\beta) = \\varnothing$',
          'Dấu hiệu nhận biết: mặt phẳng $(\\alpha)$ chứa hai đường thẳng cắt nhau $a, b$ cùng song song với $(\\beta)$ thì $(\\alpha) \\parallel (\\beta)$',
          'Tính chất giao tuyến với mặt phẳng thứ ba và Định lí Thalès trong không gian',
          'Định nghĩa và tính chất của hình lăng trụ, hình hộp'
        ],
        examIds: ['g11_b13_d1', 'g11_b13_d2'],
        sections: [
          {
            heading: '1. Hai mặt phẳng song song & Định lí Thalès trong không gian',
            summary: 'Định nghĩa, điều kiện để hai mặt phẳng song song và định lí Thalès trong không gian.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa và Điều kiện để hai mặt phẳng song song (SGK trang 88–89)',
                kind: 'knowledge',
                content: 'Hai mặt phẳng $(\\alpha)$ và $(\\beta)$ được gọi là **song song với nhau** nếu chúng không có điểm chung, kí hiệu $(\\alpha) \\parallel (\\beta)$.',
                formula: '$$\\mathbf{Định\\ lí\\ (Dấu\\ hiệu):}\\ \\text{Nếu mặt phẳng } (\\alpha) \\text{ chứa hai đường thẳng cắt nhau } a, b \\text{ và } a, b \\text{ cùng song song với mặt phẳng } (\\beta) \\text{ thì } (\\alpha) \\text{ song song với } (\\beta).$$'
              },
              {
                title: 'Khung kiến thức: Tính chất hai mặt phẳng song song và Định lí Thalès (SGK trang 90–91)',
                kind: 'knowledge',
                content: 'Các tính chất trọng tâm của hai mặt phẳng song song:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Qua một điểm nằm ngoài một mặt phẳng cho trước, có một và chỉ một mặt phẳng song song với mặt phẳng đã cho.} \\\\ &\\bullet\\ \\text{Cho hai mặt phẳng song song. Nếu một mặt phẳng cắt mặt phẳng này thì cũng cắt mặt phẳng kia và hai giao tuyến song song với nhau.} \\\\ &\\bullet\\ \\mathbf{Định\\ lí\\ Thalès:}\\ \\text{Ba mặt phẳng đôi một song song chắn trên hai cát tuyến phân biệt bất kì những đoạn thẳng tương ứng tỉ lệ.} \\end{aligned}$$'
              }
            ]
          },
          {
            heading: '2. Hình lăng trụ và Hình hộp',
            summary: 'Cấu tạo, tên gọi và tính chất các mặt bên, cạnh bên, mặt đáy của hình lăng trụ và hình hộp.',
            boxes: [
              {
                title: 'Khung kiến thức: Hình lăng trụ và Hình hộp (SGK trang 92–93)',
                kind: 'knowledge',
                content: 'Hình gồm hai đa giác $A_1 A_2 \\dots A_n$ và $A\'_1 A\'_2 \\dots A\'_n$ nằm trên hai mặt phẳng song song và các hình bình hành $A_1 A_2 A\'_2 A\'_1, \\dots, A_n A_1 A\'_1 A\'_n$ được gọi là **hình lăng trụ**, kí hiệu $A_1 A_2 \\dots A_n . A\'_1 A\'_2 \\dots A\'_n$.',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Trong hình lăng trụ: Các cạnh bên song song và bằng nhau; các mặt bên là các hình bình hành; hai mặt đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song.} \\\\ &\\bullet\\ \\textbf{Hình hộp} \\text{ là hình lăng trụ có đáy là hình bình hành (hình hộp có } 6 \\text{ mặt đều là hình bình hành và } 4 \\text{ đường chéo cắt nhau tại trung điểm của mỗi đường).} \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-14',
        lessonNumber: 14,
        title: 'Bài 14. Phép chiếu song song',
        chapterId: 'g11-chuong-4',
        chapterTitle: 'CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN',
        volume: 1,
        pageNumber: 95,
        keyConcepts: [
          'Định nghĩa phép chiếu song song lên mặt phẳng chiếu $(\\alpha)$ theo phương chiếu $l$',
          'Các tính chất bảo toàn của phép chiếu song song (thẳng hàng, thứ tự, song song, tỉ số độ dài)',
          'Hình biểu diễn của một hình không gian trên mặt phẳng',
          'Hình biểu diễn của tam giác, hình bình hành, hình chữ nhật, hình thoi, hình vuông, hình thang và hình tròn'
        ],
        examIds: ['g11_b14_d1', 'g11_b14_d2'],
        sections: [
          {
            heading: '1. Khái niệm, Tính chất của phép chiếu song song & Hình biểu diễn',
            summary: 'Định nghĩa phép chiếu song song, các bất biến hình học và quy tắc vẽ hình biểu diễn không gian.',
            boxes: [
              {
                title: 'Khung kiến thức: Định nghĩa phép chiếu song song (SGK trang 95–96)',
                kind: 'knowledge',
                content: 'Cho mặt phẳng $(\\alpha)$ và đường thẳng $l$ cắt $(\\alpha)$. Với mỗi điểm $M$ trong không gian, đường thẳng đi qua $M$ và song song hoặc trùng với $l$ cắt $(\\alpha)$ tại điểm $M\'$ xác định. Điểm $M\'$ gọi là **hình chiếu song song** của điểm $M$ trên mặt phẳng $(\\alpha)$ theo phương $l$. Phép đặt tương ứng mỗi điểm $M$ với hình chiếu $M\'$ gọi là **phép chiếu song song** lên $(\\alpha)$ theo phương $l$.',
                formula: '$$(\\alpha):\\text{ mặt phẳng chiếu}; \\qquad l:\\text{ phương chiếu}.$$'
              },
              {
                title: 'Khung kiến thức: Các tính chất của phép chiếu song song (SGK trang 97)',
                kind: 'knowledge',
                content: 'Bốn tính chất cơ bản của phép chiếu song song:',
                formula: '$$\\begin{aligned} &1)\\ \\text{Biến ba điểm thẳng hàng thành ba điểm thẳng hàng và không làm thay đổi thứ tự ba điểm đó.} \\\\ &2)\\ \\text{Biến đường thẳng thành đường thẳng, biến tia thành tia, biến đoạn thẳng thành đoạn thẳng.} \\\\ &3)\\ \\text{Biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.} \\\\ &4)\\ \\text{Giữ nguyên tỉ số độ dài của hai đoạn thẳng cùng nằm trên một đường thẳng hoặc nằm trên hai đường thẳng song song.} \\end{aligned}$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Hình biểu diễn của các hình phẳng thường gặp (SGK trang 98–99)',
                    items: [
                      'Một tam giác bất kì (đều, cân, vuông) bao giờ cũng có thể coi là hình biểu diễn của một tam giác có dạng tùy ý.',
                      'Một hình bình hành bất kì bao giờ cũng có thể coi là hình biểu diễn của một hình bình hành, hình chữ nhật, hình thoi hoặc hình vuông.',
                      'Một hình thang bất kì có thể coi là hình biểu diễn của một hình thang miễn là tỉ số độ dài hai đáy của hình biểu diễn phải bằng tỉ số độ dài hai đáy của hình thang ban đầu.',
                      'Người ta thường dùng hình elip để biểu diễn cho hình tròn.'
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
    chapterId: 'g11-chuong-5',
    chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
    volume: 1,
    lessons: [
      {
        lessonId: 'g11-bai-15',
        lessonNumber: 15,
        title: 'Bài 15. Giới hạn của dãy số',
        chapterId: 'g11-chuong-5',
        chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
        volume: 1,
        pageNumber: 104,
        keyConcepts: [
          'Định nghĩa giới hạn hữu hạn của dãy số ($\\lim_{n\\to+\\infty} u_n = 0$ và $\\lim_{n\\to+\\infty} u_n = a$)',
          'Các giới hạn cơ bản: $\\lim \\frac{1}{n^k} = 0$, $\\lim q^n = 0\\ (|q| < 1)$ và các quy tắc tính giới hạn hữu hạn',
          'Công thức tính tổng của cấp số nhân lùi vô hạn $S = \\frac{u_1}{1 - q}\\ (|q| < 1)$',
          'Giới hạn vô cực của dãy số ($\\lim u_n = +\\infty$, $\\lim u_n = -\\infty$)'
        ],
        examIds: ['g11_b15_d1', 'g11_b15_d2'],
        sections: [
          {
            heading: '1. Giới hạn hữu hạn của dãy số & Tổng cấp số nhân lùi vô hạn',
            summary: 'Định nghĩa giới hạn hữu hạn, các định lí phép toán và tổng cấp số nhân lùi vô hạn.',
            boxes: [
              {
                title: 'Khung kiến thức: Giới hạn hữu hạn của dãy số (SGK trang 105)',
                kind: 'knowledge',
                content: 'Ta nói dãy số $(u_n)$ có giới hạn là $0$ khi $n$ dần tới dương vô cực nếu $|u_n|$ có thể nhỏ hơn một số dương bé tùy ý, kể từ một số hạng nào đó trở đi, kí hiệu $\\lim_{n\\to+\\infty} u_n = 0$. Ta nói dãy số $(v_n)$ có giới hạn là số thực $a$ nếu $\\lim_{n\\to+\\infty}(v_n - a) = 0$.',
                formula: '$$\\lim_{n\\to+\\infty} \\frac{1}{n^k} = 0 \\ (k \\in \\mathbb{N}^*); \\qquad \\lim_{n\\to+\\infty} q^n = 0 \\ (|q| < 1); \\qquad \\lim_{n\\to+\\infty} c = c \\ (c \\text{ là hằng số}).$$'
              },
              {
                title: 'Khung kiến thức: Định lí về giới hạn hữu hạn của dãy số (SGK trang 106)',
                kind: 'formula',
                content: 'Nếu $\\lim_{n\\to+\\infty} u_n = a$ và $\\lim_{n\\to+\\infty} v_n = b$ thì:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\lim_{n\\to+\\infty}(u_n \\pm v_n) = a \\pm b; \\qquad \\lim_{n\\to+\\infty}(u_n \\cdot v_n) = a \\cdot b; \\qquad \\lim_{n\\to+\\infty} \\frac{u_n}{v_n} = \\frac{a}{b} \\ (\\text{nếu } b \\ne 0). \\\\ &\\bullet\\ \\text{Nếu } u_n \\ge 0,\\ \\forall n \\in \\mathbb{N}^* \\text{ thì } a \\ge 0 \\text{ và } \\lim_{n\\to+\\infty} \\sqrt{u_n} = \\sqrt{a}. \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Tổng của cấp số nhân lùi vô hạn (SGK trang 108)',
                kind: 'formula',
                content: 'Cấp số nhân vô hạn $(u_n)$ có công bội $q$ với $|q| < 1$ được gọi là **cấp số nhân lùi vô hạn**. Tổng của cấp số nhân lùi vô hạn này là:',
                formula: '$$S = u_1 + u_2 + \\dots + u_n + \\dots = \\frac{u_1}{1 - q} \\quad (|q| < 1)$$'
              }
            ]
          },
          {
            heading: '2. Giới hạn vô cực của dãy số',
            summary: 'Các giới hạn tiến ra dương vô cực, âm vô cực và quy tắc tính.',
            boxes: [
              {
                title: 'Khung kiến thức: Giới hạn vô cực của dãy số (SGK trang 109)',
                kind: 'formula',
                content: 'Các giới hạn vô cực cơ bản và quy tắc liên hệ giữa giới hạn hữu hạn và vô cực:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\lim_{n\\to+\\infty} n^k = +\\infty \\ (k \\in \\mathbb{N}^*); \\qquad \\lim_{n\\to+\\infty} q^n = +\\infty \\ (q > 1). \\\\ &\\bullet\\ \\text{Nếu } \\lim_{n\\to+\\infty} u_n = a \\text{ và } \\lim_{n\\to+\\infty} v_n = \\pm\\infty \\text{ thì } \\lim_{n\\to+\\infty} \\frac{u_n}{v_n} = 0. \\\\ &\\bullet\\ \\text{Nếu } \\lim_{n\\to+\\infty} u_n = a > 0,\\ \\lim_{n\\to+\\infty} v_n = 0 \\text{ và } v_n > 0,\\ \\forall n \\text{ thì } \\lim_{n\\to+\\infty} \\frac{u_n}{v_n} = +\\infty. \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-16',
        lessonNumber: 16,
        title: 'Bài 16. Giới hạn của hàm số',
        chapterId: 'g11-chuong-5',
        chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
        volume: 1,
        pageNumber: 111,
        keyConcepts: [
          'Giới hạn hữu hạn của hàm số tại một điểm $\\lim_{x\\to x_0} f(x) = L$ và các quy tắc tính',
          'Giới hạn một bên $\\lim_{x\\to x_0^+} f(x)$, $\\lim_{x\\to x_0^-} f(x)$ và điều kiện tồn tại giới hạn tại $x_0$',
          'Giới hạn hữu hạn của hàm số tại vô cực $\\lim_{x\\to\\pm\\infty} f(x) = L$',
          'Giới hạn vô cực của hàm số và các quy tắc tính giới hạn tích, thương'
        ],
        examIds: ['g11_b16_d1', 'g11_b16_d2'],
        sections: [
          {
            heading: '1. Giới hạn hữu hạn của hàm số tại một điểm và tại vô cực',
            summary: 'Định nghĩa giới hạn hàm số tại một điểm, giới hạn một bên và giới hạn tại vô cực.',
            boxes: [
              {
                title: 'Khung kiến thức: Giới hạn hữu hạn của hàm số tại một điểm & Giới hạn một bên (SGK trang 112–114)',
                kind: 'knowledge',
                content: 'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa điểm $x_0$ (có thể trừ điểm $x_0$). Ta nói hàm số $f(x)$ có giới hạn là số $L$ khi $x$ dần tới $x_0$ nếu với dãy số $(x_n)$ bất kì, $x_n \\in (a; b)\\setminus\\{x_0\\}$ và $x_n \\to x_0$, ta có $f(x_n) \\to L$, kí hiệu $\\lim_{x\\to x_0} f(x) = L$.',
                formula: '$$\\lim_{x\\to x_0} f(x) = L \\iff \\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = L$$',
                callouts: [
                  {
                    type: 'chu-y',
                    title: 'Phương pháp khử dạng vô định $\\frac{0}{0}$',
                    items: [
                      'Khi tính $\\lim_{x\\to x_0} \\frac{P(x)}{Q(x)}$ mà $P(x_0) = Q(x_0) = 0$, ta phân tích cả tử và mẫu thành nhân tử chứa $(x - x_0)$ (hoặc nhân lượng liên hợp nếu chứa căn thức) rồi rút gọn nhân tử $(x - x_0)$ trước khi thay $x = x_0$.'
                    ]
                  }
                ]
              },
              {
                title: 'Khung kiến thức: Giới hạn hữu hạn tại vô cực & Giới hạn vô cực (SGK trang 115–117)',
                kind: 'formula',
                content: 'Với mọi hằng số $c$ và số nguyên dương $k$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\lim_{x\\to+\\infty} \\frac{c}{x^k} = 0; \\qquad \\lim_{x\\to-\\infty} \\frac{c}{x^k} = 0. \\\\ &\\bullet\\ \\lim_{x\\to+\\infty} x^k = +\\infty; \\qquad \\lim_{x\\to-\\infty} x^k = \\begin{cases} +\\infty & \\text{nếu } k \\text{ chẵn} \\\\ -\\infty & \\text{nếu } k \\text{ lẻ} \\end{cases} \\end{aligned}$$'
              }
            ]
          }
        ]
      },
      {
        lessonId: 'g11-bai-17',
        lessonNumber: 17,
        title: 'Bài 17. Hàm số liên tục',
        chapterId: 'g11-chuong-5',
        chapterTitle: 'CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC',
        volume: 1,
        pageNumber: 119,
        keyConcepts: [
          'Định nghĩa hàm số liên tục tại một điểm $x_0$: $\\lim_{x\\to x_0} f(x) = f(x_0)$',
          'Hàm số liên tục trên một khoảng và liên tục trên một đoạn $[a; b]$',
          'Tính liên tục của các hàm sơ cấp cơ bản và tổng, hiệu, tích, thương của hai hàm liên tục',
          'Định lí giá trị trung gian: $f(x)$ liên tục trên $[a; b]$ và $f(a)\\cdot f(b) < 0 \\Rightarrow \\exists c \\in (a; b): f(c) = 0$'
        ],
        examIds: ['g11_b17_d1', 'g11_b17_d2'],
        sections: [
          {
            heading: '1. Hàm số liên tục tại một điểm, trên một khoảng và trên một đoạn',
            summary: 'Điều kiện để hàm số liên tục tại một điểm và trên một tập hợp.',
            boxes: [
              {
                title: 'Khung kiến thức: Hàm số liên tục tại một điểm và trên một đoạn (SGK trang 119–120)',
                kind: 'knowledge',
                content: 'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa điểm $x_0$:',
                formula: '$$\\begin{aligned} &\\bullet\\ \\text{Hàm số } f(x) \\text{ được gọi là } \\textbf{liên tục tại điểm } x_0 \\text{ nếu } \\lim_{x\\to x_0} f(x) = f(x_0) \\iff \\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = f(x_0). \\\\ &\\quad \\text{(Nếu không liên tục tại } x_0 \\text{ thì gọi là } \\textbf{gián đoạn} \\text{ tại } x_0\\text{).} \\\\ &\\bullet\\ \\text{Hàm số } f(x) \\text{ liên tục trên đoạn } [a; b] \\text{ nếu nó liên tục trên khoảng } (a; b) \\text{ và } \\lim_{x\\to a^+} f(x) = f(a),\\ \\lim_{x\\to b^-} f(x) = f(b). \\end{aligned}$$'
              },
              {
                title: 'Khung kiến thức: Tính chất cơ bản và Định lí nghiệm phương trình (SGK trang 121)',
                kind: 'knowledge',
                content: 'Các hàm đa thức, phân thức hữu tỉ, lượng giác, căn thức đều liên tục trên từng khoảng của tập xác định của chúng.',
                formula: '$$\\mathbf{Định\\ lí\\ (Sự\\ tồn\\ tại\\ nghiệm):}\\ \\text{Nếu hàm số } y = f(x) \\text{ liên tục trên đoạn } [a; b] \\text{ và } f(a) \\cdot f(b) < 0 \\text{ thì tồn tại ít nhất một điểm } c \\in (a; b) \\text{ sao cho } f(c) = 0.$$',
                callouts: [
                  {
                    type: 'y-nghia',
                    title: 'Ý nghĩa hình học (SGK trang 121)',
                    items: [
                      'Đồ thị của hàm số liên tục trên đoạn $[a; b]$ là một đường liền nét nối từ điểm $A(a; f(a))$ đến điểm $B(b; f(b))$. Nếu hai điểm $A, B$ nằm ở hai phía khác nhau của trục hoành $Ox$ ($f(a)\\cdot f(b) < 0$) thì đường liền nét đó phải cắt trục hoành $Ox$ tại ít nhất một điểm $c \\in (a; b)$.'
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
