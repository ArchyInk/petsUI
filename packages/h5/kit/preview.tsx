import { MotionPreview } from './motion-preview'
import * as React from 'react'

import {
  Heart,
  Search,
  Plus,
  Minus,
  CalendarDays,
  File,
  ChevronDown,
  Home,
  LayoutGrid,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { zhCN } from 'date-fns/locale'
import * as U from './index'
const names = ['奶糖', '布丁', '芝麻', '可乐', '橘子']
const rows = names.map((name, i) => ({
  name,
  service: i % 2 ? '寄养' : '洗护',
  time: 10 + i + ':30',
}))
const notice = (s: string) => () => U.toast.success(s)
function Counter() {
  const [n, set] = React.useState(2)
  return (
    <U.ButtonGroup>
      <U.Button
        aria-label="减少"
        disabled={n <= 1}
        variant="outline"
        onClick={() => set(n - 1)}
      >
        <Minus />
      </U.Button>
      <U.ButtonGroupText>
        <U.MotionNumber minDigits={3} value={n} /> 份
      </U.ButtonGroupText>
      <U.Button aria-label="增加" variant="outline" onClick={() => set(n + 1)}>
        <Plus />
      </U.Button>
    </U.ButtonGroup>
  )
}
function Portions() {
  const [n, set] = React.useState([65])
  return (
    <div className="grid w-full gap-5">
      每日喂食量　{n} g
      <U.Slider aria-label="每日喂食量" value={n} onValueChange={set} />
      <U.Progress paw value={n[0]} />
    </div>
  )
}
function Pager() {
  const [page, set] = React.useState(1)
  return (
    <div className="grid gap-4 text-center">
      {names[page - 1]}的日记
      <U.Pagination>
        <U.PaginationContent>
          {names.map((x, i) => (
            <U.PaginationItem key={x}>
              <U.PaginationLink
                href="#pages"
                onClick={(e) => {
                  e.preventDefault()
                  set(i + 1)
                }}
                isActive={page === i + 1}
              >
                {i + 1}
              </U.PaginationLink>
            </U.PaginationItem>
          ))}
        </U.PaginationContent>
      </U.Pagination>
    </div>
  )
}
function Dates({ full = false }: { full?: boolean }) {
  const [value, set] = React.useState<Date | undefined>(new Date())
  return full ? (
    <U.Calendar mode="single" locale={zhCN} selected={value} onSelect={set} />
  ) : (
    <U.DatePicker value={value} onChange={set} />
  )
}
function Side() {
  const [active, set] = React.useState('小岛首页')
  return (
    <U.SidebarProvider className="min-h-0">
      <U.Sidebar collapsible="none" className="w-full rounded-xl bg-muted p-2">
        <U.SidebarContent>
          <U.SidebarMenu>
            {['小岛首页', '伙伴档案', '今日预约'].map((x) => (
              <U.SidebarMenuItem key={x}>
                <U.SidebarMenuButton
                  isActive={active === x}
                  onClick={() => set(x)}
                >
                  <U.PetIcon name="paw" size={18} />
                  {x}
                </U.SidebarMenuButton>
              </U.SidebarMenuItem>
            ))}
          </U.SidebarMenu>
        </U.SidebarContent>
      </U.Sidebar>
    </U.SidebarProvider>
  )
}
function Chat() {
  const [msgs, set] = React.useState(
    Array.from({ length: 10 }, (_, i) => '小岛日记 · 第 ' + (i + 1) + ' 天'),
  )
  return (
    <div className="grid w-full gap-3">
      <U.MessageScroller className="h-36">
        {msgs.map((s) => (
          <U.Bubble key={s} variant="secondary">
            <U.BubbleContent>{s}</U.BubbleContent>
          </U.Bubble>
        ))}
      </U.MessageScroller>
      <U.Button
        variant="outline"
        onClick={() =>
          set([...msgs, '小岛日记 · 第 ' + (msgs.length + 1) + ' 天'])
        }
      >
        追加消息
      </U.Button>
    </div>
  )
}
function Photo() {
  const [name, set] = React.useState('')
  return (
    <U.Empty className="p-2">
      <U.EmptyHeader>
        <U.Companion />
        <U.EmptyTitle>{name || '还没有伙伴照片'}</U.EmptyTitle>
      </U.EmptyHeader>
      <U.Label className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-primary-foreground">
        选择照片
        <input
          className="sr-only"
          type="file"
          accept="image/*"
          onChange={(e) => set(e.target.files?.[0]?.name ?? '')}
        />
      </U.Label>
    </U.Empty>
  )
}
const avatar = (
  <U.Avatar className="size-14">
    <U.AvatarFallback>
      <U.Companion />
    </U.AvatarFallback>
  </U.Avatar>
)
const animals = ['橘猫', '英国短毛猫', '英国长毛猫', '比格犬']
function StepDemo() {
  const [value, set] = React.useState(9)
  return <U.Stepper value={value} onChange={set} />
}
function NumberDemo() {
  const [n, set] = React.useState(99)
  return (
    <U.Button variant="secondary" onClick={() => set(n === 99 ? 100 : 99)}>
      <U.PetIcon name="heart" size={18} />
      <U.MotionNumber value={n} minDigits={3} />
    </U.Button>
  )
}
export const boards: [string, [string, string, React.ReactNode][]][] = [
  [
    '基础与操作',
    [
      [
        'Button',
        '按钮',
        <>
          <U.Button onClick={notice('签到成功')}>
            <U.PetIcon name="paw" size={18} />
            签到
          </U.Button>
          <U.Button variant="outline" onClick={notice('明天见')}>
            稍后
          </U.Button>
        </>,
      ],
      ['Button Group', '按钮组', <Counter />],
      [
        'Pet Icon',
        '宠物图标',
        <>
          {(['cat', 'dog', 'paw', 'rabbit', 'bowl'] as const).map((name) => (
            <U.PetIcon key={name} name={name} size={38} animated />
          ))}
        </>,
      ],
      [
        'Badge',
        '徽标',
        <>
          <U.Badge>
            <U.PetIcon name="star" size={16} />
            新朋友
          </U.Badge>
          <U.Badge variant="secondary">待确认</U.Badge>
          <U.Badge variant="outline">已完成</U.Badge>
        </>,
      ],
      [
        'Avatar',
        '头像',
        <>
          {avatar}
          <U.Avatar className="size-12">
            <U.AvatarFallback className="bg-accent">
              <U.Companion kind="dog" />
            </U.AvatarFallback>
          </U.Avatar>
        </>,
      ],
      [
        'Switch',
        '开关',
        <U.Label>
          <U.Switch defaultChecked />
          喂食提醒
        </U.Label>,
      ],
      [
        'Checkbox',
        '复选框',
        <>
          {['补充饮水', '清理猫砂'].map((s, i) => (
            <U.Label key={s}>
              <U.Checkbox defaultChecked={!i} />
              {s}
            </U.Label>
          ))}
        </>,
      ],
      [
        'Radio Group',
        '单选组',
        <U.RadioGroup defaultValue="早晚各一次">
          {['每天一次', '早晚各一次', '自定义'].map((s) => (
            <U.Label key={s}>
              <U.RadioGroupItem value={s} />
              {s}
            </U.Label>
          ))}
        </U.RadioGroup>,
      ],
      [
        'Toggle',
        '切换按钮',
        <U.Toggle variant="outline" aria-label="收藏">
          <Heart />
          喜欢
        </U.Toggle>,
      ],
      [
        'Toggle Group',
        '分段选择',
        <U.ToggleGroup type="single" variant="outline" defaultValue="全部">
          {['全部', '猫咪', '狗狗'].map((s) => (
            <U.ToggleGroupItem key={s} value={s}>
              {s}
            </U.ToggleGroupItem>
          ))}
        </U.ToggleGroup>,
      ],
      ['Stepper', '步进器', <StepDemo />],
      ['Motion Number', '动态数字', <NumberDemo />],
      ['Slider', '滑块', <Portions />],
      [
        'Progress',
        '进度条',
        <div className="grid w-full gap-3">
          今日散步 · 75%
          <U.Progress paw aria-label="今日散步" value={75} />
        </div>,
      ],
      [
        'Spinner',
        '加载指示',
        <>
          <U.PawSpinner />
          正在寻找伙伴…
        </>,
      ],
    ],
  ],
  [
    '表单与日期',
    [
      ['Input', '输入框', <Nickname />],
      [
        'Input Group',
        '输入框组',
        <U.InputGroup>
          <U.InputGroupInput aria-label="搜索伙伴" placeholder="搜索伙伴…" />
          <U.InputGroupAddon>
            <Search />
          </U.InputGroupAddon>
        </U.InputGroup>,
      ],
      [
        'Input OTP',
        '验证码',
        <U.InputOTP
          maxLength={6}
          aria-label="邀请码"
          inputMode="numeric"
          pattern="[0-9]*"
        >
          <U.InputOTPGroup>
            {Array.from({ length: 6 }, (_, i) => (
              <U.InputOTPSlot key={i} index={i} />
            ))}
          </U.InputOTPGroup>
        </U.InputOTP>,
      ],
      [
        'Label',
        '标签',
        <>
          <U.Label htmlFor="owner">家长姓名</U.Label>
          <U.Input id="owner" placeholder="怎么称呼你？" />
        </>,
      ],
      [
        'Field',
        '字段',
        <U.Field>
          <U.FieldLabel htmlFor="phone">联系电话</U.FieldLabel>
          <U.Input
            id="phone"
            type="tel"
            pattern="[0-9]{11}"
            placeholder="手机号码"
          />
          <U.FieldDescription>填写 11 位手机号</U.FieldDescription>
        </U.Field>,
      ],
      [
        'Textarea',
        '多行输入',
        <U.Textarea
          aria-label="照护备注"
          placeholder="记录今天的小事…"
          defaultValue="奶糖喜欢在窗边晒太阳。"
        />,
      ],
      [
        'Select',
        '下拉选择',
        <U.Select defaultValue="橘猫">
          <U.SelectTrigger aria-label="品种">
            <U.SelectValue />
          </U.SelectTrigger>
          <U.SelectContent>
            {animals.map((s) => (
              <U.SelectItem key={s} value={s}>
                {s}
              </U.SelectItem>
            ))}
          </U.SelectContent>
        </U.Select>,
      ],
      [
        'Native Select',
        '原生选择',
        <U.NativeSelect aria-label="品种">
          {animals.map((s) => (
            <U.NativeSelectOption key={s}>{s}</U.NativeSelectOption>
          ))}
        </U.NativeSelect>,
      ],
      [
        'Combobox',
        '可搜索选择',
        <U.Combobox items={animals}>
          <U.ComboboxInput
            aria-label="搜索品种"
            placeholder="输入品种…"
            showClear
          />
          <U.ComboboxContent>
            <U.ComboboxEmpty>没有匹配品种</U.ComboboxEmpty>
            <U.ComboboxList>
              {(s) => (
                <U.ComboboxItem key={s} value={s}>
                  {s}
                </U.ComboboxItem>
              )}
            </U.ComboboxList>
          </U.ComboboxContent>
        </U.Combobox>,
      ],
      ['Calendar', '日历', <Dates full />],
      ['Date Picker', '日期选择', <Dates />],
      [
        'Questionnaire',
        '问卷',
        <U.Questionnaire
          questions={[
            { label: '你的伙伴是？', options: ['猫咪', '狗狗'] },
            { label: '最爱什么？', options: ['散步', '追球', '晒太阳'] },
          ]}
          onComplete={(a) => U.toast(a.join(' · '))}
        />,
      ],
    ],
  ],
  [
    '导航与布局',
    [
      [
        'Navigation Menu',
        '导航菜单',
        <U.NavigationMenu>
          <U.NavigationMenuList>
            <U.NavigationMenuItem>
              <U.NavigationMenuTrigger>小岛服务</U.NavigationMenuTrigger>
              <U.NavigationMenuContent className="min-w-40">
                <U.NavigationMenuLink href="#Sidebar">
                  侧边栏
                </U.NavigationMenuLink>
                <U.NavigationMenuLink href="#Tabs">标签页</U.NavigationMenuLink>
              </U.NavigationMenuContent>
            </U.NavigationMenuItem>
          </U.NavigationMenuList>
        </U.NavigationMenu>,
      ],
      [
        'Breadcrumb',
        '面包屑',
        <U.Breadcrumb>
          <U.BreadcrumbList>
            <U.BreadcrumbItem>
              <U.BreadcrumbLink href="#NavigationMenu">导航</U.BreadcrumbLink>
            </U.BreadcrumbItem>
            <U.BreadcrumbSeparator />
            <U.BreadcrumbItem>
              <U.BreadcrumbPage>奶糖</U.BreadcrumbPage>
            </U.BreadcrumbItem>
          </U.BreadcrumbList>
        </U.Breadcrumb>,
      ],
      [
        'Menubar',
        '菜单栏',
        <U.Menubar>
          {['档案', '照片'].map((s) => (
            <U.MenubarMenu key={s}>
              <U.MenubarTrigger>{s}</U.MenubarTrigger>
              <U.MenubarContent>
                {['新建', '分享'].map((a) => (
                  <U.MenubarItem key={a} onSelect={notice(a + s)}>
                    {a + s}
                  </U.MenubarItem>
                ))}
              </U.MenubarContent>
            </U.MenubarMenu>
          ))}
        </U.Menubar>,
      ],
      [
        'Tabs',
        '标签页',
        <U.Tabs defaultValue="动态">
          <U.TabsList>
            {['动态', '相册', '收藏'].map((s) => (
              <U.TabsTrigger key={s} value={s}>
                {s}
              </U.TabsTrigger>
            ))}
          </U.TabsList>
          <U.TabsContent value="动态">奶糖在晒太阳</U.TabsContent>
          <U.TabsContent value="相册">
            <U.Companion />
          </U.TabsContent>
          <U.TabsContent value="收藏">收藏了 3 张照片</U.TabsContent>
        </U.Tabs>,
      ],
      ['Pagination', '分页', <Pager />],
      ['Sidebar', '侧边栏', <Side />],
      [
        'Accordion',
        '手风琴',
        <U.Accordion type="single" collapsible className="w-full">
          {['如何添加伙伴？', '可以更改昵称吗？'].map((s, i) => (
            <U.AccordionItem key={s} value={s}>
              <U.AccordionTrigger>{s}</U.AccordionTrigger>
              <U.AccordionContent>
                {i ? '在伙伴档案点击铅笔。' : '在档案页点击添加。'}
              </U.AccordionContent>
            </U.AccordionItem>
          ))}
        </U.Accordion>,
      ],
      [
        'Collapsible',
        '折叠区域',
        <U.Collapsible>
          <U.CollapsibleTrigger asChild>
            <U.Button variant="secondary">
              查看档案
              <ChevronDown />
            </U.Button>
          </U.CollapsibleTrigger>
          <U.CollapsibleContent>奶糖 · 2 岁 · 4.5 kg</U.CollapsibleContent>
        </U.Collapsible>,
      ],
      [
        'Scroll Area',
        '滚动区域',
        <U.ScrollArea className="h-32 w-full">
          {names.map((x) => (
            <div className="border-b p-3" key={x}>
              {x}
            </div>
          ))}
        </U.ScrollArea>,
      ],
      [
        'Resizable',
        '可调尺寸',
        <U.ResizablePanelGroup
          orientation="horizontal"
          className="min-h-28 rounded-xl border"
        >
          <U.ResizablePanel minSize="20%" className="grid place-items-center">
            <U.Companion />
          </U.ResizablePanel>
          <U.ResizableHandle withHandle />
          <U.ResizablePanel
            minSize="20%"
            className="grid place-items-center bg-muted"
          >
            <U.Companion kind="dog" />
          </U.ResizablePanel>
        </U.ResizablePanelGroup>,
      ],
      [
        'Separator',
        '分隔线',
        <div className="grid w-full gap-3">
          基础洗护　¥ 68
          <U.Separator />
          会员价　¥ 60
        </div>,
      ],
      [
        'Direction',
        '文字方向',
        <div className="grid w-full gap-4">
          <U.Direction dir="ltr">Welcome, Mochi!</U.Direction>
          <U.Direction dir="rtl">مرحبًا، موتشي!</U.Direction>
        </div>,
      ],
    ],
  ],
  [
    '反馈与浮层',
    [
      [
        'Alert',
        '提醒',
        <U.Alert>
          <CalendarDays />
          <U.AlertTitle>预约成功</U.AlertTitle>
          <U.AlertDescription>周六 10:30，记得带上奶糖。</U.AlertDescription>
        </U.Alert>,
      ],
      [
        'Dialog',
        '对话框',
        <U.Dialog>
          <U.DialogTrigger asChild>
            <U.Button>打开档案</U.Button>
          </U.DialogTrigger>
          <U.DialogContent>
            <U.DialogTitle>奶糖的档案</U.DialogTitle>
            <U.DialogDescription>橘猫 · 2 岁 · 4.5 kg</U.DialogDescription>
            <U.Companion />
          </U.DialogContent>
        </U.Dialog>,
      ],
      [
        'Alert Dialog',
        '确认对话框',
        <U.AlertDialog>
          <U.AlertDialogTrigger asChild>
            <U.Button variant="destructive">移除照片</U.Button>
          </U.AlertDialogTrigger>
          <U.AlertDialogContent>
            <U.AlertDialogHeader>
              <U.AlertDialogTitle>移除这张照片？</U.AlertDialogTitle>
              <U.AlertDialogDescription>
                这是组件演示，不会删除真实照片。
              </U.AlertDialogDescription>
            </U.AlertDialogHeader>
            <U.AlertDialogFooter>
              <U.AlertDialogCancel>保留</U.AlertDialogCancel>
              <U.AlertDialogAction onClick={notice('已确认')}>
                确认移除
              </U.AlertDialogAction>
            </U.AlertDialogFooter>
          </U.AlertDialogContent>
        </U.AlertDialog>,
      ],
      [
        'Drawer',
        '底部抽屉',
        <U.Drawer>
          <U.DrawerTrigger asChild>
            <U.Button variant="outline">添加照片</U.Button>
          </U.DrawerTrigger>
          <U.DrawerContent>
            <U.DrawerHeader>
              <U.DrawerTitle>选择照片</U.DrawerTitle>
              <U.DrawerDescription>只在设备上预览文件名。</U.DrawerDescription>
            </U.DrawerHeader>
            <Photo />
            <U.DrawerFooter>
              <U.DrawerClose asChild>
                <U.Button>完成</U.Button>
              </U.DrawerClose>
            </U.DrawerFooter>
          </U.DrawerContent>
        </U.Drawer>,
      ],
      [
        'Sheet',
        '侧边面板',
        <U.Sheet>
          <U.SheetTrigger asChild>
            <U.Button variant="secondary">
              伙伴详情
              <ArrowRight />
            </U.Button>
          </U.SheetTrigger>
          <U.SheetContent>
            <U.SheetHeader>
              <U.SheetTitle>奶糖</U.SheetTitle>
              <U.SheetDescription>2 岁 · 喜欢晒太阳</U.SheetDescription>
              <U.Companion />
            </U.SheetHeader>
          </U.SheetContent>
        </U.Sheet>,
      ],
      [
        'Dropdown Menu',
        '下拉菜单',
        <U.DropdownMenu>
          <U.DropdownMenuTrigger asChild>
            <U.Button variant="outline">
              管理伙伴
              <ChevronDown />
            </U.Button>
          </U.DropdownMenuTrigger>
          <U.DropdownMenuContent>
            {['编辑资料', '分享档案', '移至归档'].map((s) => (
              <U.DropdownMenuItem key={s} onSelect={notice(s)}>
                {s}
              </U.DropdownMenuItem>
            ))}
          </U.DropdownMenuContent>
        </U.DropdownMenu>,
      ],
      [
        'Context Menu',
        '右键菜单',
        <U.ContextMenu>
          <U.ContextMenuTrigger className="grid place-items-center rounded-xl border border-dashed px-8 py-3">
            <U.Companion />
            右键或长按
          </U.ContextMenuTrigger>
          <U.ContextMenuContent>
            <U.ContextMenuItem onSelect={notice('已收藏')}>
              收藏照片
            </U.ContextMenuItem>
          </U.ContextMenuContent>
        </U.ContextMenu>,
      ],
      [
        'Hover Card',
        '悬停卡片',
        <U.HoverCard>
          <U.HoverCardTrigger asChild>
            <U.Button variant="link">@奶糖</U.Button>
          </U.HoverCardTrigger>
          <U.HoverCardContent>{avatar}橘猫 · 喜欢追光点</U.HoverCardContent>
        </U.HoverCard>,
      ],
      [
        'Popover',
        '气泡面板',
        <U.Popover>
          <U.PopoverTrigger asChild>
            <U.Button variant="outline">设置提醒</U.Button>
          </U.PopoverTrigger>
          <U.PopoverContent>
            <U.Label>
              <U.Switch />
              提前一天提醒
            </U.Label>
          </U.PopoverContent>
        </U.Popover>,
      ],
      [
        'Toast',
        '轻提示',
        <U.Button
          onClick={() =>
            U.toast('已保存到相册', {
              action: { label: '撤销', onClick: notice('已撤销') },
            })
          }
        >
          显示通知
        </U.Button>,
      ],
      [
        'Tooltip',
        '工具提示',
        <U.Tooltip>
          <U.TooltipTrigger asChild>
            <U.Toggle aria-label="喜欢">
              <Heart />
            </U.Toggle>
          </U.TooltipTrigger>
          <U.TooltipContent>喜欢这张照片</U.TooltipContent>
        </U.Tooltip>,
      ],
      [
        'Command',
        '命令面板',
        <U.Command className="h-auto border">
          <U.CommandInput placeholder="搜索操作…" />
          <U.CommandList>
            <U.CommandEmpty>没有找到操作</U.CommandEmpty>
            {['新建档案', '打开收藏', '打印预约'].map((s) => (
              <U.CommandItem key={s} onSelect={notice(s)}>
                {s}
              </U.CommandItem>
            ))}
          </U.CommandList>
        </U.Command>,
      ],
    ],
  ],
  [
    '内容与数据',
    [
      [
        'Card',
        '卡片',
        <U.Card className="w-full">
          <U.CardHeader>
            <U.CardTitle>奶糖的档案</U.CardTitle>
            <U.CardDescription>橘猫 · 2 岁</U.CardDescription>
          </U.CardHeader>
          <U.CardContent>{avatar}</U.CardContent>
        </U.Card>,
      ],
      [
        'Aspect Ratio',
        '宽高比',
        <div className="w-full overflow-hidden rounded-xl bg-accent">
          <U.AspectRatio ratio={16 / 9}>
            <U.Meadow />
          </U.AspectRatio>
        </div>,
      ],
      [
        'Carousel',
        '轮播',
        <U.Carousel className="w-[65%]" opts={{ loop: true }}>
          <U.CarouselContent>
            {[false, true].map((x) => (
              <U.CarouselItem key={String(x)}>
                <div className="aspect-video rounded-xl bg-accent">
                  <U.Meadow dog={x} />
                </div>
              </U.CarouselItem>
            ))}
          </U.CarouselContent>
          <U.CarouselPrevious />
          <U.CarouselNext />
        </U.Carousel>,
      ],
      [
        'Item',
        '列表项',
        <U.Item variant="muted" className="w-full">
          {avatar}
          <U.ItemContent>
            <U.ItemTitle>奶糖</U.ItemTitle>
            <U.ItemDescription>上次到店 6 月 12 日</U.ItemDescription>
          </U.ItemContent>
        </U.Item>,
      ],
      ['Chart', '图表', <U.ActivityChart />],
      [
        'Table',
        '表格',
        <U.Table>
          <U.TableHeader>
            <U.TableRow>
              {['伙伴', '项目', '时间'].map((x) => (
                <U.TableHead key={x}>{x}</U.TableHead>
              ))}
            </U.TableRow>
          </U.TableHeader>
          <U.TableBody>
            {rows.map((r) => (
              <U.TableRow key={r.name}>
                <U.TableCell>{r.name}</U.TableCell>
                <U.TableCell>{r.service}</U.TableCell>
                <U.TableCell>{r.time}</U.TableCell>
              </U.TableRow>
            ))}
          </U.TableBody>
        </U.Table>,
      ],
      [
        'Data Table',
        '数据表格',
        <U.DataTable
          rows={rows}
          pageSize={3}
          getKey={(r) => r.name}
          columns={[
            { key: 'name', title: '伙伴' },
            { key: 'service', title: '项目' },
            { key: 'time', title: '时间' },
          ]}
        />,
      ],
      ['Empty', '空状态', <Photo />],
      [
        'Skeleton',
        '骨架屏',
        <div className="grid w-full gap-3">
          <U.Skeleton className="size-14 rounded-full" />
          <U.Skeleton className="h-4 w-full" />
          <U.Skeleton className="h-4 w-2/3" />
        </div>,
      ],
    ],
  ],
  [
    '对话与排版',
    [
      [
        'Message',
        '消息',
        <U.Message>
          <U.MessageAvatar>
            <U.Companion />
          </U.MessageAvatar>
          <U.MessageContent>
            <U.MessageHeader>小岛助手 · 10:32</U.MessageHeader>
            洗护完成啦，来接奶糖吧！
          </U.MessageContent>
        </U.Message>,
      ],
      [
        'Bubble',
        '消息气泡',
        <U.BubbleGroup className="w-full">
          <U.Bubble align="end">
            <U.BubbleContent>今天乖不乖呀？</U.BubbleContent>
          </U.Bubble>
          <U.Bubble variant="secondary">
            <U.BubbleContent>很乖，还交到了新朋友。</U.BubbleContent>
          </U.Bubble>
        </U.BubbleGroup>,
      ],
      [
        'Attachment',
        '附件',
        <U.Attachment>
          <U.AttachmentMedia>
            <File />
          </U.AttachmentMedia>
          <U.AttachmentContent>
            <U.AttachmentTitle>奶糖的午后.png</U.AttachmentTitle>
            <U.AttachmentDescription>PNG · 1.2 MB</U.AttachmentDescription>
          </U.AttachmentContent>
        </U.Attachment>,
      ],
      [
        'Marker',
        '会话标记',
        <U.Marker variant="separator">
          <U.MarkerContent>今天 10:30</U.MarkerContent>
        </U.Marker>,
      ],
      ['Message Scroller', '消息滚动', <Chat />],
      [
        'Trace',
        '执行记录',
        <U.Trace
          steps={[
            {
              status: 'done',
              title: '读取 12 张照片',
              detail: '来自奶糖的相册',
            },
            {
              status: 'done',
              title: '合并重复照片',
              detail: '保留了 10 张照片',
            },
          ]}
        />,
      ],
      [
        'Code Block',
        '代码块',
        <U.CodeBlock
          language="JSON"
          code={JSON.stringify({ name: '奶糖', age: 2 }, null, 2)}
        />,
      ],
      [
        'Kbd',
        '键帽',
        <>
          搜索伙伴<U.Kbd>⌘</U.Kbd>
          <U.Kbd>K</U.Kbd>
        </>,
      ],
      [
        'Typography',
        '排版',
        <div>
          <U.Typography as="h2">奶糖的小岛日记</U.Typography>
          <U.Typography>今天认识了新朋友。</U.Typography>
          <U.Typography as="small">6 月 16 日 · 晴</U.Typography>
        </div>,
      ],
    ],
  ],
]
function Catalog() {
  const [search, set] = React.useState(''),
    [group, choose] = React.useState('全部')
  const filtered = boards
    .flatMap(([title, items]) =>
      group === '全部' || group === title ? items : [],
    )
    .filter(([en, cn]) =>
      (en + cn)
        .toLowerCase()
        .replaceAll(' ', '')
        .includes(search.toLowerCase().replaceAll(' ', '')),
    )
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <U.InputGroup className="w-full sm:w-52">
          <U.InputGroupAddon>
            <Search />
          </U.InputGroupAddon>
          <U.InputGroupInput
            type="search"
            aria-label="搜索组件"
            value={search}
            placeholder="搜索中英文组件名"
            onChange={(e) => set(e.target.value)}
          />
        </U.InputGroup>
        {['全部', ...boards.map(([s]) => s)].map((x) => (
          <U.Button
            size="sm"
            key={x}
            variant={group === x ? 'default' : 'ghost'}
            onClick={() => {
              choose(x)
              set('')
            }}
          >
            {x}
          </U.Button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(([en, cn, view]) => (
          <article
            id={en.replaceAll(' ', '')}
            key={en}
            className="surface flex min-h-60 flex-col scroll-mt-5"
          >
            <div className="line">
              <b>{en}</b>
              <small>{cn}</small>
            </div>
            <div className="demo mt-5 flex flex-1 flex-wrap items-center justify-center gap-3 text-sm">
              {view}
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && (
        <U.Empty>
          <U.Companion />
          没有匹配的组件
          <U.Button
            onClick={() => {
              set('')
              choose('全部')
            }}
          >
            清空筛选
          </U.Button>
        </U.Empty>
      )}
    </>
  )
}
function Nickname() {
  const [name, set] = React.useState('奶糖')
  return <U.FloatingInput label="昵称" value={name} onChange={set} />
}
export function Preview() {
  const [theme, setTheme] = React.useState<U.ThemeName>(() => {
    try {
      const t = localStorage.getItem('jp-paw') as U.ThemeName
      return Object.hasOwn(U.themes, t) ? t : 'honey'
    } catch {
      return 'honey'
    }
  })
  function choose(t: U.ThemeName) {
    setTheme(t)
    try {
      localStorage.setItem('jp-paw', t)
    } catch {}
  }
  const [motion, setMotion] = React.useState(true),
    [view, set] = React.useState(() =>
      location.hash === '#motion'
        ? 'motion'
        : location.hash === '#kit'
          ? 'kit'
          : 'app',
    )
  React.useEffect(() => {
    const sync = () =>
      set(
        location.hash === '#motion'
          ? 'motion'
          : location.hash === '#kit'
            ? 'kit'
            : 'app',
      )
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  return (
    <U.ThemeProvider theme={theme} motion={motion}>
      <U.TooltipProvider>
        <main className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-10 lg:px-14">
          <header
            data-view={view}
            className="flex flex-wrap items-center justify-between gap-5 py-7"
          >
            <div className="flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <U.Paw size={25} />
              </div>
              <div>
                <b className="text-xl">PetsUI</b>{' '}
                <a
                  href="./index.html"
                  className="ml-1 text-xs text-muted-foreground hover:underline"
                >
                  组件文档 ↗
                </a>
                <div className="text-[10px] font-bold tracking-[.2em]">
                  COMPONENT PREVIEW
                </div>
              </div>
            </div>
            <U.Tabs
              value={view}
              onValueChange={(v) => {
                set(v)
                location.hash = v
              }}
            >
              <U.TabsList className="h-11 border bg-card p-1 max-sm:[&_svg]:hidden max-sm:[&_button]:text-xs">
                <U.TabsTrigger value="app">
                  <Home />
                  应用预览
                </U.TabsTrigger>
                <U.TabsTrigger value="motion">
                  <Sparkles />
                  动效体验
                </U.TabsTrigger>
                <U.TabsTrigger value="kit">
                  <LayoutGrid />
                  组件库 · {boards.flatMap(([, items]) => items).length}
                </U.TabsTrigger>
              </U.TabsList>
            </U.Tabs>
            {view !== 'motion' && (
              <div className="line flex-wrap text-sm">
                <span className="mr-2">{U.themes[theme].name}</span>
                <U.ThemePicker value={theme} onChange={choose} />
                <U.Label className="ml-3 text-xs">
                  <U.Switch checked={motion} onCheckedChange={setMotion} />
                  动效
                </U.Label>
              </div>
            )}
          </header>
          <div hidden={view !== 'app'}>
            <U.ApplicationPreview active={view === 'app'} />
          </div>
          {view === 'motion' && (
            <MotionPreview
              motion={motion}
              setMotion={setMotion}
              theme={theme}
              choose={choose}
            />
          )}
          {view === 'kit' && <Catalog />}
          <footer className="mt-8 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
            <a href="./index.html">PetsUI · 组件文档 ↗</a>
            <span>本地预览 · 仅保存配色偏好</span>
          </footer>
        </main>
        <U.Toast />
      </U.TooltipProvider>
    </U.ThemeProvider>
  )
}
