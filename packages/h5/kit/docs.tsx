import * as React from 'react'
import { createRoot } from 'react-dom/client'
import {
  Search,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Sparkles,
  LayoutGrid,
  Menu,
  X,
  Copy,
  Check,
  RotateCcw,
  Download,
  Code2,
  Palette,
} from 'lucide-react'
import * as U from './index'
import { boards } from './preview'
import { info } from './docs-info'
import { addedIcons } from './icons-040'
type NativeDocs = Record<string, {
  snippet: string; tag: string; attributes: string[][]; events: string[]
}>
const platforms = ['H5', '微信小程序', '抖音小程序']
const { examples, native, douyin } = JSON.parse(
  document.getElementById('examples')!.textContent!,
) as {
  examples: Record<string, string>
  native: NativeDocs
  douyin: NativeDocs
}
const groups = boards.map(([group, items]) => ({
  group,
  items: items.map(([en, cn, node]) => ({
    id: en.replaceAll(' ', ''),
    en,
    cn,
    node,
    group,
  })),
}))
const all = groups.flatMap((g) => g.items)
type Item = (typeof all)[number]
const iconGroups = Array.from(new Set(U.iconList.map((i) => i.category)))
const url = './paw-preview.html'
function CopyButton({ code }: { code: string }) {
  const [copied, set] = React.useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const a = document.createElement('textarea')
      a.value = code
      document.body.append(a)
      a.select()
      const ok = document.execCommand('copy')
      a.remove()
      if (!ok) {
        U.toast('请手动选中代码复制')
        return
      }
    }
    set(true)
    setTimeout(() => set(false), 1600)
  }
  return (
    <button className="dc-tool" onClick={copy}>
      {copied ? <Check /> : <Copy />}
      {copied ? '已复制' : '复制代码'}
    </button>
  )
}
function Code({ code, title }: { code: string; title: string }) {
  return (
    <div className="dc-code">
      <div>
        <span>
          <Code2 />
          {title}
        </span>
        <CopyButton code={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
function Hero() {
  return (
    <div className="dc-hero">
      <div>
        <h1>组件总览</h1>
        <p>
          H5 提供 {all.length} 个组件，微信和抖音小程序各有 {Object.keys(douyin).length} 个原生组件。
        </p>
        <a href="#guide">
          快速上手 <ArrowRight size={16} />
        </a>
      </div>
      <svg viewBox="0 0 460 180" fill="none" aria-hidden="true">
        <path
          d="M1 110C80 175 60 4 138 66S282 59 323 45Q380 25 438 42"
          stroke="#cb843b"
          strokeDasharray="5 7"
          strokeWidth="2"
          opacity=".5"
          strokeLinecap="round"
        />
        <circle cx="291" cy="120" r="103" fill="#ffda85" />
        <path d="M80 181Q130 94 208 143Q327 217 464 60V184Z" fill="#a6ddc2" />
        <path d="M144 187Q273 83 470 144V195" fill="#6bc8a3" />
        <path
          d="M92 39q0-8 12-8q9-20 27-6q19-5 24 14Z M363 81q1-9 12-11q16-24 32 0q14 0 14 11Z"
          fill="#fffefa"
        />
        <path
          d="M178 28l3 10 10 3-10 4-3 10-4-10-10-4 10-3Z M382 12l4 10 10 4-10 3-4 10-3-10-10-3 10-4Z"
          fill="#ffb026"
        />
      </svg>
      <div className="dc-art">
        {(['dog', 'cat', 'rabbit', 'heart', 'paw', 'bone'] as const).map(
          (name) => (
            <U.PetIcon
              key={name}
              name={name}
              size={88}
              animated={name === 'heart'}
            />
          ),
        )}
      </div>
    </div>
  )
}
function Tile({ item }: { item: Item }) {
  const { id } = item
  const p = (name: U.IconName, size = 32) => (
    <U.PetIcon name={name} size={size} />
  )
  function sample() {
    switch (id) {
      case 'Button':
        return <b className="dc-action">{p('paw', 19)} 立即签到</b>
      case 'ButtonGroup':
        return (
          <span className="dc-group">
            −<b>2 份</b>＋
          </span>
        )
      case 'PetIcon':
        return (
          <>
            {p('cat', 36)}
            {p('bowl', 34)}
            {p('dog', 36)}
          </>
        )
      case 'Badge':
        return (
          <>
            <b className="dc-badge">新朋友</b>
            <b className="dc-badge green">已完成</b>
          </>
        )
      case 'Avatar':
        return (
          <span className="dc-avatars">
            {(['dog', 'cat', 'rabbit'] as const).map((n) => (
              <b key={n}>{p(n, 32)}</b>
            ))}
          </span>
        )
      case 'Switch':
        return (
          <>
            <i className="dc-switch" />
            <i className="dc-switch off" />
          </>
        )
      case 'Checkbox':
        return (
          <>
            <b className="dc-check">✓</b>喂食
            <b className="dc-check off" />
            散步
          </>
        )
      case 'RadioGroup':
        return (
          <>
            <i className="dc-radio" />
            猫咪
            <i className="dc-radio off" />
            狗狗
          </>
        )
      case 'Toggle':
        return <span className="dc-action like">{p('heart', 20)} 收藏</span>
      case 'ToggleGroup':
      case 'Tabs':
        return (
          <span className="dc-group">
            <strong>日</strong> 周　月{' '}
          </span>
        )
      case 'Stepper':
        return (
          <span className="dc-group">
            −　 9　<strong>＋</strong>
          </span>
        )
      case 'MotionNumber':
        return (
          <>
            {p('heart', 24)}
            <strong style={{ fontSize: 23 }}>100</strong>
          </>
        )
      case 'Progress':
      case 'Slider':
        return (
          <div className="dc-meter">
            <b>{p(id === 'Progress' ? 'paw' : 'ball', 23)}</b>
          </div>
        )
      case 'Spinner':
        return <U.PawSpinner />
      case 'InputOTP':
        return <span className="dc-group">1　2　3　_</span>
      case 'Input':
      case 'InputGroup':
      case 'Textarea':
      case 'Select':
      case 'Combobox':
      case 'NativeSelect':
        return (
          <span className="dc-fake">
            {p(info[id].icon, 18)}{' '}
            {id.startsWith('Input') ? '宠物昵称' : '请选择…'}
          </span>
        )
      case 'Label':
        return (
          <>
            {p('paw', 16)} 宠物昵称{' '}
            <b style={{ color: 'var(--destructive)' }}>*</b>
          </>
        )
      case 'Field':
        return (
          <div>
            <b>联系电话</b>
            <span
              className="dc-fake"
              style={{ width: 140, padding: 6, marginTop: 4 }}
            >
              138 0000 0000
            </span>
          </div>
        )
      case 'Calendar':
        return (
          <div className="dc-calendar">
            <b>一　二　三　四　五</b>
            <br />
            12　13　<strong>14</strong>　15　16
          </div>
        )
      case 'DatePicker':
        return <span className="dc-fake">{p('calendar', 20)} 06 月 16 日</span>
      case 'NavigationMenu':
      case 'Menubar':
        return (
          <span className="dc-group">
            首页　服务 <ChevronDown size={14} />
          </span>
        )
      case 'Accordion':
      case 'Collapsible':
        return (
          <div className="dc-mini">
            护理须知　
            <ChevronDown size={16} />
          </div>
        )
      case 'Resizable':
      case 'Direction':
        return (
          <span className="dc-group">
            A <b>{p('transfer', 18)}</b> B
          </span>
        )
      case 'Alert':
      case 'Toast':
        return (
          <span className="dc-group">
            {p(id === 'Alert' ? 'warning' : 'success', 20)}{' '}
            {id === 'Alert' ? '请检查资料' : '已保存'}
          </span>
        )
      case 'Dialog':
      case 'AlertDialog':
      case 'Drawer':
      case 'Sheet':
        return (
          <div className="dc-window">
            <strong>{id === 'AlertDialog' ? '确认删除？' : '预约洗护'}</strong>
            <div>
              取消 <b>确定</b>
            </div>
          </div>
        )
      case 'Tooltip':
      case 'Popover':
      case 'HoverCard':
        return <span className="dc-tip">查看宠物档案</span>
      case 'Table':
      case 'DataTable':
        return (
          <div className="dc-table">
            <b>昵称　　　服务</b>
            <span>奶糖　　　洗护</span>
          </div>
        )
      case 'Empty':
        return (
          <div style={{ textAlign: 'center' }}>
            {p('pack', 35)}
            <div>暂无记录</div>
          </div>
        )
      case 'AspectRatio':
      case 'Carousel':
        return (
          <span className="dc-photo">
            {p('dog', 34)}
            {p('cat', 34)}
          </span>
        )
      case 'Message':
      case 'Bubble':
      case 'MessageScroller':
        return (
          <>
            {p('cat', 26)}
            <span className="dc-badge green">你好呀！</span>
          </>
        )
      case 'CodeBlock':
        return <code className="dc-tip">&lt;PetIcon /&gt;</code>
      case 'Chart':
        return (
          <div className="dc-bars">
            {[17, 31, 22, 46, 36, 28, 41].map((h, i) => (
              <i key={i} style={{ height: h }} />
            ))}
          </div>
        )
      case 'Skeleton':
        return (
          <div className="dc-skel">
            <i />
            <i />
            <i />
          </div>
        )
      case 'Separator':
        return (
          <div
            style={{ width: '65%', height: 2, background: 'var(--border)' }}
          />
        )
      case 'Kbd':
        return <span className="dc-group">⌘　K</span>
      case 'Typography':
        return <strong style={{ fontSize: 30 }}>Aa 字</strong>
      case 'Pagination':
        return (
          <span className="dc-group">
            ‹　<strong>1</strong> 2　3　›
          </span>
        )
      case 'Breadcrumb':
        return (
          <>
            首页 <ChevronRight size={14} /> 宠物档案
          </>
        )
      default:
        return (
          <div className="dc-mini">
            {p(info[id].icon, 30)}
            <div>
              <i />
              <i />
            </div>
          </div>
        )
    }
  }
  return (
    <a className="dc-tile" href={'#' + id}>
      <div>
        <strong>{item.cn}</strong>
        <span>{item.en}</span>
        <ArrowUpRight size={16} />
      </div>
      <div aria-hidden="true">{sample()}</div>
    </a>
  )
}
function Segment({
  value,
  items,
  change,
}: {
  value: string
  items: string[]
  change: (v: string) => void
}) {
  return (
    <div className="dc-seg">
      {items.map((t) => (
        <button key={t} aria-pressed={t === value} onClick={() => change(t)}>
          {t}
        </button>
      ))}
    </div>
  )
}
function Detail({ item, filter }: { item: Item; filter: string }) {
  const { id, cn, en, node } = item
  const [key, reload] = React.useState(0),
    [tab, change] = React.useState(native[id] && filter !== '全部组件' ? filter : 'H5')
  const isDy = tab === '抖音小程序',
    api = isDy ? douyin[id] : native[id],
    isNative = tab !== 'H5',
    idx = all.indexOf(item)
  return (
    <article className="dc-detail">
      <div className="dc-crumb">
        <a href="#overview">组件总览</a>
        <ChevronRight />
        {item.group}
      </div>
      <h1>
        {cn} <small>{en}</small>
      </h1>
      <p>{info[id].desc}</p>
      {id === 'PetIcon' && (
        <a className="dc-link" href="#icons">
          浏览全部图标 <ArrowRight size={16} />
        </a>
      )}
      <div className="dc-head">
        <h2>交互示例</h2>
        <button className="dc-tool" onClick={() => reload((k) => k + 1)}>
          <RotateCcw />
          重置示例
        </button>
      </div>
      <div className="dc-live">
        <div className="demo" key={key}>
          {node}
        </div>
      </div>
      <div className="dc-head">
        <h2>使用代码</h2>
        {api ? (
          <Segment items={platforms} value={tab} change={change} />
        ) : (
          <small>仅 H5</small>
        )}
      </div>
      {isNative && (
        <>
          <p>上方演示运行在 H5。下方代码取自
            <a className="dc-link" href={'https://github.com/ArchyInk/petsUI/tree/main/examples/' + (isDy ? 'douyin' : 'wechat') + '/pages/motion'}>{tab}预览页</a>，数据和事件处理函数见同目录的 index.js。
          </p>
          <p>{isDy ? '安装 @petsui/douyin ≥ 0.4.4，在抖音开发者工具执行「构建 npm」。' : '在微信开发者工具中构建 npm。'}在页面 JSON 中注册组件。</p>
          <Code title="页面 JSON" code={JSON.stringify({usingComponents: {
            ['jp-' + api.tag]: isDy ? 'ext://@petsui/douyin/' + api.tag : '@petsui/wechat/' + api.tag + '/index'
          }}, null, 2)} />
        </>
      )}
      <Code
        title={isDy ? 'TTML' : isNative ? 'WXML' : 'React · TSX'}
        code={isNative ? api.snippet : examples[id]}
      />
      <h2>{isNative ? '原生属性' : '常用 API'}</h2>
      <table>
        <thead>
          <tr>
            <th>属性</th>
            <th>{isNative ? '类型' : '说明'}</th>
            {isNative && <th>默认值</th>}
          </tr>
        </thead>
        <tbody>
          {(isNative ? api.attributes : info[id].props).map(([k, v, d]) => (
            <tr key={k}>
              <td>
                <code>{k}</code>
              </td>
              <td>{v}</td>
              {isNative && <td>{d}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {isNative && api.events.length > 0 && (
        <p>事件　{api.events.map((e) => (isDy ? 'bind' : 'bind:') + e).join('　')}</p>
      )}
      <div className="dc-next">
        {idx > 0 && <a href={'#' + all[idx - 1].id}>← {all[idx - 1].cn}</a>}
        {idx < all.length - 1 && (
          <a href={'#' + all[idx + 1].id}>{all[idx + 1].cn} →</a>
        )}
      </div>
    </article>
  )
}
function Library({ query, group }: { query: string; group: string }) {
  const [style, setStyle] = React.useState('标准线条'),
    [color, setColor] = React.useState('多色'),
    [size, setSize] = React.useState(36),
    [motion, setMotion] = React.useState(true)
  const [menuOpen, setMenuOpen] = React.useState(true)
  const [onlyNew, setOnlyNew] = React.useState(false)
  const [selected, select] = React.useState<U.IconName>('cat')
  const [platform, setPlatform] = React.useState('H5')
  const variant =
      style === '标准线条' ? 'standard' : style === '细线条' ? 'thin' : 'solid',
    mono = color === '单色'
  const props = { variant: variant as U.IconVariant, mono }
  const icons = U.iconList.filter(
    (i) =>
      (!group || group === i.category) &&
      (!onlyNew || addedIcons.has(i.code)) &&
      (i.code + i.name + i.category + i.action + (i.code === 'menu-fold' ? '收起菜单折叠菜单菜单收缩' : i.code === 'menu-unfold' ? '展开菜单' : '')).includes(query),
  )
  const current = icons.find((i) => i.code === selected) ?? icons[0]
  const isWeb = platform === 'H5'
  const code = current
    ? (isWeb ? '<PetIcon' : '<jp-icon') +
      ' name="' +
      current.code +
      '" size="' +
      size +
      '" variant="' +
      variant +
      '"' +
      (mono ? ' mono' : '') +
      (motion ? ' animated' : '') +
      ' />'
    : ''
  const snippet = isWeb
    ? code.replace('size="' + size + '"', 'size={' + size + '}')
    : platform === '抖音小程序'
      ? code.replace('size="' + size + '"', 'size="{{' + size + '}}"').replace(/ (mono|animated)(?= )/g, ' $1="{{true}}"')
      : code
  return (
    <>
      <h1>图标库</h1>
      <p>
        {iconGroups.length} 个分类，{U.iconList.length} 个原创图标，三种造型与两套配色。选择图标查看动效、复制代码或下载
        SVG。
      </p>
      <div className="dc-options">
        <Segment items={['全部版本', '仅看新增']} value={onlyNew ? '仅看新增' : '全部版本'}
          change={v => setOnlyNew(v === '仅看新增')} />
        <span aria-live="polite">0.4.0 新增 {addedIcons.size} 个 · 当前显示 {icons.length} 个</span>
      </div>
      <details className="dc-menu-demo">
        <summary>菜单与侧栏 · 展开与收起</summary>
        <p>图标提示下一步操作。点击下方按钮，体验左侧菜单的两种状态。</p>
        <button aria-controls="demo-nav" aria-expanded={menuOpen}
          onClick={() => setMenuOpen(v => !v)}>
          <U.PetIcon name={menuOpen ? 'menu-fold' : 'menu-unfold'} {...props} size={20} />
          {menuOpen ? '收起菜单' : '展开菜单'}
        </button>
        <div id="demo-nav" hidden={!menuOpen}>首页　订单　库存</div>
        <p><code>{isWeb ? `<PetIcon name={open ? 'menu-fold' : 'menu-unfold'} />` : `<jp-icon name="{{open ? 'menu-fold' : 'menu-unfold'}}" />`}</code></p>
        <p>右栏使用 panel-right-open 和 panel-right-close，子菜单使用 tree-expand 和 tree-collapse。全部分组使用 expand-all 和 collapse-all。</p>
      </details>
      <div className="dc-options">
        <Segment
          items={['标准线条', '细线条', '无线条']}
          value={style}
          change={setStyle}
        />
        <Segment items={['多色', '单色']} value={color} change={setColor} />
        <label>
          尺寸{' '}
          <input
            type="range"
            min="16"
            max="56"
            step="2"
            value={size}
            onChange={(e) => setSize(+e.target.value)}
          />
          {size}px
        </label>
        <U.Label>
          <U.Switch checked={motion} onCheckedChange={setMotion} />
          动效
        </U.Label>
      </div>
      {current ? (
        <>
          <div className="dc-inspect">
            <div className="dc-artbox">
              <U.PetIcon
                name={current.code}
                {...props}
                animated={motion}
                size={74}
              />
            </div>
            <div>
              <strong>
                {current.name} · {current.code}
              </strong>
              <p>{current.action}</p>
              <a
                className="dc-link"
                download={current.code + '.svg'}
                href={
                  'data:image/svg+xml;charset=utf-8,' +
                  encodeURIComponent(
                    U.iconSvg({
                      ...props,
                      name: current.code,
                      animated: motion,
                    }),
                  )
                }
              >
                <Download size={15} />
                下载 SVG
              </a>
            </div>
            <div>
              <Segment
                value={platform}
                change={setPlatform}
                items={platforms}
              />
              <CopyButton code={snippet} />
              <code>{snippet}</code>
              {!isWeb && <small>页面注册 jp-icon → {platform === '抖音小程序' ? 'ext://@petsui/douyin/icon' : '@petsui/wechat/icon/index'}。小程序使用静态图形与原生弹跳动效。</small>}
            </div>
          </div>
          {iconGroups.map((c) => {
            const matches = icons.filter((i) => i.category === c)
            return matches.length ? (
              <section key={c}>
                <h2>
                  {c} <small>{matches.length}</small>
                </h2>
                <div className="dc-icons">
                  {matches.map((i) => (
                    <button
                      title={i.code}
                      key={i.code}
                      aria-pressed={current.code === i.code}
                      onClick={() => {
                        select(i.code)
                        if (innerWidth < 1150)
                          document
                            .querySelector('.dc-inspect')
                            ?.scrollIntoView({ block: 'nearest' })
                      }}
                    >
                      <U.PetIcon {...props} name={i.code} size={size} />
                      {i.name}
                    </button>
                  ))}
                </div>
              </section>
            ) : null
          })}
        </>
      ) : (
        <p>没有匹配的图标，请尝试其他关键词或分类。</p>
      )}
    </>
  )
}
function SkillGuide({ theme }: { theme: U.ThemeName }) {
  const [target, setTarget] = React.useState('微信小程序')
  const [task, setTask] = React.useState('做一个喂食设置页，支持调整每份克数和保存设置')
  const prompt = `使用 $petsui 为${target}${task.trim() || '实现当前需求'}。\n使用${U.themes[theme].name}主题（${theme}），支持减少动效。\n先查项目已安装版本的组件和事件，再实现交互并验证状态更新。`
  return (
    <article className="dc-detail dc-skill">
      <h1>PetsUI Skill</h1>
      <p>让 AI 按项目安装的版本查找组件、图标和事件。Skill 只在开发时使用，应用运行时无需加载。</p>
      <h2>1　安装到项目</h2>
      <p>在项目根目录运行下面的命令。已有组件库的项目可以直接安装 Skill。新项目先按<a href="#guide">快速上手</a>安装所需的 npm 包。</p>
      <Code title="Codex · 项目级安装" code="npx skills add ArchyInk/petsUI --skill petsui -a codex" />
      <p>也可以将<a href="https://github.com/ArchyInk/petsUI/tree/main/skills/petsui">完整技能目录</a>复制到项目的 <code>.agents/skills/petsui/</code>。安装后在新对话中输入 <code>$petsui</code> 调用。</p>
      <h2>2　生成任务提示词</h2>
      <p>选择目标平台，填写需求。切换页面顶部的主题，提示词也会同步更新。</p>
      <div className="dc-options">
        <Segment items={['微信小程序', '抖音小程序', 'React H5', '三端']} value={target} change={setTarget} />
      </div>
      <label>页面需求
        <textarea rows={2} value={task} onChange={e => setTask(e.target.value)} />
      </label>
      <Code title="复制到 AI 对话" code={prompt} />
      <h2>3　核对本地接口</h2>
      <p>在已安装组件包的目录执行对应命令。省略末尾的组件名会列出可查询的示例。小程序结果包含注册路径、属性和事件，H5 返回 React 示例。</p>
      <Code title="微信小程序" code="node .agents/skills/petsui/scripts/lookup.cjs wechat stepper" />
      <Code title="抖音小程序" code="node .agents/skills/petsui/scripts/lookup.cjs douyin stepper" />
      <Code title="React H5" code="node .agents/skills/petsui/scripts/lookup.cjs h5 Dialog" />
      <Code title="图标" code="node .agents/skills/petsui/scripts/lookup.cjs icons cat" />
    </article>
  )
}

function Guide() {
  return (
    <article className="dc-detail">
      <h1>快速上手</h1>
      <p className="dc-skill-link"><a href="#skill">使用 PetsUI Skill 辅助开发 →</a></p>
      <p>
        PetsUI 为 React H5、微信小程序和抖音小程序提供统一的组件、主题与动效。H5 使用本地维护的 shadcn/ui
        源码，两种小程序都使用原生自定义组件。
      </p>
      <h2>1　H5 接入</h2>
      <Code title="Shell" code="npm install @petsui/h5" />
      <p>
        在 React 项目入口引入样式，使用
        ThemeProvider 同步弹窗和页面配色。
      </p>
      <Code
        title="React · TSX"
        code={`import '@petsui/h5/kit.css'
import { Button, PetIcon, ThemeProvider, Toast, TooltipProvider, toast } from '@petsui/h5/kit'

export function App() {
  return <ThemeProvider theme="honey">
    <TooltipProvider>
      <Button onClick={() => toast('已签到')}>
        <PetIcon name="paw" size={20} /> 签到
      </Button>
      <Toast />
    </TooltipProvider>
  </ThemeProvider>
}`}
      />
      <h2>2　微信小程序接入</h2>
      <Code title="Shell" code="npm install @petsui/wechat" />
      <p>
        在微信开发者工具中选择「工具 → 构建 npm」，然后在页面 JSON 中注册组件。
      </p>
      <Code
        title="页面 JSON"
        code={JSON.stringify(
          {
            usingComponents: {
              'jp-icon': '@petsui/wechat/icon/index',
              'jp-button': '@petsui/wechat/button/index',
            },
          },
          null,
          2,
        )}
      />
      <Code
        title="WXML"
        code={
          '<jp-icon name="cat" size="32" animated />\n<jp-button theme="honey" paw>签到</jp-button>'
        }
      />
      <h2>3　抖音小程序接入</h2>
      <p>在小程序源码根目录（app.json 所在目录）安装运行依赖。原生 npm 组件导出从 0.4.4 开始支持。</p>
      <Code title="Shell" code="npm install @petsui/douyin@^0.4.4" />
      <p>在抖音开发者工具中执行「构建 npm」，确认生成 miniprogram_npm。升级依赖后重新构建。</p>
      <p>在页面 JSON 的 usingComponents 中用 ext:// 加包名和组件别名注册。保留已有注册项，别名后无需加 /index。</p>
      <Code title="页面 JSON" code={JSON.stringify({usingComponents: {
        'jp-icon': 'ext://@petsui/douyin/icon', 'jp-stepper': 'ext://@petsui/douyin/stepper'
      }}, null, 2)} />
      <Code title="TTML" code={'<jp-icon name="cat" size="{{32}}" animated="{{true}}" />\n<jp-stepper theme="mint" value="{{count}}" bindchange="onCount" />'} />
      <Code title="页面 JS" code={'Page({\n  data: { count: 1 },\n  onCount(e) {\n    this.setData({ count: e.detail.value })\n  }\n})'} />
      <p>点击加减按钮后，页面通过 bindchange 接收数量，再用 setData 更新组件的 value。</p>
      <h2>4　独立图标包</h2>
      <Code title="Shell" code="npm install @petsui/icons" />
      <p>
        PetsUI 的 H5 组件库已包含图标样式。微信小程序可单独注册 @petsui/icons/icon/index。
      </p>
      <Code
        title="React · TSX"
        code={
          "import '@petsui/icons/style.css'\nimport { PetIcon } from '@petsui/icons'\n\nexport const Cat = () => <PetIcon name=\"cat\" animated />"
        }
      />
      <Code
        title="SVG"
        code={
          "import { iconSvg } from '@petsui/icons/svg'\nconst svg = iconSvg({ name: 'cat', variant: 'thin' })"
        }
      />
      <h2>从源码运行预览</h2>
      <p>在 PetsUI 仓库根目录执行以下命令。打开 docs/index.html 查看文档，用微信开发者工具导入仓库根目录，或用抖音开发者工具导入 examples/douyin。两个小程序的预览入口均为 pages/motion/index。</p>
      <Code title="Shell" code={'npm ci\nnpm run build'} />
      <h2>主题与动效</h2>
      <p>
        点击顶部调色板试用主题。H5 的 ThemeProvider 使用 motion={'{false}'}{' '}
        减少动效，小程序可设置 reduced。图标动画在 H5 播放原始
        SVG，在小程序端使用统一的轻弹动效。
      </p>
      {Object.entries(U.themes).map(([key, t]) => (
        <div className="dc-theme" key={key}>
          <b>{t.name}</b>
          <code>{key}</code>
          {[t.primary, t.accent, t.extra, t.ink].map((c) => (
            <span key={c} style={{ background: c }} />
          ))}
        </div>
      ))}
    </article>
  )
}
function App() {
  const [route, go] = React.useState(location.hash.slice(1) || 'overview'),
    [q, setQ] = React.useState(''),
    [group, pick] = React.useState(''),
    [filter, choose] = React.useState('全部组件'),
    [menu, open] = React.useState(false)
  const [theme, setTheme] = React.useState<U.ThemeName>(() => {
    try {
      const s = localStorage.getItem('jp-paw') as U.ThemeName
      return Object.hasOwn(U.themes, s) ? s : 'honey'
    } catch {
      return 'honey'
    }
  })
  const search = React.useRef<HTMLInputElement>(null)
  const icons = route === 'icons',
    guide = route === 'guide',
    skill = route === 'skill',
    item = all.find((a) => a.id === route),
    qa = q.toLowerCase().trim(),
    overview = !icons && !guide && !skill && !item
  const filtered = groups
    .map((g) => ({
      ...g,
      items: g.items.filter(
        (i) =>
          (i.id + i.en + i.cn).toLowerCase().includes(qa) &&
          (filter === '全部组件' || (filter === '抖音小程序' ? douyin : native)[i.id]),
      ),
    }))
    .filter((g) => g.items.length)
  React.useEffect(() => {
    const change = () => {
      go(location.hash.slice(1) || 'overview')
      setQ('')
      pick('')
      open(false)
      window.scrollTo(0, 0)
    }
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        search.current?.focus()
      }
      if (e.key === 'Escape') {
        setQ('')
        open(false)
        search.current?.blur()
      }
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('keydown', key)
    }
  }, [])
  React.useEffect(() => {
    document.title =
      (item?.cn ?? (icons ? '图标库' : guide ? '快速上手' : skill ? 'AI Skill' : '组件总览')) +
      ' · PetsUI'
    document
      .querySelector('.dc-side [aria-current=page]')
      ?.scrollIntoView({ block: 'nearest' })
  }, [route])
  function reset() {
    setQ('')
    pick('')
    choose('全部组件')
    open(false)
    window.scrollTo(0, 0)
  }
  return (
    <U.ThemeProvider theme={theme}>
      <U.TooltipProvider>
        <div className="dc">
          <header className="dc-top">
            <button
              className="dc-mobile"
              aria-label="打开目录"
              onClick={() => open(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
            <a className="dc-logo" href="#overview" onClick={reset}>
              <U.PetIcon name="cat" size={35} />
              <strong>
                Pets<span>UI</span>
              </strong>
            </a>
            <div className="dc-search">
              <Search size={17} />
              <input
                ref={search}
                value={q}
                placeholder={icons ? '搜索图标、分类或英文名' : '搜索组件…'}
                aria-label="搜索"
                onChange={(e) => {
                  setQ(e.target.value)
                  open(false)
                  window.scrollTo(0, 0)
                  if (icons) pick('')
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !icons && filtered.length) {
                    location.hash = filtered[0].items[0].id
                    setQ('')
                  }
                }}
              />
              {q ? (
                <button onClick={() => setQ('')}>
                  <X size={16} />
                </button>
              ) : (
                <kbd>Ctrl K</kbd>
              )}
            </div>
            <nav>
              <a
                className={!icons && !guide && !skill ? 'active' : ''}
                href="#overview"
                onClick={reset}
              >
                组件
              </a>
              <a
                className={icons ? 'active' : ''}
                href="#icons"
                onClick={reset}
              >
                图标库
              </a>
              <a href={url + '#motion'}>
                动效体验
                <ArrowUpRight />
              </a>
              <a href={url}>
                应用预览
                <ArrowUpRight />
              </a>
            </nav>
            <details className="dc-picker">
              <summary aria-label="切换主题">
                <Palette size={18} />
                <span>{U.themes[theme].name}</span>
                <ChevronDown size={14} />
              </summary>
              <div>
                <U.ThemePicker
                  value={theme}
                  onChange={(t) => {
                    setTheme(t)
                    try {
                      localStorage.setItem('jp-paw', t)
                    } catch {}
                    document
                      .querySelector('.dc-picker')
                      ?.removeAttribute('open')
                  }}
                />
              </div>
            </details>
          </header>
          {menu && (
            <button
              className="dc-shade"
              aria-label="关闭目录"
              onClick={() => open(false)}
            />
          )}
          <aside
            className="dc-side"
            data-open={menu}
            onClick={(e) => {
              if ((e.target as Element).closest('a')) open(false)
            }}
          >
            <div className="dc-mobilelinks">
              <a href="#icons">图标库</a>
              <a href={url + '#motion'}>动效体验 ↗</a>
              <a href={url}>应用预览 ↗</a>
            </div>
            <a
              aria-current={overview ? 'page' : undefined}
              href="#overview"
              onClick={reset}
            >
              <LayoutGrid />
              组件总览
            </a>
            <a aria-current={guide ? 'page' : undefined} href="#guide">
              <BookOpen />
              快速上手
            </a>
            <a aria-current={skill ? 'page' : undefined} href="#skill">
              <Sparkles />
              AI Skill
            </a>
            {icons ? (
              <>
                <h4>图标分类</h4>
                {['', ...iconGroups].map((c) => (
                  <button
                    key={c}
                    aria-current={group === c ? 'page' : undefined}
                    onClick={() => {
                      pick(c)
                      setQ('')
                      open(false)
                      window.scrollTo(0, 0)
                    }}
                  >
                    {c || '全部图标'}
                  </button>
                ))}
              </>
            ) : (
              filtered.map((g) => (
                <details open key={g.group}>
                  <summary>
                    {g.group}
                    <ChevronDown size={14} />
                  </summary>
                  {g.items.map((i) => (
                    <a
                      href={'#' + i.id}
                      aria-current={item === i ? 'page' : undefined}
                      key={i.id}
                      onClick={() => {
                        setQ('')
                        window.scrollTo(0, 0)
                      }}
                    >
                      {i.cn}
                      <small>{i.en}</small>
                    </a>
                  ))}
                </details>
              ))
            )}
          </aside>
          <main className="dc-main">
            {icons ? (
              <Library query={qa} group={group} />
            ) : q || overview ? (
              <>
                {!q && <Hero />}
                <div className="dc-head">
                  <h2>
                    {q ? '搜索结果' : '全部组件'}{' '}
                    <small>{filtered.flatMap((g) => g.items).length}</small>
                  </h2>
                  <Segment
                    items={['全部组件', '微信小程序', '抖音小程序']}
                    value={filter}
                    change={choose}
                  />
                </div>
                {filtered.map((g) => (
                  <section className="dc-section" key={g.group}>
                    <h3>
                      {g.group}
                      <small>{g.items.length}</small>
                    </h3>
                    <div className="dc-grid">
                      {g.items.map((i) => (
                        <Tile key={i.id} item={i} />
                      ))}
                    </div>
                  </section>
                ))}
                {!filtered.length && (
                  <div className="dc-empty">
                    <U.PetIcon name="search" size={58} />
                    <p>没有匹配的组件</p>
                    <U.Button onClick={reset}>清空筛选</U.Button>
                  </div>
                )}
              </>
            ) : guide ? (
              <Guide />
            ) : skill ? (
              <SkillGuide theme={theme} />
            ) : (
              item && <Detail filter={filter} item={item} key={item.id} />
            )}
          </main>
        </div>
        <U.Toast />
      </U.TooltipProvider>
    </U.ThemeProvider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
