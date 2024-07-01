<template>
  <div class="content flex-row" style="height: 100%;width:100%;">
    <div style="width:45%;height:100%;">

    <div style="padding:2px;">
      <v-title text="工作流维护" size="12" icon="el#Tickets" />
      <div class="v-table-toolbar border-bottom">
        <el-input v-model="state.formInline1.keyword" style="width:200px;" size="small" placeholder="关键字"
          @keyup.enter="onQuery()">
        </el-input>
        <el-button type="primary" size="small" style="margin-left: 4px;" @click="onQuery">查询</el-button>
        <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAdd">新增</el-button>
      </div>
    </div>
    <div class="flex-column" style="padding:2px;height: calc(100% - 64px);">
      <el-table :data="state.WF_Ary" border :height="'100%'" @selection-change="WF_SelectionChange" highlight-current-row
        @row-click="rowClick" size="small">
        <el-table-column type="index" width="45"></el-table-column>
        <el-table-column type="selection" width="45"></el-table-column>
        <el-table-column prop="WF_CODE" label="编码" width="100" show-overflow-tooltip></el-table-column>
        <el-table-column prop="WF_NAME" label="名称" width="150" show-overflow-tooltip>
          <template #default="scope">
                            <span :style="{'color':scope.row['WF_STATE']==='Y'?'#000':'#F56C6C'}">{{ scope.row['WF_NAME'] }}</span>
                    </template>
        </el-table-column>
        <!--<el-table-column prop="WF_STATE" label="状态" width="100"></el-table-column>-->
        <el-table-column prop="WF_DESC" label="描述" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" fixed="right" width="120">
          <template #default="scope">
            <el-button @click="onDelete(scope.row)" link type="danger" icon="delete" size="small">
              
            </el-button>
            <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small">
              
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination small background @size-change="SizeChange" @current-change="CurChange" :current-page="state.CurPage"
        :page-sizes="[10, 20, 50, 100]" :page-size="state.PageSize" layout="total, sizes, prev, pager, next"
        :total="state.Total">
      </el-pagination>
    </div>
  </div>
  <div style="width:55%;height:100%;">
    <div style="padding:2px;">
      <v-title text="菜单维护" size="12" icon="el#Tickets" />
      <div class="v-table-toolbar border-bottom">
        <el-input v-model="state.formInline2.keyword" style="width:200px;" size="small" placeholder="关键字"
          @keyup.enter="filterMenu1()" @input="filterMenu1()">
        </el-input>
        <el-button type="primary" size="small" style="margin-left: 4px;" @click="onAddM">新增</el-button>
      </div>
    </div>
    <div class="flex-column" style="padding:2px;height: calc(100% - 64px);">
      <el-table :data="state.Tree1_Ary" row-key="MENU_ID" :height="'100%'" border default-expand-all
                    @selection-change="MENU_SelectionChange" highlight-current-row @row-click="MENU_Click">
                    <el-table-column prop="MENU_NAME" label="名称" width="200" show-overflow-tooltip>
                        <template #default="scope">
                            <span :style="{ 'color': scope.row['MENU_STATE'] === 'Y' ? '#000' : '#F56C6C' }">{{
                                scope.row['MENU_NAME']
                            }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="MENU_NO" label="序号" width="45"></el-table-column>
                    <el-table-column prop="MENU_ICON" label="图标" width="80">
                        <template #default="scope">
                            <v-icon :value="scope.row['MENU_ICON']" size="16px"
                                :color="theme.color" />
                        </template>
                    </el-table-column>
                    <el-table-column prop="MENU_KEEP" label="缓存">
                        
                    </el-table-column>
                    <el-table-column label="操作" fixed="right" width="120">
                        <template #default="scope">
                            <el-button @click="onDelM(scope.row)" link type="danger" icon="delete"></el-button>
                            <el-button @click="onEditM(scope.row)" link type="primary" icon="edit"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
    </div>
  </div>
    <!-- 表单窗口 -->
    <VWindow v-if="state.FormVisible" v-model="state.FormVisible" modal :init-height="state.wheight1"
      :init-width="state.wwidth1">
      <template #head>
        <div>工作流信息</div>
      </template>
      <div class="flex-column" style="width:100%;height:100%;">
        <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
          <el-form :model="state.WF_Form" label-role="right" label-width="0px" onsubmit="return false;">
            <!--<v-title text="基础信息" size="12" icon="Tickets" style="margin-bottom: 4px;" />-->
            <el-form-item label-width="0px">
              <el-row style="width:100%;">
                <el-col :span="12">
                  <el-form-item label="编码" prop="WF_CODE" label-width="100px">
                    <el-input disabled v-model="state.WF_Form.WF_CODE" size="small" style="width:100%;"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="名称" prop="WF_NAME" label-width="100px">
                    <el-input v-model="state.WF_Form.WF_NAME" size="small" style="width:100%;"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width:100%;">
                <el-col :span="24">
                  <el-form-item label="描述" prop="WF_DESC" label-width="100px">
                    <el-input type="textarea" v-model="state.WF_Form.WF_DESC" size="small" maxlength="300"
                      show-word-limit :autosize="{ minRows: 1, maxRows: 2 }" style="width:100%;"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-row style="width:100%;">
                <el-col :span="12">
                  <el-form-item label="状态" prop="WF_STATE" label-width="100px">
                    <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="Y" inactive-value="N"
                      v-model="state.WF_Form.WF_STATE">
                    </el-switch>
                  </el-form-item>
                </el-col>
                <el-col :span="12">

                </el-col>
              </el-row>
            </el-form-item>
          </el-form>
        </el-scrollbar>
        <div class="flex-row border-bottom" style="justify-content:center;align-items:center;height:40px;padding:5px;">
          <el-button @click="state.FormVisible = false" size="small" style="width:80px;">取消</el-button>
          <el-button type="primary" @click="onSave" size="small" style="width:80px;">保存</el-button>
        </div>
      </div>
    </VWindow>
    <!-- 表单窗口 -->
      <VWindow v-if="state.MENU_FormVisible" v-model="state.MENU_FormVisible" modal :init-height="state.wheight2"
            :init-width="state.wwidth2" maxable miniable>
            <template #head>
                <div>菜单配置</div>
            </template>
            <div class="flex-column" style="width:100%;height:100%;">
              <el-scrollbar style="width:100%;height:calc(100% - 40px);padding: 4px;">
                <el-form :model="state.MENU_Form" label-width="80px" onsubmit="return false;">
                        <el-form-item label="父级菜单" prop="MENU_PID">
                          <v-combo-grid 
                              v-model="state.MENU_Form.MENU_PID" 
                              v-model:inputText="state.filterText"
                              :text-field="'MENU_NAME'"
                              :value-field="'MENU_ID'"
                              :row-key="'MENU_ID'"
                              :row-parent-key="'MENU_PID'"  
                              :grid-data="state.Tree2_Ary"
                              :grid-height="'300'" :grid-width="'400'" :grid-column="[
                                  { field: 'MENU_NAME', title: '名称' },
                              ]" 
                              :request-event="['change', 'enter']"
                              :data-filter="filterMenu2"
                              :before-change="checkPid" 
                              >
                          </v-combo-grid>
                        </el-form-item>

                        <el-form-item label="菜单编码" prop="MENU_CODE">
                            <el-input disabled v-model="state.MENU_Form.MENU_CODE">
                                <template #suffix>
                                    <el-icon class="el-input__icon">
                                        <edit />
                                    </el-icon>
                                </template>
                            </el-input>
                        </el-form-item>
                        
                        <el-form-item label="菜单名称" prop="MENU_NAME">
                            <el-input v-model="state.MENU_Form.MENU_NAME">
                                <template #suffix>
                                    <el-icon class="el-input__icon">
                                        <edit />
                                    </el-icon>
                                </template>
                            </el-input>
                        </el-form-item>
                        <el-form-item label="关联视图" prop="VIEW_ID">
                            <v-combo-grid 
                              v-model="state.MENU_Form['VIEW_ID']" 
                              v-model:inputText="state.MENU_Form['VIEW_NAME']"
                              :text-field="'VIEW_NAME'"
                              :value-field="'VIEW_ID'"
                              :grid-data="state.VTree_Ary"
                              :grid-height="'300'" :grid-width="'400'" :grid-column="[
                                  { field: 'VIEW_NAME', title: '名称' },
                              ]" 
                              :request-event="['change', 'enter']" 
                              :data-filter="filterView"
                              >
                          </v-combo-grid>

                        </el-form-item>

                        <el-form-item label-width="0px">
                            <el-row>
                                <el-col :span="8">
                                    <el-form-item label="菜单序号" prop="MENU_NO">
                                        <el-input v-model="state.MENU_Form.MENU_NO"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="8">
                                    <el-form-item label="菜单图标" prop="MENU_ICON">
                                      <v-icon-option v-model="state.MENU_Form.MENU_ICON" size="16px" :color="theme.color"></v-icon-option>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="8">
                                    <el-form-item label="是否缓存" prop="MENU_KEEP">
                                        <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="Y"
                                            inactive-value="N" v-model="state.MENU_Form.MENU_KEEP">
                                        </el-switch>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                        <el-form-item label="打开方式" prop="MENU_OPEN">
                            <el-radio-group v-model="state.MENU_Form.MENU_OPEN">
                              <el-radio label="应用内页签" value="TAB" border />
                              <el-radio label="应用内窗口" value="WIN" border />
                              <el-radio label="浏览器窗口" value="BRO" border />
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label-width="0px">
                            <el-row>
                                <el-col :span="8">
                                    <el-form-item label="生效状态" prop="MENU_STATE">
                                        <el-switch active-color="#13ce66" inactive-color="#ff4949" active-value="Y"
                                            inactive-value="N" v-model="state.MENU_Form.MENU_STATE">
                                        </el-switch>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form-item>
                    </el-form>
              </el-scrollbar>
              <div class="flex-row border-bottom" style="justify-content:center;align-items:center;height:40px;padding:5px;">
                <el-button @click="state.MENU_FormVisible = false" size="small" style="width:80px;">取消</el-button>
                <el-button type="primary" @click="onSaveM" size="small" style="width:80px;">保存</el-button>
              </div>
            </div>
      
      </VWindow>
  </div>
