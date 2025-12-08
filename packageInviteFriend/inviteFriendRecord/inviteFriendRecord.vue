<template>
	<view>
		<view v-if="type == 1">
			<Header backColor="#fff" titleColor="#fff" title="礼包记录"></Header>
			<view class="mb30" style="display: flex;justify-content: space-between;align-items: flex-end;width: 690rpx;margin: 20rpx auto;">
				<image style="width: 146rpx;height: 44rpx;" :src="$indexImg('img/k212.png')" mode=""></image>
				<image @click="_A.go('packageRule/battle/battle?id=31&title=礼品说明')" style="width: 124rpx;height: 36rpx;" :src="$indexImg('img/k213.png')" mode=""></image>
			</view>
			
			<view class="list">
				<view style="padding: 30rpx 30rpx;" class="title flex">
					<view style="text-align: left;" class="co3">好友昵称</view>
					<view class="co3">30天消费金额</view>
					<view class="co3" style="text-align: right;">状态</view>
				</view>
				
				<mescroll-uni height="1102rpx" ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
					:up="upOption">
				<view style="border-top: 2rpx solid #965538;">
					<view class="item f-j-c" :class="{item1:index % 2 == 0}" :key="index" v-for="(item,index) in list">
						<view style="text-align: left;" class="co3">
							{{item.nickname}}
						</view>
						<view class="center f-c-c co3">
							<image v-if="index % 2 == 0" :src="$indexImg('img/z1.png')" mode=""></image>
							<image v-else style="width:80rpx ;height: 80rpx;" :src="$indexImg('img/z2.png')" mode=""></image>
							<text :class="{'ml20':index % 2 == 0}">X{{item.reward}}</text>
						</view>
						<view class="co3" style="text-align: right;" :class="item.is_type == 1 ? 'tex1' : 'tex2'">
							{{item.is_type == 1 ? '生效' : '失效'}}
						</view>
					</view>
				</view>
				</mescroll-uni>
			</view>
		</view>
		
		<view v-if="type == 2" class="relative">
			<Header backColor="#fff" titleColor="#fff" title="返利记录"></Header>
			<view class="mb30" style="display: flex;justify-content: space-between;align-items: flex-end;width: 690rpx;margin: 20rpx auto;">
				<image style="width: 146rpx;height: 44rpx;" :src="$indexImg('img/k212.png')" mode=""></image>
				<image style="width: 172rpx;height: 36rpx;" :src="$indexImg('img/k214.png')" mode=""></image>
			</view>
			
			<image class="absolute" style="width: 180rpx;height: 115rpx;top: 150rpx;right: 0rpx;" :src="$indexImg('img/k215.png')" mode=""></image>
			
			<view class="list">
				<view style="padding: 30rpx 30rpx;" class="title flex">
					<view style="text-align: left;" class="co3">好友昵称</view>
					<view class="co3">30天消费金额</view>
					<view class="co3" style="text-align: right;">返还钻石数量</view>
				</view>
				
				<mescroll-uni height="1102rpx" ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
					:up="upOption">
				<view style="border-top: 2rpx solid #965538;">
					<view class="item f-j-c" :class="{item1:index % 2 == 0}" :key="index" v-for="(item,index) in list">
						<view style="text-align: left;" class="co3">
							{{item.nickname}}
						</view>
						<view class="center f-c-c co3">
							<text :class="{'ml20':index % 2 == 0}">X{{item.z_money}}</text>
						</view>
						<view class="co3" style="text-align: right;" :class="item.is_type == 1 ? 'tex1' : 'tex2'">
							X{{item.z_reward}}
						</view>
					</view>
				</view>
				</mescroll-uni>
			</view>
		</view>
		
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list:[],
				type:1
			}
		},
		onLoad(option) {
			this.type = option.type
		},
		methods: {
			init(page){
				if(this.type == 1){
					this.$request({
						url: 'extensionrewardlog',
						data: {
							page:page.num
						},
						success: res => {
							if(page.num == 1){
								this.list = res.list
							}else{
								this.list.push(...res.list)
							}
							
							this.mescroll.endBySize(res.list.length, res.count)
						}
					})
				}else{
					this.$request({
						url: 'leijiextensionrewardlog',
						data: {
							page:page.num
						},
						success: res => {
							if(page.num == 1){
								this.list = res.list
							}else{
								this.list.push(...res.list)
							}
							
							this.mescroll.endBySize(res.list.length, res.count)
						}
					})
				}
			},
		}
	}
</script>

<style lang="scss">
	
	.list1{
		
		width: 690rpx;
		margin: 0 auto;
		height: 1292rpx;
		background: #FFF5D3;
		border-radius: 34rpx 34rpx 34rpx 34rpx;
		border: 2rpx solid #965538;
	}
	
	.list{
		width: 690rpx;
		margin: 0 auto;
		height: 1292rpx;
		background: #FFF5D3;
		border-radius: 34rpx 34rpx 34rpx 34rpx;
		border: 2rpx solid #965538;
		
		font-weight: 400;
		font-size: 28rpx;
		color: #965538;
		
		.co3{
			flex: 1; /* 平均分配空间 */
			  text-align: center; /* 居中对齐文本 */
			  padding: 30rpx 0rpx; /* 统一内边距 */
			  box-sizing: border-box;
		}
		
		.title{
			font-weight: 500;
			font-size: 32rpx;
			color: #965538;
		}
		
		.item{
			padding: 30rpx;
			height: 88rpx;
			background: rgba(150, 85, 56, 0.05);
			border-radius: 0rpx 0rpx 0rpx 0rpx;
			
			.center{
				image{
					width: 60rpx;
					height: 60rpx;
				}
			}
			
		}
		
		.item1{
			height: 88rpx;
			background: #FFF5D3;
			border-radius: 0rpx 0rpx 0rpx 0rpx;
		}
		
		.tex1{
			font-weight: 400;
			font-size: 28rpx;
			color: #965538;
		}
		
		.tex2{
			font-weight: 400;
			font-size: 28rpx;
			color: #965538;
		}
	}
</style>
