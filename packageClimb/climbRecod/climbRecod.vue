<template>
	<view>
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<Header backColor="#fff" titleColor="#fff" title="中赏记录"></Header>
			<!-- 类型tab -->
			<view class="tab1 f-c">
				<view class="tab1-1" @click="changeNavOneIndex(index)" :class="{'act':navOneIndex == index}" v-for="(item,index) in navOne" :key="index">{{item.title}}</view>
			</view>
			<view style="height: 40rpx;"></view>
			<view class="item relative f-j-c" v-for="(item,index) in recodList" :key="index">
				<image class="image2 absolute" :src="$indexImg('img/climb' + item.shang_id + '.png')" mode=""></image>
				
				<view class="f-c">
					<view :style="{background:`url(${item.level_headimg || ''}) no-repeat 0 0 / 100% 100%`}" class="avatar f-c-c">
						<image :src="item.headimg" mode=""></image>
					</view>
					<view class="ml20">
						<view class="time mb5">{{item.addtime}}</view>
						<view class="title mb5">{{item.nickname}}</view>
						<view class="name mb5">{{item.title}}</view>
					</view>
				</view>
				<view class="imgurl">
					<image :src="item.imgurl" mode=""></image>
				</view>
			</view>
		</mescroll-body>
	</view>
</template>

<script>
import index from '../../uview-ui'

	export default {
		data() {
			return {
				navOne:[
					{id:0,title:'全部'},
				],
				navOneIndex:0,
				floor:0,
				goods_id:'',
				recodList:[]
			}
		},
		onLoad(option) {
			this.goods_id = option.id
			this.floor = option.num
			
			this.$request({
				url: 'climb_record',
				data: {
					goods_id:this.goods_id,
					shang_id:this.navOne[this.navOneIndex].id,
					barrier_num:this.floor
				},
				success: res => {
					this.navOne.push(...res.shanglist)
				}
			})
		},
		methods: {
			changeNavOneIndex(index){
				this.navOneIndex = index
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				this.$request({
					url: 'climb_record',
					data: {
						goods_id:this.goods_id,
						shang_id:this.navOne[this.navOneIndex].id,
						barrier_num:this.floor
					},
					success: res => {
						this.recodList = res.record.list
						this.mescroll.endBySize(res.record.list.length, res.record.length)
					}
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
		.tab1{
			width: 690rpx;
			margin: 0 auto;
			overflow-x: auto; /* 推荐明确写 overflow-x */
			white-space: nowrap; /* 防止换行，让子元素排成一行 */
			/* 隐藏滚动条（可选） */
			-webkit-overflow-scrolling: touch; /* 流畅滚动 */
			color: rgba(255, 255, 255, 0.8);
			font-size: 30rpx;
			height: 80rpx;
			
			.tab1-1{
				display: inline-flex; /* 改为 inline-flex 或 inline-block */
				width: fit-content;
				margin-right: 25rpx;
				position: relative;
				padding: 5rpx 10rpx;
			}
			
			.act{
				position: relative;
				font-size: 35rpx;
				color:rgba(255, 255, 255, 1);
				
				
			}
			
			.act::after{
				content: '';
				position: absolute;
				bottom: -10rpx;
				left: 50%;
				transform: translate(-50%);
				width: 45rpx;
				height: 35rpx;
				background: url($img1 + 'img/k9.png') no-repeat 0 0 / 100% 100%;
			}
		}
		
		.item{
			padding: 20rpx;
			width: 690rpx;
			height: 168rpx;
			background: #FFE5A0;
			border-radius: 0rpx 40rpx 0rpx 40rpx;
			border: 4rpx solid #D9AA88;
			margin: 20rpx auto;
			
			.image2{
				top: 0rpx;
				left: 0rpx;
				width: 120rpx;
				height: 48rpx;
				z-index: 9;
			}
			
			.time{
				font-weight: 400;
				font-size: 24rpx;
				color: #D5AE82;
			}
			
			.title{
				font-weight: 500;
				font-size: 28rpx;
				color: #965538;
			}
			
			.name{
				font-weight: 400;
				font-size: 24rpx;
				color: #B5825D;
			}
			
			.avatar{
				width: 120rpx;
				height: 120rpx;
				position: relative;
				
				image{
					width: 80rpx;
					height: 80rpx;
					border-radius: 45px;
				}
			}
			
			.imgurl{
				width: 120rpx;
				height: 120rpx;
				
				image{
					width: 120rpx;
					height: 120rpx;
				}
			}
		}
</style>
