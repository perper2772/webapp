<template>
  <!-- <DesignForm ref="designForm" /> -->
  <el-button type="primary" @click="validate">validate</el-button>
  <displayForm ref="designFormRef" v-model="form" :formConfig="json" />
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
            message: 'messagemessage',
            pattern: '',
            required: true,
            type: '',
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
        key: '1b8a5070e3bc4b688e5187d5d8fb339b',
        model: 'input_1b8a5070e3bc4b688e5187d5d8fb339b',
        rules: [],
      },
      {
        label: '单选框组',
        type: 'radio',
        modulePath: 'v_radioGroup.vue',
        options: {
          defaultValue: 'Option 3',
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
        },
        key: '16c1947f7c8a4c1ea4ff4f3c3b602df2',
        model: 'radio_16c1947f7c8a4c1ea4ff4f3c3b602df2',
        rules: [],
      },
      {
        label: '多行文本',
        type: 'textarea',
        modulePath: 'v_input.vue',
        options: {
          defaultValue: 'sddddddddddddfffffffffff',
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
        key: '170649eb39e64325b5fac261934e75a3',
        model: 'textarea_170649eb39e64325b5fac261934e75a3',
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
