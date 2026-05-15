# 信息维生素 Cloudflare Pages + OpenAI API Demo

这是“信息维生素”的独立网页产品 Demo。

## 文件结构

- `index.html`：手机端首页
- `style.css`：界面样式
- `app.js`：前端交互
- `functions/api/chat.js`：Cloudflare Pages Function 后端接口

## 重要说明

这个版本不是跳转 GPT，而是在自己的网页里调用 `/api/chat`。
OpenAI API Key 必须放在 Cloudflare 环境变量里，不能写进前端代码。

## Cloudflare 部署建议

由于 Cloudflare Dashboard 的 Direct Upload 不支持 `/functions` 目录，建议用 GitHub 集成部署。

### 步骤

1. 新建 GitHub 仓库，例如 `information-vitamins-api`
2. 上传本项目所有文件
3. Cloudflare 控制台进入 Workers & Pages
4. 选择 Pages → Create project → Connect to Git
5. 选择该 GitHub 仓库
6. Framework preset 选择 None
7. Build command 留空
8. Build output directory 填 `/` 或留空
9. 部署

## 配置环境变量

进入 Cloudflare Pages 项目：

Settings → Environment variables

添加：

- `OPENAI_API_KEY`：你的 OpenAI API Key
- `OPENAI_MODEL`：可选，例如 `gpt-4.1-mini`

保存后重新部署一次。

## 本地测试

如果你会用命令行，可以安装 Wrangler 后测试：

```bash
npx wrangler pages dev .
```

## 注意

测试版没有用户登录、限流、计费保护。公开给很多人使用前，建议增加：

- 简单登录或邀请码
- 每 IP 限流
- 输入长度限制
- 日志与错误追踪
- 成本监控
