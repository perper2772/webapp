<template>
  <div
    class="widget-item-container"
    :style="{ border: selectWidget?.key === element.key ? '1px dashed #409eff' : '1px dashed white' }"
  >
    <el-form-item :label="element.label" :labelWidth="element.options?.labelWidth" :prop="element.model">
      <component :is="component" :module="element" :model="model" :list="list"></component>
    </el-form-item>

    <div v-if="!['v_tabs'].includes(element.type)" class="widget-view-mask"></div>
    <div class="widget-view-action" v-if="selectWidget?.key === element.key">
      <SvgIcon iconClass="DocumentCopy" @click.stop="$emit('copy')" />
      <SvgIcon iconClass="delete" @click.stop="$emit('delete')" />
    </div>
    <div class="widget-view-drag" v-if="selectWidget?.key === element.key">
      <SvgIcon iconClass="Rank" className="drag-widget" />
    </div>
  </div>
</template>

<script lang="ts">
  import { defineAsyncComponent, defineComponent, inject, markRaw, PropType, ref } from 'vue'
  import SvgIcon from '../components/SvgIcon.vue'
  // import RichTextEditor from '../components/RichTextEditor.vue'
  import type { WidgetForm } from '../config'

  export default defineComponent({
    name: 'widgetFormItem',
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
      selectWidget: {
        type: Object,
      },
      model: {
        type: Object,
      },
      list: Array,
    },
    emits: ['copy', 'delete'],
    setup(props) {
      const Modules: any = inject('Modules')
      const component = ref()

      if (typeof props.element.type === 'string') {
        const path = `../v_modules/${props.element.type}.vue`
        // 开发环境直接本地动态引入
        if (import.meta.env.DEV) {
          try {
            component.value = markRaw(defineAsyncComponent(() => import(/* @vite-ignore */ path)))
          } catch (error) {
            console.log(error)
          }
        } else {
          if (Modules[path]) {
            Modules[path]().then((mod) => {
              component.value = markRaw(mod.default)
            })
          }
        }
      }
      return {
        component,
      }
    },
  })
</script>
