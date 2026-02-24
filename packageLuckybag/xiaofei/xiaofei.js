var _A, vm;
export default{
	data(){
		return{
			list:[],
			xiaofei:0
		}
	},
	onLoad(){
		vm = this
		
		this.init()
	},
	methods:{
		toChNum(n){
			return ['一','二','三','四','五','六','七','八','九','十'][n - 1] || n
		},
		
		init(){
			this.$request({
				url: 'giftList_index',
				data: {},
				success: res => {
					vm.list = res.data
					vm.xiaofei = res.xiaofei
				}
			})
		},
		
		lingqu(){
			this.$request({
				url: 'giftList_receive',
				data: {},
				success: res => {
					uni.showToast({
						icon:'none',
						title:'领取成功',
						success() {
							vm.init()
						}
					})
				}
			})
		}
	}
}