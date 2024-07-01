<template>
    <div class="content flex-column" style="width:100%;height:100%;">
        <v-split-pane style="height: 100%;width: 100%;"
            :splitter-color="theme['border-color']" 
            :active-color="theme['background-color']">
            <v-pane  @update="SideResized"  :size="state.sideWidth" :min-size="state.sideMin" :max-size="state.sideMax">
                <v-split-pane horizontal splitter-size="0px" :splitter-color="theme['border-color']" :active-color="theme['background-color']">
                    <v-pane size="30px" min-size="30px" max-size="30px">
                        <v-title text="基础设置" size="12"  style="height: 30px;">
                            <template #left>
                            <el-button @click="onStretch()" link :style="{color: theme['color']}" icon="Fold"
                                    size="small"></el-button>
                            </template>
                        </v-title>
                    </v-pane>
                    <v-pane size="200px" min-size="200px" max-size="200px">
                        <el-scrollbar style="width:100%;height:100%;padding: 2px;">
                            <el-form :model="state.view" label-width="80px" onsubmit="return false;">
                                <el-form-item label="视图编码" prop="VIEW_CODE">
                                    <el-input disabled v-model="state.view.VIEW_CODE">
                                        <template #suffix>
                                            <el-icon class="el-input__icon">
                                                <edit />
                                            </el-icon>
                                        </template>
                                    </el-input>
                                </el-form-item>
                                <el-form-item label="视图名称" prop="VIEW_NAME">
                                    <el-input v-model="state.view.VIEW_NAME">
                                        <template #suffix>
                                            <el-icon class="el-input__icon">
                                                <edit />
                                            </el-icon>
                                        </template>
                                    </el-input>
                                </el-form-item>
                                <el-form-item label="视图说明" prop="VIEW_DESC">
                                    <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 2 }" v-model="state.view.VIEW_DESC"></el-input>
                                </el-form-item>
                                <el-form-item label="生效状态" prop="VIEW_STATE">
                                    <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="Y"
                                            inactive-value="N" v-model="state.view.VIEW_STATE">
                                    </el-switch>
                                </el-form-item>
                            </el-form>
                        </el-scrollbar>
                    </v-pane>
                    <v-pane size="30px" min-size="30px" max-size="30px">
                        <v-title text="面板列表" size="12"  style="height: 30px;" icon="el#Tickets" >
                            <template #right>
                                <el-button @click="onAddPanel(null)" link type="primary" icon="CirclePlus" size="small">添加</el-button>
                            </template>
                        </v-title>
                    </v-pane>
                    <v-pane>
                        <el-table
                            :data="state.view.VIEW_PANEL"
                            row-key="i"
                            :border="true"
                            default-expand-all
                            highlight-current-row
                            @row-click="panelRowClick"
                            @current-change="panelRowChange"
                            :tree-props="{ children: 'children'}"
                            ref="panelTable"
                            style="width: 100%;height: 100%;"
                            >
                            <el-table-column prop="i" label="编码" width="150" show-overflow-tooltip/>
                            <!--<el-table-column prop="layout" label="类型" width="80" show-overflow-tooltip/>-->
                            <el-table-column prop="label" label="名称" show-overflow-tooltip>
                            </el-table-column>
                            <el-table-column label="操作" fixed="right" width="100">
                                <template #default="scope">
                                    <el-button @click="onDelPanel(scope.row)" link type="danger" icon="delete" size="small"></el-button>
                                    <el-button @click="onEditPanel(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                                    <el-button v-if="scope.row.layout!='singlepanel'" @click="onAddPanel(scope.row)" link type="primary" icon="CirclePlus" size="small"></el-button>
                                </template>
                            </el-table-column>
                        </el-table>

                        <el-dialog v-if="state.panel && state.panelVisible" v-model="state.panelVisible" title="面板设置" width="40%">
                            <view-config ref="config" v-model="state.panel" :parent-panel="state.parentPanel" :form-type="state.formType"></view-config>
                            <template #footer>
                                <div class="dialog-footer">
                                    <el-button @click="state.panelVisible = false">取消</el-button>
                                    <el-button type="primary" @click="onSavePanel">保存</el-button>
                                </div>
                            </template>
                        </el-dialog>
                    </v-pane>
                </v-split-pane>
            </v-pane>
            <v-pane >
                <v-split-pane horizontal splitter-size="0px" :splitter-color="theme['border-color']" :active-color="theme['background-color']">
                    <v-pane size="30px" min-size="30px" max-size="30px" >
                        <v-title text="视图设计" size="12" style="height: 30px;">
                            <template #left>
                                <el-button @click="onStretch()" link :style="{color: theme['color']}" :icon="(state.sideWidth===state.sideMax?'Fold':'Expand')"
                                    size="small"></el-button>
                            </template>
                            <template #right>
                                <el-button @click="onSave()" type="primary" icon="UploadFilled"
                                    size="small">保存</el-button>
                            </template>
                    </v-title>
                    </v-pane>
                    <v-pane>
                        <view-canvas v-model="state.view.VIEW_PANEL" :z-index="state.zIndex" :render-type="state.renderType">
                        </view-canvas>
                    </v-pane>
                </v-split-pane>
            </v-pane>
        </v-split-pane>
        
    </div>
