<template>
	<view class="VersionUpdate-box" v-if="isShow">
		<view class="main-box" :style="{background:`url(${$indexImg('img/k288.png')}) no-repeat 0 0 / 100% 100%`}"
			v-if="beforeDownload">
			<view class="up-tip f-c-c">
				正在为您下载，请耐心等待
			</view>
			<view class="main-box_c">正在更新...{{progressVal}}%</view>
			<view class="up-progress relative">
				<view class="up-progress-item " :style="{
                        width: progressVal + '%',
                    }">
				</view>
				<view class="absolute main-box_d" :style="{left:`${progressVal -8}%`}"></view>
			</view>
		</view>
		<view class="main-box" :style="{background:`url(${$indexImg('img/k288.png')}) no-repeat 0 0 / 100% 100%`}" v-else>
			<view class="up-tip">
				<scroll-view scroll-y="true" style="height: 170rpx;">
					<view v-html="content"></view>
				</scroll-view>
			</view>
			<view class="main-box_b">wifi环境下更新不到60秒哦~</view>
			<view class="up_btn flex a-c j-c" @click.stop="loadapp()">
				<view class="f-c-c">立即下载</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "up-app",
		props: {},
		data() {
			return {
				//比例
				progressVal: 0,
				//是否展示
				isShow: false,
				//内容是否展示
				beforeDownload: false,
				//下载地址
				downUrl: '', //安卓
				downUrlIos: '', //ios
				//更新内容
				content: '',
				//手机系统
				android: '',
				ios: '',
				//是否强制更新
				is_update: '',
				//判断是热更新还是整包更新,1是热更新，2整包
				update_type: '',
				//手机版本号
				appVersion: '',
				//接口返回新版本
				resVersion: ''
			};
		},
		mounted() {
			// #ifdef H5
			return;
			// #endif
			this.getNetwork()
			
			
			console.log(this.$indexImg('img/k288.png'))
		},
		methods: {
			//判断网络状态
			getNetwork() {
				uni.getNetworkType({
					success: (res) => {
						console.log(res.networkType); // 获取当前的网络类型

						if (res.networkType != 'none') {
							this.callInterface()
						} else {
							uni.showToast({
								title: '当前网络状态不稳定，请重启app',
								icon: 'none'
							})
						}
					}
				});
			},
			//判断手机系统，并且调用接口
			callInterface() {
				// 判断手机系统
				uni.getSystemInfo({
					success: (res) => {
						//检测当前平台，如果是安卓则启动安卓更新
						if (res.platform == "android") {
							this.android = res.platform
							// 获取本机版本号
							plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
								this.appVersion = wgtinfo.versionCode;

								//然后先调用应用市场的接口
								this.getyingyong(1)
							});
						}
						//检测当前平台，如果是ios则启动ios更新
						else {
							this.ios = res.platform
							// 获取本机版本号
							plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
								this.appVersion = wgtinfo.versionCode;

								//然后先调用应用市场的接口
								this.getyingyong(2)
							});
						}
					},
				});
			},
			//先获取应用市场的版本
			getyingyong(e) {
				//接收参数：1是安卓，2是ios

				this.$request({
					url: 'app_ver',
					success: data => {
						console.log('调用应用市场的接口');
						
						console.log(data)
						
						//下载地址ios
						this.downUrlIos = data.ios_url
						//下载地址安卓 
						this.downUrl = data.url
						//更新内容
						this.content = data.content
						//是否强制更新
						this.is_update = data.is_update
						//接口返回版本
						if (e == 1) {
							this.resVersion = data.version_anzhuo;
						} else {
							this.resVersion = data.version_ios;
						}

						//如果手机版本小于接口返回版本，那么就进行应用市场的更新，否则开始判断热更新的接口
						//并且把update_type赋值为2，变成应用市场的更新

						if (this.appVersion < this.resVersion) {
							
							console.log("1111111111111")
							
							this.update_type = 2
							this.isShow = true
							console.log('开启应用市场的更新');
						} else {
							console.log("22222222222")
							
							this.getregengxin(e)
						}
					}
				})
			},
			//调用热更新的接口
			getregengxin(e) {
				this.$request({
					url: 'app_ver_wgt',
					success: data => {
						console.log(123456, data);
						console.log('调用热更新的接口');
						//下载地址,安卓和ios的wgt是一样的，所以把ios的链接制空
						this.downUrl = data.url
						this.downUrlIos = ''
						//更新内容
						this.content = data.content
						//是否强制更新
						this.is_update = data.is_update
						//接口返回版本
						if (e == 1) {
							this.resVersion = data.version_anzhuo;
						} else {
							this.resVersion = data.version_ios;
						}

						if (this.appVersion == this.resVersion) {
							return
						}

						//并且把update_type赋值为1，变成热更新
						if (this.appVersion < this.resVersion) {
							this.update_type = 1
							this.isShow = true
							console.log('开启热更新');
						}
					}
				})
			},
			//关闭弹窗
			cancelpop() {
				if (this.is_update != 1) {
					this.isShow = false
				}
			},
			//点击下载事件
			loadapp() {
				this.AndroidCheckUpdate();
			},
			AndroidCheckUpdate() {
				console.log(this.android)
				if (this.android == 'android') {
					
					console.log(this.downUrl)
					
					this.beforeDownload = true;
					var dtask = plus.downloader.createDownload(
						this.downUrl, {},
						(d, status) => {
							// 下载完成
							if (status == 200) {
								this.beforeDownload = false;
								plus.runtime.install(
									plus.io.convertLocalFileSystemURL(
										d.filename
									), {},
									(e) => e,
									(error) => {
										//    安装失败
										console.log("安装失败");
									}
								);
							} else {
								//    更新失败
							}
						}
					);
					try {
						dtask.start(); // 开启下载的任务
						dtask.addEventListener(
							"statechanged",
							(task, status) => {
								// 给下载任务设置一个监听 并根据状态  做操作
								switch (task.state) {
									case 1:
										// "正在下载"
										break;
									case 2:
										// "已连接到服务器"
										break;
									case 3:
										// 获取进度
										this.progressVal = parseInt(
											(parseFloat(
													task.downloadedSize
												) /
												parseFloat(
													task.totalSize
												)) *
											100
										);
										break;
									case 4:
										//下载完成
										if (this.update_type == 1) {
											this.toast('下载完成，需要重启APP', 'none', () => {
												plus.runtime.restart();
											}, 2000)
										}
										break;
								}
							}
						);
					} catch (err) {
						// 更新失败
					}
				} else {
					if (this.update_type == 1) {
						//ios的热更新
						uni.downloadFile({
							url: this.downUrl,
							success: (downloadResult) => {
								if (downloadResult.statusCode === 200) {
									plus.runtime.install(downloadResult.tempFilePath, {
										force: true
									}, () => {
										console.log('下载完成');
										this.toast('下载完成，需要重启APP', 'none', () => {
											plus.runtime.restart();
										}, 2000)
									}, () => {
										console.error('下载失败');
									});
								}
							}
						});
					} else {
						//ios版本直接跳转到appstore
						plus.runtime.launchApplication({
							action: this.downUrlIos
						}, function(e) {
							console.log('Open system default browser failed: ' + e.message);
						});
					}
				}
			},
			// 轻提示 ：例子 this.$Common.toast('')
			toast(title, type = 'none', callback, toastDuration = 2000) {
				const toastParams = {
					title: title,
					duration: toastDuration,
					icon: type
				}
				uni.showToast(toastParams);
				if (callback) {
					setTimeout(callback, toastDuration);
				}
			},
		},
	};
