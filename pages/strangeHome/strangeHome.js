import ShopList from "@/components/shop-list/ShopList.vue";
import LuckBagList from "@/components/luck-bag-list/LuckBagList.vue";

var _A;

export default {
  components: {
    ShopList,
    LuckBagList,
  },
  data() {
    return {
      homeT4: [
        {
          id: 1,
          title: "每日上新",
          path: "pages/strangeHome/moreList/moreList?title=每日上新&img=5",
          img: "img/home-t4-1.png",
        },
        {
          id: 2,
          title: "现货专区",
          path: "pages/strangeHome/moreList/moreList?title=现货专区&img=5",
          img: "img/home-t4-2.png",
        },
        { id: 3, title: "领优惠券", path: "", img: "img/home-t4-3.png" },
        { id: 4, title: "周签到", path: "", img: "img/home-t4-4.png" },
      ],
      // 所有分类数据（包含子分类）
      allTypes: [],
      // 当前显示的一级导航
      navOne: [],
      // 当前显示的二级分类
      navTwo: [{ id: "", title: "全部" }],
      // 商品列表
      shopList: [],
      // 一级导航索引
      navOneIndex: 0,
      // 二级分类索引
      navTwoIndex: 0,
      swiperIndex: 0,
      swiperKey: 0,
      swiperImage: [],
      ruleText: "",
      // 排序方式: 1=24h热度降序, 2=24h热度升序, 3=价格降序, 4=价格升序
      sort: 1,
      platform: 0,
      user_info: "",
      groupImg: "",
      subTypeSwiperCurrent: 0, // 当前显示的二级分类swiper页面索引
    };
  },
  computed: {
    // 计算分页数据，每页10个元素
    topTwoPages() {
      const pageSize = 10;
      const pages = [];
      // 使用navTwo数据（排除第一个"全部"选项）
      const items = this.navTwo.slice(1); // 跳过"全部"选项
      for (let i = 0; i < items.length; i += pageSize) {
        pages.push(items.slice(i, i + pageSize));
      }
      console.log("pages", pages);
      return pages;
    },
    // 计算swiper的高度 - 根据内容自适应
    subTypeSwiperHeight() {
      if (!this.topTwoPages || this.topTwoPages.length === 0) {
        return 'auto';
      }
      // 确保索引有效
      const currentIndex = Math.min(this.subTypeSwiperCurrent, this.topTwoPages.length - 1);
      const currentPage = this.topTwoPages[currentIndex];
      if (!currentPage || currentPage.length === 0) {
        return 'auto';
      }
      // 每行5个元素（width: 20%）
      // 每个元素高度：图片128rpx + padding上下20rpx + 文字高度约40rpx + margin-top 10rpx ≈ 198rpx
      // 计算行数：Math.ceil(元素数量 / 5)
      const rowCount = Math.ceil(currentPage.length / 5);
      // 每行高度约198rpx，加上容器padding
      const height = rowCount * 198 + 20; // 20rpx 为容器padding
      return height + 'rpx';
    },
  },

  onLoad() {
    this.$request({
      url: "user",
      data: {},
      success: (res) => {
        this.user_info = res.userinfo;
      },
    });

    uni.hideTabBar();
    _A = this._A;
    let _this = this;

    uni.getSystemInfo({
      success: function (res) {
        const uniPlatform = uni.getSystemInfoSync().uniPlatform;

        if (uniPlatform === "mp-weixin") {
          console.log("在微信小程序中");
          _this.platform = 1;
        } else {
          if (res.platform === "android") {
            _this.platform = 2; // 微信小程序 + Android 手机
          } else if (res.platform === "ios") {
            _this.platform = 3; // 微信小程序 + iPhone
          }
          console.log("不在微信小程序中");
        }
      },
    });
  },
  onShareAppMessage: function (e) {
    return {
      title: "一番赏模型手办专营平台",
      path: `pages/strangeHome/strangeHome`,
      imageUrl: "https://qilemax.oss-cn-shanghai.aliyuncs.com/fenxiang.jpg",
    };
  },
  onShow() {
    this.swiperKey = Date.now(); // 方案四最稳妥
  },
  onReady() {
    const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
    const now = Date.now();
    const lastEnterTime = uni.getStorageSync("enterTime");
    if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
      uni.setStorageSync("enterTime", now);
      this.$request({
        url: "popNotification",
        data: {
          platform: this.platform,
        },
        success: (res) => {
          if (res.array1) {
            if (res.array1.title == "签到") {
              this.$refs.signPop.open();
            } else if (res.array1.title == "领券") {
              this.$refs.lingCouponsPop.open();
            } else if (res.array1.title == "进群") {
              this.$refs.groupPop.open(this.groupImg);
            } else if (res.array1.title == "商城") {
              this.$refs.shop.open(res.array1);
            } else if (res.array1.title == "充值") {
              if (this.platform != 1) {
                this.$refs.chong.open(res.array1);
              }
            }
          }
          if (res.array2) {
            if (res.array2.title == "签到") {
              this.$refs.signPop.open();
            } else if (res.array2.title == "领券") {
              this.$refs.lingCouponsPop.open();
            } else if (res.array2.title == "进群") {
              this.$refs.groupPop.open(this.groupImg);
            } else if (res.array2.title == "商城") {
              this.$refs.shop.open(res.array2);
            } else if (res.array2.title == "充值") {
              if (this.platform != 1) {
                this.$refs.chong.open(res.array2);
              }
            }
          }
          if (res.array3) {
            if (res.array3.title == "签到") {
              this.$refs.signPop.open();
            } else if (res.array3.title == "领券") {
              this.$refs.lingCouponsPop.open();
            } else if (res.array3.title == "进群") {
              this.$refs.groupPop.open(this.groupImg);
            } else if (res.array3.title == "商城") {
              this.$refs.shop.open(res.array3);
            } else if (res.array3.title == "充值") {
              if (this.platform != 1) {
                this.$refs.chong.open(res.array3);
              }
            }
          }
        },
      });
    }
  },
  methods: {
    // 获取当前一级分类的子分类列表
    getCurrentChildren() {
      if (
        !this.allTypes ||
        !this.allTypes.length ||
        !this.navOne[this.navOneIndex]
      ) {
        return [];
      }
      const currentType = this.allTypes.find(
        (type) => type.type_id === this.navOne[this.navOneIndex].type_id
      );
      return currentType?.children || [];
    },

    // 根据子分类数据生成navTwo
    generateNavTwo(children) {
      // 重置为全部
      this.navTwo = [{ id: "", title: "全部" }];
      if (children && children.length > 0) {
        this.navTwo.push(...children);
      }
      // 重置swiper索引
      this.subTypeSwiperCurrent = 0;
    },

    onClickTopTwo(item) {      
      // 点击二级分类，更新navTwoIndex并重新加载数据
      const index = this.navTwo.findIndex((nav) => nav.id === item.id);

      if (index !== -1) {
        this.navTwoIndex = index;
        this.mescroll.resetUpScroll(true);
      }
    },
    onClickTop4(item, index) {
      console.log("item", item, item.id, index);

      switch (item.id) {
        case 1:
          this._A.go(item.path);
          break;
        case 2:
          this._A.go(item.path);
          break;
        case 3: {
          this.lingjuan();
          console.log("lingjuan");
          break;
        }

        case 4:
          this.sign();
          break;
      }
    },
    goPath(item) {
			console.log('goPath',item)
      const { type_id } = {...item}

      if (type_id == 1) {
        this._A.go(
          "packageWuxian/wuxian_detail/wuxian_detail?draw_id=" +
            item.id +
            "&title=无限赏"
        );
      } else if (type_id == 2) {
        this._A.go(
          "packageWuxian/yifan_detail/yifan_detail?draw_id=" +
            item.id +
            "&title=一番赏" +
            "&num=" +
            item.xiangNum
        );
      } else if (type_id == 4) {
        this._A.go("packageClimb/climb/climb?id=" + item.id + "&title=奇乐塔");
      } else if (type_id == 3) {
        this._A.go(
          "packageButt/butt/butt?good_id=" + item.id + "&title=对对碰"
        );
      }
    },
    changePriceSort(i) {
      this.sort = this.sort == 3 ? 4 : 3;
      this.mescroll.resetUpScroll(true);
    },
    changeTimeSort(i) {
      this.sort = this.sort == 1 ? 2 : 1;
      this.mescroll.resetUpScroll(true);
    },
    changeNavOneIndex(index) {
      this.navOneIndex = index;
      this.navTwoIndex = 0; // 重置二级分类索引

      // 如果切换到福袋tab，不触发mescroll重载
      if (this.navOne[index] && this.navOne[index].title === "福袋") {
        // 福袋分类也需要更新navTwo
        const currentChildren = this.getCurrentChildren();
        this.generateNavTwo(currentChildren);
        return;
      }

      // 更新二级分类数据
      const currentChildren = this.getCurrentChildren();
      this.generateNavTwo(currentChildren);

      this.mescroll.resetUpScroll(true);
    },
    changeNavTwoIndex(index) {
      this.navTwoIndex = index;
      this.mescroll.resetUpScroll(true);
    },
    changeSwiperIndex(e) {
      console.log(e);
      this.swiperIndex = e.detail.current;
    },
    // 处理二级分类swiper的change事件
    onSubTypeSwiperChange(e) {
      this.subTypeSwiperCurrent = e.detail.current;
    },
    init(page) {
      // 如果当前是福袋tab，不加载商品数据
      if (
        this.navOne &&
        this.navOne[this.navOneIndex] &&
        this.navOne[this.navOneIndex].title === "福袋"
      ) {
        this.mescroll.endSuccess(0);
        return;
      }

      // 获取当前选中的type_id和cate_id
      const currentTypeId = this.navOne[this.navOneIndex]?.type_id || 5; // 默认推荐
      const currentCateId = this.navTwo[this.navTwoIndex]?.id || "";

      this.$request({
        url: "index",
        data: {
          sort: this.sort,
          type_id: currentTypeId,
          cate_id: currentCateId,
          platform: this.platform,
          page: page.num,
        },
        success: (res) => {
          // 首次加载时，处理分类数据
          if (page.num == 1) {
            // 保存完整的type数据（包含children）
            this.allTypes = res.type || [];

            // 添加"推荐"到导航
            const navOneData = res.type ? [...res.type] : [];
            if (navOneData.length > 0 && navOneData[0].title !== "推荐") {
              navOneData.unshift({
                title: "推荐",
                type_id: 5,
                type_code: "RECOMMEND",
                children: [],
              });
              // 同步到allTypes
              this.allTypes = navOneData;
            }
            this.navOne = navOneData;

            // 其他数据
            this.groupImg = res.imgurl || "";
            this.ruleText = res.news?.content || "";
            this.swiperImage = res.advert || [];

            // 根据返回的cate字段更新二级分类
            // cate是当前type_id对应的子分类列表
            this.navTwo = [{ id: "", title: "全部" }];
            if (res.cate && res.cate.length > 0) {
              this.navTwo.push(...res.cate);
            }

            // 重置商品列表
            this.shopList = res.data?.list || [];
          } else {
            // 翻页时追加数据
            this.shopList.push(...(res.data?.list || []));
          }

          // 结束加载
          this.mescroll.endBySize(
            res.data?.list?.length || 0,
            res.data?.count || 0
          );
        },
      });
    },
    lingjuan() {
      this.$refs.lingCouponsPop.open();
    },
    // 签到
    sign() {
      this.$refs.signPop.open();
    },
  },
};
