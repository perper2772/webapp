/*
 * @Author: 李开浪 997041674@qq.com
 * @Date: 2024-12-18 14:39:07
 * @LastEditors: actor
 * @LastEditTime: 2025-01-10 15:38:39
 * @FilePath: \webapp\2.kernel\i-editor\src\core\event\incident\input.ts
 * @Description: 输入事件
 */
import { CanvasEvent } from '../CanvasEvent'
/**
 * 处理鼠标输入事件
 *
 * @param evt 鼠标事件对象
 * @param host 画布事件对象
 */
export function input(data: string, host: CanvasEvent) {
  let editor: any = (host as any).editor,
    dataArr = data.split(''),
    length = dataArr.length
  // console.log(99, dataArr, length, host.getIsCompositing())

  // let tt = dataArr.map((item: string) =>{
  //     return {
  //         value: item
  //     }
  // })

  editor.elementList.body.elementList.splice(
    0,
    0,
    ...dataArr.map((item) => {
      return {
        value: item,
      }
    })
  )
  // editor.elementList.body.elementList = {
  //     ...editor.elementList.body.elementList,
  //     ...tt
  // }
  // console.log(99,editor, tt)
  editor.render({
    isInit: true,
    isSetCursor: false,
    isFirstRender: true,
  })
}
