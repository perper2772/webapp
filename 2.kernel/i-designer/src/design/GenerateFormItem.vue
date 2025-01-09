<template>
  {{ isShow }}
  <el-form-item :label="element.label" :prop="element.model">
    <component :is="component" :module="element"></component>
  </el-form-item>
</template>

<script lang="ts">
  import { computed, defineAsyncComponent, inject, markRaw, PropType, ref, defineComponent, watch } from 'vue'
  import SvgIcon from '../components/SvgIcon.vue'
  import RichTextEditor from '../components/RichTextEditor.vue'
  import { WidgetForm } from '../config'

  export default defineComponent({
    name: 'generateFormItem',
    components: {
      SvgIcon,
      RichTextEditor,
    },
    props: {
      config: {
        type: Object as PropType<WidgetForm['config']>,
        required: true,
      },
      element: {
        type: Object,
        required: true,
      },
      model: {
        type: Object,
        required: true,
      },
      disabled: {
        type: Boolean,
        required: true,
      },
      modelValue: {
        type: [String, Number, Boolean, Array, Object],
      },
    },
    emits: ['update:modelValue'],
    setup(props, { emit }) {
      const Modules: any = inject('Modules')
      const component = ref()

      if (typeof props.element.modulePath === 'string') {
        const path = `../v_modules/${props.element.modulePath}`
        // 开发环境直接本地动态引入
        if (import.meta.env.DEV) {
          component.value = markRaw(defineAsyncComponent(() => import(path)))
        } else {
          if (Modules[path]) {
            Modules[path]().then((mod) => {
              component.value = markRaw(mod.default)
            })
          }
        }
      }

      watch(
        () => props.modelValue,
        (val) => {
          props.element.options.defaultValue = val
        },
        {
          immediate: true,
        }
      )

      // 设置数据绑定
      watch(
        () => props.element.options.defaultValue,
        (val) => {
          props.model[props.element.model] = props.element.options.defaultValue
        },
        {
          immediate: true,
        }
      )

      const generateRule = (element: any) => {
        console.log('fffffffff', props.model)
        console.log('fffffffff', element.options.hidden.group[0].field, props.element.options.hidden.mode)
        console.log('fffffffff', props.model[props.element.options.hidden.group[0].field])
      }

      const isShow = computed(() => {
        if (props.element.options.hidden) {
          return generateRule(props.element)
        }
        return true
      })

      return {
        component,
        isShow,
      }
    },
  })
</script>
