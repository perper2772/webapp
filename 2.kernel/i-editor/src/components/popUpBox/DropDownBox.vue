<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-27 17:36:58
 * @LastEditors: actor
 * @LastEditTime: 2025-04-16 17:30:43
 * @FilePath: \webapp\2.kernel\i-editor\src\components\popUpBox\DropDownBox.vue
 * @Description: 下拉框封装
-->
<template>
  <div
    class="DropDownBox"
    v-if="state.modelValue"
    :style="computedStyle"
    @mouseleave="DropDownMouseleave()"
    @mouseenter="DropDownMouseenter()"
  >
    <slot name="main">
      <div
        v-for="(item, index) in state.data"
        :key="index"
        @click="handleClick(item)"
        :style="labelStyle(item)"
        :class="{ options: item.children == null, forbidden: item.forbidden }"
      >
        <slot name="footer" :item="item" :index="index">
          <!-- 默认显示内容 -->
          <div class="item-content" @mouseenter="(e) => subitem(e, item)">
            <p style="padding-right: 4px">
              <svg class="icon svg-icon" aria-hidden="true" v-if="item.icon" style="width: 14px; height: 14px">
                <use :xlink:href="'#icon-edit-' + item.icon"></use>
              </svg>
            </p>
            <p>{{ item[props.label ? props.label : 'label'] }}</p>
            <p style="flex: 2; text-align: right">
              <svg class="icon svg-icon" aria-hidden="true" v-if="item.children" style="width: 12px; height: 12px; color: #ccc">
                <use :xlink:href="'#icon-edit-arrowRight'"></use>
              </svg>
            </p>
          </div>
        </slot>
      </div>
    </slot>
    <slot name="bottom"> </slot>
    <div class="DropDownBox" v-if="submenu.modelValue" :style="computedStyles">
      <div
        v-for="(item, index) in submenu.data"
        :key="index"
        @click="handleClick(item)"
        :style="labelStyle(item)"
        :class="{ options: item.children == null, forbidden: item.forbidden }"
      >
        <!-- 默认显示内容 -->
        <div class="item-content">
          <p style="padding-right: 4px">
            <svg class="icon svg-icon" aria-hidden="true" v-if="item.icon" style="width: 14px; height: 14px">
              <use :xlink:href="'#icon-edit-' + item.icon"></use>
            </svg>
          </p>
          <p v-if="item.num && item.num > 0">
            <template v-for="(part, partIndex) in parseLabel(item.label)" :key="partIndex">
              <!-- 点击输入框，禁止触发handleClick点击事件 -->
              <el-input-number
                v-if="part === 'n'"
                style="width: 30px"
                v-model="item.num"
                :controls="false"
                :min="1"
                :value-on-clear="1"
                @click.stop
              />
              <span v-else>{{ part }}</span>
            </template>
          </p>
          <p v-else>{{ item[props.label ? props.label : 'label'] }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { defineProps, reactive, computed, watch, defineEmits } from 'vue'
  import { EventType } from '../../dataset/enum/EventType'
  import { ActionType } from '../../dataset/enum/EventType'
  import EditorInstance from '../../editor/Index'

  const emit = defineEmits<{
    (e: 'DropDownBox', flag?: any): void
    (e: 'click', flag?: any): void
  }>()
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    data: {
      type: Array,
      default: () => [],
    },
    label: {
      type: String,
      default: '',
    },
    value: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    width: {
      type: String,
      default: 'auto',
    },
    style: {
      type: Object,
      default: () => ({}),
    },
    labelStyle: {
      type: Object,
      default: () => ({}),
    },
    mousePosition: {
      type: Object,
      default: () => ({ x: 0, y: 0, left: 0, bottom: 0 }),
    },
    columnNumber: {
      type: Number,
      default: 1,
    },
  })

  const state = reactive({
    data: [] as any[],
    border: {},
    modelValue: false,
  })
  //二级菜单
  const submenu = reactive({
    data: [] as any[],
    mousePosition: {} as any,
    modelValue: false,
  })
  const DropDownMouseleave = () => {
    setTimeout(() => {
      state.modelValue = false
      submenu.modelValue = false
    }, 10)
    emit('DropDownBox', false) //鼠标移出
  }
  const DropDownMouseenter = () => {
    setTimeout(() => {
      state.modelValue = true
    }, 10)
    emit('DropDownBox', true) //鼠标移入
  }
  // 获取当前的子菜单标签信息
  const subitem = (e: any, item: any) => {
    if (item.children && item.children.length > 0) {
      submenu.modelValue = true
      submenu.data = item.children
      submenu.mousePosition = e.target.getBoundingClientRect()
    } else {
      submenu.modelValue = false
    }
  }
  const computedStyle: any = computed(() => {
    return {
      'min-width': '100px',
      width: props.width,
      'max-height': '400px',
      position: 'fixed',
      'z-index': 999,
      display: props.columnNumber == 1 ? 'block' : 'flex',
      'flex-wrap': 'wrap',
      left: `${props.mousePosition.left ? props.mousePosition.left : props.mousePosition.x}px`,
      top: `${props.mousePosition.bottom ? props.mousePosition.bottom : props.mousePosition.y}px`,
      'overflow-y': 'auto',
      ...props.style,
    }
  })
  const computedStyles: any = computed(() => {
    return {
      'min-width': '100px',
      width: props.width,
      'max-height': '400px',
      position: 'fixed',
      'z-index': 999,
      display: props.columnNumber == 1 ? 'block' : 'flex',
      'flex-wrap': 'wrap',
      left: `${submenu.mousePosition.right + 4}px`,
      top: `${submenu.mousePosition.top}px`,
      'overflow-y': 'auto',
      ...props.style,
    }
  })
  const labelStyle: any = (item: any) => {
    let border: any = {}
    if (item.isRightPartLine) {
      border = {
        'border-right': '1px solid #ccc',
      }
    } else if (item.isBottomPartLine) {
      border = {
        'border-bottom': '1px solid #ccc',
      }
    }
    return {
      cursor: item.forbidden ? 'not-allowed' : 'pointer',
      'line-height': '30px',
      width: `${100 / props.columnNumber}%`,
      ...border,
      ...props.labelStyle,
    }
  }
  //  parseLabel 方法检测label中是否有num，如果有则替换为数字输入框
  const parseLabel = (label: string) => {
    let parts = label.split('')
    return parts
  }
  watch(
    () => props.data,
    (newVal) => {
      state.data = newVal
    },
    {
      deep: true,
      immediate: true,
    }
  )
  watch(
    () => props.modelValue,
    (newVal) => {
      setTimeout(() => {
        state.modelValue = newVal
      }, 10)
    },
    {
      deep: true,
      immediate: true,
    }
  )
  const handleClick = (item: any) => {
    // 右键菜单
    if (props.mousePosition.type == EventType.CONTEXTMENU) {
      //
      if (item.children) return
      EditorInstance().getRightOperation().rightMenuOperation(item)
    } else {
      emit('click', item) //顶部菜单点击
      if (item.action == ActionType.EDIT) {
        EditorInstance().setEditorEditHandle(item)
      }
    }
  }
</script>

<style scoped lang="scss">
  .DropDownBox {
    background-color: white;
    border: 1px solid #ccc;

    border-radius: 4px;
    padding: 4px;

    //动画
    transition: all 0.3s ease;
    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }
    .options {
      padding: 0 2px;
      &:hover {
        background-color: #f0f0f0;
      }
    }
  }
  .forbidden {
    pointer-events: none; /* 禁用鼠标事件 */
    color: #9e9494;
  }

  .item-content {
    display: flex;
    width: 100%;
  }
  :deep(.el-input__wrapper) {
    padding-left: 0px !important;
    padding-right: 0px !important;
  }
</style>
