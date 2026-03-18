import index from "../../uni_modules/uview-ui"

export default{
	data(){
		return{
			title:'',
			bottomNav:[
				//{title:'抽十张',price:'￥19.9',css:'title1',type:10},
				//{title:'抽五张',price:'￥19.9',css:'title2',type:5},
				//{title:'抽三张',price:'￥19.9',css:'title3',type:3},
				//{title:'抽一张',price:'￥19.9',css:'title4',type:1},
				{title:'',price:'￥19.9',css:'title4',type:1},
				{title:'',price:'￥19.9',css:'title3',type:2},
				{title:'',price:'￥19.9',css:'title2',type:3},
				{title:'',price:'￥19.9',css:'title1',type:10}
			],
			title:'无限赏',
			nav:[{id:1,title:'赏品预览'},{id:2,title:'中赏记录'}],
			navIndex:0,
			swichBlo:true,
			swiperIndex:0,
			swiper:[
				{img:'/static/img/swiper.png'},
				{img:'/static/img/swiper.png'},
				{img:'/static/img/swiper.png'}
			],
			goods_id:'',
			goods:{},
			goods_list:[],
			log_list:[],
			xiangnum:1,
			result_list:[],
			buy_num:0,
			yulanDetail:'',
			paiInfo:'',
			userInfo:'',
			giv:[{title:'超神赏',giv:'0.01%'},{title:'欧皇赏',giv:'0.01%'},{title:'热门赏',giv:'0.01%'},{title:'普通赏',giv:'0.01%'}],
			platform:1
		}
	},
	onLoad(option){
		this.title = option.title
		this.goods_id = option.draw_id
		this.xiangnum = option.num
		
		if(option.pid){
			uni.setStorageSync('pid',option.pid)
		}
	},
	onReady(){
		const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
		const now = Date.now();
		const lastEnterTime = uni.getStorageSync('enterTimeyifan');
		if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
		  uni.setStorageSync('enterTimeyifan', now);
		  this.$refs.rulePop.open(7)
		}
		
		this.$request({
			url: `user`,
			data: {},
			success: res => {
				this.userInfo = res.userinfo
			}
		})
		
		let _this = this
		
		
		uni.getSystemInfo({
		  success: function(res) {
		    const uniPlatform = uni.getSystemInfoSync().uniPlatform;
		
		    if (uniPlatform === 'mp-weixin') {
		      console.log('在微信小程序中');
				_this.platform = 1;
		     
		    } else {
				if (res.platform === 'android') {
				  _this.platform = 2; // 微信小程序 + Android 手机
				} else if (res.platform === 'ios') {
				  _this.platform = 3; // 微信小程序 + iPhone
				}
		      console.log('不在微信小程序中');
		    }
		  }
		});
	},
	// ✅ 这是分享的核心钩子
	onShareAppMessage(res) {
	    // 来自 button 的分享
	    const pid = this.currentUserId;
	    		
	    return {
	        title: this.goods.title,
	        path: `packageWuxian/yifan_detail/yifan_detail?title=一番赏&img=3&pid=${this.userInfo.ID}&num=${this.xiangnum}&draw_id=${this.goods_id}`, // ✅ 携带 pid
	        imageUrl: this.goods.imgurl // 可选分享图
	    }
	},
	methods:{
		/**
			@desc: 排队倒计时结束
		*/
		countDownEnd() {
			this.init({num:1})
		},
		cancelPai(){
			this.$request({
				url: `cancel_paidui`,
				data: {goods_id:this.goods_id,num:this.xiangnum},
				success: res => {
					this.init({num:1})
				}
			})
		},
		paidui(){
			this.$request({
				url: `goodspai`,
				data: {goods_id:this.goods_id,num:this.xiangnum},
				success: res => {
					this.init({num:1})
				},
				error: err => {
					let _this = this
					console.log(err);
					// err.status == 301 重新排队
					if (err.status == 400) {
						uni.showModal({
							title: '提示',
							content: err.msg,
							confirmText: '重新排队',
							cancelText: '我在想想',
							success: data => {
								if (data.confirm) {
									this.$request({
										url: 'goodspai',
										data: {
											num: this.xiangnum,
											goods_id: this.goods_id,
											type: 2
										},
										Loading: true,
										success: cont => {
											console.log('排队信息', cont.msg);
											uni.showToast({
												icon:'none',
												title:'排队成功',
												success() {
													_this.init({num:1})
												}
											})
										},
				
									})
								} else if (data.cancel) {}
							}
						})
					} else {
						this.init()
					}
				}
			})
		},
		yulan(item){
			this.yulanDetail = item
			this.$refs.previewPop.open()
		},
		paySuccress(obj){
			this.$request({
				url: `one_order_list`,
				data: {
					order_id:obj.order_id
				},
				success: res => {
					this.result_list = res.orderlist
					this.init({num:1})
					this.$refs.obtainPop.open()
				}
			})
		},
		topXiang(){
			if(this.xiangnum == 1){
				uni.showToast({
					icon:'none',
					title:'已经是第一箱了'
				})
				return
			}
			this.xiangnum = this.goods.num <= 1 ? 1 : Number(this.xiangnum) - 1
			this.init({num:1})
		},
		
		NextXiang(){
			this.xiangnum = this.goods.xia_num
			this.init({num:1})
		},
		
		init(page){
			if(this.navIndex == 0){
				this.$request({
					url: `one_goods_detail`,
					data: {
						goods_id:this.goods_id,
						num:this.xiangnum,
						platform:this.platform
					},
					success: res => {
						this.paiInfo = res.pai
						this.goods = res.goods
						this.goods_list = res.goodslist
						this.mescroll.endBySize(res.goodslist.length,res.goodslist.length)
					}
				})
			}else{
				this.$request({
					url: `one_goods_record`,
					data: {
						page:page.num,
						goods_id:this.goods_id,
						num:this.goods.num
					},
					success: res => {
						if(page.num == 1){
							this.log_list = res.record.list
						}else{
							this.log_list.push(...res.record.list)
						}
						this.mescroll.endBySize(res.record.list.length, res.record.count)
					}
				})
			}
			
			
		},
		clickPay(item){
			this.buy_num = item.type
			this.$refs.payPop.open(item.type)
		},
		changeNavIndex(index){
			console.log(index)
			this.navIndex = index
			
			this.init({num:1})
		},
		changeSwichBlo(e){
			console.log(e)
			this.swichBlo = !e
		},
		changeSwiperIndex(e){
			this.swiperIndex = e.detail.current
		},
		clickTopSwiper(){
			if(this.swiperIndex == 0){
				uni.showToast({
					icon:'none',
					title:'已经最后一张了'
				})
			}else{
				this.swiperIndex--
			}
		},
		clickNextSwiper(){
			console.log(this.swiperIndex)
			console.log(this.swiper.length)
			if(this.swiperIndex >= this.swiper.length - 1){
				uni.showToast({
					icon:'none',
					title:'已经最后一张了'
				})
			}else{
				this.swiperIndex++
			}
		}
	}
}