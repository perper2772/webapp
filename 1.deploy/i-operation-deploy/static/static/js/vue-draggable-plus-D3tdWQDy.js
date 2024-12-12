import {
  ag as t,
  C as e,
  ah as n,
  l as o,
  G as r,
  r as i,
  ai as a,
  a7 as l,
  w as s,
  aj as c,
  o as u,
  n as d,
  ak as h
} from './index-7S2ZxSm-.js'
var f = Object.defineProperty,
  p = Object.getOwnPropertySymbols,
  g = Object.prototype.hasOwnProperty,
  v = Object.prototype.propertyIsEnumerable,
  m = (t, e, n) => (e in t ? f(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (t[e] = n)),
  b = (t, e) => {
    for (var n in e || (e = {})) g.call(e, n) && m(t, n, e[n])
    if (p) for (var n of p(e)) v.call(e, n) && m(t, n, e[n])
    return t
  },
  y = (t, e) => {
    var n = {}
    for (var o in t) g.call(t, o) && e.indexOf(o) < 0 && (n[o] = t[o])
    if (null != t && p) for (var o of p(t)) e.indexOf(o) < 0 && v.call(t, o) && (n[o] = t[o])
    return n
  }
const w = '[vue-draggable-plus]: '
function E(t, e, n) {
  return n >= 0 && n < t.length && t.splice(n, 0, t.splice(e, 1)[0]), t
}
function S(t, e) {
  return Array.isArray(t) && t.splice(e, 1), t
}
function D(t, e, n) {
  return Array.isArray(t) && t.splice(e, 0, n), t
}
function _(t, e, n) {
  const o = t.children[n]
  t.insertBefore(e, o)
}
function T(t) {
  t.parentNode && t.parentNode.removeChild(t)
}
function C(t, e = document) {
  var n
  let o = null
  return (
    (o =
      'function' == typeof (null == e ? void 0 : e.querySelector)
        ? null == (n = null == e ? void 0 : e.querySelector)
          ? void 0
          : n.call(e, t)
        : document.querySelector(t)),
    o ||
      (function (t) {
        console.warn(w + t)
      })(`Element not found: ${t}`),
    o
  )
}
function O(t, e) {
  Object.keys(t).forEach((n) => {
    e(n, t[n])
  })
}
const x = Object.assign
/**!
 * Sortable 1.15.2
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */ function A(t, e) {
  var n = Object.keys(t)
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t)
    e &&
      (o = o.filter(function (e) {
        return Object.getOwnPropertyDescriptor(t, e).enumerable
      })),
      n.push.apply(n, o)
  }
  return n
}
function I(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = null != arguments[e] ? arguments[e] : {}
    e % 2
      ? A(Object(n), !0).forEach(function (e) {
          M(t, e, n[e])
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
        : A(Object(n)).forEach(function (e) {
            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
          })
  }
  return t
}
function N(t) {
  return (N =
    'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
      ? function (t) {
          return typeof t
        }
      : function (t) {
          return t && 'function' == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? 'symbol' : typeof t
        })(t)
}
function M(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : (t[e] = n), t
}
function P() {
  return (
    (P =
      Object.assign ||
      function (t) {
        for (var e = 1; e < arguments.length; e++) {
          var n = arguments[e]
          for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o])
        }
        return t
      }),
    P.apply(this, arguments)
  )
}
function k(t, e) {
  if (null == t) return {}
  var n,
    o,
    r = (function (t, e) {
      if (null == t) return {}
      var n,
        o,
        r = {},
        i = Object.keys(t)
      for (o = 0; o < i.length; o++) (n = i[o]), !(e.indexOf(n) >= 0) && (r[n] = t[n])
      return r
    })(t, e)
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t)
    for (o = 0; o < i.length; o++)
      (n = i[o]), !(e.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(t, n) && (r[n] = t[n])
  }
  return r
}
function X(t) {
  if ('undefined' != typeof window && window.navigator) return !!navigator.userAgent.match(t)
}
var Y = X(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),
  R = X(/Edge/i),
  B = X(/firefox/i),
  j = X(/safari/i) && !X(/chrome/i) && !X(/android/i),
  F = X(/iP(ad|od|hone)/i),
  H = X(/chrome/i) && X(/android/i),
  L = { capture: !1, passive: !1 }
function W(t, e, n) {
  t.addEventListener(e, n, !Y && L)
}
function z(t, e, n) {
  t.removeEventListener(e, n, !Y && L)
}
function V(t, e) {
  if (e) {
    if (('>' === e[0] && (e = e.substring(1)), t))
      try {
        if (t.matches) return t.matches(e)
        if (t.msMatchesSelector) return t.msMatchesSelector(e)
        if (t.webkitMatchesSelector) return t.webkitMatchesSelector(e)
      } catch (n) {
        return !1
      }
    return !1
  }
}
function U(t) {
  return t.host && t !== document && t.host.nodeType ? t.host : t.parentNode
}
function G(t, e, n, o) {
  if (t) {
    n = n || document
    do {
      if ((null != e && ('>' === e[0] ? t.parentNode === n && V(t, e) : V(t, e))) || (o && t === n)) return t
      if (t === n) break
    } while ((t = U(t)))
  }
  return null
}
var q,
  $ = /\s+/g
