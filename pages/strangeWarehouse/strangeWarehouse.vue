<template>
	<view class="container">
		<view class="box-head">
		<Header :isBack="false" titleColor="#3D3834" ></Header>
		
		
		<view class="top1 f-c">
			<view @click="changeCurrent(1)" class="top1-1" :class="{'act':current == 1}">赏品</view>
			<view @click="changeCurrent(5)" class="top1-1" :class="{'act':current == 5}">商城</view>
			<view @click="changeCurrent(7)" class="top1-1" :class="{'act':current == 7}">许愿</view>
		</view>
		
		<view class="top2 f-j-c">
			<view  class="tab1 f-c">
				<view @click="changeCurrent1(1)" class="tab1-1" :class="{'act':current1 == 1}">待发货</view>
				<view v-if="current != 7" @click="changeCurrent1(2)" class="tab1-1 ml30" :class="{'act':current1 == 2}">预售款</view>
			</view>
			<view class="top2-right f-c">
				<view @click="_A.go('packagexuyuan/xuyuan/xuyuan')" class="top2-right1 mr20 f-c-c">
					<image style="width: 128rpx;height: 56rpx;" src="/static/images/heku1.png" mode=""></image>
				</view>
				<view @click="_A.go('packageWarehouse/safe/safe?type=' + current)" class="top2-right2 f-c-c">
					<image style="width: 128rpx;height: 56rpx;" src="/static/images/heku2.png" mode=""></image>
				</view>
			</view>
		</view>
		
		<view class="topfixed f-j-c">
			<view>
				已选 <text style="color: #FF8E5B;">{{selectNum}}</text> 个，预计邮费 {{selectNum >= info.free_shipping ? 0 : Number(info.yunfei)}} 元，满{{info.free_shipping}}个包邮。
			</view>
			<view @click="totalCheck" class="f-c">
				<image :src="$indexImg(total ? 'img/k62.png' : 'img/k19.png')" style="width: 30rpx;height: 30rpx;margin-right: 10rpx;" mode=""></image>全选
			</view>
		</view>
	</view>
		<view  :style="{ height: 10 + 'px' }"></view>
		<mescroll-uni height="1100rpx" ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption" style=" background: linear-gradient( 180deg, #FFF9E8 0%, #F6F6F6 100%);">
			
			<view class="cang-list"  >
				<view v-for="(item,index) in list" class="cang-item mb40">
					<view class="relative">
						<image :src="item.imgurl" mode=""></image>
						<image :src="$indexImg(item.is_lock== 1 ? 'img/k24.png' : 'img/k23.png')" class="absolute suo" mode=""></image>
						<image v-if="item.order_type == 2" :class="item.shang_id >= 14 ? 'image5' : 'image4'" class="absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode=""></image>
						<image v-if="item.order_type == 3" class="image3 absolute" :src="$indexImg('img/p' + item.shang_id + '.png')" mode=""></image>
						<view class="absolute back">x{{item.count}}</view>
					</view>
					<view class="omit">
						{{item.title}}
					</view>
					<view class="omit price mt10">
						￥{{Number(item.price).toFixed(2)}}
					</view>
					<view class="bottom-box f-j-c">
						<view @click="jian(item,index)" class="minus-btn">-</view>
						<view class="quantity-display">{{item.buy_num}}</view>
						<view @click="jia(item,index)" class="plus-btn">+</view>
					</view>
				</view>
			</view>
		</mescroll-uni>
		
		
		
		<view class="indexBottom fixed f-j-c z-5">
			<view class="fahuo" @click="fahuo">立即发货</view>
			<view class="moveIn" @click="$refs.tishiPop.open()">存入保险柜</view>
		</view>
		
		<uni-popup ref="tishiPop" type="bottom">
			<view class="safepop">
				<view class="fahuopop1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<text>存入保险箱</text>
					</view>
					<view @click="$refs.tishiPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<view class="fahuopop2">
					<view class="title f-j-c mb30">
						<view style="color: #A19F9D;">已选赏品</view>
						<view class="tex1">共<text>{{selectNum}}</text>件</view>
					</view>
					<scroll-view scroll-x="true" style="width: 650rpx;">
						<view class="list">
							<view v-for="item in selectedGoods" class="content relative">
								<view class="absolute w100" style="background: rgba(0,0,0,0.3);top: 140rpx;border-radius: 0 0 20rpx 20rpx;color: #fff;z-index: 2;font-size: 20rpx;">x{{item.buy_num}}</view>
								<view>
									<image class="image1" :src="item.imgurl" mode=""></image>
								</view>
								<view style="color: #000000;">{{item.title}}</view>
								<view class="price">¥{{Number(item.price).toFixed(2)}}</view>
							</view>
						</view>
					</scroll-view>
				</view>
				
				<view @tap="$u.throttle(yiru, 1000)" class="btn f-c-c">
					确定存入保险柜
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="fahuoPop" type="bottom">
			<view v-if="fahuoResult" class="fahuopop">
				<view class="top2">
					
				</view>
				<view class="fahuopop1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<!--<image class="wh100" :src="$indexImg('img/k89.png')" mode=""></image>-->
						<text>立即发货</text>
					</view>
					<view @click="$refs.fahuoPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<view class="fahuopop2">
					<view class="title f-j-c mb30">
						<view style="color: #A19F9D;">已选赏品</view>
						<view class="tex1">共<text>{{selectNum}}</text>件</view>
					</view>
					<scroll-view scroll-x="true" style="width: 650rpx;">
						<view class="list">
							<view v-for="item in fahuoResult.goods" class="content relative">
								<view class="absolute w100" style="background: rgba(0,0, 0, 0.3);top: 140rpx;border-radius: 0 0 20rpx 20rpx;color: #fff;z-index: 2;font-size: 20rpx;">x{{item.number}}</view>
								<view>
									<image class="image1" :src="item.imgurl" mode=""></image>
								</view>
								<view style="color: #000000;">{{item.title}}</view>
								<view class="price">¥{{item.price}}</view>
							</view>
						</view>
					</scroll-view>
				</view>
				
				<view class="fahuopop4 f-j-c">
					<view class="f-c" @click="checkAddress" v-if="fahuoResult.address == ''">
						<view class="f-c mb20">
							
						</view>
						<view>请选择收货地址</view>
					</view>
					<view v-else>
						<view class="f-c mb20">
							<view>{{fahuoResult.address.name}}</view>
							<view class="ml30">{{fahuoResult.address.mobile}}</view>
						</view>
						<view>{{fahuoResult.address.province}}{{fahuoResult.address.county}}{{fahuoResult.address.city}}{{fahuoResult.address.address}}</view>
					</view>
					<view class="f-c" @click="checkAddress" v-if="fahuoResult.address == ''">
						<image :src="$indexImg('img/k90.png')" mode=""></image>
					</view>
				</view>
				
				<view class="fahuopop3">
					<view class="fahuopop3-1 f-j-c">
						<view class="price">运费(满5件包邮)</view>
						<view class="price">￥{{fahuoResult.result.order_money}}</view>
					</view>
					<view class="fahuopop3-1 f-j-c">
						<view class="price">备注</view>
						<input type="text" style="text-align: right;" placeholder="请输入备注说明"/>
					</view>
				</view>
				
				<view class="title mt20 mb20 ml40" style="font-weight: 600;">支付方式</view>
				<view class="pay mb20">
					
					<!-- #ifdef MP-WEIXIN -->
					<view @click="swichPay(payType == 0 || payType == 3 || payType == 2 ? 1 : 0)" class="pay1 f-j-c">
						<view class="f-c">
							<image class="image1" :src="$indexImg('img/k87.png')" mode=""></image>微信支付
						</view>
						<view class="f-c">
							<image class="image2" :src="$indexImg(payType == 1 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
						</view>
					</view>
					<!-- #endif -->
					
					<!-- #ifndef MP-WEIXIN -->
					<view @click="swichPay(payType == 0 || payType == 1 || payType == 2 ? 3 : 0)" class="pay1 f-j-c">
						<view class="f-c">
							<image class="image1" :src="$indexImg('img/k87.png')" mode=""></image>微信支付
						</view>
						<view class="f-c">
							<image class="image2" :src="$indexImg(payType == 3 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
						</view>
					</view>
					<view @click="swichPay(payType == 0 || payType == 1 || payType == 3 ? 2 : 0)" class="pay1 f-j-c">
						<view class="f-c">
							<image class="image1" :src="$indexImg('img/k88.png')" mode=""></image>支付宝支付
						</view>
						<view class="f-c">
							<image class="image2" :src="$indexImg(payType == 2 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
						</view>
					</view>
					<!-- #endif -->
					
					
					<view @click="is_stone = !is_stone" class="pay1 f-j-c">
						<view class="f-c">
							<image class="image1" :src="$indexImg('img/k51.png')" mode=""></image>钻石抵扣￥{{fahuoResult.result.use_yue}}(钻石：￥{{yue}})
						</view>
						<view class="f-c">
							<image class="image2" :src="$indexImg(is_stone ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
						</view>
					</view>
				</view>
				
				<view @tap="$u.throttle(payment, 1000)" class="btn f-c-c">
					确认发货
				</view>
			</view>
		</uni-popup>
		
		<Tabbar :index="2" />
	</view>
</template>

<script src="./strangeWarehouse">
	
</script>

<style lang="scss" scoped>
	@import 'strangeWarehouse.scss';
</style>
