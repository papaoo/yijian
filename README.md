# yijian — 一箭又一面

> 原创国风博物馆主题 · 立体空间箭头解谜 · 国宝解封收藏。基于 [Cubit](https://github.com/taynotfound/cubit) MIT 开源游戏，保留其算法/安卓/服务端源码并在新项目中重新设计玩法节奏、视觉与平台支持。

## 工程路径
统一开发目录：`E:\git\yijian-dev`。本仓库采用原始可追溯源码分支为基线；`cubit-upstream` 远程对应原作者仓库。我们的产品地址为 https://github.com/papaoo/yijian 。

## 开发状态（2026-12-13）
- **可玩H5**：`mini-game/index.html`。本地服务：`node tools/local-preview-server.cjs` → http://127.0.0.1:5173/mini-game/ 。
- **正式Cocos P1**：`cocos-game/`（Creator 3.8.8 模板、主场景、中文组件、前4关Cubit真实fixture）。正在测试编辑器构建和真实3D手感，**尚不等于已完成大厂级美术或微信上架包**。
- **算法**：`docs/cubit-core.js` 与 `app/src/main/java/com/cubit/game/Puzzle.kt` 为原版核心；`server/` 为原版 Go 排行榜与校验。
- **自动测试**：`node tools/webcore-test.mjs`、`node mini-game/tests/verify.cjs`、`node mini-game/tests/browser.cjs`，以及 `(cd server && go test ./...)`。
- **设计依据**：`art_reference/A01/A01.png`（A01用户选定新中式展馆视觉稿）；`docs/01_GDD.md`、`docs/02_ART_BIBLE.md`、`docs/06_ART_ASSET_LIST.md`、`docs/07_ASSET_REUSE_RESEARCH.md`、`docs/08_P1_VERTICAL_SLICE.md`、`docs/09_AD_MONETIZATION.md`。
- **资源现状**：文物3D、成品国风按钮、光影VFX和平台SDK仍在制作/验证；A01裁切图只供参考，不能冒充可用独立素材。

## 开发原则
1. 玩法必须保留真正的跨面曲折箭头与阻挡关系，不做虚假的九宫格点消除。
2. 画面采用新中式展馆、青玉、瓷白、朱砂、描金和檀木；国宝尽量忠实馆藏形制，外层保护机关负责游戏化。
3. 资源来自原创制作与经单件授权审核的开放图库/纹理/音效；保留版权凭证。不冒充博物馆官方合作。
4. 免费通关与基础收藏完整；广告为可选激励，具体按微信/抖音平台适龄和审核规则实施。
5. 优先做高品质“玉鱼首关”垂直切片再批量制作内容，提交必须有可运行验证。

## 开源与许可
上游 Cubit 原始源码采用 MIT，参见 `LICENSE`、`NOTICE.md`，原版完整 README 已另存为 `docs/UPSTREAM_README.md`。第三方字体/音效和新引入素材各自遵守其实际许可证。新增资源文件与美术稿如未明确标识，不自动按 MIT 授权给其他使用者。依赖项目不隐含博物馆、平台方或作者对商业产品的背书。
