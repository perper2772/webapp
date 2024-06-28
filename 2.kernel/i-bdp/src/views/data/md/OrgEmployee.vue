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
            <el-table :data="state.EMPL_Ary" border :height="'100%'" @selection-change="C_SelectionChange"
                highlight-current-row @row-click="rowClick" size="small">
                <el-table-column type="index" width="45"></el-table-column>
                <el-table-column type="selection" width="45"></el-table-column>
                <el-table-column prop="EMPL_TYPE" label="人员类型" width="100" :formatter="formatter_wtype"></el-table-column>
                <el-table-column prop="EMPL_CODE" label="人员编码" width="120" show-overflow-tooltip></el-table-column>
                <el-table-column prop="EMPL_NAME" label="人员名称" width="150" show-overflow-tooltip>
                    <template #default="scope">
                            <span :style="{'color':scope.row['EMPL_STATE']==='Y'?'#000':'#F56C6C'}">{{ scope.row['EMPL_NAME'] }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="EMPL_SEX" label="人员性别" width="80" :formatter="formatter_sex"></el-table-column>
                <el-table-column prop="EMPL_POSITION_NAME" label="人员职位" width="120" show-overflow-tooltip></el-table-column>
                <el-table-column prop="EMPL_STATION_NAME" label="人员岗位" width="120" show-overflow-tooltip></el-table-column>
                <el-table-column prop="EMPL_ABOUT" label="人员简介" show-overflow-tooltip></el-table-column>
                <!--
                <el-table-column prop="EMPL_STATE" label="生效状态"></el-table-column>
                -->
                <el-table-column label="操作" fixed="right" width="100">
                    <template #default="scope">
                        <el-button @click="onDelete(scope.row)" link type="danger" icon="delete" size="small">
                        </el-button>
                        <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                    </template>
                </el-table-column>
            </el-table>
            
        </div>
        <div class="flex-column" style="padding:2px;height: 24px;">
            <el-pagination small background @size-change="SizeChange" @current-change="CurChange"
                :current-page="state.CurPage" :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize"
                layout="total, sizes, prev, pager, next, jumper" :total="state.EMPL_Total">
            </el-pagination>
        </div>

        <!-- 表单窗口 -->
        <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight"
            :init-width="state.wwidth">
            <template #head>
                <div>人员信息</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
                    <el-form :model="state.EMPL_Form" label-position="right" label-width="120px" onsubmit="return false;">
                        <UnivTitle text="基础信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="所属组织" prop="ORG_ID">
                                        <el-select v-model="state.EMPL_Form.ORG_ID" @change="ChangeOrg2" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.Org_Ary" :key="item.ID" :label="item.ORG_NAME"
                                                :value="(item.ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="人员类型" prop="EMPL_TYPE">
                                        <el-select v-model="state.EMPL_Form.EMPL_TYPE" placeholder="请选择" size="small"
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
                                    <el-form-item label="人员编码" prop="EMPL_CODE">
                                        <el-input v-model="state.EMPL_Form.EMPL_CODE" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="人员名称" prop="EMPL_NAME">
                                        <el-input v-model="state.EMPL_Form.EMPL_NAME" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="人员性别" prop="EMPL_SEX">
                                        <el-select v-model="state.EMPL_Form.EMPL_SEX" placeholder="请选择" size="small"
                                            style="width:100%;">
                                            <el-option v-for="item in state.Sex_Ary" :key="item.CODE" :label="item.NAME"
                                                :value="item.CODE">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="生效状态" prop="EMPL_STATE">
                                        <el-switch active-color="#13ce66" inactive-color="#ff4949" size="small"
                                            active-value="Y" inactive-value="N" v-model="state.EMPL_Form.EMPL_STATE">
                                        </el-switch>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="24">
                                <el-form-item label="人员简介" prop="EMPL_ABOUT">
                                    <el-input type="textarea" v-model="state.EMPL_Form.EMPL_ABOUT" size="small" maxlength="500"
                                    show-word-limit :autosize="{ minRows: 2, maxRows: 4 }"></el-input>
                                </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <UnivTitle text="组织信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="人员职位" prop="EMPL_POSITION">
                                        <el-select v-model="state.EMPL_Form.EMPL_POSITION" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.Position_Ary" :key="item.ID" :label="item.POSITION_NAME"
                                                :value="(item.ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="人员岗位" prop="EMPL_STATION">
                                        <el-select v-model="state.EMPL_Form.EMPL_STATION" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.Station_Ary" :key="item.ID" :label="item.STATION_NAME"
                                                :value="(item.ID + '')">
                                            </el-option>
                                        </el-select>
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
    reactive, getCurrentInstance, nextTick,onMounted,
} from 'vue'
import {VWindow} from '@e-hci/shared--modules'
import {http,tool,func} from "@e-hci/shared--utils"

