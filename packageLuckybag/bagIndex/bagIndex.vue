<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="福袋"></Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<view class="tab">
				<view @click="changeNavIndex(index)" class="tab-1 f-c-c" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav">
					{{item.title}}
				</view>
			</view>
			
			<view class="list mt30">
				<view @click="_A.go('packageLuckybag/bagDetail/bagDetail?id=' + item.id)" v-for="(item,index) in list" :key="index" class="item f-c">
					<view class="ml20 mr20">
						<image style="width: 178rpx;height: 178rpx;" :src="item.imgurl" mode=""></image>
					</view>
					<view v-if="navIndex == 0" style="display: flex;flex-flow: column;justify-content: space-between;height: 178rpx;">
						<view class="tex1">{{item.title}}</view>
						<view class="tex2">￥{{item.price}}</view>
						<view class="tex3">{{item.money_end_time}}</view>
						<view class="tex4">消费满 <text>{{item.xiaofei}}/{{item.flow_amount}}</text> 可购买</view>
					</view>
					
					<view v-if="navIndex == 1" style="display: flex;flex-flow: column;justify-content: space-between;height: 178rpx;">
						<view class="tex1">{{item.title}}</view>
						<view class="tex4">
						  <text style="text-decoration: line-through;">￥{{item.price}}</text> ￥{{item.price}}
						</view>
					</view>
					
					<view v-if="navIndex == 2" style="display: flex;flex-flow: column;justify-content: space-between;height: 178rpx;">
						<view class="tex1">{{item.title}}</view>
						<view class="tex2">￥{{item.price}}</view>
						<view v-if="item.count1 > 0 || item.count2 > 0" class="tex4">
							<image v-if="item.count1 > 0" style="width: 76rpx;height: 32rpx;" :src="$indexImg('img/goods-itme-tag2.png')" mode=""></image>
							<image v-if="item.count2 > 1" style="width: 76rpx;height: 32rpx;" :src="$indexImg('img/goods-itme-tag1.png')" mode=""></image>
						</view>
					</view>
				</view>
			</view>
			
		</mescroll-body>
		
		
	</view>
</template>

<script src='./backIndex'>
	
	
</script>

<style lang="scss" scoped>
	@import 'bagIndex.scss';
</style>