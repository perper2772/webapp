<template>
  <el-form-item label="事件">
    <el-select v-model="module.options.eveName" @change="scriptVisible = true">
      <el-option v-for="item in module.options.eventList" :value="item.type">{{ item.type }}</el-option>
    </el-select>
    <el-table :data="haveBeenUsed" style="width: 100%" @row-click="clickLine">
      <el-table-column prop="type" label="事件名" min-width="80" show-overflow-tooltip />
      <el-table-column prop="function" label="脚本" min-width="120" show-overflow-tooltip />
    </el-table>
  </el-form-item>
  <el-dialog v-model="scriptVisible" title="脚本" :width="800">
    <div>
      <el-input
        v-if="module.options.eveName"
        v-model="module.options.event[module.options.eveName]"
        style="width: 100%"
        :rows="4"
        type="textarea"
        placeholder="请输入脚本"
      />
    </div>
    <template #footer>
      <el-button type="primary" @click="scriptVisible = false">确定</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  import merge from 'deepmerge'
  export default defineComponent({
    name: 'v_input_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {},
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
