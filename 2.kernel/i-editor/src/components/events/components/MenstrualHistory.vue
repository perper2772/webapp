<template>
  <div class="menstrual-history">
    <div class="menses">
      <el-row align="center">
        <el-col :span="24">
          月经持续
          <el-input-number v-model="computedMenses.mensesDay1" class="mx-4" :min="0" controls-position="right" />
          ~
          <el-input-number v-model="computedMenses.mensesDay2" class="mx-4" :min="0" controls-position="right" />
          天
        </el-col>
      </el-row>
      <el-row align="center">
        <el-col :span="10">
          初潮周期
          <el-input-number v-model="computedMenses.menarcheAge" class="mx-4" :min="0" controls-position="right" />
          岁
        </el-col>
        <el-col :span="4">———</el-col>
        <el-col :span="10">
          绝经年龄
          <el-input-number v-model="computedMenses.menopauseAge" class="mx-4" :min="0" controls-position="right" />
          岁
        </el-col>
      </el-row>
      <el-row align="center">
        <el-col :span="24">
          生理周期
          <el-input-number v-model="computedMenses.menstrualCycleAge1" class="mx-4" :min="0" controls-position="right" />
          ~
          <el-input-number v-model="computedMenses.menstrualCycleAge2" class="mx-4" :min="0" controls-position="right" />
          天
        </el-col>
      </el-row>
    </div>
    <div class="menses-img" ref="mensesImgRef">
      <div>
        <span>{{ computedMenses.mensesDay1 }}</span>
        -
        <span>{{ computedMenses.mensesDay2 }}</span>
        天
      </div>
      <div>
        <span>{{ computedMenses.menarcheAge }}</span>
        ———
        <span>{{ computedMenses.menopauseAge }}</span>
        岁
      </div>
      <div>
        <span>{{ computedMenses.menstrualCycleAge1 }}</span>
        -
        <span>{{ computedMenses.menstrualCycleAge2 }}</span>
        天
      </div>
    </div>
    <div class="footer">
      <el-button type="primary" @click="onSubmit">保存</el-button>
      <el-button @click="dataRecovery">取消</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { watch, ref, reactive } from 'vue'
  import { dataRecovery } from '../../../core/module/popup'
  import html2canvas from 'html2canvas'
  import { initialization } from '../../../core/module/popup'
  import { ElementType } from '../../../dataset/enum/ElementType'

  // 组件属性定义
  const props = withDefaults(
    defineProps<{
      visible: boolean // 控制弹窗显示
    }>(),
    {}
  )

  const mensesImgRef = ref()

  const computedMenses = reactive({
    mensesDay1: 0,
    mensesDay2: 0,
    menstrualCycleAge1: 0,
    menstrualCycleAge2: 0,
    menarcheAge: 0,
    menopauseAge: 0,
  })

  // 监听弹窗显示状态，初始化表单数据
  watch(
    () => props.visible,
    () => {},
    {
      immediate: true,
    }
  )

  // 保存按钮点击事件
  const onSubmit = () => {
    html2canvas(mensesImgRef.value).then((canvas: HTMLCanvasElement) => {
      const canvasData: string = canvas.toDataURL('image/jpeg', 1.0)
      initialization({
        modelValue: true,
        data: {
          ...computedMenses,
          url: canvasData,
          type: ElementType.BAR_CODE,
          width: 91,
          height: 68,
          eventAttr: ElementType.MENSTRUAL_HISTORY,
        },
      })
    })
    // 关闭弹窗
    dataRecovery()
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
      padding: 10px;
      position: absolute;
      left: -999px;
    }

    .footer {
      border-top: 1px solid #e4e7ed;
      display: flex;
      justify-content: center;
      padding: 10px 0;
    }
  }
</style>
