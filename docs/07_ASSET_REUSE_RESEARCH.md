# 《一箭又一面》可复用美术资产检索与授权台账 V1.0
资料核查日期：2026-12-13。**候选资源不等于已经下载/导入。** 每件资产需要最终来源文件和单项许可证，不能把免费预览图等同于商用授权。导入项目时在 art-source/licenses/ 保存作者/许可证/下载日期/原始URL，来源失效仍可追溯。
## 结论
**混合生产**为最优：环境PBR纹理/HDRI与通用音效来自可商用开放库，国宝主体形态、展台、中文UI、跨面箭头/互动机关和核心特效优先原创。现成低多边形国风资源的造型不一致，不适合作为最终国宝主角；博物馆高清图片用于科学考证和3D重建，不冒充实测扫描。避免把多家素材直接拼成审美不统一的游戏。
## P1 可立即采用或评估的素材源
| 类别 | 资源与网址 | 官方许可/限制（核查结果） | 如何复用 | 状态与动作 |
|---|---|---|---|---|
| 大理石展厅地面 | Poly Haven Marble 01: https://polyhaven.com/a/marble_01 | CC0；有1K/2K PBR可下载 | 低对比的展台地砖或博物馆地板，降采样/烘焙 | 许可证已核；待下载导入 |
| 深色檀木近似贴图 | Poly Haven Fine Grained Wood: https://polyhaven.com/a/fine_grained_wood | CC0；1K/2K可下载 | 与原创展台配合，色相调为暖深棕，切忌把文物本体也做成木头 | 许可证已核；待下载 |
| 产品展示照明 | Poly Haven PAV Studio 03: https://polyhaven.com/a/pav_studio_03 | CC0；可下载HDR，原尺寸很大 | 离线做IBL/反射，最终烘焙1K cubemap/环境，不将大HDR放首包 | 许可证已核；待下载/烘焙 |
| 备选灯光 | Poly Haven Studio Small 03: https://polyhaven.com/a/studio_small_03 | CC0；更硬的棚灯 | 高光校准/展品单张渲染，不作为全部场景光 | 许可证已核；备选 |
| 材质库 | ambientCG: https://ambientcg.com/ ; https://docs.ambientcg.com/license/ | 全站CC0；官方允许商用、修改、在游戏内捆绑 | 玉石底座/石灰质壁面/木漆、法线和粗糙度，不直接拿“玉材质”错用 | 已核许可；需逐素材挑选 |
| UI点击和反馈 | Kenney Interface Sounds: https://kenney.nl/assets/interface-sounds | 100种音效、CC0 | 优先选8–12个基础短音，自行EQ、音量统一，再做国风钟磬声音层 | 已核许可；原版 Cubit 已含Kenney CC0样本 |
| 3D通用道具 | Quaternius: https://quaternius.com/license | 各包可能CC0或QAL；QAL可用于商业游戏、禁止把资产本身重新销售成素材 | 暂只考虑展台/普通远景，**不作为真实国宝**；应逐包核查许可证 | 有条件备选，未导入 |
| 清代玉鱼真实参考 | 台北故宫藏品: https://digitalarchive.npm.gov.tw/Collection/Detail/57501?dep=U | 100万像素CC0，600万像素CC BY 4.0需署名；下载网页显示验证码 | 第一件文物外形/翼形腹鳍/背鳍轮廓参考，原创建模 | 可作为参考，照片下载流程须正常进行，不绕过验证码 |
| 清代玉鳜鱼真实参考 | 台北故宫藏品: https://digitalarchive.npm.gov.tw/Collection/Detail/49677?dep=U | 同上，100万像素CC0、600万像素CC BY 4.0 | 鱼体雕刻和浪纹视觉参考，不替代模型 | 资料与许可已核，待正常下载 |
| 可用中国文物图像目录 | Cleveland Museum of Art Open Access: https://www.clevelandart.org/open-access | 馆方对标为CC0的图像和数据开放商用；不代表全部馆藏无其他权利 | 器型/纹样/资料扩充，推荐做图鉴来源，单件核验 | 备选资料库 |
| 世界博物馆公开扫描 | Smithsonian 3D: https://3d.si.edu/ | 逐件核查下载格式与许可；不能默认全馆所有文件一样授权 | 适合精确器型研究和优化已有合法网格 | 候选，单件许可待查 |
| 不选：Vaulted White Marble | https://polyhaven.com/a/white_marble | 即使写CC0，下载仍在付费Vault，不是免费直接取得 | 用 Marble 01 替代 | 排除免费方案 |
## 精致国宝采用的制作方式
- **文物主体**：优先博物馆多视角公开资料 + Blender/Tripo概念辅助 + 手工比例矫正 + UV/纹饰重建 + PBR贴图 + 法线烘焙；最终原创数字模型独立拥有版权记录。
- **外壳机关**：程序化模型和自有材质。特别要保留跨面折线，并与彩绘器物形成对比，不要用廉价魔方贴图取代。
- **2D/UI**：A01仅用于样式，正式图标/牌匾/丝带/按钮由设计师或程序矢量设计成独立源文件；文字、数字、进度可实时变更。可复用的不是所谓“古风包”，而是开源字形（核查许可）、纹理和通用组件架构。
- **光影**：物体自带微观高光，环境大面积柔和软光，主要阴影烘焙；移动端用少量动态光和轻粒子。
- **声音**：Kenney CC0可用于通用交互，国宝解封专属声音原创录制/合成。原版 Cubit 声效遵守其 LICENSE/NOTICE 与音源许可。
## P1素材使用与版权闸口
1. 只能将已核可下载的文件放入 art-source/external；从网站用API取到的下载地址需保存页面和许可快照。
2. 标注“仅参考图片”和“游戏可复用模型”是两回事。图鉴若用CC BY高分辨率图必须显示正确署名；如果使用CC0低分辨率也建议注明馆藏来源，但不能表示合作/背书。
3. 复用通用道具和环境纹理仍须统一配色、材质范围、画面构图；未统一风格不得合入最终场景。
4. 资源授权、作者、下载日期、是否需要署名、SHA256作为清单必填字段；未验证不得被CI打包到商用构建。
## 已核查官方许可入口
Poly Haven: https://polyhaven.com/license
ambientCG: https://docs.ambientcg.com/license/
Kenney Interface: https://kenney.nl/assets/interface-sounds
Quaternius: https://quaternius.com/license
台北故宫图像开放声明: https://digitalarchive.npm.gov.tw/Collection/Detail/57501?dep=U
Cleveland Open Access: https://www.clevelandart.org/open-access
