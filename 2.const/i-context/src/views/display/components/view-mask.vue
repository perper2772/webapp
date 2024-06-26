<template>
    <div class="view-mask" :style="{ 'z-index': props.zIndex }">
        <div class="view-mask-inner">

        </div>
    </div>
  </template>
  <script setup>
    const props = defineProps({
        zIndex:{
            type: [String,Number],
            default: function(){
                return '';
            }
        },
    })

  </script>
  <style lang="scss" scoped>
   .view-mask {
    position: absolute; /* 定位方式 */
    top: 0; /* 顶部对齐 */
    left: 0; /* 左边对齐 */
    right: 0; /* 右边对齐 */
    bottom: 0; /* 底部对齐 */
    background: rgba(0, 0, 0, 0.1); /* 半透明背景 */
    width: 100%;
    height: calc(100% - 12px);
    }
    .view-mask-inner{
        position: absolute; /* 定位方式 */
        bottom: -12px;
        background: rgba(0, 0, 0, 0.1); /* 半透明背景 */
        width: calc(100% - 12px);
        height: 12px;
    }
  </style>
  