</template>

<script setup>
import {
  reactive, getCurrentInstance, computed,nextTick,onMounted,watch
} from "vue";
import {VWindow,VComboGrid,VIcon,VTitle,VIconOption} from '@e-hci/shared--modules'
import {http,tool,func} from "@e-hci/shared--utils"
import useTheme from "@e-hci/shared--hooks/src/use-theme";
const {theme} =useTheme();

const state = reactive({
  LOGON: null,
  tableH: 400,
  wheight1: '400px',
    wwidth1: '400px',
    wheight2: '400px',
    wwidth2: '400px',
    filterText:'',
    Tree_Ary:[],
  Org_Ary: [],
  formInline1: {
    keyword: ""
  },
  WF_Form: { WF_ID: '', WF_CODE: '', WF_NAME: "", WF_DESC: '', WF_STATE: '' },
  WF_Selection: [],
  WF_ID:'',
  FormVisible: false,
  WF_Ary: [],
  Total: 0,
  start: 0,
  PageSize: 20,
  CurPage: 1,
  formInline2: {
    keyword: ""
  },
  MENU_Ary:[],
  MENU_Tree:[],
  MENU_FormVisible:false,
  Tree1_Ary: [],
  Tree2_Ary:[],
  MENU_Form:{
      WF_ID:'',MENU_ID:'',MENU_PID:'',MENU_CODE:'',MENU_NAME:'',MENU_NO:'',MENU_ICON:'',MENU_OPEN:'',MENU_STATE:'',VIEW_ID:'',VIEW_NAME:'',MENU_KEEP:''
  },
  VIEW_Ary:[],
  VTree_Ary:[]
});


