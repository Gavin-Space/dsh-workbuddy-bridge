<p align="center">
  <img src="icon.svg" alt="dsh-workbuddy-bridge" width="80" height="80">
</p>

<h1 align="center">dsh-workbuddy-bridge <sub>· fixed fork</sub></h1>

<div align="center">
  <p><strong>把 WorkBuddy 桌面 App 的模型接进 DSH 对话窗口</strong></p>
  <p><em>WorkBuddy desktop models in DeepSeek Harness</em></p>

  <p>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat&logo=deepseek&logoColor=white" alt="由 dsh 驱动"></a>
  </p>

  <p>
    <a href="https://github.com/dsh-plugin-lab/dsh-workbuddy-bridge/actions/workflows/ci.yml"><img src="https://github.com/dsh-plugin-lab/dsh-workbuddy-bridge/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="https://www.npmjs.com/package/dsh-workbuddy-bridge"><img src="https://img.shields.io/npm/v/dsh-workbuddy-bridge?style=flat" alt="npm"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat" alt="MIT 许可证"></a>
    <a href="https://www.npmjs.com/package/dsh-workbuddy-bridge"><img src="https://img.shields.io/badge/SLSA-Build%20L2-green?logo=slsa&style=flat" alt="SLSA Build L2"></a>
  </p>

  <p>
    各版本改动 → <a href="https://github.com/dsh-plugin-lab/dsh-workbuddy-bridge/releases">Releases</a>（与 npm 版本一一对应）
  </p>

  <p>
    <strong><a href="README.md">简体中文</a></strong> · <a href="README_en.md">English</a>
  </p>
</div>

---

## 这是衍生版

