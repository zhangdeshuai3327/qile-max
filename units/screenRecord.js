/**
 * 2023-07-13
 * 用户录屏事件
 * prohibitRecord	禁止用户录屏(建议在onShow中执行)
 * permitRecord 	取消录屏限制(建议在onHide和onUnload中运行执行)
 * 只测试过微信小程序,其平台请自行测试
 * 安卓设备请在page.json中禁止录屏页面的style中添加 => "visualEffectInBackground": "hidden"
 */
let platform = null //用户平台标识
let screenTimer = null //定时器标识,退出页面时隐藏定时器

prohibitRecord() {
	if (platform.indexOf('android') !== -1) {
		//  用户是安卓设备,设置用户禁止录屏,截屏
		uni.setVisualEffectOnCapture({
			visualEffect: 'hidden'
		})
	} else if (platform.indexOf('ios') !== -1) {
		// 用户是苹果设备		监听用户是否打开录屏
		screenTimer = setInterval(() => {
			uni.getScreenRecordingState({
				success: res => {
					if (res.state == 'on') {
						uni.showModal({
							content: "此页面不允许录屏",
							title: '警告',
							showCancel: false,
							success(ret) {
								if (ret.confirm) {
									uni.switchTab({
										url: '/pages/Tabbar1/Tabbar1'
									})
								}
							}
						})
					}
				}
			})
		}, 2000)
	}
}
permitRecord() {
	if (platform.indexOf('android') !== -1) {
		uni.setVisualEffectOnCapture({
			visualEffect: 'none'
		})
	} else {
		clearInterval(screenTimer)
	}
}
// 获取用户平台标识
uni.getSystemInfo({
	success: function(res) {
		platform = res.platform.toLowerCase();
	},
	fail: function(res) {
		console.log('获取设备信息失败：', res.errMsg);
	}
});

export default {
	prohibitRecord,
	permitRecord
}