//------------------------- 工作流维护 ---------------------------//
const WF_SelectionChange = function (selection) {
  state.WF_Selection = selection;
};
const rowClick = function (row, event, column) {
  state.WF_ID=row['WF_ID']
  onQueryM()
};

const onQuery = function () {
  const url = APP_GLOBAL.API["BASE"]["work-flow-query"];
  const params = { keyword: state.formInline2.keyword, start: state.start, limit: state.PageSize };
  return http.request("post", url, params).then((response) => {
    state.WF_Ary = response.root;
    state.Total = response.total;
    if (response.message) {
      tool.message(response.message, "error");
    }
  }).catch((err) => {
    console.log(err);
    tool.message("网络异常", "error");
  });
};
const SizeChange = function (val) {
  state.start = 0;
  state.PageSize = val;
  onQuery();
};
const CurChange = function (page) {
  state.CurPage = page;
  state.start = (state.CurPage - 1) * state.PageSize;
  onQuery();
};
const onAdd = function () {
  state.FormVisible = true;
  for (var k in state.WF_Form) {
    state.WF_Form[k] = "";
  }
  state.WF_Form['WF_CODE']=tool.guid()
};
const onSave = function () {
  const url = APP_GLOBAL.API["BASE"]["work-flow-save"];
  const params = { data: JSON.stringify([state.WF_Form]) }
  http.request('post', url, params).then((response) => {
    if (response.success == true) {
      tool.message(response.message, 'success');
      state.FormVisible = false;
      onQuery();
    } else {
      tool.message(response.message, 'error');
    }
  }).catch((err) => {
    console.log(err)
    tool.message('网络异常', 'error');
  });
};
const onDelete = function (row) {
  tool.confirm('确定删除').then(() => {
    let data = [row]
    const url = APP_GLOBAL.API["BASE"]["work-flow-delete"];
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
};
const onEdit = function (row) {
  state.FormVisible = true;
  for (var k in state.WF_Form) {
    state.WF_Form[k] = "";
    if (row[k]) {
      state.WF_Form[k] = row[k];
    }
  }
};
//------------------------- 菜单维护 ---------------------------//
const MENU_SelectionChange = function (selection) {
  state.WF_Selection = selection;
};
const MENU_Click = function (row, event, column) {
  state.MENU_ID=row['MENU_ID'];
};

const onQueryM = function () { 
    const url = APP_GLOBAL.API['BASE']['work-flow-menu-query'];
    const params = { wf_id: state.WF_ID, start: 0, limit: '-1' };
    http.request('post', url, params).then((response) => {
        state.MENU_Ary = response.root;
        const MENU_Tree = tool.conv2Tree(state.MENU_Ary,'MENU_ID','MENU_PID');
        state.MENU_Tree = MENU_Tree;
        state.Tree1_Ary = MENU_Tree;
    })
}

const onAddM = function (row) {
  for (var k in state.MENU_Form) {
      state.MENU_Form[k] = '';
    }
    state.filterText='';
    state.MENU_Form['WF_ID'] = state.WF_ID;
    state.MENU_Form['MENU_CODE'] = tool.guid();
    state.MENU_FormVisible = true;
}



const onEditM = function (row) {
    for (var k in state.MENU_Form) {
        state.MENU_Form[k] = row[k];
    }
    //查找父级菜单
    let len = state.MENU_Ary.length;
    for (let i = 0; i < len; i++) {
        if (state.MENU_Ary[i]['MENU_ID'] == row['MENU_PID']) {
            state.filterText = state.MENU_Ary[i]['MENU_NAME']
            break;
        }
    }
    state.MENU_FormVisible = true;
}


const onSaveM = function (data) {
    const url = APP_GLOBAL.API['BASE']['work-flow-menu-save'];
    const params = { data: JSON.stringify([state.MENU_Form]) }
    http.request('post', url, params).then((res) => {
        if (res.success == true) {
            tool.message(res.message, 'success');
            state.MENU_FormVisible = false;
            onQueryM();
        } else {
            tool.message(res.message, 'error');
        }
    }).catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error');
    });
}

