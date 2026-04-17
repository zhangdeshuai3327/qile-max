<template>
	<view class="content f-d-c">
		
		<Header backColor="#3D3834" titleColor="#3D3834" backgroundColor="rgba(245,240,232,0.95)" title="榜单"></Header>
		
		<view class="hd-rank">
			<view class="rank-item" v-for="(item, i) in listData1" :key="i" :class="[`th${i+1}`]">
				<view class="avatar">
					<view :style="{left:i==0?'50%':'47%'}" class="icon">
						<image :src="rankPics[i]" lazy-load></image>
					</view>

					<image :style="{width:i==0?'136rpx':'120rpx',height:i==0?'136rpx':'120rpx'}" :src="item.headimg" lazy-load></image>
				</view>

				<view class="name hang1 mb10" :class="{'mr20':i!=0}">
					{{ item.nickname }}
				</view>

				<view class="num break mt0" :class="{'mr20':i!=0}">登顶{{ item.number }}次</view>
			</view>
		</view>

		<view class="bd-rank">
			<view class="rank-item" v-for="(item, i) in listData2" :key="i">
				<view class="num">{{ item.id }}</view>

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
			getData() {
				this.$request({
					url: 'climb_rank',
					data: {
						goods_id: this.id
					},
					success: res => {
						this.listData1 = res.rank
						console.log(res.rank)
						this.listData2 = res.rankAfter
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

				.avatar {
					width: 136rpx;
					height: 136rpx;
					border-radius: 50%;
					// border: 4rpx solid #000000;
					position: relative;

					image {
						width: 100%;
						height: 100%;
						border-radius: inherit;
					}

					.icon {
						width: 60rpx;
						height: 60rpx;
						position: absolute;
						top: -30rpx;
						left: 50%;
						transform: translate(-50%);
						z-index: 1;
					}
				}

				.name {
					// padding: 8rpx 10rpx 0;
					width: 100%;
					box-sizing: border-box;
					text-align: center;
					font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
					font-weight: 400;
					font-size: 28rpx;
					color: #FFFFFF;
				}

				.num {
					padding: 4rpx 10rpx 0;
					width: 100%;
					box-sizing: border-box;
					text-align: center;
					font-size: 28rpx;
					color: #FFFFFF;
					font-family: HelloFont WenYiHei, HelloFont WenYiHei;
					font-weight: 600;
					text-shadow:
					  -1px -1px 0 #965538,
					   1px -1px 0 #965538,
					  -1px  1px 0 #965538,
					   1px  1px 0 #965538;
				}

				&.th1 {
					left: 51%;
					top:0rpx;
					transform: translateX(-55%);

					.avatar {
						// border: 2rpx solid #FFDA3C;
					}
				}

				&.th2 {
					left: 30rpx;
					top: 60rpx;

					.avatar {
						// border: 2rpx solid #D4D6DE;
					}
				}

				&.th3 {
					right: 10rpx;
					top: 60rpx;

					.avatar {
						// border: 2rpx solid #F09976;
					}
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