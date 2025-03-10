<template>
  <el-form-item label="表格列设置">
    <el-button type="primary" @click="handleInsertColumns">添加列</el-button>
    <Draggable
      tag="ul"
      item-key="index"
      ghostClass="ghost"
      handle=".drag-item"
      :group="{ name: 'columns' }"
      :list="module.options.columns"
    >
      <template #item="{ element, index }">
        <div style="display: flex; align-items: center; margin-bottom: 5px">
          <SvgIcon style="margin: 0 5px; cursor: move" iconClass="RemoveFilled" className="drag-item" />
          <el-input v-model="element.prop" />
          <el-input v-model="element.label" />
          <el-input v-model.number="element.width" placeholder="列宽" />
          <SvgIcon iconClass="delete" @click="handleColumnsRemove(index)"></SvgIcon>
        </div>
      </template>
    </Draggable>
  </el-form-item>
  <el-form-item label="操作列是否展示">
    <el-checkbox-group v-model="module.options.operate">
      <el-checkbox label="保存" value="S" />
      <el-checkbox label="编辑" value="E" />
      <el-checkbox label="删除" value="D" />
    </el-checkbox-group>
  </el-form-item>
  <el-form-item label="表单选中数据回显值">
    <div style="display: flex">
      <el-input v-model.number="module.options.fields[0]" />
      <el-input v-model.number="module.options.fields[1]" />
    </div>
  </el-form-item>
  <el-form-item label="数据源">
    <div>JSON数据格式： <span style="color: cadetblue"> [{"prop": "数据1","prop": "数据二"}]</span></div>
    <v-codemirror
      :codeStyle="{ width: '100%', height: '110px', marginTop: '6px' }"
      v-model="module.options.defaultValue"
      dark
      language="json"
    />
  </el-form-item>
  <el-form-item label="是否分页">
    <el-radio-group v-model="module.options.pagination">
      <el-radio-button :value="false">否</el-radio-button>
      <el-radio-button :value="true">是</el-radio-button>
    </el-radio-group>
  </el-form-item>
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref } from 'vue'
  import Draggable from 'vuedraggable'
  import SvgIcon from '../components/SvgIcon.vue'

  export default defineComponent({
    name: 'v_combogrid_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      Draggable,
      SvgIcon,
    },
    setup(props, context) {
      const scriptVisible = ref(false)
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const handleColumnsRemove = (index: number) => {
        if (_this.module.type === 'grid') {
          _this.module.options.columns.splice(index, 1)
        } else {
          _this.module.options.columns.splice(index, 1)
        }
      }

      const handleInsertColumns = () => {
        const index = _this.module.options.columns.length + 1
        console.log(`output->_this`, _this)
        _this.module.options.columns.push({
          prop: `prop${index}`,
          label: `label${index}`,
        })
      }

      const handleInsertOption = () => {
        const index = _this.module.options.data.length + 1
        _this.module.options.data.push({
          label: `label${index}`,
          value: `value${index}`,
        })
      }
      const handleInparameterOption = () => {
        const index = _this.module.options.requestArgs.length + 1
        _this.module.options.requestArgs.push({
          label: `label${index}`,
          value: `value${index}`,
        })
      }

      const handleOptionsRemove = (index: number) => {
        if (_this.module.type === 'grid') {
          _this.module.options.data.splice(index, 1)
        } else {
          _this.module.options.data.splice(index, 1)
        }
      }
      const handleInparameterRemove = (index: number) => {
        _this.module.options.requestArgs.splice(index, 1)
      }

      return {
        scriptVisible,
        handleColumnsRemove,
        handleInsertColumns,
        handleOptionsRemove,
        handleInsertOption,
        handleInparameterRemove,
        handleInparameterOption,
      }
    },
  })
</script>
