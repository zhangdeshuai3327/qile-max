<template>
	<view @click="handleClick" class="shop-item" :class="[customClass, `mode-${mode}`, `mode-home`]" :style="itemStyle">
		<!-- 类型标签 -->
		<image v-if="typeTagImg" class="shop-item-type-tag" :src="typeTagImg" mode="aspectFit"></image>

		<!-- 新人折扣标签 -->
		<view v-if="showDiscount && item.discount > 0" class="type1 absolute">
			<view class="f-c-c">新人</view>
			<view class="f-c-c">{{ item.discount }}折</view>
		</view>

		<!-- 商品图片 -->
		<view class="shop-item-img">
			<view class="wh100">
				<image class="wh100" :src="item.imgurl" mode=""></image>
			</view>
		</view>

		<!-- 商品标题 -->
		<view class="shop-item-title omit2">
			{{ item.title }}
		</view>
		<view v-if="mode == 'shop'" class="shoped-num">
			已售<text>{{ item.sales }}</text>件
		</view>

		<!-- 商品标签和价格 -->
		<view class="shop-item-bottom">
			<!-- 标签区域 -->
			<view v-if="showTagsArea" class="shop-item-tags">
				<!-- 一番赏/无限赏标签 -->
				<view v-if="showTags && (item.count1 > 0 || item.count2 > 0)" class="shop-item-type mt10 f-c">
					<image v-if="item.count1 > 0" class="wh100" :src="$indexImg('img/goods-itme-tag2.png')" mode=""></image>
					<image v-if="item.count2 > 0" class="wh100 ml10" :src="$indexImg('img/goods-itme-tag1.png')" mode=""></image>
				</view>

				<!-- 商城模式的标签 -->
				<view v-if="mode === 'shop' && item.is_ys" class="shop-item-type f-c">
					<image v-if="item.is_ys == 1" class="wh100 mr10" :src="$indexImg('img/goods-itme-tag2.png')" mode=""></image>
					<image v-if="item.is_ys == 2" class="wh100 mr10" :src="$indexImg('img/goods-itme-tag1.png')" mode=""></image>
				</view>
			</view>

			<!-- 商品价格 -->
			<view v-if="mode != 'shop'" class="shop-item-price">
				<view class="shop-item-price-text">
					<text>{{ '¥ ' }}</text>{{ item.price }}<text>/抽</text>
					<view class="shop-item-price-bg"></view>
				</view>
			</view>
			<view v-if="mode == 'shop'" class="shop-item-price shop-item-price-shop">
				<view class="shop-item-price-text">
					<text>{{ '¥ ' }}</text>{{ item.price }}<text></text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'ShopItem',
	props: {
		// 商品数据
		item: {
			type: Object,
			required: true,
			default: () => ({})
		},
		// 显示模式: 'home'首页 | 'shop'商城 | 'search'搜索 | 'more'更多列表
		mode: {
			type: String,
			default: 'home'
		},
		// 用户信息，用于判断是否显示新人折扣
		userInfo: {
			type: Object,
			default: () => ({})
		},
		// 当前类型标题（用于判断是否显示折扣）
		currentType: {
			type: String,
			default: ''
		},
		// 价格样式: 'home'首页样式 | 'normal'普通样式
		priceStyle: {
			type: String,
			default: 'normal'
		},
		// 自定义类名
		customClass: {
			type: String,
			default: ''
		}
	},
	computed: {
		typeTagImg() {
			const map = {
				1: '/static/images/02.png',
				2: '/static/images/01.png',
				3: '/static/images/03.png',
				4: '/static/images/04.png',
			};
			return map[this.item.type_id] || '';
		},
		// 是否显示新人折扣
		showDiscount() {
			if (this.mode === 'shop') return false;

			return this?.userInfo?.is_new == 1 &&
				(this.currentType === '无限赏' || this.currentType === '一番赏') &&
				this.item.discount > 0;
		},
		// 是否显示标签（除了商城模式）
		showTags() {
			// return this.mode !== 'shop';
			return true;
		},
		// 是否显示标签区域
		showTagsArea() {
			if (this.mode === 'shop') {
				return this.item.is_ys > 0;
			}
			return this.item.count1 > 0 || this.item.count2 > 0;
		},
		// 组件样式
		itemStyle() {
			return '';
		}
	},
	methods: {
		handleClick() {
			this.$emit('click', this.item);
		}
	}
}
</script>

