/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2025-04-08 16:07:34
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-04-08 16:46:13
 * @FilePath: \webapp\2.kernel\i-editor\src\utils\callingInterface.ts
 * @Description: 接口调用
 */
//引入接口
import { queryDataElementTree } from '../api/eventAttribute'

import { Metadata } from '../dataset/constant/ElasticArea'

export const getInterfaceData = () => {
  queryDataElementTree().then((res: any) => {
    Object.assign(Metadata, res.data)
  })
}
