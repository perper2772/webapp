<template>
    <div :class="['flex-column', props.modal ? 'modal' : '']" v-if="props.modelValue">
      <div class="v-window-container" v-resizable="{resize:resize,resized:resized}" v-draggable="{trigger:'.v-window-title',move:move,moved:moved}" ref="dragWin" :id="state.id" :style="[
        {
          width: state.initWidth,
          height: state.initHeight,
          left: state.initLeft,
          top: state.initTop,
          'border-color': theme.color,
        },
        mainStyle,
      ]">
        <div class="v-window-title"  :style="{'background':theme.color,'color':'#fff'}">
          <div style="width: auto; padding-left: 5px;font-size: 14px;">
            <slot name="head"></slot>
          </div>
          <div style="width: auto">
            <!--
            <button class="v-window-btn" @click="win_refresh"
            ><el-icon><Refresh /></el-icon
            ></button>
            -->
            <button v-if="state.minimize" class="v-window-btn" @click="win_min"><el-icon>
                <Minus />
              </el-icon></button>
            <button v-if="state.maxmize" class="v-window-btn" @click="win_max"><el-icon>
                <FullScreen />
              </el-icon></button>
            <button v-if="state.closable" class="v-window-btn" @click="win_close"><el-icon>
                <Close />
              </el-icon></button>
          </div>
        </div>
        <div class="v-window-body" style="width: 100%; height:calc(100% - 30px)">
          <slot></slot>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import {
    inject,
    ref,
    toRefs,
    reactive,
    defineComponent,
    defineEmits,
    getCurrentInstance,
    computed,
    defineExpose,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch, nextTick,provide
  } from 'vue';
  defineOptions({ name: "v-window" });
  import {tool} from "@e-hci/shared--utils"
  import useTheme from "@e-hci/shared--hooks/src/use-theme";
  const {theme} =useTheme();
  const { proxy } = getCurrentInstance();
  const _this = proxy;
  
  const props = defineProps({
    modelValue: Boolean,
    modal: {
      type: [Boolean, String],
      default: false,
    },
    mainStyle: Object,
    initWidth: {
      type: String,
      default: '300px',
    }, //初始宽度
    initHeight: {
      type: String,
      default: '200px',
    }, //初始高度
    minWidth: {
      type: String,
      default: '100px',
    },
    minHeight: {
      type: String,
      default: '100px',
    },
    initLeft: {
      type: String,
    }, //初始左边距
    initTop: {
      type: String,
    }, //初始上边距
    closable: {
      type: [Boolean, String],
      default: true,
    }, //能否关闭
    resizable: {
      type: [Boolean, String],
      default: true,
    }, //能否缩放
    maxable: {
      type: [Boolean, String],
      default: true,
    }, //能否缩放
    onClose: {
      type: Function,
      default: null,
    },
    onResize: {
      type: Function,
      default: null,
    },
    onFocus: {
      type: Function,
      default: null,
    },
  });
  const state = reactive({
    id:tool.guid(),
    initWidth: props.initWidth,
    initHeight: props.initHeight,
    initLeft: props.initLeft,
    initTop: props.initTop,
    resizable: props.resizable,
    closable: props.closable,
    maxmize: props.maxable,
    minimize:false,
    zIndex:99,
  });
  const maxzIndex = computed(() => {
    return getMaxZIndex();
  });
  const getMaxZIndex=function(){
      let arr = [...document.querySelectorAll('.v-window-container')].map(e => + window.getComputedStyle(e).zIndex || 99);
      return arr.length ? Math.max(...arr) + 1 : 99
  }
  //获取窗口实体
  const dragWin = ref(null);
  const win_refresh = function (e) {
    _this.$forceUpdate();
  };
  const win_min = function (e) {
    state.minimize = false;
    state.maxmize = true;
    nextTick(() => {
      const CtlEl = dragWin.value;
      CtlEl.style.left = state.initLeft;
      CtlEl.style.top = state.initTop;
      CtlEl.style.width = state.initWidth;
      CtlEl.style.height = state.initHeight;
  
      if (typeof props.onResize == 'function') {
        props.onResize(CtlEl.offsetWidth, CtlEl.offsetHeight);
      }
    });
  };
  const win_max = function (e) {
    state.minimize = true;
    state.maxmize = false;
    nextTick(() => {
      const CtlEl = dragWin.value;
      const clientWidth = document.documentElement.clientWidth; //页面的宽
      const clientHeight = document.documentElement.clientHeight; //页面的高
      CtlEl.style.left = 0;
      CtlEl.style.top = 0;
      CtlEl.style.width = clientWidth + 'px';
      CtlEl.style.height = clientHeight + 'px';
  
      if (typeof props.onResize == 'function') {
        props.onResize(CtlEl.offsetWidth, CtlEl.offsetHeight);
      }
    });
  };

  const resize=function({ w, h }){
    if (typeof props.onresize == 'function') {
      props.onResize(w, h);
    }
  }
  const resized=function({w,h}){
    if (typeof props.onresize == 'function') {
      props.onResized(w,h);
    }
  }
  const move=function({ x, y }){
   
  }
  const moved=function({ x, y }){

  }
  // 事件定义
  const emits = defineEmits(['update:modelValue','close']);
  /** 方法定义 */
  // 内部控制窗口开关
  const win_close = () => {
    emits("close")
    emits('update:modelValue', !props.modelValue);
  
    /*
    if (typeof props.onclose == 'function') {
      props.onclose().then(
        (res) => {
          emits('update:modelValue', !props.modelValue);
        },
        (err) => {
          console.log('取消关闭');
        }
      );
    } else {
      emits('update:modelValue', !props.modelValue);
    }
    */
  };
  
  function FormatNum(value) {
    let val = value;
    if (value.indexOf('px') != "-1") {
      val = value.split('px')[0]
    }
    return parseFloat(val);
  }
  const Initializer = function () {
  
    var height = FormatNum(props.initHeight);
    var width = FormatNum(props.initWidth);
    var atop = (window.innerHeight - height) / 2;
    var aleft = (window.innerWidth - width) / 2;
    //默认居中
    if (!props.initLeft) {
      state.initLeft = aleft + 'px';
      state.initTop = width + 'px';
    }
    if (!props.initTop) {
      state.initTop = atop + 'px';
    }
  };
  //暴露属性
  defineExpose({ state });
  
  //传递监听方法给子组件
  const provideData = () =>{
    return {
      'close':win_close
    }
  }
  provide('provideData',provideData);
  
  
  onBeforeMount(() => { });
  onMounted(() => {
    nextTick(() => {
      const body = document.querySelector('body');
      if (body.append) {
        body.append(_this.$el);
      } else {
        body.appendChild(_this.$el);
      }
      Initializer();
    });
  });
  onBeforeUpdate(() => { });
  onUpdated(() => { });
  </script>
  
  <style scoped rel="stylesheet/scss" lang="scss">
  .flex-row {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .flex-column {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
  }
  
  .modal {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0px;
    left: 0px;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: v-bind('maxzIndex');
  }
  
  /*-------窗口组件------*/
  .v-window-container {
    position: fixed;
    border: 0;
    /*1px solid lightgray;*/
    box-sizing: border-box;
    /*box-shadow: 1px 1px 5px gray;*/
    display: flex;
    flex-direction: column;
    border: 0.5px solid #409eff;
    background-color: #fff;
    z-index: v-bind('maxzIndex+1');
  }
  
  .v-window-title {
    height: 30px;
    //border-bottom: 0.5px solid #409EFF;
    user-select: none;
    //background-color: #409EFF;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    color: #fff;
  }
  
  .v-window-title:hover {
    cursor: move;
  }
  
  .v-window-btn {
    border: none;
    background: none;
    outline: none;
    color: #fff;
    cursor: pointer;
  }
  
  .v-window-body {
    flex: 1;
    position: relative;
  }
  
</style>
  