<style lang="scss" scoped>
// .shop-item:first-child {
// 	margin-top: 14rpx;
// }
.shop-item {
	width: 334rpx !important;
	padding-bottom: 20rpx;
	background: #F0EBE4;
	border-radius: 16rpx 16rpx 16rpx 16rpx;
	border: 2rpx solid #965538;
	break-inside: avoid;
	margin-bottom: 20rpx;
	display: inline-block;
	position: relative;

	.shop-item-type-tag {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 9;
		width: 100rpx;
		height: 40rpx;
	}

	.type1 {
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 20rpx;
		color: #FFFFFF;
		width: 60rpx;
		height: 74rpx;
		top: 0;
		left: 0;
		background: url($indexImg + 'img/k216.png') no-repeat 0 0 / 100% 100%;
		z-index: 9;
	}

	.shop-item-img {
		width: 100%;
		height: 320rpx;
		margin: 0 auto 8rpx auto ;
		border-radius: 16rpx 16rpx 16rpx 16rpx;
		overflow: hidden;
	}

	.shop-item-title {
		width: 310rpx;
		margin: 0 auto;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 26rpx;
		color: #35302D;
		line-height: 40rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		min-height: 80rpx;
	}

	.shoped-num {
		font-family: PingFang SC, PingFang SC;
		font-weight: 400;
		font-size: 20rpx;
		color: #A19F9D;
		line-height: 28rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		margin-left: 12rpx;
		margin-top: 4rpx;

		text {
			color: #FF6927;
		}
	}

	.shop-item-bottom {
		display: flex;
		width: 100%;
		justify-content: space-between;
		align-items: flex-end;
	}

	.shop-item-tags {
		flex: 1;
	}

	.shop-item-type {
		width: 84rpx;
		height: 32rpx;
		margin-left: 10rpx;
		display: flex;
		align-items: center;

		image {
			width: 84rpx;
			height: 32rpx;
		}
	}

	.shop-item-price {
		margin: 13rpx 10rpx 0 0;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-size: 32rpx;
		color: #FF6927;
		line-height: 36rpx;
		text-align: right;
		font-style: normal;
		text-transform: none;
		display: flex;
		align-items: end;
		justify-content: flex-end;
		position: relative;
		font-weight: 600;

		text {
			font-size: 28rpx;
			color: #FF6927;
		}

		.shop-item-price-bg {
			position: absolute;
			background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
			min-width: 110rpx;
			width: 100%;
			height: 10px;
			bottom: 4rpx;
			right: 0;
			z-index: -1;
		}

		.shop-item-price-text {
			position: relative;
			z-index: 11;
			color: #000000;
			font-weight: 700;
			white-space: nowrap;
			padding: 0 10rpx 0 6rpx;

			text {
				font-size: 24rpx;
				color: #3D3834;
				font-weight: 500;
			}
		}
	}

	.shop-item-price-shop {
		.shop-item-price-text {
			font-family: D-DIN, D-DIN;
			font-weight: 700;
			font-size: 40rpx;
			color: #FF6927;
			line-height: 28rpx;
			text-align: right;
			font-style: normal;
			text-transform: none;

			text {
				font-size: 24rpx;
				color: #FF6927;
			}
		}
	}
}

.shop-item-type {
	image {
		width: 64rpx !important;
	}
}

.mode-home {
	width: 100%;
	background: #FFFDFD;
	box-shadow: 0px 1px 6px 0px rgba(255, 230, 176, 0.9);
	border-radius: 12px 12px 12px 12px;
	border: none;
	padding: 8rpx;
}

// 首页样式
.shop-item.mode-home {
	width: 100%;
	background: #FFFDFD;
	box-shadow: 0px 1px 6px 0px rgba(255, 230, 176, 0.9);
	border-radius: 12px 12px 12px 12px;
	border: none;
}
</style>
