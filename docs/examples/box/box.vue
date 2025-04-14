<template>
  <div> 默认常规使用, fn 内的方法点击时触发</div>
</template>

<script setup>
  import { createBox } from '@e-hit/shared--utils'

  createBox({
    top: 400,
    right: 100,
    list: [
      {
        label: '模版',
        icon: 'iconfont#icon-menzhenzhencifeiyongfenxi',
        fn: (data) => {
          console.log(`->data`, data)
        },
      },
    ],
  })
</script>
