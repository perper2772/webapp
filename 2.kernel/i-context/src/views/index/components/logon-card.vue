<template>
  <div class="detail-info">
    <div class="user">
      <div class="name">{{ LOGON['USER.NAME'] }}</div>
      <div class="account">
        <span class="label">账号</span>
        <span>{{ LOGON['USER.CODE'] }}</span>
      </div>
    </div>
    <div class="bottom">
      <div class="organization">
        <div class="icon">
          <v-icon value="main-iconfont#main-zuzhi" @click="targetIcon" />
        </div>
        <div class="name">{{ LOGON['ORG.NAME'] }}</div>
        <div class="coding">
          <span class="label">编码</span>
          <span>{{ LOGON['ORG.CODE'] }}</span>
        </div>
      </div>
      <div class="divider"></div>
      <div class="right">
        <div class="box">
          <div class="icon">
            <v-icon value="main-iconfont#main-keshi" @click="targetIcon" />
          </div>
          <div class="content">
            <div class="name">{{ LOGON['DEP.NAME'] }}</div>
            <div class="coding">
              <span class="label">编码</span>
              <span>{{ LOGON['DEP.CODE'] }}</span>
            </div>
          </div>
        </div>
        <div class="box">
          <div class="icon">
            <v-icon value="main-iconfont#main-jiaose" @click="targetIcon" />
          </div>
          <div class="content">
            <div class="name">{{ LOGON['ROLE.NAME'] }}</div>
            <div class="coding">
              <span class="label">编码</span>
              <span>{{ LOGON['ROLE.CODE'] }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { getCurrentInstance, computed } from 'vue'

  import { useSessionStore } from '@e-hit/shared--stores'
  const { proxy } = getCurrentInstance()

  const props = defineProps({})
  const emits = defineEmits(['resetHeader'])

  const SessionStore = useSessionStore()

  const LOGON = computed(() => SessionStore.GET_LOGON())
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .detail-info {
    .user {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      background: #f3f8ff;
      padding: 10px 0;
      background: url('../../../assets/image/info_bg.png') no-repeat;
      background-size: cover;
      background-position: center center;
      .name {
        font-size: 16px;
        color: #303133;
        font-weight: bold;
      }
      .account {
        margin-top: 5px;
        font-size: 12px;
        color: #606266;
        .label {
          margin-right: 8px;
        }
      }
    }
    .divider {
      width: 1px;
      height: 60px;
      vertical-align: middle;
      position: relative;
      border-left: 1px solid #e4eaf3;
    }
    .bottom {
      display: flex;
      align-items: center;
      padding: 15px;
      .organization {
        display: flex;
        justify-content: center;
        flex-direction: column;
        width: 130px;
        .icon {
          width: 32px;
          height: 32px;
          border-radius: 4px;
          background: #f3f8ff;
          display: flex;
          justify-content: center;
          flex-direction: column;
          align-items: center;
          margin-bottom: 14px;
          .iconfont {
            color: var(--theme-color);
            font-size: 16px;
          }
        }
        .name {
          font-size: 14px;
          color: #303133;
        }

        .coding {
          color: #606266;
          font-size: 12px;
          .label {
            margin-right: 5px;
          }
        }
      }
      .right {
        padding-left: 30px;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 15px;
        .box {
          display: flex;
          align-items: center;
          .icon {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: #f3f8ff;
            display: flex;
            justify-content: center;
            flex-direction: column;
            align-items: center;
            margin-right: 10px;
            .iconfont {
              color: var(--theme-color);
              font-size: 12px;
            }
          }
          .content {
            flex: 1;
          }
          .name {
            font-size: 12px;
            color: #303133;
          }
          .coding {
            color: #606266;
            font-size: 12px;
            .label {
              margin-right: 5px;
            }
          }
        }
      }
    }
  }
</style>
