export interface Rules {
  trigger: string
  enum: string
  len?: number
  max?: number
  message: string
  min?: number
  pattern: string
  required: boolean
  type: string
}

export interface WidgetForm {
  list: any[]
  config: {
    size: string
    hideRequiredAsterisk: boolean
    styleSize: any
    event: any
    labelWidth: number
    labelPosition: string
    saveApi: string
    setDataFun: string
    getDataApi: string
    setInitDataFun: string
    isShowSubmitBtn: boolean
    getDataApiParams: any
  }
}

export interface SiderBar {
  type: string
  name: string
  icon: string
  children?: SiderBar[]
}

export const siderBar: SiderBar[] = [
  { type: 'components', name: '组件列表', icon: 'el#Menu' },
  { type: 'module', name: '模块管理', icon: 'el#CopyDocument' },
]

const rules: Rules = {
  trigger: 'blur',
  enum: '',
  len: undefined,
  max: undefined,
  message: '',
  min: undefined,
  pattern: '',
  required: false,
  type: 'any',
}

export type Control = Array<
  | {
      //通过内置条件控制,和`handle`二选一
      value?: any
      //内置的条件,可以和`value`组合使用
      condition?:
        | '=='
        | '!='
        | '<>'
        | '>'
        | '>='
        | '<'
        | '<='
        | 'in'
        | 'notIn'
        | 'on'
        | 'notOn'
        | 'between'
        | 'notBetween'
        | 'empty'
        | 'notEmpty'
      //自定义控制条件
      handle?: (val: any, api: Api) => boolean
      //控制对应规则的显示,禁用,必填
      method?: 'display' | 'disabled' | 'hidden' | 'required'
      //控制的字段
      rule: string[]
    }
  | {
      //通过内置条件控制,和`handle`二选一
      value?: any
      //内置的条件,可以和`value`组合使用
      condition?:
        | '=='
        | '!='
        | '<>'
        | '>'
        | '>='
        | '<'
        | '<='
        | 'in'
        | 'notIn'
        | 'on'
        | 'notOn'
        | 'between'
        | 'notBetween'
        | 'empty'
        | 'notEmpty'
      //自定义控制条件
      handle?: (val: any, api: Api) => boolean
      //控制的规则
      rule: Rule[]
      //条件达成时,将`rule`添加到对应字段后面
      append?: string
      //条件达成时,将`rule`添加到对应字段前面
      prepend?: string
      //条件达成时,将`rule`添加到对应字段的子级, 不配置`append`和`prepend`时,默认当前规则
      child?: boolean
    }
>

export const widgetForm: WidgetForm = {
  list: [],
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
    isShowSubmitBtn: true,
    getDataApiParams: {},
  },
}

export const basicDialogueEvent = [
  { type: 'beforeClose', function: '', params: 'formModel, model', description: '关闭弹框前触发' },
  { type: 'beforeOpen', function: '', params: 'formModel, model', description: '打开弹框前触发' },
  { type: 'onsubmit', function: '', params: 'formModel, model', description: '点击确定按钮触发' },
]

// 基础弹框数据
export const basicDialogue = () => {
  return {
    type: 'v_dialogue',
    form: {},
    label: '弹出框',
    list: [],
    options: {
      floatWidth: '50%',
      isShowSubmitBtn: true,
      eventList: [],
    },
  }
}

