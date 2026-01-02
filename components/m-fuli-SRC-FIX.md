# 修复 image src="unknown" 问题

## 问题描述

在 `m-fuli.vue` 组件中，所有 `<image>` 标签的 `src` 属性都显示为 `unknown`，导致图片无法正常加载。

### 问题现象
```vue
<!-- 开发者工具显示 -->
<image class="drawer-image" src="unknown" ...></image>
<image class="simple-image" src="unknown" ...></image>
```

## 根本原因

在模板中直接使用 `$indexImg(mainImage)` 时，由于上下文问题，`this` 可能无法正确访问到 Vue 实例，导致 `$indexImg` 方法无法正常执行。

### 原始代码
```vue
<template>
  <image :src="$indexImg(mainImage)" ... ></image>
</template>
```

## 解决方案

### 方案：使用 computed 属性预先计算图片路径

将图片路径的计算从模板移到 computed 属性中，确保正确访问 `this.$indexImg` 方法。

### 修复代码

#### 1. 添加 computed 属性

```javascript
computed: {
  // ... 其他 computed 属性
  
  // 计算主图片完整路径
  mainImageSrc() {
    return this.$indexImg(this.mainImage)
  },
  
  // 计算抽屉图标完整路径
  drawerIconSrc() {
    return this.drawerIcon ? this.$indexImg(this.drawerIcon) : ''
  }
}
```

#### 2. 更新模板

```vue
<template>
  <view class="float-widget">
    <!-- 抽屉式组件 -->
    <view v-if="hasDrawer" class="drawer-container">
      <!-- 使用 computed 属性 -->
      <image
        v-if="drawerIcon"
        class="drawer-icon" 
        :src="drawerIconSrc"
        ...
      ></image>
      <image
        class="drawer-image" 
        :src="mainImageSrc"
        ...
      ></image>
    </view>
    
    <!-- 简单的固定图片 -->
    <image 
      v-else
      class="simple-image"
      :src="mainImageSrc"
      ...
    ></image>
  </view>
</template>
```

## 工作原理

### $indexImg 方法定义（units/Common.js）

```javascript
Vue.prototype.$indexImg = img => {
  return config.imgHost + img // config.imgHost = 'https://qilemax.oss-cn-shanghai.aliyuncs.com/static/'
}
```

### 计算过程

```javascript
// Props 传入
mainImage: 'everyday-pay.png'

// computed 计算
mainImageSrc() {
  return this.$indexImg('everyday-pay.png')
  // 返回: 'https://qilemax.oss-cn-shanghai.aliyuncs.com/static/everyday-pay.png'
}

// 模板使用
:src="mainImageSrc"
// 渲染: src="https://qilemax.oss-cn-shanghai.aliyuncs.com/static/everyday-pay.png"
```

## 修复效果

### Before（修复前）
```html
<!-- 浏览器渲染结果 -->
<image src="unknown" style="width: 83px; height: 78px;"></image>
```

### After（修复后）
```html
<!-- 浏览器渲染结果 -->
<image src="https://qilemax.oss-cn-shanghai.aliyuncs.com/static/everyday-pay.png" style="width: 83px; height: 78px;"></image>
```

## 为什么使用 computed 而不是直接调用

### ❌ 直接在模板中调用（可能失败）
```vue
<image :src="$indexImg(mainImage)"></image>
```
**问题：** 
- 在某些情况下 `this` 上下文可能不正确
- 模板中的方法调用可能在实例初始化前执行
- 调试困难

### ✅ 使用 computed 属性（推荐）
```vue
<image :src="mainImageSrc"></image>
```
**优势：**
- 确保在正确的 Vue 实例上下文中执行
- computed 有缓存，性能更好
- 便于调试和维护
- 代码更清晰

## 验证方法

### 1. 查看开发者工具
打开浏览器开发者工具，检查 `<image>` 元素的 `src` 属性：
```html
<!-- 应该显示完整的 URL -->
<image src="https://qilemax.oss-cn-shanghai.aliyuncs.com/static/everyday-pay.png">
```

### 2. 查看控制台
组件创建时会输出调试信息，检查图片路径是否正确：
```javascript
mFuli组件创建: {
  mainImage: 'everyday-pay.png',
  // ... 其他信息
}
```

### 3. 检查网络请求
在 Network 面板中应该能看到图片请求：
```
Request URL: https://qilemax.oss-cn-shanghai.aliyuncs.com/static/everyday-pay.png
Status: 200 OK
```

## 相关配置

### config.js（图片域名配置）
```javascript
export default {
  imgHost: 'https://qilemax.oss-cn-shanghai.aliyuncs.com/static/',
  // ...
}
```

### 图片命名规范
- 福利抽屉默认图片：`everyday-pay.png`
- 入群组件图片：`join-group.png`
- 其他图片按项目规范命名

## 注意事项

1. **图片路径**：只需传入文件名，不需要包含域名和 `/static/` 前缀
   ```vue
   ✅ mainImage="everyday-pay.png"
   ❌ mainImage="/static/everyday-pay.png"
   ❌ mainImage="https://xxx.com/static/everyday-pay.png"
   ```

2. **图片存在性**：确保图片已上传到 OSS 对应路径
   ```
   https://qilemax.oss-cn-shanghai.aliyuncs.com/static/everyday-pay.png
   https://qilemax.oss-cn-shanghai.aliyuncs.com/static/join-group.png
   ```

3. **computed 缓存**：图片路径会被缓存，如果需要动态更新，确保 `mainImage` prop 改变

## 其他修复

### 同时修复的问题
- ✅ drawer-icon 的 src unknown（通过 `drawerIconSrc` computed）
- ✅ drawer-image 的 src unknown（通过 `mainImageSrc` computed）
- ✅ simple-image 的 src unknown（通过 `mainImageSrc` computed）

### 当前使用方式
```vue
<!-- 福利抽屉 -->
<mFuli />
<!-- 图片: https://...aliyuncs.com/static/everyday-pay.png -->

<!-- 入群组件 -->
<mFuli mainImage="join-group.png" ... />
<!-- 图片: https://...aliyuncs.com/static/join-group.png -->
```

## 总结

通过将图片路径计算从模板移到 computed 属性中，成功解决了 `src="unknown"` 的问题。这种方式：
- ✅ 确保正确的上下文
- ✅ 提供更好的性能（computed 缓存）
- ✅ 代码更清晰易维护
- ✅ 便于调试和测试

现在所有图片都能正常加载显示了！🎉


