# 用户自有素材『去水印/打码』站点（Cloudflare Pages / Workers）

> ⚠️ 重要：本项目仅面向**用户自有/拥有合法权利**的视频进行局部模糊、覆盖或裁切处理。不提供也不支持解析/下载第三方平台视频、移除平台防护水印等功能。

## 功能
- 浏览器端（ffmpeg.wasm）本地处理：无服务器上传，隐私友好。
- 框选矩形区域并在指定时间段内进行模糊（boxblur）。
- 也可选择**全程**应用模糊。
- 输出 MP4（H.264 + 原音频拷贝）。

## 通过 GitHub 部署
### 方式 A：Cloudflare Pages（推荐）
1. 将本仓库推送到 GitHub。
2. Cloudflare Dashboard → Pages → Connect to Git → 选择该仓库。
3. **框架预设：无**；**构建命令**：`npm run build`；**构建输出目录**：`dist`。
4. 保存部署即可。

### 方式 B：Cloudflare Workers（静态资源托管）
1. 执行 `npm i && npm run build` 生成 `dist/`。
2. 修改 `wrangler.toml` 中 `name`（可选）。
3. 本地预览：`npx wrangler dev`；上线：`npx wrangler deploy`。
4. 该 Worker 将把 `dist/` 作为静态资源目录直接服务。

## 本地开发
```bash
npm i
npm run dev
```

## 生产预览（重要）
```bash
npm run build && npm run preview
```

### 常见问题（Unexpected token 开头的语法错误）
- 若线上报 `SyntaxError: Unexpected token < (1:0)` 或类似错误，多为**直接引用了源码入口**导致浏览器把 HTML 当 JS 解析。
- **已修复**：`index.html` 入口指向 `/src/main.ts`（开发时由 Vite 处理；构建后自动替换为 `/assets/...js`）。
- **务必发布 `dist/`**：请确保 Pages/Workers 实际托管的是 `dist/` 构建物而不是源码根目录。

## 运行测试
```bash
npm run test
```

## 许可证
MIT，仅供合法合规用途。
