<!--
 * @Author: actor
 * @Date: 2024-12-05 17:17:00
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-30 18:34:48
 * @FilePath: \webapp\2.kernel\i-editor\src\components\bar\EditorToolBar.vue
 * @Description: 编辑器工具
-->
<template>
  <div class="editor-toolbar w-pct-100 pos-rel">
    <div class="toolbar-tabs fx-row-c fx-nw p-all-4">
      <!-- 一级工具栏 -->
      <div
        v-for="(item, index) of toolBarJson"
        :key="item.name"
        :class="['toolbar-tabs-item pt-5 pb-3 m-lr-8 cur-ptr fx-row-c', toobarActiveIndex == index ? 'active' : '']"
        @click="handleToobarClick(item, index)"
      >
        <svg class="icon svg-icon" aria-hidden="true" style="width: 14px; height: 14px">
          <use :xlink:href="'#icon-edit-' + item.icon"></use>
        </svg>
        <span class="pl-2">{{ item.name }}</span>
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
          :key="child.name"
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
            <span v-if="!isTooltip" class="w-px-max-50 tx-c">{{ child.name }}</span>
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
      v-if="state.toobarChildActiveIndex != -1"
      :content="state.content"
      :mousePosition="state.mousePosition"
    ></Tooltip>
    <DropDownBox
      v-if="(state.toobarChildActiveIndex != -1 && state.dropDown) || state.demonstrate"
      :data="state.downData"
      label="label"
      @DropDownBox="DropDownBoxShow"
      :mousePosition="state.mousePosition"
    ></DropDownBox>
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
    toobarChildActiveIndex: -1,
    content: '',
    downData: [] as any, // 下拉框数据
    dropDown: false,
    mousePosition: null as DOMRect | any,
    demonstrate: false,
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
  }
  // 鼠标经过tabs的下拉框
  const handleToobarMouseMove = (event: any, child: any, index: number) => {
    state.mousePosition = event.target.getBoundingClientRect()
    state.content = child.label // 获取当前鼠标经过的元素
    state.toobarChildActiveIndex = index // 设置当前鼠标经过的元素
    state.downData = child.children // 设置下拉框数据
    // 判断是否是下拉框
    if (child.type && child.type === ElementType.DROP_DOWN) {
      state.dropDown = true
    } else {
      state.dropDown = false
    }
  }
  const handleToobarMouseleave = () => {
    setTimeout(() => {
      state.toobarChildActiveIndex = -1
    }, 500)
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
</style>
