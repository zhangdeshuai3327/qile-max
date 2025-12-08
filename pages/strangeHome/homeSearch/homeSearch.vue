<template>
	<view class="container1">
		<Header :isBack="false">
			<view class="f-c" style="width: 750rpx;">
				<view @click="_A.go('',5)"  class="header-title f-c">
					<image :src="$indexImg('img/left.png')" mode=""></image>
				</view>
				<view class="search f-c">
					<image :src="$indexImg('img/k16.png')" mode=""></image><input @input="search" v-model="text" type="text" placeholder="搜索热门商品"/>
				</view>
			</view>
		</Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<!-- 商品 -->
			<view class="shop-list mt20">
				<view @click="goPath(item)" v-for="(item,index) in list" :key="index" class="shop-item mt20 relative">
					<view class="shop-item-img">
						<view class="wh100">
							<image class="wh100" :src="item.imgurl" mode=""></image>
						</view>
					</view>
					
					<view v-if="user_info.is_new == 1 && item.discount > 0" class="type1 absolute">
						<view class="f-c-c">新人</view>
						<view class="f-c-c">{{item.discount}}折</view>
					</view>
					
					<view class="shop-item-title omit2">
						{{item.title}}
					</view>
					<view v-if="item.count1 > 0 || item.count2 > 0" class="shop-item-type f-c mt10">
						<image v-if="item.count1 > 0" class="wh100 mr10" :src="$indexImg('img/k10.png')" mode=""></image>
						<image v-if="item.count2 > 0" class="wh100 mr10" :src="$indexImg('img/k11.png')" mode=""></image>
					</view>
					<view class="shop-item-price">
						<text>¥</text> {{item.price}}
					</view>
				</view>
			</view>
			
		</mescroll-body>
		
		
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				text:'',
				list:[],
				user_info:'',
				searchTimer:null,
				platform:1
			}
		},
		onLoad() {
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
			
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.user_info = res.userinfo
				}
			})
		},
		methods: {
			search(e) {
			  const value = e.detail.value
			  this.text = value
			
			  // 清除上一次的定时器
			  if (this.searchTimer) clearTimeout(this.searchTimer)
			
			  // 防抖：等待用户停止输入 300ms 后再触发刷新
			  this.searchTimer = setTimeout(() => {
			    this.mescroll.resetUpScroll(true) // 只在这时触发一次刷新
			  }, 300) // 可调：300ms 是常见防抖时间
			},
			
			init(page) {
			  this.$request({
			    url: 'rewardList',
			    data: {
			      search: this.text,
			      page: page.num,
				  platform:this.platform
			    },
			    success: res => {
			      if (page.num == 1) {
			        this.list = res.list
			      } else {
			        this.list.push(...res.list)
			      }
			      this.mescroll.endBySize(res.list.length, res.total) // 注意：应该是 res.total 或 res.totalPage
			    }
			  })
			},
			goPath(item){
				console.log(item)
				this._A.go('packageWuxian/wuxian_detail/wuxian_detail?draw_id=' + item.id + '&title=' + this.title + '&num=' + this.num + '&war_task_id=' + this.war_task_id + '&war_id=' + this.war_id)
			}
		}
	}
</script>

<style scoped lang="scss">
	@import 'homeSearch.scss';
</style>
