<template>
  <div class="drop-down">
    <el-table :data="tableData" border highlight-current-row class="table" @row-dblclick="rowDblclick">
      <el-table-column type="index" label="序号" align="center" />
      <el-table-column prop="name" label="名称" />
    </el-table>
    <div class="footer">
      <el-button @click="props.confirm?.('')">清除</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { clearInvalidStrArrSpaces } from '../../utils/clearInvalidSpaces'
  const props = defineProps({
    confirm: {
      type: Function,
    },
    option: {
      type: String,
      default: '',
    },
    value: {
      type: String,
      default: '',
    },
  })

  const tableData = computed(() => clearInvalidStrArrSpaces(props.option.split('\n')).map((i) => ({ name: i })))

  //处理表格双击事件并回调
  const rowDblclick = (row: any) => {
    props.confirm?.(row.name)
  }
</script>

<style scoped lang="scss">
  .drop-down {
    height: 100%;
    .footer {
      display: flex;
      justify-content: flex-end;
      margin-top: 10px;
    }
  }
</style>