function J(t, e, n) {
  if (t && e)
    if (t.classList) t.classList[n ? 'add' : 'remove'](e)
    else {
      var o = (' ' + t.className + ' ').replace($, ' ').replace(' ' + e + ' ', ' ')
      t.className = (o + (n ? ' ' + e : '')).replace($, ' ')
    }
}
function Z(t, e, n) {
  var o = t && t.style
  if (o) {
    if (void 0 === n)
      return (
        document.defaultView && document.defaultView.getComputedStyle
          ? (n = document.defaultView.getComputedStyle(t, ''))
          : t.currentStyle && (n = t.currentStyle),
        void 0 === e ? n : n[e]
      )
    !(e in o) && -1 === e.indexOf('webkit') && (e = '-webkit-' + e), (o[e] = n + ('string' == typeof n ? '' : 'px'))
  }
}
function K(t, e) {
  var n = ''
  if ('string' == typeof t) n = t
  else
    do {
      var o = Z(t, 'transform')
      o && 'none' !== o && (n = o + ' ' + n)
    } while (!e && (t = t.parentNode))
  var r = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix
  return r && new r(n)
}
function Q(t, e, n) {
  if (t) {
    var o = t.getElementsByTagName(e),
      r = 0,
      i = o.length
    if (n) for (; r < i; r++) n(o[r], r)
    return o
  }
  return []
}
function tt() {
  return document.scrollingElement || document.documentElement
}
function et(t, e, n, o, r) {
  if (t.getBoundingClientRect || t === window) {
    var i, a, l, s, c, u, d
    if (
      (t !== window && t.parentNode && t !== tt()
        ? ((a = (i = t.getBoundingClientRect()).top), (l = i.left), (s = i.bottom), (c = i.right), (u = i.height), (d = i.width))
        : ((a = 0),
          (l = 0),
          (s = window.innerHeight),
          (c = window.innerWidth),
          (u = window.innerHeight),
          (d = window.innerWidth)),
      (e || n) && t !== window && ((r = r || t.parentNode), !Y))
    )
      do {
        if (r && r.getBoundingClientRect && ('none' !== Z(r, 'transform') || (n && 'static' !== Z(r, 'position')))) {
          var h = r.getBoundingClientRect()
          ;(a -= h.top + parseInt(Z(r, 'border-top-width'))),
            (l -= h.left + parseInt(Z(r, 'border-left-width'))),
            (s = a + i.height),
            (c = l + i.width)
          break
        }
      } while ((r = r.parentNode))
    if (o && t !== window) {
      var f = K(r || t),
        p = f && f.a,
        g = f && f.d
      f && ((s = (a /= g) + (u /= g)), (c = (l /= p) + (d /= p)))
    }
    return { top: a, left: l, bottom: s, right: c, width: d, height: u }
  }
}
function nt(t, e, n) {
  for (var o = lt(t, !0), r = et(t)[e]; o; ) {
    if (!(r >= et(o)[n])) return o
    if (o === tt()) break
    o = lt(o, !1)
  }
  return !1
}
function ot(t, e, n, o) {
  for (var r = 0, i = 0, a = t.children; i < a.length; ) {
    if ('none' !== a[i].style.display && a[i] !== de.ghost && (o || a[i] !== de.dragged) && G(a[i], n.draggable, t, !1)) {
      if (r === e) return a[i]
      r++
    }
    i++
  }
  return null
}
function rt(t, e) {
  for (var n = t.lastElementChild; n && (n === de.ghost || 'none' === Z(n, 'display') || (e && !V(n, e))); )
    n = n.previousElementSibling
  return n || null
}
function it(t, e) {
  var n = 0
  if (!t || !t.parentNode) return -1
  for (; (t = t.previousElementSibling); ) 'TEMPLATE' !== t.nodeName.toUpperCase() && t !== de.clone && (!e || V(t, e)) && n++
  return n
}
function at(t) {
  var e = 0,
    n = 0,
    o = tt()
  if (t)
    do {
      var r = K(t),
        i = r.a,
        a = r.d
      ;(e += t.scrollLeft * i), (n += t.scrollTop * a)
    } while (t !== o && (t = t.parentNode))
  return [e, n]
}
function lt(t, e) {
  if (!t || !t.getBoundingClientRect) return tt()
  var n = t,
    o = !1
  do {
    if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
      var r = Z(n)
      if (
        (n.clientWidth < n.scrollWidth && ('auto' == r.overflowX || 'scroll' == r.overflowX)) ||
        (n.clientHeight < n.scrollHeight && ('auto' == r.overflowY || 'scroll' == r.overflowY))
      ) {
        if (!n.getBoundingClientRect || n === document.body) return tt()
        if (o || e) return n
        o = !0
      }
    }
  } while ((n = n.parentNode))
  return tt()
}
function st(t, e) {
  return (
    Math.round(t.top) === Math.round(e.top) &&
    Math.round(t.left) === Math.round(e.left) &&
    Math.round(t.height) === Math.round(e.height) &&
    Math.round(t.width) === Math.round(e.width)
  )
}
function ct(t, e) {
  return function () {
    if (!q) {
      var n = arguments
      1 === n.length ? t.call(this, n[0]) : t.apply(this, n),
        (q = setTimeout(function () {
          q = void 0
        }, e))
    }
  }
}
function ut(t, e, n) {
  ;(t.scrollLeft += e), (t.scrollTop += n)
}
function dt(t) {
  var e = window.Polymer,
    n = window.jQuery || window.Zepto
  return e && e.dom ? e.dom(t).cloneNode(!0) : n ? n(t).clone(!0)[0] : t.cloneNode(!0)
}
function ht(t, e, n) {
  var o = {}
  return (
    Array.from(t.children).forEach(function (r) {
      var i, a, l, s
      if (G(r, e.draggable, t, !1) && !r.animated && r !== n) {
        var c = et(r)
        ;(o.left = Math.min(null !== (i = o.left) && void 0 !== i ? i : 1 / 0, c.left)),
          (o.top = Math.min(null !== (a = o.top) && void 0 !== a ? a : 1 / 0, c.top)),
          (o.right = Math.max(null !== (l = o.right) && void 0 !== l ? l : -1 / 0, c.right)),
          (o.bottom = Math.max(null !== (s = o.bottom) && void 0 !== s ? s : -1 / 0, c.bottom))
      }
    }),
    (o.width = o.right - o.left),
    (o.height = o.bottom - o.top),
    (o.x = o.left),
    (o.y = o.top),
    o
  )
}
var ft = 'Sortable' + new Date().getTime()
function pt() {
  var t,
    e = []
  return {
    captureAnimationState: function () {
      ;((e = []), this.options.animation) &&
        [].slice.call(this.el.children).forEach(function (t) {
          if ('none' !== Z(t, 'display') && t !== de.ghost) {
            e.push({ target: t, rect: et(t) })
            var n = I({}, e[e.length - 1].rect)
            if (t.thisAnimationDuration) {
              var o = K(t, !0)
              o && ((n.top -= o.f), (n.left -= o.e))
            }
            t.fromRect = n
          }
        })
    },
    addAnimationState: function (t) {
      e.push(t)
    },
    removeAnimationState: function (t) {
      e.splice(
        (function (t, e) {
          for (var n in t) if (t.hasOwnProperty(n)) for (var o in e) if (e.hasOwnProperty(o) && e[o] === t[n][o]) return Number(n)
          return -1
        })(e, { target: t }),
        1
      )
    },
    animateAll: function (n) {
      var o = this
      if (!this.options.animation) return clearTimeout(t), void ('function' == typeof n && n())
      var r = !1,
        i = 0
      e.forEach(function (t) {
        var e = 0,
          n = t.target,
          a = n.fromRect,
          l = et(n),
          s = n.prevFromRect,
          c = n.prevToRect,
          u = t.rect,
          d = K(n, !0)
        d && ((l.top -= d.f), (l.left -= d.e)),
          (n.toRect = l),
          n.thisAnimationDuration &&
            st(s, l) &&
            !st(a, l) &&
            (u.top - l.top) / (u.left - l.left) == (a.top - l.top) / (a.left - l.left) &&
            (e = (function (t, e, n, o) {
              return (
                (Math.sqrt(Math.pow(e.top - t.top, 2) + Math.pow(e.left - t.left, 2)) /
                  Math.sqrt(Math.pow(e.top - n.top, 2) + Math.pow(e.left - n.left, 2))) *
                o.animation
              )
            })(u, s, c, o.options)),
          st(l, a) || ((n.prevFromRect = a), (n.prevToRect = l), e || (e = o.options.animation), o.animate(n, u, l, e)),
          e &&
            ((r = !0),
            (i = Math.max(i, e)),
            clearTimeout(n.animationResetTimer),
            (n.animationResetTimer = setTimeout(function () {
              ;(n.animationTime = 0),
                (n.prevFromRect = null),
                (n.fromRect = null),
                (n.prevToRect = null),
                (n.thisAnimationDuration = null)
            }, e)),
            (n.thisAnimationDuration = e))
      }),
        clearTimeout(t),
        r
          ? (t = setTimeout(function () {
              'function' == typeof n && n()
            }, i))
          : 'function' == typeof n && n(),
        (e = [])
    },
    animate: function (t, e, n, o) {
      if (o) {
        Z(t, 'transition', ''), Z(t, 'transform', '')
        var r = K(this.el),
          i = r && r.a,
          a = r && r.d,
          l = (e.left - n.left) / (i || 1),
          s = (e.top - n.top) / (a || 1)
        ;(t.animatingX = !!l),
          (t.animatingY = !!s),
          Z(t, 'transform', 'translate3d(' + l + 'px,' + s + 'px,0)'),
          (this.forRepaintDummy = (function (t) {
            return t.offsetWidth
          })(t)),
          Z(t, 'transition', 'transform ' + o + 'ms' + (this.options.easing ? ' ' + this.options.easing : '')),
          Z(t, 'transform', 'translate3d(0,0,0)'),
          'number' == typeof t.animated && clearTimeout(t.animated),
          (t.animated = setTimeout(function () {
            Z(t, 'transition', ''), Z(t, 'transform', ''), (t.animated = !1), (t.animatingX = !1), (t.animatingY = !1)
          }, o))
      }
    }
  }
}
var gt = [],
  vt = { initializeByDefault: !0 },
  mt = {
    mount: function (t) {
      for (var e in vt) vt.hasOwnProperty(e) && !(e in t) && (t[e] = vt[e])
      gt.forEach(function (e) {
        if (e.pluginName === t.pluginName) throw 'Sortable: Cannot mount plugin '.concat(t.pluginName, ' more than once')
      }),
        gt.push(t)
    },
    pluginEvent: function (t, e, n) {
      var o = this
      ;(this.eventCanceled = !1),
        (n.cancel = function () {
          o.eventCanceled = !0
        })
      var r = t + 'Global'
      gt.forEach(function (o) {
        e[o.pluginName] &&
          (e[o.pluginName][r] && e[o.pluginName][r](I({ sortable: e }, n)),
          e.options[o.pluginName] && e[o.pluginName][t] && e[o.pluginName][t](I({ sortable: e }, n)))
      })
    },
    initializePlugins: function (t, e, n, o) {
      for (var r in (gt.forEach(function (o) {
        var r = o.pluginName
        if (t.options[r] || o.initializeByDefault) {
          var i = new o(t, e, t.options)
          ;(i.sortable = t), (i.options = t.options), (t[r] = i), P(n, i.defaults)
        }
      }),
      t.options))
        if (t.options.hasOwnProperty(r)) {
          var i = this.modifyOption(t, r, t.options[r])
          void 0 !== i && (t.options[r] = i)
        }
    },
    getEventProperties: function (t, e) {
      var n = {}
      return (
        gt.forEach(function (o) {
          'function' == typeof o.eventProperties && P(n, o.eventProperties.call(e[o.pluginName], t))
        }),
        n
      )
    },
    modifyOption: function (t, e, n) {
      var o
      return (
        gt.forEach(function (r) {
          t[r.pluginName] &&
            r.optionListeners &&
            'function' == typeof r.optionListeners[e] &&
            (o = r.optionListeners[e].call(t[r.pluginName], n))
        }),
        o
      )
    }
  }
