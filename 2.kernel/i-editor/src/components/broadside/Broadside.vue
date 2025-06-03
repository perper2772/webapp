<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-01-13 15:40:25
 * @LastEditors: actor
 * @LastEditTime: 2025-05-23 15:08:45
 * @FilePath: \wos-web\2.kernel\i-editor\src\components\broadside\Broadside.vue
 * @Description: 侧边编辑栏
-->
<template>
  <div class="Broadside" v-if="props.sideConfig.modelValue" @mouseenter="DropDownMouseenter()">
    <el-form :model="props.sideConfig.data" label-width="auto" style="max-width: 600px">
      <h3 class="tetleStyle">基础配置</h3>
      <el-form-item label="公共标识" v-if="props.sideConfig.data.code !== undefined">
        <el-tree-select
          ref="treeSelectCode"
          clearable
          @clear="clearCode"
          v-model="state.special.code"
          :data="state.Metadata"
          filterable
          @change="onTreeSelectChange"
          :render-after-expand="false"
          :props="{ label: 'name', value: 'identifier', children: 'children' }"
        />
      </el-form-item>
      <el-form-item label="自定义标识" v-if="props.sideConfig.data.code !== undefined">
        <el-input @change="inputCodeChange" :disabled="state.special.code != ''" v-model="props.sideConfig.data.code" clearable />
      </el-form-item>
      <el-form-item label="数据抽取标识" v-if="state.special.code">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-dropdown>
              <el-input v-model="state.special.interlinkKey[0]" />
              <template #dropdown>
                <el-tree
                  style="width: 200px; max-height: 300px"
                  :data="state.Metadata"
                  @current-change="(data: any) => handleInterlinkKeyChange(0, data)"
                  :props="{ label: 'name', children: 'children' }"
                />
              </template>
            </el-dropdown>
          </el-col>
          <el-col :span="12">
            <el-dropdown>
              <el-input v-model="state.special.interlinkKey[1]" />
              <template #dropdown>
                <el-tree
                  style="width: 200px; max-height: 300px"
                  :data="state.Metadata"
                  :props="{ label: 'name', children: 'children' }"
                  @current-change="(data: any) => handleInterlinkKeyChange(1, data)"
                />
              </template>
            </el-dropdown>
          </el-col>
        </el-row>
      </el-form-item>
      <el-form-item label="关联标识" v-if="props.sideConfig.data.relevancyCode !== undefined">
        <el-input v-model="props.sideConfig.data.relevancyCode" clearable />
      </el-form-item>
      <el-form-item label="描述值" v-if="props.sideConfig.data.placeholder !== undefined">
        <el-input v-model="props.sideConfig.data.placeholder" clearable />
      </el-form-item>
      <el-form-item
        label="文本框类型"
        v-if="props.sideConfig.data.controlType !== undefined && props.sideConfig.data.type == ElementType.INPUT"
      >
        <el-radio-group v-model="props.sideConfig.data.controlType">
          <template v-for="item in state.options" :key="item.value">
            <el-radio v-if="!props.sideConfig.data.controlParentId || item.value != CONTROL_TYPE.TYPE2" :value="item.value">{{
              item.label
            }}</el-radio>
          </template>
        </el-radio-group>
      </el-form-item>
      <!-- 表格 表头配置 -->
      <el-table
        :data="props.sideConfig.data.columnsConfig"
        border
        v-if="props.sideConfig.data.type == ElementType.TABLE"
        class="table"
      >
        <el-table-column label="序号" type="index" width="50" align="center" />
        <el-table-column prop="prop" label="字段名" align="center">
          <template #default="{ row }">
            <el-form-item>
              <el-tree-select
                clearable
                v-model="row.prop"
                :data="state.Metadata"
                filterable
                :render-after-expand="false"
                :props="{ label: 'name', value: 'identifier', children: 'children' }"
              />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="associatedField" label="关联字段" align="center">
          <template #default="{ row }">
            <el-form-item>
              <el-tree-select
                clearable
                v-model="row.associatedField"
                :data="state.Metadata"
                filterable
                :render-after-expand="false"
                :props="{ label: 'name', value: 'identifier', children: 'children' }"
              />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="isCode" label="展示编码" align="center" width="70">
          <template #default="{ row }">
            <el-switch v-model="row.isCode" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
          </template>
        </el-table-column>
      </el-table>
      <template v-if="isSmallControlType">
        <p class="dotted_line" v-if="props.sideConfig.data.eventAttr != undefined"></p>
        <el-form-item label="事件属性" v-if="props.sideConfig.data.eventAttr != undefined">
          <el-select v-model="props.sideConfig.data.eventAttr">
            <el-option v-for="item in eventOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item
          label="显示内容"
          v-if="props.sideConfig.data.showKeyVal !== undefined && props.sideConfig.data.eventAttr != undefined"
        >
          <el-radio-group v-model="props.sideConfig.data.showKeyVal">
            <el-radio :value="SHOW_KEY_VAL.NAME_KEY">{{ SHOW_KEY_VAL.NAME_KEY }}</el-radio>
            <el-radio :value="SHOW_KEY_VAL.CODE_KEY">{{ SHOW_KEY_VAL.CODE_KEY }}</el-radio>
          </el-radio-group>
          <p class="hintInfo fs-px-13 mt-3 mb-3">规则如下:</p>
          <p class="hintInfo fs-px-13 mt-3 mb-3">编码：ew23e; 值域/名称：“张三”</p>
          <p class="hintInfo fs-px-13 mt-3 mb-3">✔值域/名称， 文书显示内容: 张三</p>
          <p class="hintInfo fs-px-13 mt-3 mb-3">✔编码， 文书显示内容: ew23e</p>
        </el-form-item>
        <p class="dotted_line" v-if="props.sideConfig.data.eventAttr != undefined"></p>
        <!-- <el-form-item label="默认值" v-if="props.sideConfig.data.defaultValue !== undefined">
          <el-input v-model="props.sideConfig.data.defaultValue" clearable />
        </el-form-item>-->
        <el-form-item label="选项值" v-if="props.sideConfig.data.option !== undefined">
          <el-input v-model="props.sideConfig.data.option" clearable type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item
          label="格式"
          v-if="
            props.sideConfig.data.format !== undefined &&
            props.sideConfig.data.type != ElementType.BAR_CODE &&
            props.sideConfig.data.type != ElementType.QR_CODE
          "
        >
          <el-select
            v-model="props.sideConfig.data.format"
            clearable
            @clear="
              () => {
                props.sideConfig.data.format = ''
              }
            "
          >
            <el-option v-for="item in defaultTextFormat" :key="item.value" :value="item.value" :label="item.label"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="是否必填" v-if="props.sideConfig.data.required !== undefined">
          <el-switch v-model="props.sideConfig.data.required" />
        </el-form-item>
        <el-form-item label="是否多选" v-if="props.sideConfig.data.isSelection !== undefined">
          <el-switch v-model="props.sideConfig.data.isSelection" />
        </el-form-item>
        <el-form-item label="是否可编辑" v-if="props.sideConfig.data.isEdit !== undefined">
          <el-switch v-model="props.sideConfig.data.isEdit" />
        </el-form-item>
      </template>

      <h3 class="tetleStyle">样式配置</h3>
      <template v-if="isSmallControlType">
        <el-form-item label="最小宽度" v-if="props.sideConfig.data.minWidth !== undefined">
          <el-input-number v-model="props.sideConfig.data.minWidth" :min="0" clearable />(px)
          <p class="hintInfo fs-px-13 mt-3 mb-3">设置最小宽度后，当内容小于最小宽度时，则以最小宽度为准！</p>
          <p class="hintInfo fs-px-13 mt-3 mb-3">设置为0时，最小宽度为当前内容宽度</p>
        </el-form-item>
        <el-form-item label="最大宽度" v-if="props.sideConfig.data.maxWidth !== undefined">
          <el-input-number
            v-model="props.sideConfig.data.maxWidth"
            :min="!!props.sideConfig.data.minWidth ? props.sideConfig.data.minWidth : 0"
            clearable
          />(px)
          <p class="hintInfo fs-px-13 mt-3 mb-3">设置最大宽度后，当内容超出最大宽度后，超出的内容不在显示</p>
          <p class="hintInfo fs-px-13 mt-3 mb-3">设置为0时，最大宽度为当前内容宽度</p>
        </el-form-item>
      </template>
      <el-form-item label="背景颜色" v-if="props.sideConfig.data.backgroundColor !== undefined">
        <span
          @click="(event) => colorShow(event, 'backgroundColor')"
          class="colorSelect"
          :class="{ colorSelects: props.sideConfig.data.backgroundColor == '' }"
          :style="{ backgroundColor: props.sideConfig.data.backgroundColor }"
        ></span>
      </el-form-item>
      <el-form-item label="字体颜色" v-if="props.sideConfig.data.color !== undefined">
        <span
          @click="(event) => colorShow(event, 'color')"
          class="colorSelect"
          :class="{ colorSelects: props.sideConfig.data.color == '' }"
          :style="{ backgroundColor: props.sideConfig.data.color }"
        ></span>
      </el-form-item>
      <el-form-item label="边框" v-if="props.sideConfig.data.border !== undefined">
        <el-select
          v-model="props.sideConfig.data.border"
          clearable
          @clear="
            () => {
              props.sideConfig.data.border = ''
            }
          "
        >
          <el-option v-for="item in state.borderOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="边框类型" v-if="props.sideConfig.data.borderType !== undefined">
        <el-select
          v-model="props.sideConfig.data.borderType"
          @clear="
            () => {
              props.sideConfig.data.borderType = ''
            }
          "
          clearable
        >
          <el-option
            v-for="item in state.borderTypeOptions"
            :key="item.value"
            :value="item.value"
            :label="item.label"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="边框宽度" v-if="props.sideConfig.data.borderWidth !== undefined">
        <el-input-number v-model="props.sideConfig.data.borderWidth" :min="0" :max="5" />(px)
      </el-form-item>
      <el-form-item label="边框颜色" v-if="props.sideConfig.data.borderColor !== undefined">
        <span
          @click="(event) => colorShow(event, 'borderColor')"
          class="colorSelect"
          :class="{ colorSelects: props.sideConfig.data.borderColor == '' }"
          :style="{ backgroundColor: props.sideConfig.data.borderColor }"
        ></span>
      </el-form-item>
      <!-- <el-form-item label="对应的值">
        <el-input v-model="props.sideConfig.data.value" />
      </el-form-item> -->
    </el-form>
    <div style="display: flex; justify-content: center">
      <el-button type="primary" @click="sideConfirm">确定</el-button>
      <el-button>取消</el-button>
    </div>
    <br />
  </div>
  <DropDownBox
    :modelValue="state.dropDown"
    :data="state.currentElement"
    label="label"
    @DropDownBox="DropDownBoxShow"
    :mousePosition="state.mousePosition"
  >
    <template v-slot:footer="{ item }">
      <!-- 字体颜色 -->
      <div style="display: flex">
        <div
          v-for="(items, i) of item.children"
          @click="chooseColor(items)"
          :key="i"
          style="border: 1px solid #ccc; width: 100%; height: 30px; margin: 2px; width: 16px; height: 16px"
          :style="{ 'background-color': items.value }"
          class="selectColor"
        ></div>
      </div>
    </template>
  </DropDownBox>
