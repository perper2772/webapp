<template>
    <div class="content flex-row" style="height: 100%;width:100%;">
        <div style="width:25%;height:100%;">
            <div style="height:40px;padding:5px;">
                <el-form :inline="true" :model="state.formInline" class="demo-form-inline" onsubmit="return false;">
                    <el-form-item label="">
                        <el-input v-model="state.formInline.keyword" size="small" placeholder="关键字" @keyup.enter="onQueryS()">
                        </el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" size="small" @click="onQueryS">查 询</el-button>
                    </el-form-item>
                </el-form>
            </div>
            <el-table :data="state.SC_Ary" row-key="SC_CODE" border default-expand-all :height="state.tableH" highlight-current-row
                @row-click="rowClick1" style="width: 100%;" size="small">
                <!--<el-table-column type="index" width="45"></el-table-column>-->
                <el-table-column prop="SC_NAME" label="目录名称" show-overflow-tooltip >
                    <template #default="scope">
                       <span style="display: inline-block;">{{scope.row.SC_NAME}}</span>
                       <span style="display: inline-block;margin-left: 10px;">{{scope.row.SC_CODE}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <div style="width:75%;height:100%;">
            <div style="height:40px;padding:5px;" class="border-right">
                <el-form :inline="true" :model="state.formInline" class="demo-form-inline" onsubmit="return false;">
                    <el-form-item label="">
                        <el-input v-model="state.formInline.keyword" size="small" placeholder="关键字" @keyup.enter="onQuery">
                        </el-input>
                    </el-form-item>
                    <el-form-item label="">
                        <el-select v-model="state.formInline.TB_DB" clearable placeholder="数据库" @change="onQuery" size="small"
                            style="width:100%;">
                            <el-option v-for="item in state.DB_Ary" :key="item.CODE" :label="item.NAME" :value="item.CODE">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" size="small" @click="onQuery">查询</el-button>
                    </el-form-item>
                </el-form>
            </div>
            <div class="" style="">
                <!--
                <el-table :data="state.TB_Ary" @row-click="rowClick" border :height="state.tableH" highlight-current-row style="width: 100%;"
                    size="small">
                    <el-table-column type="index" width="45"></el-table-column>
                    <el-table-column type="selection" width="50"></el-table-column>
                    <el-table-column prop="TB_CODE" label="表名" width="150" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="TB_NAME" label="描述" width="150" show-overflow-tooltip></el-table-column>
                    <el-table-column prop="TB_DB" label="数据库" width="120" :formatter="formatter_db"
                        show-overflow-tooltip></el-table-column>
                    <el-table-column prop="TB_KEY" label="主键"  show-overflow-tooltip></el-table-column>
                    <el-table-column label="操作" fixed="right" width="100">
                        <template #default="scope">
                            <el-button @click="onDetail(scope.row)" type="primary" plain size="small">
                                数据查询
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                -->
                <el-scrollbar class="border" :style="{width:'100%',height:state.tableH+'px','border-left':'0'}">
                    <div class="flex-row tablelsit" :style="{'width':'100%','justify-content':'flex-start','align-items':'flex-start','flex-wrap': 'wrap','flex-direction':'row'}">
   
                        <el-card shadow="hover" v-for="(item,index) in state.TB_Ary" :key="index" style="width:220px;height:104px;margin:4px;">
                            <div class="flex-row" style="width: 100%;height:24px;border-bottom:0.5px solid #409EFF;">
                                <div class="flex-column" style="width:24px;height: 100%;justify-content: center;align-items:center;">
                                    <el-icon style="font-size:14px;color:#409EFF;"><Grid /></el-icon>
                                </div>
                                <div class="flex-row" style="width:calc(100% - 24px);height: 100%;justify-content: flex-start;align-items:center;font-size: 14px;">
                                    <el-tooltip :content="item.TB_CODE" placement="top">
                                        <div style="width:100%;font-size:14px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;">
                                            <el-link style="color:#303133;" @click="onDetail(item)">{{item.TB_CODE}}</el-link>
                                        </div>
                                    </el-tooltip>
                                </div>
                            </div>
                            <div class="flex-row" style="width: 100%;height:24px;">
                                <div class="flex-column" style="width:24px;height: 100%;justify-content: center;align-items:center;">
                                    <el-icon style="font-size:14px;color:#409EFF;"><Tickets /></el-icon>
                                </div>
                                <div class="flex-row" style="width:calc(100% - 24px);height: 100%;justify-content:flex-start;align-items:center;">
                                    <el-tooltip :content="item.TB_NAME" placement="top">
                                        <div style="width:100%;font-size:12px;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;">
                                            {{item.TB_NAME}}
                                        </div>
                                    </el-tooltip>
                                </div>
                            </div>
                            <div class="flex-row" style="width: 100%;height:24px;">
                                <div class="flex-column" style="width:24px;height: 100%;justify-content: center;align-items:center;">
                                    <component is="N-Cube" style="color:#409EFF;width:14px;height: 14px;"/>
                                </div>
                                <div class="flex-row" style="width:calc(100% - 24px);height: 100%;justify-content: flex-start;align-items:center;font-size: 12px;">
                                    {{item.DB_NAME}}
                                </div>
                            </div>
                            <div class="flex-row" style="width: 100%;height:24px;border-top:0.5px dashed #409EFF ;padding-top: 2px;">
                                <el-tag size="small">{{item.SC_NAME}}</el-tag>
                            </div>
                        </el-card>
                    </div>
                </el-scrollbar>
                <el-pagination small background @size-change="SizeChange" @current-change="CurChange"
                    :current-page="state.CurPage" :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize"
                    layout="total, sizes, prev, pager, next" :total="state.D_Total">
                </el-pagination>
            </div>
        </div>
        
        <VWindow v-if="state.Cur_TB" v-model="state.show" modal :id="state.Cur_TB.ID" 
            :init-height="state.wheight" :init-width="state.wwidth" 
            :init-top="state.wtop" :init-left="state.wleft"
            :onresize="WinResize"
            >
            <template #head>
                <div>{{state.Cur_TB.TB_NAME}}</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
                <div class="flex-row border-bottom" style="justify-content:flex-start;align-items:center;height:40px;padding:5px;">
                    <el-input v-model="state.where" style="width:60%;" size="small" placeholder="where" @keyup.enter="onDetail(state.Cur_TB)">
                    </el-input>
                    <el-button type="primary" size="small" @click="onDetail(state.Cur_TB)" style="margin-left:10px;">查询</el-button>
                </div>
                <div class="border-bottom" style="width:100%;height:calc(100% - 60px);margin:opx;padding:0px">
                     <el-table :data="state.TB_D_Ary"  border highlight-current-row style="width: 100%;height: 100%;;"
                        size="small">
                        <el-table-column type="index" width="45"></el-table-column>
                        <el-table-column v-for="(item,index) in state.colModel" 
                            :prop="item.COL_CODE.toUpperCase()" 
                            :label="(item.COL_NAME?item.COL_NAME:item.COL_CODE)" 
                            width="120" show-overflow-tooltip>
                            <template #header>
                                <el-tooltip :content="(item.COL_NAME?item.COL_NAME:item.COL_CODE)" placement="top">
                                    <div style="width:100%;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;">
                                    {{(item.COL_NAME?item.COL_NAME:item.COL_CODE)}}
                                     </div>
                                </el-tooltip>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
                <el-pagination small background @size-change="DSizeChange" @current-change="DCurChange"
                    :current-page="state.DCurPage" :page-sizes="[-1,10, 20, 50, 100]" :page-size="state.DPageSize"
                    layout="total, sizes, prev, pager, next" :total="state.DTotal">
                </el-pagination>
            </div>
        </VWindow>
  
    </div>
</template>

<script setup>
import {
    reactive, getCurrentInstance,nextTick,onMounted,
} from 'vue'
import {func} from "@e-hci/shared--utils"
import {JsonStore} from "@e-hci/shared--plugins";
import {VWindow} from '@e-hci/shared--modules'
const { proxy } = getCurrentInstance();
const _this = proxy;
const state = reactive({
            loading: false,
            User: null,
            isSys: 'N',
            tableH: 400,
            formInline1: {
                keyword: ''
            },
            Cur_SC: '',
            SC_Ary: [],
            formInline: {
                keyword: '',
                TB_DB: ''
            },
            DB_Ary: [],
            C_Selection: [],
            ds_tb: null,
            TB_Ary: [],
            D_Total: 0,
            PageSize: 10,
            CurPage: 1,
            
            wheight:'400px',
            wwidth:'400px',
            wtop:'100px',
            wleft:'100px',
            show:false,
            Cur_TB: null,
            TB_D_Ary:[],
            ds_detail: null,
            DTotal: 0,
            DPageSize: 10,
            DCurPage: 1,
            where:'',
            colModel:[],
            tHeight:'200px',  
 })

        const rowClick1 = function (row, event, column) {
            state.Cur_SC = row;
            onQuery();
        }
        const rowClick = function (row, event, column) {
            state.Cur_TB = row;
        }
        const formatter_db = function (row, column) {
            if (state.DB_Ary && row.TB_DB) {
                return state.DB_Ary.filter((data) => data.CODE == row.TB_DB)[0].NAME;
            }
            return "";
        }
        const __fn = function (data, pid) {
            var result = [], temp;
            for (var i = 0; i < data.length; i++) {
                if (data[i].SC_PCODE == pid) {
                    var obj = { "ID": data[i].ID, "SC_PCODE": data[i].SC_PCODE, "SC_CODE": data[i].SC_CODE, "SC_NAME": data[i].SC_NAME };
                    temp = __fn(data, data[i].SC_CODE);
                    if (temp.length > 0) {
                        obj.children = temp;
                    }
                    result.push(obj);
                }
            }
            return result;
        }
        const onQueryS = function () {
            let _sql = "SELECT * FROM drm_meta_schema WHERE 1=1 ";
            let keyword = state.formInline1.keyword;
            if (keyword != "") {
                _sql += " AND (SC_CODE LIKE '%" + keyword + "%' OR SC_NAME LIKE '%" + keyword + "%')"
            }
            new JsonStore({
                sql: _sql,
                //dataSource:'default',
                table: 'drm_meta_schema',
                key: 'ID',
                pageSize: '-1',
                error: function (status) {
                },
                success: function (ds) {//store对象
                    state.ds_sc = ds;
                    state.SC_Ary = __fn(state.ds_sc.root, "");
                }
            });
        }
        const InitDBAry = function () {
            //DB_Ary
            let _sql = "SELECT ID AS CODE,DB_NAME AS NAME FROM drm_dbconfig WHERE DB_STATE='Y'";
            new JsonStore({
                sql: _sql,
                table: 'drm_dbconfig',
                key: 'ID',
                pageSize: '-1',
                error: function (status) {
                },
                success: function (ds) {//store对象
                    state.DB_Ary = ds.root;
                }
            });
        }
        const onQuery = function () {
            let _sql = "SELECT A.ID,A.TB_SC,A.TB_CODE,A.TB_NAME,A.TB_DB,A.TB_KEY,A.TB_STATE,B.DB_CODE,B.DB_NAME,C.SC_CODE,C.SC_NAME"
                     +"  FROM drm_meta_table A LEFT JOIN drm_dbconfig B ON A.TB_DB=B.ID"
                     +"  LEFT JOIN drm_meta_schema C ON A.TB_SC=C.ID"
                     +"  WHERE A.TB_SC='" + state.Cur_SC['ID'] + "'";
            let keyword = state.formInline.keyword;
            let TB_DB = state.formInline.TB_DB;
            if (keyword != "") {
                _sql += " AND (TB_CODE LIKE '%" + keyword + "%' OR TB_NAME LIKE '%" + keyword + "%')"
            }
            if (TB_DB != "") {
                _sql += " AND (TB_DB ='" + TB_DB + "')"
            }
            new JsonStore({
                sql: _sql,
                //dataSource:'default',
                table: 'drm_meta_table',
                key: 'ID',
                pageSize: state.PageSize,
                error: function (status) {
                },
                success: function (ds) {//store对象
                    state.ds_tb = ds;
                    state.TB_Ary = state.ds_tb.root;
                    state.D_Total = state.ds_tb.totalCount;
                    state.CurPage = ds.page;//异步处理分页
                }
            });
        }
        const InitColModel = function () {
            return new Promise((resolve,reject)=>{ 
                //后面走后台服务 返回模型信息
                if(state.colModel.length==0){
                    let sql="SELECT * FROM drm_meta_column WHERE TB_ID='"+state.Cur_TB['ID']+"'"; 
                    new JsonStore({
                            sql: sql,
                            table:'drm_meta_column',
                            key:'ID',
                            pageSize:'-1',
                            error:function(status){
                                reject(status)
                            },
                            success:function(ds){//store对象
                                state.colModel=ds.root
                                resolve()
                            }
                    });
                }else{
                    resolve()
                }
            })
        }

        const onDetail = function (row) {
            state.Cur_TB=row
            if(!state.show) state.show=true;
            state.colModel=[];
            InitColModel().then(() => {
                    let sql="SELECT * FROM "+state.Cur_TB['TB_CODE'];
                    if(state.show && state.where){
                        sql+=' WHERE '+ state.where;
                    }
                    new JsonStore({
                            sql: sql,
                            dataSource:state.Cur_TB['DB_CODE'],
                            table:state.Cur_TB['TB_CODE'],
                            key:state.Cur_TB['TB_KEY'],
                            pageSize:state.DPageSize,
                            error:function(status){
                                message('查询数据出错:'+sql,'error')
                                reject(status);
                            },
                            success:function(ds){
                                state.ds_detail=ds;
                                state.TB_D_Ary=ds.root;
                                state.DTotal = ds.totalCount;
                            }
                    }); 
            }).catch((err) => {
                console.log(err)
            });
        }
        const WinResize= function (width,height) {
            //console.log(width,height)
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
        const DSizeChange = function (val) {
            //console.log('每页'+val+'条');
            state.DPageSize = val;
            var params = { start: 0, pageSize: state.DPageSize };
            state.ds_detail.load(params);
        }
        const DCurChange = function (page) {
            var params = { start: ((page - 1) * state.DPageSize), pageSize: state.DPageSize, page: page };
            state.ds_detail.load(params);
        }
        const resize = function () {//设置表格和表单高度
            //获取窗口高度
            var wh = window.innerHeight - 70;
            var wW = window.innerWidth - 70;
            state.tableH = wh - 100;
            var height = window.innerHeight*0.8;
            var width = window.innerWidth*0.8;
            var atop = (window.innerHeight - height) / 2;
            var aleft = (window.innerWidth - width) / 2;
            state.wheight=height+'PX';
            state.wwidth=width+'PX';
            state.wtop=atop+'PX';
            state.wleft=aleft+'PX';
            state.tHeight=(height-100)+'px';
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
.content {
    height: 100%;
    width: 100%;
}

:deep(.el-card) {
  --el-card-padding: 4px;
}

:deep(.el-tag--small) {
  --el-icon-size: 12px;
  padding: 2px 4px;
  height: 18px;
}
:deep(.el-tag) {
    font-size: 12PX;
}
</style>
