<template>
	<view class="container relative">
		<Header backColor="#fff" titleColor="#fff" title="我的地址"></Header>
		
		<view class="list">
			<view @click="check(item)" :key="index" v-for="(item,index) in list" class="item">
				<view class="mb30">
					<view class="f-c">
						<view>{{item.name}}</view>
						<view>{{item.mobile}}</view>
					</view>
					<view class="mt10">{{item.province}}{{item.city}}{{item.county}}{{item.address}}</view>
				</view>
				<view class="line"></view>
				<view class="f-j-c mt30">
					<view @click="moren(item)" class="f-c">
						<image style="width: 35rpx;height: 35rpx;" :src="$indexImg(item.is_default == 1 ? 'img/k62.png' : 'img/k30.png')" mode=""></image>
						设为默认地址
					</view>
					<view v-if="type == 1" class="f-c">
						<view class="f-c" @click="_A.go('pages/strangeMe/address/addressOne/addressOne?id=' + item.id + '&type=' + 2)">编辑<image style="width: 30rpx;height: 30rpx;" :src="$indexImg('img/k123.png')"></image></view>
						<view @click="deleteRESS" class="f-c ml30">删除<image style="width: 30rpx;height: 30rpx;" :src="$indexImg('img/k124.png')"></image></view>
					</view>
				</view>
			</view>
		</view>
		
		<view @click="_A.go('pages/strangeMe/address/addressOne/addressOne')" class="btn f-c-c absolute">
			去添加
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list:[],
				type:'1',
			}
		},
		onLoad(options) {
			if (options.type) this.type = options.type
		},
		onShow() {
			this.init()
		},
		methods: {
			init(){
				this.$request({
					url:'address',
					data:{},
					success: res => {
						this.list = res
					}
				})
			},
			deleteRESS(){
				this.$request({
					url:'address_del',
					data:{},
					success: res => {
						uni.showToast({
							icon:'none',
							title:'删除成功'
						})
					}
				})
			},
			moren(item){
				if(this.type == 1){
					item.is_default = item.is_default == 1 ? 2 : 1
					this.$request({
						url:'address_edit',
						data:item,
						success: res => {
							uni.showToast({
								icon:'none',
								title:'修改成功'
							})
							
							this.init()
						}
					})
				}
			},
			check(item){
				if(this.type == 2){
					const eventChannel = this.getOpenerEventChannel()
					eventChannel.emit('someEvent', item)
					uni.navigateBack()
				}else{
					return
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		background:url($img1 + 'img/k1_1.png') no-repeat 0 0 / 100% auto,#2F2013;
		background-attachment: fixed;
		min-height: 100vh;
		
		.list{
			.item{
				padding: 30rpx 30rpx;
				width: 690rpx;
				margin: 20rpx auto;
				// height: 264rpx;
				background: #FFFCF8;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				border: 2rpx solid #965538;
				.line{
					border-top: 1rpx solid #2F2013;
					opacity: 0.2;
				}
			}
		}
		
		.btn{
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
			width: 650rpx;
			height: 92rpx;
			background: #FF6927;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 2rpx solid #965538;
			bottom: 30rpx;
			left: 50%;
			transform: translate(-50%);
		}
	}

</style>
