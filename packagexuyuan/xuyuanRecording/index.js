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
					this.list.push(...res.record.list)
					this.mescroll.endBySize(res.record.list.length, res.record.count)
				}
			})
		}
	}
}