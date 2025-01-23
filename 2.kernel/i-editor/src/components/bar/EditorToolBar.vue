<!--
 * @Author: actor
 * @Date: 2024-12-05 17:17:00
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-23 14:49:46
 * @FilePath: \webapp\2.kernel\i-editor\src\components\bar\EditorToolBar.vue
 * @Description: 编辑器工具
-->
<template>
  <div class="editor-toolbar w-pct-100 pos-rel">
    <div class="toolbar-tabs fx-row-c fx-nw p-all-4">
      <!-- 一级工具栏 -->
      <div
        v-for="(item, index) of toolBarJson"
        :key="item.label"
        :class="['toolbar-tabs-item pt-5 pb-3 m-lr-8 cur-ptr fx-row-c', toobarActiveIndex == index ? 'active' : '']"
        @click="handleToobarClick(item, index)"
      >
        <svg class="icon svg-icon" aria-hidden="true" style="width: 14px; height: 14px">
          <use :xlink:href="'#icon-edit-' + item.icon"></use>
        </svg>
        <span class="pl-2">{{ item.label }}</span>
      </div>
    </div>

    <!-- 下拉框二级菜单工具栏 -->
    <Transition name="slide">
      <div
        :class="['toobar-droDown m-lr-10 p-all-6 br-all-5 fx-row-str fx-w pos-abs l-pos-px-0 zi-99']"
        v-show="toobarDroDownJson.length > 0"
      >
        <div
          v-for="child of toobarDroDownJson"
          :key="child.label"
          class="toobar-droDown-item fx-row-t pos-rel"
          @mouseleave="handleToobarMouseleave()"
          @mouseenter="handleToobarMouseMove($event, child)"
          @click="secondLevelClick(child)"
        >
          <div :class="['p-all-5 br-all-4 cur-ptr m-lr-2', isTooltip ? 'fx-row-c' : 'fx-col-c']">
            <svg class="icon svg-icon" aria-hidden="true" :style="isTooltip ? { width: '16px', height: '16px' } : ''">
              <use :xlink:href="'#icon-edit-' + child.icon"></use>
            </svg>
            <span v-if="!isTooltip" class="w-px-max-50 tx-c">{{ child.label }}</span>
            <span>{{ child.keyboard }}</span>
            <svg
              v-if="!!child.type && child.type == editHandleType.DROP_DOWN"
              :class="['icon svg-icon', isTooltip ? 'ml-5' : '']"
              aria-hidden="true"
              style="width: 10px; height: 10px"
            >
              <use xlink:href="#icon-edit-arrowBottom"></use>
            </svg>
          </div>
          <span v-if="!!child.isRightPartLine" class="right-colLine w-px-1 h-pct-100 m-lr-5"></span>
        </div>

        <!-- 右侧关闭按钮 -->
        <svg
          class="icon svg-icon icon-edit-close pos-abs r-pos-px-5 t-pos-px-5 cur-ptr"
          aria-hidden="true"
          style="width: 14px; height: 14px"
          @click="
            () => {
              toobarDroDownJson = []
              toobarActiveIndex = -1
            }
          "
        >
          <use xlink:href="#icon-edit-close"></use>
        </svg>
      </div>
    </Transition>
    <Tooltip
      placement="top"
      v-if="isTooltip"
      :content="state.markedWords"
      :mousePosition="state.mousePosition"
      :modelValue="state.modelValue"
    ></Tooltip>
    <DropDownBox
      v-if="state.dropDown"
      :data="state.currentElement.children"
      label="label"
      :width="state.currentElement.width"
      :columnNumber="state.currentElement.columnNumber"
      @DropDownBox="DropDownBoxShow"
      @click="clickDropDown"
      :mousePosition="state.mousePosition"
      :modelValue="state.modelValue"
    >
      <template v-slot:footer="{ item, index }">
        <!-- 字体颜色 -->
        <div v-if="state.currentElement.elementType == ElementType.FONT_COLOR" style="display: flex">
          <div
            v-for="(items, i) of item.children"
            :key="i"
            style="border: 1px solid #ccc; width: 100%; height: 30px; margin: 2px; width: 20px; height: 20px"
            :style="{ 'background-color': items.value }"
            class="selectColor"
          ></div>
        </div>
        <!-- 背景颜色 -->
        <div v-else-if="state.currentElement.elementType == ElementType.BACK_COLOR" style="display: flex">
          <div
            v-for="(items, i) of item.children"
            :key="i"
            style="border: 1px solid #eee; width: 100%; height: 30px; margin: 2px; width: 20px; height: 20px"
            :style="{ 'background-color': items.value }"
            class="selectColor"
          ></div>
        </div>
        <!-- 插入表格 -->
        <div v-else-if="state.currentElement.elementType == ElementType.TABLE" style="display: flex">
          <div
            class="fx-row-str"
            v-for="(items, i) of item.children"
            @click="insertTable(items, index, i)"
            @mouseleave="insertTableMouseleave()"
            @mouseenter="insertTableMouseMove(index, i)"
            :key="i"
            style="padding: 2px; margin: 2px; width: 20px; height: 20px; border: 1px solid #eee"
            :class="{
              insertTableActive: state.insertTables[0] >= index && state.insertTables[1] >= i,
              insertTableMouseMove: state.insertTables[2] >= index && state.insertTables[3] >= i,
            }"
          ></div>
        </div>
        <!-- 分割线 -->
        <div v-else-if="state.currentElement.elementType == ElementType.SEPARATOR" style="width: 250px" class="separator">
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
        <div v-else-if="state.currentElement.elementType == ElementType.PAGE_BREAK" style="width: 250px" class="pageBreak">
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
        </div>
        <div
          v-else-if="state.currentElement.elementType == ElementType.UL || state.currentElement.elementType == ElementType.OL"
          style="margin: 6px; border: 1px solid #ccc; width: 50px; height: 50px; text-align: center; line-height: 42px"
        >
          <el-tooltip effect="dark" :content="item.label" placement="top-start">
            <span class="iconfont-edit" :class="'icon-edit-' + item.icon" style="font-size: 30px"></span>
          </el-tooltip>
        </div>
      </template>
      <template v-slot:bottom v-if="state.currentElement.value == 'insertTable'">
        <el-button>确定</el-button>
      </template>
    </DropDownBox>
    <input type="file" v-show="false" ref="fileInput" @change="handleFileChange" accept="image/*" />
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref, defineAsyncComponent, reactive } from 'vue'
  import { editorToolBarJson } from '../../dataset/mock/editorToolBarJson'
  import { ElementType, editHandleType, BorderType } from '../../dataset/enum/ElementType'
  import {
    textdateInput,
    textImageInput,
    textSignatureInput,
    textInput,
    textdropDownBox,
    textcheckInput,
    textRadioInput,
    textBarCodeInput,
    textQrCodeInput,
  } from '../../dataset/constant/ElasticArea' // 引入数据
  const DropDownBox = defineAsyncComponent(() => import('../popUpBox/DropDownBox.vue'))
  const Tooltip = defineAsyncComponent(() => import('../popUpBox/Tooltip.vue'))
  import { popUp } from '../../dataset/constant/PopupData'
  import EditorInstance from '../../editor/Index'
  import { alterpopUp, popUpConfirmed, initialization, dataRecovery } from '../../core/module/popup'
  // 数据初始化
  let toolBarJson: Ref<any> = ref(editorToolBarJson),
    toobarDroDownJson: Ref<any> = ref([]),
    toobarActiveIndex: Ref<number> = ref(-1),
    isTooltip: Ref<boolean> = ref(false),
    fileInput: Ref<any> = ref(null)

  const state = reactive({
    currentElement: { label: '' } as any, // 当前鼠标经过的元素
    dropDown: false, // 下拉框是否显示
    mousePosition: null as DOMRect | any, // 当前鼠标经过的元素位置信息
    demonstrate: false, // 下拉框是否显示
    insertTables: [] as any[], // 插入表格数据
    modelValue: false as boolean, // 当前鼠标经过的元素是否显示下拉框
    markedWords: '' as string, // 提示框的文字内容
    PopUp: popUp,
  })
  // 函数方法
  // 点击tabs切换
  const handleToobarClick = (flag: any, index: number) => {
    console.log(flag)

    let isCurIndex: boolean = toobarActiveIndex.value == index
    toobarDroDownJson.value = isCurIndex ? [] : flag.children
    toobarActiveIndex.value = isCurIndex ? -1 : index
    isTooltip.value = flag.type === ElementType.EDIT || flag.type === ElementType.TABLE
  }

  // 下拉框移入移除事件 payload为false为移除下拉框，true为移入下拉框
  const DropDownBoxShow = (payload: any) => {
    // 插入表格数据初始化
    if (!payload) {
      state.insertTables.length = 0
    }
  }
  // 鼠标经过tabs的下拉框
  const handleToobarMouseMove = (event: any, child: any) => {
    state.mousePosition = event.target.getBoundingClientRect() // 设置下拉框位置
    state.currentElement = child // 设置当前鼠标经过的元素
    state.currentElement.width = child.width ? child.width : 'auto' // 设置下拉框宽度
    if (child.elementType == ElementType.UL || child.elementType == ElementType.OL) {
      state.currentElement.columnNumber = 3
      state.currentElement.width = '192px'
    } else {
      state.currentElement.columnNumber = child.columnNumber ? child.columnNumber : 1 // 设置下拉框列数
    }
    state.modelValue = true // 设置当前鼠标经过的元素
    // 判断是否是提示框
    if (isTooltip) {
      state.markedWords = child.label
    }
    // 判断是否是下拉框
    if (state.currentElement.type && state.currentElement.type === editHandleType.DROP_DOWN) {
      state.dropDown = true
    } else {
      state.dropDown = false
    }
  }
  // 插入表格选择事件
  const insertTable = (item: any, index: number, i: number) => {
    state.insertTables[0] = index
    state.insertTables[1] = i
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

  /**
   * 处理工具栏鼠标移出事件。
   *
   * @returns {void} 无返回值。
   */
  const handleToobarMouseleave = () => {
    state.modelValue = false
  }

  const secondLevelClick = (child: any) => {
    state.PopUp.elementType = child.elementType
    if (child.type == editHandleType.DIALOG) {
      state.PopUp.title = child.label
      //点击日期
      if (ElementType.DATE == child.elementType) {
        state.PopUp.width = '320px'
        state.PopUp.visible = true
        state.PopUp.button = true
        state.PopUp.data = { ...textdateInput } //初始化日期数据
      }
      //点击签名
      if (ElementType.SIGNATURE == child.elementType) {
        state.PopUp.width = '520px'
        state.PopUp.visible = true
        state.PopUp.button = false
        state.PopUp.data = { ...textSignatureInput } // 初始化签名数据
      }
      alterpopUp(state.PopUp)
    } else {
      dataRecovery() //未点击弹出框，弹出框数据初始化
    }
    //点击图片
    if (ElementType.IMAGE == child.elementType) {
      state.PopUp.data = { ...textImageInput } // 初始化签名数据
      fileInput.value.click()
    }
    if (ElementType.INPUT == child.elementType) {
      //点击文本框
      initialization({
        modelValue: true,
        data: { ...textInput },
        elementType: child.elementType,
      })
    } else if (ElementType.DROP_DOWN_BOX == child.elementType) {
      // 点击下拉框
      initialization({
        modelValue: true,
        data: { ...textdropDownBox },
        elementType: child.elementType,
      })
    } else if (ElementType.CHECKBOX == child.elementType) {
      // 点击复选框
      initialization({
        modelValue: true,
        data: { ...textcheckInput },
        elementType: child.elementType,
      })
    } else if (ElementType.RADIO == child.elementType) {
      // 点击单选框
      initialization({
        modelValue: true,
        data: { ...textRadioInput },
        elementType: child.elementType,
      })
    } else if (ElementType.BAR_CODE == child.elementType) {
      // 点击条形码
      initialization({
        modelValue: true,
        data: { ...textBarCodeInput },
        elementType: child.elementType,
      })
    } else if (ElementType.QR_CODE == child.elementType) {
      // 点击二维码
      initialization({
        modelValue: true,
        data: { ...textQrCodeInput },
        elementType: child.elementType,
      })
    } else {
      // 未点击侧边框，侧边框数据初始化
      initialization({
        modelValue: false,
        data: {},
        elementType: child.elementType,
      })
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
          type: state.currentElement.elementType,
        },
        elementType: ElementType.SEPARATOR,
      })
    }
  }
  // 图片转换base64
  const handleFileChange = (event: any) => {
    const innerWidth: number = EditorInstance().getSize().getInnerWidth()
    //图片流转Base64
    const file = event.target.files[0]
    const reader = new FileReader()
    reader.onload = (e: any) => {
      const base64Data = e.target.result
      // 创建 Image 对象
      const img = new Image()
      img.onload = () => {
        const width = img.width > innerWidth ? innerWidth : img.width
        const height = img.height * (width / img.width)
        // 在这里可以对 base64Data 和尺寸进行进一步处理
        state.PopUp.data.width = width
        state.PopUp.data.height = height
        state.PopUp.data.url = base64Data
        popUpConfirmed() // 调用数据确定
      }
      img.src = base64Data

      // 在这里可以对base64Data进行进一步处理，例如上传到服务器
    }
    reader.readAsDataURL(file)
  }
</script>

<style scoped lang="scss">
  .editor-toolbar {
    background-color: var(--whiteGray);
    box-shadow: 0 0 5px var(--darkgray);

    .toolbar-tabs-item {
      border-bottom: 2px solid transparent;

      &.active {
        border-color: var(--lightBlue);
      }

      &:hover {
        border-color: var(--lightBlue);
      }
    }

    .toobar-droDown {
      width: calc(100% - 20px);
      box-shadow: 0px 2px 5px var(--mediumgray);
      background-color: var(--white);

      .toobar-droDown-item {
        > div {
          &:hover {
            background-color: var(--whiteGray);
          }
        }

        &.arrow {
          color: var(--jetBlack);
        }

        .right-colLine {
          background-color: var(--darkgray);
        }
      }
    }
  }

  //插入表格，选择样式
  .insertTableActive {
    background-color: var(--lightBlue);
  }

  //插入表格，鼠标移动样式
  .insertTableMouseMove {
    background-color: var(--lightBlue, 0.5);
  }

  .selectColor {
    &:hover {
      width: 20px !important;
      height: 20px !important;
      border: 2px solid #eee !important;
    }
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
</style>
