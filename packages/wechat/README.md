# PetsUI · 微信小程序

[统一代码库](https://github.com/ArchyInk/petsUI) · 24 个微信原生组件。安装包的 docs/index.html 提供属性、事件和 WXML，preview/ 为可直接导入的原生示例，project.config.json 指向该目录。

```sh
npm install @petsui/wechat
```

执行微信开发者工具的「工具 → 构建 npm」，在页面 JSON 中注册组件。

```json
{"usingComponents":{"jp-button":"@petsui/wechat/button/index","jp-icon":"@petsui/wechat/icon/index"}}
```

```xml
<jp-icon name="cat" variant="thin" size="32" animated />
<jp-button theme="honey" paw bind:press="save">保存</jp-button>
```

页面需实现 save 方法。也可以直接将包内 dist/ 目录复制为小程序根目录下的 ui/，改用 /ui/button/index 和 /ui/icon/index 注册。组件支持 theme 和 reduced，图标使用静态图形和原生 WXSS 弹跳动效。

开发请从 PetsUI 仓库根目录执行 npm ci 和 npm run verify。许可信息见 NOTICE.md。

## 0.4.0 图标更新

[查看图标库](https://archyink.github.io/petsUI/#icons) 中的「仅看新增」，浏览本次新增的 168 个图标。共 300 个图标，覆盖 25 个分类。使用 menu-fold 表示收起菜单，menu-unfold 表示展开菜单。

## AI 辅助开发

[PetsUI Skill](https://archyink.github.io/petsUI/#skill) 可按本地版本查询组件和图标。按需在项目根目录执行 `npx skills add ArchyInk/petsUI --skill petsui -a codex`。安装后可在新对话中输入 `$petsui 用原生小程序组件实现每份克数调整，处理上下限和保存状态。`
