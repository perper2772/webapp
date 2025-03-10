<template>
  <!-- <CodeEditor :modelValue="module.options.event[item]" language="json"  style='height: 150px'/> -->
  <el-form-item label="字段标识" v-if="exclude('grid,position')">
    <el-input v-model="module.model" />
  </el-form-item>

  <el-form-item label="标题" v-if="exclude('grid,position')">
    <el-input v-model="module.label" />
  </el-form-item>

  <el-form-item label="标题宽度" v-if="exclude('grid,position')">
    <el-input v-model="module.options.labelWidth" />
  </el-form-item>

  <el-form-item label="宽度" v-if="hasKey('width')">
    <el-input v-model="module.options.width" />
  </el-form-item>

  <el-form-item label="占位内容" v-if="hasKey('placeholder')">
    <el-input v-model="module.options.placeholder" />
  </el-form-item>

  <el-form-item label="默认内容" v-if="include('input,textarea,text,password,radio,checkbox,select,rate,switch,slider')">
    <el-input v-if="include('input,text,password')" v-model="module.options.defaultValue" />

    <el-input type="textarea" v-if="include('textarea')" v-model="module.options.defaultValue" />

    <el-rate
      v-if="module.type === 'rate'"
      v-model="module.options.defaultValue"
      :max="module.options.max"
      :allowHalf="module.options.allowHalf"
    />
    <el-switch v-if="module.type === 'switch'" v-model="module.options.defaultValue" />
    <template v-if="module.type === 'slider'">
      <el-input-number v-if="!module.options.range" v-model.number="module.options.defaultValue" />
      <template v-if="module.options.range">
        <el-input-number v-model.number="module.options.defaultValue[0]" :max="module.options.max" />
        <el-input-number v-model.number="module.options.defaultValue[1]" :max="module.options.max" />
      </template>
    </template>
  </el-form-item>

  <el-form-item label="最大长度" v-if="include('input,textarea,password')">
    <el-input v-model.number="module.options.maxlength" />
  </el-form-item>

  <el-form-item label="最大值" v-if="include('number,slider,rate')">
    <el-input-number v-model.number="module.options.max" />
  </el-form-item>

  <el-form-item label="最小值" v-if="include('number,slider')">
    <el-input-number v-model.number="module.options.min" />
  </el-form-item>

  <el-form-item label="步长" v-if="include('number,slider')">
    <el-input-number v-model.number="module.options.step" :min="0" />
  </el-form-item>
  <el-form-item label="精度" v-if="include('number')">
    <el-input-number v-model.number="module.options.precision" :min="0" />
  </el-form-item>

  <!-- <el-form-item label="前缀" v-if="hasKey('prefix')">
    <el-input v-model="module.options.prefix" />
  </el-form-item>

  <el-form-item label="后缀" v-if="hasKey('suffix')">
    <el-input v-model="module.options.suffix" />
  </el-form-item> -->

  <el-form-item label="前置标签" v-if="include('password,input')">
    <el-input v-model="module.options.prepend" />
  </el-form-item>

  <el-form-item label="后置标签" v-if="include('password,input')">
    <el-input v-model="module.options.append" />
  </el-form-item>

  <el-form-item label="后置标签取消边框" v-if="hasKey('appendStyle')">
    <el-switch v-model="module.options.appendStyle.noBackground" />
  </el-form-item>
  <el-form-item label="横线样式" v-if="module.type === 'input'">
    <el-switch v-model="module.options.lineStyle.showLine" />
  </el-form-item>
  <el-form-item label="选中时的内容" v-if="hasKey('activeText')">
    <el-input v-model="module.options.activeText" />
  </el-form-item>

  <el-form-item label="非选中时的内容" v-if="hasKey('inactiveText')">
    <el-input v-model="module.options.inactiveText" />
  </el-form-item>

  <el-form-item label="文本框可输入" v-if="hasKey('editable')">
    <el-switch v-model="module.options.editable" />
  </el-form-item>

  <el-form-item label="范围选择" v-if="hasKey('range')">
    <el-switch v-model="module.options.range" @change="handleSliderModeChange" />
  </el-form-item>

  <el-form-item label="是否显示切换按钮" v-if="hasKey('showPassword')">
    <el-switch v-model="module.options.showPassword" />
  </el-form-item>

  <el-form-item label="是否显示字数" v-if="hasKey('showWordLimit')">
    <el-switch v-model="module.options.showWordLimit" />
  </el-form-item>

  <el-form-item label="是否自适应内容高度" v-if="hasKey('autosize')">
    <el-switch v-model="module.options.autosize" />
  </el-form-item>

  <el-form-item label="行数" v-if="hasKey('rows') && !module.options.autosize">
    <el-input-number v-model="module.options.rows" :min="0" />
  </el-form-item>

  <el-form-item label="是否允许半选" v-if="hasKey('allowHalf')">
    <el-switch v-model="module.options.allowHalf" />
  </el-form-item>

  <el-form-item label="布局方式" v-if="hasKey('inline')">
    <el-radio-group v-model="module.options.inline">
      <el-radio-button :value="true">行内</el-radio-button>
      <el-radio-button :value="false">块级</el-radio-button>
    </el-radio-group>
  </el-form-item>

  <el-form-item label="单选框选项排列方向" v-if="hasKey('layoutDirection')">
    <el-radio-group v-model="module.options.layoutDirection">
      <el-radio label="horizontal">横向排列</el-radio>
      <el-radio label="vertical">纵向排列</el-radio>
    </el-radio-group>
  </el-form-item>

  <el-form-item label="是否多选" v-if="include('select,img-upload')">
    <el-switch v-model="module.options.multiple" @change="handleSelectModeChange" />
  </el-form-item>

  <el-form-item label="是否可搜索" v-if="include('select, cascader')">
    <el-switch v-model="module.options.filterable" />
  </el-form-item>

  <el-form-item label="是否显示标签" v-if="include('radio, checkbox, select')">
    <el-switch v-model="module.options.showLabel" />
  </el-form-item>

  <el-form-item label="自定义样式" v-if="exclude('')">
    <div style="width: 100%; height: 110px">
      <v-codemirror :codeStyle="{ height: '110px' }" v-model="module.options.style" dark language="json" />
    </div>
  </el-form-item>

  <el-form-item label="是否隐藏组件" v-if="exclude('grid,v_dialogue')">
    <el-switch v-model="module.options.hiding" />
  </el-form-item>
