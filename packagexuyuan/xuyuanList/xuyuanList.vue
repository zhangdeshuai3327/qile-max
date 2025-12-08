<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="全部赏品"></Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<view class="top2 f-j-c">
				<view class="tab1 f-c">
					<view @click="changeCurrent1(index)" :key="index" v-for="(item,index) in nav" class="tab1-1 mr30" :class="{'act':current1 == index}">{{item.title}}</view>
				</view>
			</view>
			
			<!-- 商品 -->
			<view class="shop-list mt20">
				<view v-for="(item,index) in shopList" :key="index" class="shop-item mt20">
					<view class="shop-item-img">
						<view class="wh100">
							<image class="wh100" :src="item.imgurl" mode=""></image>
						</view>
					</view>
					<view class="shop-item-title omit">
						{{item.title}}
					</view>
					<view class="shop-item-title">
						需进阶值：{{item.price}}
					</view>
					<view style="display: flex;justify-content: flex-end;">
						<view @click="_A.go('packagexuyuan/xuyuan/xuyuan?id=' + item.id)" class="shop-item-type f-c-c mt10">
							去许愿
						</view>
					</view>
					
				</view>
			</view>
			
		</mescroll-body>
		
		
	</view>
</template>

<script src="./index">
</script>

<style lang="scss" scoped>
	@import 'index.scss';
</style>