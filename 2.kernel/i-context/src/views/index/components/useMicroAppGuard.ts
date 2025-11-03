// src/micro/main/useMicroAppGuard.ts
import microApp from '@micro-zoe/micro-app'
import { reactive, ref } from 'vue'

interface CloseResponse {
  reqId: string
  allow: boolean
}


// 状态管理 
export const microState = reactive({
  microAppId: '',
})

export const tabsList = ref([])
