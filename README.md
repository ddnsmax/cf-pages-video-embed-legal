# CF Video Sanitize (Pages-only, fixed)

- 纯前端（React + Vite + TypeScript + ffmpeg.wasm），本地处理用户自有视频（模糊/像素化），可选时间段。
- 适配 Cloudflare **Pages**（不含 Workers 字段）。
- 修复：添加 `@ffmpeg/ffmpeg` 类型声明，避免 `TS2305` 构建错误。

## Pages 构建设置
- 框架预设：无
- 构建命令：`npm run build`
- 构建输出目录：`dist`
