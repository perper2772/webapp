<template>
    <div style="height: 100%; width: 100%; padding-left: 10px">
        <!--  头部  -->
        <div ref="search" style="margin-top: 10px">
            <el-form :model="state.pageItemInfo" class="demo-state.ruleForm" :inline="true">
                <el-form-item prop="formName" label="表单名称">
                    <el-input style="width: 180px" v-model="state.pageItemInfo.formName" clearable
                        placeholder="请输入表单名称"></el-input>
                </el-form-item>
                <el-form-item label="生效状态" prop="status">
                    <el-select style="width: 180px" v-model="state.pageItemInfo.status" clearable placeholder="请选择数据源">
                        <el-option label="生效" :value="true" />
                        <el-option label="失效" :value="false" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getTableItemData">搜索</el-button>
                    <el-button type="primary" @click="addData">新增</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div id="orgManage-list-content" style="width: 100%; height: calc(100% - 60px)">
            <el-table :data="state.tableItemData" border default-expand-all row-key="id"
                :height="state.tableHeight + 'px'" highlight-current-row style="margin-bottom: 10px"
                v-loading="state.itemLoading" element-loading-text="加载中" :cell-style="{ 'text-align': 'center' }"
                :header-cell-style="{ 'text-align': 'center' }">
                <el-table-column type="index" width="45" label="序号"></el-table-column>
                <el-table-column prop="formName" label="表单名称" min-width="120" show-overflow-tooltip>
                </el-table-column>
                <el-table-column prop="type" label="业务类型" min-width="220" show-overflow-tooltip></el-table-column>
                <el-table-column prop="sourceName" label="所属数据源" min-width="220"
                    show-overflow-tooltip></el-table-column>
                <el-table-column prop="description" label="描述" min-width="220" show-overflow-tooltip></el-table-column>
                <el-table-column prop="status" label="状态" min-width="220" show-overflow-tooltip>
                    <template #default="scope">
                        <el-tag type="danger" v-if="!scope.row.status">停用</el-tag>
                        <el-tag type="success" v-if="scope.row.status">启用</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="130" fixed="right">
                    <template #default="scope">
                        <el-button @click="edit(scope.row)" link type="warning">修改</el-button>
                        <el-button @click="handleDelete(scope.row)" link type="danger">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination style="margin-top: 5px" v-model:current-page="state.pageItemInfo.pageNum"
                v-model:page-size="state.pageItemInfo.pageSize" background layout="total,sizes,prev, pager, next,jumper"
                :total="state.pageItemInfo.total" @current-change="ChangePage" @size-change="SizeChange" />
        </div>
    </div>
    <dataEdit @UpData="getTableItemData" ref="mappingEditRef"></dataEdit>
</template>

<script setup lang="ts">
import {
    ref,
    reactive,
    onMounted,
    getCurrentInstance,
    onBeforeUnmount,
    nextTick,
    defineAsyncComponent,
    onUnmounted,
} from "vue";
const instance = getCurrentInstance();
const _this = instance?.proxy as any;

const mappingEditRef = ref();
const dataEdit = defineAsyncComponent(() => import("./dataEdit.vue"));

interface dataType {
    id?: number;
    sqlText: string;
    formName: string;
    sourceId: string;
    sourceName?: string;
    type: string;
    description: string;
    status: boolean;
}

const search = ref();
const state = reactive({
    //查询
    pageItemInfo: {
        formName: "",
        type: "",
        status: true as boolean | null,
        pageNum: 1,
        pageSize: 20,
        total: 0,
    },

    //表列表
    tableItemData: [] as dataType[],
    //表列表加载
    itemLoading: false,
    //表列表高度
    tableHeight: 0,
});
const addData = () => {
    mappingEditRef.value.openDetails({ status: true });
};
const edit = (row: any) => {
    mappingEditRef.value.openDetails(row);
};
const handleDelete = (row: any) => {
    _this
        .$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
        })
        .then(() => {
            const url: any = APP_GLOBAL.CONFIG.BASE_URL + "/swiftdp/formsSql/deleteFormsSql";
            _this.$http.requestJSON("post", url, { ids: [row.id] }).then((res: any) => {
                if (res.code == 200) {
                    _this.$message.success("删除成功");
                    getTableItemData();
                } else {
                    _this.$message.error(res.message);
                }
            });
        })
        .catch(() => { });
};
//页码切换
const ChangePage = (pageNum: number) => {
    state.pageItemInfo.pageNum = pageNum;
    getTableItemData();
};
//
const SizeChange = (pageSize: number) => {
    state.pageItemInfo.pageSize = pageSize;
    getTableItemData();
};
//查询表列表
const getTableItemData = () => {
    state.itemLoading = true;
    const url: any = APP_GLOBAL.CONFIG.BASE_URL + "/swiftdp/formsSql/queryFormsSql";
    _this.$http
        .requestJSON("post", url, state.pageItemInfo)
        .then((response: any) => {
            state.itemLoading = false;
            if (response.code == 200) {
                state.tableItemData = response.data.records;
                state.pageItemInfo.total = response.data.total;
            } else {
                _this.$message.error(response.message);
            }
        })
        .catch((err: any) => {
            state.itemLoading = false;
            _this.$message.error(err.data.message || "网络异常");
        });
};
const resize = () => {
    state.tableHeight = window.innerHeight - 130 - search.value.offsetHeight;
};
const Initializer = () => {
    window.addEventListener("resize", resize);
    nextTick(() => {
        resize();
        getTableItemData();
    });
};
//初始化
onUnmounted(() => {
    //
    window.removeEventListener("resize", resize);
});

onMounted(() => {
    Initializer();
});
</script>

<style lang="scss" scoped></style>
