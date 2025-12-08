'use strict';
exports.main = async (event, context) => {
  // ✅ 1. 先尝试从 event 直接获取
  let openid = event.openid || '';
  let access_token = event.access_token || '';

  // ✅ 2. 如果上面没取到，再尝试从 queryStringParameters 获取（并且要判断是否存在）
  if (!openid && event.queryStringParameters) {
    openid = event.queryStringParameters.openid || '';
  }

  if (!access_token && event.queryStringParameters) {
    access_token = event.queryStringParameters.access_token || '';
  }

  // ✅ 3. 安全校验：确保参数存在
  if (!openid) {
    return {
      code: -1,
      message: '缺少 openid 参数'
    };
  }

  if (!access_token) {
    return {
      code: -1,
      message: '缺少 access_token 参数'
    };
  }

  try {
    // ✅ 4. 调用 uniCloud 获取手机号
    const res = await uniCloud.getPhoneNumber({
      provider: 'univerify',
      access_token,
      openid
      // appid: '__UNI__BDA099F' // ⚠️ 使用 callFunction 时可不传，URL化时才需要
    });

    console.log('获取手机号成功:', res);

    // ✅ 5. 建议：不要将完整手机号返回给前端
    return {
      code: 0,
      message: '获取手机号成功',
      content: {
        phoneNumber: res.phoneNumber
        // 可以添加 userId、token 等，但避免返回 access_token
      }
    };

  } catch (error) {
    console.error('获取手机号失败:', error);
    return {
      code: -1,
      message: error.message || '获取手机号失败'
    };
  }
};