本仓是 [zlZayn/dsh-workbuddy-bridge](https://github.com/zlZayn/dsh-workbuddy-bridge) **v0.5.8** 的修改版，
并已合入上游 **v0.5.10** 的 HY4 会话提示词缓存复用（`ac83c21`，本仓版本随之标为 `0.5.10`）。
原作者版权与 MIT 许可完整保留，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
上游 v0.5.8 已自带国际版渠道身份头修复（`X-Trace-ID` + 四个 `X-Conversation-*`），本仓在其之上再补三处修复与一处静态清单同步：

| 问题 | 上游 v0.5.8 表现 | 本版 |
|---|---|---|
| 国际版版本号解析 | Windows 上读不到，目录请求 UA 回落成内置的 `5.5.2` | 从 `install-manifest.json` 读真实版本（如 `5.8.4`） |
| 国际版凭据解密 | 只认 `WorkBuddy.exe`，国际版要么找不到二进制、要么用错产品的密钥 | 自动发现国际版自己的 `WorkBuddyAI.exe`（`windows-workbuddy-ai` 策略），无需 `WORKBUDDY_ELECTRON_BIN` |
| 模型目录过期 | live 目录拉取成功后永不刷新，定价/促销变化（如 hy4 转收费）要重启才生效 | `CATALOG_TTL_SWEEPS = 180`，超时自动重拉 |
| 静态兜底清单过时 | 兜底的 CN 16 / 国际版 20 项仍是旧阵容（含已下线的 `hy3`、`hy4-preview`） | 同步到 2026-12-02 live 阵容：CN 17 项、国际版 28 项，含最新计费与推理元数据 |
| HY4 提示词缓存 | v0.5.8 每条请求新生成 `X-Conversation-ID`，缓存无法跨请求复用 | 合入上游 v0.5.10：按 DSH 会话稳定复用（`hy4std`/`hy4flash`/`hy4flash-free`，`WORKBUDDY_HY4_CACHE_AFFINITY=0` 可关） |

三处修复都在 host 半边（`src/index.ts`、`src/protocol/app-version.ts`、`src/credential/`），
**国内版请求一字节未动**；第四处仅更新静态兜底快照（`src/catalog/index.ts`），第五处来自上游 v0.5.10。细节见 [NOTICE](NOTICE)。

### 从 GitHub 直接安装

本仓**提交了构建产物 `lib/`**，因此不需要先构建：

```sh
dsh plugin --profile web add github:Gavin-Space/dsh-workbuddy-bridge
dsh web
```

Desktop 与 TUI 把 `--profile web` 换成 `desktop` / `dsh-tui`。

### 上游文档仍然适用

下面的能力说明、插件页用法、推理档位设计等均未改动，可直接沿用。惟 npm / CI / Releases
链接指向上游仓，本仓不发布 npm 包。

---

> [!NOTE]
> **凭据不出本机**：登录状态取自 WorkBuddy 桌面 App 自己的凭据文件，插件只在本机留一份加密副本；
> 浏览器半边拿不到令牌，界面里也永远不出现凭据原文。

国内版 **WorkBuddy** 与国际版 **WorkBuddy AI** 并存：装哪个 App 就出现哪个模型分组，两个都装就两组并排，
各自用自己的账号与积分。模型直接出现在 DSH 的模型选择器里，不必为它单独配一个 provider。

<p align="center">
  <img src="assets/model-picker.png" alt="WorkBuddy 模型出现在 DSH 模型选择器中" width="300">
  <br>
  <em>中文界面截图：国内版在模型选择器中自成一组，模型名后直接跟积分倍率与促销徽章；装国际版则出现「WorkBuddy AI」组。</em>
</p>

## 能力

- **开箱即用** —— 装完启用，模型分组自己出现。
- **两版隔离** —— 国内版与国际版各自分组，模型、账号、积分互不混用，只跟随各自 App 的登录状态。
- **推理档位** —— 上游声明了档位的模型直接可选；没声明的可在插件页**手动检测**。
  灯泡表示能切档位；上游已声明的模型也亮着，只是不需要检测。
  能切档位的模型会带一个**默认档位**（上游声明了就按声明，否则取 `high`），因此选择器里不再出现「Default」这一项。
  档位里的 **Off 表示「不发送档位参数」**：两个接口都不接受这个字面量，所以插件不会把它发出去；
  实际是否关闭思考由上游决定，插件不做保证。
- **积分可见** —— 每条回复下方显示本次消耗，模型选择器旁常驻剩余积分。拿不到数字时不显示。
- **模型显隐** —— 卡片「模型」标签里勾选哪些模型出现在选择器里，按登录账号分别保存。
- **图片输入** —— 多数模型可直接粘贴或拖入图片；纯文字模型会明确说明。
- **三种界面** —— Web / Desktop / TUI；仅 TUI 无手动检测。

<p align="center">
  <img src="assets/composer-row.png" alt="输入区那一行：币图标与余额、推理档位灯泡、模型名，从左到右一行" width="560">
  <br>
  <em>中文界面截图：对话窗口里每天看到的样子：币图标与余额、推理档位灯泡，再往右是模型名——都排在同一行。</em>
</p>

<p align="center">
  <img src="assets/plugin-page.png" alt="插件详情页：配置表单与两张状态卡片" width="480">
  <br>
  <em>中文界面截图：插件页：上面是配置表单，下面两张卡片各跟随自己 App 的登录状态。</em>
</p>

## 安装

前置只有一条：已安装并登录 **WorkBuddy 桌面 App**（国际版为 WorkBuddy AI App）—— 插件复用 App 的登录状态。

```sh
dsh plugin --profile web add dsh-workbuddy-bridge
dsh web
```

Desktop 与 TUI 把 `--profile web` 换成 `desktop` / `dsh-tui`（TUI 需较新版本的终端插件
`@deepseek-harness-tui/dsh-tui`，版本要求见其文档）。

也可以从源码安装：

```sh
git clone https://github.com/dsh-plugin-lab/dsh-workbuddy-bridge.git
cd dsh-workbuddy-bridge
pnpm install && pnpm build
dsh plugin --profile web add "$PWD"
```

⚠️ 上面那步 `pnpm install` 不能省：按路径挂载时依赖要由仓库自己装好（见[本地开发装法](docs/PUBLISHING.md)），
漏装则插件显示「未运行」（`ERR_MODULE_NOT_FOUND`）。

## 插件页

侧边栏 **插件（Plugins）** → 已安装 → 点 **DSH WorkBuddy Bridge**。配置区在描述下面，保存即生效：

- **登录文件路径**（国内版 / 国际版）—— 留空即用 App 自己的位置。
- **允许推理档位检测**、**使用上游声明的最大上下文窗口** —— 两个开关。

<p align="center">
  <img src="assets/models-tab.png" alt="模型标签：显隐、窗口、倍率" width="480">
  <br>
  <em>中文界面截图：「模型」标签：勾选哪些模型出现在选择器里，同时看窗口与倍率。</em>
</p>

<p align="center">
  <img src="assets/detection-tab.png" alt="检测标签：每个推理模型一行" width="300">
  <img src="assets/credits-tab.png" alt="积分标签：总余额与各套餐余量条" width="300">
  <br>
  <em>中文界面截图：左「检测」：每个推理模型一行，点按钮确认它接受哪些推理档位；右「积分」：总余额，下面是各套餐的余量条。</em>
</p>

## 为什么是手动检测

WorkBuddy 接口不保证档位信息可靠——有的模型**接受** `reasoning_effort` 却忽略未知值。
所以插件不猜：按需对单个模型发少量真实请求确认；结果只表示**上游当前接受该档位**，
不承诺它改变推理行为。已声明档位的模型跳过这一步，直接用声明值。
机制与取舍见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

<p align="center">
  <img src="assets/reasoning-levels-declared.png" alt="推理档位控件：上游已声明档位、检测按钮禁用" width="300">
  <br>
  <em>中文界面截图：已声明档位的模型：灯泡点亮、档位直接可选，检测按钮禁用。</em>
</p>

## 兼容与限制

国内版和国际版的 `hy4std`、`hy4flash`、`hy4flash-free` 默认按 DSH 会话复用提示词缓存标识。排障时，在启动宿主前设置 `WORKBUDDY_HY4_CACHE_AFFINITY=0` 可关闭此行为。

无凭据的分组不显示。宿主版本下限、平台支持、模型清单从哪来与已知缺口
→ [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)。

设计取舍 → [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)；发版流程 → [docs/PUBLISHING.md](docs/PUBLISHING.md)；
维护者文档地图 → [AGENTS.md](AGENTS.md)。

## 免责声明

- 本项目**仅供个人学习和研究使用**，仅驱动使用者自己的 WorkBuddy 账号在本机调用，请勿用于商业用途。
- 使用者需遵守 WorkBuddy 的服务条款；因使用本项目产生的任何后果，由使用者自行承担。
- 本项目与腾讯、WorkBuddy、DeepSeek 均无关联，未获其授权或认可；文中出现的名称仅用于描述兼容关系，其商标权利归各自所有。

## 致谢

- [Sliverkiss/workbuddy2api](https://github.com/Sliverkiss/workbuddy2api)（MIT）— WorkBuddy 上游协议的参照实现。
- [franksong2702/dsh-codex-connect](https://github.com/franksong2702/dsh-codex-connect)（Apache-2.0）— DSH 插件结构与 provider 注册的参照。

## 许可

[MIT](LICENSE)。

## 贡献

缺陷与需求走仓库 Issues。
