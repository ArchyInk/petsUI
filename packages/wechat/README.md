# PetsUI · 微信小程序

[统一代码库](https://github.com/ArchyInk/petsUI) · 24 个微信原生组件。安装包的 docs/index.html 提供属性、事件和 WXML，preview/ 为可直接导入的原生示例，project.config.json 指向该目录。

```sh
npm install joypets-ui-wechat
```

执行微信开发者工具的「工具 → 构建 npm」，在页面 JSON 中注册组件。

```json
{"usingComponents":{"jp-button":"joypets-ui-wechat/button/index","jp-icon":"joypets-ui-wechat/icon/index"}}
```

```xml
<jp-icon name="cat" variant="thin" size="32" animated />
<jp-button theme="honey" paw bind:press="save">保存</jp-button>
```

页面需实现 save 方法。也可以直接将包内 dist/ 目录复制为小程序根目录下的 ui/，改用 /ui/button/index 和 /ui/icon/index 注册。组件支持 theme 和 reduced，图标使用静态图形和原生 WXSS 弹跳动效。

开发请从 PetsUI 仓库根目录执行 npm ci 和 npm run verify。许可信息见 NOTICE.md。
