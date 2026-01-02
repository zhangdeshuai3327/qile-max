import ShopList from '@/components/shop-list/ShopList.vue';
import LuckBagList from '@/components/luck-bag-list/LuckBagList.vue';

var _A;

export default {
	components: {
		ShopList,
		LuckBagList
	},
		data() {
			return {
				homeT4:[
					{id: 1,title:'每日上新',path:'pages/strangeHome/moreList/moreList?title=每日上新&img=5',img:'img/home-t4-1.png'},
					{id: 2,title:'现货专区',path:'pages/strangeHome/moreList/moreList?title=现货专区&img=5',img:'img/home-t4-2.png'},
					{id: 3,title:'领优惠券',path:'',img:'img/home-t4-3.png'},
					{id: 4,title:'周签到',path:'',img:'img/home-t4-4.png'},
				],
				topOne: [
					{id: 1,title:'无限赏',path:'pages/strangeHome/moreList/moreList?title=无限赏&img=5',img:'img/k2.png'},
					{id: 2,title:'一番赏',path:'pages/strangeHome/moreList/moreList?title=一番赏&img=3',img:'img/k3.png'},
				],
				// /packageButt/butt/butt?good_id=1
				topTwo: [
					{id: 1,title:'对对碰',img:'img/k4.png',path:'pages/strangeHome/moreList/moreList?title=对对碰&img=6'},
					{id: 2,title:'奇乐塔',img:'img/k5.png',path:'pages/strangeHome/moreList/moreList?title=奇乐塔&img=9'},
					{id: 3,title:'福袋',img:'img/k6.png',path:'packageLuckybag/bagIndex/bagIndex'},
					{id: 4,title:'模玩',img:'img/k4.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=7'},
					{id: 5,title:'模玩',img:'img/k5.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=8'},
					{id: 6,title:'模玩',img:'img/k6.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=9'},
					{id: 7,title:'模玩',img:'img/k4.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=10'},
					{id: 8,title:'模玩',img:'img/k5.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=11'},
					{id: 9,title:'模玩',img:'img/k6.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=12'},
					{id: 10,title:'模玩',img:'img/k4.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=13'},
					{id: 11,title:'鬼灭之刃',img:'img/k5.png',path:'pages/strangeHome/moreList/moreList?title=鬼灭之刃&img=14'},
					{id: 12,title:'模玩',img:'img/k6.png',path:'pages/strangeHome/moreList/moreList?title=模玩&img=15'},
				],
				navOne:'',
				navTwo:[{id:'',title:'全部'}],
				shopList:[],
				navOneIndex:0,
				navTwoIndex:0,
				swiperIndex:0,
				swiperKey:0,
				swiperImage:[],
				ruleText:'',
				sort:'',
				platform:0,
				user_info:'',
				groupImg:''
			}
		},
		computed: {
			// 计算分页数据，每页10个元素
			topTwoPages() {
				const pageSize = 10;
				const pages = [];
				for (let i = 0; i < this.topTwo.length; i += pageSize) {
					pages.push(this.topTwo.slice(i, i + pageSize));
				}
				return pages;
			}
		},

		onLoad() {
			
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.user_info = res.userinfo
				}
			})
			
			uni.hideTabBar();
			_A = this._A;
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
		onShareAppMessage: function(e) {
			return {
				title: '一番赏模型手办专营平台',
				path: `pages/strangeHome/strangeHome`,
				imageUrl:'https://qilemax.oss-cn-shanghai.aliyuncs.com/fenxiang.jpg'
			}
		},
		onShow(){
			this.swiperKey = Date.now(); // 方案四最稳妥
		},
		onReady(){
			
			
			
			const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
			const now = Date.now();
			const lastEnterTime = uni.getStorageSync('enterTime');
			if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
			  uni.setStorageSync('enterTime', now);
			  this.$request({
			  	url: 'popNotification',
			  	data: {
			  		platform:this.platform
			  	},
			  	success: res => {
			  		
			  		if(res.array1){
			  			if(res.array1.title == '签到'){
			  				this.$refs.signPop.open();
			  			}else if(res.array1.title == '领券'){
			  				this.$refs.lingCouponsPop.open();
			  			}else if(res.array1.title == '进群'){
			  				this.$refs.groupPop.open(this.groupImg);
			  			}else if(res.array1.title == '商城'){
			  				this.$refs.shop.open(res.array1);
			  			}else if(res.array1.title == '充值'){
			  							
			  				if(this.platform != 1){
			  					this.$refs.chong.open(res.array1);
			  				}
			  			}
			  		}
			  		if(res.array2){
			  			if(res.array2.title == '签到'){
			  				this.$refs.signPop.open();
			  			}else if(res.array2.title == '领券'){
			  				this.$refs.lingCouponsPop.open();
			  			}else if(res.array2.title == '进群'){
			  				this.$refs.groupPop.open(this.groupImg);
			  			}else if(res.array2.title == '商城'){
			  				this.$refs.shop.open(res.array2);
			  			}else if(res.array2.title == '充值'){
			  				if(this.platform != 1){
			  					this.$refs.chong.open(res.array2);
			  				}
			  			}
			  		}
			  		if(res.array3){
			  			if(res.array3.title == '签到'){
			  				this.$refs.signPop.open();
			  			}else if(res.array3.title == '领券'){
			  				this.$refs.lingCouponsPop.open();
			  			}else if(res.array3.title == '进群'){
			  				this.$refs.groupPop.open(this.groupImg);
			  			}else if(res.array3.title == '商城'){
			  				this.$refs.shop.open(res.array3);
			  			}else if(res.array3.title == '充值'){
			  				if(this.platform != 1){
			  					this.$refs.chong.open(res.array3);
			  				}
			  			}
			  		}
			  	}
			  })
			}
		},
		methods: {
			onClickTopTwo(item) {
				if(item.path) {
					this._A.go(item.path)
				}
			},
			onClickTop4(item, index){
				console.log('item', item, item.id, index)
				
				switch(item.id){
					case 1:
						this._A.go(item.path)
						break;
					case 2:
						this._A.go(item.path)
						break;
					case 3:{
						this.lingjuan()
						console.log('lingjuan')
						break;
					}
						
					case 4:
						this.sign();
						break;
				}
			},
			goPath(item){
				if(this.navOne[this.navOneIndex].title == '无限赏'){
					this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id + '&title=无限赏')
				}else if(this.navOne[this.navOneIndex].title == '一番赏'){
					this._A.go('packageWuxian/yifan_detail/yifan_detail?draw_id=' + item.id + '&title=一番赏' + '&num=' + item.xiangNum)
				}else if(this.navOne[this.navOneIndex].title == '奇乐塔'){
					this._A.go('packageClimb/climb/climb?id=' + item.id + '&title=奇乐塔')
				}else if(this.navOne[this.navOneIndex].title == '对对碰'){
					this._A.go('packageButt/butt/butt?good_id=' + item.id + '&title=对对碰')
				}
			},
			changePriceSort(i){
				this.sort = this.sort == 3 ? 4 : 3
				this.mescroll.resetUpScroll(true)
			},
			changeTimeSort(i){
				this.sort = this.sort == 1 ? 2 : 1
				this.mescroll.resetUpScroll(true)
			},
		changeNavOneIndex(index){
			this.navOneIndex = index
			this.navTwo = ''
			
			// 如果切换到福袋tab，不触发mescroll重载
			if(this.navOne[index] && this.navOne[index].title === '福袋') {
				return;
			}
			
			this.mescroll.resetUpScroll(true)
		},
			changeNavTwoIndex(index){
				this.navTwoIndex = index
				this.mescroll.resetUpScroll(true)
			},
			changeSwiperIndex(e){
				console.log(e)
				this.swiperIndex = e.detail.current
			},
		init(page) {
			// 如果当前是福袋tab，不加载商品数据
			if(this.navOne && this.navOne[this.navOneIndex] && this.navOne[this.navOneIndex].title === '福袋') {
				this.mescroll.endSuccess(0);
				return;
			}
			
			this.$request({
					url: 'index',
					data: {
						sort:this.sort,
						type_id:this.navOne ? this.navOne[this.navOneIndex].type_id : '',
						cate_id:this.navTwo ? this.navTwo[this.navTwoIndex].id : '',
						platform:this.platform,
						page:page.num
					},
					success: res => {
						res?.type?.unshift({title: "推荐",type_id: 0});
						this.navOne = res.type
						this.groupImg = res.imgurl
						this.ruleText = res.news.content;
						this.swiperImage = res.advert;
						
						if(page.num == 1){
							this.navTwo = [{id:'',title:'全部'}]
							this.shopList = res.data.list
							this.navTwo.push(...res.cate)
						}else{
							this.shopList.push(...res.data.list)
						}
						
						this.mescroll.endBySize(res.data.list.length, res.data.count)
						
					}
				})
			},
			lingjuan(){
				this.$refs.lingCouponsPop.open()
			},
			// 签到
			sign(){
				this.$refs.signPop.open()
			}
		}
	}