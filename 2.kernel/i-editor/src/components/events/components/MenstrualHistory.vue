<template>
  <div class="menstrual-history">
    <div class="menses">
      <el-row align="middle">
        <el-col :span="24">
          月经持续
          <el-input-number v-model="mensesData.mensesDay1" class="mx-4" :min="0" controls-position="right" />
          ~
          <el-input-number v-model="mensesData.mensesDay2" class="mx-4" :min="0" controls-position="right" />
          天
        </el-col>
      </el-row>
      <el-row align="middle">
        <el-col :span="10">
          初潮周期
          <el-input-number v-model="mensesData.menarcheAge" class="mx-4" :min="0" controls-position="right" />
          岁
        </el-col>
        <el-col :span="4">———</el-col>
        <el-col :span="10">
          绝经年龄
          <el-input-number v-model="mensesData.menopauseAge" class="mx-4" :min="0" controls-position="right" />
          岁
        </el-col>
      </el-row>
      <el-row align="middle">
        <el-col :span="24">
          生理周期
          <el-input-number v-model="mensesData.menstrualCycleAge1" class="mx-4" :min="0" controls-position="right" />
          ~
          <el-input-number v-model="mensesData.menstrualCycleAge2" class="mx-4" :min="0" controls-position="right" />
          天
        </el-col>
      </el-row>
    </div>
    <div class="menses-img" ref="mensesImgRef">
      <div>
        <span>{{ mensesData.mensesDay1 }}</span>
        -
        <span>{{ mensesData.mensesDay2 }}</span>
        天
      </div>
      <div>
        <span>{{ mensesData.menarcheAge }}</span>
        ———
        <span>{{ mensesData.menopauseAge }}</span>
        岁
      </div>
      <div>
        <span>{{ mensesData.menstrualCycleAge1 }}</span>
        -
        <span>{{ mensesData.menstrualCycleAge2 }}</span>
        天
      </div>
    </div>
    <div class="footer">
      <el-button type="primary" @click="onSubmit" :loading="loading">确定</el-button>
      <el-button @click="onClose">取消</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'
  import { dataRecovery } from '../../../core/module/popup'
  import html2canvas from 'html2canvas'
  import { initialization } from '../../../core/module/popup'
  import { ElementType } from '../../../dataset/enum/ElementType'

  /**
   * 月经史数据类型定义
   */
  interface MenstrualHistoryData {
    mensesDay1: number
    mensesDay2: number
    menstrualCycleAge1: number
    menstrualCycleAge2: number
    menarcheAge: number
    menopauseAge: number
  }

  // 组件属性定义，支持外部关闭和数据传入
  const props = withDefaults(
    defineProps<{
      close?: () => void
      data?: MenstrualHistoryData
    }>(),
    {
      data: () => ({
        mensesDay1: 0,
        mensesDay2: 0,
        menstrualCycleAge1: 0,
        menstrualCycleAge2: 0,
        menarcheAge: 0,
        menopauseAge: 0,
      }),
    }
  )

  const mensesImgRef = ref<HTMLElement | null>(null) // 用于截图的 DOM 引用
  const loading = ref<boolean>(false)
  const mensesData = reactive<MenstrualHistoryData>(props.data)

  /**
   * 提交表单，生成图片并回调
   */
  const onSubmit = () => {
    loading.value = true
    setTimeout(() => {
      if (mensesImgRef.value) {
        html2canvas(mensesImgRef.value).then((canvas: HTMLCanvasElement) => {
          loading.value = false
          const canvasData: string = canvas.toDataURL('image/jpeg', 1.0)
          initialization({
            modelValue: true,
            data: {
              data: mensesData,
              url: canvasData,
              type: ElementType.MENSTRUAL,
              width: 105,
              height: 48,
              eventAttr: ElementType.MENSTRUAL_HISTORY,
            },
          })
        })
      } else {
        loading.value = false
      }
    }, 50)

    // 关闭弹窗
    onClose()
  }

  /**
   * 关闭弹窗，优先调用外部 close
   */
  const onClose = () => {
    props.close?.() ?? dataRecovery()
  }
</script>

<style scoped lang="scss">
  .menstrual-history {
    border: 1px solid #e4e7ed;
    overflow: hidden;
    .menses {
      color: #606266;
      text-align: center;
      padding: 30px 10px;
      display: flex;
      flex-direction: column;
      gap: 10px;

      .mx-4 {
        width: 70px;
      }
    }
    .menses-img {
      text-align: center;
      display: inline-block;
      padding: 0 5px;
      position: absolute;
      left: -999px;
      * {
        font-size: 16px;
        line-height: 16px;
      }
    }

    .footer {
      border-top: 1px solid #e4e7ed;
      display: flex;
      justify-content: center;
      padding: 10px 0;
    }
  }
</style>
