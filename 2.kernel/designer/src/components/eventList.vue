<template>
  <el-form-item label="事件">
    <el-select v-model="eventName" @change="addEvent">
      <el-option v-for="item in module.options.eventList" :value="item.type">{{ item.type }}</el-option>
    </el-select>
  </el-form-item>
  <el-collapse v-model="eventName">
    <el-collapse-item v-for="item in haveBeenUsed" :title="`${item.type}事件`" :name="item.type">
      <!-- <CodeEditor :modelValue="module.options.event[item]" language="json"  style='height: 150px'/> -->
      <el-input
        v-model="module.options.event[item.type]"
        style="width: 100%"
        :rows="4"
        type="textarea"
        placeholder="请输入脚本"
      />
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed, toRefs, reactive } from 'vue'
  import merge from 'deepmerge'
  import CodeEditor from './CodeEditor.vue'

  export default defineComponent({
    name: 'eventList',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {
      CodeEditor,
    },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
      }
      const state = reactive({
        eventName: '',
      })
      const clickLine = (row) => {
        state.eventName = row.type
      }
      const haveBeenUsed = computed(() => {
        let adc = []
        if (_this.module.options.eventList) {
          Object.keys(_this.module.options.event).forEach((item) => {
            adc.push({
              type: item,
              function: _this.module.options.event[item],
            })
          })
        }
        return adc
      })
      const addEvent = (name) => {
        console.log('addEventaddEvent', name)
        if (_this.module.options.eventList) {
          if (!_this.module.options.event[name]) {
            _this.module.options.event[name] = ''
          }
        }
      }
      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(_this.module.options, initConfig) //Object.assign(_this.options,_this.module.options)
        }
      }
      Initializer()

      return {
        haveBeenUsed,
        clickLine,
        addEvent,
        ...toRefs(state),
      }
    },
  })
</script>
