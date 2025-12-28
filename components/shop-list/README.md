# 商品列表组件使用文档

## 组件说明

本目录包含两个通用的商品展示组件：

- **ShopItem.vue**: 商品项组件
- **ShopList.vue**: 商品列表组件

这两个组件从原有的重复代码中抽离出来，支持多种显示模式和差异化配置。

---

## ShopItem 商品项组件

### 基本用法

```vue
<ShopItem
  :item="itemData"
  mode="home"
  :user-info="userInfo"
  current-type="无限赏"
  price-style="home"
  @click="handleClick"
/>
```

### Props 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| item | Object | {} | 商品数据对象（必填） |
| mode | String | 'home' | 显示模式：`'home'` 首页 \| `'shop'` 商城 \| `'search'` 搜索 \| `'more'` 更多列表 |
| userInfo | Object | {} | 用户信息对象，用于判断新人折扣 |
| currentType | String | '' | 当前商品类型标题（如"无限赏"、"一番赏"），用于判断是否显示折扣 |
| priceStyle | String | 'normal' | 价格显示样式：`'home'` 首页样式（带背景） \| `'normal'` 普通样式 |
| customClass | String | '' | 自定义 CSS 类名 |

### Events 事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| click | item (商品对象) | 商品项被点击时触发 |

### item 数据结构

```javascript
{
  id: Number,           // 商品ID
  imgurl: String,       // 商品图片URL
  title: String,        // 商品标题
  price: Number,        // 商品价格
  discount: Number,     // 折扣（0-10，如 8 表示 8折）
  count1: Number,       // 标签1数量（显示一番赏图标）
  count2: Number,       // 标签2数量（显示无限赏图标）
  is_ys: Number,        // 商城模式标签（1或2）
  // ... 其他字段
}
```

---

## ShopList 商品列表组件

### 基本用法

```vue
<ShopList
  :list="shopList"
  mode="home"
  :user-info="userInfo"
  current-type="无限赏"
  price-style="home"
  @item-click="handleItemClick"
/>
```

### Props 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| list | Array | [] | 商品列表数据（必填） |
| mode | String | 'home' | 显示模式，同 ShopItem |
| userInfo | Object | {} | 用户信息对象 |
| currentType | String | '' | 当前商品类型标题 |
| priceStyle | String | 'normal' | 价格显示样式 |
| customClass | String | '' | 列表容器自定义类名 |
| itemClass | String | '' | 商品项自定义类名 |

### Events 事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| item-click | item (商品对象) | 商品项被点击时触发 |

---

## 显示模式说明

### 1. home 模式（首页）

- 瀑布流布局（column-count: 2）
- 显示新人折扣标签
- 价格带渐变背景
- 白色卡片，带阴影效果

**适用页面**: `pages/strangeHome/strangeHome`

```vue
<ShopList
  :list="shopList"
  mode="home"
  :user-info="user_info"
  :current-type="navOne[navOneIndex].title"
  price-style="home"
  @item-click="goPath"
/>
```

### 2. shop 模式（商城）

- Flex 布局，两列显示
- 不显示新人折扣
- 使用 `is_ys` 字段显示标签
- 普通价格样式

**适用页面**: `pages/strangeShop/strangeShop`

```vue
<ShopList
  :list="shopList"
  mode="shop"
  @item-click="handleItemClick"
/>
```

### 3. search 模式（搜索）

- Flex 布局，两列显示
- 显示新人折扣（如果符合条件）
- 使用 `count1/count2` 字段显示标签
- 普通价格样式

**适用页面**: `pages/strangeHome/homeSearch/homeSearch`

```vue
<ShopList
  :list="list"
  mode="search"
  :user-info="user_info"
  @item-click="goPath"
/>
```

### 4. more 模式（更多列表）

- Flex 布局，两列显示
- 显示新人折扣（如果符合条件）
- 使用 `count1/count2` 字段显示标签
- 普通价格样式

**适用页面**: `pages/strangeHome/moreList/moreList`

```vue
<ShopList
  :list="shopList"
  mode="more"
  :user-info="user_info"
  :current-type="title"
  @item-click="goPath"
/>
```

---

## 已重构页面

以下页面已成功使用新组件重构：

1. ✅ `pages/strangeHome/strangeHome` - 首页
2. ✅ `pages/strangeHome/moreList/moreList` - 更多列表
3. ✅ `pages/strangeHome/homeSearch/homeSearch` - 搜索页
4. ✅ `pages/strangeShop/strangeShop` - 商城页

---

## 样式差异控制

组件通过以下方式控制差异：

### 1. 通过 mode 参数

- 不同模式使用不同的布局方式
- 添加 `mode-{mode}` 类名方便自定义样式

### 2. 通过 priceStyle 参数

- `'home'`: 价格带渐变背景，适用于首页
- `'normal'`: 普通价格显示

### 3. 通过条件渲染

- 新人折扣：根据 `userInfo.is_new` 和 `currentType` 判断
- 商品标签：根据 `mode` 和数据字段判断

### 4. 通过自定义类名

- `customClass`: 为列表容器添加自定义样式
- `itemClass`: 为商品项添加自定义样式

---

## 注意事项

1. **图片路径**: 组件内使用 `$indexImg()` 方法获取图片，确保全局已注册该方法
2. **新人折扣判断**: 需要传入 `userInfo` 和 `currentType` 才能正确显示
3. **事件处理**: 使用 `@item-click` 而不是 `@click`，保持命名规范
4. **样式隔离**: 组件样式使用 `scoped`，页面特定样式仍在页面文件中
5. **响应式数据**: 确保传入的 `list` 和 `userInfo` 是响应式数据

---

## 扩展建议

如需添加新的显示模式：

1. 在 `mode` prop 中添加新的可选值
2. 在 ShopItem 和 ShopList 的样式中添加对应的 `.mode-{newMode}` 类
3. 在计算属性中添加该模式的特殊逻辑
4. 更新本文档

---

## 维护日志

- 2024-12-28: 初始版本，从 4 个页面抽离重复代码

