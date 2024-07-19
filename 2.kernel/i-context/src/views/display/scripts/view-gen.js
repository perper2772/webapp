import { tool } from '@e-hci/shared--utils'
//生成视图数据
export function conv2Panel(data) {
  if (!data || (data && Object.keys(data).length === 0)) return

  let VIEW_PANEL = []

  if (data.appViewUnits) {
    for (let i = 0, len = data['appViewUnits'].length; i < len; i++) {
      const origin = data['appViewUnits'][i]
      console.log(`output->origin`, origin)
      const panel = {
        id: origin['unitId'],
        i: origin['unitI'],
        pi: origin['UNIT_PI'],
        label: origin['UNIT_LABEL'],
        layout: origin['UNIT_LAYOUT'] || 'singlepanel',
        x: numberProcessor(origin['unitX']), //适配 vue-grid-layout
        y: numberProcessor(origin['unitY']),
        w: numberProcessor(origin['unitW']),
        h: numberProcessor(origin['unitH']),
        banner: origin['UNIT_BAR'],
        seqno: origin['unitNo'],
        modId: origin['modId'],
        modName: origin['modName'],
        modPath: origin['modPath'],
        appCode: origin['APP_CODE'] || 'i-his',
        showLabel: origin['UNIT_LABEL_SHOW'] || 'Y',
        labelIcon: origin['UNIT_LABEL_ICON'],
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
  if (isNum(val)) {
    val = parseFloat(val)
  }
  return val
}

//生成列表数据
export function conv2Unit(data) {
  const panelAry = tool.tree2List(JSON.parse(JSON.stringify(data['VIEW_PANEL'])))
  //转换成对应表字段
  const VIEW_UNIT = []
  for (let i = 0; i < panelAry.length; i++) {
    const panel = panelAry[i]
    const unit = {
      UNIT_VIEW_CODE: data['VIEW_CODE'], //使用VIEW_CODE关联
      UNIT_ID: panel.id,
      UNIT_LABEL: panel.label,
      UNIT_LABEL_SHOW: panel.showLabel,
      UNIT_LABEL_ICON: panel.labelIcon,
      UNIT_LAYOUT: panel.layout /*drawpanel tabpanel singlepanel*/,
      UNIT_PI: panel.pi,
      UNIT_I: panel.i,
      unitX: panel.x,
      unitY: panel.y,
      unitW: panel.w,
      unitH: panel.h,
      UNIT_MOD_ID: panel.modId,
      UNIT_NO: panel.seqno,
      UNIT_BAR: panel.banner,
    }
    VIEW_UNIT.push(unit)
  }
  return VIEW_UNIT
}
