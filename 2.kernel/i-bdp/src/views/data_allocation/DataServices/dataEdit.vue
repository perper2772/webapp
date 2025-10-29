<template>
    <VWindow v-model="state.dialogVisible" modal init-width="1080px" top="10vh" :loading="state.loading" footer
        @confirm="submitForm(dataDetailRef)">
        <template #head>
            <div>{{ state.dataDetail.id ? "编辑报表sql" : "新建报表sql" }}</div>
        </template>
        <div class="flex-column" style="width: 100%; height: 100%">
            <el-form :model="state.dataDetail" label-width="120" ref="dataDetailRef" :rules="state.rules">
                <el-form-item label="表单名称" prop="formName">
                    <el-input v-model="state.dataDetail.formName" clearable placeholder="请输入表单名称">
                    </el-input>
                </el-form-item>
                <el-form-item label="所属数据源" prop="sourceId">
                    <el-select v-model="state.dataDetail.sourceId" clearable placeholder="请选择数据源"
                        @change="sourceSelectChanged">
                        <el-option v-for="item in state.businessType" :key="item.id" :label="item.sourceName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="业务类型" prop="type">
                    <el-input v-model="state.dataDetail.type" clearable placeholder="请选择业务类型">
                    </el-input>
                </el-form-item>
                <el-form-item label="描述" prop="description">
                    <el-input v-model="state.dataDetail.description" type="textarea" clearable placeholder="请输入描述">
                    </el-input>
                </el-form-item>
                <el-form-item label="SQL语句" prop="sqlText">
                    <SqlEditor ref="sqleditor" v-model="state.dataDetail.sqlText"
                        @changeTextarea="changeTextarea($event)" />
                </el-form-item>
                <el-form-item label="生效状态" prop="status">
                    <el-switch v-model="state.dataDetail.status" :active-value="true" :inactive-value="false"
                        style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                </el-form-item>
            </el-form>
        </div>
    </VWindow>
</template>

<script setup lang="ts">
import {
    inject,
    ref,
    toRefs,
    reactive,
    getCurrentInstance,
    defineAsyncComponent,
    computed,
    defineComponent,
    nextTick,
    onBeforeMount, // 在组件挂载之前执行的函数
    onMounted,
    onBeforeUpdate, // 在组件修改之前执行的函数
    onUpdated,
    onBeforeUnmount, // 在组件卸载之前执行的函数
    onUnmounted,
    watch,
    defineExpose,
    defineEmits,
} from "vue";
import SqlEditor from './components/sqlEditor.vue'


interface dataDetailS {
    id?: number;
    sqlText: string;
    formName: string;
    sourceId: string;
    sourceName?: string;
    type: string;
    description: string;
    status: boolean;
}
interface BusinessTypeS {
    id: string;
    orgId: number;
    isDeleted: boolean;
    status: number;
    createBy: string;
    createTime: string;
    createDept: string;
    updateBy: string;
    updateTime: string;
    remark: string;
    dbType: string;
    sourceCode: string;
    sourceName: string;
    isSync: boolean;
    dbSchema: string;
    orgCode: string;
    sourceCategory: string;
}

const instance = getCurrentInstance();
const _this = instance?.proxy as any;

const dataDetailRef = ref(null);
const emits = defineEmits(["UpData"]);
const state = reactive({
    dialogVisible: false,
    dataDetail: {} as dataDetailS,
    businessType: [] as BusinessTypeS[],
    rules: {
        formName: [{ required: true, message: "请输入表单名称", trigger: "blur" }],
        sourceId: [{ required: true, message: "请选择数据源", trigger: "blur" }],
        type: [{ required: true, message: "请选择业务类型", trigger: "blur" }],
        sqlText: [{ required: true, message: "请输入SQL语句", trigger: "blur" }],
    },
    loading: false,
});
const changeTextarea = (val: any) => {
    state.dataDetail.sqlText = val
}
const sourceSelectChanged = (val: any) => {
    state.dataDetail.sourceName = state.businessType.find((item: any) => item.id == val)?.sourceName
}
const submitForm = async (formEl: any) => {
    if (!formEl) return;
    await formEl.validate((valid: boolean) => {
        if (valid) {
            state.loading = true;
            const url = state.dataDetail.id
                ? APP_GLOBAL.CONFIG.BASE_URL + '/swiftdp/formsSql/updateFormsSql'
                : APP_GLOBAL.CONFIG.BASE_URL + '/swiftdp/formsSql/saveFormsSql'
            _this.$http
                .requestJSON("post", url, state.dataDetail)
                .then((response: any) => {
                    state.loading = false; //隐藏加载
                    if (response.code == 200) {
                        _this.$message.success(state.dataDetail.id ? "修改成功" : "新增成功");
                        state.dialogVisible = false; //关闭弹窗
                        emits("UpData");
                    } else {
                        _this.$message.error(response.message);
                    }
                })
                .finally(() => {
                    state.loading = false;
                });
        }
    });
};
const getBusinessType = () => {
    const url = APP_GLOBAL.CONFIG.BASE_URL + '/swiftdp/metadata/metadata_source/queryMetadataSourcePage';
    _this.$http
        .requestJSON("post", url, { pageSize: 99999, pageNum: 1 })
        .then((response: any) => {
            if (response.code == 200) {
                state.businessType = response.data.records;
            } else {
                _this.$message.error(response.message);
            }
        })
        .catch((err: any) => {
        })
};
//初始化
const openDetails = (row: any) => {
    getBusinessType()
    state.dataDetail = JSON.parse(JSON.stringify(row));
    state.dialogVisible = true; //显示弹窗
    state.loading = false; //隐藏保存按钮加载
};
defineExpose({
    openDetails, //
});
</script>

<style scoped lang="scss"></style>