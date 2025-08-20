// 导入必要类型和模块
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import { http } from '@e-hit/shared--utils'

// 定义 Result 类型
type Result<T> = {
  code: number
  message: string
  data: T
}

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
/**
 * 统一请求方法
 * @param method 请求方法
 * @param url 请求地址
 * @param params 请求参数
 * @param config Axios 配置
 * @returns Promise<Result>
 */
export const fetch = <T = unknown>({
  method = 'post',
  url = '',
  params = {},
  config = {},
}: FetchParams): Promise<AxiosResponse<Result<T>>> => {
  return http.requestJSON(method, window.APP_GLOBAL.CONFIG.BASE_URL + url, params, config)
}
