<template>
  <div class="patient-card">
    <el-avatar
      :size="50"
      class="avatar"
      src="https://img.zcool.cn/community/01cfd95d145660a8012051cdb52093.png?x-oss-process=image/format,webp"
    />
    <div class="basic-info">
      <div class="ip-info">
        <template v-for="item in medicalRecordConfig.info" :key="item.key">
          <div class="item" v-if="item.hasOwnProperty('show') ? item.show : true">
            <span>{{ item.name }}: </span>
            <span :class="[item.class]">{{ pointer(patientInfo)[item.key]('--') }} </span>
          </div>
        </template>
      </div>
      <div class="zd-info"
        >主要诊断: <span>{{ patientInfo?.diag }}</span></div
      >
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, watch } from 'vue'
  import { tool } from '@e-hit/shared--utils'
  import { getPatientInfo } from '../../../api/inManage'

  const pointer: any = tool.pointer

  const props: any = defineProps({
    detailData: {
      type: Object,
      default: () => {},
    },
  })

  watch(
    () => props.detailData,
    (val) => {
      onPatientInfo()
    },
    { deep: true }
  )

  const patientInfo = ref<any>({})

  const medicalRecordConfig: any = reactive({
    info: [
      { name: '姓名', key: 'patientName', class: 'spanColor' },
      { name: '性别', key: 'genderName', class: 'spanColor' },
      { name: '年龄', key: 'age', class: 'spanColor' },
      { name: '登记号', key: 'visitRecordNo', class: 'spanColor' },
      { name: '就诊科室', key: 'deptName', class: 'spanColor' },
      { name: '主管医生', key: 'doctorName', class: 'spanColor' },
    ],
  })

  // 获取患者信息
  const onPatientInfo = () => {
    if (!props.detailData.visitRecordNo) return
    getPatientInfo({
      visitRecordNo: props.detailData.visitRecordNo,
    }).then((res: any): void => {
      let data = res.data
      patientInfo.value = data
    })
  }

  onPatientInfo()
</script>

<style scoped lang="scss">
  .patient-card {
    display: flex;
    height: 100%;
    align-items: center;
    .basic-info {
      flex: 1;
      width: 0;
      margin-left: 10px;
      white-space: nowrap;
      overflow-x: auto;
      .ip-info {
        font-size: 14px;
        display: flex;
        line-height: 25px;
        .item {
          margin-right: 20px;
        }
        .bedNo {
          font-weight: bold;
          font-size: 16px;
          color: #e6a23c;
        }
        .spanColor {
          color: #606266;
        }
      }
      .zd-info {
        line-height: 25px;
        font-size: 14px;
        span {
          color: #ff971d;
        }
      }
    }
  }
</style>
