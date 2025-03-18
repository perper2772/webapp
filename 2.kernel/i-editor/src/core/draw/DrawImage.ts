/*
 * @Author: actor
 * @Date: 2024-10-28 17:24:53
 * @email: 395593455@qq.com
 * @LastEditors: 李开浪 997041674@qq.com
 * @LastEditTime: 2025-03-18 10:24:59
 * @FilePath: \webapp\2.kernel\i-editor\src\core\draw\DrawImage.ts
 * @Description: 绘制图片
 */
import Editor from '../Editor'
export class DrawImage {
  private editor: Editor
  private imageCache: { [key: string]: HTMLImageElement } = {}

  constructor(editor: Editor) {
    this.editor = editor
  }

  /**
   * 渲染图片
   *
   * @param flag 绘制图片的信息
   * @param ctx 哪一个画布
   * @param renderWidth X轴的位置
   * @param renderHeight Y轴的位置
   * @param item 绘制的元素
   */
  public render(flag: any) {
    let { ctx, renderWidth, renderHeight, item } = flag,
      { scale } = this.editor.getSize().getScaleEditorOption(),
      x: number = JSON.parse(JSON.stringify(renderWidth)),
      y: number = JSON.parse(JSON.stringify(renderHeight - item.height * scale!)),
      w: number = JSON.parse(JSON.stringify(item.width)) * scale!,
      h: number = JSON.parse(JSON.stringify(item.height)) * scale!

    const imgSrc: string = item.url!
    let img: HTMLImageElement
    console.log(22222222)
    if (this.imageCache[imgSrc]) {
      img = this.imageCache[imgSrc]
      ctx.drawImage(img, x, y, w, h)
    } else {
      img = new Image()
      img.src = imgSrc
      img.onload = (): void => {
        this.imageCache[imgSrc] = img
        ctx.drawImage(img, x, y, w, h)
      }
    }
  }
}
