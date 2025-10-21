<template>
  <div class="auto-server">
    <el-drawer title="子应用连接自定义服务配置" v-model="dialogVisible" direction="rtl" :size="350">
     <el-form :model="autoServerList" @submit.prevent>
          <el-form-item v-for="(value, key) in proServerList" :label="key" :key="key">
            <el-input v-model.trim="autoServerList[key]" placeholder="指定服务地址"></el-input>
          </el-form-item>
        </el-form>
      <template #footer>
        <el-button type="primary" :loading="state.loading" @click="setCUstomServer">保存</el-button>
        <el-button :loading="state.loading" @click="dialogVisible = false">取消</el-button>
        <el-button :loading="state.loading" @click="reset">恢复所有服务</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
  import { reactive, ref, computed } from 'vue'
  import { message } from '@e-hit/shared--utils'

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    form: {
      type: Object,
      default: () => ({}),
    },
  })

  // 弹框开关
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  const state = reactive({
    loading: false,
  })

  // 获取子应用服务列表
  const proServerList = window.APP_GLOBAL?.ENV.PRO
  const autoServerList = ref({})

  const getInitServer = () => {
    const serverList = window.localStorage.getItem('customemServer')
    if (serverList) {
      const list = JSON.parse(serverList)
      if (list) {
        for (let key of Object.keys(list)) {
          autoServerList.value[key] = list[key]
        }
      }
    }
  }
  getInitServer()
  const setCUstomServer = function () {
    const customemServer = {}
    for (let key in autoServerList.value) {
      if (autoServerList.value[key]) {
        customemServer[key] = autoServerList.value[key]
      }
    }
    if (Object.keys(customemServer).length !== 0) {
      window.localStorage.setItem('customemServer', JSON.stringify(customemServer))
    }
    dialogVisible.value = false
  }

  const reset = () => {
    message('恢复成功')
    for (let key of Object.keys(autoServerList.value)) {
      autoServerList.value[key] = ''
    }
    window.localStorage.removeItem('customemServer')
  }
</script>
