/**
 * @Description: 图片处理工具类
 * @Author: 
 * @Date: 2026-01-17
 */

import { COMMON_IMAGES } from './constants.js'

/**
 * 图片加载错误处理类
 */
export class ImageErrorHandler {
	/**
	 * 获取兜底图片
	 * @param {String} type - 图片类型：'placeholder' | 'avatar' | 'error'
	 * @returns {String} 兜底图片 URL
	 */
	static getFallbackImage(type = 'error') {
		const typeMap = {
			placeholder: COMMON_IMAGES.PLACEHOLDER,
			avatar: COMMON_IMAGES.DEFAULT_AVATAR,
			error: COMMON_IMAGES.ERROR_IMAGE
		}
		return typeMap[type] || COMMON_IMAGES.ERROR_IMAGE
	}
	
	/**
	 * 处理图片加载错误
	 * @param {Object} event - 错误事件对象
	 * @param {Object} options - 配置选项
	 * @param {String} options.fallbackType - 兜底图片类型
	 * @param {Boolean} options.showToast - 是否显示提示
	 * @param {String} options.toastMessage - 提示信息
	 * @returns {String} 兜底图片 URL
	 */
	static handleError(event, options = {}) {
		const {
			fallbackType = 'error',
			showToast = false,
			toastMessage = '图片加载失败'
		} = options
		
		console.warn('图片加载失败:', event)
		
		if (showToast) {
			uni.showToast({
				title: toastMessage,
				icon: 'none',
				duration: 1500
			})
		}
		
		return this.getFallbackImage(fallbackType)
	}
	
	/**
	 * 预加载图片
	 * @param {String|Array} imagePaths - 图片路径或路径数组
	 * @returns {Promise} 预加载结果
	 */
	static preloadImages(imagePaths) {
		const paths = Array.isArray(imagePaths) ? imagePaths : [imagePaths]
		
		const promises = paths.map(path => {
			return new Promise((resolve, reject) => {
				// #ifdef H5
				const img = new Image()
				img.onload = () => resolve(path)
				img.onerror = () => reject(path)
				img.src = path
				// #endif
				
				// #ifndef H5
				// uni-app 环境使用 uni.getImageInfo
				uni.getImageInfo({
					src: path,
					success: () => resolve(path),
					fail: () => reject(path)
				})
				// #endif
			})
		})
		
		return Promise.allSettled(promises)
	}
	
	/**
	 * 图片地址格式化（添加域名、参数等）
	 * @param {String} imagePath - 图片路径
	 * @param {Object} options - 配置选项
	 * @param {String} options.domain - 图片域名
	 * @param {Object} options.params - URL 参数
	 * @returns {String} 完整图片 URL
	 */
	static formatImageUrl(imagePath, options = {}) {
		if (!imagePath) {
			return this.getFallbackImage('error')
		}
		
		// 如果是完整 URL，直接返回
		if (imagePath.startsWith('http') || imagePath.startsWith('data:')) {
			return imagePath
		}
		
		const { domain = '', params = {} } = options
		let url = domain ? `${domain}${imagePath}` : imagePath
		
		// 添加查询参数
		const queryString = Object.keys(params)
			.map(key => `${key}=${params[key]}`)
			.join('&')
		
		if (queryString) {
			url += `?${queryString}`
		}
		
		return url
	}
	
	/**
	 * 压缩图片（仅 H5）
	 * @param {String} imagePath - 图片路径
	 * @param {Object} options - 压缩配置
	 * @returns {Promise<String>} 压缩后的 base64
	 */
	static compressImage(imagePath, options = {}) {
		const {
			quality = 0.8,
			maxWidth = 1920,
			maxHeight = 1080
		} = options
		
		return new Promise((resolve, reject) => {
			// #ifdef H5
			const img = new Image()
			img.onload = () => {
				const canvas = document.createElement('canvas')
				let width = img.width
				let height = img.height
				
				// 计算缩放比例
				if (width > maxWidth) {
					height = (maxWidth / width) * height
					width = maxWidth
				}
				if (height > maxHeight) {
					width = (maxHeight / height) * width
					height = maxHeight
				}
				
				canvas.width = width
				canvas.height = height
				
				const ctx = canvas.getContext('2d')
				ctx.drawImage(img, 0, 0, width, height)
				
				const compressedBase64 = canvas.toDataURL('image/jpeg', quality)
				resolve(compressedBase64)
			}
			img.onerror = reject
			img.src = imagePath
			// #endif
			
			// #ifndef H5
			reject(new Error('压缩功能仅在 H5 环境可用'))
			// #endif
		})
	}
}

/**
 * Vue 混入 - 图片错误处理
 * 使用方法：在组件中引入 mixins: [imageErrorMixin]
 */
export const imageErrorMixin = {
	methods: {
		/**
		 * 处理图片加载错误
		 * @param {Object} event - 错误事件
		 * @param {String} fallbackType - 兜底图片类型
		 */
		onImageError(event, fallbackType = 'error') {
			return ImageErrorHandler.handleError(event, { fallbackType })
		},
		
		/**
		 * 获取安全的图片地址（带兜底）
		 * @param {String} imagePath - 图片路径
		 * @param {String} fallbackType - 兜底图片类型
		 */
		getSafeImageUrl(imagePath, fallbackType = 'error') {
			return imagePath || ImageErrorHandler.getFallbackImage(fallbackType)
		}
	}
}

export default ImageErrorHandler
