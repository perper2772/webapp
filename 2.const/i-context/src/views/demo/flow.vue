<template>
  <div ref="content" class="flex-row" style="height: 100%; width: 100%">
    <div class="border flex-column" style="width: 300px; height: 100%">

      <template v-for="(group, index) in state.MODULE_STORE" :key="index">
          <div class="toolbar flex-row border-bottom">
            <div class="flex-row" style="justify-content: flex-start; align-items: center; font-size: 12px">
              <span style="display: inline-block; font-weight: 700">{{ group.GROUP_NAME }}</span>
            </div>
          </div>
          <div
            class="Module_Container flex-row border-bottom"
            style="width: 100%; height: auto"
            v-loading="state.loading1"
            element-loading-text="loading"
            element-loading-spinner="el-icon-loading"
            element-loading-background="rgba(0, 0, 0, 0.8)"
          >
            <div
              class="item-inter iteminter"
              :draggable="false"
              v-for="(item, index) in group.GROUP_ITEM"
              :data-key="item.MODULE_CODE"
              :data-icon="item.MODULE_ICON"
              :key="item.MODULE_CODE"
            >
              <div
                class="flex-column item-inter-icon"
                style="width: 100%; height: 40px; justify-content: center; align-items: center"
              >
                <el-image
                  style="width: 36px; height: 36px"
                  :src="'/image/' + item['MODULE_ICON'] + ''"
                  fit="fill"
                />
              </div>
              <div
                class="flex-row item-inter-name"
                style="width: 100%; height: calc(100% - 40px); justify-content: center; align-items: center"
              >
                {{ item['MODULE_NAME'] }}
              </div>
            </div>
          </div>

      </template>

    </div>
    <div class="border flex-column" style="width: calc(100% - 300px); height: 100%">
      <div class="toolbar border-bottom flex-row" style="justify-content: space-between">
        <div class="flex-row" style="justify-content: flex-start; align-items: center; font-size: 12px">
          <span style="display: inline-block; font-weight: 700">版本号:</span>
          <el-select v-model="state.SA_NO" placeholder="请选择版本" @change="setV" size="small">
            <el-option
              v-for="(item, index) in state.SAVerAry"
              :key="index"
              :label="item.SA_VER"
              :value="item.SA_NO"
            >
            </el-option>
          </el-select>
          <span style="display: inline-block; font-weight: 700; margin-left: 4px">序列号:</span>
          <span v-if="state.CurSA" style="display: inline-block; color: red">{{ state.CurSA.SA_NO }}</span>

          <span style="display: inline-block; font-weight: 700; margin-left: 40px">双击节点编辑配置</span>
        </div>
        <div class="flex-row">
          <el-radio-group v-model="state.V_TYPE" @change="changeView" size="small" style="margin-left: 5px">
            <el-radio label="view" border>视图</el-radio>
            <el-radio label="code" border>数据</el-radio>
          </el-radio-group>
          <el-button type="primary" size="small" icon="DeleteFilled" @click="clearGraph">清空</el-button>
          <el-button type="primary" size="small" icon="delete" @click="delCode">删除</el-button>
          <!--<el-button type="primary" size="small" icon="printer" @click="printView">打印</el-button>-->
          <el-button type="primary" size="small" icon="upload" @click="saveCode">保存</el-button>
        </div>
      </div>
      <div
        v-show="state.V_TYPE === 'view'"
        class="flex-column"
        id="parentDiv2"
        style="width: 100%; height: calc(100% - 40px)"
        v-loading="state.loading2"
        element-loading-text="loading"
        element-loading-spinner="el-icon-loading"
        element-loading-background="rgba(0, 0, 0, 0.8)"
      >
        <div style="width: 100%; height: 100%" id="graphContainer"></div>
      </div>
      <div v-show="state.V_TYPE === 'code'" style="width: 100%; height: 100%" id="editor" ref="editor">
        <textarea id="model_text" style="width: 100%; height: 100%"></textarea>
      </div>
    </div>

    <el-dialog
      title="节点配置"
      destroy-on-close
      center
      :show-close="false"
      v-model="state.EditFormVisible"
      width="60%"
    >
      <el-scrollbar :style="{ width: '100%', height: state.dialogw }">
        <el-form :model="state.form" label-width="120px" style="width: 98%" onsubmit="return false;">
          <el-form-item label-width="0px">
            <el-row style="width: 100%">
              <el-col :span="12">
                <el-form-item label="方法名称" prop="MODULE_NAME">
                  <el-input v-model="state.form.ODULE_NAME" size="small"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="方法描述" prop="ODULE_DESC">
                  <el-input v-model="state.form.ODULE_DESC" size="small"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
        </el-form>
      </el-scrollbar>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="state.EditFormVisible = false">取 消</el-button>
          <el-button type="primary" @click="SaveNode">确 定</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 新增表单 -->
    <el-dialog title="数据保存" destroy-on-close center v-model="state.formVisible" width="30%">
      <el-form :model="state.actform" ref="actform" class="">
        <el-form-item label="">
          <el-col :span="24">
            <el-form-item label="保存类型:" label-width="120px">
              <el-radio-group v-model="state.actform.S_TYPE" @change="changeStype">
                <el-radio v-if="state.CurSA" label="NOW">当前版本</el-radio>
                <el-radio label="NEW">新增版本</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-form-item>
        <el-form-item label="">
          <el-col :span="24">
            <el-form-item label="版本编号:" label-width="120px">
              <el-input
                :readonly="state.actform.S_TYPE == 'NOW' ? true : false"
                v-model="state.actform.SA_VER"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-form-item>
        <el-form-item label="">
          <el-col :span="24">
            <el-form-item label="生效状态:" prop="SA_STATE" label-width="120px">
              <el-switch
                v-model="state.actform.SA_STATE"
                active-value="Y"
                inactive-value="N"
                active-color="#13ce66"
                inactive-color="#ff4949"
              >
              </el-switch>
            </el-form-item>
          </el-col>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="state.formVisible = false" size="small">取 消</el-button>
          <el-button type="primary" @click="onSave" size="small">确 定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
  import { reactive, getCurrentInstance, nextTick, onMounted } from 'vue'
  import { tool, func } from '@e-hci/shared--utils'
  const { proxy } = getCurrentInstance()
  const _this = proxy

  const props = defineProps({
    SEV_NO: {
      type: [String, Number],
      default: 'SEV-P-01'
    },
    SA_VER: {
      type: [String, Number],
      default: ''
    },
    modelValue: {
      type: [Boolean],
      default: false
    }
  })
  const state = reactive({
    SA_Store: null,
    SU_Store: null,
    SAVerAry: [],
    SA_VER: props.SA_VER,
    CurSA: null,
    SA_NO: '',
    loading1: false,
    loading2: false,
    dialogw: '300px',
    T1_formInline: {
      system: '',
      protocol: '',
      keyword: ''
    },
    MODULE_STORE: [],
    datajson: {},
    V_TYPE: 'view',
    EditFormVisible: false,
    form: {
      SU_MODE: '',
      SU_STATE: '',
      SU_PROPERTY: {},
      INT_INVOKE: '',
      INT_NAME: '',
      IPV_PROTOCOL: '',
      IPV_URL: ''
    },

    formVisible: false,
    actform: {
      S_TYPE: '',
      SA_VER: '',
      SA_STATE: ''
    }
  })
  let myDiagram = null
  let myPalette = null

  const T1_Query = function () {
    const MODULE_ARY=[

    ]

    state.MODULE_STORE=[
      {
        GROUP_CODE:'G1',
        GROUP_NAME:'流程组件',
        GROUP_ITEM:[
          { MODULE_CODE: 'CHAIN',MODULE_NAME: 'CHAIN',MODULE_ICON: 'module/CHAIN.png',MODULE_DESC: '子流程'},
          { MODULE_CODE: 'THEN',MODULE_NAME: 'THEN',MODULE_ICON: 'module/THEN.png',MODULE_DESC: '串行编排'},
          { MODULE_CODE: 'WHEN', MODULE_NAME: 'WHEN', MODULE_ICON: 'module/WHEN.png', MODULE_DESC: '并行编排' },
          { MODULE_CODE: 'SWITCH', MODULE_NAME: 'SWITCH', MODULE_ICON: 'module/SWITCH.png', MODULE_DESC: '选择编排' },
          { MODULE_CODE: 'IF', MODULE_NAME: 'IF', MODULE_ICON: 'module/IF.png', MODULE_DESC: '条件编排' },
          { MODULE_CODE: 'FOR', MODULE_NAME: 'FOR', MODULE_ICON: 'module/FOR.png', MODULE_DESC: 'FOR循环' },
          { MODULE_CODE: 'WHILE', MODULE_NAME: 'WHILE', MODULE_ICON: 'module/WHILE.png', MODULE_DESC: 'WHILE循环' },
          { MODULE_CODE: 'AND', MODULE_NAME: 'AND', MODULE_ICON: 'module/AND.png', MODULE_DESC: '并且' },
          { MODULE_CODE: 'OR', MODULE_NAME: 'OR', MODULE_ICON: 'module/OR.png', MODULE_DESC: '或者' },
          { MODULE_CODE: 'NOT', MODULE_NAME: 'NOT', MODULE_ICON: 'module/NOT.png', MODULE_DESC: '取反'},
          
        ]
      },
      {
        GROUP_CODE:'G2',
        GROUP_NAME:'功能组件',
        GROUP_ITEM:[
          { MODULE_CODE: 'VAR',MODULE_NAME: 'VAR',MODULE_ICON: 'module/VAR.png',MODULE_DESC: '子变量'},
          { MODULE_CODE: 'API',MODULE_NAME: 'API',MODULE_ICON: 'module/API.png',MODULE_DESC: 'API'},
          { MODULE_CODE: 'JAVA', MODULE_NAME: 'JAVA', MODULE_ICON: 'module/JAVA.png', MODULE_DESC: 'JAVA' },
          { MODULE_CODE: 'JS', MODULE_NAME: 'JS', MODULE_ICON: 'module/JS.png', MODULE_DESC: 'JS' },
          { MODULE_CODE: 'GROOVY',MODULE_NAME: 'GROOVY',MODULE_ICON: 'module/GROOVY.png',MODULE_DESC: 'GROOVY'},
          { MODULE_CODE: 'PYTHON',MODULE_NAME: 'PYTHON',MODULE_ICON: 'module/PYTHON.png',MODULE_DESC: 'PYTHON'},
          { MODULE_CODE: 'LUA', MODULE_NAME: 'LUA', MODULE_ICON: 'module/LUA.png', MODULE_DESC: 'LUA' },
          
          
        ]
      }
      /*,
      {
        GROUP_CODE:'G3',
        GROUP_NAME:'业务组件',
        GROUP_ITEM:[
          { MODULE_CODE: 'C1',MODULE_NAME: 'SQL',MODULE_ICON: 'module/SQL.png',MODULE_DESC: 'SQL'},
          { MODULE_CODE: 'C2',MODULE_NAME: 'SET',MODULE_ICON: 'module/SET.png',MODULE_DESC: 'SET'},
          { MODULE_CODE: 'C3', MODULE_NAME: 'EXE', MODULE_ICON: 'module/EXE.png', MODULE_DESC: 'EXE' },
          { MODULE_CODE: 'C4', MODULE_NAME: 'JS', MODULE_ICON: 'module/JS.png', MODULE_DESC: 'JS' },
          { MODULE_CODE: 'C5', MODULE_NAME: 'JAVA', MODULE_ICON: 'module/JAVA.png', MODULE_DESC: 'JAVA' },
          
        ]
      },
      */
    ]
    
    nextTick(function () {
      MakeDragable()
      MakeDropable()
    })
  }
  //移动控制
  const MakeDragable = () => {
    var dragAry = document.querySelectorAll('.item-inter')
    for (var i = 0; i < dragAry.length; i++) {
      ;(function (j) {
        dragAry[j].onmousedown = function runs(e) {
          var e = e || window.event
          var pointerId = e.pointerId
          SetDragable(dragAry[j], true)
          if (typeof dragAry[j].setPointerCapture != 'undefined') {
            dragAry[j].setPointerCapture(pointerId)
          }
          document.onmousemove = function (e) {
            if (e.preventDefault) {
              e.preventDefault()
            }
          }
          document.onmouseup = function (e) {
            //当鼠标弹起来的时候不再移动
            this.onmousemove = null
            this.onmouseup = null //预防鼠标弹起来后还会循环（即预防鼠标放上去的时候还会移动）
            if (typeof dragAry[j].releasePointerCapture != 'undefined') {
              dragAry[j].releasePointerCapture(pointerId)
            }
          }
        }
      })(i)
    }
  }
  const SetDragable = (box, active) => {
    box.setAttribute('draggable', active)
    box.ondragstart = function (e) {
      //阻止冒泡
      e.stopPropagation()
      e.dataTransfer.setData('data-key', box.getAttribute('data-key'))
      e.dataTransfer.setData('data-icon', box.getAttribute('data-icon'))
      //console.log(e.offsetX,e.offsetY)
      //偏移位置
      const offsetX = e.offsetX - box.clientWidth / 2
      const offsetY = e.offsetY - box.clientHeight / 2
      e.dataTransfer.setData('offsetX', offsetX)
      e.dataTransfer.setData('offsetY', offsetY)
      e.dataTransfer.effectAllowed = 'move'
    }
    box.ondrag = function (e) {
      var ev = e || window.event
    }
    box.ondragend = function (e) {
      SetDragable(box, false)
      document.onmousemove = null
    }
    box.ondragover = function (e) {
      //浏览器默认不允许拖延元素，因此需要先阻止默认设置
      e.preventDefault()
    }
  }
  //落入控制
  const MakeDropable = () => {
    const drop = document.querySelector('#graphContainer')
    drop.ondrop = function (e) {
      e.stopPropagation()
      const data_key = e.dataTransfer.getData('data-key')
      const data_icon = e.dataTransfer.getData('data-icon')
      const offsetX = e.dataTransfer.getData('offsetX')
      const offsetY = e.dataTransfer.getData('offsetY')
      //const row = state.MODULE_STORE[data_index]
      let module = {
        category: 'SEV',
        MODULE_CODE: data_key,
        MODULE_ICON: '/image/' + data_icon
      }
      var can = e.target
      var pixelratio = window.devicePixelRatio
      if (!(can instanceof HTMLCanvasElement)) return
      var bbox = can.getBoundingClientRect()
      var bbw = bbox.width
      if (bbw === 0) bbw = 0.001
      var bbh = bbox.height
      if (bbh === 0) bbh = 0.001
      var mx = e.clientX - bbox.left * (can.width / pixelratio / bbw) - offsetX
      var my = e.clientY - bbox.top * (can.height / pixelratio / bbh) - offsetY
      var point = myDiagram.transformViewToDoc(new go.Point(mx, my))
      module.loc = point.x + ' ' + point.y
      myDiagram.startTransaction('new node')
      myDiagram.model.addNodeData(module)
      myDiagram.commitTransaction('new node')
    }
    drop.ondragover = function (e) {
      e.preventDefault()
    }
  }

  //--------------------初始化组件模型----------------------//

  const changeView = () => {
    if (state.V_TYPE == 'code') {
      document.getElementById('model_text').value = myDiagram.model.toJson()
      //console.log('---------------code----------------');
      //console.log(myDiagram.model.toJson())
    } else {
      myDiagram.model = go.Model.fromJson(document.getElementById('model_text').value)
      //console.log('---------------view----------------');
      //console.log(myDiagram.model.toJson())
      //this.myDiagram.layoutDiagram(true);
    }
    //console.log(this.myDiagram.model.toJson())
  }

  const clearGraph = () => {
    //清空画布
    myDiagram.model = go.Model.fromJson({})
  }
  const delCode = () => {
    //删除版本数据
    tool.confirm('确定删除当前版本数据？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      callback: function (action) {}
    })
  }
  const changeStype = () => {
    if (state.actform.S_TYPE == 'NEW') {
      state.actform.SA_VER = ''
    } else {
      if (state.CurSA) {
        state.actform.SA_VER = state.CurSA.SA_VER
      } else {
        state.actform.SA_VER = '1'
      }
    }
  }
  const saveCode = () => {
    state.formVisible = true
    if (state.CurSA) {
      state.actform.SA_VER = state.CurSA.SA_VER
      state.actform.S_TYPE = 'NOW'
      state.actform.SA_STATE = state.CurSA.SA_STATE
    } else {
      state.actform.S_TYPE = 'NEW'
      state.actform.SA_STATE = 'N'
    }
  }

  const onSave = () => {
    //console.log(myDiagram.model.toJson())
    if (state.actform.S_TYPE == 'NEW' && state.actform.SA_VER == '') {
      tool.message('请填写版本号', 'error')
      return
    }
    if (state.actform.S_TYPE == 'NOW' && state.CurSA) {
      //编辑
      const SA_GRAPH = tool.EncryptB64(encodeURIComponent(myDiagram.model.toJson()))
      state.SA_Store.curRecord = state.SA_Store.getRecordByKey(state.CurSA['SA_NO'])
      state.SA_Store.curRecord.set('SA_GRAPH', SA_GRAPH)
      SaveStore()
    } else {
      //新增

      var r = state.SA_Store.getNewRecord()
      const SA_GRAPH = tool.EncryptB64(encodeURIComponent(myDiagram.model.toJson()))
      state.SA_NO = tool.guid() //新生成序列号
      r.set('SEV_NO', props.SEV_NO)
      r.set('SA_GRAPH', SA_GRAPH)
      state.SA_Store.add(r)
      SaveStore()
    }
  }
  const SaveStore = () => {}
  const findPkey = (key) => {
    for (let lk in myDiagram.model.linkDataArray) {
      if (myDiagram.model.linkDataArray[lk].to === key) {
        return myDiagram.model.linkDataArray[lk].from
      }
    }
    return ''
  }
  //版本选择
  const setV = () => {
    const i = state.SAVerAry.filter((data) => data.SA_NO == state.SA_NO)
    if (i[0]) {
      state.CurSA = i[0]
    } else {
      state.CurSA = null
    }
    InitSA()
  }
  const InitSA = () => {
    //console.log(state.CurSA)
    if (state.CurSA && state.CurSA.SA_GRAPH) {
      myDiagram.model = go.Model.fromJson(decodeURIComponent(tool.DecryptB64(state.CurSA.SA_GRAPH)))
    } else {
      myDiagram.model = go.Model.fromJson({})
    }
  }

  const EditNode = (data) => {
    for (let i in state.form) {
      state.form[i] = ''
    }
    state.EditFormVisible = true
  }
  const SaveNode = () => {
    var node = myDiagram.model.findNodeDataForKey(state.form.key)
    myDiagram.model.setDataProperty(node, 'SU_MODE', state.form.SU_MODE)
    myDiagram.model.setDataProperty(node, 'SU_STATE', state.form.SU_STATE)
    myDiagram.model.setDataProperty(node, 'SU_PROPERTY', JSON.stringify(state.form.SU_PROPERTY))
    state.EditFormVisible = false
  }

  const InitGraph = () => {
    const MAKE = go.GraphObject.make
    myDiagram = MAKE(go.Diagram, 'graphContainer', {
      grid: MAKE(
        go.Panel,
        'Grid',
        MAKE(go.Shape, 'LineH', { stroke: 'lightgray', strokeWidth: 0.5 }),
        MAKE(go.Shape, 'LineH', { stroke: 'gray', strokeWidth: 0.5, interval: 10 }),
        MAKE(go.Shape, 'LineV', { stroke: 'lightgray', strokeWidth: 0.5 }),
        MAKE(go.Shape, 'LineV', { stroke: 'gray', strokeWidth: 0.5, interval: 10 })
      ),
      //layout: MAKE(go.LayeredDigraphLayout, { isInitial: false, isOngoing: false, layerSpacing: 100 }),
      //layout: MAKE(go.TreeLayout,{ isOngoing: false,angle: 90, layerSpacing: 35 }),
      'animationManager.duration': 600,
      'animationManager.isEnabled': false, //禁止画布初始化动画
      initialContentAlignment: go.Spot.Center, // 居中显示
      'undoManager.isEnabled': true, // 支持 Ctrl-Z 和 Ctrl-Y 操作
      'toolManager.hoverDelay': 100, //tooltip提示显示延时
      'toolManager.toolTipDuration': 10000, //tooltip持续显示时间
      'linkingTool.direction': go.LinkingTool.ForwardsOnly, // only draw "from" towards "to"
      'draggingTool.dragsLink': false, //连线拖动
      'draggingTool.isGridSnapEnabled': true,
      'linkingTool.isUnconnectedLinkValid': true,
      'linkingTool.portGravity': 20,
      'relinkingTool.isUnconnectedLinkValid': true,
      'relinkingTool.portGravity': 20,
      'relinkingTool.fromHandleArchetype': MAKE(go.Shape, 'Diamond', {
        segmentIndex: 0,
        cursor: 'pointer',
        desiredSize: new go.Size(8, 8),
        fill: 'tomato',
        stroke: 'darkred'
      }),
      'relinkingTool.toHandleArchetype': MAKE(go.Shape, 'Diamond', {
        segmentIndex: -1,
        cursor: 'pointer',
        desiredSize: new go.Size(8, 8),
        fill: 'darkred',
        stroke: 'tomato'
      }),
      'linkReshapingTool.handleArchetype': MAKE(go.Shape, 'Diamond', {
        desiredSize: new go.Size(7, 7),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),
      'rotatingTool.handleAngle': 270,
      'rotatingTool.handleDistance': 30,
      'rotatingTool.snapAngleMultiple': 15,
      'rotatingTool.snapAngleEpsilon': 15,
      'undoManager.isEnabled': true,
      'toolManager.mouseWheelBehavior': go.ToolManager.WheelZoom, //有鼠标滚轮事件放大和缩小，而不是向上和向下滚动
      LinkDrawn: LinkDrawn, // 每次画线后调用的事件
      LinkRelinked: LinkDrawn,
      validCycle: go.Diagram.CycleDestinationTree //只允许有一个父节点
      //draggingTool: new GuidedDraggingTool(),
      //draggingTool.guidelineWidth": 1,
    }) //构建gojs对象
    //框选拖拽
    myDiagram.toolManager.dragSelectingTool.box = MAKE(
      go.Part,
      { layerName: 'Tool', selectable: false },
      MAKE(go.Shape, { name: 'SHAPE', fill: null, stroke: 'chartreuse', strokeWidth: 3 })
    )
    //--------------------内容改变监听----------------------//
    myDiagram.addModelChangedListener(function (evt) {
      if (!evt.isTransactionFinished) return
      var txn = evt.object
      if (txn === null) return
      txn.changes.each(function (e) {
        //监听节点添加/移除
        if (e.modelChange == 'nodeDataArray') {
          if (e.change === go.ChangedEvent.Insert) {
            if (!props.SEV_NO && evt.propertyName == 'CommittedTransaction') {
              tool.message('请选择需要装配的服务', 'error')
              //撤销
              myDiagram.commandHandler.undo()
              return
            }
            //添加--生成新key
            var node = myDiagram.model.findNodeDataForKey(e.newValue.key)
            myDiagram.model.setDataProperty(node, 'category', 'UNIT') //改变显示模版
            myDiagram.model.setDataProperty(node, 'key', tool.guid())
            console.log(evt.propertyName + ' added node with key: ' + e.newValue.key)
          } else if (e.change === go.ChangedEvent.Remove) {
            //删除
            console.log(evt.propertyName + ' removed node with key: ' + e.oldValue.key)
          }
        } else {
          //监听连线添加/移除
          if (e.change === go.ChangedEvent.Property) {
            if (e.modelChange === 'linkFromKey') {
              console.log(
                evt.propertyName +
                  ' changed From key of link: ' +
                  e.object +
                  ' from: ' +
                  e.oldValue +
                  ' to: ' +
                  e.newValue
              )
            } else if (e.modelChange === 'linkToKey') {
              console.log(
                evt.propertyName +
                  ' changed To key of link: ' +
                  e.object +
                  ' from: ' +
                  e.oldValue +
                  ' to: ' +
                  e.newValue
              )
            }
          } else if (e.change === go.ChangedEvent.Insert && e.modelChange === 'linkDataArray') {
            console.log(e.newValue.from + ' ==> ' + e.newValue.to)
            console.log(evt.propertyName + ' added link: ' + e.newValue)
          } else if (e.change === go.ChangedEvent.Remove && e.modelChange === 'linkDataArray') {
            console.log(evt.propertyName + ' removed link: ' + e.oldValue)
          }
        }
      })
    })
    //--------------------连线改变事件----------------------//
    function LinkDrawn(e) {
      //var label = e.subject.findObject("LABEL");
      var link = e.subject.data
      if (!link.to) {
        //同时要在linkTemplate 配置上 selectable: true,这样 再监听连线成功时 的回调中 调
        myDiagram.commandHandler.deleteSelection()
      }
      if (!link.from) {
        myDiagram.commandHandler.deleteSelection()
      }
    }
    function makePort(name, align, spot, output, input) {
      var horizontal = align.equals(go.Spot.Top) || align.equals(go.Spot.Bottom)
      // the port is basically just a transparent rectangle that stretches along the side of the node,
      // and becomes colored when the mouse passes over it
      return MAKE(go.Shape, {
        fill: 'transparent', // changed to a color in the mouseEnter event handler
        strokeWidth: 0, // no stroke
        width: horizontal ? NaN : 8, // if not stretching horizontally, just 8 wide
        height: !horizontal ? NaN : 8, // if not stretching vertically, just 8 tall
        alignment: align, // align the port on the main Shape
        stretch: horizontal ? go.GraphObject.Horizontal : go.GraphObject.Vertical,
        portId: name, // declare this object to be a "port"
        fromSpot: spot, // declare where links may connect at this port
        fromLinkable: output, // declare whether the user may draw links from here
        toSpot: spot, // declare where links may connect at this port
        toLinkable: input, // declare whether the user may draw links to here
        cursor: 'pointer', // show a different cursor to indicate potential link point
        fromLinkableDuplicates: true,
        toLinkableDuplicates: true,
        mouseEnter: function (e, port) {
          // the PORT argument will be this Shape
          if (!e.diagram.isReadOnly) port.fill = 'rgba(255,0,255,0.5)'
        },
        mouseLeave: function (e, port) {
          port.fill = 'transparent'
        }
      })
    }
    var nodeSelectionAdornmentTemplate = MAKE(
      go.Adornment,
      'Auto',
      //MAKE(go.Shape, { fill: null, stroke: "deepskyblue", strokeWidth: 1, strokeDashArray: [4, 2] }),
      MAKE(go.Placeholder) //自适应大小
    )
    var nodeResizeAdornmentTemplate = MAKE(
      go.Adornment,
      'Spot',
      { locationSpot: go.Spot.Right },
      MAKE(go.Placeholder),
      MAKE(go.Shape, {
        alignment: go.Spot.TopLeft,
        cursor: 'nw-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),
      MAKE(go.Shape, {
        alignment: go.Spot.Top,
        cursor: 'n-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),
      MAKE(go.Shape, {
        alignment: go.Spot.TopRight,
        cursor: 'ne-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),

      MAKE(go.Shape, {
        alignment: go.Spot.Left,
        cursor: 'w-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),
      MAKE(go.Shape, {
        alignment: go.Spot.Right,
        cursor: 'e-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),

      MAKE(go.Shape, {
        alignment: go.Spot.BottomLeft,
        cursor: 'se-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),
      MAKE(go.Shape, {
        alignment: go.Spot.Bottom,
        cursor: 's-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      }),
      MAKE(go.Shape, {
        alignment: go.Spot.BottomRight,
        cursor: 'sw-resize',
        desiredSize: new go.Size(4, 4),
        fill: 'lightblue',
        stroke: 'deepskyblue'
      })
    )
    function makeButton(text, action, visiblePredicate) {
      return MAKE(
        'ContextMenuButton',
        MAKE(go.TextBlock, text, { width: 80, height: 14, stroke: 'darkblue', font: '12px' }),
        { click: action },
        visiblePredicate
          ? new go.Binding('visible', '', function (o, e) {
              return o.diagram ? visiblePredicate(o, e) : false
            }).ofObject()
          : {}
      )
    }
    var partContextMenu = MAKE(
      'ContextMenu',
      makeButton('编辑', function (e, obj) {
        var contextmenu = obj.part
        var part = contextmenu.adornedPart
        EditNode(part.data)
        //if (part instanceof go.Link) alert(linkInfo(part.data));
        //else if (part instanceof go.Group) alert(groupInfo(contextmenu));
        //else alert(nodeInfo(part.data));
      }),
      makeButton(
        '剪切',
        function (e, obj) {
          e.diagram.commandHandler.cutSelection()
        },
        function (o) {
          return o.diagram.commandHandler.canCutSelection()
        }
      ),
      makeButton(
        '复制',
        function (e, obj) {
          e.diagram.commandHandler.copySelection()
        },
        function (o) {
          return o.diagram.commandHandler.canCopySelection()
        }
      ),
      makeButton(
        '粘贴',
        function (e, obj) {
          e.diagram.commandHandler.pasteSelection(e.diagram.toolManager.contextMenuTool.mouseDownPoint)
        },
        function (o) {
          return o.diagram.commandHandler.canPasteSelection(
            o.diagram.toolManager.contextMenuTool.mouseDownPoint
          )
        }
      ),
      makeButton(
        '删除',
        function (e, obj) {
          e.diagram.commandHandler.deleteSelection()
        },
        function (o) {
          return o.diagram.commandHandler.canDeleteSelection()
        }
      ),
      makeButton(
        '撤销',
        function (e, obj) {
          e.diagram.commandHandler.undo()
        },
        function (o) {
          return o.diagram.commandHandler.canUndo()
        }
      ),
      makeButton(
        '恢复',
        function (e, obj) {
          e.diagram.commandHandler.redo()
        },
        function (o) {
          return o.diagram.commandHandler.canRedo()
        }
      ),
      makeButton(
        'Group',
        function (e, obj) {
          e.diagram.commandHandler.groupSelection()
        },
        function (o) {
          return o.diagram.commandHandler.canGroupSelection()
        }
      ),
      makeButton(
        'Ungroup',
        function (e, obj) {
          e.diagram.commandHandler.ungroupSelection()
        },
        function (o) {
          return o.diagram.commandHandler.canUngroupSelection()
        }
      )
    )
    //编辑显示模版
    /*           
  myDiagram.nodeTemplateMap.add("UNIT",
    MAKE(go.Node, "Horizontal",
          {
            locationSpot: go.Spot.Center,  // Node.location is the center of the Shape
            locationObjectName: "SHAPE",
            selectionAdorned: false,
            //selectionChanged: nodeSelectionChanged
          },
          MAKE(go.Panel, "Auto",
          MAKE(go.Shape, "Ellipse",
              {
                name: "SHAPE",
                fill: "lightgray",  // default value, but also data-bound
                stroke: "transparent",  // modified by highlighting
                strokeWidth: 2,
                desiredSize: new go.Size(30, 30),
                portId: ""
              },  // so links will go to the shape, not the whole node
              new go.Binding("fill", "isSelected", function(s, obj) { return s ? "red" : obj.part.data.color; }).ofObject()
            ),
            MAKE(go.TextBlock,
              new go.Binding("text", "distance", function(d) { if (d === Infinity) return "INF"; else return d | 0; }))),
            MAKE(go.TextBlock,
              new go.Binding("text", "MODULE_NAME").makeTwoWay())
            ),
        )
        */

    myDiagram.nodeTemplateMap.add(
      'UNIT',
      MAKE(
        go.Node,
        'Spot',
        { locationSpot: go.Spot.Center },
        new go.Binding('location', 'loc', go.Point.parse).makeTwoWay(go.Point.stringify),
        { selectable: true, selectionAdornmentTemplate: nodeSelectionAdornmentTemplate },
        { resizable: true, resizeObjectName: 'PANEL', resizeAdornmentTemplate: nodeResizeAdornmentTemplate },
        //{ rotatable: true, rotateAdornmentTemplate: nodeRotateAdornmentTemplate },
        //new go.Binding("angle").makeTwoWay(),
        MAKE(
          go.Panel,
          'Auto',
          {
            name: 'PANEL'
            , desiredSize: new go.Size(64, 64)
          },
          MAKE(
            go.Shape, //节点形状和背景颜色的设置
            { fill: '#FFF', stroke: 'lightblue', strokeWidth: 1 }
          ),
          MAKE(
            go.Panel,
            'Vertical',
            MAKE(
              go.Picture,
              { margin: 2, width: 36, height: 36, background: '#FFFFFF' },
              new go.Binding('source', 'MODULE_ICON')
            ),
            MAKE(
              go.TextBlock,
              {
                stroke: '#303133',
                font: '12px',
                maxSize: new go.Size(160, NaN),
                wrap: go.TextBlock.WrapFit,
                editable: true
              },
              new go.Binding('text', 'MODULE_CODE').makeTwoWay()
            )
          )
        ),
        makePort('T', go.Spot.Top, go.Spot.TopSide, true, true),
        makePort('L', go.Spot.Left, go.Spot.LeftSide, true, true),
        makePort('R', go.Spot.Right, go.Spot.RightSide, true, true),
        makePort('B', go.Spot.Bottom, go.Spot.BottomSide, true, true),
        {
          mouseEnter: function (e, node) {},
          mouseLeave: function (e, node) {},
          doubleClick: function (e, node) {
            // 双击事件
            //console.log(node.data);
            EditNode(node.data)
          },
          click: function (e, node) {
            // 双击事件
            //console.log(node.data);
          },
          cursor: 'pointer' //改变鼠标样
        },
        {
          contextMenu: partContextMenu,
          //  悬浮提示
          toolTip: MAKE(
            go.Adornment,
            'Auto',
            MAKE(go.Shape, {
              fill: '#FFFFFF' //悬浮提示框内填充颜色
            }),
            MAKE(
              go.TextBlock,
              {
                margin: 4 // 外边距
              },
              '双击编辑配置'
            )
          )
        }
      )
    )

    //--------------------画布右键操作-----------------------//
    myDiagram.contextMenu = MAKE(
      'ContextMenu',
      makeButton(
        '粘贴',
        function (e, obj) {
          e.diagram.commandHandler.pasteSelection(e.diagram.toolManager.contextMenuTool.mouseDownPoint)
        },
        function (o) {
          return o.diagram.commandHandler.canPasteSelection(
            o.diagram.toolManager.contextMenuTool.mouseDownPoint
          )
        }
      ),
      makeButton(
        '撤销',
        function (e, obj) {
          e.diagram.commandHandler.undo()
        },
        function (o) {
          return o.diagram.commandHandler.canUndo()
        }
      ),
      makeButton(
        '恢复',
        function (e, obj) {
          e.diagram.commandHandler.redo()
        },
        function (o) {
          return o.diagram.commandHandler.canRedo()
        }
      )
    )
    //--------------------连接线模版----------------------//
    myDiagram.linkTemplate = MAKE(
      go.Link, // 所有连接线
      {
        layerName: 'Foreground',
        selectable: true,
        routing: go.Link.AvoidsNodes, // 连接线避开节点
        curve: go.Link.JumpOver,
        corner: 5,
        toShortLength: 4, // 直角弧度，箭头弧度
        relinkableFrom: false, // 允许连线头重设
        relinkableTo: false, // 允许连线尾重设
        reshapable: true, // 允许线形修改
        resegmentable: true, // 允许连线分割（折线）修改
        //鼠标移到连线上后高亮
        mouseEnter: function (e, link) {
          link.findObject('HIGHLIGHT').stroke = 'rgba(30,144,255,0.2)'
        },
        mouseLeave: function (e, link) {
          link.findObject('HIGHLIGHT').stroke = 'transparent'
        },
        selectionAdorned: false
      },
      new go.Binding('points').makeTwoWay(), // 双向绑定模型中"points"数组属性
      MAKE(
        go.Shape, // 隐藏的连线形状，8个像素粗细，当鼠标移上后显示
        { isPanelMain: true, strokeWidth: 4, stroke: 'transparent', name: 'HIGHLIGHT' }
      ),
      MAKE(
        go.Shape, // 连线规格（颜色，选中/非选中，粗细）
        { isPanelMain: true, stroke: 'deepskyblue', strokeWidth: 1 },
        new go.Binding('stroke', 'isSelected', function (sel) {
          return sel ? 'blue' : 'deepskyblue'
        }).ofObject()
      ),
      MAKE(
        go.Shape, // 箭头规格
        { toArrow: 'standard', strokeWidth: 0, fill: 'deepskyblue' }
      )
    )
  }

  const resize = function () {
    //设置表格和表单高度
    //获取窗口高度
    var wh = window.innerHeight - 70
    var wW = window.innerWidth - 70
    state.dialogw = window.innerHeight * 0.6 + 'px'
  }

  onMounted(() => {
    window.addEventListener('resize', function () {
      resize()
    })
    nextTick(function () {
      resize()
      T1_Query()
      InitGraph()
    })
  })
</script>
<style scoped src="../../styles/index.scss" lang="scss"></style>
<style rel="stylesheet/scss" lang="scss" scoped>
  canvas {
    border: 0px;
    outline: none;
  }

  .toolbar {
    height: 36px;
    line-height: 0px;
    width: 100%;
    align-items: center;
  }
  .Module_Container {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
    align-content: flex-start;
    padding-bottom: 10px;
  }

  .item-inter {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 64px;
    height: 64px;
    font-size: 12px;
    border: 1px solid #409eff;
    margin-left: 8px;
    margin-top: 8px;
  }

  .iteminter:hover {
    border: 1px solid #680ae3;
  }

  .item-inter-name {
    font-size: 12px;
    color: darkblue;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .border {
    border: 1px solid #d1dbe5 /*#7fbde8*/;
  }

  :deep(.el-radio) {
    margin-right: 5px;
  }
</style>
