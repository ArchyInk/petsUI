# PetsUI 抖音小程序版

从 0.4.4 开始支持抖音原生 npm 组件。保留 24 个原生组件、5 个主题和 300 个图标。预览不需要 npm 安装或网络服务。

## 直接预览

在抖音开发者工具中导入安装包内的 `preview` 或仓库内的 `examples/douyin` 目录，项目类型选择小程序。默认使用 testAppId，如工具要求，请选择自己的测试项目。入口是 `pages/motion/index`。

建议在模拟器及手机上检查以下交互。

- 点击「播放一轮」，切换主题，关闭「动效」后再操作表单。
- 切换单选项，检查圆心。增减份数，观察跨位数字。拖动「每份克数」，确认浮标和松手后的数值居中。
- 打开弹窗和抽屉，检查弹窗首帧居中、点遮罩关闭、确认后显示成功提示。
- 输入昵称和验证码，点击图表，展开「加载与空状态」，检查爪印、图标和折叠动画。

## 在其他抖音小程序中使用

在小程序 app.json 所在目录安装运行依赖，确保 package.json 位于 miniprogramRoot 内。

```sh
npm install @petsui/douyin@^0.4.4
```

在抖音开发者工具中执行「构建 npm」。首次安装或升级后检查 miniprogram_npm 是否已生成。在页面 JSON 中使用 `ext://@petsui/douyin/组件别名` 注册，路径不加 `/index`。

```json
{
  "usingComponents": {
    "jp-button": "ext://@petsui/douyin/button",
    "jp-icon": "ext://@petsui/douyin/icon"
  }
}
```

```html
<jp-button theme="mint" bindpress="save">保存</jp-button>
<jp-icon name="cat" variant="thin" size="{{24}}" />
```

在页面 JS 中定义 `save` 方法。主题可选 honey、mint、peach、sea、berry。支持动效的组件传入 `reduced="{{true}}"` 可减少动效。受控表单通过 `bindchange` 接收 `event.detail.value` 并回写页面数据。全部别名见 package.json 的 exports.components。独立预览自带本地组件，接入 npm 时请使用上面的 ext:// 路径。

## 本地维护

在 PetsUI 仓库根目录使用已有开发依赖运行以下命令。

```sh
node scripts/douyin.cjs
node --test tests/douyin.test.cjs
```

脚本从 examples/wechat 同步组件和预览，保留已有的抖音项目配置。请在转换脚本中维护平台差异，避免重新生成覆盖手工修改。测试覆盖模板结构、样式解析和 Node 环境中的交互模拟，实际渲染需在抖音端检查。
