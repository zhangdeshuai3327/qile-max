<template>
	<view class="container relative">
		<Header backColor="#000000" titleColor="#000000" title="我的地址"></Header>
		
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
						<image style="width: 35rpx;height: 35rpx;margin-right: 12rpx;" :src="$indexImg(item.is_default == 1 ? 'img/k62.png' : 'img/k30.png')" mode=""></image>
						设为默认地址
					</view>
				<view v-if="type == 1" class="f-c">
					<view class="f-c" @click.stop="_A.go('pages/strangeMe/address/addressOne/addressOne?id=' + item.id + '&type=' + 2)">编辑<image style="width: 30rpx;height: 30rpx;" :src="require('@/static/images/change.png')"></image></view>
					<view @click.stop="deleteAddress(item)" class="f-c ml30">删除<image style="width: 30rpx;height: 30rpx;" :src="require('@/static/images/delete.png')"></image></view>
				</view>
				</view>
			</view>
		</view>
		
		<view @click="_A.go('pages/strangeMe/address/addressOne/addressOne')" class="btn f-c-c absolute">
			添加地址
		</view>
	</view>
</template>

<script>
	var _A;
	export default {
		data() {
			return {
				list:[],
				type:'1',
			}
		},
	onLoad(options) {
		_A = this._A = this;
		
		// 添加 go 方法，用于页面跳转
		this._A.go = function(url) {
			if (url) {
				uni.navigateTo({ url: '/' + url });
			}
		};
		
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
		deleteAddress(item){
			// 添加删除确认提示
			uni.showModal({
				title: '提示',
				content: '确定要删除这个地址吗？',
				success: (res) => {
					if (res.confirm) {
						// 用户点击确定，执行删除
						this.$request({
							url:'address_del',
							data:{
								id: item.id
							},
							success: result => {
								uni.showToast({
									icon:'success',
									title:'删除成功'
								})
								// 删除成功后刷新列表
								setTimeout(() => {
									this.init()
								}, 1500)
							},
							fail: err => {
								uni.showToast({
									icon:'none',
									title:'删除失败'
								})
							}
						})
					}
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
		position: relative;
		min-height: 100vh;
		background: linear-gradient(to bottom, rgba(255,236,220,0.77) 0%, rgba(255,236,220,0.77) 404rpx, #F6F6F6 404rpx, #F6F6F6 100%);
		overflow: hidden;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 50%;
			transform: translateX(-50%);
			width: 568rpx;
			height: 404rpx;
			background: rgba(255,236,220,0.77);
			filter: blur(133px);
			z-index: 0;
			pointer-events: none;
		}
		
		.list{
			position: relative;
			z-index: 1;
			padding-bottom: 140rpx; // 为底部按钮留出空间，避免遮挡最后的地址
			
			.item{
				padding: 30rpx 30rpx;
				width: 690rpx;
				margin: 20rpx auto;
				background: #FFFFFF;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				border: 2rpx solid #FFFFFF;
				box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(0,0,0,0.05);
				
				.mb30{
					.f-c{
						view:nth-child(1){
							width: auto;
							min-width: 84rpx;
							height: 42rpx;
							font-family: Source Han Sans, Source Han Sans;
							font-weight: 700;
							font-size: 28rpx;
							color: #3D3834;
							line-height: 40rpx;
							text-align: left;
							font-style: normal;
							text-transform: none;
						}
						
						view:nth-child(2){
							width: auto;
							min-width: 186rpx;
							height: 40rpx;
							font-family: PingFang SC, PingFang SC;
							font-weight: normal;
							font-size: 28rpx;
							color: #3D3834;
							line-height: 40rpx;
							text-align: left;
							font-style: normal;
							text-transform: none;
							margin-left: 24rpx;
						}
					}
					
					.mt10{
						width: 630rpx;
						min-height: 40rpx;
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 28rpx;
						color: #3D3834;
						line-height: 40rpx;
						margin-top: 10rpx !important;
						white-space: normal;
						word-wrap: break-word;
						overflow-wrap: break-word;
					}

				}
				
				.line{
					border-top: 1rpx solid #2F2013;
					opacity: 0.2;
				}
			}
		}
		
		.btn{
			position: fixed;
			bottom: 30rpx;
			left: 50%;
			transform: translateX(-50%);
			width: 650rpx;
			height: 92rpx;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 92rpx;
			text-align: center;
			background: #FF6927;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 2rpx solid #965538;
			z-index: 10;
		}
	}

</style>
