<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="福袋详情"></Header>
		
		<view class="box1 f-c">
			<view class="ml20 mr20">
				<image style="width: 178rpx;height: 178rpx;" :src="detail.imgurl" mode=""></image>
			</view>
			<view style="height: 178rpx;">
				<view class="tex1 mb20">￥{{detail.price}}</view>
				<view class="tex2">{{detail.title}}</view>
			</view>
		</view>
		
		<view class="box2 f-c">
			{{detail.info}}
		</view>
		
		<view class="box3">
			<image @click="$refs.rulePop.open(33)" :src="$indexImg('img/k36.png')" mode=""></image>
			<image @click="_A.go('pages/strangeWarehouse/strangeWarehouse',4)" :src="$indexImg('img/k35.png')" mode=""></image>
			<view>
				<!-- #ifdef MP-WEIXIN -->
				<button
					style="width: 88rpx;height: 88rpx;"
				  class="share-btn2" 
				  open-type="share"
				>
				</button>
				<!-- #endif -->
				<!-- #ifndef MP-WEIXIN -->
				<image @click="_A.share(detail.title,detail.imgurl)" :src="$indexImg('img/k34.png')" mode=""></image>
				<!-- #endif -->
			</view>
		</view>
		
		<view class="box4 relative">
			<view class="f-j-c mb30">
				<view class="box4-1 f-c">
					<view class="tex1">指定选择</view>
					<view class="ml20 f-c-c">
						<image :src="$indexImg('img/k65.png')" mode=""></image>可选
					</view>
					<view class="ml20 f-c-c">
						<image :src="$indexImg('img/k66.png')" mode=""></image>已售
					</view>
				</view>
				<view>剩余:<text>{{detail.shenyu}}/{{detail.zongshu}}</text></view>
			</view>
			
			<view class="box4-2 w100">
				<view class="f-c relative box4-2-1 mt38" :style="{zIndex:iszhankai?'8':'0'}" v-for="(item1,index1) in bagArr_res">
					<view @click="checkHao(index1,index)" :style="{background:`url(${item.status == 1 ? $indexImg('img/k66.png') : item.status == 2 ? $indexImg('img/k65.png') : $indexImg('img/k65_1.png')})  no-repeat 0 0 / 100% 100%`}" class="item f-c-c" v-for="(item,index) in item1">
						<view class="ml5 mt18" v-if="item.status == 2">{{item.w_id}}</view>
						<view class="ml5 mt18" v-else-if="item.status == 1">已售</view>
					</view>
					
					<view class="absolute box4-2-1-img" ></view>
					
				</view>
			</view>
			
			<view class="box4-3 absolute" :class="{'box4-3-1':iszhankai}">
				<view @click="zhankai" class="zhankai f-c-c">
					{{iszhankai ? '收起全部' : '展开全部'}} <image class="mt4" :style="{ transform: iszhankai ? 'rotate(180deg)' : 'rotate(0deg)' }" :src="$indexImg('img/k67.png')" mode=""></image>
				</view>
			</view>
		</view>
		
		<view class="box4 relative">
			<view class="mb30 tab f-c">
				<view @click="navIndex = 0" class="tab1 f-c-c" :class="{'act':navIndex == 0}">赏品预览</view>
				<view @click="navIndex = 1" class="tab1 f-c-c ml40" :class="{'act':navIndex == 1}">购买记录</view>
			</view>
			
			<view v-if="detail.kai_type == 3" class="box4-4 f-c-c mb30">
				结果公布方式：<text>{{detail.money_end_time}}到时即开</text>
			</view>
			
			<view v-if="navIndex == 0" class="box4-5 w100 z-10">
				<view @click="yulan(item)" class="item relative f-c-c" v-for="(item,index) in shopList_res">
					<image :src="item.imgurl" mode=""></image>
					<view v-if="item.stock2 == 0" class="item-1 wh100 absolute"></view>
					<image v-if="item.stock2 == 0" class="w100 absolute" :src="$indexImg('img/k200.png')" mode=""></image>
					<image v-if="detail.is_xiaofei == 1" class="w100 absolute" :src="$indexImg('img/k199.png')" mode=""></image>
					<view class="box4-5-1 absolute">{{index + 1}}</view>
				</view>
			</view>
			<template v-else>
				<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init1" :down="downOption"
					:up="upOption">
					<view class="log-list mt30">
						<view class="log-item f-j-c" v-for="(item,index) in recordList">
							<view class="f-c">
								<view class="avatar f-c-c">
									<image class="image1" :src="item.headimg" mode=""></image>
									<image class="image2 absolute" :src="$indexImg('img/avatar.png')" mode=""></image>
								</view>
								<view class="ml20">
									<view class="title mb5">{{item.nickname}}</view>
									<view class="time mb5">{{item.addtime}}</view>
								</view>
							</view>
							<view class="imgurl relative">
								<image :src="item.status == 0 ? $indexImg('img/k199.png') : item.imgurl" mode=""></image>
								<view class="back absolute">{{item.id}}</view>
							</view>
						</view>
					</view>
				</mescroll-body>
			</template>
			
			
			<view :class="{'box4-3-1':iszhankai1}" v-if="navIndex == 0" class="box4-3 absolute">
				<view  @click="zhankai1" class="zhankai f-c-c">
					{{iszhankai1 ? '收起全部' : '展开全部'}} <image class="mt4" :style="{ transform: iszhankai1 ? 'rotate(180deg)' : 'rotate(0deg)' }" :src="$indexImg('img/k67.png')" mode=""></image>
				</view>
			</view>
		</view>
		
		<view class="fixed fixedBot f-c">
			<view class="f-j-c" style="width: 690rpx;margin: 0 auto;">
				<view>
					<view>共<text>{{totalMoney}}</text>件</view>
					<view class="mt18">合计 <text style="font-size: 38rpx;">￥{{Number(totalMoney * detail.price).toFixed(2)}}</text> </view>
				</view>
				<view class="btn f-c-c" @tap="$u.throttle(goumai, 1000)">立即购买</view>
			</view>
		</view>
		
		<rulePopVue img='img/k71.png' ref="rulePop"></rulePopVue>
		
		<mFuli></mFuli>
		<PayPop @payError='payError' :w_id='w_id' @paySuccress="paySuccress" :goods_id="goods_id" title='无限赏' order='bag_order_info' pay='bag_order_add' ref="payPop"></PayPop>
		
		<uni-popup ref="obtainPop" type="center">
			<view class="obtain">
				<image class="img-80" :src="$indexImg('img/k80.png')" mode=""></image>
				
				<view class="obtain1 relative">
					<scroll-view scroll-y="true" style="height: 800rpx;">
						<view class="obtain-1">
							<view v-for="item in result_list" class="item mt30">
								<view class="relative f-c-c">
									<image class="image2" :src="item.imgurl" mode=""></image>
								</view>
								<view class="omit">{{item.title}}</view>
							</view>
						</view>
					</scroll-view>
				</view>
				
				<view class="f-j-c obtain-bto mt50">
					<view @click="$refs.obtainPop.close(),_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="f-c-c">去盒库</view>
					<view @click="$refs.obtainPop.close()" class="f-c-c">确定</view>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="weixiaoPop" type="center">
			<view v-if="result" class="weixiao">
				<view :style="{background:`url(${$indexImg('img/k72.png')}) no-repeat 0 0 / 100% 100%`}" class="weixiao1">
					<view>
						<view class="tex1">消费进度：{{result.xiaofei}}/{{result.flow_amount}}</view>
						<view class="tex2 mt20">未达到抽赏资格！</view>
						<view class="tex1 mt30">需{{result.money_start_time}} 至 {{result.money_end_time}}期间</view>
						<view class="tex1 mt30">累计消费满￥{{result.flow_amount}}</view>
					</view>
					<view class="f-j-c" style="width: 500rpx;margin: 130rpx auto;">
						<view @click="$refs.weixiaoPop.close()" class="btn f-c-c">返回</view>
						<view class="btn1 f-c-c" @click="shenqing">申请抽赏</view>
					</view>
				</view>
				<view @click="$refs.weixiaoPop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="previewPop" type="center">
			<view class="preview">
				<view class="preview1">
					<view class="preview1-1 f-c-c"></view>
					<view style="width: 382rpx;margin: 80rpx auto 30rpx;">
						<image :src="yulanDetail.imgurl" mode=""></image>
					</view>
					<view class="tex1 mb5">{{yulanDetail.title}}</view>
					<view class="tex2 mb5">{{yulanDetail.price}}</view>
					<view class="tex2 mb5">单个获得率约为：{{yulanDetail.gailv}}</view>
					<view class="tex2 mb5">{{yulanDetail.shang_title}}</view>
				</view>
				<view @click="$refs.previewPop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script src="./bagDetail" />

