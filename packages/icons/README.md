# @petsui/icons

[图标库与动效预览](https://archyink.github.io/petsUI/#icons) · [PetsUI 仓库](https://github.com/ArchyInk/petsUI)

132 个原创图标，每个提供 standard、thin 和 solid 三种造型，以及多色和单色两种配色。

```sh
npm install @petsui/icons
```

## 纯 SVG

无需 React。iconList 提供 code、name、category 和 action 字段。

```js
import { iconList, iconSvg } from '@petsui/icons/svg'
const svg = iconSvg({name:'paw', variant:'thin', mono:true})
```

## React

```tsx
import '@petsui/icons/style.css'
import { PetIcon } from '@petsui/icons'
export const Cat = () => <PetIcon name="cat" size={32} animated label="猫咪" />
```

React 项目需安装 React 18.3 或 19。使用 @petsui/h5 时可直接从其入口导入 PetIcon，kit.css 已包含图标样式。默认静止，animated 启用原始 SVG 动画并尊重系统的减少动效设置。

## 微信小程序

微信开发者工具构建 npm 后在页面 JSON 注册。

```json
{"usingComponents":{"jp-icon":"@petsui/icons/icon/index"}}
```

```xml
<jp-icon name="cat" size="32" variant="solid" animated />
```

微信使用同源静态图形和 WXSS 轻弹动效。已安装 @petsui/wechat 时也可注册 @petsui/wechat/icon/index，无需额外安装。

仓库根目录执行 npm ci 和 npm run verify 即可重新生成图标和类型。授权信息见 NOTICE.md。

## AI 辅助开发

[PetsUI Skill](https://archyink.github.io/petsUI/#skill) 可按本地版本查询组件和图标。按需在项目根目录执行 `npx skills add ArchyInk/petsUI --skill petsui -a codex`。安装后可在新对话中输入 `$petsui 查找猫咪图标，展示细线和单色两种用法。`
