import index from "../../uni_modules/uview-ui"
import prizeAnimate from './prize-animate.vue'
export default{
	components: {
		prizeAnimate
	},
	data(){
		return{
			isMuted:false,
			regret_card_num:0,
			flippedCards: Array(8).fill(false),
			draw_id:'',
			title:'',
			bottomNav:[
				{title:'抽十张',price:'￥19.9',css:'title1',type:10},
				{title:'抽五张',price:'￥19.9',css:'title2',type:5},
				{title:'抽三张',price:'￥19.9',css:'title3',type:3},
				{title:'抽一张',price:'￥19.9',css:'title4',type:1}
			],
			title:'无限赏',
			nav:[{id:1,title:'赏品预览'},{id:2,title:'中赏记录'}],
			navIndex:0,
			subnav:[{title:'超神赏'},{title:'欧皇赏'},{title:'热门赏'},{title:'普通赏'}],
			subnavIndex:0,
			swichBlo:true,
			swiperIndex:0,
			swiper:[
				{img:'/static/img/swiper.png'},
				{img:'/static/img/swiper.png'},
				{img:'/static/img/swiper.png'}
			],
			giv:[],
			shopList:[],
			result_list:[],
			buy_num:0,
			log_list:[],
			goods:{},
			mowang:{},
			log_list_swiper:[],
			isPiao:0,
			lingzhuList:[],
			pond_list:[],
			
			list: [], //赏池
			cardList: [], //动画-滚动列表
			aniStar: false, //动画-是否开始抽奖
			distance: 0, //动画-滚动距离
			maxNumber: 65, //动画-列表长度
			num: 1, //动画-滚动排数
			timmer: null, //动画-定时器（9s 后触发结果序列）
			prizeStepTimers: [], // 结果逐项弹出的全部 setTimeout，需一并清除
			rollArmTimer: null, // rollOpen 内 50ms 延迟
			rollCardTimer: null, // rollOpen 内 300ms 替换卡池
			phoneWidth: 0, //动画-父元素的宽度
			currentItem:40, //动画-滑动到第几块
			result_list_res:[],
			rollKey:'',
			yulanDetail:'',
			countdownSeconds:'',
			war_task_id:'',
			war_id:'',
			hasFlippedOneCard: false,
			order_id:'',
			time2:30,
			timemer:null,
			donghuastatu:false,
			lingzhuListDetail:'',
			lingzhu:false,
			mescroll2: null, // 初始化为空对象
			    downOption2: { use: true },
			    upOption2: { use: true },
				userInfo:'',
				scrollIntoViewId:'',
				scrollLeft:0,
				platform:'',
				swiperKey:0,
				swiperList1:[]
		}
	},
	onShow(){
		this.swiperKey = Date.now(); // 方案四最稳妥
	},
	onLoad(option){
		
		// if(option.num){
		// 	if(!(option.num == '')){
		// 		this.countdownSeconds = option.num
		// 	}
		// }
		
		
		
		
		
		if(uni.getStorageSync('isPiao')){
			this.isPiao = uni.getStorageSync('isPiao')
		}
		
		this.title = option.title
		this.draw_id = option.draw_id
		
		this.$request({
			url: `draw_record`,
			data: {
				draw_id:this.draw_id,
				shang_id:''
			},
			success: res => {
				this.log_list_swiper = res.record.list.slice(0,30)
			},
			error: err => {
				//联网失败, 结束加载
				this.mescroll.endErr();
			}
		})
		
		if(option.pid){
			uni.setStorageSync('pid',option.pid)
		}
	},
	// ✅ 这是分享的核心钩子
	onShareAppMessage(res) {
		console.log(res)
	    if (res.from === 'button') {
	        return {
	            title: this.goods.title,
	            path: `packageWuxian/wuxian_detail/wuxian_detail?title=无限赏&img=5&pid=${this.userInfo.ID}&draw_id=${this.draw_id}`, // ✅ 携带 pid
	            imageUrl: this.goods.imgurl // 可选分享图
	        }
	    }else{
			return {
			    title: this.goods.title,
			    path: `packageWuxian/wuxian_detail/wuxian_detail?title=无限赏&img=5&pid=${this.userInfo.ID}&draw_id=${this.draw_id}`, // ✅ 携带 pid
			    imageUrl: this.goods.imgurl // 可选分享图
			}
		}
	},
	onReady() {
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
		
		const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
		const now = Date.now();
		const lastEnterTime = uni.getStorageSync('enterTimewuxian');
		if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
		  uni.setStorageSync('enterTimewuxian', now);
		  this.$refs.rulePop.open(this.goods.goods_type == 2 ? 13 : this.goods.goods_type == 5 ? 14 : 8)
		}
		
		this.$request({
			url: `warTask2`,
			data: {
				
			},
			success: res => {
				
				if(res.length == 0){
					console.log("111111111")
				}else{
					if(res.is_receive == 0){
						this.countdownSeconds = res.num
						this.war_task_id = res.id
						
						this.war_id = res.war_id
					}
				}
			},
			error: err => {
				//联网失败, 结束加载
				
			}
		})
		
		this.lingzhu = true
		
		setTimeout(()=>{
			if(this.goods.is_kuanghuan_flip == 1){
				this.$refs.fanpaiPop.open()
				this.order_id = this.goods.order_id
			}
		},1000)
		
		/**
		 计算出滚动距离
		 (width * 35)  ： 需要滚动到的元素
		 this.phoneWidth /2 ： 父元素一半的宽度
		 width/2 ： 一块元素一半的宽度
		*/
		// #ifdef H5
		this.phoneWidth = this.$refs.cardView.$el.offsetWidth; //父元素
		let width = this.$refs.demoView.$el.offsetWidth;
		// //console.log('每块大小', width);
		this.distance = width * this.currentItem - (this.phoneWidth / 2) + (width / 2)
		
		console.log('滚动距离', this.distance);
		// #endif
		
		// #ifdef MP || APP-PLUS
		uni.createSelectorQuery().in(this).select(".fatherItem").boundingClientRect(data => {
			this.phoneWidth = data.width;
		}).select(".sonItem").boundingClientRect(data => {
			let width = data.width;
			this.distance = width * this.currentItem - (this.phoneWidth / 2) + (width / 2)
			//console.log('滚动距离', this.distance);
		
		}).exec();
		// #endif
		
		this.$request({
			url: `user`,
			data: {},
			success: res => {
				this.userInfo = res.userinfo
			}
		})
	
	},
	methods:{
		getWuxianImg(item) {
			const map = {
				'超神赏': '/static/images/wuxian4.png',
				'欧皇赏': '/static/images/wuxian3.png',
				'热门赏': '/static/images/wuxian2.png',
				'普通赏': '/static/images/wuxian1.png'
			}
			if (item.shang_title && map[item.shang_title]) {
				return map[item.shang_title]
			}
			const giv = this.giv.find(g => g.shang_id == item.shang_id)
			if (giv && map[giv.shang_title]) {
				return map[giv.shang_title]
			}
			return this.$indexImg('img/w' + item.shang_id + '.png')
		},
		mescrollInit2(mescroll) {
		    if (!mescroll) {
		      console.error("Mescroll instance is undefined in mescrollInit2");
		      return;
		    }
		    
		    // 保存 mescroll 实例
		    this.mescroll2 = mescroll;
		    console.log("第二个 mescroll 初始化完成", mescroll);
		  },
		
		  downCallback2() {
		    if (!this.mescroll2) {
		      console.error("mescroll2 is not initialized");
		      return;
		    }
		
		    // 清空数据并重置上拉加载
		    this.lingzhuList = [];
		    this.mescroll2.resetUpScroll();
		  },
		pxToRpx(px) {
		  return px / uni.upx2px(1); // 一行搞定！
		},
		fanhui(){
			this.result_list_res = []
			this.donghuastatu = true
			this.$refs.obtainPop.close()
			
			this.$request({
				url: `regretCardAdd`,
				data: {
					goods_id:this.draw_id,
					order_id:this.order_id
				},
				success: res => {
					this.order_id = res.order_id
					if(res.is_kuanghuan == 1){
						this.$refs.fanpaiPop.open()
						this.flippedCards = Array(this.buy_num).fill(false)
					}else{
						this.$request({
							url: `order_list`,
								data: {
									order_id:this.order_id
								},
								success: res => {
									if(res.is_kuanghuan == 1){
										this.$refs.fanpaiPop.open()
										this.flippedCards = Array(this.buy_num).fill(false)
									}else{
										this.result_list = res.orderlist
										setTimeout(()=>{
											this.$refs.fanpaiPop.close()
											
											this.num = res.orderlist.length
											
											this.init({num:1})
											
											this.rollOpen(1);
										},1000)
									}
							}
						})
					}
				}
			})
		},
		changesubnavIndex(index){
			this.subnavIndex = index
			this.mescroll.resetUpScroll(true)
		},
		flipCard(index) {
			// 检查是否已经翻过一张卡片了
			  
			if (this.hasFlippedOneCard) {
			    
			// 如果已经翻过，直接返回，不执行翻转
			    
				return;
				
			}
			
			this.$request({
				url: `infiniteFlipCard`,
				data: {
					order_id:this.order_id,
					position:index
				},
				success: res => {
					this.$request({
						url: `order_list`,
							data: {
								order_id:this.order_id
							},
							success: res => {
								if(res.is_kuanghuan == 1){
									this.$refs.fanpaiPop.open()
									this.flippedCards = Array(this.buy_num).fill(false)
								}else{
									this.result_list = res.orderlist
									setTimeout(()=>{
										this.$refs.fanpaiPop.close()
										
										this.num = res.orderlist.length
										
										this.init({num:1})
										
										this.rollOpen(1);
									},2000)
								}
						}
					})
				}
			})
			
			
			// 如果还没翻过，执行翻转
			  
			this.$set(this.flippedCards, index, !this.flippedCards[index]);
			
			  
			// 将标志设置为 true，表示已经翻过一张
			  
			this.hasFlippedOneCard = true;
		},
		countDownEnd(){
			let _this = this
			this.$request({
				url: `warTaskBrowsingHistory`,
				data: {
					id:this.war_id,
					war_task_id:this.war_task_id
				},
				success: res => {
					uni.showToast({
						icon:'none',
						title:'浏览成功,请前往战令领取',
						success() {
							_this.war_id = ''
							_this.war_task_id = ''
						}
					})
				}
			})
		},
		yulan(obj){
			this.yulanDetail = obj
			this.$refs.previewPop.open()
		},
		/** 抽奖序列相关定时器（滚动层 + 逐项结果 + 9s 触发），与反悔倒计时 timemer 分离 */
		clearDrawSequenceTimers() {
			this.prizeStepTimers.forEach(id => clearTimeout(id))
			this.prizeStepTimers = []
			clearTimeout(this.rollArmTimer)
			this.rollArmTimer = null
			clearTimeout(this.rollCardTimer)
			this.rollCardTimer = null
			clearTimeout(this.timmer)
			this.timmer = null
		},
		tiaoguo(){
			this.clearDrawSequenceTimers()
			this.donghuastatu = false
			this.aniStar = false
			clearInterval(this.timemer)
			this.timemer = null
			this.$refs.obtainPop.open()
			
			this.timemer = setInterval(()=>{
				this.time2--
				
				if(this.time2 == 0){
					clearInterval(this.timemer)
					this.timemer = null
				}
			},1000)
		},
		addNewPrize(itemData) {
			if (!this.donghuastatu) return
		    // 1. 新 item 从第0列开始，但 show: false（关键！）
		    const newItem = {
		        ...itemData,
		        col: 0,
		        show: false  // ✅ 先隐藏
		    };
		
		    // 2. 所有老 item 的列向右移动一位
		    this.result_list_res.forEach(item => {
		        item.col += 1;
		    });
		
		    // 3. 把新 item 插入开头
		    this.result_list_res.unshift(newItem);
			console.log(newItem)
			// this.scrollLeft = this.result_list_res.length * 200
			this.scrollIntoViewId = 'item_' + newItem.id
		
		    // 4. 下一帧再触发“从上落下”动画
		    this.$nextTick(() => {
		        // ✅ 更新 newItem 的 show 状态，触发 fly-in 动画
		        this.$set(this.result_list_res, 0, { ...newItem, show: true });
		
		        // ✅ 同时触发数组更新（让老 item 的 col 变化生效）
		        this.result_list_res = [...this.result_list_res];
		    });
		},
		videoEnd(){
			this.tiaoguo()
		},
		triggerAnimations(type) {
			if (!this.donghuastatu) return
			
			if(type == 1){
				this.result_list_res = []; // 清空
						
				const reversedList = [...this.result_list.slice(0,5)].reverse();
				reversedList.forEach((item, index) => {
				    const tid = setTimeout(() => {
						if (!this.donghuastatu) return
				        this.addNewPrize(item);
						
						if(index == 4 && this.result_list.length > 5){
							this.rollOpen(2)
						}else if(index == 4){
							
							for(let i=0;i<this.result_list.length;i++){
								if(this.result_list[i].shang_id == 13){
									this.isMuted = true
									this.aniStar = false
									this.$refs.prizeRef.startVideo(this.$indexImg(`img/prize13.mp4`))
		
									return
								}else if(this.result_list[i].shang_id == 12){
									this.isMuted = true
									this.aniStar = false
									this.$refs.prizeRef.startVideo(this.$indexImg(`img/prize12.mp4`))
									
									return
								}else{
									if(i == this.result_list.length - 1 && this.result_list.length <= 5){
										this.tiaoguo()
									}
								}
								
							}
							
							
						}
						
				    }, 300 + index * 800);
					this.prizeStepTimers.push(tid)
				});
			}else{
				const reversedList = [...this.result_list.slice(5,10)].reverse();
				
				reversedList.forEach((item, index) => {
					
				    const tid = setTimeout(() => {
						if (!this.donghuastatu) return
				        this.addNewPrize(item);
						if(index == 4){
							for(let i=0;i<this.result_list.length;i++){
								if(this.result_list[i].shang_id == 13){
									this.isMuted = true
									this.aniStar = false
									this.$refs.prizeRef.startVideo(this.$indexImg(`img/prize13.mp4`))
									
									return
								}else if(this.result_list[i].shang_id == 12){
									this.isMuted = true
									this.aniStar = false
									this.$refs.prizeRef.startVideo(this.$indexImg(`img/prize12.mp4`))
									
									return
								}else{
									
									if(i == this.result_list.length - 1){
										this.tiaoguo()
									}
								}
								
							}
						}
						
				    }, 300 + index * 800);
					this.prizeStepTimers.push(tid)
				});
				
			}
			
		    
		},
		meZhan(page){
			this.$request({
				url: `myAchievements`,
				data: {
					page:page.num,
					draw_id:this.draw_id,
				},
				success: res => {
					if(page.num == 1){
						this.lingzhuList = res.data.list
					}else{
						this.lingzhuList.push(...res.data.list)
					}
					this.mescroll2.endBySize(res.data.list.length,res.data.length)
					this.lingzhuListDetail = res.info
				}
			})
		},
		paySuccress(obj){
			this.hasFlippedOneCard = false
			this.clearDrawSequenceTimers()
			this.donghuastatu = true
			this.time2 = 30
			clearInterval(this.timemer)
			this.timemer = null
			
			this.result_list_res = []; // 清空
			this.order_id = obj.order_id
			this.$request({
				url: `order_list`,
				data: {
					order_id:obj.order_id
				},
				success: res => {
					
					
					if(res.is_kuanghuan == 1){
						this.$refs.fanpaiPop.open()
						this.flippedCards = Array(this.buy_num).fill(false)
					}else{
						this.num = res.orderlist.length
						this.result_list = res.orderlist
						this.init({num:1})
						
						this.rollOpen(1);
					}
				}
			})
		},
		rollOpen(type) {
			// 🔥 关键：更新 key，强制重建
			this.rollKey = Date.now();
			this.clearDrawSequenceTimers()
			
		    // ✅ 1. 合并商品列表
		    this.list = this.pond_list.reduce((acc, war) => {
		        return acc.concat((war.goods_list || []).map(item => ({
		            ...item,
		            shang_id: war.shang_id
		        })));
		    }, []);
		
		    // ✅ 2. 生成商品池
		    const pond = Array.from({
		        length: this.maxNumber
		    }, (_, i) => this.list[i % this.list.length]);
		
		    // ✅ 3. 设置数量
		    this.num = type == 1 
		        ? Math.min(this.result_list.length, 5)
		        : Math.min(this.result_list.length - 5, 5);
		
		    // ✅ 4. 重建 cardList（保持结构一致）
		    this.cardList = Array.from({ length: this.num }, () => ({
		        list: this.randomArray([...pond])
		    }));
		
		    this.rollCardTimer = setTimeout(()=>{
				// ✅ 5. 替换中奖商品
				const start = type == 1 ? 0 : 5;
				this.result_list.slice(start, start + this.num).forEach((item, index) => {
				    this.$set(this.cardList[index].list, this.currentItem, item);
				});
			},300)
			
			console.log(this.cardList)
			
		    // ⏳ 等待 DOM 更新完成
		    this.aniStar = false; // ❌ 先关闭
		    
		    this.$nextTick(() => {
		        this.rollKey = Date.now(); // 🔥 更新 key
		        this.aniStar = true;      // ✅ 再开启
		    
		        this.rollArmTimer = setTimeout(() => {
		            this.timmer = setTimeout(() => {
						if (!this.donghuastatu) return
		                this.triggerAnimations(type);
		                if (this.timmer) {
		                    clearTimeout(this.timmer);
		                    this.timmer = null;
		                }
		            }, 9000);
		        }, 50);
		    });
		},
		randomArray(arr) {
		  // 先使用 slice(0) 或扩展运算符创建原数组的副本，防止修改原数组
		  const array = [...arr];
		
		  // 使用 Fisher-Yates 洗牌算法 打乱数组顺序
		  for (let i = array.length - 1; i > 0; i--) {
		    const j = Math.floor(Math.random() * (i + 1)); // 随机索引
		    [array[i], array[j]] = [array[j], array[i]];   // 交换元素
		  }
		
		  return array;
		},
		init(page){
			if(this.navIndex == 0){
				this.$request({
					url: `draw_detail`,
					data: {
						draw_id:this.draw_id,
						time_sort:1,
						price_sort:1,
						platform:this.platform
					},
					success: res => {
						this.regret_card_num = res.regret_card_num
						
						if(res.goods.goods_type == 2){
							this.title = '无限赏(BOSS模式)'
						}else if(res.goods.goods_type == 5){
							this.title = '无限赏(狂欢模式)'
						}
						this.pond_list = res.shang;
						this.goods = res.goods
						this.giv = res.shangList
						this.shopList = res.goods_list
						
						res.goods_list.forEach(v=>{
							if(v.shang_id != 9){
								this.swiperList1.push(v)
							}
						})
						
						this.mescroll.endBySize(res.goods_list.length, res.goods_list.length)
					},
					error: err => {
						//联网失败, 结束加载
						this.mescroll.endErr();
					}
				})
			}else{
				this.$request({
					url: `draw_record`,
					data: {
						page:page.num,
						draw_id:this.draw_id,
						shang_id:this.giv[this.subnavIndex].shang_id
					},
					success: res => {
						if(page.num == 1){
							this.log_list = res.record.list
						}else{
							this.log_list.push(...res.record.list)
						}
						
						this.mescroll.endBySize(res.record.list.length, res.record.count)
					},
					error: err => {
						//联网失败, 结束加载
						this.mescroll.endErr();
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
			this.isPiao = this.isPiao == 1 ? 0 : 1
			uni.setStorageSync('isPiao',this.isPiao)
		},
		changeSwiperIndex(e){
			this.swiperIndex = e.detail.current
		},
		swiperChange(){
			this.currentSwiper = e.detail.current
		},
		clickTopSwiper(){
			console.log(this.swiperIndex)
			if(this.swiperIndex == 0){
				this.swiperIndex = this.swiperList1.length - 1
			}else{
				this.swiperIndex--
			}
		},
		clickNextSwiper(){
			if(this.swiperIndex >= this.swiperList1.length - 1){
				this.swiperIndex = 0
			}else{
				this.swiperIndex++
			}
		}
	}
}