<div align="center">

![Vocab Garden · 交互式词汇学习引擎](screenshots/hero-zh.png)

# Vocab Garden · 交互式词汇学习引擎

**从理解词义，到独立拼写与主动回想。**

[在线体验](https://rizetngan.github.io/vocab-garden/) · [English](README.md) · [自定义词库](docs/content-packs.md) · [架构说明](docs/architecture.md)

</div>

## 项目特色

Vocab Garden 将学习引擎与教学内容分离，通过词义互动、整词听读、听音补全、主动回想和分组默写形成学习闭环。

- 可复用 SVG 词义选择组件，搭配通用情境题。
- 拼写分块、浏览器整词朗读、听音补全。
- 主动回想、立即或延迟分组默写。
- 跨天复习、独立拼写与稳定掌握分级。
- 学习现场恢复、JSON 记录备份、自定义词库及进度隔离。
- 桌面、平板、手机响应式布局，无需账号。

## 实际界面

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
git clone https://github.com/rizetngan/vocab-garden.git
cd vocab-garden
npm start
```

浏览器访问 **http://127.0.0.1:4173**。无需安装 npm 依赖或配置 API Key。也可下载源码压缩包，解压后执行 npm start。不要直接双击 HTML，模块与 JSON 需要通过 HTTP 加载。

## 使用方法

首页选择主题并开始学习。完成词义理解后认识英文、听音补全，再遮住英文主动回想。每组学习完成可立即整词默写，也可稍后继续。仅独立整词拼写计入独立掌握，跨天成功后逐步达到稳定掌握。

在「找单词」搜索或单独练习。在「我的进步」查看记录、导入导出备份、导入自定义词库。示例包包含20词和5类主题；自定义词库格式见 [内容包说明](docs/content-packs.md)。

## 开发与测试

```sh
npm test
```

原生 JavaScript ES Modules + CSS + SVG，无构建依赖。可部署在 HTTPS 静态站点。

## 开源范围

通用代码和本次独立制作的公开示例内容使用 GPL-3.0-or-later。原完整版475词教研、逐词专用互动、照片和录音素材不在公开仓库中。公开示例的拼写分块并非经逐词真人审校的音素录音；整词语音依赖浏览器与设备语音能力。

© 2026 Rizet Ngan · [许可证](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md)
