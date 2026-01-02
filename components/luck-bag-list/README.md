# 福袋列表组件 (LuckBagList)

## 组件说明

这是一个可嵌入的福袋列表组件，用于在首页的"福袋"分栏中展示福袋内容。

## 功能特性

- ✅ 三个福袋分类切换：新人福袋、日消费满额福袋、活动福袋
- ✅ 自动加载数据
- ✅ 点击跳转到福袋详情页
- ✅ 响应式布局，样式与UI设计图一致

## 使用方式

### 在首页中使用

```vue
<template>
  <LuckBagList :auto-load="true" />
</template>

<script>
import LuckBagList from '@/components/luck-bag-list/LuckBagList.vue';

export default {
  components: {
    LuckBagList
  }
}
</script>
```

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| autoLoad | Boolean | true | 是否自动加载数据 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| loaded | res: Object | 数据加载完成时触发 |

## 数据结构

### Tab 配置
```javascript
{
  title: '新人福袋',  // tab标题
  cateId: 3           // 分类ID
}
```

### 福袋项数据
```javascript
{
  id: 1,                    // 福袋ID
  imgurl: 'xxx.jpg',        // 图片URL
  title: '福袋名称',         // 标题
  price: 10.00,             // 价格
  money_end_time: '时间',   // 结束时间
  xiaofei: 0,               // 已消费金额
  flow_amount: 5000,        // 目标消费金额
  count1: 0,                // 标签1数量
  count2: 0                 // 标签2数量
}
```

## 与原页面组件的区别

原来的 `bagIndex.vue` 是一个**完整页面组件**，包含：
- Header 头部
- mescroll-body 滚动容器
- 完整的页面布局

`LuckBagList.vue` 是一个**可嵌入组件**，特点：
- ❌ 没有 Header
- ❌ 没有 mescroll-body
- ✅ 可以直接嵌入到任何页面中
- ✅ 通过 props 控制数据加载

## 技术实现

1. **独立数据管理**：组件内部管理自己的数据状态，不依赖父组件的 mescroll
2. **条件加载**：通过 `autoLoad` prop 控制何时加载数据
3. **样式隔离**：使用 scoped 样式，与原页面保持一致的视觉效果

