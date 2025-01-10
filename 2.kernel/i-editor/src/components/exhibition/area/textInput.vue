<template>
  <div>
    <el-form :model="props.data" label-width="auto" style="max-width: 600px">
      <el-form-item label="默认值">
        <el-input v-model="props.data.default" />
      </el-form-item>
      <el-form-item label="类型">
        <el-select v-model="props.data.TextInputType" placeholder="请选择需要添加的类型">
          <el-option v-for="item in state.options" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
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
