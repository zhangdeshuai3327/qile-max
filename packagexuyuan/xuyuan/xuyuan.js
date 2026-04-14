export default {
	data() {
		return {
			id:'',
			baifenbi: 10,
			swiperCurrent: 0,
			wishList: [],
			current1: 0,
			current2: 0,
			nav2: [],
			nav: [{
				title: '全部',
				id: ''
			}],
		selectList: [],
		result:'',
		total_num:0,
		currentType: 0,
		typeList: [
			
			{ type: 1, label: 'A赏' },
			{ type: 2, label: 'B赏' },
			{ type: 3, label: 'C赏' },
			{ type: 4, label: 'D赏' },
			{ type: 5, label: 'E赏' },
		]
		}
	},
	onLoad(option) {
		if(option.id){
			this.id = option.id
		}
		
		this.$request({
			url: 'wish_product',
			data: {
				cate_id: this.nav[this.current1].id
			},
			success: res => {
				this.nav.push(...res.cate)
			}
		})


	},
	computed: {
		shu1() {
			let num = 0
			this.selectList.forEach(v => {
				num += Number(v.out_money) * Number(v.buy_num)
			})

			return num
		},
		filteredSelectList() {
			if (this.currentType === 0) return this.selectList;
			return this.selectList.filter(v => v.type === this.currentType);
		},
		shu2() {
			const price = Number(this.wishList?.[this.swiperCurrent]?.price) || 0
			const totalOutMoney = Array.isArray(this.selectList) ?
				this.selectList.reduce((sum, v) => sum + (Number(v.out_money) * Number(v.buy_num) || 0), 0) :
				0

			// 防止除以0
			const percentage = price > 0 ? (totalOutMoney / price) * 100 : 0

			// 返回 0~100 的整数
			return Math.max(0, Math.min(100, Math.round(percentage)))
		}
	},
	onReady() {
		this.init()
		// this.$refs.resultPop.open()
	},
	methods: {
		changeType(type) {
			this.currentType = type;
		},
		removeItem(item) {
			const idx = this.selectList.findIndex(v => v.id === item.id);
			if (idx !== -1) {
				this.selectList.splice(idx, 1);
			}
		},
		goBack() {
			const pages = getCurrentPages();
			if (pages.length > 1) {
				uni.navigateBack({ delta: 1 });
			} else {
				uni.redirectTo({ url: '/pages/strangeHome/strangeHome' });
			}
		},
		onWishMainAction() {
			if (!this.selectList || this.selectList.length === 0) {
				this._A.go('/pages/strangeHome/strangeHome', 4)
				return
			}
			this.payment()
		},
		payment() {

			let arr = []
			this.selectList.forEach(v => {
				if (v.buy_num > 0) {
					arr.push({
						goodslist_id: v.goodslist_id,
						number: v.buy_num,
						type: v.type
					})
				}
			})

			this.$request({
				url: 'wish_product_order_add2',
				data: {
					product_id:this.wishList[this.swiperCurrent].id,
					wish_info: JSON.stringify(arr),
				},
				success: res => {
					this.selectList = []
					this.result = res.product
					this.$refs.resultPop.open()
				}
			})
		},
		AddShop() {

			uni.navigateTo({
				url: '/packagexuyuan/checkXuYuan/checkXuYuan?list=' + JSON.stringify(this.selectList),
				events: {
					someEvent: data => {
						console.log(data);
						
						// 步骤1：先合并 data 中相同 id 的 buy_num
						const map = new Map()
						
						// 遍历当前 selectList，也参与合并（避免重复）
						this.selectList.forEach(item => {
						  map.set(item.id, { ...item })
						})
						
						// 遍历 data，合并 buy_num
						data.forEach(item => {
						  const id = item.id
						  const buyNum = Number(item.buy_num) || 1
						
						  if (map.has(id)) {
						    // 已存在，累加 buy_num
						    const existing = map.get(id)
						    existing.buy_num = (Number(existing.buy_num) || 1) + buyNum
						    // 可选：如果还有 out_money 等字段，也可合并
						  } else {
						    // 不存在，深拷贝并设置默认 buy_num
						    map.set(id, { ...item })
						  }
						})
						
						// 步骤2：更新 this.selectList（保证响应式）
						this.selectList = Array.from(map.values())
					}
				}
			})
		},
		init(page) {
			this.$request({
				url: 'wish_product',
				data: {
					cate_id: this.nav[this.current1].id
				},
				success: res => {
					this.total_num = res.product.list.length
					this.wishList = this.padArray(res.product.list,5)
					
					
					
					this.wishList.forEach((v,index)=>{
						if(v.id == this.id){
							this.swiperCurrent = index
						}
					})
				}
			})
		},

		changeCurrent1(i) {
			this.current1 = i
			this.init()
		},
		/**
		 * 补足数组至指定长度
		 * @param {Array} arr - 原始数组
		 * @param {number} targetLength - 目标长度
		 * @returns {Array} - 补足后的数组
		 */
		padArray(arr, targetLength) {
			// 如果数组长度已经足够，直接返回
			if (arr.length >= targetLength) {
				return arr.slice(); // 返回浅拷贝以避免修改原数组
			}

			// 创建新数组（拷贝原数组）
			const newArray = arr.slice();

			// 计算需要补充的元素数量
			const needed = targetLength - arr.length;

			// 循环补足元素
			for (let i = 0; i < needed; i++) {
				// 取原数组中的元素循环补足
				newArray.push(arr[i % arr.length]);
			}

			return newArray;
		},
		swipeChange(e) {
			this.isBrain = false
			this.swiperCurrent = e.detail.current;
		}
	}
}