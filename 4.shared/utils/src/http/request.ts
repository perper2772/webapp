import qs from 'qs'
import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'

import { GET_TOKEN, GET_TOKEN_KEY } from '../func/storage.ts'
import { ElMessage } from 'element-plus'
// import { APP_GLOBAL } from "@v-model/shared--constants";

type Result<T> = {
  code: number
  message: string
  result: T
}

type FilterData = true | false

interface AutoAxiosRequestConfig extends AxiosRequestConfig {
  autoResponse?: Function
  filterData?: FilterData
}

// 导出Request类，可以用来自定义传递配置来创建实例
export class http {
  // axios 实例
  instance: AxiosInstance
  // 基础配置，url和超时时间
  baseConfig: AutoAxiosRequestConfig = {
    baseURL: '/',
    timeout: 60000,
    withCredentials: false,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    transformRequest: [
      function transformRequest(data, headers) {
        return qs.stringify(data)
      },
    ],
    filterData: true, // 自定义是否只返回 data 数据结构
  }

  constructor(config: AutoAxiosRequestConfig) {
    // console.log(`this.baseConfig->`, this.baseConfig, 'config', config)
    // console.log(`Object.assign(this.baseConfig, config)`, Object.assign(this.baseConfig, config))

    // 使用axios.create创建axios实例
    this.instance = axios.create(Object.assign(this.baseConfig, config))

    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const TOKEN = GET_TOKEN()

        config.headers[GET_TOKEN_KEY()] = TOKEN || ''
        return config
      },
      (error: any) => {
        // 请求错误，这里可以用全局提示框进行提示
        return Promise.reject(error)
      }
    )

    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        // 使用系统实例化时自定义返回数据格式方法
        if (config.autoResponse) return config.autoResponse(response)

        // 默认返回过滤数据只返回 data 数据结构
        return Object.assign(this.baseConfig, config) ? Promise.resolve(response.data) : Promise.resolve(response)
      },
      (error: AxiosError) => {
        // console.log(error, 'init-error')
        // 这里用来处理http常见错误，进行全局提示
        const errorMsg = {
          // 400: '请求错误',
          // 401: '未授权，请重新登录',
          // 403: '拒绝访问',
          // 404: '请求资源未找到',
          // 408: '请求超时',
          // 500: '服务器错误',
          // 501: '服务未实现',
          // 502: '网络错误',
          // 503: '服务不可用',
          // 504: '网络超时',
          // 505: 'HTTP版本不受支持'
        }

        const message = error.response.data.message || error.response.data.msg //|| errorMsg[error?.response?.status] || `${error.message}`
        // 这里错误消息可以使用全局弹框展示出来
        // 比如element plus 可以使用 ElMessage

        // 这里是AxiosError类型，所以一般我们只reject我们需要的响应即可
        if (message) {
          ElMessage({
            type: 'error',
            message: `${message}`,
            duration: 5000,
          })
        }
        //token失效,重定向到登录平台
        if (error.response.status === 401) {
          //重定向到SSO平台地址
          let redirectUrl = encodeURIComponent(location.href.split('?')[0])
          window.location = APP_GLOBAL.CONFIG.SSO_URL + '?client=' + APP_GLOBAL.CONFIG.APP_ID + '&redirectUrl=' + redirectUrl
        }
        // return error.response
        return Promise.reject(error)
      }
    )
  }

  public get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<Result<T>>> {
    return this.instance.get(url, config)
  }

  public post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<Result<T>>> {
    return this.instance.post(url, data, config)
  }

  public put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<Result<T>>> {
    return this.instance.put(url, data, config)
  }

  public delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<Result<T>>> {
    return this.instance.delete(url, config)
  }

  public requestJSON<T = any>(method: string, url: string, data: any, config = {}): Promise<AxiosResponse<Result<T>>> {
    method = method.toLowerCase()
    const jsonConfig = {
      baseURL: APP_GLOBAL.CONFIG.BASE_URL,
      timeout: 60000,
      withCredentials: false,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      //配置axios参数序列化,把中括号等特殊字符序列化
      paramsSerializer: (params: any) => qs.stringify(params, { indices: false }),
      //默认请求参数转换对象转json
      transformRequest: [
        (data: any, headers: any) => {
          return data
        },
        ...axios.defaults.transformRequest,
      ],
    }
    return this.request(method, url, data, { ...jsonConfig, ...config })
  }

  /**
   * 替换 URL 路径中的变量，例如 /rest/users/{id}，其中 {id} 替换为 params.id 的值
   *
   * @param {String} url    URL 例如 /rest/users/{id}，如果没有占位的变量，则原样返回
   * @param {Json}   params Json 对象
   * @return {String} 返回替换变量后的 URL
   */
  public formatUrl = function (url: string, params: any) {
    if (!params) {
      return url
    }

    // 查找 {{、}}、或者 {name}，然后进行替换
    // m 是正则中捕获的组 $0，即匹配的整个子串
    // n 是正则中捕获的组 $1，即 () 中的内容
    // function($0, $1, $2, ...)
    return url.replace(/\{\{|\}\}|\{(\w+)\}/g, function (m, n) {
      if (m === '{{') {
        return '{'
      }
      if (m === '}}') {
        return '}'
      }

      return params[n]
    })
  }

  public requestBob = function (method: string, url: string, data: any, config = {}) {
    method = method.toLowerCase()
    const jsonConfig = {
      baseURL: APP_GLOBAL.CONFIG.BASE_URL,
      timeout: 60000,
      withCredentials: false,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/octet-stream',
      },
      responseType: 'blob', //这里是声明期望返回的数据类型，为blob
    }
    return this.request(method, url, data, { ...jsonConfig, ...config })
  }
  // 上传文件
  public requestFile = function (method: string, url: string, data: any, config = {}) {
    method = method.toLowerCase()
    const jsonConfig = {
      baseURL: APP_GLOBAL.CONFIG.BASE_URL,
      timeout: 60000,
      withCredentials: false,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'multipart/form-data',
      },
      transformRequest: [
        function transformRequest(data: any, headers: any) {
          return data
        },
      ],
    }
    return this.request(method, url, data, { ...jsonConfig, ...config })
  }

  public request(method: string, url: string, data: any, config = {}) {
    method = method.toLowerCase()
    // console.log(`request->thisrequest->this`, this)
    switch (method) {
      case 'post':
        return this.post(url, data, config)
      case 'get':
        return this.get(url, { ...config, params: data })
      case 'delete':
        return this.delete(url, { params: data })
      case 'put':
        return this.put(url, data, config)
      default:
        console.log(`不明的 method: ${method}`)
        return false
    }
  }
}

// 默认导出http实例
export default http
