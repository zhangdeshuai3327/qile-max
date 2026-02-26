<template>
	<view class="container">
		<image 
      class="container-bg" 
      src="~@/static/images/background.png" 
      mode="aspectFill"
	  />
		<view v-if="type == 1">
			<Header backColor="#233333" titleColor="#233333" title="礼包记录"></Header>
			<view class="mb30" style="display: flex;justify-content: space-between;align-items: flex-end;width: 690rpx;margin: 20rpx auto;">
				<image style="width: 146rpx;height: 44rpx;" :src="require('@/static/images/record.png')" mode=""></image>
				<image @click="openBattlePop" style="width: 124rpx;height: 36rpx;" :src="$indexImg('img/k213.png')" mode=""></image>
			</view>
			
			<view class="list">
				<view class="table-container">
					<!-- 表头 -->
					<view class="box2 f-c">
						<view class="cell-nickname">好友昵称</view>
						<view class="cell-amount">礼品</view>
						<view class="cell-status">状态</view>
					</view>
					
					<!-- 有数据时显示 mescroll-uni -->
					<mescroll-uni v-if="list.length > 0" height="1102rpx" ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
						:up="upOption">
						<!-- 表格内容 -->
						<view class="box3 f-c" :key="index" v-for="(item,index) in list">
							<view class="cell-nickname">{{item.nickname}}</view>
							<view class="cell-amount center-cell">
								<image v-if="index % 2 == 0" :src="$indexImg('img/z1.png')" mode=""></image>
								<image v-else style="width:80rpx;height: 80rpx;" :src="$indexImg('img/z2.png')" mode=""></image>
								<text :class="{'ml20': index % 2 === 0}">X{{item.reward}}</text>
							</view>
							<view class="cell-status" :class="item.is_type == 1 ? 'tex1' : 'tex2'">
								{{item.is_type == 1 ? '生效' : '失效'}}
							</view>
						</view>
					</mescroll-uni>
					<!-- 空状态时显示自定义网格 -->
					<view v-else class="empty-grid-rows">
						<view class="empty-row" :class="{'empty-row-last': n === 8}" v-for="n in 8" :key="n">
							<view class="empty-cell empty-cell-nickname"></view>
							<view class="empty-cell empty-cell-amount"></view>
							<view class="empty-cell empty-cell-status"></view>
						</view>
						<view class="empty-text">
							<text>~ 空空如也 ~</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<view v-if="type == 2" class="relative">
			<Header backColor="#fff" titleColor="#fff" title="返利记录"></Header>
			<view class="mb30" style="display: flex;justify-content: space-between;align-items: flex-end;width: 690rpx;margin: 20rpx auto;">
				<image style="width: 146rpx;height: 44rpx;" :src="$indexImg('img/k212.png')" mode=""></image>
				<image style="width: 172rpx;height: 36rpx;" :src="$indexImg('img/k214.png')" mode=""></image>
			</view>

			<image class="absolute" style="width: 180rpx;height: 115rpx;top: 150rpx;right: 0rpx;" :src="$indexImg('img/k215.png')" mode=""></image>
			
			<view class="list">
				<view class="table-container">
					<!-- 表头 -->
					<view class="box2 f-c">
						<view class="cell-nickname">好友昵称</view>
						<view class="cell-amount">30天消费金额</view>
						<view class="cell-status">返还钻石数量</view>
					</view>
					
					<!-- 有数据时显示 mescroll-uni -->
					<mescroll-uni v-if="list.length > 0" height="1102rpx" ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
						:up="upOption">
						<!-- 表格内容 -->
						<view class="box3 f-c" :key="index" v-for="(item,index) in list">
							<view class="cell-nickname">{{item.nickname}}</view>
							<view class="cell-amount center-cell">
								<text :class="{'ml20': index % 2 === 0}">X{{item.z_money}}</text>
							</view>
							<view class="cell-status" :class="item.is_type == 1 ? 'tex1' : 'tex2'">
								X{{item.z_reward}}
							</view>
						</view>
					</mescroll-uni>
					<!-- 空状态时显示自定义网格 -->
					<view v-else class="empty-grid-rows">
						<view class="empty-row" :class="{'empty-row-last': n === 8}" v-for="n in 8" :key="n">
							<view class="empty-cell empty-cell-nickname"></view>
							<view class="empty-cell empty-cell-amount"></view>
							<view class="empty-cell empty-cell-status"></view>
						</view>
						<view class="empty-text">
							<text>~ 空空如也 ~</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 礼品说明弹窗 -->
		<uni-popup ref="battlePop" type="center">
			<view class="pop_wrapper">
				<image class="pop_bg" src="/static/images/pop2.png" mode="aspectFill"></image>
				<view class="pop_content">
					<scroll-view scroll-y="true" class="pop_scroll" :style="{ height: scrollHeight + 'rpx' }">
						<u-parse :html="battleContent" :show-with-animation="true"></u-parse>
					</scroll-view>
				</view>
				<view @click="$refs.battlePop.close()" class="pop_close_btn">
					<image style="width: 70rpx; height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list:[],
				type:1,
				battleContent: '',
				battleTitle: '',
				scrollHeight: 520,
				// 下拉刷新配置
				downOption: {},
				// 上拉加载配置 - 禁用默认空状态
				upOption: {
					empty: {
						use: false // 禁用默认空状态，使用自定义空状态
					}
				}
			}
		},
		onLoad(option) {
			this.type = option.type
		},
		methods: {
			openBattlePop() {
				this.battleTitle = '礼品说明'
				this.$request({
					url: 'danye',
					data: { type: 31 },
					success: res => {
						this.battleContent = res.content
						this.$refs.battlePop.open()
					}
				})
			},
			init(page){
				if(this.type == 1){
					this.$request({
						url: 'extensionrewardlog',
						data: {
							page:page.num
						},
						success: res => {
							if(page.num == 1){
								this.list = res.list
							}else{
								this.list.push(...res.list)
							}
							
							this.mescroll.endBySize(res.list.length, res.count)
						}
					})
				}else{
					this.$request({
						url: 'leijiextensionrewardlog',
						data: {
							page:page.num
						},
						success: res => {
							if(page.num == 1){
								this.list = res.list
							}else{
								this.list.push(...res.list)
							}
							
							this.mescroll.endBySize(res.list.length, res.count)
						}
					})
				}
			},
		}
	}
