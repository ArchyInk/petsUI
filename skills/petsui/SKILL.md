---
name: petsui
description: 使用 PetsUI 组件库开发、改造和排查 React H5、微信或抖音原生小程序页面，接入 @petsui/h5、@petsui/wechat、@petsui/douyin 和 @petsui/icons。适用于用户点名 PetsUI 或项目已使用这些包时的组件选型、图标、主题、动效和三端同步。
---

# 使用 PetsUI

先检查目标目录的 package.json、锁文件、页面入口和相邻组件，确认实际技术栈、版本及已有封装。只改用户需要的端。原生小程序示例分别使用 WXML 和 TTML，遇到 Taro、uni-app 或其他框架先检查项目的适配层。保持现有包管理器与目录结构。

## 查清接口再实现

在消费项目目录运行下面的命令，将 <skill> 换成本文件所在目录。脚本只读取本地包，省略最后的名称可列出该端文档中的示例或图标。

```sh
node "<skill>/scripts/lookup.cjs" h5 Dialog
node "<skill>/scripts/lookup.cjs" wechat radio-group
node "<skill>/scripts/lookup.cjs" douyin stepper
node "<skill>/scripts/lookup.cjs" icons cat
```

针对需要的端读取 [React H5](references/h5.md) 或 [微信小程序](references/wechat.md)。示例按 0.4.0 编写。以已安装版本为准，H5 检查 dist/types/kit 下的声明和公开 exports，小程序检查 dist/<组件>/index.js 中的 properties、triggerEvent 和共用行为。文档示例可能组合多个导出，缺少同名示例时仍要查导出。无法本地查询时可参考 [组件文档](https://archyink.github.io/petsUI/) 和 [源码](https://github.com/ArchyInk/petsUI)。

仅安装微信组件包时，图标索引只含英文名称。安装了独立图标包时也支持按中文名称或分类查询。

抖音使用 @petsui/douyin ≥ 0.4.4，在小程序源码根目录安装运行依赖，在抖音开发者工具中构建 npm。在页面 JSON 注册 ext://@petsui/douyin/stepper 等路径，TTML 使用 bindchange，事件值通过 e.detail.value 回写。原生示例见 preview/pages/motion/index.ttml。可用抖音开发者工具导入 preview 验证。

## 组合与视觉

- 先复用已有组件和业务封装，保留表单校验、加载、禁用、错误与空状态。不要凭 shadcn/ui 或其他库的同名组件猜测属性。缺少对应组件时，用现有基础组件与平台原生能力组合，并说明差异。
- 延续产品已有主题。新页面未指定时，可选 honey 蜜糖杏、mint 薄荷庭院、peach 蜜桃汽水、sea 海盐蓝或 berry 暮色莓果。优先用主题变量。三端共用主题键、业务状态和反馈时机，分别适配事件和尺寸单位。
- 图标使用查询结果中的英文 code。PetIcon 支持 standard、thin、solid 三种 variant，以 mono 切换单色。保留文字标签或为纯图标按钮提供可访问名称。少量使用 animated，尊重减少动效偏好。库名统一写 PetsUI，保留应用自身品牌。
- 单独用图标时安装 @petsui/icons。React 从包根导入 PetIcon，入口引入 @petsui/icons/style.css。纯 SVG 从 @petsui/icons/svg 导入 iconSvg，调用 iconSvg({ name: 'cat', variant: 'thin' }) 得到字符串。小程序注册 @petsui/icons/icon/index。

## 验收

运行目标项目已有的类型检查、构建或相关测试。检查实际交互能改变业务状态，尤其是受控值回写、重复点击与弹层关闭。涉及动效时检查首帧和结束帧，关注单选圆心、数字对齐、弹窗居中及减少动效模式。注明未能实际运行的平台或尚需真机验证的行为。
