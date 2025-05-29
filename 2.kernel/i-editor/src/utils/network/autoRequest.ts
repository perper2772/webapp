/*
 * @Author: actor
 * @Date: 2024-05-31 10:16:09
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-05-31 11:34:16
 * @FilePath: \i-hos-app\project\i-emr\src\utils\network\autoRequest.ts
 * @Description: 接口封装
 */
import { message } from '@e-hit/shared--utils'
import type { AxiosResponse } from 'axios'

/**
 * 后端code异常统一处理
 */
// SUCCESS("KZ0000", "操作成功"),
// FAILED("KZ0001", "操作失败"),
// SYS_FAILED("KZ0002", "系统繁忙,请稍后再试"),
// DATA_EXISTS("KZ0010", "数据已存在"),
// VALIDATE_FAILED("KZ7000", "参数检验失败"),
// UNAUTHORIZED("KZ7777", "暂未登录或token已经过期"),
// UNSIGN("KZ7778", "验证签名失败"),
// VERIFY_FAILED("KZ1000", "验证码有误"),
// VERIFY_EXPIRES("KZ1001", "验证码已过期"),
// SERVICE_FAILED("KZ8000", "业务异常"),
// data_rbac("KZ2000", "您暂无数据访问权限,请联系管理员"),
const errCode: string[] = ['KZ0001', 'KZ0002', 'KZ0010', 'KZ7000', 'KZ7777', 'KZ7778', 'KZ1000', 'KZ1001', 'KZ8000', 'KZ2000']

export const autoResponse = async (response: AxiosResponse): Promise<any> => {
  //返回Blob类型 捕获错误处理
  if (response.config.responseType === 'blob') {
    //如果是json类型进行解析
    if (response.data.type === 'application/json') {
      const reader: FileReader = new FileReader()

      reader.readAsText(response.data, 'utf-8')

      try {
        await new Promise((resolve: (value: unknown) => void, reject: (reason?: any) => void): any => {
          console.log(resolve, reject)
          reader.onload = (): void => {
            let parseData: any = JSON.parse(reader.result as any)

            if (errCode.includes(parseData.code)) {
              // 配置不默认错误提示
              if (!response.config.noPrompt) {
                message(`${parseData.message}`, 'error', response)
              }

              reject()
            }
          }
        })
      } catch {
        return Promise.resolve(null)
      }
    }
    return Promise.resolve(response)
  }

  // 暂未登录或token已经过期 单独处理
  if (errCode.includes(response.data.code)) {
    if (response.data.code === 'KZ7777') {
      // router.push({ name: 'login' });
    }
    // 配置不默认错误提示
    if (!response.config.noPrompt) {
      message(`${response.data.message}`, 'error', response)
    }

    return { data: null, ...response.data }
  }

  if (response.status === 200 || response.status === 201) {
    return Promise.resolve(response.data)
  } else {
    return Promise.reject(response.data)
  }
}
