export default{
	data(){
		return{
			yemianindex:0,
			current:1,
			detail:'',
			countdownSeconds:'',
			user_info:'',
			list:[],
			warTask:[],
			id:'',
			super_prize_pool: "00001234", // 示例
			prevDigits: [], // 上一次的数字数组，用于判断是否变化
			displayDigits: [],
			yulanDetail:'',
			swiperCurrent:1,
			yulanArr:[],
			tab8Index:1,
			jiangliType:[{title:'钻石',id:1},{title:'优惠劵',id:2},{title:'赏品',id:3},{title:'反悔卡',id:3}],
			jiangliTypeIndex:0,
			jiangliType1:[{title:'可使用',id:1},{title:'已使用',id:2},{title:'已过期',id:3}],
			jiangliTypeIndex1:0,
			upperPeriodInfo:'',
			upperPeriodList:[],
			displayDigits1:[],
			rewardRecordList:[],
			jiangchiRecordList:[],
			zongjiangchimoney:'',
			mescroll1: null, // 初始化为空对象
			    downOption1: { use: true },
			    upOption1: { use: true },
				shangqi:false,
				timer:null
		}
	},
	onLoad(){
		this.init()
	},
	onShow(){
		if (this.id) {
			this.changeCurrent(this.current)
		}
	},
	watch: {
	  super_prize_pool(newVal) {
		  console.log(newVal)
	    // 保存上一次的值用于比较
	    this.prevDigits = this.displayDigits;
	    // 先转字符串，去掉所有小数点，然后补前导0到8位
	    this.displayDigits = newVal
	    // 触发滚动动画（可选：延迟清除动画类）
	    this.$nextTick(() => {
	      // 短暂延迟后移除动画类，避免一直动画
	      setTimeout(() => {
	        const rollers = document.querySelectorAll('.digit .animate');
	        rollers.forEach(el => {
	          el.classList.remove('animate');
	        });
	      }, 5000); // 动画时长
	    });
	  }
	},
	onReady(){
		
		this.$request({
			url:'superPrizePool',
			data: {},
			success: res => {
				this.displayDigits = res.split('')
			}
		})
		
		
		
		this.timer = setInterval(()=>{
			this.prevDigits = this.displayDigits
			
			this.$request({
				url:'superPrizePool',
				data: {},
				success: res => {
					this.displayDigits = res.split('')
				}
			})
		},5000)
		// this.$refs.jiangchiPop1.open()
	},
	methods:{
		mescrollInit1(mescroll) {
		    if (!mescroll) {
		      console.error("Mescroll instance is undefined in mescrollInit2");
		      return;
		    }
		    // 保存 mescroll 实例
		    this.mescroll1 = mescroll;
		    console.log("第二个 mescroll 初始化完成", mescroll);
		  },
		
		  downCallback1() {
		    if (!this.mescroll1) {
		      console.error("mescroll2 is not initialized");
		      return;
		    }
			
		    // 清空数据并重置上拉加载
		    this.jiangchiRecordList = [];
		    this.mescroll1.resetUpScroll();
		  },
		changeYemianindex(){
			this.yemianindex = 1
			let that = this
			this.$request({
				url:'previousPrizePool',
				data: {},
				success: res => {
					console.log(res.info.change.toString().split(''))
					this.upperPeriodInfo = res.info
					this.displayDigits1 = res.info.change.toString().split('')
					this.upperPeriodList = res.data_list
					this.shangqi = true
				},error:res => {
					
				}
			})
		},
		changeYemianindex1(){
			this.yemianindex = 0
		},
		waskRevise(item){
			let that = this
			this.$request({
				url:'warTaskReceive',
				data: {id:this.id,war_task_id:item.id},
				success: res => {
					uni.showToast({
						icon:'none',
						title:'领取任务成功',
						success() {
							that.changeCurrent(2)
						}
					})
				},error:res => {
					
				}
			})
		},
		jiangchiRecord(page){
			let that = this
			this.$request({
				url:'prizePoolDetails',
				data: {id:this.upperPeriodInfo.id},
				success: res => {
					
					this.zongjiangchimoney = res.info.total_prize_pool
					
					if(page.num == 1){
						this.jiangchiRecordList = res.data.list
					}else{
						this.jiangchiRecordList.push(...res.data.list)
					}
					
					this.mescroll1.endBySize(res.data.list.length, res.data.count)
				},error:res => {
					
				}
			})
		},
		rewardRecord(page){
			let that = this
			this.$request({
				url:'rewardRecord',
				data: {id:this.id,type:this.jiangliTypeIndex + 1,status:this.jiangliTypeIndex1},
				success: res => {
					if(page.num == 1){
						this.rewardRecordList = res.list
					}else{
						this.rewardRecordList.push(...res.list)
					}
					
					console.log(this.rewardRecordList)
					
					this.mescroll.endBySize(res.list.length, res.count)
				},error:res => {
					
				}
			})
		},
		changeJiangliTypeIndex(i){
			console.log(i)
			this.jiangliTypeIndex = i
			this.mescroll.resetUpScroll(true)
		},
		changeJiangliTypeIndex1(i){
			console.log(i)
			this.jiangliTypeIndex1 = i
			this.mescroll.resetUpScroll(true)
		},
		
		regretCard(){
			let that = this
			this.$request({
				url:'regretCard',
				data: {status:this.jiangliTypeIndex1},
				success: res => {
					
				},error:res => {
					
				}
			})
		},
		
		lingqu(){
			this.$request({
				url:'wareReceive',
				data: {id:this.id},
				success: res => {
					
				}
			})
		},
		onSwiperChange(i){
			this.swiperCurrent = i.detail.current
		},
		yulan(item,i){
			this.swiperCurrent = 1
			if(i == 1){
				if(item.jiang_num == 1){
					this.$refs.previewPop.open()
					if(item.money > 0){
						item.img = this.$indexImg('img/k132.png')
						item.name = '钻石'
						item.jiangNum = item.money
						item.class = 'image'
					}else if(item.goods_title != ''){
						item.img = item.imgurl
						item.name = item.goods_title
						item.jiangNum = item.use_count
						item.class = 'image'
					}else{
						item.img = this.$indexImg('img/k133.png')
						item.name = '优惠劵'
						item.jiangNum = 1
						item.class = 'image1'
					}
					
					this.yulanDetail = item
				}else{
					this.yulanArr = []
					
					if(item.money > 0){
						let obj = {name:'钻石',jiangNum:item.money,img:this.$indexImg('img/k132.png')}
						this.yulanArr.push(obj)
					}
					if(item.goods_title != ''){
						let obj = {name:item.goods_title,jiangNum:1,img:item.imgurl}
						this.yulanArr.push(obj)
					}
					if(item.title != ''){
						let obj = {name:'优惠劵',jiangNum:item.use_count,img:this.$indexImg('img/k133.png')}
						this.yulanArr.push(obj)
					}
					
					this.$refs.previewPop1.open()
				}
			}else{
				
				this.yulanArr = []
				
				if(item.cj_money > 0){
					let obj = {name:'钻石',jiangNum:item.cj_money,img:this.$indexImg('img/k132.png')}
					this.yulanArr.push(obj)
				}
				
				if(item.cj_goods_title != ""){
					let obj = {name:item.cj_goods_title,jiangNum:1,img:item.imgurl}
					this.yulanArr.push(obj)
					console.log(this.yulanArr)
				}
				
				if(item.cj_title != ''){
					let obj = {name:'优惠劵',jiangNum:item.cj_use_count,img:this.$indexImg('img/k133.png')}
					this.yulanArr.push(obj)
				}
				
				if(item.cj_regret_card > 0){
					let obj = {name:'反悔卡',jiangNum:item.cj_regret_card,img:this.$indexImg('img/k134.png')}
					this.yulanArr.push(obj)
				}
				this.$refs.previewPop1.open()
			}
		},
		getOffset(digit) {
		    const num = parseInt(digit, 10);
		    return (-num) * 50; // 每个数字高 50px
		},
		init(){
			this.$request({
				url:'battlePass',
				data: {},
				success: res => {
					this.detail = res.data
					this.user_info = res.user_info
					this.countdownSeconds = Math.max(0,res.data.end_time - Math.floor(Date.now() / 1000))
					this.list = res.list.slice(0,3)
					this.id = res.data.id
					
					setTimeout(()=>{
						this.list = res.list
					},500)
				}
			})
		},
		onHide(){
			clearInterval(this.timer)
			this.timer = null
		},
		onUnload(){
			clearInterval(this.timer)
			this.timer = null
		},
	changeCurrent(i){
		this.current = i
		
		this.$request({
			url:'warTask',
			data: {
				id:this.id
			},
			success: res => {
				this.warTask = res.warTask
				this.user_info = Object.assign({}, this.user_info, res.user_info)
			}
		})
	}
	}
}