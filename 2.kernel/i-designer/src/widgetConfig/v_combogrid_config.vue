<template>
  <el-form-item label="表单选中数据回显值">
    <div style="display: flex">
      <el-input v-model.number="module.options.fields[0]" />
      <el-input v-model.number="module.options.fields[1]" />
    </div>
  </el-form-item>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  import Draggable from 'vuedraggable'
  import merge from 'deepmerge'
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

      return {
        scriptVisible,
        haveBeenUsed,
        clickLine,
        // ...toRefs(state),
      }
    },
  })
</script>
