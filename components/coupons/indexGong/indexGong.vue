<template>
	<view>
		<uni-popup :style="{zIndex:999 - info.sort}" ref="rulePop" type="center">
			<view>
				<view :style="{background:`url(${$indexImg('img/k63.png')}) no-repeat 0 0 / 100% 100%`}" class="rulepop">
					<scroll-view scroll-y="true" style="height: 90%;color: #000;">
						<u-parse :html="content" :show-with-animation="true"></u-parse>
					</scroll-view>
				</view>
				<view @click="info.title == '商城' ? _A.go(info.url,4) : _A.go(info.url)" class="f-c-c mt60 btn">
					点击去{{info.title}}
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
				content:'',
				info:''
			}
		},
		onReady() {

		},
		methods: {
			open(i) {
				this.info = i
				this.content = i.content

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
	
	.btn{
		width: 350rpx;
		margin: 30rpx auto;
		height: 92rpx;
		background: #FF6927;
		border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
		border: 2rpx solid #965538;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 54rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
	}
</style>