# 首页接口重构文档

## 概述
根据新的接口文档（https://doc.cheertoys.cn/397999361e0），对首页的数据源和分类逻辑进行了重构，以适配新的API数据结构。

## 重构日期
2026年1月4日

## 主要变更

### 1. 数据结构调整

#### 1.1 一级分类（type）
**旧结构：**
```javascript
{
  title: "无限赏",
  type_id: 1
}
```

**新结构：**
```javascript
{
  title: "无限赏",
  type_id: 1,
  type_code: "INFINITE_REWARD",  // 新增：类型编码
  children: [                     // 新增：子分类数组
    {
      id: 15,
      title: "奇乐萌赏",
      imgurl: "https://..."
    },
    // ...更多子分类
  ]
}
```

#### 1.2 二级分类（cate）
**变化：**
- 从嵌套在 type 中改为独立的数组
- 服务端根据当前选中的 `type_id` 返回对应的子分类
- 包含 `id`, `title`, `imgurl` 字段

#### 1.3 type_id 映射
根据接口文档，type_id 与类型的映射关系：
- `1` - 一番赏（DISPOSABLE_REWARD）
- `2` - 无限赏（INFINITE_REWARD）
- `3` - 对对碰（PAIR_MATCHING）
- `4` - 奇乐塔（QILE_TOWER）
- `5` - 推荐（RECOMMEND）
- `6` - 福袋（LUCKY_BAG）

### 2. 代码更改

#### 2.1 strangeHome.js 数据字段

**删除的字段：**
```javascript
// 删除硬编码的分类数据
topOne: [...]
topTwo: [...]
```

**新增的字段：**
```javascript
// 所有分类数据（包含子分类）
allTypes: [],
// 当前显示的一级导航
navOne: [],
// 当前显示的二级分类
navTwo: [{id:'',title:'全部'}],
// 排序方式: 1=24h热度降序, 2=24h热度升序, 3=价格降序, 4=价格升序
sort: 1,
```

#### 2.2 新增方法

**getCurrentChildren()**
```javascript
// 获取当前一级分类的子分类列表
getCurrentChildren() {
  if (!this.allTypes || !this.allTypes.length || !this.navOne[this.navOneIndex]) {
    return [];
  }
  const currentType = this.allTypes.find(
    type => type.type_id === this.navOne[this.navOneIndex].type_id
  );
  return currentType?.children || [];
}
```

**generateNavTwo(children)**
```javascript
// 根据子分类数据生成navTwo
generateNavTwo(children) {
  this.navTwo = [{id:'',title:'全部'}];
  if (children && children.length > 0) {
    this.navTwo.push(...children);
  }
}
```

#### 2.3 方法重构

**onClickTopTwo(item)**
```javascript
// 旧逻辑：跳转到指定路径
onClickTopTwo(item) {
  if(item.path) {
    this._A.go(item.path)
  }
}

// 新逻辑：更新二级分类索引并重新加载数据
onClickTopTwo(item) {
  const index = this.navTwo.findIndex(nav => nav.id === item.id);
  if (index !== -1) {
    this.navTwoIndex = index;
    this.mescroll.resetUpScroll(true);
  }
}
```

**changeNavOneIndex(index)**
```javascript
// 新增：切换一级分类时，重置二级分类并更新navTwo
changeNavOneIndex(index){
  this.navOneIndex = index;
  this.navTwoIndex = 0; // 重置二级分类索引
  
  // 如果切换到福袋tab，不触发mescroll重载
  if(this.navOne[index] && this.navOne[index].title === '福袋') {
    // 福袋分类也需要更新navTwo
    const currentChildren = this.getCurrentChildren();
    this.generateNavTwo(currentChildren);
    return;
  }
  
  // 更新二级分类数据
  const currentChildren = this.getCurrentChildren();
  this.generateNavTwo(currentChildren);
  
  this.mescroll.resetUpScroll(true);
}
```

**init(page)**
```javascript
// 重构数据处理逻辑
init(page) {
  // 获取当前选中的type_id和cate_id
  const currentTypeId = this.navOne[this.navOneIndex]?.type_id || 5; // 默认推荐
  const currentCateId = this.navTwo[this.navTwoIndex]?.id || '';
  
  this.$request({
    url: 'index',
    data: {
      sort: this.sort,
      type_id: currentTypeId,
      cate_id: currentCateId,
      platform: this.platform,
      page: page.num
    },
    success: res => {
      if (page.num == 1) {
        // 保存完整的type数据（包含children）
        this.allTypes = res.type || [];
        
        // 添加"推荐"到导航
        const navOneData = res.type ? [...res.type] : [];
        if (navOneData.length > 0 && navOneData[0].title !== '推荐') {
          navOneData.unshift({
            title: "推荐",
            type_id: 5,
            type_code: "RECOMMEND",
            children: []
          });
          this.allTypes = navOneData;
        }
        this.navOne = navOneData;
        
        // 其他数据
        this.groupImg = res.imgurl || '';
        this.ruleText = res.news?.content || '';
        this.swiperImage = res.advert || [];
        
        // 根据返回的cate字段更新二级分类
        this.navTwo = [{id:'',title:'全部'}];
        if (res.cate && res.cate.length > 0) {
          this.navTwo.push(...res.cate);
        }
        
        // 重置商品列表
        this.shopList = res.data?.list || [];
      } else {
        // 翻页时追加数据
        this.shopList.push(...(res.data?.list || []));
      }
      
      // 结束加载
      this.mescroll.endBySize(res.data?.list?.length || 0, res.data?.count || 0);
    }
  })
}
```

