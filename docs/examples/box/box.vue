<template>
  <div> Box</div>
</template>

<script setup>
  import { createBox } from '@e-hit/shared--utils'

  createBox({
    list: [
      {
        label: '模版',
        fn: (data) => {
          console.log(`->data`, data)
        },
      },
    ],
  })
</script>
