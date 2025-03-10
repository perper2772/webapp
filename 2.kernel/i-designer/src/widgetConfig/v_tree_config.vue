<template>
  <el-form label-width="100px">
    <el-form-item label="节点数据">
      <el-input
        type="textarea"
        v-model="localValue"
        @input="handleDataInput"
        :rows="10"
        :class="{ 'error-border': jsonError }"
        placeholder="输入示例（支持以下格式）：
            [
                { labelName: '节点1', children: [] },
                { labelName: '节点2', children: [...] }
            ]
            或多个对象逗号分隔：
            { labelName: '节点A', id: 1 }, { labelName: '节点B', id: 2 }"
      />
      <el-alert v-if="jsonError" :title="jsonError" type="error" show-icon class="error-alert" />
      <el-alert v-else title="数据格式校验通过" type="success" show-icon :closable="false" class="success-alert" />
    </el-form-item>
    <el-form-item label="容器高度">
      <el-input v-model="module.options.height" />
    </el-form-item>
    <el-form-item label="容器宽度">
      <el-input v-model="module.options.width" />
    </el-form-item>
  </el-form>
</template>

<script lang="ts">
  import { defineComponent, ref, onMounted, computed, onBeforeUnmount } from 'vue'
  import { debounce } from 'lodash-es'
  import { ElMessage } from 'element-plus'
  export default defineComponent({
    name: 'v_tree_config',
    props: {
      module: {
        type: Object,
        required: true,
      },
    },

    setup(props) {
      const localValue = ref('')
      const jsonError = ref('')
      let initialData = ''

      // JSON 解析增强处理
      const enhancedJSONParse = (str: string) => {
        try {
          // 预处理步骤
          const preprocessed = str
            .replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3') // 自动加引号
            .replace(/'/g, '"') // 单引号转双引号
            .replace(/,\s*]/g, ']') // 去除结尾逗号
            .replace(/,\s*}/g, '}') // 去除结尾逗号

          // 自动数组包裹
          const wrapped = preprocessed.trim().startsWith('[') ? preprocessed : `[${preprocessed}]`

          return JSON.parse(wrapped)
        } catch (e) {
          throw new Error(`JSON解析失败：${e.message}`)
        }
      }

      // 防抖更新（800ms）
      const debouncedUpdate = debounce((val: string) => {
        try {
          const parsed = enhancedJSONParse(val)
          jsonError.value = ''
          props.module.options.data = parsed
          localValue.value = JSON.stringify(parsed, null, 2) // 格式化回显
        } catch (e: any) {
          jsonError.value = e.message
          // 保留用户原始输入用于调试
          localValue.value = val
        }
      }, 800)

      // 输入处理
      const handleDataInput = (val: string) => {
        if (val === initialData) return
        debouncedUpdate(val)
      }

      // 初始化
      onMounted(() => {
        initialData = JSON.stringify(props.module.options.data, null, 2)
        localValue.value = initialData
      })

      // 清理
      onBeforeUnmount(() => {
        debouncedUpdate.cancel()
      })

      return {
        localValue,
        handleDataInput,
        jsonError,
      }
    },
  })
</script>

<style scoped>
  .error-border {
    :deep(.el-textarea__inner) {
      border-color: #f56c6c !important;
    }
  }

  .error-alert {
    margin-top: 10px;
  }

  .success-alert {
    margin-top: 10px;
    opacity: 0.6;

    :deep(.el-alert__title) {
      font-size: 12px;
    }
  }
</style>
