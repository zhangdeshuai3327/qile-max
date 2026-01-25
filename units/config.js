/*
 * @Author: dreamworks.cnn@gmail.com
 * @Date: 2025-10-28 15:06:04
 * @LastEditors: dreamworks.cnn@gmail.com
 * @LastEditTime: 2026-01-23 12:37:36
 * @FilePath: /qile/units/config.js
 * @Description: 
 * 
 * Copyright (c) 2025 by ${git_name_email}, All Rights Reserved. 
 */
// 环境配置：dev-开发环境, test-测试环境, prod-生产环境
const env = 'prod'; // 修改此处可切换环境
// const env = 'test'; // 修改此处可切换环境

const base = 'https://app.cheertoys.cn'; //生产环境
// const base = 'https://sit.cheertoys.cn' //测试环境

const base1 = 'https://qilemax.oss-cn-shanghai.aliyuncs.com';

export default {
	env,
	base,
	host: `${base}/api/`,
	imgHost: `${base1}/static/`,
	tabbarHost: `${base1}/static/tabbar/`,
}