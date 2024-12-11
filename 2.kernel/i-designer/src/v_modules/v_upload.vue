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
  import merge from 'deepmerge'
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
      const initConfig = {
        //需要保存的配置项,初始化时将这部分挂载到module.options
        defaultValue: [],
        name: '',
        action: '',
        method: '',
        listType: '',
        accept: '',
        limit: 1,
        multiple: false,
        disabled: false,
      }

      const Initializer = function () {
        if (_this.module.options) {
          _this.module.options = merge(initConfig, _this.module.options) //Object.assign(_this.options,_this.module.options)
        }
      }
      const handleUploadSuccess = (_res, _file, fileList) => {}
      Initializer()

      return {
        handleUploadSuccess,
        // ...toRefs(state),
      }
    },
  })
</script>
