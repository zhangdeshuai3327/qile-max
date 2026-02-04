<template>
	<view class="container">
		<view class="title-section">
			<view class="main-title">手机号登录</view>
			<view class="sub-title">欢迎使用趣集,登录注册账号即可查看更多精彩</view>
		</view>
		
		<view class="input_1 view_input f-c">
			<view class="country-code-wrapper">
				<text class="country-code">+86</text>
				<view class="arrow-icon"></view>
			</view>
			<input type="number" placeholder="请输入手机号" maxlength="11" @input="getmobile"
				placeholder-style="color:#999" />
		</view>
		<view class="input_3 view_input f-j-c">
			<input type="number" placeholder="请输入验证码" maxlength="6" @input="getcode"
				placeholder-style="color:#999" />
			<view class="input_3_btn" :class="{'input_3_btn_1':is_send}" @click="sendyzm" :disabled="is_send">
				获取</view>
		</view>
		<view class="input_3 view_input f-j-c">
			<input type="text" placeholder="好友邀请码(选填)" maxlength="7" @input="getcode1"
				placeholder-style="color:#999" />
		</view>
		
		<view class="btn_1 f-c-c" @click="login">登录</view>
		<!-- <view class="btn_1_1" @click="login1">本机号码一键登录</view> -->
		
		<view class="btn_5">
			<view class="f-c agreement-box">
				<view @click="showAgreementPopup" class="checkbox-wrapper">
					<image :src="$indexImg('img/k31.png')" v-if="zzz" />
					<image :src="$indexImg('img/k30.png')" v-else />
				</view>
				<view class="agreement-text">
					我已阅读并同意<text class="link-text" @click="_A.go('packageRule/battle/battle?id=1&title=用户协议')">《用户协议》</text>与<text class="link-text" @click="_A.go('packageRule/battle/battle?id=2&title=隐私政策')">《用户隐私条款》</text>
				</view>
			</view>
		</view>
		
		<!-- 协议确认弹窗 -->
		<u-popup v-model="showPopup" mode="bottom" :mask-close-able="false" :border-radius="24" :safe-area-inset-bottom="true" @close="handlePopupClose">
			<view class="agreement-popup">
				<view class="popup-header">
					<view class="popup-title">请阅读并同意以下条款</view>
					<view class="popup-close" @click="closePopup">
						<u-icon name="close" color="#999999" size="20"></u-icon>
					</view>
				</view>
				<view class="popup-content">
					<text class="agreement-link" @click="_A.go('packageRule/battle/battle?id=1&title=用户协议')">《用户协议》</text>
					<text class="agreement-text-normal">与</text>
					<text class="agreement-link" @click="_A.go('packageRule/battle/battle?id=2&title=隐私政策')">《用户隐私条款》</text>
				</view>
				<view class="popup-footer">
					<view class="popup-btn" @click="agreeAndContinue">同意并继续</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				zzz: false,
				showPopup: false, // 控制协议弹窗显示
				/*当前秒数*/
				second: 60,
				send_btn_txt: '获取',
				/*是否已发验证码*/
				is_send: false,
				mobile: '',
				verify: '',
				code: '',
				code1:'',
				platform:'ios',
				type:0,
				oppenId:'',
				openid:''
			}
		},
		onLoad() {
			let _this = this
			
			uni.getSystemInfo({
			  success: function (res) {
				_this.platform = res.platform
			  },
			  fail: function (err) {
			    console.error('获取设备信息失败：', err);
			  }
			});
		},
		methods: {
			// 显示协议弹窗
			showAgreementPopup() {
				this.showPopup = true;
			},
			// 关闭弹窗（不勾选）
			closePopup() {
				this.showPopup = false;
			},
			// 处理弹窗关闭事件
			handlePopupClose() {
				// 弹窗关闭时，如果用户没有点击"同意并继续"，则不做任何操作
				// zzz 的值保持不变
			},
			// 同意并继续（关闭弹窗并勾选）
			agreeAndContinue() {
				this.zzz = true;
				this.showPopup = false;
			},
			sendyzm() {
				if(this.zzz){
					let that = this;
					let more = '';
					if (!/^1(3|4|5|6|7|8|9)\d{9}$/.test(that.mobile)) {
						more = "手机有误,请重填！"
					}
					if (that.mobile == '') {
						more = "请输入手机号!"
					}
					if (more == "") {
						this.$request({
							url: 'sendsms',
							data: {
								mobile: that.mobile,
							},
							success(e) {
								let time = setInterval(function() {
									if (that.second > 0) {
										that.send_btn_txt = that.second + '秒';
										that.second--;
										that.is_send = true;
									} else {
										that.send_btn_txt = '获取';
										that.second = 60;
										that.is_send = false;
										clearInterval(time);
									}
								}, 1000);
							}
						})
					} else {
						uni.showToast({
							title: more,
							icon: 'none'
						})
					}
				}else{
					uni.showToast({
						title: '请先同意用户协议和隐私政策',
						icon: 'none'
					})
				}
			},
			getmobile(e) {
				this.mobile = e.detail.value
			},
			
			getcode(e) {
				this.code = e.detail.value
			},
			
			getcode1(e) {
				this.code1 = e.detail.value
			},
			
			
			login1(){
				let that = this
				//在这里写一键登录的代码
				
				let full1 = {
				  fullScreen: 'true', // 是否全屏显示，默认值： "false"
				  backgroundImage: "static/back.png",
				  icon: {
				    path: 'static/logo.png' // 自定义显示在授权框中的logo，仅支持本地图片 默认显示App logo
				  },
				  phoneNum: {
				    color: '#FFFFFF' // 手机号文字颜色 默认值：#202020
				  },
				  slogan: {
				    color: '#BBBBBB' //  slogan 字体颜色 默认值：#BBBBBB
				  },
				  authButton: {
				    normalColor: '#FF6927', // 授权按钮正常状态背景颜色 默认值：#3479f5
				    highlightColor: '#FF6927', // 授权按钮按下状态背景颜色 默认值：#2861c5（仅ios支持）
				    disabledColor: '#FF6927', // 授权按钮不可点击时背景颜色 默认值：#73aaf5（仅ios支持）
				    textColor: '#ffffff', // 授权按钮文字颜色 默认值：#ffffff
				    title: '本机号码一键绑定', // 授权按钮文案 默认值：“本机号码一键登录”
				    borderRadius: '24px' // 授权按钮圆角 默认值："24px" （按钮高度的一半）
				  },
				  otherLoginButton: {
				    visible: 'true', // 是否显示其他登录按钮，默认值：true
				    normalColor: '', // 其他登录按钮正常状态背景颜色 默认值：透明
				    highlightColor: '', // 其他登录按钮按下状态背景颜色 默认值：透明
				    textColor: '#BBBBBB', // 其他登录按钮文字颜色 默认值：#656565
				    title: '短信验证码登录', // 其他登录方式按钮文字 默认值：“其他登录方式”
				    borderColor: '', //边框颜色 默认值：透明（仅iOS支持）
				    borderRadius: '0px' // 其他登录按钮圆角 默认值："24px" （按钮高度的一半）
				  },
				  privacyTerms: {
				    defaultCheckBoxState: 'false', // 条款勾选框初始状态 默认值： true
				    uncheckedImage: 'static/K30.png', // 可选 条款勾选框未选中状态图片（仅支持本地图片 建议尺寸 24x24px）(3.2.0+ 版本支持)
				    checkedImage: 'static/K31.png', // 可选 条款勾选框选中状态图片（仅支持本地图片 建议尺寸24x24px）(3.2.0+ 版本支持)
				    textColor: '#fff', // 文字颜色 默认值：#BBBBBB
				    termsColor: '#F67429', //  协议文字颜色 默认值： #5496E3
				    prefix: '我已阅读并同意', // 条款前的文案 默认值：“我已阅读并同意”
				    suffix: '并使用本机号码登录', // 条款后的文案 默认值：“并使用本机号码登录”
				    privacyItems: [
				      // 自定义协议条款，最大支持2个，需要同时设置url和title. 否则不生效
				      {
				        url: 'https://qilemax.shequtuangou.vip/guize/yinsiguize.html?type=1', // 点击跳转的协议详情页面
				        title: '用户服务协议' // 协议名称
				      }
				    ]
				  },
				  buttons: {
				    // 自定义页面下方按钮仅全屏模式生效（3.1.14+ 版本支持）
				    iconWidth: '45px', // 图标宽度（高度等比例缩放） 默认值：45px
				    list: []
				  }
				}
				
					uni.preLogin({
						provider: 'univerify',
						success(){  //预登录成功
							// 显示一键登录选项
							uni.login({
								provider: 'univerify',
								univerifyStyle:full1,
								success(res){ // 登录成功
								console.log(res)
									console.log(res.authResult.access_token);
									console.log(res.authResult.openid);
									// 此处获取了openid和access_token
									// {openid:'登录授权唯一标识',access_token:'接口返回的 token'}
									// 通过uniCloud.callFunction函数实现前端获取手机号
									uniCloud.callFunction({
								      name: "oneLogin", // 填写你自己的云函数名称
									  //传入上面获取的openid和access_token获取手机号
								      data: {
								        access_token: res.authResult.access_token, // 客户端一键登录接口返回的access_token
								        openid: res.authResult.openid // 客户端一键登录接口返回的openid
								      }
								    })
								    .then((dataRes) => {
									  //此处已经成功获取手机号等信息
								      console.log("云函数返回的参数", dataRes)
								      let phone = dataRes.result.content.phoneNumber
									  console.log(phone)
									  that.$request({
									  	url: 'mobileLogin2',
									  	data: {
									  		mobile: phone,
									  		pid:that.code1,
									  		device:that.platform,
									  	},
									  	success(res) {
											console.log(res)
									  		uni.setStorageSync('token',res.token)
									  		uni.navigateBack({delta:1})
											uni.closeAuthView() //关闭一键登录弹出窗口
									  	}
									  })
									  
								      // 获取手机号后根据自己的需求做后面的登录操作即可
									  //...
								    })
								    .catch((err) => {
									console.log("云函数报错", err);
									  
									// 正确提取错误信息
									let errorMsg = '获取手机号失败，请重试';
									if (err.result && err.result.message) {
										errorMsg = err.result.message;
									} else if (err.message) {
										errorMsg = err.message;
									} else if (err.errMsg) {
										errorMsg = err.errMsg;
									}
									  
									uni.showModal({
										title: '提示',
										content: errorMsg,
										showCancel: false,
										confirmText: '确定',
										success: () => {
											uni.closeAuthView(); //关闭一键登录弹出窗口
										}
									});
								    })
								},
								fail(res){  // 登录失败
									console.log("一键登录失败", res);
									
									let errorMsg = '登录失败，请使用其他方式登录';
									if (res.errMsg) {
										errorMsg = res.errMsg;
									}
									
									uni.showModal({
										title: '登录失败',
										content: errorMsg,
										showCancel: false,
										confirmText: '确定'
									});
								}
							})
						},
						fail(res){  
						// 预登录失败
						// 不显示一键登录选项（或置灰）
					    // 根据错误信息判断失败原因，如有需要可将错误提交给统计服务器
							console.log("预登录失败", res);
							
							let errorMsg = '预登录失败，请检查网络后重试';
							if (res.errMsg) {
								errorMsg = res.errMsg;
							}
							
							uni.showToast({
								title: errorMsg,
								icon: 'none',
								duration: 2000
							});
						}
					})
			},
			
			login(){
				
				if(this.zzz){
				this.$request({
					url: 'mobile_login',
					data: {
						mobile: this.mobile,
						code:this.code,
						pid:this.code1,
						device:this.platform,
						qqopenid:this.oppenId,
						openid:this.openid
					},
					success(res) {
						uni.setStorageSync('token',res.token)
						uni.reLaunch({
							url: '/pages/strangeMe/strangeMe'
						})
					}
				})
				}else{
					uni.showToast({
						title: '请先同意用户协议和隐私政策',
						icon: 'none'
					})
				}
				
				
			},
			
			wxlogin(){
				let that = this
				
				var weixinOauth = null;
				plus.oauth.getServices(function(services) {
					for (var i in services) {
						var service = services[i];
						// 获取微信登录对象
						if (service.id == 'weixin') {
							weixinOauth = service;
							break;
						}
					}
					weixinOauth.authorize( function(event){
						const {code} = event
						
						console.log(event.code)
						
						//客户端成功获取授权临时票据（code）,向业务服务器发起登录请求。
						that.$request({
							url: 'wxlogin',
							data: {
								code:event.code
							},
							success(res) {
								console.log(res)
								if(res.status == 100){
									that.type = 1
									that.openid = res.data
									uni.showToast({
										icon:'none',
										title:'请进行手机号绑定'
									})
								}else{
									uni.setStorageSync('token',res.token)
									uni.navigateBack({delta:1})
								}
							}
						})
					}, function(err) {
				    // 登录授权失败
				    // err.code是错误码
					})
				}, function(err) {
					// 获取 services 失败
				})
			},
			
			qqlogin(){
				
				let that = this
				
				uni.login({
				    provider: 'qq',
				    success: function (loginRes) {
						

				        // 登录成功
				        uni.getUserInfo({
				            provider: 'qq',
				            success: function(info) {
								that.$request({
									url: 'qqLogin',
									data: {
										qqopenid:info.userInfo.openId
									},
									success(res) {
										console.log(res)
										if(res.status == 100){
											that.type = 1
											that.oppenId = info.userInfo.openId
											uni.showToast({
												icon:'none',
												title:'请进行手机号绑定'
											})
										}else{
											uni.setStorageSync('token',res.token)
											uni.navigateBack({delta:1})
										}
									}
								})
				                // 获取用户信息成功, info.authResult保存用户信息
				            }
				        })
				    },
				    fail: function (err) {
				        // 登录授权失败
				        // err.code是错误码
				    }
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
@import 'appLogin.scss';
</style>
