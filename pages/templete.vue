<template>
	<view>
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">

		</mescroll-body>


		<!-- 背景图/商品图/轮播图 -->
		<view class="img-center" :style="{backgroundImage:`url(${1})`}"></view>
		
		<view class="" :style="{background:`url(${$img1('img/default_user.png')}) no-repeat 0 0 / 100% 100%`}">
		</view>

		<view class="img-center" :style="{backgroundImage:`url(${$img1('img/default_user.png')})`}"></view>


		<!-- 放到服务器的图片 -->
		<image class="icon " :src="$img1('img/default_user.png')" />
		
		<u-parse :html="rule"></u-parse>
	</view>
</template>

<style lang="scss" scoped>
	.index {
		background: url($img1 + 'img/aaaaaa.png') no-repeat 0 0 / 100% 100%;
		
		font-weight: 600;
		font-size: 24rpx;
		color: transparent;
		background: linear-gradient(90deg, #FF3029 46%, #F78C1A 100%);
		background-clip: text;
	}
</style>
<script>
	var _A;
	export default {
		data() {
			return {
				// 下拉刷新配置信息
				downOption: {
					auto: false, //是否在初始化完毕之后自动执行一次下拉刷新
					use: true // 是否下拉刷新
				},

				// 上拉加载的配置
				upOption: {
					use: true, //是否上拉加载
					page: {
						size: 10 // 每页数据的数量,默认10
					}
				},

				rule: ''
			};
		},
	
		onLoad(options) {
			_A = this._A;
			_A.toast();
		},
		onShow() {
			
		},
		onReady() {
			// 重置列表数据为第一页  
			this.mescroll.resetUpScroll()
		},
		methods: {
			/**
				@desc: 商品列表
			*/
			init(page) {
				this.$request({
					url: 'product_index',
					data: {
						page: 1
					},
					Loading: true,
					success: res => {
						console.log(res);
						this.mescroll.endBySize(1, 1)
						
					},
					error : err => {
						this.mescroll.endBySize(0, 0)
					}
				})

			},
		},
		onHide() {
			// 跳转代码
			uni.navigateTo({
				url: `/pages/coupon/coupon?cate=2&nums=${that.buy_num}&goods_id=${that.goods_id}`,
				events: {
					someEvent: function(data) {
						that.coupon_all = data
						that.coupon_all_price = that.coupon_all.hui_price
						that.order(that.buy_num, that.buy_type)
					}
				}
			})
			
			// 返回代码
			const eventChannel = this.getOpenerEventChannel()
			eventChannel.emit('someEvent', this.countpount)
			uni.navigateBack()
		}
	}
</script>

