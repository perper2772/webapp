<template>
  <div class="overlay" id="overlay" v-if="dialogVisible">
    <div class="popup" id="popup">
      <img :src="state.userType == 'doc' ? '/image/icon/doc_left.png' : '/image/icon/user_left.png'" alt="" class="left-img" />
      <img src="/image/icon/close.png" alt="" class="close-img" @click="closePopup" />
      <div class="login-right-box">
        <div class="welcom">
          <span>欢迎使用</span>
          <label class="switch">
            <input type="checkbox" />
            <span class="slider" id="slider" @click="handleUserType" :userName="state.userType == 'doc' ? '医生' : '患者'">
              <span :class="state.userType !== 'doc' ? 'none-words-o' : 'none-words-t'">{{
                state.userType !== 'doc' ? '医生' : '患者'
              }}</span>
            </span>
          </label>
        </div>
        <div class="title">全民健康档案信息平台</div>
        <div v-if="state.userType == 'doc'" class="doc-input">
          <el-input
            class="login_input account-user"
            type="text"
            v-model="state.form.USER_CODE"
            placeholder="请输入账号"
            size="large"
          >
            <template #prefix>
              <img src="/image/icon/user_icon.png" alt="" class="input-icon" />
            </template>
            <!-- <template #append>   @change="getName" @keyup.enter.prevent="getName" v-focus="state.foucs === 1"
                            <span style="font-weight: 600">{{ state.USER_Name }}</span>
                        </template> -->
          </el-input>
          <el-input
            class="login_input password"
            type="text"
            v-model="state.form.USER_PWD"
            clearable
            placeholder="请输入密码"
            size="large"
          >
            <template #prefix>
              <img src="/image/icon/psw_icon.png" alt="" class="input-icon" />
            </template>
            <!-- @change="handlePsw" @keyup.enter.prevent="handlePsw"
                        v-focus="state.foucs === 2" -->
          </el-input>
        </div>
        <div v-else-if="state.userType == 'user'" class="doc-input">
          <el-input
            class="login_input account-user"
            type="text"
            v-model="state.form.USER_CODE"
            placeholder="请输入身份证号"
            size="large"
          >
            <template #prefix>
              <img src="/image/icon/user_icon.png" alt="" class="input-icon" />
            </template>
            <!-- <template #append>   @change="getName" @keyup.enter.prevent="getName" v-focus="state.foucs === 1"
                            <span style="font-weight: 600">{{ state.USER_Name }}</span>
                        </template> -->
          </el-input>
        </div>
        <el-button type="primary" class="login-btn" @click="handleLogin">确认登录</el-button>
        <div class="down-tips">
          登录即同意
          <span class="handle-color">用户协议</span>
          和
          <span class="handle-color">隐私政策</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  import { reactive, computed, ref, onMounted, getCurrentInstance } from 'vue'
  const { proxy } = getCurrentInstance()
  const _this = proxy
  const emits = defineEmits(['update:modelValue'])
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
  })

  const state = reactive({
    userType: 'doc',
    form: { USER_CODE: '', USER_PWD: '' },
  })

  //计算属性
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
      emits('update:modelValue', val)
    },
  })

  //   关闭弹窗
  const closePopup = () => {
    document.getElementById('home').style.overflow = 'hidden scroll'
    dialogVisible.value = false
  }
  const handleUserType = () => {
    state.userType = state.userType == 'doc' ? 'user' : 'doc'
  }
  const handleLogin = () => {}

  onMounted(() => {
    document.getElementById('home').style.overflow = 'hidden'
  })
</script>
<style scoped lang="scss">
  .overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.5);
    // display: none;
    // justify-content: center;
    align-items: center;
  }

  .popup {
    background-color: #fff;
    border-radius: 20px;
    width: 48rem;
    height: 28rem;
    margin: 10rem auto;
    /* 设置背景图片 */
    background-image: url('/image/icon/doc_bg.png');
    /* 设置背景图片的宽度和高度 */
    background-size: 48rem 28rem;
    position: relative;
    display: flex;

    .left-img {
      width: 22.8rem;
      height: 28rem;
    }

    .close-img {
      width: 1.4rem;
      height: 1.4rem;
      position: absolute;
      top: 1.4rem;
      right: 1.4rem;
    }

    .login-right-box {
      display: inline-block;
      color: #334d7a;
      padding: 2.9rem;

      .switch {
        position: relative;
        display: inline-block;
        width: 5.6rem;
        height: 1.7rem;
        border: 1px solid #334d7a;
        border-radius: 5px;
        margin-left: 1.2rem;
        margin-bottom: -0.2rem;
      }

      .switch input {
        display: none;
      }

      .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0);
        color: #334d7a;
        transition: 0.4s;
        font-size: 0.9rem;
        top: 0.15rem;
      }

      .slider::before {
        position: absolute;
        content: attr(userName);
        color: #fff;
        height: 1.65rem;
        width: 2.8rem;
        border-radius: 5px;
        left: 0;
        bottom: 0;
        background-color: #334d7a;
        transition: 0.1s;
        padding: 0.15rem 0.4rem;
      }

      .none-words-o {
        display: inline-block;
        position: absolute;
        top: 0rem;
        left: 0.5rem;
      }

      .none-words-t {
        display: inline-block;
        position: absolute;
        top: 0rem;
        right: 0.5rem;
      }

      input:checked + .slider {
        background-color: rgba(0, 0, 0, 0);
      }

      input:checked + .slider:before {
        transform: translateX(2.8rem);
      }

      .slider.round {
        border-radius: 30px;
      }

      .slider.round:before {
        border-radius: 50%;
      }

      .welcom {
        font-size: 1.6rem;
        font-weight: 600;
      }

      .title {
        font-size: 1.4rem;
        margin: 0.5rem 0 1.6rem;
      }

      .login-btn {
        background-color: #334d7a;
        border: 1px solid #334d7a;
        font-size: 1.1rem;
        width: 19.4rem;
        height: 3rem;
        margin: 1.5rem 0 1.8rem;
      }

      .login-btn:hover {
        background-color: #334d7aed;
      }

      .down-tips {
        color: #909399;
        text-align: center;
      }

      .handle-color {
        color: #334d7a;
      }

      .login_input {
        background-repeat: no-repeat;
        background-size: 12px;
        background-position: 10px center;
        background-color: #f5f7fa;
        margin-bottom: 20px;
        border-radius: 4px;
        padding: 4px;

        :deep(.el-input-group__append) {
          box-shadow: none;
        }
      }

      :deep(.el-input__wrapper) {
        padding: 0.5rem;
        border-radius: 10px;
      }

      .input-icon {
        width: 1rem;
        height: 1rem;
      }
    }
  }
</style>
