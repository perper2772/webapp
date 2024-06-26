import {tool} from "@e-hci/shared--utils"
//生成视图数据
export function conv2Panel(data){
    let VIEW_PANEL=[];
    for (let i = 0,len=data['VIEW_UNIT'].length; i < len; i++) {
        const origin=data['VIEW_UNIT'][i] 
        const panel={
            id: origin['UNIT_ID'],
            i:origin['UNIT_I'],
            pi:origin['UNIT_PI'],
            label:origin['UNIT_LABEL'],
            layout:origin['UNIT_LAYOUT'],
            x: numberProcessor(origin['UNIT_X']),//适配 vue-grid-layout 
            y:numberProcessor(origin['UNIT_Y']),
            w:numberProcessor(origin['UNIT_W']),
            h:numberProcessor(origin['UNIT_H']),
            banner:origin['UNIT_BAR'],
            seqno:origin['UNIT_NO'],
            modId:origin['UNIT_MOD_ID'],
            modName:origin['MOD_NAME'],
            modPath:origin['MOD_PATH'],
            appCode:origin['APP_CODE'],
            showLabel:origin['UNIT_LABEL_SHOW'],
            labelIcon:origin['UNIT_LABEL_ICON'],
        }
        VIEW_PANEL.push(panel);
    }
    return tool.conv2Tree(VIEW_PANEL,'i','pi')
}
export function isNum(num) {
    return !isNaN(parseFloat(num)) && isFinite(num);
}
export function numberProcessor(val){
    if(isNum(val)){
        val=parseFloat(val)
    }
    return val;
}

//生成列表数据
export function conv2Unit(data){
    const panelAry=tool.tree2List(JSON.parse(JSON.stringify(data['VIEW_PANEL'])));
    //转换成对应表字段
    const VIEW_UNIT=[];
    for (let i = 0; i < panelAry.length; i++) {
        const panel=panelAry[i] 
        const unit={
            UNIT_VIEW_CODE:data['VIEW_CODE'],//使用VIEW_CODE关联
            UNIT_ID:panel.id,
            UNIT_LABEL:panel.label,
            UNIT_LABEL_SHOW:panel.showLabel,
            UNIT_LABEL_ICON:panel.labelIcon,
            UNIT_LAYOUT:panel.layout, /*drawpanel tabpanel singlepanel*/
            UNIT_PI:panel.pi,
            UNIT_I:panel.i,
            UNIT_X:panel.x,
            UNIT_Y:panel.y,
            UNIT_W:panel.w,
            UNIT_H:panel.h,                     
            UNIT_MOD_ID:panel.modId,
            UNIT_NO:panel.seqno,
            UNIT_BAR:panel.banner
        }
        VIEW_UNIT.push(unit);
    }
    return VIEW_UNIT;
}