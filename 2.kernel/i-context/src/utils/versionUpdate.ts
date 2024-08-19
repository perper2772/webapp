import axios from 'axios'
import { ElMessageBox } from 'element-plus'
import { ref } from 'vue'

import { removeLoadEvent } from '../views/index/index'
import { baseHttp } from '@e-hci/shared--installs'

// 只是在生产环境才请求
const { VITE_BASE_ENV } = import.meta.env

// 线上资源更新
const getConfig = () => {
  // const url = `${window.location.href.substring(0, window.location.href.indexOf('/#/'))}/config.json`
  return new Promise((resolve) => {
    axios
      .get(`./config.json`, {
        params: {
          _t: new Date().getTime(),
        },
      })
      .then((res) => {
        resolve(res.data)
      })
  })
}

const handlerCancel = ref<Boolean>(false)

// 获取版本更新资源数据
async function isNewVersion() {
  if (VITE_BASE_ENV !== 'production') return

  const config: any = await getConfig()
  let newVersion = config?.version || ''
  let oldVersion = sessionStorage.getItem('version')
  let isUpdated = oldVersion && oldVersion !== newVersion

  // 当首次进入时没有版本信息先缓存版本信息后续好匹配对比
  if (!oldVersion) sessionStorage.setItem('version', newVersion)

  if (newVersion && isUpdated && !handlerCancel.value) {
    ElMessageBox.confirm('当前有最新版本，是否更新? 如当前不更新，可完成当前操作后刷新页面获取最新版本!', '版本更新提示', {
      confirmButtonText: '更新',
      cancelButtonText: '取消',
      type: 'Warning',
      closeOnClickModal: false,
    })
      .then(() => {
        console.log('资源已更新', newVersion)
        console.log('旧版本号：', oldVersion)
        // 手动更新取消系统注销弹框
        removeLoadEvent()
        sessionStorage.setItem('version', newVersion)
        window.location.reload()
      })
      .catch(() => {
        console.log('取消更新')
        handlerCancel.value = true
      })
  }
  return isUpdated
}

// 手动更新资源
async function updateAsync() {
  if (VITE_BASE_ENV !== 'production') return

  const config: any = await getConfig()

  let newVersion = config.version
  let oldVersion = sessionStorage.getItem('version')
  if (newVersion && newVersion !== oldVersion) {
    sessionStorage.setItem('version', newVersion)
    // window.location.reload()
  }
}

export { isNewVersion, updateAsync }
