<template>
	<view class="container1">
		<Header :isBack="false">
			<view class="f-c" style="width: 750rpx;">
				<view @click="_A.go('',5)"  class="header-title f-c">
					<image :src="$indexImg('img/left.png')" mode=""></image>
				</view>
				<view class="search f-c">
					<image :src="$indexImg('img/icon-search.png')" mode=""></image><input @input="search" v-model="text" type="text" placeholder="请输入赏包名称"/>
				</view>
			</view>
		</Header>


		<!-- 新增：历史搜索记录区域 -->
		<view v-if="historyList.length > 0 && !showEmpty && !text" class="history-wrap mt20">
			<view class="history-header f-sb">
				<text class="history-title">历史搜索</text>
				<text @click="clearHistory" class="clear-btn">清空</text>
			</view>
			<view class="history-list f-wrap">
				<text 
					v-for="(item, index) in historyList" 
					:key="index" 
					@click="searchByHistory(item)"
					class="history-item"
				>
					{{ item }}
				</text>
			</view>
		</view>
		

		<mescroll-body class="search-shop-list" ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<!-- 空状态 -->
			<view v-if="showEmpty" class="empty-state">
				<image class="empty-image" src="/static/images/nothing.png" mode="aspectFit"></image>
				<view class="empty-text">
					<text class="empty-title">非常抱歉</text>
					<text class="empty-desc">没有找到相关内容</text>
				</view>
			</view>
			
			<!-- 商品 -->
			<ShopList
				v-if="!showEmpty"
				:list="list"
				mode="search"
				:user-info="user_info"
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
				text:'',
				list:[],
				user_info:'',
				searchTimer:null,
				platform:1,
				hasSearched: false, // 标记是否已经搜索过
				// 新增：历史搜索相关
				historyList: [], // 历史搜索列表
				maxHistoryCount: 10 // 最多保存10条历史记录
			}
		},
		computed: {
			// 显示空状态的条件：已搜索过且列表为空
			showEmpty() {
				return this.hasSearched && this.list.length === 0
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
			});
			// 新增：页面加载时读取本地历史记录
			this.getHistoryList();
		},
		methods: {
				// 新增：读取本地存储的历史记录
				getHistoryList() {
				const history = uni.getStorageSync('searchHistory');
				this.historyList = history ? JSON.parse(history) : [];
			},

			// 新增：保存历史记录（去重 + 限制条数）
			saveHistory(keyword) {
				// 空关键词不保存
				if (!keyword.trim()) return;
				// 去重：如果已存在，先删除旧的
				this.historyList = this.historyList.filter(item => item !== keyword);
				// 新增到最前面（最新的在最顶部）
				this.historyList.unshift(keyword);
				// 限制最多10条
				if (this.historyList.length > this.maxHistoryCount) {
					this.historyList.pop();
				}
				// 保存到本地存储
				uni.setStorageSync('searchHistory', JSON.stringify(this.historyList));
			},

			// 新增：清空历史记录
			clearHistory() {
				this.historyList = [];
				uni.removeStorageSync('searchHistory');
			},

			// 新增：点击历史记录再次搜索
			searchByHistory(keyword) {
				this.text = keyword;
				// 触发搜索（复用防抖逻辑）
				this.search({ detail: { value: keyword } });
			},

			search(e) {
			  const value = e.detail.value
			  this.text = value
			  
			  // 如果搜索框被清空，重置搜索状态
			  if (!value) {
			    this.hasSearched = false
			    this.list = []
			  }
			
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
			      // 标记已经搜索过
			      if (this.text) {
			        this.hasSearched = true
					 // 新增：搜索成功后保存历史记录
					 this.saveHistory(this.text);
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
