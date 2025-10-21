<template>
  <designForm ref="designFormRef" />
  <!-- {{ form }} -->
  <el-button type="primary" @click="validate">validate</el-button>
  <el-button type="primary" @click="form.number_4aa467438aa24dc9bb9d59858b115b7b++">form</el-button>
  <el-button type="primary" @click="console.log('form', form)">form</el-button>
  <el-button type="primary" @click="print">clickclickclickclick</el-button>
  <!-- <displayForm ref="designFormRef" v-model="form" :formConfig="json" /> -->
  <!-- <displayForm ref="designFormRef" v-model="form" formId="112" /> -->
</template>

<script setup>
  import { designForm, displayForm } from '@e-hit/shared--i-designer'
  import { reactive, ref } from 'vue'

  const designFormRef = ref('')
  const form = ref({
    number_4aa467438aa24dc9bb9d59858b115b7b: 66,
    '3MSDLAHJKBe4i4O3ME': true,
    input_07b18639914d4e82a523529ef66ee10e: '39914d4e82a',
    input_c5782d03a5544b7c9cc7edceb9712b54: 'input_c5782d03a5544b7c9cc7edceb9712b54',
    v_table_50135d769adf47bdb7c3d3b0c5124df9: [
      { label: '1', value: '1' },
      { label: '2', value: '2' },
    ],
  })

  const state = reactive({
    form: { aaa: false },
  })

  console.log(`output->satet.form`, state.form)
  state.form.aaa = state.form.hasOwnProperty('aaa') ? state.form.aaa : 111111

  console.log(`output->state.form`, state.form)

  setTimeout(() => {
    form.value.v_table_50135d769adf47bdb7c3d3b0c5124df9 = [
      { prop: '1', label: '1' },
      { prop: '2', value: '2' },
    ]
  }, 500)

  const validate = () => {
    designFormRef.value.validate().then((res) => {
      console.log('validate', res)
    })
  }

  // setTimeout(() => {
  //   designFormRef.value.setJson(json)
  // }, 500)

  const print = (type) => {
    // const element = document.querySelector('#app')
    const element = document.documentElement
    // const content = `${document.getElementById('app').outerHTML}`
    const content = element.outerHTML
    const computedStyle = window.getComputedStyle(element, null)

    let styles = ''
    for (let i = 0; i < computedStyle.length; i++) {
      const prop = computedStyle[i]
      styles += `${prop}: ${computedStyle.getPropertyValue(prop)};\n`
    }
    console.log(`content`, content)

    // 将 CSS 内联到元素上
    const styledHtml = content.replace('>', ` style="${styles.replace(/\n/g, ' ')}">`)

    const fullHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Extracted Page</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
        </style>
      </head>
      <body>
        ${styledHtml}
      </body>
      </html>
      `
    fetch('http://localhost:3001/print', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      // body: JSON.stringify({ type: 'print', html: content }),
      body: JSON.stringify({
        type: 'pdf',
        html: content,
        config: {
          fileName: 'test', // 文件名
        },
      }),
    })

    fetch('http://localhost:3001/getIpaddress', {
      method: 'get',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    })
      .then((response) => response.json())
      .then((data) => console.log('data', data.data))
  }

  //               event: {
  // $api.openDialogue('oDjUnx7W6e1WQOMhIz')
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
          labelWidth: '',
          data: [
            {
              label: 'label',
              value: 'value',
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
            {
              label: 'label 2',
              value: 'value 2',
            },
          ],
          columns: [
            {
              label: 'label',
              prop: 'prop',
            },
            {
              label: 'label 2',
              prop: 'prop1',
            },
            {
              label: 'label 3',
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
              type: 'rowDblclick',
              function: '',
            },
          ],
          remote: false,
          defaultValue: '[{"prop":1111,"prop2":3333333}]',
        },
        key: '9f02392cd5b844e29f0176542dba618c',
        model: 'v_table_9f02392cd5b844e29f0176542dba618c',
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
      labelWidth: 130,
      labelPosition: 'right',
      isShowSubmitBtn: true,
      event: {},
      saveApi: '',
      getDataApi: '',
      setDataFun: '',
      setInitDataFun: '',
      getDataApiParams: [],
      bts: [],
    },
  }
</script>
