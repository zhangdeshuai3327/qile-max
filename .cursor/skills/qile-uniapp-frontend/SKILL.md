---
name: qile-uniapp-frontend
description: >-
  Front-end conventions for the 奇乐MAX uni-app (Vue 2) codebase: uView, mescroll,
  global mixins, navigation via _A, request layer, SCSS utilities, and subPackages.
  Use when editing .vue/.scss in this repo, adding pages or APIs, or vibe-coding UI
  and business logic for WeChat mini program / App.
---

# 奇乐 MAX · 前端 Vibe Coding

在改代码前先扫一眼本 skill，避免「通用 Vue 写法」与工程实际脱节。

## 技术栈与入口

- **框架**：uni-app（`manifest.json` / `pages.json`），**Vue 2** + **Vuex**（`main.js`、`store`）。
- **UI**：**uView 1.x**（`uni_modules/uview-ui`，`pages.json` 里 `easycom`：`u-*` → `@/uni_modules/uview-ui/...`）。优先用 `u-` 组件，勿与项目内另一份 `uview-ui/` 混用路径 unless 已有先例。
- **列表滚动**：**mescroll-uni**（`uni_modules/mescroll-uni`），页面常配合 **MescrollMixin**（已在 `units/Common.js` 全局 `Vue.mixin`）。
- **样式**：**SCSS**（`App.vue` 全局引入 `uview-ui/index.scss` + `units/style.scss`）。单位以 **rpx** 为主；`manifest.json` 中 `transformPx: false`。
- **依赖**：根目录 `package.json` 极精简，多数能力来自 HBuilderX/uni 生态；新增 npm 依赖前确认与 uni-app 构建兼容。

## 全局注入（必读）

在 `units/Common.js` 中已挂载，页面/组件里直接使用：

| 能力 | 说明 |
|------|------|
| `this._A` | 导航、toast、用户信息等工具对象（见下） |
| `this.$request` | 封装请求（`units/request.js`），业务接口统一走这里 |
| `this.$indexImg('img/xxx.png')` | CDN 静态图，前缀来自 `units/config.js` 的 `imgHost` |
| `this.$globalData` | 状态栏等（`main.js`） |
| 过滤器 `F1` | 数字展示格式化（`Common.js`） |

**路由**：用 `_A.go(path, num)`，不要手写一堆 `uni.navigateTo` unless 有特殊需求。`num`：`1` navigateTo，`2` redirectTo，`3` reLaunch，`4` switchTab，`5` 返回或兜底 Tab。

**分包路径**：子包在 `pages.json` 的 `subPackages` 里声明；跳转字符串需与 `root` + 页面 path 一致（例如 `packagexuyuan/xuyuan/xuyuan`）。

## 请求与环境

- **接口基址**：`units/config.js` 的 `host`（`env` / `base` 与测试、生产切换相关；勿在业务里硬编码域名）。
- **构建环境**：`build.config.js` 的 `env` 影响 `vue.config.js` 里 Android 网络安全配置等非前端逻辑，修改前确认团队流程。
- **支付等**：`units/request.js` 内按 `status` 分支处理 301/302/303/305 等，改接口契约时同步检查这些分支。

## 页面与文件布局

- **主包页**：`pages/strange*` 等为 Tab/首页相关。
- **功能分包**：`packageMe`、`packageShop`、`packageWarehouse` 等，新页面先确认应落在哪个 `root`，再在对应目录建页并在 `pages.json` 注册。
- **公共组件**：`components/`；部分全局组件在 `main.js` 里 `Vue.component` 注册。

## 样式与类名

- 优先复用 `units/style.scss` 里已有工具类（如 `f-c`、`f-j-c`、`container`、`fixed`、`omit` 等），再写局部 class。
- 主题色与 uView 变量：遵循 `uview-ui` 的 SCSS 变量（如 `$u-main-color`），局部覆盖用页面级 scoped 或 BEM 式命名，避免全局污染。

## 条件编译

多端差异用 uni-app 注释：`// #ifdef MP-WEIXIN`、`// #ifdef APP-PLUS`、`// #ifdef H5` 等。改支付、登录、存储、扫码前必须考虑小程序与 App 差异。

## Vibe Coding 自检清单（改完前过一遍）

1. **路径**：新页面是否已在 `pages.json`（或对应 subPackage）注册？`_A.go` 路径是否与分包 `root` 一致？
2. **请求**：是否走 `$request` + 与后端约定的字段，而非裸 `uni.request`（除非特例）？
3. **图片**：静态资源是否优先 `$indexImg('img/...')`？Tabbar 相关是否用 `$indexImg`/`BaseTabbar` 约定？
4. **列表**：下拉上拉是否与现有 `mescroll-uni` / mixin 生命周期一致，避免双请求或内存泄漏？
5. **样式**：是否破坏安全区、Tabbar 隐藏逻辑（`App.vue` `hideTabBar`）？小屏与 rpx 是否可接受？
6. **小程序**：是否用了仅 H5 可用的 API/DOM？需要否加 `#ifdef`？

## 延伸阅读（按需打开）

- uni-app 官方：`pages.json`、`manifest`、条件编译。
- uView 1.x 文档：组件 props 以当前 `uni_modules/uview-ui` 版本为准。
