<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-10 10:01:55
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-10 18:21:38
 * @FilePath: \webapp\2.kernel\i-editor\src\components\exhibition\area\textInput.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <el-form :model="props.data" label-width="auto" style="max-width: 600px">
      <el-form-item label="默认值">
        <el-input v-model="props.data.default" />
      </el-form-item>
      <el-form-item label="描述值">
        <el-input v-model="props.data.description" />
      </el-form-item>
      <el-form-item label="类型">
        <el-radio-group v-model="props.data.TextInputType">
          <el-radio v-for="item in state.options" :key="item.value" :value="item.value" size="large">{{ item.label }}</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, Ref, ref, watch, defineAsyncComponent, reactive, defineProps } from 'vue'
  import { ITextInput } from '../../../interface/IPopupData' // 引入类型
  import { textInput, textInputOptions } from '../../../dataset/constant/ElasticArea' // 引入数据
  const props = defineProps({
    data: {
      type: Object as () => ITextInput,
      default: textInput,
    },
  })
  const state = reactive({
    options: textInputOptions,
  })
</script>

<style scoped lang="scss"></style>
