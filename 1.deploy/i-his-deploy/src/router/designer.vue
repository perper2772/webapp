<template>
  {{ form }}
  <DesignForm ref="designForm" />
  <el-button type="primary" @click="validate">validate</el-button>
  <el-button type="primary" @click="form.number_4aa467438aa24dc9bb9d59858b115b7b++">form</el-button>
  <el-button type="primary" @click="console.log('form', form)">form</el-button>
  <!-- <displayForm ref="designFormRef" v-model="form" :formConfig="json" /> -->
  <!-- <displayForm ref="designFormRef" v-model="form" formId="92" /> -->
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
        label: '表格',
        type: 'v_table',
        modulePath: 'v_table.vue',
        options: {
          defaultValue: '',
          showLabel: false,
          inputlabel: '',
          data: [
            {
              label: 'label',
              value: 'value',
            },
            {
              label: 'label 2',
              value: 'value 2',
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
          event: {},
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
              label: '111111',
              prop: 'prop1',
            },
            {
              label: '22222',
              prop: 'prop2',
            },
            {
              label: '33333',
              prop: 'prop3',
            },
            {
              label: '44444',
              prop: 'prop4',
            },
            {
              label: '55555',
              prop: 'prop5',
            },
            {
              label: '66666',
              prop: 'prop6',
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
              function: '',
            },
          ],
          remote: false,
        },
        key: '9fe4b9ff928f411e89ee0abb9e1e7753',
        model: 'v_table_9fe4b9ff928f411e89ee0abb9e1e7753',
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
