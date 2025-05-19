<template>
  <div class="overlay-modal" @click="close">
    <div :class="['overlay-content', { 'is-align-center': alignCenter }]" :style="positionStyle" @click.stop>
      <component :is="component" />
    </div>
  </div>
</template>
<script setup lang="ts">
  import { onMounted, ref, VNode } from 'vue'

  const props = defineProps<{
    evt: MouseEvent
    component: () => VNode
    close: () => void
    alignCenter?: boolean
  }>()

  const positionStyle = ref({})

  const init = () => {
    if (!props.alignCenter) {
      const modal: HTMLElement | null = document.querySelector('.overlay-content')
      if (modal) {
        positionStyle.value = {
          position: 'fixed',
          zIndex: 2016,
          left: props.evt.clientX - modal.offsetWidth / 2 + 'px',
          top: props.evt.clientY + 20 + 'px',
        }
      }
    }
  }

  onMounted(() => {
    init()
  })
</script>

<style lang="scss" scoped>
  .overlay-modal {
    position: fixed;
    inset: 0;
    z-index: 2015;
    display: flex;
    .overlay-content {
      background: #ffffff;
      border: 1px solid #e4e7ed;
      box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.2);
      padding: 8px;
    }
    .is-align-center {
      margin: auto;
    }
  }
</style>
