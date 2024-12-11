<template>
  <div class="content flex-column" style="height: 100%; width: 100%">
    <div style="padding: 2px">
      <v-title text="组件列表" size="12" icon="el#Menu" style="height: 32px">
        <template #right> </template>
      </v-title>
      <div class="v-table-toolbar border-bottom flex-row" style="justify-content: space-between">
        <div>
          <el-radio-group v-model="state.formInline.type" @change="changeType">
            <el-radio value="install">服务组件</el-radio>
            <el-radio value="internal">系统组件</el-radio>
          </el-radio-group>
          <el-input
            v-model="state.formInline.keyword"
            style="width: 200px"
            placeholder="关键字"
            @keyup.enter="onQueryFile"
          ></el-input>
          <el-button type="primary" style="margin-left: 4px" @click="onQueryFile" icon="Search">查询</el-button>
          <el-button type="primary" style="margin-left: 4px" @click="onUploadFile" icon="UploadFilled">上传</el-button>
        </div>
        <div>
          <el-radio-group v-model="state.viewType" @change="changeType">
            <el-radio value="grid">表格</el-radio>
            <el-radio value="card">卡片</el-radio>
          </el-radio-group>
        </div>
      </div>
    </div>
    <div class="flex-column" style="padding: 2px; height: calc(100% - 108px); width: 100%">
      <template v-if="state.viewType == 'grid'">
        <el-table
          :data="state.Bundle_Ary"
          :height="'100%'"
          border
          @selection-change="File_SelectionChange"
          highlight-current-row
          @row-click="clickEvent"
        >
          <el-table-column type="index" width="45" label="序号"></el-table-column>
          <el-table-column prop="SymbolicName" label="名称" width="200" show-overflow-tooltip></el-table-column>
          <el-table-column prop="Version" label="版本" width="100" show-overflow-tooltip></el-table-column>
          <el-table-column prop="Category" label="分类" width="100" show-overflow-tooltip></el-table-column>
          <el-table-column prop="Vendor" label="发行者" width="100" show-overflow-tooltip></el-table-column>
          <el-table-column prop="State" label="状态" width="80" show-overflow-tooltip></el-table-column>
          <el-table-column prop="fileName" label="文件" show-overflow-tooltip></el-table-column>
          <el-table-column label="操作" fixed="right" width="80">
            <template #default="scope">
              <el-button
                v-show="state.formInline.type === 'install'"
                @click="onUninstall(scope.row)"
                plain
                style="color: red"
                icon="SwitchButton"
                >卸载</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-else>
        <el-scrollbar style="width: 100%; height: 100%">
          <VueDraggable
            v-model="state.Bundle_Ary"
            :disabled="state.disabled"
            :animation="150"
            ghostClass="ghost"
            class="bundle-list"
          >
            <v-card
              v-for="item in state.Bundle_Ary"
              @click="clickEvent(item)"
              :key="item.BUNDLE_CODE"
              :id="item.BUNDLE_CODE"
              width="250px"
              height="215px"
              :class="{
                'bundle-card': true,
                'bundle-card-Active': item.State == 'Active',
                'bundle-card-Installed': item.State == 'Installed',
                'bundle-card-Resolved': item.State == 'Resolved',
                'bundle-card-Uninstalled': item.State == 'Uninstalled',
                'bundle-card-Starting': item.State == 'Starting',
                'bundle-card-Stopping': item.State == 'Stopping',
              }"
            >
              <template #header>
                <div
                  :class="{
                    'bundle-header': true,
                    'bundle-state-Active': item.State == 'Active',
                    'bundle-state-Installed': item.State == 'Installed',
                    'bundle-state-Resolved': item.State == 'Resolved',
                    'bundle-state-Uninstalled': item.State == 'Uninstalled',
                    'bundle-state-Starting': item.State == 'Starting',
                    'bundle-state-Stopping': item.State == 'Stopping',
                  }"
                >
                  <div class="bundle-icon">
                    <el-avatar :size="24" :src="state.fileImage"></el-avatar>
                  </div>
                  <el-tooltip :content="item.SymbolicName" placement="bottom">
                    <div class="bundle-name">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.SymbolicName }}</span>
                    </div>
                  </el-tooltip>
                </div>
              </template>
              <div class="flex-column" style="width: 100%; overflow: hidden">
                <v-form>
                  <v-form-item label="BundleState" width="100%" label-width="80px">
                    <el-tooltip :content="item.State" placement="bottom">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.State }}</span>
                    </el-tooltip>
                  </v-form-item>
                  <v-form-item label="FileName" width="100%" label-width="80px">
                    <el-tooltip :content="item.fileName" placement="bottom">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.fileName }}</span>
                    </el-tooltip>
                  </v-form-item>
                  <v-form-item label="Version" width="100%" label-width="80px">
                    <el-tooltip :content="item.Version" placement="bottom">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.Version }}</span>
                    </el-tooltip>
                  </v-form-item>
                  <v-form-item label="Vendor" width="100%" label-width="80px">
                    <el-tooltip :content="item.Vendor" placement="bottom">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.Vendor }}</span>
                    </el-tooltip>
                  </v-form-item>
                  <v-form-item label="Category" width="100%" label-width="80px">
                    <el-tooltip :content="item.Category" placement="bottom">
                      <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ item.Category }}</span>
                    </el-tooltip>
                  </v-form-item>
                </v-form>
              </div>
              <template #footer>
                <div class="flex-row" style="width: 100%; height: 100%; justify-content: flex-end; align-items: center">
                  <el-button
                    v-if="state.formInline.type === 'install'"
                    @click="onUninstall(item)"
                    link
                    style="color: red"
                    icon="SwitchButton"
                  ></el-button>
                </div>
              </template>
            </v-card>
          </VueDraggable>
        </el-scrollbar>
      </template>
    </div>
    <div class="pagination-bar border-top">
      <el-pagination
        background
        @size-change="SizeChange"
        @current-change="CurChange"
        :current-page="state.curPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="state.pageSize"
        layout="total, sizes, prev, pager, next"
        :total="state.total"
      >
      </el-pagination>
    </div>
    <v-window
      v-if="state.File_FormVisible"
      v-model="state.File_FormVisible"
      modal
      :init-height="state.wheight1"
      :init-width="state.wwidth1"
    >
      <template #head>
        <div>组件上传</div>
      </template>
      <div class="flex-column" style="width: 100%; height: 100%">
        <el-scrollbar style="width: 100%; height: calc(100% - 40px); padding: 4px">
          <el-upload
            ref="uploadRef"
            v-model:file-list="state.fileList"
            class="upload-demo"
            :action="state.uploadPath"
            :data="{ type: state.formInline.type }"
            name="files"
            :headers="state.headers"
            multiple
            :auto-upload="false"
            :on-success="handleSuccess"
          >
            <template #trigger>
              <el-button type="primary">选择文件</el-button>
            </template>
          </el-upload>
        </el-scrollbar>
        <div class="flex-row border-bottom" style="justify-content: center; align-items: center; height: 40px; padding: 5px">
          <el-button @click="state.File_FormVisible = false" style="width: 80px">取消</el-button>
          <el-button type="primary" @click="submitUpload" style="width: 80px">上传</el-button>
        </div>
      </div>
    </v-window>
  </div>