#### 2.4 computed 属性更新

**topTwoPages**
```javascript
// 使用getCurrentChildren()获取当前分类的子分类
topTwoPages() {
  const pageSize = 10;
  const pages = [];
  const currentChildren = this.getCurrentChildren();
  for (let i = 0; i < currentChildren.length; i += pageSize) {
    pages.push(currentChildren.slice(i, i + pageSize));
  }
  return pages;
}
```

### 3. 模板更改

#### 3.1 二级分类显示

**strangeHome.vue**
```vue
<!-- 更新二级分类轮播 -->
<view class="sub-type-box">
  <view v-for="(item, index) in page" 
    :key="item.id || index" 
    class="sub-type-item" 
    :class="{ 'active': navTwo[navTwoIndex] && navTwo[navTwoIndex].id === item.id }"
    @click="onClickTopTwo(item)">
    <!-- 使用接口返回的imgurl -->
    <image v-if="item.imgurl" class="sub-type-img" :src="item.imgurl" mode="aspectFit"></image>
    <view class="type-item-title">{{ item.title }}</view>
  </view>
</view>
```

### 4. 样式更新

**strangeHome.scss**
```scss
.sub-type-item {
  // ...
  transition: all 0.3s ease;
  
  // 新增：选中状态样式
  &.active {
    .type-item-title {
      color: #FF8E5B;
      font-weight: bold;
    }
  }
}
```

## API 请求参数说明

### 首页接口 `/index`

**请求参数：**
- `type_id` (required): 一级类目ID（1-6）
  - 切换一级类目时，需要将 `cate_id` 置空
- `cate_id` (optional): 二级类目ID
  - 切换二级类目时，需要维持 `type_id`
- `sort` (optional): 排序方式
  - `1`: 24h热度降序（默认）
  - `2`: 24h热度升序
  - `3`: 价格降序
  - `4`: 价格升序
- `platform` (optional): 应用平台
  - `0`: 全平台（默认）
  - `1`: 小程序
  - `2`: Android
  - `3`: iOS
- `page` (optional): 页码（默认1）

**响应数据：**
```javascript
{
  status: 1,
  msg: "成功",
  data: {
    advert: [...],      // 轮播图
    news: {...},        // 滚动公告
    type: [...],        // 所有分类（包含children）
    cate: [...],        // 当前type_id对应的子分类
    data: {
      list: [...],      // 商品列表
      last_page: 1,
      count: 8,
      page: 1
    },
    imgurl: "..."       // 群组图片
  }
}
```

## 兼容性说明

### 福袋模块
- 福袋列表组件 (`LuckBagList.vue`) 使用独立的 `bag_goods` 接口
- 不受首页接口重构影响
- 无需修改

### 商品列表
- 使用 `ShopList.vue` 组件展示商品
- 组件内部逻辑无需修改
- 数据格式保持一致

## 测试要点

1. ✅ 一级分类切换功能
2. ✅ 二级分类展示和切换
3. ✅ 商品列表加载和翻页
4. ✅ 排序功能（价格、时间）
5. ✅ 福袋模块独立加载
6. ✅ 推荐标签默认显示
7. ✅ 二级分类选中状态样式

## 注意事项

1. **type_id 优先级：** 切换一级分类时，必须清空或重置 `cate_id`
2. **推荐标签：** type_id=5 表示推荐，应该作为默认首页
3. **福袋处理：** 福袋分类不触发商品列表加载，使用独立的 `LuckBagList` 组件
4. **数据容错：** 使用可选链操作符 (`?.`) 和空值合并 (`||`) 确保数据安全
5. **图片加载：** 二级分类图片使用接口返回的 `imgurl`，不再使用本地图片

## 后续优化建议

1. 添加二级分类的加载状态
2. 优化分类切换动画效果
3. 考虑缓存分类数据，减少重复请求
4. 添加错误处理和重试机制
5. 优化大列表的性能（虚拟滚动等）

---

**更新人员：** AI Assistant  
**审核状态：** 待审核  
**相关文件：**
- `pages/strangeHome/strangeHome.vue`
- `pages/strangeHome/strangeHome.js`
- `pages/strangeHome/strangeHome.scss`
- `components/luck-bag-list/LuckBagList.vue`（无需修改）

