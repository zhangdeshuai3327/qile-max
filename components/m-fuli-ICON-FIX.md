# drawer-icon 图片 src 为 unknown 的问题修复

## 问题描述

在组件模板中，`drawer-icon` 的 `<image>` 标签缺少 `src` 属性，导致开发者工具报告 `src="unknown"`。

```vue
<!-- 问题代码 -->
<image
  class="drawer-icon" 
  :style="{width:drawerOpen?'42rpx':'56rpx',zIndex:drawerOpen?'2':'-1'}"		  
  mode=""
></image>
```

## 问题原因

在重构组件时，忘记为 `drawer-icon` 添加图片源。这个图标是抽屉组件的装饰性元素，用于指示抽屉的展开/收起状态。

## 解决方案

### 1. 添加新的 prop：`drawerIcon`

在组件的 props 中添加了 `drawerIcon` 属性，允许用户可选地配置抽屉图标：

```javascript
// 抽屉图标图片（可选，用于抽屉展开/收起的指示器）
drawerIcon: {
  type: String,
  default: '' // 默认为空，不显示图标
}
```

### 2. 修改模板，使用 v-if 条件渲染

只有当 `drawerIcon` 有值时才渲染图标：

```vue
<image
  v-if="drawerIcon"
  class="drawer-icon" 
  :src="$indexImg(drawerIcon)"
  :style="`width: ${drawerOpen ? '42rpx' : '56rpx'}; z-index: ${drawerOpen ? '2' : '-1'};`"
  mode=""
></image>
```

## 修复效果

### Before（修复前）
```vue
<image class="drawer-icon" mode=""></image>
<!-- src 为 unknown，控制台警告 -->
```

### After（修复后）
```vue
<!-- 情况1：不传 drawerIcon（默认） -->
<mFuli />
<!-- drawer-icon 不会渲染，没有警告 -->

<!-- 情况2：传入 drawerIcon -->
<mFuli drawerIcon="arrow-icon.png" />
<!-- drawer-icon 正确渲染，src 有效 -->
```

## 使用说明

### 不需要抽屉图标（推荐，简化版）

```vue
<mFuli 
  mainImage="everyday-pay.png"
/>
<!-- drawer-icon 不会渲染 -->
```

### 需要抽屉图标

```vue
<mFuli 
  mainImage="everyday-pay.png"
  drawerIcon="arrow-right.png"
/>
<!-- drawer-icon 会显示，并根据 drawerOpen 状态改变宽度 -->
```

## 技术细节

### 图标的作用

`drawer-icon` 是一个可选的装饰性元素，特点：
- 位于主图片左侧
- `z-index: -1`（默认在背景后）或 `z-index: 2`（展开时）
- 宽度根据状态变化：收起时 56rpx，展开时 42rpx
- 通过 CSS 定位：`left: 35rpx; top: 10rpx`

### 样式说明

```scss
.drawer-icon {
  height: 72rpx;
  z-index: -1; // 默认在背景后
  position: relative;
  left: 35rpx;  // 向右偏移
  top: 10rpx;   // 向下偏移
}
```

### 为什么默认为空字符串

考虑到：
1. **简化使用**：大多数情况下不需要这个装饰性图标
2. **避免错误**：没有图标源比有错误的图标源更好
3. **灵活性**：需要时可以很容易地添加

## 当前项目中的使用

### 福利抽屉组件
```vue
<mFuli />
<!-- 不使用 drawer-icon -->
```

### 入群组件
```vue
<mFuli
  :hasDrawer="true"
  mainImage="join-group.png"
  :position="{ bottom: '20%', right: '10%' }"
  width="200rpx"
  height="172rpx"
  :zIndex="100"
  storageKey="groupDrawerOpen"
/>
<!-- 不使用 drawer-icon -->
```

## 注意事项

1. **图标是可选的**：不传 `drawerIcon` 不会影响组件功能
2. **图标路径**：如果要使用，需要传入有效的图片路径
3. **自动处理**：图片路径会通过 `$indexImg()` 自动处理
4. **条件渲染**：使用 `v-if` 而不是 `v-show`，完全不渲染无用元素

## 相关文件

- 组件文件：`components/m-fuli.vue`
- 文档文件：`components/m-fuli-README.md`
- 使用示例：`pages/strangeHome/strangeHome.vue`


