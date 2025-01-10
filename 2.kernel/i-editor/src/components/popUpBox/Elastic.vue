<template>
  <div class="Elastic" :style="computedStyle" v-if="state.visible">
    <div class="content">
      <div class="header">
        <slot name="header">
          <span>提示</span>
        </slot>
        <div class="close" @click="close()">x</div>
      </div>
      <div class="body" style="height: calc(100% - 80px)">
        <slot></slot>
      </div>
      <div class="footer" v-if="props.button">
        <slot name="footer">
          <el-button @click="confirm()">{{ props.buttonText }}</el-button>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { defineProps, ref, computed, reactive, watch, onMounted, defineEmits } from 'vue'
  const emit = defineEmits<{
    (e: 'confirm'): void
  }>()
  const props = defineProps({
    width: {
      type: String,
      default: 'auto', // 可以是具体的像素值，如 "300px"，或者 "auto" 表示自适应
    },
    height: {
      type: String,
      default: '200', // 可以是具体的像素值，如 "200px"，或者 "auto" 表示自适应
    },
    style: {
      type: Object,
      default: () => ({}),
    },
    visible: {
      type: Boolean,
      default: false,
    },
    button: {
      type: Boolean,
      default: true,
    },
    buttonText: {
      type: String,
      default: '确定',
    },
  })
  const state = reactive({
    visible: false,
  })
  watch(
    () => props.visible,
    (newVal) => {
      state.visible = newVal
    },
    {
      deep: true,
      immediate: true,
    }
  )
  const confirm = () => {
    emit('confirm') //鼠标移出
  }
  const computedStyle: any = computed(() => {
    return {
      width: props.width,
      height: props.height,
      position: 'absolute',
      top: 0,
      left: 0,
      right: '8px',
      bottom: 0,
      margin: 'auto',
      backgroundColor: 'white',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      borderRadius: '4px',
      boxSizing: 'border-box',
      overflow: 'auto',
      ...props.style,
    }
  })
  const targetElement = ref<HTMLElement | null>(null)

  const close = () => {
    state.visible = false
  }
  onMounted(() => {
    const elements = document.querySelectorAll('.my-class')
    if (elements.length > 0) {
      targetElement.value = elements[0] as HTMLElement
      console.log('Found element:', targetElement.value)
    } else {
      console.log('Element with class my-class not found')
    }
  })
</script>

<style scoped lang="scss">
  .Elastic {
    z-index: 1000;
    background-color: rgba(0, 0, 0, 0.5); // 半透明背景
    padding: 10px;
  }

  .content {
    width: 100%;
    height: 100%;
    background-color: #fff;
    .header {
      padding: 10px 0;
      border-bottom: #999 1px solid;
      display: flex;
      justify-content: space-between;
      font-size: 18px;
      font-weight: 600;
      .close {
        font-size: 20px;
        font-weight: 500;
        cursor: pointer;
        position: relative;
        top: -12px;
      }
    }
    .body {
      padding: 10px 0;
      overflow: auto;
    }
    .footer {
      position: absolute;
      bottom: 0;
      left: 10px;
      right: 10px;
      border-top: #999 1px solid;
      padding: 10px 0;
      display: flex;
      justify-content: center;
    }
  }
</style>
