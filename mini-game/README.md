# 一箭又一面 · 活跃中文H5验证工程
这不是重新写的一套原版源码。原版源码位于上一级 app/server/docs，当前H5直接加载 ../docs/cubit-core.js（原版 b237b64 的文件）。model.js 对接关卡生成、阻挡关系与连锁消除；view.js 显示立体箭头并处理旋转和点击；main.js 实现中文UI、进度、收藏入口及辅助功能。
## 试玩
用 Edge/Chrome 打开 index.html（无需Node构建步骤）。工具栏：点击移除可通行箭头；拖动旋转视角；提示、撤回、重开、视角复位；每四关开启一个收藏条目占位。无真实博物馆模型或小游戏平台接口，现阶段不可上架。
## 检验
在仓库根运行 node mini-game/tests/verify.cjs 及 node mini-game/tests/browser.cjs；与 node tools/webcore-test.mjs 联合使用。若浏览器脚本无图形输出，截图生成于 mini-game/home-390x844.png 和 mini-game/game-390x844.png。
## 阶段限制
当前H5的交互和美术低于A01基准，不作为终局验收。保留原版曲折、跨面箭头，必须重做可读性、投影、真实3D模型与受阻反馈，不能为了画面把玩法退化成独立九宫格方块。
