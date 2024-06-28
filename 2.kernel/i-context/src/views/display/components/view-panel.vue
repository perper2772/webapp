<template>
  <div
    ref="panel"
    @click="clickEvent($event)"
    @dblclick="doubleClickEvent($event)"
    v-outside-click="outsideClickEvent"
    vmt="panel"
    :class="[classObj,props.class]"
    :id="state.panel.i"
    :data-key="'view_panel_' + state.panel.i"
    :data-x="state.panel.x"
    :data-y="state.panel.y"
    :data-w="state.panel.w"
    :data-h="state.panel.h"
    :data-index="state.index"
    :style="[
      {
        left: state.panel.x,
        top: state.panel.y,
        width: state.panel.w,
        height: state.panel.h
      },
      { zIndex: props.zIndex },
      props.style
    ]"
  >
  <slot></slot>
   
  </div>
</template>

<script setup>
  import {
    inject,
    ref,
    toRefs,
    reactive,
    computed,
    getCurrentInstance,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch,
    nextTick
  } from 'vue'
  import elementResizeDetectorMaker from 'element-resize-detector'
  import { getControlPosition,getPixelPosition} from '../scripts/view-utils.js'
  import interact from 'interactjs'
  import { dom } from '@e-hci/shared--utils'

  import { useEventBus,useTheme } from '@e-hci/shared--hooks'
  const { $EventBus } = useEventBus()
  const {theme} =useTheme();

  const props = defineProps({
    data: {
      type: Object,
      default: function () {
        return {}
      }
    },
    style: {
      type: Object,
      default: function () {
        return {}
      }
    },
    class: {
      type: String,
      default: function () {
        return ''
      }
    },
    zIndex: {
      type: [String, Number],
      default: function () {
        return ''
      }
    },
    renderType: {
      type: [String],
      default: function () {
        return ''
      }
    }
  })
  let erd = null;
  let resizeObserver = null;
  const state = reactive({
    panel: props.data, //原始数据
    index: props.zIndex,
    useCssTransforms: true,
    useStyleCursor:true,
    visible: false,
    dragEventSet: false,
    resizeEventSet: false,
    isDragging: false,
    dragging: null,
    isResizing: false,
    resizing: null,
    lastX: NaN,
    lastY: NaN,
    lastW: NaN,
    lastH: NaN
  })
  const panel = ref(null)

  watch(
    () => props.data,
    (newVal, oldVal) => {
      state.panel = newVal 
    },
    { deep: true }
  )
  const classObj = computed(() => {
    return {
      'view-panel': true,
      'view-disable-userselect': state.isDragging,
      'view-panel-normal': (!state.visible)&&(props.renderType=='D'),
      'view-panel-auxiliary': (state.visible)&&(props.renderType=='D'),
      'view-panel-render': (props.renderType=='V'),
      'cssTransforms':state.useCssTransforms
    }
  })

  let interactObj = null

  const makeDraggable = function (draggable) {
    if (interactObj === null || interactObj === undefined) {
      interactObj = interact(panel.value)
      if (!state.useStyleCursor) {
          interactObj.styleCursor(false);
      }
    }
    if (draggable) {
      const opts = {
        inertia: true, // 开启惯性移动如果该元素被甩出
        // 是否保持 dom 元素在其父 dom 中
        modifiers: [
          interact.modifiers.restrictRect({
            //restriction: 'parent',
            //endOnly: false
          })
        ],
        autoScroll: true
      }
      interactObj.draggable(opts)
      if (!state.dragEventSet) {
        state.dragEventSet = true
        interactObj.on('dragstart dragmove dragend', function (event) {
          handleDrag(event)
        })
      }
    } else {
      interactObj.draggable({
        enabled: false
      })
    }
  }

  const handleDrag = function (event) {
    if (state.isResizing) return
    const position = getControlPosition(event)
    if (position === null) return
    const { x, y , w, h} = position
    let pos = { x: 0, y: 0 }
    switch (event.type) {
      case 'dragstart': {
        pos = getControlPosition(event)
        state.dragging = pos
        state.isDragging = true
        break
      }
      case 'dragend': {
        if (!state.isDragging) return
        pos = getControlPosition(event)
        state.dragging = null
        state.isDragging = false
        break
      }
      case 'dragmove': {
        //const offsetParent = event.target.offsetParent;
        //const coreEvent = createCoreData(state.lastX, state.lastY, x, y);
        pos.x = state.dragging.x + event.dx //coreEvent.deltaX - offsetParent.scrollLeft;
        pos.y = state.dragging.y + event.dy //coreEvent.deltaY - offsetParent.scrollTop;
        state.dragging = pos
        break
      }
    }
    state.lastX = x
    state.lastY = y
    //通过父组件改变数据
    $EventBus.emit("dragEvent",{eventType:event.type,i:state.panel.i,x:pos.x,y:pos.y});
  }

  const makeResizable = function (resizable) {
    if (interactObj === null || interactObj === undefined) {
      interactObj = interact(panel.value)
      if (!state.useStyleCursor) {
          interactObj.styleCursor(false);
      }
    }
    if (resizable) {
      const opts = {
        edges: {
          left: false,
          right: '.resize-trigger-bottom-right',
          bottom: '.resize-trigger-bottom-right',
          top: false
        },
        modifiers: [
          interact.modifiers.restrictEdges({
            //outer: 'parent'
          }),
          interact.modifiers.restrictSize({
            min: { width: 10, height: 10 }
          })
        ],
        inertia: true
      }
      interactObj.resizable(opts)
      if (!state.resizeEventSet) {
        state.resizeEventSet = true
        interactObj.on('resizestart resizemove resizeend', function (event) {
          handleResize(event)
        })
      }
    } else {
      interactObj.resizable({
        enabled: false
      })
    }
  }

  const handleResize = function (event) {
    const position = getControlPosition(event)
    if (position == null) return
    const { x, y , w, h} = position
    const newSize = { w: 0, h: 0 }
    let pos = { w: 0, h: 0 }
    switch (event.type) {
      case 'resizestart': {
        pos = getControlPosition(event)
        state.resizing = pos
        state.isResizing = true
        break
      }
      case 'resizemove': {
        //pos = getControlPosition(event)
        pos.w = state.resizing.w + event.dx
        pos.h = state.resizing.h + event.dy
        state.resizing = pos
        break
      }
      case 'resizeend': {
        pos = getControlPosition(event)
        state.resizing = null
        state.isResizing = false
        break
      }
    }
    state.lastW = w
    state.lastH = h
    //通过父组件改变数据
    $EventBus.emit("resizeEvent",{eventType:event.type,i:state.panel.i,w:pos.w,h:pos.h});
  }

  const clickEvent = function (event) {
    if (props.renderType == 'D') {
      $EventBus.emit('panelClick', state.panel)
    }
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  const doubleClickEvent = function (event) {
    if (props.renderType == 'D') {
      $EventBus.emit('panelDoubleClick', state.panel)
    }
    event.preventDefault()
    event.stopPropagation()
    return false
  }
  //一定要用具名函数定义
  const panelClickHandler = function (panel) {
    if (props.renderType == 'D') {
      if (panel.i == state.panel.i) {
        makeAuxiliary(true)
      } else {
        makeAuxiliary(false)
      }
    }
  }
  //内部部选择panel
  $EventBus.on('panelClick', panelClickHandler)
  //提供外部选择panel
  const panelSelectHandler = function (panel) {
    if (props.renderType == 'D') {
      if (panel && panel.i == state.panel.i) {
        makeAuxiliary(true)
      } else {
        makeAuxiliary(false)
      }
    }
  }
  $EventBus.on('panelSelect', panelSelectHandler)

  const outsideClickEvent = function () {
    makeAuxiliary(false)
    //event.preventDefault()
    //event.stopPropagation()
    //return false
  }

  //选中处理
  const makeAuxiliary = function (visible) {
    const panelDom = panel.value
    if (!panelDom) {
      return
    }
    state.visible = visible
    if (visible) {
      const base64Image =
        'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNjM5MDI5MzY1MjY1IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjQ5NjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxkZWZzPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+PC9zdHlsZT48L2RlZnM+PHBhdGggZD0iTTkzOC42NjY2NjcgOTM4LjY2NjY2NyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA4NTMuMzMzMzMzIDkzOC42NjY2NjcgODUzLjMzMzMzMyA5MzguNjY2NjY3IDkzOC42NjY2NjdNOTM4LjY2NjY2NyA3NjggODUzLjMzMzMzMyA3NjggODUzLjMzMzMzMyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA5MzguNjY2NjY3IDc2OE03NjggOTM4LjY2NjY2NyA2ODIuNjY2NjY3IDkzOC42NjY2NjcgNjgyLjY2NjY2NyA4NTMuMzMzMzMzIDc2OCA4NTMuMzMzMzMzIDc2OCA5MzguNjY2NjY3TTc2OCA3NjggNjgyLjY2NjY2NyA3NjggNjgyLjY2NjY2NyA2ODIuNjY2NjY3IDc2OCA2ODIuNjY2NjY3IDc2OCA3NjhNNTk3LjMzMzMzMyA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDUxMiA4NTMuMzMzMzMzIDU5Ny4zMzMzMzMgODUzLjMzMzMzMyA1OTcuMzMzMzMzIDkzOC42NjY2NjdNOTM4LjY2NjY2NyA1OTcuMzMzMzMzIDg1My4zMzMzMzMgNTk3LjMzMzMzMyA4NTMuMzMzMzMzIDUxMiA5MzguNjY2NjY3IDUxMiA5MzguNjY2NjY3IDU5Ny4zMzMzMzNaIiBwLWlkPSI0OTYzIiBmaWxsPSIjNDA5RUZGIj48L3BhdGg+PC9zdmc+'
      const defStyle = {
        position: 'absolute',
        width: '10px',
        height: '10px',
        bottom: '0',
        right: '0',
        backgroundImage: `url('${base64Image}')`,
        backgroundPositionX: '0%',
        backgroundPositionY: '0%',
        backgroundRepeat: 'repeat',
        backgroundOrigin: 'padding-box',
        backgroundPosition: '100% 100%',
        padding: '0 0px 0px 0',
        cursor: 'se-resize',
        color: 'aqua',
        zIndex: dom.getMaxZIndex()
      }
      const triggerAry = [
        {
          clzss: ['resize-trigger', 'resize-trigger-bottom-right'],
          style: { ...defStyle, ...{ cursor: 'nw-resize' } }
        }
      ]
      triggerAry.forEach(function (trigger) {
        const el = generateEl('span', trigger.clzss, trigger.style)
        panelDom.appendChild(el)
      })
    } else {
      destroyEl(panelDom, [], ['resize-trigger'])
    }
    makeDraggable(visible)
    makeResizable(visible)
  }
  const generateEl = function (type, clzssAry, styleObj) {
    const el = document.createElement(type)
    //设置class
    clzssAry.forEach(function (clzss) {
      el.classList.add(clzss)
    })
    //设置样式
    Object.keys(styleObj).forEach((prop) => {
      el.style[prop] = styleObj[prop]
    })
    return el
  }
  const destroyEl = function (parentEl, idAry, clzssAry) {
    if (!parentEl) {
      return
    }
    idAry.forEach(function (id) {
      const elements = parentEl.querySelectorAll('#' + id)
      // 遍历并移除这些元素
      elements.forEach(function (element) {
        element.parentNode.removeChild(element)
      })
    })
    clzssAry.forEach(function (clzss) {
      const elements = parentEl.querySelectorAll('.' + clzss)
      // 遍历并移除这些元素
      elements.forEach(function (element) {
        element.parentNode.removeChild(element)
      })
    })
  }
  const setRect=function(){
    state.panel.rect=getPixelPosition(panel.value);
  }

  /*
  const theme = computed(() => {
    return getMaxZIndex();
  });
  */

  defineExpose({
    state,
    panel
  })

  onMounted(() => {
    nextTick(function () {
      if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(entries => {
                entries.forEach(entry => {
                    setRect();
                });
            });
            resizeObserver.observe(panel.value);
        }else{
           
            erd = elementResizeDetectorMaker({
                strategy: "scroll",
                callOnAdd: false,
            });
            erd.listenTo(panel.value, function (el) {
                //const { offsetWidth, offsetHeight } = el;
                setRect();
            });
        }
        setRect();
    }); 
  })
  onBeforeUnmount(() => {
    //取消订阅
    $EventBus.off('panelClick', panelClickHandler)
    $EventBus.off('panelSelect', panelSelectHandler)
    if (erd) {
        erd.uninstall(panel.value);
     }
     if (resizeObserver) {
        resizeObserver.disconnect();
    }
  })
</script>
<style scoped lang="scss">
  .view-panel {
    position: absolute;
    display: inline-btrigger;
    transform: translate(0px, 0px);
    transition: background-color 0.3s;
    //border: 0.8px dashed #1960ff;
    border-radius: 0px;
    word-break: break-all;
    user-select: none;
    //box-sizing: border-box;
    touch-action: none;
    transition: all 200ms ease;
    transition-property: left, top, right;
  }
  .view-panel.no-touch {
        -ms-touch-action: none;
        touch-action: none;
  }
  .view-panel.cssTransforms {
        transition-property: transform;
        left: 0;
        right: auto;
  }
  .view-panel-normal {
    border: 1px dashed #1960ff;
  }
  .view-panel-auxiliary {
    border: 1px dashed red;
  }
  .view-disable-userselect {
    user-select: none;
  }
  .view-panel-border{
    border: 0.5px solid v-bind('theme.color');
  }
</style>
