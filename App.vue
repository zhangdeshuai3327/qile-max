<script>
	export default {
		onLaunch() {
			console.log('App Launch')
			uni.hideTabBar();
		},
		onShow() {
			// console.log('App Show')
			uni.hideTabBar();
			/* 微信小程序检测更新 */
			// #ifdef MP
			this._A.checkUpdate()
			// #endif
		},
		onHide() {
			// console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "@/uni_modules/uview-ui/index.scss";
	@import "units/style.scss";
	
	button::after{
		border: none;
	}
	
	@keyframes marquee {
	  0% {
	    /* 从容器右侧外开始（完全在右边看不到） */
	    transform: translateX(100%);
	  }
	  100% {
	    /* 滚动到容器左侧外（完全在左边看不到） */
	    transform: translateX(-100%);
	  }
	}
	
	.share-btn
	 {
	  width: 140rpx;
	  height: 68rpx;
	  position: absolute;
	  right: 0;
	  top: -17rpx;
	  background: url($indexImg + 'img/k58.png') no-repeat center / 100% 100%;
	  border: none;
	  padding: 0;
	  background-color: transparent;
	}
	
	.share-btn1
	 {
	 width: 100rpx;
	 height: 100rpx;
	  position: absolute;
	  right: 0;
	  background: url($indexImg + 'img/k34.png') no-repeat center / 100% 100%;
	  border: none;
	  padding: 0;
	  background-color: transparent;
	}
	
	.share-btn2
	 {
	 width: 100rpx;
	 height: 100rpx;
	  background: url($indexImg + 'img/k34.png') no-repeat center / 100% 100%;
	  border: none;
	  padding: 0;
	  background-color: transparent;
	}
	
	.share-btn::after
	 {
	  display: none; /* 去除点击遮罩 */
	}
	
	.type1{
		padding-top: 5rpx;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 20rpx;
		color: #FFFFFF;
		width: 60rpx;
		height: 74rpx;
		top: 0;
		left: 0;
		background: url($indexImg + 'img/k216.png') no-repeat 0 0 / 100% 100%;
		z-index: 9;
	}
	
	page{
		&::before {
			display: block;
			content: '';
			position: fixed;
			top: 0;
			right: 0;
			bottom: 0;
			left: 0;
			z-index: -1;
			background:url($indexImg + 'img/login-bg.png') no-repeat 0 0 / 100%;
		}
	}
	
	.container{
		padding-bottom: 200rpx;
		background:url($indexImg + 'img/home-bg.png') no-repeat 0 0 / 100% 100%;
		background-attachment: fixed;
		overflow-x: hidden;
		width: 100%;
		position: relative;
	}
	.container-home{
		padding-bottom: 200rpx;
		// background: url($indexImg + 'img/home-bg.png') no-repeat 0 0 / 100% 100%;
		background-repeat: no-repeat;
		background: #fff;
		overflow-x: hidden;
		width: 100%;
		position: relative;
	}
	
	@font-face {
		font-family: ZhenyanGB;
		/*
			.ttf truetype
			.otf opentype
			.woff webopenfont
			.eot EmbeddedOpenType
			.svg svg
		*/
		src: url($indexImg + 'ttf/zhenyangb.ttf')format('truetype');
	}
	
	@font-face {
		font-family: 'zihunbiantaoti';
		src: url($indexImg + 'ttf/ZiHunBianTaoTi.ttf')format('truetype');
	}
	
	@font-face {
		font-family: '光良酒-干杯体, 光良酒-干杯体';
		src: url($indexImg + 'ttf/font1.TTF')format('truetype');
	}
	@font-face {
		font-family: 'zcoolqingkehuangyouti';
		src: url($indexImg + 'ttf/zcoolqingkehuangyouti.ttf')format('truetype');
	}
	@font-face {
		font-family: YouSheBiaoTiHei;
		src: url($indexImg + 'ttf/YouSheBiaoTiHei.ttf')format('truetype');
	}
	@font-face {
		font-family: DouyinSansBold;
		src: url($indexImg + 'ttf/DouyinSansBold.otf')format('truetype');
	}
</style>