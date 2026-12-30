# 微信原生小程序

在开发者工具实际构建 npm 的目录安装 `npm install @petsui/wechat`，按项目配置执行「工具 → 构建 npm」。包的 miniprogram 指向 dist，注册路径省略 dist。合并页面 JSON 中已有的 usingComponents，jp 前缀可按项目习惯调整。

```json
{
  "usingComponents": {
    "jp-stepper": "@petsui/wechat/stepper/index",
    "jp-button": "@petsui/wechat/button/index"
  }
}
```

```xml
<view>每份 {{grams}} 克</view>
<jp-stepper theme="{{theme}}" reduced="{{reduced}}" min="{{1}}" max="{{99}}"
  value="{{grams}}" bind:change="changeGrams" />
<jp-button theme="{{theme}}" reduced="{{reduced}}" bind:press="applyGrams">应用</jp-button>
<view wx:if="{{applied}}">当前设置为每份 {{applied}} 克</view>
```

```js
Page({
  data: { theme: 'honey', reduced: false, grams: 30, applied: null },
  changeGrams(e) {
    this.setData({ grams: e.detail.value })
  },
  applyGrams() {
    this.setData({ applied: this.data.grams })
  }
})
```

示例只更新本页状态。接入已有页面时合并处理器，按业务要求保存。Button 监听 press，Switch 使用 checked 并从 change 的 detail.value 回写布尔值。Dialog 的 open 由页面控制，处理 close 和 confirm 后更新状态。PetIcon 对应 icon，MotionNumber 对应 number。图标名称无效时可能回退为 paw，需核对实际图形。

查询输出中 attributes 每项依次为属性名、类型和默认值。snippet 中的 palette.key、处理器等属于演示页，换成实际页面的数据和方法。数值和布尔值用数据绑定，避免把 false 传成非空字符串。在开发者工具检查组件解析、事件、边界值、主题切换及减少动效。
