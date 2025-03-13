<template>
  <template v-for="(element, index) of widgetForm.list" :key="element.model">
    <template v-if="element.type === 'grid'">
      <el-row
        type="flex"
        v-if="element.key"
        :key="element.key"
        :gutter="element.options.gutter ?? 0"
        :justify="element.options.justify"
        :align="element.options.align"
        :style="computedStyles(element)"
      >
        <el-col v-for="(col, colIndex) of element.columns" :key="colIndex" :span="col.span ?? 0">
          <generateFormItem
            :model="model"
            :element="colItem"
            v-for="colItem of col.list"
            :key="colItem.key"
            :disabled="disabled"
          />
        </el-col>
      </el-row>
    </template>
    <template v-if="element.type === 'position'">
      <div class="locationAttribute" :style="locationAttribute(element.options)">
        <template v-for="(col, colIndex) of element.columns" :key="colIndex">
          <generateFormItem
            :model="model"
            :element="colItem"
            v-for="colItem of col.list"
            :key="colItem.key"
            :disabled="disabled"
          />
        </template>
      </div>
    </template>

    <generateFormItem
      v-if="element.type !== 'grid' && element.type !== 'position' && element.type !== 'v_dialogue' && !element.hidden"
      :element="element"
      :model="model"
      :disabled="disabled"
    />
  </template>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import generateFormItem from './generateFormItem.vue'
  defineOptions({ name: 'renderForm' })

  // 接收父组件传来的方法
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    model: {
      type: Object,
      default: () => ({}),
    },
    widgetForm: {
      type: Object,
      default: () => ({}),
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    element: {
      type: Object,
      default: () => ({}),
    },
    group: {
      type: Object,
      default: () => ({ name: 'form-design' }),
    },
    handle: {
      type: String,
      default: '.drag-widget',
    },
    animation: {
      type: Number,
      default: 200,
    },
    class: {
      type: String,
      default: '',
    },
    itemKey: {
      type: String,
      default: 'key',
    },
    ghostClass: {
      type: String,
      default: 'ghost',
    },
    configType: String,
    list: Array,
    name: {
      type: String,
      default: 'fade',
    },
    tag: {
      type: String,
      default: 'div',
    },
  })

  const dialogueVisible = ref(true)

  const locationAttribute = (options: any) => {
    return {
      width: options.width,
      minHeight: options.height,
      top: options.top,
      left: options.left,
    }
  }

  const computedStyles = (element) => {
    const customStyle =
      element.options.style &&
      element.options.style.split(';').reduce((acc, style) => {
        const [key, value] = style.split(':').map((s) => s.trim())
        if (key && value) {
          acc[key] = value
        }
        return acc
      }, {})
    return customStyle
  }
</script>
