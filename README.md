# EduFix Engine - 教育问题解决引擎

一个基于 AI 的教育咨询平台，帮助家长和教师解决儿童教育问题。

## 🌟 功能特点

- 💬 **智能对话**: 使用 Claude AI 提供专业的教育咨询
- 📊 **问题追踪**: 记录和追踪教育问题的解决进展
- 📈 **数据分析**: 可视化展示问题解决统计
- 🎯 **分类管理**: 按类别组织不同的教育问题
- 📝 **会话历史**: 保存和回顾历史讨论

## 🏗️ 技术栈

### 前端
- React 18 + TypeScript
- Vite
- TailwindCSS
- Radix UI
- React Router

### 后端
- Node.js + Express
- 智谱 AI GLM-4 API（国内服务，无需翻墙）
- CORS

## 📦 项目结构

```
EduFix_Engine/
├── Demo/                 # 前端应用
│   ├── src/
│   │   ├── components/  # UI 组件
│   │   ├── pages/       # 页面
│   │   ├── services/    # API 服务
│   │   └── ...
│   └── package.json
├── server/              # 后端 API
│   ├── server.js       # Express 服务器
│   ├── package.json
│   └── .env.example
└── 部署指南.md          # 详细部署文档
```

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd EduFix_Engine
```

### 2. 配置后端

```bash
cd server
npm install
cp .env.example .env
# 编辑 .env 文件，填入你的 ZHIPU_API_KEY
npm run dev
```

### 3. 配置前端

```bash
cd Demo
npm install
cp .env.example .env
npm run dev
```

### 4. 访问应用

打开浏览器访问 http://localhost:5173

## 🔑 获取 API Key

1. 访问 [智谱 AI 开放平台](https://open.bigmodel.cn/)
2. 注册/登录账号（支持手机号，国内直接访问）
3. 进入控制台 → API Keys → 创建新的 API Key
4. 将 API Key 填入 `server/.env` 文件
5. 新用户赠送 ¥18 免费额度

## 📖 API 文档

### POST /api/chat
对话接口

**请求体**:
```json
{
  "message": "我的孩子不爱分享玩具",
  "conversationHistory": []
}
```

**响应**:
```json
{
  "success": true,
  "response": "AI 的回复内容...",
  "usage": {
    "input_tokens": 100,
    "output_tokens": 500
  }
}
```

### POST /api/analyze
问题分析接口

**请求体**:
```json
{
  "concern": "孩子不爱分享",
  "context": "3岁男孩"
}
```

### GET /health
健康检查

## 🌐 部署

详细部署指南请查看 [部署指南.md](./部署指南.md)

### 快速部署选项

1. **Vercel + Railway** (推荐，免费)
2. **阿里云/腾讯云** (稳定，需备案)
3. **Docker** (灵活)

## 💰 成本

- **免费方案**: Vercel + Railway + Namecheap 域名 ≈ $9/年
- **推荐方案**: 阿里云服务器 + 域名 ≈ ¥355/年

## 🛠️ 开发

### 后端开发

```bash
cd server
npm run dev  # 使用 --watch 模式
```

### 前端开发

```bash
cd Demo
npm run dev  # 热重载
```

### 构建生产版本

```bash
# 前端
cd Demo
npm run build

# 后端
cd server
npm start
```

## 📝 环境变量

### 后端 (.env)
```env
ZHIPU_API_KEY=your_api_key_here
PORT=3001
```

### 前端 (.env)
```env
VITE_API_URL=http://localhost:3001
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📞 联系方式

如有问题，请提交 Issue 或联系开发团队。

---

Made with ❤️ for better education
