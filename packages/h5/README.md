# PetsUI · H5

[统一代码库](https://github.com/ArchyInk/petsUI) · React H5 组件和图标。安装包包含 docs/index.html 和 docs/paw-preview.html，直接用浏览器打开。

```sh
npm install @petsui/h5 react react-dom
```

```tsx
import '@petsui/h5/kit.css'
import { Button, PetIcon, ThemeProvider, Toast, TooltipProvider, toast } from '@petsui/h5'

export function App() {
  return <ThemeProvider theme="honey">
    <TooltipProvider>
      <Button onClick={() => toast('已签到')}>
        <PetIcon name="paw" size={20} /> 签到
      </Button>
      <Toast />
    </TooltipProvider>
  </ThemeProvider>
}
```

主题支持 honey、mint、peach、sea、berry。ThemeProvider 的 motion={false} 减少动效。默认入口与 /kit 一致。旧版基础组件通过 /legacy 和 /theme.css 导出。kit.css 含全局基础样式，建议在应用入口加载一次。

从 PetsUI 仓库根目录执行 npm ci 和 npm run verify。许可信息见 NOTICE.md 和 LICENSE.shadcn.md。

## AI 辅助开发

[PetsUI Skill](https://archyink.github.io/petsUI/#skill) 可按本地版本查询组件和图标。按需在项目根目录执行 `npx skills add ArchyInk/petsUI --skill petsui -a codex`。安装后可在新对话中输入 `$petsui 在 React 页面加入切换主题的设置面板。`
