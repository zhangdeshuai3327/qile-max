<template>
	<view class="container relative">
		<Header backColor="#fff" titleColor="#fff" title="我的地址"></Header>
		
		<view class="list">
			<view class="item f-c">
				<view>收件人</view>
				<view class="ml10">
					<input v-model="params.name" type="text" placeholder="请输入收件人"/>
				</view>
			</view>
			<view class="item f-c">
				<view>手机号码</view>
				<view class="ml10">
					<input v-model="params.mobile" type="text" placeholder="请输入手机号"/>
				</view>
			</view>
			<view @click="$refs.areaPicker.show()" class="item f-c">
				<view>所在地区</view>
				<view class="ml10" style="color: #000;font-size: 29rpx;">
					{{address == "" ? '请输入详细地址' : address}}
				</view>
			</view>
			<view class="item1 f-c">
				<textarea v-model="params.address" placeholder="请输入详细地址" name="message" rows="5" cols="30">
				
				</textarea>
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
	var _A;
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
				if (!this.params.name) return this._A.toast('请输入姓名')
				if (!this.params.mobile) return this._A.toast('请输入手机号')
				if (!this.$u.test.mobile(this.params.mobile)) return this._A.toast('手机号格式错误')
				if (!this.params.province) return this._A.toast('请选择所在地区')
				if (!this.params.address) return this._A.toast('请填写详细地址')
			
				if (this.type == 2) this.params.id = this.id
			
				let url = this.type == 1 ? 'address_add' : 'address_edit'
				this.$request({
					url,
					data: this.params,
					success: res => {
						this._A.toast(this.type == 1 ? '添加成功' : '修改成功', 'none', () => {
							uni.navigateBack({delta:1})
						}, 800)
					}
				})
			
			},
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		background:url($img1 + 'img/k1_1.png') no-repeat 0 0 / 100% auto,#2F2013;
		background-attachment: fixed;
		min-height: 100vh;
		
		.list{
			.item{
				width: 690rpx;
				height: 88rpx;
				margin: 20rpx auto;
				padding: 0 20rpx;
				background: #F0EBE4;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
			}
			
			.item1{
				width: 690rpx;
				margin: 20rpx auto;
				padding: 20rpx 20rpx;
				background: #F0EBE4;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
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