var bt = ['evt'],
  yt = function (t, e) {
    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
      o = n.evt,
      r = k(n, bt)
    mt.pluginEvent.bind(de)(
      t,
      e,
      I(
        {
          dragEl: Et,
          parentEl: St,
          ghostEl: Dt,
          rootEl: _t,
          nextEl: Tt,
          lastDownEl: Ct,
          cloneEl: Ot,
          cloneHidden: xt,
          dragStarted: Ht,
          putSortable: kt,
          activeSortable: de.active,
          originalEvent: o,
          oldIndex: At,
          oldDraggableIndex: Nt,
          newIndex: It,
          newDraggableIndex: Mt,
          hideGhostForTarget: le,
          unhideGhostForTarget: se,
          cloneNowHidden: function () {
            xt = !0
          },
          cloneNowShown: function () {
            xt = !1
          },
          dispatchSortableEvent: function (t) {
            wt({ sortable: e, name: t, originalEvent: o })
          }
        },
        r
      )
    )
  }
function wt(t) {
  !(function (t) {
    var e = t.sortable,
      n = t.rootEl,
      o = t.name,
      r = t.targetEl,
      i = t.cloneEl,
      a = t.toEl,
      l = t.fromEl,
      s = t.oldIndex,
      c = t.newIndex,
      u = t.oldDraggableIndex,
      d = t.newDraggableIndex,
      h = t.originalEvent,
      f = t.putSortable,
      p = t.extraEventProperties
    if ((e = e || (n && n[ft]))) {
      var g,
        v = e.options,
        m = 'on' + o.charAt(0).toUpperCase() + o.substr(1)
      !window.CustomEvent || Y || R
        ? (g = document.createEvent('Event')).initEvent(o, !0, !0)
        : (g = new CustomEvent(o, { bubbles: !0, cancelable: !0 })),
        (g.to = a || n),
        (g.from = l || n),
        (g.item = r || n),
        (g.clone = i),
        (g.oldIndex = s),
        (g.newIndex = c),
        (g.oldDraggableIndex = u),
        (g.newDraggableIndex = d),
        (g.originalEvent = h),
        (g.pullMode = f ? f.lastPutMode : void 0)
      var b = I(I({}, p), mt.getEventProperties(o, e))
      for (var y in b) g[y] = b[y]
      n && n.dispatchEvent(g), v[m] && v[m].call(e, g)
    }
  })(
    I(
      {
        putSortable: kt,
        cloneEl: Ot,
        targetEl: Et,
        rootEl: _t,
        oldIndex: At,
        oldDraggableIndex: Nt,
        newIndex: It,
        newDraggableIndex: Mt
      },
      t
    )
  )
}
var Et,
  St,
  Dt,
  _t,
  Tt,
  Ct,
  Ot,
  xt,
  At,
  It,
  Nt,
  Mt,
  Pt,
  kt,
  Xt,
  Yt,
  Rt,
  Bt,
  jt,
  Ft,
  Ht,
  Lt,
  Wt,
  zt,
  Vt,
  Ut = !1,
  Gt = !1,
  qt = [],
  $t = !1,
  Jt = !1,
  Zt = [],
  Kt = !1,
  Qt = [],
  te = 'undefined' != typeof document,
  ee = F,
  ne = R || Y ? 'cssFloat' : 'float',
  oe = te && !H && !F && 'draggable' in document.createElement('div'),
  re = (function () {
    if (te) {
      if (Y) return !1
      var t = document.createElement('x')
      return (t.style.cssText = 'pointer-events:auto'), 'auto' === t.style.pointerEvents
    }
  })(),
  ie = function (t, e) {
    var n = Z(t),
      o =
        parseInt(n.width) -
        parseInt(n.paddingLeft) -
        parseInt(n.paddingRight) -
        parseInt(n.borderLeftWidth) -
        parseInt(n.borderRightWidth),
      r = ot(t, 0, e),
      i = ot(t, 1, e),
      a = r && Z(r),
      l = i && Z(i),
      s = a && parseInt(a.marginLeft) + parseInt(a.marginRight) + et(r).width,
      c = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + et(i).width
    if ('flex' === n.display)
      return 'column' === n.flexDirection || 'column-reverse' === n.flexDirection ? 'vertical' : 'horizontal'
    if ('grid' === n.display) return n.gridTemplateColumns.split(' ').length <= 1 ? 'vertical' : 'horizontal'
    if (r && a.float && 'none' !== a.float) {
      var u = 'left' === a.float ? 'left' : 'right'
      return !i || ('both' !== l.clear && l.clear !== u) ? 'horizontal' : 'vertical'
    }
    return r &&
      ('block' === a.display ||
        'flex' === a.display ||
        'table' === a.display ||
        'grid' === a.display ||
        (s >= o && 'none' === n[ne]) ||
        (i && 'none' === n[ne] && s + c > o))
      ? 'vertical'
      : 'horizontal'
  },
  ae = function (t) {
    function e(t, n) {
      return function (o, r, i, a) {
        var l = o.options.group.name && r.options.group.name && o.options.group.name === r.options.group.name
        if (null == t && (n || l)) return !0
        if (null == t || !1 === t) return !1
        if (n && 'clone' === t) return t
        if ('function' == typeof t) return e(t(o, r, i, a), n)(o, r, i, a)
        var s = (n ? o : r).options.group.name
        return !0 === t || ('string' == typeof t && t === s) || (t.join && t.indexOf(s) > -1)
      }
    }
    var n = {},
      o = t.group
    ;(!o || 'object' != N(o)) && (o = { name: o }),
      (n.name = o.name),
      (n.checkPull = e(o.pull, !0)),
      (n.checkPut = e(o.put)),
      (n.revertClone = o.revertClone),
      (t.group = n)
  },
  le = function () {
    !re && Dt && Z(Dt, 'display', 'none')
  },
  se = function () {
    !re && Dt && Z(Dt, 'display', '')
  }
te &&
  !H &&
  document.addEventListener(
    'click',
    function (t) {
      if (Gt)
        return (
          t.preventDefault(),
          t.stopPropagation && t.stopPropagation(),
          t.stopImmediatePropagation && t.stopImmediatePropagation(),
          (Gt = !1),
          !1
        )
    },
    !0
  )
var ce = function (t) {
    if (Et) {
      var e = (function (t, e) {
        var n
        return (
          qt.some(function (o) {
            var r = o[ft].options.emptyInsertThreshold
            if (r && !rt(o)) {
              var i = et(o),
                a = t >= i.left - r && t <= i.right + r,
                l = e >= i.top - r && e <= i.bottom + r
              if (a && l) return (n = o)
            }
          }),
          n
        )
      })((t = t.touches ? t.touches[0] : t).clientX, t.clientY)
      if (e) {
        var n = {}
        for (var o in t) t.hasOwnProperty(o) && (n[o] = t[o])
        ;(n.target = n.rootEl = e), (n.preventDefault = void 0), (n.stopPropagation = void 0), e[ft]._onDragOver(n)
      }
    }
  },
  ue = function (t) {
    Et && Et.parentNode[ft]._isOutsideThisEl(t.target)
  }
