<template>
	<view class="container relative">
		<Header backColor="##000000" titleColor="#000000" title="添加地址"></Header>
		
		<view class="list">
			<view class="item f-c">
				<view class="label">收件人</view>
				<input v-model="params.name" type="text" placeholder="收件人姓名"/>
			</view>
			
			<view class="item f-c">
				<view class="label">手机号码</view>
				<input v-model="params.mobile" type="text" placeholder="请输入手机号码"/>
			</view>
			
			<view @click="$refs.areaPicker.show()" class="item f-j-b">
				<view class="f-c">
					<view class="label">所在地区</view>
					<view class="placeholder">{{address == "" ? '省、市、区/县' : address}}</view>
				</view>
				<image class="location-icon" :src="require('@/static/images/location.png')" mode=""></image>
			</view>
			
			<view class="item-address">
				<view class="label">详细地址</view>
				<textarea v-model="params.address" placeholder="小区楼栋单元/乡村街道" name="message" rows="5" cols="30"></textarea>
			</view>
		</view>
		
		<view @tap="$u.throttle(confirmAddress, 1000)" class="btn f-c-c absolute z-10">
			{{type == 1 ?'确认添加':'确认修改'}}
		</view>
		
		<!-- 弹窗-选择地址 -->
		<lb-picker ref="areaPicker" mode="multiSelector" confirm-color="#c094cf" :list="addressData" :level="3"
			@confirm="addressConfirm"></lb-picker>
	</view>
</template>

<script>
	import LbPicker from '@/components/lb-picker'
	import addressData from '@/units/area-data-min.js'
	export default {
		components: {
			LbPicker
		},
		data() {
			return {
				type: '1', // 1 添加地址 2 编辑地址
				id: '', //修改地址id
				
				addressData, //省市区数据
				params: {
					name: '', //姓名
					mobile: '', //手机号
					province: '', //省
					city: '', //市
					county: '', //区
					address: '', //详细地址
					is_default: '2', //1 默认 2 不默认
				},
				address: '', //展示地址信息
			}
		},
	onLoad(options) {
		if (options.type) this.type = options.type
		if (options.id) {
			this.id = options.id
			this.init();
		}
	},
		methods: {
			init(){
				this.$request({
					url: 'address_detail',
					data: {
						id: this.id
					},
					success: res => {
						Object.keys(this.params).forEach(key => this.params[key] = res[key])
						let arr = ['province', 'city', 'county']
						arr.map((item, index) => this.address += this.params[item])
						res.is_default ? this.params.is_default = 1 : this.params.is_default = 2
						if (res.is_default) {
							setTimeout(() => {
								this.checked = true
							}, 200)
						}
					}
				})
			},
			/**
				@desc: 获取省市区
			*/
			addressConfirm(e) {
				console.log(e);
				this.address = '';
				let arr = ['province', 'city', 'county']
				arr.map((item, index) => {
					this.params[item] = e.item[index].label;
					this.address += e.item[index].label + ' '
					console.log(this.address);
				})
			},
			/**
				@desc: 选择默认地址
			*/
			switch2Change: function(e) {
				console.log('switch2 发生 change 事件，携带值为', e.detail.value)
				e.detail.value ? this.params.is_default = 1 : this.params.is_default = 2
			},
		/**
			@desc: 保存地址
		*/
		confirmAddress() {
			// 验证姓名
			if (!this.params.name || this.params.name.trim() === '') {
				uni.showToast({
					title: '请输入收件人',
					icon: 'none'
				})
				return;
			}
			
			// 验证手机号
			if (!this.params.mobile || this.params.mobile.trim() === '') {
				uni.showToast({
					title: '请输入手机号',
					icon: 'none'
				})
				return;
			}
			
			if (!this.$u.test.mobile(this.params.mobile)) {
				uni.showToast({
					title: '手机号格式错误',
					icon: 'none'
				})
				return;
			}
			
			// 验证所在地区
			if (!this.params.province || this.params.province.trim() === '') {
				uni.showToast({
					title: '请选择所在地区',
					icon: 'none'
				})
				return;
			}
			
			// 验证详细地址
			if (!this.params.address || this.params.address.trim() === '') {
				uni.showToast({
					title: '请填写详细地址',
					icon: 'none'
				})
				return;
			}
		
			if (this.type == 2) this.params.id = this.id
		
			let url = this.type == 1 ? 'address_add' : 'address_edit'
			const that = this;
			this.$request({
				url,
				data: this.params,
				success: res => {
					console.log('保存地址成功', res);
					uni.showToast({
						title: that.type == 1 ? '添加成功' : '修改成功',
						icon: 'success',
						duration: 1500,
						success: function() {
							console.log('显示toast成功');
							setTimeout(function() {
								console.log('准备返回上一页');
								// 获取当前页面栈
								const pages = getCurrentPages();
								console.log('当前页面栈长度:', pages.length);
								
								// 如果页面栈大于1，说明有上一页，可以返回
								if (pages.length > 1) {
									uni.navigateBack({
										delta: 1,
										success: function() {
											console.log('返回成功');
										},
										fail: function(err) {
											console.log('返回失败', err);
										}
									})
								} else {
									// 如果是第一个页面，跳转到地址列表页
									console.log('当前是第一个页面，跳转到地址列表');
									uni.redirectTo({
										url: '/pages/strangeMe/address/address'
									})
								}
							}, 1500)
						}
					})
				},
				fail: err => {
					console.log('保存地址失败', err);
					uni.showToast({
						title: '保存失败',
						icon: 'none'
					})
				}
			})
		},
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		position: relative;
		min-height: 100vh;
		background: linear-gradient(to bottom, rgba(255,236,220,0.77) 0%, rgba(255,236,220,0.77) 404rpx, #F6F6F6 404rpx, #F6F6F6 100%);
		overflow: hidden;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 50%;
			transform: translateX(-50%);
			width: 568rpx;
			height: 404rpx;
			background: rgba(255,236,220,0.77);
			filter: blur(133px);
			z-index: 0;
			pointer-events: none;
		}
		
		.list{
			position: relative;
			z-index: 1;
			padding: 20rpx 30rpx;
			
			.label{
				min-width: 96rpx;
				width: auto;
				height: 46rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 32rpx;
				color: #333333;
				line-height: 46rpx;
				text-align: left;
				white-space: nowrap;
				flex-shrink: 0;
				margin-right: 20rpx;
			}
			
			.item{
				width: 690rpx;
				height: 88rpx;
				margin: 0 auto 20rpx;
				padding: 0 20rpx;
				background: #FFFFFF;
				border-radius: 16rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				
				input{
					flex: 1;
					font-size: 28rpx;
					color: #333333;
				}
				
				.placeholder{
					flex: 1;
					font-size: 28rpx;
					color: #999999;
				}
				
				.location-icon{
					width: 54rpx;
					height: 54rpx;
					flex-shrink: 0;
				}
			}
			
			.item-address{
				width: 690rpx;
				min-height: 202rpx;
				margin: 0 auto;
				padding: 20rpx;
				background: #FFFFFF;
				border-radius: 16rpx;
				
				textarea{
					width: 100%;
					min-height: 150rpx;
					font-size: 28rpx;
					color: #333333;
					margin-top: 10rpx;
				}
			}
		}
		
		.btn{
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
			width: 650rpx;
			height: 92rpx;
			background: #FF6927;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 2rpx solid #965538;
			bottom: 30rpx;
			left: 50%;
			transform: translate(-50%);
		}
	}

</style>
