<template>
    <div ref="content" class="content flex-column" style="height: 100%;width:100%;">
        <div style="padding:2px;">
            <div class="v-table-toolbar border-bottom">
                <el-input v-model="formInline.keyword" size="small" style="width:200px;" placeholder="关键字" @keyup.enter="onQuery"></el-input>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onInit">初始化</el-button>
                <el-button type="danger" size="small" style="margin-left: 4px;" @click="onDel">删除</el-button>
                <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAdd">新增</el-button>
            </div>
        </div>
        <div class="flex-column" style="padding:2px;height: calc(100% - 36px);">

            <!-- 表格  -->
            <el-table :data="COL_Ary" border :height="'100%'" highlight-current-row @row-click="rowClick"
                @selection-change="C_SelectionChange" style="width: 100%;" size="small" v-loading="wloading"
                element-loading-text="数据加载中" element-loading-spinner="el-icon-loading"
                element-loading-background="rgba(0, 0, 0, 0.8)">
                <el-table-column type="index" width="45"></el-table-column>
                <el-table-column type="selection" width="50"></el-table-column>
                <el-table-column prop="COL_CODE" label="字段名称" width="150" show-overflow-tooltip></el-table-column>
                <el-table-column prop="COL_NAME" label="字段描述" width="150" show-overflow-tooltip></el-table-column>
                <el-table-column prop="COL_TYPE" label="字段类型" width="120" show-overflow-tooltip></el-table-column>
                <el-table-column prop="COL_SIZE" label="字段长度" width="100" show-overflow-tooltip></el-table-column>
                <el-table-column prop="COL_NULL" label="允许为空" width="80" show-overflow-tooltip></el-table-column>
                <el-table-column label="关联设置">
                    <el-table-column prop="COL_DIC_DB" label="数据源" width="120" :formatter="formatter_db"
                        show-overflow-tooltip></el-table-column>
                    <el-table-column prop="COL_DIC_TB" label="关联表" width="120" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="COL_DIC_FD" label="关联字段" width="120" show-overflow-tooltip></el-table-column>
                </el-table-column>
                <el-table-column label="操作" fixed="right" width="150">
                    <template #default="scope">
                        <el-button @click="onDel(scope.row)" link type="danger" icon="delete" size="small"></el-button>
                        <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small"></el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <el-dialog title="字段设置" v-model="FormVisible" width="50%" destroy-on-close>
            <el-form :model="COL_Form" label-width="100px" onsubmit="return false;">
                <div class="item-title">
                    <span>基本信息</span>
                </div>
                <el-form-item label-width="0px">
                    <el-row style="width:100%;">
                        <el-col :span="12">
                            <el-form-item label="字段名称" prop="COL_CODE">
                                <el-input v-model="COL_Form.COL_CODE" size="small"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="字段描述" prop="COL_NAME">
                                <el-input v-model="COL_Form.COL_NAME" size="small"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form-item>
                <el-form-item label-width="0px">
                    <el-row style="width:100%;">
                        <el-col :span="12">
                            <el-form-item label="字段类型" prop="COL_TYPE">
                                <el-input v-model="COL_Form.COL_TYPE" size="small"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="字段长度" prop="COL_SIZE">
                                <el-input v-model="COL_Form.COL_SIZE" size="small"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form-item>
                <el-form-item label-width="0px">
                    <el-row style="width:100%;">
                        <el-col :span="12">
                            <el-form-item label="字段非空" prop="COL_NULL">
                                <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="YES"
                                    inactive-value="N0" v-model="COL_Form.COL_NULL">
                                </el-switch>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">

                        </el-col>
                    </el-row>
                </el-form-item>
                <div class="item-title">
                    <span>关联信息</span>
                </div>
                <el-form-item label-width="0px">
                    <el-row style="width:100%;">
                        <el-col :span="12">
                            <el-form-item label="数据源" prop="TAB_DB">
                                <el-select v-model="COL_Form.COL_DIC_DB" placeholder="请选择" size="small" style="width:100%;">
                                    <el-option v-for="item in DB_Ary" :key="item.CODE" :label="item.NAME"
                                        :value="item.CODE">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="关联表" prop="COL_DIC_TB">
                                <el-input v-model="COL_Form.COL_DIC_TB" size="small"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form-item>
                <el-form-item label-width="0px">
                    <el-row style="width:100%;">
                        <el-col :span="12">
                            <el-form-item label="关联字段" prop="COL_DIC_FD">
                                <el-input v-model="COL_Form.COL_DIC_FD" size="small"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">

                        </el-col>
                    </el-row>
                </el-form-item>
            </el-form>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="FormVisible = false" size="small">取 消</el-button>
                    <el-button type="primary" @click="onSave" size="small">确 定</el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>

<script>
import {
    ref, toRefs, reactive, getCurrentInstance,  defineComponent,
    onMounted,
    watch
} from 'vue'
//import {VWindow} from '@v-model/shared--modules'
import {JsonStore} from "@e-hci/shared--plugins";
//import {http,tool,func} from "@v-model/shared--utils"

