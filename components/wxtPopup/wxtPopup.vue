<template>
	<view>
		<uni-popup ref="popup" :mask-click="maskClick" type="center">
			<view class="mask relative ">
				<view class="title t-c mb50">
					{{title||'规则'}}
				</view>
				<!-- 列表 -->
				<view class="mask_main">
					<scroll-view scroll-y="true" style="height: 100%;color: #000;">
						<u-parse :html="rule" :show-with-animation="true"></u-parse>
					</scroll-view>
				</view>

				<!-- 按钮-关闭 -->
				<view class="btn_close absolute left50" @tap="$refs.popup.close()">我知道了</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {

		name: "Popup",
		props: {
			bgc: {
				type: String
			},

			// 禁止遮罩层关闭弹窗
			maskClick: {
				default: true,
			},
			
			type:{
				type: [String,Number]
			}

		},
		data() {
			return {
				title: '',
				rule:'规则'
			};
		},
		methods: {
			// 弹出
			open(title,type) {
				this.title = title;
				this.$refs.popup.open('center')
				this.$request({
					url: `danye`,
					data:{
						type
					},
					success: res => {
						//console.log(res);
						// this.title = res.title;
						this.rule = res.content;
					}
				})
				
			},

			// 关闭
			close() {
				this.$refs.popup.close()
			},

			// 点击确定
			confirm() {
				this.$refs.popup.close();
				this.$emit('confirm')
			}
		}
	}
</script>

<style lang="scss" scoped>
	.mask {
		width: 600rpx;
		height: 600rpx;
		padding: 0 40rpx 0;
		// background: url($img1 + 'img/a_57.png') no-repeat 0 0 / 100% 100%;
		background: linear-gradient( 180deg, #FFCBD6 0%, #F8F8F8 54%, #F8F8F8 100%);
		border-radius: 30rpx 30rpx 30rpx 30rpx;
		border: 4rpx solid #FFFFFF;
		
		.title{
			padding-top: 30rpx;
			font-family: ZhenyanGB, ZhenyanGB;
			font-weight: 400;
			font-size: 32rpx;
			color: #222222;
			margin-bottom: 30rpx;
		}
		
		.mask_main {
			width: 100%;
			height: 450rpx;
			font-size: 26rpx;
		}

		.btn_close {
			text-align: center;
			line-height: 74rpx;
			color: #fff;
			width: 224rpx;
			height: 74rpx;
			bottom: -100rpx;
			left: 50%;
			transform: translateX(-50%);
			background: linear-gradient( 180deg, #FF8DA5 0%, #FF8DDE 100%);
			border-radius: 45px;
			// background: url($img1 + 'img/a_49.png') no-repeat 0 0 / 100% 100%;
		}
	}
</style>
