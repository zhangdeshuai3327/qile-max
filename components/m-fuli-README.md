# mFuli 通用浮动组件

## 概述
`mFuli` 是一个通用的浮动组件，支持两种模式：
1. **抽屉式组件**：可以展开/收起的侧边抽屉，适合福利入口等交互
2. **简单浮动图片**：固定位置的可点击图片，适合入群引导等场景

## Props 配置

### 基础配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `mainImage` | String | `'everyday-pay.png'` | 主图片路径（会自动调用 $indexImg） |
| `drawerIcon` | String | `''` | 抽屉图标图片路径（可选，用于抽屉展开/收起的指示器） |
| `hasDrawer` | Boolean | `true` | 是否是抽屉式组件 |
| `width` | String | `'160rpx'` | 组件宽度 |
| `height` | String | `'150rpx'` | 组件高度 |
| `zIndex` | Number | `12` | 层级 |

### 位置配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `position` | Object | `{ bottom: '25%', right: '0', left: 'auto', top: 'auto' }` | 位置配置对象 |
| `transform` | String | `''` | CSS transform 属性（如 `'translate(-50%)'`） |

### 点击行为配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `clickType` | String | `'navigate'` | 点击类型：`'navigate'`（跳转）、`'emit'`（触发事件）、`'function'`（触发 click 事件） |
| `navigatePath` | String | `'/packageLuckybag/xiaofei/xiaofei'` | 跳转路径（`clickType='navigate'` 时使用） |
| `clickEvent` | String | `'click'` | 事件名称（`clickType='emit'` 时使用） |
| `clickData` | Object/String | `null` | 点击时传递的数据 |

### 其他配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `storageKey` | String | `'drawerOpen'` | 抽屉状态存储的 key（用于记住抽屉开关状态） |
| `customStyle` | Object | `{}` | 自定义样式对象 |

## 使用示例

### 示例 1：抽屉式福利组件（默认）

```vue
<template>
  <mFuli />
</template>
```

这是最简单的用法，会显示默认的福利抽屉组件。

### 示例 2：自定义抽屉组件

```vue
<template>
  <mFuli
    mainImage="custom-image.png"
    drawerIcon="arrow-icon.png"
    :position="{ bottom: '30%', right: '0' }"
    navigatePath="/pages/custom/custom"
    storageKey="customDrawerOpen"
  />
</template>
```

### 示例 3：简单的固定位置图片（如入群按钮）

```vue
<template>
  <mFuli
    :hasDrawer="false"
    mainImage="join-group.png"
    :position="{ bottom: '20%', right: '-120rpx' }"
    width="200rpx"
    height="172rpx"
    :zIndex="3"
    clickType="emit"
    clickEvent="openGroup"
    transform="translate(-50%)"
    @openGroup="handleOpenGroup"
  />
</template>

<script>
export default {
  methods: {
    handleOpenGroup() {
      // 处理打开入群弹窗的逻辑
      this.$refs.groupPop.open(this.groupImg)
    }
  }
}
</script>
```

### 示例 4：传递数据的点击事件

```vue
<template>
  <mFuli
    :hasDrawer="false"
    mainImage="notice.png"
    :position="{ top: '100rpx', right: '20rpx' }"
    width="100rpx"
    height="100rpx"
    clickType="emit"
    clickEvent="showNotice"
    :clickData="{ id: 123, type: 'announcement' }"
    @showNotice="handleShowNotice"
  />
</template>

<script>
export default {
  methods: {
    handleShowNotice(data) {
      console.log('Notice data:', data) // { id: 123, type: 'announcement' }
      // 处理通知逻辑
    }
  }
}
</script>
```

## 功能说明

### 抽屉模式（hasDrawer=true）

1. **初始状态**：组件收起在屏幕右侧
2. **点击左侧区域**：展开抽屉
3. **点击右侧图片区域**：执行配置的操作（跳转或触发事件）
4. **展开后再次点击**：收起抽屉
5. **状态记忆**：使用 localStorage 记住抽屉的开关状态

### 简单模式（hasDrawer=false）

1. 显示固定位置的图片
2. 点击图片执行配置的操作

## 在项目中的应用

### strangeHome.vue 中的使用

```vue
<!-- 福利抽屉组件（默认配置） -->
<mFuli />

<!-- 入群组件（简单浮动图片） -->
<mFuli
  :hasDrawer="false"
  mainImage="join-group.png"
  :position="{ bottom: '20%', right: '-120rpx' }"
  width="200rpx"
  height="172rpx"
  :zIndex="3"
  clickType="emit"
  clickEvent="openGroup"
  transform="translate(-50%)"
  @openGroup="$refs.groupPop.open(groupImg)"
/>
```

## 注意事项

1. **图片路径**：`mainImage` 会自动通过 `$indexImg()` 处理，所以只需传入相对路径
2. **position 对象**：可以设置 `top`、`bottom`、`left`、`right` 任意组合
3. **抽屉状态**：每个抽屉组件应该使用不同的 `storageKey` 以避免状态冲突
4. **层级管理**：如果有多个浮动组件，注意调整 `zIndex` 避免遮挡问题
5. **transform**：如果需要居中或其他变换效果，使用 `transform` 属性

## 扩展建议

如果需要更多功能，可以考虑添加：
- 动画效果配置
- 拖拽功能
- 自动隐藏/显示逻辑
- 更多的点击区域配置
- 徽章或未读数显示