</template>
    
<script setup>
import {
    ref, toRefs,reactive, nextTick, watch,onBeforeUnmount,provide,
    onMounted,computed
} from 'vue'
import {http,tool,func,dom} from "@e-hci/shared--utils"
import {VSplitPane,VPane,VWindow,VTitle,VComboGrid} from '@e-hci/shared--modules'
import { findParent,findChild,findIndex} from '../scripts/view-utils.js'
import { conv2Panel,conv2Unit} from '../scripts/view-gen.js'
import ViewCanvas from './view-canvas.vue';
import ViewConfig from './view-config.vue';
import {useTheme,useEventBus} from "@e-hci/shared--hooks";
const {theme} =useTheme();
const {$EventBus}=useEventBus()

const props = defineProps({
    modelValue:{
        type: Object,
        default:function(){
            return {
                VIEW_ID:'',VIEW_CODE:'',VIEW_NAME:'',VIEW_STATE:'',VIEW_DESC:'',VIEW_UNIT:[],VIEW_PANEL:[]
            }
        }
    }
})

const sideMin='0px';
const sideMax='400px';
const sideWidth='400px';
const state = reactive({
    sideMin:sideMin,
    sideMax:sideMax,
    sideWidth:sideWidth,
    zIndex:9,
    renderType:"D",
    formType:'',
    panelVisible:false,
    panel:{},
    parentPanel:null,
    definePanel:{
            id: "",
            label:'',
            layout:"singlepanel",// gridpanel drawpanel tabpanel singlepanel 
            pi:'',
            i:'',
            x:'0',
            y:'0',
            w:'400px',
            h:'200px',
            seqno:'',
            banner:'',
            modId:'',
            modName:'',
            modPath:'',
            appCode:'',
            showLabel:'',
            labelIcon:'',
            children:[]
    },
    view:{VIEW_ID:'',VIEW_CODE:'',VIEW_NAME:'',VIEW_STATE:'',VIEW_DESC:'',VIEW_UNIT:[],VIEW_PANEL:[]}
})
const panelTable=ref(null);
const config=ref(null);

provide('view', state.view)

const emit = defineEmits(['save'])
//生成视图数据
const generateView=function(data){
    for (var k in state.view) {
        if(k=='VIEW_UNIT' || k=='VIEW_PANEL'){continue;}
        if(data[k]){
            state.view[k]=data[k]
        }
    }
    // VIEW_UNIT ==>  VIEW_PANEL
    state.view['VIEW_PANEL']=conv2Panel(data)
}


const SideResized=(props)=>{
    state.sideWidth=props.width;
}
const onStretch = function () {
    if(state.sideWidth===sideMax){
        state.sideWidth=sideMin;
    }else{
        state.sideWidth=sideMax;
    }
}