const onDelM = function (row) {
    tool.confirm('确定删除').then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BASE']['work-flow-menu-delete'];
        const params = { data: JSON.stringify(data) };
        http.request('post', url, params).then((res) => {
            if (res.success == true) {
                tool.message(res.message, 'success');
                onQueryM();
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

const filterMenu1 = function (text) {
    let treeArr = JSON.parse(JSON.stringify(state.MENU_Tree));
    state.Tree1_Ary = tool.filterTree({ value: text, data: treeArr, prop:'MENU_NAME', filter: true });
}

const filterMenu2 = function (text) {
    let treeArr = JSON.parse(JSON.stringify(state.MENU_Tree));
    state.Tree2_Ary = tool.filterTree({ value: text, data: treeArr, prop:'MENU_NAME', filter: true });
}
const checkPid=(row)=>{
  if (state.MENU_Form['MENU_ID'] == row['MENU_ID']) {
        tool.message('父级菜单不能为当前编辑菜单', 'error');
       return false;
  }
  return true;
}

const initViewAry=()=>{
  const url = APP_GLOBAL.API['BASE']['app-view-query'];
      const params = { keyword: '', start: 0, limit: '-1' };
      http.request('post', url, params).then((response) => {
          state.VIEW_Ary = response.root;
      })
}
const filterView = function () {
    let treeArr = JSON.parse(JSON.stringify(state.VIEW_Ary));
    state.VTree_Ary = tool.filterTree({ value: state.MENU_Form['VIEW_NAME'], data: treeArr, prop:'VIEW_NAME', filter: true });
}
const viewDblclick = function (row) {
    state.MENU_Form['VIEW_ID'] = row['VIEW_ID'];
    state.MENU_Form['VIEW_NAME'] = row['VIEW_NAME'];
}


const resize = function () {//设置表格和表单高度
  //获取窗口高度
    state.wheight1 = (window.innerHeight * 0.5) + 'px';
    state.wwidth1 = (window.innerWidth * 0.4) + 'px';
    state.wheight2 = (window.innerHeight * 0.5) + 'px';
    state.wwidth2 = (window.innerWidth * 0.4) + 'px';
};
const Initializer = function () {
  state.LOGON = func.GET_LOGON();
  nextTick(function () {
    window.addEventListener("resize", function () {
      resize();
    });
    resize();
    initViewAry();
    onQuery();
  });
};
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
