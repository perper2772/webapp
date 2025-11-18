<template>
    <div class="kibana">
        <iframe 
            v-if="kibanaUrl" 
            :src="kibanaUrl" 
            frameborder="0" 
            width="100%" 
            height="100%"
            @load="onIFrameLoad"
        ></iframe>
        <div v-else class="loading">
            正在加载Kibana...
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const kibanaUrl = ref("");
const iframeLoaded = ref(false);

// 存储状态但不包含敏感信息
const state = reactive({
    loginInformation: {
        providerType: "basic",
        providerName: "basic",
        currentURL: "http://192.168.110.247:5601/login?next=%2Fapp%2Fhome#/",
    },
});

// 安全地获取认证信息
const authenticate = async () => {
    try {
        // 通过后端API获取临时令牌而不是硬编码凭据
        const response = await fetch('/api/kibana/auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('accessToken')
            },
            credentials: 'include'
        });
        
        if (response.ok) {
            const data = await response.json();
            // 使用后端返回的一次性URL或令牌
            kibanaUrl.value = data.kibanaUrl || "http://192.168.110.247:5601/app/home#/";
        } else {
            console.error("认证失败:", response.status);
            // 认证失败时的降级处理
            kibanaUrl.value = "http://192.168.110.247:5601/app/home#/";
        }
    } catch (error) {
        console.error("无法连接到认证服务:", error);
        // 出错时的降级处理
        kibanaUrl.value = "http://192.168.110.247:5601/app/home#/";
    }
};

// iframe加载完成事件
const onIFrameLoad = () => {
    iframeLoaded.value = true;
};

onMounted(() => {
    authenticate();
});
</script>

<style lang="scss" scoped>
.kibana {
    height: 100%;
    
    .loading {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        font-size: 16px;
        color: #666;
    }
}
</style>