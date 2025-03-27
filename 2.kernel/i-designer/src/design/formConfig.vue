<template>
  <div class="form-config-container">
    <el-form label-position="top">
      <el-form-item label="标签对齐方式">
        <el-radio-group v-model="config.labelPosition">
          <el-radio-button value="left">左对齐</el-radio-button>
          <el-radio-button value="right">右对齐</el-radio-button>
          <el-radio-button value="top">顶部对齐</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="标签宽度">
        <el-input-number v-model.number="config.labelWidth" :min="0" />
      </el-form-item>

      <el-form-item label="组件尺寸">
        <el-radio-group v-model="config.size">
          <el-radio-button value="large">大</el-radio-button>
          <el-radio-button value="default">默认</el-radio-button>
          <el-radio-button value="small">小</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="隐藏必选标记">
        <el-switch v-model="config.hideRequiredAsterisk" />
      </el-form-item>
      <el-form-item label="纸张规格选择">
        <el-button-group class="printDesign_setPaper">
          <el-button
            v-for="item in paperName"
            :key="item.value"
            :label="item.label"
            :class="item.className"
            :type="!!item.className ? 'primary' : ''"
            @click="changePaper(item, 'paperName')"
          >
            <span v-if="item.label != 'custom'">{{ item.value }}</span>
            <el-dropdown v-else type="primary" trigger="click">
              自定义纸张大小
              <template #dropdown>
                <el-form-item v-for="item in customPaper" :key="item.label" :label="item.label" style="padding: 0; margin: 10px">
                  <el-input-number
                    v-model="item.value"
                    :min="item.minVal"
                    :max="item.maxVal"
                    style="padding: 0"
                    controls-position="right"
                  />
                </el-form-item>
                <el-dropdown-item style="padding: 10px; background: transparent">
                  <el-button type="primary" style="width: 100%" @click="clickCustomPaper">确定</el-button>
                </el-dropdown-item>
              </template>
            </el-dropdown>
          </el-button>
        </el-button-group>
      </el-form-item>
      <el-form-item label="纸张方向选择">
        <el-button-group class="printDesign_setPaper">
          <el-button
            v-for="item in paperOrientation"
            :type="!!item.className ? 'primary' : ''"
            :key="item.label"
            @click="changePaper(item, 'paperOrientation')"
            >{{ item.label }}</el-button
          >
        </el-button-group>
      </el-form-item>
      <el-form-item label="按钮显示">
        <el-checkbox-group v-model="config.bts">
          <el-checkbox label="保存" value="saveBtn">保存</el-checkbox>
          <el-checkbox label="打印" value="printBtn">打印</el-checkbox>
          <el-checkbox label="导出PDF" value="printPdfBtn"></el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="事件">
        <el-select v-model="eveName" @change="scriptVisible = true">
          <el-option v-for="item in eventList" :value="item.type">{{ item.type }}</el-option>
        </el-select>
        <el-table :data="haveBeenUsed" style="width: 100%" @row-click="clickLine">
          <el-table-column prop="type" label="事件名" min-width="80" show-overflow-tooltip />
          <el-table-column prop="function" label="脚本" min-width="120" show-overflow-tooltip />
        </el-table>
      </el-form-item>
      <h4>设置表单数据交互</h4>
      <el-form-item label="获取数据接口">
        <el-input v-model="config.getDataApi" />
      </el-form-item>
      <el-form-item label="获取数据参数">
        <optionsCustom v-model="config.getDataApiParams" />
      </el-form-item>
      <el-form-item label="获取数据后处理">
        <div class="code-function-editor">
          function (formValue, data) {
          <el-popover
            :width="300"
            popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 2px;"
          >
            <template #reference>
              <span style="margin-left: 30px; color: black">说明</span>
            </template>
            <template #default>
              <el-table
                :data="[
                  { type: 'formValue', date: '表单初始数据' },
                  { type: 'data', date: '返回的表单保存数据' },
                ]"
              >
                <el-table-column prop="type" label="参数名" width="80" />
                <el-table-column prop="date" label="含义" />
              </el-table>
            </template>
          </el-popover>
          <v-codemirror :codeStyle="{ width: '100%', height: '110px' }" v-model="config.setInitDataFun" dark language="json" />
          }
        </div>
      </el-form-item>
      <el-form-item label="保存数据接口">
        <el-input v-model="config.saveApi" />
      </el-form-item>
      <el-form-item label="保存数据处理">
        <div class="code-function-editor">
          function (params, list) {
          <el-popover
            :width="300"
            popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 2px;"
          >
            <template #reference>
              <span style="margin-left: 30px; color: black">说明</span>
            </template>
            <template #default>
              <el-table
                :data="[
                  { type: 'params', date: '像后端传送的数据' },
                  { type: 'list', date: '表单组件配置JSON数据' },
                ]"
              >
                <el-table-column prop="type" label="参数名" width="80" />
                <el-table-column prop="date" label="含义" />
              </el-table>
            </template>
          </el-popover>
          <v-codemirror :codeStyle="{ width: '100%', height: '110px' }" v-model="config.setDataFun" dark language="json" />
          }
        </div>
      </el-form-item>
    </el-form>
    <el-dialog v-model="scriptVisible" title="脚本" :width="800">
      <div v-if="eveName">
        <v-codemirror :codeStyle="{ width: '100%', height: '110px' }" v-model="config.event[eveName]" dark language="json" />
      </div>
      <template #footer>
        <el-button type="primary" @click="scriptVisible = false">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
  import { WidgetForm } from '../config'
  import { defineComponent, PropType, ref, watch, reactive, computed } from 'vue'
  import optionsCustom from '../components/optionsCustom.vue'

  export default defineComponent({
    name: 'formConfig',
    props: {
      config: {
        type: Object as PropType<WidgetForm['config']>,
        required: true,
      },
    },
    components: {
      optionsCustom,
    },
    emits: ['update:config'],
    setup(props, context) {
      const data = ref(props.config)
      const scriptVisible = ref(false)
      const eveName = ref('')
      const eventList = reactive([{ type: 'onMounted', function: '' }])
      const paperName = reactive([
        { value: 'A4', label: 'A4', className: '' },
        { value: 'A5', label: 'A5', className: '' },
        { value: '自定义纸张大小', label: 'custom', className: '' },
      ])
      const customPaper = reactive([
        { value: 50, label: '宽度', minVal: 50, maxVal: 850 },
        { value: 50, label: '高度', minVal: 50, maxVal: 850 },
      ])
      const paperOrientation = reactive([
        { value: 1, label: '纵向', className: 'active' },
        { value: 2, label: '横向', className: '' },
      ])
      // 初始化默认选中纸张信息
      let checkedPaper = reactive({
        pageWidth: 0, // A4纸张宽度 （单位：毫米）
        pageHeight: 0, // A4纸张高度 （单位：毫米）
        pageOrientation: 1, // 打印方向：1-纵向，2-横向
        pageName: 'A4', // 纸张名称
        pageNumberSite: '', // 纸张页码显示位置以及显示不显示
      })
      const clickLine = (row) => {
        eveName.value = row.type
        scriptVisible.value = true
      }
      const haveBeenUsed = computed(() => {
        let adc = [] as any[]
        eventList.forEach((item) => {
          if (data.value.event[item.type]) {
            adc.push({
              type: item.type,
              function: data.value.event[item.type],
            })
          }
        })
        return adc
      })
      // 自定义纸张
      let clickCustomPaper = (): void => {
        checkedPaper.pageName = 'custom'
        setPaper()
      }
      // 选择纸张设置
      let changePaper = (val: any, type: string): void => {
        for (let obj of type == 'paperName' ? paperName : paperOrientation) {
          obj.className = ''
        }
        val.className = 'active'
        if (type == 'paperName') {
          if (val.label != 'custom') {
            checkedPaper.pageName = val.value as string
          }
        } else {
          checkedPaper.pageOrientation = val.value as any
        }
        setPaper()
      }
      // 设置纸张配置
      let setPaper = (): void => {
        let { pageName, pageOrientation } = checkedPaper as any
        props.config.styleSize = props.config.styleSize || {}
        switch (pageName) {
          case 'A4':
            props.config.styleSize.width = pageOrientation == 1 ? 210 + 'mm' : 297 + 'mm'
            props.config.styleSize.height = pageOrientation == 1 ? 297 + 'mm' : 210 + 'mm'
            break
          case 'A5':
            props.config.styleSize.width = pageOrientation == 1 ? 148 + 'mm' : 210 + 'mm'
            props.config.styleSize.height = pageOrientation == 1 ? 210 + 'mm' : 148 + 'mm'
            break
          case 'custom':
            props.config.styleSize.width = pageOrientation == 1 ? customPaper[0].value + 'mm' : customPaper[1].value + 'mm'
            props.config.styleSize.height = pageOrientation == 1 ? customPaper[1].value + 'mm' : customPaper[0].value + 'mm'
            break
          default:
            checkedPaper.pageName = 'A4'
            checkedPaper.pageOrientation = 1
            props.config.styleSize.width = 210 + 'mm'
            props.config.styleSize.height = 297 + 'mm'
        }
      }
      watch(data, () => context.emit('update:config', data))

      return {
        data,
        paperName,
        customPaper,
        paperOrientation,
        changePaper,
        clickCustomPaper,
        scriptVisible,
        eveName,
        eventList,
        haveBeenUsed,
        clickLine,
      }
    },
  })
</script>
