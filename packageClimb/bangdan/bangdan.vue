<template>
	<view class="content f-d-c">
		
		<Header backColor="#3D3834" titleColor="#3D3834" backgroundColor="rgba(245,240,232,0.95)" title="榜单"></Header>
		
		<view class="hd-rank">
			<view class="rank-item" v-for="(item, i) in listData1" :key="i" :class="[`th${i+1}`]">
				<view class="podium-head">
					<view class="avatar">
						<view class="icon">
							<image :src="rankPics[i]" lazy-load></image>
						</view>

						<image v-if="item.headimg" class="avatar-face" :src="item.headimg" lazy-load></image>
						<view v-else class="avatar-face avatar-ph"></view>
					</view>
				</view>

				<view class="name hang1 podium-name" :class="{'mr20':i!=0}">
					{{ item.nickname }}
				</view>

				<view v-if="!item._placeholder" class="num break podium-num" :class="{'mr20':i!=0}">登顶{{ item.number }}次</view>
				<view v-else class="num break podium-num" :class="{'mr20':i!=0}">—</view>
			</view>
		</view>

		<view class="bd-rank">
			<view class="rank-item" v-for="(item, i) in listData2" :key="i">
				<view class="num">{{ item.rank }}</view>

				<view class="avatar">
					<image :src="item.headimg" lazy-load></image>
				</view>

				<view class="name hang1">
					{{ item.nickname }}
				</view>

				<view class="money">登顶{{ item.number }}次</view>
			</view>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {
				rankPics: [
					this.$indexImg('img/k174.png'),
					this.$indexImg('img/k175.png'),
					this.$indexImg('img/k176.png')
				],
				tabCur: 0,
				listData1: [],
				listData2: [],
				myRank: '',
				id: ''
			}
		},

		onLoad(opt) {
			this.id = opt.id
		},
		onShow() {
			this.getData()
		},

		methods: {
			doReload() {
				this.getData()
			},

			/* 分类切换 */
			tabChange(i) {
				this.tabCur = i
				this.listData1 = []
				this.listData2 = []
				this.getData()
			},

			/**
			 * @description: 获取数据
			 * @return {*}
			 */
			/**
			 * 领奖台固定 3 格：接口 rank 多为第 1 名，第 2、3 名在 rankAfter，需按 rank 字段合并。
			 */
			buildTopThree(rank, rankAfter) {
				const merged = [].concat(rank || [], rankAfter || [])
				return [1, 2, 3].map((n) => {
					const u = merged.find((x) => Number(x.rank) === n)
					if (u) return Object.assign({}, u, { _placeholder: false })
					return {
						_placeholder: true,
						nickname: '虚位以待',
						headimg: '',
						number: 0,
						rank: n
					}
				})
			},

			getData() {
				this.$request({
					url: 'climb_rank',
					data: {
						goods_id: this.id
					},
					success: res => {
						this.listData1 = this.buildTopThree(res.rank, res.rankAfter)
						this.listData2 = (res.rankAfter || []).filter((x) => Number(x.rank) > 3)
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	.content {
		.hd-rank {
			margin: 116rpx auto 0;
			width: 694rpx;
			height: 378rpx;
			position: relative;
			background: url($indexImg + 'img/k173.png') no-repeat 0 0 / 100% 100%;

			.rank-item {
				width: 190rpx;
				display: flex;
				flex-flow: column nowrap;
				align-items: center;
				position: absolute;

				/* 三名头像底边对齐，避免 2/3 名因容器或图片尺寸不一致产生高低差 */
				.podium-head {
					width: 100%;
					display: flex;
					justify-content: center;
					align-items: flex-end;
					// min-height: 168rpx;
					flex-shrink: 0;
					margin: 8rpx 0 0 8rpx;					
				}

				.avatar {
					position: relative;
					border-radius: 50%;
					display: flex;
					align-items: center;
					justify-content: center;
					flex-shrink: 0;

					.avatar-face {
						width: 100%;
						height: 100%;
						border-radius: inherit;
						display: block;
					}

					.avatar-ph {
						background: rgba(255, 255, 255, 0.22);
						box-sizing: border-box;
					}

					.icon {
						width: 60rpx;
						height: 60rpx;
						position: absolute;
						top: -30rpx;
						left: 50%;
						transform: translateX(-50%);
						z-index: 1;

						image {
							width: 100%;
							height: 100%;
						}
					}
				}

				&.th1 .avatar {
					width: 136rpx;
					height: 136rpx;
				}

				&.th2 .avatar,
				&.th3 .avatar {
					width: 120rpx;
					height: 120rpx;
				}
				&.th2 {
					.podium-head{
						margin: 8rpx 10rpx 0 0;
					}
				}
				
				.podium-name {
					width: 100%;
					box-sizing: border-box;
					text-align: center;
					font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
					font-weight: 400;
					font-size: 28rpx;
					color: #FFFFFF;
					margin-top: 10rpx;
					min-height: 40rpx;
					line-height: 40rpx;
				}

				.podium-num {
					padding: 2rpx 10rpx 0;
					width: 100%;
					box-sizing: border-box;
					text-align: center;
					font-size: 28rpx;
					color: #FFFFFF;
					font-family: HelloFont WenYiHei, HelloFont WenYiHei;
					font-weight: 600;
					min-height: 40rpx;
					line-height: 36rpx;
					text-shadow:
					  -1px -1px 0 #965538,
					   1px -1px 0 #965538,
					  -1px  1px 0 #965538,
					   1px  1px 0 #965538;
				}

				&.th1 {
					left: 51%;
					top: 0;
					transform: translateX(-55%);
				}

				&.th2 {
					left: 26rpx;
					top: 56rpx;
				}

				&.th3 {
					right: 26rpx;
					top: 56rpx;
				}
			}
		}

		.bd-rank {
			width: 750rpx;
			min-height: 1160rpx;
			position: relative;
			z-index: 1;
			margin: 0 auto 0;

			padding: 10rpx 30rpx;

			.rank-item {
				width: 690rpx;
				padding: 20rpx 0;
				display: flex;
				align-items: center;
				margin: 20rpx 0 0;
				background: url($indexImg + 'img/k177.png') no-repeat 0 0 / 100% 100%;
				border-radius: 24rpx 24rpx 24rpx 24rpx;

				.num {
					width: 110rpx;
					height: 80rpx;
					display: flex;
					justify-content: center;
					align-items: center;

					font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
					font-weight: 1000;
					font-size: 52rpx;
					color: #BE7006;
				}

				.avatar {
					margin-left: 10rpx;
					width: 84rpx;
					height: 84rpx;
					border-radius: 50%;

					image {
						width: 100%;
						height: 100%;
						border-radius: inherit;
					}
				}

				.name {
					width: 200rpx;
					margin-left: 20rpx;

					font-family: PingFang SC, PingFang SC;
					font-weight: normal;
					font-size: 28rpx;
					color: #333333;
				}

				.money {
					margin-right: 25rpx;
					flex: 1;
					text-align: right;
					font-size: 26rpx;
					color: #333333;
				}
			}
		}
	}
</style>