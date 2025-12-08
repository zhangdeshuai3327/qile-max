<template>
	<view>
		<view class="container" style="display: flex;align-items: center;flex-flow: column;">
			<Header backColor="#fff" titleColor="#fff" title="编辑资料"></Header>
			
			<!-- 头像 -->
			<view class="avatar img-center mb20" :style="{backgroundImage:`url(${userInfo.headimg})`}"
				@click="uploadAvatar" />
			
			<!-- 名称 -->
			<view class="name">
				点击更换头像
			</view>
			
			<view class="set_name mb40">
				设置新昵称
			</view>
			
			<view class="input_box">
				<input type="text" class="input" v-model="userInfo.nickname" :placeholder="userInfo.nickname" maxlength="10">
			</view>
			
			<view class="btn_box f-c-c">
				<view class="text" @click="edit">
					确认修改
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
				userInfo:''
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
				this.$request({
					url: 'set_info',
					data: {
						headimg: this.userInfo.headimg,
						nickname: this.userInfo.nickname
					},
					Loading: true,
					success: res => {
						_A.toast('修改成功')
						setTimeout(()=>{
							uni.navigateBack({delta:1})
						},500)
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
						uni.uploadFile({
							url: that.URL + '/upload',
							filePath: tempFilePaths,
							name: 'file',
							header: {
								token: uni.getStorageSync('token')
							},
							success(e) {
								let data = e.data;
								let imgData = JSON.parse(data)
								console.log(imgData);
								if (imgData.status == 1) {
									that.userInfo.headimg = imgData.data.path;
									that.edit();
			
								} else {
									_A.toast(imgData.msg);
								}
							},
							fail(fail) {
								console.log(fail);
								_A.toast('上传失败');
							}
						})
					}
				})
			}
		},
		onHide() {}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 100rpx 30rpx 0;
		// background: url($img1 + 'img1/b_107.png') no-repeat 0 0 / 100% auto,#f9f9f9;
		min-height: 100vh;
		
		.avatar {
			width: 188rpx;
			height: 188rpx;
			border-radius: 144rpx;
			border: 2rpx solid #FFFFFF;
		}
		
		.name {
			font-size: 28rpx;
			font-weight: bold;
			color: #fff;
		}
		
		.set_name {
			width: 100%;
			font-size: 28rpx;
			font-weight: 500;
			color: #fff;
			text-indent: 20rpx;
			margin-top: 208rpx;
		}
		
		.input_box {
			width: 100%;
			height: 80rpx;
			padding: 2rpx;
			background: #fff;
			border-radius: 10rpx;
			margin-bottom: 124rpx;
			box-sizing: border-box;
		
			.input {
		
				height: 100%;
				border-radius: 80rpx;
				padding: 0 50rpx;
				font-size: 26rpx;
				font-weight: 500;
				color: #000;
			}
		}
		
		.btn_box {
			width: 650rpx;
			height: 92rpx;
			background: #FF6927;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 2rpx solid #965538;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 54rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
		}
	}
</style>
