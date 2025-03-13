<template>
  <el-form-item label="后置标签取消边框">
    <el-switch v-model="module.options.noBackground" />
  </el-form-item>
  <el-form-item label="横线样式">
    <el-switch v-model="module.options.showLine" />
  </el-form-item>
  <el-form-item label="输入框类型">
    <v-select
      v-model="module.options.type"
      :options="[
        { label: '文本', value: 'text' },
        { label: '密码', value: 'password' },
        { label: '文本域', value: 'textarea' },
      ]"
      @change="clearFn"
      :clearable="false"
    />
  </el-form-item>
  <el-form-item label="是否显示密码" v-if="module.options.type === 'password'">
    <el-switch v-model="module.options.showPassword" active-color="#13ce66" inactive-color="#ff4949"></el-switch>
  </el-form-item>
  <el-form-item label="多行文本行数" v-if="module.options.type === 'textarea'">
    <el-input-number v-model.number="module.options.rows" :min="0" />
  </el-form-item>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  export default defineComponent({
    name: 'v_input_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const clearFn = () => {
        delete props.module.options.rows
        delete props.module.options.showPassword
      }

      return {
        clearFn,
        // ...toRefs(state),
      }
    },
  })
</script>
