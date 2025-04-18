<template>
  <div>打开弹框，路径引入为使用项目的文件</div>
</template>

<script setup>
  import { createBox } from '@e-hit/shared--utils'

  createBox({
    top: 100,
    right: 100,
    list: [
      {
        label: '模版',
        icon: 'iconfont#icon-menzhenzhencifeiyongfenxi',
        path: 'dts/clinic/diagnosis/components/diagnosisTemplate.vue',
        fn: (data) => {
          console.log(`->data`, data)
        },
      },
    ],
  })
</script>
