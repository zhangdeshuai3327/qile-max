# 首页接口快速参考

## 接口地址
`GET /index`

## 类型ID映射表

| type_id | 类型名称 | type_code | 说明 |
|---------|---------|-----------|------|
| 5 | 推荐 | RECOMMEND | 默认首页 |
| 1 | 一番赏 | DISPOSABLE_REWARD | - |
| 2 | 无限赏 | INFINITE_REWARD | - |
| 3 | 对对碰 | PAIR_MATCHING | - |
| 4 | 奇乐塔 | QILE_TOWER | - |
| 6 | 福袋 | LUCKY_BAG | 独立组件 |

## 请求示例

### 1. 获取推荐列表（首页默认）
```javascript
{
  type_id: 5,      // 推荐
  cate_id: '',     // 空，表示全部
  sort: 1,         // 24h热度降序
  platform: 0,     // 全平台
  page: 1
}
```

### 2. 切换到"无限赏"
```javascript
{
  type_id: 2,      // 无限赏
  cate_id: '',     // ⚠️ 重要：切换一级类目时要清空cate_id
  sort: 1,
  platform: 0,
  page: 1
}
```

### 3. 选择"无限赏"下的"奇乐萌赏"子分类
```javascript
{
  type_id: 2,      // 保持无限赏
  cate_id: 15,     // 奇乐萌赏的ID
  sort: 1,
  platform: 0,
  page: 1
}
```

### 4. 价格排序
```javascript
{
  type_id: 2,
  cate_id: 15,
  sort: 3,         // 价格降序（3或4）
  platform: 0,
  page: 1
}
```

## 排序选项

| sort | 说明 |
|------|------|
| 1 | 24h热度降序（默认）|
| 2 | 24h热度升序 |
| 3 | 价格降序 |
| 4 | 价格升序 |

## 平台选项

| platform | 说明 |
|----------|------|
| 0 | 全平台（默认）|
| 1 | 小程序 |
| 2 | Android |
| 3 | iOS |

## 响应数据结构

```javascript
{
  status: 1,
  msg: "请求成功",
  data: {
    // 轮播图
    advert: [
      { id: 1, imgurl: "https://..." }
    ],
    
    // 滚动公告
    news: {
      id: 1,
      content: "欢迎来到奇乐商城"
    },
    
    // 所有一级分类（含子分类）
    type: [
      {
        title: "无限赏",
        type_id: 2,
        type_code: "INFINITE_REWARD",
        children: [
          {
            id: 15,
            title: "奇乐萌赏",
            imgurl: "https://..."  // 空字符串表示无图片
          },
          // ...更多子分类
        ]
      },
      // ...更多类型
    ],
    
    // 当前type_id对应的子分类列表
    cate: [
      {
        id: 15,
        title: "奇乐萌赏",
        imgurl: "https://..."
      },
      // ...
    ],
    
    // 商品数据
    data: {
      list: [
        {
          id: 29,
          title: "宝可梦卡牌巅峰赏",
          imgurl: "https://...",
          price: "29.00",
          discount: 8,
          count1: 0,    // 赏A数量
          count2: 93    // 赏B数量
        },
        // ...更多商品
      ],
      last_page: 1,
      count: 8,       // 总数
      page: 1         // 当前页
    },
    
    // 群组图片
    imgurl: "https://..."
  }
}
```

## 关键逻辑流程

### 切换一级分类
```
1. 用户点击"无限赏"
2. navOneIndex = 1
3. navTwoIndex = 0 (重置)
4. 从allTypes中找到type_id=2的children
5. 生成新的navTwo = [{id:'',title:'全部'}, ...children]
6. 请求API: { type_id: 2, cate_id: '' }
```

### 切换二级分类
```
1. 用户点击"奇乐萌赏"
2. 在navTwo中找到对应项的index
3. navTwoIndex = index
4. 请求API: { type_id: 2, cate_id: 15 }
```

### 排序切换
```
1. 用户点击价格排序
2. sort = 3 (降序) 或 4 (升序)
3. 请求API: { type_id: 当前, cate_id: 当前, sort: 3 }
```

## 注意事项

⚠️ **重要规则：**
1. 切换一级类目时，**必须**将 `cate_id` 置空
2. 切换二级类目时，**必须**维持当前的 `type_id`
3. 推荐标签 (type_id=5) 应该作为首屏默认显示
4. 福袋分类不请求 `/index` 接口，使用独立的 `bag_goods` 接口

## 错误处理

```javascript
// 容错处理示例
const currentTypeId = this.navOne[this.navOneIndex]?.type_id || 5;
const currentCateId = this.navTwo[this.navTwoIndex]?.id || '';

// 安全访问嵌套数据
this.groupImg = res.imgurl || '';
this.ruleText = res.news?.content || '';
this.swiperImage = res.advert || [];
```

## 测试用例

### 用例1: 默认加载推荐
- [ ] 页面加载时显示"推荐"标签
- [ ] type_id=5
- [ ] 显示推荐商品列表

### 用例2: 切换到无限赏
- [ ] 点击"无限赏"标签
- [ ] 二级分类显示无限赏的子分类
- [ ] cate_id为空，显示全部
- [ ] 商品列表更新为无限赏商品

### 用例3: 选择子分类
- [ ] 点击"奇乐萌赏"
- [ ] 子分类高亮显示
- [ ] 商品列表过滤为该子分类

### 用例4: 排序功能
- [ ] 点击价格排序，在降序/升序间切换
- [ ] 点击时间排序，在降序/升序间切换
- [ ] 商品列表按排序规则重新排列

### 用例5: 翻页
- [ ] 滚动到底部触发翻页
- [ ] page参数递增
- [ ] 新数据追加到列表末尾

### 用例6: 福袋分类
- [ ] 点击"福袋"标签
- [ ] 不触发/index接口
- [ ] 显示LuckBagList组件
- [ ] 使用bag_goods接口加载数据

