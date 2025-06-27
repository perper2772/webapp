<template>
  <div class="page-setting">
    <el-form :model="formData" label-width="60px" class="formData">
      <el-divider style="margin-top: 10px">纸张大小</el-divider>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="宽度(W)" prop="width">
            <el-input-number controls-position="right" v-model="formData.width" style="width: 100%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="高度(H)" prop="height">
            <el-input-number controls-position="right" v-model="formData.height" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-divider style="margin-top: 10px">页面边距</el-divider>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="上(T)" prop="marginTop">
            <el-input-number controls-position="right" v-model="formData.marginTop" style="width: 100%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="下(B)" prop="marginBottom">
            <el-input-number controls-position="right" v-model="formData.marginBottom" style="width: 100%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="左(L)" prop="marginLeft">
            <el-input-number controls-position="right" v-model="formData.marginLeft" style="width: 100%" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="右(R)" prop="marginRight">
            <el-input-number controls-position="right" v-model="formData.marginRight" style="width: 100%" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-divider style="margin-top: 10px">纸张方向</el-divider>
      <el-form-item prop="width" label-width="0">
        <el-radio-group v-model="formData.direction">
          <el-radio :value="item.value" v-for="item in direction" :key="item.value" border>{{ item.label }}</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <div class="footer">
      <el-button type="primary" @click="onSubmit">保存</el-button>
      <el-button @click="dataRecovery">取消</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { watch, reactive } from 'vue'
  import { dataRecovery } from '../../../core/module/popup'
  import EditorInstance from '../../../editor/Index'
  import { paperConfig } from '../../../dataset/constant/PaperConfig'
  import { PaperDirection } from '../../../dataset/enum/Editor'

  // 组件属性定义
  const props = withDefaults(
    defineProps<{
      visible: boolean // 控制弹窗显示
    }>(),
    {}
  )

  const { direction } = paperConfig

  // 页边距设置表单数据
  const formData = reactive({
    marginTop: 0, // 上边距
    marginBottom: 0, // 下边距
    marginRight: 0, // 右边距
    marginLeft: 0, // 左边距
    width: 0, // 纸张宽度
    height: 0, // 纸张高度
    direction: PaperDirection.VERTICAL, // 默认纸张方向为纵向
  })

  // 监听弹窗显示状态，初始化表单数据
  watch(
    () => props.visible,
    () => {
      // 获取当前纸张配置
      const paper = EditorInstance()?.editorOption?.currentPaper
      // 初始化边距
      formData.marginTop = paper?.margin?.marginTop
      formData.marginBottom = paper?.margin?.marginBottom
      formData.marginLeft = paper?.margin?.marginLeft
      formData.marginRight = paper?.margin?.marginRight
      // 初始化纸张大小
      formData.width = paper?.width
      formData.height = paper?.height
      // 初始化纸张方向
      formData.direction = paper?.direction?.value
    },
    {
      immediate: true,
    }
  )

  // 保存按钮点击事件
  const onSubmit = () => {
    EditorInstance().setEditorOption({
      width: formData.width,
      height: formData.height,
      margin: {
        name: '自定义',
        marginTop: formData.marginTop,
        marginBottom: formData.marginBottom,
        marginRight: formData.marginRight,
        marginLeft: formData.marginLeft,
      },
      // 根据选择的方向值查找对应方向对象
      direction: direction.find((i) => i.value == formData.direction),
    })
    // 关闭弹窗
    dataRecovery()
  }
</script>

<style scoped lang="scss">
  .page-setting {
    border: 1px solid #e4e7ed;
    .formData {
      padding: 10px;
      :deep(.el-divider__text) {
        font-weight: bold;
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
