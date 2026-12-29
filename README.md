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

工作流只发布 `index.html`、`style.css`、`script.js`、`shenyang.webp`、`oldtown.webp`，不会发布此目录的其他文件。

## 内容维护

- 行程在 `index.html` 中修改。
- 大连四天、酒店与返程仍待补充。
- 清单勾选仅存在当前浏览器的 localStorage，不会在群友之间同步；浏览器禁止存储时，勾选仍可在当前页面使用。
- 所有价格、车次及预约要求均来自提供的计划，尚未向官方核验。
- 网页无访问控制，发布后任何获得链接的人都能查看。页面不包含联系人邮箱。

## 行李和地图

- 行李清单与预约清单独立保存在当前浏览器。修改物品时保留已使用的 data-pack 编号。
- 沈阳全图和老城局部图由 OpenFreeMap 的 OpenMapTiles 矢量数据绘制，© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。底图为本地 WebP，不依赖在线地图服务。
- 地点与行程关联见 script.js 中的 stops，地理位置用于行程概览。壹号公馆按津桥路小区位置标注，具体入口以入住信息为准，大连暂无标点。
- 每日地图连线顺序见 script.js 中的 dayRoutes；仅显示当前选中地点所属日期的路线，点击其他日期的地点即可切换。「＞＞＞」表示游览方向，仅示意行程顺序，不代表实际交通路线。1 月 22 日路线在老城放大图显示。