</script>

<style lang="scss">
.container{
	min-height: 100vh;
	border-radius: 0rpx 0rpx 0rpx 0rpx;
	position: relative;
	.container-bg{
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
	}
}
	
	.list {
		width: 690rpx;
		margin: 0 auto;
		height: 1292rpx;
		border-radius: 34rpx;
		border: 2rpx solid #FF9966;
		overflow: hidden;
		font-size: 24rpx;
		color: #8B5A2B;
		background: #FFFFFF;
		position: relative;
		z-index: 0;
	}

	/* 表格容器 - 网状边框 */
	.table-container {
		width: 690rpx;
		border-radius: 24rpx 24rpx 0rpx 0rpx;
		border: 1rpx solid #FF9966;
		overflow: hidden;
		background: #FFFFFF;
	}

	/* mescroll-uni 背景设置 - 通过 ::v-deep 语法 */
	::v-deep .mescroll-uni {
		background: #FFFFFF !important;
	}

	::v-deep .mescroll-uni-content {
		background: #FFFFFF !important;
	}

	/* 表头 - 网状表格样式 */
	.box2 {
		width: 690rpx;
		height: 68rpx;
		background: #FFD8B2;
		border-radius: 24rpx 24rpx 0rpx 0rpx;
		border-bottom: 1rpx solid #FF9966;
		font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
		font-weight: 700;
		font-size: 24rpx;
		color: #3D3834;
		line-height: 68rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;

		.cell-nickname {
			width: 230rpx;
			text-align: center;
			border-right: 1rpx solid #FF9966;
		}

		.cell-amount {
			width: 230rpx;
			text-align: center;
			border-right: 1rpx solid #FF9966;
		}

		.cell-status {
			width: 230rpx;
			text-align: center;
			/* 最后一列不需要右边框 */
			border-right: none;
		}
	}

	/* 表格行 - 网状表格样式 */
	.box3 {
		width: 690rpx;
		height: 88rpx;
		background: #FFFFFF;
		border-bottom: 1rpx solid #FF9966;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 24rpx;
		color: #965538;

		.cell-nickname {
			width: 230rpx;
			text-align: center;
			border-right: 1rpx solid #FF9966;
			display: flex;
			align-items: center;
			justify-content: center;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			padding: 0 10rpx;
		}

		.cell-amount {
			width: 230rpx;
			text-align: center;
			border-right: 1rpx solid #FF9966;
			color: #FF6B35;
		}

		.cell-status {
			width: 230rpx;
			text-align: center;
			/* 最后一列不需要右边框 */
			border-right: none;
		}

		.center-cell {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 8rpx;

			image {
				width: 40rpx;
				height: 40rpx;
				flex-shrink: 0;
			}
		}
	}

	/* 斑马纹效果 - 使用 ::v-deep 穿透 mescroll-uni */
	::v-deep .box3:nth-child(even) {
		background: #FFF8F0 !important;
	}

	::v-deep .box3:nth-child(odd) {
		background: #FFFFFF !important;
	}

	/* 生效 - 橙色 */
	.tex1 {
		font-weight: 500;
		color: #FF6B35;
	}

	/* 失效 - 灰色 */
	.tex2 {
		font-weight: 400;
		color: #999999;
	}

	.ml20 {
		margin-left: 20rpx;
	}

	/* 自定义空状态 - 显示网格行 */
	.empty-grid-rows,
	.empty-grid-wrapper {
		position: relative;
		width: 690rpx;
		min-height: 704rpx;
		background: #FFFFFF;
	}

	/* 空状态行 - 独立样式 */
	.empty-row {
		width: 690rpx;
		height: 88rpx;
		background: #FFFFFF;
		border-bottom: 1rpx solid #FF9966;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* 最后一行不需要底部边框，避免与容器边框重叠 */
	.empty-grid-rows .empty-row:nth-child(8) {
		border-bottom: none !important;
	}

	/* 空状态单元格 */
	.empty-cell {
		width: 230rpx;
		height: 88rpx;
		border-right: 1rpx solid #FF9966;
		box-sizing: border-box;
	}

	.empty-cell-nickname {
		width: 230rpx;
	}

	.empty-cell-amount {
		width: 230rpx;
	}

	.empty-cell-status {
		width: 230rpx;
		border-right: none;
	}

	.empty-text {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		text {
			font-size: 28rpx;
			color: #999999;
		}
	}

	/* 兼容旧样式 */
	.empty-state {
		width: 690rpx;
		height: 200rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #FFFFFF;
		text {
			font-size: 28rpx;
			color: #999999;
		}
	}

	/* 弹窗样式 */
	.pop_wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
	}

	.pop_bg {
		position: absolute;
		top: 0;
		left: 0;
		width: 642rpx;
		height: 800rpx;
		border-radius: 24rpx;
		z-index: -1;
	}

	.pop_content {
		width: 642rpx;
		height: 800rpx;
		border-radius: 24rpx;
		padding: 140rpx 40rpx 40rpx;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
	}

	.pop_scroll {
		color: #6B4E3D;
		overflow-y: auto;
		padding: 0 20rpx;
		box-sizing: border-box;
	}

	.pop_close_btn {
		width: 70rpx;
		height: 70rpx;
		margin-top: 30rpx;
		background: #999;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