function de(t, e) {
  if (!t || !t.nodeType || 1 !== t.nodeType) throw 'Sortable: `el` must be an HTMLElement, not '.concat({}.toString.call(t))
  ;(this.el = t), (this.options = e = P({}, e)), (t[ft] = this)
  var n = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(t.nodeName) ? '>li' : '>*',
    swapThreshold: 1,
    invertSwap: !1,
    invertedSwapThreshold: null,
    removeCloneOnHide: !0,
    direction: function () {
      return ie(t, this.options)
    },
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    ignore: 'a, img',
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function (t, e) {
      t.setData('Text', e.textContent)
    },
    dropBubble: !1,
    dragoverBubble: !1,
    dataIdAttr: 'data-id',
    delay: 0,
    delayOnTouchOnly: !1,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: !1,
    fallbackClass: 'sortable-fallback',
    fallbackOnBody: !1,
    fallbackTolerance: 0,
    fallbackOffset: { x: 0, y: 0 },
    supportPointer: !1 !== de.supportPointer && 'PointerEvent' in window && !j,
    emptyInsertThreshold: 5
  }
  for (var o in (mt.initializePlugins(this, t, n), n)) !(o in e) && (e[o] = n[o])
  for (var r in (ae(e), this)) '_' === r.charAt(0) && 'function' == typeof this[r] && (this[r] = this[r].bind(this))
  ;(this.nativeDraggable = !e.forceFallback && oe),
    this.nativeDraggable && (this.options.touchStartThreshold = 1),
    e.supportPointer
      ? W(t, 'pointerdown', this._onTapStart)
      : (W(t, 'mousedown', this._onTapStart), W(t, 'touchstart', this._onTapStart)),
    this.nativeDraggable && (W(t, 'dragover', this), W(t, 'dragenter', this)),
    qt.push(this.el),
    e.store && e.store.get && this.sort(e.store.get(this) || []),
    P(this, pt())
}
function he(t, e, n, o, r, i, a, l) {
  var s,
    c,
    u = t[ft],
    d = u.options.onMove
  return (
    !window.CustomEvent || Y || R
      ? (s = document.createEvent('Event')).initEvent('move', !0, !0)
      : (s = new CustomEvent('move', { bubbles: !0, cancelable: !0 })),
    (s.to = e),
    (s.from = t),
    (s.dragged = n),
    (s.draggedRect = o),
    (s.related = r || e),
    (s.relatedRect = i || et(e)),
    (s.willInsertAfter = l),
    (s.originalEvent = a),
    t.dispatchEvent(s),
    d && (c = d.call(u, s, a)),
    c
  )
}
function fe(t) {
  t.draggable = !1
}
function pe() {
  Kt = !1
}
function ge(t) {
  for (var e = t.tagName + t.className + t.src + t.href + t.textContent, n = e.length, o = 0; n--; ) o += e.charCodeAt(n)
  return o.toString(36)
}
function ve(t) {
  return setTimeout(t, 0)
}
function me(t) {
  return clearTimeout(t)
}
;(de.prototype = {
  constructor: de,
  _isOutsideThisEl: function (t) {
    !this.el.contains(t) && t !== this.el && (Lt = null)
  },
  _getDirection: function (t, e) {
    return 'function' == typeof this.options.direction ? this.options.direction.call(this, t, e, Et) : this.options.direction
  },
  _onTapStart: function (t) {
    if (t.cancelable) {
      var e = this,
        n = this.el,
        o = this.options,
        r = o.preventOnFilter,
        i = t.type,
        a = (t.touches && t.touches[0]) || (t.pointerType && 'touch' === t.pointerType && t),
        l = (a || t).target,
        s = (t.target.shadowRoot && ((t.path && t.path[0]) || (t.composedPath && t.composedPath()[0]))) || l,
        c = o.filter
      if (
        ((function (t) {
          Qt.length = 0
          for (var e = t.getElementsByTagName('input'), n = e.length; n--; ) {
            var o = e[n]
            o.checked && Qt.push(o)
          }
        })(n),
        !Et &&
          !((/mousedown|pointerdown/.test(i) && 0 !== t.button) || o.disabled) &&
          !s.isContentEditable &&
          (this.nativeDraggable || !j || !l || 'SELECT' !== l.tagName.toUpperCase()) &&
          !(((l = G(l, o.draggable, n, !1)) && l.animated) || Ct === l))
      ) {
        if (((At = it(l)), (Nt = it(l, o.draggable)), 'function' == typeof c)) {
          if (c.call(this, t, l, this))
            return (
              wt({ sortable: e, rootEl: s, name: 'filter', targetEl: l, toEl: n, fromEl: n }),
              yt('filter', e, { evt: t }),
              void (r && t.cancelable && t.preventDefault())
            )
        } else if (
          c &&
          (c = c.split(',').some(function (o) {
            if ((o = G(s, o.trim(), n, !1)))
              return (
                wt({ sortable: e, rootEl: o, name: 'filter', targetEl: l, fromEl: n, toEl: n }), yt('filter', e, { evt: t }), !0
              )
          }))
        )
          return void (r && t.cancelable && t.preventDefault())
        ;(o.handle && !G(s, o.handle, n, !1)) || this._prepareDragStart(t, a, l)
      }
    }
  },
  _prepareDragStart: function (t, e, n) {
    var o,
      r = this,
      i = r.el,
      a = r.options,
      l = i.ownerDocument
    if (n && !Et && n.parentNode === i) {
      var s = et(n)
      if (
        ((_t = i),
        (St = (Et = n).parentNode),
        (Tt = Et.nextSibling),
        (Ct = n),
        (Pt = a.group),
        (de.dragged = Et),
        (Xt = { target: Et, clientX: (e || t).clientX, clientY: (e || t).clientY }),
        (jt = Xt.clientX - s.left),
        (Ft = Xt.clientY - s.top),
        (this._lastX = (e || t).clientX),
        (this._lastY = (e || t).clientY),
        (Et.style['will-change'] = 'all'),
        (o = function () {
          yt('delayEnded', r, { evt: t }),
            de.eventCanceled
              ? r._onDrop()
              : (r._disableDelayedDragEvents(),
                !B && r.nativeDraggable && (Et.draggable = !0),
                r._triggerDragStart(t, e),
                wt({ sortable: r, name: 'choose', originalEvent: t }),
                J(Et, a.chosenClass, !0))
        }),
        a.ignore.split(',').forEach(function (t) {
          Q(Et, t.trim(), fe)
        }),
        W(l, 'dragover', ce),
        W(l, 'mousemove', ce),
        W(l, 'touchmove', ce),
        W(l, 'mouseup', r._onDrop),
        W(l, 'touchend', r._onDrop),
        W(l, 'touchcancel', r._onDrop),
        B && this.nativeDraggable && ((this.options.touchStartThreshold = 4), (Et.draggable = !0)),
        yt('delayStart', this, { evt: t }),
        !a.delay || (a.delayOnTouchOnly && !e) || (this.nativeDraggable && (R || Y)))
      )
        o()
      else {
        if (de.eventCanceled) return void this._onDrop()
        W(l, 'mouseup', r._disableDelayedDrag),
          W(l, 'touchend', r._disableDelayedDrag),
          W(l, 'touchcancel', r._disableDelayedDrag),
          W(l, 'mousemove', r._delayedDragTouchMoveHandler),
          W(l, 'touchmove', r._delayedDragTouchMoveHandler),
          a.supportPointer && W(l, 'pointermove', r._delayedDragTouchMoveHandler),
          (r._dragStartTimer = setTimeout(o, a.delay))
      }
    }
  },
  _delayedDragTouchMoveHandler: function (t) {
    var e = t.touches ? t.touches[0] : t
    Math.max(Math.abs(e.clientX - this._lastX), Math.abs(e.clientY - this._lastY)) >=
      Math.floor(this.options.touchStartThreshold / ((this.nativeDraggable && window.devicePixelRatio) || 1)) &&
      this._disableDelayedDrag()
  },
  _disableDelayedDrag: function () {
    Et && fe(Et), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents()
  },
  _disableDelayedDragEvents: function () {
    var t = this.el.ownerDocument
    z(t, 'mouseup', this._disableDelayedDrag),
      z(t, 'touchend', this._disableDelayedDrag),
      z(t, 'touchcancel', this._disableDelayedDrag),
      z(t, 'mousemove', this._delayedDragTouchMoveHandler),
      z(t, 'touchmove', this._delayedDragTouchMoveHandler),
      z(t, 'pointermove', this._delayedDragTouchMoveHandler)
  },
  _triggerDragStart: function (t, e) {
    ;(e = e || ('touch' == t.pointerType && t)),
      !this.nativeDraggable || e
        ? this.options.supportPointer
          ? W(document, 'pointermove', this._onTouchMove)
          : W(document, e ? 'touchmove' : 'mousemove', this._onTouchMove)
        : (W(Et, 'dragend', this), W(_t, 'dragstart', this._onDragStart))
    try {
      document.selection
        ? ve(function () {
            document.selection.empty()
          })
        : window.getSelection().removeAllRanges()
    } catch (n) {}
  },
  _dragStarted: function (t, e) {
    if (((Ut = !1), _t && Et)) {
      yt('dragStarted', this, { evt: e }), this.nativeDraggable && W(document, 'dragover', ue)
      var n = this.options
      !t && J(Et, n.dragClass, !1),
        J(Et, n.ghostClass, !0),
        (de.active = this),
        t && this._appendGhost(),
        wt({ sortable: this, name: 'start', originalEvent: e })
    } else this._nulling()
  },
  _emulateDragOver: function () {
    if (Yt) {
      ;(this._lastX = Yt.clientX), (this._lastY = Yt.clientY), le()
      for (
        var t = document.elementFromPoint(Yt.clientX, Yt.clientY), e = t;
        t && t.shadowRoot && (t = t.shadowRoot.elementFromPoint(Yt.clientX, Yt.clientY)) !== e;

      )
        e = t
      if ((Et.parentNode[ft]._isOutsideThisEl(t), e))
        do {
          if (e[ft]) {
            if (
              e[ft]._onDragOver({ clientX: Yt.clientX, clientY: Yt.clientY, target: t, rootEl: e }) &&
              !this.options.dragoverBubble
            )
              break
          }
          t = e
        } while ((e = e.parentNode))
      se()
    }
  },
  _onTouchMove: function (t) {
    if (Xt) {
      var e = this.options,
        n = e.fallbackTolerance,
        o = e.fallbackOffset,
        r = t.touches ? t.touches[0] : t,
        i = Dt && K(Dt, !0),
        a = Dt && i && i.a,
        l = Dt && i && i.d,
        s = ee && Vt && at(Vt),
        c = (r.clientX - Xt.clientX + o.x) / (a || 1) + (s ? s[0] - Zt[0] : 0) / (a || 1),
        u = (r.clientY - Xt.clientY + o.y) / (l || 1) + (s ? s[1] - Zt[1] : 0) / (l || 1)
      if (!de.active && !Ut) {
        if (n && Math.max(Math.abs(r.clientX - this._lastX), Math.abs(r.clientY - this._lastY)) < n) return
        this._onDragStart(t, !0)
      }
      if (Dt) {
        i ? ((i.e += c - (Rt || 0)), (i.f += u - (Bt || 0))) : (i = { a: 1, b: 0, c: 0, d: 1, e: c, f: u })
        var d = 'matrix('.concat(i.a, ',').concat(i.b, ',').concat(i.c, ',').concat(i.d, ',').concat(i.e, ',').concat(i.f, ')')
        Z(Dt, 'webkitTransform', d),
          Z(Dt, 'mozTransform', d),
          Z(Dt, 'msTransform', d),
          Z(Dt, 'transform', d),
          (Rt = c),
          (Bt = u),
          (Yt = r)
      }
      t.cancelable && t.preventDefault()
    }
  },
  _appendGhost: function () {
    if (!Dt) {
      var t = this.options.fallbackOnBody ? document.body : _t,
        e = et(Et, !0, ee, !0, t),
        n = this.options
      if (ee) {
        for (Vt = t; 'static' === Z(Vt, 'position') && 'none' === Z(Vt, 'transform') && Vt !== document; ) Vt = Vt.parentNode
        Vt !== document.body && Vt !== document.documentElement
          ? (Vt === document && (Vt = tt()), (e.top += Vt.scrollTop), (e.left += Vt.scrollLeft))
          : (Vt = tt()),
          (Zt = at(Vt))
      }
      J((Dt = Et.cloneNode(!0)), n.ghostClass, !1),
        J(Dt, n.fallbackClass, !0),
        J(Dt, n.dragClass, !0),
        Z(Dt, 'transition', ''),
        Z(Dt, 'transform', ''),
        Z(Dt, 'box-sizing', 'border-box'),
        Z(Dt, 'margin', 0),
        Z(Dt, 'top', e.top),
        Z(Dt, 'left', e.left),
        Z(Dt, 'width', e.width),
        Z(Dt, 'height', e.height),
        Z(Dt, 'opacity', '0.8'),
        Z(Dt, 'position', ee ? 'absolute' : 'fixed'),
        Z(Dt, 'zIndex', '100000'),
        Z(Dt, 'pointerEvents', 'none'),
        (de.ghost = Dt),
        t.appendChild(Dt),
        Z(Dt, 'transform-origin', (jt / parseInt(Dt.style.width)) * 100 + '% ' + (Ft / parseInt(Dt.style.height)) * 100 + '%')
    }
  },
  _onDragStart: function (t, e) {
    var n = this,
      o = t.dataTransfer,
      r = n.options
    yt('dragStart', this, { evt: t }),
      de.eventCanceled
        ? this._onDrop()
        : (yt('setupClone', this),
          de.eventCanceled ||
            ((Ot = dt(Et)).removeAttribute('id'),
            (Ot.draggable = !1),
            (Ot.style['will-change'] = ''),
            this._hideClone(),
            J(Ot, this.options.chosenClass, !1),
            (de.clone = Ot)),
          (n.cloneId = ve(function () {
            yt('clone', n),
              !de.eventCanceled &&
                (n.options.removeCloneOnHide || _t.insertBefore(Ot, Et), n._hideClone(), wt({ sortable: n, name: 'clone' }))
          })),
          !e && J(Et, r.dragClass, !0),
          e
            ? ((Gt = !0), (n._loopId = setInterval(n._emulateDragOver, 50)))
            : (z(document, 'mouseup', n._onDrop),
              z(document, 'touchend', n._onDrop),
              z(document, 'touchcancel', n._onDrop),
              o && ((o.effectAllowed = 'move'), r.setData && r.setData.call(n, o, Et)),
              W(document, 'drop', n),
              Z(Et, 'transform', 'translateZ(0)')),
          (Ut = !0),
          (n._dragStartId = ve(n._dragStarted.bind(n, e, t))),
          W(document, 'selectstart', n),
          (Ht = !0),
          j && Z(document.body, 'user-select', 'none'))
  },
  _onDragOver: function (t) {
    var e,
      n,
      o,
      r,
      i = this.el,
      a = t.target,
      l = this.options,
      s = l.group,
      c = de.active,
      u = Pt === s,
      d = l.sort,
      h = kt || c,
      f = this,
      p = !1
    if (!Kt) {
      if (
        (void 0 !== t.preventDefault && t.cancelable && t.preventDefault(),
        (a = G(a, l.draggable, i, !0)),
        A('dragOver'),
        de.eventCanceled)
      )
        return p
      if (Et.contains(t.target) || (a.animated && a.animatingX && a.animatingY) || f._ignoreWhileAnimating === a) return M(!1)
      if (
        ((Gt = !1),
        c &&
          !l.disabled &&
          (u
            ? d || (o = St !== _t)
            : kt === this || ((this.lastPutMode = Pt.checkPull(this, c, Et, t)) && s.checkPut(this, c, Et, t))))
      ) {
        if (((r = 'vertical' === this._getDirection(t, a)), (e = et(Et)), A('dragOverValid'), de.eventCanceled)) return p
        if (o)
          return (
            (St = _t),
            N(),
            this._hideClone(),
            A('revert'),
            de.eventCanceled || (Tt ? _t.insertBefore(Et, Tt) : _t.appendChild(Et)),
            M(!0)
          )
        var g = rt(i, l.draggable)
        if (
          !g ||
          ((function (t, e, n) {
            var o = et(rt(n.el, n.options.draggable)),
              r = ht(n.el, n.options, Dt),
              i = 10
            return e
              ? t.clientX > r.right + i || (t.clientY > o.bottom && t.clientX > o.left)
              : t.clientY > r.bottom + i || (t.clientX > o.right && t.clientY > o.top)
          })(t, r, this) &&
            !g.animated)
        ) {
          if (g === Et) return M(!1)
          if ((g && i === t.target && (a = g), a && (n = et(a)), !1 !== he(_t, i, Et, e, a, n, t, !!a)))
            return N(), g && g.nextSibling ? i.insertBefore(Et, g.nextSibling) : i.appendChild(Et), (St = i), P(), M(!0)
        } else if (
          g &&
          (function (t, e, n) {
            var o = et(ot(n.el, 0, n.options, !0)),
              r = ht(n.el, n.options, Dt),
              i = 10
            return e
              ? t.clientX < r.left - i || (t.clientY < o.top && t.clientX < o.right)
              : t.clientY < r.top - i || (t.clientY < o.bottom && t.clientX < o.left)
          })(t, r, this)
        ) {
          var v = ot(i, 0, l, !0)
          if (v === Et) return M(!1)
          if (((n = et((a = v))), !1 !== he(_t, i, Et, e, a, n, t, !1))) return N(), i.insertBefore(Et, v), (St = i), P(), M(!0)
        } else if (a.parentNode === i) {
          n = et(a)
          var m,
            b,
            y,
            w = Et.parentNode !== i,
            E = !(function (t, e, n) {
              var o = n ? t.left : t.top,
                r = n ? t.right : t.bottom,
                i = n ? t.width : t.height,
                a = n ? e.left : e.top,
                l = n ? e.right : e.bottom,
                s = n ? e.width : e.height
              return o === a || r === l || o + i / 2 === a + s / 2
            })((Et.animated && Et.toRect) || e, (a.animated && a.toRect) || n, r),
            S = r ? 'top' : 'left',
            D = nt(a, 'top', 'top') || nt(Et, 'top', 'top'),
            _ = D ? D.scrollTop : void 0
          if (
            (Lt !== a && ((b = n[S]), ($t = !1), (Jt = (!E && l.invertSwap) || w)),
            (m = (function (t, e, n, o, r, i, a, l) {
              var s = o ? t.clientY : t.clientX,
                c = o ? n.height : n.width,
                u = o ? n.top : n.left,
                d = o ? n.bottom : n.right,
                h = !1
              if (!a)
                if (l && zt < c * r) {
                  if ((!$t && (1 === Wt ? s > u + (c * i) / 2 : s < d - (c * i) / 2) && ($t = !0), $t)) h = !0
                  else if (1 === Wt ? s < u + zt : s > d - zt) return -Wt
                } else if (s > u + (c * (1 - r)) / 2 && s < d - (c * (1 - r)) / 2)
                  return (function (t) {
                    return it(Et) < it(t) ? 1 : -1
                  })(e)
              return (h = h || a), h && (s < u + (c * i) / 2 || s > d - (c * i) / 2) ? (s > u + c / 2 ? 1 : -1) : 0
            })(
              t,
              a,
              n,
              r,
              E ? 1 : l.swapThreshold,
              null == l.invertedSwapThreshold ? l.swapThreshold : l.invertedSwapThreshold,
              Jt,
              Lt === a
            )),
            0 !== m)
          ) {
            var T = it(Et)
            do {
              ;(T -= m), (y = St.children[T])
            } while (y && ('none' === Z(y, 'display') || y === Dt))
          }
          if (0 === m || y === a) return M(!1)
          ;(Lt = a), (Wt = m)
          var C = a.nextElementSibling,
            O = !1,
            x = he(_t, i, Et, e, a, n, t, (O = 1 === m))
          if (!1 !== x)
            return (
              (1 === x || -1 === x) && (O = 1 === x),
              (Kt = !0),
              setTimeout(pe, 30),
              N(),
              O && !C ? i.appendChild(Et) : a.parentNode.insertBefore(Et, O ? C : a),
              D && ut(D, 0, _ - D.scrollTop),
              (St = Et.parentNode),
              void 0 !== b && !Jt && (zt = Math.abs(b - et(a)[S])),
              P(),
              M(!0)
            )
        }
        if (i.contains(Et)) return M(!1)
      }
      return !1
    }
    function A(l, s) {
      yt(
        l,
        f,
        I(
          {
            evt: t,
            isOwner: u,
            axis: r ? 'vertical' : 'horizontal',
            revert: o,
            dragRect: e,
            targetRect: n,
            canSort: d,
            fromSortable: h,
            target: a,
            completed: M,
            onMove: function (n, o) {
              return he(_t, i, Et, e, n, et(n), t, o)
            },
            changed: P
          },
          s
        )
      )
    }
    function N() {
      A('dragOverAnimationCapture'), f.captureAnimationState(), f !== h && h.captureAnimationState()
    }
    function M(e) {
      return (
        A('dragOverCompleted', { insertion: e }),
        e &&
          (u ? c._hideClone() : c._showClone(f),
          f !== h && (J(Et, kt ? kt.options.ghostClass : c.options.ghostClass, !1), J(Et, l.ghostClass, !0)),
          kt !== f && f !== de.active ? (kt = f) : f === de.active && kt && (kt = null),
          h === f && (f._ignoreWhileAnimating = a),
          f.animateAll(function () {
            A('dragOverAnimationComplete'), (f._ignoreWhileAnimating = null)
          }),
          f !== h && (h.animateAll(), (h._ignoreWhileAnimating = null))),
        ((a === Et && !Et.animated) || (a === i && !a.animated)) && (Lt = null),
        !l.dragoverBubble && !t.rootEl && a !== document && (Et.parentNode[ft]._isOutsideThisEl(t.target), !e && ce(t)),
        !l.dragoverBubble && t.stopPropagation && t.stopPropagation(),
        (p = !0)
      )
    }
    function P() {
      ;(It = it(Et)),
        (Mt = it(Et, l.draggable)),
        wt({ sortable: f, name: 'change', toEl: i, newIndex: It, newDraggableIndex: Mt, originalEvent: t })
    }
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function () {
    z(document, 'mousemove', this._onTouchMove),
      z(document, 'touchmove', this._onTouchMove),
      z(document, 'pointermove', this._onTouchMove),
      z(document, 'dragover', ce),
      z(document, 'mousemove', ce),
      z(document, 'touchmove', ce)
  },
  _offUpEvents: function () {
    var t = this.el.ownerDocument
    z(t, 'mouseup', this._onDrop),
      z(t, 'touchend', this._onDrop),
      z(t, 'pointerup', this._onDrop),
      z(t, 'touchcancel', this._onDrop),
      z(document, 'selectstart', this)
  },
  _onDrop: function (t) {
    var e = this.el,
      n = this.options
    ;(It = it(Et)),
      (Mt = it(Et, n.draggable)),
      yt('drop', this, { evt: t }),
      (St = Et && Et.parentNode),
      (It = it(Et)),
      (Mt = it(Et, n.draggable)),
      de.eventCanceled ||
        ((Ut = !1),
        (Jt = !1),
        ($t = !1),
        clearInterval(this._loopId),
        clearTimeout(this._dragStartTimer),
        me(this.cloneId),
        me(this._dragStartId),
        this.nativeDraggable && (z(document, 'drop', this), z(e, 'dragstart', this._onDragStart)),
        this._offMoveEvents(),
        this._offUpEvents(),
        j && Z(document.body, 'user-select', ''),
        Z(Et, 'transform', ''),
        t &&
          (Ht && (t.cancelable && t.preventDefault(), !n.dropBubble && t.stopPropagation()),
          Dt && Dt.parentNode && Dt.parentNode.removeChild(Dt),
          (_t === St || (kt && 'clone' !== kt.lastPutMode)) && Ot && Ot.parentNode && Ot.parentNode.removeChild(Ot),
          Et &&
            (this.nativeDraggable && z(Et, 'dragend', this),
            fe(Et),
            (Et.style['will-change'] = ''),
            Ht && !Ut && J(Et, kt ? kt.options.ghostClass : this.options.ghostClass, !1),
            J(Et, this.options.chosenClass, !1),
            wt({ sortable: this, name: 'unchoose', toEl: St, newIndex: null, newDraggableIndex: null, originalEvent: t }),
            _t !== St
              ? (It >= 0 &&
                  (wt({ rootEl: St, name: 'add', toEl: St, fromEl: _t, originalEvent: t }),
                  wt({ sortable: this, name: 'remove', toEl: St, originalEvent: t }),
                  wt({ rootEl: St, name: 'sort', toEl: St, fromEl: _t, originalEvent: t }),
                  wt({ sortable: this, name: 'sort', toEl: St, originalEvent: t })),
                kt && kt.save())
              : It !== At &&
                It >= 0 &&
                (wt({ sortable: this, name: 'update', toEl: St, originalEvent: t }),
                wt({ sortable: this, name: 'sort', toEl: St, originalEvent: t })),
            de.active &&
              ((null == It || -1 === It) && ((It = At), (Mt = Nt)),
              wt({ sortable: this, name: 'end', toEl: St, originalEvent: t }),
              this.save())))),
      this._nulling()
  },
  _nulling: function () {
    yt('nulling', this),
      (_t =
        Et =
        St =
        Dt =
        Tt =
        Ot =
        Ct =
        xt =
        Xt =
        Yt =
        Ht =
        It =
        Mt =
        At =
        Nt =
        Lt =
        Wt =
        kt =
        Pt =
        de.dragged =
        de.ghost =
        de.clone =
        de.active =
          null),
      Qt.forEach(function (t) {
        t.checked = !0
      }),
      (Qt.length = Rt = Bt = 0)
  },
  handleEvent: function (t) {
    switch (t.type) {
      case 'drop':
      case 'dragend':
        this._onDrop(t)
        break
      case 'dragenter':
      case 'dragover':
        Et &&
          (this._onDragOver(t), (e = t).dataTransfer && (e.dataTransfer.dropEffect = 'move'), e.cancelable && e.preventDefault())
        break
      case 'selectstart':
        t.preventDefault()
    }
    var e
  },
  toArray: function () {
    for (var t, e = [], n = this.el.children, o = 0, r = n.length, i = this.options; o < r; o++)
      G((t = n[o]), i.draggable, this.el, !1) && e.push(t.getAttribute(i.dataIdAttr) || ge(t))
    return e
  },
  sort: function (t, e) {
    var n = {},
      o = this.el
    this.toArray().forEach(function (t, e) {
      var r = o.children[e]
      G(r, this.options.draggable, o, !1) && (n[t] = r)
    }, this),
      e && this.captureAnimationState(),
      t.forEach(function (t) {
        n[t] && (o.removeChild(n[t]), o.appendChild(n[t]))
      }),
      e && this.animateAll()
  },
  save: function () {
    var t = this.options.store
    t && t.set && t.set(this)
  },
  closest: function (t, e) {
    return G(t, e || this.options.draggable, this.el, !1)
  },
  option: function (t, e) {
    var n = this.options
    if (void 0 === e) return n[t]
    var o = mt.modifyOption(this, t, e)
    ;(n[t] = void 0 !== o ? o : e), 'group' === t && ae(n)
  },
  destroy: function () {
    yt('destroy', this)
    var t = this.el
    ;(t[ft] = null),
      z(t, 'mousedown', this._onTapStart),
      z(t, 'touchstart', this._onTapStart),
      z(t, 'pointerdown', this._onTapStart),
      this.nativeDraggable && (z(t, 'dragover', this), z(t, 'dragenter', this)),
      Array.prototype.forEach.call(t.querySelectorAll('[draggable]'), function (t) {
        t.removeAttribute('draggable')
      }),
      this._onDrop(),
      this._disableDelayedDragEvents(),
      qt.splice(qt.indexOf(this.el), 1),
      (this.el = t = null)
  },
  _hideClone: function () {
    if (!xt) {
      if ((yt('hideClone', this), de.eventCanceled)) return
      Z(Ot, 'display', 'none'), this.options.removeCloneOnHide && Ot.parentNode && Ot.parentNode.removeChild(Ot), (xt = !0)
    }
  },
  _showClone: function (t) {
    if ('clone' === t.lastPutMode) {
      if (xt) {
        if ((yt('showClone', this), de.eventCanceled)) return
        Et.parentNode != _t || this.options.group.revertClone
          ? Tt
            ? _t.insertBefore(Ot, Tt)
            : _t.appendChild(Ot)
          : _t.insertBefore(Ot, Et),
          this.options.group.revertClone && this.animate(Et, Ot),
          Z(Ot, 'display', ''),
          (xt = !1)
      }
    } else this._hideClone()
  }
}),
  te &&
    W(document, 'touchmove', function (t) {
      ;(de.active || Ut) && t.cancelable && t.preventDefault()
    }),
  (de.utils = {
    on: W,
    off: z,
    css: Z,
    find: Q,
    is: function (t, e) {
      return !!G(t, e, t, !1)
    },
    extend: function (t, e) {
      if (t && e) for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
      return t
    },
    throttle: ct,
    closest: G,
    toggleClass: J,
    clone: dt,
    index: it,
    nextTick: ve,
    cancelNextTick: me,
    detectDirection: ie,
    getChild: ot
  }),
  (de.get = function (t) {
    return t[ft]
  }),
  (de.mount = function () {
    for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n]
    e[0].constructor === Array && (e = e[0]),
      e.forEach(function (t) {
        if (!t.prototype || !t.prototype.constructor)
          throw 'Sortable: Mounted plugin must be a constructor function, not '.concat({}.toString.call(t))
        t.utils && (de.utils = I(I({}, de.utils), t.utils)), mt.mount(t)
      })
  }),
  (de.create = function (t, e) {
    return new de(t, e)
  }),
  (de.version = '1.15.2')
