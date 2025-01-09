<template>
  <DesignForm ref="designForm" />
  <el-button type="primary" @click="validate">validate</el-button>
  <!-- <displayForm ref="designFormRef" v-model="form" :formConfig="json" /> -->
</template>

<script setup>
  import { DesignForm, displayForm } from '@e-hit/shared--i-designer'
  import { ref } from 'vue'

  const designFormRef = ref('')
  const form = ref({ input_1b8a5070e3bc4b688e5187d5d8fb339b: '' })

  const validate = () => {
    designFormRef.value.validate().then((res) => {
      console.log('validate', res)
    })
  }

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
            required: false,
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
        key: '07b18639914d4e82a523529ef66ee10e',
        model: 'input_07b18639914d4e82a523529ef66ee10e',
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
            required: false,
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
        key: 'fcd34b9a00ae445fb92892e1898166cd',
        model: 'textarea_fcd34b9a00ae445fb92892e1898166cd',
        rules: [],
      },
      {
        label: '单选框组',
        type: 'radio',
        modulePath: 'v_radioGroup.vue',
        options: {
          defaultValue: '',
          required: false,
          dataType: 'string',
          pattern: '',
          placeholder: '',
          disabled: false,
          size: 'default',
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: false,
            type: 'any',
          },
          labelwidth: '0',
          style: '',
          options: [
            {
              value: 'Option',
              label: 'Option 1',
            },
            {
              value: 'Option 2',
              label: 'Option 2',
            },
            {
              value: 'Option 3',
              label: 'Option 3',
            },
          ],
          width: '',
          inline: true,
          remote: false,
          showLabel: false,
          remoteFunc: 'https://raw.githubusercontent.com/fuchengwei/vue-form-create/master/mock/mock.json',
          remoteOptions: [],
          props: {
            value: 'value',
            label: 'label',
          },
          event: {},
          hidden: {
            mode: 'and',
            group: [
              {
                type: 'field',
                field: 'input_07b18639914d4e82a523529ef66ee10e',
                condition: '==',
                value: '666',
              },
              {
                type: 'field',
                field: 'input_07b18639914d4e82a523529ef66ee10e',
                condition: '==',
                value: '888',
              },
            ],
          },
        },
        key: 'a0adf80ab86e4544bdab2b0e89c4d593',
        model: 'radio_a0adf80ab86e4544bdab2b0e89c4d593',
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
