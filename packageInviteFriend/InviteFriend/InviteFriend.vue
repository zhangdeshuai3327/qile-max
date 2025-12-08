<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="邀请好友"></Header>
		
		<view class="flex-bot fixed">
			<image @click="_A.go('packageRule/battle/battle?id=32&title=邀请好友')" :src="$indexImg('img/k210.png')"
				mode=""></image>
			<image @click="_A.go('packageInviteFriend/inviteFriendRecord/inviteFriendRecord?type=1')"
				:src="$indexImg('img/k211.png')" mode=""></image>
		</view>
		<view class="box1"></view>
		<view class="box2 relative">
			<view class="flex box2-box">
				<view class="box2-1 ml40 mt35">
					<view class="mt20 tex1">好友今日消费</view>
					<view class="mt15 tex2">{{user_info.xiaofei}}</view>
				</view>
				<view class="box2-2 ml40">
					<view class="mt30 tex3 f-c-c">获得钻石 <image :src="$indexImg('img/k51.png')" mode=""></image>
					</view>
					<view class="mt20 tex4">{{user_info.reward}}</view>
				</view>
			</view>
			<image :src="$indexImg('img/k167.png')"
				style="width: 88rpx;height: 88rpx;position: absolute;top: 160rpx;right: 350rpx;" mode=""></image>
			<view class="box2-2-1 f-c"
				@click="_A.go('packageInviteFriend/inviteFriendRecord/inviteFriendRecord?type=2')">
				累计返利 <view class="right f-j-c ml10">
					<view class="right-1 f-c-c">V.{{user_info.promotion_level || 0}}推广官</view>
					<view class="f-c right-2">
						{{user_info.leiji_reward || 0}}
						<image style="width: 30rpx;height: 30rpx;margin-top: 8rpx;" :src="$indexImg('img/k166.png')"
							mode=""></image>
					</view>
				</view>
			</view>
		</view>
		<view class="box3">
			<view class="f-c relative box3-1">
				<view :style="{scale:`0.${index + 5}`}" v-for="(item,index) in detail" :key="index" class="item f-c-c">
					<view class="item-img"
						:style="{background:`url(${$indexImg('img/z' + (index + 1) + '.png')}) no-repeat 0 0 / 100% 100%`,scale:`0.${index + 5}`}">

					</view>
				</view>
			</view>

			<view class="f-c relative box3-5">
				<view v-for="(item,index) in detail" :key="index" class="item f-c-c">
					x{{item.consumption}}
				</view>
			</view>

			<view class="box3-2">
				<view class="box3-2-1">

				</view>
				<view class="f-c box3-2-2">
					<view v-for="(item,index) in 5" :key="index" class="item1"></view>
				</view>
			</view>
			<view class="f-c relative box3-3">
				<view v-for="(item,index) in detail" :key="index" class="item f-c-c">
					{{item.reward}}
				</view>
			</view>

			<view class="f-c-c mb30 mt30">
				<image style="width:292rpx;height:48rpx;" :src="$indexImg('img/k170.png')" mode=""></image>
			</view>
			<mescroll-uni height="340rpx" ref="mescrollRef" @init="mescrollInit" @up="init" :down="downOption"
				:up="upOption">
				<template>
					<view class="relative box3-4">
						<view class="item f-j-c mb20" v-for="(item,index) in list">
							<view class="f-c">
								<image style="width: 88rpx;height: 88rpx;border-radius: 45px;" :src="item.headimg"
									mode=""></image>
								<view class="ml20 tex1">{{item.nickname}}</view>
							</view>
							<view class="tex2">{{item.money || 0}}</view>
						</view>
					</view>
				</template>

			</mescroll-uni>
		</view>
		<view class="box4">

		</view>

		<view @click="$refs.yaoqing.open()" class="flexed-bot fixed f-c-c">
			<view class="btn f-c-c">一键邀请</view>
		</view>

		<uni-popup ref="yaoqing" type="bottom">
			<view>
				<view class="yaoqing1 relative">
					<view class="f-j-c absolute w100 yaoqing1-1" style="bottom: 30rpx;padding: 0 30rpx;">
						<view>我的邀请码</view>
						<view>{{user_info.code || 99999}}</view>
					</view>
				</view>
				<view class="relative fenxiang">
					<view class="top1">

					</view>
					<view class="pay1 f-j-c">
						<view class="title">
							<image class="wh100" :src="$indexImg('img/k222.png')" mode=""></image>
						</view>
						<view @click="$refs.yaoqing.close()" class="close f-c-c">
							<image :src="$indexImg('img/k49.png')" mode=""></image>
						</view>
					</view>

					<view class="title1">新用户通过你的分享ID登录，可以获得领取新人福利，您也可以 获得邀请奖励</view>

					<view class="tubiao f-c">
						<button open-type="share" class="image-box f-c" style="background: none;font-size: 28rpx;">
							<view class="image-box f-c">
								<image :src="$indexImg('img/k223.png')" style="position: relative;top: 17rpx;" mode=""></image>微信
							</view>
						</button>
						<button @click="capture" class="image-box f-c" style="background: none;font-size: 28rpx;">
							<view class="image-box f-c">
								<image :src="$indexImg('img/k224.png')" style="position: relative;top: 17rpx;" mode=""></image>下载海报
							</view>
						</button>
					</view>

					<view @click="$refs.yaoqing.close()" class="btn f-c-c">取消</view>
				</view>
			</view>
		</uni-popup>

		<!-- <canvas 
		  canvas-id="myCanvas" 
		  width="700" 
		  height="1400" 
		  style="width: 700px; height: 1400px; position: absolute; left: -9999px;"
		></canvas> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				detail: '',
				list: [],
				user_info: '',
				info:''
			}
		},
		onLoad() {
			this.init()
		},
		onLoad() {
			
		},
		methods: {
			init(page) {
				this.$request({
					url: 'extensionindex',
					data: {
						type: 1,
						page: page.num
					},
					success: res => {
						if (page.num == 1) {
							this.list = res.list.list
						} else {
							this.list.push(...res.list.list)
						}

						this.info = res

						this.mescroll.endBySize(res.list.list.length, res.length)

						this.detail = res.data

						this.user_info = res.userInfo
					}
				})
			},
			async capture() {
			  // 导出为临时路径
			  const tempFilePath = await this.downloadImage(this.info.poster_imgurl);
			  // 保存到相册
			  await uni.saveImageToPhotosAlbum({
			    filePath: tempFilePath
			  });
			},
			/**
			 * 下载图片并返回临时文件路径
			 * @param {string} url 图片 URL
			 * @returns {Promise<string>} 返回临时路径
			 */
			downloadImage(url) {
			  return new Promise((resolve, reject) => {
			    if (!url) {
			      reject(new Error('URL 无效'));
			      return;
			    }
			
			    const task = uni.downloadFile({
			      url: url,
			      success: (res) => {
			        if (res.statusCode === 200) {
			          resolve(res.tempFilePath);
			        } else {
			          reject(new Error('下载失败，状态码：' + res.statusCode));
			        }
			      },
			      fail: (err) => {
			        console.error('下载失败：', err);
			        reject(err);
			      }
			    });
			
			    // ⚠️ 重要：某些平台可能返回 undefined，加个保护
			    if (!task) {
			      reject(new Error('downloadFile task 创建失败'));
			      return;
			    }
			
			    // 可选：监听进度（仅小程序支持）
			    // if (task.onProgressUpdate) {
			    //   task.onProgressUpdate((res) => {
			    //     console.log('下载进度：', res.progress);
			    //   });
			    // }
			  });
			},
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		min-height: 100vh;
		width: 750rpx;

		.yaoqing1 {
			width: 642rpx;
			margin: 0 auto 80rpx;
			height: 918rpx;
			background: url($indexImg + 'img/k221.png') no-repeat 0 0 / 100% 100%;

			.yaoqing1-1 {
				width: 582rpx;
				left: 50%;
				transform: translate(-50%);
				height: 96rpx;
				background: rgba(255, 255, 255, 0.8);
				border-radius: 16rpx 16rpx 16rpx 16rpx;
			}
		}

		.fenxiang {

			background: #F0EBE4;
			border-radius: 40rpx 40rpx 0rpx 0rpx;
			border: 4rpx solid #965538;
			padding-bottom: 30rpx;

			.pay1 {
				width: 690rpx;
				margin: 0 auto;

				.title {

					width: 108rpx;
					height: 50rpx;
				}

				.close {
					width: 100rpx;
					height: 100rpx;

					image {
						width: 50rpx;
						height: 50rpx;
					}
				}
			}

			.title1 {
				width: 690rpx;
				margin: 0 auto;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 350;
				font-size: 24rpx;
				color: #965538;
			}

			.btn {
				width: 650rpx;
				height: 92rpx;
				background: #FF6927;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 2rpx solid #965538;

				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 36rpx;
				color: #FFFFFF;

				margin: 30rpx auto 0;
			}

			.tubiao {
				width: 380rpx;
				margin: 0 auto;
				justify-content: space-evenly;

				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 400;
				font-size: 28rpx;
				color: #232323;

				.image-box {
					display: flex;
					flex-flow: column;
				}

				image {
					width: 68rpx;
					height: 68rpx;
				}
			}

			.top1 {
				width: 700rpx;
				height: 144rpx;
				position: absolute;
				top: 0;
				left: 50%;
				transform: translate(-50%);
				background: url($indexImg + 'img/k48.png') no-repeat 0 0 / 100% 100%;
			}
		}



		.flexed-bot {
			width: 750rpx;
			height: 180rpx;
			background: #5E2E04;
			border: 2rpx solid #311C12;
			bottom: 0;
			border-radius: 30rpx 30rpx 0 0;

			.btn {
				width: 650rpx;
				height: 92rpx;
				background: #FF6927;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 2rpx solid #965538;

				font-weight: 500;
				font-size: 36rpx;
				color: #FFFFFF;
			}
		}

		.flex-bot {
			top: 300rpx;
			right: 0;
			display: flex;
			flex-flow: column;
			z-index: 999;

			image {
				width: 140rpx;
				height: 80rpx;
				margin-top: 20rpx;
			}
		}

		.box1 {
			width: 712rpx;
			margin: 0 auto;
			height: 512rpx;
			background: url($indexImg + 'img/k162.png') no-repeat 0 0 / 100% 100%;
		}

		.box2 {
			width: 712rpx;
			margin: -20rpx auto 0;
			height: 462rpx;
			padding-top: 90rpx;
			background: url($indexImg + 'img/k163.png') no-repeat 0 0 / 100% 100%;
			text-align: center;

			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 26rpx;
			color: #965538;

			.box2-2-1 {
				width: 610rpx;
				margin: 20rpx auto 0;
				height: 60rpx;
				background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 100%);
				border-radius: 16rpx 16rpx 16rpx 16rpx;

				.right {
					width: 490rpx;

					.right-1 {
						width: 148rpx;
						height: 48rpx;
						background: linear-gradient(270deg, #A798FA 0%, #62D0EB 100%);
						border-radius: 12rpx 12rpx 12rpx 12rpx;
						color: #fff;
					}

					.right-2 {
						font-weight: 700;
						font-size: 40rpx;
						color: #965538;
					}
				}
			}

			.box2-box {
				.box2-1 {
					width: 258rpx;
					height: 138rpx;
					background: #F0EBE4;
					border-radius: 16rpx 16rpx 16rpx 16rpx;
					border: 2rpx solid #965538;

					.tex1 {
						font-family: Source Han Sans CN, Source Han Sans CN;
						font-weight: 400;
						font-size: 20rpx;
						color: #000000;
					}

					.tex2 {
						font-family: D-DIN-DIN, D-DIN-DIN;
						font-weight: 700;
						font-size: 32rpx;
						color: #965538;
					}
				}

				.box2-2 {
					width: 330rpx;
					height: 174rpx;
					background: #F0EBE4;
					border-radius: 16rpx 16rpx 16rpx 16rpx;
					border: 2rpx solid #965538;

					.tex3 {
						font-family: Source Han Sans CN, Source Han Sans CN;
						font-weight: 400;
						font-size: 24rpx;
						color: #000000;

						image {
							width: 40rpx;
							height: 40rpx;
							margin-top: 0rpx;
						}
					}

					.tex4 {
						font-family: D-DIN-DIN, D-DIN-DIN;
						font-weight: 700;
						font-size: 40rpx;
						color: #965538;
					}
				}
			}
		}

		.box3 {
			width: 712rpx;
			margin: -20rpx auto 0;
			height: 866rpx;
			background: url($indexImg + 'img/k164.png') no-repeat 0 0 / 100% 100%;
			padding-top: 80rpx;

			.box3-2 {

				.box3-2-1 {
					width: 628rpx;
					margin: 0 auto;
					position: relative;
					top: 19rpx;
					height: 18rpx;
					background: url($indexImg + 'img/k169.png') no-repeat 0 0 / 100% 100%;
				}

				.box3-2-2 {

					width: 628rpx;
					margin: 0 auto;
					display: flex;
					justify-content: space-around;

					.item1 {
						width: 20rpx;
						height: 20rpx;
						background: url($indexImg + 'img/k168.png') no-repeat 0 0 / 100% 100%;
					}
				}
			}

			.box3-4 {
				// width: 628rpx;
				margin-bottom: 20rpx;

				.item {
					width: 710rpx;
					height: 108rpx;
					background: rgba(150, 85, 56, 0.05);
					padding: 0 20rpx;

					.tex1 {
						font-family: Source Han Sans CN, Source Han Sans CN;
						font-weight: 400;
						font-size: 28rpx;
						color: #232323;
					}

					.tex2 {
						font-family: D-DIN-DIN, D-DIN-DIN;
						font-weight: 700;
						font-size: 28rpx;
						color: #965538;
					}
				}
			}

			.box3-3 {
				width: 628rpx;
				margin: 0 auto;
				display: flex;
				justify-content: space-around;
			}

			.box3-5 {
				width: 628rpx;
				margin: 0 auto;
				display: flex;
				justify-content: space-around;

				.item {
					width: 88rpx;
					height: 28rpx;
					background: #F7F0DB;
					border-radius: 18rpx 18rpx 18rpx 18rpx;
					border: 2rpx solid #CAA585;

					font-weight: 400;
					font-size: 18rpx;
					color: #3D3D3D;
					margin-top: -10rpx;
				}
			}

			.box3-1 {
				width: 628rpx;
				margin: 0 auto;
				display: flex;
				justify-content: space-around;

				.item {
					background: url($indexImg + 'img/k129.png') no-repeat 0 0 / 100% 100%;
					width: 126rpx;
					height: 146rpx;
					transform-origin: bottom center;

					.item-img {
						width: 126rpx;
						height: 92rpx;
					}
				}
			}
		}

		.box4 {
			width: 712rpx;
			margin: -20rpx auto 0;
			height: 262rpx;
			background: url($indexImg + 'img/k165.png') no-repeat 0 0 / 100% 100%;
		}
	}
</style>