const panelClickHandler=function(panel){
    state.panel=panel;
    panelTable.value.setCurrentRow(panel)
    event.preventDefault()
    event.stopPropagation()
    return false
}
const panelDoubleClickHandler=function(panel){
    onEditPanel(panel)
    event.preventDefault()
    event.stopPropagation()
    return false
}
//panel 选择
$EventBus.on('panelClick', panelClickHandler)
//panel 编辑
$EventBus.on('panelDoubleClick',panelDoubleClickHandler);

const onAddPanel=function(parentPanel){
    state.formType='add';
    state.panelVisible=true;
    if(!parentPanel){
        state.parentPanel=null;
        state.panel=JSON.parse(JSON.stringify(state.definePanel));
        state.panel.i='v_panel_'+tool.guid(16)
    }else{
        state.parentPanel=parentPanel
        state.panel=JSON.parse(JSON.stringify(state.definePanel));
        state.panel.i='v_panel_'+tool.guid(16)
        state.panel.pi=parentPanel.i
    }
}
const onDelPanel=function(row){
    tool.confirm('确定删除').then(() => {
        const parent = findParent(state.view.VIEW_PANEL, row.i);
        if (parent) {
            // 移除子节点
            parent.children = parent.children.filter((child) => child.i !== row.i);
        } else {
            // 移除根节点
            state.view.VIEW_PANEL = state.view.VIEW_PANEL.filter((item) => item.i !== row.i);
        }
    }).catch((err) => {
      console.log('取消')
    });
}

const onEditPanel=function(panel){
    state.formType='edit';
    state.parentPanel= findParent(state.view.VIEW_PANEL, panel.i);
    state.panel=panel
    state.panelVisible=true;
    event.preventDefault()
    event.stopPropagation()
    return false
}


const onSavePanel=function(){
    //通过update:modelValue 更新
    if(!config.value.onSubmit()){
        return;
    }
    
    //判断新增还是修改
    if(state.formType=='add'){
        if(state.parentPanel){
            if(!state.parentPanel.children){
                state.parentPanel.children=[]
            }
            state.parentPanel.children.push(state.panel)
        }else{
            state.view.VIEW_PANEL.push(state.panel)
        }
    }else{
        //更新
        if(state.parentPanel){
            const index=findIndex(state.parentPanel.children,state.panel.i,'i')
            state.parentPanel.children.splice(index,1,state.panel)
        }else{
            const index=findIndex(state.view.VIEW_PANEL,state.panel.i,'i')
            state.view.VIEW_PANEL.splice(index,1,state.panel)
        }
    }
    nextTick(function () {
        panelRowClick(state.panel)
        state.panelVisible=false;
        state.parentPanel=null;
        //state.view = Object.assign({}, state.view);
        //console.log(state.view)
    });
}

const panelRowClick = function (panel) {
    panelTable.value.setCurrentRow(panel)
    //外部选择
    $EventBus.emit('panelSelect',panel)
    event.preventDefault()
    event.stopPropagation()
    return false
}
const panelRowChange = function (val) {

}

const onSave = function () {
    let view={}
    for (var k in state.view) {
        if(k=='VIEW_UNIT' || k=='VIEW_PANEL'){continue;}
        view[k]=state.view[k]
    }
    // VIEW_PANEL ==> VIEW_UNIT
    view['VIEW_UNIT']=conv2Unit(state.view)
    //调父组件保存
    emit('save', view)
}

const Initializer = function () {
    generateView(props.modelValue);
}

onMounted(() => {
    nextTick(function () {
        Initializer();
    });
});
onBeforeUnmount(() => {
    //取消订阅
    $EventBus.off('panelClick', panelClickHandler);
    $EventBus.off('panelDoubleClick',panelDoubleClickHandler);
})

</script>
    
<style rel="stylesheet/scss" lang="scss" scoped>
:deep(.el-dialog__title){
    font-size: 14px;
}
:deep(.el-dialog__header){
    padding: 8px;
    margin-right: 0px;
    border-bottom: 0.5px solid #dcdfe6;
}
:deep(.el-dialog__headerbtn){
    width:40px;
    height: 40px;
    top: 0px;
}
:deep(.el-dialog__body){
    padding: 4px;
}
:deep(.el-radio){
    margin-right: 4px;
}



</style>
    