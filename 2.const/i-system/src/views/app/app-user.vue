<template>
    <div class="content flex-column" style="height: 100%;width:100%;">
        <div style="padding:2px;">
            <!--<v-title text="用户维护" size="12" icon="Tickets" />-->
            <div class="v-table-toolbar border-bottom">
                <el-input v-model="state.formInline.keyword" style="width:200px;" size="small" placeholder="关键字"
                    @keyup.enter="onQuery()">
                </el-input>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAdd">新增</el-button>
            </div>
        </div>
        <div class="flex-column" style="padding:2px;height: calc(100% - 36px);">
            <el-table :data="state.D_Ary" border :height="'100%'" @selection-change="C_SelectionChange"
                highlight-current-row @row-click="rowClick" style="width: 100%;" size="small">
                <el-table-column type="selection" width="50"></el-table-column>
                <el-table-column prop="USER_CODE" label="帐号" width="120" show-overflow-tooltip></el-table-column>
                <el-table-column prop="USER_NAME" label="名称" width="150" show-overflow-tooltip>
                    <template #default="scope">
                            <span :style="{'color':scope.row['USER_STATE']==='Y'?'#000':'#F56C6C'}">{{ scope.row['USER_NAME'] }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="USER_SEX" label="性别" width="60" :formatter="formatter_sex"></el-table-column>
                <el-table-column prop="USER_PHONE" label="手机" width="120"></el-table-column>
                <!--
                <el-table-column prop="USER_STATE" label="状态" width="80"></el-table-column>
                -->
                <el-table-column prop="USER_IDNO" label="身份证号"></el-table-column>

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

        <!-- 表单窗口 -->
        <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight"
            :init-width="state.wwidth">
            <template #head>
                <div>用户信息</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
                    <el-form :model="state.Data_Form" label-user="right"  :rules="state.rules" label-width="120px" onsubmit="return false;">
                        <!--<v-title text="基础信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />-->
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="用户帐号" prop="USER_CODE">
                                        <el-input v-model="state.Data_Form.USER_CODE" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="用户名称" prop="USER_NAME">
                                        <el-input v-model="state.Data_Form.USER_NAME" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="用户密码" prop="USER_PWD">
                                        <el-input type="password" v-model="state.Data_Form.USER_PWD"
                                            size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="用户性别" prop="USER_SEX">
                                        <el-radio-group v-model="state.Data_Form.USER_SEX" size="small">
                                            <el-radio v-for="item in state.Sex_Ary" :key="item.CODE" :label="item.CODE">{{
                                                item.NAME }}</el-radio>
                                        </el-radio-group>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="手机号码" prop="USER_PHONE">
                                        <el-input v-model="state.Data_Form.USER_PHONE" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="身份证号" prop="USER_IDNO">
                                        <el-input v-model="state.Data_Form.USER_IDNO" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="用户邮箱" prop="USER_EMAIL">
                                        <el-input v-model="state.Data_Form.USER_EMAIL" size="small"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="用户状态" prop="USER_STATE">
                                        <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="Y"
                                            inactive-value="N" v-model="state.Data_Form.USER_STATE">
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
    reactive, getCurrentInstance, nextTick,onMounted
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
        keyword: ''
    },
    Data_Form: { USER_ID: '', USER_NAME: '', USER_CODE: '', USER_SEX: '1', USER_PHONE: '', USER_PWD: '', USER_STATE: 'Y', USER_IDNO: '', USER_EMAIL: '' },
    rules: {
        USER_CODE: [
            { required: true, message: '请输入编码', trigger: 'blur' }
        ],
        USER_NAME: [
            { required: true, message: '请输入名称', trigger: 'blur' }
        ]
    },
    C_Selection: [],
    FormVisible: false,
    D_Ary: [],
    D_Total: 0,
    start: 0,
    PageSize: 20,
    CurPage: 1,
    Sex_Ary: [{ CODE: '1', NAME: '男' }, { CODE: '0', NAME: '女' }, { CODE: '2', NAME: '未知' }],
})

const formatter_sex = function (row, column) {
    if (state.Sex_Ary && row.USER_SEX) {
        return state.Sex_Ary.filter((data) => data.CODE == row.USER_SEX)[0].NAME;
    }
    return "";
}
const C_SelectionChange = function (selection) {
    state.C_Selection = selection;
}
const rowClick = function (row, event, column) {

}

const onQuery = function () {
    const url = APP_GLOBAL.API['BASE']['user-query'];
    const params = { keyword: state.formInline.keyword, start: state.start, limit: state.PageSize };
    return http.request('post', url, params).then((response) => {
        //console.log(response);
        state.D_Ary = response.root;
        state.D_Total = response.total;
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
    state.CurPage = page;
    state.start = (state.CurPage - 1) * state.PageSize;
    onQuery();
}
const onAdd = function () {
    state.FormVisible = true;
    for (var k in state.Data_Form) {
        state.Data_Form[k] = '';
    }
}
const onSave = function () {
    const url = APP_GLOBAL.API['BASE']['user-save'];
    //密码处理
    state.Data_Form['USER_PWD']=_this.$tool.EncryptB64(state.Data_Form['USER_PWD']);

    const params = { data: JSON.stringify([state.Data_Form]) };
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
        const url = APP_GLOBAL.API['BASE']['user-delete'];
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
    //密码处理
    state.Data_Form['USER_PWD']=_this.$tool.DecryptB64(row['USER_PWD']);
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
        onQuery();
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
