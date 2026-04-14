export default{
	data(){
		return{
			list:[]
		}
	},
	onLoad(){
	},
	methods:{
		init(page){
			this.$request({
				url: 'wish_product_record',
				data: {
					num:page.num
				},
				success: res => {
					const chunk = (res.record && res.record.list) ? res.record.list : []
					if (page.num === 1) {
						this.list = chunk
					} else {
						this.list.push(...chunk)
					}
					this.mescroll.endBySize(chunk.length, (res.record && res.record.count != null) ? res.record.count : 0)
				},
				fail: () => {
					if (page.num === 1) this.list = []
					this.mescroll.endBySize(0, 0)
				}
			})
		}
	}
}