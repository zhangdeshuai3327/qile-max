<template>
	<view class="container">
		<image 
      class="container-bg" 
      :src="$indexImg('xuyuanbcg.png')" 
      mode="aspectFill"
	  />
	<Header titleImage="/static/images/title.png" class="header" backColor="#FFFAE5" :isBack="false">
		<view class="custom-back" :style="{ paddingTop: ($globalData.statusBarHeight || 0) + 'px' }" @click="goBack">
			<image src="/static/images/xuyuanback.png" mode="aspectFit"></image>
		</view>
	</Header>
		<view class="top2 f-j-c">
			<view class="tab1 f-c">
				<view @click="changeCurrent1(index)" :key="index" v-for="(item,index) in nav" class="tab1-1 mr30" :class="{'act':current1 == index}">{{item.title}}</view>
			</view>
		</view>
		
		<!--<view @click="_A.go('packagexuyuan/xuyuanList/xuyuanList')" class="absolute left-total mt52 f-c-c">
			<view class="ml100">
				<view>全</view>
				<view>部</view>
				<view>({{total_num}})</view>
			</view>
		</view>-->
		
		<swiper circular class="swiper mt20" :display-multiple-items="1" previous-margin="150rpx" next-margin="150rpx"
			:current="swiperCurrent" @change="swipeChange">
			<template v-for="(item,index) in wishList">
				<swiper-item v-if="item">
					<view class="swiper-item" :class="{'swiper-item-active': swiperCurrent==index}">     
					<view class="item-wrap"> 
					
						<view class="item f-d-c a-c j-s">
							<view class="item_img relative">
								<image :src="item.imgurl" class="wh100 mt5"></image>
							</view>	
						</view>
							<image 
							class="item-frame" 
							:src="$indexImg('xy_item_bcg.png')" 
							mode="aspectFit"
							/>
						</view>

						<view class="item_status">
							<image src="/static/images/item_status.png" mode="" style="position:absolute;top:0;left:0;width:324rpx;height:48rpx;z-index:0;"></image>
							<view class="item_chosen_price">￥{{item.price}}</view>					
							<view class="item_stock">商品限量：<text>{{item.stock}}</text></view>
						</view>
						<view class="item_title t-c">{{item.title}}</view>
					</view>
				</swiper-item>
			</template>
		</swiper>
		
		<view class="box1 relative">
			<view class="absolute" style="right: 30rpx;width: 475rpx;">
				<!--<view class="box1-1" :style="{ left: shu2 < 10 ? '-7%' : shu2 >= 70 ? '33%' : `calc(${shu2}% - 17%)` }" style="position: relative;">{{shu2}}%</view>-->
			</view>
			
			<view class="f-j-c">
				<view class="quanyi1_progress ml25">
					<view :style="{width: `${shu2}%`}"></view>
				</view>
			</view>

			<view class="progress-text">
				<view>许愿进度</view>
			<view style="text-align: right;">{{Number(shu1).toFixed(2)}}/{{ wishList[swiperCurrent] ? wishList[swiperCurrent].price : 0 }}</view>
			</view>
		</view>
		
		<view class="f-c-c">
			<image class="xuyuan-img" src="/static/images/xuyuan.png" mode=""></image>
		</view>
		
		<view class="mt15" style="color: #A19F9D;;text-align: center;font-size: 20rpx; margin-top:-25rpx; margin-bottom: 15rpx;">请选择盒库中闲置的物品作为材料</view>
	
		<view class="type-tabs f-c-c">
			<view
				v-for="(tab, idx) in typeList"
				:key="idx"
				class="type-tab"
				:class="{ 'type-tab-active': currentType === tab.type }"
				@click="changeType(tab.type)"
			>{{tab.label}}</view>
		</view>
		
		<view class="list">
			<view :key="index" v-for="(item,index) in filteredSelectList" class="item">
				<image class="item-close" src="/static/images/close.png" mode="aspectFit" @tap.stop="removeItem(item)"></image>
				<view class="f-c-c relative">
					<!---<view class="absolute back">售价: ￥{{item.out_money}}</view>-->
					<image :src="item.imgurl" mode="" style="background-color: #FFFFFF ;"></image>
				<!--	<view class="absolute back1">x{{item.buy_num}}</view>-->
				</view>
				<view class="omit mt5">{{item.title}}</view>
				<view class="omit mt5" style="font-size: 20rpx;"><text style="color: #999999;">参考价:</text> <text style="color: #FF6060;">￥{{item.price}}</text></view>
			</view>
			<view class="list-add" @tap="AddShop">十</view>
		</view>
		
		<view class="btn fixed f-c-c z-8" @tap="$u.throttle(onWishMainAction, 1000)">
			<text>{{ selectList && selectList.length > 0 ? '立即许愿' : '去抽赏' }}</text>
		</view>
	
		<view class="fixed" style="top: 13vh;display: flex;flex-flow: column;right: 30rpx;z-index: 6; position: absolute;">
			<view @click="$refs.rulePop.open(35)" class="fixed-item">
				<image style="width: 90rpx;height: 44rpx;" src="/static/images/rule.png" mode=""></image>
			</view>
			<view @click="_A.go('packagexuyuan/xuyuanRecording/xuyuanRecording')" class="fixed-item">
				<image style="width: 90rpx;height: 44rpx;" src="/static/images/record.png" mode=""></image>
			</view>
		</view>
		
		<rulePopVue img='img/k97.png' ref="rulePop"></rulePopVue>
		
		<uni-popup ref="resultPop" type="center">
			<view v-if="result" class="resultpop">
				<image style="width: 386rpx;height: 60rpx;" :src="$indexImg('img/k100.png')" mode=""></image>
				<view class="box1 f-c-c">
					<image :src="result.imgurl" mode=""></image>
				</view>
				<view class="title t-c">溢出赏品价值</view>
				<view class="price mt15 t-c">获得{{Number(result.yichu_money).toFixed(0)}}颗钻石</view>
				<view class="f-c-c wh100 mt15">
					<view @click="_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="btn1 f-c-c">去查看</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script src="./xuyuan">
</script>

<style lang="scss" scoped>
	@import 'xuyuan.scss';
</style>