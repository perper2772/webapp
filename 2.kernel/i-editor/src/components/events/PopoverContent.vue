<template>
  <div class="popover-content">
    <div class="popover-body">
      <slot />
    </div>
    <div class="popover-footer" v-if="$slots.footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
  .popover-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 0;
    .popover-body {
      padding: 10px;
      flex: 1;
      height: 0;
    }
    .popover-footer {
      border-top: 1px solid #e4e7ed;
      padding: 10px 0;
      display: flex;
      justify-content: center;
    }
  }
</style>
