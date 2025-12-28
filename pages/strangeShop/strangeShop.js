import ShopList from '@/components/shop-list/ShopList.vue';

var vm;
export default {
	components: {
		ShopList
	},
	data() {
		return {
			navOne:'',
			navOneIndex:0,
			shopList:[],
			sort:''
		}
	},
	onLoad(){
		vm = this
	},
	onReady(){
		console.log('111111111')
	},
	methods: {
		changeNavOneIndex(index){
			this.navOneIndex = index
			this.mescroll.resetUpScroll(true)
		},
		changePriceSort(i){
			this.sort = this.sort == 1 ? 2 : 1
			this.mescroll.resetUpScroll(true)
		},
		changeTimeSort(i){
			this.sort = this.sort == 3 ? 4 : 3
			this.mescroll.resetUpScroll(true)
		},
		handleItemClick(item) {
			this._A.go('pages/strangeShop/shopDetail/shopDetail?id=' + item.id);
		},
		init(page){
			
			this.$request({
				url: 'product',
				data: {page:page.num,sort:this.sort,cate_id:this.navOne ? this.navOne[this.navOneIndex].id : ''},
				success: res => {
					if(page.num == 1){
						this.navOne = res.cate
						this.shopList = res.product.list
					}else{
						this.shopList.push(...res.product.list)
					}
					this.mescroll.endBySize(res.product.list.length, res.product.count)
				}
			})
		}
	}
}