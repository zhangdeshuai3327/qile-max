<template>
	<view>
		<view class="container f-c f-d-c">
			<image class="nodata mb10" :src="$img1('img/nodata.png')" />
			<view class="text_1">
				~ 暂无相关数据 ~
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "Nodata",
		data() {
			return {

			};
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		.nodata {
			width: 240rpx;
			height: 240rpx;
		}

		.text_1 {
			font-size: 24rpx;
			font-weight: 500;
			color: gray;
		}
	}
</style>
