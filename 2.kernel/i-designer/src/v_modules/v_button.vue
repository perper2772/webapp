<template>
  <el-button
    :type="module.options.type"
    :size="module.options.size"
    :disabled="module.options.disabled"
    @click="handleButtonClick"
  >
    {{ module.options.defaultValue }}
  </el-button>

  <v-window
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
  </v-window>
</template>

<script setup>
  import { ref, getCurrentInstance } from 'vue'

  const dialogVisible = ref(false)
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const emit = defineEmits(['click', 'confirm'])
  const props = defineProps({
    module: {
      type: Object,
      default: null,
    },
  })

  const handleButtonClick = () => {
    if (_this.module.options.dialogConfig?.enable) {
      dialogVisible.value = true
    } else {
      emit('click')
    }
  }

  const handleConfirm = () => {
    dialogVisible.value = false
    emit('confirm')
  }
</script>
