<template>
  <div class="Elastic" :style="computedStyle" v-show="state.visible">
    <div class="content">
      <div class="header">
        <slot name="header">
          <span>提示</span>
        </slot>
        <span class="iconfont-edit close" @click="close()">&#xe774;</span>
        <!-- <svg
          class="icon svg-icon icon-edit-close pos-abs r-pos-px-5 t-pos-px-5 cur-ptr close"
          aria-hidden="true"
          style="width: 10px; height: 10px"
          @click="close()"
        >
          <use xlink:href="#icon-edit-close"></use>
        </svg> -->
      </div>
      <div class="body" ref="bodyRef">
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
  import { defineProps, ref, computed, reactive, watch, onMounted, defineEmits, nextTick, onUnmounted } from 'vue'
  import { dataRecovery } from '../../core/module/popup'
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
      default: 'auto', // 可以是具体的像素值，如 "200px"，或者 "auto" 表示自适应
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
  const bodyRef = ref<HTMLElement | null>(null)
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
    emit('confirm') //
    dataRecovery()
  }
  const computedStyle: any = computed(() => {
    return {
      width: props.width,
      height: props.height,
      position: 'absolute',
      top: '20%',
      left: 0,
      right: '8px',
      margin: 'auto',
      backgroundColor: 'white',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      boxSizing: 'border-box',
      overflow: 'auto',
      ...props.style,
    }
  })

  const close = () => {
    dataRecovery()
  }
</script>
<style lang="scss">
  /**
  * 公用样式
  */
  @import '../../assets/style/base.scss';
</style>
<style scoped lang="scss">
  .Elastic {
    z-index: 1000;
    background-color: rgba(0, 0, 0, 0.5); // 半透明背景
    display: inline-block;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);
  }

  .content {
    width: 100%;
    height: 100%;
    background-color: #fff;
    .header {
      background-color: var(--v-primary-backgroud-color);
      color: var(--v-primary-text-color);
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      line-height: 30px;
      padding-left: 12px;
      .close {
        color: var(--v-primary-text-color);
        font-size: 12px;
        margin-right: 6px;
        font-weight: 500;
        cursor: pointer;
      }
    }
    .body {
      padding: 10px;
    }
    .footer {
      border-bottom: 0.5px solid #dcdfe6;
      padding: 0 0 10px 0;
      margin-bottom: 10px;
      display: flex;
      justify-content: center;
    }
  }
</style>
