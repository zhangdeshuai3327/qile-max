/**
 * @author:Consider
 * @Date :2022-12-21
 * @description:运行时安全检测(app平台下)->在App.vue的应用生命周期onLAuunch中进行校验
 * 为了防止js检验代码被反编译篡改，建议将签名校验代码放到独立js文件中并配置js/nvue文件原生混淆加密
 * 检测方法内部逻辑请自行处理
 */

// 签名证书检验
const detectionSha1 = () => {
	const platform = uni.getSystemInfoSync.platform;
	const sign = plus.navigator.getSignature();
	if (platform == "android") {
		/*Android平台*/
		const sha1 = ""; //应用签名证书SHA-1值，是全小写并且中间不包含":"符号
		if (sha1 != sign) {
			//证书不对时退出应用
			plus.runtime.quit();
		}
	} else {
		/*IOS平台*/
		const md5 = ''; //应用Apple Bunld ID(AppID)的md5值
		if (md5 != sign) {
			//不进入应用或循环弹出提示框
			console.log('应用被破坏，无法正常运行！');
			uni.showModal({
				title: '错误',
				content: '应用被破坏，无法正常运行！',
			});
		}
	}
}
// 模拟器检验
const detectionSimulator = () => {
	if (plus.navigator.isSimulator()) {
		//弹出提示框
		uni.showModal({
			title: '错误',
			content: '应用被不能运行到模拟器！',
			complete: () => {
				plus.runtime.quit();
			}
		});
	}
}
//检验网络代理状态
const detectionProxy = () => {
	var isProxy = plus.networkinfo.isSetProxy();
	if (isProxy) {
		console.log("当前网络环境设置了代理!");
	}
}
//检验ROOT  
const detectionRoot = () => {
	if (plus.navigator.isRoot()) {
		//弹出提示框
		uni.showModal({
			title: '错误',
			content: '应用被不能运行到越狱或ROOT环境！',
			complete: () => {
				//循环弹出提示框或死循环引起应用退出
			}
		});
	}
}
// 检测app运行环境
const detection = () => {
	// 检测仅在app下运行,无需检测的请自行注释
	// #ifdef APP-PLUS
	detectionSha1()
	detectionSimulator()
	detectionProxy()
	detectionRoot()
	// #endif
}
export default detection
