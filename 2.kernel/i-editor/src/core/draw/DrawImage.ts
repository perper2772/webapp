/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: actor
 * @LastEditTime: 2025-01-06 13:01:09
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawImage.ts
 * @Description: 绘制图片
 */
export class DrawImage {
  constructor() {}

  // 渲染图片
  public render(flag: any) {
    // ctx: 绘制的画布
    // renderWidth： x轴的位置
    // renderHeight: y轴绘制的位置
    // item: 绘制的元素

    let { ctx, renderWidth, renderHeight, item } = flag,
      x: number = JSON.parse(JSON.stringify(renderWidth)),
      y: number = JSON.parse(JSON.stringify(renderHeight - item.height)),
      w: number = JSON.parse(JSON.stringify(item.width)),
      h: number = JSON.parse(JSON.stringify(item.height))

    const img: HTMLImageElement = new Image()
    img.src = item.url!
    img.onload = (): void => ctx.drawImage(img, x, y, w, h)
  }
}
