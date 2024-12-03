<template>
  <el-form-item label="校验类型">
    <el-select v-model="module.options.rules.type">
      <el-option value="string">字符串</el-option>
      <el-option value="number">数字</el-option>
      <el-option value="boolean">布尔值</el-option>
      <el-option value="method">方法</el-option>
      <el-option value="regexp">正则表达式</el-option>
      <el-option value="integer">整数</el-option>
      <el-option value="float">浮点数</el-option>
      <el-option value="array">数组</el-option>
      <el-option value="object">对象</el-option>
      <el-option value="enum">枚举</el-option>
      <el-option value="date">日期</el-option>
      <el-option value="url">URL地址</el-option>
      <el-option value="hex">十六进制</el-option>
      <el-option value="email">邮箱地址</el-option>
      <el-option value="any">任意类型</el-option>
    </el-select>
  </el-form-item>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  import merge from 'deepmerge'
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
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
      }

      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(_this.module.options, initConfig) //Object.assign(_this.options,_this.module.options)
        }
      }
      Initializer()

      return {
        // ...toRefs(state),
      }
    },
  })
</script>
