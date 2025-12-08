/**
 * @param {Object} data
 * @deprecated 获取微信支付参数
 */
function getPayParams(data) {
	let keyList;
	// #ifdef APP-PLUS || H5
	keyList = {
		app: ['appid', 'partnerid', 'noncestr', 'prepayid', 'timestamp', 'package', 'sign'],
		mp: []
	};
	// #endif
	// #ifdef MP
	keyList = {
		app: [],
		mp: ['provider', 'timeStamp', 'nonceStr', 'signType', 'package', 'paySign']
	};
	// #endif
	let params = {};

	function traverse(obj) {
		for (let key in obj) {
			if (typeof obj[key] === 'object') {
				traverse(obj[key]);
			} else {
				let lowerCaseList = keyList.app.concat(keyList.mp).map(item => item.toLowerCase());
				let index = lowerCaseList.indexOf(key.toLowerCase());
				if (index > -1) {
					let selectedKeyList = keyList.app.length > 0 ? keyList.app : keyList.mp;
					params[selectedKeyList[index]] = obj[key];
				}
			}
		}
	}
	traverse(data);
	// #ifdef APP || H5
	return {
		orderInfo: params
	}
	// #endif
	// #ifdef MP-WEIXIN
	return params;
	// #endif
}
/**
 * @param {Object} params
 * @deprecated 发起支付
 * 暂时只针对微信支付,不能拉起支付宝支付,尚未处理
 */
function initiatePayment(params, success, fail) {
	if (params.data.data.sign) return adaMpPay(params.data.data).then(success).catch(fail)
	const paymentOptions = {
		provider: "wxpay",
		...getPayParams(params),
		success(res) {
			console.log(params.data.data)
			typeof success === 'function' && success(params.data.data)
		},
		fail(err) {
			typeof fail === 'function' && fail(err);
		},
		complete(ret) {
			console.log("支付信息: ", ret);
		}
	};

	//  app支付
	// #ifdef APP-PLUS || H5
	uni.requestPayment(paymentOptions);
	// #endif

	// 微信小程序支付
	// #ifdef MP-WEIXIN
	uni.requestPayment(paymentOptions);
	// #endif
}

/* 汇付小程序支付 */
function adaMpPay(opt) {
	return new Promise((resolve, reject) => {
		let appId = ''
		let path = ''

		/* ada斗拱 */
		appId = ''
		path = JSON.parse(opt.data.miniapp_data).path
		uni.navigateToMiniProgram({
			appId,
			path,
			success(e) {
				//打开成功
				uni.showModal({
					title: '提示',
					content: '是否完成支付',
					confirmText: '确认',
					showCancel: false,
					success: s => {
						if (s.confirm) {
							resolve(opt)
						} else if (s.cancel) {
							reject({
								errMsg: 'requestPayment:fail cancel'
							})
						}
					}
				})
			}
		})
	})
}


export default initiatePayment