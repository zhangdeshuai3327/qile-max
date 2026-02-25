/**
 * @Description: 全局常量配置文件
 * @Author: 
 * @Date: 2026-01-17
 */

/**
 * 账号注销页面配置
 */
export const CANCEL_ACCOUNT_CONFIG = {
	// API 配置
	API: {
		CANCEL_ACCOUNT: 'cancellation'
	},
	
	// 页面文案
	MESSAGES: {
		WARNING: '注销账号将永久失效且不可恢复,并将放弃该账号下的所有权益资产与服务',
		CONFIRM: '本人自愿申请注销名下平台账户,确认已结清所有相关商品,并配合完成注销手续',
		MODAL: {
			TITLE: '提示',
			CONTENT: '确认注销账号吗？注销后将无法恢复',
			CONFIRM_TEXT: '确认',
			CANCEL_TEXT: '取消'
		},
		LOADING: {
			SUBMITTING: '提交中...'
		},
		TOAST: {
			SUCCESS: '已提交注销申请',
			FAILED: '提交失败，请稍后重试'
		}
	},
	
	// 图片资源
	IMAGES: {
		WARNING_ICON: '/public/images/warning-icon.png',
		// 备用图标 - 当主图标加载失败时使用
		FALLBACK_ICON: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjYwIiByPSI1MCIgZmlsbD0iI0ZGQkEwMCIvPjx0ZXh0IHg9IjYwIiB5PSI3MCIgZm9udC1zaXplPSI0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZmZiI+ITwvdGV4dD48L3N2Zz4='
	},
	
	// 路由配置
	LOGIN_ROUTES: {
		// #ifdef MP-WEIXIN
		WEIXIN: 'packageLogin/wxLogin/wxLogin',
		// #endif
		// #ifdef APP-PLUS
		APP: 'packageLogin/appLogin/appLogin'
		// #endif
	},
	
	// 时间配置（毫秒）
	TIMING: {
		TOAST_DURATION: 1500,
		REDIRECT_DELAY: 1500
	}
}

/**
 * 通用图片资源配置
 */
export const COMMON_IMAGES = {
	// 占位图
	PLACEHOLDER: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0Y2RjZGNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5Ij7lm77niYfliqDovb3lpLHotKU8L3RleHQ+PC9zdmc+',
	// 默认头像
	DEFAULT_AVATAR: '/public/images/default-avatar.png',
	// 图片加载失败
	ERROR_IMAGE: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI0Y2RjZGNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5Ij7liqDovb3lpLHotKU8L3RleHQ+PC9zdmc+'
}

/**
 * 业务状态码枚举（示例）
 */
export const BUSINESS_STATUS = {
	SUCCESS: 200,
	UNAUTHORIZED: 401,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	SERVER_ERROR: 500
}

/**
 * 订单状态枚举（示例）
 */
export const ORDER_STATUS = {
	PENDING: 0,          // 待付款
	PAID: 1,             // 已付款
	SHIPPED: 2,          // 已发货
	COMPLETED: 3,        // 已完成
	CANCELLED: 4,        // 已取消
	REFUNDING: 5,        // 退款中
	REFUNDED: 6          // 已退款
}

/**
 * 获取订单状态文本
 */
export const getOrderStatusText = (status) => {
	const statusMap = {
		[ORDER_STATUS.PENDING]: '待付款',
		[ORDER_STATUS.PAID]: '已付款',
		[ORDER_STATUS.SHIPPED]: '已发货',
		[ORDER_STATUS.COMPLETED]: '已完成',
		[ORDER_STATUS.CANCELLED]: '已取消',
		[ORDER_STATUS.REFUNDING]: '退款中',
		[ORDER_STATUS.REFUNDED]: '已退款'
	}
	return statusMap[status] || '未知状态'
}
