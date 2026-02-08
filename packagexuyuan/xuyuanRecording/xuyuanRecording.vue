<template>
	<view class="container">
		<Header backColor="#3D3834" titleColor='#3D3834' title="许愿记录"></Header>
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
		
			<view class="item" v-for="(item,index) in list" :key="index">
				<view class="item_date">获得时间:{{item.addtime}}</view>
				<view class="flex mt24 ">
					<scroll-view scroll-x style="width: 390rpx;">
						<view class="f-c">
							<view class="f-d-c mr7" v-for="(k,i) in item.list" :key="i">
								<view class="itemback f-c-c">
									<image :src="k.imgurl" class="item_img"></image>
								</view>
								<text class="item_title t-c omit mt10">{{k.title}}</text>
							</view>
						</view>
					</scroll-view>
					<image :src="$indexImg('img/k98.png')" class="item_arrow ml25 mr25 mt35"></image>
					<view class="f-d-c">
						<image :src="item.product_imgurl" class="item_img"></image>
						<text class="item_title t-c omit mt10">{{item.product_title}}</text>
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