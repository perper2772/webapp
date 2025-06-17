<template>
  <div>
    <DropDownBox
      v-if="props.dropDown"
      :data="props.currentElement.children"
      label="label"
      :width="props.currentElement.width"
      :columnNumber="props.currentElement.columnNumber"
      @DropDownBox="DropDownBoxShow"
      @click="clickDropDown"
      :mousePosition="props.mousePosition"
      :modelValue="props.modelValue"
    >
      <template v-slot:footer="{ item, index }">
        <!-- 字体颜色 -->
        <div v-if="props.currentElement.elementType == ElementType.FONT_COLOR" style="display: flex">
          <div
            v-for="(items, i) of item.children"
            :key="i"
            style="border: 1px solid #ccc; width: 100%; height: 30px; margin: 2px; width: 20px; height: 20px"
            :style="{ 'background-color': items.value }"
            class="selectColor"
            @click="clickColorHandle({ type: 'fontColor', ...item, ...items })"
          ></div>
        </div>
        <!-- 背景颜色 -->
        <div v-else-if="props.currentElement.elementType == ElementType.BACK_COLOR" style="display: flex">
          <div
            v-for="(items, i) of item.children"
            :key="i"
            style="border: 1px solid #eee; width: 100%; height: 30px; margin: 2px; width: 20px; height: 20px"
            :style="{ 'background-color': items.value }"
            class="selectColor"
            @click="clickColorHandle({ type: 'bgColor', ...item, ...items })"
          ></div>
        </div>
        <!-- 插入表格 -->
        <div v-else-if="props.currentElement.elementType == ElementType.TABLE" style="display: flex">
          <div
            class="fx-row-str"
            v-for="(items, i) of item.children"
            @click="insertTable(items, index, i)"
            @mouseleave="insertTableMouseleave()"
            @mouseenter="insertTableMouseMove(index, i)"
            :key="i"
            style="margin: 1px; width: 15px; height: 15px; border: 1px solid #eee"
            :class="{
              insertTableActive: state.insertTables[0] >= index && state.insertTables[1] >= i,
              insertTableMouseMove: state.insertTables[2] >= index && state.insertTables[3] >= i,
            }"
          ></div>
        </div>
        <!-- 分割线 -->
        <div v-else-if="props.currentElement.elementType == ElementType.SEPARATOR" style="width: 250px" class="separator">
          <el-tooltip :content="item.label" placement="top">
            <div class="separator-vessel">
              <div
                :class="{
                  separatorSolid: item.value == BorderType.SOLID,
                  separatorDashed: item.value == BorderType.DASHED,
                  separatorDotted: item.value == BorderType.DOTTED,
                  separatorDouble: item.value == BorderType.DOUBLE,
                }"
              ></div>
            </div>
          </el-tooltip>
        </div>
        <!-- 分页符 -->
        <!-- <div v-else-if="props.currentElement.elementType == ElementType.PAGE_BREAK" style="width: 250px" class="pageBreak">
          <el-tooltip effect="dark" :content="item.label" placement="top-start">
            <div class="pageBreak-vessel">
              <div
                :class="{
                  separatorSolid: item.value == BorderType.SOLID,
                  separatorDashed: item.value == BorderType.DASHED,
                  separatorDotted: item.value == BorderType.DOTTED,
                  separatorDouble: item.value == BorderType.DOUBLE,
                }"
              >
                {{ item.label }}
              </div>
            </div>
          </el-tooltip>
        </div> -->
        <div
          v-else-if="props.currentElement.elementType == ElementType.UL || props.currentElement.elementType == ElementType.OL"
          style="margin: 6px; border: 1px solid #ccc; width: 50px; height: 50px; text-align: center; line-height: 42px"
        >
          <el-tooltip effect="dark" :content="item.label" placement="top-start">
            <span class="iconfont-edit" :class="'icon-edit-' + item.icon" style="font-size: 30px"></span>
          </el-tooltip>
        </div>
      </template>
      <template v-slot:bottom v-if="props.currentElement.value == 'insertTable'">
        <el-button>确定</el-button>
      </template>
    </DropDownBox>
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref, defineAsyncComponent, reactive, defineProps } from 'vue'
  import { ElementType, editHandleType, BorderType } from '../../dataset/enum/ElementType'
  import { TableDefaultData, TablecellDefaultData, initialData } from '../../dataset/constant/ElasticArea'
  import { generateRandomString } from '../../utils/generateMixed'
  import { alterpopUp, popUpConfirmed, initialization, dataRecovery } from '../../core/module/popup'
  import EditorInstance from '../../editor/Index'
  import { ActionType, EditType } from '../../dataset/enum/EventType'
  import { PxMmRate } from '../../dataset/enum/ConvertRate'

  const DropDownBox = defineAsyncComponent(() => import('../popUpBox/DropDownBox.vue'))
  const props = defineProps({
    dropDown: {
      type: Boolean,
      default: false,
    },
    currentElement: { type: Object, default: () => ({ label: '' }) },
    mousePosition: { type: DOMRect, default: () => ({}) },
    modelValue: { type: Boolean, default: false },
  })
  const state = reactive({
    currentElement: { label: '' } as any, // 当前鼠标经过的元素
    dropDown: false, // 下拉框是否显示
    mousePosition: null as DOMRect | any, // 当前鼠标经过的元素位置信息
    demonstrate: false, // 下拉框是否显示
    insertTables: [] as any[], // 插入表格数据
    modelValue: false as boolean, // 当前鼠标经过的元素是否显示下拉框
    markedWords: '' as string, // 提示框的文字内容
  })
  // 插入表格确定，表格数据处理
  const insertTable = (item: any, row: number, col: number) => {
    let tableData = JSON.parse(JSON.stringify(TableDefaultData)),
      cols = Math.floor(EditorInstance().getCursorElement().zoneWidth / (col + 1))
    let initialDatas = EditorInstance().getComputeElment().render(initialData) // 返回的是scale放大或者缩小下行间距为1测量的文本信息
    // 每行 数据
    for (let index = 0; index < col + 1; index++) {
      tableData.cols.push(cols) //  单元格宽度
    }
    for (let index = 0; index < row + 1; index++) {
      let tableCols = [] // 一列数据
      // 每行 数据
      for (let index = 0; index < col + 1; index++) {
        TablecellDefaultData.elementList = [
          {
            ...initialDatas,
            id: generateRandomString(),
          },
        ]
        tableCols.push(JSON.parse(JSON.stringify(TablecellDefaultData))) // 单元格数据
      }
      tableData.trArr.push(JSON.parse(JSON.stringify(tableCols))) //列数
      tableData.rows.push(tableData.minHeight) //每列默认高度
    }
    state.insertTables[0] = row
    state.insertTables[1] = col
    console.log('表格：', tableData)
    initialization({
      modelValue: true,
      data: tableData,
      elementType: ElementType.TABLE,
    })
  }
  // 鼠标离开tabs的下拉框
  const insertTableMouseleave = () => {
    state.insertTables.length = 2 //移除移入时数据
  }
  // 鼠标移入事件
  const insertTableMouseMove = (index: number, i: number) => {
    state.insertTables[2] = index
    state.insertTables[3] = i
  }
  // 下拉框移入移除事件 payload为false为移除下拉框，true为移入下拉框
  const DropDownBoxShow = (payload: any) => {
    // 插入表格数据初始化
    if (!payload) {
      state.insertTables.length = 0
    }
  }
  // 定义一个点击下拉菜单项的处理函数
  const clickDropDown = (item: any) => {
    // 打印点击的菜单项信息
    //是否点击的分割线
    if (
      item.value == BorderType.SOLID ||
      item.value == BorderType.DASHED ||
      item.value == BorderType.DOTTED ||
      item.value == BorderType.DOUBLE
    ) {
      initialization({
        modelValue: true,
        data: {
          borderType: item.value,
          borderWidth: 1,
          borderColor: '#000000',
          value: item.value,
          width: EditorInstance().getCursorElement().zoneWidth,
          type: ElementType.SEPARATOR,
        },
        elementType: ElementType.SEPARATOR,
      })
    }
    if (item.action == ActionType.EDIT) {
      console.log(1111111111, item)
      if (!item.children) {
        EditorInstance().setEditorEditHandle(item)
      }
    }

    //编辑器的配置
    if (props.currentElement.elementType == ElementType.PAGE_SIZE) {
      if (item.label == '自定义') {
        alterpopUp({ width: '400px', visible: true, elementType: ElementType.PAGE_SIZE, title: '页面设置', button: false })
      } else {
        EditorInstance().setEditorOption({
          width: Math.floor(item.width * PxMmRate.RATE),
          height: Math.floor(item.height * PxMmRate.RATE),
        })
      }
    } else if (props.currentElement.elementType == ElementType.PAGE_DIRECTION) {
      EditorInstance().setEditorOption({
        direction: { label: item.label, value: item.value },
      })
    } else if (props.currentElement.elementType == ElementType.PAGE_MARGIN) {
      if (item.label == '自定义') {
        alterpopUp({ width: '400px', visible: true, elementType: ElementType.PAGE_MARGIN, title: '页面设置', button: false })
      } else {
        EditorInstance().setEditorOption({
          margin: {
            name: item.value,
            marginTop: Math.floor(item.marginTop * PxMmRate.RATE),
            marginBottom: Math.floor(item.marginBottom * PxMmRate.RATE),
            marginRight: Math.floor(item.marginRight * PxMmRate.RATE),
            marginLeft: Math.floor(item.marginLeft * PxMmRate.RATE),
          },
        })
      }
    }
  }
  // 颜色选择
  const clickColorHandle = (playlod: any) => {
    console.log(222222222, playlod)
    let params = {
      ...playlod,
      editType: playlod.type == 'bgColor' ? EditType.FONT_BACKGROUND_COLOR : EditType.FONT_COLOR,
    }
    EditorInstance().setEditorEditHandle(params)
  }
