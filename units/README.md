# 工具函数使用指南

## 目录结构

```
units/
├── config.js           # 环境配置（API 域名等）
├── constants.js        # 业务常量配置
├── imageUtils.js       # 图片处理工具类
├── request.js          # 网络请求封装
└── README.md          # 本文件
```

---

## 1. constants.js - 常量配置

### 为什么要使用常量配置？

✅ **集中管理** - 所有常量集中在一个文件，便于维护  
✅ **避免硬编码** - 减少魔法数字和字符串  
✅ **易于修改** - 修改一处，全局生效  
✅ **支持国际化** - 便于后续接入多语言  
✅ **类型安全** - 减少拼写错误  

### 使用示例

```javascript
// ❌ 不好的写法 - 硬编码
this.$request({
  url: 'cancellation',  // 接口地址散落各处
  success: (res) => {
    uni.showToast({
      title: '已提交注销申请',  // 文案写死在代码里
      icon: 'success'
    })
  }
})

// ✅ 好的写法 - 使用常量配置
import { CANCEL_ACCOUNT_CONFIG } from '@/units/constants.js'

this.$request({
  url: CANCEL_ACCOUNT_CONFIG.API.CANCEL_ACCOUNT,
  success: (res) => {
    uni.showToast({
      title: CANCEL_ACCOUNT_CONFIG.MESSAGES.TOAST.SUCCESS,
      icon: 'success'
    })
  }
})
```

### 配置结构说明

```javascript
export const CANCEL_ACCOUNT_CONFIG = {
  API: {},           // API 接口地址
  MESSAGES: {},      // 页面文案
  IMAGES: {},        // 图片资源
  LOGIN_ROUTES: {},  // 路由配置
  TIMING: {}         // 时间配置
}
```

---

## 2. imageUtils.js - 图片处理工具

### 为什么需要图片兜底处理？

**问题场景：**
- 用户网络不稳定，图片加载失败
- CDN 服务异常
- 图片资源被删除
- 路径配置错误

**不处理的后果：**
- 页面出现破损的图片图标 🖼️❌
- 影响用户体验
- 看起来不专业

### 核心功能

#### 1. 图片加载失败兜底

```vue
<template>
  <image 
    :src="currentIcon" 
    @error="handleImageError"
  ></image>
</template>

<script>
import { CANCEL_ACCOUNT_CONFIG } from '@/units/constants.js'

export default {
  data() {
    return {
      imageLoadError: false,
      warningIcon: require('@/public/images/warning-icon.png')
    }
  },
  
  computed: {
    // 图片加载失败时自动切换到兜底图
    currentIcon() {
      return this.imageLoadError 
        ? CANCEL_ACCOUNT_CONFIG.IMAGES.FALLBACK_ICON  // 兜底图
        : this.warningIcon  // 正常图
    }
  },
  
  methods: {
    handleImageError(e) {
      console.warn('图片加载失败，使用兜底图标', e)
      this.imageLoadError = true  // 触发 computed 重新计算
    }
  }
}
</script>
```

#### 2. 使用工具类（推荐）

```javascript
import ImageErrorHandler from '@/units/imageUtils.js'

export default {
  data() {
    return {
      avatarUrl: ''
    }
  },
  
  methods: {
    // 方式1：在错误回调中处理
    handleImageError(event) {
      this.avatarUrl = ImageErrorHandler.handleError(event, {
        fallbackType: 'avatar',  // 使用头像兜底图
        showToast: true,         // 显示提示
        toastMessage: '头像加载失败'
      })
    },
    
    // 方式2：预先设置安全的图片地址
    loadUserData(user) {
      this.avatarUrl = ImageErrorHandler.formatImageUrl(
        user.avatar,
        { domain: 'https://cdn.example.com' }
      )
    }
  }
}
```

#### 3. 使用 Mixin（最简单）

```javascript
import { imageErrorMixin } from '@/units/imageUtils.js'

export default {
  mixins: [imageErrorMixin],  // 引入 mixin
  
  data() {
    return {
      productImage: '/path/to/image.jpg'
    }
  },
  
  computed: {
    // 自动带兜底的图片地址
    safeProductImage() {
      return this.getSafeImageUrl(this.productImage, 'placeholder')
    }
  }
}
```

---

## 3. 完整示例对比

### 改进前（原始代码）

```vue
<script>
export default {
  data() {
    return {
      warningIcon: require('@/public/images/warning-icon.png'),
    }
  },
  
  methods: {
    submitCancel() {
      this.$request({
        url: 'cancellation',  // ❌ 硬编码
        success: (res) => {
          uni.showToast({
            title: '已提交注销申请',  // ❌ 硬编码
            icon: 'success',
            duration: 1500  // ❌ 魔法数字
          })
          
          setTimeout(() => {
            // ❌ 路径硬编码
            uni.reLaunch({ url: '/pages/login/wxLogin/wxLogin' })
          }, 1500)  // ❌ 魔法数字
        }
      })
    },
    
    handleImageError(e) {
      console.warn('图片加载失败', e)  // ❌ 没有兜底处理
    }
  }
}
</script>
```

