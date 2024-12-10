<template>
  <div class="content flex-column" style="height: 100%; width: 100%">
    <div style="padding: 2px">
      <div class="v-table-toolbar border-bottom">
        <el-input
          v-model="formInline.keyword"
          size="small"
          style="width: 200px"
          placeholder="关键字"
          @keyup.enter="onQuery"
        ></el-input>
        <el-button type="primary" size="small" style="margin-left: 4px" @click="onQuery">查询</el-button>
        <el-button type="primary" size="small" style="margin-left: 4px" @click="onAdd">新增</el-button>
      </div>
    </div>

    <div class="flex-column" style="padding: 2px; height: calc(100% - 64px)">
      <el-table
        :data="DB_Ary"
        row-key="DB_ID"
        border
        default-expand-all
        :height="'100%'"
        highlight-current-row
        style="width: 100%"
        size="small"
      >
        <el-table-column type="selection" width="50"></el-table-column>
        <el-table-column prop="DB_CODE" label="编码" width="120" show-overflow-tooltip>
          <template #default="scope">
            <span :style="{ color: scope.row['DB_STATE'] === 'Y' ? '#000' : '#F56C6C' }">{{ scope.row['DB_CODE'] }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="DB_NAME" label="名称" width="120" show-overflow-tooltip> </el-table-column>
        <el-table-column prop="DB_USER" label="账号" width="100"></el-table-column>
        <el-table-column prop="DB_PWD" label="密码" width="100"></el-table-column>
        <el-table-column prop="DB_DRIVER" label="驱动类" width="200" show-overflow-tooltip></el-table-column>
        <el-table-column prop="DB_URL" label="地址" width="200" show-overflow-tooltip></el-table-column>
        <el-table-column prop="DB_INIT_SIZE" label="初始连接数" width="80"></el-table-column>
        <el-table-column prop="DB_MIN_SIZE" label="最小连接数" width="80"></el-table-column>
        <el-table-column prop="DB_MAX_SIZE" label="最大连接数" width="80"></el-table-column>
        <el-table-column prop="DB_WAIT" label="等待时间"></el-table-column>

        <el-table-column label="操作" fixed="right" width="120">
          <template #default="scope">
            <el-button @click="onDel(scope.row)" link type="danger" icon="delete" size="small"></el-button>
            <el-button @click="onEdit(scope.row)" link type="primary" icon="edit" size="small"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="flex-column" style="padding: 2px; height: 24px">
      <el-pagination
        small
        background
        @size-change="SizeChange"
        @current-change="CurChange"
        :current-page="CurPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="PageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="D_Total"
      >
      </el-pagination>
    </div>
    <!-- 新增表单 -->
    <el-dialog title="数据库信息" v-model="FormVisible" width="40%">
      <el-form :model="DBForm" label-position="right" label-width="100px" onsubmit="return false;">
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="编码" prop="DB_CODE">
                <el-input v-model="DBForm.DB_CODE" size="small"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="名称" prop="DB_NAME">
                <el-input v-model="DBForm.DB_NAME" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="用户" prop="DB_USER">
                <el-input v-model="DBForm.DB_USER" size="small"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="密码" prop="DB_PWD">
                <el-input v-model="DBForm.DB_PWD" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="24">
              <el-form-item label="连接" prop="DB_URL">
                <el-input v-model="DBForm.DB_URL" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="24">
              <el-form-item label="驱动类" prop="DB_DRIVER">
                <el-input v-model="DBForm.DB_DRIVER" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="初始连接数" prop="DB_INIT_SIZE">
                <el-input v-model="DBForm.DB_INIT_SIZE" size="small"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="最小连接数" prop="DB_MIN_SIZE">
                <el-input v-model="DBForm.DB_MIN_SIZE" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label-width="0px">
          <el-row style="width: 100%">
            <el-col :span="12">
              <el-form-item label="最大连接数" prop="DB_MAX_SIZE">
                <el-input v-model="DBForm.DB_MAX_SIZE" size="small"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="等待时间[毫秒]" prop="DB_WAIT">
                <el-input v-model="DBForm.DB_WAIT" size="small"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form-item>
        <el-form-item label="生效状态" prop="DB_STATE">
          <el-switch
            active-color="#13ce66"
            inactive-color="#ff4949"
            active-value="Y"
            inactive-value="N"
            v-model="DBForm.DB_STATE"
          >
          </el-switch>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="FormVisible = false" size="small">取 消</el-button>
          <el-button type="primary" @click="onSave" size="small">保 存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
  import { toRefs, reactive, getCurrentInstance, defineComponent, onMounted } from 'vue'
  import { func } from '@e-hit/shared--utils'
  import { JsonStore } from '@e-hit/shared--plugins'

  export default defineComponent({
    setup(props: any, context: any) {
      const { proxy }: any = getCurrentInstance()
      const _this = proxy
      const state = reactive({
        loading: false,
        User: null,
        isSys: 'N',
        sys_group: '',
        tableH: 400,
        formInline: {
          keyword: ''
        },
        DBForm: {
          DB_ID: '',
          DB_NAME: '',
          DB_CODE: '',
          DB_URL: '',
          DB_USER: '',
          DB_PWD: '',
          DB_DRIVER: '',
          DB_INIT_SIZE: '',
          DB_MIN_SIZE: '',
          DB_MAX_SIZE: '',
          DB_WAIT: '',
          DB_STATE: 'Y'
        },
        rules: {
          DB_NAME: [{ required: true, message: '请输入名称', trigger: 'blur' }],
          DB_CODE: [{ required: true, message: '请输入编码', trigger: 'blur' }],
          DB_USER: [{ required: true, message: '请输入用户', trigger: 'blur' }],
          DB_PWD: [{ required: true, message: '请输入密码', trigger: 'blur' }]
        },
        C_Selection: [],
        FormVisible: false,
        ds_db: null,
        DB_Ary: [],
        D_Total: 0,
        PageSize: 5,
        CurPage: 1
      })
      const message = function (msg: any, type: any) {
        _this.$message({
          showClose: true,
          message: msg || '消息',
          type: type || 'success'
        })
      }
      const notify = function (msg: any, type: any) {
        _this.$notify({
          title: '提示',
          message: msg || '消息',
          type: type || 'success'
        })
      }
      const C_SelectionChange = function (selection: any) {
        _this.C_Selection = selection
      }
      const rowClick = function (row: any, event: any, column: any) {}
      const onQuery = function () {
        let _sql = 'SELECT * FROM meta_db WHERE 1=1 '
        let keyword = _this.formInline.keyword
        if (keyword != '') {
          _sql += " AND (DB_CODE LIKE '%" + keyword + "%' OR DB_NAME LIKE '%" + keyword + "%')"
        }
        new JsonStore({
          sql: _sql,
          //dataSource:'default',
          table: 'meta_db',
          key: 'DB_ID',
          pageSize: _this.PageSize,
          error: function (status: any) {},
          success: function (ds: any) {
            //store对象
            _this.ds_db = ds
            _this.DB_Ary = _this.ds_db.root
            _this.D_Total = _this.ds_db.totalCount
            _this.CurPage = ds.page //异步处理分页
          }
        })
      }
      const onAdd = function () {
        _this.FormVisible = true
        for (var k in _this.DBForm) {
          _this.DBForm[k] = ''
        }
      }
      const onSave = function () {
        new Promise((resolve, reject) => {
          const sql =
            "SELECT DB_ID FROM meta_db WHERE DB_ID<>'" +
            _this.DBForm['DB_ID'] +
            "'" +
            " AND DB_CODE='" +
            _this.DBForm['DB_CODE'] +
            "'"
          new JsonStore({
            sql: sql,
            pageSize: '-1',
            success: function (ds: any) {
              //store对象
              if (ds.getCount() > 0) {
                _this.message('编码重复', 'error')
                reject(false)
              } else {
                resolve(true)
              }
            }
          })
        }).then(
          (response) => {
            var DB_ID = _this.DBForm['DB_ID']
            if (DB_ID != '') {
              //编辑
              _this.ds_db.curRecord = _this.ds_db.getRecordByKey(DB_ID)
              for (var k in _this.DBForm) {
                _this.ds_db.curRecord.set(k, _this.DBForm[k])
              }
            } else {
              //新增
              var r = _this.ds_db.getNewRecord()
              for (var k in _this.DBForm) {
                r.set(k, _this.DBForm[k])
              }
              _this.ds_db.add(r)
            }
            _this.ds_db
              .commit()
              .then((response: any) => {
                if (response.success == true) {
                  _this.message(response.message, 'success')
                  _this.FormVisible = false
                  _this.onQuery()
                } else {
                  _this.message(response.message, 'error')
                }
              })
              .catch((err: any) => {
                _this.message('网络异常:' + err, 'error')
              })
          },
          (err) => {
            return false
          }
        )
      }

      const onDel = function (row: any) {
        new Promise((resolve, reject) => {
          _this.$confirm('确定删除？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            callback: function (action: any) {
              if (action == 'confirm') {
                resolve(true)
              } else {
                _this.message('已取消删除', 'error')
                reject(false)
              }
            }
          })
        }).then(
          (res) => {
            const DB_ID = row['DB_ID']
            var sqlAry = ["DELETE FROM meta_db WHERE DB_ID ='" + DB_ID + "'"]
            _this.$func.executeSQL(sqlAry).then((response: any) => {
              _this.message(response.message, 'success')
              _this.onQuery()
            })
          },
          (err) => {
            return false
          }
        )
      }
      const onEdit = function (row: any) {
        _this.FormVisible = true
        for (var k in _this.DBForm) {
          _this.DBForm[k] = ''
          if (row[k]) {
            if (k == 'USER_PWD') {
              var pwdvalue = row[k].replaceAll('"', '')
              _this.DBForm[k] = _this.$util.DecryptB64(pwdvalue).replaceAll('"', '')
            } else {
              _this.DBForm[k] = row[k]
            }
          }
        }
      }
      const SizeChange = function (val: any) {
        //console.log('每页'+val+'条');
        _this.PageSize = val
        var params = { start: 0, pageSize: _this.PageSize }
        _this.ds_db.load(params)
      }
      const CurChange = function (page: any) {
        var params = { start: (page - 1) * _this.PageSize, pageSize: _this.PageSize, page: page }
        _this.ds_db.load(params)
      }

      const Initializer = function () {
        state.User = func.GET_LOGON()
        onQuery()
      }
      onMounted(() => {
        Initializer()
      })
      return {
        ...toRefs(state),
        onSave,
        C_SelectionChange,
        rowClick,
        onQuery,
        onAdd,
        onEdit,
        SizeChange,
        CurChange,
        message,
        notify,
        onDel
      }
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

  .content {
    height: 100%;
    width: 100%;
  }

  .card-box {
    border: 1px solid #dcdfe6;
  }

  .tiptool {
    justify-content: space-between;
    padding-left: 10px;
    padding-right: 10px;
  }

  .tiptool-left {
    position: relative;
    top: -10px;
    background: #ffffff;
    padding-left: 10px;
    padding-right: 10px;
  }

  .tiptool-right {
    position: relative;
    top: -10px;
    background: #ffffff;
    padding-left: 10px;
    padding-right: 10px;
  }

  .card-content {
    position: relative;
    height: 100%;
  }

  .card-empty {
    font-size: 12px;
    display: flex;
    display: inline-flex;
    display: -webkit-flex;
    /* Safari */
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 50px;
    color: #909399;
  }
</style>
