# 一箭又一面 / 国宝立体解谜项目
## 仓库身份
本目录是从 https://github.com/taynotfound/cubit.git 克隆的上游 Cubit 1.10.4 源码，不是用演示代码替换的空工程。上游起点 b237b64，改造分支 feat/yijian-mini-game。原版 README.md、LICENSE 和 NOTICE.md 保持原样，Windows 本地开发说明见本文件。
## 活跃实现与开发资料
- **app/**：原版 Android/Kotlin 完整游戏逻辑、渲染、交互与音效；暂保留作为功能参考及安卓测试，不直接成为微信包。
- **server/**：原版 Go 排行榜、验证、社交、每日关卡等功能。正式对接前需要安全、隐私和业务审核。
- **docs/cubit-core.js**：原版跨平台 JavaScript 关卡生成器，mini-game/index.html 和 model.js 直接引用此文件；修改核心算法需保持与 Kotlin/Go 金指纹一致。
- **mini-game/**：新开发的中文 H5 可玩验证工程，不是微信/抖音已发布包。点击、旋转、提示、撤回、渐进关卡、每日挑战、展馆、存档基础链路可用。
- **docs/01_GDD.md 至 04_ARCHITECTURE.md**：游戏策划、美术与关卡设计基线。
- **art_reference/A01/A01.png**：用户选定的国风博物馆首页美术锚点；裁切参考不能直接替代独立模型或透明素材。
- **prototype/**：此前非上游试验性中文原型的历史备份，不作为后续正式源码入口。
## 本地测试
在项目根目录执行：
- node tools/webcore-test.mjs
- node mini-game/tests/verify.cjs
- node mini-game/tests/browser.cjs（需要本机安装 Chrome，390×844 回归测试）
- cd server; go test ./...
打开 mini-game/index.html 即可浏览器试玩。当前页面是 H5，不等于直接移植微信/抖音小游戏。正式包必须采用独立 Cocos Creator 3.8.8 TypeScript 项目，继续复用原版生成/求解逻辑并建立平台适配器。
## 质量门槛
1. 第一关先有趣，前30关逐步引入跨面、特殊箭头；所有关卡都由求解器验证。
2. 中国文物保留真实轮廓与来源标注，广告可选，不破坏纯解谜体验。
3. 美术必须采用独立背景、UI拆件、3D器物模型、特效资源；不得把整张概念图贴到Canvas冒充1:1还原。
4. 保留上游 MIT 声明及第三方音效、字体许可；博物馆图片和3D模型必须逐项核验授权。
## 现有测试结果
2026-12-13：原版 JS 金指纹测试通过；新增 192 关自动求解通过（12953箭头）；Chrome H5 390×844 首页/进关/提示/收藏验证通过；Go 原版单测通过。以上不是游戏体验、美术品质或双端真机测试。
