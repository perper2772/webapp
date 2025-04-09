<template>
  <el-form label-width="70px" label-position="left">
    <el-form-item label="按钮文字">
      <el-input v-model="module.options.defaultValue" />
    </el-form-item>

    <el-form-item label="按钮类型">
      <el-select v-model="module.options.type">
        <el-option label="默认" value="default" />
        <el-option label="灰色" value="info" />
        <el-option label="蓝色" value="primary" />
        <el-option label="绿色" value="success" />
        <el-option label="橙色" value="warning" />
        <el-option label="红色" value="danger" />
      </el-select>
    </el-form-item>

    <el-form-item label="按钮尺寸">
      <el-select v-model="module.options.size">
        <el-option label="large" value="large" />
        <el-option label="default" value="default" />
        <el-option label="small" value="small" />
      </el-select>
    </el-form-item>

    <!-- <el-form-item label="弹窗配置">
      <el-switch v-model="module.options.dialogConfig.enable" />

      <template v-if="module.options.dialogConfig.enable">
        <el-form-item label="标题">
          <el-input v-model="module.options.dialogConfig.title" />
        </el-form-item>

        <el-form-item label="宽度">
          <el-input v-model="module.options.dialogConfig.width" />
        </el-form-item>

        <el-form-item label="高度">
          <el-input v-model="module.options.dialogConfig.height" />
        </el-form-item>

        <el-form-item label="确认按钮文字">
          <el-input v-model="module.options.dialogConfig.confirmText" />
        </el-form-item>

        <el-form-item label="取消按钮文字">
          <el-input v-model="module.options.dialogConfig.cancelText" />
        </el-form-item>
      </template>
    </el-form-item> -->
  </el-form>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    module: {
      type: Object,
      default: null,
    },
  })

  const emit = defineEmits(['update:modelValue'])

  const formData = ref({
    text: '按钮',
    type: 'primary',
    size: 'default',
  })

  watch(
    () => props.modelValue,
    (newVal) => {
      formData.value = { ...formData.value, ...newVal }
    },
    { immediate: true }
  )

  watch(
    formData,
    (newVal) => {
      emit('update:modelValue', newVal)
    },
    { deep: true }
  )
</script>
