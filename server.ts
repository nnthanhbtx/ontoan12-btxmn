import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SUBMISSIONS_FILE = path.join(__dirname, 'submissions-store.json');

interface StoredSubmission {
  id: string;
  studentName: string;
  className: string;
  examId: string;
  examTitle: string;
  totalScore: number;
  part1Score: number;
  part2Score: number;
  part3Score: number;
  part4Score: number;
  durationSeconds: number;
  rank: 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Trung bình' | 'Cần cố gắng';
  submittedAt: string;
  violationCount?: number;
  violationLogs?: {
    id: string;
    timestamp: string;
    type: 'tab_switch' | 'ai_screen_capture' | 'window_blur' | 'screen_partial_cover';
    message: string;
  }[];
  sourceOrigin?: string;
}

function loadSubmissions(): StoredSubmission[] {
  try {
    if (fs.existsSync(SUBMISSIONS_FILE)) {
      const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error('Error loading submissions-store.json:', err);
  }
  return [];
}

function saveSubmissions(items: StoredSubmission[]): void {
  try {
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(items, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving submissions-store.json:', err);
  }
}

let submissionsStore: StoredSubmission[] = loadSubmissions();
const sseClients = new Set<express.Response>();

function broadcastSubmissionsUpdate(type: string, payload: unknown) {
  const data = `data: ${JSON.stringify({ type, payload, timestamp: Date.now() })}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(data);
    } catch {
      sseClients.delete(client);
    }
  }
}

const PDF_SYSTEM_INSTRUCTION = `Bạn là chuyên gia số hóa đề thi Toán THPT Việt Nam.
Nhiệm vụ của bạn là đọc toàn bộ nội dung file PDF đề thi Toán được cung cấp và chuyển đổi chính xác 100% sang định dạng văn bản chuẩn dưới đây để hệ thống tạo đề tương tác:

QUY TẮC ĐỊNH DẠNG BẮT BUỘC:
1. Tất cả công thức Toán học, ký hiệu toán học, biến số, phương trình, tập hợp, vectơ phải được viết dưới dạng mã LaTeX chuẩn và kẹp giữa cặp dấu $...$ (ví dụ: $\\forall x \\in \\mathbb{R}$, $y = x^3 - 3x + 2$, $\\overrightarrow{AB} = (1; -2; 3)$).
2. Nếu câu hỏi có Bảng số liệu thống kê / Bảng tần số ghép nhóm, hãy xuất bảng đó ngay dưới đề bài theo cấu trúc:
[BẢNG_TOÁN]
Nhóm | $[0; 10)$ | $[10; 20)$ | $[20; 30)$
Tần số | $5$ | $12$ | $8$
[/BẢNG_TOÁN]
3. Nếu câu hỏi có Bảng biến thiên, Bảng xét dấu hoặc Đồ thị hàm số / Hình vẽ mà chưa có ảnh chụp, hãy dựng lại chính xác bằng khối mã \\begin{tikzpicture} ... \\end{tikzpicture} ngay dưới dòng đề bài của câu đó.
4. Chia đề thi thành các phần theo đúng cấu trúc:
   - Phần I. ( gạch chân đáp án đúng )
     Dành cho câu hỏi trắc nghiệm 4 lựa chọn A, B, C, D.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Các phương án bắt đầu bằng "A.", "B.", "C.", "D." (mỗi phương án 1 dòng).
     Phương án ĐÚNG phải được bọc trong thẻ <u>...</u> (ví dụ: <u>A. $x = 1$</u>). Kiểm tra kỹ logic toán học (hoặc đối chiếu bảng đáp án/gạch chân/tô màu trong PDF) để đảm bảo phương án bọc <u>...</u> là ĐÚNG 100% về mặt toán học!
   - Phần II. ( gạch chân đáp án đúng )
     Dành cho câu hỏi trắc nghiệm Đúng / Sai gồm 4 mệnh đề a), b), c), d).
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     4 mệnh đề viết trên 4 dòng bắt đầu bằng "a)", "b)", "c)", "d)".
     Mệnh đề nào ĐÚNG về mặt toán học thì bọc toàn bộ dòng mệnh đề đó trong thẻ <u>...</u> (ví dụ: <u>a) Hàm số đồng biến trên khoảng $(0; 2)$.</u>). Mệnh đề SAI thì giữ nguyên không bọc thẻ <u>.
   - Phần III.
     Dành cho câu hỏi Trả lời ngắn.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Ngay dòng dưới đề bài ghi "Đáp số: [giá trị số chính xác]" (kiểm tra kỹ tính toán để đáp số đúng chuẩn logic toán).
   - Phần IV.
     Dành cho câu hỏi Tự luận.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Dòng đầu là đề bài, các dòng tiếp theo là từng bước lời giải ngắn gọn, rõ ràng theo đúng thứ tự suy luận toán học.