var be,
  ye,
  we,
  Ee,
  Se,
  De,
  _e = [],
  Te = !1
function Ce() {
  _e.forEach(function (t) {
    clearInterval(t.pid)
  }),
    (_e = [])
}
function Oe() {
  clearInterval(De)
}
var xe = ct(function (t, e, n, o) {
    if (e.scroll) {
      var r,
        i = (t.touches ? t.touches[0] : t).clientX,
        a = (t.touches ? t.touches[0] : t).clientY,
        l = e.scrollSensitivity,
        s = e.scrollSpeed,
        c = tt(),
        u = !1
      ye !== n && ((ye = n), Ce(), (be = e.scroll), (r = e.scrollFn), !0 === be && (be = lt(n, !0)))
      var d = 0,
        h = be
      do {
        var f = h,
          p = et(f),
          g = p.top,
          v = p.bottom,
          m = p.left,
          b = p.right,
          y = p.width,
          w = p.height,
          E = void 0,
          S = void 0,
          D = f.scrollWidth,
          _ = f.scrollHeight,
          T = Z(f),
          C = f.scrollLeft,
          O = f.scrollTop
        f === c
          ? ((E = y < D && ('auto' === T.overflowX || 'scroll' === T.overflowX || 'visible' === T.overflowX)),
            (S = w < _ && ('auto' === T.overflowY || 'scroll' === T.overflowY || 'visible' === T.overflowY)))
          : ((E = y < D && ('auto' === T.overflowX || 'scroll' === T.overflowX)),
            (S = w < _ && ('auto' === T.overflowY || 'scroll' === T.overflowY)))
        var x = E && (Math.abs(b - i) <= l && C + y < D) - (Math.abs(m - i) <= l && !!C),
          A = S && (Math.abs(v - a) <= l && O + w < _) - (Math.abs(g - a) <= l && !!O)
        if (!_e[d]) for (var I = 0; I <= d; I++) _e[I] || (_e[I] = {})
        ;(_e[d].vx != x || _e[d].vy != A || _e[d].el !== f) &&
          ((_e[d].el = f),
          (_e[d].vx = x),
          (_e[d].vy = A),
          clearInterval(_e[d].pid),
          (0 != x || 0 != A) &&
            ((u = !0),
            (_e[d].pid = setInterval(
              function () {
                o && 0 === this.layer && de.active._onTouchMove(Se)
                var e = _e[this.layer].vy ? _e[this.layer].vy * s : 0,
                  n = _e[this.layer].vx ? _e[this.layer].vx * s : 0
                ;('function' == typeof r && 'continue' !== r.call(de.dragged.parentNode[ft], n, e, t, Se, _e[this.layer].el)) ||
                  ut(_e[this.layer].el, n, e)
              }.bind({ layer: d }),
              24
            )))),
          d++
      } while (e.bubbleScroll && h !== c && (h = lt(h, !1)))
      Te = u
    }
  }, 30),
  Ae = function (t) {
    var e = t.originalEvent,
      n = t.putSortable,
      o = t.dragEl,
      r = t.activeSortable,
      i = t.dispatchSortableEvent,
      a = t.hideGhostForTarget,
      l = t.unhideGhostForTarget
    if (e) {
      var s = n || r
      a()
      var c = e.changedTouches && e.changedTouches.length ? e.changedTouches[0] : e,
        u = document.elementFromPoint(c.clientX, c.clientY)
      l(), s && !s.el.contains(u) && (i('spill'), this.onSpill({ dragEl: o, putSortable: n }))
    }
  }
