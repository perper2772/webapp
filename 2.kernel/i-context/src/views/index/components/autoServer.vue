<template>
  <el-drawer title="子应用连接自定义服务配置" v-model="dialogVisible" direction="rtl" size="400px" :show-close="false">
    <el-form :model="autoServerList" label-width="100px" onsubmit="return false;">
      <el-form-item v-for="(value, key) in proServerList" :label="key">
        <el-input v-model.trim="autoServerList[key]" placeholder="http://localhost:3066"></el-input>
      </el-form-item>
    </el-form>

    <div style="text-align: center; margin-top: 52vh">
      <el-button type="primary" :loading="state.loading" @click="setCUstomServer" style="width: 100px">保存</el-button>
      <el-button :loading="state.loading" @click="dialogVisible = false" style="width: 100px">取消</el-button>
    </div>
  </el-drawer>
</template>

<script setup>
  import { reactive, ref, computed } from 'vue'

  // 子组件触发父组件方法
  const emits = defineEmits(['update:modelValue', 'done'])

  // 获取子应用服务列表
  const proServerList = window.APP_GLOBAL?.ENV.PRO
  const autoServerList = ref({})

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
</script>
