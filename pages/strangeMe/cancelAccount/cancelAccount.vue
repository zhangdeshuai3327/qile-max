<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#333' title="账号注销"></Header>
		
		<view class="content">
			<!-- 警告图标 -->
			<view class="warning-icon" v-if="!imageLoadError || currentIcon">
				<image 
					:src="currentIcon" 
					mode="aspectFit" 
					class="warning-image"
					@error="handleImageError"
				></image>
			</view>
			
			<!-- 警告文字 -->
			<view class="warning-text">
				<text>{{ warningMessage }}</text>
			</view>
			
			<!-- 用户确认文字 -->
			<view class="confirm-text">
				<text>{{ confirmMessage }}</text>
			</view>
		</view>
		
		<!-- 确认注销按钮 -->
		<view class="btn-wrapper">
			<view 
				class="confirm-btn f-c-c" 
				:class="{ 'disabled': isSubmitting }"
				@click="handleConfirmCancel"
			>
				{{ isSubmitting ? '提交中...' : '确认注销' }}
			</view>
		</view>
	</view>
</template>

<script>
	import { CANCEL_ACCOUNT_CONFIG } from '@/units/constants.js'
	
	export default {
		data() {
			return {
				// 使用配置文件中的图片路径
				warningIcon: require('@/public/images/warning-icon.png'),
				// 图片加载失败标识
				imageLoadError: false,
				// 提交状态
				isSubmitting: false,
				// 定时器引用
				redirectTimer: null
			}
		},
		
		computed: {
			// 从配置中获取文案
			warningMessage() {
				return CANCEL_ACCOUNT_CONFIG.MESSAGES.WARNING
			},
			confirmMessage() {
				return CANCEL_ACCOUNT_CONFIG.MESSAGES.CONFIRM
			},
			// 动态获取图片源（支持兜底）
			currentIcon() {
				return this.imageLoadError 
					? CANCEL_ACCOUNT_CONFIG.IMAGES.FALLBACK_ICON 
					: this.warningIcon
			}
		},
		
		// 页面卸载时清理定时器
		onUnload() {
			this.clearRedirectTimer()
		},
		
		methods: {
			/**
			 * 确认注销账号
			 */
			handleConfirmCancel() {
				if (this.isSubmitting) {
					return
				}
				
				const { MODAL } = CANCEL_ACCOUNT_CONFIG.MESSAGES
				uni.showModal({
					title: MODAL.TITLE,
					content: MODAL.CONTENT,
					confirmText: MODAL.CONFIRM_TEXT,
					cancelText: MODAL.CANCEL_TEXT,
					success: (res) => {
						if (res.confirm) {
							this.submitCancel()
						}
					}
				})
			},
			
			/**
			 * 提交注销申请
			 */
			async submitCancel() {
				this.isSubmitting = true
				
				const { LOADING, TOAST } = CANCEL_ACCOUNT_CONFIG.MESSAGES
				const { TOAST_DURATION } = CANCEL_ACCOUNT_CONFIG.TIMING
				
				// 显示加载提示
				uni.showLoading({
					title: LOADING.SUBMITTING,
					mask: true
				})
				
				this.$request({
					url: CANCEL_ACCOUNT_CONFIG.API.CANCEL_ACCOUNT,
					data: {},
					success: (res) => {
						uni.hideLoading()
						
						uni.showToast({
							title: TOAST.SUCCESS,
							icon: 'success',
							duration: TOAST_DURATION
						})
						
						// 保存定时器引用，便于清理
						this.redirectTimer = setTimeout(() => {
							this.handleLogoutAndRedirect()
						}, TOAST_DURATION)
					},
					fail: (err) => {
						uni.hideLoading()
						this.isSubmitting = false
						
						const errorMsg = err?.message || TOAST.FAILED
						uni.showToast({
							title: errorMsg,
							icon: 'none'
						})
					}
				})
			},
			
			/**
			 * 清空用户信息并跳转登录页
			 */
			handleLogoutAndRedirect() {
				// 清空用户信息
				if (this.$store) {
					this.$store.commit('deltUserInfo')
				}
				
				// 跳转到对应平台的登录页
				const loginRoute = this.getLoginRoute()
				this.navigateToLogin(loginRoute)
			},
			
			/**
			 * 获取登录页路由
			 */
			getLoginRoute() {
				const routes = CANCEL_ACCOUNT_CONFIG.LOGIN_ROUTES
				
				// #ifdef MP-WEIXIN
				return routes.WEIXIN
				// #endif
				
				// #ifdef APP-PLUS
				return routes.APP
				// #endif
				
				// 默认返回微信登录页（根据平台动态返回）
				return routes.WEIXIN || routes.APP
			},
			
			/**
			 * 导航到登录页
			 */
			navigateToLogin(route) {
				if (this._A) {
					this._A.go(route)
				} else {
					uni.reLaunch({
						url: `/${route}`
					})
				}
			},
			
			/**
			 * 清理重定向定时器
			 */
			clearRedirectTimer() {
				if (this.redirectTimer) {
					clearTimeout(this.redirectTimer)
					this.redirectTimer = null
				}
			},
			
			/**
			 * 图片加载失败处理 - 使用兜底图标
			 */
			handleImageError(e) {
				console.warn('警告图标加载失败，使用兜底图标', e)
				this.imageLoadError = true
				
				// 可选：显示提示
				// uni.showToast({
				// 	title: '图片加载失败',
				// 	icon: 'none',
				// 	duration: 1000
				// })
			}
		}
	}
