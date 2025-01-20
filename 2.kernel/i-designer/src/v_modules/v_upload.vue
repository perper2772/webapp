<template>
  <el-upload
    :name="module.options.file"
    :action="module.options.action"
    :accept="module.options.accept"
    :file-list="module.options.defaultValue"
    :listType="module.options.listType"
    :multiple="module.options.multiple"
    :limit="module.options.limit"
    :disabled="disabled || module.options.disabled"
    :on-success="handleUploadSuccess"
  >
    <el-button> <SvgIcon iconClass="Plus" style="margin-right: 10px" />点击上传 </el-button>
  </el-upload>
</template>

<script>
  import { defineComponent, getCurrentInstance } from 'vue'
  import SvgIcon from '../components/SvgIcon.vue'
  export default defineComponent({
    name: 'v_upload',
    components: {
      SvgIcon,
    },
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

      const handleUploadSuccess = (_res, _file, fileList) => {}

      return {
        handleUploadSuccess,
        // ...toRefs(state),
      }
    },
  })
</script>
