<template>
  <designForm ref="designFormRef" />
  发发发发发发付付付付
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
  const form = ref({ number_4aa467438aa24dc9bb9d59858b115b7b: 66, input_07b18639914d4e82a523529ef66ee10e: '39914d4e82a' })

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
    list: [
      {
        label: '栅格布局',
        type: 'grid',
        columns: [
          {
            span: 8,
            list: [
              {
                label: '所属计划',
                type: 'v_combogrid',
                modulePath: 'v_combogrid.vue',
                options: {
                  defaultValue: '',
                  showLabel: false,
                  inputlabel: '',
                  remote: true,
                  width: '800px',
                  options: [
                    {
                      prop1: 'prop1',
                      prop2: 'prop2',
                    },
                  ],
                  props: {
                    value: 'value',
                    label: 'label',
                  },
                  disabled: false,
                  pagination: true,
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
                  placeholder: '',
                  style: '',
                  fields: ['prop1', 'prop2'],
                  remoteFunc: '/origin/basis/workFlow/pageList',
                  slotHeader: true,
                  requestArgs: [
                    {
                      label: 'label',
                      value: 'value',
                    },
                  ],
                  columns: [
                    {
                      label: '列名1',
                      prop: 'prop1',
                    },
                    {
                      label: '列名2',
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
                  elements: [
                    {
                      label: '下拉选择框',
                      type: 'select',
                      modulePath: 'v_select.vue',
                      options: {
                        defaultValue: '',
                        width: '200px',
                        multiple: false,
                        placeholder: '',
                        remote: false,
                        showLabel: false,
                        filterable: false,
                        clearable: false,
                        disabled: false,
                        props: {
                          label: 'label',
                          value: 'value',
                        },
                        options: [
                          {
                            label: 'lable 1',
                            value: 'value 1',
                          },
                        ],
                        params: [
                          {
                            label: 'label1',
                            value: 'value1',
                          },
                        ],
                        remoteOptions: [],
                        remoteFunc: null,
                        rules: {
                          trigger: 'blur',
                          enum: '',
                          message: '',
                          pattern: '',
                          required: false,
                          type: 'any',
                        },
                        event: {},
                      },
                      key: 'E9732DE7-CEB5-4F2E-A95B-E4F33294E325',
                      model: 'aaaa',
                      rules: [],
                    },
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
                      key: '561D83B0-DD02-42D2-A400-E4F7ACE84B04',
                      model: 'bbbb',
                      rules: [],
                    },
                  ],
                },
                key: '1b7165474afd4a229a4737cc703486dc',
                model: 'v_combogrid_1b7165474afd4a229a4737cc703486dc',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '所属项目',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: '636350dfdb214f46948612d6bcb16890',
                model: 'text_636350dfdb214f46948612d6bcb16890',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '所属内容',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: '8c055dff3e40437097aeae0523cc5889',
                model: 'text_8c055dff3e40437097aeae0523cc5889',
                rules: [],
              },
            ],
          },
        ],
        options: {
          gutter: 0,
          justify: 'start',
          align: 'top',
        },
        key: '54ac0121827a47b0baa88edd282f545c',
        model: 'grid_54ac0121827a47b0baa88edd282f545c',
        rules: [],
      },
      {
        label: '栅格布局',
        type: 'grid',
        columns: [
          {
            span: 8,
            list: [
              {
                label: '产品负责人',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: 'b6be645549d343009daa30bae3227a47',
                model: 'text_b6be645549d343009daa30bae3227a47',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '产品组',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: '699307df0448478ab238aebb99031968',
                model: 'text_699307df0448478ab238aebb99031968',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '产品模块',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: 'e048a0beefd14916b0a78245dc262b02',
                model: 'text_e048a0beefd14916b0a78245dc262b02',
                rules: [],
              },
            ],
          },
        ],
        options: {
          gutter: 0,
          justify: 'start',
          align: 'top',
        },
        key: 'e782df41804d48cdb93da2f46cc3bb67',
        model: 'grid_e782df41804d48cdb93da2f46cc3bb67',
        rules: [],
      },
      {
        label: '栅格布局',
        type: 'grid',
        columns: [
          {
            span: 8,
            list: [
              {
                label: '需求提交人',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: 'ce311799c22c474e9962b0219aa7fe8d',
                model: 'text_ce311799c22c474e9962b0219aa7fe8d',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '需求分类',
                type: 'select',
                modulePath: 'v_select.vue',
                options: {
                  defaultValue: '',
                  width: '200px',
                  multiple: false,
                  placeholder: '',
                  remote: false,
                  showLabel: false,
                  filterable: false,
                  clearable: false,
                  disabled: false,
                  props: {
                    label: 'label',
                    value: 'value',
                  },
                  options: [
                    {
                      label: 'lable 1',
                      value: 'value 1',
                    },
                  ],
                  params: [
                    {
                      label: 'label1',
                      value: 'value1',
                    },
                  ],
                  remoteOptions: [],
                  remoteFunc: null,
                  rules: {
                    trigger: 'blur',
                    enum: '',
                    message: '',
                    pattern: '',
                    required: false,
                    type: 'any',
                  },
                  event: {},
                },
                key: 'a986d862589748fe9a2f9a0c3c79fd0e',
                model: 'select_a986d862589748fe9a2f9a0c3c79fd0e',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '需求优先级',
                type: 'select',
                modulePath: 'v_select.vue',
                options: {
                  defaultValue: '',
                  width: '',
                  multiple: false,
                  placeholder: '',
                  remote: false,
                  showLabel: false,
                  filterable: false,
                  clearable: false,
                  disabled: false,
                  props: {
                    label: 'label',
                    value: 'value',
                  },
                  options: [
                    {
                      label: 'lable 1',
                      value: 'value 1',
                    },
                  ],
                  params: [
                    {
                      label: 'label1',
                      value: 'value1',
                    },
                  ],
                  remoteOptions: [],
                  remoteFunc: null,
                  rules: {
                    trigger: 'blur',
                    enum: '',
                    message: '',
                    pattern: '',
                    required: false,
                    type: 'any',
                  },
                  event: {},
                },
                key: 'd607fb8c3d934267a0cf75ab6662446a',
                model: 'select_d607fb8c3d934267a0cf75ab6662446a',
                rules: [],
              },
            ],
          },
        ],
        options: {
          gutter: 0,
          justify: 'start',
          align: 'top',
        },
        key: 'e8cb73f0163a4ea3a5e2233771ddc5fd',
        model: 'grid_e8cb73f0163a4ea3a5e2233771ddc5fd',
        rules: [],
      },
      {
        label: '栅格布局',
        type: 'grid',
        columns: [
          {
            span: 8,
            list: [
              {
                label: '计划工时',
                type: 'number',
                modulePath: 'v_inputNumber.vue',
                options: {
                  width: '100%',
                  defaultValue: 0.6,
                  placeholder: '',
                  min: 0,
                  max: 100,
                  step: 1,
                  controls: true,
                  disabled: false,
                  readonly: false,
                  required: false,
                  size: 'default',
                  labelwidth: '0',
                  style: '',
                  options: [],
                  rules: {
                    trigger: 'blur',
                    enum: '',
                    message: '',
                    pattern: '',
                    required: false,
                    type: 'any',
                  },
                  event: {},
                },
                key: 'f8c9274b626f4da9b81622bea7194aa0',
                model: 'number_f8c9274b626f4da9b81622bea7194aa0',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '需求创建时间',
                type: 'datetime',
                modulePath: 'v_datePicker.vue',
                options: {
                  defaultValue: '2025-01-24 00:00:00',
                  width: '',
                  type: 'datetime',
                  placeholder: '请选择时间',
                  format: 'YYYY-MM-DD HH:mm:ss',
                  valueFormat: 'YYYY-MM-DD HH:mm:ss',
                  readonly: false,
                  editable: true,
                  clearable: true,
                  disabled: false,
                  rules: {
                    trigger: 'blur',
                    enum: '',
                    message: '',
                    pattern: '',
                    required: false,
                    type: 'any',
                  },
                  event: {},
                },
                key: '024edaa5c0f641b98a43f54d74528edb',
                model: 'datetime_024edaa5c0f641b98a43f54d74528edb',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '计划完成时间',
                type: 'datetime',
                modulePath: 'v_datePicker.vue',
                options: {
                  defaultValue: '',
                  width: '',
                  type: 'datetime',
                  placeholder: '请选择时间',
                  format: 'YYYY-MM-DD HH:mm:ss',
                  valueFormat: 'YYYY-MM-DD HH:mm:ss',
                  readonly: false,
                  editable: true,
                  clearable: true,
                  disabled: false,
                  rules: {
                    trigger: 'blur',
                    enum: '',
                    message: '',
                    pattern: '',
                    required: false,
                    type: 'any',
                  },
                  event: {},
                },
                key: 'b5457427a8bc4bd385cb60d9206804a7',
                model: 'datetime_b5457427a8bc4bd385cb60d9206804a7',
                rules: [],
              },
            ],
          },
        ],
        options: {
          gutter: 0,
          justify: 'start',
          align: 'top',
        },
        key: '0b549e6067834cf98d594aea7015a53f',
        model: 'grid_0b549e6067834cf98d594aea7015a53f',
        rules: [],
      },
      {
        label: '栅格布局',
        type: 'grid',
        columns: [
          {
            span: 8,
            list: [
              {
                label: '需求状态',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: '87b26d5bcfcf4dd194491ffd4e6ed9af',
                model: 'text_87b26d5bcfcf4dd194491ffd4e6ed9af',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '操作方式',
                type: 'text',
                modulePath: 'v_text.vue',
                options: {
                  defaultValue: 'This is a text',
                },
                key: '841ab88edcaf4e64913949741ecdb489',
                model: 'text_841ab88edcaf4e64913949741ecdb489',
                rules: [],
              },
            ],
          },
          {
            span: 8,
            list: [
              {
                label: '需求指派人',
                type: 'select',
                modulePath: 'v_select.vue',
                options: {
                  defaultValue: '',
                  width: '',
                  multiple: false,
                  placeholder: '',
                  remote: false,
                  showLabel: false,
                  filterable: false,
                  clearable: false,
                  disabled: false,
                  props: {
                    label: 'label',
                    value: 'value',
                  },
                  options: [
                    {
                      label: 'lable 1',
                      value: 'value 1',
                    },
                  ],
                  params: [
                    {
                      label: 'label1',
                      value: 'value1',
                    },
                  ],
                  remoteOptions: [],
                  remoteFunc: null,
                  rules: {
                    trigger: 'blur',
                    enum: '',
                    message: '',
                    pattern: '',
                    required: false,
                    type: 'any',
                  },
                  event: {},
                },
                key: 'c74e27fbde674fbb82384849a8ea8cb7',
                model: 'select_c74e27fbde674fbb82384849a8ea8cb7',
                rules: [],
              },
            ],
          },
        ],
        options: {
          gutter: 0,
          justify: 'start',
          align: 'top',
        },
        key: 'a2623c05d9a04d9d924bbefcf6f73563',
        model: 'grid_a2623c05d9a04d9d924bbefcf6f73563',
        rules: [],
      },
      {
        label: '需求名称',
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
        key: '8102a760effe4457907441556468c6d9',
        model: 'input_8102a760effe4457907441556468c6d9',
        rules: [],
      },
      {
        label: '需求描述',
        type: 'editor',
        modulePath: 'v_editor.vue',
        options: {
          defaultValue: 'This is a editor',
        },
        key: 'ba1d9f2e78564eb89f0a5ac8b9eeb9b5',
        model: 'editor_ba1d9f2e78564eb89f0a5ac8b9eeb9b5',
        rules: [],
      },
      {
        label: '上传',
        type: 'img-upload',
        modulePath: 'v_upload.vue',
        options: {
          defaultValue: [],
          name: 'file',
          action: 'http://example.com/upload',
          method: 'post',
          listType: 'text',
          accept: 'image/*',
          limit: 3,
          multiple: false,
          disabled: false,
          rules: {
            trigger: 'blur',
            enum: '',
            message: '',
            pattern: '',
            required: false,
            type: 'any',
          },
        },
        key: '8794302fbec24b69a8e3f6a9b6656b7d',
        model: 'img-upload_8794302fbec24b69a8e3f6a9b6656b7d',
        rules: [],
      },
    ],
  }
</script>
