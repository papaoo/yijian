const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');const root=path.resolve(__dirname,'..');const f=path.join(root,'docs','art_asset_manifest.json');const data=JSON.parse(fs.readFileSync(f,'utf8'));const byId=new Map(data.assets.map(a=>[a.id,a]));
function update(id,status,rel,comment,license='原创'){const a=byId.get(id);if(!a)throw Error('Missing '+id);a.status=status;a.actualPath=rel;a.notes=comment;a.license=license;const p=path.join(root,rel);if(fs.existsSync(p)&&fs.statSync(p).isFile()){const b=fs.readFileSync(p);a.sizeBytes=b.length;a.sha256=crypto.createHash('sha256').update(b).digest('hex')} }
update('ART-001','完成v001可导入三维草模，待美术精修','cocos-game/assets/resources/artifacts/jade_fish_v001.glb','Blender原创概念形体，不是博物馆原件精确复刻');
update('ART-002','可编辑Blender源文件已生成v001','art-source/original/jade_fish_v001.blend','原创造型/基础玉材质和鱼鳞雕刻，未达到最终大厂品质');
update('ART-004','仅完成草模渲染预览','art-source/original/jade_fish_v001_preview.png','透明预览图，尚不是正式收藏图鉴', '原创');
update('PUZ-001','完成真实Cubit前4关三维程序化结构验证','cocos-game/assets/scripts/YijianBootstrap.ts','真实曲折路径、六面占用关系，当前为基础色块非精美素材');
update('PKG-003','已建立官方Cocos3.8.8模板并构建Web调试版','cocos-game/assets/scenes/main.scene','关卡演示基线，通过390x844浏览器JS异常检查，未通过微信真机测试');
update('ENV-005','已下载1K CC0漫反射候选，尚未应用场景','art-source/external/polyhaven/marble_01_diff_1k.jpg','Poly Haven Marble 01; 来源 https://polyhaven.com/a/marble_01','CC0 Poly Haven');
update('ENV-003','已下载1K CC0木纹候选，展台模型待精修','art-source/external/polyhaven/fine_grained_wood_col_1k.jpg','Poly Haven Fine Grained Wood; 来源 https://polyhaven.com/a/fine_grained_wood','CC0 Poly Haven');
update('PKG-001','已保留参考设计图/坐标','art_reference/A01/A01.png','原始用户选定图，用于美术比对和拆件，禁止整图当交互UI');
data.lastUpdated='2026-12-13';data.statusNote='所有状态仅以本机实际产物、可重现测试为准；v001草模并非商用成品。';
fs.writeFileSync(f,JSON.stringify(data,null,2)+'\n');
const count={};data.assets.forEach(a=>count[a.status]=(count[a.status]||0)+1);
console.log('ART_MANIFEST_UPDATED',data.assets.length,JSON.stringify(count));
