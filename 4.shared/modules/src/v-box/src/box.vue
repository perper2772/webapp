<template>
  <transition @before-leave="onClose" @after-leave="$emit('destroy')">
    <div ref="dragRef" class="v-box" :style="{ zIndex: customStyle.zIndex }">
      <div v-show="visible" :id="id" ref="messageRef" :class="['v-box', customClass]" :style="customStyle">
        <slot>
          <div class="menu" :class="{ menuMore: list.length > 1 }">
            <div class="btn">
              <v-icon :value="'iconfont#icon-yingyongguanli'" color="white" v-if="list.length > 1"></v-icon>
              <template v-else v-for="(item, index) in list">
                <el-tooltip class="box-item" :content="item.label">
                  <v-icon :value="item.icon || 'iconfont#icon-yingyongguanli'" color="white" @click="selectNode(item)"></v-icon>
                </el-tooltip>
              </template>
            </div>
            <span :style="{ '--i': index, '--rotate': list.length }" v-for="(item, index) in list" @click="selectNode(item)">
              <el-tooltip class="box-item" :content="item.label">
                <v-icon :value="item.icon || 'iconfont#icon-yingyongguanli'" color="white"></v-icon>
              </el-tooltip>
            </span>
          </div>
        </slot>
      </div>
    </div>
  </transition>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref, watch, defineAsyncComponent, markRaw, reactive, getCurrentInstance } from 'vue'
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

  // import { VWindow } from '../../v-window'

  const { Close } = TypeComponents

  defineOptions({
    name: 'vBox',
  })

  const indextatncs = getCurrentInstance()

  const props = defineProps(messageProps)

  const dragRef = ref()
  const draggable = computed(() => props.draggable)

  defineEmits(messageEmits)

  const { ns, zIndex } = useGlobalComponentSettings('vMessage')
  const { currentZIndex, nextZIndex } = zIndex
  // const { nextZIndex } = useZIndex()

  const state = reactive({
    component: null,
    dialogueVisible: false,
    item: null,
  })

  const messageRef = ref<HTMLDivElement>()
  const visible = ref(false)
  const height = ref(0)
  useDraggable(messageRef, dragRef, draggable)

  const lastOffset = computed(() => getLastOffset(props.id))
  const offset = computed(() => getOffsetOrSpace(props.id, props.offset) + lastOffset.value)

  const bottom = computed((): number => height.value + offset.value)
  const customStyle = computed<CSSProperties>(() => ({
    zIndex: currentZIndex.value,
    top: `${props.top}px`,
    right: `${props.right}px`,
    bottom: `${props.bottom}px`,
    left: `${props.left}px`,
  }))

  function close() {
    visible.value = false
  }

  function keydown({ code }: KeyboardEvent) {
    if (code === EVENT_CODE.esc) {
      // press esc to close the message
      // close()
    }
  }
  import microApp from '@micro-zoe/micro-app'
  import { color } from 'echarts'
  import {
    MA_SET_DATA,
    MA_SET_NAV,
    MA_WACTH_DATA,
    MA_SYNC_DATA,
    MA_INIT_ACTION,
    MA_WACTH_GLOBALSTORE,
  } from '@e-hit/shared--hooks/src/use-microapp'

  onMounted(() => {
    nextZIndex()
    visible.value = true
  })

  const selectNode = (item) => {
    // emits('click', node)
    if (item.path) {
      state.dialogueVisible = true

      window.microApp?.dispatch({ type: 'BOX', timep: new Date(), item })
    }

    state.item = item
    // setGlobalData只接受对象作为参数
  }

  function dataListener(data) {
    state.item?.fn && state.item?.fn(data)
  }

  /**
   * 绑定监听函数，监听函数只有在数据变化时才会触发
   * dataListener: 绑定函数
   * autoTrigger: 在初次绑定监听函数时如果有缓存数据，是否需要主动触发一次，默认为false
   * !!!重要说明: 因为子应用是异步渲染的，而基座发送数据是同步的，
   * 如果在子应用渲染结束前基座应用发送数据，则在绑定监听函数前数据已经发送，在初始化后不会触发绑定函数，
   * 但这个数据会放入缓存中，此时可以设置autoTrigger为true主动触发一次监听函数来获取数据。
   */
  // window.microApp.addDataListener(dataListener)

  window?.microApp?.addGlobalDataListener((data) => {
    state.item?.fn && state.item?.fn(data)
  })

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
