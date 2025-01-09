import type { AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios'
import { AxiosResponse } from 'axios'
export type Result<T> = {
  code: number
  message: string
  result: T
}

export type Response = {
  code: number
  message: string
  data: [] | null
}

export type FilterData = true | false

export interface AutoAxiosRequestConfig extends AxiosRequestConfig {
  autoResponse?: Function
  filterData?: FilterData
}

export interface AutoConfig extends InternalAxiosRequestConfig {
  filterData?: FilterData
  autoResponse?: (data: Function) => void
}

export interface AutoInternalAxiosRequestConfig extends InternalAxiosRequestConfig {
  clearRequest: Boolean
}

export interface ErrorCodes {
  [k: number]: string
}
