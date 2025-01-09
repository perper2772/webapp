<template>
  <transition @before-leave="onClose" @after-leave="$emit('destroy')">
    <v-overlay v-show="visible" :mask="false" custom-mask-event :z-index="customStyle.zIndex">
      <div
        v-show="visible"
        :id="id"
        ref="messageRef"
        :class="['v-message', customClass]"
        :style="customStyle"
        role="alert"
        @mouseenter="clearTimer"
        @mouseleave="startTimer"
      >
        <slot>
          <template v-if="grouping">
            <div ref="dragRef" class="v-err-msg-header">
              提示
              <el-icon v-if="showClose" @click.stop="close">
                <Close />
              </el-icon>
            </div>
            <div class="v-err-msg-box">
              <div class="v-err-msg-info">
                <div class="v-err-msg-info-item" v-for="(item, index) in messageList">
                  <span class="v-err-msg-txt"> {{ index + 1 }}： {{ item.msg }}</span>
                  <span v-if="item.expand"> {{ item.info }}</span>
                  <span v-else>
                    <span class="v-msg-detail" @click.stop="item.expand = true">查看详情</span>
                  </span>
                </div>
              </div>
              <div class="v-err-msg-footer">
                <div @click.stop="onClearMsg">清空</div>
              </div>
              <div class="v-window-resizable" @pointerdown="MakeResizable"></div>
            </div>
          </template>
          <template v-else>
            <div v-if="!dangerouslyUseHTMLString"> {{ message }} </div>
            <p v-else v-html="message" />
          </template>
        </slot>
      </div>
    </v-overlay>
  </transition>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref, watch } from 'vue'
  import { useEventListener, useResizeObserver, useTimeoutFn } from '@vueuse/core'
  import { TypeComponents, TypeComponentsMap } from '@e-hit/shared--utils'
  import { EVENT_CODE } from '@e-hit/shared--constants'
  import { messageEmits, messageProps } from './message'
  import { getLastOffset, getOffsetOrSpace } from './instance'
  import type { CSSProperties } from 'vue'
  import '../style/css.scss'
  import { useGlobalComponentSettings } from '../../config-provider'
  import { ElIcon } from 'element-plus'
  import { useDraggable } from '@e-hit/shared--hooks'
  import { VOverlay } from '../../overlay'

  const { Close } = TypeComponents

  defineOptions({
    name: 'vMessage',
  })

  const props = defineProps(messageProps)

  const dragRef = ref()
  const draggable = computed(() => props.draggable)

  defineEmits(messageEmits)

  const { ns, zIndex } = useGlobalComponentSettings('vMessage')
  const { currentZIndex, nextZIndex } = zIndex
  // const { nextZIndex } = useZIndex()

  const messageRef = ref<HTMLDivElement>()
  const visible = ref(false)
  const height = ref(0)
  useDraggable(messageRef, dragRef, draggable)

  let stopTimer: (() => void) | undefined = undefined

  const lastOffset = computed(() => getLastOffset(props.id))
  const offset = computed(() => getOffsetOrSpace(props.id, props.offset) + lastOffset.value)

  const bottom = computed((): number => height.value + offset.value)
  const customStyle = computed<CSSProperties>(() => ({
    marginTop: `${offset.value}px`,
    zIndex: currentZIndex.value,
  }))

  function startTimer() {
    if (props.duration === 0) return
    ;({ stop: stopTimer } = useTimeoutFn(() => {
      close()
    }, props.duration))
  }

  function clearTimer() {
    stopTimer?.()
  }

  function close() {
    visible.value = false
  }

  function keydown({ code }: KeyboardEvent) {
    if (code === EVENT_CODE.esc) {
      // press esc to close the message
      close()
    }
  }

  onMounted(() => {
    startTimer()
    nextZIndex()
    visible.value = true
  })

  watch(
    () => props.repeatNum,
    () => {
      clearTimer()
      startTimer()
    }
  )

  const MakeResizable = (e: any) => {
    var eve = e || window.event
    var pointerId = e.pointerId
    const dragbar = e.target
    const CtlEl: any = messageRef.value
    if (typeof dragbar.setPointerCapture != 'undefined') {
      //SetCapture捕捉鼠标到指定的元素
      //dragAry.setCapture();
      dragbar.setPointerCapture(pointerId)
    }
    if (typeof dragbar.setPointerCapture != 'undefined') {
      //SetCapture捕捉鼠标到指定的元素
      //dragAry.setCapture();
      dragbar.setPointerCapture(pointerId)
    }
    let ElPos = {
      __point_s_x__: e.clientX, //点击鼠标时储存x轴
      __point_s_y__: e.clientY, //点击鼠标时储存y轴
      __e_rect_x__: CtlEl.offsetLeft,
      __e_rect_y__: CtlEl.offsetTop,
      __e_rect_w__: CtlEl.offsetWidth,
      __e_rect_h__: CtlEl.offsetHeight,
    }
    document.onmousemove = function (e) {
      var e = e || window.event
      if (e.preventDefault) {
        e.preventDefault()
      }
      const CtlEl: any = messageRef.value
      var iE = e
      if (iE.clientY == 0) {
        //向左移动
        messageRef.value!.style.width = ElPos.__e_rect_w__ + (iE.clientX - ElPos.__point_s_x__) + 'px'
      } else if (iE.clientX == 0) {
        //向右移动
        messageRef.value!.style.height = ElPos.__e_rect_h__ + (iE.clientY - ElPos.__point_s_y__) + 'px'
      } else if (iE.clientY != 0 && iE.clientX != 0) {
        //同时移动
        messageRef.value!.style.width = ElPos.__e_rect_w__ + (iE.clientX - ElPos.__point_s_x__) + 'px'
        messageRef.value!.style.height = ElPos.__e_rect_h__ + (iE.clientY - ElPos.__point_s_y__) + 'px'
      }
      // if (typeof props.onresize == 'function') {
      //   props.onresize(CtlEl.offsetWidth, CtlEl.offsetHeight)
      // }
    }
    document.onmouseup = function (e) {
      //当鼠标弹起来的时候不再移动
      this.onmousemove = null
      //修复低版本ie bug
      if (typeof dragbar.releasePointerCapture != 'undefined') {
        dragbar.releasePointerCapture(pointerId)
      }
    }
  }

  useEventListener(document, 'keydown', keydown)

  useResizeObserver(messageRef, () => {
    height.value = messageRef.value!.getBoundingClientRect().height
  })

  defineExpose({
    visible,
    bottom,
    close,
  })
</script>