<style lang="scss" scoped>
	@import 'bagDetail.scss';
	
	.preview1{
		padding: 0 30rpx;
		width: 630rpx;
		height: 722rpx;
		background: #F0EBE4;
		border-radius: 40rpx 40rpx 40rpx 40rpx;
		border: 4rpx solid #965538;
		
		image{
			width: 382rpx;
			height: 382rpx;
			border-radius: 20rpx;
		}
		
		.tex1{
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 32rpx;
			color: #333333;
			line-height: 48rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}
		
		.tex2{
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 400;
			font-size: 26rpx;
			color: #888888;
			line-height: 40rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}
		
		.preview1-1{
			position: absolute;top: -25rpx;left: 50%;transform: translate(-50%);
			width: 302rpx;
			height: 60rpx;
			background: url($indexImg + 'img/k79.png') no-repeat 0 0 / 100% 100%;
		}
	}
	
	.weixiao{
		.weixiao1{
			padding: 200rpx 40rpx 0;
			width: 690rpx;
			height: 840rpx;
			text-align: center;
			font-family: Source Han Sans CN, Source Han Sans CN;
			line-height: 36rpx;
			.tex1{
				font-weight: 400;
				font-size: 24rpx;
				color: #666666;
			}
			
			.tex2{
				font-weight: 500;
				font-size: 32rpx;
				color: #FF6927;
			}
			
			.btn{
				width: 232rpx;
				height: 72rpx;
				background: #FEEABE;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 4rpx solid #C0957D;
				
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 28rpx;
				color: #C0957D;
				line-height: 42rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
			
			.btn1{
				width: 232rpx;
				height: 72rpx;
				background: #FFE5A7;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 4rpx solid #965538;
				
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 28rpx;
				color: #894B32;
				line-height: 42rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
		}
	}
</style>