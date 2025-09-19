import qs from 'qs'
import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig, AxiosResponse } from 'axios'

import { useRouter, useRoute } from 'vue-router'
import { GET_TOKEN, GET_TOKEN_KEY } from '../func/storage.ts'
import { tool, func } from '@e-hit/shared--utils'
import { APP_GLOBAL } from '@e-hit/shared--constants'

type Result<T> = {
  code: number
  message: string
  result: T
}

// 导出Request类，可以用来自定义传递配置来创建实例
export class http {
  // axios 实例
  instance: AxiosInstance
  // 基础配置，url和超时时间
  baseConfig: AxiosRequestConfig = {
    baseURL: APP_GLOBAL.CONFIG.SERVER_URL,
    timeout: 60000,
    withCredentials: false,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json',
    },
    transformRequest: [
      function transformRequest(data: any) {
        return JSON.stringify(data)
      },
    ],
  }

  constructor(config: AxiosRequestConfig) {
    // 使用axios.create创建axios实例
    this.instance = axios.create(Object.assign(this.baseConfig, config))
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const TOKEN = GET_TOKEN()
        if (TOKEN) {
          //console.log(config)
          config.headers[GET_TOKEN_KEY()] = TOKEN
          //this.instance.defaults.headers.common[GET_TOKEN_KEY()] = TOKEN
        }
        return config
      },
      (err: any) => {
        // 请求错误，这里可以用全局提示框进行提示
        return Promise.reject(err)
      }
    )

    this.instance.interceptors.response.use(
      (res: AxiosResponse) => {
        if (res.status === 200 || res.status === 201) {
          return Promise.resolve(res.data)
        } else {
          return Promise.reject(res)
        }
      },
      (error: any) => {
        if (error.response && error.response.status) {
          console.log(error.response)
          switch (error.response.status) {
            case 401:
              tool
                .confirm('登录信息失效,请重新登录?')
                .then(() => {
                  func.REMOVE_TOKEN()
                  const router = useRouter()
                  router.replace({ name: 'login' })
                })
                .catch((err: any) => {
                  console.error(error)
                })
              break
            default:
              tool.message(+error.response.status + ':' + error.response.data, 'error')
              throw error
          }
        }
        return Promise.reject(error)
      }
    )
  }

  // 定义请求方法
  public request(method: string, url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse> {
    method = method.toLowerCase()
    switch (method) {
      case 'post':
        return this.post(url, data, config)
      case 'get':
        return this.get(url, config)
      case 'delete':
        return this.delete(url, config)
      case 'put':
        return this.put(url, data, config)
      default:
        return Promise.reject(`不明的 method: ${method}`)
    }
  }
  // 定义请求方法
  public requestJSON(method: string, url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse> {
    method = method.toLowerCase()
    switch (method) {
      case 'post':
        return this.post(url, data, config)
      case 'get':
        return this.get(url, config)
      case 'delete':
        return this.delete(url, config)
      case 'put':
        return this.put(url, data, config)
      default:
        return Promise.reject(`不明的 method: ${method}`)
    }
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
}

// 默认导出http实例
export default new http({})
