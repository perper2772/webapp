<template>
  <!-- <DesignForm ref="designForm" /> -->
  <el-button type="primary" @click="validate">validate</el-button>
  <el-button type="primary" @click="form.number_4aa467438aa24dc9bb9d59858b115b7b++">form</el-button>
  <el-button type="primary" @click="console.log('form', form)">form</el-button>
  <displayForm ref="designFormRef" v-model="form" :formConfig="json" />
  <!-- <displayForm ref="designFormRef" v-model="form" formId="88" /> -->
</template>

<script setup>
  import { DesignForm, displayForm } from '@e-hit/shared--i-designer'
  import { ref } from 'vue'

  const designFormRef = ref('')
  const form = ref({ number_4aa467438aa24dc9bb9d59858b115b7b: 66, input_07b18639914d4e82a523529ef66ee10e: '39914d4e82a' })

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
      {
        label: '输入表格',
        type: 'v_combogrid',
        modulePath: 'v_combogrid.vue',
        options: {
          defaultValue: '',
          showLabel: false,
          inputlabel: '',
          remote: false,
          options: [
            {
              label: 'label',
              value: 'value1',
            },
            {
              label: 'label 2',
              value: 'value 2',
            },
            {
              label: 'label 3',
              value: 'value 3',
            },
          ],
          props: {
            value: 'value',
            label: 'label',
          },
          disabled: false,
          pagination: false,
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: false,
            type: 'any',
          },
          event: {
            rowDblclick: `console.log(_this, row);
              patchValue('input_27b', row.value);
              patchValue('input_07b18639914d4e82a523529ef66ee10e', row.label);
            `,
          },
          required: false,
          pattern: '',
          placeholder: '',
          width: 420,
          style: '',
          fields: ['value', 'label'],
          remoteFunc: null,
          requestArgs: [
            {
              label: 'label',
              value: 'value',
            },
          ],
          columns: [
            {
              label: 'label',
              prop: 'prop',
            },
            {
              label: 'label 2',
              prop: 'prop 2',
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
              type: 'rowDblclick',
              function: 'console.log(row)',
            },
          ],
          eveName: '',
        },
        key: '1f73debdbe704baaa15ed6c285f01df6',
        model: 'v_combogrid_1f73debdbe704baaa15ed6c285f01df6',
        rules: [],
      },
      {
        label: '单行文本fffffff',
        type: 'input',
        modulePath: 'v_input.vue',
        options: {
          width: '100%',
          defaultValue: '',
          placeholder: '',
          maxlength: null,
          prefix: '',
          suffix: '',
          prepend: '',
          append: '',
          disabled: false,
          clearable: false,
          readonly: false,
          required: false,
          size: 'default',
          labelwidth: '0',
          style: '',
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
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: false,
            type: 'any',
          },
          event: {},
          eveName: '',
        },
        key: '27bea2f4bcaf4ba6a6ba95a42a61b90a',
        model: 'input_27b',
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
