<template>
    <div class="content flex-row" style="height: 100%;width:100%;">
        <div style="width:35%;height:100%;">
            <div style="padding:2px;">
                <div class="v-table-toolbar border-bottom">
                    <el-input v-model="state.formInline1.keyword" size="small" style="width:200px;" placeholder="关键字"
                        @keyup.enter="onQueryS">
                    </el-input>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQueryS">查 询</el-button>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAddS">新增</el-button>
                </div>
            </div>
            <div class="flex-column" style="padding:2px;height: calc(100% - 36px);">

                <el-table :data="state.SC_Tree" row-key="SC_CODE" border default-expand-all :height="'100%'"
                    highlight-current-row @row-click="rowClick1" style="width: 100%;" size="small">
                    <!--<el-table-column type="index" width="45"></el-table-column>-->
                    <el-table-column prop="SC_NAME" label="目录名称" show-overflow-tooltip>
                        <template #default="scope">
                            <span style="display: inline-block;">{{ scope.row.SC_NAME }}</span>
                            <span style="display: inline-block;margin-left: 10px;">{{ scope.row.SC_CODE }}</span>
                        </template>
                    </el-table-column>
                    <!--<el-table-column prop="SC_CODE" label="目录编码" width="100" show-overflow-tooltip />-->
                    <el-table-column label="操作" fixed="right" width="80">
                        <template #default="scope">
                            <el-button @click="onDelete(scope.row)" link type="danger" icon="delete" size="small">
                            </el-button>
                            <el-button @click="onEditS(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <el-dialog title="目录信息" v-model="state.SCFormVisible" width="40%">
                <el-form :model="state.SCForm" label-width="100px" onsubmit="return false;">
                    <el-form-item label="父级目录" prop="SC_PID">
                        <v-combo-grid 
                            v-model="state.SCForm.SC_PID" 
                            v-model:inputText="state.filterText"
                            :text-field="'SC_NAME'"
                            :value-field="'SC_ID'"
                            :row-key="'SC_ID'"
                            :row-parent-key="'SC_PID'"  
                            :grid-data="state.Temp_Ary"
                            :grid-height="'300'" :grid-width="'400'" :grid-column="[
                                { field: 'SC_NAME', title: '名称' },
                            ]" 
                            :request-event="['change', 'enter']" 
                            @filter="filterTree"
                            @row-dblclick="rowDblclick">
                        </v-combo-grid >
                    </el-form-item>
                    <el-form-item label="目录编码" prop="SC_CODE">
                        <el-input v-model="state.SCForm.SC_CODE" size="small"></el-input>
                    </el-form-item>
                    <el-form-item label="目录名称" prop="SC_NAME">
                        <el-input v-model="state.SCForm.SC_NAME" size="small"></el-input>
                    </el-form-item>
                </el-form>
                <template #footer>
                    <span class="dialog-footer">
                        <el-button @click="state.SCFormVisible = false" size="small">取 消</el-button>
                        <el-button type="primary" @click="onSaveS" size="small">确 定</el-button>
                    </span>
                </template>
            </el-dialog>
        </div>

        <div style="width:65%;height:100%;">
            <div style="padding:2px;">
                <div class="v-table-toolbar border-bottom">
                    <el-input v-model="state.formInline2.keyword" size="small" style="width:200px;" placeholder="关键字"
                        @keyup.enter="onQuery">
                    </el-input>
                    <el-select v-model="state.formInline2.TAB_DB" clearable placeholder="数据库" @change="onQuery" size="small"
                        style="width:200px;margin-left: 4px;">
                        <el-option v-for="item in state.DB_Ary" :key="item.CODE" :label="item.NAME" :value="item.CODE">
                        </el-option>
                    </el-select>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
                    <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAdd">新增</el-button>
                </div>
            </div>


            <div class="flex-column" style="padding:2px;height: calc(100% - 36px);">
                <el-table :data="state.TAB_Ary" border :height="'100%'" highlight-current-row style="width: 100%;"
                    size="small">
                    <el-table-column type="selection" width="50"></el-table-column>
                    <el-table-column prop="TAB_CODE" label="表名" width="150" show-overflow-tooltip>
                        <template #default="scope">
                            <span :style="{ 'color': scope.row['TAB_STATE'] === 'Y' ? '#000' : '#F56C6C' }">{{
                                scope.row['TAB_CODE']
                            }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="TAB_NAME" label="描述" width="150" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="TAB_DB" label="数据库" :formatter="formatter_db"
                        show-overflow-tooltip></el-table-column>
                    <!--<el-table-column prop="TAB_KEY" label="主键" width="120" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="TAB_STATE" label="生效状态"></el-table-column>
                    <el-table-column label="操作" fixed="right" width="200" v-if="isSys=='Y'">-->
                    <el-table-column label="操作" fixed="right" width="320">
                        <template #default="scope">
                            <el-button @click="onDel(scope.row)" type="danger" icon="delete" size="small">
                                删除
                            </el-button>
                            <el-button @click="onEdit(scope.row)" type="primary" icon="edit" size="small">
                                编辑
                            </el-button>
                            <el-button @click="onConfig(scope.row)" type="primary" icon="Setting" size="small">
                                字段
                            </el-button>
                            <el-button @click="onConfig(scope.row)" type="primary" icon="Expand" size="small">
                                模版
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-pagination small background @size-change="SizeChange" @current-change="CurChange"
                    :current-page="state.CurPage" :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize"
                    layout="total, sizes, prev, pager, next" :total="state.D_Total">
                </el-pagination>

            </div>
            <!-- 新增表单 -->
            <el-dialog title="数据表信息" v-model="state.FormVisible" width="40%">
                <el-form :model="state.TBForm" label-position="right" label-width="100px" onsubmit="return false;">
                    <el-form-item label-width="0px">
                        <el-row style="width:100%;">
                            <el-col :span="12">
                                <el-form-item label="表名" prop="TAB_CODE">
                                    <el-input v-model="state.state.TBForm.TAB_CODE" size="small"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="描述" prop="TAB_NAME">
                                    <el-input v-model="state.state.TBForm.TAB_NAME" size="small"></el-input>
                                </el-form-item>
                            </el-col>

                        </el-row>
                    </el-form-item>
                    <el-form-item label-width="0px">
                        <el-row style="width:100%;">
                            <el-col :span="12">
                                <el-form-item label="数据库" prop="TAB_DB">

                                    <el-select v-model="state.TBForm.TAB_DB" placeholder="请选择" size="small"
                                        style="width:100%;">
                                        <el-option v-for="item in DB_Ary" :key="item.CODE" :label="item.NAME"
                                            :value="(item.CODE + '')">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="主键" prop="TAB_KEY">
                                    <el-input v-model="state.TBForm.TAB_KEY" size="small"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form-item>
                    <el-form-item label="生效状态" prop="TAB_STATE">
                        <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="Y" inactive-value="N"
                            v-model="state.TBForm.TAB_STATE">
                        </el-switch>
                    </el-form-item>

                </el-form>
                <template #footer>
                    <span class="dialog-footer">
                        <el-button @click="state.FormVisible = false" size="small">取 消</el-button>
                        <el-button type="primary" @click="onSave" size="small">保 存</el-button>
                    </span>
                </template>
            </el-dialog>

            <!-- 新增表单 -->
            <VWindow v-if="state.MCFormVisible" v-model="state.MCFormVisible" modal id="Org_VExcel"
                :init-height="state.wheight" :init-width="state.wwidth" :init-top="state.wtop" :init-left="state.wleft">
                <template #head>
                    <div>字段配置</div>
                </template>
                <div class="flex-column" style="width:100%;height:100%;">
                    <MetaTableColumn :TAB_ID="state.TAB_ID"></MetaTableColumn>
                </div>
            </VWindow>
        </div>
    </div>
</template>

<script setup>
import {
    reactive, getCurrentInstance,nextTick,onMounted
} from 'vue'
import {VComboGrid,VWindow} from '@e-hci/shared--modules'
import {func} from "@e-hci/shared--utils"
import {JsonStore} from "@e-hci/shared--plugins";
import MetaTableColumn from './components/MetaTableColumn.vue';

const { proxy } = getCurrentInstance();
const _this = proxy;
const state = reactive({
    loading: false,
    User: null,
    isSys: 'N',
    tableH: 400,
    dialogw: '300px',
    wheight: '400px',
    wwidth: '400px',
    wtop: '100px',
    wleft: '100px',
    formInline1: {
        keyword: ''
    },
    Cur_SC: '',
    SC_Ary: [],
    SCFormVisible: false,
    SCForm: { SC_ID: '', SC_PID: '', SC_CODE: '', SC_NAME: '' },
    formInline2: {
        keyword: '',
        TAB_DB: ''
    },
    DB_Ary: [],
    TBForm: { TAB_ID: '', TAB_SC: '', TAB_NAME: '', TAB_CODE: '', TAB_DB: '', TAB_KEY: '', TAB_STATE: '' },
    rules: {
        TAB_NAME: [
            { required: true, message: '请输入描述', trigger: 'blur' }
        ],
        TAB_CODE: [
            { required: true, message: '请输入表名', trigger: 'blur' }
        ]
    },
    C_Selection: [],
    FormVisible: false,
    ds_tb: null,
    TAB_Ary: [],
    D_Total: 0,
    PageSize: 20,
    CurPage: 1,
    MCFormVisible: false,
    TAB_ID: '',
    filterText: '',
    Temp_Ary: []
})
const C_SelectionChange = function (selection) {
    state.C_Selection = selection;
}
const rowClick1 = function (row, event, column) {
    state.Cur_SC = row;
    onQuery();
}
const rowClick = function (row, event, column) {
    state.TAB_ID = row['TAB_ID'];
}
const formatter_db = function (row, column) {
    if (state.DB_Ary && row.TAB_DB) {
        return state.DB_Ary.filter((data) => data.CODE == row.TAB_DB)[0].NAME;
    }
    return "";
}

const onQueryS = function () {
    let _sql = "SELECT * FROM meta_table_schema WHERE 1=1 ";
    let keyword = state.formInline1.keyword;
    if (keyword != "") {
        _sql += " AND (SC_CODE LIKE '%" + keyword + "%' OR SC_NAME LIKE '%" + keyword + "%')"
    }
    new JsonStore({
        sql: _sql,
        //dataSource:'default',
        table: 'meta_table_schema',
        key: 'SC_ID',
        pageSize: '-1',
        error: function (status) {
        },
        success: function (ds) {//store对象
            state.ds_sc = ds;
            state.SC_Ary = state.ds_sc.root;
            state.SC_Tree = tool.conv2Tree(state.SC_Ary,'SC_ID','SC_PID');
        }
    });
}
const onAddS = function () {
    state.SCFormVisible = true;
    nextTick(() => {
        for (var k in state.SCForm) {
            state.SCForm[k] = '';
        }
        state.filterText ="";
        filterTree();
    })
    
}
const onEditS = function (row) {
    state.SCFormVisible = true;
    nextTick(() => {
        for (var k in state.SCForm) {
            var v = row[k];
            state.SCForm[k] = v;
        }
        state.filterText ="";
        //初始化combogrid数据
        filterTree();
    })
}
const onDelete = function (row) {
    _this.$util.confirm('确定删除').then(() => {
        let sqlAry = [];
        sqlAry.push("DELETE FROM meta_table_schema WHERE SC_ID ='" + row['SC_ID'] + "'")
        //子节点
        let _subdata = _this.$tool.convert2Tree(state.ds_sc.root,'SC_ID','SC_PID');
        function fn(data) {
            for (var i = 0; i < data.length; i++) {
                if (data[i]['SC_ID']) {
                    sqlAry.push("DELETE FROM meta_table_schema WHERE SC_ID ='" + data[i]['SC_ID'] + "'")
                }
                if (data[i].children) {
                    fn(data[i].children)
                }
            }
        }
        fn(_subdata)
        _this.$func.executeSQL(sqlAry).then((response) => {
            _this.$util.message(response.message, 'success');
            onQueryS();
        })
    }).catch((err) => {
        console.log('取消')
    });
}

const checkExist = function (table, where) {
    const sql = "SELECT COUNT(1) AS CNT FROM " + table + " WHERE " + where; //ID<>'"+ID+"' AND "+key+"='"+keyvalue+"'";
    return new Promise((resolve, reject) => {
        new JsonStore({
            sql: sql,
            pageSize: "-1",
            success: function (ds) {//store对象
                if (ds.getCount() > 0) {
                    var cnt = parseFloat(ds.getAt(0).get("CNT") || 0);
                    if (cnt > 0) {
                        resolve(true)
                    } else {
                        resolve(false)
                    }
                } else {
                    resolve(false)
                }
            }
        });
    })
}
const onSaveS = function () {
    let SC_ID = state.SCForm["SC_ID"];
    let SC_CODE = state.SCForm["SC_CODE"];
    const where = "SC_ID<>'" + SC_ID + "' AND SC_CODE='" + SC_CODE + "'";
    checkExist('meta_table_schema', where).then((isExist) => {
        if (isExist) {
            _this.$util.message('编码重复', 'error');
            return;
        }
        if (SC_ID != '') {//编辑
            state.ds_sc.curRecord = state.ds_sc.getRecordByKey(SC_ID);
            for (var k in state.SCForm) {
                state.ds_sc.curRecord.set(k, state.SCForm[k]);
            }
        } else {//新增
            var r = state.ds_sc.getNewRecord();
            for (var k in state.SCForm) {
                r.set(k, state.SCForm[k]);
            }
            state.ds_sc.add(r);
        }
        state.ds_sc.commit().then((response) => {
            if (response.success == true) {
                _this.$util.message(response.message, 'success');
                state.SCFormVisible = false;
                onQueryS();
            } else {
                _this.$util.message(response.message, 'error');
            }
        }).catch((err) => {
            _this.$util.message('网络异常', 'error');
        });
    });
}

//外部处理查询更灵活
const filterTree=function(){
    let treeArr = JSON.parse(JSON.stringify(state.SC_Ary));
    state.Temp_Ary = _this.$tool.filterTree({ value: state.filterText, data: treeArr, prop:'SC_NAME', filter: true });
}
//做数据校验
const rowDblclick = function (row) {
    if (state.SCForm['SC_ID'] == row['SC_ID']) {
        _this.$util.message('父级菜单不能为当前编辑菜单', 'error');
        state.SCForm['SC_PID'] = '';
        state.filterText='';
        return;
    }
}


const InitDBAry = function () {
    //DB_Ary
    let _sql = "SELECT DB_ID AS CODE,DB_NAME AS NAME FROM meta_db WHERE DB_STATE='Y'";
    new JsonStore({
        sql: _sql,
        table: 'meta_db',
        key: 'DB_ID',
        pageSize: '-1',
        error: function (status) {
        },
        success: function (ds) {//store对象
            state.DB_Ary = ds.root;
        }
    });
}
const onQuery = function () {
    let _sql = "SELECT * FROM meta_table_master WHERE TAB_SC='" + state.Cur_SC['SC_ID'] + "' ";
    let keyword = state.formInline2.keyword;
    let TAB_DB = state.formInline2.TAB_DB;
    if (keyword != "") {
        _sql += " AND (TAB_CODE LIKE '%" + keyword + "%' OR TAB_NAME LIKE '%" + keyword + "%')"
    }
    if (TAB_DB != "") {
        _sql += " AND (TAB_DB ='" + TAB_DB + "')"
    }
    new JsonStore({
        sql: _sql,
        //dataSource:'default',
        table: 'meta_table_master',
        key: 'TAB_ID',
        pageSize: _this.PageSize,
        error: function (status) {
        },
        success: function (ds) {//store对象
            state.ds_tb = ds;
            state.TAB_Ary = state.ds_tb.root;
            state.D_Total = state.ds_tb.totalCount;
            state.CurPage = ds.page;//异步处理分页
        }
    });
}
const onAdd = function () {
    if (!state.Cur_SC) {
        _this.$util.message('请选择目录', 'error');
        return;
    }
    _this.FormVisible = true;
    for (var k in _this.TBForm) {
        _this.TBForm[k] = '';
    }
    if (_this.Cur_SC) {
        _this.TBForm['TAB_SC'] = _this.Cur_SC['SC_ID'];
    }
}
const onSave = function () {
    new Promise((resolve, reject) => {
        const sql = "SELECT TAB_ID FROM meta_table_master WHERE TAB_ID<>'" + _this.TBForm['TAB_ID'] + "'"
            + " AND TAB_CODE='" + _this.TBForm["TAB_CODE"] + "' AND TAB_DB='" + _this.TBForm["TAB_DB"] + "'";

        new JsonStore({
            sql: sql,
            pageSize: "-1",
            success: function (ds) {//store对象
                if (ds.getCount() > 0) {
                    _this.$util.message('表名重复', 'error');
                    reject(false)
                } else {
                    resolve(true)
                }
            }
        });
    }).then((response) => {
        var TAB_ID = state.TBForm["TAB_ID"];
        if (TAB_ID != '') {//编辑
            state.ds_tb.curRecord = state.ds_tb.getRecordByKey(TAB_ID);
            for (var k in state.TBForm) {
                state.ds_tb.curRecord.set(k, state.TBForm[k]);
            }
        } else {//新增
            var r = state.ds_tb.getNewRecord();
            for (var k in state.TBForm) {
                r.set(k, state.TBForm[k]);
            }
            state.ds_tb.add(r);
        }
        state.ds_tb.commit().then((response) => {
            if (response.success == true) {
                _this.$util.message(response.message, 'success');
                state.FormVisible = false;
                onQuery();
            } else {
                _this.$util.message(response.message, 'error');
            }
        }).catch((err) => {
            _this.$util.message('网络异常:' + err, 'error');
        });
    }, err => {
        return false;
    })
}

const onDel = function (row) {
    _this.$util.confirm('确定删除').then(() => {
        const TAB_ID = row['TAB_ID'];
        var sqlAry = [
            "DELETE FROM meta_table_master WHERE TAB_ID ='" + ID + "'",
            "DELETE FROM meta_table_column WHERE TAB_ID ='" + ID + "'",
        ];
        _this.$func.executeSQL(sqlAry).then((response) => {
            _this.$util.message(response.message, 'success');
            onQuery();
        })
    }).catch((err) => {
        console.log('取消')
    });
}
const onEdit = function (row) {
    state.FormVisible = true;
    for (var k in state.TBForm) {
        state.TBForm[k] = '';
        if (row[k]) {
            state.TBForm[k] = row[k];
        }
    }
}

const onConfig = function (row) {
    state.TAB_ID = row.TAB_ID;
    state.MCFormVisible = true;
}
const SizeChange = function (val) {
    //console.log('每页'+val+'条');
    state.PageSize = val;
    var params = { start: 0, pageSize: state.PageSize };
    state.ds_tb.load(params);
}
const CurChange = function (page) {
    var params = { start: ((page - 1) * state.PageSize), pageSize: state.PageSize, page: page };
    state.ds_tb.load(params);
}
const resize = function () {//设置表格和表单高度
    var wh = window.innerHeight - 70;
    var wW = window.innerWidth - 70;
    var height = window.innerHeight * 0.8;
    var width = window.innerWidth * 0.8;
    var atop = (window.innerHeight - height) / 2;
    var aleft = (window.innerWidth - width) / 2;
    _this.wheight = height + 'px';
    _this.wwidth = width + 'px';
    _this.wtop = atop + 'px';
    _this.wleft = aleft + 'px';
    _this.dialogw = window.innerHeight * 0.6 + 'px';
}
const Initializer = function () {
    state.User = func.GET_LOGON();
    InitDBAry();
    onQueryS();
    window.addEventListener('resize', function () {
        resize()
    })
    nextTick(function () {
        resize();
    });
}
onMounted(() => {
    Initializer();
});

</script>

<style rel="stylesheet/scss" lang="scss" scoped>


</style>
