<template>
  <h3>事件</h3>
  <el-button
    @click="dialogVisible = true"
    :style="{
      width: '100%',
      color: hasEvent ? 'var(--theme-color)' : '',
      border: hasEvent ? '1px dashed var(--theme-color)' : '',
      'margin-Bottom': '16px',
    }"
  >
    事件 {{ hasEvent ? Object.keys(module.options.event)?.length : '' }}
  </el-button>

  <eventDialogue v-if="dialogVisible" v-model="dialogVisible" :module="module" @done="onSaveM" />
</template>

<script>
  import { defineComponent, getCurrentInstance, toRefs, reactive, computed } from 'vue'
  import CodeEditor from './CodeEditor.vue'
  import SvgIcon from './SvgIcon.vue'
  import eventDialogue from './eventDialogue.vue'

  export default defineComponent({
    name: 'eventList',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      CodeEditor,
      SvgIcon,
      eventDialogue,
    },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy
      const state = reactive({
        eventName: '',
        activeIndex: null,
        dialogVisible: false,
        loading: false,
        settconfig: [],
      })

      const onSaveM = (config) => {
        _this.module.options.event = config
      }

      const hasEvent = computed(() => _this.module.options.event && Object.keys(_this.module.options.event)?.length > 0) || false

      return {
        ...toRefs(state),
        onSaveM,
        hasEvent,
      }
    },
  })
</script>