</template>

<script setup>
  import { ref, reactive, nextTick, onMounted } from 'vue'
  import { VWindow, VIcon, v-title, VCard, VForm, VFormItem } from '@e-hit/shared--modules'
  import { http, tool, func } from '@e-hit/shared--utils'
  import { VueDraggable } from 'vue-draggable-plus'
  import useTheme from '@e-hit/shared--hooks/src/use-theme'
  const { theme } = useTheme()
  const state = reactive({
    File_FormVisible: false,
    wheight1: '300px',
    wwidth1: '600px',
    fileImage: '/image/file/java2.png',
    viewType: 'card', //grid card
    disabled: false,
    total: 0,
    pageSize: 10,
    curPage: 1,
    formInline: {
      type: 'install',
      keyword: '',
    },
    File_Selection: [],
    Original: [],
    Bundle_Ary: [],
    headers: {
      'Access-Control-Allow-Origin': '*',
      //'Content-Type':'multipart/form-data',
      Authorization: func.GET_TOKEN(),
    },
    uploadPath: APP_GLOBAL.API['BASIS']['bundle-install-upload'],
    fileList: [],
    curItem: null,
  })

  const uploadRef = ref(null)

  const File_SelectionChange = function (selection) {
    state.File_Selection = selection
  }
  const clickEvent = function (row) {
    state.curItem = row
    //console.log(row)
  }

  const onQueryFile = function () {
    const url = APP_GLOBAL.API['BASIS']['bundle-install-files']
    const params = {
      type: state.formInline.type,
      keyword: state.formInline.keyword,
    }
    http
      .request('post', url, params)
      .then((response) => {
        console.log(response)
        state.Original = response
        handleData()
      })
      .catch((err) => {
        console.log(err)
        tool.message('网络异常', 'error')
      })
  }

  const changeType = function (val) {
    onQueryFile()
  }
  const onUploadFile = function (row) {
    state.File_FormVisible = true
    state.fileList = []
  }
  const submitUpload = () => {
    if (uploadRef.value) {
      uploadRef.value.submit()
    }
  }
  const handleSuccess = (response, uploadFile, uploadFiles) => {
    tool.message(response.message, 'success')
    onQueryFile()
  }

  const onUninstall = function (row) {
    //BUNDLE_PATH
    tool
      .confirm('确定卸载?')
      .then(() => {
        let data = [row]
        const url = APP_GLOBAL.API['BASIS']['bundle-install-remove']
        const params = { path: row['filePath'] }
        http
          .request('post', url, params)
          .then((res) => {
            if (res.success == true) {
              tool.message(res.message, 'success')
              onQueryFile()
            } else {
              tool.message(res.message, 'error')
            }
          })
          .catch((err) => {
            console.log(err)
            tool.message('网络异常', 'error')
          })
      })
      .catch((err) => {
        console.log('取消')
      })
  }
  const SizeChange = function (val) {
    state.pageSize = val
    handleData()
  }
  const CurChange = function (page) {
    state.curPage = page
    handleData()
  }
  const pagination = (page, pageSize, array) => {
    var offset = (page - 1) * pageSize
    return offset + pageSize >= array.length ? array.slice(offset, array.length) : array.slice(offset, offset + pageSize)
  }
  const handleData = () => {
    if (state.Original.length > 0) {
      //本地分页
      state.Bundle_Ary = pagination(state.curPage, state.pageSize, state.Original)
      state.total = state.Original.length
    } else {
      state.Bundle_Ary = []
      state.total = 0
    }
  }

  const Initializer = function () {
    window.addEventListener('resize', function () {})
  }
  onMounted(() => {
    nextTick(function () {
      //onQueryFile()
    })
  })
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .content {
    height: 100%;
    width: 100%;
    flex-shrink: 1;
  }
  :deep(.el-radio) {
    margin-right: 8px;
  }
  .bundle-list {
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-content: flex-start;
    height: 100%;
    width: 100%;
  }
  .bundle-card {
    margin-top: 10px;
    margin-left: 10px;
  }

  .bundle-header {
    width: 100%;
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
  }
  .bundle-icon {
    width: 36px;
    height: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    justify-content: center;
    align-content: center;
    align-items: center;
  }
  .bundle-name {
    width: calc(100% - 36px);
    height: 100%;
    font-size: 14px;
    font-weight: 700;
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-content: center;
    align-items: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bundle-state-Active {
    color: #fff;
    background-color: #00dd00;
  }
  .bundle-card-Active {
    border: 1px solid #00dd00;
  }
  .bundle-state-Installed {
    color: #fff;
    background-color: #409eff;
  }
  .bundle-card-Installed {
    border: 1px solid #409eff;
  }
  .bundle-state-Resolved {
    color: #fff;
    background-color: #66ffff;
  }
  .bundle-card-Resolved {
    border: 1px solid #66ffff;
  }
  .bundle-state-Uninstalled {
    color: #fff;
    background-color: #ff0000;
  }
  .bundle-card-Uninstalled {
    border: 1px solid #ff0000;
  }
  .bundle-state-Starting {
    color: #fff;
    background-color: #66ff66;
  }
  .bundle-card-Starting {
    border: 1px solid #66ff66;
  }
  .bundle-state-Stopping {
    color: #fff;
    background-color: #bbff00;
  }
  .bundle-card-Stopping {
    border: 1px solid #bbff00;
  }
  .pagination-bar {
    padding: 2px;
    height: 30px;
    width: 100%;
    display: flex;
    display: inline-flex;
    display: -webkit-flex; /* Safari */
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-content: center;
    align-items: center;
  }
</style>
