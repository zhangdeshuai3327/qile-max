<template>
	<view>
		<view class="container">
			<Header :title="title"></Header>
			<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
				:up="upOption">
				<view class="goods_list f-j-c f-w">
					<view class="goods_item mb20" v-for="(item,index) in list" :key="index" @tap="jump(item)">
						<view class="img_box img-center w100" :style="{backgroundImage:`url(${item.imgurl})`}">
							<!-- 商品图 -->
						</view>

						<!-- 商品信息 -->
						<view class="info">
							<view class="title mb15 omit">
								{{item.title}}
							</view>
							<view class="price">
								<text class="mr5">¥</text>
								<text>{{item.price}}</text>
							</view>
						</view>
					</view>
				</view>
			</mescroll-body>
		</view>
	</view>
</template>

<script>
	var _A;

	export default {
		data() {
			return {
				title: '模式',
				type: '1', //1其他潮玩  2排队模式  3快乐小车 4扭扭乐
				list: '', //列表
			};
		},

		onLoad(options) {
			_A = this._A;
			if (options.title) this.title = options.title;

			//type: 1其他潮玩  2排队模式  3快乐小车
			if (options.type) this.type = options.type;
		},
		onShow() {},
		onReady() {},
		methods: {
			init(page) {
				if (this.type == 4) {
					this.$request({
						url: 'Infinite/index',
						data: {
							page: page.num,
						},
						success: res => {
							console.log('列表', res);
							if (page.num == 1) {
								this.list = res.goods.list
							} else {
								this.list = this.list.concat(res.goods.list)
							}
							this.mescroll.endBySize(res.goods.list.length, res.data.goods.count)
						},
						error: () => {
							this.mescroll.endBySize(0, 0)
						}
					})
				} else {
					this.$request({
						url: 'goods',
						data: {
							page: page.num,
							type: this.type
						},
						success: res => {
							console.log('列表', res);
							if (page.num == 1) {
								this.list = res.goods.list
							} else {
								this.list = this.list.concat(res.goods.list)
							}
							this.mescroll.endBySize(res.goods.list.length, res.goods.count)
						},
						error: () => {
							this.mescroll.endBySize(0, 0)
						}
					})
				}

			},
			jump(item) {
				if (this.title == '一番赏') {
					_A.go(`pages/aReward/aReward?id=${item.id}`)
				} else if (this.title == '潮玩福袋') {
					_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
				} else if (this.title == '其他潮玩') {
					console.log(item);
					if (item.type == 1) {
						_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
					}

					if (item.type == 2) {
						_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
					}

					if (item.type == 3) {
						_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
					}

					if (item.type == 4) {
						_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
					}

					if (item.type == 5) {
						_A.go(`pages/aReward/aReward?id=${item.id}`)
					}

					if (item.type == 6) {
						_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
					}

				} else if (this.title == '七宝专区') {

					_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
				} else if (this.title == '满开福袋') {

					_A.go(`pages/blessingBag/blessingBag?id=${item.id}`)
				} else if (this.title == '翻翻乐') {

					_A.go(`pages/fanfanle/fanfanle?id=${item.id}`)
				}

			}
		},
		onHide() {}
	}
</script>

<style lang="scss" scoped>
	.container {
		background: linear-gradient( 180deg, #FBD9D7 0%, #FEF6F3 100%);
		.goods_list {
			padding: 30rpx 0;
			width: 690rpx;
			margin: 0 auto 20rpx;

			.goods_item {
				width: 330rpx;
				height: 454rpx;
				background: #FFFFFF;
				// box-shadow: 0rpx 3rpx 3rpx 0rpx #F1F1F1;
				border-radius: 30rpx;

				.img_box {
					height: 330rpx;
					border-radius: 30rpx;
				}

				.info {
					padding: 16rpx;

					.title {
						font-size: 25rpx;
						font-weight: 500;
						color: #333333;
						line-height: 33rpx;
					}

					.price {
						font-weight: 600;
						font-size: 24rpx;
						color: transparent;
						background: rgba(255, 11, 11, 1);
						background-clip: text;

						text:nth-child(2) {
							font-size: 32rpx;
						}
					}
				}
			}
		}
	}
</style>