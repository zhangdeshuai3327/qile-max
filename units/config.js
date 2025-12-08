// 环境配置：dev-开发环境, test-测试环境, prod-生产环境
const env = 'test'; // 修改此处可切换环境

const base = 'https://app.cheertoys.cn'; //测试
// const base = 'https://qilemax.shequtuangou.vip'

const base1 = 'https://qilemax.oss-cn-shanghai.aliyuncs.com';

export default {
	env,
	base,
	host: `${base}/api/`,
	imgHost: `${base1}/static/`,
	tabbarHost: `${base1}/static/tabbar/`,
}