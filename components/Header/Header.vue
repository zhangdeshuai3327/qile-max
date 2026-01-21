<!--
 * @Author: dreamworks.cnn@gmail.com
 * @Date: 2025-10-21 16:19:49
 * @LastEditors: dreamworks.cnn@gmail.com
 * @LastEditTime: 2025-12-28 16:53:16
 * @FilePath: /qile/components/Header/Header.vue
 * @Description: 
 * 
 * Copyright (c) 2025 by ${git_name_email}, All Rights Reserved. 
-->
<template>
	<view>
		<u-navbar :isFixed="isFixed" :is-back="isBack" :back-icon-color="backColor" :title="title" :title-color="titleColor"
			:immersive="immersive" :background="{backgroundColor:backgroundColor}" :border-bottom="false"
			@back="customBack" :title-bold="titleBold">
			<slot></slot>
		</u-navbar>
	</view>
</template>

<script>
	export default {
		name: "Header",

		props: {
			title: {
				default: ''
			},
			immersive: {
				default: false
			},
			isBack: {
				default: true
			},
			backColor: {
				default: '#000'
			},
			titleColor: {
				default: '#000'
			},
			backgroundColor: {
				default: 'transprent'
			},
			titleBold: {
				default: true
			},
			isFixed:{
				default: false
			}
		},

		methods: {
			/**
				@desc: 自定义返回
			*/
			customBack() {
				console.log("Header 返回按钮被点击")
				var pages = getCurrentPages();
				console.log('当前页面栈:', pages)
				
				// 直接使用 uni.navigateBack 返回上一页
				if (pages.length > 1) {
					console.log('返回上一页');
					uni.navigateBack({
						delta: 1,
						fail: (err) => {
							console.log('返回失败:', err);
						}
					});
				} else {
					console.log('当前是第一页，跳转到首页');
					uni.redirectTo({
						url: '/pages/strangeHome/strangeHome'
					});
				}
			},
		}
	}
</script>

<style lang="scss" scoped>

</style>