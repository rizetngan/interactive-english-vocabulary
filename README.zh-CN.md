<div align="center">

![Interactive English Vocabulary · 交互式词汇学习引擎](screenshots/object-atelier-desktop.png)

# Interactive English Vocabulary · 交互式词汇学习引擎

**Word Atlas · 互动词义图鉴。** 在首页就能试着把鞋子放到架子下方，再进入发音、拼写与回想。

[▶ 在线体验完整学习流程](https://rizetngan.github.io/interactive-english-vocabulary/?demo=workflow) · [8种互动场景展厅](https://rizetngan.github.io/interactive-english-vocabulary/?demo=gallery) · [正式应用](https://rizetngan.github.io/interactive-english-vocabulary/) · [English](README.md) · [自定义词库](docs/content-packs.md) · [架构说明](docs/architecture.md)

</div>

## 完整学习流程演示

[![真实浏览器操作录制](screenshots/workflow.gif)](https://rizetngan.github.io/interactive-english-vocabulary/?demo=workflow)

三个精选单词串起完整学习闭环，另有八种可自由操作的互动场景。演示记录与正式学习数据隔离。

| pour · 液体流动 | repair · 因果交互 |
| --- | --- |
| ![倒奶](screenshots/demo-pour.png) | ![修自行车](screenshots/demo-repair.png) |
| ![对照图片](screenshots/demo-compare.png) | ![重心控制](screenshots/demo-balance.png) |

## 项目特色

Interactive English Vocabulary 将学习引擎与教学内容分离，通过词义互动、整词听读、听音补全、主动回想和分组默写形成学习闭环。

- 8 个词义互动，支持拖动、点击、多步骤操作。below 和 pour 换成分层 WebP 美术，其余场景保留原有机制与画面。
- 拼写分块、浏览器整词朗读、听音补全。
- 主动回想、立即或延迟分组默写。
- 跨天复习、独立拼写与稳定掌握分级。
- 学习现场恢复、JSON 记录备份、自定义词库及进度隔离。
- 桌面、平板、手机响应式布局，无需账号。

## 实际界面

| 图鉴首页 · 手机 | 词义练习 · 手机 |
| --- | --- |
| ![架子与鞋子](screenshots/object-atelier-mobile.png) | ![倒奶场景完成后的学习界面](screenshots/word-atlas-lesson-mobile.png) |

场景除了拖动，也可以通过点按或键盘完成。新版继续保留学习记录与备份工具。

| 词义互动 | 拼写分块 |
| --- | --- |
| ![词义互动](screenshots/study-1280.png) | ![拼写分块](screenshots/phonics.png) |

| 听音补全 | 手机端 |
| --- | --- |
| ![听音补全](screenshots/spelling.png) | ![移动端学习](screenshots/study-390.png) |

| 词汇探索 | 我的进步 |
| --- | --- |
| ![词汇探索](screenshots/explore.png) | ![我的进步](screenshots/growth.png) |

## 安装与运行

安装 [Node.js 22+](https://nodejs.org/)，执行：

```sh
git clone https://github.com/rizetngan/interactive-english-vocabulary.git
cd interactive-english-vocabulary
npm start
```

浏览器访问 **http://127.0.0.1:4173**。无需安装 npm 依赖或配置 API Key。也可下载源码压缩包，解压后执行 npm start。不要直接双击 HTML，模块与 JSON 需要通过 HTTP 加载。

## 使用方法

首页选择主题并开始学习。完成词义理解后认识英文、听音补全，再遮住英文主动回想。每组学习完成可立即整词默写，也可稍后继续。仅独立整词拼写计入独立掌握，跨天成功后逐步达到稳定掌握。

在「找单词」搜索或单独练习。在「我的进步」查看记录、导入导出备份、导入自定义词库。示例包包含22词和5类主题；自定义词库格式见 [内容包说明](docs/content-packs.md)。

## 开发与测试

```sh
npm test
```

原生 JavaScript ES Modules + CSS + WebP / SVG，无构建依赖。可部署在 HTTPS 静态站点。

## 从旧版升级

原 Vocab Garden 更名为 Interactive English Vocabulary。保留原词库内部标识、存储键与历史 JSON 备份兼容性；同一浏览器、同一源站可继续使用原学习记录。

## 开源范围

通用代码和本次独立制作的公开示例内容使用 GPL-3.0-or-later。原完整版475词教研、其余逐词专用互动、照片和录音素材不在公开仓库中；仅公开八个精选原创矢量互动。公开示例的拼写分块并非经逐词真人审校的音素录音；整词语音依赖浏览器与设备语音能力。

© 2026 Rizet Ngan · [许可证](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md)
