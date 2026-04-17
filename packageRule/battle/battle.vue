<template>
	<view>
		<uni-popup ref="battlePop" type="center">
			<view class="pop_wrapper">
				<!-- 弹窗主体 -->
				<view class="pop_content">
					<!-- 顶部标题区 -->
					<view class="pop_title">{{ title }}</view>

					<!-- 内容区 -->
					<scroll-view scroll-y="true" class="pop_scroll">
						<u-parse :html="content" :show-with-animation="true"></u-parse>
					</scroll-view>
				</view>

				<!-- 关闭按钮 -->
				<view @click="closePop" class="pop_close_btn">
					<image style="width: 70rpx; height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		options: {
			styleIsolation: 'shared'
		},
		data() {
		return {
			content: '',
			title: '',
			isPage: false
		}
		},
	onLoad(option) {
		if (option && option.id) {
			this.isPage = true
			this.open(option)
		}
	},
	methods: {
		closePop() {
			this.$refs.battlePop.close()
			if (this.isPage) {
				setTimeout(() => { uni.navigateBack() }, 200)
			}
		},
		open(option = {}) {
			this.title = option.title || ''
			this.$request({
				url: `danye`,
				data: {
					type: option.id
				},
				success: res => {
					this.content = res.content
					this.$refs.battlePop.open()
				},
				error: err => {

				}
			})
		}
	}
	}
</script>

<style lang="scss" scoped>
	.pop_wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.pop_content {
		width: 642rpx;
		height: 800rpx;
		background: #2F2013;
		border-radius: 24rpx;
		padding: 40rpx;
		display: flex;
		flex-direction: column;
	}

	.pop_title {
		font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
		font-weight: 700;
		font-size: 48rpx;
		color: #FFFFFF;
		text-align: center;
		font-style: normal;
		text-transform: none;
		margin-bottom: 30rpx;
		flex-shrink: 0;
	}

	.pop_scroll {
		flex: 1;
		color: #fff;
		overflow-y: auto;
	}

	.pop_close_btn {
		width: 70rpx;
		height: 70rpx;
		margin-top: 30rpx;
		background: #999;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
