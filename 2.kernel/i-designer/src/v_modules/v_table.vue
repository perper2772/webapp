<template>
  <v-table :columns="module.options.columns" :data="valueData" @modify="modify" @save="save" @remove="remove">
    <el-table-column label="操作" fixed="right" v-if="module.options.operate" :width="module.options.operate.length * 50">
      <template #default="scope">
        <el-button link type="primary" @click="save(scope)" v-if="module.options.operate.includes('S') && scope.row.edit">
          保存
        </el-button>
        <el-button link type="primary" @click="modify(scope)" v-if="module.options.operate.includes('E') && !scope.row.edit">
          编辑
        </el-button>
        <el-button link type="danger" @click="remove(scope)" v-if="module.options.operate.includes('D')">删除</el-button>
      </template>
    </el-table-column>
  </v-table>
</template>

<script>
  import { computed, defineComponent, getCurrentInstance, inject } from 'vue'
  export default defineComponent({
    name: 'v_table',
    props: {
      module: {
        type: Object,
        default: null,
      },
      model: {
        type: Object,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      // 表格数据值
      const valueData = computed({
        get() {
          return (
            (props.model[props.module.model] &&
              typeof props.model[props.module.model] === 'string' &&
              JSON.parse(props.model[props.module.model])) ||
            []
          )
        },
        set(value) {
          props.model[props.module.model] = value
        },
      })

      const operate = props.module.options.operate || []
      const modify = (scope) => {
        props.model[props.module.model][scope.$index].edit = true
      }
      const save = (scope) => {
        delete props.model[props.module.model][scope.$index].edit
      }
      const remove = (scope) => {
        props.model[props.module.model].splice(scope.$index, 1)
      }

      return {
        operate,
        modify,
        save,
        remove,
        valueData,
      }
    },
  })
</script>
