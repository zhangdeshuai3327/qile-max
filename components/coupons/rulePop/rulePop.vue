<template>
	<view>
		<uni-popup ref="rulePop" type="center">
			<view>
				<view :style="{background:`url(${$indexImg(img)}) no-repeat 0 0 / 100% 100%`}" class="rulepop">
					<scroll-view scroll-y="true" style="height: 90%;color: #000;">
						<u-parse :html="content" :show-with-animation="true"></u-parse>
					</scroll-view>
				</view>
				<view @click="$refs.rulePop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		props: ['img'],
		data() {
			return {
				content:''
			}
		},
		onReady() {

		},
		methods: {
			open(i) {
				
				this.$request({
					url: `danye`,
					data: {type:i},
					success: res => {
						this.content = res.content
					}
				})
				this.$refs.rulePop.open()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.rulepop {
		padding: 200rpx 40rpx 0;
		width: 690rpx;
		height: 840rpx;
	}
</style>