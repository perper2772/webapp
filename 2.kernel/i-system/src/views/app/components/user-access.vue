<template>
    <div class="content flex-column">
        <div style="padding:2px;">
            <div class="v-table-toolbar border-bottom">
                <el-input v-model="state.formInline.keyword" style="width:200px;" size="small" placeholder="关键字"
                    @keyup.enter="onQuery()"></el-input>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAddUA">新增</el-button>
            </div>
        </div>
        <div style="padding:2px;height:calc(100% - 36px);">
            <el-table :data="state.UA_Ary" border :height="'100%'" highlight-current-row @row-click="UAClick"
                style="width: 100%;" size="small">
                <el-table-column type="index" width="45"></el-table-column>
                <el-table-column prop="ORG_NAME" label="组织" width="100" show-overflow-tooltip></el-table-column>
                <el-table-column prop="DEP_NAME" label="科室" width="100" show-overflow-tooltip></el-table-column>
                <el-table-column prop="ROLE_NAME" label="角色" width="100" show-overflow-tooltip></el-table-column>
                <el-table-column prop="EMPL_NAME" label="人员" width="100" show-overflow-tooltip></el-table-column>
                <el-table-column prop="AUDIT_CODE" label="状态" width="60"></el-table-column>
                <el-table-column prop="ISDEFAULT" label="默认" width="60"></el-table-column>
                <el-table-column prop="VALID_DATE" label="生效日期" width="100"></el-table-column>
                <el-table-column prop="INVALID_DATE" label="失效日期"></el-table-column>
                <el-table-column label="操作" fixed="right" width="100">
                    <template #default="scope">
                        <el-button @click="onDelUA(scope.row)" link type="danger" icon="delete" size="small"></el-button>
                        <el-button @click="onEditUA(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <!--
        <el-pagination small background @size-change="SizeChange" @current-change="CurChange" :current-page="state.CurPage"
            :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize" layout="total, sizes, prev, pager, next"
            :total="state.UA_Total">
        </el-pagination>
        -->
        <VWindow v-if="state.UAFormVisible" v-model="state.UAFormVisible" modal :init-height="state.wheight"
            :init-width="state.wwidth">
            <template #head>
                <div>访问设置</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
                    <el-form :model="state.UAform" label-width="100px" onsubmit="return false;">
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="组织/机构" prop="ORG_ID">
                                        <el-select v-model="state.UAform.ORG_ID" clearable filterable @change="ChangeOrg"
                                            placeholder="请选择" size="small" style="width:100%;">
                                            <el-option v-for="item in state.OrgAry" :key="item.ORG_ID" :label="item.ORG_NAME"
                                                :value="(item.ORG_ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="科室/部门" prop="DEP_ID">
                                        <el-select v-model="state.UAform.DEP_ID" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.DepAry" :key="item.DEP_ID" :label="item.DEP_NAME"
                                                :value="(item.DEP_ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>

                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="关联人员" clearable prop="EMPL_ID">
                                        <el-select v-model="state.UAform.EMPL_ID" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.EmplAry" :key="item.EMPL_ID" :label="item.EMPL_NAME"
                                                :value="(item.EMPL_ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="角色/权限" prop="ROLE_ID">
                                        <el-select v-model="state.UAform.ROLE_ID" clearable filterable placeholder="请选择"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.RoleAry" :key="item.ROLE_ID" :label="item.ROLE_NAME"
                                                :value="(item.ROLE_ID + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="使用状态" prop="CA_STATE">
                                        <el-select v-model="state.UAform.AUDIT_CODE" clearable placeholder="使用状态"
                                            size="small" style="width:100%;">
                                            <el-option v-for="item in state.StateAry" :key="item.CODE" :label="item.NAME"
                                                :value="(item.CODE + '')">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="默认登录" prop="ISDEFAULT">
                                        <el-radio-group size="small" v-model="state.UAform.ISDEFAULT">
                                            <el-radio :label="'Y'" size="small">是</el-radio>
                                            <el-radio :label="'N'" size="small">否</el-radio>
                                        </el-radio-group>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        
                        <el-form-item label-width="0px">
                            <el-row style="width:100%;">
                                <el-col :span="12">
                                    <el-form-item label="生效日期" prop="VALID_DATE">
                                        <el-date-picker v-model="state.UAform.VALID_DATE" type="date" size="small"
                                            format="YYYY 年 MM 月 DD 日"  value-format="YYYY-MM-DD" placeholder="选择日期"
                                            style="--el-date-editor-width:100%;"></el-date-picker>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="失效日期" prop="INVALID_DATE">
                                        <el-date-picker v-model="state.UAform.INVALID_DATE" type="date" size="small"
                                            format="YYYY 年 MM 月 DD 日" value-format="YYYY-MM-DD" placeholder="选择日期"
                                            style="--el-date-editor-width:100%;">
                                        </el-date-picker>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                    </el-form>
                </el-scrollbar>
                <div class="flex-row border-bottom"
                    style="justify-content:center;align-items:center;height:40px;padding:5px;">
                    <el-button @click="state.UAFormVisible = false" size="small" style="width:80px;">取消</el-button>
                    <el-button type="primary" @click="onSaveUA" size="small" style="width:80px;">保存</el-button>
                </div>
            </div>
        </VWindow>

    </div>
