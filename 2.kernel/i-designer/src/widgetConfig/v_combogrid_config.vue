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
  <el-form-item label="表单选中数据回显值">
    <div style="display: flex">
      <el-input v-model.number="module.options.fields[0]" />
      <el-input v-model.number="module.options.fields[1]" />
    </div>
  </el-form-item>

  <el-form-item label="选项">
    <el-radio-group v-model="module.options.remote">
      <el-radio-button :value="false">静态数据</el-radio-button>
      <el-radio-button :value="true">远端数据</el-radio-button>
    </el-radio-group>
    <template v-if="module.options.remote">
      <el-space alignment="start" direction="vertical" style="margin-top: 6px; margin-bottom: 6px">
        <el-input v-model="module.options.remoteFunc">
          <template #prepend> 远端方法 </template>
        </el-input>
        <el-input v-model="module.options.props.label">
          <template #prepend> 标签 </template>
        </el-input>
        <el-input v-model="module.options.props.value">
          <template #prepend> 值 </template>
        </el-input>
      </el-space>
      <Draggable
        tag="ul"
        item-key="index"
        ghostClass="ghost"
        handle=".drag-item1"
        :group="{ name: 'params' }"
        :list="module.options.requestArgs"
      >
        <template #item="{ element, index }">
          <li style="display: flex; align-items: center; margin-bottom: 5px">
            <el-input v-model="element.value" />
            <el-input v-model="element.label" />
            <SvgIcon style="margin: 0 5px; cursor: move" iconClass="item" className="drag-item1" />
            <el-button type="primary" circle @click="handleInparameterRemove(index)">
              <SvgIcon iconClass="delete" />
            </el-button>
          </li>
        </template>
      </Draggable>

      <el-button type="primary" @click="handleInparameterOption">添加入参</el-button>
      <el-form-item label="搜索关键字" style="width: 100%; margin-top: 6px">
        <el-input v-model="module.options.filterCode"> </el-input>
      </el-form-item>
    </template>
    <template v-else>
      <Draggable
        tag="ul"
        item-key="index"
        ghostClass="ghost"
        handle=".drag-item1"
        :group="{ name: 'options' }"
        :list="module.options.options"
      >
        <template #item="{ element, index }">
          <li style="display: flex; align-items: center; margin-bottom: 5px">
            <SvgIcon style="margin: 0 5px; cursor: move" iconClass="RemoveFilled" className="drag-item1" />
            <el-input v-model="element.value" />
            <el-input v-model="element.label" />
            <SvgIcon style="margin: 0 5px; cursor: move" iconClass="item" className="drag-item1" />
            <el-button type="primary" circle @click="handleOptionsRemove(index)">
              <SvgIcon iconClass="delete" />
            </el-button>
          </li>
        </template>
      </Draggable>

      <el-button type="primary" @click="handleInsertOption">添加选项</el-button>
    </template>
  </el-form-item>
  <el-form-item label="是否分页">
    <el-radio-group v-model="module.options.pagination">
      <el-radio-button :value="false">否</el-radio-button>
      <el-radio-button :value="true">是</el-radio-button>
    </el-radio-group>
  </el-form-item>
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  import Draggable from 'vuedraggable'
  import merge from 'deepmerge'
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
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
        eveName: '',
      }
      const clickLine = (row) => {
        _this.module.options.eveName = row.type
        scriptVisible.value = true
      }
      const haveBeenUsed = computed(() => {
        let adc = []
        if (_this.module.options.eventList) {
          _this.module.options.eventList.forEach((item) => {
            if (_this.module.options.event[item.type]) {
              adc.push({
                type: item.type,
                function: _this.module.options.event[item.type],
              })
            }
          })
        }
        return adc
      })
      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(_this.module.options, initConfig) //Object.assign(_this.options,_this.module.options)
        }
      }
      Initializer()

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
          label: `label ${index}`,
          prop: `prop ${index}`,
        })
      }

      const handleInsertOption = () => {
        const index = _this.module.options.options.length + 1
        _this.module.options.options.push({
          label: `label ${index}`,
          value: `value ${index}`,
        })
      }
      const handleInparameterOption = () => {
        const index = _this.module.options.requestArgs.length + 1
        _this.module.options.requestArgs.push({
          label: `label ${index}`,
          value: `value ${index}`,
        })
      }

      const handleOptionsRemove = (index: number) => {
        if (_this.module.type === 'grid') {
          _this.module.options.options.splice(index, 1)
        } else {
          _this.module.options.options.splice(index, 1)
        }
      }
      const handleInparameterRemove = (index: number) => {
        _this.module.options.requestArgs.splice(index, 1)
      }

      return {
        scriptVisible,
        haveBeenUsed,
        clickLine,
        handleColumnsRemove,
        handleInsertColumns,
        handleOptionsRemove,
        handleInsertOption,
        handleInparameterRemove,
        handleInparameterOption,
        // ...toRefs(state),
      }
    },
  })
</script>
