import { http } from '@e-hit/shared--utils'

// 根据条件获取表单
export const getDynamicFormsMetadataPage = (params: any) => {
  return http.requestJSON('post', '/origin/swiftdp/dynamicMetadata/getDynamicFormsMetadataPage', params)
}

// 批量保存组件
export const dynamicMetadataSaveComponentsBatch = (params: any) => {
  return http.requestJSON('post', '/origin/swiftdp/dynamicMetadata/saveComponentsBatch', params)
}

// 批量保存组件
export const getDynamicComponentsMetadataPage = (params: any, baseUrl: string) => {
  return http.requestJSON('post', `${baseUrl}/origin/swiftdp/dynamicMetadata/getDynamicComponentsMetadataPage`, params)
}
