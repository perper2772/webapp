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
  label?: string
  type?: string
  list: any[]
  config: {
    size: string
    hideRequiredAsterisk: boolean
    styleSize: any
    event: any
    labelWidth?: number
    labelPosition: string
    saveApi: string
    setDataFun: string
    getDataApi: string
    setInitDataFun: string
    isShowSubmitBtn: boolean
    getDataApiParams: Array<{ label: string; value: string }>
    bts?: Array<{ label: string; value: string }>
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

export const basicFormConfig = {
  size: 'default',
  hideRequiredAsterisk: false,
  styleSize: {
    width: '',
    height: '',
    margin: 'auto',
  },
  labelWidth: 110,
  labelPosition: 'right',
  isShowSubmitBtn: true,
}

export const widgetForm: WidgetForm = {
  list: [],
  config: {
    ...basicFormConfig,
    styleSize: {
      width: '',
      height: '',
      margin: 'auto',
    },
    event: {},
    saveApi: '',
    getDataApi: '',
    setDataFun: '',
    setInitDataFun: '',
    getDataApiParams: [],
    bts: [],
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

// 组件默认事件配置
export const eventList = {
  v_input: [
    { type: 'focus', function: '', params: 'event, api' },
    { type: 'change', function: '', params: '' },
    { type: 'blur', function: '', params: '' },
  ],
  v_radioGroup: [
    { type: 'change', function: '', params: 'model' },
    { type: 'effect', function: '', params: 'model' },
  ],
  v_rate: [{ type: 'change', function: '', params: 'model' }],
  v_text: [{ type: 'effect', function: '', params: 'model' }],
  v_combogrid: [
    { type: 'focus', function: '' },
    { type: 'change', function: '' },
    { type: 'blur', function: '' },
    { type: 'rowDblclick', function: '' },
  ],
  v_table: [
    { type: 'focus', function: '' },
    { type: 'change', function: '' },
    { type: 'blur', function: '' },
    { type: 'rowDblclick', function: '' },
  ],
  v_button: [{ type: 'click', params: '' }],
}

export const basicComponents = [
  {
    label: '单行文本',
    type: 'v_input',
    modulePath: 'v_input.vue',
    options: {
      lineStyle: {
        showLine: false, // 新增横线样式开关
      },
      appendStyle: {
        noBackground: false, // 新增无背景配置
      },
    },
  },
  {
    label: '密码框',
    type: 'password',
    modulePath: 'v_input.vue',
    options: {},
  },
  {
    label: '多行文本',
    type: 'textarea',
    modulePath: 'v_input.vue',
    options: {},
  },
  {
    label: '计数器',
    type: 'v_inputNumber',
    modulePath: 'v_inputNumber.vue',
    options: {},
  },
  {
    label: '单选框组',
    type: 'v_radioGroup',
    modulePath: 'v_radioGroup.vue',
    options: {
      layoutDirection: 'horizontal',
      // inline: true,
      remote: false,
      remoteFunc: null,
      options: [
        {
          value: 'value 1',
          label: 'label 1',
        },
      ],
      placeholder: '',
      props: {
        value: 'value',
        label: 'label',
      },
    },
  },
  {
    label: '多选框组',
    type: 'v_checkboxGroup',
    modulePath: 'v_checkboxGroup.vue',
    options: {
      defaultValue: [],
      remote: false,
      remoteFunc: '',
      options: [
        {
          label: 'label 1',
          value: 'value 1',
        },
        {
          label: 'label 2',
          value: 'value 2',
        },
      ],
      remoteOptions: [],
      props: {
        value: 'value',
        label: 'label',
      },
      //需要保存的配置项,初始化时将这部分挂载到module.options
      placeholder: '',
      size: 'default',
      controls: false,
    },
  },
  {
    label: '时间选择器',
    type: 'v_timePicker',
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
      dataType: 'string',
      pattern: '',
      size: 'default',
      controls: false,
    },
  },
  {
    label: '日期选择器',
    type: 'v_datePicker',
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
      dataType: 'string',
      pattern: '',
      size: 'default',
    },
  },
  {
    label: '日期时间',
    type: 'v_datePicker',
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
    },
  },
  {
    label: '评分',
    type: 'v_rate',
    modulePath: 'v_rate.vue',
    options: {
      allowHalf: false,
      clearable: true,
    },
  },
  {
    label: '下拉选择框',
    type: 'v_select',
    modulePath: 'v_select.vue',
    options: {
      remote: false,
      clearable: false,
      props: {
        label: 'label',
        value: 'value',
      },
      options: [{ label: 'lable 1', value: 'value 1' }],
      params: [{ label: 'label1', value: 'value1' }],
    },
  },
  {
    label: '开关',
    type: 'v_switch',
    modulePath: 'v_switch.vue',
    options: {},
  },
  {
    label: '滑块',
    type: 'v_slider',
    modulePath: 'v_slider.vue',
    options: {
      range: false,
    },
  },
  {
    label: '文字',
    type: 'v_text',
    modulePath: 'v_text.vue',
    options: {},
  },
  {
    label: '输入表格',
    type: 'v_combogrid',
    modulePath: 'v_combogrid.vue',
    options: {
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
      placeholder: '',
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
      elements: [],
    },
  },
  {
    label: '表格',
    type: 'v_table',
    modulePath: 'v_table.vue',
    options: {
      inputlabel: '',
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
      pattern: '',
      placeholder: '',
      width: 420,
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
    },
  },
  {
    label: '按钮',
    type: 'v_button',
    modulePath: 'v_button.vue',
    options: {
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
      labelWidth: '0',
      data: [
        //   {labelName:'新标签页',children:[],id:1}
      ],
      defaultProps: {
        children: 'children',
        label: 'labelName',
      },
      defaultExpandAll: false,
      checkStrictly: false,
      nodeKey: 'id',
      exkeys: [],
      ckkeys: [],
      height: '400px',
      width: '200px',
      hideExpandIcon: false,
      // horizontalLayout: false, // 新增横向布局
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
    type: 'v_upload',
    modulePath: 'v_upload.vue',
    options: {},
  },
  {
    label: '文字',
    type: 'v_text',
    modulePath: 'v_text.vue',
    options: {},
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
    type: 'v_cascader',
    modulePath: 'v_cascader.vue',
    options: {
      defaultValue: [],
      width: '200px',
      placeholder: '',
      disabled: false,
      clearable: false,
      remote: false,
      remoteOptions: [],
      props: {
        label: 'label',
        value: 'value',
        children: 'children',
      },
      remoteFunc: '',
    },
  },
  {
    label: '富文本编辑器',
    type: 'v_editor',
    modulePath: 'v_editor.vue',
    options: {},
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
