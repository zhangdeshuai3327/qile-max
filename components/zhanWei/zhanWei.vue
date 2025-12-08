<template>
	<view>
		<!-- 微信小程序 - 状态栏 + 胶囊 的高度 -->
		<view class="box" v-if="type == 1"  :style="{height:Height}"/>
		
		<!-- 状态栏高度 -->
		<view class="box status_bar" v-if="type == 2"  />
	</view>
</template>

<script>
	export default {
		name:"zhanWei",
		data() {
			return {
				Height:'',
			};
		},
		props:{
			type: {
				default: '1'
			},
		},
		created() {
			// #ifdef MP-WEIXIN
				   let systemInfo = wx.getSystemInfoSync();
				// 获取手机系统信息
				
				   // 屏幕顶部状态栏高度
				   let statusBarHeight = Number(systemInfo.statusBarHeight);
					
					
				   // 获取胶囊区信息
				   let menu = uni.getMenuButtonBoundingClientRect();
				
				   // 胶囊区高度
				   let menuHeight = menu.height;
				
				   // 胶囊区距离屏幕顶部的距离
				   let menuTop = menu.top;
				
				   // 屏幕顶部导航栏高度
				   let navBarHeight = menu.height + (menu.top - statusBarHeight) * 2;
				
				   // 屏幕顶部状态栏加导航栏高度
				   let navStatusBarHeight = statusBarHeight + menu.height + (menu.top - statusBarHeight) * 2;
				
				   // 屏幕底部安全区高度
				   // css 可用 env(safe-area-inset-bottom) 或 constant(safe-area-inset-bottom)
				   let iosSABottom = Number(systemInfo.screenHeight - systemInfo.safeArea.bottom);
				
				   // container距离顶部距离
				   let Height = (menuHeight + menuTop) * 2 + 'rpx';
				   this.Height = Height;
				
				//    console.log("获取手机系统信息", systemInfo);
				//    console.log("获取胶囊区信息", menu);
				//    console.log("胶囊区高度", menuHeight);
				//    console.log("胶囊区距离屏幕顶部的距离", menuTop);
				//    console.log("container距离顶部距离", Height);
				//    console.log("屏幕顶部状态栏高度", statusBarHeight);
				//    console.log("屏幕顶部导航栏高度", navBarHeight);
				//    console.log("屏幕顶部状态栏加导航栏高度", navStatusBarHeight);
				//    console.log("屏幕底部安全区高度", iosSABottom);
			// #endif
			
			
			// #ifdef H5 || APP-PLUS
			let systemInfo1 = uni.getSystemInfoSync();
			   let statusBarHeight1 = Number(systemInfo1.statusBarHeight);
			this.Height = statusBarHeight1 * 2 + 88  + 'rpx'; // 状态栏 + 导航栏 + contaitar（30）
			// console.log(statusBarHeight1);
			// #endif
			  
		}
	}
</script>

<style>
	.box{
		width: 100vw;
	}
</style>