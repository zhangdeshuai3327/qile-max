<template>
  <view class="box">
    <!-- 使用外层容器控制整体位移 -->
    <view 
      class="drawer-container" 
      :class="{ 'drawer-open': drawerOpen }"
      @click="toggleDrawer"
    >
	
		<image
		  class="image3" 
		  :style="{width:drawerOpen?'42rpx':'56rpx',zIndex:drawerOpen?'2':'-1'}"
		  :src="$indexImg(drawerOpen ? 'img/k47.png' : 'img/k47_1.png')" 
		  mode=""
		></image>
      <image
        class="image2" 
        :src="$indexImg('img/k46.png')" 
        mode=""
      ></image>
      
    </view>
  </view>
</template>

<script>
export default {
  name: "m-fuli",
  data() {
    return {
      drawerOpen: false // 控制抽屉开闭状态
    }
  },
  created() {
  	if(uni.getStorageSync('drawerOpen')){
		this.drawerOpen = uni.getStorageSync('drawerOpen')
	}
  },
  methods: {
    toggleDrawer(e) {
		
		// @click.stop="_A.go('packageLuckybag/xiaofei/xiaofei')"
		
		if(!this.drawerOpen){
			if(e.detail.x < 326){
				this.drawerOpen = !this.drawerOpen; // 切换抽屉状态
				
				uni.setStorageSync('drawerOpen',this.drawerOpen)
				
			}else{
				uni.navigateTo({
					url:'/packageLuckybag/xiaofei/xiaofei'
				})
			}
		}else{
			this.drawerOpen = !this.drawerOpen; // 切换抽屉状态
			uni.setStorageSync('drawerOpen',this.drawerOpen)
		}
		
		console.log(e)
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
width: fit-content;
  position: fixed;
  bottom: 25%;
  transform: translateY(-50%);
  right: 0;
  z-index: 12;
  display: inline-block; /* 关键：让 fit-content 生效 */
  overflow: hidden;

  .drawer-container {
	  width: fit-content;
    display: flex;
    align-items: center;
    height: 150rpx;
    transition: transform 0.5s ease; /* 统一过渡时间 */
    position: relative;

    /* 默认状态：缩在右边 */
    transform: translateX(0);
  }

  .drawer-open {
    transform: translateX(130rpx); /* 整体向右移动 */
  }

  .image2 {
    width: 160rpx;
    height: 150rpx;
  }

  .image3 {
    width: 56rpx;
    height: 72rpx;
    // margin-left: -40rpx; /* 重叠一部分，看起来更一体 */
    z-index: -1;
	position: relative;
	left: 35rpx;top: 10rpx;
	
  }
}
</style>