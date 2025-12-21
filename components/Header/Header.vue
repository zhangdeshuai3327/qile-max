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