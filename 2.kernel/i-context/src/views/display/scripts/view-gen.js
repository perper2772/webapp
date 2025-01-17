import { tool } from '@e-hit/shared--utils'
//生成视图数据
export function conv2Panel(data) {
  if (!data || (data && Object.keys(data).length === 0)) return

  let VIEW_PANEL = []

  if (data.appViewUnits) {
    for (let i = 0, len = data['appViewUnits'].length; i < len; i++) {
      const origin = data['appViewUnits'][i]
      const panel = {
        id: origin['unitId'],
        i: origin['unitI'],
        pi: origin['unitPi'],
        label: origin['unitLabel'],
        layout: origin['unitLayout'] || 'singlepanel',
        x: numberProcessor(origin['unitX']), //适配 vue-grid-layout
        y: numberProcessor(origin['unitY']),
        w: numberProcessor(origin['unitW']),
        h: numberProcessor(origin['unitH']),
        banner: origin['unitBar'],
        seqno: origin['unitNo'],
        modId: origin['modId'],
        modName: origin['modName'],
        modPath: origin['modPath'],
        modType: origin['modType'],
        appCode: origin['appCode'],
        showLabel: origin['unitLabelShow'],
        labelIcon: origin['unitLabelIcon'],
      }
      VIEW_PANEL.push(panel)
    }
  }
  return tool.conv2Tree(VIEW_PANEL, 'i', 'pi')
}
export function isNum(num) {
  return !isNaN(parseFloat(num)) && isFinite(num)
}
export function numberProcessor(val) {
  if (!val) return
  if (isNum(val)) {
    val = parseFloat(val)
  }
  return val
}

//生成列表数据
export function conv2Unit(data) {
  const panelAry = tool.tree2List(JSON.parse(JSON.stringify(data['VIEW_PANEL'])))
  //转换成对应表字段
  const appViewUnits = []
  for (let i = 0; i < panelAry.length; i++) {
    const panel = panelAry[i]
    const unit = {
      viewCode: data['viewCode'], //使用VIEW_CODE关联
      unitId: panel.id,
      unitLabel: panel.label,
      unitLabelShow: panel.showLabel,
      unitLabelIcon: panel.labelIcon,
      unitLayout: panel.layout /*drawpanel tabpanel singlepanel*/,
      unitPi: panel.pi,
      unitI: panel.i,
      unitX: panel.x,
      unitY: panel.y,
      unitW: panel.w,
      unitH: panel.h,
      modId: panel.modId,
      unitNo: panel.seqno,
      unitBar: panel.banner,
    }
    appViewUnits.push(unit)
  }
  return appViewUnits
}
