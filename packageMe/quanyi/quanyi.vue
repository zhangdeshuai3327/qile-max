<template>
	<view>
		<Header title="会员中心"></Header>
		
		<view class="box1 relative">
			<!-- 等级徽章背景 -->
			<image class="absolute image" :src="$indexImg('img/k102.png')" mode=""></image>
			<!-- 等级文字 -->
			<view class="absolute badge-level f-c-c">
				<text class="badge-level-text">LV.{{formatLevel(userinfo.level)}}</text>
			</view>
			<view class="flex">
				<view class="avatar relative f-c-c">
					<image class="image1" :src="userinfo.headimg" mode=""></image>
					<image class="absolute image2" :src="userinfo.level_headimg" mode=""></image>
				</view>
				<view class="ml20 mt20">
					<view class="lv">LV.{{formatLevel(userinfo.level)}}</view>
					<view class="f-c lv1 mt34" @click="_A.go('packageRule/battle/battle?id=36&title=vip规则')">vip规则 <image style="width: 22rpx;height: 22rpx;margin-top: 7rpx;" :src="$indexImg('img/k84.png')" mode=""></image> </view>
				</view>
			</view>
			<view>
				<view>
					<view class="quanyi1_progress ml25">
						<view :style="{width: `${userinfo.xiaofei_jindu}%`}"></view>
					</view>
				</view>
				<view class="botTitle mt10">
					<view class="botTitle-line">还需<text class="highlight">{{formatNumber(userinfo.shenyu)}}</text>经验值到达<text class="highlight">lv.{{userinfo.level + 1}}</text></view>
					<view class="botTitle-line">经验值需达到<text class="highlight">{{formatNumber(userinfo.xia_jinyan)}}</text></view>
				</view>
			</view>
		</view>
		
		<view class="f-c-c mt30 mb40 title-section">
			<view class="title-decoration left"></view>
			<text class="title-text">会员等级权益</text>
			<view class="title-decoration right"></view>
		</view>
		
		<!-- 表格容器 -->
		<view class="table-container">
			<!-- 表头 -->
			<view class="box2 f-c">
				<view class="dengji">等级</view>
				<view class="avatar">头像框</view>
				<view class="biaoshi">标识</view>
				<view class="jiangli">奖励</view>
				<view class="jingyan">所需经验值</view>
			</view>
			
			<!-- 表格内容 - 每10个等级一行 -->
			<view v-for="(group,index) in groupedLever" :key="index" class="box3 f-c">
				<view class="dengji">{{group.levelRange}}</view>
				<view class="avatar">
					<image style="width: 68rpx;height: 68rpx;" :src="group.headimg" mode=""></image>
				</view>
				<view class="biaoshi">
					<image style="width: 68rpx;height: 68rpx;" :src="group.markimg" mode=""></image>
				</view>
				<view class="jiangli">
					<image style="width: 68rpx;height: 68rpx;" :src="group.jiang_type == 1 ? $indexImg('img/k51.png') : group.imgurl" mode=""></image>
					<text v-if="group.jiang_type == 1">X{{group.zuanshi}}</text>
				</view>
				<view class="jingyan">{{formatNumber(group.need_money)}}</view>
				
				<view @click="levelreceive(group.firstItem)" :class="['btn', 'f-c-c', 'btn-' + group.btnStatus]">{{group.btnText}}</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				user_info:{},
				lever:[],
				userinfo:{}
			}
		},
		computed: {
			groupedLever() {
				// 将lever数组按每10个分组
				const groups = [];
				if (!this.lever || this.lever.length === 0) {
					return groups;
				}
				
				for (let i = 0; i < this.lever.length; i += 10) {
					const chunk = this.lever.slice(i, i + 10);
					if (chunk.length > 0) {
						const firstItem = chunk[0];
						const lastItem = chunk[chunk.length - 1];
						
						// 直接根据索引计算等级（lever数组是按顺序的，从1开始）
						const startLevelNum = i + 1;
						const endLevelNum = i + chunk.length;
						const startLevel = startLevelNum < 10 ? '0' + startLevelNum : String(startLevelNum);
						const endLevel = endLevelNum < 10 ? '0' + endLevelNum : String(endLevelNum);
						
						// 判断按钮状态：如果组内有任何一个可以领取，显示"领取"
						let btnText = '未达到';
						let btnStatus = 'default'; // default, receivable, received
						let hasReceivable = false;
						let allReceived = true;
						
						chunk.forEach(item => {
							if (item.type == 2) {
								hasReceivable = true;
								allReceived = false;
							}
							if (item.type != 3) {
								allReceived = false;
							}
						});
						
						if (allReceived) {
							btnText = '已领取';
							btnStatus = 'received';
						} else if (hasReceivable) {
							btnText = '领取';
							btnStatus = 'receivable';
						} else {
							btnText = '去升级';
							btnStatus = 'default';
						}
						
						groups.push({
							levelRange: `LV.${startLevel}\n~\nLV.${endLevel}`,
							headimg: firstItem.headimg || '',
							markimg: firstItem.markimg || '',
							jiang_type: firstItem.jiang_type,
							imgurl: firstItem.imgurl || '',
							zuanshi: firstItem.zuanshi || 0,
							need_money: parseInt(lastItem.need_money) || 0,
							btnText: btnText,
							btnStatus: btnStatus,
							firstItem: firstItem
						});
					}
				}
				
				return groups;
			}
		},
		onLoad() {
			this.$request({
				url:'levelindex',
				data: {},
				success: res => {
					this.userinfo = res.userinfo
					this.lever = res.goods
				}
			})
		},
		methods: {
			formatLevel(level) {
				// 将等级格式化为两位数，例如 1 -> 01, 10 -> 10
				return level < 10 ? '0' + level : String(level);
			},
			formatNumber(num) {
				// 去掉小数部分，返回整数
				return parseInt(num);
			},
			levelreceive(item){
				let _this = this
				if(item.type == 2){
					_this.$request({
						url:'levelreceive',
						data: {id:item.id},
						success: res => {
							uni.showToast({
								icon:'none',
								title:'领取成功',
								success() {
									_this.$request({
										url:'levelindex',
										data: {},
										success: res => {
											_this.userinfo = res.userinfo
											_this.lever = res.goods
										}
									})
								}
							})
						}
					})
				}else if(item.type == 3){
					uni.showToast({
						icon:'none',
						title:'已经领取过了'
					})
				}else if(item.type == 1){
					uni.showToast({
						icon:'none',
						title:'还没达到领取条件'
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box1{
		width: 690rpx;
		margin: 0 auto;
		height: 288rpx;
		background: url($indexImg + 'VIPbag.png') no-repeat 0 0 / 100% 100%;
		display: flex;
		flex-flow: column;
		justify-content: space-between;
		padding-bottom: 20rpx;
		
		.lv{
			font-family: D-DIN, D-DIN;
			font-weight: 700;
			font-size: 56rpx;
			color: #FFFFFF;
			line-height: 60rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
		}
		
		.lv1{
			
			
			
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 350;
			font-size: 20rpx;
			color: #FFFFFF;
			line-height: 28rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
	
		}
		
		.image{
			width: 212rpx;
			height: 212rpx;
			top: -30rpx;
			right: 0;
		}
		
		.badge-level{
			width: 212rpx;
			height: 212rpx;
			top: -30rpx;
			right: 0;
			z-index: 11;
			display: flex;
			align-items: flex-end;
			justify-content: center;
			padding-bottom: 24rpx;
			
			.badge-level-text{
				font-family: D-DIN, D-DIN;
				font-weight: 700;
				font-size: 36rpx;
				color: #FFFFFF;
				text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
			}
		}
		
		.avatar{
			width: 166rpx;
			height: 166rpx;
			
			.image1{
				width: 128rpx;
				height: 128rpx;
				border-radius: 45px;
				overflow: hidden;
			}
			
			.image2{
				width: 166rpx;
				height: 166rpx;
				top: 0;
				left: 0;
			}
		}
		
		.quanyi1_progress{
			width: 650rpx;
			height: 24rpx;
			background: rgba(255,255,255,0.56);
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			
			view {
				max-width: 100%;
				height: 24rpx;
				background: #FF6927;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				
			}
		}
		
		.botTitle{
			padding: 0 30rpx;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 20rpx;
			color: #FFFFFF;
			line-height: 28rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
			display: flex;
			flex-direction: column;
			gap: 8rpx;
			
			.botTitle-line{
				width: 100%;
				white-space: normal;
				word-break: break-all;
			}
			
			.highlight{
				color: #FF6927;
			}
		}
	}
	
	.title-section{
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 20rpx;
		
		.title-text{
			max-width: 420rpx;
			width: auto;
			min-height: 40rpx;
			font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
			font-weight: 700;
			font-size: 32rpx;
			color: #3D3D3D;
			line-height: 40rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
			white-space: nowrap;
		}
		
		.title-decoration{
			width: 71rpx;
			height: 16rpx;
			
			&.left{
				background: linear-gradient(90deg, rgba(255,200,67,0) 0%, #FFD8B2 100%);
			}
			
			&.right{
				background: linear-gradient(270deg, #FFD8B2 0%, rgba(255,200,67,0) 91.26%);
			}
		}
	}
	
	.table-container{
		width: 670rpx;
		margin: 0 auto;
		border-radius: 24rpx 24rpx 0rpx 0rpx;
		border: 1rpx solid #FFD8B2;
		overflow: hidden;
	}
	
	.box2{
		width: 670rpx;
		height: 60rpx;
		background: #FFF3E3;
		border-radius: 24rpx 24rpx 0rpx 0rpx;
		border-bottom: 1rpx solid #FFD8B2;
		font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
		font-weight: 700;
		font-size: 20rpx;
		color: #3D3D3D;
		line-height: 24rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		
		.dengji{
			width: 100rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.avatar{
			width: 120rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.biaoshi{
			width: 120rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.jiangli{
			width: 120rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.jingyan{
			width: 155rpx;
			text-align: center;
		}
	}
	
	.box3{
		width: 670rpx;
		min-height: 120rpx;
		height: auto;
		align-items: center;
		box-sizing: border-box;
		padding: 12rpx 0;
		border-bottom: 1rpx solid #FFD8B2;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #FF6927;
		
		&:last-child{
			border-bottom: none;
		}
		
		.dengji{
			width: 100rpx;
			text-align: center;
			white-space: pre-line;
			line-height: 28rpx;
			font-size: 20rpx;
			border-right: 1rpx solid #FFD8B2;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		
		.avatar{
			width: 120rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.biaoshi{
			width: 120rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.jiangli{
			width: 120rpx;
			text-align: center;
			border-right: 1rpx solid #FFD8B2;
		}
		
		.jingyan{
			width: 155rpx;
			text-align: center;
		}
		
		.btn{
			width: 102rpx;
			min-height: 46rpx;
			height: auto;
			padding: 8rpx 6rpx;
			box-sizing: border-box;
			border-radius: 500rpx 500rpx 500rpx 500rpx;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 24rpx;
			line-height: 34rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
			flex-shrink: 0;
			align-self: center;
			
			// 去升级 - 白色背景，橙色边框和文字
			&.btn-default{
				background: #FFFFFF;
				border: 1rpx solid #FF6927;
				color: #FF6927;
			}
			
			// 领取 - 橙色渐变背景，白色文字
			&.btn-receivable{
				background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
				border: none;
				color: #FFFFFF;
			}
			
			// 已领取 - 灰色背景，灰色文字
			&.btn-received{
				background: #EEEEEE;
				border: none;
				color: #A19F9D;
			}
		}
	}
	
	.mt34{
		margin-top: 34rpx;
	}

</style>
