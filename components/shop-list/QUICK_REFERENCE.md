# 商品列表组件快速参考

## 🚀 快速开始

### 1️⃣ 导入组件

```javascript
import ShopList from '@/components/shop-list/ShopList.vue';

export default {
  components: { ShopList }
}
```

### 2️⃣ 使用组件

```vue
<ShopList
  :list="shopList"
  mode="home"
  @item-click="handleClick"
/>
```

---

## 📋 Mode 模式速查

| Mode | 布局 | 折扣 | 标签字段 | 价格样式 | 适用页面 |
|------|------|------|----------|----------|----------|
| `home` | 瀑布流 | ✅ | count1/2 | 渐变背景 | 首页 |
| `shop` | 两列 | ❌ | is_ys | 普通 | 商城 |
| `search` | 两列 | ✅ | count1/2 | 普通 | 搜索 |
| `more` | 两列 | ✅ | count1/2 | 普通 | 更多列表 |

---

## 🎯 常用配置

### 首页配置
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

### 商城配置
```vue
<ShopList
  :list="shopList"
  mode="shop"
  @item-click="handleItemClick"
/>
```

### 搜索配置
```vue
<ShopList
  :list="list"
  mode="search"
  :user-info="user_info"
  @item-click="goPath"
/>
```

### 列表配置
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

## 🔧 Props 速查

### 必填参数
- `list` - 商品数组

### 可选参数
- `mode` - 显示模式（默认 'home'）
- `user-info` - 用户信息（显示折扣时需要）
- `current-type` - 商品类型（显示折扣时需要）
- `price-style` - 价格样式（'home' 或 'normal'）
- `custom-class` - 列表自定义类名
- `item-class` - 商品项自定义类名

### 事件
- `@item-click` - 商品点击事件

---

## 📦 数据结构

```javascript
// 商品对象
{
  id: 123,
  imgurl: 'https://...',
  title: '商品标题',
  price: 29.9,
  discount: 8,      // 折扣（8 = 8折）
  count1: 1,        // 一番赏标签
  count2: 0,        // 无限赏标签
  is_ys: 1          // 商城标签（1或2）
}

// 用户信息
{
  is_new: 1         // 1=新用户, 0=老用户
}
```

---

## ✅ 检查清单

使用组件前确认：

- [ ] 已导入 ShopList 组件
- [ ] 已注册到 components
- [ ] list 数据格式正确
- [ ] mode 参数选择正确
- [ ] 需要折扣时传入 user-info
- [ ] 需要折扣时传入 current-type
- [ ] 绑定 @item-click 事件

---

## 🐛 常见问题

### Q: 新人折扣不显示？
A: 检查是否传入 `user-info` 和 `current-type`，且 `current-type` 值为 "无限赏" 或 "一番赏"

### Q: 价格样式不对？
A: 首页需要设置 `price-style="home"`

### Q: 布局显示异常？
A: 检查 `mode` 参数是否正确

### Q: 点击没反应？
A: 确认绑定了 `@item-click` 事件

---

## 📚 更多信息

- 完整文档：`/components/shop-list/README.md`
- 使用示例：`/components/shop-list/examples.js`
- 重构总结：`/REFACTOR_SUMMARY.md`
- 对比分析：`/REFACTOR_COMPARISON.md`


