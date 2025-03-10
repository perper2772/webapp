<template>
  <el-form-item label="模式">
    <el-radio-group v-model="module.options.listType">
      <el-radio-button value="text">text</el-radio-button>
      <el-radio-button value="picture">picture</el-radio-button>
      <el-radio-button value="picture-card">picture-card</el-radio-button>
    </el-radio-group>
  </el-form-item>

  <el-form-item label="文件参数名">
    <el-input v-model="module.options.name" />
  </el-form-item>

  <el-form-item label="上传地址">
    <el-input v-model="module.options.action" />
  </el-form-item>

  <el-form-item label="接受上传的文件类型(多个使用 , 隔开)">
    <el-input v-model="module.options.accept" />
  </el-form-item>

  <el-form-item label="最大上传数量">
    <el-input-number v-model.number="module.options.limit" :min="1" />
  </el-form-item>

  <el-form-item label="上传请求方法">
    <el-radio-group v-model="module.options.method">
      <el-radio-button value="post">POST</el-radio-button>
      <el-radio-button value="put">PUT</el-radio-button>
      <el-radio-button value="get">GET</el-radio-button>
      <el-radio-button value="delete">DELETE</el-radio-button>
    </el-radio-group>
  </el-form-item>
</template>

<script>
  import { defineComponent, getCurrentInstance, ref, computed } from 'vue'
  export default defineComponent({
    name: 'v_upload_config',
    props: {
      module: {
        type: Object,
        default: null,
      },
    },
    components: {},
    setup(props, context) {
      const { proxy } = getCurrentInstance()
      const _this = proxy

      return {
        // ...toRefs(state),
      }
    },
  })
</script>
