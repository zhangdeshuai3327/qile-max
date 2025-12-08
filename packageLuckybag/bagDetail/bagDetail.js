export default{
	data(){
		return{
			navIndex:0,
			iszhankai:false,
			iszhankai1:false,
			bagArr:[],
			shopList:[],
			shopList_res:'',
			bagArr_res:[
				
			],
			goods_id:'',
			detail:'',
			w_id:'',
			result:'',
			result_list:'',
			recordList:[],
			user_info:'',
			yulanDetail:''
		}
	},
	onReady(){
		const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
		const now = Date.now();
		const lastEnterTime = uni.getStorageSync('enterTimebag');
		if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
		  uni.setStorageSync('enterTimebag', now);
		  this.$refs.rulePop.open(33)
		}
		this.$request({
			url:'user',
			data: {},
			success: res => {
				this.user_info = res.userinfo
			}
		})
	},
	onLoad(option) {
		this.goods_id = option.id
		
		this.init()
	},
	computed:{
		totalMoney(){
			//筛选出可购买福袋
			var list = [];
			this.bagArr.forEach(item => {
				if (item.status == 3) {
					list.push(item)
				}
			})
			var jon = []
			list.forEach(item => jon.push(item.w_id))
			
			return jon.length
		}
	},
	// ✅ 这是分享的核心钩子
	onShareAppMessage(res) {
	    if (res.from === 'button') {
	        // 来自 button 的分享
	        const pid = this.currentUserId;
		
	        return {
	            title: '快来领取好礼！',
	            path: `packageLuckybag/bagIndex/bagIndex?pid=${this.user_info.ID}`, // ✅ 携带 pid
	            imageUrl: this.detail.imgurl // 可选分享图
	        }
	    }
	},
	methods: {
		yulan(obj){
			console.log("21121")
			this.yulanDetail = obj
			this.$refs.previewPop.open()
		},
		onShare(e){
			console.log(e)
		},
		shenqing(){
			let that = this
			this.$request({
				url: 'bag_goods_apply',
				data: {
					goods_id: this.goods_id
				},
				success: res => {
					uni.showToast({
						icon:'none',
						title:'申请成功',
						success() {
							that.$refs.weixiaoPop.close()
						}
					})
				}
			})
		},
		paySuccress(obj){
			if(this.detail.kai_type == 1){
				let _this = this
				this.$request({
					url: 'bag_order_list',
					data: {
						order_id: obj.order_id
					},
					success: res => {
						_this.result_list = res.orderlist
						_this.init()
						_this.$refs.obtainPop.open()
					}
				})
			}else{
				this.init()
			}
		},
		payError(obj){
			this.result = obj.data
			console.log(obj)
			if(obj.msg == '未达到抽赏资格'){
				this.$refs.weixiaoPop.open()
			}
			
		},
		goumai(){
			let arr = []
			//筛选出可购买福袋
			var list = [];
			this.bagArr.forEach(item => {
				if (item.status == 3) {
					list.push(item)
				}
			})
			var jon = []
			var str = ''
			list.forEach(item => jon.push(item.w_id))
			console.log(jon)
			
			str = jon.join(',')
			this.w_id = str
			
			this.$refs.payPop.open(jon.length)
		},
		init(page){
			this.$request({
				url: 'bag_goods_detail',
				data: {
					goods_id: this.goods_id
				},
				success: res => {
					this.detail = res.goods
					this.bagArr = res.list
					this.shopList = res.goodsList
					this.shopList_res = this.shopList.slice(0,16)
					// 正确做法：先取前28个元素，再转为二维数组
					const first28 = this.bagArr.slice(0, 21);
					this.bagArr_res = this.to2DArray(first28);
				}
			})
		},
		
		init1(page){
			this.$request({
				url: 'bag_order_record',
				data: {
					goods_id: this.goods_id,
					page:page.num
				},
				success: res => {
					if(page.num == 1){
						this.recordList = res.record.list
					}else{
						this.recordList.push(...res.record.list)
					}
					
					this.mescroll.endBySize(res.record.list.length, res.record.count)
					
				}
			})
		},
		
		checkHao(i,j){
			this.$set(this.bagArr_res[i][j],'status',this.bagArr_res[i][j].status == 1 ? 1 : this.bagArr_res[i][j].status == 2 ? 3 : 2)
		},
		zhankai1(){
			this.iszhankai1 = !this.iszhankai1;
			if (this.iszhankai1) {
			  // 展开：显示全部，转为二维数组
			  this.shopList_res = this.shopList
			} else {
			  // 收起：只显示前28个元素，再转为二维数组（最多4行）
			  this.shopList_res = this.shopList.slice(0,16)
			}
		},
		zhankai() {
			this.iszhankai = !this.iszhankai;
		
			if (this.iszhankai) {
			  // 展开：显示全部，转为二维数组
			  this.bagArr_res = this.to2DArray(this.bagArr);
			} else {
			  // 收起：只显示前28个元素，再转为二维数组（最多4行）
			  const first28 = this.bagArr.slice(0, 21);
			  this.bagArr_res = this.to2DArray(first28);
			}
		
			console.log(this.bagArr_res);
		},
	
		// ✅ 修正：必须 return 结果
		to2DArray(arr) {
			if (!arr || arr.length === 0) return []; // 防空判断
		
			return arr.reduce((result, item, index) => {
			  if (index % 7 === 0) {
				result.push([]); // 每7个开始一个新行
			  }
			  result[result.length - 1].push(item);
			  return result;
			}, []);
		}
	}
}