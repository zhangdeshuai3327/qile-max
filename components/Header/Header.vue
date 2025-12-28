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
			:custom-back="customBack" :title-bold="titleBold">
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
				console.log("111111")
				var pages = getCurrentPages();
				console.log(pages)
				if (pages.length <= 1) {
					this._A.go('/pages/strangeHome/strangeHome', 4)
				} else {
					this._A.go('', 5)
				}
			},
		}
	}
</script>

<style lang="scss" scoped>

</style>