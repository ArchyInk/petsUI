# PetsUI · H5

[统一代码库](https://github.com/ArchyInk/petsUI) · React H5 组件和图标。安装包包含 docs/index.html 和 docs/paw-preview.html，直接用浏览器打开。

```sh
npm install joypets-ui-h5 react react-dom
```

```tsx
import 'joypets-ui-h5/kit.css'
import { Button, PetIcon, ThemeProvider, Toast, TooltipProvider, toast } from 'joypets-ui-h5'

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
