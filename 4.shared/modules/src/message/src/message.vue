<template>
  <transition @before-leave="onClose" @after-leave="$emit('destroy')">
    <v-overlay v-show="visible" :mask="false" custom-mask-event :z-index="customStyle.zIndex">
      <div class="v-overlay-dialog">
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
              </div>
            </template>

            <template v-else>
              <div v-if="!dangerouslyUseHTMLString"> {{ message }} </div>
              <!-- Caution here, message could've been compromised, never use user's input as message -->
              <p v-else v-html="message" />
            </template>
          </slot>
        </div>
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
  const width = ref(0)
  useDraggable(messageRef, dragRef, draggable)

  let stopTimer: (() => void) | undefined = undefined

  const lastOffset = computed(() => getLastOffset(props.id))
  const offset = computed(() => getOffsetOrSpace(props.id, props.offset) + lastOffset.value)

  const bottom = computed((): number => height.value + offset.value)
  const customStyle = computed<CSSProperties>(() => ({
    top: `${offset.value}px`,
    left: `calc(50% + ${width.value / 2})`,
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

  useEventListener(document, 'keydown', keydown)

  useResizeObserver(messageRef, () => {
    height.value = messageRef.value!.getBoundingClientRect().height
    width.value = messageRef.value!.getBoundingClientRect().width
  })

  defineExpose({
    visible,
    bottom,
    close,
  })
</script>
