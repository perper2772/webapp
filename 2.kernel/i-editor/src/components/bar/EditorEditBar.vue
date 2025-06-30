<!--
 * @Author: actor
 * @Date: 2024-12-05 17:17:00
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-06-27 17:18:42
 * @FilePath: \wos-web\2.kernel\i-editor\src\components\bar\EditorEditBar.vue
 * @Description: 编辑器工具
-->
<template>
  <div class="editor-Editbar w-pct-100">
    <div :class="['editbar pt-10 pb-10 fx-row-str fx-w']" v-show="editBarJson.length > 0">
      <div
        v-for="child of editBarJson"
        :key="child.label"
        class="editbar-item fx-row-t pos-rel"
        @mouseleave="handleToobarMouseleave()"
        @mouseenter="handleToobarMouseMove($event, child)"
        @click="secondLevelClick(child)"
      >
        <div :class="['p-all-5 br-all-4 cur-ptr m-lr-2 fx-row-c']">
          <svg class="icon svg-icon" aria-hidden="true" style="width: 15px; height: 15px">
            <use :xlink:href="'#icon-edit-' + child.icon"></use>
          </svg>
          <svg
            v-if="!!child.type && child.type == editHandleType.DROP_DOWN"
            class="icon svg-icon ml-3"
            aria-hidden="true"
            style="width: 10px; height: 10px"
          >
            <use xlink:href="#icon-edit-arrowBottom"></use>
          </svg>
        </div>
        <span v-if="!!child.isRightPartLine" class="right-colLine w-px-1 h-pct-100 m-lr-5"></span>
      </div>
    </div>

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
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref, defineAsyncComponent, reactive } from 'vue'
  import { editorEdit } from '../../dataset/mock/editorToolBarJson'
  import { ElementType, editHandleType } from '../../dataset/enum/ElementType'
  import { ActionType } from '../../dataset/enum/EventType'
  const Tooltip = defineAsyncComponent(() => import('../popUpBox/Tooltip.vue'))
  const PullDownSet = defineAsyncComponent(() => import('../exhibition/PullDownSet.vue'))
  import { popUp } from '../../dataset/constant/PopupData'
  import EditorInstance from '../../editor/Index'

  // 数据初始化
  let editBarJson: Ref<any> = ref(editorEdit),
    isTooltip: Ref<boolean> = ref(true)

  const state = reactive({
    currentElement: { label: '' } as any, // 当前鼠标经过的元素
    dropDown: false, // 下拉框是否显示
    mousePosition: null as DOMRect | any, // 当前鼠标经过的元素位置信息
    modelValue: false as boolean, // 当前鼠标经过的元素是否显示下拉框
    markedWords: '' as string, // 提示框的文字内容
    PopUp: popUp,
  })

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
    // 编辑操作
    if (child.action == ActionType.EDIT) {
      console.log(1111111111, child)
      EditorInstance().setEditorEditHandle(child)
    }
  }
</script>

<style scoped lang="scss">
  .editor-Editbar {
    background-color: var(--lightGray);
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

    .editbar {
      background-color: var(--white);
      .editbar-item {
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
