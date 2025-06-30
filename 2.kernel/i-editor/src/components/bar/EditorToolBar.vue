<!--
 * @Author: actor
 * @Date: 2024-12-05 17:17:00
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-27 16:46:25
 * @FilePath: \wos-web\2.kernel\i-editor\src\components\bar\EditorToolBar.vue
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
    <!-- 自定义下拉框数据 -->
    <!-- 表格 字体颜色 分割线 等 -->
    <PullDownSet
      :dropDown="state.dropDown"
      :currentElement="state.currentElement"
      :mousePosition="state.mousePosition"
      :modelValue="state.modelValue"
    ></PullDownSet>
    <input type="file" v-show="false" ref="fileInput" @change="handleFileChange" accept="image/*" />
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref, defineAsyncComponent, reactive } from 'vue'
  import { editorToolBarJson } from '../../dataset/mock/editorToolBarJson'
  import { ElementType, editHandleType, BorderType } from '../../dataset/enum/ElementType'
  // import { ActionType } from '../../dataset/enum/EventType'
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
  import { ICursorElement } from '../../interface/IElementList'
  import { PAGE, CONTROL_TYPE } from '../../dataset/constant/Common'
  const Tooltip = defineAsyncComponent(() => import('../popUpBox/Tooltip.vue'))
  const PullDownSet = defineAsyncComponent(() => import('../exhibition/PullDownSet.vue'))
  import { popUp } from '../../dataset/constant/PopupData'
  import EditorInstance from '../../editor/Index'
  import { ElMessage } from 'element-plus'
  import { alterpopUp, popUpConfirmed, initialization, initializations, dataRecovery } from '../../core/module/popup'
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
    let isCurIndex: boolean = toobarActiveIndex.value == index
    toobarDroDownJson.value = isCurIndex ? [] : flag.children
    toobarActiveIndex.value = isCurIndex ? -1 : index
    isTooltip.value = flag.type === ElementType.EDIT || flag.type === ElementType.TABLE
  }

  // 鼠标经过tabs的下拉框
  const handleToobarMouseMove = (event: any, child: any) => {
    state.mousePosition = event.target.getBoundingClientRect() // 设置下拉框位置
    state.currentElement = child // 设置当前鼠标经过的元素
    state.currentElement.width = child.width ? child.width : 'auto' // 设置下拉框宽度
    if (child.elementType == ElementType.UL || child.elementType == ElementType.OL) {
      state.currentElement.columnNumber = 4
      state.currentElement.width = '252px'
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

  /**
   * 处理工具栏鼠标移出事件。
   *
   * @returns {void} 无返回值。
   */
  const handleToobarMouseleave = () => {
    state.modelValue = false
  }

  /**
   * 处理二级点击事件
   * @param {any} child - 被点击元素的信息
   */
  const secondLevelClick = (child: any) => {
    // // 编辑操作
    // if (child.action == ActionType.EDIT) {
    //   EditorInstance().setEditorEditHandle(child)
    // }

    let cursorElement = EditorInstance().getCursorElement()
    // 设置弹出框的元素类型
    state.PopUp.elementType = child.elementType

    if (cursorElement.optionsType == CONTROL_TYPE.TYPE1) {
      // 花括号不能插入
      ElMessage({
        message: '插入失败，此区域不能插入控件',
        type: 'warning',
      })
      return false
    } else if (cursorElement.optionsType == CONTROL_TYPE.TYPE2) {
      console.log(child.elementType != ElementType.INPUT)
      if (
        child.elementType != ElementType.INPUT &&
        child.elementType != ElementType.DROP_DOWN_BOX &&
        child.elementType != ElementType.DATE &&
        child.elementType != ElementType.CHECKBOX &&
        child.elementType != ElementType.RADIO &&
        child.elementType != ElementType.BACK_COLOR &&
        child.elementType != ElementType.QR_CODE &&
        child.elementType != ElementType.IMAGE &&
        child.elementType != ElementType.SIGNATURE
      ) {
        ElMessage({
          message: '插入失败，此区域不能插入',
          type: 'warning',
        })
        return false
      }
    }

    // 如果被点击元素的类型是对话框
    if (child.type == editHandleType.DIALOG) {
      // 设置弹出框的标题
      state.PopUp.title = child.label

      // 点击日期
      // if (ElementType.DATE == child.elementType) {
      //   // 设置弹出框的宽度、可见性、按钮状态和数据
      //   state.PopUp.width = '320px'
      //   state.PopUp.visible = true
      //   state.PopUp.button = true
      //   state.PopUp.data = { ...textdateInput } // 初始化日期数据
      // }

      // 点击签名
      if (ElementType.SIGNATURE == child.elementType) {
        // 设置弹出框的宽度、可见性、按钮状态和数据
        state.PopUp.width = '520px'
        state.PopUp.visible = true
        state.PopUp.button = false
        state.PopUp.data = { ...textSignatureInput } // 初始化签名数据
      }

      //点击月经史
      if (ElementType.MENSTRUAL_HISTORY == child.elementType) {
        // 设置弹出框的宽度、可见性、按钮状态和数据
        state.PopUp.width = '400px'
        state.PopUp.visible = true
        state.PopUp.button = false
      }

      //点击特殊符号
      if (ElementType.SPECIAL_SYMBOL == child.elementType) {
        // 设置弹出框的宽度、可见性、按钮状态和数据
        state.PopUp.width = '715px'
        state.PopUp.visible = true
        state.PopUp.button = false
      }

      // 更新弹出框的状态
      alterpopUp(state.PopUp)
    } else {
      // 未点击弹出框，弹出框数据初始化
      dataRecovery()
    }

    // 点击图片
    if (ElementType.IMAGE == child.elementType) {
      // 初始化图片数据并触发文件输入框点击事件
      state.PopUp.data = { ...textImageInput } // 初始化图片数据
      fileInput.value.click()
    }

    // 点击文本框
    if (ElementType.INPUT == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textInput },
        elementType: child.elementType,
      })
    }
    // 点击时间
    if (ElementType.DATE == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textdateInput },
        elementType: child.elementType,
      })
    }
    // 点击下拉框
    else if (ElementType.DROP_DOWN_BOX == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textdropDownBox },
        elementType: child.elementType,
      })
    }
    // 点击复选框
    else if (ElementType.CHECKBOX == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textcheckInput },
        elementType: child.elementType,
      })
    }
    // 点击单选框
    else if (ElementType.RADIO == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textRadioInput },
        elementType: child.elementType,
      })
    }
    // 点击条形码
    else if (ElementType.BAR_CODE == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textBarCodeInput },
        elementType: child.elementType,
      })
    }
    // 点击二维码
    else if (ElementType.QR_CODE == child.elementType) {
      initialization({
        modelValue: true,
        data: { ...textQrCodeInput },
        elementType: child.elementType,
      })
    }
    // 点击分页符
    else if (ElementType.PAGE_BREAK == child.elementType) {
      initializations({
        modelValue: false,
        data: {
          type: child.elementType,
          value: PAGE,
          height: 0,
          width: EditorInstance().getCursorElement().zoneWidth,
        },
        elementType: child.elementType,
      })
    }
    // 未点击侧边框，侧边框数据初始化
    else {
      initialization({
        modelValue: false,
        data: {},
        elementType: child.elementType,
      })
    }
  }

  // 图片转换base64
  const handleFileChange = (event: any) => {
    const cursorElement: ICursorElement = EditorInstance().getCursorElement()
    //图片流转Base64
    const file = event.target.files[0]
    const reader = new FileReader()
    reader.onload = (e: any) => {
      const base64Data = e.target.result
      // 创建 Image 对象
      const img = new Image()
      img.onload = () => {
        const width = img.width > cursorElement.zoneWidth! ? cursorElement.zoneWidth! : img.width
        const height = img.height * (width / img.width)
        // 在这里可以对 base64Data 和尺寸进行进一步处理
        state.PopUp.data.width = width
        state.PopUp.data.height = height
        state.PopUp.data.url = base64Data
        popUpConfirmed() // 调用数据确定
        event.target.value = ''
      }
      img.src = base64Data
      //
      // 在这里可以对base64Data进行进一步处理，例如上传到服务器
      // 销毁图片数据
    }
    reader.readAsDataURL(file)
  }
</script>

<style scoped lang="scss">
  .editor-toolbar {
    background-color: var(--white);
    // box-shadow: 0 0 5px var(--darkgray);
    border-bottom: 1px solid var(--mediumgray);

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
</style>
