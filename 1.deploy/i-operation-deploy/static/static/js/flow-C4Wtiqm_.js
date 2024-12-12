import {
  _ as e,
  r as o,
  o as t,
  n,
  f as a,
  s as l,
  c as i,
  d as r,
  m as d,
  F as s,
  h as m,
  t as g,
  v as c,
  e as u,
  g as f,
  i as p,
  k as E,
  p as S,
  x as _,
  j as O,
  y as D,
  z as h,
  A
} from './index-7S2ZxSm-.js'
const M = (e) => (h('data-v-e4b8e3b2'), (e = e()), A(), e),
  y = { ref: 'content', class: 'flex-row', style: { height: '100%', width: '100%' } },
  C = { class: 'border flex-column', style: { width: '300px', height: '100%' } },
  L = { class: 'toolbar flex-row border-bottom' },
  k = { class: 'flex-row', style: { 'justify-content': 'flex-start', 'align-items': 'center', 'font-size': '12px' } },
  T = { style: { display: 'inline-block', 'font-weight': '700' } },
  U = {
    class: 'Module_Container flex-row border-bottom',
    style: { width: '100%', height: 'auto' },
    'element-loading-text': 'loading',
    'element-loading-spinner': 'el-icon-loading',
    'element-loading-background': 'rgba(0, 0, 0, 0.8)'
  },
  b = ['data-key', 'data-icon'],
  N = {
    class: 'flex-column item-inter-icon',
    style: { width: '100%', height: '40px', 'justify-content': 'center', 'align-items': 'center' }
  },
  w = {
    class: 'flex-row item-inter-name',
    style: { width: '100%', height: 'calc(100% - 40px)', 'justify-content': 'center', 'align-items': 'center' }
  },
  V = { class: 'border flex-column', style: { width: 'calc(100% - 300px)', height: '100%' } },
  v = { class: 'toolbar border-bottom flex-row', style: { 'justify-content': 'space-between' } },
  P = { class: 'flex-row', style: { 'justify-content': 'flex-start', 'align-items': 'center', 'font-size': '12px' } },
  R = M(() => d('span', { style: { display: 'inline-block', 'font-weight': '700' } }, '版本号:', -1)),
  H = M(() => d('span', { style: { display: 'inline-block', 'font-weight': '700', 'margin-left': '4px' } }, '序列号:', -1)),
  I = { key: 0, style: { display: 'inline-block', color: 'red' } },
  x = M(() =>
    d('span', { style: { display: 'inline-block', 'font-weight': '700', 'margin-left': '40px' } }, '双击节点编辑配置', -1)
  ),
  z = { class: 'flex-row' },
  F = {
    class: 'flex-column',
    id: 'parentDiv2',
    style: { width: '100%', height: 'calc(100% - 40px)' },
    'element-loading-text': 'loading',
    'element-loading-spinner': 'el-icon-loading',
    'element-loading-background': 'rgba(0, 0, 0, 0.8)'
  },
  W = [M(() => d('div', { style: { width: '100%', height: '100%' }, id: 'graphContainer' }, null, -1))],
  G = { style: { width: '100%', height: '100%' }, id: 'editor', ref: 'editor' },
  Y = [M(() => d('textarea', { id: 'model_text', style: { width: '100%', height: '100%' } }, null, -1))],
  B = { class: 'dialog-footer' },
  j = { class: 'dialog-footer' },
  J = e(
    {
      __name: 'flow',
      props: {
        SEV_NO: { type: [String, Number], default: 'SEV-P-01' },
        SA_VER: { type: [String, Number], default: '' },
        modelValue: { type: [Boolean], default: !1 }
      },
      setup(e) {
        const h = e,
          A = o({
            SA_Store: null,
            SU_Store: null,
            SAVerAry: [],
            SA_VER: h.SA_VER,
            CurSA: null,
            SA_NO: '',
            loading1: !1,
            loading2: !1,
            dialogw: '300px',
            T1_formInline: { system: '', protocol: '', keyword: '' },
            MODULE_STORE: [],
            datajson: {},
            V_TYPE: 'view',
            EditFormVisible: !1,
            form: { SU_MODE: '', SU_STATE: '', SU_PROPERTY: {}, INT_INVOKE: '', INT_NAME: '', IPV_PROTOCOL: '', IPV_URL: '' },
            formVisible: !1,
            actform: { S_TYPE: '', SA_VER: '', SA_STATE: '' }
          })
        let M = null
        const J = () => {
            for (var e = document.querySelectorAll('.item-inter'), o = 0; o < e.length; o++)
              !(function (o) {
                e[o].onmousedown = function (t) {
                  var n = (t = t || window.event).pointerId
                  K(e[o], !0),
                    void 0 !== e[o].setPointerCapture && e[o].setPointerCapture(n),
                    (document.onmousemove = function (e) {
                      e.preventDefault && e.preventDefault()
                    }),
                    (document.onmouseup = function (t) {
                      ;(this.onmousemove = null),
                        (this.onmouseup = null),
                        void 0 !== e[o].releasePointerCapture && e[o].releasePointerCapture(n)
                    })
                }
              })(o)
          },
          K = (e, o) => {
            e.setAttribute('draggable', o),
              (e.ondragstart = function (o) {
                o.stopPropagation(),
                  o.dataTransfer.setData('data-key', e.getAttribute('data-key')),
                  o.dataTransfer.setData('data-icon', e.getAttribute('data-icon'))
                const t = o.offsetX - e.clientWidth / 2,
                  n = o.offsetY - e.clientHeight / 2
                o.dataTransfer.setData('offsetX', t),
                  o.dataTransfer.setData('offsetY', n),
                  (o.dataTransfer.effectAllowed = 'move')
              }),
              (e.ondrag = function (e) {}),
              (e.ondragend = function (o) {
                K(e, !1), (document.onmousemove = null)
              }),
              (e.ondragover = function (e) {
                e.preventDefault()
              })
          },
          q = () => {
            const e = document.querySelector('#graphContainer')
            ;(e.ondrop = function (e) {
              e.stopPropagation()
              const o = e.dataTransfer.getData('data-key'),
                t = e.dataTransfer.getData('data-icon'),
                n = e.dataTransfer.getData('offsetX'),
                a = e.dataTransfer.getData('offsetY')
              let l = { category: 'SEV', MODULE_CODE: o, MODULE_ICON: '/image/' + t }
              var i = e.target,
                r = window.devicePixelRatio
              if (i instanceof HTMLCanvasElement) {
                var d = i.getBoundingClientRect(),
                  s = d.width
                0 === s && (s = 0.001)
                var m = d.height
                0 === m && (m = 0.001)
                var g = e.clientX - d.left * (i.width / r / s) - n,
                  c = e.clientY - d.top * (i.height / r / m) - a,
                  u = M.transformViewToDoc(new go.Point(g, c))
                ;(l.loc = u.x + ' ' + u.y),
                  M.startTransaction('new node'),
                  M.model.addNodeData(l),
                  M.commitTransaction('new node')
              }
            }),
              (e.ondragover = function (e) {
                e.preventDefault()
              })
          },
          X = () => {
            'code' == A.V_TYPE
              ? (document.getElementById('model_text').value = M.model.toJson())
              : (M.model = go.Model.fromJson(document.getElementById('model_text').value))
          },
          Z = () => {
            M.model = go.Model.fromJson({})
          },
          Q = () => {
            D.confirm('确定删除当前版本数据？', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning',
              callback: function (e) {}
            })
          },
          $ = () => {
            'NEW' == A.actform.S_TYPE
              ? (A.actform.SA_VER = '')
              : A.CurSA
                ? (A.actform.SA_VER = A.CurSA.SA_VER)
                : (A.actform.SA_VER = '1')
          },
          ee = () => {
            ;(A.formVisible = !0),
              A.CurSA
                ? ((A.actform.SA_VER = A.CurSA.SA_VER), (A.actform.S_TYPE = 'NOW'), (A.actform.SA_STATE = A.CurSA.SA_STATE))
                : ((A.actform.S_TYPE = 'NEW'), (A.actform.SA_STATE = 'N'))
          },
          oe = () => {
            if ('NEW' != A.actform.S_TYPE || '' != A.actform.SA_VER)
              if ('NOW' == A.actform.S_TYPE && A.CurSA) {
                const e = D.EncryptB64(encodeURIComponent(M.model.toJson()))
                ;(A.SA_Store.curRecord = A.SA_Store.getRecordByKey(A.CurSA.SA_NO)), A.SA_Store.curRecord.set('SA_GRAPH', e)
              } else {
                var e = A.SA_Store.getNewRecord()
                const o = D.EncryptB64(encodeURIComponent(M.model.toJson()))
                ;(A.SA_NO = D.guid()), e.set('SEV_NO', h.SEV_NO), e.set('SA_GRAPH', o), A.SA_Store.add(e)
              }
            else D.message('请填写版本号', 'error')
          },
          te = () => {
            const e = A.SAVerAry.filter((e) => e.SA_NO == A.SA_NO)
            e[0] ? (A.CurSA = e[0]) : (A.CurSA = null), ne()
          },
          ne = () => {
            A.CurSA && A.CurSA.SA_GRAPH
              ? (M.model = go.Model.fromJson(decodeURIComponent(D.DecryptB64(A.CurSA.SA_GRAPH))))
              : (M.model = go.Model.fromJson({}))
          },
          ae = (e) => {
            for (let o in A.form) A.form[o] = ''
            A.EditFormVisible = !0
          },
          le = () => {
            var e = M.model.findNodeDataForKey(A.form.key)
            M.model.setDataProperty(e, 'SU_MODE', A.form.SU_MODE),
              M.model.setDataProperty(e, 'SU_STATE', A.form.SU_STATE),
              M.model.setDataProperty(e, 'SU_PROPERTY', JSON.stringify(A.form.SU_PROPERTY)),
              (A.EditFormVisible = !1)
          },
          ie = function () {
            A.dialogw = 0.6 * window.innerHeight + 'px'
          }
        return (
          t(() => {
            window.addEventListener('resize', function () {
              ie()
            }),
              n(function () {
                ie(),
                  (A.MODULE_STORE = [
                    {
                      GROUP_CODE: 'G1',
                      GROUP_NAME: '流程组件',
                      GROUP_ITEM: [
                        { MODULE_CODE: 'CHAIN', MODULE_NAME: 'CHAIN', MODULE_ICON: 'module/CHAIN.png', MODULE_DESC: '子流程' },
                        { MODULE_CODE: 'THEN', MODULE_NAME: 'THEN', MODULE_ICON: 'module/THEN.png', MODULE_DESC: '串行编排' },
                        { MODULE_CODE: 'WHEN', MODULE_NAME: 'WHEN', MODULE_ICON: 'module/WHEN.png', MODULE_DESC: '并行编排' },
                        {
                          MODULE_CODE: 'SWITCH',
                          MODULE_NAME: 'SWITCH',
                          MODULE_ICON: 'module/SWITCH.png',
                          MODULE_DESC: '选择编排'
                        },
                        { MODULE_CODE: 'IF', MODULE_NAME: 'IF', MODULE_ICON: 'module/IF.png', MODULE_DESC: '条件编排' },
                        { MODULE_CODE: 'FOR', MODULE_NAME: 'FOR', MODULE_ICON: 'module/FOR.png', MODULE_DESC: 'FOR循环' },
                        { MODULE_CODE: 'WHILE', MODULE_NAME: 'WHILE', MODULE_ICON: 'module/WHILE.png', MODULE_DESC: 'WHILE循环' },
                        { MODULE_CODE: 'AND', MODULE_NAME: 'AND', MODULE_ICON: 'module/AND.png', MODULE_DESC: '并且' },
                        { MODULE_CODE: 'OR', MODULE_NAME: 'OR', MODULE_ICON: 'module/OR.png', MODULE_DESC: '或者' },
                        { MODULE_CODE: 'NOT', MODULE_NAME: 'NOT', MODULE_ICON: 'module/NOT.png', MODULE_DESC: '取反' }
                      ]
                    },
                    {
                      GROUP_CODE: 'G2',
                      GROUP_NAME: '功能组件',
                      GROUP_ITEM: [
                        { MODULE_CODE: 'VAR', MODULE_NAME: 'VAR', MODULE_ICON: 'module/VAR.png', MODULE_DESC: '子变量' },
                        { MODULE_CODE: 'API', MODULE_NAME: 'API', MODULE_ICON: 'module/API.png', MODULE_DESC: 'API' },
                        { MODULE_CODE: 'JAVA', MODULE_NAME: 'JAVA', MODULE_ICON: 'module/JAVA.png', MODULE_DESC: 'JAVA' },
                        { MODULE_CODE: 'JS', MODULE_NAME: 'JS', MODULE_ICON: 'module/JS.png', MODULE_DESC: 'JS' },
                        { MODULE_CODE: 'GROOVY', MODULE_NAME: 'GROOVY', MODULE_ICON: 'module/GROOVY.png', MODULE_DESC: 'GROOVY' },
                        { MODULE_CODE: 'PYTHON', MODULE_NAME: 'PYTHON', MODULE_ICON: 'module/PYTHON.png', MODULE_DESC: 'PYTHON' },
                        { MODULE_CODE: 'LUA', MODULE_NAME: 'LUA', MODULE_ICON: 'module/LUA.png', MODULE_DESC: 'LUA' }
                      ]
                    }
                  ]),
                  n(function () {
                    J(), q()
                  }),
                  (() => {
                    const e = go.GraphObject.make
                    function o(e) {
                      var o = e.subject.data
                      o.to || M.commandHandler.deleteSelection(), o.from || M.commandHandler.deleteSelection()
                    }
                    function t(o, t, n, a, l) {
                      var i = t.equals(go.Spot.Top) || t.equals(go.Spot.Bottom)
                      return e(go.Shape, {
                        fill: 'transparent',
                        strokeWidth: 0,
                        width: i ? NaN : 8,
                        height: i ? 8 : NaN,
                        alignment: t,
                        stretch: i ? go.GraphObject.Horizontal : go.GraphObject.Vertical,
                        portId: o,
                        fromSpot: n,
                        fromLinkable: a,
                        toSpot: n,
                        toLinkable: l,
                        cursor: 'pointer',
                        fromLinkableDuplicates: !0,
                        toLinkableDuplicates: !0,
                        mouseEnter: function (e, o) {
                          e.diagram.isReadOnly || (o.fill = 'rgba(255,0,255,0.5)')
                        },
                        mouseLeave: function (e, o) {
                          o.fill = 'transparent'
                        }
                      })
                    }
                    ;(M = e(go.Diagram, 'graphContainer', {
                      grid: e(
                        go.Panel,
                        'Grid',
                        e(go.Shape, 'LineH', { stroke: 'lightgray', strokeWidth: 0.5 }),
                        e(go.Shape, 'LineH', { stroke: 'gray', strokeWidth: 0.5, interval: 10 }),
                        e(go.Shape, 'LineV', { stroke: 'lightgray', strokeWidth: 0.5 }),
                        e(go.Shape, 'LineV', { stroke: 'gray', strokeWidth: 0.5, interval: 10 })
                      ),
                      'animationManager.duration': 600,
                      'animationManager.isEnabled': !1,
                      initialContentAlignment: go.Spot.Center,
                      'undoManager.isEnabled': !0,
                      'toolManager.hoverDelay': 100,
                      'toolManager.toolTipDuration': 1e4,
                      'linkingTool.direction': go.LinkingTool.ForwardsOnly,
                      'draggingTool.dragsLink': !1,
                      'draggingTool.isGridSnapEnabled': !0,
                      'linkingTool.isUnconnectedLinkValid': !0,
                      'linkingTool.portGravity': 20,
                      'relinkingTool.isUnconnectedLinkValid': !0,
                      'relinkingTool.portGravity': 20,
                      'relinkingTool.fromHandleArchetype': e(go.Shape, 'Diamond', {
                        segmentIndex: 0,
                        cursor: 'pointer',
                        desiredSize: new go.Size(8, 8),
                        fill: 'tomato',
                        stroke: 'darkred'
                      }),
                      'relinkingTool.toHandleArchetype': e(go.Shape, 'Diamond', {
                        segmentIndex: -1,
                        cursor: 'pointer',
                        desiredSize: new go.Size(8, 8),
                        fill: 'darkred',
                        stroke: 'tomato'
                      }),
                      'linkReshapingTool.handleArchetype': e(go.Shape, 'Diamond', {
                        desiredSize: new go.Size(7, 7),
                        fill: 'lightblue',
                        stroke: 'deepskyblue'
                      }),
                      'rotatingTool.handleAngle': 270,
                      'rotatingTool.handleDistance': 30,
                      'rotatingTool.snapAngleMultiple': 15,
                      'rotatingTool.snapAngleEpsilon': 15,
                      'undoManager.isEnabled': !0,
                      'toolManager.mouseWheelBehavior': go.ToolManager.WheelZoom,
                      LinkDrawn: o,
                      LinkRelinked: o,
                      validCycle: go.Diagram.CycleDestinationTree
                    })),
                      (M.toolManager.dragSelectingTool.box = e(
                        go.Part,
                        { layerName: 'Tool', selectable: !1 },
                        e(go.Shape, { name: 'SHAPE', fill: null, stroke: 'chartreuse', strokeWidth: 3 })
                      )),
                      M.addModelChangedListener(function (e) {
                        if (e.isTransactionFinished) {
                          var o = e.object
                          null !== o &&
                            o.changes.each(function (o) {
                              if ('nodeDataArray' == o.modelChange)
                                if (o.change === go.ChangedEvent.Insert) {
                                  if (!h.SEV_NO && 'CommittedTransaction' == e.propertyName)
                                    return D.message('请选择需要装配的服务', 'error'), void M.commandHandler.undo()
                                  var t = M.model.findNodeDataForKey(o.newValue.key)
                                  M.model.setDataProperty(t, 'category', 'UNIT'),
                                    M.model.setDataProperty(t, 'key', D.guid()),
                                    console.log(e.propertyName + ' added node with key: ' + o.newValue.key)
                                } else
                                  o.change === go.ChangedEvent.Remove &&
                                    console.log(e.propertyName + ' removed node with key: ' + o.oldValue.key)
                              else
                                o.change === go.ChangedEvent.Property
                                  ? 'linkFromKey' === o.modelChange
                                    ? console.log(
                                        e.propertyName +
                                          ' changed From key of link: ' +
                                          o.object +
                                          ' from: ' +
                                          o.oldValue +
                                          ' to: ' +
                                          o.newValue
                                      )
                                    : 'linkToKey' === o.modelChange &&
                                      console.log(
                                        e.propertyName +
                                          ' changed To key of link: ' +
                                          o.object +
                                          ' from: ' +
                                          o.oldValue +
                                          ' to: ' +
                                          o.newValue
                                      )
                                  : o.change === go.ChangedEvent.Insert && 'linkDataArray' === o.modelChange
                                    ? (console.log(o.newValue.from + ' ==> ' + o.newValue.to),
                                      console.log(e.propertyName + ' added link: ' + o.newValue))
                                    : o.change === go.ChangedEvent.Remove &&
                                      'linkDataArray' === o.modelChange &&
                                      console.log(e.propertyName + ' removed link: ' + o.oldValue)
                            })
                        }
                      })
                    var n = e(go.Adornment, 'Auto', e(go.Placeholder)),
                      a = e(
                        go.Adornment,
                        'Spot',
                        { locationSpot: go.Spot.Right },
                        e(go.Placeholder),
                        e(go.Shape, {
                          alignment: go.Spot.TopLeft,
                          cursor: 'nw-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.Top,
                          cursor: 'n-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.TopRight,
                          cursor: 'ne-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.Left,
                          cursor: 'w-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.Right,
                          cursor: 'e-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.BottomLeft,
                          cursor: 'se-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.Bottom,
                          cursor: 's-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        }),
                        e(go.Shape, {
                          alignment: go.Spot.BottomRight,
                          cursor: 'sw-resize',
                          desiredSize: new go.Size(4, 4),
                          fill: 'lightblue',
                          stroke: 'deepskyblue'
                        })
                      )
                    function l(o, t, n) {
                      return e(
                        'ContextMenuButton',
                        e(go.TextBlock, o, { width: 80, height: 14, stroke: 'darkblue', font: '12px' }),
                        { click: t },
                        n
                          ? new go.Binding('visible', '', function (e, o) {
                              return !!e.diagram && n(e, o)
                            }).ofObject()
                          : {}
                      )
                    }
                    var i = e(
                      'ContextMenu',
                      l('编辑', function (e, o) {
                        var t = o.part.adornedPart
                        ae(t.data)
                      }),
                      l(
                        '剪切',
                        function (e, o) {
                          e.diagram.commandHandler.cutSelection()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canCutSelection()
                        }
                      ),
                      l(
                        '复制',
                        function (e, o) {
                          e.diagram.commandHandler.copySelection()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canCopySelection()
                        }
                      ),
                      l(
                        '粘贴',
                        function (e, o) {
                          e.diagram.commandHandler.pasteSelection(e.diagram.toolManager.contextMenuTool.mouseDownPoint)
                        },
                        function (e) {
                          return e.diagram.commandHandler.canPasteSelection(e.diagram.toolManager.contextMenuTool.mouseDownPoint)
                        }
                      ),
                      l(
                        '删除',
                        function (e, o) {
                          e.diagram.commandHandler.deleteSelection()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canDeleteSelection()
                        }
                      ),
                      l(
                        '撤销',
                        function (e, o) {
                          e.diagram.commandHandler.undo()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canUndo()
                        }
                      ),
                      l(
                        '恢复',
                        function (e, o) {
                          e.diagram.commandHandler.redo()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canRedo()
                        }
                      ),
                      l(
                        'Group',
                        function (e, o) {
                          e.diagram.commandHandler.groupSelection()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canGroupSelection()
                        }
                      ),
                      l(
                        'Ungroup',
                        function (e, o) {
                          e.diagram.commandHandler.ungroupSelection()
                        },
                        function (e) {
                          return e.diagram.commandHandler.canUngroupSelection()
                        }
                      )
                    )
                    M.nodeTemplateMap.add(
                      'UNIT',
                      e(
                        go.Node,
                        'Spot',
                        { locationSpot: go.Spot.Center },
                        new go.Binding('location', 'loc', go.Point.parse).makeTwoWay(go.Point.stringify),
                        { selectable: !0, selectionAdornmentTemplate: n },
                        { resizable: !0, resizeObjectName: 'PANEL', resizeAdornmentTemplate: a },
                        e(
                          go.Panel,
                          'Auto',
                          { name: 'PANEL', desiredSize: new go.Size(64, 64) },
                          e(go.Shape, { fill: '#FFF', stroke: 'lightblue', strokeWidth: 1 }),
                          e(
                            go.Panel,
                            'Vertical',
                            e(
                              go.Picture,
                              { margin: 2, width: 36, height: 36, background: '#FFFFFF' },
                              new go.Binding('source', 'MODULE_ICON')
                            ),
                            e(
                              go.TextBlock,
                              {
                                stroke: '#303133',
                                font: '12px',
                                maxSize: new go.Size(160, NaN),
                                wrap: go.TextBlock.WrapFit,
                                editable: !0
                              },
                              new go.Binding('text', 'MODULE_CODE').makeTwoWay()
                            )
                          )
                        ),
                        t('T', go.Spot.Top, go.Spot.TopSide, !0, !0),
                        t('L', go.Spot.Left, go.Spot.LeftSide, !0, !0),
                        t('R', go.Spot.Right, go.Spot.RightSide, !0, !0),
                        t('B', go.Spot.Bottom, go.Spot.BottomSide, !0, !0),
                        {
                          mouseEnter: function (e, o) {},
                          mouseLeave: function (e, o) {},
                          doubleClick: function (e, o) {
                            ae(o.data)
                          },
                          click: function (e, o) {},
                          cursor: 'pointer'
                        },
                        {
                          contextMenu: i,
                          toolTip: e(
                            go.Adornment,
                            'Auto',
                            e(go.Shape, { fill: '#FFFFFF' }),
                            e(go.TextBlock, { margin: 4 }, '双击编辑配置')
                          )
                        }
                      )
                    ),
                      (M.contextMenu = e(
                        'ContextMenu',
                        l(
                          '粘贴',
                          function (e, o) {
                            e.diagram.commandHandler.pasteSelection(e.diagram.toolManager.contextMenuTool.mouseDownPoint)
                          },
                          function (e) {
                            return e.diagram.commandHandler.canPasteSelection(
                              e.diagram.toolManager.contextMenuTool.mouseDownPoint
                            )
                          }
                        ),
                        l(
                          '撤销',
                          function (e, o) {
                            e.diagram.commandHandler.undo()
                          },
                          function (e) {
                            return e.diagram.commandHandler.canUndo()
                          }
                        ),
                        l(
                          '恢复',
                          function (e, o) {
                            e.diagram.commandHandler.redo()
                          },
                          function (e) {
                            return e.diagram.commandHandler.canRedo()
                          }
                        )
                      )),
                      (M.linkTemplate = e(
                        go.Link,
                        {
                          layerName: 'Foreground',
                          selectable: !0,
                          routing: go.Link.AvoidsNodes,
                          curve: go.Link.JumpOver,
                          corner: 5,
                          toShortLength: 4,
                          relinkableFrom: !1,
                          relinkableTo: !1,
                          reshapable: !0,
                          resegmentable: !0,
                          mouseEnter: function (e, o) {
                            o.findObject('HIGHLIGHT').stroke = 'rgba(30,144,255,0.2)'
                          },
                          mouseLeave: function (e, o) {
                            o.findObject('HIGHLIGHT').stroke = 'transparent'
                          },
                          selectionAdorned: !1
                        },
                        new go.Binding('points').makeTwoWay(),
                        e(go.Shape, { isPanelMain: !0, strokeWidth: 4, stroke: 'transparent', name: 'HIGHLIGHT' }),
                        e(
                          go.Shape,
                          { isPanelMain: !0, stroke: 'deepskyblue', strokeWidth: 1 },
                          new go.Binding('stroke', 'isSelected', function (e) {
                            return e ? 'blue' : 'deepskyblue'
                          }).ofObject()
                        ),
                        e(go.Shape, { toArrow: 'standard', strokeWidth: 0, fill: 'deepskyblue' })
                      ))
                  })()
              })
          }),
          (e, o) => {
            const t = a('el-image'),
              n = a('el-option'),
              D = a('el-select'),
              h = a('el-radio'),
              M = a('el-radio-group'),
              J = a('el-button'),
              K = a('el-input'),
              q = a('el-form-item'),
              ne = a('el-col'),
              ae = a('el-row'),
              ie = a('el-form'),
              re = a('el-scrollbar'),
              de = a('el-dialog'),
              se = a('el-switch'),
              me = l('loading')
            return (
              i(),
              r(
                'div',
                y,
                [
                  d('div', C, [
                    (i(!0),
                    r(
                      s,
                      null,
                      m(
                        A.MODULE_STORE,
                        (e, o) => (
                          i(),
                          r(
                            s,
                            { key: o },
                            [
                              d('div', L, [d('div', k, [d('span', T, g(e.GROUP_NAME), 1)])]),
                              c(
                                (i(),
                                r('div', U, [
                                  (i(!0),
                                  r(
                                    s,
                                    null,
                                    m(
                                      e.GROUP_ITEM,
                                      (e, o) => (
                                        i(),
                                        r(
                                          'div',
                                          {
                                            class: 'item-inter iteminter',
                                            draggable: !1,
                                            'data-key': e.MODULE_CODE,
                                            'data-icon': e.MODULE_ICON,
                                            key: e.MODULE_CODE
                                          },
                                          [
                                            d('div', N, [
                                              u(
                                                t,
                                                {
                                                  style: { width: '36px', height: '36px' },
                                                  src: '/image/' + e.MODULE_ICON,
                                                  fit: 'fill'
                                                },
                                                null,
                                                8,
                                                ['src']
                                              )
                                            ]),
                                            d('div', w, g(e.MODULE_NAME), 1)
                                          ],
                                          8,
                                          b
                                        )
                                      )
                                    ),
                                    128
                                  ))
                                ])),
                                [[me, A.loading1]]
                              )
                            ],
                            64
                          )
                        )
                      ),
                      128
                    ))
                  ]),
                  d('div', V, [
                    d('div', v, [
                      d('div', P, [
                        R,
                        u(
                          D,
                          {
                            modelValue: A.SA_NO,
                            'onUpdate:modelValue': o[0] || (o[0] = (e) => (A.SA_NO = e)),
                            placeholder: '请选择版本',
                            onChange: te,
                            size: 'small'
                          },
                          {
                            default: f(() => [
                              (i(!0),
                              r(
                                s,
                                null,
                                m(
                                  A.SAVerAry,
                                  (e, o) => (i(), p(n, { key: o, label: e.SA_VER, value: e.SA_NO }, null, 8, ['label', 'value']))
                                ),
                                128
                              ))
                            ]),
                            _: 1
                          },
                          8,
                          ['modelValue']
                        ),
                        H,
                        A.CurSA ? (i(), r('span', I, g(A.CurSA.SA_NO), 1)) : E('', !0),
                        x
                      ]),
                      d('div', z, [
                        u(
                          M,
                          {
                            modelValue: A.V_TYPE,
                            'onUpdate:modelValue': o[1] || (o[1] = (e) => (A.V_TYPE = e)),
                            onChange: X,
                            size: 'small',
                            style: { 'margin-left': '5px' }
                          },
                          {
                            default: f(() => [
                              u(h, { label: 'view', border: '' }, { default: f(() => [S('视图')]), _: 1 }),
                              u(h, { label: 'code', border: '' }, { default: f(() => [S('数据')]), _: 1 })
                            ]),
                            _: 1
                          },
                          8,
                          ['modelValue']
                        ),
                        u(
                          J,
                          { type: 'primary', size: 'small', icon: 'DeleteFilled', onClick: Z },
                          { default: f(() => [S('清空')]), _: 1 }
                        ),
                        u(
                          J,
                          { type: 'primary', size: 'small', icon: 'delete', onClick: Q },
                          { default: f(() => [S('删除')]), _: 1 }
                        ),
                        u(
                          J,
                          { type: 'primary', size: 'small', icon: 'upload', onClick: ee },
                          { default: f(() => [S('保存')]), _: 1 }
                        )
                      ])
                    ]),
                    c((i(), r('div', F, W)), [
                      [_, 'view' === A.V_TYPE],
                      [me, A.loading2]
                    ]),
                    c(d('div', G, Y, 512), [[_, 'code' === A.V_TYPE]])
                  ]),
                  u(
                    de,
                    {
                      title: '节点配置',
                      'destroy-on-close': '',
                      center: '',
                      'show-close': !1,
                      modelValue: A.EditFormVisible,
                      'onUpdate:modelValue': o[5] || (o[5] = (e) => (A.EditFormVisible = e)),
                      width: '60%'
                    },
                    {
                      footer: f(() => [
                        d('div', B, [
                          u(
                            J,
                            { onClick: o[4] || (o[4] = (e) => (A.EditFormVisible = !1)) },
                            { default: f(() => [S('取 消')]), _: 1 }
                          ),
                          u(J, { type: 'primary', onClick: le }, { default: f(() => [S('确 定')]), _: 1 })
                        ])
                      ]),
                      default: f(() => [
                        u(
                          re,
                          { style: O({ width: '100%', height: A.dialogw }) },
                          {
                            default: f(() => [
                              u(
                                ie,
                                { model: A.form, 'label-width': '120px', style: { width: '98%' }, onsubmit: 'return false;' },
                                {
                                  default: f(() => [
                                    u(
                                      q,
                                      { 'label-width': '0px' },
                                      {
                                        default: f(() => [
                                          u(
                                            ae,
                                            { style: { width: '100%' } },
                                            {
                                              default: f(() => [
                                                u(
                                                  ne,
                                                  { span: 12 },
                                                  {
                                                    default: f(() => [
                                                      u(
                                                        q,
                                                        { label: '方法名称', prop: 'MODULE_NAME' },
                                                        {
                                                          default: f(() => [
                                                            u(
                                                              K,
                                                              {
                                                                modelValue: A.form.ODULE_NAME,
                                                                'onUpdate:modelValue':
                                                                  o[2] || (o[2] = (e) => (A.form.ODULE_NAME = e)),
                                                                size: 'small'
                                                              },
                                                              null,
                                                              8,
                                                              ['modelValue']
                                                            )
                                                          ]),
                                                          _: 1
                                                        }
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                u(
                                                  ne,
                                                  { span: 12 },
                                                  {
                                                    default: f(() => [
                                                      u(
                                                        q,
                                                        { label: '方法描述', prop: 'ODULE_DESC' },
                                                        {
                                                          default: f(() => [
                                                            u(
                                                              K,
                                                              {
                                                                modelValue: A.form.ODULE_DESC,
                                                                'onUpdate:modelValue':
                                                                  o[3] || (o[3] = (e) => (A.form.ODULE_DESC = e)),
                                                                size: 'small'
                                                              },
                                                              null,
                                                              8,
                                                              ['modelValue']
                                                            )
                                                          ]),
                                                          _: 1
                                                        }
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                )
                                              ]),
                                              _: 1
                                            }
                                          )
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                },
                                8,
                                ['model']
                              )
                            ]),
                            _: 1
                          },
                          8,
                          ['style']
                        )
                      ]),
                      _: 1
                    },
                    8,
                    ['modelValue']
                  ),
                  u(
                    de,
                    {
                      title: '数据保存',
                      'destroy-on-close': '',
                      center: '',
                      modelValue: A.formVisible,
                      'onUpdate:modelValue': o[10] || (o[10] = (e) => (A.formVisible = e)),
                      width: '30%'
                    },
                    {
                      footer: f(() => [
                        d('span', j, [
                          u(
                            J,
                            { onClick: o[9] || (o[9] = (e) => (A.formVisible = !1)), size: 'small' },
                            { default: f(() => [S('取 消')]), _: 1 }
                          ),
                          u(J, { type: 'primary', onClick: oe, size: 'small' }, { default: f(() => [S('确 定')]), _: 1 })
                        ])
                      ]),
                      default: f(() => [
                        u(
                          ie,
                          { model: A.actform, ref: 'actform', class: '' },
                          {
                            default: f(() => [
                              u(
                                q,
                                { label: '' },
                                {
                                  default: f(() => [
                                    u(
                                      ne,
                                      { span: 24 },
                                      {
                                        default: f(() => [
                                          u(
                                            q,
                                            { label: '保存类型:', 'label-width': '120px' },
                                            {
                                              default: f(() => [
                                                u(
                                                  M,
                                                  {
                                                    modelValue: A.actform.S_TYPE,
                                                    'onUpdate:modelValue': o[6] || (o[6] = (e) => (A.actform.S_TYPE = e)),
                                                    onChange: $
                                                  },
                                                  {
                                                    default: f(() => [
                                                      A.CurSA
                                                        ? (i(),
                                                          p(
                                                            h,
                                                            { key: 0, label: 'NOW' },
                                                            { default: f(() => [S('当前版本')]), _: 1 }
                                                          ))
                                                        : E('', !0),
                                                      u(h, { label: 'NEW' }, { default: f(() => [S('新增版本')]), _: 1 })
                                                    ]),
                                                    _: 1
                                                  },
                                                  8,
                                                  ['modelValue']
                                                )
                                              ]),
                                              _: 1
                                            }
                                          )
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              u(
                                q,
                                { label: '' },
                                {
                                  default: f(() => [
                                    u(
                                      ne,
                                      { span: 24 },
                                      {
                                        default: f(() => [
                                          u(
                                            q,
                                            { label: '版本编号:', 'label-width': '120px' },
                                            {
                                              default: f(() => [
                                                u(
                                                  K,
                                                  {
                                                    readonly: 'NOW' == A.actform.S_TYPE,
                                                    modelValue: A.actform.SA_VER,
                                                    'onUpdate:modelValue': o[7] || (o[7] = (e) => (A.actform.SA_VER = e)),
                                                    size: 'small'
                                                  },
                                                  null,
                                                  8,
                                                  ['readonly', 'modelValue']
                                                )
                                              ]),
                                              _: 1
                                            }
                                          )
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                }
                              ),
                              u(
                                q,
                                { label: '' },
                                {
                                  default: f(() => [
                                    u(
                                      ne,
                                      { span: 24 },
                                      {
                                        default: f(() => [
                                          u(
                                            q,
                                            { label: '生效状态:', prop: 'SA_STATE', 'label-width': '120px' },
                                            {
                                              default: f(() => [
                                                u(
                                                  se,
                                                  {
                                                    modelValue: A.actform.SA_STATE,
                                                    'onUpdate:modelValue': o[8] || (o[8] = (e) => (A.actform.SA_STATE = e)),
                                                    'active-value': 'Y',
                                                    'inactive-value': 'N',
                                                    'active-color': '#13ce66',
                                                    'inactive-color': '#ff4949'
                                                  },
                                                  null,
                                                  8,
                                                  ['modelValue']
                                                )
                                              ]),
                                              _: 1
                                            }
                                          )
                                        ]),
                                        _: 1
                                      }
                                    )
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            _: 1
                          },
                          8,
                          ['model']
                        )
                      ]),
                      _: 1
                    },
                    8,
                    ['modelValue']
                  )
                ],
                512
              )
            )
          }
        )
      }
    },
    [['__scopeId', 'data-v-e4b8e3b2']]
  )
export { J as default }