export const basicComponents = [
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
      //需要保存的配置项,初始化时将这部分挂载到module.options
      required: false,
      size: 'default',
      labelWidth: '',
      style: '',
      lineStyle: {
        showLine: false, // 新增横线样式开关
      },
      appendStyle: {
        noBackground: false, // 新增无背景配置
      },
      eventList: [
        { type: 'focus', function: '', params: 'event, api' },
        { type: 'change', function: '', params: '' },
        { type: 'blur', function: '', params: '' },
      ],
      rules,
      event: {},
    },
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
      rules,
      event: {},
    },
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
      rules,
      event: {},
      style: '',
    },
  },
  {
    label: '计数器',
    type: 'number',
    modulePath: 'v_inputNumber.vue',
    options: {
      width: '100%',
      defaultValue: 0,
      placeholder: '',
      min: 0,
      max: 100,
      step: 1,
      controls: true,
      disabled: false,
      readonly: false,
      required: false,
      size: 'default',
      labelWidth: '',
      style: '',
      options: [],
      rules,
      event: {},
    },
  },
  {
    label: '单选框组',
    type: 'radio',
    modulePath: 'v_radioGroup.vue',
    options: {
      defaultValue: '',
      width: '',
      layoutDirection: 'horizontal',
      // inline: true,
      remote: false,
      showLabel: false,
      remoteFunc: null,
      options: [
        {
          value: 'value 1',
          label: 'label 1',
        },
        {
          value: 'value 2',
          label: 'label 2',
        },
      ],
      required: false,
      placeholder: '',
      disabled: false,
      size: 'default',
      labelWidth: '',
      style: '',
      props: {
        value: 'value',
        label: 'label',
      },
      rules,
      event: {},
      eventList: [
        { type: 'change', function: '', params: 'model' },
        { type: 'effect', function: '', params: 'model' },
      ],
    },
  },
  {
    label: '多选框组',
    type: 'checkbox',
    modulePath: 'v_checkboxGroup.vue',
    options: {
      defaultValue: [],
      width: '',
      inline: true,
      remote: false,
      showLabel: false,
      remoteFunc: '',
      labelWidth: '',
      options: [
        {
          label: 'label 1',
          value: 'value 1',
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
      remoteOptions: [],
      props: {
        value: 'value',
        label: 'label',
      },
      disabled: false,
      //需要保存的配置项,初始化时将这部分挂载到module.options
      required: false,
      placeholder: '',
      size: 'default',
      style: '',
      controls: false,
      rules,
      event: {},
    },
  },
  {
    label: '时间选择器',
    type: 'time',
    modulePath: 'v_timePicker.vue',
    options: {
      defaultValue: '',
      width: '',
      placeholder: '请选择时间',
      format: 'HH:mm:ss',
      valueFormat: 'HH:mm:ss',
      readonly: false,
      editable: true,
      clearable: true,
      disabled: false,
      required: false,
      dataType: 'string',
      pattern: '',
      size: 'default',
      labelWidth: '',
      style: '',
      controls: false,
      rules,
      event: {},
    },
  },
  {
    label: '日期选择器',
    type: 'date',
    modulePath: 'v_datePicker.vue',
    options: {
      defaultValue: '',
      width: '',
      type: 'date',
      placeholder: '请选择时间',
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD',
      readonly: false,
      editable: true,
      clearable: true,
      disabled: false,
      required: false,
      dataType: 'string',
      pattern: '',
      size: 'default',
      labelWidth: '',
      style: '',
      rules,
      event: {},
    },
  },
  {
    label: '日期时间',
    type: 'datetime',
    modulePath: 'v_datePicker.vue',
    options: {
      defaultValue: '',
      width: '',
      labelWidth: '',
      type: 'datetime',
      placeholder: '请选择时间',
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      readonly: false,
      editable: true,
      clearable: true,
      disabled: false,
      rules,
      style: '',
      event: {},
    },
  },
  {
    label: '评分',
    type: 'rate',
    modulePath: 'v_rate.vue',
    options: {
      defaultValue: 0,
      labelWidth: '',
      max: 5,
      allowHalf: false,
      disabled: false,
      clearable: true,
      rules,
      style: '',
      eventList: [{ type: 'change', function: '', params: 'model' }],
      event: {},
    },
  },
  {
    label: '下拉选择框',
    type: 'select',
    modulePath: 'v_select.vue',
    options: {
      defaultValue: '',
      width: '200px',
      labelWidth: '',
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
      options: [{ label: 'lable 1', value: 'value 1' }],
      params: [{ label: 'label1', value: 'value1' }],
      remoteOptions: [],
      remoteFunc: null,
      rules,
      style: '',
      event: {},
    },
  },
  {
    label: '开关',
    type: 'switch',
    modulePath: 'v_switch.vue',
    options: {
      defaultValue: false,
      labelWidth: '',
      disabled: false,
      activeText: '',
      inactiveText: '',
      rules,
      style: '',
      event: {},
    },
  },
  {
    label: '滑块',
    type: 'slider',
    modulePath: 'v_slider.vue',
    options: {
      defaultValue: 0,
      width: '',
      labelWidth: '',
      min: 0,
      max: 100,
      step: 1,
      disabled: false,
      range: false,
      rules,
      style: '',
      event: {},
    },
  },
  {
    label: '文字',
    type: 'text',
    modulePath: 'v_text.vue',
    options: {
      labelWidth: '',
      defaultValue: 'This is a text',
      style: '',
      event: {},
      eventList: [{ type: 'effect', function: '', params: 'model' }],
    },
  },
  {
    label: '输入表格',
    type: 'v_combogrid',
    modulePath: 'v_combogrid.vue',
    options: {
      defaultValue: '',
      labelWidth: '',
      showLabel: false,
      inputlabel: '',
      remote: false,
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
      pagination: false,
      rules,
      event: {},
      required: false,
      placeholder: '',
      style: '',
      fields: ['prop1', 'prop2'],
      remoteFunc: null,
      slotHeader: false,
      width: '',
      floatWidth: '450px',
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
        { type: 'focus', function: '' },
        { type: 'change', function: '' },
        { type: 'blur', function: '' },
        { type: 'rowDblclick', function: '' },
      ],
      elements: [],
    },
  },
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
      rules,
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
          label: 'label',
          prop: 'prop',
        },
      ],
      eventList: [
        { type: 'focus', function: '' },
        { type: 'change', function: '' },
        { type: 'blur', function: '' },
        { type: 'rowDblclick', function: '' },
      ],
    },
  },
  {
    label: '标签页',
    type: 'v_tabs',
    modulePath: 'v_tabs.vue',
    options: {
      width: '100%',
      height: '420px',
      type: 'card',
      editable: false,
      tabPosition: 'top',
      activeName: '',
      columns: [
        {
          name: 'name',
          title: '新标签页',
          list: [],
        },
      ],
      eventList: {},
    },
  },
  {
    label: '按钮',
    type: 'v_button',
    modulePath: 'v_button.vue',
    options: {
      defaultValue: '按钮文字',
      type: 'default',
      size: 'small',
      disabled: false,
      dialogConfig: {
        enable: false,
      },
      event: {},
      eventList: [{ type: 'click', params: '' }],
    },
  },
  {
    label: '树形组件',
    type: 'v_tree',
    // icon: 'el#FolderOpened',
    modulePath: 'v_tree.vue',
    options: {
      data: [
        //   {labelName:'新标签页',children:[],id:1}
      ],
      defaultProps: {
        children: 'children',
        label: 'labelName',
      },
      nodeKey: 'id',
      exkeys: [],
      ckkeys: [],
      height: '400px',
      width: '200px',
      // style: {
      //   height: '400px',
      //   width: '200px',
      // },
      // treeStyle:{
      //   height: '100px',
      //   width: '50px',
      // }
    },
  },
]

