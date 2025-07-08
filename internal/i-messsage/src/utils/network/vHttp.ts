// 导入必要类型和模块
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { Result } from '@e-hit/shared--utils'
import { baseHttp } from '@e-hit/shared--utils'
import { autoResponse } from './autoRequest'

// 定义请求参数类型
type FetchParams = {
  /** 请求方法，默认为 POST */
  method?: 'get' | 'post' | 'put' | 'delete' | 'patch'
  /** 请求 URL 路径 */
  url?: string
  /** 请求参数 */
  params?: Record<string, unknown>
  /** Axios 请求配置 */
  config?: AxiosRequestConfig
}

const apiUrl: string = 'http://192.168.110.91:9000/api'
// 环境判断常量
const isEnvProduction: boolean = process.env.NODE_ENV === 'production'

// 基础 API 地址配置
const BASEAPI: string = isEnvProduction
  ? APP_GLOBAL.CONFIG.MESSAGE_URL // 生产环境使用全局配置
  : apiUrl // 开发环境使用代理路径

// 创建基础 HTTP 实例
const Http = new baseHttp({
  baseURL: BASEAPI,
  autoResponse: autoResponse, // 自动响应处理配置
})

/**
 * 通用请求函数
 * @param params 请求参数对象
 * @returns 包含响应数据的 Promise
 */
export const fetch = <T = unknown>({
  method = 'post',
  url = '',
  params = {},
  config = {},
}: FetchParams): Promise<AxiosResponse<Result<T>>> => {
  // 合并默认配置
  const mergedConfig: AxiosRequestConfig = {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json',
    },
    transformRequest: [(data: unknown) => JSON.stringify(data)],
    ...config,
  }

  // form-data类型 删除序列化
  if (mergedConfig.headers?.['Content-Type'] === 'multipart/form-data') delete mergedConfig.transformRequest

  return Http.request(method, url, params, mergedConfig)
}

export default Http
