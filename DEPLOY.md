# 高校展示一键上线部署指南（Render / Railway 免费 HTTPS 链接）

本项目为 **零第三方依赖的 Node.js 单端口服务**（`node server.js`），已内置：
- 离线预生成讲解 SSE 流式回退（即使不填 `MM_KEY`，点击示例题也能完整展示 `AI宋浩` 与 `AI Kira` 两种讲法）；
- 压缩优化后的 320×320 高清双态卡通头像（总体积仅 ~600KB，手机与校园网秒开）；
- 通用公网域名兼容（[js/api.js](./js/api.js) 已支持 Render / Railway 直连，不再强制要求 `?sharecode=`）；
- 安全加固：默认关闭管理导入接口（`ENABLE_ADMIN=0`），静态资源严格白名单放行。

---

## 方式一：Render 一键免费部署（推荐，永久免费 HTTPS）

### 第 1 步：把 `D:\解题网页` 推送到 GitHub
在 `D:\解题网页` 打开终端执行（先在 GitHub 新建一个空白仓库，例如 `math-workbench`）：

```powershell
cd D:\解题网页
git add -A
git commit -m "feat: showcase-ready glassmorphism math workbench with dual AI teachers"
git branch -M main
git remote add origin https://github.com/<你的用户名>/math-workbench.git
git push -u origin main
```

### 第 2 步：在 Render 一键导入 Blueprint
1. 打开 [https://dashboard.render.com](https://dashboard.render.com) 并用 GitHub 登录；
2. 点击右上角 **New +** → 选择 **Blueprint**（或 **Web Service**）；
3. 选中刚刚推送的 `math-workbench` 仓库；
4. Render 会自动读取根目录的 `render.yaml`：
   - Runtime: `Node`
   - Build Command: `npm test`
   - Start Command: `node server.js`
   - Health Check: `/api/status`
5. 点击 **Apply / Deploy**，等待约 1 分钟即可获得永久公网 HTTPS 演示链接（形如 `https://math-workbench-demo.onrender.com`）！

> **展台演示小贴士（非常重要）**：Render 免费实例闲置 15 分钟后会休眠，首次唤醒需 20–30 秒。**上台演示前 2 分钟，先在浏览器打开一次链接把服务唤醒**，演示全程就会丝滑秒开！

---

## 方式二：Railway 快速部署（冷启动更快）

1. 打开 [https://railway.app](https://railway.app) 用 GitHub 登录；
2. 点击 **New Project** → **Deploy from GitHub repo** → 选择 `math-workbench`；
3. Railway 会自动识别 `railway.json` 与 `package.json` 并启动 `node server.js`；
4. 在服务面板点击 **Settings → Networking → Generate Domain**，即可立刻生成公网 HTTPS 域名。

---

## 可选：开启线上实时大模型讲解

- **不配 Key 也能完整演示**：11 条核心 SOP 均已内置 `AI宋浩` 与 `AI Kira` 的预生成讲解缓存，线上不填任何 Key 也能流式讲解。
- **若想现场输入任意新题实时生成**：在 Render / Railway 控制台的 **Environment Variables** 中添加 `MM_KEY=<你的 API Key>` 即可生效（切勿把 Key 写进代码仓库）。
