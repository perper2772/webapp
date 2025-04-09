<template>
  <el-form-item label="选项">
    <el-radio-group v-model="module.options.remote">
      <el-radio-button :value="false">静态数据</el-radio-button>
      <el-radio-button :value="true">远端数据</el-radio-button>
    </el-radio-group>
    <template v-if="module.options.remote">
      <el-space alignment="start" direction="vertical" style="margin-top: 6px">
        <el-input v-model="module.options.remoteFunc">
          <template #prepend> 远端方法 </template>
        </el-input>
        <div style="display: flex; align-items: center; margin-bottom: 5px">
          <el-input v-model="module.options.code"> <template #prepend>code</template></el-input>
          <el-input v-model="module.options.label">
            <template #prepend>label</template>
          </el-input>
        </div>
      </el-space>
      <Draggable
        tag="ul"
        item-key="index"
        ghostClass="ghost"
        handle=".drag-item1"
        :group="{ name: 'params' }"
        :list="module.options.params"
      >
        <template #item="{ element, index }">
          <li style="display: flex; align-items: center; margin-bottom: 5px">
            key:<el-input v-model="element.value" /> label: <el-input v-model="element.label" />
            <SvgIcon style="margin: 0 5px; cursor: move" iconClass="item" className="drag-item1" />
            <el-button type="primary" circle @click="handleInparameterRemove(index)">
              <SvgIcon iconClass="delete" />
            </el-button>
          </li>
        </template>
      </Draggable>
      <el-button type="primary" @click="handleInparameterOption">添加入参</el-button>
    </template>
    <template v-else>
      <template v-if="module.type === 'v_radioGroup' || (module.type === 'v_select' && !module.options.multiple)">
        <el-radio-group v-model="module.options.defaultValue" style="margin-top: 8px">
          <Draggable
            tag="ul"
            item-key="index"
            ghostClass="ghost"
            handle=".drag-item"
            :group="{ name: 'options' }"
            :list="module.options.options"
          >
            <template #item="{ element, index }">
              <div style="display: flex; align-items: center; margin-bottom: 5px">
                <el-radio :value="element.value" style="margin-right: 0px; margin-bottom: 0">
                  key: <el-input style="width: 50%; margin-right: 5px" v-model="element.value" /> label:
                  <el-input style="width: 50%" v-model="element.label" />
                </el-radio>
                <SvgIcon style="margin: 0 5px; cursor: move" iconClass="item" className="drag-item" />
                <el-button type="primary" circle @click="handleOptionsRemove(index)">
                  <SvgIcon iconClass="delete" />
                </el-button>
              </div>
            </template>
          </Draggable>
        </el-radio-group>
      </template>

      <template v-if="module.type === 'v_checkboxGroup' || (module.type === 'v_select' && module.options.multiple)">
        <el-checkbox-group v-model="module.options.defaultValue" style="margin-top: 8px">
          <Draggable
            tag="ul"
            item-key="index"
            ghostClass="ghost"
            handle=".drag-item"
            :group="{ name: 'options' }"
            :list="module.options.options"
          >
            <template #item="{ element, index }">
              <li style="display: flex; align-items: center; margin-bottom: 5px">
                <el-checkbox :label="element.value" style="margin-right: 0px; margin-bottom: 0">
                  key:
                  <el-input
                    :style="{
                      width: '90px',
                    }"
                    v-model="element.value"
                  />
                  label: <el-input v-model="element.label" :style="{ width: '90px' }" />
                </el-checkbox>
                <SvgIcon style="margin: 0 5px; cursor: move" iconClass="item" className="drag-item" />
                <el-button type="primary" circle @click="handleOptionsRemove(index)">
                  <SvgIcon iconClass="delete" />
                </el-button>
              </li>
            </template>
          </Draggable>
        </el-checkbox-group>
      </template>
      <div style="margin: 0 auto">
        <el-button type="primary" @click="handleInsertOption">添加选项</el-button>
        <el-button v-if="module.options.defaultValue" @click="module.options.defaultValue = []">取消默认值</el-button>
      </div>
    </template>
  </el-form-item>
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref, computed, toRefs, reactive } from 'vue'
  import Draggable from 'vuedraggable'
  import SvgIcon from '../components/SvgIcon.vue'

  export default defineComponent({
    name: 'widgetOptionsConfig',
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
      const { proxy } = getCurrentInstance()! as any
      const _this = proxy
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
      }
      const state = reactive({})

      const handleOptionsRemove = (index: number) => {
        if (_this.module.type === 'grid') {
          _this.module.columns.splice(index, 1)
        } else {
          _this.module.options.options.splice(index, 1)
        }
      }

      const handleInsertOption = () => {
        _this.module.options.options = _this.module.options.options || []
        const index = _this.module.options.options.length + 1
        _this.module.options.options.push({
          label: `label${index}`,
          value: `value${index}`,
        })
      }
      const handleInparameterOption = () => {
        _this.module.options.params = _this.module.options.params || []
        const index = _this.module.options.params.length + 1
        _this.module.options.params.push({
          label: `label${index}`,
          value: `value${index}`,
        })
      }
      const handleInparameterRemove = (index: number) => {
        _this.module.options.params.splice(index, 1)
      }
      return {
        handleOptionsRemove,
        handleInsertOption,
        handleInparameterOption,
        handleInparameterRemove,
        ...toRefs(state),
      }
    },
  })
</script>