</script>

<style lang="scss" scoped>
	// 样式变量定义
	$bg-color: #F6F6F6;
	$text-color: #3D3834;
	$primary-color: #FF7029;
	$white: #FFFFFF;
	$black: #000000;
	
	$page-padding: 40rpx;
	$icon-size: 120rpx;
	$btn-height: 96rpx;
	
	// 覆盖 Header 导航栏返回箭头样式
	::v-deep .u-navbar {
		.u-icon-wrap {
			position: relative;
			width: 16rpx !important;
			height: 32rpx !important;
			
			.u-icon {
				display: none !important;
			}
			
			&::before,
			&::after {
				content: '';
				position: absolute;
				top: 50%;
				left: 0;
				width: 20rpx;
				height: 4rpx;
				background: $black;
				transform-origin: left center;
			}
			
			&::before {
				transform: translateY(-50%) rotate(-45deg);
			}
			
			&::after {
				transform: translateY(-50%) rotate(45deg);
			}
		}
	}
	
	.container {
		min-height: 100vh;
		background: $bg-color;
		padding-bottom: 100rpx;
	}
	
	.content {
		padding: 96rpx $page-padding 0;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	
	.warning-icon {
		width: $icon-size;
		height: $icon-size;
		margin-bottom: 34rpx;
	}
	
	.warning-image {
		width: 100%;
		height: 100%;
	}
	
	.warning-text {
		max-width: 576rpx;
		margin-bottom: 68rpx;
		font-weight: 500;
		font-size: 32rpx;
		color: $text-color;
		line-height: 56rpx;
		text-align: center;
	}
	
	.confirm-text {
		max-width: 638rpx;
		font-size: 28rpx;
		color: $text-color;
		line-height: 40rpx;
		text-align: justify;
	}
	
	.btn-wrapper {
		margin-top: 758rpx;
		display: flex;
		justify-content: center;
		padding: 0 $page-padding;
	}
	
	.confirm-btn {
		width: 686rpx;
		height: $btn-height;
		background: linear-gradient(90deg, #FFC947 0%, $primary-color 100%);
		border-radius: 500rpx;
		font-size: 36rpx;
		color: $white;
		line-height: 48rpx;
		text-align: center;
		box-shadow: 0 4rpx 12rpx rgba(255, 105, 39, 0.3);
		transition: opacity 0.3s;
		
		&.disabled {
			opacity: 0.6;
			pointer-events: none;
		}
	}
</style>

