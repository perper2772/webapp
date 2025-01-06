<!--
 * @Author: actor
 * @Date: 2024-12-05 17:17:00
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-01-02 15:21:57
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
          v-for="(child, index) of toobarDroDownJson"
          :key="child.label"
          class="toobar-droDown-item fx-row-t pos-rel"
          @mouseleave="handleToobarMouseleave()"
          @mouseenter="handleToobarMouseMove($event, child, index)"
        >
          <div
            :class="[
              'p-all-5 br-all-4 cur-ptr m-lr-2',
              isTooltip ? 'fx-row-c' : 'fx-col-c',
              state.toobarChildActiveIndex == index ? 'active' : '',
            ]"
          >
            <svg class="icon svg-icon" aria-hidden="true" :style="isTooltip ? { width: '16px', height: '16px' } : ''">
              <use :xlink:href="'#icon-edit-' + child.icon"></use>
            </svg>
            <span v-if="!isTooltip" class="w-px-max-50 tx-c">{{ child.label }}</span>
            <span>{{ child.keyboard }}</span>
            <svg
              v-if="!!child.type && child.type == ElementType.DROP_DOWN"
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
      v-if="state.toobarChildActiveIndex != -1 && isTooltip"
      :content="state.currentElement.label"
      :mousePosition="state.mousePosition"
    ></Tooltip>
    <DropDownBox
      v-if="(state.toobarChildActiveIndex != -1 && state.dropDown) || state.demonstrate"
      :data="state.currentElement.children"
      label="label"
      :width="state.currentElement.width"
      :columnNumber="state.currentElement.columnNumber"
      @DropDownBox="DropDownBoxShow"
      :mousePosition="state.mousePosition"
    >
      <template v-slot:footer="{ item, index }">
        <!-- 字体颜色 -->
        <div v-if="state.currentElement.value == 'fontColor'" style="display: flex">
          <div
            v-for="(items, i) of item.children"
            :key="i"
            style="border: 1px solid #ccc; width: 100%; height: 30px; margin: 2px; width: 20px; height: 20px"
            :style="{ 'background-color': items.value }"
            class="selectColor"
          ></div>
        </div>
        <!-- 背景颜色 -->
        <div v-else-if="state.currentElement.value == 'backColor'" style="display: flex">
          <div
            v-for="(items, i) of item.children"
            :key="i"
            style="border: 1px solid #eee; width: 100%; height: 30px; margin: 2px; width: 20px; height: 20px"
            :style="{ 'background-color': items.value }"
            class="selectColor"
          ></div>
        </div>
        <!-- 插入表格 -->
        <div v-else-if="state.currentElement.value == 'insertTable'" style="display: flex">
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
      </template>
      <template v-slot:bottom v-if="state.currentElement.value == 'insertTable'">
        <el-button>确定</el-button>
      </template>
    </DropDownBox>
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref, defineAsyncComponent, reactive } from 'vue'
  import { editorToolBarJson } from '../../dataset/mock/editorToolBarJson'
  import { ElementType } from '../../dataset/enum/ElementType'
  const DropDownBox = defineAsyncComponent(() => import('../popUpBox/DropDownBox.vue'))
  const Tooltip = defineAsyncComponent(() => import('../popUpBox/Tooltip.vue'))
  // 数据初始化
  let toolBarJson: Ref<any> = ref(editorToolBarJson),
    toobarDroDownJson: Ref<any> = ref([]),
    toobarActiveIndex: Ref<number> = ref(-1),
    isTooltip: Ref<boolean> = ref(false)

  const state = reactive({
    toobarChildActiveIndex: -1, // 当前鼠标经过的元素索引号
    currentElement: null as any, // 当前鼠标经过的元素
    dropDown: false, // 下拉框是否显示
    mousePosition: null as DOMRect | any, // 当前鼠标经过的元素位置信息
    demonstrate: false, // 下拉框是否显示
    insertTables: [] as any[], // 插入表格数据
  })
  // 函数方法
  // 点击tabs切换
  const handleToobarClick = (flag: any, index: number) => {
    let isCurIndex: boolean = toobarActiveIndex.value == index
    toobarDroDownJson.value = isCurIndex ? [] : flag.children
    toobarActiveIndex.value = isCurIndex ? -1 : index
    isTooltip.value = flag.type === ElementType.EDIT || flag.type === ElementType.TABLE
    state.toobarChildActiveIndex = -1
  }
  const DropDownBoxShow = (payload: any) => {
    state.demonstrate = payload
    // 插入表格数据初始化
    if (!payload) {
      state.insertTables.length = 0
    }
  }
  // 鼠标经过tabs的下拉框
  const handleToobarMouseMove = (event: any, child: any, index: number) => {
    state.mousePosition = event.target.getBoundingClientRect()
    state.currentElement = child
    state.toobarChildActiveIndex = index // 设置当前鼠标经过的元素
    state.currentElement.width = child.width ? child.width : 'auto' // 设置下拉框宽度
    state.currentElement.columnNumber = child.columnNumber ? child.columnNumber : 1 // 设置下拉框列数
    setTimeout(() => {
      state.toobarChildActiveIndex = index // 设置当前鼠标经过的元素
    }, 10)
    // 判断是否是下拉框
    if (state.currentElement.type && state.currentElement.type === ElementType.DROP_DOWN) {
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
    state.insertTables.length = 2
  }
  // 鼠标移动事件
  const insertTableMouseMove = (index: number, i: number) => {
    state.insertTables[2] = index
    state.insertTables[3] = i
  }

  const handleToobarMouseleave = () => {
    //加入计时器，鼠标移入下拉框
    setTimeout(() => {
      state.toobarChildActiveIndex = -1
    }, 10)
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
          &.active {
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
</style>