### 改进后（使用配置和工具）

```vue
<template>
  <image 
    :src="currentIcon" 
    @error="handleImageError"
  ></image>
</template>

<script>
import { CANCEL_ACCOUNT_CONFIG } from '@/units/constants.js'

export default {
  data() {
    return {
      warningIcon: require('@/public/images/warning-icon.png'),
      imageLoadError: false,
      redirectTimer: null
    }
  },
  
  computed: {
    // ✅ 动态计算，支持兜底
    currentIcon() {
      return this.imageLoadError 
        ? CANCEL_ACCOUNT_CONFIG.IMAGES.FALLBACK_ICON 
        : this.warningIcon
    }
  },
  
  // ✅ 页面卸载时清理定时器
  onUnload() {
    if (this.redirectTimer) {
      clearTimeout(this.redirectTimer)
    }
  },
  
  methods: {
    submitCancel() {
      const { API, MESSAGES, TIMING } = CANCEL_ACCOUNT_CONFIG
      
      this.$request({
        url: API.CANCEL_ACCOUNT,  // ✅ 使用常量
        success: (res) => {
          uni.showToast({
            title: MESSAGES.TOAST.SUCCESS,  // ✅ 使用常量
            icon: 'success',
            duration: TIMING.TOAST_DURATION  // ✅ 使用常量
          })
          
          // ✅ 保存定时器引用
          this.redirectTimer = setTimeout(() => {
            const route = this.getLoginRoute()
            uni.reLaunch({ url: `/${route}` })
          }, TIMING.REDIRECT_DELAY)
        }
      })
    },
    
    // ✅ 完善的图片错误处理
    handleImageError(e) {
      console.warn('警告图标加载失败，使用兜底图标', e)
      this.imageLoadError = true
    }
  }
}
</script>
```

---

## 4. 最佳实践总结

### ✅ DO（应该做）

1. **使用配置文件管理常量**
   ```javascript
   import { CONFIG } from '@/units/constants.js'
   const url = CONFIG.API.USER_INFO  // ✅
   ```

2. **为图片提供兜底方案**
   ```vue
   <image :src="imageSrc" @error="handleError"></image>
   ```

3. **清理定时器和监听器**
   ```javascript
   onUnload() {
     clearTimeout(this.timer)
   }
   ```

4. **使用语义化的常量名**
   ```javascript
   const ADULT_AGE = 18  // ✅ 清楚明了
   ```

### ❌ DON'T（不应该做）

1. **直接写魔法数字**
   ```javascript
   setTimeout(() => {}, 1500)  // ❌ 1500 是什么？
   ```

2. **硬编码字符串**
   ```javascript
   if (status === 'pending') {}  // ❌ 'pending' 散落各处
   ```

3. **忽略错误处理**
   ```javascript
   handleImageError(e) {}  // ❌ 空实现
   ```

4. **不清理资源**
   ```javascript
   setTimeout(() => {}, 1000)  // ❌ 没保存引用，无法清理
   ```

---

## 5. 进阶技巧

### 枚举类型的使用

```javascript
// constants.js
export const USER_ROLE = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest'
}

// 使用
if (role === USER_ROLE.ADMIN) {  // ✅ IDE 可以自动补全
  // 管理员逻辑
}
```

### 配置分组管理

```javascript
// constants.js
export const USER_CONFIG = {
  API: { /* ... */ },
  MESSAGES: { /* ... */ }
}

export const ORDER_CONFIG = {
  API: { /* ... */ },
  STATUS: { /* ... */ }
}

// 使用时按需引入
import { USER_CONFIG, ORDER_CONFIG } from '@/units/constants.js'
```

### 环境变量配合使用

```javascript
// constants.js
import config from './config.js'  // 环境配置

export const API_CONFIG = {
  BASE_URL: config.host,  // 从环境配置获取
  USER_INFO: 'user/info',
  USER_LOGIN: 'user/login'
}
```

---

## 6. 常见问题 FAQ

**Q: 配置文件会不会太大？**  
A: 可以按模块拆分成多个配置文件，如 `userConstants.js`、`orderConstants.js`

**Q: 每次修改都要重新编译吗？**  
A: 是的，但这正是优点 - 确保所有引用都更新了

**Q: 兜底图片用 base64 会不会影响性能？**  
A: 兜底图很小（< 2KB），而且只在加载失败时使用，影响极小

**Q: 如何支持多语言？**  
A: 可以配合 vue-i18n，将 MESSAGES 改为 i18n key

```javascript
// 支持国际化的配置
export const CANCEL_ACCOUNT_CONFIG = {
  MESSAGES: {
    WARNING: 'cancelAccount.warning',  // i18n key
    CONFIRM: 'cancelAccount.confirm'
  }
}
```

---

## 总结

采用结构化配置和完善的错误处理，可以显著提升代码质量：

| 指标 | 改进前 | 改进后 |
|------|--------|--------|
| 可维护性 | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| 可读性 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 健壮性 | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| 用户体验 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
