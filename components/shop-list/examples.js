// ============================================
// ShopList 组件使用示例
// ============================================

// 示例 1: 首页使用（带渐变价格背景和瀑布流布局）
// 文件: pages/strangeHome/strangeHome.vue
export const example1 = {
  template: `
    <ShopList
      :list="shopList"
      mode="home"
      :user-info="user_info"
      :current-type="navOne[navOneIndex] ? navOne[navOneIndex].title : ''"
      price-style="home"
      @item-click="goPath"
    />
  `,
  script: `
    import ShopList from '@/components/shop-list/ShopList.vue';
    
    export default {
      components: { ShopList },
      data() {
        return {
          shopList: [],
          user_info: {},
          navOne: [],
          navOneIndex: 0
        }
      },
      methods: {
        goPath(item) {
          // 处理商品点击
          if(this.navOne[this.navOneIndex].title == '无限赏'){
            this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id)
          }
        }
      }
    }
  `
}

// 示例 2: 商城页使用（不显示折扣）
// 文件: pages/strangeShop/strangeShop.vue
export const example2 = {
  template: `
    <ShopList
      :list="shopList"
      mode="shop"
      @item-click="handleItemClick"
    />
  `,
  script: `
    import ShopList from '@/components/shop-list/ShopList.vue';
    
    export default {
      components: { ShopList },
      data() {
        return {
          shopList: []
        }
      },
      methods: {
        handleItemClick(item) {
          this._A.go('pages/strangeShop/shopDetail/shopDetail?id=' + item.id);
        }
      }
    }
  `
}

// 示例 3: 搜索页使用
// 文件: pages/strangeHome/homeSearch/homeSearch.vue
export const example3 = {
  template: `
    <ShopList
      :list="list"
      mode="search"
      :user-info="user_info"
      custom-class="mt20"
      @item-click="goPath"
    />
  `,
  script: `
    import ShopList from '@/components/shop-list/ShopList.vue';
    
    export default {
      components: { ShopList },
      data() {
        return {
          list: [],
          user_info: {}
        }
      },
      methods: {
        goPath(item) {
          this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id)
        }
      }
    }
  `
}

// 示例 4: 更多列表页使用
// 文件: pages/strangeHome/moreList/moreList.vue
export const example4 = {
  template: `
    <ShopList
      :list="shopList"
      mode="more"
      :user-info="user_info"
      :current-type="title"
      custom-class="mt20"
      @item-click="goPath"
    />
  `,
  script: `
    import ShopList from '@/components/shop-list/ShopList.vue';
    
    export default {
      components: { ShopList },
      data() {
        return {
          shopList: [],
          user_info: {},
          title: '无限赏'
        }
      },
      methods: {
        goPath(item) {
          if(this.title == '无限赏'){
            this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id)
          }
        }
      }
    }
  `
}

// ============================================
// 商品数据结构示例
// ============================================

export const itemDataExample = {
  // 基础字段
  id: 123,
  imgurl: 'https://example.com/image.jpg',
  title: '商品标题',
  price: 29.9,
  
  // 折扣相关（用于首页、搜索、更多列表）
  discount: 8, // 8折
  
  // 标签相关（用于首页、搜索、更多列表）
  count1: 1, // 一番赏标签
  count2: 0, // 无限赏标签
  
  // 商城模式标签
  is_ys: 1, // 1 或 2
  
  // 其他可能的字段
  xiangNum: 10, // 箱数
  stock: 100    // 库存
}

// ============================================
// 用户信息数据结构示例
// ============================================

export const userInfoExample = {
  is_new: 1, // 1: 新用户, 0: 老用户
  // ... 其他用户信息
}

