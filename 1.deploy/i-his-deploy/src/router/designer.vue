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
            message: 'messagemessage',
            pattern: '',
            required: true,
            type: '',
          },
          labelwidth: '0',
          style: '',
          event: {
            focus: 'console.log(_this, 1222222, _this,Initializer)',
          },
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
      {
        label: '输入表格',
        type: 'v_combogrid',
        modulePath: 'v_combogrid.vue',
        options: {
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
            required: false,
            type: 'any',
          },
          style: '',
          options: [
            {
              label: 'prop1prop1 1',
              prop1: 'prop1 1',
              prop2: 'prop1 1',
            },
            {
              label: 'prop2prop2 1',
              prop1: 'prop2 1',
              prop2: 'prop2 1',
            },
          ],
          fields: ['prop1', 'label'],
          remoteFunc: null,
          columns: [
            {
              label: 'label1',
              prop: 'prop1',
            },
            {
              label: 'label1',
              prop: 'prop2',
            },
          ],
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
            {
              type: 'dblclick',
              function: '',
            },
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
            {
              type: 'dblclick',
              function: '',
            },
          ],
          showLabel: false,
          inputlabel: '',
          remote: false,
          props: {
            value: 'value',
            label: 'label',
          },
          event: {
            rowDblclick: 'console.log(row, column, event, close)',
          },
          eveName: '',
        },
        key: 'c3108b8aaa404c02a8e109a5fa69670b',
        model: 'v_combogrid_c3108b8aaa404c02a8e109a5fa69670b',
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
