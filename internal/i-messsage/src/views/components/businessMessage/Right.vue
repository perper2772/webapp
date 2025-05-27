<!--
 * @Author: fangxia
 * @Description: 右侧消息详情
-->
<template>
  <div class="left-container" v-if="dialogVisible">
    <div class="msg-adm">
      <div class="msg-adm-content">
        <PatientInfo :patientInfo="patientInfo" />
      </div>
    </div>
    <div class="msg-title">
      <div class="title"
        >消息标题：<span>{{ props.selectedItem.messageTitle }}</span></div
      >
      <div class="content">
        <span
          >发件人: <span>{{ props.selectedItem.sendDeptName }}</span> <span>{{ props.selectedItem.sendUserName }}</span></span
        >
        <span class="time">时间: {{ props.selectedItem.createTime }}</span>
      </div>
    </div>
    <div class="msg-content"> {{ props.selectedItem.messageContent }}</div>
    <div class="msg-footer">
      <el-button type="primary" v-if="!props.selectedItem.readStatus" @click="onRead(true)">已阅读</el-button>
      <el-button type="primary" v-if="props.selectedItem.linkAddress" @click="toDeal">去处理</el-button>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { reactive, computed, Ref, ref, watch, onMounted } from 'vue'
  import PatientInfo from './PatientInfo.vue'
  import { getPatientInfo, updateBatchReadStatus } from '../../../api/inManage'
  import { routeJump } from '@e-hit/kernel--i-context'
  import { ElMessage } from 'element-plus'
  import Bus from '../../../utils/eventBus.ts'
  const props: any = defineProps({
    selectedItem: null,
    modelValue: {
      type: Boolean,
      default: false,
    },
  })
  const patientInfo: any = ref(null)
  const emits = defineEmits(['update:modelValue'])
  const dialogVisible = computed({
    get: (): boolean => props.modelValue,
    set: (val: boolean): void => {
      emits('update:modelValue', val)
    },
  })

  // 获取患者信息
  const onPatientInfo = (row: any): void => {
    getPatientInfo({
      visitRecordNo: row.visitRecordNo,
    })
      .then((res: any): void => {
        let data = res.data
        patientInfo.value = data
      })
      .finally((): void => {})
  }

  // 提取地址和跳转参数
  function parseString(input: any) {
    const [pathPart, queryPart] = input.split('/')
    const query: any = {}
    if (queryPart) {
      for (const param of new URLSearchParams(queryPart)) {
        const [key, value] = param
        query[key] = value
      }
    }
    return {
      path: pathPart,
      query,
    }
  }
  // 阅读
  const onRead = (flag?: Boolean) => {
    updateBatchReadStatus({
      ids: [props.selectedItem.id],
    }).then((res: any): void => {
      let data = res.data
      if (data) {
        if (flag) {
          ElMessage({ message: `操作成功`, type: 'success' })
          Bus.emit('businessMessageLeftPage', data) // 触发兄弟组件的方法
          emits('update:modelValue', false)
        }
      }
    })
  }
  // 去处理
  const toDeal = (): void => {
    //  阅读
    onRead(false)
    const result = parseString(props.selectedItem.linkAddress)
    console.log(result)
    routeJump(result.path, {
      pathId: props.selectedItem.id,
      titleName: props.selectedItem.patientName,
      query: result.query,
    })
  }
  watch(
    () => props.selectedItem,
    (newVal) => {
      if (newVal) {
        console.log('接收到新数据:', newVal)
        // 执行初始化逻辑
        onPatientInfo(props.selectedItem)
      }
    },
    { deep: true, immediate: true }
  )
  // onMounted(() => {
  //   // 获取消息列表
  //   // 执行初始化逻辑
  //   onPatientInfo(props.selectedItem)
  // })
</script>
<style scoped lang="scss">
  .left-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    .msg-adm {
      width: 100%;
      height: 69px;
      border-bottom: 1px solid #ddd;
      background-color: #f7f7f7;
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .msg-adm-head {
        width: 50px;
        height: 50px;
        border-radius: 25px;
      }
      .msg-adm-content {
        flex: 1;
        height: 100%;
      }
    }
    .msg-title {
      border-bottom: 1px solid #ddd;
      height: 59px;
      padding: 0 10px;
      .title {
        line-height: 30px;
        padding-top: 5px;
        span {
          font-size: 16px;
          font-weight: bold;
        }
      }
      .content {
        color: gray;
        line-height: 24px;
        .time {
          margin-left: 20px;
        }
      }
    }
    .msg-content {
      height: 386px;
      overflow-y: auto;
      border-bottom: 1px solid #ddd;
      line-height: 1.5em;
      word-wrap: break-word;
      word-break: break-all;
      padding: 10px;
    }
    .msg-footer {
      display: flex;
      margin-top: 15px;
      align-items: flex-end;
      flex-direction: column;
    }
  }
</style>
