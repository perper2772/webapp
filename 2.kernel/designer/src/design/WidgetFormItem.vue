<template>
  <div class="widget-item-container">
    <el-form-item :label="element.label">
      <component :is="component" :module="element"></component>
    </el-form-item>

    <div class="widget-view-action" v-if="selectWidget?.key === element.key">
      <SvgIcon iconClass="copy" @click.stop="$emit('copy')" />
      <SvgIcon iconClass="delete" @click.stop="$emit('delete')" />
    </div>
    <div class="widget-view-drag" v-if="selectWidget?.key === element.key">
      <SvgIcon iconClass="Rank" className="drag-widget" />
    </div>
  </div>
</template>

<script lang="ts">
  import { defineAsyncComponent, defineComponent, PropType } from 'vue'
  import SvgIcon from '../components/SvgIcon.vue'
  import RichTextEditor from '../components/RichTextEditor.vue'
  import { WidgetForm } from '../config/element'

  export default defineComponent({
    name: 'WidgetFormItem',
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
      selectWidget: {
        type: Object,
      },
    },
    emits: ['copy', 'delete'],
    setup(props) {
      console.log('element', props.element)

      const component = defineAsyncComponent(() => import(props.element.modulePath))
      console.log('v-input.vue', component)
      return {
        component,
      }
    },
  })
</script>
