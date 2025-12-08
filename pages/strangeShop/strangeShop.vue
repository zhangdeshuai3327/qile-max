<template>
	<view class="container">
		<Header :isBack="false" backColor="#fff" titleColor='#fff' title="商城"></Header>
		<!-- 导航 -->
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="init">
			<!-- 类型tab -->
			<view class="tab1 f-c">
				<view class="tab1-1" style="align-items: center;" @click="changeNavOneIndex(index)" :class="{'act':navOneIndex == index}" v-for="(item,index) in navOne" :key="index">
					<view class="img f-c-c">
						<image :src="item.imgurl" mode=""></image>
					</view>
					<view class="omit title mt20" style="width: 130rpx;">{{item.title}}</view>
				</view>
			</view>
			
			<view class="f-j-c" style="width: 690rpx;margin: 30rpx auto;">
				<view></view>
				<view class="tab2-right f-c">
					<view @click="changePriceSort" class="tab2-right1 f-c">
						<view>价格</view>
						<view class="tab2-right1-img f-c">
							<view v-if="sort == 1 || sort == 2" class="wh100" :style="{background:`url(${$indexImg('img/k12.png')}) no-repeat 0 0 / 100% 100%`,transform:sort==1?'rotate(180deg)':''}"></view>
							<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
						</view>
					</view>
					<view @click="changeTimeSort" class="tab2-right2 f-c">
						<view>时间</view>
						<view class="tab2-right1-img f-c">
							<view v-if="sort == 3 || sort == 4" class="wh100" :style="{background:`url(${$indexImg('img/k12.png')}) no-repeat 0 0 / 100% 100%`,transform:sort==3?'rotate(180deg)':''}"></view>
							<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 商品 -->
			<view class="shop-list mt20">
				<view @click="_A.go('pages/strangeShop/shopDetail/shopDetail?id=' + item.id)" v-for="(item,index) in shopList" :key="index" class="shop-item mt20">
					<view class="shop-item-img">
						<view class="wh100">
							<image class="wh100" :src="item.imgurl" mode=""></image>
						</view>
					</view>
					<view class="shop-item-title omit2">
						{{item.title}}
					</view>
					
					<view class="shop-item-type f-c mt10">
						<image v-if="item.is_ys == 1" class="wh100 mr10" :src="$indexImg('img/k10.png')" mode=""></image>
						<image v-if="item.is_ys == 2" class="wh100 mr10" :src="$indexImg('img/k11.png')" mode=""></image>
					</view>
					<view class="shop-item-price">
						<text>¥</text> {{item.price}}
					</view>
				</view>
			</view>
		</mescroll-body>
		
		<Tabbar :index="1" />
	</view>
</template>

<script src="./strangeShop"/>

<style lang="scss" scoped>
	@import 'strangeShop.scss';
</style>
