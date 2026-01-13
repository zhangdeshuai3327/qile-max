<template>
	<view class="shop-list" :class="[listClass, `mode-${mode}`]">
		<ShopItem
			v-for="(item, index) in list"
			:key="item.id || index"
			:item="item"
			:mode="mode"
			:user-info="userInfo"
			:current-type="currentType"
			:price-style="priceStyle"
			:custom-class="itemClass"
			@click="handleItemClick"
		/>
	</view>
</template>

<script>
import ShopItem from '../shop-item/ShopItem.vue';

export default {
	name: 'ShopList',
	components: {
		ShopItem
	},
	props: {
		// 商品列表数据
		list: {
			type: Array,
			required: true,
			default: () => []
		},
		// 显示模式: 'home'首页 | 'shop'商城 | 'search'搜索 | 'more'更多列表
		mode: {
			type: String,
			default: 'home'
		},
		// 用户信息
		userInfo: {
			type: Object,
			default: () => ({})
		},
		// 当前类型标题
		currentType: {
			type: String,
			default: ''
		},
		// 价格样式
		priceStyle: {
			type: String,
			default: 'normal'
		},
		// 自定义列表类名
		customClass: {
			type: String,
			default: ''
		},
		// 自定义商品项类名
		itemClass: {
			type: String,
			default: ''
		}
	},
	computed: {
		listClass() {
			return this.customClass;
		}
	},
	methods: {
		handleItemClick(item) {
			this.$emit('item-click', item);
		}
	}
}
</script>

<style lang="scss" scoped>
.shop-list {
	width: 690rpx;
	min-height: 60vh;
	margin: 0 auto;
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

// 首页模式 - 瀑布流布局
.shop-list.mode-home {
	column-count: 2;
	column-gap: 28rpx;
	display: block;
}

// 商城模式
.shop-list.mode-shop {
	column-count: 2;
	column-gap: 28rpx;
	display: block;
}

// 搜索模式
.shop-list.mode-search {
	column-count: 2;
	column-gap: 28rpx;
	display: block;
}

// 更多列表模式
.shop-list.mode-more {
	column-count: 2;
	column-gap: 28rpx;
	display: block;
}
</style>

