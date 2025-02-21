<template>
  <!-- <designForm ref="designFormRef" /> -->
  {{ form }}
  <el-button type="primary" @click="validate">validate</el-button>
  <el-button type="primary" @click="form.number_4aa467438aa24dc9bb9d59858b115b7b++">form</el-button>
  <el-button type="primary" @click="console.log('form', form)">form</el-button>
  <el-button type="primary" @click="print">clickclickclickclick</el-button>
  <displayForm ref="designFormRef" v-model="form" :formConfig="json" />
  <!-- <displayForm ref="designFormRef" v-model="form" formId="88" /> -->
</template>

<script setup>
  import { designForm, displayForm } from '@e-hit/shared--i-designer'
  import { ref } from 'vue'

  const designFormRef = ref('')
  const form = ref({
    number_4aa467438aa24dc9bb9d59858b115b7b: 66,
    '3MSDLAHJKBe4i4O3ME': true,
    input_07b18639914d4e82a523529ef66ee10e: '39914d4e82a',
  })

  const validate = () => {
    designFormRef.value.validate().then((res) => {
      console.log('validate', res)
    })
  }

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

  const json = {
    list: [
      {
        label: '单行文本',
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
          hiding: false,
          readonly: false,
          required: false,
          size: 'default',
          labelWidth: '',
          style: '',
          eventList: [
            {
              type: 'focus',
              function: '',
              params: 'event, api',
            },
            {
              type: 'change',
              function: '',
              params: '',
            },
            {
              type: 'blur',
              function: '',
              params: '',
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
        key: '94337f222caa4615b243ff9fdf301f38',
        model: 'input_94337f222caa4615b243ff9fdf301f38',
        rules: [],
      },
      {
        label: '多行文本',
        type: 'textarea',
        modulePath: 'v_input.vue',
        options: {
          width: '100%',
          labelWidth: '',
          defaultValue: '',
          placeholder: '',
          maxlength: null,
          rows: 3,
          autosize: false,
          showWordLimit: false,
          disabled: false,
          clearable: false,
          readonly: false,
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: false,
            type: 'any',
          },
          event: {},
          style: '',
          eveName: '',
        },
        key: '48e875ec0ed34b509521cb6ad09249c4',
        model: 'textarea_48e875ec0ed34b509521cb6ad09249c4',
        rules: [],
      },
      {
        label: '文字',
        type: 'text',
        modulePath: 'v_text.vue',
        options: {
          labelWidth: '',
          defaultValue: 'This is a text',
          style: '',
          $behavior: {
            opendilogue: '3MSDLAHJKBe4i4O3ME',
          },
          event: {
            click: `$api.openDialogue('3MSDLAHJKBe4i4O3ME')`,
          },
          eventList: [
            {
              type: 'effect',
              function: '',
              params: 'model',
            },
          ],
        },
        key: '379a1f8d247b4b48b4db6e886beaf34e',
        model: 'text_379a1f8d247b4b48b4db6e886beaf34e',
        rules: [],
      },
      {
        type: 'v_dialogue',
        name: '弹出框',
        list: [
          {
            label: '单行文本',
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
              hiding: false,
              readonly: false,
              required: false,
              size: 'default',
              labelWidth: '',
              style: '',
              eventList: [
                { type: 'focus', function: '', params: 'event, api' },
                { type: 'change', function: '', params: '' },
                { type: 'blur', function: '', params: '' },
              ],
              rules: { trigger: 'blur', enum: '', message: '', pattern: '', required: false, type: 'any' },
              event: {},
              eveName: '',
            },
            key: 'ba38c8c6e3134be4b329282b38f1382d',
            model: 'input_ba38c8c6e3134be4b329282b38f1382d',
            rules: [],
          },
          {
            label: '密码框',
            type: 'password',
            modulePath: 'v_input.vue',
            options: {
              width: '100%',
              defaultValue: '',
              labelWidth: '',
              placeholder: '',
              maxlength: null,
              prefix: '',
              suffix: '',
              prepend: '',
              append: '',
              showPassword: true,
              disabled: false,
              clearable: false,
              readonly: false,
              rules: { trigger: 'blur', enum: '', message: '', pattern: '', required: false, type: 'any' },
              event: {},
              eveName: '',
            },
            key: 'c03f7366405e4f9ebbb5d49187da68e5',
            model: 'password_c03f7366405e4f9ebbb5d49187da68e5',
            rules: [],
          },
          {
            label: '多行文本',
            type: 'textarea',
            modulePath: 'v_input.vue',
            options: {
              width: '100%',
              labelWidth: '',
              defaultValue: '',
              placeholder: '',
              maxlength: null,
              rows: 3,
              autosize: false,
              showWordLimit: false,
              disabled: false,
              clearable: false,
              readonly: false,
              rules: { trigger: 'blur', enum: '', message: '', pattern: '', required: false, type: 'any' },
              event: {},
              style: '',
              eveName: '',
            },
            key: 'aa7baf0dfc46466cb45dfe0ce8cddbc1',
            model: 'textarea_aa7baf0dfc46466cb45dfe0ce8cddbc1',
            rules: [],
          },
        ],
        options: {
          defaultValue: true,
        },
        config: {},
        model: '3MSDLAHJKBe4i4O3ME',
        default: true,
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
      saveApi: '',
      getDataApi: '',
      setDataFun: '',
      setInitDataFun: '',
    },
  }
</script>
