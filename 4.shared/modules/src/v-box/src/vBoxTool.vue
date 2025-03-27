<template>
  <div>
    <div :class="['menu', state.menuActive ? '' : '']">
      <div :class="['toggle', state.menuActive ? 'active' : '']" @click="changeStatus"
        ><v-icon size="40px" :value="'el#Suitcase'"></v-icon>
      </div>
      <div
        :class="['iconBtn', state.iconActive == index ? 'iconActive' : '']"
        :style="{ '--i': index, '--rotate': list.length }"
        v-for="(item, index) in list"
        @click="selectNode(item, index)"
      >
        <!-- 用于悬浮显示 -->
        <el-popover placement="bottom" trigger="hover" transition="el-fade-in-linear" popper-class="popperClass">
          <template #reference>
            <v-icon :size="60" :value="item.icon || 'el#Lock'"></v-icon>
          </template>
          <div> ffffff </div>
        </el-popover>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { reactive } from 'vue'

  defineOptions({
    name: 'vBoxTool',
  })

  const props = defineProps({
    arr: {
      type: Array,
      default: () => [
        { label: '医嘱模板2', url: 'bdp/scheduleManage/scheduling/scheduling.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
      ],
    },
  })
  const emits = defineEmits(['update:modelValue', 'update:inputlabel', 'click'])
  const state = reactive({
    menuActive: false, //用于设置选中样式
    iconActive: false, //用于设置选中样式
    activeurl: 'dts/clinic/diagnosis/components/diagnosisTemplate.vue',
  })
  const changeStatus = () => {
    state.menuActive = !state.menuActive
    state.iconActive = null
  }
  const selectNode = (node, index) => {
    state.iconActive = index
    emits('click', node)
  }
</script>

<style lang="scss" scoped>
  $primary-color: rgba(135, 206, 250, 0.2);
  .dragDiv {
    position: fixed;
    right: 0;
    bottom: 0;
  }
  .menu {
    position: relative; /* 相对定位 */
    width: 300px;
    height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    .toggle {
      position: absolute;
      width: 60px;
      height: 60px;
      background: rgba(135, 206, 250, 0.6);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #fff;
      cursor: pointer;
      transition: 0.5s;
      z-index: 1;
    }
    .iconBtn {
      position: absolute;
      left: 10px;
      transform: translateX(125px);
      transform-origin: 140px;
      visibility: hidden;
      opacity: 0;
      border-radius: 50%;
      transition: 0.4s;
      :deep(.el-icon) {
        display: flex;
        justify-content: center;
        align-items: center;
        color: #2d698c;
        width: 30px;
        height: 30px;
        transform: rotate(calc((-360deg / var(--rotate) * var(--i))));
      }
      :deep(.el-icon):hover {
        color: #fff;
      }
      &:hover {
        background: #2299dd;
        color: #fff;
        box-shadow: 0 0 0 12px rgba(135, 206, 250, 1);
      }
    }
    /* icon底部背景 */
    .iconMask {
      position: absolute;
      width: 100px;
      height: 1px;
      background: transparent;
      left: calc(50% + 2.5px);
      transform-origin: 110px;
      pointer-events: none;
      transition: 0.5s;
      &::before {
        content: '';
        position: absolute;
        top: -16px;
        left: -18px;
        width: 30px;
        height: 30px;
        background: #2299dd;
        box-shadow: 0 0 0 4px rgba(135, 206, 250, 0.8);
        /* transform: rotate(calc(360deg / var(--rotate) * var(--i))); */
        border-radius: 50%;
        transition: 0.5s;
        opacity: 0;
      }
    }
  }
  .active {
    transform: rotate(360deg);
    box-shadow: 0 0 0 40px $primary-color;

    color: #fff;
  }
  .toggle.active {
    background: rgba(135, 206, 250, 0);
    color: rgba(135, 206, 250, 1);
  }
  .active ~ .iconBtn {
    visibility: visible;
    opacity: 1;
    transform: rotate(calc(360deg / var(--rotate) * var(--i))) translateX(70px);
    :deep(.el-icon) {
      visibility: visible;
    }
  }
  .menu .iconActive {
    background: #2299dd;
    box-shadow: 0 0 0 4px rgba(135, 206, 250, 1);
    color: #fff;
    &:hover {
      background: $primary-color;
    }
  }
  .active ~ .iconMask::before {
    opacity: 1;
    top: -14.5px;
    left: 45px;
    background: #2299dd;
    box-shadow: 0 0 0 4px rgba(135, 206, 250, 1);
  }
  .popperClass {
    z-index: 11;
  }
</style>
