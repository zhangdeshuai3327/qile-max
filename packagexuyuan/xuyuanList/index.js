export default {
		data() {
			return {
				current1:0,
				nav:[{title:'全部'}],
				shopList:[]
			}
		},
		onLoad(){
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
		onReady() {
			// this.$refs.tishiPop.open()
		},
		methods: {
			changeCurrent1(i){
				this.current1 = i
				this.shopList = []
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				this.$request({
					url: 'wish_product',
					data: {
						num:page.num,
						cate_id: this.nav[this.current1].id
					},
					success: res => {
						this.shopList.push(...res.product.list)
						this.mescroll.endBySize(res.product.list.length, res.product.count)
					}
				})
			}
		}
	}