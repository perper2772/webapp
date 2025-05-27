/*
 * @Author: actor
 * @Date: 2024-02-04 17:24:28
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2024-03-29 14:22:15
 * @FilePath: \i-hos-app\shared\emr\src\utils\eventBus.ts
 * @Description: 事件总线
 */
import mitt from 'mitt'
const Bus = mitt<any>()
export default Bus
// 发布一个事件
//   Bus.emit('foo', { a: 'b' })
// 订阅一个具体的事件
//   Bus.on('foo', (e) => console.log('foo', e))
// 订阅所有事件
//   Bus.on('*', (type, e) => console.log(type, e))
// 取消订阅同名事件
//   Bus.off('foo') // unlisten
// 取消所有事件
//   Bus.all.clear()