</script>

<style scoped lang="scss">
  //插入表格，选择样式
  .insertTableActive {
    background-color: var(--lightBlue);
  }

  //插入表格，鼠标移动样式
  .insertTableMouseMove {
    background-color: var(--lightBlue, 0.5);
  }

  .separator {
    .separator-vessel {
      padding: 2px;
      .separatorSolid {
        height: 1px;
        background-color: #1d1b1b;
        margin: 16px 2px;
      }
      .separatorDashed {
        position: relative;
        height: 1px;
        margin: 16px 2px;
        &::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          transform: translateY(-50%);
          height: 1px; /* 虚线的高度 */
          border-top: 2px dashed #1d1b1b; /* 虚线的样式和颜色 */
        }
      }

      .separatorDotted {
        position: relative;
        height: 1px;
        margin: 16px 2px;
        &::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          transform: translateY(-50%);
          height: 1px; /* 虚线的高度 */
          border-top: 1px dashed #1d1b1b; /* 虚线的样式和颜色 */
        }
      }
      .separatorDouble {
        height: 1px;
        margin: 16px 2px;
        position: relative;
        &::before,
        &::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          height: 1px; /* 横线的高度 */
          border-top: 1px solid #000; /* 横线的样式和颜色 */
        }

        &::before {
          top: 50%;
          transform: translateY(-1px); /* 上移1px以确保两条线居中 */
        }

        &::after {
          top: 50%;
          transform: translateY(1px); /* 下移1px以确保两条线居中 */
        }
      }
    }
  }
  .selectColor {
    &:hover {
      width: 20px !important;
      height: 20px !important;
      border: 2px solid #eee !important;
    }
  }
</style>
