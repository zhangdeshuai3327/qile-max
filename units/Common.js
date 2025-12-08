import Vue from 'vue'
import $request from './request.js'
import config from './config.js'
import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
// 引入uView 1.8.6
import uView from "@/uni_modules/uview-ui";
Vue.use(uView);

Vue.prototype.$request = $request;
Vue.prototype.$indexImg = img => {
	{
		// // #ifdef H5
		// return '/static/' + img //开发环境
		// // #endif

		return config.imgHost + img //开发环境
	}
}

Vue.prototype.$indexImg1 = img => {
	{
		// // #ifdef H5
		// return '/static/' + img //开发环境
		// // #endif

		return config.imgHost + img //开发环境
	}
}

Vue.prototype.BaseTabbar = img => config.tabbarHost + img //tabbar的icon

Vue.mixin(MescrollMixin);


let F1 = (val) => {
	if (typeof val !== 'number' && typeof val !== 'string') {
		return 0;
	}
	const num = Number(val); // 将val转为数字
	if (isNaN(num) || !isFinite(num)) {
		return 0;
	}

	const decimalCount = num.toString().split('.')[1]?.length || 0; // 获取小数部分的位数

	if (decimalCount === 1) {
		return num.toFixed(1); // 保留一位小数
	} else if (decimalCount >= 2) {
		return num.toFixed(2); // 保留两位小数
	} else {
		return num.toFixed(0); // 返回整数
	}
}
// 将val转为数字
Vue.filter('F1', function(val) {
	return F1(val)
});
let _A = {
	F1,
	// 获取个人信息
	user(success, error) {
		if (uni.getStorageSync('token')) {
			$request({
				url: 'user',
				success: res => {
					uni.setStorageSync('user', res.userinfo)
					success && success(res)
				},
				error: err => {
					error && error(err)
				}
			})
		} else {
			return success(null)
		}
	},


	// 页面跳转
	go(path, num = 1) {
		if (!path && num !== 5) {
			console.warn('请检查跳转地址，跳转地址为空')
			return
		}
		path.charAt(0) == '/' ? '' : path = `/${path}`;
		if (num == 1) {
			uni.navigateTo({
				url: path
			})
		} else if (num == 2) {
			uni.redirectTo({
				url: path
			});
		} else if (num == 3) {
			uni.reLaunch({
				url: path
			});
		} else if (num == 4) {
			uni.switchTab({
				url: path
			});
		} else if (num == 5) {
			var pages = getCurrentPages();
			if (pages.length <= 1) {
				uni.switchTab({
					url: '/pages/Tabbar1/Tabbar1'
				});
			} else {
				uni.navigateBack()
			}
		} else {
			uni.navigateTo({
				url: path
			})
		}
	},


	// 轻提示 ：例子 this._A.toast('')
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


	// 查看大图
	look(urls, current = 0) {
		uni.previewImage({
			urls: Object.prototype.toString.call(urls) == '[object Array]' ? urls : [urls],
			current
		})
	},

	// 复制文本
	copy(data) {
		uni.setClipboardData({
			data: String(data),
			showToast: false,
			success: () => this.toast('复制成功', 'none'),
			fail: () => this.toast('复制失败', 'error')
		});
	},


	// 下载并缓存视频到本地
	downloadVideo(videoUrl, videoName) {
		uni.downloadFile({
			url: videoUrl,
			success: (res) => {
				const tempFilePath = res.tempFilePath; // 获取临时文件路径
				uni.saveFile({
					tempFilePath: tempFilePath,
					success: (file) => {
						const savedFilePath = file.savedFilePath;
						// 将视频路径存储在本地缓存中，以备后续使用
						uni.setStorageSync(videoName, savedFilePath);
					},
					fail: (err) => {
						console.error('保存视频失败:', err);

					},
				});
			},
			fail: (err) => {
				console.error('下载视频失败:', err);

			},
		});
	},
	
	
	share(txt,image){
		uni.share({
			provider: "weixin",
			scene: "WXSceneSession",
			type: 0,
			href: "https://qilemax.shequtuangou.vip/apk/qilemax.apk",
			title: "奇乐Max",
			summary: txt,
			imageUrl: image,
			success: function (res) {
				console.log("success:" + JSON.stringify(res));
			},
			fail: function (err) {
				console.log("fail:" + JSON.stringify(err));
			}
		});
	},

	// 检测小程序更新
	checkUpdate() {
		const upOpt = uni.getUpdateManager()

		/* 检查是否有新版本 */
		upOpt.onCheckForUpdate(res => {
			/* 发现新版本 */
			if (res.hasUpdate) {
				/* 新版本下载完成 */
				upOpt.onUpdateReady(() => {
					uni.showModal({
						title: '更新提示',
						content: '发现新版本,是否立即更新?',
						showCancel: true,
						confirmText: '更新',
						success: ({
							confirm,
							cancel
						}) => {
							/* 用户同意,立即更新 */
							if (confirm) {
								upOpt.applyUpdate()
							}

							/* 用户取消更新,再次提示 */
							if (cancel) {
								uni.showModal({
									title: '提示',
									content: '忽略更新将无法体验完整功能,确定忽略吗?',
									showCancel: true,
									cancelText: '继续更新',
									confirmText: '忽略',
									success: ({
										confirm,
										cancel
									}) => {
										if (cancel) {
											upOpt.applyUpdate()
										}
									}
								})
							}
						}
					})
				})

				/* 新版本下载失败处理 */
				upOpt.onUpdateFailed(() => {
					uni.showModal({
						title: '更新提示',
						content: '新版本已上线,请删除本小程序后重新搜索进入',
						showCancel: false,
						success: ({
							confirm,
							cancel
						}) => {}
					})
				})
			}
		})
	},
};

Vue.prototype._A = _A
export default _A;