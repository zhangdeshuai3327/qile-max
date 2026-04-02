<template>
	<view class="z-999999">
		<video :src="videoUrl" id="videoTwo" class="video" ref="videoplay" :show-play-btn="false"
			:show-center-play-btn="false" :show-loading="false" :autoplay="true" :enable-progress-gesture="false"
			:controls="false" object-fit="contain" @ended="videoEnded" :page-gesture="false" v-show="videoShow" loop
			:muted="isMuted">
			<cover-view class="btn absolute" @click="endVideo">跳过</cover-view>
		</video>
	</view>
</template>

<script>
	let video = null
	export default {
		props: ['isMuted'],
		data() {
			return {
				list: [],
				current: 0,
				videoShow: false,
				videoUrl: '',
				videoMap: {
					13: this.$indexImg(`img/prize13.mp4`)
				},
			}
		},
		mounted() {
			video = uni.createVideoContext('videoTwo')
			// #ifndef H5
			this.downLoadVideo(13)
			// #endif
		},
		methods: {
			startVideo(str) {
				console.log('12121')
				console.log(str)
				this.videoUrl = str
				console.log('12121')
				console.log(str)
				console.log(this.videoUrl)
				this.videoShow = true

				video.seek(0)
				this.$nextTick(() => video.play())

			},
			videoEnded(e) {
				video.pause()
				this.list = []
				this.current = 0
				this.videoShow = false
				
				this.$emit('videoEnd')
			},
			endVideo() {
				video.pause()
				this.list = []
				this.current = 0
				this.videoShow = false
				this.$emit('videoEnd')
			},
			downLoadVideo(key) {
				uni.downloadFile({
					url: this.$indexImg(`img/prize${key}.mp4`),
					success: res => {
						this.videoMap[key] = res.tempFilePath
					}
				})
			},
			uniqueArr(list) {
				return list.filter((item, index, self) => index == self.findIndex(i => i.shang_id == item.shang_id))
			}
		}
	}
</script>

<style scoped lang="scss">
	.video {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100vh;
		z-index: 10050;

		.btn {
			
			text-align: center;
			line-height: 72rpx;
			
			width: 232rpx;
			margin: 20rpx 0 0;
			height: 72rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
				
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 28rpx;
			color: #894B32;
			left: 50%;
			transform: translate(-50%);
			bottom: 200rpx;
		}
	}
</style>