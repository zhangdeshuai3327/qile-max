/*
 * @Author: dreamworks.cnn@gmail.com
 * @Date: 2025-11-13 11:01:33
 * @LastEditors: dreamworks.cnn@gmail.com
 * @LastEditTime: 2026-01-15 19:28:45
 * @FilePath: /qile/pages/strangeShop/strangeShop.js
 * @Description: 
 * 
 * Copyright (c) 2026 by ${git_name_email}, All Rights Reserved. 
 */
import ShopList from '@/components/shop-list/ShopList.vue';

var vm;
export default {
	components: {
		ShopList
	},
	data() {
		return {
			navOne:[],
			navOneIndex:0,
			// 二级分类数据
			navTwo: [],
			// 二级分类索引
			navTwoIndex: 0,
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
		// 切换二级分类
		changeNavTwoIndex(index) {
			this.navTwoIndex = index;
			this.mescroll.resetUpScroll(true);
		},
		changeNavOneIndex(index){
			this.navOneIndex = index
			this.navTwo = []
			console.log('this.navTwo000', this.navTwo)
			// 重置二级分类索引
			this.navTwoIndex = 0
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
			// 获取当前选中的分类ID
			const currentCateId = this.navOne && this.navOne[this.navOneIndex] ? this.navOne[this.navOneIndex].id : '';
			// 获取当前选中的二级分类ID
			const currentSubCateId = this.navTwo[this.navTwoIndex] ? this.navTwo[this.navTwoIndex].id : '';
			
			this.$request({
				url: 'product',
				data: {
					page: page.num,
					sort: this.sort,
					cate_id: currentSubCateId || currentCateId,
				},
				success: res => {
					if(page.num == 1){
						this.navOne = res.cate
						let _navOne = res.cate
						// 处理二级分类数据
						if (_navOne && _navOne[this.navOneIndex] && _navOne[this.navOneIndex].children) {
							if (_navOne[this.navOneIndex].children.length > 0) {
								this.navTwo = _navOne[this.navOneIndex].children;
							}
						} else {
							// 如果没有二级分类，重置为默认
						}
						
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