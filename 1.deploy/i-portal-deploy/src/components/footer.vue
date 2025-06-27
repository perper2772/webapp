<template>
  <div>
    <div class="footer">
      <div style="display: flex">
        <div style="margin-right: 2rem">
          <img
            style="width: 5.6rem; height: 3.4rem; margin-top: 1.25rem"
            src="/image/logo/hos_down.png"
            class="logoImg"
            alt="Vue logo"
          />
          <img
            style="width: 6.5rem; height: 1.8rem; margin-top: 1.6rem"
            src="/image/logo/footer_logo.png"
            class="logoImg"
            alt="Vue logo"
          />
        </div>
        <div class="lxwm">
          <div>联系我们</div>
          <div>电话：0311-83078784</div>
          <div>传真：0311-83078784</div>
          <div>邮箱：kezhuokeji@hbkzdz.com</div>
          <div>地址：石家庄市石家庄科技中心2号楼24层</div>
          <div>研发：成都市吉泰路566号莱普敦中心3栋</div>
        </div>
      </div>
      <!-- <div class="lxwm">
        <div>科卓产品</div>
        <div class="tab" @click="handleToUrl('internetSolution')">互联网+解决方案</div>
        <div class="tab" @click="handleToUrl('smartHospital')">智慧医院解决方案</div>
        <div class="tab" @click="handleToUrl('medicalCommunity')">医共体解决方案</div>
        <div class="tab" @click="handleToUrl('regionalMedicaltreatment')">区域医疗解决方案</div>
      </div> -->
      <div class="lxwm">
        <div>技术支持</div>
        <div class="tab" @click="handleToUrl('aboutUs')">意见反馈</div>
        <div class="tab" @click="handleToUrl('aboutUs')">联系客服</div>
        <div class="tab" @click="handleToUrl('aboutUs')">意见反馈</div>
      </div>
      <div class="lxwm">
        <div>加入我们</div>
        <div class="tab" @click="handleToUrl('joinUs')">招聘职位</div>
        <div class="tab" @click="handleToUrl('joinUs')">投递简历</div>
      </div>
      <div class="lxwm">
        <div>关注我们</div>
        <div>
          <img style="width: 5rem; height: 5rem" src="/image/logo/qr_code.png" />
        </div>
      </div>
    </div>
    <div class="footerBotom">河北科卓电子科技有限公司 丨网络经营许可证 丨冀ICP备1231231231号-1丨 科卓科技版权所有</div>
  </div>
</template>

<script setup>
  import {
    getCurrentInstance,
    defineEmits,
    reactive,
    ref,
    computed,
    watch,
    defineExpose,
    onBeforeMount,
    onBeforeUpdate,
    onMounted,
    onUpdated,
    onUnmounted,
    defineProps,
    nextTick,
  } from 'vue'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const state = reactive({})
  const handleToUrl = (url) => {
    _this.$router.push({ name: url, query: {} })
  }

  onMounted(() => {})

  const handleOrg = (e) => {
    _this.$emit('child-event', e)
  }
</script>
<style scoped>
  .footer {
    background-color: #10151f;
    /* height: 17.3rem; */
    padding: 2.9rem 22.3rem 1.5rem 22.3rem;
    display: flex;
    justify-content: space-between;
  }
  .lxwm {
    color: #f9f9f9;
    border-left: 0.0625rem solid rgba(151, 151, 151, 0.5);
    padding-left: 1rem;
  }
  .lxwm > div {
    font-size: 0.7rem;
    margin-bottom: 0.9rem;
    font-weight: 400;
  }
  .lxwm > div:first-child {
    font-size: 0.8rem;
    margin-bottom: 1.4rem;
    font-weight: 500;
  }
  .footerBotom {
    background-color: #10151f;
    color: #f9f9f9;
    text-align: center;
    border-top: 0.0625rem solid rgba(151, 151, 151, 0.5);
    padding: 1.1rem;
    font-size: 0.7rem;
  }

  .tab:hover {
    color: #198cfe;
    cursor: pointer;
  }
  .logoImg {
    display: block;
    margin: auto;
  }
</style>
