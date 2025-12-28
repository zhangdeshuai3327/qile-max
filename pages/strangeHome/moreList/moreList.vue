<template>
	<view :style="{background:`url(${$indexImg('img/k1_' + imgIndex + '.png')}) no-repeat 0 0 / 100% 100%`}" class="container relative">
		<Header :title="title"></Header>
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
		<view class="tab1 flex"  v-if="title != `每日上新` && title != `现货专区`">
			<view @click="checkNavOneIndex(index)" :class="{'act':navOneIndex == index}" v-for="(item,index) in navOne" :key="item.id || index">
				{{item.title}}
			</view>
		</view>
			
			<view style="height: 80rpx;" class="relative">
				<view class="paixu f-c-c">
					<view class="f-c tab2-right">
						<view @click="check('price')" class="tab2-right1 f-c">
							<view>价格</view>
							<view class="tab2-right1-img f-c">
								<image v-if="price_sort == 2 || price_sort == 1" :style="{transform:price_sort == 2 ? 'rotate(180deg)' : ''}" class="wh100" :src="$indexImg('img/k12.png')" mode=""></image>
								<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
							</view>
						</view>
						<view @click="check('time')" class="tab2-right2 f-c">
							<view>24小时热度</view>
							<view class="tab2-right1-img f-c">
								<image  v-if="time_sort == 2 || time_sort == 1" :style="{transform:time_sort == 2 ? 'rotate(180deg)' : ''}" class="wh100" :src="$indexImg('img/k12.png')" mode=""></image>
								<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 商品 -->
			<ShopList
				:list="shopList"
				mode="more"
				:user-info="user_info"
				:current-type="title"
				custom-class="mt20"
				@item-click="goPath"
			/>
		</mescroll-body>
	</view>
</template>

<script>
	import ShopList from '@/components/shop-list/ShopList.vue';
	
	export default {
		components: {
			ShopList
		},
		data() {
			return {
				title:'',
				navOne:[{title:'全部',id:''}],
				navOneIndex:0,
				shopList:[],
				time_sort:'',
				price_sort:'',
				num:'',
				war_task_id:'',
				war_id:'',
				imgIndex:1,
				platform:1
			}
		},
		onLoad(option) {
			
			
			let _this = this
			
			
			uni.getSystemInfo({
			  success: function(res) {
			    const uniPlatform = uni.getSystemInfoSync().uniPlatform;
			
			    if (uniPlatform === 'mp-weixin') {
			      console.log('在微信小程序中');
					_this.platform = 1;
			     
			    } else {
					if (res.platform === 'android') {
					  _this.platform = 2; // 微信小程序 + Android 手机
					} else if (res.platform === 'ios') {
					  _this.platform = 3; // 微信小程序 + iPhone
					}
			      console.log('不在微信小程序中');
			    }
			  }
			});
			
			this.title = option.title
			this.imgIndex = option.img
			let url = 'rewardCate'
			
			if(option.war_task_id){
				this.war_task_id = option.war_task_id
			}
			
			if(option.pid){
				uni.setStorageSync('pid',option.pid)
			}
			
			if(option.war_id){
				this.war_id = option.war_id
			}
			
			if(option.title == '一番赏'){
				url = 'one_goods_cate'
			}
			
			if(option.num){
				this.num = option.num
			}
			
			if(option.title == '奇乐塔'){
				url = 'climb_cate'
			}
			
			if(option.title == '对对碰'){
				url = 'peng_cate'
			}
			
			this.$request({
				url: url,
				data: {},
				success: res => {
					this.navOne.push(...res)
				}
			})
		},
		onShow() {
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.user_info = res.userinfo
				}
			})
		},
		methods: {
			checkNavOneIndex(index){
				this.navOneIndex = index
				this.mescroll.resetUpScroll(true)
			},
			check(type){
				if(type == 'price'){
					this.price_sort = this.price_sort == 1 ? 2 : 1
				}else if(type == 'time'){
					this.time_sort = this.time_sort == 1 ? 2 : 1
				}
				
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				let url = 'rewardList'
				
				if(this.title == '一番赏'){
					url = 'one_goods'
				}else if(this.title == '对对碰'){
					url = 'peng_index2'
				}else if(this.title == '奇乐塔'){
					url = 'climb_list'
				}
				
				let sort = this.price_sort
				
				
				
				this.$request({
					url:url,
					data: {
						cate_id:this.navOne.length > 0 ? this.navOne[this.navOneIndex].id : 1,
						time_sort:this.time_sort,
						price_sort:this.price_sort,
						sort:this.ti,
						platform:this.platform,
						page:page.num
					},
					success: res => {
						
						if(page.num == 1){
							this.shopList = res.list
						}else{
							this.shopList.push(...res.list)
						}
						
						this.mescroll.endBySize(res.list.length, res.count)
					}
				})
			},
			
			goPath(item){
				if(this.title == '无限赏'){
					this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id + '&title=' + this.title + '&num=' + this.num + '&war_task_id=' + this.war_task_id + '&war_id=' + this.war_id)
				}else if(this.title == '一番赏'){
					this._A.go('packageWuxian/yifan_detail/yifan_detail?draw_id=' + item.id + '&title=' + this.title + '&num=' + item.xiangNum)
				}else if(this.title == '奇乐塔'){
					this._A.go('packageClimb/climb/climb?id=' + item.id + '&title=' + this.title)
				}else if(this.title == '对对碰'){
					this._A.go('packageButt/butt/butt?good_id=' + item.id + '&title=' + this.title)
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
@import 'more.scss';
</style>