5. Nếu câu hỏi có phần "Lời giải:" hoặc "Hướng dẫn giải:" trong PDF, hãy giữ lại ở dòng cuối của câu đó dưới dạng "Lời giải: ...".
6. Chỉ xuất ra nội dung đề thi theo đúng định dạng trên, KHÔNG thêm lời bình luận hay markdown code fence (\`\`\`).`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enable CORS so student links on *.vercel.app or any external domain can send submissions back to this app
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use(express.json({ limit: '35mb' }));

  // Real-time Server-Sent Events stream for instant teacher statistics updates
  app.get('/api/submissions/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    res.write(`data: ${JSON.stringify({ type: 'connected', count: submissionsStore.length })}\n\n`);
    sseClients.add(res);

    req.on('close', () => {
      sseClients.delete(res);
    });
  });

  // Get all student submissions
  app.get('/api/submissions', (_req, res) => {
    res.json({ submissions: submissionsStore });
  });

  // Receive a student submission (from current app or external vercel.app link)
  app.post('/api/submissions', (req, res) => {
    try {
      const body = req.body;
      const incomingList: any[] = Array.isArray(body?.submissions)
        ? body.submissions
        : body && typeof body === 'object'
        ? [body]
        : [];

      if (incomingList.length === 0) {
        res.status(400).json({ error: 'Dữ liệu bài nộp không hợp lệ.' });
        return;
      }

      const existingIds = new Set(submissionsStore.map((s) => s.id));
      const added: StoredSubmission[] = [];

      for (const raw of incomingList) {
        if (!raw || typeof raw !== 'object') continue;
        const id = String(raw.id || `sub-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`).slice(0, 120);
        if (existingIds.has(id)) continue;

        const studentName = String(raw.studentName || 'Học sinh').trim().slice(0, 120) || 'Học sinh';
        const className = String(raw.className || '12A1').trim().slice(0, 40) || '12A1';
        const examId = String(raw.examId || 'de-so-01').trim().slice(0, 120);
        const examTitle = String(raw.examTitle || 'Đề ôn tập').trim().slice(0, 240);
        const totalScore = Math.max(0, Math.min(10, Number(raw.totalScore) || 0));
        const part1Score = Math.max(0, Math.min(10, Number(raw.part1Score) || 0));
        const part2Score = Math.max(0, Math.min(10, Number(raw.part2Score) || 0));
        const part3Score = Math.max(0, Math.min(10, Number(raw.part3Score) || 0));
        const part4Score = Math.max(0, Math.min(10, Number(raw.part4Score) || 0));
        const durationSeconds = Math.max(1, Math.min(86400, Math.round(Number(raw.durationSeconds) || 60)));
        const validRanks = ['Xuất sắc', 'Giỏi', 'Khá', 'Trung bình', 'Cần cố gắng'] as const;
        const rank = validRanks.includes(raw.rank) ? raw.rank : totalScore >= 9 ? 'Xuất sắc' : totalScore >= 8 ? 'Giỏi' : totalScore >= 6.5 ? 'Khá' : totalScore >= 5 ? 'Trung bình' : 'Cần cố gắng';
        const submittedAt = raw.submittedAt && !isNaN(Date.parse(raw.submittedAt))
          ? new Date(raw.submittedAt).toISOString()
          : new Date().toISOString();

        const record: StoredSubmission = {
          id,
          studentName,
          className,
          examId,
          examTitle,
          totalScore,
          part1Score,
          part2Score,
          part3Score,
          part4Score,
          durationSeconds,
          rank,
          submittedAt,
          violationCount: Math.max(0, Number(raw.violationCount) || 0),
          violationLogs: Array.isArray(raw.violationLogs) ? raw.violationLogs.slice(0, 50) : [],
          sourceOrigin: String(raw.sourceOrigin || req.headers.origin || '').slice(0, 200),
        };

        submissionsStore.unshift(record);
        existingIds.add(id);
        added.push(record);
      }

      if (added.length > 0) {
        if (submissionsStore.length > 5000) {
          submissionsStore = submissionsStore.slice(0, 5000);
        }
        saveSubmissions(submissionsStore);
        broadcastSubmissionsUpdate('new_submissions', added);
      }

      res.json({ ok: true, addedCount: added.length, totalCount: submissionsStore.length, submissions: submissionsStore });
    } catch (err: any) {
      console.error('Error in POST /api/submissions:', err);
      res.status(500).json({ error: 'Không thể lưu kết quả bài làm.' });
    }
  });

  // Delete a single submission
  app.delete('/api/submissions/:id', (req, res) => {
    const targetId = req.params.id;
    const before = submissionsStore.length;
    submissionsStore = submissionsStore.filter((s) => s.id !== targetId);
    if (submissionsStore.length !== before) {
      saveSubmissions(submissionsStore);
      broadcastSubmissionsUpdate('deleted_submission', { id: targetId });
    }
    res.json({ ok: true, totalCount: submissionsStore.length });
  });

  // Clear all submissions
  app.delete('/api/submissions', (_req, res) => {
    submissionsStore = [];
    saveSubmissions(submissionsStore);
    broadcastSubmissionsUpdate('cleared_submissions', {});
    res.json({ ok: true, totalCount: 0 });
  });

  app.post('/api/parse-pdf', async (req, res) => {
    try {
      const { base64Pdf } = req.body;
      if (!base64Pdf || typeof base64Pdf !== 'string') {
        res.status(400).json({ error: 'Thiếu dữ liệu file PDF.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: 'GEMINI_API_KEY_MISSING' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'application/pdf',
                data: base64Pdf,
              },
            },
            {
              text: 'Hãy đọc toàn bộ đề thi Toán trong file PDF này và chuyển sang đúng định dạng văn bản chuẩn (Phần I, Phần II, Phần III, Phần IV, công thức LaTeX $...$, bảng [BẢNG_TOÁN], hình vẽ TikZ nếu có, và bọc <u>...</u> cho đúng đáp án chuẩn logic toán học).',
            },
          ],
        },
        config: {
          systemInstruction: PDF_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const extractedText = (response.text ?? '')
        .replace(/^```[a-zA-Z]*\n?/gm, '')
        .replace(/```$/gm, '')
        .trim();

      if (!extractedText) {
        res.status(500).json({ error: 'Không trích xuất được nội dung từ PDF.' });
        return;
      }

      res.json({ text: extractedText });
    } catch (error: any) {
      console.error('Error in /api/parse-pdf:', error);
      res.status(500).json({
        error: error?.message || 'Lỗi khi phân tích file PDF.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

