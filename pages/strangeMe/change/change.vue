<template>
	<view>
		<view class="container">
			<Header backColor="#333" titleColor="#333" title="个人信息"></Header>
			
			<!-- 头像行 -->
			<view class="info-item avatar-item" @click="uploadAvatar">
				<view class="label">头像</view>
				<view class="value">
					<image class="avatar" :src="userInfo.headimg" mode="aspectFill"></image>
				</view>
			</view>
			
			<!-- 昵称行 -->
			<view class="info-item nickname-item">
				<view class="label">昵称</view>
				<view class="value">
					<input 
						type="text" 
						class="nickname-input" 
						v-model="newNickname" 
						:placeholder="userInfo.nickname || '请输入昵称'" 
						maxlength="10"
					/>
					<view class="edit-btn" @click="edit">修改</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import Config from '@/units/config.js'
	export default {
		data() {
			return {
				URL: '',
				img: '',
				userInfo: '',
				newNickname: ''
			};
		},
		onLoad(options) {
			this.URL = Config.host;
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.userInfo = res.userinfo
				}
			})
			
		},
		onShow() {},
		onReady() {},
		methods: {
			/**
				@desc: 编辑姓名
			*/
			edit() {
				// 验证昵称
				const nickname = this.newNickname.trim();
				
				// 空值检查
				if (!nickname || nickname === '') {
					uni.showToast({
						title: '昵称不能为空',
						icon: 'none',
						duration: 2000
					});
					return;
				}
				
				// 长度检查 - 最少2个字符
				if (nickname.length < 2) {
					uni.showToast({
						title: '昵称至少需要2个字符',
						icon: 'none',
						duration: 2000
					});
					return;
				}
				
				// 长度检查 - 最多10个字符
				if (nickname.length > 10) {
					uni.showToast({
						title: '昵称不能超过10个字符',
						icon: 'none',
						duration: 2000
					});
					return;
				}
				
				// 检查是否与当前昵称相同
				if (nickname === this.userInfo.nickname) {
					uni.showToast({
						title: '昵称未做修改',
						icon: 'none',
						duration: 2000
					});
					return;
				}
				
				this.$request({
					url: 'set_info',
					data: {
						headimg: this.userInfo.headimg,
						nickname: nickname
					},
					Loading: true,
					success: res => {
						uni.showToast({
							title: '修改成功',
							icon: 'success',
							duration: 2000
						});
						this.newNickname = '';
						this.userInfo.nickname = nickname;
						setTimeout(()=>{
							uni.navigateBack({delta:1})
						},1500)
					},
					fail: err => {
						uni.showToast({
							title: '修改失败，请重试',
							icon: 'none',
							duration: 2000
						});
					}
				})
			},
			
			
			/**
				@desc: 编辑头像
			*/
			uploadAvatar() {
				var that = this
				uni.chooseImage({
					//从本地相册选择图片或使用相机拍照
					count: 1, // 默认9
					sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
					success: function(res) {
						// 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
						let tempFilePaths = res.tempFilePaths[0]
						console.log(tempFilePaths)
						
						uni.showLoading({
							title: '上传中...',
							mask: true
						});
						
						uni.uploadFile({
							url: that.URL + '/upload',
							filePath: tempFilePaths,
							name: 'file',
							header: {
								token: uni.getStorageSync('token')
							},
							success(e) {
								uni.hideLoading();
								let data = e.data;
								let imgData = JSON.parse(data)
								console.log(imgData);
								if (imgData.status == 1) {
									that.userInfo.headimg = imgData.data.path;
									
									// 直接保存头像
									that.$request({
										url: 'set_info',
										data: {
											headimg: imgData.data.path,
											nickname: that.userInfo.nickname
										},
										Loading: true,
										success: res => {
											uni.showToast({
												title: '头像修改成功',
												icon: 'success',
												duration: 2000
											});
										},
										fail: err => {
											uni.showToast({
												title: '头像修改失败',
												icon: 'none',
												duration: 2000
											});
										}
									});
								} else {
									uni.showToast({
										title: imgData.msg || '上传失败',
										icon: 'none',
										duration: 2000
									});
								}
							},
							fail(fail) {
								uni.hideLoading();
								console.log(fail);
								uni.showToast({
									title: '上传失败，请重试',
									icon: 'none',
									duration: 2000
								});
							}
						})
					},
					fail: function() {
						uni.showToast({
							title: '取消选择图片',
							icon: 'none',
							duration: 1500
						});
					}
				})
			}
		},
		onHide() {}
	}
</script>

<style lang="scss" scoped>
	.container {
		width: 750rpx;
		min-height: 1624rpx;
		background: linear-gradient(180deg, rgba(255, 236, 220, 0.77) 0%, rgba(246, 246, 246, 0) 266rpx), #F6F6F6;
		border-radius: 0rpx 0rpx 0rpx 0rpx;
		position: relative;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 266rpx;
			background: rgba(255, 236, 220, 0.77);
			filter: blur(40rpx);
			z-index: 0;
			pointer-events: none;
		}
		
		.info-item {
			width: 690rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196,196,196,0.12);
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			padding: 0 30rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin: 0 auto 20rpx;
			box-sizing: border-box;
			position: relative;
			z-index: 1;
			
			&.avatar-item {
				height: 112rpx;
			}
			
			&.nickname-item {
				height: 96rpx;
			}
			
			.label {
				width: 64rpx;
				height: 46rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 32rpx;
				color: #3D3834;
				line-height: 46rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.value {
				display: flex;
				align-items: center;
				flex: 1;
				justify-content: flex-end;
				
				.avatar {
					width: 100rpx;
					height: 100rpx;
					border-radius: 50%;
				}
				
				.nickname-input {
					width: 340rpx;
					height: 60rpx;
					text-align: right;
					font-size: 28rpx;
					color: #3D3834;
					margin-right: 30rpx;
					padding: 0 24rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					border: 1rpx solid #E5E5E5;
					box-sizing: border-box;
					
					&::placeholder {
						color: #999999;
					}
				}
				
				.edit-btn {
					font-size: 28rpx;
					color: #FF6927;
					white-space: nowrap;
				}
			}
		}
	}
</style>
