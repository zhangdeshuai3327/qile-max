<template>
	<view class="container">
		<Header titleColor="#fff" backColor="#fff"  :title="title"></Header>
	
	
		<scroll-view scroll-y="true" style="height: 90%;color: #fff;width: 690rpx;margin: 0 auto;">
			<u-parse :html="content" :show-with-animation="true"></u-parse>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				content:'',
				title:''
			}
		},
		onLoad(option) {
			this.title = option.title
			this.$request({
				url: `danye`,
				data: {
					type:option.id
				},
				success: res => {
					this.content = res.content
				},
				error: err => {
					
				}
			})
		},
		methods: {
			
		}
	}
</script>

<style>
.container{
	background: #2F2013;
	min-height: 100vh;
}
</style>
