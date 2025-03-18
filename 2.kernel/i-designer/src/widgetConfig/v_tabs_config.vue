<template>
  <el-form-item label="标签页标题设置">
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
          <el-input v-model="element.name" />
          <el-input v-model="element.title" />
          <SvgIcon iconClass="delete" @click="handleColumnsRemove(index)"></SvgIcon>
        </div>
      </template>
    </Draggable>
  </el-form-item>
  <el-form-item label="标签页可关闭">
    <el-radio-group v-model="module.options.editable">
      <el-radio-button :value="false">否</el-radio-button>
      <el-radio-button :value="true">是</el-radio-button>
    </el-radio-group>
  </el-form-item>
  <el-form-item label="标签页位置">
    <el-radio-group v-model="module.options.tabPosition">
      <el-radio-button value="top">顶部</el-radio-button>
      <el-radio-button value="bottom">底部</el-radio-button>
      <el-radio-button value="left">左侧</el-radio-button>
      <el-radio-button value="right">右侧</el-radio-button>
    </el-radio-group>
  </el-form-item>
  <el-form-item label="高度">
    <el-input v-model="module.options.height" clearable />
  </el-form-item>
  <el-form-item label="宽度">
    <el-input v-model="module.options.width" clearable />
  </el-form-item>
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  import Draggable from 'vuedraggable'
  import SvgIcon from '../components/SvgIcon.vue'
  import { guid } from '@e-hit/shared--utils'

  export default defineComponent({
    name: 'v_tabs_config',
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
        _this.module.options.columns = _this.module.options.columns || []

        _this.module.options.columns.map((it) => {
          console.log(`output->it`, it)
          it.model = guid(6)
        })
        const index = _this.module.options.columns.length + 1
        _this.module.options.columns.push({
          name: `name${index}`,
          title: `title${index}`,
          model: guid(6),
          list: [],
        })
        if (_this.module.options.columns.length === 1) {
          _this.module.options.activeName = _this.module.options.columns[0].name
        }
      }
      return {
        handleColumnsRemove,
        handleInsertColumns,
      }
    },
  })
</script>
