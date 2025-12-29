<template>
  <view 
    class="float-widget" 
    :class="{ 'drawer-widget': hasDrawer }"
    :style="floatWidgetStyle"
  >
    <!-- 抽屉式组件 -->
    <view 
      v-if="hasDrawer"
      class="drawer-container" 
      :class="{ 'drawer-open': drawerOpen }"
      @click="handleDrawerClick"
    >
      <image
        v-if="drawerIcon"
        class="drawer-icon" 
        :src="drawerIconSrc"
        :style="drawerIconStyle"
        mode=""
      ></image>
      <image
        class="drawer-image" 
        :src="mainImageSrc" 
        :style="drawerImageStyle"
        mode=""
      ></image>
    </view>
    
    <!-- 简单的固定图片 -->
    <image 
      v-else
      class="simple-image"
      :src="mainImageSrc"
      :style="simpleImageStyle"
      @click="handleSimpleClick"
      mode=""
    ></image>
  </view>
</template>

<script>
export default {
  name: "m-fuli",
  props: {
    // 主图片路径
    mainImage: {
      type: String,
      default: 'everyday-pay.png'
    },
    // 抽屉图标图片（可选，用于抽屉展开/收起的指示器）
    drawerIcon: {
      type: String,
      default: '' // 默认为空，不显示图标
    },
    // 是否是抽屉式组件
    hasDrawer: {
      type: Boolean,
      default: true
    },
    // 位置配置
    position: {
      type: Object,
      default: () => ({
        bottom: '25%',
        right: '0',
        left: 'auto',
        top: 'auto'
      })
    },
    // 宽度
    width: {
      type: String,
      default: '160rpx'
    },
    // 高度
    height: {
      type: String,
      default: '150rpx'
    },
    // z-index
    zIndex: {
      type: Number,
      default: 100
    },
    // 点击事件类型：'navigate' | 'emit' | 'function'
    clickType: {
      type: String,
      default: 'navigate'
    },
    // 跳转路径（当 clickType='navigate' 时使用）
    navigatePath: {
      type: String,
      default: '/packageLuckybag/xiaofei/xiaofei'
    },
    // 点击事件名称（当 clickType='emit' 时使用）
    clickEvent: {
      type: String,
      default: 'click'
    },
    // 点击数据
    clickData: {
      type: [Object, String],
      default: null
    },
    // 抽屉存储key（用于记住抽屉状态）
    storageKey: {
      type: String,
      default: 'drawerOpen'
    },
    // 自定义样式
    customStyle: {
      type: Object,
      default: () => ({})
    },
    // 变换偏移（transform translate）
    transform: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      drawerOpen: false // 控制抽屉开闭状态
    }
  },
  computed: {
    floatWidgetStyle() {
      let styleStr = `position: fixed; z-index: ${this.zIndex};`
      
      // 添加位置样式
      if (this.position.bottom && this.position.bottom !== 'auto') {
        styleStr += ` bottom: ${this.position.bottom};`
      }
      if (this.position.right && this.position.right !== 'auto') {
        styleStr += ` right: ${this.position.right};`
      }
      if (this.position.left && this.position.left !== 'auto') {
        styleStr += ` left: ${this.position.left};`
      }
      if (this.position.top && this.position.top !== 'auto') {
        styleStr += ` top: ${this.position.top};`
      }
      
      // 添加 transform
      if (this.transform) {
        styleStr += ` transform: ${this.transform};`
      }
      
      // 添加自定义样式
      if (this.customStyle && Object.keys(this.customStyle).length > 0) {
        Object.keys(this.customStyle).forEach(key => {
          const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
          styleStr += ` ${cssKey}: ${this.customStyle[key]};`
        })
      }
      
      return styleStr
    },
    // 抽屉图标样式
    drawerIconStyle() {
      const width = this.drawerOpen ? '42rpx' : '56rpx'
      const zIndex = this.drawerOpen ? '2' : '-1'
      return `width: ${width}; z-index: ${zIndex};`
    },
    // 抽屉主图样式
    drawerImageStyle() {
      return `width: ${this.width}; height: ${this.height};`
    },
    simpleImageStyle() {
      return `width: ${this.width}; height: ${this.height};`
    },
    // 计算主图片完整路径
    mainImageSrc() {
      return this.$indexImg(this.mainImage)
    },
    // 计算抽屉图标完整路径
    drawerIconSrc() {
      return this.drawerIcon ? this.$indexImg(this.drawerIcon) : ''
    }
  },
  created() {
    if (this.hasDrawer && uni.getStorageSync(this.storageKey)) {
      this.drawerOpen = uni.getStorageSync(this.storageKey)
    }
    console.log('')
    // 调试信息
    console.log('mFuli组件创建:', {
      mainImage: this.mainImage,
      position: this.position,
      width: this.width,
      height: this.height,
      zIndex: this.zIndex,
      hasDrawer: this.hasDrawer,
      style: this.floatWidgetStyle
    })
  },
  methods: {
    // 处理抽屉式组件点击
    handleDrawerClick(e) {
      if (!this.drawerOpen) {
        // 未展开时，判断点击位置
        if (e.detail.x < 326) {
          // 点击左侧，展开抽屉
          this.drawerOpen = true
          uni.setStorageSync(this.storageKey, this.drawerOpen)
        } else {
          // 点击右侧，执行跳转或触发事件
          this.handleAction()
        }
      } else {
        // 已展开时，收起抽屉
        this.drawerOpen = false
        uni.setStorageSync(this.storageKey, this.drawerOpen)
      }
    },
    
    // 处理简单图片点击
    handleSimpleClick() {
      this.handleAction()
    },
    
    // 执行具体操作
    handleAction() {
      switch (this.clickType) {
        case 'navigate':
          if (this.navigatePath) {
            uni.navigateTo({
              url: this.navigatePath
            })
          }
          break
        case 'emit':
          this.$emit(this.clickEvent, this.clickData)
          break
        case 'function':
          this.$emit('click', this.clickData)
          break
        default:
          this.$emit('click', this.clickData)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.float-widget {
  width: fit-content;
  min-width: 80rpx;
  min-height: 80rpx;
  
  // 抽屉式样式
  &.drawer-widget {
    .drawer-container {
      width: fit-content;
      display: flex;
      align-items: center;
      transition: transform 0.5s ease;
      position: relative;
      transform: translateX(0);
    }

    .drawer-open {
      transform: translateX(90rpx);
    }

    .drawer-image {
      display: block;
    }

    .drawer-icon {
      height: 72rpx;
      z-index: -1;
      position: relative;
      left: 35rpx;
      top: 10rpx;
    }
  }
  
  // 简单图片样式
  .simple-image {
    display: block;
  }
}
</style>