<template>
  <template v-if="isShow">
    <el-form-item label="弹窗框宽度">
      <el-input v-model="module.options.floatWidth" />
    </el-form-item>
    <el-form-item label="是否显示表单提交按钮">
      <el-switch v-model="module.options.isShowSubmitBtn" active-color="#13ce66" inactive-color="#ff4949"></el-switch>
    </el-form-item>

    <eventList :module="module" />
  </template>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  import eventList from '../components/eventList.vue'
  import { basicDialogueEvent } from '../config'

  export default defineComponent({
    name: 'v_dialogue_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      eventList,
    },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const isShow = computed(() => {
        return props.module.type === 'v_dialogue'
      })

      props.module.options.eventList = basicDialogueEvent

      return {
        isShow,
        // ...toRefs(state),
      }
    },
  })
</script>
