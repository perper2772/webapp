<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-10 14:40:14
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-24 13:18:19
 * @FilePath: \webapp\2.kernel\i-editor\src\components\exhibition\area\dateSelection.vue
 * @Description: 下拉框日期封装
-->
<template>
  <div>
    <el-form :model="props.data" label-width="auto">
      <el-form-item label="日期格式">
        <el-select v-model="props.data.format" placeholder="请选择需要添加的类型">
          <el-option v-for="item in state.options" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <datePanel :data="props.data" :visible="props.visible" @update="handleUpdate"></datePanel>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
  import { defineAsyncComponent, reactive, defineProps } from 'vue'
  import { IElement } from '../../../interface/IElementList' // 引入类型
  import { textdateInput, dateLayout } from '../../../dataset/constant/ElasticArea' // 引入数据
  // import datePanel from '../../popUpBox/datePanel.vue'
  const datePanel = defineAsyncComponent(() => import('../../popUpBox/datePanel.vue'))
  const props = defineProps({
    data: {
      type: Object as () => IElement,
      default: textdateInput,
    },
    visible: {
      type: Boolean,
      default: false,
    },
  })

  const state = reactive({
    options: dateLayout,
  })

  // 时间选择器改变数据后 更新数据
  const handleUpdate = (val: string) => {
    props.data.value = val
  }
</script>

<style scoped lang="scss">
  .popperDate {
    display: block !important; // 确保一直都显示
  }
</style>
