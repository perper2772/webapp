<template>
  <div class="request-headers">
    <!-- 请求头配置抽屉 -->
    <el-drawer title="请求头配置" v-model="dialogVisible" direction="rtl" :size="350" @open="open">
      <el-form :model="formData" @submit.prevent ref="formDataRef">
        <!-- 动态渲染请求头配置项 -->
        <div class="row-item" v-for="(item, index) in formData.list" :key="item.id">
          <div class="form-keys">
            <el-form-item :label="'配置' + (index + 1)" :prop="'list.' + index + '.key'">
              <el-input v-model.trim="item.key" placeholder="Key" />
            </el-form-item>
            <el-form-item :prop="'list.' + index + '.value'">
              <el-input v-model.trim="item.value" placeholder="Value" />
            </el-form-item>
          </div>
          <div class="btn-group">
            <!-- 添加配置项按钮 -->
            <el-button type="primary" :icon="Plus" circle @click="onAdd" />
            <!-- 删除配置项按钮，至少保留一个 -->
            <el-button type="danger" :icon="Minus" circle @click="onDel(index)" :disabled="formData.list.length <= 1" />
          </div>
        </div>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="onSubmit">保存</el-button>
        <el-button @click="onReset">重置</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, computed } from 'vue'
  import { Plus, Minus } from '@element-plus/icons-vue'
  import { ElMessage } from 'element-plus'
  // 请求头配置项类型定义
  interface HeaderItem {
    id: number
    key: string
    value: string
  }

  // 组件事件定义
  const emits = defineEmits<{
    (e: 'update:modelValue', value: boolean): void
  }>()

  // 组件属性定义
  const props = defineProps<{
    modelValue: boolean
  }>()

  // 表单引用
  const formDataRef = ref()

  // 表单数据，包含请求头配置列表
  const formData = reactive<{ list: HeaderItem[] }>({
    list: [{ id: 1, key: '', value: '' }],
  })

  // 控制抽屉显示
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val: boolean) => {
      emits('update:modelValue', val)
    },
  })

  // 保存配置到本地存储，只保存 key 和 value 都不为空的项
  const onSubmit = (): void => {
    const data = formData.list.filter((item) => item.key && item.value)
    if (data.length) {
      localStorage.setItem('requestHeaders', JSON.stringify(data))
    } else {
      localStorage.removeItem('requestHeaders')
    }
    ElMessage.success('保存成功')
  }

  // 重置表单
  const onReset = (): void => {
    formData.list = [{ id: 1, key: '', value: '' }]
    localStorage.removeItem('requestHeaders')
    ElMessage.success('重置成功')
  }

  // 添加请求头配置项
  const onAdd = (): void => {
    formData.list.push({
      id: Date.now(),
      key: '',
      value: '',
    })
  }

  // 删除指定索引的配置项，至少保留一个
  const onDel = (index: number): void => {
    if (formData.list.length > 1) {
      formData.list.splice(index, 1)
    }
  }

  // 打开抽屉时加载本地存储的配置
  const open = () => {
    const data = localStorage.getItem('requestHeaders')
    if (data) formData.list = JSON.parse(data) || []
  }
</script>

<style lang="scss" scoped>
  .row-item {
    display: flex;
    gap: 10px;
    .form-keys {
      display: flex;
      flex: 1;
      width: 0;
      gap: 10px;
    }
  }
</style>
