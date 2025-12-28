<!--
 * @Date: 2022-06-28 10:24:32
 * @LastEditTime: 2025-12-28 16:51:51
 * @Description: 自定义tabbar
-->
<template>
	<view>
		<view class="_tab-bar _tab-bar-fade-in">
			<view class="_tab-bar-content"></view>
			<view class="_tab-bar-inner">
				<view class="_tab-bar-inner-bg"></view>
				<div @click="_A.go(item.path,4)" v-for="(item, i) of list" :key="i" class="_tab-bar-inner-item">
					<div class="img img-center" :class="{'img1':index == item.id}" :style="{backgroundImage:`url(${BaseTabbar(index == item.id ? item.actIcon : item.icon)})`}"/>
					<div :style="index == item.id ? 'color:#FF8E5B' : 'color:#999'">{{item.title}}</div>
				</div>
			</view>
		</view>
		
		<block v-for="(item, i) of list" :key="i" >
			<image style="position: fixed;left: 1000%;width: 0;height: 0;" :src="BaseTabbar(item.icon)" ></image>
			<image style="position: fixed;left: 1000%;width: 0;height: 0;" :src="BaseTabbar(item.actIcon)" ></image> 
		</block>
	</view>
</template>

<script>
	export default {
		name: 'tab-bar',
		props: {
			index: {
				type: [String, Number],
				default: 0
			}
		},
		data() {
			return {
				list: [{
						id: 0,
						icon: 'tab1.png',
						actIcon: 'tab1_act.png',
						title: '首页',
						path: 'pages/strangeHome/strangeHome'
					},
					{
						id: 1,
						icon: 'tab2.png',
						actIcon: 'tab2_act.png',
						title: '商城',
						path: 'pages/strangeShop/strangeShop'
					},
					{
						id: 2,
						icon: 'tab3.png',
						actIcon: 'tab3_act.png',
						title: '盒柜',
						path: 'pages/strangeWarehouse/strangeWarehouse'
					},
					{
						id: 3,
						icon: 'tab4.png',
						actIcon: 'tab4_act.png',
						title: '我的',
						path: 'pages/strangeMe/strangeMe'
					}
				]
			}
		}
	}
</script>

<style lang="scss" scoped>
	._tab-bar {
		pointer-events: none;
		
		.img{
			width: 60rpx;
			height: 60rpx;
			// margin-top: -30rpx;
		}
		
		.img1{
			width: 67rpx;
			height: 67rpx;
			// margin-top: -33rpx;
		}

		width: 100%;

		&-content {
			width: 100%;
			height: calc(128rpx + constant(safe-area-inset-bottom));
			height: calc(128rpx + env(safe-area-inset-bottom));
		}

		&-inner {
			pointer-events: auto;
			width: 100%;
			padding-top: 20rpx;
			display: flex;
			justify-content: space-around;
			align-items: center;
			position: fixed;
			left: 0;
			bottom: 0;
			z-index: 100;
			padding-bottom: constant(safe-area-inset-bottom);
			padding-bottom: env(safe-area-inset-bottom);

			&-bg {
				width: 100%;
				height: calc(108rpx + constant(safe-area-inset-bottom));
				height: calc(108rpx + env(safe-area-inset-bottom));
				position: absolute;
				left: 0;
				bottom: 0;
				z-index: 0;
				background: linear-gradient( 180deg, #FFF2ED 0%, #FFFFFF 100%);
				// border: 2rpx solid #311C12;
			}

			&-item {
				position: relative;
				z-index: 1;
				width: 108rpx;
				height: 108rpx;
				top: 10rpx;
				color: #999;
				display: flex;
				align-items: center;
				flex-direction: column;
				font-size: 20rpx;
			}
		}
	}
</style>
