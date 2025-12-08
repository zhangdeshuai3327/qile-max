/*
 * @Email: 769888021@qq.com
 * @Date: 2021-09-26 17:58:56
 * @Description: content
 * 
 this.$store.state.showStoreIn 获取参数
 vuex 调用方法改变参数 this.$store.commit('setShowStoreIn', new Date())
 
 VUEX监听参数发生变化  
 watch: {
    '$store.state.showStoreIn'(n, o) {
     //console.log(123123)
     this.open()
    }
   },
 
 */
import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)

const store = new Vuex.Store({
	state: {
		userInfo: uni.getStorageSync('user') || '',
		
	},
	getters: {
		userInfo: state => state.userInfo
	},
	
	actions: {
		/**
		 * @description: 获取用户信息
		 * @param {*} commit
		 * @return {*}
		 */
		getUserInfo({
			commit
		}) {
			Vue.prototype.$request({
				url: 'user',
				success: res => {
					//console.log(res);
					commit('setUserInfo', res.userinfo)
				},
				error: err => {
					console.log(err);
					// commit('deltUserInfo', err)
				}
			})
		},
		
		
		
	},
	mutations: {
		/* 设置用户信息 */
		setUserInfo(state, data) {
			state.userInfo = data
			uni.setStorageSync('user', data)
		},
		
		/* 设置用户信息 */
		setConfig(state, data) {
			state.globalConfig = data
			uni.setStorageSync('wuGeConfig', data)
		},
		
		/* 设置临时路径的动图 */
		setDimg1(state, data) {
			state.apng_shanDian = data
		},
		
		/* 设置临时路径的动图 */
		setDimg2(state, data) {
			state.apng_guangQiu = data
		},
		
		
		// 删除用户缓存
		deltUserInfo(state, data){
			state.userInfo = '';
			uni.removeStorageSync('token');
			uni.removeStorageSync('user');
		}

	}
})
export default store