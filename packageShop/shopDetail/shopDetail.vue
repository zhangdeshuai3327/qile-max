<template>
	<view class="container shop-detail-container">
		<Header :immersive="true" class="shop-detail-header" title=" ">
			<image :src="$indexImg('order-buy-car.png')" @click="_A.go('packageWarehouse/gouwu/gouwu')" class="card-btn"
				style="" mode="">
			</image>
		</Header>

		<view v-if="bannerImages.length" class="shop-detail-banner">
			<swiper
				class="shop-detail-swiper"
				:indicator-dots="bannerImages.length > 1"
				indicator-color="rgba(0,0,0,0.25)"
				indicator-active-color="#965538"
				:autoplay="bannerImages.length > 1"
				:interval="4000"
				:circular="bannerImages.length > 1"
				:duration="400"
			>
				<swiper-item v-for="(src, idx) in bannerImages" :key="idx">
					<image class="shop-detail-banner-img" :src="src" mode="aspectFill" />
				</swiper-item>
			</swiper>
		</view>

		<view class="box1 f-c">
			<view class="box1-content" style="width: 750rpx;">
				<!-- 预售模式 -->
				<template v-if="detail.is_ys == 1">
					<view class="ys-price-row f-j-c">
						<view class="f-c ys-left">
							<view class="ys-deposit-label">定金</view>
							<view class="ys-deposit-price">¥{{ detail.deposit }}</view>
						</view>
						<view class="ys-tag-wrap f-c">
							<view class="ys-tag">定金预售</view>
							<view class="ys-days">距结束{{ detail.expiration_day }}天</view>
						</view>
					</view>
					<view class="ys-full-price f-c" @click="pay(0)">
						<text class="ys-full-label">预估到手：</text>
						<text class="ys-full-price-num">¥{{ detail.price }}</text>
						<text class="ys-arrow">＞</text>
					</view>
				</template>
				<!-- 普通模式 -->
				<template v-else>
					<view class="f-j-c">
						<view class="price">¥ {{ detail.price }}</view>
					</view>
				</template>
				<view class="title">{{ detail.title }}</view>
				<view class="f-c box1-desc">
					<view class="mr20"><text>库存：</text>{{ detail.stock }}</view>
					<view><text>月销：</text>{{ detail.sales }}</view>
				</view>
			</view>
		</view>



		<view class="box2 mt40 ">
			<view class="t-l title mb20 pl20">商品详情</view>
			<scroll-view scroll-y="true" style="padding: 0 20rpx;">
				<u-parse :html="detail.content"></u-parse>
			</scroll-view>
		</view>

		<view class="fixed fixedbto f-j-c">
			<view class="btn1 f-c-c" @click="pay(1)">加入购物车</view>

			<view v-if="detail.is_ys == 1" class="btn btn-ys f-c-c"
				@click="_A.go('/packageShop/shopDetailPay/shopDetailPay?id=' + detail.id + '&selnum=' + detail.selnum + '&is_ys=' + detail.is_ys), $refs.gouwuPop.close()">
				支付定金</view>
			<view v-else class="btn f-c-c" @click="pay(0)">立即购买</view>
		</view>

		<uni-popup ref="gouwuPop" type="bottom">
			<view class="gouwupop">
				<view class="top1">

				</view>
				<view class="gouwupop1 f-j-c">
					<view class="close"></view>				
					<view v-if="payImgIndex == 1" class="title">
						<image class="wh100" :src="$indexImg('img/k85.png')" mode=""></image>
					</view>
					<view v-else class="title1">
						<text v-if="detail.is_ys == 1">优惠明细</text>						
						<text v-else>立即购买</text>
					</view>
					<view @click="$refs.gouwuPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>

				<view v-if="detail.is_ys != 1" class="gouwupop2 f-c">
					<view class="gouwupop1-img">
						<image :src="detail.imgurl" mode=""></image>
					</view>
					<view class="gouwupop1-title ml20">
						<view>
							<view class="tex1">{{ detail.title }}</view>
							<view class="mt10 tex2">库存：{{ detail.stock }}</view>
						</view>
						<view class="price mb5">￥{{ detail.price }}</view>
					</view>
				</view>

				<view class="gouwupop3">
					<!-- 预购：优惠明细样式 -->
					<template v-if="detail.is_ys == 1 && payImgIndex != 1">
						<view class="discount-detail">
							<view class="discount-detail-card">
								<view class="discount-detail-price">¥{{ detail.price }}</view>
								<view class="discount-detail-label">到手价约</view>
							</view>
							<view class="discount-detail-calc">
								<view class="discount-detail-formula">
									<text class="discount-detail-prefix">到手价 = </text>
									<view class="discount-detail-col">
										<text class="discount-detail-val">&nbsp; ¥{{ detail.old_price }} &nbsp;</text>
										<text class="discount-detail-tag">原价 </text>
									</view>
									<view class="discount-detail-col">
										<text class="discount-detail-val">&nbsp; - ¥{{ detail.discount_price }}</text>
										<text class="discount-detail-tag">优惠券</text>
									</view>
								</view>
							</view>
						</view>
					</template>
					<!-- 普通：订单价格 -->
					<view v-else class="gouwupop3-1 f-j-c">
						<view>订单价格</view>
						<view class="price">￥{{ Number(detail.price * detail.selnum).toFixed(2) }}</view>
					</view>
					<view v-if="detail.is_ys != 1" class="gouwupop3-1 f-j-c">
						<view>兑换数量</view>
						<view class="number f-j-c">
							<view @click="jian()" class="f-c">
								<image :src="$indexImg('img/k21.png')" mode=""></image>
							</view>
							<view class="f-c">{{ detail.selnum }}</view>
							<view @click="jia()" class="f-c">
								<image :src="$indexImg('img/k22.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>

				<view v-if="payImgIndex == 1"
					@click="addshopping()"
					class="btn f-c-c">
					确认
				</view>
				<view v-else
					@click="goShopPay()"
					class="btn f-c-c">
					{{ detail.is_ys == 1 ? '支付定金' : '立即购买' }}
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
export default {
	data() {
		return {
			payImgIndex: 0,
			detail: {}
		}
	},
	onLoad(option) {
		this.$request({
			url: 'product_detail',
			data: {
				product_id: option.id
			},
			success: res => {
				this.detail = res.product
				console.log('product_detail', this.detail)
				this.$set(this.detail, 'selnum', 1)
			}
		})
	},
	onReady() {

	},
	computed: {
		bannerImages() {
			const d = this.detail
			if (!d || typeof d !== 'object') return []
			let urls = d.imgurls
			if (typeof urls === 'string') {
				try {
					urls = JSON.parse(urls)
				} catch (e) {
					urls = null
				}
			}
			if (Array.isArray(urls) && urls.length) {
				return urls
					.map((u) => (typeof u === 'string' ? u : (u && (u.url || u.imgurl || u.image)) || ''))
					.filter(Boolean)
			}
			if (d.imgurl) return [d.imgurl]
			return []
		}
	},
	methods: {
		goShopPay() {
			const ys = this.detail.is_ys ? parseInt(this.detail.is_ys) : 0
			this._A.go('/packageShop/shopDetailPay/shopDetailPay?id=' + this.detail.id + '&selnum=' + this.detail.selnum + '&is_ys=' + ys)
			this.$refs.gouwuPop.close()
		},
		addshopping() {
			this.$request({
				url: 'product_cart_add',
				data: {
					product_id: this.detail.id,
					num: this.detail.selnum
				},
				success: res => {
					uni.showToast({
						icon: 'none',
						title: '加入成功',
						success() {
							this.$refs.gouwuPop.close()
						}
					})
				}, error: res => {
					this.$refs.gouwuPop.close()
				}
			})
		},
		pay(i) {
			this.payImgIndex = i

			if (i == 0) {
				this.$request({
					url: 'product_order_info',
					data: {
						product_id: this.detail.id,
						buy_num: 1,
						pay_type: 1,
						is_yue: 1
					},
					success: res => {
						this.$refs.gouwuPop.open()
					}
				})
			} else {
				this.$refs.gouwuPop.open()
			}
		},
		jian() {
			if (this.detail.selnum == 1) {
				uni.showToast({
					icon: 'none',
					title: '数量不能低于1'
				})

				this.detail.selnum
			}
			this.detail.selnum = this.detail.selnum - 1
		},
		jia() {

			if (this.detail.selnum == this.detail.stock) {
				uni.showToast({
					icon: 'none',
					title: '数量不能大于库存'
				})
				return
			}
			this.detail.selnum = this.detail.selnum + 1
		}
	}
}
</script>

<style lang="scss" scoped>
@import 'shopDetail.scss';
</style>
