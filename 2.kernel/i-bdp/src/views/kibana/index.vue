<template>
    <div class="kibana">
        <div class="kibana-dw">
            <iframe v-if="state.condition" src="http://192.168.110.91:5601/app/discover#/" frameborder="0" width="100%"
                height="100%"></iframe>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, toRefs, watch, onMounted, onUnmounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const state = reactive({
    loginInformation: {
        providerType: "basic",
        providerName: "basic",
        currentURL: "http://192.168.110.247:5601/login?next=%2Fapp%2Fhome#/",
        params: { username: "elastic", password: "elastic" },
    },
    condition: false,
    sid: "Fe26.2**af14a2c424c42c77f4a6dac2a991bc98e0d7d81afdc1ddbec49af005ade613cc*GC_0vMb0cO2EbSaVq8fh5Q*kGmJiEhiv4I8bhK2-YoJldFDdn0-H-CRUhDX77XUE4gL3rBmuwTuFehI7AgYMVNzd246I31-h44XXvPgcZ5oEZ1e-kL3Ms80sNU2z3MCEK7z0Ge77GrFCBzENBR4ZL-l7g7Rm2tUrdYhPflRwXHyntthfRDkMz2Jrk2glMzrlhGIKA7DTBXwsURRcGfK56b8ljVRyL8-yvSAJeML8P3IkYkFE5DEahXJLSzkTmX72ZaAcaZJHThvoEYeki4ojt0s**104f095cf9edbd2d7ae8d4f9ed57ef98c061d8d554fd359a749f920633426b68*LH7V8ES_Sq6IChoB-6PpQFKKyQ0kwerhvhMR5WX4ekI"
});
//登录
const login = () => {
    // 将 state.sid 存在 http://192.168.110.247:5601 的 cookie 中
    // document.cookie = `sid=${state.sid}`;
    // document.cookie = `sid=${state.sid}; domain=192.168.110.247; path=/;`;
    // window.location.href = "http://192.168.110.247:5601/login?next=%2Fapp%2Fhome#/";
    //倒计时
    state.condition = true;

    // setTimeout(() => {
    // }, 200);

    // 登录 接口
    // fetch("/internal/security/login", {
    //     method: "POST",
    //     headers: {
    //         "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(state.loginInformation),
    // })
    // .then((res) => res.json())
    // .then((res) => {
    //     console.log(res);
    //     if (res.message === "Successfully logged out") {
    //     }
    // });
};
onMounted(() => {
    login();
});
</script>

<style lang="scss" scoped>
.kibana {
    height: 100%;
    position: relative;

    .kibana-dw {
        position: absolute;
        top: -50px;
        left:0;
        right: 0;
        bottom: 0;
    }
}
</style>