</template>

<script setup>
import {
    inject, ref, toRefs, reactive, getCurrentInstance, computed, defineComponent, defineProps, nextTick,
    onBeforeMount,// 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate,// 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount,// 在组件卸载之前执行的函数
    onUnmounted,
    watch
} from 'vue'

import {VWindow} from '@e-hci/shared--modules'
import {http,tool,func} from "@e-hci/shared--utils"

const props = defineProps({
    User: Object,
})
const { proxy } = getCurrentInstance();
const _this = proxy;

const state = reactive({
    LOGON: null,
    wheight: '400px',
    wwidth: '400px',
    C_Selection: [],
    User: props.User,
    formInline: {
        keyword: ''
    },
    UA_Ary: [],
    UA_Total: 0,
    PageSize: 10,
    CurPage: 1,
    UAFormVisible: false,
    UAform: { UA_ID: '', USER_ID: '', ORG_ID: '', ROLE_ID: '', DEP_ID: '', EMPL_ID: '', AUDIT_CODE: '', VALID_DATE: '', INVALID_DATE: '', ISDEFAULT: '' },
    OrgAry: [],
    RoleAry: [],
    DepAry: [],
    EmplAry: [],
    StateAry: [{ CODE: 'A', NAME: '待审' }, { CODE: 'V', NAME: '有效' }, { CODE: 'I', NAME: '无效' }],//A/V/I

})
watch(
    () => props.User,
    (value, prevValue) => {
        state.User = value;
        onQuery();
    }
)

const ChangeOrg = function (val) {
    initDep(val)
    initEmpl(val)
}
const initOrg = function () {
    return new Promise((resolve, reject) => {
        const url = APP_GLOBAL.API['BDP']['org-master-query'];
        const params = { keyword: '', start:0, limit:'-1'};
        return http.request('post', url, params).then((response) => {
            state.OrgAry = response.root;
            resolve()
        }).catch((err) => {
            console.log(err)
           tool.message('网络异常', 'error');
           reject()
        });
    })
}
const initDep = function (ORG_ID) {
    return new Promise((resolve, reject) => {
        const url = APP_GLOBAL.API['BDP']['org-department-query'];
        const params = { keyword: '',org_id:ORG_ID, start:0, limit:'-1'};
        http.request('post', url, params).then((response) => {
            state.DepAry = response.root;
            resolve()
        }).catch((err) => {
            console.log(err)
            tool. message('网络异常', 'error');
           reject()
        });
    })
}
const initEmpl = function (ORG_ID) {
    return new Promise((resolve, reject) => {
        const url = APP_GLOBAL.API['BDP']['org-employee-query'];
        const params = { keyword: '',org_id:ORG_ID,start:0, limit:'-1'};
        http.request('post', url, params).then((response) => {
            state.EmplAry = response.root;
            resolve()
        }).catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error');
           reject()
        });
    })
}
const initRoles = function () {
    const url = APP_GLOBAL.API['BASE']['app-role-query'];
    const params = { keyword: '', start:0, limit:'-1'};
    return http.request('post', url, params).then((response) => {
        state.RoleAry = response.root;
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}

const onQuery = function () {
    const url = APP_GLOBAL.API['BASE']['user-access-query'];
    const params = {user_id: state.User.USER_ID,keyword:state.formInline.keyword,start:0, limit:'-1'};
    return http.request('post', url, params).then((response) => {
        state.UA_Ary = response.root;
        if(response.message){
            tool.message(response.message,'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}
const onAddUA = function () {
    if (!state.User) {tool.message("请选择用户", 'error'); return; }
    state.UAFormVisible = true;
    for (var k in state.UAform) {
        state.UAform[k] = '';
    }
    state.UAform['USER_ID'] = state.User.USER_ID;
}
const UAClick = function () {

}
const onSaveUA = function () {
    const url = APP_GLOBAL.API['BASE']['user-access-save'];
    const params = { data: JSON.stringify([state.UAform])};
    http.request('post', url, params).then((res) => {
        if (res.success == true) {
            tool.message(res.message, 'success');
           state.UAFormVisible = false;
            onQuery();
        } else {
            tool.message(res.message, 'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}
const onDelUA = function (row) {

    tool.confirm('确定删除').then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BASE']['user-access-delete'];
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
const onEditUA = function (row) {
    state.UAFormVisible = true;
    Promise.resolve().then(res => {
        return initDep(row['ORG_ID'])
    }).then(() => {
        return initEmpl(row['ORG_ID'])
    }).then(() => {
        for (var k in state.UAform) {
            var v = row[k];
            state.UAform[k] = v;
        }
    })
}

const resize = function () {//设置表格和表单高度
    var height = window.innerHeight * 0.6;
    var width = window.innerWidth * 0.5;
    state.wheight = height + 'px';
    state.wwidth = width + 'px';
}
const Initializer = function () {
    state.LOGON = func.GET_LOGON()
    window.addEventListener('resize', function () {
        resize()
    })
    nextTick(function () {
        initOrg();
        initRoles()
        resize();
    });
}
onMounted(() => {
    Initializer();
});

</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.content{
    width: 100%;
    height: 100%;
}
</style>
