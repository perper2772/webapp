<template>
    <div class="content flex-row">
        <div style="width:50%;height:100%;">
            <div style="padding:2px;">
                <v-title text="角色维护" size="12" icon="el#Tickets" />
                <div class="v-table-toolbar border-bottom">
                    <el-input v-model="state.formInline.keyword" style="width:200px;" size="small" placeholder="关键字"
                        @keyup.enter="onQuery">
                    </el-input>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAdd">新增</el-button>
                </div>
            </div>
            <div class="flex-column" style="padding:2px;height: calc(100% - 64px);">
                <el-table :data="state.D_Ary" border :height="'100%'" @selection-change="C_SelectionChange"
                    highlight-current-row @row-click="rowClick" style="width: 100%;" size="small">
                    <el-table-column type="index" width="45"></el-table-column>
                    <el-table-column type="selection" width="45"></el-table-column>
                    <el-table-column prop="ROLE_CODE" label="角色编码" width="100" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="ROLE_NAME" label="角色名称" width="120" show-overflow-tooltip>
                        <template #default="scope">
                            <span :style="{'color':scope.row['ROLE_STATE']==='Y'?'#000':'#F56C6C'}">{{ scope.row['ROLE_NAME'] }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="WF_NAME" label="工作流"  show-overflow-tooltip></el-table-column>
                    <!--<el-table-column prop="ROLE_STATE" label="生效状态"></el-table-column>-->
                    <el-table-column label="操作" fixed="right" width="100">
                        <template #default="scope">
                            <el-button @click="onDelete(scope.row)" link type="danger" icon="delete" size="small">
                            </el-button>
                            <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-pagination small background @size-change="SizeChange" @current-change="CurChange"
                    :current-page="state.CurPage" :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize"
                    layout="total, sizes, prev, pager, next, jumper" :total="state.D_Total">
                </el-pagination>
            </div>
        </div>
        <div style="width:50%;height:100%;">
            <div style="padding:2px;">
                <v-title text="应用权限" size="12" icon="el#Tickets" />
                <div class="v-table-toolbar border-bottom">
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onSaveACE">保存</el-button>
                </div>
            </div>
            <div class="flex-column" style="padding:2px;height:calc(100% - 64px);">
                <el-scrollbar style="width:100%;height:100%;" class="border">
                    <el-tree ref="menutree" :data="state.MU_Tree" :props="state.defaultProps" show-checkbox
                        :expand-on-click-node="false" v-loading="state.loading" element-loading-text="loading"
                        element-loading-spinner="el-icon-loading" element-loading-background="rgba(0, 0, 0, 0.8)"
                        @node-click="nodeclick" node-key="MENU_ID" :default-expanded-keys="state.exkeys"
                        :default-checked-keys="state.ckkeys">
                        <template v-slot="node">
                            <div style="flex: 1;display: flex;align-items: center;justify-content: space-between;">
                                <div
                                    style="display: flex;display: inline-flex; display: -webkit-flex;flex-direction:row;justify-content: flex-start;align-items: center;">
                                    <!--
                                    <el-icon :style="{ 'display': 'inline-block' }">
                                        <component v-if="node.data.MENU_ICON != ''" :is="node.data.MENU_ICON"></component>
                                    </el-icon>
                                    -->
                                    <v-icon :value="node.data.MENU_ICON"  />
                                    <span style="display:inline-block;cursor:default;margin-left: 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{node.data.MENU_NAME}}</span>
                                    
                                </div>
                                <div
                                    style="display: flex;display: inline-flex; display: -webkit-flex;flex-direction:row;justify-content: flex-start;align-items: center;padding-right: 10px;">
                                    <span v-if="state.CurRole && node.data.MENU_CODE == state.CurRole['ROLE_HOME']"
                                        style="display:inline-block;font-size:12px;color:red;margin-left:2px;">首页</span>
                                    <span v-show="state.curNode && node.data.MENU_CODE == state.curNode.MENU_CODE && node.data.MENU_CODE != state.CurRole['ROLE_HOME']"
                                        @click="SetHome(node.data)"
                                        style="display:inline-block;font-size:12px;color:#409EFF;margin-left:2px;">设为首页</span>
                                </div>
                            </div>
                        </template>
                    </el-tree>
                </el-scrollbar>
            </div>
        </div>

        <!-- 表单窗口 -->
        <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight"
            :init-width="state.wwidth">
            <template #head>
                <div>角色信息</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
                    <el-form :model="state.Data_Form" label-role="right" label-width="120px" onsubmit="return false;">
                        <!--<v-title text="基础信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />-->
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="角色编码" prop="ROLE_CODE">
                                        <el-input disabled v-model="state.Data_Form.ROLE_CODE" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="角色名称" prop="ROLE_NAME">
                                        <el-input v-model="state.Data_Form.ROLE_NAME" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="工作流" clearable prop="WORKER_ID">
                                        <el-select v-model="state.Data_Form.ROLE_WF" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.WFAry" :key="item.WF_ID" :label="item.WF_NAME"
                                                :value="(item.WF_ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="生效状态" prop="ROLE_STATE">
                                        <el-switch active-color="#13ce66" inactive-color="#ff4949" size="small"
                                            active-value="Y" inactive-value="N" v-model="state.Data_Form.ROLE_STATE">
                                        </el-switch>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                    </el-form>
                </el-scrollbar>
                <div class="flex-row border-bottom"
                    style="justify-content:center;align-items:center;height:40px;padding:5px;">
                    <el-button @click="state.FormVisible = false" size="small" style="width:80px;">取消</el-button>
                    <el-button type="primary" @click="onSave" size="small" style="width:80px;">保存</el-button>
                </div>
            </div>
        </VWindow>
    </div>
</template>

<script setup>
import {
    ref, reactive, nextTick,onMounted
} from 'vue'
import {VWindow,VTitle,VIcon} from '@e-hci/shared--modules'
import {http,tool,func} from "@e-hci/shared--utils"

const state = reactive({
    LOGON: null,
    tableH: 400,
    wheight: '400px',
    wwidth: '400px',
    Org_Ary: [],
    formInline: {
        keyword: ''
    },
    Data_Form: { ROLE_ID: '', ROLE_CODE: '', ROLE_NAME: '', ROLE_STATE: '', ROLE_WF: '' , ROLE_HOME: ''},
    rules: {
        ROLE_CODE: [
            { required: true, message: '请输入编码', trigger: 'blur' }
        ],
        ROLE_NAME: [
            { required: true, message: '请输入名称', trigger: 'blur' }
        ]
    },
    C_Selection: [],
    FormVisible: false,
    D_Ary: [],
    start:0,
    D_Total: 0,
    PageSize: 20,
    CurPage: 1,
    WFAry: [],
    CurRole:null,
    MU_Tree:[],
    curNode:null,
    defaultProps: {
        key: 'MENU_ID',
        children: 'children',
        label: 'MENU_NAME'
    },
    ckkeys: [],
    exkeys: [],
})

const C_SelectionChange = function (selection) {
    state.C_Selection = selection;
}
const initWorkFlow = function () {
    const url = APP_GLOBAL.API['BASE']['work-flow-query'];
    const params = { keyword: '',start:0,limit:'-1'};
    http.request('post', url, params).then((response) => {
        state.WFAry = response.root;
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}
const onQuery = function () {
    const url = APP_GLOBAL.API['BASE']['app-role-query'];
    const params = { keyword: state.formInline.keyword,start:state.start, limit:state.PageSize};
    http.request('post', url, params).then((response) => {
        state.D_Ary = response.root;
        state.D_Total = response.total;
        if(response.message){
            tool.message(response.message,'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}
const SizeChange = function (val) {
    state.start = 0;
    state.PageSize = val;
    onQuery()
}
const CurChange = function (page) {
    state.CurPage = page
    state.start = (state.CurPage - 1) * state.PageSize;
    onQuery();
}
const onAdd = function () {
    state.FormVisible = true;
    for (var k in state.Data_Form) {
        state.Data_Form[k] = '';
    }
    state.Data_Form['ROLE_CODE'] = _this.$tool.guid();
}
const onSave = function () {
    const url = APP_GLOBAL.API['BASE']['app-role-save'];
    const params = { data: JSON.stringify([state.Data_Form])};
    http.request('post', url, params).then((res) => {
        if (res.success == true) {
            tool.message(res.message, 'success');
            state.FormVisible = false;
            onQuery();
        } else {
            tool.message(res.message, 'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}
const onDelete = function (row) {
    tool.confirm('确定删除').then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BASE']['app-role-delete'];
        const params = { data: JSON.stringify(data) };
        http.request('post', url, params).then((res) => {
            if (res.success == true) {
                tool.message(res.message, 'success');
                onQuery();
            } else {
                tool.message(res.message, 'error');
            }
        }).catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error');
        });
    }).catch((err) => {
      console.log('取消')
    });
}
const onEdit = function (row) {
    state.FormVisible = true;
    for (var k in state.Data_Form) {
        state.Data_Form[k] = '';
        if (row[k]) {
            state.Data_Form[k] = row[k];
        }
    }
}
const rowClick = function (row, event, column) {
    state.CurRole=row;
    initAccess()
}
const initAccess= function () {
    //通过 ROLE_ID和WF_ID 查询菜单数据
    state.ckkeys=[],state.exkeys=[];
    const url = APP_GLOBAL.API['BASE']['app-role-menu-access-query'];
    const params = { role_id: state.CurRole['ROLE_ID'],wf_id: state.CurRole['ROLE_WF'] };
    http.request('post', url, params).then((response) => {
        initTree(response.root);
    })
}
const initTree = function (menuAry) {
    
    let ckkeys=[];
    let exkeys = [];
    function fn(data, pid) {
        var result = [], temp;
        for (var i = 0; i < data.length; i++) {
            if (data[i]["CHECKED"] == "1" && ckkeys.indexOf(data[i]["MENU_ID"]) == "-1") {
                ckkeys.push(data[i]["MENU_ID"]);
            }
            if (data[i].MENU_PID == pid) {
                var obj = JSON.parse(JSON.stringify(data[i]))
                temp = fn(data, data[i].MENU_ID);
                if (temp.length > 0) {
                    obj.children = temp;
                    exkeys.push(obj.MENU_ID);
                    //有子节点则不设置选中
                    ckkeys.splice(ckkeys.indexOf(obj.MENU_ID), 1)
                }
                result.push(obj);
            }
        }
        return result;
    }
    const MU_Tree = fn(menuAry, "root");
    state.MU_Tree = MU_Tree;
    state.exkeys=exkeys;
    state.ckkeys=ckkeys;
}
const nodeclick = function (node) {
    state.curNode = node;
}
const menutree=ref(null);
const onSaveACE = function () {
    let data=[]
    var Nodes = menutree.value.getCheckedNodes(false, true);
    for (var i = 0, l = Nodes.length; i < l; i++) {
        data.push({MENU_ID:Nodes[i]['MENU_ID'],ROLE_ID:state.CurRole['ROLE_ID']})
    }
    const url = APP_GLOBAL.API['BASE']['app-role-menu-access-save'];
    const params = {role_id:state.CurRole['ROLE_ID'], data: JSON.stringify(data) }
    http.request('post', url, params).then((res) => {
        if (res.success == true) {
            tool.message(res.message, 'success');
        } else {
            tool.message(res.message, 'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });

}
const SetHome = function (row) {
    //UPDATE app_roles SET ROLE_HOME=row['MENU_CODE'] WHERE ROLE_ID=state.CurRole['ROLE_ID']
    const url = APP_GLOBAL.API['BASE']['app-role-menu-access-sethome'];
    const params = {role_id:state.CurRole['ROLE_ID'], menu_code: row['MENU_CODE']}
    http.request('post', url, params).then((res) => {
        if (res.success == true) {
            tool.message(res.message, 'success');
        } else {
            tool.message(res.message, 'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}

const resize = function () {//设置表格和表单高度
    state.tableH = window.innerHeight - 180;
    var height = window.innerHeight * 0.5;
    var width = window.innerWidth * 0.5;
    state.wheight = height + 'px';
    state.wwidth = width + 'px';
}
const Initializer = function () {
    state.LOGON = func.GET_LOGON();
    nextTick(function () {
        window.addEventListener('resize', function () {
            resize()
        })
        resize();
        initWorkFlow();
        onQuery(0, state.PageSize);
    });
}
onMounted(() => {
    Initializer();
});
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.content {
    height: 100%;
    width: 100%;
}
</style>
