<template>
  <transition @before-leave="onClose" @after-leave="$emit('destroy')">
    <div ref="dragRef" class="v-box" :style="{ zIndex: customStyle.zIndex }">
      <div v-show="visible" :id="id" ref="messageRef" :class="['v-box', customClass]" :style="customStyle" role="alert">
        <slot>
          <div class="menu">
            <div class="btn"><i class="iconfont icon-jiahao"></i></div>
            <span :style="{ '--i': index, '--rotate': list.length }" v-for="(item, index) in list" @click="selectNode(item)">
              <el-tooltip class="box-item" :content="item.label">
                <v-icon :value="'el#Lock'" color="white"></v-icon>
              </el-tooltip>
            </span>
          </div>
        </slot>
      </div>
    </div>
  </transition>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref, watch } from 'vue'
  import { useEventListener, useResizeObserver, useTimeoutFn } from '@vueuse/core'
  import { TypeComponents } from '@e-hit/shared--utils'
  import { EVENT_CODE } from '@e-hit/shared--constants'
  import { messageEmits, messageProps } from './box'
  import { getLastOffset, getOffsetOrSpace } from './instance'
  import type { CSSProperties } from 'vue'
  import '../style/css.scss'
  import { useGlobalComponentSettings } from '../../config-provider'
  import { useDraggable } from '@e-hit/shared--hooks'
  import { VIcon } from '../../v-icon'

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
    zIndex: currentZIndex.value,
  }))

  function startTimer() {
    if (props.duration === 0) return
    ;({ stop: stopTimer } = useTimeoutFn(() => {
      close()
    }, props.duration))
  }

  function clearTimer() {
    // stopTimer?.()
  }

  function close() {
    visible.value = false
  }

  function keydown({ code }: KeyboardEvent) {
    if (code === EVENT_CODE.esc) {
      // press esc to close the message
      // close()
    }
  }

  onMounted(() => {
    nextZIndex()
    visible.value = true
  })

  watch(
    () => props.repeatNum,
    () => {
      // clearTimer()
    }
  )

  const selectNode = (item) => {
    // emits('click', node)
    item.fn && item.fn()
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
