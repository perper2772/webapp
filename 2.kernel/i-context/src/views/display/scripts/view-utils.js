export function formatNumber(num) {
  let value = parseFloat(num)
  if (isNum(value)) {
    value = Math.round(value * 10000) / 10000
  }
  return value
}
export function getControlPosition(evt) {
  const clientRect = evt.target.getBoundingClientRect()
  const offsetParent = evt.target.offsetParent
  const offsetParentRect = evt.offsetParent === document.body ? { left: 0, top: 0 } : offsetParent.getBoundingClientRect()
  const x = formatNumber(clientRect.left + offsetParent.scrollLeft - offsetParentRect.left)
  const y = formatNumber(clientRect.top + offsetParent.scrollTop - offsetParentRect.top)
  const w = formatNumber(evt.rect.width)
  const h = formatNumber(evt.rect.height)
  return { x, y, w, h }
}

//获取位置信息
export function getPixelPosition(target) {
  const style = window.getComputedStyle(target, null)
  return {
    x: formatNumber(style.left),
    y: formatNumber(style.top),
    w: formatNumber(style.width),
    h: formatNumber(style.height)
  }
}
export function isNum(num) {
  return !isNaN(parseFloat(num)) && isFinite(num)
}
// 递归查找节点的父节点
export function findParent(nodes, nodeId, key = 'i') {
  let len = nodes.length
  for (let i = 0; i < len; i++) {
    if (nodes[i].children && nodes[i].children.some((child) => child[key] === nodeId)) {
      return nodes[i]
    }
    const parent = findParent(nodes[i].children, nodeId, key)
    if (parent) {
      return parent
    }
  }
  return null
}
export function findChild(nodes, targetValue, key = 'i') {
  let len = nodes.length
  for (let i = 0; i < len; i++) {
    if (nodes[i][key] === targetValue) {
      return nodes[i]
    }
    if (nodes[i].children) {
      const foundNode = findChild(nodes[i].children, targetValue, key)
      if (foundNode) {
        return foundNode
      }
    }
  }
  return null
}
export function findIndex(nodes, targetValue, key = 'i') {
  let len = nodes.length
  for (let i = 0; i < len; i++) {
    if (nodes[i][key] === targetValue) {
      return i
    }
  }
  return null
}

export function getPanel(data, id) {
  for (let i = 0, len = data.length; i < len; i++) {
    if (data[i].i === id) return data[i]
  }
  return null
}

export const calcRectStyle = function (parentRect, panel, _x, _y, _w, _h) {
  const maxX = parentRect.w - panel.rect.w
  const maxW = parentRect.w - panel.rect.x
  let x = parseFloat(_x),
    y = parseFloat(_y),
    w = parseFloat(_w),
    h = parseFloat(_h)
  if (x < 0) x = 0
  if (y < 0) y = 0
  if (x > maxX) x = maxX
  if (w > maxW) w = maxW
  if (isNum(x)) {
    if (panel.x.toString().includes('%')) {
      x = `${formatNumber((x / parentRect.w) * 100)}%`
    } else {
      x = `${formatNumber(x)}px`
    }
  }
  if (isNum(y)) {
    if (panel.y.toString().includes('%')) {
      y = `${formatNumber((y / parentRect.h) * 100)}%`
    } else {
      y = `${formatNumber(y)}px`
    }
  }
  if (isNum(w)) {
    if (panel.w.toString().includes('%')) {
      w = `${formatNumber((w / parentRect.w) * 100)}%`
    } else {
      w = `${w}px`
    }
  }
  if (isNum(h)) {
    if (panel.h.toString().includes('%')) {
      h = `${formatNumber((h / parentRect.h) * 100)}%`
    } else {
      h = `${formatNumber(h)}px`
    }
  }
  return { x, y, w, h }
}

export function move(parentRect, data, panel, x, y) {
  const style = calcRectStyle(parentRect, panel, x, y, undefined, undefined)
  if (typeof x === 'number') panel.x = style.x
  if (typeof y === 'number') panel.y = style.y

  return data
}

export function resize(parentRect, data, panel, w, h) {
  const style = calcRectStyle(parentRect, panel, undefined, undefined, w, h)
  panel.w = style.w
  panel.h = style.h
  return data
}

export function getFirstCollision(data, panel) {
  for (let i = 0, len = data.length; i < len; i++) {
    if (collides(data[i], panel)) return data[i]
  }
}

export function sortPanelsByXY(data) {
  return [].concat(data).sort(function (a, b) {
    if (a.rect.y === b.rect.y && a.rect.x === b.rect.x) {
      return 0
    }
    if (a.rect.y > b.rect.y || (a.rect.y === b.rect.y && a.rect.x > b.rect.x)) {
      return 1
    }
    return -1
  })
}

export function getAllCollisions(data, panel) {
  return data.filter((p) => collides(p, panel))
}

export function collides(l1, l2) {
  if (l1 === l2) return false
  if (l1.rect.x + l1.rect.w <= l2.rect.x) return false // l1 is left of l2
  if (l1.rect.x >= l2.rect.x + l2.rect.w) return false // l1 is right of l2
  if (l1.rect.y + l1.rect.h <= l2.rect.y) return false // l1 is above l2
  if (l1.rect.y >= l2.rect.y + l2.rect.h) return false // l1 is below l2
  return true // boxes overlap
}

export function getStatics(data) {
  return data.filter((l) => l.static)
}