function Ie() {}
function Ne() {}
function Me(t) {
  return null == t ? t : JSON.parse(JSON.stringify(t))
}
;(Ie.prototype = {
  startIndex: null,
  dragStart: function (t) {
    var e = t.oldDraggableIndex
    this.startIndex = e
  },
  onSpill: function (t) {
    var e = t.dragEl,
      n = t.putSortable
    this.sortable.captureAnimationState(), n && n.captureAnimationState()
    var o = ot(this.sortable.el, this.startIndex, this.options)
    o ? this.sortable.el.insertBefore(e, o) : this.sortable.el.appendChild(e), this.sortable.animateAll(), n && n.animateAll()
  },
  drop: Ae
}),
  P(Ie, { pluginName: 'revertOnSpill' }),
  (Ne.prototype = {
    onSpill: function (t) {
      var e = t.dragEl,
        n = t.putSortable || this.sortable
      n.captureAnimationState(), e.parentNode && e.parentNode.removeChild(e), n.animateAll()
    },
    drop: Ae
  }),
  P(Ne, { pluginName: 'removeOnSpill' }),
  de.mount(
    new (function () {
      function t() {
        for (var t in ((this.defaults = {
          scroll: !0,
          forceAutoScrollFallback: !1,
          scrollSensitivity: 30,
          scrollSpeed: 10,
          bubbleScroll: !0
        }),
        this))
          '_' === t.charAt(0) && 'function' == typeof this[t] && (this[t] = this[t].bind(this))
      }
      return (
        (t.prototype = {
          dragStarted: function (t) {
            var e = t.originalEvent
            this.sortable.nativeDraggable
              ? W(document, 'dragover', this._handleAutoScroll)
              : this.options.supportPointer
                ? W(document, 'pointermove', this._handleFallbackAutoScroll)
                : e.touches
                  ? W(document, 'touchmove', this._handleFallbackAutoScroll)
                  : W(document, 'mousemove', this._handleFallbackAutoScroll)
          },
          dragOverCompleted: function (t) {
            var e = t.originalEvent
            !this.options.dragOverBubble && !e.rootEl && this._handleAutoScroll(e)
          },
          drop: function () {
            this.sortable.nativeDraggable
              ? z(document, 'dragover', this._handleAutoScroll)
              : (z(document, 'pointermove', this._handleFallbackAutoScroll),
                z(document, 'touchmove', this._handleFallbackAutoScroll),
                z(document, 'mousemove', this._handleFallbackAutoScroll)),
              Oe(),
              Ce(),
              clearTimeout(q),
              (q = void 0)
          },
          nulling: function () {
            ;(Se = ye = be = Te = De = we = Ee = null), (_e.length = 0)
          },
          _handleFallbackAutoScroll: function (t) {
            this._handleAutoScroll(t, !0)
          },
          _handleAutoScroll: function (t, e) {
            var n = this,
              o = (t.touches ? t.touches[0] : t).clientX,
              r = (t.touches ? t.touches[0] : t).clientY,
              i = document.elementFromPoint(o, r)
            if (((Se = t), e || this.options.forceAutoScrollFallback || R || Y || j)) {
              xe(t, this.options, i, e)
              var a = lt(i, !0)
              Te &&
                (!De || o !== we || r !== Ee) &&
                (De && Oe(),
                (De = setInterval(function () {
                  var i = lt(document.elementFromPoint(o, r), !0)
                  i !== a && ((a = i), Ce()), xe(t, n.options, i, e)
                }, 10)),
                (we = o),
                (Ee = r))
            } else {
              if (!this.options.bubbleScroll || lt(i, !0) === tt()) return void Ce()
              xe(t, this.options, lt(i, !1), !1)
            }
          }
        }),
        P(t, { pluginName: 'scroll', initializeByDefault: !0 })
      )
    })()
  ),
  de.mount(Ne, Ie)
