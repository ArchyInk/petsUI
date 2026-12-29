// Description, visual cue and common public properties for each example.
const rows = `Button|触发保存、签到等操作。提交期间可显示进度，成功后给出确认。|paw|variant:按钮外观,size:尺寸,loading:加载并阻止重复提交,success:显示成功标记,disabled:禁用操作,onClick:点击回调
ButtonGroup|把一组相关操作放在一起，例如调整喂食份数。|minus|orientation:排列方向,children:按钮和说明
PetIcon|展示 PetsUI 原创图标。支持标准线条、细线条与无线条，以及单色和多色。|cat|name:图标英文名,size:基准像素尺寸,variant:standard 或 thin 或 solid,mono:使用单色,animated:播放动效,label:读屏名称
Badge|用短标签标注宠物状态、订单阶段或新消息。|tag|variant:标签外观,children:简短文字
Avatar|标识用户或宠物。图片加载失败时，用 AvatarFallback 展示备用内容。|dog|className:尺寸和形状,children:头像图片与备用内容
Switch|在两个状态之间切换，适合立即生效的提醒设置。|toggle|checked:受控状态,defaultChecked:初始状态,onCheckedChange:状态变化,size:控件尺寸
Checkbox|从一组独立事项中勾选多项，支持部分选中。|tasks|checked:布尔值或 indeterminate,onCheckedChange:勾选回调,disabled:禁用
RadioGroup|在互斥选项中选择一项。每个 RadioGroupItem 需要唯一值。|success|value:当前选项,onValueChange:选择回调,orientation:排列方向
Toggle|按下或释放单个操作，例如收藏宠物照片。|heart|pressed:按下状态,onPressedChange:切换回调,variant:外观
ToggleGroup|在相关选项之间单选或多选，例如切换宠物种类。|grid|type:single 或 multiple,value:当前值,onValueChange:切换回调
Stepper|按份调整数量，到达上下限时自动禁用对应按钮。|plus|value:当前数量,min:下限,max:上限,onChange:新值和变化方向
MotionNumber|只滚动发生变化的数位。预留位数可避免跨位计数挤动相邻内容。|trend|value:当前数值,minDigits:最少预留位数
Slider|拖动滑块设定范围内的数值，支持键盘微调。|settings|value:数值数组,min:最小值,max:最大值,step:步长,onValueChange:实时变化,onValueCommit:提交结果
Progress|展示目标完成比例。启用爪印后，达到目标时会播放庆祝动效。|chart|value:当前进度,max:目标值,paw:显示爪印
Spinner|在等待内容时展示交替出现的小爪印，搭配简短的加载说明。|loading|label:PawSpinner 的读屏说明
Input|录入单行文本。示例使用带浮动标签和清空按钮的 FloatingInput。|edit|label:浮动标签,value:文本,onChange:输入回调,error:错误文案,maxLength:长度限制
InputGroup|为输入框组合搜索图标、单位或操作按钮。|search|children:输入框和附属内容,className:容器样式
InputOTP|逐格输入验证码。可限制长度与允许的字符。|lock|maxLength:输入长度,value:验证码,onChange:输入回调,pattern:字符限制
Label|把可见说明与表单控件关联，点击文字也能定位到对应控件。|tag|htmlFor:控件的 id,children:标签文字
Field|将标签、输入控件、说明和错误信息组合成一个表单字段。|edit|orientation:排列方向,children:字段内容
Textarea|录入较长的备注、护理要求或反馈。|draft|value:文本内容,rows:可见行数,onChange:输入事件
Select|从有限的选项中选择一个值。|menu|value:选中值,onValueChange:选择回调,disabled:禁用
NativeSelect|使用浏览器的原生选择器，在移动设备上调用系统选项面板。|more|value:选中值,onChange:原生选择事件
Combobox|输入关键词过滤较长的选项列表，例如搜索宠物品种。|search|items:候选项,value:选中值,onValueChange:选择回调
Calendar|在月历中浏览并选择日期。|calendar|mode:选择模式,selected:选中日期,onSelect:选择回调,locale:本地化配置
DatePicker|从紧凑的输入入口打开日历，选择预约日期。|calendar|value:日期,onChange:选择回调
Questionnaire|按步骤收集偏好，完成后一次性返回答案。|tasks|questions:问题与选项,onComplete:答题完成回调
NavigationMenu|组织站点的主要入口与下级内容。|home|value:当前入口,onValueChange:激活回调
Breadcrumb|展示当前页面的层级路径，提供返回上级的入口。|route|children:路径列表与分隔符
Menubar|把文件、编辑等一组命令收进横向菜单栏。|menu|value:已打开的菜单,onValueChange:切换回调
Tabs|在同一上下文中切换多组内容，保留页面位置。|grid|value:当前页签,defaultValue:初始页签,onValueChange:切换回调
Pagination|按页浏览列表，适合查阅历史订单和日志。|next|children:页码与翻页按钮
Sidebar|组织应用的侧边导航，结合 SidebarProvider 管理收起状态。|menu|side:显示侧,collapsible:收起模式
Accordion|通过标题展开一个或多个内容面板，适合常见问题。|folder|type:单开或多开,value:已展开项,onValueChange:变化回调
Collapsible|切换一段次要内容的展开状态。|more|open:是否展开,onOpenChange:展开回调
ScrollArea|在有限高度内浏览长列表，保留自定义滚动条。|orders|className:区域尺寸,children:可滚动内容
Resizable|拖动分隔柄，调整相邻面板的空间分配。|grid|children:面板与拖动柄
Separator|用细线分隔信息层级或操作区。|minus|orientation:水平或垂直,decorative:是否仅装饰
Direction|为一段内容设置从左到右或从右到左的文字方向。|transfer|dir:ltr 或 rtl
Alert|在内容附近持续展示重要提示与解决办法。|info|variant:提示类型,children:标题与描述
Dialog|在页面中央打开需要用户处理的内容，关闭后返回触发位置。|chat|open:打开状态,onOpenChange:开关回调,modal:模态模式
AlertDialog|在执行删除等敏感操作前，明确展示后果并请求确认。|warning|open:打开状态,onOpenChange:开关回调
Drawer|从屏幕边缘拉出临时操作区，适合移动端选择服务。|upload|open:打开状态,onOpenChange:开关回调,direction:出现方向
Sheet|从页面侧边打开辅助编辑或详情面板。|folder|open:打开状态,onOpenChange:开关回调
DropdownMenu|点击触发器，在附近打开一组操作。|menu|open:打开状态,onOpenChange:开关回调
ContextMenu|右键点击或长按指定区域，查看与对象相关的操作。|more|onOpenChange:开关回调,children:触发器与菜单
HoverCard|悬停或聚焦链接时展示简要资料。|user|openDelay:出现延迟,closeDelay:关闭延迟
Popover|点击打开与触发器关联的小面板，面板内可操作。|chat|open:打开状态,onOpenChange:开关回调
Toast|用短暂消息反馈操作结果。页面根部挂载一次 Toast 即可。|bell|position:出现位置,duration:默认展示毫秒数
Tooltip|悬停或聚焦图标按钮，查看简短的用途说明。|help|delayDuration:延迟毫秒数,open:打开状态
Command|输入关键词检索命令，并通过键盘执行操作。|search|value:选中项,onValueChange:切换回调
Card|把同一个对象的标题、描述和操作组织成一块内容。|pet-id|children:卡片内容,className:容器样式
AspectRatio|为照片和视频预留固定宽高比的区域。|photo|ratio:宽度除以高度
Carousel|通过滑动或按钮逐项浏览照片和其他内容。|camera|opts:轮播配置,orientation:滚动方向
Item|为列表中的单条记录组合标题、描述和操作。|orders|variant:外观,children:列表项内容
Chart|按日期比较宠物活动量。示例使用 ActivityChart。|chart|series:每日活动数值,compact:使用可点选的简版柱状图
Table|用行与列展示结构清晰的记录。|grid|children:表头与表体
DataTable|为数据集合配置列、行标识和分页。|ledger|rows:数据列表,columns:列定义,getKey:行标识函数,pageSize:每页条数
Empty|列表为空时说明原因，并给出下一步操作。|pack|children:插图与提示
Skeleton|在加载期间预留即将出现的内容空间。|wait|className:占位尺寸
Message|组合头像、发送者、时间与消息正文。|mail|children:消息结构
Bubble|根据消息来源设置对齐方向和气泡外观。|chat|align:对齐方向,variant:外观
Attachment|展示文件缩略图、名称、类型和大小。|attach|children:媒体与文件说明
Marker|在时间线或聊天记录中插入日期等分段标记。|pin|variant:标记样式
MessageScroller|在限定高度的消息窗口内浏览对话。|chat|className:窗口尺寸,children:消息列表
Trace|按步骤展示任务进度与各阶段的状态。|route|steps:步骤标题与执行状态
CodeBlock|展示有格式的代码或配置片段。|draft|code:源码文本,language:语言标签
Kbd|用键帽样式提示用户可用的快捷键。|grid|children:按键名称
Typography|统一标题、正文和辅助信息的排版层级。|draft|as:文本元素,children:文字内容`
export const info = Object.fromEntries(
  rows.split('\n').map((row) => {
    const [key, desc, icon, props] = row.split('|')
    return [
      key,
      { desc, icon, props: props.split(',').map((pair) => pair.split(':')) },
    ]
  }),
) as Record<
  string,
  { desc: string; icon: import('./pet-icon').IconName; props: string[][] }
>