</template>

<script lang="ts">
  import { defineComponent, getCurrentInstance, ref, computed, toRefs, reactive } from 'vue'
  import CodeEditor from '../CodeEditor.vue'

  export default defineComponent({
    name: 'basicConfig',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: { CodeEditor },
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      const hasKey = (key: string) => Object.keys(_this.module.options).includes(key)
      const state = reactive({
        eventName: '',
        stles: '',
      })
      const clickLine = (row) => {
        state.eventName = row.type
      }
      const haveBeenUsed = computed(() => {
        let adc: Record<string, any>[] = []
        if (_this.module.options.eventList) {
          Object.keys(_this.module.options.event).forEach((item) => {
            adc.push({ type: item, function: _this.module.options.event[item] })
          })
        }
        return adc
      })
      const addEvent = (name) => {
        if (_this.module.options.eventList) {
          if (!_this.module.options.event[name]) {
            _this.module.options.event[name] = ''
          }
        }
      }

      const customStyle = computed({
        get() {
          console.log(`output->_this.module.options.style`, _this.module.options.style)
          return _this.module.options.style ? JSON.stringify(_this.module.options.style) : ''
        },
        set(val) {
          console.log(`output->style`, val)
          console.log(`output->style`, _this.module.options)
          _this.module.options.style = `${val}`
        },
      })

      const handleSelectModeChange = (val: boolean) => {
        if (_this.module.type === 'img-upload') {
          return
        }
        if (val) {
          if (_this.module.options.defaultValue) {
            if (!(_this.module.options.defaultValue instanceof Array)) {
              _this.module.options.defaultValue = [_this.module.options.defaultValue]
            }
          } else {
            _this.module.options.defaultValue = []
          }
        } else {
          _this.module.options.defaultValue.length
            ? (_this.module.options.defaultValue = _this.module.options.defaultValue[0])
            : (_this.module.options.defaultValue = null)
        }
      }

      const handleSliderModeChange = (checked: boolean) => {
        checked ? (_this.module.options.defaultValue = [10, 90]) : (_this.module.options.defaultValue = 0)
      }

      const include = (str: string) => {
        const arr = str && str.split(',')
        return arr.includes(_this.module.type)
      }

      function exclude(str: string): Boolean {
        const arr = str && str.split(',')
        return !arr.includes(_this.module.type)
      }

      return {
        haveBeenUsed,
        clickLine,
        addEvent,
        hasKey,
        handleSelectModeChange,
        handleSliderModeChange,
        ...toRefs(state),
        customStyle,
        include,
        exclude,
      }
    },
  })
</script>
