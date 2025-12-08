<template>
	<view>
		<uni-popup ref="groupPop" type="center">
			<view>
				<view :style="{background:`url(${$indexImg('img/k64.png')}) no-repeat 0 0 / 100% 100%`}" class="rulepop f-c-c">
					<image style="width: 360rpx;height: 360rpx;" :src="imgurl" mode=""></image>
				</view>
				<view @click="$refs.groupPop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				imgurl:''
			}
		},
		onReady() {
			
		},
		methods:{
			open(i){
				this.imgurl = i
				this.$refs.groupPop.open()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.rulepop{
		padding: 60rpx 40rpx 0;
		width: 690rpx;
		height: 800rpx;
	}
</style>