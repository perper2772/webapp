<!--
 * @Author: actor
 * @Date: 2024-12-05 17:17:00
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-12-18 14:47:58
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
        :class="['toolbar-tabs-item pt-5 pb-3 m-lr-8 cur-ptr', toobarActiveIndex == index ? 'active' : '']"
        @click="handleToobarClick(item, index)"
      >
        <!-- <span :class="'icon iconfont fs-px-14 icon-edit-' + item.icon"></span> -->
        <span :class="'iconfont fs-px-14 icon-edit-a-08'"></span>
        <span class="pl-2">{{ item.name }}</span>
      </div>
    </div>

    <!-- 下拉框二级菜单工具栏 -->
    <Transition name="slide">
      <div
        :class="['toobar-droDown m-tb-1 m-lr-10 p-all-6 br-all-5 fx-row-str fx-w pos-abs l-pos-px-0 zi-99']"
        v-show="toobarDroDownJson.length > 0"
      >
        <div
          v-for="(child, index) of toobarDroDownJson"
          :key="child.name"
          class="toobar-droDown-item fx-row-t pos-rel"
          @mousemove="handleToobarMouseMove(index)"
          @mouseleave="toobarChildActiveIndex = -1"
        >
          <div
            :class="[
              'p-all-5 br-all-4 cur-ptr',
              isTooltip ? 'fx-row-c' : 'fx-col-c',
              toobarChildActiveIndex == index ? 'active' : '',
            ]"
            :title="isTooltip ? child.name : ''"
          >
            <!-- <svg class="icon svg-icon" aria-hidden="true">
              <use :xlink:href="'#icon-edit-' + child.icon"></use>
            </svg> -->
            <svg class="icon svg-icon" aria-hidden="true">
              <use :xlink:href="'#icon-edit-a-08'"></use>
            </svg>
            <span class="w-px-max-50 tx-c">{{ child.name }}</span>
            <span>{{ child.keyboard }}</span>
            <span
              v-if="!!child.type && child.type == ElementType.DROP_DOWN"
              :class="['icon iconfont arrow fs-px-8 icon-edit-arrowBottom', isTooltip ? 'ml-5' : '']"
            ></span>
          </div>
          <span v-if="!!child.isRightPartLine" class="right-colLine w-px-1 h-pct-100 m-lr-5"></span>
        </div>

        <!-- 右侧关闭按钮 -->
        <span
          class="icon iconfont icon-edit-close fs-px-12 pos-abs r-pos-px-5 t-pos-px-5 cur-ptr"
          @click="
            () => {
              toobarDroDownJson = []
              toobarActiveIndex = -1
            }
          "
        ></span>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref } from 'vue'
  import { editorToolBarJson } from '../../dataset/mock/editorToolBarJson'
  import { ElementType } from '../../dataset/enum/ElementType'

  // 数据初始化
  let toolBarJson: Ref<any> = ref(editorToolBarJson),
    toobarDroDownJson: Ref<any> = ref([]),
    toobarActiveIndex: Ref<number> = ref(-1),
    toobarChildActiveIndex: Ref<number> = ref(-1),
    isTooltip: Ref<boolean> = ref(false)

  // 函数方法
  // 点击tabs切换
  const handleToobarClick = (flag: any, index: number) => {
    console.log(flag, isTooltip)
    let isCurIndex: boolean = toobarActiveIndex.value == index
    toobarDroDownJson.value = isCurIndex ? [] : flag.children
    toobarActiveIndex.value = isCurIndex ? -1 : index
    isTooltip.value = flag.type === ElementType.EDIT || flag.type === ElementType.TABLE
    toobarChildActiveIndex.value = -1
  }
  // 鼠标经过tabs的下拉框
  const handleToobarMouseMove = (index: number) => {
    toobarChildActiveIndex.value = index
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