</template>

<script setup lang="ts">
  import { ref, watch, defineAsyncComponent, reactive, defineProps, computed } from 'vue'
  import {
    textInputOptions,
    textFormat,
    dateLayout,
    colorOptions,
    borderOptions,
    borderTypeOptions,
    Metadata,
  } from '../../dataset/constant/ElasticArea' // 引入默认数据
  import { IOptionsType, IsideConfigForm } from '../../interface/IPopupData'
  import { ElementType } from '../../dataset/enum/ElementType'
  import { CONTROL_TYPE, SHOW_KEY_VAL } from '../../dataset/constant/Common'
  import { sideConfirmUp } from '../../core/module/popup'
  import { eventOptions } from '../events/common.ts'

  const DropDownBox = defineAsyncComponent(() => import('../popUpBox/DropDownBox.vue'))
  const props = defineProps({
    sideConfig: {
      type: Object as () => IsideConfigForm,
      default: {},
    },
    inst: {
      type: Object as () => any,
      default: {},
    },
  })
  const treeSelectCode = ref<any>(null)
  const state = reactive({
      dropDown: false,
      currentElement: colorOptions, //颜色数据
      mousePosition: {}, //坐标数据
      options: textInputOptions,
      borderTypeOptions: borderTypeOptions,
      borderOptions: borderOptions,
      Metadata: Metadata, //公共标识
      currentColor: '', // 当前点击的颜色选择器
      special: {
        code: '',
        interlinkKey: [null, null],
      },
    }),
    isSmallControlType = ref<boolean>(false)

  watch(
    () => props.sideConfig.data,
    () => {
      if (props.sideConfig.data.type == ElementType.TABLE) {
        if (!props.sideConfig.data.columnsConfig || props.sideConfig.data.columnsConfig.length === 0) {
          props.sideConfig.data.columnsConfig = props.sideConfig.data.cols.map(() => ({
            prop: '',
            associatedField: '',
            isCode: false,
          }))
        }
      }
    },
    {
      deep: true,
    }
  )
  watch(
    () => props.sideConfig.data.controlId,
    () => {
      if (isCodeValid()) {
        state.special.code = props.sideConfig.data.code
        if (props.sideConfig.data.hasOwnProperty('interlinkKey')) {
          state.special.interlinkKey = props.sideConfig.data.interlinkKey
        }
      } else {
        state.special.code = ''
        state.special.interlinkKey = [null, null]
      }
    },
    {
      deep: true,
    }
  )

  watch(
    () => props.sideConfig.data.controlType,
    () => {
      isSmallControlType.value = !!props.sideConfig.data.controlType && props.sideConfig.data.controlType == CONTROL_TYPE.TYPE1
    },
    {
      deep: true,
    }
  )

  // 定义一个计算属性来获取正确的格式选项
  const defaultTextFormat = computed(() => {
    return props.sideConfig.data.type === ElementType.INPUT ? textFormat : dateLayout
  })
  const isCodeValid = () => {
    const selectedCode = props.sideConfig.data.code
    if (!selectedCode) return false // 如果没有选中值，则认为是有效的
    // 递归查找 Metadata 中是否存在 selectedCode
    const findInTree = (data: any[], value: string): boolean => {
      for (const item of data) {
        if (item.identifier === value) return true
        if (item.children && item.children.length) {
          if (findInTree(item.children, value)) return true
        }
      }
      return false
    }

    return findInTree(state.Metadata, selectedCode)
  }

  const clearCode = () => {
    state.special.code = ''
    state.special.interlinkKey[0] = null
    state.special.interlinkKey[1] = null
  }

  const inputCodeChange = () => {
    if (isCodeValid()) {
      state.special.code = props.sideConfig.data.code
    }
  }
  // 鼠标移入事件
  const DropDownMouseenter = () => {
    props.inst.getCanvasEvent().removeEvent()
  }

  const onTreeSelectChange = (val: string) => {
    if (val) {
      // 递归查找对象
      function findNode(data: any[], value: string): any | null {
        for (const item of data) {
          if (item.identifier === value) return item
          if (item.children && item.children.length) {
            const found = findNode(item.children, value)
            if (found) return found
          }
        }
        return null
      }

      const selectedNode = findNode(state.Metadata, val)
      props.sideConfig.data.code = selectedNode.identifier
      props.sideConfig.data.isCode = selectedNode.isCode
    } else {
      props.sideConfig.data.code = ''
    }
  }

  const handleInterlinkKeyChange = (index: number, data: any) => {
    if (data.type == 1) {
      state.special.interlinkKey[index] = data.identifier
      props.sideConfig.data['interlinkKey'] = state.special.interlinkKey
    }
  }

  // 展示颜色选择器
  const colorShow = (event: any, color: string) => {
    state.dropDown = true
    state.currentColor = color
    state.mousePosition = event.target.getBoundingClientRect()
    console.log(state.mousePosition)
  }

  //移除移入
  const DropDownBoxShow = (f: boolean) => {
    state.dropDown = f
  }
  //选择颜色
  const chooseColor = (item: IOptionsType) => {
    props.sideConfig.data[state.currentColor] = item.value
  }

  /**
   * 确认侧边栏的操作
   * 此函数用于处理侧边栏的确认操作，例如在用户点击确认按钮后，执行相应的逻辑
   * 它可能涉及到数据的提交、重置或其他与侧边栏相关的操作
   */
  const sideConfirm = () => {
    sideConfirmUp()
  }