export const advanceComponents = [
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
      rules,
    },
  },
  {
    label: '文字',
    type: 'text',
    modulePath: 'v_text.vue',
    options: {
      defaultValue: 'This is a text',
    },
  },
  // {
  //   label: '富文本编辑器',
  //   type: 'richtext-editor',
  //   options: {
  //     defaultValue: '',
  //     width: '',
  //     disabled: false,
  //   },
  // },
  {
    label: '级联选择器',
    type: 'cascader',
    modulePath: 'v_cascader.vue',
    options: {
      defaultValue: [],
      width: '200px',
      placeholder: '',
      disabled: false,
      clearable: false,
      filterable: false,
      remote: false,
      remoteOptions: [],
      props: {
        label: 'label',
        value: 'value',
        children: 'children',
      },
      remoteFunc: '',
      rules,
    },
  },
  {
    label: '富文本编辑器',
    type: 'editor',
    modulePath: 'v_editor.vue',
    options: {
      defaultValue: 'This is a editor',
    },
  },
]

export const layoutComponents = [
  {
    label: '栅格布局',
    type: 'grid',
    columns: [
      {
        span: 12,
        list: [],
      },
      {
        span: 12,
        list: [],
      },
    ],
    options: {
      gutter: 0,
      justify: 'start',
      align: 'top',
      style: '',
    },
  },
  {
    label: '定位',
    type: 'position',
    columns: [
      {
        list: [],
      },
    ],
    options: {
      gutter: 0,
      width: '400px',
      height: '30px',
      top: '500px',
      left: '500px',
      justify: 'start',
      align: 'top',
    },
  },
]
