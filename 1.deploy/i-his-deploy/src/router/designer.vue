<template>
  <!-- <DesignForm ref="designForm" /> -->
  <displayForm ref="designForm" :formConfig="json" />
</template>

<script setup>
  import { DesignForm, displayForm } from '@e-hit/shared--i-designer'
  console.log('style.css designForm', displayForm)
  import { ref } from 'vue'

  const designFormRef = ref('')

  const json = {
    list: [
      {
        label: '单行文本',
        type: 'input',
        modulePath: 'v_input.vue',
        options: {
          defaultValue: '',
          required: false,
          dataType: 'string',
          pattern: '',
          placeholder: '',
          disabled: false,
          size: 'default',
          type: 'input',
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: true,
            type: 'any',
          },
          labelwidth: '0',
          style: '',
          event: {},
          eventList: [
            {
              type: 'focus',
              function: '',
            },
            {
              type: 'change',
              function: '',
            },
            {
              type: 'blur',
              function: '',
            },
          ],
          width: '100%',
          maxlength: null,
          prefix: '',
          suffix: '',
          prepend: '',
          append: '',
          clearable: false,
          readonly: false,
          eveName: '',
        },
        key: '940acf18d7b643e795d462bce6804f33',
        model: 'input_940acf18d7b643e795d462bce6804f33',
        rules: [],
      },
      {
        label: '多行文本',
        type: 'textarea',
        modulePath: 'v_input.vue',
        options: {
          defaultValue: '',
          required: false,
          dataType: 'string',
          pattern: '',
          placeholder: '',
          disabled: false,
          size: 'default',
          type: 'input',
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: true,
            type: 'any',
          },
          labelwidth: '0',
          style: '',
          event: {},
          eventList: [
            {
              type: 'focus',
              function: '',
            },
            {
              type: 'change',
              function: '',
            },
            {
              type: 'blur',
              function: '',
            },
          ],
          width: '100%',
          maxlength: null,
          rows: 3,
          autosize: false,
          showWordLimit: false,
          clearable: false,
          readonly: false,
          eveName: '',
        },
        key: 'cfb6a2d536a2414e917291b6db3b4f79',
        model: 'textarea_cfb6a2d536a2414e917291b6db3b4f79',
        rules: [],
      },
      {
        label: '输入表格',
        type: 'v_combogrid',
        modulePath: 'v_combogrid.vue',
        options: {
          defaultValue: '',
          required: false,
          pattern: '',
          placeholder: '',
          disabled: false,
          width: 420,
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: true,
            type: 'any',
          },
          style: '',
          options: [
            {
              label: 'label 1',
              value: 'value 1',
            },
            {
              label: 'label 3',
              value: 'value 3',
            },
            {
              label: 'label 4',
              value: 'value 4',
            },
            {
              label: 'label 2',
              value: 'value 2',
            },
          ],
          fields: ['id', 'name'],
          remoteFunc: null,
          showLabel: false,
          inputlabel: '',
          remote: false,
          props: {
            value: 'value',
            label: 'label',
          },
          event: {},
          eveName: '',
        },
        key: '16ebc1dbeec147188038f7a3911347bc',
        model: 'vc1dbe47bcfield',
        rules: [],
      },
    ],
    config: {
      size: 'default',
      hideRequiredAsterisk: false,
      styleSize: {
        width: '',
        height: '',
        margin: 'auto',
      },
      event: {},
      labelWidth: 100,
      labelPosition: 'right',
    },
  }
</script>