</script>

<style scoped lang="scss">
  .Broadside {
    height: 100%;
    width: 100%;
    padding: 12px;
  }
  .colorSelect {
    display: inline-block;
    width: 20px;
    height: 20px;

    border: 1px solid var(--lightGray);
    cursor: pointer;
  }
  .colorSelects {
    background-image:
      linear-gradient(45deg, #ccc 25%, transparent 0), linear-gradient(45deg, transparent 75%, #ccc 0),
      linear-gradient(45deg, #ccc 25%, transparent 0), linear-gradient(45deg, transparent 75%, #ccc 0);
    background-position:
      0 0,
      6px 6px,
      6px 6px,
      12px 12px;
    background-size: 12px 12px;
  }
  .selectColor {
    &:hover {
      width: 16px !important;
      height: 16px !important;
      border: 2px solid #eee !important;
    }
  }

  .tetleStyle {
    line-height: 30px;
    border-bottom: 1px solid #cbcbcb;
    margin-bottom: 5px;
  }
  .hintInfo {
    color: #8a8c91;
    line-height: 1.2em;
    width: 100%;
  }
  .dotted_line {
    width: 100%;
    height: 1px;
    border-bottom: 1px dashed #cbcbcb;
    margin-bottom: 15px;
  }
  .table {
    .el-form-item {
      margin-bottom: 0;
    }
  }
</style>
