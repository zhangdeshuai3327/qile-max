import config from './config';
import _A from './Common';
import pay from './uni-payment.js'

const NETWORK_ERROR_MSG = '服务器开小差了，请稍后重试~';
const NETWORK_CHAOSHI_MSG = '网络请求超时，请稍后重试~';
let loadingCount = 0;
let isModalShown = false;
// 处理失败
const requestErr = (resole, success, error) => {
	switch (Number(resole.data.status)) {
		case 302: // 绑定手机号
			console.log(resole.data.data)
			uni.requestPayment({
			    provider: 'alipay',
			    orderInfo: resole.data.data.response, //微信、支付宝订单数据 【注意微信的订单信息，键值应该全部是小写，不能采用驼峰命名】
			    success: function (res) {
			        console.log('success:' + JSON.stringify(res));
					success && success(resole.data.data)
			    },
			    fail: function (err) {
					console.log('###############')
					console.log(err)
					
			        if (err.code == -100) {
			        	_A.toast('用户取消支付', 'none')
			        } else {
			        	_A.toast(err.errMsg)
			        }
			    },
				complete(res) {
					console.log(res)
				}
			});
			break

		case 301: // 小程序拉取支付
			// #ifdef MP-WEIXIN
			pay(resole, success, function(err) {
				if (err.errMsg == 'requestPayment:fail cancel') {
					_A.toast('用户取消支付', 'none')
				} else {
					_A.toast(err.errMsg)
				}

				typeof error === 'function' && error(err);
			})
			// #endif
			break

		case 303: // 拉取微信支付
			pay(resole, success, function(err) {
				if (err.code == '-100') {
					_A.toast('用户取消支付', 'none')
				} else {
					_A.toast(err.errMsg)
				}
					
				typeof error === 'function' && error(err);
			})
			break
		case 305:
			//引入杉德第三方SDK
			const dcSDPLib = uni.requireNativePlugin('SDPTLib-SDPLibModule')
			const module = uni.requireNativePlugin('SandPayTypeModule')
			// 获取当前平台标识
			let platform = null;
			uni.getSystemInfo({
				success: function(res) {
					platform = res.platform;
				}
			});

			//因为没有失败回调，所以需要自己手写一个失败的回调，根据自己项目的需求，编辑参数
			let err = {
				"errMsg": "requestPayment:fail",
				"errCode": -100,
				"code": -100
			}

			// #ifdef APP
			if (platform == 'ios') {
				//ios支付
				dcSDPLib.SDPTSelectPayMethod(resole.data.data.pay_info, (ret) => {
					console.log('支付回调信息', ret);
					if (ret.action == 'success' || ret.resCode == '0000') {
						success && success(resole.data)
					} else {
						error && error(err)
					}
				})
			} else {
				// Android支付
				module.cashierPayMulti(resole.data.data.pay_info, (ret) => {
					console.log('支付回调信息', ret);
					if (ret.action == 'success' || ret.resCode == '0000') {
						success && success(resole.data)
					} else {
						error && error(err)
					}
				})
			}
			// #endif
			break

		case -1: // 未登录
			uni.removeStorageSync('token')
			// uni.removeStorageSync('user')
			if (!isModalShown) {
				isModalShown = true;
				uni.showModal({
					title: "未登录",
					content: '用户未登录，请前往登录',
					confirmText: '前往',
					cancelText: '取消',
					success: data => {
						if (data.confirm) {
							
							// 对于非微信小程序环境
							// #ifndef MP-WEIXIN
							_A.go('/packageLogin/appLogin/appLogin');
							// #endif
							
							// 对于微信小程序
							// #ifdef MP-WEIXIN
							wx.navigateTo({
							  url: '/packageLogin/wxLogin/wxLogin'
							});
							// #endif

							
						} else if (data.cancel) {
							error && error(resole.data.data)
						}

						isModalShown = false;
					},
					fail: () => {
						isModalShown = false;
					}
				})
			}

			break;
		case -2: // 未登录
			uni.removeStorageSync('token')
			// uni.removeStorageSync('user')
			if (!isModalShown) {
				isModalShown = true;
				uni.showModal({
					title: "登录过期",
					content: '用户登录过期，请前往登录',
					confirmText: '前往',
					cancelText: '取消',
					success: data => {
						if (data.confirm) {
							// #ifdef MP-WEIXIN
							_A.go('/packageLogin/wxLogin/wxLogin')
							// #endif

							// #ifndef MP-WEIXIN
							_A.go('/packageLogin/appLogin/appLogin')
							// #endif
						} else if (data.cancel) {
							error && error(resole.data.data)
						}

						isModalShown = false;
					},
					fail: () => {
						isModalShown = false;
					}
				})
			}

			break;
		case -3: // 未登录
			uni.removeStorageSync('token')
			// uni.removeStorageSync('user')
			if (!isModalShown) {
				isModalShown = true;
				uni.showModal({
					title: "登录过期",
					content: '用户登录过期，请前往登录',
					confirmText: '前往',
					cancelText: '取消',
					success: data => {
						if (data.confirm) {
							// #ifdef MP-WEIXIN
							_A.go('/packageLogin/wxLogin/wxLogin')
							// #endif

							// #ifndef MP-WEIXIN
							_A.go('/packageLogin/appLogin/appLogin')
							// #endif
						} else if (data.cancel) {
							error && error(resole.data.data)
						}

						isModalShown = false;
					},
					fail: () => {
						isModalShown = false;
					}
				})
			}

			break;
		case -4: // 实名认证
			uni.showModal({
				title: "未实名认证",
				content: resole.data.msg || '请实名认证后操作',
				confirmText: '前往',
				cancelText: '取消',
				success: data => {
					if (data.confirm) {
						// #ifdef MP-WEIXIN
						_A.go('/pages/Tabbar5/realname')
						// #endif
					} else if (data.cancel) {
						error && error(resole.data.data)
					}
				}
			})
			break;
		default:
			console.log(resole.data)
			_A.toast(resole.data.msg || NETWORK_ERROR_MSG, 'none', () => {
				error && error(resole.data)
			})
	}
}

const request = async ({
	url,
	data = {},
	method = 'POST',
	Loading = false,
	success,
	error
}, timeout = 60000) => {
	url = config.host + url;
	const header = uni.getStorageSync('token') ? {
		'content-type': 'application/json',
		token: uni.getStorageSync('token')
	} : {
		'content-type': 'application/json'
	}
	if (Loading) {
		loadingCount++;
		if (loadingCount === 1) { // 计数器为1时显示loading
			uni.showLoading({
				mask: true
			})
		}
	}
	try {
		const [err, res] = await uni.request({
			url,
			data,
			method,
			header,
			timeout
		});
		if (Loading) {
			loadingCount--;
			if (loadingCount === 0) { // 计数器为0时隐藏loading
				uni.hideLoading();
			}
		}
		if (err) {
			err.errMsg == 'request:fail timeout' ? _A.toast(NETWORK_CHAOSHI_MSG) : _A.toast(err.errMsg)
			return
		}
		setTimeout(() => {
			if (res.data.status == 1) {
				success && success(res.data.data)
			}else if(res.data.status == 100){
				success && success(res.data)
			} else {
				requestErr(res, success, error)
			}
		}, 50)
	} catch (err) {
		if (Loading) {
			loadingCount--;
			if (loadingCount === 0) { // 计数器为0时隐藏loading
				uni.hideLoading();
			}
		}
		console.log('$request:err', err)
		setTimeout(() => {
			_A.toast(NETWORK_ERROR_MSG)
		}, 50)
		throw new Error(`网络请求失败: ${err.message}`)
	}
}
export default request