const state = reactive({
    LOGON: null,
    tableH: 400,
    wheight: '400px',
    wwidth: '400px',
    Org_Ary: [],
    Position_Ary:[],
    Station_Ary:[],
    formInline: {
        ORG_ID: '',
        keyword: ''
    },
    EMPL_Form: { EMPL_ID: '', ORG_ID: '', EMPL_CODE: '', EMPL_NAME: '', EMPL_TYPE: '', EMPL_SEX: '', EMPL_STATE: '',EMPL_ABOUT:'',EMPL_POSITION:'',EMPL_STATION:''},
    rules: {
        EMPL_CODE: [
            { required: true, message: '请输入编码', trigger: 'blur' }
        ],
        EMPL_NAME: [
            { required: true, message: '请输入名称', trigger: 'blur' }
        ]
    },
    C_Selection: [],
    FormVisible: false,
    EMPL_Ary: [],
    EMPL_Total: 0,
    start: 0,
    PageSize: 20,
    CurPage: 1,
    Sex_Ary: [{ CODE: '1', NAME: '男' }, { CODE: '0', NAME: '女' }, { CODE: '2', NAME: '未知' }],
    Type_Ary: [{ CODE: '1', NAME: '医生' }, { CODE: '2', NAME: '护士' }, { CODE: '3', NAME: '技师' }, { CODE: '4', NAME: '其他' }],
})

const formatter_wtype = function (row, column) {
    if (state.Type_Ary && row.EMPL_TYPE) {
        return state.Type_Ary.filter((data) => data.CODE == row.EMPL_TYPE)[0].NAME;
    }
    return "";
}
const formatter_sex = function (row, column) {
    if (state.Sex_Ary && row.EMPL_SEX) {
        return state.Sex_Ary.filter((data) => data.CODE == row.EMPL_SEX)[0].NAME;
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
const initPoAry = function () {
    return new Promise((resolve, reject) => {
        const url = APP_GLOBAL.API['BDP']['org-position-query'];
        const params = { keyword: '', org_id: state.EMPL_Form.ORG_ID,start: 0, limit: '-1' };
        http.request('post', url, params).then((response) => {
            state.Position_Ary = response.root;
            resolve()
        }).catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error');
            reject()
        });
    })
}
const initStaAry = function () {
    return new Promise((resolve, reject) => {
        const url = APP_GLOBAL.API['BDP']['org-station-query'];
        const params = { keyword: '', org_id: state.EMPL_Form.ORG_ID,start: 0, limit: '-1' };
        http.request('post', url, params).then((response) => {
            state.Station_Ary = response.root;
            resolve()
        }).catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error');
            reject()
        });
    })

}
const ChangeOrg = function () {
    onQuery()
}
const ChangeOrg2 = function () {
    initPoAry()
    initStaAry()
}
const onQuery = function () {
    const url = APP_GLOBAL.API['BDP']['org-employee-query'];
    const params = {
        keyword: state.formInline.keyword,
        org_id: state.formInline.ORG_ID,
        start: state.start,
        limit: state.PageSize
    };
    return http.request('post', url, params).then((response) => {
        state.EMPL_Ary = response.root;
        state.EMPL_Total = response.total;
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
    for (var k in state.EMPL_Form) {
        state.EMPL_Form[k] = '';
    }
}
const onSave = function () {
    const url = APP_GLOBAL.API['BDP']['org-employee-save'];
    const params = { data: JSON.stringify([state.EMPL_Form]) };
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
        const url = APP_GLOBAL.API['BDP']['org-employee-delete'];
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
    for (var k in state.EMPL_Form) {
        state.EMPL_Form[k] = '';
        if (row[k]) {
            state.EMPL_Form[k] = row[k];
        }
    }
    initPoAry()
    initStaAry()
}
const resize = function () {//设置表格和表单高度
    //获取窗口高度
    var wh = window.innerHeight - 70;
    var wW = window.innerWidth - 70;
    state.tableH = wh - 100;
    var height = window.innerHeight * 0.6;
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
