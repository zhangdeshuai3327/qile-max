<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title=" "></Header>
		<view style="height: 240rpx;"></view>
		<view class="box1">
			<view class="f-j-c box1-1">
				<view>超级奖池</view>
				<view v-if="yemianindex == 0" class="f-c"> <view class="text">距开奖还有：<u-count-down :showSeconds="true" :showMinutes="true" fontSize="22" separatorSize="22" :showHours="true" :showDays="true" :timestamp="countdownSeconds" separator="zh" @end="countDownEnd" color="#FF6927"
						separator-color="#FF6927"></u-count-down></view> </view>
			</view>
			<view class="box1-2">
				<view v-if="yemianindex == 0" class="number-container">
				  <view
				    v-for="(digit, index) in displayDigits"
				    :key="index"
					:class="{'digit-wrapper1':digit === '.'}"
				    class="digit-wrapper"
				  >
				    <!-- 如果是小数点，直接显示，不滚动 -->
				    <view v-if="digit === '.'" class="dian">
				      
				    </view>
				
				    <!-- 如果是数字，使用滚动效果 -->
				    <view v-else class="digit-roller">
				      <view
				        class="digit"
				        :class="{ 'animate': digit !== prevDigits[index] }"
				        :style="{ transform: 'translateY(' + getOffset(digit) + 'px)' }"
				      >
				        <view v-for="(n,i) in 10" :key="i" class="digit-item">
				          {{ i }}
				        </view>
				      </view>
				    </view>
				  </view>
				</view>
				
				<view v-else class="number-container">
				  <view
				    v-for="(digit, index) in displayDigits1"
				    :key="index"
					:class="{'digit-wrapper1':digit === '.'}"
				    class="digit-wrapper"
				  >
				    <!-- 如果是小数点，直接显示，不滚动 -->
				    <view v-if="digit === '.'" class="dian">
				      
				    </view>
				
				    <!-- 如果是数字，使用滚动效果 -->
				    <view v-else class="digit-roller">
				      <view
				        class="digit"
				        :class="{ 'animate': digit !== prevDigits[index] }"
				        :style="{ transform: 'translateY(' + getOffset(digit) + 'px)' }"
				      >
				        <div v-for="(n,i) in 10" :key="i" class="digit-item">
				          {{ i }}
				        </div>
				      </view>
				    </view>
				  </view>
				</view>
				
				<view class="zuan">钻石</view>
			</view>
			<view class="box1-3 f-j-c">
				<view v-if="yemianindex == 0" class="left f-c">
					<image :src="$indexImg('img/k127.png')" style="width: 26rpx;height: 26rpx;" class="ml10 mr10" mode=""></image> <u-count-down :showSeconds="false" :showMinutes="false" fontSize="22" separatorSize="22" :showHours="true" :showDays="true" :timestamp="countdownSeconds" separator="zh" @end="countDownEnd" color="#FF6927"
						separator-color="#FF6927"></u-count-down>后战令刷新
				</view>
				<view v-else class="left f-c" style="padding-left: 60rpx;padding-bottom: 5rpx;">
					战令已结束
				</view>
				<view class="right f-c">
					<view v-if="yemianindex == 0" class="btn1 f-c-c" @click="changeYemianindex(1)">上期奖池</view>
					<view v-if="yemianindex == 0" class="btn2 f-c-c ml15" @tap="$refs.jiangliPop.open()">奖励记录</view>
					<view class="btn3 f-c-c ml15" @click="_A.go('packageRule/battle/battle?id=29&title=战令规则&isPage=true')">规则</view>
				</view>
			</view>
		</view>
		
		
		<view  v-if="yemianindex == 1 && upperPeriodInfo" class="box3">
			<view class="box3-1"></view>
			<view class="box3-2 f-c mt25">
				<view class="avatar f-c-c">
					<view class="avatar1">
						<view class="avatar2 f-c-c">
							<image style="width: 80rpx;height: 80rpx;" :src="upperPeriodInfo.headimg" mode=""></image>
						</view>
					</view>
				</view>
				<view class="name ml20">LV.2</view>
				<view class="box f-c-c ml20">
					<view class="box1 f-c-c">超级奖池</view>
				</view>
			</view>
			<view class="list mt40">
				<view class="list-2"></view>
				<view class="list-1">
					<view class="list-1-2" v-for="(item,index) in upperPeriodList">
						<view class="item1 relative">
							<view v-if="item[0].type == 1" class="wh100 f-c-c">
								<image style="width: 104rpx;height: 104rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
							</view>
							<view v-else-if="item[0].type == 3" class="wh100" style="display: flex;flex-flow: column;justify-content: center;align-items: center;">
								<image style="width: 104rpx;height: 67rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
								<view style="color: #FF6927;">{{item[1].title}}</view>
							</view>
							<view v-else-if="item[0].type == 2" class="wh100" style="display: flex;flex-flow: column;justify-content: center;align-items: center;">
								<image style="width: 67rpx;height: 67rpx;" :src="item[2].imgurl" mode=""></image>
								<!-- <view>{{item[1].goods_title}}</view> -->
							</view>
							<view v-else class="wh100" style="display: flex;flex-wrap: wrap;justify-content: space-around;width: 144rpx;">
								<view v-if="item.money > 0" style="width: 50%;" class="f-c-c">
									<image style="width: 40rpx;height: 40rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
								</view>
								<view v-if="item.title != ''" style="width: 50%;" class="f-c-c">
									<image style="width: 40rpx;height: 40rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
								</view>
								<view v-if="item.goods_title != ''" style="width: 50%;" class="f-c-c">
									<image style="width: 40rpx;height: 40rpx;" :src="item.imgurl" mode=""></image>
								</view>
							</view>
							<view class="absolute num">x1</view>
							<view class="mt10">{{item[0].type == 1 ? item[1].money : item[0].type == 2 ? item[1].goods_title : item[1].title}}</view>
						</view>
					</view>
				</view>
				<view class="list-3" style="transform: rotate(180deg);"></view>
			</view>
		</view>
		
		<view class="box2" v-if="yemianindex == 0">
			<view class="top1 f-c">
				<view @click="changeCurrent(1)" class="top1-1" :class="{'act':current == 1}">赏品</view>
				<view @click="changeCurrent(2)" class="top1-1" :class="{'act':current == 2}">任务</view>
			</view>
			
			
			<view v-if="current == 1" class="topImg mt20"></view>
			<view v-if="current == 2" class="topImg1 mt20"></view>
			<view v-if="current == 2" class="box2-2">
				
				<view class="left-top f-c">
					<view class="avatar f-c">
						<image class="wh100" :src="user_info.headimg" mode=""></image>
					</view>
					<view class="title-box ml15">
						<view>占领等级</view>
						<view class="txt1">LV.{{user_info.user_level}}</view>
					</view>
					<view class="title-box1 ml15 mb10">
						<view class="f-j-c">
							<view>{{user_info.exp}}/{{user_info.threshold}}奇乐值 <image style="width: 20rpx;height: 20rpx;" :src="$indexImg('img/k128.png')" mode=""></image> </view>
							<view style="text-align: right;">
								<view>第{{user_info.tian}}天任务</view>
								<view>今日以获得{{user_info.day_exp}}奇乐值</view>
							</view>
						</view>
						<view class="quanyi1_progress mt10">
							<view :style="{width: `${user_info.bili}%`}"></view>
						</view>
					</view>
				</view>
				
				<view class="item f-j-c" v-for="(item,index) in warTask" :key="index">
					<view class="item-1 f-c">
						<view class="avatar relative f-c-c ml20">
							<image :src="$indexImg('img/q_1.png')" mode=""></image>
							<view class="absolute back">{{item.exp}}</view>
						</view>
						<view class="ml20">
							<view class="text1">{{item.title}}</view>
							<view class="text2 mt10">{{item.fu_title}}</view>
						</view>
					</view>
					<view @click="item.is_receive == 2 ? '' : (item.is_receive==1? waskRevise(item) : _A.go('packageHome/moreList/moreList?title=无限赏&num=' + 20 + '&war_task_id=' + item.id + '&war_id=' + id))" class="btn f-c-c mr20" :class="{'btn-disabled': item.is_receive == 2}">
						{{ item.is_receive == 1 ? '领取' : item.is_receive == 2 ? '已领取' : item.type == 1 ? '去浏览' : '去抽赏'}}
					</view>
				</view>
			</view>
			
			<view v-if="current == 1" class="box2-1 flex">
				<view class="left" style="display: flex;flex-flow: column;align-items: center;">
					<view style="height: 170rpx;">
						<view class="left-top f-c">
							<view class="avatar f-c">
								<image class="wh100" :src="user_info.headimg" mode=""></image>
							</view>
							<view class="title-box ml15">
								<view>占领等级</view>
								<view class="txt1">LV.{{user_info.user_level || 0}}</view>
							</view>
							<view class="title-box1 ml15 mb10">
								<view>{{user_info.exp || 0}}/{{user_info.threshold || 0}}奇乐值 <image style="width: 20rpx;height: 20rpx;" :src="$indexImg('img/k128.png')" mode=""></image> </view>
								<view class="quanyi1_progress mt10">
									<view :style="{width: `${user_info.bili || 0}%`}"></view>
								</view>
							</view>
						</view>
						
						<view class="txt2">基础战令</view>
					</view>
						
					<view @click="yulan(item,1)" v-for="(item,index) in list" class="list">
						<view class="item"  :style="{background:`url(${$indexImg(item.is_recive == 1 ? 'img/k129.png' : 'img/k129_1.png')}) no-repeat 0 0 / 100% 100%`}">
							<view class="text1 mt15">LV.{{item.level}}</view>
							<view class="text2 mt0">{{item.threshold}}奇乐值</view>
						</view>
						<view class="item1 relative ml35">
							<view v-if="item.jiang_num == 1 && item.money > 0" class="wh100 f-c-c">
								<image style="width: 104rpx;height: 104rpx;margin-left: 17rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
							</view>
							<view v-else-if="item.jiang_num == 1 && item.title != ''" class="wh100" style="display: flex;flex-flow: column;justify-content: center;align-items: center;">
								<image style="width: 104rpx;height: 67rpx;margin-left: 17rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
								<view>满50-5元</view>
							</view>
							<view v-else-if="item.jiang_num == 1 && item.goods_title != ''" class="wh100" style="display: flex;flex-flow: column;justify-content: center;align-items: center;">
								<image style="width: 67rpx;height: 67rpx;margin-left: 17rpx;" :src="item.imgurl" mode=""></image>
								<view>{{item.goods_title}}</view>
							</view>
							<view v-else class="wh100" style="display: flex;flex-wrap: wrap;justify-content: space-around;width: 144rpx;margin-left: 12rpx;">
								<view v-if="item.money > 0" style="width: 50%;" class="f-c-c">
									<image style="width: 40rpx;height: 40rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
								</view>
								<view v-if="item.title != ''" style="width: 50%;" class="f-c-c">
									<image style="width: 40rpx;height: 40rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
								</view>
								<view v-if="item.goods_title != ''" style="width: 50%;" class="f-c-c">
									<image style="width: 40rpx;height: 40rpx;" :src="item.imgurl" mode=""></image>
								</view>
							</view>
							<view class="absolute num">x{{ item.jiang_num == 1 ? (item.money > 0 ? item.money : item.title != '' ? item.use_count : 1) : 3}}</view>
							<image class="absolute image1" :src="$indexImg(item.is_recive == 2 ? 'img/k62.png' : '')" mode=""></image>
						</view>
					</view>
				</view>
				<view class="right">
					<view class="right-top f-c-c">
						<image :src="$indexImg(detail.is_cj_jieshuo == 0 ? 'img/k178.png' : 'img/k23.png')" mode=""></image>
						<text v-if="detail.is_cj_jieshuo == 0">购买还差{{detail.cha}}元可解锁</text>
						<text v-else>已解锁</text>
					</view>
					<view @click="yulan(item,2)" v-for="(item,index) in list" class="list">
						<scroll-view scroll-x="true" >
							<view class="list">
								<view v-if="item.cj_money > 0" class="item ml20 mr20 relative">
									<view v-if="true" class="wh100 f-c-c">
										<image style="width: 104rpx;height: 104rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
									</view>
									<view class="absolute num">x{{item.cj_money}}</view>
									<image class="absolute image1" :src="$indexImg('img/k62.png')" mode=""></image>
								</view>
								<view v-if="item.cj_regret_card > 0" class="item mr20 relative">
									<view v-if="true" class="wh100 f-c-c">
										<image style="width: 104rpx;height: 104rpx;" :src="$indexImg('img/k134.png')" mode=""></image>
									</view>
									<view class="absolute num">x{{item.cj_regret_card}}</view>
									<image class="absolute image1" :src="$indexImg('img/k62.png')" mode=""></image>
								</view>
								<view v-if="item.cj_title != ''" class="item mr20 relative">
									<view v-if="true" class="wh100 f-c-c">
										<image style="width: 104rpx;height: 84rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
									</view>
									<view class="absolute num">x{{item.cj_use_count}}</view>
									<image class="absolute image1" :src="$indexImg('img/k62.png')" mode=""></image>
								</view>
								<view v-if="item.cj_goods_title != ''" class="item mr20 relative">
									<view v-if="true" class="wh100 f-c-c">
										<image style="width: 104rpx;height: 104rpx;" :src="item.cj_imgurl" mode=""></image>
									</view>
									<view class="absolute num">x1</view>
									<image class="absolute image1" :src="$indexImg('img/k62.png')" mode=""></image>
								</view>
							</view>
						</scroll-view>
					</view>
				</view>
			</view>
		</view>
		
		<view v-if="yemianindex == 1 &&  user_info" class="btootm-bto1 fixed">
			<view class="btootm-bto1-top f-j-c">
				<view>含超级奖池钻石</view>
				<view class="f-c-c" style="font-weight: 600;">{{upperPeriodInfo.super_prize_pool}} <image :src="$indexImg('img/k51.png')" mode=""></image> </view>
			</view>
			<view class="btootm-bto1-top-1"></view>
			<view class="btootm-bto1-top-2 f-j-c">
				<view @click="$refs.jiangchiPop1.open()">查看奖池瓜分明细> </view>
				<view class="btn f-c-c" @click="changeYemianindex1">返回</view>
			</view>
		</view>
		
		<view v-if="yemianindex == 0 && current == 1 && user_info && user_info.list" class="btootm-bto fixed">
			<view v-if="user_info.list" class="f-c mt20" style="width: 650rpx;margin: 0 auto;">
				<view @click="yulan(user_info.list,1)" v-if="user_info.list" class="list">
					<view class="item"  :style="{background:`url(${$indexImg(user_info.list.is_recive == 1 ? 'img/k129_1.png' : 'img/k129.png')}) no-repeat 0 0 / 100% 100%`}">
						<view class="text1 mt15">LV.{{user_info.list.level}}</view>
						<view class="text2 mt0">{{user_info.list.threshold}}奇乐值</view>
					</view>
					<view class="item1 relative">
						<view v-if="user_info.list.jiang_num == 1 && user_info.list.money > 0" class="wh100 f-c-c">
							<image style="width: 104rpx;height: 104rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
						</view>
						<view v-else-if="user_info.list.jiang_num == 1 && user_info.list.title != ''" class="wh100" style="display: flex;flex-flow: column;justify-content: center;align-items: center;">
							<image style="width: 104rpx;height: 67rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
							<view>{{user_info.list.title}}</view>
						</view>
						<view v-else-if="user_info.list.jiang_num == 1 && user_info.list.goods_title != ''" class="wh100" style="display: flex;flex-flow: column;justify-content: center;align-items: center;">
							<image style="width: 67rpx;height: 67rpx;" :src="user_info.list.imgurl" mode=""></image>
							<view>{{user_info.list.goods_title}}</view>
						</view>
						<view v-else class="wh100" style="display: flex;flex-wrap: wrap;justify-content: space-around;width: 144rpx;margin-left: 12rpx;">
							<view v-if="user_info.list.money > 0" style="width: 50%;" class="f-c-c">
								<image style="width: 40rpx;height: 40rpx;" :src="$indexImg('img/k132.png')" mode=""></image>
							</view>
							<view v-if="user_info.list.title != ''" style="width: 50%;" class="f-c-c">
								<image style="width: 40rpx;height: 40rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
							</view>
							<view v-if="user_info.list.goods_title != ''" style="width: 50%;" class="f-c-c">
								<image style="width: 40rpx;height: 40rpx;" :src="user_info.list.imgurl" mode=""></image>
							</view>
						</view>
						<image class="absolute image1" :src="$indexImg(user_info.list.is_recive == 2 ? 'img/k62.png' : '')" mode=""></image>
					</view>
				</view>
				<view style="display: flex;flex-flow: column;justify-content: space-between;height: 106rpx;">
					<view class="tab8 f-c-c">
						<view class="tab8-1">
							{{user_info.list.money > 0 ? `${user_info.list.money}钻石` : (user_info.list.jiang_num == 1 && user_info.list.title != '') ? user_info.list.title : user_info.list.goods_title}}
						</view>
						
					</view>
					<view class="title">Tips: 奇乐值越高，瓜分越多</view>
				</view>
			</view>
			<view v-if="user_info.list.is_recive == 0"  @tap="$u.throttle(lingqu, 1000)" class="btn f-c-c">
				一键领取
			</view>
			<view v-else @tap="$u.throttle(lingqu, 1000)" class="btn1 f-c-c">
				暂无奖励
			</view>
		</view>
		
		<uni-popup ref="jiangchiPop1" type="center">
			<view v-if="shangqi" class="jiangchi">
				<view class="jiangchi1-1 f-c-c">总奖池{{zongjiangchimoney}}钻石</view>
				<view class="jiangchi1">
				<mescroll-uni height="640rpx" ref="mescrollRef1" @down="downCallback1" @init="mescrollInit1" @up="jiangchiRecord"
					:down="downOption1" :up="upOption1">
						<view v-for="(item,index) in jiangchiRecordList" :key="index" :class="{act1:item.is_my == 2}" class="item8 f-j-c">
							<view class="f-c">
								<image style="border-radius: 45px;" :src="item.headimg || $indexImg('img/logo.png')" mode=""></image>
								<view class="f-c ml20">
									<view class="tex1">{{item.nickname}}</view>
									<view class="tex3 f-c-c ml10" v-if="item.is_my == 2">我的</view>
								</view>
							</view>
							<view class="tex2">{{item.change}}钻石</view>
						</view>
				</mescroll-uni>
				
				</view>
				<view @click="$refs.jiangchiPop1.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="previewPop" type="center">
			<view class="preview">
				<view class="preview1-1 f-c-c"></view>
				<view class="preview1 f-c-c">
					<view>
						<image :class="yulanDetail.class" :src="yulanDetail.img" mode=""></image>
					</view>
				</view>
				<view class="tex1 mt30">{{yulanDetail.name}}</view>
				<view class="tex2 mt10">x{{yulanDetail.jiangNum}}</view>
				<view @click="$refs.previewPop.close()" class="f-c-c mt60 btn">
					我知道了
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="previewPop1" type="center">
			<view class="preview-box">
				<view :style="{background:`url(${$indexImg('img/k19' + yulanArr.length + '.png')}) no-repeat 0 0 / 100% 100%`}" class="preview1-1 f-c-c"></view>
				<swiper 
				  style="width: 750rpx; height: 532rpx;"
				  class="f-c-c" 
				  scale-on-selected="1.6"
				  next-margin="120rpx"
				  previous-margin="200rpx"
				  :current="swiperCurrent"
				  @change="onSwiperChange"
				>
				  <swiper-item v-for="(item,index) in yulanArr" :key="index">
				    <view :class="swiperCurrent === index ? 'scale-big' : 'scale-small'" class="preview1 f-c-c">
				      <image class="image" :src="item.img" mode="aspectFit"></image>
				    </view>
					<view class="tex1 mt30">{{item.name}}</view>
					<view class="tex2 mt10">x{{item.jiangNum}}</view>
				  </swiper-item>
				</swiper>
				<view @click="$refs.previewPop1.close()" class="f-c-c mt60 btn">
					我知道了
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="jiangliPop" type="bottom">
			<view class="jianglipop">
				<view class="top1">
					
				</view>
				<view class="jianglipop1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<image class="wh100" :src="$indexImg('img/k179.png')" mode=""></image>
					</view>
					<view @click="$refs.jiangliPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				<view class="jianglipop2">
					<view @tap="changeJiangliTypeIndex(index)" :key="index" v-for="(item,index) in jiangliType" class="item f-c-c">
						<view :class="{'act':jiangliTypeIndex == index}" class="f-c-c">{{item.title}}</view>
					</view>
				</view>
				<view v-if="jiangliTypeIndex == 3" class="jianglipop2-1 mt30">
					<view @tap="changeJiangliTypeIndex1(index)" :key="index" v-for="(item,index) in jiangliType1" class="item f-c-c">
						<view :class="{'act':jiangliTypeIndex1 == index}" class="f-c-c">{{item.title}}</view>
					</view>
				</view>
				<mescroll-uni height="640rpx" ref="mescrollRef" @down="downCallback" @init="mescrollInit" @up="rewardRecord"
					:down="downOption" :up="upOption">
				
					<view class="jianglipop3">
						<view v-if="jiangliTypeIndex == 0" class="jianglipop3-1">
							<view v-for="(item,index) in rewardRecordList" :key="index" class="item f-j-c">
								<view>
									<view class="txt1">战令获得</view>
									<view class="txt2">{{item.addtime}}</view>
								</view>
								<view class="txt3">+{{item.change}}钻石</view>
							</view>
						</view>
						<view v-if="jiangliTypeIndex == 1" class="jianglipop3-2">
							<view v-for="(item,index) in rewardRecordList" :key="index" class="item f-c">
								<view class="txt3">{{item.money}}元</view>
								<view class="ml30">
									<view class="txt1">战令获得</view>
									<view class="txt2 mt20">有效时限：{{item.end_time}}前</view>
								</view>
							</view>
						</view>
						<view v-if="jiangliTypeIndex == 2" class="jianglipop3-3">
							<view v-for="(item,index) in rewardRecordList" :key="index" class="item f-j-c">
								<view class="f-c">
									<view class="txt1">
										<image :src="item.imgurl" mode=""></image>
									</view>
									<view class="txt2 ml20">{{item.title}}</view>
								</view>
								<view class="txt3">x1</view>
							</view>
						</view>
						<view v-if="jiangliTypeIndex == 3" class="jianglipop3-4">
							<view v-for="(item,index) in rewardRecordList" :key="index" class="item f-j-c">
								<view class="f-c">
									<image class="wh100" :src="$indexImg('img/k134_1.png')" mode=""></image>
									<view>
										<view class="txt1">战令获得</view>
										<view class="txt2 mt20">有效时限：{{item.expiredtime}}前</view>
									</view>
								</view>
								<view v-if="jiangliTypeIndex == 1 || jiangliTypeIndex == 2" class="txt3">
									已失效
								</view>
								<view class="btn f-c-c" @click="_A.go('pages/strangeHome/moreList/moreList?title=无限赏&img=5')">去抽盒</view>
							</view>
						</view>
					</view>
					
				</mescroll-uni>
				
			</view>
		</uni-popup>
		
		<rulePopVue img="img/k122.png" ref="rulePop" />
	</view>
</template>

<script src="./index">
</script>

<style lang="scss" scoped>
	@import 'index.scss';
</style>