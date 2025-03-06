<template>
  <template v-if="isShow">
    <el-form-item label="标签对齐方式">
      <el-radio-group v-model="module.config.labelPosition">
        <el-radio-button value="left">左对齐</el-radio-button>
        <el-radio-button value="right">右对齐</el-radio-button>
        <el-radio-button value="top">顶部对齐</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="组件尺寸">
      <el-radio-group v-model="module.config.size">
        <el-radio-button value="large">大</el-radio-button>
        <el-radio-button value="default">默认</el-radio-button>
        <el-radio-button value="small">小</el-radio-button>
      </el-radio-group>
    </el-form-item>

    <el-form-item label="标签宽度">
      <el-input-number v-model.number="module.config.labelWidth" :min="0" />
    </el-form-item>

    <el-form-item label="弹窗框宽度">
      <el-input v-model="module.config.floatWidth" />
    </el-form-item>
    <el-form-item label="是否显示表单提交按钮">
      <el-switch v-model="module.config.isShowSubmitBtn" active-color="#13ce66" inactive-color="#ff4949"></el-switch>
    </el-form-item>

    <eventList :module="module" />
  </template>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  import eventList from '../components/eventList.vue'
  import { basicDialogueEvent, basicFormConfig } from '../config'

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

      // 设置弹框事件列表
      props.module.options.eventList = basicDialogueEvent
      // 设置基础表单配置
      props.module.config = props.module.config || {
        ...basicFormConfig,
      }

      return {
        isShow,
        // ...toRefs(state),
      }
    },
  })
</script>