let Pe = null,
  ke = null
function Xe(t = null, e = null) {
  ;(Pe = t), (ke = e)
}
const Ye = Symbol('cloneElement')
function Re(...t) {
  var e, n
  const r = null == (e = l()) ? void 0 : e.proxy
  let i = null
  const a = t[0]
  let [, f, p] = t
  Array.isArray(o(f)) || ((p = f), (f = null))
  let g = null
  const { immediate: v = !0, clone: m = Me, customUpdate: A } = null != (n = o(p)) ? n : {}
  const I = {
    onUpdate: function (t) {
      if (A) return void A(t)
      const { from: e, item: n, oldIndex: r, newIndex: i } = t
      if ((T(n), _(e, n, r), h(f))) {
        const t = [...o(f)]
        f.value = E(t, r, i)
      } else E(o(f), r, i)
    },
    onStart: function (t) {
      var e
      const { from: n, oldIndex: r, item: a } = t
      i = Array.from(n.childNodes)
      const l = o(null == (e = o(f)) ? void 0 : e[r]),
        s = m(l)
      Xe(l, s), (a[Ye] = s)
    },
    onAdd: function (t) {
      const e = t.item[Ye]
      if (
        !(function (t) {
          return void 0 === t
        })(e)
      ) {
        if ((T(t.item), h(f))) {
          const n = [...o(f)]
          return void (f.value = D(n, t.newDraggableIndex, e))
        }
        D(o(f), t.newDraggableIndex, e)
      }
    },
    onRemove: function (t) {
      const { from: e, item: n, oldIndex: r, oldDraggableIndex: i, pullMode: a, clone: l } = t
      if ((_(e, n, r), 'clone' !== a))
        if (h(f)) {
          const t = [...o(f)]
          f.value = S(t, i)
        } else S(o(f), i)
      else T(l)
    },
    onEnd: function (t) {
      const { newIndex: e, oldIndex: n, from: o, to: r } = t
      let a = null
      const l = e === n && o === r
      try {
        if (l) {
          let t = null
          null == i ||
            i.some((e, n) => {
              if (t && (null == i ? void 0 : i.length) !== r.childNodes.length) return o.insertBefore(t, e.nextSibling), !0
              const a = r.childNodes[n]
              t = null == r ? void 0 : r.replaceChild(e, a)
            })
        }
      } catch (s) {
        a = s
      } finally {
        i = null
      }
      d(() => {
        if ((Xe(), a)) throw a
      })
    }
  }
  function N(t) {
    const e = o(a)
    return (
      t ||
        (t = (function (t) {
          return 'string' == typeof t
        })(e)
          ? C(e, null == r ? void 0 : r.$el)
          : e),
      t &&
        !(function (t) {
          return t instanceof HTMLElement
        })(t) &&
        (t = t.$el),
      t ||
        (function (t) {
          console.error(w + t)
        })('Root element not found'),
      t
    )
  }
  function M() {
    var t
    const e = null != (t = o(p)) ? t : {},
      n = y(e, ['immediate', 'clone'])
    return (
      O(n, (t, e) => {
        ;(function (t) {
          return 111 === t.charCodeAt(0) && 110 === t.charCodeAt(1) && (t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97)
        })(t) && (n[t] = (t, ...n) => (x(t, { data: Pe, clonedData: ke }), e(t, ...n)))
      }),
      (function (t, e) {
        const n = b({}, t)
        return (
          Object.keys(e).forEach((o) => {
            n[o]
              ? (n[o] = (function (t, e, n = null) {
                  return function (...o) {
                    return t.apply(n, o), e.apply(n, o)
                  }
                })(t[o], e[o]))
              : (n[o] = e[o])
          }),
          n
        )
      })(null === f ? {} : I, n)
    )
  }
  const P = (t) => {
    ;(t = N(t)), g && k.destroy(), (g = new de(t, M()))
  }
  s(
    () => p,
    () => {
      g &&
        O(M(), (t, e) => {
          null == g || g.option(t, e)
        })
    },
    { deep: !0 }
  )
  const k = {
    option: (t, e) => (null == g ? void 0 : g.option(t, e)),
    destroy: () => {
      null == g || g.destroy(), (g = null)
    },
    save: () => (null == g ? void 0 : g.save()),
    toArray: () => (null == g ? void 0 : g.toArray()),
    closest: (...t) => (null == g ? void 0 : g.closest(...t))
  }
  return (
    (function (t) {
      l() ? u(t) : d(t)
    })(() => {
      v && P()
    }),
    (function (t) {
      l() && c(t)
    })(k.destroy),
    b(
      {
        start: P,
        pause: () => (null == k ? void 0 : k.option('disabled', !0)),
        resume: () => (null == k ? void 0 : k.option('disabled', !1))
      },
      k
    )
  )
}
const Be = ['update', 'start', 'add', 'remove', 'choose', 'unchoose', 'end', 'sort', 'filter', 'clone', 'move', 'change'],
  je = t({
    name: 'VueDraggable',
    model: { prop: 'modelValue', event: 'update:modelValue' },
    props: [
      'clone',
      'animation',
      'ghostClass',
      'group',
      'sort',
      'disabled',
      'store',
      'handle',
      'draggable',
      'swapThreshold',
      'invertSwap',
      'invertedSwapThreshold',
      'removeCloneOnHide',
      'direction',
      'chosenClass',
      'dragClass',
      'ignore',
      'filter',
      'preventOnFilter',
      'easing',
      'setData',
      'dropBubble',
      'dragoverBubble',
      'dataIdAttr',
      'delay',
      'delayOnTouchOnly',
      'touchStartThreshold',
      'forceFallback',
      'fallbackClass',
      'fallbackOnBody',
      'fallbackTolerance',
      'fallbackOffset',
      'supportPointer',
      'emptyInsertThreshold',
      'scroll',
      'forceAutoScrollFallback',
      'scrollSensitivity',
      'scrollSpeed',
      'bubbleScroll',
      'modelValue',
      'tag',
      'target',
      'customUpdate',
      ...Be.map((t) => `on${t.replace(/^\S/, (t) => t.toUpperCase())}`)
    ],
    emits: ['update:modelValue', ...Be],
    setup(t, { slots: l, emit: s, expose: c, attrs: u }) {
      const d = Be.reduce((t, e) => ((t[`on${e.replace(/^\S/, (t) => t.toUpperCase())}`] = (...t) => s(e, ...t)), t), {}),
        h = e(() => {
          const e = n(t),
            r = y(e, ['modelValue']),
            i = Object.entries(r).reduce((t, [e, n]) => {
              const r = o(n)
              return void 0 !== r && (t[e] = r), t
            }, {})
          return b(
            b({}, d),
            (function (t) {
              return Object.keys(t).reduce(
                (e, n) => (
                  void 0 !== t[n] &&
                    (e[
                      (function (t) {
                        return t.replace(/-(\w)/g, (t, e) => (e ? e.toUpperCase() : ''))
                      })(n)
                    ] = t[n]),
                  e
                ),
                {}
              )
            })(b(b({}, u), i))
          )
        }),
        f = e({ get: () => t.modelValue, set: (t) => s('update:modelValue', t) }),
        p = r(),
        g = i(Re(t.target || p, f, h))
      return (
        c(g),
        () => {
          var e
          return a(t.tag || 'div', { ref: p }, null == (e = null == l ? void 0 : l.default) ? void 0 : e.call(l, g))
        }
      )
    }
  })
export { je as l }
