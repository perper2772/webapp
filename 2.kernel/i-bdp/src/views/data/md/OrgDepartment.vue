<template>
    <div class="content flex-column" style="height: 100%;width:100%;">
        <div style="padding:2px;">
            <div class="v-table-toolbar border-bottom">

                <el-select v-model="state.formInline.ORG_ID" clearable filterable @change="ChangeOrg" placeholder="请选择"
                    size="small" style="width:200px;">
                    <el-option v-for="item in state.Org_Ary" :key="item.ORG_ID" :label="item.ORG_NAME" :value="(item.ORG_ID + '')">
                    </el-option>
                </el-select>
                <el-input v-model="state.formInline.keyword" style="width:200px;margin-left: 4px;" size="small"
                    placeholder="关键字" @keyup.enter="onQuery()">
                </el-input>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAdd">新增</el-button>
            </div>
        </div>
        <div class="flex-column" style="padding:2px;height: calc(100% - 64px);">
            <el-table :data="state.Dep_Ary" border :height="'100%'" @selection-change="C_SelectionChange"
                highlight-current-row @row-click="rowClick" size="small">
                <el-table-column type="index" width="45"></el-table-column>
                <el-table-column type="selection" width="45"></el-table-column>
                <el-table-column prop="DEP_CODE" label="科室编码" width="120" show-overflow-tooltip></el-table-column>
                <el-table-column prop="DEP_NAME" label="科室名称" width="150" show-overflow-tooltip>
                    <template #default="scope">
                        <span :style="{'color':scope.row['DEP_STATE']==='Y'?'#000':'#F56C6C'}">{{ scope.row['DEP_NAME'] }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="DEP_TYPE" label="科室类型" width="100" :formatter="formatter_DepType">
                </el-table-column>
                <el-table-column prop="VALID_DATE" label="生效日期" width="80"></el-table-column>
                <el-table-column prop="INVALID_DATE" label="失效日期"></el-table-column>
                <el-table-column label="操作" fixed="right" width="100">
                    <template #default="scope">
                        <el-button @click="onDelete(scope.row)" link type="danger" icon="delete" size="small"></el-button>
                        <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                    </template>
                </el-table-column>
            </el-table>
            
        </div>
        <div class="flex-column" style="padding:2px;height: 24px;">
            <el-pagination small background @size-change="SizeChange" @current-change="CurChange"
                :current-page="state.CurPage" :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize"
                layout="total, sizes, prev, pager, next, jumper" :total="state.Dep_Total">
            </el-pagination>
        </div>

        <!-- 表单窗口 -->
        <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight"
            :init-width="state.wwidth">
            <template #head>
                <div>科室信息</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
                    <el-form :model="state.DepForm" label-position="right" label-width="120px" onsubmit="return false;">
                        <!-- <UnivTitle text="基础信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />-->

                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="所属组织" prop="ORG_ID">
                                        <el-select v-model="state.DepForm.ORG_ID" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.Org_Ary" :key="item.ORG_ID" :label="item.ORG_NAME"
                                                :value="(item.ORG_ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="科室类型" prop="DEP_TYPE">
                                        <el-select v-model="state.DepForm.DEP_TYPE" placeholder="请选择" size="small"
                                            style="width:100%;">
                                            <el-option v-for="item in state.Type_Ary" :key="item.CODE" :label="item.NAME"
                                                :value="item.CODE">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="科室编码" prop="DEP_CODE">
                                        <el-input v-model="state.DepForm.DEP_CODE" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="科室名称" prop="DEP_NAME">
                                        <el-input v-model="state.DepForm.DEP_NAME" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>

                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="生效日期" prop="VALID_DATE">
                                        <el-date-picker v-model="state.DepForm.VALID_DATE" type="date" size="small"
                                            format="YYYY 年 MM 月 DD 日" value-format="YYYY-MM-DD" placeholder="选择日期"
                                            style="width:100%;">
                                        </el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="失效日期" prop="INVALID_DATE">
                                        <el-date-picker v-model="state.DepForm.INVALID_DATE" type="date" size="small"
                                            format="YYYY 年 MM 月 DD 日" value-format="YYYY-MM-DD" placeholder="选择日期"
                                            style="width:100%;">
                                        </el-date-picker>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="生效状态" prop="DEP_STATE">
                                        <el-switch active-color="#13ce66" inactive-color="#ff4949" size="small"
                                            active-value="Y" inactive-value="N" v-model="state.DepForm.DEP_STATE">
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
    reactive,nextTick,onMounted
} from 'vue'
import {VWindow} from '@e-hci/shared--modules'
import {http,tool,func} from "@e-hci/shared--utils"
const state = reactive({
    LOGON: null,
    tableH: 400,
    wheight: '400px',
    wwidth: '400px',
    Org_Ary: [],
    formInline: {
        ORG_ID: '',
        keyword: ''
    },
    DepForm: { DEP_ID: '', ORG_ID: '', DEP_PID: '', DEP_CODE: '', DEP_NAME: '', DEP_TYPE: '', DEP_STATE: '', VALID_DATE: '', INVALID_DATE: '' },
    rules: {
        DEP_CODE: [
            { required: true, message: '请输入编码', trigger: 'blur' }
        ],
        DEP_NAME: [
            { required: true, message: '请输入名称', trigger: 'blur' }
        ]
    },
    C_Selection: [],
    FormVisible: false,
    Dep_Ary: [],
    Dep_Total: 0,
    start: 0,
    PageSize: 20,
    CurPage: 1,
    Type_Ary: [{ CODE: 'L', NAME: '科室' }, { CODE: 'W', NAME: '病区' }, { CODE: 'R', NAME: '诊室' }],
})

