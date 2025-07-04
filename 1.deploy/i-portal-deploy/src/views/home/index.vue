<template>
  <div id="home">
    <Header ref="headRef" :activeId="state.activeId" class="header-box"></Header>
    <div class="content-box">
      <div class="content-top-messageBox">
        <div class="left">
          <img class="word-icon" src="/image/icon/top_word.png" alt="全民健康信息平台" />
          <img class="start-icon" src="/image/icon/start_icon.png" alt="start" @click="getStart" />
        </div>
        <div class="right">
          <div class="top-doc-box">
            <div class="top-message-box">
              <div class="title">出诊地点</div>
              <div class="content" style="margin-bottom: 0.8rem">{{ state.docObj.address }}</div>
              <div class="title">出诊时间</div>
              <div class="content" v-for="(item, index) in state.docObj.timeList" :key="index">
                {{ item.weekDay }} {{ item.time }}
              </div>
            </div>
            <img class="top-rightIcon" src="/image/icon/arrow_rightTop.png" alt="start" @click="getDocStart" />
            <img src="" alt="医生照片" class="doc-img" />
          </div>
          <div class="bottom-doc-box">
            <img src="/image/icon/expert.png" alt="icon" class="left-icon" />
            <div class="doc-message-box">
              <div class="doc-message-top">
                <div class="name">{{ state.docObj.name }}</div>
                <div class="position">{{ state.docObj.type }} · {{ state.docObj.position }} | {{ state.docObj.dep }}</div>
              </div>
              <div class="line"></div>
              <div class="doc-message-bottom">
                <div v-for="(item, index) in state.docObj.messageList" :key="index" class="content">
                  <span class="circle"></span>{{ item }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="entrance-outside">
        <div class="enter-button-box" v-for="(item, index) in 6" :key="index">
          <div class="enter-button" @click="handleEnter" :class="{ marginNo: index == 5 }">
            <img class="enter-icon" src="" alt="" />
            <span class="enter-title">预约挂号</span>
          </div>
          <div class="enter-right-line" :class="{ hidden: index == 5 }">
            <div class="circle"></div>
            <div class="vertical"></div>
            <div class="circle"></div>
          </div>
        </div>
      </div>
      <div class="content-line"></div>
      <div class="information-outside">
        <div class="information-box-one pmzd">
          <div class="big-msg">「医讯前沿・健康指南针」—— </div>
          <div class="small-msg">解码医疗动动态，领航健康生活</div>
          <img src="/image/icon/med1.png" alt="" class="med" />
        </div>
        <div class="information-box-two">
          <div class="top-title">
            <div style="margin-left: 0.8rem">
              <img src="/image/icon/in_word.png" alt="讯" class="inf-icon" />
              <div class="pmzd title">医疗资讯</div>
            </div>
            <img src="/image/icon/arrow_rightTop_G.png" alt="" class="rightTop_G-icon" />
          </div>
          <div class="content-msg" v-for="(item, index) in state.infoList" :key="index">
            <div class="inf-in">{{ item.content }}</div>
            <div class="inf-date pmzd">{{ item.date }}</div>
          </div>
        </div>
        <div class="information-box-three">
          <div class="top-title">
            <div style="margin-left: 0.8rem">
              <img src="/image/icon/new_word.png" alt="讯" class="inf-icon" />
              <div class="pmzd title">医疗新闻</div>
            </div>
            <img src="/image/icon/arrow_rightTop_B.png" alt="" class="rightTop_G-icon" />
          </div>
          <div class="content-msg" v-for="(item, index) in state.infoList2" :key="index">
            <div class="inf-in">{{ item.content }}</div>
            <div class="inf-date pmzd">{{ item.date }}</div>
          </div>
        </div>
      </div>
      <div class="academic-oustide">
        <div class="academic-left-box">
          <img src="/image/icon/doc1.png" alt="学术" class="academic-bac-img" />
          <img src="/image/icon/arrow_rightTop_W.png" alt="" class="academic-arrow-img" />
          <div class="academic-msg-box">
            <div class="title pmzd">学术新闻</div>
            <div class="academic-content" v-for="(item, index) in state.healthList" :key="index">
              <div class="circle"></div>
              <div>{{ item.content }}</div>
              <img src="/image/icon/turn_right.png" alt="" class="arrow-right" />
            </div>
          </div>
        </div>
        <div class="academic-right-box">
          <div class="information-box pmzd">
            <div class="big-msg">「学术纵览·科研头条」</div>
            <div class="small-msg">—— 聚焦学术突破与学科动态</div>
          </div>
          <div class="academic-msg-box">
            <div class="academic-content" v-for="(item, index) in state.healthList2" :key="index">
              <div class="circle"></div>
              <div>{{ item.content }}</div>
              <img src="/image/icon/turn_right.png" alt="" class="arrow-right" />
            </div>
          </div>
        </div>
      </div>
      <div class="course-outside">
        <div class="course-for-box" v-for="(item, index) in state.courseList" :key="index">
          <div class="course-box-one" :style="{ backgroundColor: state.bgColor[index], padding: '0 2rem' }" v-if="index == 0">
            <img src="/image/icon/play_hollow.png" alt="" class="play-img img-left" />
            <img src="/image/icon/play_full.png" alt="" class="play-img img-right" />
            <img src="/image/icon/arrow_full.png" alt="" class="arrow_full" />
            <div class="course-msg-box">
              <div class="line-one">
                <img src="/image/icon/lightning.png" alt="" class="lightning" />
                <div class="tips-msg">健康科普小课堂，知识充电每一刻！</div>
              </div>
              <div class="line-two">
                <span style="color: #4fbaba; margin-right: 0.3rem; font-weight: 600">0{{ index + 1 }}</span>
                <span class="title">{{ item.title }}</span>
              </div>
              <div class="line-three over-two">{{ item.minTitle }}</div>
            </div>
          </div>
          <div class="course-box-other" :style="{ backgroundColor: state.bgColor[index], padding: '2rem 1rem' }" v-else>
            <div
              class="point"
              v-for="(item, index) in 4"
              :key="index"
              :style="{
                top: index == 0 || index == 1 ? '1rem' : '',
                bottom: index == 2 || index == 3 ? '1rem' : '',
                left: index == 0 || index == 2 ? '1rem' : '',
                right: index == 1 || index == 3 ? '1rem' : '',
              }"
            ></div>
            <div class="num-lineOne">
              0{{ index + 1 }}
              <img src="/image/icon/half_left.png" alt="" class="half" />
            </div>
            <div class="title over-two">{{ item.title }}</div>
            <div class="line-three over-two">{{ item.minTitle }}</div>
          </div>
        </div>
      </div>
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup>
  import {
    getCurrentInstance,
    defineEmits,
    reactive,
    ref,
    computed,
    watch,
    defineExpose,
    onBeforeMount,
    onBeforeUpdate,
    onMounted,
    onUpdated,
    onUnmounted,
    defineProps,
    nextTick,
    onBeforeUnmount,
  } from 'vue'
  import Header from '@/components/header.vue'
  import Footer from '@/components/footer.vue'
  import { useRouter } from 'vue-router'
  const router = useRouter()
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({
    activeId: 1,
    bgColor: ['#FFFFFF', '#0BCFC3', '#199DD9'],
    courseList: [
      {
        title: '课程大标题1课程大课程大标题1课程大',
        minTitle:
          '副标题副标题副标题副标题副标题副标题副标题副标题副标题副标题副副标题副副标题副标题副标题副标题副标题副标题副标题副标题副标题副标题副副标题副标题副标',
      },
      {
        title: '课程大标题1课程大课程大标题1课程大1111',
        minTitle: '副标题副标题副标题副标题副标题副标题副标题副标题副标题副标题副副标题副标题副标',
      },
      {
        title: '课程大标题1课程大课程大标题1课程大',
        minTitle: '副标题副标题副标题副标题副标题副标题副标题副标题副标题副标题副副标题副标题副标',
      },
    ],
    healthList: [{ content: '健康科普视频标题健康科普视频标题1111' }, { content: '健康科普视频标题健康科普视频标题1111' }],
    healthList2: [
      { content: '健康科普视频标题健康科普视频标题' },
      { content: '健康科普视频标题健康科普视频标题' },
      { content: '健康科普视频标题健康科普视频标题' },
      { content: '健康科普视频标题健康科普视频标题' },
    ],
    infoList: [
      { content: '定州市人民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“世界高血压日”宣传活动定州市人民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“世界高血压日”宣传活动', date: '28/06' },
    ],
    infoList2: [
      { content: '定州市人民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“世界高血压日”宣传活动定州市人民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“民医院开展“世界高血压日”宣传活动', date: '28/06' },
      { content: '定州市人民医院开展“民医院开展“世界高血压日”宣传活动', date: '28/06' },
    ],
    docObj: {
      name: '王医生',
      dep: '消化内科',
      type: '主治医师',
      position: '教授',
      messageList: ['消化内科一病区主任，医学博士、教授', '三级主任医师、硕士研究生导师', '三级主任医师、硕士研究生导师'],
      address: '定州市人民医院',
      timeList: [
        {
          weekDay: '每周一',
          time: '8:00-11:00',
        },
        {
          weekDay: '每周四',
          time: '14:00-16:00',
        },
      ],
    },
  })

  const getStart = () => {
    return console.log('健康启程')
    router.push('/login')
  }
  const getDocStart = () => {
    return console.log('专家goto')
    router.push('/login')
  }
  const handleEnter = () => {
    return console.log('enter')
    router.push('/login')
  }
