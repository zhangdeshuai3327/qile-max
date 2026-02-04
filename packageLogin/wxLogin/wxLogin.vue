<!--
 * @Date: 2022-06-13 14:29:31
 * @LastEditTime: 2026-01-15 19:32:52
 * @Description: 登录
-->
<template>
	<view class="page-wrap f-c-d">
		<template v-if="showReg">
			<view class="logo f-c-d">
				<image class="logo_img" style="width: 280rpx;height: 280rpx;border-radius: 50%;"
					:src="$indexImg('img/logo.png')" />
				<view class="logo_text"> 奇乐MAX </view>
			</view>

			
			<view class="f-c">
				<view class="cancel f-c-c mr20" @click="_A.go('', 5)">拒绝</view>
				<button class="authorze relative" @tap="getPhone" open-type="getPhoneNumber" @getphonenumber="getPhone"
					style="width: 400rpx;">
					手机号授权登录
					<view class="absolute wh100 z-9" v-if="show == false" style="top: 0;left: 0;"
						@tap.stop="_A.toast('请阅读并同意《用户服务协议》和《隐私政策》')">
					</view>
				</button>
			</view>
			<view class="argen f-c-c  mb30 w100 mt100">
				<view class="is-show mr15" :class="{ 'is-showAct': show }" @tap="show = !show" />
				<text @tap="show = !show">我已阅读并同意</text>
				<text class="text_1" @tap="$refs.wxtPopup.open('用户服务协议', 2)">《用户服务协议》</text> 和
				<text class="text_1" @tap="$refs.wxtPopup.open('隐私政策', 1)">《隐私政策》</text>
			</view>
		</template>

		<wxtPopup ref="wxtPopup"></wxtPopup>
	</view>
</template>

<script>
export default {
	data() {
		return {
			show: false, //用户服务协议
			showReg: true,
			params: {
				loginCode: '',
				nickname: '微信用户',
				headimg: this.$indexImg('img/default_user.png'),
				pid: 0 //上级id
			},
			title: '',
			phoneObj: {
				code: '',
				encryptedData: '',
				iv: ''
			}
		}
	},

	onLoad(options) {

		if (uni.getStorageSync('pid')) {
			this.params.pid = uni.getStorageSync('pid');
		}

		if (options.title) {
			this.title = options.title;
			uni.setNavigationBarTitle({
				title: options.title
			})
		}

		// 获取code
		this.init();
	},
	methods: {
		/**
			@desc: 获取code
		*/
		init() {
			// #ifdef MP-WEIXIN
			uni.login({
				provider: 'weixin',
				success: (res) => {
					if (res.code && res.code !== 'the code is a mock one') {
						this.params.loginCode = res.code;
					}
				}
			})
			// #endif
		},
		
		/**
			@desc: 获取真实的登录code（排除模拟值）
			@param: callback 回调函数，参数为获取到的code
		*/
		getLoginCode(callback) {
			// #ifdef MP-WEIXIN
			uni.login({
				provider: 'weixin',
				success: (res) => {
					if (res.code && res.code !== 'the code is a mock one') {
						// 获取到真实的code
						callback(res.code);
					} else {
						// 如果是模拟值，返回空字符串，避免使用模拟值
						callback('');
					}
				},
				fail: () => {
					callback('');
				}
			})
			// #endif
		},


	/**
		@desc: 获取手机加密信息
	*/
	getPhone(e) {
		// #ifdef MP-WEIXIN
		console.log('getPhone事件:', e);
		
		// 检查事件类型
		if (e.type != "getphonenumber") {
			return;
		}
		
		let data = e.detail;
		
		// 检查是否获取失败
		if (data.errMsg && data.errMsg.indexOf('fail') !== -1) {
			console.error('获取手机号失败:', data);
			
			// 用户拒绝授权
			if (data.errMsg.indexOf('cancel') !== -1 || data.errMsg.indexOf('deny') !== -1) {
				this._A.toast('您已取消授权，无法登录');
				return;
			}
			
			// errorCode:-10000 或系统错误 - 仅提示错误
			uni.showModal({
				title: '获取手机号失败',
				content: '小程序暂不支持一键获取手机号，请稍后重试或联系客服',
				showCancel: false,
				confirmText: '确定'
			});
			return;
		}
		
		// 成功获取到加密数据
		if (data.encryptedData && data.iv && data.code) {
			Object.keys(this.phoneObj).forEach(key => {
				this.phoneObj[key] = data[key]
			})
			
			// 重新获取登录code，确保使用真实的code而不是模拟值
			this.getLoginCode((code) => {
				// 如果获取到真实的code，则更新；如果是空字符串或模拟值，则设置为空字符串
				if (code && code !== 'the code is a mock one') {
					this.params.loginCode = code;
				} else {
					// 即使获取不到真实code，也要设置为空字符串，确保参数存在
					this.params.loginCode = '';
				}
				
				// 准备请求数据，确保包含所有必需参数
				const requestData = {
					phoneCode: this.phoneObj.code,
					loginCode: this.params.loginCode || '', // 确保loginCode参数存在，即使为空
					nickname: this.params.nickname,
					headimg: this.params.headimg,
					pid: this.params.pid,
					token: uni.getStorageSync('token')
				};
				
				console.log('this.params',this.params)
				console.log('requestData',requestData)
				this.$request({
					url: 'wx_and_mobile',
					token: true,
					data: requestData,
					success: res => {
						uni.setStorageSync('token', res.token)
						console.log(res);
						this._A.toast('登录成功', 'none', () => {
							this._A.go('pages/strangeMe/strangeMe', 4)
						})
					}
				})
			})
		} else {
			// 数据不完整
			uni.showModal({
				title: '获取手机号失败',
				content: '获取手机号数据失败，请稍后重试或联系客服',
				showCancel: false,
				confirmText: '确定'
			});
		}
		// #endif
	},


		/**
			@desc: 可以获取到个人的信息、加密偏移数据、加密用户信息
		*/
		getUserProfile(e) {
			// #ifdef MP-WEIXIN
			var that = this;
			uni.getUserProfile({
				desc: '用于用户购买', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
				lang: 'zh_CN',
				success: (res) => {
					if (res.userInfo) {
						this.params.name = res.userInfo.nickName;
						this.params.headimg = res.userInfo.avatarUrl;
						// 登录
						this.login();
					}
				},
				fail: () => {
					this._A.toast('取消授权')
				}
			})
			// #endif
		},


		/**
			@desc: 登录
		*/
		login() {
			// #ifdef MP-WEIXIN
			// 重新获取登录code，确保使用真实的code而不是模拟值
			this.getLoginCode((code) => {
				// 如果获取到真实的code，则更新；如果是空字符串或模拟值，则设置为空字符串
				if (code && code !== 'the code is a mock one') {
					this.params.loginCode = code;
				} else {
					// 即使获取不到真实code，也要设置为空字符串，确保参数存在
					this.params.loginCode = '';
				}
				
				// 准备请求数据，确保包含所有必需参数
				const requestData = {
					loginCode: this.params.loginCode || '', // 确保loginCode参数存在
					nickname: this.params.nickname || this.params.name || '微信用户',
					headimg: this.params.headimg || this.$indexImg('img/default_user.png'),
					pid: this.params.pid || 0,
					token: uni.getStorageSync('token') || ''
				};
				
				this.$request({
					url: 'wx_and_mobile',
					Loading: true,
					data: requestData,
					success: res => {
						// 存储token
						uni.setStorageSync('token', res.token);
						// 存储用户信息
						this._A.user(res => {
							this._A.go('', 5)
						});
					}
				})
			})
			// #endif
		}

	}
}
</script>

