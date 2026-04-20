<template>
	<view class="battle_rule_root">
		<!-- 弹窗模式 -->
		<view v-if="!isPage">
			<uni-popup ref="battlePop" type="center">
				<view class="pop_wrapper">
					<view class="pop_content">
						<view class="pop_title">{{ title }}</view>
						<scroll-view scroll-y="true" class="pop_scroll">
							<u-parse :html="content" :show-with-animation="true"></u-parse>
						</scroll-view>
					</view>
					<view @click="closePop" class="pop_close_btn">
						<image style="width: 70rpx; height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
			</uni-popup>
		</view>

		<!-- 整页模式（自定义导航 + 全屏内容） -->
		<view v-else class="battle_rule_page">
			<Header
				backColor="#000"
				titleColor="#000"
				backgroundColor="#F6F6F6"
				:title="displayTitle"
			></Header>
			<scroll-view
				scroll-y="true"
				class="page_scroll"
				:style="pageScrollStyle"
			>
				<u-parse :html="content" :show-with-animation="true"></u-parse>
			</scroll-view>
		</view>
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
				isPage: false,
				pageScrollHeight: 0
			}
		},
		computed: {
			displayTitle() {
				return this.title || '战令规则'
			},
			pageScrollStyle() {
				if (!this.isPage || !this.pageScrollHeight) {
					return {}
				}
				return { height: this.pageScrollHeight + 'px' }
			}
		},
		onLoad(option) {
			if (option && option.id) {
				this.isPage = true
				this.open(option)
			}
		},
		onReady() {
			this.calcPageScrollHeight()
		},
		methods: {
			calcPageScrollHeight() {
				if (!this.isPage) {
					return
				}
				const sys = uni.getSystemInfoSync()
				const gd = this.$globalData || {}
				const navH =
					typeof gd.totalHeight === 'number'
						? gd.totalHeight
						: (gd.statusBarHeight || 0) + (gd.barHeight || 44)
				this.pageScrollHeight = Math.max(sys.windowHeight - navH, 200)
			},
			closePop() {
				if (this.isPage) {
					uni.navigateBack({
						delta: 1,
						fail: () => {
							this._A.go('/pages/strangeHome/strangeHome', 4)
						}
					})
					return
				}
				if (this.$refs.battlePop) {
					this.$refs.battlePop.close()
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
						this.$nextTick(() => {
							if (this.isPage) {
								this.calcPageScrollHeight()
							} else if (this.$refs.battlePop) {
								this.$refs.battlePop.open()
							}
						})
					},
					error: err => {

					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.battle_rule_root {
		width: 100%;
	}
	.interlayer{
			color:#000;
		}
	.battle_rule_page {
		width: 100%;
		min-height: 100vh;
		color:#000;
		background: #F6F6F6;
		display: flex;
		flex-direction: column;
		.page_scroll{
			color:#000;
		}
	}

	.page_scroll {
		width: 100%;
		box-sizing: border-box;
		padding: 32rpx 40rpx 60rpx;
		color: #fff;
	}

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
