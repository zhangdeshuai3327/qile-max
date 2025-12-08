const base = 'https://app.cheertoys.cn'; //测试
// const base = 'https://qilemax.shequtuangou.vip'
// #ifdef MP-WEIXIN
const base1 = 'https://qilemax.oss-cn-shanghai.aliyuncs.com'; // 只在微信小程序中定义为正式地址
// #endif

// #ifndef MP-WEIXIN
const base1 = 'https://qilemax.oss-cn-shanghai.aliyuncs.com'; // 在非微信小程序平台中定义为空
// #endif


export default {
	base,
	host: `${base}/api/`,
	imgHost: `${base1}/static/`,
	tabbarHost: `${base1}/static/tabbar/`,
}