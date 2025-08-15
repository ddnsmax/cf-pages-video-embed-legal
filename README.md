# CF Video Sanitize (Cloudflare Pages / Workers)

> 本工具仅用于处理**用户自有/有权处理**的视频文件，对指定区域进行模糊/像素化，支持可选时间段。纯前端（ffmpeg.wasm）本地处理，不上传到服务器。

## 功能
- 上传本地视频（仅在浏览器内处理）；
- 画框选择区域（可拖拽）；
- 模糊（boxblur）或像素化（scale+pixelate）两种方式；
- 可选开始/结束时间，或全程应用；
- 导出 MP4（H.264 视频 + 原音频）。

## 本地运行
```bash
npm i
npm run dev
# 生产预览
npm run build && npm run preview
```

## 部署到 Cloudflare Pages（推荐）
- 框架预设：**无**
- 构建命令：`npm run build`
- 构建输出目录：`dist`

## 部署到 Cloudflare Workers（可选静态托管）
```bash
npm i && npm run build
npx wrangler dev
npx wrangler deploy
```

## 许可与合规
严禁用于移除法律或合同保护的水印、版权标识，或绕过任何技术保护措施。仅限处理您有权处理的素材。作者不对违法用途负责。
