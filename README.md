# 北行手记 · 沈阳 × 大连 2027

2027 年 1 月 20—27 日旅行手账。纯静态网页，无构建步骤，无外部字体、脚本或图片请求。

## 本地查看

直接用浏览器打开 `index.html`，或在当前目录运行 `python -m http.server 8000` 后打开 `http://localhost:8000`。

## GitHub Pages 发布

1. 在 GitHub 账号 `Lyrah12` 下创建仓库 `winter-trip-2027`。使用免费 GitHub Pages 时，将仓库设为公开。
2. 将本目录网页文件和 `.github/workflows/pages.yml` 推送到 `main` 分支。无需上传原始 PDF。
3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 在 Actions 中确认部署成功；如首次运行失败，设置 Pages 后手动重跑工作流。
5. 预期地址为 `https://lyrah12.github.io/winter-trip-2027/`，实际以部署输出为准。

工作流只发布 `index.html`、`style.css`、`script.js`，不会发布此目录的其他文件。

## 内容维护

- 行程在 `index.html` 中修改；群分享摘要在 `script.js` 的 `summary` 中同步修改。
- 大连四天、酒店与返程仍待补充。
- 清单勾选仅存在当前浏览器的 localStorage，不会在群友之间同步；浏览器禁止存储时，勾选仍可在当前页面使用。
- “打印 / 保存 PDF”使用浏览器打印功能；手机浏览器是否支持取决于系统，建议桌面浏览器导出。
- 所有价格、车次及预约要求均来自提供的计划，尚未向官方核验。
- 网页无访问控制，发布后任何获得链接的人都能查看。页面不包含联系人邮箱。
