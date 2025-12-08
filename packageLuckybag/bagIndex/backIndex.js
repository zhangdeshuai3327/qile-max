export default {
	data(){
		return{
			tabNav:[{title:'新人优惠',cateId:3},{title:'月消费满额福袋',cateId:1},{title:'活动福袋',cateId:2}],
			navIndex:0,
			list:[]
		}
	},
	onLoad(option){
		if(option.pid){
			uni.setStorageSync('pid',option.pid)
		}
	},
	methods:{
		init(page){
			const cateId = this.tabNav[this.navIndex].cateId
			this.$request({
				url: 'bag_goods',
				data: {
					cate_id: cateId
				},
				success: res => {
					this.list = res.list
					
					this.mescroll.endBySize(res.list.length, res.count)
				}
			})
		},
		changeNavIndex(i){
			this.navIndex = i
			this.mescroll.resetUpScroll(true)
		}
	}
}