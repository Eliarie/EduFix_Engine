import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY;
const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

// 调用智谱 AI
async function callZhipuAI(messages, systemPrompt) {
  const allMessages = systemPrompt
    ? [{ role: 'system', content: systemPrompt }, ...messages]
    : messages;

  const response = await fetch(ZHIPU_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${ZHIPU_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'glm-4-flash',
      messages: allMessages,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`智谱 AI 请求失败: ${err}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// 健康检查
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', message: 'EduFix Engine API is running' });
});

// AI 对话接口
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const messages = [
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    const systemPrompt = `你是一个专业的教育咨询助手，专注于帮助家长和教师解决儿童教育问题。
你的任务是：
1. 倾听并理解家长/教师的困扰
2. 分析问题的根本原因
3. 提供具体、可操作的解决策略
4. 跟踪问题解决进展
5. 提供反思和总结

请用温暖、专业、有同理心的语气回应。`;

    const reply = await callZhipuAI(messages, systemPrompt);

    res.json({ success: true, response: reply });
  } catch (error) {
    console.error('Error calling AI:', error);
    res.status(500).json({ error: 'Failed to process request', message: error.message });
  }
});

// 分析教育问题接口
app.post('/api/analyze', async (req, res) => {
  try {
    const { concern, context = '' } = req.body;

    if (!concern) {
      return res.status(400).json({ error: 'Concern is required' });
    }

    const systemPrompt = `你是一个教育问题分析专家。请分析家长/教师提出的困扰，识别：
1. 问题的核心
2. 可能的根本原因
3. 相关的教育理论或研究
4. 建议的解决方向`;

    const messages = [{
      role: 'user',
      content: `困扰：${concern}\n\n背景信息：${context}\n\n请提供详细的分析。`
    }];

    const analysis = await callZhipuAI(messages, systemPrompt);

    res.json({ success: true, analysis });
  } catch (error) {
    console.error('Error analyzing concern:', error);
    res.status(500).json({ error: 'Failed to analyze concern', message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 EduFix Engine Server running on http://localhost:${PORT}`);
  console.log(`📚 API Endpoints:`);
  console.log(`   GET  /health - Health check`);
  console.log(`   POST /api/chat - Chat with AI`);
  console.log(`   POST /api/analyze - Analyze educational concerns`);
});
