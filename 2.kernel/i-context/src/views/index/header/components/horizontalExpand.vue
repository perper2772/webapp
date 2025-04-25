<template>
  <div class="horizontal-wrapper" ref="containerRef">
    <div class="content" ref="contentRef">
      <slot />
    </div>

    <el-button v-if="isOverflow" class="expand-btn" @click="showPopover = !showPopover" size="small" type="primary" link>
      展开
    </el-button>

    <el-popover placement="bottom-start" width="auto" trigger="click" v-model:visible="showPopover" :teleported="false">
      <template #reference>
        <!-- Invisible anchor to popover from expand button -->
        <span ref="anchorRef" class="popover-anchor"></span>
      </template>
      <div class="full-content">
        <slot />
      </div>
    </el-popover>
  </div>
</template>

<script setup>
  import { ref, onMounted, nextTick } from 'vue'

  const containerRef = ref(null)
  const contentRef = ref(null)
  const anchorRef = ref(null)
  const isOverflow = ref(false)
  const showPopover = ref(false)

  onMounted(async () => {
    await nextTick()
    const contentEl = contentRef.value
    const containerEl = containerRef.value

    if (contentEl && containerEl) {
      isOverflow.value = contentEl.scrollWidth > containerEl.clientWidth
    }
  })
</script>

<style scoped>
  .horizontal-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    padding-right: 80px; /* 给“展开按钮”腾空间 */
    display: flex;
    align-items: center;
  }

  .content {
    display: flex;
    flex-wrap: nowrap;
    overflow: hidden;
    white-space: nowrap;
    flex: 1;
  }

  .expand-btn {
    margin-left: auto;
    z-index: 1;
  }

  .popover-anchor {
    display: inline-block;
    width: 0;
    height: 0;
  }
  .full-content {
    display: flex;
    gap: 10px;
    white-space: nowrap;
    max-width: 90vw;
    overflow-x: auto;
  }
</style>
