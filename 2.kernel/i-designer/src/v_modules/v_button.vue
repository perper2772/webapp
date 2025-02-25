<template>
  <el-button :type="module.options.type" :size="module.options.size" :disabled="module.options.disabled" @click="clickEvt">
    {{ module.options.defaultValue }}
  </el-button>

  <!-- <v-window
    v-if="module.options.dialogConfig?.enable"
    v-model="dialogVisible"
    :title="module.options.dialogConfig.title"
    :width="module.options.dialogConfig.width"
    :height="module.options.dialogConfig.height"
  >
    <template #footer>
      <el-button @click="dialogVisible = false">
        {{ module.options.dialogConfig.cancelText }}
      </el-button>
      <el-button type="primary" @click="handleConfirm">
        {{ module.options.dialogConfig.confirmText }}
      </el-button>
    </template>
  </v-window> -->
</template>

<script setup>
  import { ref, getCurrentInstance, watchEffect, inject, computed } from 'vue'

  const dialogVisible = ref(false)
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const props = defineProps({
    module: {
      type: Object,
      default: null,
    },
    model: {
      type: Object,
    },
  })
  const formModel = inject('formModel', {})
  const $api = inject('$api', {})
  // $api.openDialogue('窗口ID')
  const clickEvt = () => {
    if (props.module.options.event.click) {
      new Function('$api', props.module.options.event.click)($api)
    }
  }
  watchEffect(() => {
    if (props.module.options.event?.effect) {
      new Function('model', props.module.options.event.effect)(formModel.value)
    }
  })
</script>