const formatter_DepType = function (row, column) {
    if (state.Type_Ary && row.DEP_TYPE) {
        return state.Type_Ary.filter((data) => data.CODE == row.DEP_TYPE)[0] ? state.Type_Ary.filter((data) => data.CODE == row.DEP_TYPE)[0].NAME : "";
    }
    return "";
}
const formatter_Org = function (row, column) {
    if (state.Org_Ary && row.ORG_ID) {
        return state.Org_Ary.filter((data) => data.ORG_ID == row.ORG_ID)[0].NAME;
    }
    return "";
}
const C_SelectionChange = function (selection) {
    state.C_Selection = selection;
}
const rowClick = function (row, event, column) {

}
const initOrgAry = function () {
    return new Promise((resolve, reject) => {
        const url = APP_GLOBAL.API['BDP']['org-master-query'];
        const params = { keyword: '', start: 0, limit: '-1' };
        http.request('post', url, params).then((response) => {
            state.Org_Ary = response.root;
            resolve()
        }).catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error');
        });
    })
}
const ChangeOrg = function () {
    onQuery()
}
const onQuery = function () {
    const url = APP_GLOBAL.API['BDP']['org-department-query'];
    const params = {
        keyword: state.formInline.keyword,
        org_id: state.formInline.ORG_ID,
        start: state.start,
        limit: state.PageSize
    };

    return http.request('post', url, params).then((response) => {
        state.Dep_Ary = response.root;
        state.Dep_Total = response.total;
        if (response.message) {
            tool.message(response.message, 'error');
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
    for (var k in state.DepForm) {
        state.DepForm[k] = '';
    }
}
const onSave = function () {
    const url = APP_GLOBAL.API['BDP']['org-department-save'];
    const params = { data: JSON.stringify([state.DepForm]) };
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
        const url = APP_GLOBAL.API['BDP']['org-department-delete'];//"/mdm/department/delete";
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
    for (var k in state.DepForm) {
        state.DepForm[k] = '';
        if (row[k]) {
            state.DepForm[k] = row[k];
        }
    }
}
const resize = function () {//设置表格和表单高度
    //获取窗口高度
    var wh = window.innerHeight - 70;
    var wW = window.innerWidth - 70;
    state.tableH = wh - 100;
    var height = window.innerHeight * 0.6;
    var width = window.innerWidth * 0.6;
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
        initOrgAry().then(() => {
            onQuery();
        })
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
