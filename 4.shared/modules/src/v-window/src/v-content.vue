<template>
  <header class="v-window-title" ref="headerRef">
    <div>
      <slot name="head">{{ title }}</slot>
    </div>
    <!-- <button class="v-headerbtn" @click="win_refresh"
        ><el-icon><Refresh /></el-icon
      ></button>
      <button v-if="minimize" class="v-headerbtn" @click="win_min"
        ><el-icon> <Minus /> </el-icon
      ></button>
      <button v-if="maxmize" class="v-headerbtn" @click="win_max"
        ><el-icon> <FullScreen /> </el-icon
      ></button> -->
    <button v-if="closable" class="v-headerbtn" type="button" @click="$emit('close')">
      <el-icon> <Close /> </el-icon>
    </button>
  </header>
  <div :id="bodyId" class="v-window-body">
    <slot />
  </div>
  <footer v-if="$slots.footer" class="v-window-footer">
    <slot name="footer">
      <el-button @click="cancel">取 消</el-button>
      <el-button type="primary" @click="confirm" :loading="props.loading">保 存</el-button>
    </slot>
  </footer>
  <div v-if="resizable" class="v-window-resizable" @pointerdown="MakeResizable"></div>
</template>

<script lang="ts" setup>
  import { computed, inject, ref } from 'vue'
  import { dialogInjectionKey } from './constants'
  import { windowProps } from './vwindowProps'
  import { useDraggable } from '@e-hit/shared--hooks'
  import { useVwindow } from './use-window'
  import { dialogContentEmits } from './v-content'
  import { Close } from '@element-plus/icons-vue'

  const props = defineProps(windowProps)
  defineOptions({ name: 'vContent' })
  defineEmits(dialogContentEmits)

  const { dialogRef, headerRef, bodyId } = inject(dialogInjectionKey)!

  const draggable = computed(() => props.draggable)

  const { confirm, cancel, MakeResizable } = useVwindow(props, dialogRef)

  useDraggable(dialogRef, headerRef, draggable)
</script>
