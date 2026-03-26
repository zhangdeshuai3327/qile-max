<template>
	<view class="container">
		<Header backColor="#000000" titleColor='#000000' title="消费礼包"></Header>
		<view class="box1 relative">
			<view class="box1-left">
				<view class="back">每日0点后重置</view>
				<view class="tex1">{{xiaofei}}</view>
				<view class="tex2">今日累计消费</view>
			</view>
			<view class="box1-right">
				<image class="xiaofei-img" src="/static/images/xiaofei@2x.png" mode="widthFix"></image>
			</view>
		</view>
		
		<view class="list">
			<view :key="index" v-for="(item,index) in list" class="item relative">
				<view class="absolute item-1">消费满{{item.condition}}</view>
				<view class="absolute item-2 f-c"> <image :src="$indexImg('gift.png')" mode=""></image> <text style="width: 120rpx;" class="omit">礼包{{toChNum(index+1)}}</text> </view>
				<view class="absolute item-3 f-c">{{item.is_receive==1?'已达成':item.is_receive==3?'已领取':'未达成'}} </view>
				
				<scroll-view scroll-x="true" >
					<view class="scroll-list mt15">
						<view :key="index1" v-for="(item1,index1) in 1" class="scroll-item">
							<view class="scroll-item-img f-c-c">
								<image :src="$indexImg('img/k75.png')" mode=""></image>
							</view>
							<view class="title">
								{{item.yue1}}-{{item.yue2}}
							</view>
						</view>
						<view :key="index1" v-for="(item1,index1) in 1" class="scroll-item">
							<view class="scroll-item-img f-c-c">
								<image :src="item.imgurl" mode=""></image>
							</view>
							<view class="title">
								{{item.goods_title}}
							</view>
						</view>
					</view>
				</scroll-view>
				
			</view>
		</view>
		
		<view class="fixed fixedBot f-c-c">
			<view @tap="$u.throttle(lingqu, 1000)" class="f-c-c">一键领取</view>
		</view>
	</view>
</template>

<script src="./xiaofei">
</script>

<style lang="scss" scoped>
	@import 'xiaofei.scss';
</style>