</script>

<style lang="scss" scoped>
  #home {
    height: 100%;
    background-color: #faf9f7;
    overflow: hidden scroll;
    // height: 100vh;
  }
  ::-webkit-scrollbar {
    width: 5px;
    // height: 4px;
  }
  ::-webkit-scrollbar-thumb {
    /*滚动条里面小方块*/
    border-radius: 10px;
    background: #d1d0d0;
    box-shadow: inset 0 0 5px rgba(1, 37, 61, 0.3);
  }
  .header-box {
    position: relative;
    top: 0;
    left: 0;
    right: 0;
    z-index: 999;
  }
  .content-box {
    padding: 4rem 0 3rem;
    width: 60rem;
    margin: auto;
    box-sizing: content-box;
    .content-top-messageBox {
      display: flex;
      justify-content: space-between;
      .left {
        margin-top: 3.05rem;
        .word-icon {
          height: 15.35rem;
          width: 33.5rem;
        }
        .start-icon {
          display: block;
          height: 3.2rem;
          width: 13.4rem;
          margin-top: 3rem;
        }
      }
      .right {
        width: 22rem;
        height: 27rem;
        background-color: #e8e0d3;
        border: 2px solid #fff;
        border-radius: 30px;
        .top-doc-box {
          width: 100%;
          height: 18rem;
          background-color: #faf7ef;
          border-radius: 27px 27px 0 30px;
          padding: 1.6rem 4rem 0 6rem;
          position: relative;
          .top-message-box {
            position: absolute;
            top: 1.95rem;
            left: 1.6rem;
            font-size: 0.7rem;
            color: #303133;
            div {
              margin-bottom: 0.1rem;
            }
            .title {
              color: #0bcfc3;
            }
            .content {
            }
          }
          .top-rightIcon {
            height: 1.4rem;
            width: 1.4rem;
            position: absolute;
            top: 1.15rem;
            right: 1rem;
          }
          .doc-img {
            width: 12rem;
            height: 16.4rem;
            position: absolute;
            bottom: 0;
            left: 6rem;
            border: 1px solid #fff;
          }
        }
        .bottom-doc-box {
          padding: 1.5rem 1.6rem 1.75rem;
          display: flex;
          justify-content: space-between;
          .left-icon {
            display: block;
            width: 2.7rem;
            height: 5.4rem;
            margin-top: 0.2rem;
          }
          .doc-message-box {
            width: 14.1rem;
            .doc-message-top {
              color: #153368;
              font-size: 0.8rem;
              font-weight: 600;
              display: flex;
              align-items: baseline;
              .name {
                font-size: 1rem;
                margin-right: 0.6rem;
              }
            }
            .line {
              background-color: #0bcfc3;
              height: 0.05rem;
              width: 100%;
              margin: 0.5rem auto;
            }
            .doc-message-bottom {
              font-size: 0.7rem;
              color: #303133;
              .content {
                margin-bottom: 0.3rem;
              }
              .circle {
                display: inline-block;
                background-color: #61c2bc;
                width: 0.3rem;
                height: 0.3rem;
                border-radius: 50%;
                margin-right: 0.3rem;
              }
            }
          }
        }
      }
      .right:hover {
        box-shadow: 0 0 10px 1px rgba(148, 149, 149, 0.3);
      }
    }
    .entrance-outside {
      color: #334d7a;
      display: flex;
      justify-content: space-between;
      margin-top: 2.5rem;
      padding: 0 1.9rem;
      .enter-button-box {
        display: flex;
        .enter-button {
          font-size: 1.1rem;
          font-weight: 500;
          margin-right: 2.5rem;
          .enter-icon {
            width: 2.4rem;
            height: 2.4rem;
            display: block;
            border: 1px solid #334d7a;
            margin: auto;
            margin-bottom: 1rem;
          }
          .enter-title {
          }
        }
        .enter-right-line {
          .circle {
            background-color: #334d7a;
            width: 0.2rem;
            height: 0.2rem;
            // border-radius: 50%;
          }
          .vertical {
            background-color: #334d7a;
            width: 0.05rem;
            height: 2.8rem;
            margin: 0.6rem auto;
          }
        }
        .hidden {
          display: none;
        }
      }
    }
    .content-line {
      width: 100%;
      background-color: #334d7a;
      height: 0.05rem;
      margin: 2.7rem auto 3rem;
    }
    .information-outside {
      display: flex;
      justify-content: space-between;
      height: 27.4rem;
      .information-box-one {
        width: 15.9rem;
        color: #334d7a;
        font-size: 2.1rem;
        margin-top: 1.8rem;
        .small-msg {
          font-size: 1.2rem;
          margin: 1.2rem auto 1.8rem;
        }
        .med {
          width: 15.9rem;
          height: 16rem;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 20px;
        }
      }
      .information-box-two,
      .information-box-three {
        border: 2px solid #98cad9;
        border-radius: 30px;
        width: 24.5rem;
        padding: 2rem 1.2rem;
        color: #98cad9;
        .top-title {
          margin-bottom: 4.4rem;
          display: flex;
          justify-content: space-between;
          .inf-icon {
            height: 2rem;
            width: 2rem;
          }
          .rightTop_G-icon {
            width: 1rem;
            height: 1rem;
          }
        }
        .content-msg {
          width: 100%;
          margin-bottom: 0.8rem;
          .inf-in {
            color: #2f9dcf;
            width: 100%;
            font-size: 1rem;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
      .information-box-three {
        background-color: #98cad9;
        border-radius: 30px;
        width: 17.2rem;
        .top-title {
          margin-bottom: 7.4rem;
        }
        .inf-in {
          color: #17366b !important;
        }
        .title,
        .inf-date {
          color: #334d7a7d !important;
        }
      }
      .information-box-two:hover,
      .information-box-three:hover {
        box-shadow: 0 0 10px 1px rgba(148, 149, 149, 0.3);
      }
    }
    .academic-oustide {
      margin: 3rem auto;
      width: 100%;
      height: 24rem;
      display: flex;
      justify-content: space-between;
      .academic-left-box {
        position: relative;
        .academic-bac-img {
          width: 34rem;
          height: 20rem;
        }
        .academic-arrow-img {
          position: absolute;
          top: 1.4rem;
          right: 1.4rem;
          width: 2rem;
          height: 2rem;
        }
        .academic-msg-box {
          background-color: #f6f6f6;
          border: 2px solid #fff;
          border-radius: 20px;
          width: 30.4rem;
          height: 9.6rem;
          padding: 1.2rem;
          margin: auto;
          position: absolute;
          bottom: -0.2rem;
          left: 1.8rem;
          .title {
            font-size: 1.4rem;
            color: #153368;
          }
        }
      }
      .academic-right-box {
        text-align: right;
        .information-box {
          color: #334d7a;
          font-size: 2.2rem;
          margin-top: 1.8rem;
          .small-msg {
            font-size: 1.3rem;
            margin: 1.2rem 1.5rem auto 1.8rem;
          }
        }
        .academic-msg-box {
          background-color: #f6f6f6;
          border: 2px solid #fff;
          border-radius: 20px;
          width: 24.8rem;
          height: 14.4rem;
          padding: 1rem 1.2rem;
          margin: 3rem auto 0;
          .title {
            font-size: 1.4rem;
            color: #153368;
          }
        }
      }
    }
    // 复用
    .academic-msg-box:hover {
      box-shadow: 0 0 10px 1px rgba(148, 149, 149, 0.3);
    }
    .academic-content {
      color: #303133;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      position: relative;
      border-top: 1px solid #d8d8d8;
      padding-top: 0.6rem;
      margin-top: 0.9rem;
      .circle {
        margin-right: 1.2rem;
        width: 0.8rem;
        height: 0.8rem;
        border-radius: 50%;
        background: linear-gradient(to right, #55a2bb, #66b9a8, #98cad9);
      }
      .arrow-right {
        width: 0.8rem;
        height: 0.7rem;
        position: absolute;
        right: 0;
      }
    }
    .academic-content:hover {
      text-shadow: 0.2rem 0.3rem 0rem rgba(148, 149, 149, 0.3);
    }
    // ---
    .course-outside {
      width: 100%;
      height: 11.2rem;
      display: flex;
      justify-content: space-between;
      .course-for-box {
        height: 100%;
        border-radius: 20px;
        .course-box-one {
          width: 31.6rem;
          height: 100%;
          border-radius: 20px;
          display: flex;
          align-items: center;
          position: relative;
          .play-img {
            width: 5rem;
            height: 5rem;
            margin: 3rem 0;
          }
          .img-right {
            margin-left: -0.5rem;
            margin-right: 1.4rem;
          }
          .arrow_full {
            width: 1rem;
            height: 1rem;
            position: absolute;
            top: 1rem;
            right: 1rem;
          }
          .course-msg-box {
            .line-one {
              .lightning {
                margin: -0.4rem 0.4rem -0.4rem 0;
                width: 1.3rem;
                height: 1.3rem;
              }
              .tips-msg {
                display: inline-block;
                background-color: #e8ebed;
                color: #18356a;
                font-size: 0.6rem;
                padding: 0.3rem 0.4rem;
                border-radius: 20px;
              }
            }
            .line-two {
              font-size: 1.4rem;
              margin: 0.8rem 0 0.1rem;
              span {
                display: inline-block;
                overflow: hidden;
              }
              .title {
                width: 14.8rem;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
            }
            .line-three {
              font-size: 0.7rem;
              color: #606266;
              width: 16.8rem;
              line-height: 1rem;
            }
          }
        }
        .course-box-other {
          height: 100%;
          width: 13.2rem;
          border-radius: 20px;
          position: relative;
          color: #fff;
          .point {
            background-color: #15336850;
            width: 0.4rem;
            height: 0.4rem;
            border-radius: 50%;
            position: absolute;
          }
          .num-lineOne {
            font-weight: 600;
            font-size: 1.4rem;
            .half {
              width: 1.2rem;
              height: 0.4rem;
              margin-bottom: 0.2rem;
            }
          }
          .title {
            font-size: 1.2rem;
            width: 10.8rem;
            margin: 0.4rem 0 0.3rem;
          }
          .line-three {
            font-size: 0.7rem;
          }
        }
      }
      // 复用，文字超两行省略
      .over-two {
        overflow: hidden; /*必须结合的属性,当内容溢出元素框时发生的事情*/
        text-overflow: ellipsis; /*可以用来多行文本的情况下，用省略号“…”隐藏超出范围的文本 。*/
        display: -webkit-box; /*必须结合的属性 ，将对象作为弹性伸缩盒子模型显示 。*/
        -webkit-line-clamp: 2; /*用来限制在一个块元素显示的文本的行数。*/
        -webkit-box-orient: vertical; /*必须结合的属性 ，设置或检索伸缩盒对象的子元素的排列方式 。*/
      }
      .course-for-box:hover {
        box-shadow: 0 0 10px 1px rgba(148, 149, 149, 0.3);
      }
    }
  }
  .marginNo {
    margin-right: 0rem !important;
  }
  .pmzd {
    font-family: pmzd;
  }
</style>
