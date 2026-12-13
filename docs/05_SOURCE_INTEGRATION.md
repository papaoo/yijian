# 原版源码接管与小游戏改造证据
更新时间：2026-12-13。原版仓库：taynotfound/cubit，分支基点 b237b64（1.10.4），本地 feat/yijian-mini-game。
## 原版工程真实模块
| 子系统 | 源路径 | 处理 |
|---|---|---|
| 关卡生成、几何、阻挡依赖 | app/src/main/java/com/cubit/game/Puzzle.kt | 保留，作为规则真值 |
| 透视渲染、手势、命中检测 | app/src/main/java/com/cubit/game/GameView.kt | 保留，参考迁移至Cocos |
| 游戏状态、玩法模式、页面 | app/src/main/java/com/cubit/game/MainActivity.kt | 逐模式拆分移植 |
| 难度、精选40关、成就 | app/src/main/java/com/cubit/game/Prefs.kt | 重新编排中文新手期 |
| 音效与触觉反馈 | app/src/main/java/com/cubit/game/Sfx.kt + Ui.kt | 参考音色及反馈事件 |
| 服务端规则验证 | server/puzzle.go、verify.go | 保留，避免客户端伪造成绩 |
| Web关卡算法 | docs/cubit-core.js | **直接被新小游戏使用** |
| 原版网页界面 | docs/play.html | 可用于交互原理对照 |
| JS/Kotlin/Go一致性 | tools/webcore-test.mjs | 黄金指纹，不允许回归 |
## 迁移原则
不能把 Android Kotlin 原生应用原封不动复制成微信小游戏。新玩法共享可测试的TypeScript/JS核心，场景/3D显示通过Cocos适配层，登录/分享/视频激励通过wx与tt隔离。对照原版功能逐项回归，非必要不重写可靠规则。
## 本轮实际产物
mini-game 由已有中文可玩原型整理成活跃目录，index.html 与 model.js 直接使用原版 docs/cubit-core.js；分层保存供将来迁移。已检查关卡生成、求解、点击、提示、撤销、中文UI和390×844适配。此阶段仅为H5工程，真实3D资源以及小游戏打包未完成。
## 疑难与保存
此前本地不完整git克隆已重新执行有效浅克隆、稀疏检出并迁入 E:\git\yijian-dev；原型残留已分别保留在 E:\git\_yijian_dev_prototype_backup_20261213_152830 与 E:\git\_yijian_dev_remainder_backup_20261213_152933，没有覆盖。稀疏检出主要用于规避较大演示视频下载；原版所有提交路径仍可由Git索引追踪。需要完整原版媒体时使用 git sparse-checkout disable（可能下载十几MB）。