<style lang="scss">
.page-wrap {
	height: 100vh;

	.logo {
		width: 100%;
		margin-bottom: 240rpx;

		.app_name {
			font-family: YouSheBiaoTiHei;
			text-align: center;
			font-size: 48rpx;
			color: #000;
			letter-spacing: 0;
			text-shadow: 0px 1px 0px #999, 0px 2px 0px #888, 0px 3px 0px #777, 0px 4px 0px #666, 0px 5px 0px #555, 0px 6px 0px #444;
		}
	}

	.logo_text {
		height: 37rpx;
		font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
		font-weight: 700;
		font-size: 60rpx;
		color: #3D3834;
		line-height: 37rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		margin-top: 15px;
	}

	.tip {
		width: 690rpx;
		padding: 50rpx 50rpx 100rpx;

		.title {
			font-size: 28rpx;
			color: #222;
		}

		.content {
			margin-top: 30rpx;
			font-size: 24rpx;
			color: #999999;
		}
	}

	.cancel {
		width: 200rpx;
		height: 88rpx;
		background: #eee;
		font-size: 28rpx;
		color: #000;
		border-radius: 88rpx;
	}

	.authorze {
		width: 280rpx;
		height: 88rpx;
		border-radius: 999px;
		margin: 0 auto;
		background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
		border: 2rpx solid #965538;
		font-size: 28rpx;
		color: #ffffff;
		line-height: 88rpx;
		border: none;
	}

	.argen {
		font-size: 24rpx;
		font-weight: 400;
		color: #A19F9D;
		margin-top: 100rpx;
		.is-show {
			width: 32rpx;
			height: 32rpx;
			border-radius: 50%;
			background: url($indexImg + 'img/k30.png') no-repeat 0 0 / 100% 100%;
		}

		.is-showAct {
			background: url($indexImg + 'img/k31.png') no-repeat 0 0 / 100% 100%;
		}

		.text_1 {
			font-size: 24rpx;
			color: #F67429;
		}
	}
}
</style>