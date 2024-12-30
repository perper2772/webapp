<!--
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-27 17:36:58
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2024-12-30 18:14:01
 * @FilePath: \webapp\2.kernel\i-editor\src\components\popUpBox\DropDownBox.vue
 * @Description: 下拉框封装
-->
<template>
  <div class="DropDownBox" :style="computedStyle" @mouseleave="DropDownMouseleave()" @mouseenter="DropDownMouseenter()">
    <div v-for="(item, index) in state.data" :key="index" @click="handleClick(item)" :style="labelStyle">
      <template> </template>
      <p v-if="props.label">{{ item[props.label] }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { defineProps, reactive, computed, watch, defineEmits } from 'vue'
  const emit = defineEmits<{
    (e: 'DropDownBox', flag?: any): void
  }>()
  const props = defineProps({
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
    position: {
      type: String,
      default: 'element', // "element" 或 "mouse"
    },
    mousePosition: {
      type: Object,
      default: () => ({ x: 0, y: 0, left: 0, bottom: 0 }),
    },
  })

  const state = reactive({
    data: [] as any[],
  })
  const DropDownMouseleave = () => {
    emit('DropDownBox', false) //鼠标移出
  }
  const DropDownMouseenter = () => {
    emit('DropDownBox', true) //鼠标移入
  }
  const computedStyle: any = computed(() => {
    return {
      ...props.style,
      width: props.width,
      height: '300px',
      position: 'fixed',
      left: `${props.mousePosition.left ? props.mousePosition.left : props.mousePosition.x}px`,
      top: `${props.mousePosition.bottom ? props.mousePosition.bottom : props.mousePosition.y}px`,
      'overflow-y': 'auto',
    }
  })
  const labelStyle: any = computed(() => {
    return {
      'line-height': '30px',
      'border-bottom': '1px solid #ccc',
      ...props.labelStyle,
    }
  })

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

  const handleClick = (item: any) => {
    console.log(item)
  }
</script>

<style scoped lang="scss">
  .DropDownBox {
    background-color: white;
    border: 1px solid #ccc;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    padding: 8px;
    border-radius: 4px;
    z-index: 1000;
    //动画
    transition: all 0.3s ease;
    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }
    //超出显示滚动条
  }
</style>
