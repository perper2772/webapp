<template>
  <div class="menu">
    <div class="btn"><i class="iconfont icon-jiahao"></i></div>
    <span :style="{ '--i': index, '--rotate': arr.length }" v-for="(item, index) in arr" @click="selectNode(item)">
      <el-tooltip class="box-item" :content="item.label">
        <UnivIcon :value="item.icon || 'el#Lock'" color="white"></UnivIcon>
      </el-tooltip>
      <!-- <i class="iconfont icon-home">{{ item.label }}</i> -->
    </span>
  </div>
</template>

<script setup>
  const props = defineProps({
    arr: {
      type: Array,
      default: () => [
        { label: '医嘱模板', url: 'bdp/scheduleManage/scheduling/scheduling.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
        { label: '医嘱套', url: 'bdp/orderSettings/orderKitMaintain/orderDetails.vue' },
      ],
    },
  })

  const emits = defineEmits(['update:modelValue', 'update:inputlabel', 'click'])

  const selectNode = (node) => {
    emits('click', node)
  }
</script>

<style lang="scss" scoped>
  .menu {
    position: relative; /* 相对定位 */
    width: 200px;
    height: 200px;
    display: flex; /* 弹性布局 */
    justify-content: center; /* 居中排列 */
    align-items: center;
  }

  .btn {
    position: absolute; /* 绝对定位 */
    z-index: 1; /* 设置加号的堆叠层级，使加号优先显示 */
    width: 60px;
    height: 60px;
    background-color: rgba(135, 206, 250, 0.3); /* 背景色 */
    display: flex; /* 弹性布局 */
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    border-radius: 50%; /* 设置按钮圆形 */
    cursor: pointer; /* 鼠标悬停变小手*/
    transition: all 1.25s;
  }
  .btn i {
    font-size: 32px; /* 调整加号的大小 */
  }

  .menu span {
    width: 40px;
    height: 40px;
    position: absolute; /* 绝对定位 */
    left: 0; /* 初始位置靠左 */
    display: flex; /* 弹性布局 */
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    border-radius: 50%; /* 设置span标签为圆形 */
    cursor: pointer; /* 鼠标悬停是为小手 */
    transform-origin: 100px; /* 旋转式的起始位置 */
    transition: 0.5s; /* 动画效果时间 */
    transform: rotate(0deg) translateX(80px); /* 沿着水平方向向右移动80个像素，但不进行旋转 */
  }

  .menu:hover span {
    transform: rotate(calc(360deg / var(--rotate) * var(--i))); /* 旋转工具标签 */
    background-color: #2299dd; /* 背景色 */
  }

  .menu span i {
    transform: rotate(calc(360deg / var(--rotate) * var(--i))); /*设置8个图标自带负角度，保证转过来是正的*/
  }

  .menu:hover .btn {
    transform: rotate(315deg); /* 旋转加号标签 */
  }
</style>