</script>

<style lang="scss" scoped>
	.VersionUpdate-box {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: rgba(0, 0, 0, 0.5);
		z-index: 9999999999999999;

		.main-box {
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			width: 644rpx;
			height: 636rpx;
			padding-top: 200rpx;

			.main-box_a {
				width: 488rpx;
				height: 163rpx;
				background: url($img1 + 'index_594.png') no-repeat 0 0 / 100% 100%;
				margin: 42rpx auto 0;
				font-family: sh_m;
				font-weight: 500;
				font-size: 24rpx;
				color: #4176C5;

				&>view:nth-child(1) {
					font-family: sh_b;
					font-weight: 700;
					font-size: 36rpx;
					background: linear-gradient(90deg, #2E78D1 0%, #114796 100%);
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
				}
			}

			.main-box_b {
				font-family: sh_m;
				font-weight: 500;
				font-size: 22rpx;
				color: #5787CE;
				text-align: center;
				margin: 38rpx auto 0;
				
			}

			.main-box_c {
				font-family: sh_m;
				font-weight: 500;
				font-size: 22rpx;
				color: #0C469B;
				margin: 70rpx auto 0;
				text-align: center;
			}

			.main-box_d {
				width: 33rpx;
				height: 20rpx;
				background: url($img1 + 'index_595.png') no-repeat 0 0 / 100% 100%;
				top: 0;
			}

			.up-title {
				color: #000;
				font-weight: bold;
				font-size: 28rpx;
			}

			.up-tip {
				width: 420rpx;
				height: 170rpx;
				margin: 40rpx auto 0;
				padding: 25rpx;
				font-family: sh_m;
				font-weight: 500;
				font-size: 26rpx;
				color: #000;
				
				width: 440rpx;
				height: 240rpx;
				background: #FFF4E4 rgba(255,255,255,0.4);
				border-radius: 30rpx 30rpx 30rpx 30rpx;
				border: 4rpx solid #C5855D;
				
			}

			.up-progress {
				width: 399rpx;
				height: 26rpx;
				background: url($img1 + 'index_597.png') no-repeat 0 0 / 100% 100%;
				overflow: hidden;
				margin: 0rpx auto 0;

				.up-progress-item {
					background: linear-gradient(270deg, #66C8F6 0%, #5FA5FA 100%);
					height: 26rpx;
					overflow: hidden;
					border-radius: 16rpx 16rpx 16rpx 16rpx;
				}
			}

			.up_btn {
				width: 365rpx;
				height: 81rpx;
				margin: 152rpx auto 0;

				&>view {
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 28rpx;
					color: #894B32;
					width: 232rpx;
					height: 72rpx;
					background: #FFE5A7;
					border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
					border: 4rpx solid #965538;
				}
			}
		}
	}
</style>