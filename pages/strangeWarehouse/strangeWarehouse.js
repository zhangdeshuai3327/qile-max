export default {
	data() {
		return {
			current:1,
			current1:1,
			list:[],
			fahuoResult:'',
			total:false,
			payType:1,
			is_stone:true,
			yue:'',
			info:'',
			address_id:'',
			boxHeadHeight: 0
		}
	},
	onLoad(){
		
	},
	onReady() {
		this.$nextTick(() => {
			uni.createSelectorQuery().in(this).select('.box-head').boundingClientRect(rect => {
				if (rect) {
					this.boxHeadHeight = rect.height
				}
			}).exec()
		})
	},
		computed:{
		selectNum(){
			let num = 0
			this.list.forEach(v=>{
				num = Number(v.buy_num) + Number(num)
			})
			
			return num
		},
		selectedGoods(){
			return this.list.filter(v => v.buy_num > 0)
		}
		},
		methods: {
			checkAddress(){
				let that = this
				uni.navigateTo({
					url: '/packageMe/address/address?type=2',
					events: {
						someEvent: data => {
							that.address_id = data.id
							that.fahuo()
						}
					}
				})
			},
			changeCurrent(i){
				this.current = i
				this.mescroll.resetUpScroll(true)
			},
			swichPay(i){
				this.payType = i
				this.fahuo()
			},
			totalCheck(){
				this.total = !this.total
				if(this.total){
					this.list.forEach(v=>{
						if(v.is_lock == 2){
							v.buy_num = v.count
						}
					})
				}else{
					this.list.forEach(v=>{
						v.buy_num = 0
					})
				}
			},
			changeCurrent1(i){
				this.list = []
				this.current1 = i
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				this.$request({
					url: 'warehouse2',
					data: {page:page.num,type:this.current,is_ys:this.current1==1?2:1},
					success: res => {
						
						this.info = res.info
						
						if(page.num == 1){
							this.list = res.list.data
						}else{
							this.list.push(...res.list.data)
						}
						
						this.list.forEach((v,index)=>{
							this.$set(v,'buy_num',0)
						})
						
						this.mescroll.endBySize(res.list.data.length, res.list.total_number)
					}
				})
				
				this.$request({
					url:'user',
					data: {},
					success: res => {
						
						console.log(res)
						
						this.yue = res.userinfo.yue
					}
				})
			},
			jian(item,i){
				
				if(item.is_lock == 1){
					uni.showToast({
					  title: '不能选择保险柜商品',
					  icon: 'none',
					  duration: 2000
					})
					return;
				}
				
				if(item.buy_num == 0){
					return
				}else{
					item.buy_num = item.buy_num - 1
					this.$set(this.list[i],'buy_num',item.buy_num)
				}
			},
			jia(item,i){
				
				if(item.is_lock == 1){
					this._A.toast('不能选择保险柜商品')
					return;
				}
				
				if(item.buy_num == item.count){
					return
				}else{
					item.buy_num = item.buy_num + 1
					this.$set(this.list[i],'buy_num',item.buy_num)
				}
			},
			fahuo(){
				let arr = []
				this.list.forEach(v=>{
					if(v.buy_num > 0){
						arr.push({goodslist_id:v.goodslist_id,number:v.buy_num,type:v.type})
					}
				})
				console.log('===== 发货 send_info2 参数 =====', 'current:', this.current, 'type传值:', this.current, 'arr:', JSON.stringify(arr))
				
				this.$request({
					url: 'send_info2',
					data: {
						address_id:this.address_id,
						recovery_info:JSON.stringify(arr),
						type:this.current,
						pay_type:this.payType,
						is_yue:this.is_stone?1:0
					},
					success: res => {
						this.fahuoResult = res
						this.$refs.fahuoPop.open()
					}
				})
			},
			payment(){
				
				let arr = []
				this.list.forEach(v=>{
					if(v.buy_num > 0){
						arr.push({goodslist_id:v.goodslist_id,number:v.buy_num,type:v.type})
					}
				})
				
				console.log('===== 确认发货 send_add2 参数 =====', 'current:', this.current, 'type传值:', this.current)
				this.$request({
					url: 'send_add2',
					data: {
						recovery_info:JSON.stringify(arr),
						type:this.current,
						address_id:this.fahuoResult.address.id,
						pay_type:this.payType,
						is_yue:this.is_stone?1:0
					},
					success: res => {
						console.log('===== send_add2 返回 =====', JSON.stringify(res))
						uni.showToast({
							icon:'none',
							title:'发货成功'
						})
						this.$refs.fahuoPop.close()
						this.list = []
						this.mescroll.resetUpScroll(true)
					}
				})
			},
			yiru(){
				let arr = []
				this.list.forEach(v=>{
					if(v.buy_num > 0){
						arr.push({goodslist_id:v.goodslist_id,number:v.buy_num,type:v.type})
					}
				})
				
			this.$request({
				url: 'safe2',
				data: {
					recovery_info:JSON.stringify(arr),
					is_lock:1
				},
				success: res => {
					this.$refs.tishiPop.close()
					this.list = []
					this.init({num:1})
				}
			})
		}
	},
}