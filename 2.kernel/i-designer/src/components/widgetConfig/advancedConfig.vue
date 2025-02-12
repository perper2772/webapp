<template>
  <div>
    <h3>高级配置</h3>
    <!-- <div>
      <div style="margin-bottom: 6px">数据联动</div>
      <div>
        <el-button
          @click="openDialogue('$data')"
          :style="{
            width: '100%',
            color: module.options.$data?.group.length ? 'var(--theme-color)' : '',
            border: module.options.$data?.group.length ? '1px dashed var(--theme-color)' : '',
            'margin-Bottom': '16px',
          }"
        >
          数据条件设置 {{ module.options.$data?.group.length }}</el-button
        >
      </div>
    </div> -->
    <div>
      <div style="margin-bottom: 6px">必填条件</div>
      <div>
        <el-button
          @click="openDialogue('$required')"
          :style="{
            width: '100%',
            color: module.options.$required?.group.length ? 'var(--theme-color)' : '',
            border: module.options.$required?.group.length ? '1px dashed var(--theme-color)' : '',
            'margin-Bottom': '16px',
          }"
        >
          必填条件设置 {{ module.options.$required?.group.length }}</el-button
        >
      </div>
    </div>

    <div>
      <div style="margin-bottom: 6px">隐藏条件</div>
      <div>
        <el-button
          @click="openDialogue('hidden')"
          :style="{
            width: '100%',
            color: module.options.hidden?.group.length ? 'var(--theme-color)' : '',
            border: module.options.hidden?.group.length ? '1px dashed var(--theme-color)' : '',
            'margin-Bottom': '16px',
          }"
        >
          隐藏条件设置 {{ module.options.hidden?.group.length }}</el-button
        >
      </div>
    </div>
  </div>

  <statusConfig v-if="dialogVisible" v-model="dialogVisible" :module="module" :configType="configType" :list="list" />
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref, computed, toRefs, reactive } from 'vue'
  import statusConfig from './statusConfig.vue'

  // import elmFormCreate from '../index';

  // const FormCreate = elmFormCreate();

  // console.log(`output->FormCreate`,FormCreate)

  export default defineComponent({
    name: 'basicConfig',
    props: {
      module: {
        type: Object,
        default: null,
      },
      list: Array,
    },
    components: { statusConfig },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const configType = ref('')
      const _this = proxy

      const hasKey = (key: string) => Object.keys(_this.module.options).includes(key)
      const state = reactive({
        eventName: '',
        dialogVisible: false,
      })

      const openDialogue = (typeValue: string) => {
        configType.value = typeValue
        state.dialogVisible = true
      }

      return {
        hasKey,
        openDialogue,
        configType,
        ...toRefs(state),
      }
    },
  })
</script>
