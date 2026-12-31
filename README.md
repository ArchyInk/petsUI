# PetsUI

[在线组件文档](https://archyink.github.io/petsUI/) · [图标库](https://archyink.github.io/petsUI/#icons) · [应用预览](https://archyink.github.io/petsUI/paw-preview.html) · [动效体验](https://archyink.github.io/petsUI/paw-preview.html#motion) · [下载四个安装包](https://github.com/ArchyInk/petsUI/releases/tag/v0.4.4)

一个 npm workspaces 仓库，包含 React H5、原生微信和抖音小程序、共享设计资源、组件文档和可交互预览。三端共用 5 套主题、演示时间线和 300 个图标的 1800 份 SVG 原稿。仓库根包是私有工作区，四个 npm 包可分别安装。

| npm 包 | 源码 | 预览 |
| --- | --- | --- |
| @petsui/h5 | [React H5](packages/h5) | [H5 离线预览](docs/paw-preview.html) |
| @petsui/douyin | [抖音原生](packages/douyin) | [抖音开发者工具示例](examples/douyin) |
| @petsui/wechat | [微信原生](packages/wechat) | [微信开发者工具示例](examples/wechat) |
| @petsui/icons | [独立图标包](packages/icons) | [图标预览](https://archyink.github.io/petsUI/#icons) |

## 0.4.4 抖音小程序 npm 接入

在小程序 app.json 所在目录运行 `npm install @petsui/douyin@^0.4.4`，然后在抖音开发者工具中执行「构建 npm」。在页面 JSON 的 usingComponents 中注册 `"jp-button": "ext://@petsui/douyin/button"`。

[快速上手](https://archyink.github.io/petsUI/#guide) 包含抖音项目导入、页面 JSON、TTML 和状态回写示例。在组件总览选择「抖音小程序」可查阅 24 个组件的原生用法。

## 0.4.0 图标更新

[查看图标库](https://archyink.github.io/petsUI/#icons) 中的「仅看新增」，浏览该版本新增的 168 个图标。共 300 个图标，覆盖 25 个分类。使用 menu-fold 表示收起菜单，menu-unfold 表示展开菜单。

## AI 辅助开发

[PetsUI Skill](skills/petsui/SKILL.md) 可按项目安装的版本查询组件示例、图标和微信、抖音原生事件。它是可选开发工具，无需加入应用的 dependencies 或 devDependencies。

```sh
npx skills add ArchyInk/petsUI --skill petsui -a codex
```

也可以把 [skills/petsui](skills/petsui) 完整复制到目标项目的 `.agents/skills/petsui/`。在新对话中使用 `$petsui`，或在[文档站生成提示词](https://archyink.github.io/petsUI/#skill)。

## 安装

按需安装。@petsui/h5 自动安装同版本的 @petsui/icons，@petsui/wechat 自带小程序图标。独立图标包支持 React、纯 SVG 和小程序。

```sh
npm install @petsui/h5 react react-dom
npm install @petsui/wechat
npm install @petsui/douyin
npm install @petsui/icons
```

也可从 [GitHub Release](https://github.com/ArchyInk/petsUI/releases/tag/v0.4.4) 下载离线包。H5 项目应同时安装图标包和 H5 包。

```sh
npm install ./petsui-icons-0.4.4.tgz ./petsui-h5-0.4.4.tgz
npm install ./petsui-douyin-0.4.4.tgz
npm install ./petsui-wechat-0.4.4.tgz
```

## 直接体验

下载或克隆后，双击 [docs/index.html](docs/index.html) 查看 69 个 H5 示例，筛选「微信小程序」或「抖音小程序」可查看注册路径、事件、属性和对应的 WXML 或 TTML。打开 [docs/paw-preview.html](docs/paw-preview.html) 查看应用与动效。两个文件均可离线使用，请放在相同目录。

使用抖音开发者工具导入 examples/douyin 或 @petsui/douyin 包内的 preview 目录。组件在页面 JSON 中注册，详见[抖音使用说明](packages/douyin/README.md)。

使用微信开发者工具导入仓库根目录，配置文件指向 examples/wechat/，首页为 pages/motion/index。预览使用游客模式，无需商城后端。H5 播放原始 SVG 动画，小程序用同源静态图形和 WXSS 或 TTSS 轻弹效果。

## 开发

推荐 Node.js 22 或 24，npm 10 或更高版本。从仓库根目录执行以下命令。

```sh
npm ci
npm run verify
npm run packages
```

verify 会构建三端并检查主题、组件映射、图标、事件与文档示例类型。packages 在检查通过后生成四个独立的 tgz 包。npm 发布只针对工作区包，根目录不会发布。可分别使用 npm publish 加对应 tgz 文件名和 --access public。

## 手动发布到 npm

先在每个包的 npm Settings → Trusted Publisher 中选择 GitHub Actions，填入 `ArchyInk`、`petsUI`、`publish.yml`，留空 Environment，允许直接执行 `npm publish`。详见 [npm 可信发布](https://docs.npmjs.com/trusted-publishers/)。

在准备版本时执行 `npm run version:sync -- 0.4.4`（换成目标版本），一次更新根版本、四个工作区、锁文件和 H5 的图标依赖。提交到 main 后，在 [Publish PetsUI to npm](https://github.com/ArchyInk/petsUI/actions/workflows/publish.yml) 点击 Run workflow 即可一次发布全部四个包。普通推送不会发布。

版本不一致会中止构建。npm 按 icons、h5、wechat、douyin 顺序发布。若中途失败，请在原任务重跑失败的作业以复用同一批构建产物。脚本会跳过完整性一致的版本，遇到同版本不同内容则停止。四个包校验通过后，自动创建同版本的 GitHub Release。

## 维护

- [design/controls.json](design/controls.json) 管理组件映射、主题、尺寸和演示步骤。[design/motion.json](design/motion.json) 管理动效参数。
- [design/pet-icons/motion](design/pet-icons/motion) 保存原始 SVG 和图标索引。构建生成 H5 与微信的图标数据。
- [packages/h5/kit](packages/h5/kit) 包含 React 组件、预览和文档站源码。[packages/wechat/native](packages/wechat/native) 包含原生组件。
- [examples/wechat/pages/motion](examples/wechat/pages/motion) 是原生演示页面。修改 TS 源文件后重新构建。docs 下的 HTML 及 examples/wechat/ui 是生成文件。
- 从同一个仓库根目录执行 npm run verify 后提交源码和更新的预览。新增跨端组件时同时更新映射、原生注册表和两个示例。

本项目沿用原有 UNLICENSED 标记，第三方代码按各自许可证使用。shadcn/ui 的上游来源和 [MIT 授权](packages/h5/LICENSE.shadcn.md) 保留在 H5 包中。
