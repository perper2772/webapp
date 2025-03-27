<template>
  <div class="dts-tools" ref="dragWin" :style="{ left: state.initLeft, top: state.initTop }" @pointerdown="MakeDragable">
    <toolBox2 v-model="state.activeIndex" @click="nodeChange" v-bind="$attrs" />
    <!-- <toolBox v-model="state.activeIndex" @click="nodeChange" v-bind="$attrs" /> -->
  </div>
  <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="'80vh'" :init-width="'75vw'">
    <template #head>
      <div>{{ state.dialogVal.label }}</div>
    </template>
    <ViewFrame :url="state.dialogVal.url" :dopId="11" @addReplicated="addReplicated" v-bind="$attrs" />
  </VWindow>
</template>

<script setup>
  import { reactive, ref, onMounted, getCurrentInstance } from 'vue'
  import toolBox from '@/views/dts/components/dtstools/toolBox.vue'
  import toolBox2 from '@/views/dts/components/dtstools/toolBox2.vue'
  const { proxy } = getCurrentInstance()
  const emits = defineEmits(['update:modelValue', 'update:inputlabel', 'getTemplate'])
  const state = reactive({
    dialogVal: {},
    config: {}, //用于保存配置
    FormVisible: false,
    activeurl: '',
    initLeft: '0px',
    initTop: '0px',
    activeIndex: '',
  })

  const nodeChange = (node) => {
    state.FormVisible = true
    state.activeurl = node.url
    state.dialogVal = node
  }
  const dragWin = ref()
  const MakeDragable = function (e) {
    var eve = e || window.event
    var pointerId = e.pointerId
    const dragbar = e.target
    const CtlEl = dragWin.value
    if (typeof dragbar.setPointerCapture != 'undefined') {
      dragbar.setPointerCapture(pointerId)
    }
    CtlEl.style.zIndex = 9999 //当前拖拽的在最前面显示
    const mx = eve.clientX //鼠标点击时的坐标
    const my = eve.clientY //鼠标点击时的坐标
    const dleft = CtlEl.offsetLeft //窗口初始位置
    const dtop = CtlEl.offsetTop
    const clientWidth = document.documentElement.clientWidth //页面的宽
    const oWidth = CtlEl.offsetWidth //窗口的宽
    const maxX = clientWidth - oWidth // x轴能移动的最大距离
    const clientHeight = document.documentElement.clientHeight //页面的高
    const oHeight = CtlEl.offsetHeight //窗口的高度
    const maxY = clientHeight - oHeight //y轴能移动的最大距离

    document.onmousemove = function (e) {
      const x = e.clientX
      const y = e.clientY
      let left = x - mx + dleft //移动后的新位置
      let top = y - my + dtop //移动后的新位置
      if (left < 0) left = 0
      if (left > maxX) left = maxX
      if (top < 0) top = 0
      if (top > maxY) top = maxY

      state.initLeft = left + 'px'
      state.initTop = top + 'px'
    }
    document.onmouseup = function (e) {
      //当鼠标弹起来的时候不再移动
      document.onmousemove = null
      document.onmouseup = null //预防鼠标弹起来后还会循环（即预防鼠标放上去的时候还会移动）
      SetAppConfig()
      if (typeof dragbar.releasePointerCapture != 'undefined') {
        dragbar.releasePointerCapture(pointerId)
      }
    }
  }
  //设置默认
  const GetAppConfig = function () {
    const url = APP_GLOBAL.API['BASE']['app-config-query']
    proxy.$http.requestJSON('post', url, {}).then((response) => {
      if (response.data) {
        state.config = JSON.parse(response.data.sdata)
        const { left, top } = JSON.parse(response.data.sdata).tools || {}
        state.initLeft = left || '0px'
        state.initTop = top || '0px'
      } else {
        state.initLeft = '0px'
        state.initTop = '0px'
      }
    })
  }
  const SetAppConfig = function () {
    const config = {
      ...state.config,
      tools: {
        left: state.initLeft,
        top: state.initTop,
      },
    }
    const url = APP_GLOBAL.API['BASE']['app-config-save']
    const params = {
      sdata: JSON.stringify(config),
    }
    proxy.$http.requestJSON('post', url, params).then((response) => {})
  }
  const addReplicated = (data) => {
    state.FormVisible = false
    emits('getTemplate', data)
  }
  // window.addEventListener('beforeunload', function (event) {
  //   SetAppConfig()
  //   // event.returnValue = 'sdfsd'
  // })
  GetAppConfig()
</script>

<style lang="scss" scoped>
  .dts-tools {
    width: 170px;
    height: 170px;
    overflow: hidden;
    position: fixed;
    border-radius: 50%;
    /* right: 130px;
    bottom: 130px; */
    z-index: 10;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    & > div {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    &:hover {
      .dts-childre-list {
        display: block;
      }
    }
  }

  .circle-left {
    width: 30px;
    height: 60px;
    border-radius: 0px 30px 30px 0px;
    position: absolute;
    right: 0;
    transform-origin: 0 50%;
  }

  .circle-left:hover {
    background: red;
  }

  .dts-childre-list {
    position: absolute;
    display: none;
    top: 20px;
    left: 0;
    background: yellow;
  }
</style>
