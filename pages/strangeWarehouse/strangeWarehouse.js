import WarehouseCangList from '@/components/warehouse-cang-list/WarehouseCangList.vue'

export default {
	components: {
		WarehouseCangList
	},
	data() {
		return {
			current:1,
			current1:1,
			list:[],
			fahuoResult:'',
			weikuanResult: '',
			agreeWeikuan: false,
			total:false,
			payType:1,
			is_stone:false,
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
		},
		tailTotal() {
			let t = 0
			this.list.forEach(v => {
				t += this.ysTail(v) * Number(v.buy_num || 0)
			})
			return t
		},
		tailTotalText() {
			return this.tailTotal.toFixed(2)
		},
		weikuanTailDisplay() {
			if (!this.weikuanResult || !this.weikuanResult.result) return this.tailTotalText
			const r = this.weikuanResult.result
			if (r.tail_money != null && r.tail_money !== '') return Number(r.tail_money).toFixed(2)
			if (r.balance_money != null && r.balance_money !== '') return Number(r.balance_money).toFixed(2)
			return this.tailTotalText
		},
		weikuanTotalDisplay() {
			const yf = this.selectNum >= (this.info && this.info.free_shipping ? this.info.free_shipping : 0)
				? 0
				: Number((this.info && this.info.yunfei) || 0)
			if (!this.weikuanResult || !this.weikuanResult.result) {
				return (this.tailTotal + yf).toFixed(2)
			}
			const r = this.weikuanResult.result
			if (r.pay_money != null && r.pay_money !== '') return Number(r.pay_money).toFixed(2)
			if (r.total_money != null && r.total_money !== '') return Number(r.total_money).toFixed(2)
			if (r.total != null && r.total !== '') return Number(r.total).toFixed(2)
			return (this.tailTotal + yf).toFixed(2)
		},
		weikuanUseYue() {
			if (this.weikuanResult && this.weikuanResult.result && this.weikuanResult.result.use_yue != null) {
				return this.weikuanResult.result.use_yue
			}
			return '0'
		},
		weikuanGoodsList() {
			const w = this.weikuanResult
			const g = w && w.goods
			return Array.isArray(g) ? g : []
		}
		},
		methods: {
			ysTail(item) {
				if (item == null) return 0
				if (item.old_price != null && item.old_price !== '') return Number(item.old_price)
				if (item.tail_money != null && item.tail_money !== '') return Number(item.tail_money)
				if (item.weikuan_money != null && item.weikuan_money !== '') return Number(item.weikuan_money)
				if (item.balance_money != null && item.balance_money !== '') return Number(item.balance_money)
				return 0
			},
			ysDeposit(item) {
				if (item == null) return 0
				if (item.deposit != null && item.deposit !== '') return Number(item.deposit)
				if (item.paid_deposit != null && item.paid_deposit !== '') return Number(item.paid_deposit)
				return 0
			},
			ysDepositText(item) {
				return this.ysDeposit(item).toFixed(2)
			},
			ysTailText(item) {
				return this.ysTail(item).toFixed(2)
			},
			canPayTail(item) {
				if (item.can_pay_weikuan === 0) return false
				if (item.can_pay_weikuan === 1) return true
				if (item.can_pay_balance === 0) return false
				if (item.can_pay_balance === 1) return true
				const st = item.weikuan_status != null ? Number(item.weikuan_status) : null
				if (st === 0) return false
				if (st === 1) return true
				const ts = item.balance_start_time || item.weikuan_start_time || item.tail_pay_time
				if (ts) {
					const t = new Date(String(ts).replace(/-/g, '/')).getTime()
					if (!isNaN(t)) return t <= Date.now()
				}
				return true
			},
			payBalance() {
				if (this.current1 !== 2) return
				const arr = []
				let blocked = false
				this.list.forEach(v => {
					if (v.buy_num > 0) {
						if (!this.canPayTail(v)) blocked = true
						arr.push({ goodslist_id: v.goodslist_id, number: v.buy_num, type: v.type })
					}
				})
				if (arr.length === 0) {
					this._A.toast('请选择商品')
					return
				}
				if (blocked) {
					uni.showToast({
						title: '选择商品暂未到达可支付尾款日期',
						icon: 'none'
					})
					return
				}
				this.agreeWeikuan = false
				this.$request({
					url: 'send_info2',
					data: {
						address_id: this.address_id,
						recovery_info: JSON.stringify(arr),
						type: this.current,
						pay_type: this.payType,
						is_yue: this.is_stone ? 1 : 0,
						tail_pay: 1
					},
					success: res => {
						this.weikuanResult = res
						this.$refs.weikuanPop.open()
					}
				})
			},
			swichPayWeikuan(i) {
				this.payType = i
				this.refreshWeikuanQuote()
			},
			toggleStoneWeikuan() {
				this.is_stone = !this.is_stone
				this.refreshWeikuanQuote()
			},
			refreshWeikuanQuote() {
				const arr = []
				this.list.forEach(v => {
					if (v.buy_num > 0) {
						arr.push({ goodslist_id: v.goodslist_id, number: v.buy_num, type: v.type })
					}
				})
				if (arr.length === 0) return
				this.$request({
					url: 'send_info2',
					data: {
						address_id: this.address_id,
						recovery_info: JSON.stringify(arr),
						type: this.current,
						pay_type: this.payType,
						is_yue: this.is_stone ? 1 : 0,
						tail_pay: 1
					},
					success: res => {
						this.weikuanResult = res
					}
				})
			},
			confirmWeikuanPay() {
				if (!this.agreeWeikuan) {
					this._A.toast('请先阅读并同意预售相关协议')
					return
				}
				const arr = []
				this.list.forEach(v => {
					if (v.buy_num > 0) {
						arr.push({ goodslist_id: v.goodslist_id, number: v.buy_num, type: v.type })
					}
				})
				const aid = this.weikuanResult && this.weikuanResult.address && this.weikuanResult.address.id
					? this.weikuanResult.address.id
					: ''
				this.$request({
					url: 'send_add2',
					data: {
						recovery_info: JSON.stringify(arr),
						type: this.current,
						address_id: aid,
						pay_type: this.payType,
						is_yue: this.is_stone ? 1 : 0,
						tail_pay: 1
					},
					success: () => {
						uni.showToast({
							icon: 'none',
							title: '支付成功'
						})
						this.$refs.weikuanPop.close()
						this.weikuanResult = ''
						this.agreeWeikuan = false
						this.list = []
						this.mescroll.resetUpScroll(true)
						this.$request({
							url: 'user',
							data: {},
							success: r => {
								if (r.userinfo && r.userinfo.yue != null) {
									this.yue = r.userinfo.yue
								}
							}
						})
					}
				})
			},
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
				this.weikuanResult = ''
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
		jian(item){
			let i = this.list.indexOf(item)
			if (i === -1) i = this.list.findIndex(row => row.goodslist_id === item.goodslist_id)
			if (i === -1) return
			let target = this.list[i]
			if(!target) return;
			
			if(target.is_lock == 1){
					uni.showToast({
					  title: '不能选择保险柜商品',
					  icon: 'none',
					  duration: 2000
					})
					return;
				}
				
				if(target.buy_num == 0){
					return
				}else{
					this.$set(this.list[i],'buy_num',target.buy_num - 1)
				}
			},
		jia(item){
			let i = this.list.indexOf(item)
			if (i === -1) i = this.list.findIndex(row => row.goodslist_id === item.goodslist_id)
			if (i === -1) return
			let target = this.list[i]
			if(!target) return;
			
			if(target.is_lock == 1){
					this._A.toast('不能选择保险柜商品')
					return;
				}
				
				if(target.buy_num == target.count){
					return
				}else{
					this.$set(this.list[i],'buy_num',target.buy_num + 1)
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
						this.$request({
							url: 'user',
							data: {},
							success: r => {
								if (r.userinfo && r.userinfo.yue != null) {
									this.yue = r.userinfo.yue
								}
							}
						})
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