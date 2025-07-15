<template>
  <el-form-item
    :label="element.label"
    :prop="model[element.model]"
    :labelWidth="element.options?.labelWidth === 0 ? '0' : element.options?.labelWidth"
    v-if="!isHidden"
    :rules="rules"
  >
    <component :is="component" :module="element" :model="model"></component>
  </el-form-item>
</template>

<script lang="ts">
  import { computed, defineAsyncComponent, inject, markRaw, PropType, ref, defineComponent, watch } from 'vue'
  import SvgIcon from '../components/SvgIcon.vue'
  // import RichTextEditor from '../components/RichTextEditor.vue'
  import { WidgetForm } from '../config'

  export default defineComponent({
    name: 'generateFormItem',
    components: {
      SvgIcon,
      // RichTextEditor,
    },
    props: {
      config: {
        type: Object as PropType<WidgetForm['config']>,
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

      if (typeof props.element.type === 'string') {
        const path = `../v_modules/${props.element.type}.vue`
        // 开发环境直接本地动态引入
        if (import.meta.env.DEV) {
          component.value = markRaw(defineAsyncComponent(() => import(/* @vite-ignore */ path)))
        } else {
          if (Modules[path]) {
            Modules[path]().then((mod) => {
              component.value = markRaw(mod.default)
            })
          }
        }
      }

      // 设置数据绑定
      // watch(
      //   () => props.element.options.defaultValue,
      //   (val) => {
      //     props.model[props.element.model] = props.element.options.defaultValue
      //   },
      //   {
      //     immediate: true,
      //   }
      // )

      // 根据条件控制隐藏
      const generateRule = (element: any) => {
        let flag = true
        let arrResult: Boolean[] = []
        const mode = props.element.options.hidden.mode
        if (element.options.hidden.group) {
          const group = element.options.hidden.group
          for (let i = 0; i < group.length; i++) {
            const item = group[i]
            if (item.condition === '==') arrResult.push(props.model[item.field] == item.value)
            if (item.condition === '!=') arrResult.push(props.model[item.field] != item.value)
            if (item.condition === '>') arrResult.push(props.model[item.field] > item.value)
            if (item.condition === '<') arrResult.push(props.model[item.field] < item.value)
            if (item.condition === '>=') arrResult.push(props.model[item.field] >= item.value)
            if (item.condition === '<=') arrResult.push(props.model[item.field] <= item.value)
          }
        }
        if (mode === 'AND') {
          flag = arrResult.every((item) => item === true)
        } else if (mode === 'OR') {
          flag = arrResult.some((item) => item === true)
        }
        return flag
      }

      const isHidden = computed(() => {
        if (props.element.options?.hidden) {
          return generateRule(props.element)
        }
        return props.element.options?.hiding
      })

      // 根据条件控制必填
      const rules = computed(() => {
        const ruleArr = []
        let flag = true
        if (props.element.options?.$required) {
          const requireds = props.element.options.$required.group
          const mode = props.element.options.$required.mode

          for (let i = 0; i < requireds.length; i++) {
            const item = requireds[i]
            if (item.condition === '==') ruleArr.push(props.model[item.field] == item.value)
            if (item.condition === '!=') ruleArr.push(props.model[item.field] != item.value)
            if (item.condition === '>') ruleArr.push(props.model[item.field] > item.value)
            if (item.condition === '<') ruleArr.push(props.model[item.field] < item.value)
            if (item.condition === '>=') ruleArr.push(props.model[item.field] >= item.value)
            if (item.condition === '<=') ruleArr.push(props.model[item.field] <= item.value)
          }

          if (mode === 'AND') {
            flag = ruleArr.every((item) => item === true)
          } else if (mode === 'OR') {
            flag = ruleArr.some((item) => item === true)
          }

          if (flag) return [{ required: true, message: `${props.element.label}是必填项`, trigger: 'blur' }]
        }
        return []
      })

      return {
        component,
        isHidden,
        rules,
      }
    },
  })
</script>