export default defineComponent({
    components: {
    },
    name: 'Meta_Column',
    props: {
        TAB_ID: [String, Number],
        w_height: Number,
    },
    setup(props, context) {
        const { proxy } = getCurrentInstance();
        const _this = proxy;
        const state = reactive({
            loading: false,
            wloading: false,
            User: null,
            TAB_ID: props.TAB_ID,
            isSys: 'N',
            tableH: 300,
            w_height: 400,
            C_Selection: [],
            formInline: {
                keyword: ''
            },
            COL_Ary: [],
            FormVisible: false,
            COL_Form: { COL_ID: '', TAB_ID: '', COL_CODE: '', COL_NAME: '', COL_TYPE: '', COL_SIZE: '', COL_NULL: '', COL_DIC_DB: '', COL_DIC_TB: '', COL_DIC_FD: '' },
            ds_col: null,
            DB_Ary: [],
            CurTB: null,
        })
        const content = ref(null)
        /*
        const tableH = computed(() => {
            let value=200
            if(content.value){
                value=content.value.offsetHeight-50
            }
            return value
        })
        */

        watch(
            () => content.value,
            (pev, old) => {
                _this.tableH = pev.offsetHeight - 50
                //console.log(pev.offsetHeight)
            }
        );
        watch(
            () => props.TAB_ID,
            (value, prevValue) => {
                _this.TAB_ID = value;
                initTB();
            }
        )
        const message = function (msg, type) {
            _this.$message({
                showClose: true,
                message: msg || '消息',
                type: type || 'success'
            });
        }
        const notify = function (msg, type) {
            _this.$notify({
                title: '提示',
                message: msg || '消息',
                type: type || 'success'
            });
        }
        const C_SelectionChange = function (selection) {
            _this.C_Selection = selection;
        }
        const formatter_db = function (row, column) {
            if (_this.DB_Ary && row.COL_DIC_DB) {
                return _this.DB_Ary.filter((data) => data.CODE == row.COL_DIC_DB)[0].NAME;
            }
            return "";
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
                    _this.DB_Ary = ds.root;
                }
            });
        }
        const initTB = function () {
            if (!_this.TAB_ID) return;
            _this.wloading = true;
            new Promise((resolve, reject) => {
                let sql = "SELECT A.TAB_ID,A.TAB_CODE,A.TAB_NAME,A.TAB_KEY,B.DB_CODE AS TAB_DB "
                    + " FROM meta_table_master A LEFT JOIN meta_db B ON A.TAB_DB=B.DB_ID"
                    + " WHERE A.TAB_ID='" + _this.TAB_ID + "'";
                //console.log(sql)
                new JsonStore({
                    sql: sql,
                    table: 'meta_table_master',
                    key: 'TAB_ID',
                    pageSize: '-1',
                    error: function (status) {
                        _this.message('查询出错:' + status, 'error')
                        _this.wloading = false;
                    },
                    success: function (ds) {//store对象
                        if (ds.root.length > 0) {
                            _this.CurTB = ds.root[0];
                            resolve(true)
                        } else {
                            _this.wloading = false;
                            _this.message('未获表信息', 'error')
                        }
                    }
                });
            }).then((response) => {
                onQuery();
            });
        }
        const onInit = function () {
            _this.wloading = true;
            //初始化字段信息
            const sql = "SHOW FULL COLUMNS FROM " + _this.CurTB['TAB_CODE'];
            //const sql="SELECT * FROM "+_this.CurTB['TAB_CODE']+" WHERE 1=2";
            console.log(_this.CurTB['TAB_DB']);
            new Promise((resolve, reject) => {
                new JsonStore({
                    sql: sql,
                    dataSource: _this.CurTB['TAB_DB'],
                    pageSize: '-1',
                    error: function (status) {
                        _this.wloading = false;
                        _this.message('查询数据出错:' + sql, 'error')
                        reject(status)
                    },
                    success: function (ds) {
                        console.log(ds.root)
                        //console.log(ds.columnModel)
                        resolve(ds.root)
                    }
                });
            }).then((colModel) => {
                //与_this.COL_Ary 对比
                let count = 0
                for (let i in colModel) {//dataIndex: "ID", header: "ID", type: "int"
                    const COL_CODE = colModel[i].FIELD;
                    const COL_TYPE = colModel[i].TYPE;
                    const COL_NULL = colModel[i].NULL;
                    const COL_NAME = colModel[i].COMMENT;

                    //ID:'',TAB_ID:'',COL_CODE:'',COL_NAME:'',COL_TYPE:'',COL_SIZE:'',COL_NULL:'',COL_DIC_DB:'',COL_DIC_TB:'',COL_DIC_FD:''

                    let IsExist = "N"
                    for (let k in _this.COL_Ary) {
                        if (_this.COL_Ary[k].COL_CODE.toUpperCase() === COL_CODE.toUpperCase()) {
                            IsExist = "Y";
                            break;
                        }
                    }
                    if (IsExist == 'Y') { continue; }
                    //新增
                    var r = _this.ds_col.getNewRecord();
                    r.set('COL_CODE', COL_CODE.toUpperCase());
                    r.set('COL_TYPE', COL_TYPE.toUpperCase());
                    r.set('COL_NULL', COL_NULL.toUpperCase());
                    r.set('COL_NAME', COL_NAME.toUpperCase());

                    r.set('TAB_ID', _this.TAB_ID);
                    _this.ds_col.add(r);
                    count++;
                }
                if (count > 0) {
                    _this.ds_col.commit().then((response) => {
                        if (response.success == true) {
                            _this.wloading = false;
                            _this.message(response.message, 'success');
                            _this.onQuery();
                        } else {
                            _this.wloading = false;
                            _this.message(response.message, 'error');
                        }
                    }).catch((err) => {
                        console.log(err)
                        _this.wloading = false;
                        _this.message('网络异常', 'error');
                    });
                }
                _this.wloading = false;
            }).catch((err) => {
                console.log(err)
            });
        }
        const onQuery = function () {
            _this.wloading = true;
            var _sql = "SELECT * FROM meta_table_column WHERE TAB_ID='" + _this.TAB_ID + "'";
            var keyword = _this.formInline.keyword;
            if (keyword != "") {
                _sql += " AND (COL_CODE LIKE '%" + keyword + "%' OR COL_NAME LIKE '%" + keyword + "%')"
            }
            new JsonStore({
                sql: _sql,
                table: 'meta_table_column',
                key: 'COL_ID',
                pageSize: '-1',
                error: function (status) {
                },
                success: function (ds) {//store对象
                    _this.ds_col = ds;
                    _this.COL_Ary = _this.ds_col.root;
                    _this.wloading = false;
                }
            });
        }
        const onAdd = function () {
            _this.FormVisible = true;
            for (var k in _this.COL_Form) {
                _this.COL_Form[k] = '';
            }
        }
        const rowClick = function () {
        }
        const onDel = function (row) {
            _this.$confirm('确定删除？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
                callback: function (action) {
                    if (action == 'confirm') {
                        var Ary = [];
                        if (row && row["COL_ID"]) {
                            Ary.push("'" + row["COL_ID"] + "'");
                        } else {
                            for (var i = 0; i < _this.C_Selection.length; i++) {
                                var row2 = _this.C_Selection[i];
                                Ary.push("'" + row2["COL_ID"] + "'");
                            }
                        }
                        if (Ary.length > 0) {
                            var sqlAry = [
                                "DELETE FROM meta_table_column WHERE COL_ID in (" + Ary.join(',') + ")"
                            ];
                            _this.$func.executeSQL(sqlAry).then((response) => {
                                _this.message(response.message, 'success');
                                _this.onQuery();
                            })
                        }
                    }
                }
            });
        }
        const onEdit = function (row) {
            _this.FormVisible = true;
            for (var k in _this.COL_Form) {
                var v = row[k];
                _this.COL_Form[k] = v;
            }
        }
        const onSave = function () {
            var ID = _this.COL_Form["ID"];
            if (ID != '') {//编辑
                _this.ds_col.curRecord = _this.ds_col.getRecordByKey(ID);
                for (var k in _this.COL_Form) {
                    _this.ds_col.curRecord.set(k, _this.COL_Form[k]);
                }
            } else {//新增
                var r = _this.ds_col.getNewRecord();
                for (var k in _this.COL_Form) {
                    r.set(k, _this.COL_Form[k]);
                }
                r.set('TAB_ID', _this.TAB_ID);
                _this.ds_col.add(r);
            }
            _this.ds_col.commit().then((response) => {
                if (response.success == true) {
                    _this.message(response.message, 'success');
                    _this.FormVisible = false;
                    _this.onQuery();
                } else {
                    _this.message(response.message, 'error');
                }
            }).catch((err) => {
                console.log(err)
                _this.message('网络异常', 'error');
            });
        }
        const resize = function () {//设置表格和表单高度
            //获取窗口高度
            var wh = window.innerHeight - 70;
            //_this.tableH=content.value.offsetHeight-50
        }
        InitDBAry();
        const Initializer = function () {
            state.User = storage.GET_LOGON();
            initTB()
            window.addEventListener('resize', function () {
                _this.resize()
            })
            _this.$nextTick(function () {
                _this.resize();
            });
        }
        onMounted(() => {
            Initializer();
        });
        return { ...toRefs(state), content, resize, message, notify, onInit, onQuery, onAdd, rowClick, onDel, onEdit, onSave, formatter_db, initTB, C_SelectionChange }
    }
})
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.border {
    border: 0.5px solid #dcdfe6;
}

.border-top {
    border-top: 0.5px solid #dcdfe6;
}

.border-right {
    border-right: 0.5px solid #dcdfe6;
}

.border-left {
    border-left: 0.5px solid #dcdfe6;
}

.border-bottom {
    border-bottom: 0.5px solid #dcdfe6;
}

.flex-row {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
}

.flex-column {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
}

.item-title {
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    height: 30px;
    font-size: 12px;
    font-weight: bold;
    border-bottom: 0.5px solid #409EFF;
    margin-bottom: 5px;
}

:deep(.el-tabs__content) {
    height: 100%;
}</style>
