import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Fallback curated advice database for common teen sex-ed questions
const CURATED_ANSWERS: Record<string, string> = {
  "dậy thì": "Dậy thì là giai đoạn tự nhiên từ 10-15 tuổi khi cơ thể phát triển từ trẻ em thành người trưởng thành. Những thay đổi như tăng chiều cao, vỡ giọng ở nam, ngực phát triển ở nữ, xuất hiện mụn trứng cá hay lông mao đều là dấu hiệu bình thường của cơ thể khỏe mạnh!",
  "kinh nguyệt": "Kinh nguyệt là hiện tượng sinh lý tự nhiên khi lớp niêm mạc tử cung bong ra theo chu kỳ khoảng 28-35 ngày. Hãy luôn chuẩn bị băng vệ sinh trong cặp, thay sau mỗi 3-4 tiếng và rửa nhẹ nhàng bằng nước sạch từ trước ra sau nhé!",
  "mộng tinh": "Mộng tinh (xuất tinh trong giấc ngủ) là hiện tượng sinh lý bình thường ở nam giới dậy thì, thể hiện cơ quan sinh dục đang bắt đầu hoạt động. Không cần lo lắng hay cảm thấy tội lỗi, chỉ cần vệ sinh sạch sẽ vào buổi sáng!",
  "ranh giới": "Quy tắc 5 ngón tay giúp em nhớ: 1. Ôm hôn (Gia đình ruột thịt); 2. Nắm tay (Bạn bè thân); 3. Bắt tay (Người quen); 4. Vẫy tay (Người lạ); 5. Xua tay/Từ chối dứt khoát nếu ai đó chạm vào vùng đồ bơi hoặc làm em khó chịu!",
  "xâm hại": "Không ai có quyền chạm vào vùng riêng tư (vùng đồ bơi) hoặc yêu cầu em chụp/xem ảnh nhạy cảm. Nếu gặp tình huống bất an: HÉT TO, CHẠY THẬT NHANH ĐẾN NƠI ĐÔNG NGƯỜI, và KỂ NGAY cho cha mẹ, thầy cô hoặc gọi Tổng đài Quốc gia 111 (miễn phí)!",
  "đồng thuận": "Sự đồng thuận (Consent) là việc cả hai bên tự nguyện, thoải mái đồng ý mà không bị ép buộc hay đe dọa. 'Im lặng không có nghĩa là đồng ý', và bất kỳ ai cũng có quyền thay đổi ý định bất kỳ lúc nào!",
};

// API endpoint for Student confidential Q&A
app.post("/api/counselor", async (req, res) => {
  try {
    const { question, grade, gender } = req.body;

    if (!question || typeof question !== "string") {
      return res.status(400).json({ error: "Vui lòng nhập câu hỏi của em nhé!" });
    }

    const ai = getAIClient();

    if (ai) {
      const systemInstruction = `Bạn là Trợ lý Tâm lý - Bác sĩ học đường "GROW" thuộc hệ thống Giáo dục FPT Education. 
Nhiệm vụ của bạn là giải đáp các thắc mắc về giáo dục giới tính, sức khỏe sinh sản, tâm lý dậy thì, tình bạn, ranh giới cá nhân và an toàn mạng cho học sinh THCS (Lớp 6 đến Lớp 9 tại Việt Nam).

Quy tắc ứng xử quan trọng:
1. Ngôn ngữ: Tiếng Việt trong sáng, thân thiện, khoa học, khách quan, hoàn toàn KHÔNG phán xét, KHÔNG kỳ thị giới tính hay cơ thể.
2. Đối tượng: Học sinh lớp ${grade || "6-9"}, giới tính: ${gender || "học sinh"}. Giải thích dễ hiểu, trực quan, phù hợp tâm lý lứa tuổi dậy thì (11-15 tuổi).
3. Luôn nhấn mạnh sự tôn trọng cơ thể bản thân, ranh giới cá nhân, kỹ năng từ chối dứt khoát và kỹ năng tự bảo vệ.
4. Nếu học sinh gặp nguy cơ bị bạo lực, bắt nạt hoặc xâm hại: khuyên em giữ an toàn, báo ngay cho cha mẹ/thầy cô tin cậy và nhắc đến Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7).
5. Trả lời súc tích, ấm áp (dưới 180 từ), có chia ý rõ ràng và kèm 1 lời động viên tích cực.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: question,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Em hãy luôn nhớ rằng mỗi cơ thể đều phát triển theo nhịp điệu riêng và em hoàn toàn bình thường nhé!";
      return res.json({ reply, source: "ai" });
    }

    // Fallback if API key is not yet set
    const lower = question.toLowerCase();
    let bestMatch = "";
    for (const [key, value] of Object.entries(CURATED_ANSWERS)) {
      if (lower.includes(key)) {
        bestMatch = value;
        break;
      }
    }

    if (!bestMatch) {
      bestMatch =
        "Thầy/Cô chuyên gia tâm lý GROW luôn lắng nghe em! Những thắc mắc về cơ thể, cảm xúc tuổi dậy thì là hoàn toàn tự nhiên và đáng quý. Hãy giữ vệ sinh cá nhân mỗi ngày, luôn đặt ranh giới an toàn cho bản thân và đừng ngần ngại chia sẻ với thầy cô, cha mẹ hoặc gọi 111 khi cần trợ giúp nhé!";
    }

    return res.json({
      reply: bestMatch,
      source: "curated",
      note: "Phản hồi chuẩn khoa học từ Chuyên gia Tâm lý học đường GROW",
    });
  } catch (error) {
    console.error("Counselor API error:", error);
    return res.json({
      reply:
        "Cảm ơn câu hỏi của em! Mọi sự thay đổi ở tuổi dậy thì đều là bước đệm để em trưởng thành. Hãy luôn tôn trọng cơ thể mình và chia sẻ cùng người lớn tin cậy nhé!",
      source: "fallback",
    });
  }
});

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "GROW - Sex Education THCS", brand: "FPT Education" });
});

// Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GROW App Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
