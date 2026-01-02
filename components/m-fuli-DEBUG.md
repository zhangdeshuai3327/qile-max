# mFuli 组件显示问题排查与修复

## 修复的问题

### 1. **移除了 overflow: hidden**
**问题**：`overflow: hidden` 会裁剪掉超出容器的内容，导致组件不可见。
**解决**：移除该样式，让内容正常显示。

### 2. **修复重复的 z-index**
**问题**：computed 中重复添加了两次 z-index。
**解决**：只在第一行添加一次。

### 3. **调整入群组件位置**
**问题**：
- `right: '-120rpx'` 负值导致组件在屏幕外
- `transform: translate(-50%)` 进一步向左移动
- `zIndex: 3` 太低可能被遮挡

**解决**：
```vue
<!-- 修改前 -->
:position="{ bottom: '20%', right: '-120rpx' }"
:zIndex="3"
transform="translate(-50%)"

<!-- 修改后 -->
:position="{ bottom: '20%', right: '0' }"
:zIndex="100"
<!-- 移除 transform -->
```

### 4. **添加调试信息**
在 created 生命周期中添加 console.log，方便查看组件配置。

### 5. **样式优化**
- 移除 `display: inline-block`（可能导致定位问题）
- 移除 `overflow: hidden`（防止内容被裁剪）
- 添加 `min-width` 和 `min-height` 确保容器有最小尺寸

## 当前配置

### 福利抽屉组件（默认配置）
```vue
<mFuli />
```
- 位置：`bottom: 25%, right: 0`
- 尺寸：`160rpx x 150rpx`
- 层级：`z-index: 100`
- 抽屉模式：开启

### 入群组件（自定义配置）
```vue
<mFuli
  :hasDrawer="true"
  mainImage="join-group.png"
  :position="{ bottom: '20%', right: '0' }"
  width="200rpx"
  height="172rpx"
  :zIndex="100"
  clickType="emit"
  clickEvent="openGroup"
  storageKey="groupDrawerOpen"
  @openGroup="$refs.groupPop.open(groupImg)"
/>
```
- 位置：`bottom: 20%, right: 0`（靠右显示）
- 尺寸：`200rpx x 172rpx`
- 层级：`z-index: 100`
- 抽屉模式：开启
- 独立存储key：`groupDrawerOpen`

## 调试方法

### 1. 查看控制台
打开控制台，应该能看到两条调试信息：
```
mFuli组件创建: { mainImage: 'everyday-pay.png', position: {...}, ... }
mFuli组件创建: { mainImage: 'join-group.png', position: {...}, ... }
```

### 2. 检查生成的样式
控制台会输出完整的样式字符串，例如：
```
style: "position: fixed; z-index: 100; bottom: 25%; right: 0;"
```

### 3. 检查元素是否存在
在页面上应该能看到两个浮动组件：
- 右侧中下位置：福利抽屉（everyday-pay.png）
- 右侧稍下位置：入群按钮（join-group.png）

## 可能的问题排查

如果组件仍然不可见：

### 1. 检查图片路径
确认 `$indexImg()` 方法能正确返回图片路径：
```javascript
console.log(this.$indexImg('everyday-pay.png'))
console.log(this.$indexImg('join-group.png'))
```

### 2. 检查层级
确认没有其他元素的 z-index 超过 100。

### 3. 检查父容器
确认父容器没有 `overflow: hidden` 或其他裁剪样式。

### 4. 检查透明度
确认组件或父元素没有设置 `opacity: 0` 或 `visibility: hidden`。

### 5. 尝试修改位置
临时修改为更明显的位置测试：
```vue
<mFuli :position="{ top: '100rpx', right: '20rpx' }" />
```

## 样式说明

### 生成的样式字符串格式
```
position: fixed; z-index: 100; bottom: 25%; right: 0;
```

注意：
- 每个属性之间有空格
- 使用分号分隔
- z-index 在最前面确保优先级

### 抽屉式组件的变换
- 默认状态：`transform: translateX(0)`
- 展开状态：`transform: translateX(90rpx)`

## 下一步

1. 刷新页面查看效果
2. 查看控制台的调试信息
3. 点击组件测试交互
4. 如果正常显示，可以移除 created 中的 console.log

## 常见调整

### 调整位置到屏幕边缘
```vue
<!-- 紧贴右边 -->
:position="{ bottom: '25%', right: '0' }"

<!-- 稍微偏移 -->
:position="{ bottom: '25%', right: '20rpx' }"

<!-- 伸出屏幕外（需要点击区域） -->
:position="{ bottom: '25%', right: '-80rpx' }"
```

### 调整层级
```vue
<!-- 较低层级 -->
:zIndex="10"

<!-- 中等层级 -->
:zIndex="100"

<!-- 高层级 -->
:zIndex="9999"
```


