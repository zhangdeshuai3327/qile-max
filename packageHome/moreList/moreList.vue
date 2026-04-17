<template>
	<view class="container relative">
		<Header :title="title"></Header>
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">



			<view style="height: 80rpx;" class="relative">
				<view class="paixu f-c-c">
					<view class="f-c tab2-right">
						<view @click="check('price')" class="tab2-right1 f-c">
							<view>价格</view>
							<view class="tab2-right1-img f-c">
								<image v-if="price_sort == 2 || price_sort == 1"
									:style="{ transform: price_sort == 2 ? 'rotate(180deg)' : '' }" class="wh100"
									:src="$indexImg('img/k12.png')" mode=""></image>
								<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
							</view>
						</view>
						<view @click="check('time')" class="tab2-right2 f-c">
							<view>24小时热度</view>
							<view class="tab2-right1-img f-c">
								<image v-if="time_sort == 2 || time_sort == 1"
									:style="{ transform: time_sort == 2 ? 'rotate(180deg)' : '' }" class="wh100"
									:src="$indexImg('img/k12.png')" mode=""></image>
								<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
			</view>

			<!-- 商品 -->
			<ShopList :list="shopList" mode="more" :user-info="user_info" :current-type="title" custom-class="mt20"
				@item-click="goPath" />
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
			title: '',
			shopList: [],
			time_sort: '',
			price_sort: '',
			num: '',
			war_task_id: '',
			war_id: '',
		imgIndex: 1,
		platform: 1,
		type_id: '',
		cate_id: ''
		}
	},
	onLoad(option) {
		let _this = this
		uni.getSystemInfo({
			success: function (res) {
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
		let data = {}
		if (option.war_task_id) {
			this.war_task_id = option.war_task_id
		}

		if (option.pid) {
			uni.setStorageSync('pid', option.pid)
		}

	if (option.num) {
		this.num = option.num
	}
	if (option.war_id) {
		this.war_id = option.war_id
	}
	if (option.type_id) {
			this.type_id = option.type_id
		}
		if (option.cate_id) {
			this.cate_id = option.cate_id
		}
	},
	onShow() {
		this.$request({
			url: 'user',
			data: {},
			success: res => {
				this.user_info = res.userinfo
			}
		})
	},
	methods: {
		checkNavOneIndex(index) {
			this.navOneIndex = index
			this.mescroll.resetUpScroll(true)
		},
		check(type) {
			if (type == 'price') {
				this.price_sort = this.price_sort == 1 ? 2 : 1
			} else if (type == 'time') {
				this.time_sort = this.time_sort == 1 ? 2 : 1
			}

			this.mescroll.resetUpScroll(true)
		},
		init(page) {
			let url = 'rewardList'
			let data = {}
			if (this.title == '一番赏') {
				url = 'one_goods'
			} else if (this.title == '对对碰') {
				url = 'peng_index2'
			} else if (this.title == '奇乐塔') {
				url = 'climb_list'
			}

			if (this.title == '每日上新') {
				url = 'index'
				data = {
					"sort": 1,
					"type_id": 5, // 固定 5 
					"cate_id": 1, //  固定 1
					"platform": 1,
				}
			}
			if (this.title== '现货专区') {
				url = 'index'
				data = {
					"sort": 1,
					"type_id": 5, // 固定 5
					"cate_id": 2, // 固定 2
					"platform": 1,
				}
			}
			if (this.type_id && this.cate_id) {
				url = 'index'
				data = {
					"sort": 1,
					"type_id": this.type_id,
					"cate_id": this.cate_id,
					"platform": this.platform,
				}
			}
			let sort = this.price_sort



		this.$request({
			url: url,
			data: {
				time_sort: this.time_sort,
				price_sort: this.price_sort,
				sort: this.ti,
				page: page.num,
				...data
			},
			success: res => {
				console.log('index res', res)
				let list = (res && res.data && res.data.list) || []
				let count = (res && res.data && res.data.count) || 0
				if (page.num == 1) {
					this.shopList = list
				} else {
					this.shopList.push(...list)
				}
				this.mescroll.endBySize(list.length, count)
			},
			error: () => {
				this.mescroll.endErr()
			}
		})
		},

		goPath(item) {
			const { type_id } = {...item}
			console.log('gopath', item)
			if (type_id == 1) {
				this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id + '&title=无限赏' + '&num=' + this.num + '&war_task_id=' + this.war_task_id + '&war_id=' + this.war_id)
			} else if (type_id == 2) {
				this._A.go('packageWuxian/yifan_detail/yifan_detail?draw_id=' + item.id + '&title=一番赏' + '&num=' + item.xiangNum)
			} else if (type_id == 4) {
				this._A.go('packageClimb/climb/climb?id=' + item.id + '&title=奇乐塔')
			} else if (type_id == 3) {
				this._A.go('packageButt/butt/butt?good_id=' + item.id + '&title=对对碰')
			}
		}
	}
}
</script>

<style lang="scss" scoped>
@import 'more.scss';
</style>
