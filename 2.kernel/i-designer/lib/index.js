'use strict'
var require$$0 = require('vue'),
  elementPlus = require('element-plus'),
  lodash = require('lodash')
function _interopDefaultLegacy(e) {
  return e && typeof e == 'object' && 'default' in e ? e : { default: e }
}
var require$$0__default = _interopDefaultLegacy(require$$0),
  index$2 = ''
function _extends$1() {
  return (
    (_extends$1 =
      Object.assign ||
      function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var o = arguments[t]
          for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (e[i] = o[i])
        }
        return e
      }),
    _extends$1.apply(this, arguments)
  )
}
var KEYCODE_ENTER = 13,
  KEYCODE_TAB = 9,
  KEYCODE_BACKSPACE = 8,
  KEYCODE_Y = 89,
  KEYCODE_Z = 90,
  KEYCODE_M = 77,
  KEYCODE_PARENS = 57,
  KEYCODE_BRACKETS = 219,
  KEYCODE_QUOTE = 222,
  KEYCODE_BACK_QUOTE = 192,
  KEYCODE_ESCAPE = 27,
  HISTORY_LIMIT = 100,
  HISTORY_TIME_GAP = 3e3,
  isWindows = typeof window != 'undefined' && navigator && /Win/i.test(navigator.platform),
  isMacLike = typeof window != 'undefined' && navigator && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform),
  PrismEditor = require$$0.defineComponent({
    props: {
      lineNumbers: { type: Boolean, default: !1 },
      autoStyleLineNumbers: { type: Boolean, default: !0 },
      readonly: { type: Boolean, default: !1 },
      modelValue: { type: String, default: '' },
      highlight: { type: Function, required: !0 },
      tabSize: { type: Number, default: 2 },
      insertSpaces: { type: Boolean, default: !0 },
      ignoreTabKey: { type: Boolean, default: !1 },
      placeholder: { type: String, default: '' },
    },
    data: function () {
      return { capture: !0, history: { stack: [], offset: -1 }, lineNumbersHeight: '20px', codeData: '' }
    },
    watch: {
      modelValue: {
        immediate: !0,
        handler: function (t) {
          t ? (this.codeData = t) : (this.codeData = '')
        },
      },
      content: {
        immediate: !0,
        handler: function () {
          var t = this
          this.lineNumbers &&
            this.$nextTick(function () {
              t.setLineNumbersHeight()
            })
        },
      },
      lineNumbers: function () {
        var t = this
        this.$nextTick(function () {
          t.styleLineNumbers(), t.setLineNumbersHeight()
        })
      },
    },
    computed: {
      isEmpty: function () {
        return this.codeData.length === 0
      },
      content: function () {
        var t = this.highlight(this.codeData) + '<br />'
        return t
      },
      lineNumbersCount: function () {
        var t = this.codeData.split(/\r\n|\n/).length
        return t
      },
    },
    mounted: function () {
      this._recordCurrentState(), this.styleLineNumbers()
    },
    methods: {
      setLineNumbersHeight: function () {
        this.lineNumbersHeight = getComputedStyle(this.$refs.pre).height
      },
      styleLineNumbers: function () {
        if (!(!this.lineNumbers || !this.autoStyleLineNumbers)) {
          var t = this.$refs.pre,
            o = this.$el.querySelector('.prism-editor__line-numbers'),
            i = window.getComputedStyle(t)
          this.$nextTick(function () {
            var a = 'border-top-left-radius',
              s = 'border-bottom-left-radius'
            if (!!o) {
              ;(o.style[a] = i[a]), (o.style[s] = i[s]), (t.style[a] = '0'), (t.style[s] = '0')
              var r = ['background-color', 'margin-top', 'padding-top', 'font-family', 'font-size', 'line-height']
              r.forEach(function (n) {
                o.style[n] = i[n]
              }),
                (o.style['margin-bottom'] = '-' + i['padding-top'])
            }
          })
        }
      },
      _recordCurrentState: function () {
        var t = this.$refs.textarea
        if (!!t) {
          var o = t.value,
            i = t.selectionStart,
            a = t.selectionEnd
          this._recordChange({ value: o, selectionStart: i, selectionEnd: a })
        }
      },
      _getLines: function (t, o) {
        return t.substring(0, o).split(`
`)
      },
      _applyEdits: function (t) {
        var o = this.$refs.textarea,
          i = this.history.stack[this.history.offset]
        i &&
          o &&
          (this.history.stack[this.history.offset] = _extends$1({}, i, {
            selectionStart: o.selectionStart,
            selectionEnd: o.selectionEnd,
          })),
          this._recordChange(t),
          this._updateInput(t)
      },
      _recordChange: function (t, o) {
        o === void 0 && (o = !1)
        var i = this.history,
          a = i.stack,
          s = i.offset
        if (a.length && s > -1) {
          this.history.stack = a.slice(0, s + 1)
          var r = this.history.stack.length
          if (r > HISTORY_LIMIT) {
            var n = r - HISTORY_LIMIT
            ;(this.history.stack = a.slice(n, r)), (this.history.offset = Math.max(this.history.offset - n, 0))
          }
        }
        var l = Date.now()
        if (o) {
          var u = this.history.stack[this.history.offset]
          if (u && l - u.timestamp < HISTORY_TIME_GAP) {
            var c,
              d,
              f = /[^a-z0-9]([a-z0-9]+)$/i,
              m = (c = this._getLines(u.value, u.selectionStart).pop()) === null || c === void 0 ? void 0 : c.match(f),
              $ = (d = this._getLines(t.value, t.selectionStart).pop()) === null || d === void 0 ? void 0 : d.match(f)
            if (m && $ && $[1].startsWith(m[1])) {
              this.history.stack[this.history.offset] = _extends$1({}, t, { timestamp: l })
              return
            }
          }
        }
        this.history.stack.push(_extends$1({}, t, { timestamp: l })), this.history.offset++
      },
      _updateInput: function (t) {
        var o = this.$refs.textarea
        !o ||
          ((o.value = t.value),
          (o.selectionStart = t.selectionStart),
          (o.selectionEnd = t.selectionEnd),
          this.$emit('update:modelValue', t.value))
      },
      handleChange: function (t) {
        var o = t.target,
          i = o.value,
          a = o.selectionStart,
          s = o.selectionEnd
        this._recordChange({ value: i, selectionStart: a, selectionEnd: s }, !0), this.$emit('update:modelValue', i)
      },
      _undoEdit: function () {
        var t = this.history,
          o = t.stack,
          i = t.offset,
          a = o[i - 1]
        a && (this._updateInput(a), (this.history.offset = Math.max(i - 1, 0)))
      },
      _redoEdit: function () {
        var t = this.history,
          o = t.stack,
          i = t.offset,
          a = o[i + 1]
        a && (this._updateInput(a), (this.history.offset = Math.min(i + 1, o.length - 1)))
      },
      handleKeyDown: function (t) {
        var o = this.tabSize,
          i = this.insertSpaces,
          a = this.ignoreTabKey
        if ((this.$emit('keydown', t), !t.defaultPrevented)) {
          t.keyCode === KEYCODE_ESCAPE && (t.target.blur(), this.$emit('blur', t))
          var s = t.target,
            r = s.value,
            n = s.selectionStart,
            l = s.selectionEnd,
            u = (i ? ' ' : '	').repeat(o)
          if (t.keyCode === KEYCODE_TAB && !a && this.capture)
            if ((t.preventDefault(), t.shiftKey)) {
              var c = this._getLines(r, n),
                d = c.length - 1,
                f = this._getLines(r, l).length - 1,
                m = r
                  .split(
                    `
`
                  )
                  .map(function (B, A) {
                    return A >= d && A <= f && B.startsWith(u) ? B.substring(u.length) : B
                  }).join(`
`)
              if (r !== m) {
                var $ = c[d]
                this._applyEdits({
                  value: m,
                  selectionStart: $.startsWith(u) ? n - u.length : n,
                  selectionEnd: l - (r.length - m.length),
                })
              }
            } else if (n !== l) {
              var y = this._getLines(r, n),
                v = y.length - 1,
                C = this._getLines(r, l).length - 1,
                g = y[v]
              this._applyEdits({
                value: r
                  .split(
                    `
`
                  )
                  .map(function (B, A) {
                    return A >= v && A <= C ? u + B : B
                  }).join(`
`),
                selectionStart: /\S/.test(g) ? n + u.length : n,
                selectionEnd: l + u.length * (C - v + 1),
              })
            } else {
              var b = n + u.length
              this._applyEdits({ value: r.substring(0, n) + u + r.substring(l), selectionStart: b, selectionEnd: b })
            }
          else if (t.keyCode === KEYCODE_BACKSPACE) {
            var h = n !== l,
              S = r.substring(0, n)
            if (S.endsWith(u) && !h) {
              t.preventDefault()
              var E = n - u.length
              this._applyEdits({ value: r.substring(0, n - u.length) + r.substring(l), selectionStart: E, selectionEnd: E })
            }
          } else if (t.keyCode === KEYCODE_ENTER) {
            if (n === l) {
              var T = this._getLines(r, n).pop(),
                O = T == null ? void 0 : T.match(/^\s+/)
              if (O && O[0]) {
                t.preventDefault()
                var p =
                    `
` + O[0],
                  x = n + p.length
                this._applyEdits({ value: r.substring(0, n) + p + r.substring(l), selectionStart: x, selectionEnd: x })
              }
            }
          } else if (
            t.keyCode === KEYCODE_PARENS ||
            t.keyCode === KEYCODE_BRACKETS ||
            t.keyCode === KEYCODE_QUOTE ||
            t.keyCode === KEYCODE_BACK_QUOTE
          ) {
            var D
            t.keyCode === KEYCODE_PARENS && t.shiftKey
              ? (D = ['(', ')'])
              : t.keyCode === KEYCODE_BRACKETS
                ? t.shiftKey
                  ? (D = ['{', '}'])
                  : (D = ['[', ']'])
                : t.keyCode === KEYCODE_QUOTE
                  ? t.shiftKey
                    ? (D = ['"', '"'])
                    : (D = ["'", "'"])
                  : t.keyCode === KEYCODE_BACK_QUOTE && !t.shiftKey && (D = ['`', '`']),
              n !== l &&
                D &&
                (t.preventDefault(),
                this._applyEdits({
                  value: r.substring(0, n) + D[0] + r.substring(n, l) + D[1] + r.substring(l),
                  selectionStart: n,
                  selectionEnd: l + 2,
                }))
          } else
            (isMacLike ? t.metaKey && t.keyCode === KEYCODE_Z : t.ctrlKey && t.keyCode === KEYCODE_Z) && !t.shiftKey && !t.altKey
              ? (t.preventDefault(), this._undoEdit())
              : (isMacLike
                    ? t.metaKey && t.keyCode === KEYCODE_Z && t.shiftKey
                    : isWindows
                      ? t.ctrlKey && t.keyCode === KEYCODE_Y
                      : t.ctrlKey && t.keyCode === KEYCODE_Z && t.shiftKey) && !t.altKey
                ? (t.preventDefault(), this._redoEdit())
                : t.keyCode === KEYCODE_M &&
                  t.ctrlKey &&
                  (isMacLike ? t.shiftKey : !0) &&
                  (t.preventDefault(), (this.capture = !this.capture))
        }
      },
    },
    render: function () {
      var t = this,
        o = require$$0.h(
          'div',
          { class: 'prism-editor__line-width-calc', style: 'height: 0px; visibility: hidden; pointer-events: none;' },
          '999'
        ),
        i = require$$0.h(
          'div',
          { class: 'prism-editor__line-numbers', style: { 'min-height': this.lineNumbersHeight }, 'aria-hidden': 'true' },
          [
            o,
            Array.from(Array(this.lineNumbersCount).keys()).map(function (n, l) {
              return require$$0.h('div', { class: 'prism-editor__line-number token comment' }, '' + ++l)
            }),
          ]
        ),
        a = require$$0.h('textarea', {
          ref: 'textarea',
          onInput: this.handleChange,
          onKeydown: this.handleKeyDown,
          onClick: function (l) {
            t.$emit('click', l)
          },
          onKeyup: function (l) {
            t.$emit('keyup', l)
          },
          onFocus: function (l) {
            t.$emit('focus', l)
          },
          onBlur: function (l) {
            t.$emit('blur', l)
          },
          class: { 'prism-editor__textarea': !0, 'prism-editor__textarea--empty': this.isEmpty },
          spellCheck: 'false',
          autocapitalize: 'off',
          autocomplete: 'off',
          autocorrect: 'off',
          'data-gramm': 'false',
          placeholder: this.placeholder,
          'data-testid': 'textarea',
          readonly: this.readonly,
          value: this.codeData,
        }),
        s = require$$0.h('pre', { ref: 'pre', class: 'prism-editor__editor', 'data-testid': 'preview', innerHTML: this.content }),
        r = require$$0.h('div', { class: 'prism-editor__container' }, [a, s])
      return require$$0.h('div', { class: 'prism-editor-wrapper' }, [this.lineNumbers && i, r])
    },
  }),
  prismeditor_min = '',
  commonjsGlobal =
    typeof globalThis != 'undefined'
      ? globalThis
      : typeof window != 'undefined'
        ? window
        : typeof global != 'undefined'
          ? global
          : typeof self != 'undefined'
            ? self
            : {}
function getDefaultExportFromCjs(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, 'default') ? e.default : e
}
function getAugmentedNamespace(e) {
  if (e.__esModule) return e
  var t = Object.defineProperty({}, '__esModule', { value: !0 })
  return (
    Object.keys(e).forEach(function (o) {
      var i = Object.getOwnPropertyDescriptor(e, o)
      Object.defineProperty(
        t,
        o,
        i.get
          ? i
          : {
              enumerable: !0,
              get: function () {
                return e[o]
              },
            }
      )
    }),
    t
  )
}
var prismCore = { exports: {} }
;(function (e) {
  var t =
    typeof window != 'undefined'
      ? window
      : typeof WorkerGlobalScope != 'undefined' && self instanceof WorkerGlobalScope
        ? self
        : {}
  /**
   * Prism: Lightweight, robust, elegant syntax highlighting
   *
   * @license MIT <https://opensource.org/licenses/MIT>
   * @author Lea Verou <https://lea.verou.me>
   * @namespace
   * @public
   */ var o = (function (i) {
    var a = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,
      s = 0,
      r = {},
      n = {
        manual: i.Prism && i.Prism.manual,
        disableWorkerMessageHandler: i.Prism && i.Prism.disableWorkerMessageHandler,
        util: {
          encode: function g(b) {
            return b instanceof l
              ? new l(b.type, g(b.content), b.alias)
              : Array.isArray(b)
                ? b.map(g)
                : b
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/\u00a0/g, ' ')
          },
          type: function (g) {
            return Object.prototype.toString.call(g).slice(8, -1)
          },
          objId: function (g) {
            return g.__id || Object.defineProperty(g, '__id', { value: ++s }), g.__id
          },
          clone: function g(b, h) {
            h = h || {}
            var S, E
            switch (n.util.type(b)) {
              case 'Object':
                if (((E = n.util.objId(b)), h[E])) return h[E]
                ;(S = {}), (h[E] = S)
                for (var T in b) b.hasOwnProperty(T) && (S[T] = g(b[T], h))
                return S
              case 'Array':
                return (
                  (E = n.util.objId(b)),
                  h[E]
                    ? h[E]
                    : ((S = []),
                      (h[E] = S),
                      b.forEach(function (O, p) {
                        S[p] = g(O, h)
                      }),
                      S)
                )
              default:
                return b
            }
          },
          getLanguage: function (g) {
            for (; g; ) {
              var b = a.exec(g.className)
              if (b) return b[1].toLowerCase()
              g = g.parentElement
            }
            return 'none'
          },
          setLanguage: function (g, b) {
            ;(g.className = g.className.replace(RegExp(a, 'gi'), '')), g.classList.add('language-' + b)
          },
          currentScript: function () {
            if (typeof document == 'undefined') return null
            if ('currentScript' in document && 1 < 2) return document.currentScript
            try {
              throw new Error()
            } catch (S) {
              var g = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(S.stack) || [])[1]
              if (g) {
                var b = document.getElementsByTagName('script')
                for (var h in b) if (b[h].src == g) return b[h]
              }
              return null
            }
          },
          isActive: function (g, b, h) {
            for (var S = 'no-' + b; g; ) {
              var E = g.classList
              if (E.contains(b)) return !0
              if (E.contains(S)) return !1
              g = g.parentElement
            }
            return !!h
          },
        },
        languages: {
          plain: r,
          plaintext: r,
          text: r,
          txt: r,
          extend: function (g, b) {
            var h = n.util.clone(n.languages[g])
            for (var S in b) h[S] = b[S]
            return h
          },
          insertBefore: function (g, b, h, S) {
            S = S || n.languages
            var E = S[g],
              T = {}
            for (var O in E)
              if (E.hasOwnProperty(O)) {
                if (O == b) for (var p in h) h.hasOwnProperty(p) && (T[p] = h[p])
                h.hasOwnProperty(O) || (T[O] = E[O])
              }
            var x = S[g]
            return (
              (S[g] = T),
              n.languages.DFS(n.languages, function (D, B) {
                B === x && D != g && (this[D] = T)
              }),
              T
            )
          },
          DFS: function g(b, h, S, E) {
            E = E || {}
            var T = n.util.objId
            for (var O in b)
              if (b.hasOwnProperty(O)) {
                h.call(b, O, b[O], S || O)
                var p = b[O],
                  x = n.util.type(p)
                x === 'Object' && !E[T(p)]
                  ? ((E[T(p)] = !0), g(p, h, null, E))
                  : x === 'Array' && !E[T(p)] && ((E[T(p)] = !0), g(p, h, O, E))
              }
          },
        },
        plugins: {},
        highlightAll: function (g, b) {
          n.highlightAllUnder(document, g, b)
        },
        highlightAllUnder: function (g, b, h) {
          var S = {
            callback: h,
            container: g,
            selector: 'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code',
          }
          n.hooks.run('before-highlightall', S),
            (S.elements = Array.prototype.slice.apply(S.container.querySelectorAll(S.selector))),
            n.hooks.run('before-all-elements-highlight', S)
          for (var E = 0, T; (T = S.elements[E++]); ) n.highlightElement(T, b === !0, S.callback)
        },
        highlightElement: function (g, b, h) {
          var S = n.util.getLanguage(g),
            E = n.languages[S]
          n.util.setLanguage(g, S)
          var T = g.parentElement
          T && T.nodeName.toLowerCase() === 'pre' && n.util.setLanguage(T, S)
          var O = g.textContent,
            p = { element: g, language: S, grammar: E, code: O }
          function x(B) {
            ;(p.highlightedCode = B),
              n.hooks.run('before-insert', p),
              (p.element.innerHTML = p.highlightedCode),
              n.hooks.run('after-highlight', p),
              n.hooks.run('complete', p),
              h && h.call(p.element)
          }
          if (
            (n.hooks.run('before-sanity-check', p),
            (T = p.element.parentElement),
            T && T.nodeName.toLowerCase() === 'pre' && !T.hasAttribute('tabindex') && T.setAttribute('tabindex', '0'),
            !p.code)
          ) {
            n.hooks.run('complete', p), h && h.call(p.element)
            return
          }
          if ((n.hooks.run('before-highlight', p), !p.grammar)) {
            x(n.util.encode(p.code))
            return
          }
          if (b && i.Worker) {
            var D = new Worker(n.filename)
            ;(D.onmessage = function (B) {
              x(B.data)
            }),
              D.postMessage(JSON.stringify({ language: p.language, code: p.code, immediateClose: !0 }))
          } else x(n.highlight(p.code, p.grammar, p.language))
        },
        highlight: function (g, b, h) {
          var S = { code: g, grammar: b, language: h }
          if ((n.hooks.run('before-tokenize', S), !S.grammar))
            throw new Error('The language "' + S.language + '" has no grammar.')
          return (
            (S.tokens = n.tokenize(S.code, S.grammar)),
            n.hooks.run('after-tokenize', S),
            l.stringify(n.util.encode(S.tokens), S.language)
          )
        },
        tokenize: function (g, b) {
          var h = b.rest
          if (h) {
            for (var S in h) b[S] = h[S]
            delete b.rest
          }
          var E = new d()
          return f(E, E.head, g), c(g, E, b, E.head, 0), $(E)
        },
        hooks: {
          all: {},
          add: function (g, b) {
            var h = n.hooks.all
            ;(h[g] = h[g] || []), h[g].push(b)
          },
          run: function (g, b) {
            var h = n.hooks.all[g]
            if (!(!h || !h.length)) for (var S = 0, E; (E = h[S++]); ) E(b)
          },
        },
        Token: l,
      }
    i.Prism = n
    function l(g, b, h, S) {
      ;(this.type = g), (this.content = b), (this.alias = h), (this.length = (S || '').length | 0)
    }
    l.stringify = function g(b, h) {
      if (typeof b == 'string') return b
      if (Array.isArray(b)) {
        var S = ''
        return (
          b.forEach(function (x) {
            S += g(x, h)
          }),
          S
        )
      }
      var E = { type: b.type, content: g(b.content, h), tag: 'span', classes: ['token', b.type], attributes: {}, language: h },
        T = b.alias
      T && (Array.isArray(T) ? Array.prototype.push.apply(E.classes, T) : E.classes.push(T)), n.hooks.run('wrap', E)
      var O = ''
      for (var p in E.attributes) O += ' ' + p + '="' + (E.attributes[p] || '').replace(/"/g, '&quot;') + '"'
      return '<' + E.tag + ' class="' + E.classes.join(' ') + '"' + O + '>' + E.content + '</' + E.tag + '>'
    }
    function u(g, b, h, S) {
      g.lastIndex = b
      var E = g.exec(h)
      if (E && S && E[1]) {
        var T = E[1].length
        ;(E.index += T), (E[0] = E[0].slice(T))
      }
      return E
    }
    function c(g, b, h, S, E, T) {
      for (var O in h)
        if (!(!h.hasOwnProperty(O) || !h[O])) {
          var p = h[O]
          p = Array.isArray(p) ? p : [p]
          for (var x = 0; x < p.length; ++x) {
            if (T && T.cause == O + ',' + x) return
            var D = p[x],
              B = D.inside,
              A = !!D.lookbehind,
              I = !!D.greedy,
              L = D.alias
            if (I && !D.pattern.global) {
              var F = D.pattern.toString().match(/[imsuy]*$/)[0]
              D.pattern = RegExp(D.pattern.source, F + 'g')
            }
            for (
              var j = D.pattern || D, R = S.next, H = E;
              R !== b.tail && !(T && H >= T.reach);
              H += R.value.length, R = R.next
            ) {
              var te = R.value
              if (b.length > g.length) return
              if (!(te instanceof l)) {
                var Q = 1,
                  z
                if (I) {
                  if (((z = u(j, H, g, A)), !z || z.index >= g.length)) break
                  var X = z.index,
                    re = z.index + z[0].length,
                    _ = H
                  for (_ += R.value.length; X >= _; ) (R = R.next), (_ += R.value.length)
                  if (((_ -= R.value.length), (H = _), R.value instanceof l)) continue
                  for (var ee = R; ee !== b.tail && (_ < re || typeof ee.value == 'string'); ee = ee.next)
                    Q++, (_ += ee.value.length)
                  Q--, (te = g.slice(H, _)), (z.index -= H)
                } else if (((z = u(j, 0, te, A)), !z)) continue
                var X = z.index,
                  Z = z[0],
                  ie = te.slice(0, X),
                  ae = te.slice(X + Z.length),
                  se = H + te.length
                T && se > T.reach && (T.reach = se)
                var de = R.prev
                ie && ((de = f(b, de, ie)), (H += ie.length)), m(b, de, Q)
                var fe = new l(O, B ? n.tokenize(Z, B) : Z, L, Z)
                if (((R = f(b, de, fe)), ae && f(b, R, ae), Q > 1)) {
                  var oe = { cause: O + ',' + x, reach: se }
                  c(g, b, h, R.prev, H, oe), T && oe.reach > T.reach && (T.reach = oe.reach)
                }
              }
            }
          }
        }
    }
    function d() {
      var g = { value: null, prev: null, next: null },
        b = { value: null, prev: g, next: null }
      ;(g.next = b), (this.head = g), (this.tail = b), (this.length = 0)
    }
    function f(g, b, h) {
      var S = b.next,
        E = { value: h, prev: b, next: S }
      return (b.next = E), (S.prev = E), g.length++, E
    }
    function m(g, b, h) {
      for (var S = b.next, E = 0; E < h && S !== g.tail; E++) S = S.next
      ;(b.next = S), (S.prev = b), (g.length -= E)
    }
    function $(g) {
      for (var b = [], h = g.head.next; h !== g.tail; ) b.push(h.value), (h = h.next)
      return b
    }
    if (!i.document)
      return (
        i.addEventListener &&
          (n.disableWorkerMessageHandler ||
            i.addEventListener(
              'message',
              function (g) {
                var b = JSON.parse(g.data),
                  h = b.language,
                  S = b.code,
                  E = b.immediateClose
                i.postMessage(n.highlight(S, n.languages[h], h)), E && i.close()
              },
              !1
            )),
        n
      )
    var y = n.util.currentScript()
    y && ((n.filename = y.src), y.hasAttribute('data-manual') && (n.manual = !0))
    function v() {
      n.manual || n.highlightAll()
    }
    if (!n.manual) {
      var C = document.readyState
      C === 'loading' || (C === 'interactive' && y && y.defer)
        ? document.addEventListener('DOMContentLoaded', v)
        : window.requestAnimationFrame
          ? window.requestAnimationFrame(v)
          : window.setTimeout(v, 16)
    }
    return n
  })(t)
  e.exports && (e.exports = o), typeof commonjsGlobal != 'undefined' && (commonjsGlobal.Prism = o)
})(prismCore)
Prism.languages.clike = {
  comment: [
    { pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/, lookbehind: !0, greedy: !0 },
    { pattern: /(^|[^\\:])\/\/.*/, lookbehind: !0, greedy: !0 },
  ],
  string: { pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/, greedy: !0 },
  'class-name': {
    pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
    lookbehind: !0,
    inside: { punctuation: /[.\\]/ },
  },
  keyword: /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
  boolean: /\b(?:false|true)\b/,
  function: /\b\w+(?=\()/,
  number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
  operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
  punctuation: /[{}[\];(),.:]/,
}
Prism.languages.json = {
  property: { pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/, lookbehind: !0, greedy: !0 },
  string: { pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/, lookbehind: !0, greedy: !0 },
  comment: { pattern: /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/, greedy: !0 },
  number: /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,
  punctuation: /[{}[\],]/,
  operator: /:/,
  boolean: /\b(?:false|true)\b/,
  null: { pattern: /\bnull\b/, alias: 'keyword' },
}
Prism.languages.webmanifest = Prism.languages.json
var prismTomorrow = '',
  CodeEditor_vue_vue_type_style_index_0_lang = ''
const _sfc_main$e = require$$0.defineComponent({
  __name: 'CodeEditor',
  props: { modelValue: {}, language: {}, readonly: { type: Boolean } },
  emits: ['update:modelValue'],
  setup(e, { emit: t }) {
    const { language: o = 'json', modelValue: i = '', readonly: a = !1 } = e,
      s = t,
      r = require$$0.computed({
        get() {
          return i
        },
        set(n) {
          s('update:modelValue', n)
        },
      })
    return (n, l) => (
      require$$0.openBlock(),
      require$$0.createBlock(
        require$$0.unref(PrismEditor),
        {
          modelValue: r.value,
          'onUpdate:modelValue': l[0] || (l[0] = (u) => (r.value = u)),
          'max-h-xl': '',
          class: 'form-design-editor',
          highlight: (u) =>
            require$$0.unref(prismCore.exports.highlight)(u, require$$0.unref(prismCore.exports.languages)[n.language]),
          readonly: n.readonly,
          'line-numbers': '',
        },
        null,
        8,
        ['modelValue', 'highlight', 'readonly']
      )
    )
  },
})
var vuedraggable_umd = { exports: {} }
/**!
 * Sortable 1.14.0
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */ function ownKeys(e, t) {
  var o = Object.keys(e)
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e)
    t &&
      (i = i.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable
      })),
      o.push.apply(o, i)
  }
  return o
}
function _objectSpread2(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {}
    t % 2
      ? ownKeys(Object(o), !0).forEach(function (i) {
          _defineProperty(e, i, o[i])
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o))
        : ownKeys(Object(o)).forEach(function (i) {
            Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(o, i))
          })
  }
  return e
}
function _typeof(e) {
  return (
    typeof Symbol == 'function' && typeof Symbol.iterator == 'symbol'
      ? (_typeof = function (t) {
          return typeof t
        })
      : (_typeof = function (t) {
          return t && typeof Symbol == 'function' && t.constructor === Symbol && t !== Symbol.prototype ? 'symbol' : typeof t
        }),
    _typeof(e)
  )
}
function _defineProperty(e, t, o) {
  return t in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : (e[t] = o), e
}
function _extends() {
  return (
    (_extends =
      Object.assign ||
      function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var o = arguments[t]
          for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (e[i] = o[i])
        }
        return e
      }),
    _extends.apply(this, arguments)
  )
}
function _objectWithoutPropertiesLoose(e, t) {
  if (e == null) return {}
  var o = {},
    i = Object.keys(e),
    a,
    s
  for (s = 0; s < i.length; s++) (a = i[s]), !(t.indexOf(a) >= 0) && (o[a] = e[a])
  return o
}
function _objectWithoutProperties(e, t) {
  if (e == null) return {}
  var o = _objectWithoutPropertiesLoose(e, t),
    i,
    a
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e)
    for (a = 0; a < s.length; a++)
      (i = s[a]), !(t.indexOf(i) >= 0) && (!Object.prototype.propertyIsEnumerable.call(e, i) || (o[i] = e[i]))
  }
  return o
}
function _toConsumableArray(e) {
  return _arrayWithoutHoles(e) || _iterableToArray(e) || _unsupportedIterableToArray(e) || _nonIterableSpread()
}
function _arrayWithoutHoles(e) {
  if (Array.isArray(e)) return _arrayLikeToArray(e)
}
function _iterableToArray(e) {
  if ((typeof Symbol != 'undefined' && e[Symbol.iterator] != null) || e['@@iterator'] != null) return Array.from(e)
}
function _unsupportedIterableToArray(e, t) {
  if (!!e) {
    if (typeof e == 'string') return _arrayLikeToArray(e, t)
    var o = Object.prototype.toString.call(e).slice(8, -1)
    if ((o === 'Object' && e.constructor && (o = e.constructor.name), o === 'Map' || o === 'Set')) return Array.from(e)
    if (o === 'Arguments' || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)) return _arrayLikeToArray(e, t)
  }
}
function _arrayLikeToArray(e, t) {
  ;(t == null || t > e.length) && (t = e.length)
  for (var o = 0, i = new Array(t); o < t; o++) i[o] = e[o]
  return i
}
function _nonIterableSpread() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
var version = '1.14.0'
function userAgent(e) {
  if (typeof window != 'undefined' && window.navigator) return !!navigator.userAgent.match(e)
}
var IE11OrLess = userAgent(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),
  Edge = userAgent(/Edge/i),
  FireFox = userAgent(/firefox/i),
  Safari = userAgent(/safari/i) && !userAgent(/chrome/i) && !userAgent(/android/i),
  IOS = userAgent(/iP(ad|od|hone)/i),
  ChromeForAndroid = userAgent(/chrome/i) && userAgent(/android/i),
  captureMode = { capture: !1, passive: !1 }
function on(e, t, o) {
  e.addEventListener(t, o, !IE11OrLess && captureMode)
}
function off(e, t, o) {
  e.removeEventListener(t, o, !IE11OrLess && captureMode)
}
function matches(e, t) {
  if (!!t) {
    if ((t[0] === '>' && (t = t.substring(1)), e))
      try {
        if (e.matches) return e.matches(t)
        if (e.msMatchesSelector) return e.msMatchesSelector(t)
        if (e.webkitMatchesSelector) return e.webkitMatchesSelector(t)
      } catch {
        return !1
      }
    return !1
  }
}
function getParentOrHost(e) {
  return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode
}
function closest(e, t, o, i) {
  if (e) {
    o = o || document
    do {
      if ((t != null && (t[0] === '>' ? e.parentNode === o && matches(e, t) : matches(e, t))) || (i && e === o)) return e
      if (e === o) break
    } while ((e = getParentOrHost(e)))
  }
  return null
}
var R_SPACE = /\s+/g
function toggleClass(e, t, o) {
  if (e && t)
    if (e.classList) e.classList[o ? 'add' : 'remove'](t)
    else {
      var i = (' ' + e.className + ' ').replace(R_SPACE, ' ').replace(' ' + t + ' ', ' ')
      e.className = (i + (o ? ' ' + t : '')).replace(R_SPACE, ' ')
    }
}
function css(e, t, o) {
  var i = e && e.style
  if (i) {
    if (o === void 0)
      return (
        document.defaultView && document.defaultView.getComputedStyle
          ? (o = document.defaultView.getComputedStyle(e, ''))
          : e.currentStyle && (o = e.currentStyle),
        t === void 0 ? o : o[t]
      )
    !(t in i) && t.indexOf('webkit') === -1 && (t = '-webkit-' + t), (i[t] = o + (typeof o == 'string' ? '' : 'px'))
  }
}
function matrix(e, t) {
  var o = ''
  if (typeof e == 'string') o = e
  else
    do {
      var i = css(e, 'transform')
      i && i !== 'none' && (o = i + ' ' + o)
    } while (!t && (e = e.parentNode))
  var a = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix
  return a && new a(o)
}
function find(e, t, o) {
  if (e) {
    var i = e.getElementsByTagName(t),
      a = 0,
      s = i.length
    if (o) for (; a < s; a++) o(i[a], a)
    return i
  }
  return []
}
function getWindowScrollingElement() {
  var e = document.scrollingElement
  return e || document.documentElement
}
function getRect(e, t, o, i, a) {
  if (!(!e.getBoundingClientRect && e !== window)) {
    var s, r, n, l, u, c, d
    if (
      (e !== window && e.parentNode && e !== getWindowScrollingElement()
        ? ((s = e.getBoundingClientRect()),
          (r = s.top),
          (n = s.left),
          (l = s.bottom),
          (u = s.right),
          (c = s.height),
          (d = s.width))
        : ((r = 0),
          (n = 0),
          (l = window.innerHeight),
          (u = window.innerWidth),
          (c = window.innerHeight),
          (d = window.innerWidth)),
      (t || o) && e !== window && ((a = a || e.parentNode), !IE11OrLess))
    )
      do
        if (a && a.getBoundingClientRect && (css(a, 'transform') !== 'none' || (o && css(a, 'position') !== 'static'))) {
          var f = a.getBoundingClientRect()
          ;(r -= f.top + parseInt(css(a, 'border-top-width'))),
            (n -= f.left + parseInt(css(a, 'border-left-width'))),
            (l = r + s.height),
            (u = n + s.width)
          break
        }
      while ((a = a.parentNode))
    if (i && e !== window) {
      var m = matrix(a || e),
        $ = m && m.a,
        y = m && m.d
      m && ((r /= y), (n /= $), (d /= $), (c /= y), (l = r + c), (u = n + d))
    }
    return { top: r, left: n, bottom: l, right: u, width: d, height: c }
  }
}
function isScrolledPast(e, t, o) {
  for (var i = getParentAutoScrollElement(e, !0), a = getRect(e)[t]; i; ) {
    var s = getRect(i)[o],
      r = void 0
    if ((o === 'top' || o === 'left' ? (r = a >= s) : (r = a <= s), !r)) return i
    if (i === getWindowScrollingElement()) break
    i = getParentAutoScrollElement(i, !1)
  }
  return !1
}
function getChild(e, t, o, i) {
  for (var a = 0, s = 0, r = e.children; s < r.length; ) {
    if (
      r[s].style.display !== 'none' &&
      r[s] !== Sortable.ghost &&
      (i || r[s] !== Sortable.dragged) &&
      closest(r[s], o.draggable, e, !1)
    ) {
      if (a === t) return r[s]
      a++
    }
    s++
  }
  return null
}
function lastChild(e, t) {
  for (var o = e.lastElementChild; o && (o === Sortable.ghost || css(o, 'display') === 'none' || (t && !matches(o, t))); )
    o = o.previousElementSibling
  return o || null
}
function index$1(e, t) {
  var o = 0
  if (!e || !e.parentNode) return -1
  for (; (e = e.previousElementSibling); )
    e.nodeName.toUpperCase() !== 'TEMPLATE' && e !== Sortable.clone && (!t || matches(e, t)) && o++
  return o
}
function getRelativeScrollOffset(e) {
  var t = 0,
    o = 0,
    i = getWindowScrollingElement()
  if (e)
    do {
      var a = matrix(e),
        s = a.a,
        r = a.d
      ;(t += e.scrollLeft * s), (o += e.scrollTop * r)
    } while (e !== i && (e = e.parentNode))
  return [t, o]
}
function indexOfObject(e, t) {
  for (var o in e)
    if (!!e.hasOwnProperty(o)) {
      for (var i in t) if (t.hasOwnProperty(i) && t[i] === e[o][i]) return Number(o)
    }
  return -1
}
function getParentAutoScrollElement(e, t) {
  if (!e || !e.getBoundingClientRect) return getWindowScrollingElement()
  var o = e,
    i = !1
  do
    if (o.clientWidth < o.scrollWidth || o.clientHeight < o.scrollHeight) {
      var a = css(o)
      if (
        (o.clientWidth < o.scrollWidth && (a.overflowX == 'auto' || a.overflowX == 'scroll')) ||
        (o.clientHeight < o.scrollHeight && (a.overflowY == 'auto' || a.overflowY == 'scroll'))
      ) {
        if (!o.getBoundingClientRect || o === document.body) return getWindowScrollingElement()
        if (i || t) return o
        i = !0
      }
    }
  while ((o = o.parentNode))
  return getWindowScrollingElement()
}
function extend(e, t) {
  if (e && t) for (var o in t) t.hasOwnProperty(o) && (e[o] = t[o])
  return e
}
function isRectEqual(e, t) {
  return (
    Math.round(e.top) === Math.round(t.top) &&
    Math.round(e.left) === Math.round(t.left) &&
    Math.round(e.height) === Math.round(t.height) &&
    Math.round(e.width) === Math.round(t.width)
  )
}
var _throttleTimeout
function throttle(e, t) {
  return function () {
    if (!_throttleTimeout) {
      var o = arguments,
        i = this
      o.length === 1 ? e.call(i, o[0]) : e.apply(i, o),
        (_throttleTimeout = setTimeout(function () {
          _throttleTimeout = void 0
        }, t))
    }
  }
}
function cancelThrottle() {
  clearTimeout(_throttleTimeout), (_throttleTimeout = void 0)
}
function scrollBy(e, t, o) {
  ;(e.scrollLeft += t), (e.scrollTop += o)
}
function clone(e) {
  var t = window.Polymer,
    o = window.jQuery || window.Zepto
  return t && t.dom ? t.dom(e).cloneNode(!0) : o ? o(e).clone(!0)[0] : e.cloneNode(!0)
}
function setRect(e, t) {
  css(e, 'position', 'absolute'),
    css(e, 'top', t.top),
    css(e, 'left', t.left),
    css(e, 'width', t.width),
    css(e, 'height', t.height)
}
function unsetRect(e) {
  css(e, 'position', ''), css(e, 'top', ''), css(e, 'left', ''), css(e, 'width', ''), css(e, 'height', '')
}
var expando = 'Sortable' + new Date().getTime()
function AnimationStateManager() {
  var e = [],
    t
  return {
    captureAnimationState: function () {
      if (((e = []), !!this.options.animation)) {
        var i = [].slice.call(this.el.children)
        i.forEach(function (a) {
          if (!(css(a, 'display') === 'none' || a === Sortable.ghost)) {
            e.push({ target: a, rect: getRect(a) })
            var s = _objectSpread2({}, e[e.length - 1].rect)
            if (a.thisAnimationDuration) {
              var r = matrix(a, !0)
              r && ((s.top -= r.f), (s.left -= r.e))
            }
            a.fromRect = s
          }
        })
      }
    },
    addAnimationState: function (i) {
      e.push(i)
    },
    removeAnimationState: function (i) {
      e.splice(indexOfObject(e, { target: i }), 1)
    },
    animateAll: function (i) {
      var a = this
      if (!this.options.animation) {
        clearTimeout(t), typeof i == 'function' && i()
        return
      }
      var s = !1,
        r = 0
      e.forEach(function (n) {
        var l = 0,
          u = n.target,
          c = u.fromRect,
          d = getRect(u),
          f = u.prevFromRect,
          m = u.prevToRect,
          $ = n.rect,
          y = matrix(u, !0)
        y && ((d.top -= y.f), (d.left -= y.e)),
          (u.toRect = d),
          u.thisAnimationDuration &&
            isRectEqual(f, d) &&
            !isRectEqual(c, d) &&
            ($.top - d.top) / ($.left - d.left) === (c.top - d.top) / (c.left - d.left) &&
            (l = calculateRealTime($, f, m, a.options)),
          isRectEqual(d, c) || ((u.prevFromRect = c), (u.prevToRect = d), l || (l = a.options.animation), a.animate(u, $, d, l)),
          l &&
            ((s = !0),
            (r = Math.max(r, l)),
            clearTimeout(u.animationResetTimer),
            (u.animationResetTimer = setTimeout(function () {
              ;(u.animationTime = 0),
                (u.prevFromRect = null),
                (u.fromRect = null),
                (u.prevToRect = null),
                (u.thisAnimationDuration = null)
            }, l)),
            (u.thisAnimationDuration = l))
      }),
        clearTimeout(t),
        s
          ? (t = setTimeout(function () {
              typeof i == 'function' && i()
            }, r))
          : typeof i == 'function' && i(),
        (e = [])
    },
    animate: function (i, a, s, r) {
      if (r) {
        css(i, 'transition', ''), css(i, 'transform', '')
        var n = matrix(this.el),
          l = n && n.a,
          u = n && n.d,
          c = (a.left - s.left) / (l || 1),
          d = (a.top - s.top) / (u || 1)
        ;(i.animatingX = !!c),
          (i.animatingY = !!d),
          css(i, 'transform', 'translate3d(' + c + 'px,' + d + 'px,0)'),
          (this.forRepaintDummy = repaint(i)),
          css(i, 'transition', 'transform ' + r + 'ms' + (this.options.easing ? ' ' + this.options.easing : '')),
          css(i, 'transform', 'translate3d(0,0,0)'),
          typeof i.animated == 'number' && clearTimeout(i.animated),
          (i.animated = setTimeout(function () {
            css(i, 'transition', ''), css(i, 'transform', ''), (i.animated = !1), (i.animatingX = !1), (i.animatingY = !1)
          }, r))
      }
    },
  }
}
function repaint(e) {
  return e.offsetWidth
}
function calculateRealTime(e, t, o, i) {
  return (
    (Math.sqrt(Math.pow(t.top - e.top, 2) + Math.pow(t.left - e.left, 2)) /
      Math.sqrt(Math.pow(t.top - o.top, 2) + Math.pow(t.left - o.left, 2))) *
    i.animation
  )
}
var plugins = [],
  defaults = { initializeByDefault: !0 },
  PluginManager = {
    mount: function (t) {
      for (var o in defaults) defaults.hasOwnProperty(o) && !(o in t) && (t[o] = defaults[o])
      plugins.forEach(function (i) {
        if (i.pluginName === t.pluginName) throw 'Sortable: Cannot mount plugin '.concat(t.pluginName, ' more than once')
      }),
        plugins.push(t)
    },
    pluginEvent: function (t, o, i) {
      var a = this
      ;(this.eventCanceled = !1),
        (i.cancel = function () {
          a.eventCanceled = !0
        })
      var s = t + 'Global'
      plugins.forEach(function (r) {
        !o[r.pluginName] ||
          (o[r.pluginName][s] && o[r.pluginName][s](_objectSpread2({ sortable: o }, i)),
          o.options[r.pluginName] && o[r.pluginName][t] && o[r.pluginName][t](_objectSpread2({ sortable: o }, i)))
      })
    },
    initializePlugins: function (t, o, i, a) {
      plugins.forEach(function (n) {
        var l = n.pluginName
        if (!(!t.options[l] && !n.initializeByDefault)) {
          var u = new n(t, o, t.options)
          ;(u.sortable = t), (u.options = t.options), (t[l] = u), _extends(i, u.defaults)
        }
      })
      for (var s in t.options)
        if (!!t.options.hasOwnProperty(s)) {
          var r = this.modifyOption(t, s, t.options[s])
          typeof r != 'undefined' && (t.options[s] = r)
        }
    },
    getEventProperties: function (t, o) {
      var i = {}
      return (
        plugins.forEach(function (a) {
          typeof a.eventProperties == 'function' && _extends(i, a.eventProperties.call(o[a.pluginName], t))
        }),
        i
      )
    },
    modifyOption: function (t, o, i) {
      var a
      return (
        plugins.forEach(function (s) {
          !t[s.pluginName] ||
            (s.optionListeners &&
              typeof s.optionListeners[o] == 'function' &&
              (a = s.optionListeners[o].call(t[s.pluginName], i)))
        }),
        a
      )
    },
  }
function dispatchEvent(e) {
  var t = e.sortable,
    o = e.rootEl,
    i = e.name,
    a = e.targetEl,
    s = e.cloneEl,
    r = e.toEl,
    n = e.fromEl,
    l = e.oldIndex,
    u = e.newIndex,
    c = e.oldDraggableIndex,
    d = e.newDraggableIndex,
    f = e.originalEvent,
    m = e.putSortable,
    $ = e.extraEventProperties
  if (((t = t || (o && o[expando])), !!t)) {
    var y,
      v = t.options,
      C = 'on' + i.charAt(0).toUpperCase() + i.substr(1)
    window.CustomEvent && !IE11OrLess && !Edge
      ? (y = new CustomEvent(i, { bubbles: !0, cancelable: !0 }))
      : ((y = document.createEvent('Event')), y.initEvent(i, !0, !0)),
      (y.to = r || o),
      (y.from = n || o),
      (y.item = a || o),
      (y.clone = s),
      (y.oldIndex = l),
      (y.newIndex = u),
      (y.oldDraggableIndex = c),
      (y.newDraggableIndex = d),
      (y.originalEvent = f),
      (y.pullMode = m ? m.lastPutMode : void 0)
    var g = _objectSpread2(_objectSpread2({}, $), PluginManager.getEventProperties(i, t))
    for (var b in g) y[b] = g[b]
    o && o.dispatchEvent(y), v[C] && v[C].call(t, y)
  }
}
var _excluded = ['evt'],
  pluginEvent = function (t, o) {
    var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
      a = i.evt,
      s = _objectWithoutProperties(i, _excluded)
    PluginManager.pluginEvent.bind(Sortable)(
      t,
      o,
      _objectSpread2(
        {
          dragEl,
          parentEl,
          ghostEl,
          rootEl,
          nextEl,
          lastDownEl,
          cloneEl,
          cloneHidden,
          dragStarted: moved,
          putSortable,
          activeSortable: Sortable.active,
          originalEvent: a,
          oldIndex,
          oldDraggableIndex,
          newIndex,
          newDraggableIndex,
          hideGhostForTarget: _hideGhostForTarget,
          unhideGhostForTarget: _unhideGhostForTarget,
          cloneNowHidden: function () {
            cloneHidden = !0
          },
          cloneNowShown: function () {
            cloneHidden = !1
          },
          dispatchSortableEvent: function (n) {
            _dispatchEvent({ sortable: o, name: n, originalEvent: a })
          },
        },
        s
      )
    )
  }
function _dispatchEvent(e) {
  dispatchEvent(
    _objectSpread2(
      { putSortable, cloneEl, targetEl: dragEl, rootEl, oldIndex, oldDraggableIndex, newIndex, newDraggableIndex },
      e
    )
  )
}
var dragEl,
  parentEl,
  ghostEl,
  rootEl,
  nextEl,
  lastDownEl,
  cloneEl,
  cloneHidden,
  oldIndex,
  newIndex,
  oldDraggableIndex,
  newDraggableIndex,
  activeGroup,
  putSortable,
  awaitingDragStarted = !1,
  ignoreNextClick = !1,
  sortables = [],
  tapEvt,
  touchEvt,
  lastDx,
  lastDy,
  tapDistanceLeft,
  tapDistanceTop,
  moved,
  lastTarget,
  lastDirection,
  pastFirstInvertThresh = !1,
  isCircumstantialInvert = !1,
  targetMoveDistance,
  ghostRelativeParent,
  ghostRelativeParentInitialScroll = [],
  _silent = !1,
  savedInputChecked = [],
  documentExists = typeof document != 'undefined',
  PositionGhostAbsolutely = IOS,
  CSSFloatProperty = Edge || IE11OrLess ? 'cssFloat' : 'float',
  supportDraggable = documentExists && !ChromeForAndroid && !IOS && 'draggable' in document.createElement('div'),
  supportCssPointerEvents = (function () {
    if (!!documentExists) {
      if (IE11OrLess) return !1
      var e = document.createElement('x')
      return (e.style.cssText = 'pointer-events:auto'), e.style.pointerEvents === 'auto'
    }
  })(),
  _detectDirection = function (t, o) {
    var i = css(t),
      a =
        parseInt(i.width) -
        parseInt(i.paddingLeft) -
        parseInt(i.paddingRight) -
        parseInt(i.borderLeftWidth) -
        parseInt(i.borderRightWidth),
      s = getChild(t, 0, o),
      r = getChild(t, 1, o),
      n = s && css(s),
      l = r && css(r),
      u = n && parseInt(n.marginLeft) + parseInt(n.marginRight) + getRect(s).width,
      c = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + getRect(r).width
    if (i.display === 'flex')
      return i.flexDirection === 'column' || i.flexDirection === 'column-reverse' ? 'vertical' : 'horizontal'
    if (i.display === 'grid') return i.gridTemplateColumns.split(' ').length <= 1 ? 'vertical' : 'horizontal'
    if (s && n.float && n.float !== 'none') {
      var d = n.float === 'left' ? 'left' : 'right'
      return r && (l.clear === 'both' || l.clear === d) ? 'vertical' : 'horizontal'
    }
    return s &&
      (n.display === 'block' ||
        n.display === 'flex' ||
        n.display === 'table' ||
        n.display === 'grid' ||
        (u >= a && i[CSSFloatProperty] === 'none') ||
        (r && i[CSSFloatProperty] === 'none' && u + c > a))
      ? 'vertical'
      : 'horizontal'
  },
  _dragElInRowColumn = function (t, o, i) {
    var a = i ? t.left : t.top,
      s = i ? t.right : t.bottom,
      r = i ? t.width : t.height,
      n = i ? o.left : o.top,
      l = i ? o.right : o.bottom,
      u = i ? o.width : o.height
    return a === n || s === l || a + r / 2 === n + u / 2
  },
  _detectNearestEmptySortable = function (t, o) {
    var i
    return (
      sortables.some(function (a) {
        var s = a[expando].options.emptyInsertThreshold
        if (!(!s || lastChild(a))) {
          var r = getRect(a),
            n = t >= r.left - s && t <= r.right + s,
            l = o >= r.top - s && o <= r.bottom + s
          if (n && l) return (i = a)
        }
      }),
      i
    )
  },
  _prepareGroup = function (t) {
    function o(s, r) {
      return function (n, l, u, c) {
        var d = n.options.group.name && l.options.group.name && n.options.group.name === l.options.group.name
        if (s == null && (r || d)) return !0
        if (s == null || s === !1) return !1
        if (r && s === 'clone') return s
        if (typeof s == 'function') return o(s(n, l, u, c), r)(n, l, u, c)
        var f = (r ? n : l).options.group.name
        return s === !0 || (typeof s == 'string' && s === f) || (s.join && s.indexOf(f) > -1)
      }
    }
    var i = {},
      a = t.group
    ;(!a || _typeof(a) != 'object') && (a = { name: a }),
      (i.name = a.name),
      (i.checkPull = o(a.pull, !0)),
      (i.checkPut = o(a.put)),
      (i.revertClone = a.revertClone),
      (t.group = i)
  },
  _hideGhostForTarget = function () {
    !supportCssPointerEvents && ghostEl && css(ghostEl, 'display', 'none')
  },
  _unhideGhostForTarget = function () {
    !supportCssPointerEvents && ghostEl && css(ghostEl, 'display', '')
  }
documentExists &&
  document.addEventListener(
    'click',
    function (e) {
      if (ignoreNextClick)
        return (
          e.preventDefault(),
          e.stopPropagation && e.stopPropagation(),
          e.stopImmediatePropagation && e.stopImmediatePropagation(),
          (ignoreNextClick = !1),
          !1
        )
    },
    !0
  )
var nearestEmptyInsertDetectEvent = function (t) {
    if (dragEl) {
      t = t.touches ? t.touches[0] : t
      var o = _detectNearestEmptySortable(t.clientX, t.clientY)
      if (o) {
        var i = {}
        for (var a in t) t.hasOwnProperty(a) && (i[a] = t[a])
        ;(i.target = i.rootEl = o), (i.preventDefault = void 0), (i.stopPropagation = void 0), o[expando]._onDragOver(i)
      }
    }
  },
  _checkOutsideTargetEl = function (t) {
    dragEl && dragEl.parentNode[expando]._isOutsideThisEl(t.target)
  }
function Sortable(e, t) {
  if (!(e && e.nodeType && e.nodeType === 1)) throw 'Sortable: `el` must be an HTMLElement, not '.concat({}.toString.call(e))
  ;(this.el = e), (this.options = t = _extends({}, t)), (e[expando] = this)
  var o = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(e.nodeName) ? '>li' : '>*',
    swapThreshold: 1,
    invertSwap: !1,
    invertedSwapThreshold: null,
    removeCloneOnHide: !0,
    direction: function () {
      return _detectDirection(e, this.options)
    },
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    ignore: 'a, img',
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function (r, n) {
      r.setData('Text', n.textContent)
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
    supportPointer: Sortable.supportPointer !== !1 && 'PointerEvent' in window && !Safari,
    emptyInsertThreshold: 5,
  }
  PluginManager.initializePlugins(this, e, o)
  for (var i in o) !(i in t) && (t[i] = o[i])
  _prepareGroup(t)
  for (var a in this) a.charAt(0) === '_' && typeof this[a] == 'function' && (this[a] = this[a].bind(this))
  ;(this.nativeDraggable = t.forceFallback ? !1 : supportDraggable),
    this.nativeDraggable && (this.options.touchStartThreshold = 1),
    t.supportPointer
      ? on(e, 'pointerdown', this._onTapStart)
      : (on(e, 'mousedown', this._onTapStart), on(e, 'touchstart', this._onTapStart)),
    this.nativeDraggable && (on(e, 'dragover', this), on(e, 'dragenter', this)),
    sortables.push(this.el),
    t.store && t.store.get && this.sort(t.store.get(this) || []),
    _extends(this, AnimationStateManager())
}
Sortable.prototype = {
  constructor: Sortable,
  _isOutsideThisEl: function (t) {
    !this.el.contains(t) && t !== this.el && (lastTarget = null)
  },
  _getDirection: function (t, o) {
    return typeof this.options.direction == 'function' ? this.options.direction.call(this, t, o, dragEl) : this.options.direction
  },
  _onTapStart: function (t) {
    if (!!t.cancelable) {
      var o = this,
        i = this.el,
        a = this.options,
        s = a.preventOnFilter,
        r = t.type,
        n = (t.touches && t.touches[0]) || (t.pointerType && t.pointerType === 'touch' && t),
        l = (n || t).target,
        u = (t.target.shadowRoot && ((t.path && t.path[0]) || (t.composedPath && t.composedPath()[0]))) || l,
        c = a.filter
      if (
        (_saveInputCheckedState(i),
        !dragEl &&
          !((/mousedown|pointerdown/.test(r) && t.button !== 0) || a.disabled) &&
          !u.isContentEditable &&
          !(!this.nativeDraggable && Safari && l && l.tagName.toUpperCase() === 'SELECT') &&
          ((l = closest(l, a.draggable, i, !1)), !(l && l.animated) && lastDownEl !== l))
      ) {
        if (((oldIndex = index$1(l)), (oldDraggableIndex = index$1(l, a.draggable)), typeof c == 'function')) {
          if (c.call(this, t, l, this)) {
            _dispatchEvent({ sortable: o, rootEl: u, name: 'filter', targetEl: l, toEl: i, fromEl: i }),
              pluginEvent('filter', o, { evt: t }),
              s && t.cancelable && t.preventDefault()
            return
          }
        } else if (
          c &&
          ((c = c.split(',').some(function (d) {
            if (((d = closest(u, d.trim(), i, !1)), d))
              return (
                _dispatchEvent({ sortable: o, rootEl: d, name: 'filter', targetEl: l, fromEl: i, toEl: i }),
                pluginEvent('filter', o, { evt: t }),
                !0
              )
          })),
          c)
        ) {
          s && t.cancelable && t.preventDefault()
          return
        }
        ;(a.handle && !closest(u, a.handle, i, !1)) || this._prepareDragStart(t, n, l)
      }
    }
  },
  _prepareDragStart: function (t, o, i) {
    var a = this,
      s = a.el,
      r = a.options,
      n = s.ownerDocument,
      l
    if (i && !dragEl && i.parentNode === s) {
      var u = getRect(i)
      if (
        ((rootEl = s),
        (dragEl = i),
        (parentEl = dragEl.parentNode),
        (nextEl = dragEl.nextSibling),
        (lastDownEl = i),
        (activeGroup = r.group),
        (Sortable.dragged = dragEl),
        (tapEvt = { target: dragEl, clientX: (o || t).clientX, clientY: (o || t).clientY }),
        (tapDistanceLeft = tapEvt.clientX - u.left),
        (tapDistanceTop = tapEvt.clientY - u.top),
        (this._lastX = (o || t).clientX),
        (this._lastY = (o || t).clientY),
        (dragEl.style['will-change'] = 'all'),
        (l = function () {
          if ((pluginEvent('delayEnded', a, { evt: t }), Sortable.eventCanceled)) {
            a._onDrop()
            return
          }
          a._disableDelayedDragEvents(),
            !FireFox && a.nativeDraggable && (dragEl.draggable = !0),
            a._triggerDragStart(t, o),
            _dispatchEvent({ sortable: a, name: 'choose', originalEvent: t }),
            toggleClass(dragEl, r.chosenClass, !0)
        }),
        r.ignore.split(',').forEach(function (c) {
          find(dragEl, c.trim(), _disableDraggable)
        }),
        on(n, 'dragover', nearestEmptyInsertDetectEvent),
        on(n, 'mousemove', nearestEmptyInsertDetectEvent),
        on(n, 'touchmove', nearestEmptyInsertDetectEvent),
        on(n, 'mouseup', a._onDrop),
        on(n, 'touchend', a._onDrop),
        on(n, 'touchcancel', a._onDrop),
        FireFox && this.nativeDraggable && ((this.options.touchStartThreshold = 4), (dragEl.draggable = !0)),
        pluginEvent('delayStart', this, { evt: t }),
        r.delay && (!r.delayOnTouchOnly || o) && (!this.nativeDraggable || !(Edge || IE11OrLess)))
      ) {
        if (Sortable.eventCanceled) {
          this._onDrop()
          return
        }
        on(n, 'mouseup', a._disableDelayedDrag),
          on(n, 'touchend', a._disableDelayedDrag),
          on(n, 'touchcancel', a._disableDelayedDrag),
          on(n, 'mousemove', a._delayedDragTouchMoveHandler),
          on(n, 'touchmove', a._delayedDragTouchMoveHandler),
          r.supportPointer && on(n, 'pointermove', a._delayedDragTouchMoveHandler),
          (a._dragStartTimer = setTimeout(l, r.delay))
      } else l()
    }
  },
  _delayedDragTouchMoveHandler: function (t) {
    var o = t.touches ? t.touches[0] : t
    Math.max(Math.abs(o.clientX - this._lastX), Math.abs(o.clientY - this._lastY)) >=
      Math.floor(this.options.touchStartThreshold / ((this.nativeDraggable && window.devicePixelRatio) || 1)) &&
      this._disableDelayedDrag()
  },
  _disableDelayedDrag: function () {
    dragEl && _disableDraggable(dragEl), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents()
  },
  _disableDelayedDragEvents: function () {
    var t = this.el.ownerDocument
    off(t, 'mouseup', this._disableDelayedDrag),
      off(t, 'touchend', this._disableDelayedDrag),
      off(t, 'touchcancel', this._disableDelayedDrag),
      off(t, 'mousemove', this._delayedDragTouchMoveHandler),
      off(t, 'touchmove', this._delayedDragTouchMoveHandler),
      off(t, 'pointermove', this._delayedDragTouchMoveHandler)
  },
  _triggerDragStart: function (t, o) {
    ;(o = o || (t.pointerType == 'touch' && t)),
      !this.nativeDraggable || o
        ? this.options.supportPointer
          ? on(document, 'pointermove', this._onTouchMove)
          : o
            ? on(document, 'touchmove', this._onTouchMove)
            : on(document, 'mousemove', this._onTouchMove)
        : (on(dragEl, 'dragend', this), on(rootEl, 'dragstart', this._onDragStart))
    try {
      document.selection
        ? _nextTick(function () {
            document.selection.empty()
          })
        : window.getSelection().removeAllRanges()
    } catch {}
  },
  _dragStarted: function (t, o) {
    if (((awaitingDragStarted = !1), rootEl && dragEl)) {
      pluginEvent('dragStarted', this, { evt: o }), this.nativeDraggable && on(document, 'dragover', _checkOutsideTargetEl)
      var i = this.options
      !t && toggleClass(dragEl, i.dragClass, !1),
        toggleClass(dragEl, i.ghostClass, !0),
        (Sortable.active = this),
        t && this._appendGhost(),
        _dispatchEvent({ sortable: this, name: 'start', originalEvent: o })
    } else this._nulling()
  },
  _emulateDragOver: function () {
    if (touchEvt) {
      ;(this._lastX = touchEvt.clientX), (this._lastY = touchEvt.clientY), _hideGhostForTarget()
      for (
        var t = document.elementFromPoint(touchEvt.clientX, touchEvt.clientY), o = t;
        t && t.shadowRoot && ((t = t.shadowRoot.elementFromPoint(touchEvt.clientX, touchEvt.clientY)), t !== o);

      )
        o = t
      if ((dragEl.parentNode[expando]._isOutsideThisEl(t), o))
        do {
          if (o[expando]) {
            var i = void 0
            if (
              ((i = o[expando]._onDragOver({ clientX: touchEvt.clientX, clientY: touchEvt.clientY, target: t, rootEl: o })),
              i && !this.options.dragoverBubble)
            )
              break
          }
          t = o
        } while ((o = o.parentNode))
      _unhideGhostForTarget()
    }
  },
  _onTouchMove: function (t) {
    if (tapEvt) {
      var o = this.options,
        i = o.fallbackTolerance,
        a = o.fallbackOffset,
        s = t.touches ? t.touches[0] : t,
        r = ghostEl && matrix(ghostEl, !0),
        n = ghostEl && r && r.a,
        l = ghostEl && r && r.d,
        u = PositionGhostAbsolutely && ghostRelativeParent && getRelativeScrollOffset(ghostRelativeParent),
        c = (s.clientX - tapEvt.clientX + a.x) / (n || 1) + (u ? u[0] - ghostRelativeParentInitialScroll[0] : 0) / (n || 1),
        d = (s.clientY - tapEvt.clientY + a.y) / (l || 1) + (u ? u[1] - ghostRelativeParentInitialScroll[1] : 0) / (l || 1)
      if (!Sortable.active && !awaitingDragStarted) {
        if (i && Math.max(Math.abs(s.clientX - this._lastX), Math.abs(s.clientY - this._lastY)) < i) return
        this._onDragStart(t, !0)
      }
      if (ghostEl) {
        r ? ((r.e += c - (lastDx || 0)), (r.f += d - (lastDy || 0))) : (r = { a: 1, b: 0, c: 0, d: 1, e: c, f: d })
        var f = 'matrix('.concat(r.a, ',').concat(r.b, ',').concat(r.c, ',').concat(r.d, ',').concat(r.e, ',').concat(r.f, ')')
        css(ghostEl, 'webkitTransform', f),
          css(ghostEl, 'mozTransform', f),
          css(ghostEl, 'msTransform', f),
          css(ghostEl, 'transform', f),
          (lastDx = c),
          (lastDy = d),
          (touchEvt = s)
      }
      t.cancelable && t.preventDefault()
    }
  },
  _appendGhost: function () {
    if (!ghostEl) {
      var t = this.options.fallbackOnBody ? document.body : rootEl,
        o = getRect(dragEl, !0, PositionGhostAbsolutely, !0, t),
        i = this.options
      if (PositionGhostAbsolutely) {
        for (
          ghostRelativeParent = t;
          css(ghostRelativeParent, 'position') === 'static' &&
          css(ghostRelativeParent, 'transform') === 'none' &&
          ghostRelativeParent !== document;

        )
          ghostRelativeParent = ghostRelativeParent.parentNode
        ghostRelativeParent !== document.body && ghostRelativeParent !== document.documentElement
          ? (ghostRelativeParent === document && (ghostRelativeParent = getWindowScrollingElement()),
            (o.top += ghostRelativeParent.scrollTop),
            (o.left += ghostRelativeParent.scrollLeft))
          : (ghostRelativeParent = getWindowScrollingElement()),
          (ghostRelativeParentInitialScroll = getRelativeScrollOffset(ghostRelativeParent))
      }
      ;(ghostEl = dragEl.cloneNode(!0)),
        toggleClass(ghostEl, i.ghostClass, !1),
        toggleClass(ghostEl, i.fallbackClass, !0),
        toggleClass(ghostEl, i.dragClass, !0),
        css(ghostEl, 'transition', ''),
        css(ghostEl, 'transform', ''),
        css(ghostEl, 'box-sizing', 'border-box'),
        css(ghostEl, 'margin', 0),
        css(ghostEl, 'top', o.top),
        css(ghostEl, 'left', o.left),
        css(ghostEl, 'width', o.width),
        css(ghostEl, 'height', o.height),
        css(ghostEl, 'opacity', '0.8'),
        css(ghostEl, 'position', PositionGhostAbsolutely ? 'absolute' : 'fixed'),
        css(ghostEl, 'zIndex', '100000'),
        css(ghostEl, 'pointerEvents', 'none'),
        (Sortable.ghost = ghostEl),
        t.appendChild(ghostEl),
        css(
          ghostEl,
          'transform-origin',
          (tapDistanceLeft / parseInt(ghostEl.style.width)) * 100 +
            '% ' +
            (tapDistanceTop / parseInt(ghostEl.style.height)) * 100 +
            '%'
        )
    }
  },
  _onDragStart: function (t, o) {
    var i = this,
      a = t.dataTransfer,
      s = i.options
    if ((pluginEvent('dragStart', this, { evt: t }), Sortable.eventCanceled)) {
      this._onDrop()
      return
    }
    pluginEvent('setupClone', this),
      Sortable.eventCanceled ||
        ((cloneEl = clone(dragEl)),
        (cloneEl.draggable = !1),
        (cloneEl.style['will-change'] = ''),
        this._hideClone(),
        toggleClass(cloneEl, this.options.chosenClass, !1),
        (Sortable.clone = cloneEl)),
      (i.cloneId = _nextTick(function () {
        pluginEvent('clone', i),
          !Sortable.eventCanceled &&
            (i.options.removeCloneOnHide || rootEl.insertBefore(cloneEl, dragEl),
            i._hideClone(),
            _dispatchEvent({ sortable: i, name: 'clone' }))
      })),
      !o && toggleClass(dragEl, s.dragClass, !0),
      o
        ? ((ignoreNextClick = !0), (i._loopId = setInterval(i._emulateDragOver, 50)))
        : (off(document, 'mouseup', i._onDrop),
          off(document, 'touchend', i._onDrop),
          off(document, 'touchcancel', i._onDrop),
          a && ((a.effectAllowed = 'move'), s.setData && s.setData.call(i, a, dragEl)),
          on(document, 'drop', i),
          css(dragEl, 'transform', 'translateZ(0)')),
      (awaitingDragStarted = !0),
      (i._dragStartId = _nextTick(i._dragStarted.bind(i, o, t))),
      on(document, 'selectstart', i),
      (moved = !0),
      Safari && css(document.body, 'user-select', 'none')
  },
  _onDragOver: function (t) {
    var o = this.el,
      i = t.target,
      a,
      s,
      r,
      n = this.options,
      l = n.group,
      u = Sortable.active,
      c = activeGroup === l,
      d = n.sort,
      f = putSortable || u,
      m,
      $ = this,
      y = !1
    if (_silent) return
    function v(R, H) {
      pluginEvent(
        R,
        $,
        _objectSpread2(
          {
            evt: t,
            isOwner: c,
            axis: m ? 'vertical' : 'horizontal',
            revert: r,
            dragRect: a,
            targetRect: s,
            canSort: d,
            fromSortable: f,
            target: i,
            completed: g,
            onMove: function (Q, z) {
              return _onMove(rootEl, o, dragEl, a, Q, getRect(Q), t, z)
            },
            changed: b,
          },
          H
        )
      )
    }
    function C() {
      v('dragOverAnimationCapture'), $.captureAnimationState(), $ !== f && f.captureAnimationState()
    }
    function g(R) {
      return (
        v('dragOverCompleted', { insertion: R }),
        R &&
          (c ? u._hideClone() : u._showClone($),
          $ !== f &&
            (toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : u.options.ghostClass, !1),
            toggleClass(dragEl, n.ghostClass, !0)),
          putSortable !== $ && $ !== Sortable.active
            ? (putSortable = $)
            : $ === Sortable.active && putSortable && (putSortable = null),
          f === $ && ($._ignoreWhileAnimating = i),
          $.animateAll(function () {
            v('dragOverAnimationComplete'), ($._ignoreWhileAnimating = null)
          }),
          $ !== f && (f.animateAll(), (f._ignoreWhileAnimating = null))),
        ((i === dragEl && !dragEl.animated) || (i === o && !i.animated)) && (lastTarget = null),
        !n.dragoverBubble &&
          !t.rootEl &&
          i !== document &&
          (dragEl.parentNode[expando]._isOutsideThisEl(t.target), !R && nearestEmptyInsertDetectEvent(t)),
        !n.dragoverBubble && t.stopPropagation && t.stopPropagation(),
        (y = !0)
      )
    }
    function b() {
      ;(newIndex = index$1(dragEl)),
        (newDraggableIndex = index$1(dragEl, n.draggable)),
        _dispatchEvent({ sortable: $, name: 'change', toEl: o, newIndex, newDraggableIndex, originalEvent: t })
    }
    if (
      (t.preventDefault !== void 0 && t.cancelable && t.preventDefault(),
      (i = closest(i, n.draggable, o, !0)),
      v('dragOver'),
      Sortable.eventCanceled)
    )
      return y
    if (dragEl.contains(t.target) || (i.animated && i.animatingX && i.animatingY) || $._ignoreWhileAnimating === i) return g(!1)
    if (
      ((ignoreNextClick = !1),
      u &&
        !n.disabled &&
        (c
          ? d || (r = parentEl !== rootEl)
          : putSortable === this ||
            ((this.lastPutMode = activeGroup.checkPull(this, u, dragEl, t)) && l.checkPut(this, u, dragEl, t))))
    ) {
      if (((m = this._getDirection(t, i) === 'vertical'), (a = getRect(dragEl)), v('dragOverValid'), Sortable.eventCanceled))
        return y
      if (r)
        return (
          (parentEl = rootEl),
          C(),
          this._hideClone(),
          v('revert'),
          Sortable.eventCanceled || (nextEl ? rootEl.insertBefore(dragEl, nextEl) : rootEl.appendChild(dragEl)),
          g(!0)
        )
      var h = lastChild(o, n.draggable)
      if (!h || (_ghostIsLast(t, m, this) && !h.animated)) {
        if (h === dragEl) return g(!1)
        if ((h && o === t.target && (i = h), i && (s = getRect(i)), _onMove(rootEl, o, dragEl, a, i, s, t, !!i) !== !1))
          return C(), o.appendChild(dragEl), (parentEl = o), b(), g(!0)
      } else if (h && _ghostIsFirst(t, m, this)) {
        var S = getChild(o, 0, n, !0)
        if (S === dragEl) return g(!1)
        if (((i = S), (s = getRect(i)), _onMove(rootEl, o, dragEl, a, i, s, t, !1) !== !1))
          return C(), o.insertBefore(dragEl, S), (parentEl = o), b(), g(!0)
      } else if (i.parentNode === o) {
        s = getRect(i)
        var E = 0,
          T,
          O = dragEl.parentNode !== o,
          p = !_dragElInRowColumn((dragEl.animated && dragEl.toRect) || a, (i.animated && i.toRect) || s, m),
          x = m ? 'top' : 'left',
          D = isScrolledPast(i, 'top', 'top') || isScrolledPast(dragEl, 'top', 'top'),
          B = D ? D.scrollTop : void 0
        lastTarget !== i && ((T = s[x]), (pastFirstInvertThresh = !1), (isCircumstantialInvert = (!p && n.invertSwap) || O)),
          (E = _getSwapDirection(
            t,
            i,
            s,
            m,
            p ? 1 : n.swapThreshold,
            n.invertedSwapThreshold == null ? n.swapThreshold : n.invertedSwapThreshold,
            isCircumstantialInvert,
            lastTarget === i
          ))
        var A
        if (E !== 0) {
          var I = index$1(dragEl)
          do (I -= E), (A = parentEl.children[I])
          while (A && (css(A, 'display') === 'none' || A === ghostEl))
        }
        if (E === 0 || A === i) return g(!1)
        ;(lastTarget = i), (lastDirection = E)
        var L = i.nextElementSibling,
          F = !1
        F = E === 1
        var j = _onMove(rootEl, o, dragEl, a, i, s, t, F)
        if (j !== !1)
          return (
            (j === 1 || j === -1) && (F = j === 1),
            (_silent = !0),
            setTimeout(_unsilent, 30),
            C(),
            F && !L ? o.appendChild(dragEl) : i.parentNode.insertBefore(dragEl, F ? L : i),
            D && scrollBy(D, 0, B - D.scrollTop),
            (parentEl = dragEl.parentNode),
            T !== void 0 && !isCircumstantialInvert && (targetMoveDistance = Math.abs(T - getRect(i)[x])),
            b(),
            g(!0)
          )
      }
      if (o.contains(dragEl)) return g(!1)
    }
    return !1
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function () {
    off(document, 'mousemove', this._onTouchMove),
      off(document, 'touchmove', this._onTouchMove),
      off(document, 'pointermove', this._onTouchMove),
      off(document, 'dragover', nearestEmptyInsertDetectEvent),
      off(document, 'mousemove', nearestEmptyInsertDetectEvent),
      off(document, 'touchmove', nearestEmptyInsertDetectEvent)
  },
  _offUpEvents: function () {
    var t = this.el.ownerDocument
    off(t, 'mouseup', this._onDrop),
      off(t, 'touchend', this._onDrop),
      off(t, 'pointerup', this._onDrop),
      off(t, 'touchcancel', this._onDrop),
      off(document, 'selectstart', this)
  },
  _onDrop: function (t) {
    var o = this.el,
      i = this.options
    if (
      ((newIndex = index$1(dragEl)),
      (newDraggableIndex = index$1(dragEl, i.draggable)),
      pluginEvent('drop', this, { evt: t }),
      (parentEl = dragEl && dragEl.parentNode),
      (newIndex = index$1(dragEl)),
      (newDraggableIndex = index$1(dragEl, i.draggable)),
      Sortable.eventCanceled)
    ) {
      this._nulling()
      return
    }
    ;(awaitingDragStarted = !1),
      (isCircumstantialInvert = !1),
      (pastFirstInvertThresh = !1),
      clearInterval(this._loopId),
      clearTimeout(this._dragStartTimer),
      _cancelNextTick(this.cloneId),
      _cancelNextTick(this._dragStartId),
      this.nativeDraggable && (off(document, 'drop', this), off(o, 'dragstart', this._onDragStart)),
      this._offMoveEvents(),
      this._offUpEvents(),
      Safari && css(document.body, 'user-select', ''),
      css(dragEl, 'transform', ''),
      t &&
        (moved && (t.cancelable && t.preventDefault(), !i.dropBubble && t.stopPropagation()),
        ghostEl && ghostEl.parentNode && ghostEl.parentNode.removeChild(ghostEl),
        (rootEl === parentEl || (putSortable && putSortable.lastPutMode !== 'clone')) &&
          cloneEl &&
          cloneEl.parentNode &&
          cloneEl.parentNode.removeChild(cloneEl),
        dragEl &&
          (this.nativeDraggable && off(dragEl, 'dragend', this),
          _disableDraggable(dragEl),
          (dragEl.style['will-change'] = ''),
          moved &&
            !awaitingDragStarted &&
            toggleClass(dragEl, putSortable ? putSortable.options.ghostClass : this.options.ghostClass, !1),
          toggleClass(dragEl, this.options.chosenClass, !1),
          _dispatchEvent({
            sortable: this,
            name: 'unchoose',
            toEl: parentEl,
            newIndex: null,
            newDraggableIndex: null,
            originalEvent: t,
          }),
          rootEl !== parentEl
            ? (newIndex >= 0 &&
                (_dispatchEvent({ rootEl: parentEl, name: 'add', toEl: parentEl, fromEl: rootEl, originalEvent: t }),
                _dispatchEvent({ sortable: this, name: 'remove', toEl: parentEl, originalEvent: t }),
                _dispatchEvent({ rootEl: parentEl, name: 'sort', toEl: parentEl, fromEl: rootEl, originalEvent: t }),
                _dispatchEvent({ sortable: this, name: 'sort', toEl: parentEl, originalEvent: t })),
              putSortable && putSortable.save())
            : newIndex !== oldIndex &&
              newIndex >= 0 &&
              (_dispatchEvent({ sortable: this, name: 'update', toEl: parentEl, originalEvent: t }),
              _dispatchEvent({ sortable: this, name: 'sort', toEl: parentEl, originalEvent: t })),
          Sortable.active &&
            ((newIndex == null || newIndex === -1) && ((newIndex = oldIndex), (newDraggableIndex = oldDraggableIndex)),
            _dispatchEvent({ sortable: this, name: 'end', toEl: parentEl, originalEvent: t }),
            this.save()))),
      this._nulling()
  },
  _nulling: function () {
    pluginEvent('nulling', this),
      (rootEl =
        dragEl =
        parentEl =
        ghostEl =
        nextEl =
        cloneEl =
        lastDownEl =
        cloneHidden =
        tapEvt =
        touchEvt =
        moved =
        newIndex =
        newDraggableIndex =
        oldIndex =
        oldDraggableIndex =
        lastTarget =
        lastDirection =
        putSortable =
        activeGroup =
        Sortable.dragged =
        Sortable.ghost =
        Sortable.clone =
        Sortable.active =
          null),
      savedInputChecked.forEach(function (t) {
        t.checked = !0
      }),
      (savedInputChecked.length = lastDx = lastDy = 0)
  },
  handleEvent: function (t) {
    switch (t.type) {
      case 'drop':
      case 'dragend':
        this._onDrop(t)
        break
      case 'dragenter':
      case 'dragover':
        dragEl && (this._onDragOver(t), _globalDragOver(t))
        break
      case 'selectstart':
        t.preventDefault()
        break
    }
  },
  toArray: function () {
    for (var t = [], o, i = this.el.children, a = 0, s = i.length, r = this.options; a < s; a++)
      (o = i[a]), closest(o, r.draggable, this.el, !1) && t.push(o.getAttribute(r.dataIdAttr) || _generateId(o))
    return t
  },
  sort: function (t, o) {
    var i = {},
      a = this.el
    this.toArray().forEach(function (s, r) {
      var n = a.children[r]
      closest(n, this.options.draggable, a, !1) && (i[s] = n)
    }, this),
      o && this.captureAnimationState(),
      t.forEach(function (s) {
        i[s] && (a.removeChild(i[s]), a.appendChild(i[s]))
      }),
      o && this.animateAll()
  },
  save: function () {
    var t = this.options.store
    t && t.set && t.set(this)
  },
  closest: function (t, o) {
    return closest(t, o || this.options.draggable, this.el, !1)
  },
  option: function (t, o) {
    var i = this.options
    if (o === void 0) return i[t]
    var a = PluginManager.modifyOption(this, t, o)
    typeof a != 'undefined' ? (i[t] = a) : (i[t] = o), t === 'group' && _prepareGroup(i)
  },
  destroy: function () {
    pluginEvent('destroy', this)
    var t = this.el
    ;(t[expando] = null),
      off(t, 'mousedown', this._onTapStart),
      off(t, 'touchstart', this._onTapStart),
      off(t, 'pointerdown', this._onTapStart),
      this.nativeDraggable && (off(t, 'dragover', this), off(t, 'dragenter', this)),
      Array.prototype.forEach.call(t.querySelectorAll('[draggable]'), function (o) {
        o.removeAttribute('draggable')
      }),
      this._onDrop(),
      this._disableDelayedDragEvents(),
      sortables.splice(sortables.indexOf(this.el), 1),
      (this.el = t = null)
  },
  _hideClone: function () {
    if (!cloneHidden) {
      if ((pluginEvent('hideClone', this), Sortable.eventCanceled)) return
      css(cloneEl, 'display', 'none'),
        this.options.removeCloneOnHide && cloneEl.parentNode && cloneEl.parentNode.removeChild(cloneEl),
        (cloneHidden = !0)
    }
  },
  _showClone: function (t) {
    if (t.lastPutMode !== 'clone') {
      this._hideClone()
      return
    }
    if (cloneHidden) {
      if ((pluginEvent('showClone', this), Sortable.eventCanceled)) return
      dragEl.parentNode == rootEl && !this.options.group.revertClone
        ? rootEl.insertBefore(cloneEl, dragEl)
        : nextEl
          ? rootEl.insertBefore(cloneEl, nextEl)
          : rootEl.appendChild(cloneEl),
        this.options.group.revertClone && this.animate(dragEl, cloneEl),
        css(cloneEl, 'display', ''),
        (cloneHidden = !1)
    }
  },
}
function _globalDragOver(e) {
  e.dataTransfer && (e.dataTransfer.dropEffect = 'move'), e.cancelable && e.preventDefault()
}
function _onMove(e, t, o, i, a, s, r, n) {
  var l,
    u = e[expando],
    c = u.options.onMove,
    d
  return (
    window.CustomEvent && !IE11OrLess && !Edge
      ? (l = new CustomEvent('move', { bubbles: !0, cancelable: !0 }))
      : ((l = document.createEvent('Event')), l.initEvent('move', !0, !0)),
    (l.to = t),
    (l.from = e),
    (l.dragged = o),
    (l.draggedRect = i),
    (l.related = a || t),
    (l.relatedRect = s || getRect(t)),
    (l.willInsertAfter = n),
    (l.originalEvent = r),
    e.dispatchEvent(l),
    c && (d = c.call(u, l, r)),
    d
  )
}
function _disableDraggable(e) {
  e.draggable = !1
}
function _unsilent() {
  _silent = !1
}
function _ghostIsFirst(e, t, o) {
  var i = getRect(getChild(o.el, 0, o.options, !0)),
    a = 10
  return t
    ? e.clientX < i.left - a || (e.clientY < i.top && e.clientX < i.right)
    : e.clientY < i.top - a || (e.clientY < i.bottom && e.clientX < i.left)
}
function _ghostIsLast(e, t, o) {
  var i = getRect(lastChild(o.el, o.options.draggable)),
    a = 10
  return t
    ? e.clientX > i.right + a || (e.clientX <= i.right && e.clientY > i.bottom && e.clientX >= i.left)
    : (e.clientX > i.right && e.clientY > i.top) || (e.clientX <= i.right && e.clientY > i.bottom + a)
}
function _getSwapDirection(e, t, o, i, a, s, r, n) {
  var l = i ? e.clientY : e.clientX,
    u = i ? o.height : o.width,
    c = i ? o.top : o.left,
    d = i ? o.bottom : o.right,
    f = !1
  if (!r) {
    if (n && targetMoveDistance < u * a) {
      if (
        (!pastFirstInvertThresh &&
          (lastDirection === 1 ? l > c + (u * s) / 2 : l < d - (u * s) / 2) &&
          (pastFirstInvertThresh = !0),
        pastFirstInvertThresh)
      )
        f = !0
      else if (lastDirection === 1 ? l < c + targetMoveDistance : l > d - targetMoveDistance) return -lastDirection
    } else if (l > c + (u * (1 - a)) / 2 && l < d - (u * (1 - a)) / 2) return _getInsertDirection(t)
  }
  return (f = f || r), f && (l < c + (u * s) / 2 || l > d - (u * s) / 2) ? (l > c + u / 2 ? 1 : -1) : 0
}
function _getInsertDirection(e) {
  return index$1(dragEl) < index$1(e) ? 1 : -1
}
function _generateId(e) {
  for (var t = e.tagName + e.className + e.src + e.href + e.textContent, o = t.length, i = 0; o--; ) i += t.charCodeAt(o)
  return i.toString(36)
}
function _saveInputCheckedState(e) {
  savedInputChecked.length = 0
  for (var t = e.getElementsByTagName('input'), o = t.length; o--; ) {
    var i = t[o]
    i.checked && savedInputChecked.push(i)
  }
}
function _nextTick(e) {
  return setTimeout(e, 0)
}
function _cancelNextTick(e) {
  return clearTimeout(e)
}
documentExists &&
  on(document, 'touchmove', function (e) {
    ;(Sortable.active || awaitingDragStarted) && e.cancelable && e.preventDefault()
  })
Sortable.utils = {
  on,
  off,
  css,
  find,
  is: function (t, o) {
    return !!closest(t, o, t, !1)
  },
  extend,
  throttle,
  closest,
  toggleClass,
  clone,
  index: index$1,
  nextTick: _nextTick,
  cancelNextTick: _cancelNextTick,
  detectDirection: _detectDirection,
  getChild,
}
Sortable.get = function (e) {
  return e[expando]
}
Sortable.mount = function () {
  for (var e = arguments.length, t = new Array(e), o = 0; o < e; o++) t[o] = arguments[o]
  t[0].constructor === Array && (t = t[0]),
    t.forEach(function (i) {
      if (!i.prototype || !i.prototype.constructor)
        throw 'Sortable: Mounted plugin must be a constructor function, not '.concat({}.toString.call(i))
      i.utils && (Sortable.utils = _objectSpread2(_objectSpread2({}, Sortable.utils), i.utils)), PluginManager.mount(i)
    })
}
Sortable.create = function (e, t) {
  return new Sortable(e, t)
}
Sortable.version = version
var autoScrolls = [],
  scrollEl,
  scrollRootEl,
  scrolling = !1,
  lastAutoScrollX,
  lastAutoScrollY,
  touchEvt$1,
  pointerElemChangedInterval
function AutoScrollPlugin() {
  function e() {
    this.defaults = { scroll: !0, forceAutoScrollFallback: !1, scrollSensitivity: 30, scrollSpeed: 10, bubbleScroll: !0 }
    for (var t in this) t.charAt(0) === '_' && typeof this[t] == 'function' && (this[t] = this[t].bind(this))
  }
  return (
    (e.prototype = {
      dragStarted: function (o) {
        var i = o.originalEvent
        this.sortable.nativeDraggable
          ? on(document, 'dragover', this._handleAutoScroll)
          : this.options.supportPointer
            ? on(document, 'pointermove', this._handleFallbackAutoScroll)
            : i.touches
              ? on(document, 'touchmove', this._handleFallbackAutoScroll)
              : on(document, 'mousemove', this._handleFallbackAutoScroll)
      },
      dragOverCompleted: function (o) {
        var i = o.originalEvent
        !this.options.dragOverBubble && !i.rootEl && this._handleAutoScroll(i)
      },
      drop: function () {
        this.sortable.nativeDraggable
          ? off(document, 'dragover', this._handleAutoScroll)
          : (off(document, 'pointermove', this._handleFallbackAutoScroll),
            off(document, 'touchmove', this._handleFallbackAutoScroll),
            off(document, 'mousemove', this._handleFallbackAutoScroll)),
          clearPointerElemChangedInterval(),
          clearAutoScrolls(),
          cancelThrottle()
      },
      nulling: function () {
        ;(touchEvt$1 =
          scrollRootEl =
          scrollEl =
          scrolling =
          pointerElemChangedInterval =
          lastAutoScrollX =
          lastAutoScrollY =
            null),
          (autoScrolls.length = 0)
      },
      _handleFallbackAutoScroll: function (o) {
        this._handleAutoScroll(o, !0)
      },
      _handleAutoScroll: function (o, i) {
        var a = this,
          s = (o.touches ? o.touches[0] : o).clientX,
          r = (o.touches ? o.touches[0] : o).clientY,
          n = document.elementFromPoint(s, r)
        if (((touchEvt$1 = o), i || this.options.forceAutoScrollFallback || Edge || IE11OrLess || Safari)) {
          autoScroll(o, this.options, n, i)
          var l = getParentAutoScrollElement(n, !0)
          scrolling &&
            (!pointerElemChangedInterval || s !== lastAutoScrollX || r !== lastAutoScrollY) &&
            (pointerElemChangedInterval && clearPointerElemChangedInterval(),
            (pointerElemChangedInterval = setInterval(function () {
              var u = getParentAutoScrollElement(document.elementFromPoint(s, r), !0)
              u !== l && ((l = u), clearAutoScrolls()), autoScroll(o, a.options, u, i)
            }, 10)),
            (lastAutoScrollX = s),
            (lastAutoScrollY = r))
        } else {
          if (!this.options.bubbleScroll || getParentAutoScrollElement(n, !0) === getWindowScrollingElement()) {
            clearAutoScrolls()
            return
          }
          autoScroll(o, this.options, getParentAutoScrollElement(n, !1), !1)
        }
      },
    }),
    _extends(e, { pluginName: 'scroll', initializeByDefault: !0 })
  )
}
function clearAutoScrolls() {
  autoScrolls.forEach(function (e) {
    clearInterval(e.pid)
  }),
    (autoScrolls = [])
}
function clearPointerElemChangedInterval() {
  clearInterval(pointerElemChangedInterval)
}
var autoScroll = throttle(function (e, t, o, i) {
    if (!!t.scroll) {
      var a = (e.touches ? e.touches[0] : e).clientX,
        s = (e.touches ? e.touches[0] : e).clientY,
        r = t.scrollSensitivity,
        n = t.scrollSpeed,
        l = getWindowScrollingElement(),
        u = !1,
        c
      scrollRootEl !== o &&
        ((scrollRootEl = o),
        clearAutoScrolls(),
        (scrollEl = t.scroll),
        (c = t.scrollFn),
        scrollEl === !0 && (scrollEl = getParentAutoScrollElement(o, !0)))
      var d = 0,
        f = scrollEl
      do {
        var m = f,
          $ = getRect(m),
          y = $.top,
          v = $.bottom,
          C = $.left,
          g = $.right,
          b = $.width,
          h = $.height,
          S = void 0,
          E = void 0,
          T = m.scrollWidth,
          O = m.scrollHeight,
          p = css(m),
          x = m.scrollLeft,
          D = m.scrollTop
        m === l
          ? ((S = b < T && (p.overflowX === 'auto' || p.overflowX === 'scroll' || p.overflowX === 'visible')),
            (E = h < O && (p.overflowY === 'auto' || p.overflowY === 'scroll' || p.overflowY === 'visible')))
          : ((S = b < T && (p.overflowX === 'auto' || p.overflowX === 'scroll')),
            (E = h < O && (p.overflowY === 'auto' || p.overflowY === 'scroll')))
        var B = S && (Math.abs(g - a) <= r && x + b < T) - (Math.abs(C - a) <= r && !!x),
          A = E && (Math.abs(v - s) <= r && D + h < O) - (Math.abs(y - s) <= r && !!D)
        if (!autoScrolls[d]) for (var I = 0; I <= d; I++) autoScrolls[I] || (autoScrolls[I] = {})
        ;(autoScrolls[d].vx != B || autoScrolls[d].vy != A || autoScrolls[d].el !== m) &&
          ((autoScrolls[d].el = m),
          (autoScrolls[d].vx = B),
          (autoScrolls[d].vy = A),
          clearInterval(autoScrolls[d].pid),
          (B != 0 || A != 0) &&
            ((u = !0),
            (autoScrolls[d].pid = setInterval(
              function () {
                i && this.layer === 0 && Sortable.active._onTouchMove(touchEvt$1)
                var L = autoScrolls[this.layer].vy ? autoScrolls[this.layer].vy * n : 0,
                  F = autoScrolls[this.layer].vx ? autoScrolls[this.layer].vx * n : 0
                ;(typeof c == 'function' &&
                  c.call(Sortable.dragged.parentNode[expando], F, L, e, touchEvt$1, autoScrolls[this.layer].el) !== 'continue') ||
                  scrollBy(autoScrolls[this.layer].el, F, L)
              }.bind({ layer: d }),
              24
            )))),
          d++
      } while (t.bubbleScroll && f !== l && (f = getParentAutoScrollElement(f, !1)))
      scrolling = u
    }
  }, 30),
  drop = function (t) {
    var o = t.originalEvent,
      i = t.putSortable,
      a = t.dragEl,
      s = t.activeSortable,
      r = t.dispatchSortableEvent,
      n = t.hideGhostForTarget,
      l = t.unhideGhostForTarget
    if (!!o) {
      var u = i || s
      n()
      var c = o.changedTouches && o.changedTouches.length ? o.changedTouches[0] : o,
        d = document.elementFromPoint(c.clientX, c.clientY)
      l(), u && !u.el.contains(d) && (r('spill'), this.onSpill({ dragEl: a, putSortable: i }))
    }
  }
function Revert() {}
Revert.prototype = {
  startIndex: null,
  dragStart: function (t) {
    var o = t.oldDraggableIndex
    this.startIndex = o
  },
  onSpill: function (t) {
    var o = t.dragEl,
      i = t.putSortable
    this.sortable.captureAnimationState(), i && i.captureAnimationState()
    var a = getChild(this.sortable.el, this.startIndex, this.options)
    a ? this.sortable.el.insertBefore(o, a) : this.sortable.el.appendChild(o), this.sortable.animateAll(), i && i.animateAll()
  },
  drop,
}
_extends(Revert, { pluginName: 'revertOnSpill' })
function Remove() {}
Remove.prototype = {
  onSpill: function (t) {
    var o = t.dragEl,
      i = t.putSortable,
      a = i || this.sortable
    a.captureAnimationState(), o.parentNode && o.parentNode.removeChild(o), a.animateAll()
  },
  drop,
}
_extends(Remove, { pluginName: 'removeOnSpill' })
var lastSwapEl
function SwapPlugin() {
  function e() {
    this.defaults = { swapClass: 'sortable-swap-highlight' }
  }
  return (
    (e.prototype = {
      dragStart: function (o) {
        var i = o.dragEl
        lastSwapEl = i
      },
      dragOverValid: function (o) {
        var i = o.completed,
          a = o.target,
          s = o.onMove,
          r = o.activeSortable,
          n = o.changed,
          l = o.cancel
        if (!!r.options.swap) {
          var u = this.sortable.el,
            c = this.options
          if (a && a !== u) {
            var d = lastSwapEl
            s(a) !== !1 ? (toggleClass(a, c.swapClass, !0), (lastSwapEl = a)) : (lastSwapEl = null),
              d && d !== lastSwapEl && toggleClass(d, c.swapClass, !1)
          }
          n(), i(!0), l()
        }
      },
      drop: function (o) {
        var i = o.activeSortable,
          a = o.putSortable,
          s = o.dragEl,
          r = a || this.sortable,
          n = this.options
        lastSwapEl && toggleClass(lastSwapEl, n.swapClass, !1),
          lastSwapEl &&
            (n.swap || (a && a.options.swap)) &&
            s !== lastSwapEl &&
            (r.captureAnimationState(),
            r !== i && i.captureAnimationState(),
            swapNodes(s, lastSwapEl),
            r.animateAll(),
            r !== i && i.animateAll())
      },
      nulling: function () {
        lastSwapEl = null
      },
    }),
    _extends(e, {
      pluginName: 'swap',
      eventProperties: function () {
        return { swapItem: lastSwapEl }
      },
    })
  )
}
function swapNodes(e, t) {
  var o = e.parentNode,
    i = t.parentNode,
    a,
    s
  !o ||
    !i ||
    o.isEqualNode(t) ||
    i.isEqualNode(e) ||
    ((a = index$1(e)),
    (s = index$1(t)),
    o.isEqualNode(i) && a < s && s++,
    o.insertBefore(t, o.children[a]),
    i.insertBefore(e, i.children[s]))
}
var multiDragElements = [],
  multiDragClones = [],
  lastMultiDragSelect,
  multiDragSortable,
  initialFolding = !1,
  folding = !1,
  dragStarted = !1,
  dragEl$1,
  clonesFromRect,
  clonesHidden
function MultiDragPlugin() {
  function e(t) {
    for (var o in this) o.charAt(0) === '_' && typeof this[o] == 'function' && (this[o] = this[o].bind(this))
    t.options.supportPointer
      ? on(document, 'pointerup', this._deselectMultiDrag)
      : (on(document, 'mouseup', this._deselectMultiDrag), on(document, 'touchend', this._deselectMultiDrag)),
      on(document, 'keydown', this._checkKeyDown),
      on(document, 'keyup', this._checkKeyUp),
      (this.defaults = {
        selectedClass: 'sortable-selected',
        multiDragKey: null,
        setData: function (a, s) {
          var r = ''
          multiDragElements.length && multiDragSortable === t
            ? multiDragElements.forEach(function (n, l) {
                r += (l ? ', ' : '') + n.textContent
              })
            : (r = s.textContent),
            a.setData('Text', r)
        },
      })
  }
  return (
    (e.prototype = {
      multiDragKeyDown: !1,
      isMultiDrag: !1,
      delayStartGlobal: function (o) {
        var i = o.dragEl
        dragEl$1 = i
      },
      delayEnded: function () {
        this.isMultiDrag = ~multiDragElements.indexOf(dragEl$1)
      },
      setupClone: function (o) {
        var i = o.sortable,
          a = o.cancel
        if (!!this.isMultiDrag) {
          for (var s = 0; s < multiDragElements.length; s++)
            multiDragClones.push(clone(multiDragElements[s])),
              (multiDragClones[s].sortableIndex = multiDragElements[s].sortableIndex),
              (multiDragClones[s].draggable = !1),
              (multiDragClones[s].style['will-change'] = ''),
              toggleClass(multiDragClones[s], this.options.selectedClass, !1),
              multiDragElements[s] === dragEl$1 && toggleClass(multiDragClones[s], this.options.chosenClass, !1)
          i._hideClone(), a()
        }
      },
      clone: function (o) {
        var i = o.sortable,
          a = o.rootEl,
          s = o.dispatchSortableEvent,
          r = o.cancel
        !this.isMultiDrag ||
          this.options.removeCloneOnHide ||
          (multiDragElements.length && multiDragSortable === i && (insertMultiDragClones(!0, a), s('clone'), r()))
      },
      showClone: function (o) {
        var i = o.cloneNowShown,
          a = o.rootEl,
          s = o.cancel
        !this.isMultiDrag ||
          (insertMultiDragClones(!1, a),
          multiDragClones.forEach(function (r) {
            css(r, 'display', '')
          }),
          i(),
          (clonesHidden = !1),
          s())
      },
      hideClone: function (o) {
        var i = this
        o.sortable
        var a = o.cloneNowHidden,
          s = o.cancel
        !this.isMultiDrag ||
          (multiDragClones.forEach(function (r) {
            css(r, 'display', 'none'), i.options.removeCloneOnHide && r.parentNode && r.parentNode.removeChild(r)
          }),
          a(),
          (clonesHidden = !0),
          s())
      },
      dragStartGlobal: function (o) {
        o.sortable,
          !this.isMultiDrag && multiDragSortable && multiDragSortable.multiDrag._deselectMultiDrag(),
          multiDragElements.forEach(function (i) {
            i.sortableIndex = index$1(i)
          }),
          (multiDragElements = multiDragElements.sort(function (i, a) {
            return i.sortableIndex - a.sortableIndex
          })),
          (dragStarted = !0)
      },
      dragStarted: function (o) {
        var i = this,
          a = o.sortable
        if (!!this.isMultiDrag) {
          if (this.options.sort && (a.captureAnimationState(), this.options.animation)) {
            multiDragElements.forEach(function (r) {
              r !== dragEl$1 && css(r, 'position', 'absolute')
            })
            var s = getRect(dragEl$1, !1, !0, !0)
            multiDragElements.forEach(function (r) {
              r !== dragEl$1 && setRect(r, s)
            }),
              (folding = !0),
              (initialFolding = !0)
          }
          a.animateAll(function () {
            ;(folding = !1),
              (initialFolding = !1),
              i.options.animation &&
                multiDragElements.forEach(function (r) {
                  unsetRect(r)
                }),
              i.options.sort && removeMultiDragElements()
          })
        }
      },
      dragOver: function (o) {
        var i = o.target,
          a = o.completed,
          s = o.cancel
        folding && ~multiDragElements.indexOf(i) && (a(!1), s())
      },
      revert: function (o) {
        var i = o.fromSortable,
          a = o.rootEl,
          s = o.sortable,
          r = o.dragRect
        multiDragElements.length > 1 &&
          (multiDragElements.forEach(function (n) {
            s.addAnimationState({ target: n, rect: folding ? getRect(n) : r }),
              unsetRect(n),
              (n.fromRect = r),
              i.removeAnimationState(n)
          }),
          (folding = !1),
          insertMultiDragElements(!this.options.removeCloneOnHide, a))
      },
      dragOverCompleted: function (o) {
        var i = o.sortable,
          a = o.isOwner,
          s = o.insertion,
          r = o.activeSortable,
          n = o.parentEl,
          l = o.putSortable,
          u = this.options
        if (s) {
          if (
            (a && r._hideClone(),
            (initialFolding = !1),
            u.animation && multiDragElements.length > 1 && (folding || (!a && !r.options.sort && !l)))
          ) {
            var c = getRect(dragEl$1, !1, !0, !0)
            multiDragElements.forEach(function (f) {
              f !== dragEl$1 && (setRect(f, c), n.appendChild(f))
            }),
              (folding = !0)
          }
          if (!a)
            if ((folding || removeMultiDragElements(), multiDragElements.length > 1)) {
              var d = clonesHidden
              r._showClone(i),
                r.options.animation &&
                  !clonesHidden &&
                  d &&
                  multiDragClones.forEach(function (f) {
                    r.addAnimationState({ target: f, rect: clonesFromRect }),
                      (f.fromRect = clonesFromRect),
                      (f.thisAnimationDuration = null)
                  })
            } else r._showClone(i)
        }
      },
      dragOverAnimationCapture: function (o) {
        var i = o.dragRect,
          a = o.isOwner,
          s = o.activeSortable
        if (
          (multiDragElements.forEach(function (n) {
            n.thisAnimationDuration = null
          }),
          s.options.animation && !a && s.multiDrag.isMultiDrag)
        ) {
          clonesFromRect = _extends({}, i)
          var r = matrix(dragEl$1, !0)
          ;(clonesFromRect.top -= r.f), (clonesFromRect.left -= r.e)
        }
      },
      dragOverAnimationComplete: function () {
        folding && ((folding = !1), removeMultiDragElements())
      },
      drop: function (o) {
        var i = o.originalEvent,
          a = o.rootEl,
          s = o.parentEl,
          r = o.sortable,
          n = o.dispatchSortableEvent,
          l = o.oldIndex,
          u = o.putSortable,
          c = u || this.sortable
        if (!!i) {
          var d = this.options,
            f = s.children
          if (!dragStarted)
            if (
              (d.multiDragKey && !this.multiDragKeyDown && this._deselectMultiDrag(),
              toggleClass(dragEl$1, d.selectedClass, !~multiDragElements.indexOf(dragEl$1)),
              ~multiDragElements.indexOf(dragEl$1))
            )
              multiDragElements.splice(multiDragElements.indexOf(dragEl$1), 1),
                (lastMultiDragSelect = null),
                dispatchEvent({ sortable: r, rootEl: a, name: 'deselect', targetEl: dragEl$1, originalEvt: i })
            else {
              if (
                (multiDragElements.push(dragEl$1),
                dispatchEvent({ sortable: r, rootEl: a, name: 'select', targetEl: dragEl$1, originalEvt: i }),
                i.shiftKey && lastMultiDragSelect && r.el.contains(lastMultiDragSelect))
              ) {
                var m = index$1(lastMultiDragSelect),
                  $ = index$1(dragEl$1)
                if (~m && ~$ && m !== $) {
                  var y, v
                  for ($ > m ? ((v = m), (y = $)) : ((v = $), (y = m + 1)); v < y; v++)
                    ~multiDragElements.indexOf(f[v]) ||
                      (toggleClass(f[v], d.selectedClass, !0),
                      multiDragElements.push(f[v]),
                      dispatchEvent({ sortable: r, rootEl: a, name: 'select', targetEl: f[v], originalEvt: i }))
                }
              } else lastMultiDragSelect = dragEl$1
              multiDragSortable = c
            }
          if (dragStarted && this.isMultiDrag) {
            if (((folding = !1), (s[expando].options.sort || s !== a) && multiDragElements.length > 1)) {
              var C = getRect(dragEl$1),
                g = index$1(dragEl$1, ':not(.' + this.options.selectedClass + ')')
              if (
                (!initialFolding && d.animation && (dragEl$1.thisAnimationDuration = null),
                c.captureAnimationState(),
                !initialFolding &&
                  (d.animation &&
                    ((dragEl$1.fromRect = C),
                    multiDragElements.forEach(function (h) {
                      if (((h.thisAnimationDuration = null), h !== dragEl$1)) {
                        var S = folding ? getRect(h) : C
                        ;(h.fromRect = S), c.addAnimationState({ target: h, rect: S })
                      }
                    })),
                  removeMultiDragElements(),
                  multiDragElements.forEach(function (h) {
                    f[g] ? s.insertBefore(h, f[g]) : s.appendChild(h), g++
                  }),
                  l === index$1(dragEl$1)))
              ) {
                var b = !1
                multiDragElements.forEach(function (h) {
                  if (h.sortableIndex !== index$1(h)) {
                    b = !0
                    return
                  }
                }),
                  b && n('update')
              }
              multiDragElements.forEach(function (h) {
                unsetRect(h)
              }),
                c.animateAll()
            }
            multiDragSortable = c
          }
          ;(a === s || (u && u.lastPutMode !== 'clone')) &&
            multiDragClones.forEach(function (h) {
              h.parentNode && h.parentNode.removeChild(h)
            })
        }
      },
      nullingGlobal: function () {
        ;(this.isMultiDrag = dragStarted = !1), (multiDragClones.length = 0)
      },
      destroyGlobal: function () {
        this._deselectMultiDrag(),
          off(document, 'pointerup', this._deselectMultiDrag),
          off(document, 'mouseup', this._deselectMultiDrag),
          off(document, 'touchend', this._deselectMultiDrag),
          off(document, 'keydown', this._checkKeyDown),
          off(document, 'keyup', this._checkKeyUp)
      },
      _deselectMultiDrag: function (o) {
        if (
          !(typeof dragStarted != 'undefined' && dragStarted) &&
          multiDragSortable === this.sortable &&
          !(o && closest(o.target, this.options.draggable, this.sortable.el, !1)) &&
          !(o && o.button !== 0)
        )
          for (; multiDragElements.length; ) {
            var i = multiDragElements[0]
            toggleClass(i, this.options.selectedClass, !1),
              multiDragElements.shift(),
              dispatchEvent({ sortable: this.sortable, rootEl: this.sortable.el, name: 'deselect', targetEl: i, originalEvt: o })
          }
      },
      _checkKeyDown: function (o) {
        o.key === this.options.multiDragKey && (this.multiDragKeyDown = !0)
      },
      _checkKeyUp: function (o) {
        o.key === this.options.multiDragKey && (this.multiDragKeyDown = !1)
      },
    }),
    _extends(e, {
      pluginName: 'multiDrag',
      utils: {
        select: function (o) {
          var i = o.parentNode[expando]
          !i ||
            !i.options.multiDrag ||
            ~multiDragElements.indexOf(o) ||
            (multiDragSortable &&
              multiDragSortable !== i &&
              (multiDragSortable.multiDrag._deselectMultiDrag(), (multiDragSortable = i)),
            toggleClass(o, i.options.selectedClass, !0),
            multiDragElements.push(o))
        },
        deselect: function (o) {
          var i = o.parentNode[expando],
            a = multiDragElements.indexOf(o)
          !i || !i.options.multiDrag || !~a || (toggleClass(o, i.options.selectedClass, !1), multiDragElements.splice(a, 1))
        },
      },
      eventProperties: function () {
        var o = this,
          i = [],
          a = []
        return (
          multiDragElements.forEach(function (s) {
            i.push({ multiDragElement: s, index: s.sortableIndex })
            var r
            folding && s !== dragEl$1
              ? (r = -1)
              : folding
                ? (r = index$1(s, ':not(.' + o.options.selectedClass + ')'))
                : (r = index$1(s)),
              a.push({ multiDragElement: s, index: r })
          }),
          { items: _toConsumableArray(multiDragElements), clones: [].concat(multiDragClones), oldIndicies: i, newIndicies: a }
        )
      },
      optionListeners: {
        multiDragKey: function (o) {
          return (
            (o = o.toLowerCase()),
            o === 'ctrl' ? (o = 'Control') : o.length > 1 && (o = o.charAt(0).toUpperCase() + o.substr(1)),
            o
          )
        },
      },
    })
  )
}
function insertMultiDragElements(e, t) {
  multiDragElements.forEach(function (o, i) {
    var a = t.children[o.sortableIndex + (e ? Number(i) : 0)]
    a ? t.insertBefore(o, a) : t.appendChild(o)
  })
}
function insertMultiDragClones(e, t) {
  multiDragClones.forEach(function (o, i) {
    var a = t.children[o.sortableIndex + (e ? Number(i) : 0)]
    a ? t.insertBefore(o, a) : t.appendChild(o)
  })
}
function removeMultiDragElements() {
  multiDragElements.forEach(function (e) {
    e !== dragEl$1 && e.parentNode && e.parentNode.removeChild(e)
  })
}
Sortable.mount(new AutoScrollPlugin())
Sortable.mount(Remove, Revert)
var sortable_esm = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Sortable, MultiDrag: MultiDragPlugin, Sortable, Swap: SwapPlugin },
      Symbol.toStringTag,
      { value: 'Module' }
    )
  ),
  require$$1 = getAugmentedNamespace(sortable_esm)
;(function (e, t) {
  ;(function (i, a) {
    e.exports = a(require$$0__default.default, require$$1)
  })(typeof self != 'undefined' ? self : commonjsGlobal, function (o, i) {
    return (function (a) {
      var s = {}
      function r(n) {
        if (s[n]) return s[n].exports
        var l = (s[n] = { i: n, l: !1, exports: {} })
        return a[n].call(l.exports, l, l.exports, r), (l.l = !0), l.exports
      }
      return (
        (r.m = a),
        (r.c = s),
        (r.d = function (n, l, u) {
          r.o(n, l) || Object.defineProperty(n, l, { enumerable: !0, get: u })
        }),
        (r.r = function (n) {
          typeof Symbol != 'undefined' && Symbol.toStringTag && Object.defineProperty(n, Symbol.toStringTag, { value: 'Module' }),
            Object.defineProperty(n, '__esModule', { value: !0 })
        }),
        (r.t = function (n, l) {
          if ((l & 1 && (n = r(n)), l & 8 || (l & 4 && typeof n == 'object' && n && n.__esModule))) return n
          var u = Object.create(null)
          if ((r.r(u), Object.defineProperty(u, 'default', { enumerable: !0, value: n }), l & 2 && typeof n != 'string'))
            for (var c in n)
              r.d(
                u,
                c,
                function (d) {
                  return n[d]
                }.bind(null, c)
              )
          return u
        }),
        (r.n = function (n) {
          var l =
            n && n.__esModule
              ? function () {
                  return n.default
                }
              : function () {
                  return n
                }
          return r.d(l, 'a', l), l
        }),
        (r.o = function (n, l) {
          return Object.prototype.hasOwnProperty.call(n, l)
        }),
        (r.p = ''),
        r((r.s = 'fb15'))
      )
    })({
      '00ee': function (a, s, r) {
        var n = r('b622'),
          l = n('toStringTag'),
          u = {}
        ;(u[l] = 'z'), (a.exports = String(u) === '[object z]')
      },
      '0366': function (a, s, r) {
        var n = r('1c0b')
        a.exports = function (l, u, c) {
          if ((n(l), u === void 0)) return l
          switch (c) {
            case 0:
              return function () {
                return l.call(u)
              }
            case 1:
              return function (d) {
                return l.call(u, d)
              }
            case 2:
              return function (d, f) {
                return l.call(u, d, f)
              }
            case 3:
              return function (d, f, m) {
                return l.call(u, d, f, m)
              }
          }
          return function () {
            return l.apply(u, arguments)
          }
        }
      },
      '057f': function (a, s, r) {
        var n = r('fc6a'),
          l = r('241c').f,
          u = {}.toString,
          c = typeof window == 'object' && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [],
          d = function (f) {
            try {
              return l(f)
            } catch {
              return c.slice()
            }
          }
        a.exports.f = function (m) {
          return c && u.call(m) == '[object Window]' ? d(m) : l(n(m))
        }
      },
      '06cf': function (a, s, r) {
        var n = r('83ab'),
          l = r('d1e7'),
          u = r('5c6c'),
          c = r('fc6a'),
          d = r('c04e'),
          f = r('5135'),
          m = r('0cfb'),
          $ = Object.getOwnPropertyDescriptor
        s.f = n
          ? $
          : function (v, C) {
              if (((v = c(v)), (C = d(C, !0)), m))
                try {
                  return $(v, C)
                } catch {}
              if (f(v, C)) return u(!l.f.call(v, C), v[C])
            }
      },
      '0cfb': function (a, s, r) {
        var n = r('83ab'),
          l = r('d039'),
          u = r('cc12')
        a.exports =
          !n &&
          !l(function () {
            return (
              Object.defineProperty(u('div'), 'a', {
                get: function () {
                  return 7
                },
              }).a != 7
            )
          })
      },
      '13d5': function (a, s, r) {
        var n = r('23e7'),
          l = r('d58f').left,
          u = r('a640'),
          c = r('ae40'),
          d = u('reduce'),
          f = c('reduce', { 1: 0 })
        n(
          { target: 'Array', proto: !0, forced: !d || !f },
          {
            reduce: function ($) {
              return l(this, $, arguments.length, arguments.length > 1 ? arguments[1] : void 0)
            },
          }
        )
      },
      '14c3': function (a, s, r) {
        var n = r('c6b6'),
          l = r('9263')
        a.exports = function (u, c) {
          var d = u.exec
          if (typeof d == 'function') {
            var f = d.call(u, c)
            if (typeof f != 'object') throw TypeError('RegExp exec method returned something other than an Object or null')
            return f
          }
          if (n(u) !== 'RegExp') throw TypeError('RegExp#exec called on incompatible receiver')
          return l.call(u, c)
        }
      },
      '159b': function (a, s, r) {
        var n = r('da84'),
          l = r('fdbc'),
          u = r('17c2'),
          c = r('9112')
        for (var d in l) {
          var f = n[d],
            m = f && f.prototype
          if (m && m.forEach !== u)
            try {
              c(m, 'forEach', u)
            } catch {
              m.forEach = u
            }
        }
      },
      '17c2': function (a, s, r) {
        var n = r('b727').forEach,
          l = r('a640'),
          u = r('ae40'),
          c = l('forEach'),
          d = u('forEach')
        a.exports =
          !c || !d
            ? function (m) {
                return n(this, m, arguments.length > 1 ? arguments[1] : void 0)
              }
            : [].forEach
      },
      '1be4': function (a, s, r) {
        var n = r('d066')
        a.exports = n('document', 'documentElement')
      },
      '1c0b': function (a, s) {
        a.exports = function (r) {
          if (typeof r != 'function') throw TypeError(String(r) + ' is not a function')
          return r
        }
      },
      '1c7e': function (a, s, r) {
        var n = r('b622'),
          l = n('iterator'),
          u = !1
        try {
          var c = 0,
            d = {
              next: function () {
                return { done: !!c++ }
              },
              return: function () {
                u = !0
              },
            }
          ;(d[l] = function () {
            return this
          }),
            Array.from(d, function () {
              throw 2
            })
        } catch {}
        a.exports = function (f, m) {
          if (!m && !u) return !1
          var $ = !1
          try {
            var y = {}
            ;(y[l] = function () {
              return {
                next: function () {
                  return { done: ($ = !0) }
                },
              }
            }),
              f(y)
          } catch {}
          return $
        }
      },
      '1d80': function (a, s) {
        a.exports = function (r) {
          if (r == null) throw TypeError("Can't call method on " + r)
          return r
        }
      },
      '1dde': function (a, s, r) {
        var n = r('d039'),
          l = r('b622'),
          u = r('2d00'),
          c = l('species')
        a.exports = function (d) {
          return (
            u >= 51 ||
            !n(function () {
              var f = [],
                m = (f.constructor = {})
              return (
                (m[c] = function () {
                  return { foo: 1 }
                }),
                f[d](Boolean).foo !== 1
              )
            })
          )
        }
      },
      '23cb': function (a, s, r) {
        var n = r('a691'),
          l = Math.max,
          u = Math.min
        a.exports = function (c, d) {
          var f = n(c)
          return f < 0 ? l(f + d, 0) : u(f, d)
        }
      },
      '23e7': function (a, s, r) {
        var n = r('da84'),
          l = r('06cf').f,
          u = r('9112'),
          c = r('6eeb'),
          d = r('ce4e'),
          f = r('e893'),
          m = r('94ca')
        a.exports = function ($, y) {
          var v = $.target,
            C = $.global,
            g = $.stat,
            b,
            h,
            S,
            E,
            T,
            O
          if ((C ? (h = n) : g ? (h = n[v] || d(v, {})) : (h = (n[v] || {}).prototype), h))
            for (S in y) {
              if (
                ((T = y[S]),
                $.noTargetGet ? ((O = l(h, S)), (E = O && O.value)) : (E = h[S]),
                (b = m(C ? S : v + (g ? '.' : '#') + S, $.forced)),
                !b && E !== void 0)
              ) {
                if (typeof T == typeof E) continue
                f(T, E)
              }
              ;($.sham || (E && E.sham)) && u(T, 'sham', !0), c(h, S, T, $)
            }
        }
      },
      '241c': function (a, s, r) {
        var n = r('ca84'),
          l = r('7839'),
          u = l.concat('length', 'prototype')
        s.f =
          Object.getOwnPropertyNames ||
          function (d) {
            return n(d, u)
          }
      },
      '25f0': function (a, s, r) {
        var n = r('6eeb'),
          l = r('825a'),
          u = r('d039'),
          c = r('ad6d'),
          d = 'toString',
          f = RegExp.prototype,
          m = f[d],
          $ = u(function () {
            return m.call({ source: 'a', flags: 'b' }) != '/a/b'
          }),
          y = m.name != d
        ;($ || y) &&
          n(
            RegExp.prototype,
            d,
            function () {
              var C = l(this),
                g = String(C.source),
                b = C.flags,
                h = String(b === void 0 && C instanceof RegExp && !('flags' in f) ? c.call(C) : b)
              return '/' + g + '/' + h
            },
            { unsafe: !0 }
          )
      },
      '2ca0': function (a, s, r) {
        var n = r('23e7'),
          l = r('06cf').f,
          u = r('50c4'),
          c = r('5a34'),
          d = r('1d80'),
          f = r('ab13'),
          m = r('c430'),
          $ = ''.startsWith,
          y = Math.min,
          v = f('startsWith'),
          C =
            !m &&
            !v &&
            !!(function () {
              var g = l(String.prototype, 'startsWith')
              return g && !g.writable
            })()
        n(
          { target: 'String', proto: !0, forced: !C && !v },
          {
            startsWith: function (b) {
              var h = String(d(this))
              c(b)
              var S = u(y(arguments.length > 1 ? arguments[1] : void 0, h.length)),
                E = String(b)
              return $ ? $.call(h, E, S) : h.slice(S, S + E.length) === E
            },
          }
        )
      },
      '2d00': function (a, s, r) {
        var n = r('da84'),
          l = r('342f'),
          u = n.process,
          c = u && u.versions,
          d = c && c.v8,
          f,
          m
        d
          ? ((f = d.split('.')), (m = f[0] + f[1]))
          : l && ((f = l.match(/Edge\/(\d+)/)), (!f || f[1] >= 74) && ((f = l.match(/Chrome\/(\d+)/)), f && (m = f[1]))),
          (a.exports = m && +m)
      },
      '342f': function (a, s, r) {
        var n = r('d066')
        a.exports = n('navigator', 'userAgent') || ''
      },
      '35a1': function (a, s, r) {
        var n = r('f5df'),
          l = r('3f8c'),
          u = r('b622'),
          c = u('iterator')
        a.exports = function (d) {
          if (d != null) return d[c] || d['@@iterator'] || l[n(d)]
        }
      },
      '37e8': function (a, s, r) {
        var n = r('83ab'),
          l = r('9bf2'),
          u = r('825a'),
          c = r('df75')
        a.exports = n
          ? Object.defineProperties
          : function (f, m) {
              u(f)
              for (var $ = c(m), y = $.length, v = 0, C; y > v; ) l.f(f, (C = $[v++]), m[C])
              return f
            }
      },
      '3bbe': function (a, s, r) {
        var n = r('861d')
        a.exports = function (l) {
          if (!n(l) && l !== null) throw TypeError("Can't set " + String(l) + ' as a prototype')
          return l
        }
      },
      '3ca3': function (a, s, r) {
        var n = r('6547').charAt,
          l = r('69f3'),
          u = r('7dd0'),
          c = 'String Iterator',
          d = l.set,
          f = l.getterFor(c)
        u(
          String,
          'String',
          function (m) {
            d(this, { type: c, string: String(m), index: 0 })
          },
          function () {
            var $ = f(this),
              y = $.string,
              v = $.index,
              C
            return v >= y.length ? { value: void 0, done: !0 } : ((C = n(y, v)), ($.index += C.length), { value: C, done: !1 })
          }
        )
      },
      '3f8c': function (a, s) {
        a.exports = {}
      },
      4160: function (a, s, r) {
        var n = r('23e7'),
          l = r('17c2')
        n({ target: 'Array', proto: !0, forced: [].forEach != l }, { forEach: l })
      },
      '428f': function (a, s, r) {
        var n = r('da84')
        a.exports = n
      },
      '44ad': function (a, s, r) {
        var n = r('d039'),
          l = r('c6b6'),
          u = ''.split
        a.exports = n(function () {
          return !Object('z').propertyIsEnumerable(0)
        })
          ? function (c) {
              return l(c) == 'String' ? u.call(c, '') : Object(c)
            }
          : Object
      },
      '44d2': function (a, s, r) {
        var n = r('b622'),
          l = r('7c73'),
          u = r('9bf2'),
          c = n('unscopables'),
          d = Array.prototype
        d[c] == null && u.f(d, c, { configurable: !0, value: l(null) }),
          (a.exports = function (f) {
            d[c][f] = !0
          })
      },
      '44e7': function (a, s, r) {
        var n = r('861d'),
          l = r('c6b6'),
          u = r('b622'),
          c = u('match')
        a.exports = function (d) {
          var f
          return n(d) && ((f = d[c]) !== void 0 ? !!f : l(d) == 'RegExp')
        }
      },
      4930: function (a, s, r) {
        var n = r('d039')
        a.exports =
          !!Object.getOwnPropertySymbols &&
          !n(function () {
            return !String(Symbol())
          })
      },
      '4d64': function (a, s, r) {
        var n = r('fc6a'),
          l = r('50c4'),
          u = r('23cb'),
          c = function (d) {
            return function (f, m, $) {
              var y = n(f),
                v = l(y.length),
                C = u($, v),
                g
              if (d && m != m) {
                for (; v > C; ) if (((g = y[C++]), g != g)) return !0
              } else for (; v > C; C++) if ((d || C in y) && y[C] === m) return d || C || 0
              return !d && -1
            }
          }
        a.exports = { includes: c(!0), indexOf: c(!1) }
      },
      '4de4': function (a, s, r) {
        var n = r('23e7'),
          l = r('b727').filter,
          u = r('1dde'),
          c = r('ae40'),
          d = u('filter'),
          f = c('filter')
        n(
          { target: 'Array', proto: !0, forced: !d || !f },
          {
            filter: function ($) {
              return l(this, $, arguments.length > 1 ? arguments[1] : void 0)
            },
          }
        )
      },
      '4df4': function (a, s, r) {
        var n = r('0366'),
          l = r('7b0b'),
          u = r('9bdd'),
          c = r('e95a'),
          d = r('50c4'),
          f = r('8418'),
          m = r('35a1')
        a.exports = function (y) {
          var v = l(y),
            C = typeof this == 'function' ? this : Array,
            g = arguments.length,
            b = g > 1 ? arguments[1] : void 0,
            h = b !== void 0,
            S = m(v),
            E = 0,
            T,
            O,
            p,
            x,
            D,
            B
          if ((h && (b = n(b, g > 2 ? arguments[2] : void 0, 2)), S != null && !(C == Array && c(S))))
            for (x = S.call(v), D = x.next, O = new C(); !(p = D.call(x)).done; E++)
              (B = h ? u(x, b, [p.value, E], !0) : p.value), f(O, E, B)
          else for (T = d(v.length), O = new C(T); T > E; E++) (B = h ? b(v[E], E) : v[E]), f(O, E, B)
          return (O.length = E), O
        }
      },
      '4fad': function (a, s, r) {
        var n = r('23e7'),
          l = r('6f53').entries
        n(
          { target: 'Object', stat: !0 },
          {
            entries: function (c) {
              return l(c)
            },
          }
        )
      },
      '50c4': function (a, s, r) {
        var n = r('a691'),
          l = Math.min
        a.exports = function (u) {
          return u > 0 ? l(n(u), 9007199254740991) : 0
        }
      },
      5135: function (a, s) {
        var r = {}.hasOwnProperty
        a.exports = function (n, l) {
          return r.call(n, l)
        }
      },
      5319: function (a, s, r) {
        var n = r('d784'),
          l = r('825a'),
          u = r('7b0b'),
          c = r('50c4'),
          d = r('a691'),
          f = r('1d80'),
          m = r('8aa5'),
          $ = r('14c3'),
          y = Math.max,
          v = Math.min,
          C = Math.floor,
          g = /\$([$&'`]|\d\d?|<[^>]*>)/g,
          b = /\$([$&'`]|\d\d?)/g,
          h = function (S) {
            return S === void 0 ? S : String(S)
          }
        n('replace', 2, function (S, E, T, O) {
          var p = O.REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE,
            x = O.REPLACE_KEEPS_$0,
            D = p ? '$' : '$0'
          return [
            function (I, L) {
              var F = f(this),
                j = I == null ? void 0 : I[S]
              return j !== void 0 ? j.call(I, F, L) : E.call(String(F), I, L)
            },
            function (A, I) {
              if ((!p && x) || (typeof I == 'string' && I.indexOf(D) === -1)) {
                var L = T(E, A, this, I)
                if (L.done) return L.value
              }
              var F = l(A),
                j = String(this),
                R = typeof I == 'function'
              R || (I = String(I))
              var H = F.global
              if (H) {
                var te = F.unicode
                F.lastIndex = 0
              }
              for (var Q = []; ; ) {
                var z = $(F, j)
                if (z === null || (Q.push(z), !H)) break
                var re = String(z[0])
                re === '' && (F.lastIndex = m(j, c(F.lastIndex), te))
              }
              for (var _ = '', ee = 0, X = 0; X < Q.length; X++) {
                z = Q[X]
                for (var Z = String(z[0]), ie = y(v(d(z.index), j.length), 0), ae = [], se = 1; se < z.length; se++)
                  ae.push(h(z[se]))
                var de = z.groups
                if (R) {
                  var fe = [Z].concat(ae, ie, j)
                  de !== void 0 && fe.push(de)
                  var oe = String(I.apply(void 0, fe))
                } else oe = B(Z, j, ie, ae, de, I)
                ie >= ee && ((_ += j.slice(ee, ie) + oe), (ee = ie + Z.length))
              }
              return _ + j.slice(ee)
            },
          ]
          function B(A, I, L, F, j, R) {
            var H = L + A.length,
              te = F.length,
              Q = b
            return (
              j !== void 0 && ((j = u(j)), (Q = g)),
              E.call(R, Q, function (z, re) {
                var _
                switch (re.charAt(0)) {
                  case '$':
                    return '$'
                  case '&':
                    return A
                  case '`':
                    return I.slice(0, L)
                  case "'":
                    return I.slice(H)
                  case '<':
                    _ = j[re.slice(1, -1)]
                    break
                  default:
                    var ee = +re
                    if (ee === 0) return z
                    if (ee > te) {
                      var X = C(ee / 10)
                      return X === 0 ? z : X <= te ? (F[X - 1] === void 0 ? re.charAt(1) : F[X - 1] + re.charAt(1)) : z
                    }
                    _ = F[ee - 1]
                }
                return _ === void 0 ? '' : _
              })
            )
          }
        })
      },
      5692: function (a, s, r) {
        var n = r('c430'),
          l = r('c6cd')
        ;(a.exports = function (u, c) {
          return l[u] || (l[u] = c !== void 0 ? c : {})
        })('versions', []).push({
          version: '3.6.5',
          mode: n ? 'pure' : 'global',
          copyright: '\xA9 2020 Denis Pushkarev (zloirock.ru)',
        })
      },
      '56ef': function (a, s, r) {
        var n = r('d066'),
          l = r('241c'),
          u = r('7418'),
          c = r('825a')
        a.exports =
          n('Reflect', 'ownKeys') ||
          function (f) {
            var m = l.f(c(f)),
              $ = u.f
            return $ ? m.concat($(f)) : m
          }
      },
      '5a34': function (a, s, r) {
        var n = r('44e7')
        a.exports = function (l) {
          if (n(l)) throw TypeError("The method doesn't accept regular expressions")
          return l
        }
      },
      '5c6c': function (a, s) {
        a.exports = function (r, n) {
          return { enumerable: !(r & 1), configurable: !(r & 2), writable: !(r & 4), value: n }
        }
      },
      '5db7': function (a, s, r) {
        var n = r('23e7'),
          l = r('a2bf'),
          u = r('7b0b'),
          c = r('50c4'),
          d = r('1c0b'),
          f = r('65f0')
        n(
          { target: 'Array', proto: !0 },
          {
            flatMap: function ($) {
              var y = u(this),
                v = c(y.length),
                C
              return d($), (C = f(y, 0)), (C.length = l(C, y, y, v, 0, 1, $, arguments.length > 1 ? arguments[1] : void 0)), C
            },
          }
        )
      },
      6547: function (a, s, r) {
        var n = r('a691'),
          l = r('1d80'),
          u = function (c) {
            return function (d, f) {
              var m = String(l(d)),
                $ = n(f),
                y = m.length,
                v,
                C
              return $ < 0 || $ >= y
                ? c
                  ? ''
                  : void 0
                : ((v = m.charCodeAt($)),
                  v < 55296 || v > 56319 || $ + 1 === y || (C = m.charCodeAt($ + 1)) < 56320 || C > 57343
                    ? c
                      ? m.charAt($)
                      : v
                    : c
                      ? m.slice($, $ + 2)
                      : ((v - 55296) << 10) + (C - 56320) + 65536)
            }
          }
        a.exports = { codeAt: u(!1), charAt: u(!0) }
      },
      '65f0': function (a, s, r) {
        var n = r('861d'),
          l = r('e8b5'),
          u = r('b622'),
          c = u('species')
        a.exports = function (d, f) {
          var m
          return (
            l(d) &&
              ((m = d.constructor),
              typeof m == 'function' && (m === Array || l(m.prototype))
                ? (m = void 0)
                : n(m) && ((m = m[c]), m === null && (m = void 0))),
            new (m === void 0 ? Array : m)(f === 0 ? 0 : f)
          )
        }
      },
      '69f3': function (a, s, r) {
        var n = r('7f9a'),
          l = r('da84'),
          u = r('861d'),
          c = r('9112'),
          d = r('5135'),
          f = r('f772'),
          m = r('d012'),
          $ = l.WeakMap,
          y,
          v,
          C,
          g = function (p) {
            return C(p) ? v(p) : y(p, {})
          },
          b = function (p) {
            return function (x) {
              var D
              if (!u(x) || (D = v(x)).type !== p) throw TypeError('Incompatible receiver, ' + p + ' required')
              return D
            }
          }
        if (n) {
          var h = new $(),
            S = h.get,
            E = h.has,
            T = h.set
          ;(y = function (p, x) {
            return T.call(h, p, x), x
          }),
            (v = function (p) {
              return S.call(h, p) || {}
            }),
            (C = function (p) {
              return E.call(h, p)
            })
        } else {
          var O = f('state')
          ;(m[O] = !0),
            (y = function (p, x) {
              return c(p, O, x), x
            }),
            (v = function (p) {
              return d(p, O) ? p[O] : {}
            }),
            (C = function (p) {
              return d(p, O)
            })
        }
        a.exports = { set: y, get: v, has: C, enforce: g, getterFor: b }
      },
      '6eeb': function (a, s, r) {
        var n = r('da84'),
          l = r('9112'),
          u = r('5135'),
          c = r('ce4e'),
          d = r('8925'),
          f = r('69f3'),
          m = f.get,
          $ = f.enforce,
          y = String(String).split('String')
        ;(a.exports = function (v, C, g, b) {
          var h = b ? !!b.unsafe : !1,
            S = b ? !!b.enumerable : !1,
            E = b ? !!b.noTargetGet : !1
          if (
            (typeof g == 'function' &&
              (typeof C == 'string' && !u(g, 'name') && l(g, 'name', C), ($(g).source = y.join(typeof C == 'string' ? C : ''))),
            v === n)
          ) {
            S ? (v[C] = g) : c(C, g)
            return
          } else h ? !E && v[C] && (S = !0) : delete v[C]
          S ? (v[C] = g) : l(v, C, g)
        })(Function.prototype, 'toString', function () {
          return (typeof this == 'function' && m(this).source) || d(this)
        })
      },
      '6f53': function (a, s, r) {
        var n = r('83ab'),
          l = r('df75'),
          u = r('fc6a'),
          c = r('d1e7').f,
          d = function (f) {
            return function (m) {
              for (var $ = u(m), y = l($), v = y.length, C = 0, g = [], b; v > C; )
                (b = y[C++]), (!n || c.call($, b)) && g.push(f ? [b, $[b]] : $[b])
              return g
            }
          }
        a.exports = { entries: d(!0), values: d(!1) }
      },
      '73d9': function (a, s, r) {
        var n = r('44d2')
        n('flatMap')
      },
      7418: function (a, s) {
        s.f = Object.getOwnPropertySymbols
      },
      '746f': function (a, s, r) {
        var n = r('428f'),
          l = r('5135'),
          u = r('e538'),
          c = r('9bf2').f
        a.exports = function (d) {
          var f = n.Symbol || (n.Symbol = {})
          l(f, d) || c(f, d, { value: u.f(d) })
        }
      },
      7839: function (a, s) {
        a.exports = [
          'constructor',
          'hasOwnProperty',
          'isPrototypeOf',
          'propertyIsEnumerable',
          'toLocaleString',
          'toString',
          'valueOf',
        ]
      },
      '7b0b': function (a, s, r) {
        var n = r('1d80')
        a.exports = function (l) {
          return Object(n(l))
        }
      },
      '7c73': function (a, s, r) {
        var n = r('825a'),
          l = r('37e8'),
          u = r('7839'),
          c = r('d012'),
          d = r('1be4'),
          f = r('cc12'),
          m = r('f772'),
          $ = '>',
          y = '<',
          v = 'prototype',
          C = 'script',
          g = m('IE_PROTO'),
          b = function () {},
          h = function (p) {
            return y + C + $ + p + y + '/' + C + $
          },
          S = function (p) {
            p.write(h('')), p.close()
            var x = p.parentWindow.Object
            return (p = null), x
          },
          E = function () {
            var p = f('iframe'),
              x = 'java' + C + ':',
              D
            return (
              (p.style.display = 'none'),
              d.appendChild(p),
              (p.src = String(x)),
              (D = p.contentWindow.document),
              D.open(),
              D.write(h('document.F=Object')),
              D.close(),
              D.F
            )
          },
          T,
          O = function () {
            try {
              T = document.domain && new ActiveXObject('htmlfile')
            } catch {}
            O = T ? S(T) : E()
            for (var p = u.length; p--; ) delete O[v][u[p]]
            return O()
          }
        ;(c[g] = !0),
          (a.exports =
            Object.create ||
            function (x, D) {
              var B
              return (
                x !== null ? ((b[v] = n(x)), (B = new b()), (b[v] = null), (B[g] = x)) : (B = O()), D === void 0 ? B : l(B, D)
              )
            })
      },
      '7dd0': function (a, s, r) {
        var n = r('23e7'),
          l = r('9ed3'),
          u = r('e163'),
          c = r('d2bb'),
          d = r('d44e'),
          f = r('9112'),
          m = r('6eeb'),
          $ = r('b622'),
          y = r('c430'),
          v = r('3f8c'),
          C = r('ae93'),
          g = C.IteratorPrototype,
          b = C.BUGGY_SAFARI_ITERATORS,
          h = $('iterator'),
          S = 'keys',
          E = 'values',
          T = 'entries',
          O = function () {
            return this
          }
        a.exports = function (p, x, D, B, A, I, L) {
          l(D, x, B)
          var F = function (X) {
              if (X === A && Q) return Q
              if (!b && X in H) return H[X]
              switch (X) {
                case S:
                  return function () {
                    return new D(this, X)
                  }
                case E:
                  return function () {
                    return new D(this, X)
                  }
                case T:
                  return function () {
                    return new D(this, X)
                  }
              }
              return function () {
                return new D(this)
              }
            },
            j = x + ' Iterator',
            R = !1,
            H = p.prototype,
            te = H[h] || H['@@iterator'] || (A && H[A]),
            Q = (!b && te) || F(A),
            z = (x == 'Array' && H.entries) || te,
            re,
            _,
            ee
          if (
            (z &&
              ((re = u(z.call(new p()))),
              g !== Object.prototype &&
                re.next &&
                (!y && u(re) !== g && (c ? c(re, g) : typeof re[h] != 'function' && f(re, h, O)),
                d(re, j, !0, !0),
                y && (v[j] = O))),
            A == E &&
              te &&
              te.name !== E &&
              ((R = !0),
              (Q = function () {
                return te.call(this)
              })),
            (!y || L) && H[h] !== Q && f(H, h, Q),
            (v[x] = Q),
            A)
          )
            if (((_ = { values: F(E), keys: I ? Q : F(S), entries: F(T) }), L))
              for (ee in _) (b || R || !(ee in H)) && m(H, ee, _[ee])
            else n({ target: x, proto: !0, forced: b || R }, _)
          return _
        }
      },
      '7f9a': function (a, s, r) {
        var n = r('da84'),
          l = r('8925'),
          u = n.WeakMap
        a.exports = typeof u == 'function' && /native code/.test(l(u))
      },
      '825a': function (a, s, r) {
        var n = r('861d')
        a.exports = function (l) {
          if (!n(l)) throw TypeError(String(l) + ' is not an object')
          return l
        }
      },
      '83ab': function (a, s, r) {
        var n = r('d039')
        a.exports = !n(function () {
          return (
            Object.defineProperty({}, 1, {
              get: function () {
                return 7
              },
            })[1] != 7
          )
        })
      },
      8418: function (a, s, r) {
        var n = r('c04e'),
          l = r('9bf2'),
          u = r('5c6c')
        a.exports = function (c, d, f) {
          var m = n(d)
          m in c ? l.f(c, m, u(0, f)) : (c[m] = f)
        }
      },
      '861d': function (a, s) {
        a.exports = function (r) {
          return typeof r == 'object' ? r !== null : typeof r == 'function'
        }
      },
      8875: function (a, s, r) {
        var n, l, u
        ;(function (c, d) {
          ;(l = []), (n = d), (u = typeof n == 'function' ? n.apply(s, l) : n), u !== void 0 && (a.exports = u)
        })(typeof self != 'undefined' ? self : this, function () {
          function c() {
            var d = Object.getOwnPropertyDescriptor(document, 'currentScript')
            if ((!d && 'currentScript' in document && document.currentScript) || (d && d.get !== c && document.currentScript))
              return document.currentScript
            try {
              throw new Error()
            } catch (T) {
              var f = /.*at [^(]*\((.*):(.+):(.+)\)$/gi,
                m = /@([^@]*):(\d+):(\d+)\s*$/gi,
                $ = f.exec(T.stack) || m.exec(T.stack),
                y = ($ && $[1]) || !1,
                v = ($ && $[2]) || !1,
                C = document.location.href.replace(document.location.hash, ''),
                g,
                b,
                h,
                S = document.getElementsByTagName('script')
              y === C &&
                ((g = document.documentElement.outerHTML),
                (b = new RegExp('(?:[^\\n]+?\\n){0,' + (v - 2) + '}[^<]*<script>([\\d\\D]*?)<\\/script>[\\d\\D]*', 'i')),
                (h = g.replace(b, '$1').trim()))
              for (var E = 0; E < S.length; E++)
                if (
                  S[E].readyState === 'interactive' ||
                  S[E].src === y ||
                  (y === C && S[E].innerHTML && S[E].innerHTML.trim() === h)
                )
                  return S[E]
              return null
            }
          }
          return c
        })
      },
      8925: function (a, s, r) {
        var n = r('c6cd'),
          l = Function.toString
        typeof n.inspectSource != 'function' &&
          (n.inspectSource = function (u) {
            return l.call(u)
          }),
          (a.exports = n.inspectSource)
      },
      '8aa5': function (a, s, r) {
        var n = r('6547').charAt
        a.exports = function (l, u, c) {
          return u + (c ? n(l, u).length : 1)
        }
      },
      '8bbf': function (a, s) {
        a.exports = o
      },
      '90e3': function (a, s) {
        var r = 0,
          n = Math.random()
        a.exports = function (l) {
          return 'Symbol(' + String(l === void 0 ? '' : l) + ')_' + (++r + n).toString(36)
        }
      },
      9112: function (a, s, r) {
        var n = r('83ab'),
          l = r('9bf2'),
          u = r('5c6c')
        a.exports = n
          ? function (c, d, f) {
              return l.f(c, d, u(1, f))
            }
          : function (c, d, f) {
              return (c[d] = f), c
            }
      },
      9263: function (a, s, r) {
        var n = r('ad6d'),
          l = r('9f7f'),
          u = RegExp.prototype.exec,
          c = String.prototype.replace,
          d = u,
          f = (function () {
            var v = /a/,
              C = /b*/g
            return u.call(v, 'a'), u.call(C, 'a'), v.lastIndex !== 0 || C.lastIndex !== 0
          })(),
          m = l.UNSUPPORTED_Y || l.BROKEN_CARET,
          $ = /()??/.exec('')[1] !== void 0,
          y = f || $ || m
        y &&
          (d = function (C) {
            var g = this,
              b,
              h,
              S,
              E,
              T = m && g.sticky,
              O = n.call(g),
              p = g.source,
              x = 0,
              D = C
            return (
              T &&
                ((O = O.replace('y', '')),
                O.indexOf('g') === -1 && (O += 'g'),
                (D = String(C).slice(g.lastIndex)),
                g.lastIndex > 0 &&
                  (!g.multiline ||
                    (g.multiline &&
                      C[g.lastIndex - 1] !==
                        `
`)) &&
                  ((p = '(?: ' + p + ')'), (D = ' ' + D), x++),
                (h = new RegExp('^(?:' + p + ')', O))),
              $ && (h = new RegExp('^' + p + '$(?!\\s)', O)),
              f && (b = g.lastIndex),
              (S = u.call(T ? h : g, D)),
              T
                ? S
                  ? ((S.input = S.input.slice(x)), (S[0] = S[0].slice(x)), (S.index = g.lastIndex), (g.lastIndex += S[0].length))
                  : (g.lastIndex = 0)
                : f && S && (g.lastIndex = g.global ? S.index + S[0].length : b),
              $ &&
                S &&
                S.length > 1 &&
                c.call(S[0], h, function () {
                  for (E = 1; E < arguments.length - 2; E++) arguments[E] === void 0 && (S[E] = void 0)
                }),
              S
            )
          }),
          (a.exports = d)
      },
      '94ca': function (a, s, r) {
        var n = r('d039'),
          l = /#|\.prototype\./,
          u = function ($, y) {
            var v = d[c($)]
            return v == m ? !0 : v == f ? !1 : typeof y == 'function' ? n(y) : !!y
          },
          c = (u.normalize = function ($) {
            return String($).replace(l, '.').toLowerCase()
          }),
          d = (u.data = {}),
          f = (u.NATIVE = 'N'),
          m = (u.POLYFILL = 'P')
        a.exports = u
      },
      '99af': function (a, s, r) {
        var n = r('23e7'),
          l = r('d039'),
          u = r('e8b5'),
          c = r('861d'),
          d = r('7b0b'),
          f = r('50c4'),
          m = r('8418'),
          $ = r('65f0'),
          y = r('1dde'),
          v = r('b622'),
          C = r('2d00'),
          g = v('isConcatSpreadable'),
          b = 9007199254740991,
          h = 'Maximum allowed index exceeded',
          S =
            C >= 51 ||
            !l(function () {
              var p = []
              return (p[g] = !1), p.concat()[0] !== p
            }),
          E = y('concat'),
          T = function (p) {
            if (!c(p)) return !1
            var x = p[g]
            return x !== void 0 ? !!x : u(p)
          },
          O = !S || !E
        n(
          { target: 'Array', proto: !0, forced: O },
          {
            concat: function (x) {
              var D = d(this),
                B = $(D, 0),
                A = 0,
                I,
                L,
                F,
                j,
                R
              for (I = -1, F = arguments.length; I < F; I++)
                if (((R = I === -1 ? D : arguments[I]), T(R))) {
                  if (((j = f(R.length)), A + j > b)) throw TypeError(h)
                  for (L = 0; L < j; L++, A++) L in R && m(B, A, R[L])
                } else {
                  if (A >= b) throw TypeError(h)
                  m(B, A++, R)
                }
              return (B.length = A), B
            },
          }
        )
      },
      '9bdd': function (a, s, r) {
        var n = r('825a')
        a.exports = function (l, u, c, d) {
          try {
            return d ? u(n(c)[0], c[1]) : u(c)
          } catch (m) {
            var f = l.return
            throw (f !== void 0 && n(f.call(l)), m)
          }
        }
      },
      '9bf2': function (a, s, r) {
        var n = r('83ab'),
          l = r('0cfb'),
          u = r('825a'),
          c = r('c04e'),
          d = Object.defineProperty
        s.f = n
          ? d
          : function (m, $, y) {
              if ((u(m), ($ = c($, !0)), u(y), l))
                try {
                  return d(m, $, y)
                } catch {}
              if ('get' in y || 'set' in y) throw TypeError('Accessors not supported')
              return 'value' in y && (m[$] = y.value), m
            }
      },
      '9ed3': function (a, s, r) {
        var n = r('ae93').IteratorPrototype,
          l = r('7c73'),
          u = r('5c6c'),
          c = r('d44e'),
          d = r('3f8c'),
          f = function () {
            return this
          }
        a.exports = function (m, $, y) {
          var v = $ + ' Iterator'
          return (m.prototype = l(n, { next: u(1, y) })), c(m, v, !1, !0), (d[v] = f), m
        }
      },
      '9f7f': function (a, s, r) {
        var n = r('d039')
        function l(u, c) {
          return RegExp(u, c)
        }
        ;(s.UNSUPPORTED_Y = n(function () {
          var u = l('a', 'y')
          return (u.lastIndex = 2), u.exec('abcd') != null
        })),
          (s.BROKEN_CARET = n(function () {
            var u = l('^r', 'gy')
            return (u.lastIndex = 2), u.exec('str') != null
          }))
      },
      a2bf: function (a, s, r) {
        var n = r('e8b5'),
          l = r('50c4'),
          u = r('0366'),
          c = function (d, f, m, $, y, v, C, g) {
            for (var b = y, h = 0, S = C ? u(C, g, 3) : !1, E; h < $; ) {
              if (h in m) {
                if (((E = S ? S(m[h], h, f) : m[h]), v > 0 && n(E))) b = c(d, f, E, l(E.length), b, v - 1) - 1
                else {
                  if (b >= 9007199254740991) throw TypeError('Exceed the acceptable array length')
                  d[b] = E
                }
                b++
              }
              h++
            }
            return b
          }
        a.exports = c
      },
      a352: function (a, s) {
        a.exports = i
      },
      a434: function (a, s, r) {
        var n = r('23e7'),
          l = r('23cb'),
          u = r('a691'),
          c = r('50c4'),
          d = r('7b0b'),
          f = r('65f0'),
          m = r('8418'),
          $ = r('1dde'),
          y = r('ae40'),
          v = $('splice'),
          C = y('splice', { ACCESSORS: !0, 0: 0, 1: 2 }),
          g = Math.max,
          b = Math.min,
          h = 9007199254740991,
          S = 'Maximum allowed length exceeded'
        n(
          { target: 'Array', proto: !0, forced: !v || !C },
          {
            splice: function (T, O) {
              var p = d(this),
                x = c(p.length),
                D = l(T, x),
                B = arguments.length,
                A,
                I,
                L,
                F,
                j,
                R
              if (
                (B === 0 ? (A = I = 0) : B === 1 ? ((A = 0), (I = x - D)) : ((A = B - 2), (I = b(g(u(O), 0), x - D))),
                x + A - I > h)
              )
                throw TypeError(S)
              for (L = f(p, I), F = 0; F < I; F++) (j = D + F), j in p && m(L, F, p[j])
              if (((L.length = I), A < I)) {
                for (F = D; F < x - I; F++) (j = F + I), (R = F + A), j in p ? (p[R] = p[j]) : delete p[R]
                for (F = x; F > x - I + A; F--) delete p[F - 1]
              } else if (A > I) for (F = x - I; F > D; F--) (j = F + I - 1), (R = F + A - 1), j in p ? (p[R] = p[j]) : delete p[R]
              for (F = 0; F < A; F++) p[F + D] = arguments[F + 2]
              return (p.length = x - I + A), L
            },
          }
        )
      },
      a4d3: function (a, s, r) {
        var n = r('23e7'),
          l = r('da84'),
          u = r('d066'),
          c = r('c430'),
          d = r('83ab'),
          f = r('4930'),
          m = r('fdbf'),
          $ = r('d039'),
          y = r('5135'),
          v = r('e8b5'),
          C = r('861d'),
          g = r('825a'),
          b = r('7b0b'),
          h = r('fc6a'),
          S = r('c04e'),
          E = r('5c6c'),
          T = r('7c73'),
          O = r('df75'),
          p = r('241c'),
          x = r('057f'),
          D = r('7418'),
          B = r('06cf'),
          A = r('9bf2'),
          I = r('d1e7'),
          L = r('9112'),
          F = r('6eeb'),
          j = r('5692'),
          R = r('f772'),
          H = r('d012'),
          te = r('90e3'),
          Q = r('b622'),
          z = r('e538'),
          re = r('746f'),
          _ = r('d44e'),
          ee = r('69f3'),
          X = r('b727').forEach,
          Z = R('hidden'),
          ie = 'Symbol',
          ae = 'prototype',
          se = Q('toPrimitive'),
          de = ee.set,
          fe = ee.getterFor(ie),
          oe = Object[ae],
          le = l.Symbol,
          $e = u('JSON', 'stringify'),
          pe = B.f,
          me = A.f,
          qe = x.f,
          Te = I.f,
          ce = j('symbols'),
          ge = j('op-symbols'),
          ve = j('string-to-symbol-registry'),
          he = j('symbol-to-string-registry'),
          ye = j('wks'),
          be = l.QObject,
          Ee = !be || !be[ae] || !be[ae].findChild,
          Ce =
            d &&
            $(function () {
              return (
                T(
                  me({}, 'a', {
                    get: function () {
                      return me(this, 'a', { value: 7 }).a
                    },
                  })
                ).a != 7
              )
            })
              ? function (K, k, M) {
                  var W = pe(oe, k)
                  W && delete oe[k], me(K, k, M), W && K !== oe && me(oe, k, W)
                }
              : me,
          Se = function (K, k) {
            var M = (ce[K] = T(le[ae]))
            return de(M, { type: ie, tag: K, description: k }), d || (M.description = k), M
          },
          w = m
            ? function (K) {
                return typeof K == 'symbol'
              }
            : function (K) {
                return Object(K) instanceof le
              },
          q = function (k, M, W) {
            k === oe && q(ge, M, W), g(k)
            var Y = S(M, !0)
            return (
              g(W),
              y(ce, Y)
                ? (W.enumerable
                    ? (y(k, Z) && k[Z][Y] && (k[Z][Y] = !1), (W = T(W, { enumerable: E(0, !1) })))
                    : (y(k, Z) || me(k, Z, E(1, {})), (k[Z][Y] = !0)),
                  Ce(k, Y, W))
                : me(k, Y, W)
            )
          },
          V = function (k, M) {
            g(k)
            var W = h(M),
              Y = O(W).concat(J(W))
            return (
              X(Y, function (ue) {
                ;(!d || P.call(W, ue)) && q(k, ue, W[ue])
              }),
              k
            )
          },
          N = function (k, M) {
            return M === void 0 ? T(k) : V(T(k), M)
          },
          P = function (k) {
            var M = S(k, !0),
              W = Te.call(this, M)
            return this === oe && y(ce, M) && !y(ge, M)
              ? !1
              : W || !y(this, M) || !y(ce, M) || (y(this, Z) && this[Z][M])
                ? W
                : !0
          },
          U = function (k, M) {
            var W = h(k),
              Y = S(M, !0)
            if (!(W === oe && y(ce, Y) && !y(ge, Y))) {
              var ue = pe(W, Y)
              return ue && y(ce, Y) && !(y(W, Z) && W[Z][Y]) && (ue.enumerable = !0), ue
            }
          },
          G = function (k) {
            var M = qe(h(k)),
              W = []
            return (
              X(M, function (Y) {
                !y(ce, Y) && !y(H, Y) && W.push(Y)
              }),
              W
            )
          },
          J = function (k) {
            var M = k === oe,
              W = qe(M ? ge : h(k)),
              Y = []
            return (
              X(W, function (ue) {
                y(ce, ue) && (!M || y(oe, ue)) && Y.push(ce[ue])
              }),
              Y
            )
          }
        if (
          (f ||
            ((le = function () {
              if (this instanceof le) throw TypeError('Symbol is not a constructor')
              var k = !arguments.length || arguments[0] === void 0 ? void 0 : String(arguments[0]),
                M = te(k),
                W = function (Y) {
                  this === oe && W.call(ge, Y), y(this, Z) && y(this[Z], M) && (this[Z][M] = !1), Ce(this, M, E(1, Y))
                }
              return d && Ee && Ce(oe, M, { configurable: !0, set: W }), Se(M, k)
            }),
            F(le[ae], 'toString', function () {
              return fe(this).tag
            }),
            F(le, 'withoutSetter', function (K) {
              return Se(te(K), K)
            }),
            (I.f = P),
            (A.f = q),
            (B.f = U),
            (p.f = x.f = G),
            (D.f = J),
            (z.f = function (K) {
              return Se(Q(K), K)
            }),
            d &&
              (me(le[ae], 'description', {
                configurable: !0,
                get: function () {
                  return fe(this).description
                },
              }),
              c || F(oe, 'propertyIsEnumerable', P, { unsafe: !0 }))),
          n({ global: !0, wrap: !0, forced: !f, sham: !f }, { Symbol: le }),
          X(O(ye), function (K) {
            re(K)
          }),
          n(
            { target: ie, stat: !0, forced: !f },
            {
              for: function (K) {
                var k = String(K)
                if (y(ve, k)) return ve[k]
                var M = le(k)
                return (ve[k] = M), (he[M] = k), M
              },
              keyFor: function (k) {
                if (!w(k)) throw TypeError(k + ' is not a symbol')
                if (y(he, k)) return he[k]
              },
              useSetter: function () {
                Ee = !0
              },
              useSimple: function () {
                Ee = !1
              },
            }
          ),
          n(
            { target: 'Object', stat: !0, forced: !f, sham: !d },
            { create: N, defineProperty: q, defineProperties: V, getOwnPropertyDescriptor: U }
          ),
          n({ target: 'Object', stat: !0, forced: !f }, { getOwnPropertyNames: G, getOwnPropertySymbols: J }),
          n(
            {
              target: 'Object',
              stat: !0,
              forced: $(function () {
                D.f(1)
              }),
            },
            {
              getOwnPropertySymbols: function (k) {
                return D.f(b(k))
              },
            }
          ),
          $e)
        ) {
          var ne =
            !f ||
            $(function () {
              var K = le()
              return $e([K]) != '[null]' || $e({ a: K }) != '{}' || $e(Object(K)) != '{}'
            })
          n(
            { target: 'JSON', stat: !0, forced: ne },
            {
              stringify: function (k, M, W) {
                for (var Y = [k], ue = 1, Ve; arguments.length > ue; ) Y.push(arguments[ue++])
                if (((Ve = M), !((!C(M) && k === void 0) || w(k))))
                  return (
                    v(M) ||
                      (M = function (Oe, we) {
                        if ((typeof Ve == 'function' && (we = Ve.call(this, Oe, we)), !w(we))) return we
                      }),
                    (Y[1] = M),
                    $e.apply(null, Y)
                  )
              },
            }
          )
        }
        le[ae][se] || L(le[ae], se, le[ae].valueOf), _(le, ie), (H[Z] = !0)
      },
      a630: function (a, s, r) {
        var n = r('23e7'),
          l = r('4df4'),
          u = r('1c7e'),
          c = !u(function (d) {
            Array.from(d)
          })
        n({ target: 'Array', stat: !0, forced: c }, { from: l })
      },
      a640: function (a, s, r) {
        var n = r('d039')
        a.exports = function (l, u) {
          var c = [][l]
          return (
            !!c &&
            n(function () {
              c.call(
                null,
                u ||
                  function () {
                    throw 1
                  },
                1
              )
            })
          )
        }
      },
      a691: function (a, s) {
        var r = Math.ceil,
          n = Math.floor
        a.exports = function (l) {
          return isNaN((l = +l)) ? 0 : (l > 0 ? n : r)(l)
        }
      },
      ab13: function (a, s, r) {
        var n = r('b622'),
          l = n('match')
        a.exports = function (u) {
          var c = /./
          try {
            '/./'[u](c)
          } catch {
            try {
              return (c[l] = !1), '/./'[u](c)
            } catch {}
          }
          return !1
        }
      },
      ac1f: function (a, s, r) {
        var n = r('23e7'),
          l = r('9263')
        n({ target: 'RegExp', proto: !0, forced: /./.exec !== l }, { exec: l })
      },
      ad6d: function (a, s, r) {
        var n = r('825a')
        a.exports = function () {
          var l = n(this),
            u = ''
          return (
            l.global && (u += 'g'),
            l.ignoreCase && (u += 'i'),
            l.multiline && (u += 'm'),
            l.dotAll && (u += 's'),
            l.unicode && (u += 'u'),
            l.sticky && (u += 'y'),
            u
          )
        }
      },
      ae40: function (a, s, r) {
        var n = r('83ab'),
          l = r('d039'),
          u = r('5135'),
          c = Object.defineProperty,
          d = {},
          f = function (m) {
            throw m
          }
        a.exports = function (m, $) {
          if (u(d, m)) return d[m]
          $ || ($ = {})
          var y = [][m],
            v = u($, 'ACCESSORS') ? $.ACCESSORS : !1,
            C = u($, 0) ? $[0] : f,
            g = u($, 1) ? $[1] : void 0
          return (d[m] =
            !!y &&
            !l(function () {
              if (v && !n) return !0
              var b = { length: -1 }
              v ? c(b, 1, { enumerable: !0, get: f }) : (b[1] = 1), y.call(b, C, g)
            }))
        }
      },
      ae93: function (a, s, r) {
        var n = r('e163'),
          l = r('9112'),
          u = r('5135'),
          c = r('b622'),
          d = r('c430'),
          f = c('iterator'),
          m = !1,
          $ = function () {
            return this
          },
          y,
          v,
          C
        ;[].keys && ((C = [].keys()), 'next' in C ? ((v = n(n(C))), v !== Object.prototype && (y = v)) : (m = !0)),
          y == null && (y = {}),
          !d && !u(y, f) && l(y, f, $),
          (a.exports = { IteratorPrototype: y, BUGGY_SAFARI_ITERATORS: m })
      },
      b041: function (a, s, r) {
        var n = r('00ee'),
          l = r('f5df')
        a.exports = n
          ? {}.toString
          : function () {
              return '[object ' + l(this) + ']'
            }
      },
      b0c0: function (a, s, r) {
        var n = r('83ab'),
          l = r('9bf2').f,
          u = Function.prototype,
          c = u.toString,
          d = /^\s*function ([^ (]*)/,
          f = 'name'
        n &&
          !(f in u) &&
          l(u, f, {
            configurable: !0,
            get: function () {
              try {
                return c.call(this).match(d)[1]
              } catch {
                return ''
              }
            },
          })
      },
      b622: function (a, s, r) {
        var n = r('da84'),
          l = r('5692'),
          u = r('5135'),
          c = r('90e3'),
          d = r('4930'),
          f = r('fdbf'),
          m = l('wks'),
          $ = n.Symbol,
          y = f ? $ : ($ && $.withoutSetter) || c
        a.exports = function (v) {
          return u(m, v) || (d && u($, v) ? (m[v] = $[v]) : (m[v] = y('Symbol.' + v))), m[v]
        }
      },
      b64b: function (a, s, r) {
        var n = r('23e7'),
          l = r('7b0b'),
          u = r('df75'),
          c = r('d039'),
          d = c(function () {
            u(1)
          })
        n(
          { target: 'Object', stat: !0, forced: d },
          {
            keys: function (m) {
              return u(l(m))
            },
          }
        )
      },
      b727: function (a, s, r) {
        var n = r('0366'),
          l = r('44ad'),
          u = r('7b0b'),
          c = r('50c4'),
          d = r('65f0'),
          f = [].push,
          m = function ($) {
            var y = $ == 1,
              v = $ == 2,
              C = $ == 3,
              g = $ == 4,
              b = $ == 6,
              h = $ == 5 || b
            return function (S, E, T, O) {
              for (
                var p = u(S),
                  x = l(p),
                  D = n(E, T, 3),
                  B = c(x.length),
                  A = 0,
                  I = O || d,
                  L = y ? I(S, B) : v ? I(S, 0) : void 0,
                  F,
                  j;
                B > A;
                A++
              )
                if ((h || A in x) && ((F = x[A]), (j = D(F, A, p)), $)) {
                  if (y) L[A] = j
                  else if (j)
                    switch ($) {
                      case 3:
                        return !0
                      case 5:
                        return F
                      case 6:
                        return A
                      case 2:
                        f.call(L, F)
                    }
                  else if (g) return !1
                }
              return b ? -1 : C || g ? g : L
            }
          }
        a.exports = { forEach: m(0), map: m(1), filter: m(2), some: m(3), every: m(4), find: m(5), findIndex: m(6) }
      },
      c04e: function (a, s, r) {
        var n = r('861d')
        a.exports = function (l, u) {
          if (!n(l)) return l
          var c, d
          if (
            (u && typeof (c = l.toString) == 'function' && !n((d = c.call(l)))) ||
            (typeof (c = l.valueOf) == 'function' && !n((d = c.call(l)))) ||
            (!u && typeof (c = l.toString) == 'function' && !n((d = c.call(l))))
          )
            return d
          throw TypeError("Can't convert object to primitive value")
        }
      },
      c430: function (a, s) {
        a.exports = !1
      },
      c6b6: function (a, s) {
        var r = {}.toString
        a.exports = function (n) {
          return r.call(n).slice(8, -1)
        }
      },
      c6cd: function (a, s, r) {
        var n = r('da84'),
          l = r('ce4e'),
          u = '__core-js_shared__',
          c = n[u] || l(u, {})
        a.exports = c
      },
      c740: function (a, s, r) {
        var n = r('23e7'),
          l = r('b727').findIndex,
          u = r('44d2'),
          c = r('ae40'),
          d = 'findIndex',
          f = !0,
          m = c(d)
        d in [] &&
          Array(1)[d](function () {
            f = !1
          }),
          n(
            { target: 'Array', proto: !0, forced: f || !m },
            {
              findIndex: function (y) {
                return l(this, y, arguments.length > 1 ? arguments[1] : void 0)
              },
            }
          ),
          u(d)
      },
      c8ba: function (a, s) {
        var r
        r = (function () {
          return this
        })()
        try {
          r = r || new Function('return this')()
        } catch {
          typeof window == 'object' && (r = window)
        }
        a.exports = r
      },
      c975: function (a, s, r) {
        var n = r('23e7'),
          l = r('4d64').indexOf,
          u = r('a640'),
          c = r('ae40'),
          d = [].indexOf,
          f = !!d && 1 / [1].indexOf(1, -0) < 0,
          m = u('indexOf'),
          $ = c('indexOf', { ACCESSORS: !0, 1: 0 })
        n(
          { target: 'Array', proto: !0, forced: f || !m || !$ },
          {
            indexOf: function (v) {
              return f ? d.apply(this, arguments) || 0 : l(this, v, arguments.length > 1 ? arguments[1] : void 0)
            },
          }
        )
      },
      ca84: function (a, s, r) {
        var n = r('5135'),
          l = r('fc6a'),
          u = r('4d64').indexOf,
          c = r('d012')
        a.exports = function (d, f) {
          var m = l(d),
            $ = 0,
            y = [],
            v
          for (v in m) !n(c, v) && n(m, v) && y.push(v)
          for (; f.length > $; ) n(m, (v = f[$++])) && (~u(y, v) || y.push(v))
          return y
        }
      },
      caad: function (a, s, r) {
        var n = r('23e7'),
          l = r('4d64').includes,
          u = r('44d2'),
          c = r('ae40'),
          d = c('indexOf', { ACCESSORS: !0, 1: 0 })
        n(
          { target: 'Array', proto: !0, forced: !d },
          {
            includes: function (m) {
              return l(this, m, arguments.length > 1 ? arguments[1] : void 0)
            },
          }
        ),
          u('includes')
      },
      cc12: function (a, s, r) {
        var n = r('da84'),
          l = r('861d'),
          u = n.document,
          c = l(u) && l(u.createElement)
        a.exports = function (d) {
          return c ? u.createElement(d) : {}
        }
      },
      ce4e: function (a, s, r) {
        var n = r('da84'),
          l = r('9112')
        a.exports = function (u, c) {
          try {
            l(n, u, c)
          } catch {
            n[u] = c
          }
          return c
        }
      },
      d012: function (a, s) {
        a.exports = {}
      },
      d039: function (a, s) {
        a.exports = function (r) {
          try {
            return !!r()
          } catch {
            return !0
          }
        }
      },
      d066: function (a, s, r) {
        var n = r('428f'),
          l = r('da84'),
          u = function (c) {
            return typeof c == 'function' ? c : void 0
          }
        a.exports = function (c, d) {
          return arguments.length < 2 ? u(n[c]) || u(l[c]) : (n[c] && n[c][d]) || (l[c] && l[c][d])
        }
      },
      d1e7: function (a, s, r) {
        var n = {}.propertyIsEnumerable,
          l = Object.getOwnPropertyDescriptor,
          u = l && !n.call({ 1: 2 }, 1)
        s.f = u
          ? function (d) {
              var f = l(this, d)
              return !!f && f.enumerable
            }
          : n
      },
      d28b: function (a, s, r) {
        var n = r('746f')
        n('iterator')
      },
      d2bb: function (a, s, r) {
        var n = r('825a'),
          l = r('3bbe')
        a.exports =
          Object.setPrototypeOf ||
          ('__proto__' in {}
            ? (function () {
                var u = !1,
                  c = {},
                  d
                try {
                  ;(d = Object.getOwnPropertyDescriptor(Object.prototype, '__proto__').set),
                    d.call(c, []),
                    (u = c instanceof Array)
                } catch {}
                return function (m, $) {
                  return n(m), l($), u ? d.call(m, $) : (m.__proto__ = $), m
                }
              })()
            : void 0)
      },
      d3b7: function (a, s, r) {
        var n = r('00ee'),
          l = r('6eeb'),
          u = r('b041')
        n || l(Object.prototype, 'toString', u, { unsafe: !0 })
      },
      d44e: function (a, s, r) {
        var n = r('9bf2').f,
          l = r('5135'),
          u = r('b622'),
          c = u('toStringTag')
        a.exports = function (d, f, m) {
          d && !l((d = m ? d : d.prototype), c) && n(d, c, { configurable: !0, value: f })
        }
      },
      d58f: function (a, s, r) {
        var n = r('1c0b'),
          l = r('7b0b'),
          u = r('44ad'),
          c = r('50c4'),
          d = function (f) {
            return function (m, $, y, v) {
              n($)
              var C = l(m),
                g = u(C),
                b = c(C.length),
                h = f ? b - 1 : 0,
                S = f ? -1 : 1
              if (y < 2)
                for (;;) {
                  if (h in g) {
                    ;(v = g[h]), (h += S)
                    break
                  }
                  if (((h += S), f ? h < 0 : b <= h)) throw TypeError('Reduce of empty array with no initial value')
                }
              for (; f ? h >= 0 : b > h; h += S) h in g && (v = $(v, g[h], h, C))
              return v
            }
          }
        a.exports = { left: d(!1), right: d(!0) }
      },
      d784: function (a, s, r) {
        r('ac1f')
        var n = r('6eeb'),
          l = r('d039'),
          u = r('b622'),
          c = r('9263'),
          d = r('9112'),
          f = u('species'),
          m = !l(function () {
            var g = /./
            return (
              (g.exec = function () {
                var b = []
                return (b.groups = { a: '7' }), b
              }),
              ''.replace(g, '$<a>') !== '7'
            )
          }),
          $ = (function () {
            return 'a'.replace(/./, '$0') === '$0'
          })(),
          y = u('replace'),
          v = (function () {
            return /./[y] ? /./[y]('a', '$0') === '' : !1
          })(),
          C = !l(function () {
            var g = /(?:)/,
              b = g.exec
            g.exec = function () {
              return b.apply(this, arguments)
            }
            var h = 'ab'.split(g)
            return h.length !== 2 || h[0] !== 'a' || h[1] !== 'b'
          })
        a.exports = function (g, b, h, S) {
          var E = u(g),
            T = !l(function () {
              var A = {}
              return (
                (A[E] = function () {
                  return 7
                }),
                ''[g](A) != 7
              )
            }),
            O =
              T &&
              !l(function () {
                var A = !1,
                  I = /a/
                return (
                  g === 'split' &&
                    ((I = {}),
                    (I.constructor = {}),
                    (I.constructor[f] = function () {
                      return I
                    }),
                    (I.flags = ''),
                    (I[E] = /./[E])),
                  (I.exec = function () {
                    return (A = !0), null
                  }),
                  I[E](''),
                  !A
                )
              })
          if (!T || !O || (g === 'replace' && !(m && $ && !v)) || (g === 'split' && !C)) {
            var p = /./[E],
              x = h(
                E,
                ''[g],
                function (A, I, L, F, j) {
                  return I.exec === c
                    ? T && !j
                      ? { done: !0, value: p.call(I, L, F) }
                      : { done: !0, value: A.call(L, I, F) }
                    : { done: !1 }
                },
                { REPLACE_KEEPS_$0: $, REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE: v }
              ),
              D = x[0],
              B = x[1]
            n(String.prototype, g, D),
              n(
                RegExp.prototype,
                E,
                b == 2
                  ? function (A, I) {
                      return B.call(A, this, I)
                    }
                  : function (A) {
                      return B.call(A, this)
                    }
              )
          }
          S && d(RegExp.prototype[E], 'sham', !0)
        }
      },
      d81d: function (a, s, r) {
        var n = r('23e7'),
          l = r('b727').map,
          u = r('1dde'),
          c = r('ae40'),
          d = u('map'),
          f = c('map')
        n(
          { target: 'Array', proto: !0, forced: !d || !f },
          {
            map: function ($) {
              return l(this, $, arguments.length > 1 ? arguments[1] : void 0)
            },
          }
        )
      },
      da84: function (a, s, r) {
        ;(function (n) {
          var l = function (u) {
            return u && u.Math == Math && u
          }
          a.exports =
            l(typeof globalThis == 'object' && globalThis) ||
            l(typeof window == 'object' && window) ||
            l(typeof self == 'object' && self) ||
            l(typeof n == 'object' && n) ||
            Function('return this')()
        }).call(this, r('c8ba'))
      },
      dbb4: function (a, s, r) {
        var n = r('23e7'),
          l = r('83ab'),
          u = r('56ef'),
          c = r('fc6a'),
          d = r('06cf'),
          f = r('8418')
        n(
          { target: 'Object', stat: !0, sham: !l },
          {
            getOwnPropertyDescriptors: function ($) {
              for (var y = c($), v = d.f, C = u(y), g = {}, b = 0, h, S; C.length > b; )
                (S = v(y, (h = C[b++]))), S !== void 0 && f(g, h, S)
              return g
            },
          }
        )
      },
      dbf1: function (a, s, r) {
        ;(function (n) {
          r.d(s, 'a', function () {
            return u
          })
          function l() {
            return typeof window != 'undefined' ? window.console : n.console
          }
          var u = l()
        }).call(this, r('c8ba'))
      },
      ddb0: function (a, s, r) {
        var n = r('da84'),
          l = r('fdbc'),
          u = r('e260'),
          c = r('9112'),
          d = r('b622'),
          f = d('iterator'),
          m = d('toStringTag'),
          $ = u.values
        for (var y in l) {
          var v = n[y],
            C = v && v.prototype
          if (C) {
            if (C[f] !== $)
              try {
                c(C, f, $)
              } catch {
                C[f] = $
              }
            if ((C[m] || c(C, m, y), l[y])) {
              for (var g in u)
                if (C[g] !== u[g])
                  try {
                    c(C, g, u[g])
                  } catch {
                    C[g] = u[g]
                  }
            }
          }
        }
      },
      df75: function (a, s, r) {
        var n = r('ca84'),
          l = r('7839')
        a.exports =
          Object.keys ||
          function (c) {
            return n(c, l)
          }
      },
      e01a: function (a, s, r) {
        var n = r('23e7'),
          l = r('83ab'),
          u = r('da84'),
          c = r('5135'),
          d = r('861d'),
          f = r('9bf2').f,
          m = r('e893'),
          $ = u.Symbol
        if (l && typeof $ == 'function' && (!('description' in $.prototype) || $().description !== void 0)) {
          var y = {},
            v = function () {
              var E = arguments.length < 1 || arguments[0] === void 0 ? void 0 : String(arguments[0]),
                T = this instanceof v ? new $(E) : E === void 0 ? $() : $(E)
              return E === '' && (y[T] = !0), T
            }
          m(v, $)
          var C = (v.prototype = $.prototype)
          C.constructor = v
          var g = C.toString,
            b = String($('test')) == 'Symbol(test)',
            h = /^Symbol\((.*)\)[^)]+$/
          f(C, 'description', {
            configurable: !0,
            get: function () {
              var E = d(this) ? this.valueOf() : this,
                T = g.call(E)
              if (c(y, E)) return ''
              var O = b ? T.slice(7, -1) : T.replace(h, '$1')
              return O === '' ? void 0 : O
            },
          }),
            n({ global: !0, forced: !0 }, { Symbol: v })
        }
      },
      e163: function (a, s, r) {
        var n = r('5135'),
          l = r('7b0b'),
          u = r('f772'),
          c = r('e177'),
          d = u('IE_PROTO'),
          f = Object.prototype
        a.exports = c
          ? Object.getPrototypeOf
          : function (m) {
              return (
                (m = l(m)),
                n(m, d)
                  ? m[d]
                  : typeof m.constructor == 'function' && m instanceof m.constructor
                    ? m.constructor.prototype
                    : m instanceof Object
                      ? f
                      : null
              )
            }
      },
      e177: function (a, s, r) {
        var n = r('d039')
        a.exports = !n(function () {
          function l() {}
          return (l.prototype.constructor = null), Object.getPrototypeOf(new l()) !== l.prototype
        })
      },
      e260: function (a, s, r) {
        var n = r('fc6a'),
          l = r('44d2'),
          u = r('3f8c'),
          c = r('69f3'),
          d = r('7dd0'),
          f = 'Array Iterator',
          m = c.set,
          $ = c.getterFor(f)
        ;(a.exports = d(
          Array,
          'Array',
          function (y, v) {
            m(this, { type: f, target: n(y), index: 0, kind: v })
          },
          function () {
            var y = $(this),
              v = y.target,
              C = y.kind,
              g = y.index++
            return !v || g >= v.length
              ? ((y.target = void 0), { value: void 0, done: !0 })
              : C == 'keys'
                ? { value: g, done: !1 }
                : C == 'values'
                  ? { value: v[g], done: !1 }
                  : { value: [g, v[g]], done: !1 }
          },
          'values'
        )),
          (u.Arguments = u.Array),
          l('keys'),
          l('values'),
          l('entries')
      },
      e439: function (a, s, r) {
        var n = r('23e7'),
          l = r('d039'),
          u = r('fc6a'),
          c = r('06cf').f,
          d = r('83ab'),
          f = l(function () {
            c(1)
          }),
          m = !d || f
        n(
          { target: 'Object', stat: !0, forced: m, sham: !d },
          {
            getOwnPropertyDescriptor: function (y, v) {
              return c(u(y), v)
            },
          }
        )
      },
      e538: function (a, s, r) {
        var n = r('b622')
        s.f = n
      },
      e893: function (a, s, r) {
        var n = r('5135'),
          l = r('56ef'),
          u = r('06cf'),
          c = r('9bf2')
        a.exports = function (d, f) {
          for (var m = l(f), $ = c.f, y = u.f, v = 0; v < m.length; v++) {
            var C = m[v]
            n(d, C) || $(d, C, y(f, C))
          }
        }
      },
      e8b5: function (a, s, r) {
        var n = r('c6b6')
        a.exports =
          Array.isArray ||
          function (u) {
            return n(u) == 'Array'
          }
      },
      e95a: function (a, s, r) {
        var n = r('b622'),
          l = r('3f8c'),
          u = n('iterator'),
          c = Array.prototype
        a.exports = function (d) {
          return d !== void 0 && (l.Array === d || c[u] === d)
        }
      },
      f5df: function (a, s, r) {
        var n = r('00ee'),
          l = r('c6b6'),
          u = r('b622'),
          c = u('toStringTag'),
          d =
            l(
              (function () {
                return arguments
              })()
            ) == 'Arguments',
          f = function (m, $) {
            try {
              return m[$]
            } catch {}
          }
        a.exports = n
          ? l
          : function (m) {
              var $, y, v
              return m === void 0
                ? 'Undefined'
                : m === null
                  ? 'Null'
                  : typeof (y = f(($ = Object(m)), c)) == 'string'
                    ? y
                    : d
                      ? l($)
                      : (v = l($)) == 'Object' && typeof $.callee == 'function'
                        ? 'Arguments'
                        : v
            }
      },
      f772: function (a, s, r) {
        var n = r('5692'),
          l = r('90e3'),
          u = n('keys')
        a.exports = function (c) {
          return u[c] || (u[c] = l(c))
        }
      },
      fb15: function (a, s, r) {
        if ((r.r(s), typeof window != 'undefined')) {
          var n = window.document.currentScript
          {
            var l = r('8875')
            ;(n = l()), 'currentScript' in document || Object.defineProperty(document, 'currentScript', { get: l })
          }
          var u = n && n.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
          u && (r.p = u[1])
        }
        r('99af'), r('4de4'), r('4160'), r('c975'), r('d81d'), r('a434'), r('159b'), r('a4d3'), r('e439'), r('dbb4'), r('b64b')
        function c(w, q, V) {
          return (
            q in w ? Object.defineProperty(w, q, { value: V, enumerable: !0, configurable: !0, writable: !0 }) : (w[q] = V), w
          )
        }
        function d(w, q) {
          var V = Object.keys(w)
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(w)
            q &&
              (N = N.filter(function (P) {
                return Object.getOwnPropertyDescriptor(w, P).enumerable
              })),
              V.push.apply(V, N)
          }
          return V
        }
        function f(w) {
          for (var q = 1; q < arguments.length; q++) {
            var V = arguments[q] != null ? arguments[q] : {}
            q % 2
              ? d(Object(V), !0).forEach(function (N) {
                  c(w, N, V[N])
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(w, Object.getOwnPropertyDescriptors(V))
                : d(Object(V)).forEach(function (N) {
                    Object.defineProperty(w, N, Object.getOwnPropertyDescriptor(V, N))
                  })
          }
          return w
        }
        function m(w) {
          if (Array.isArray(w)) return w
        }
        r('e01a'), r('d28b'), r('e260'), r('d3b7'), r('3ca3'), r('ddb0')
        function $(w, q) {
          if (!(typeof Symbol == 'undefined' || !(Symbol.iterator in Object(w)))) {
            var V = [],
              N = !0,
              P = !1,
              U = void 0
            try {
              for (
                var G = w[Symbol.iterator](), J;
                !(N = (J = G.next()).done) && (V.push(J.value), !(q && V.length === q));
                N = !0
              );
            } catch (ne) {
              ;(P = !0), (U = ne)
            } finally {
              try {
                !N && G.return != null && G.return()
              } finally {
                if (P) throw U
              }
            }
            return V
          }
        }
        r('a630'), r('fb6a'), r('b0c0'), r('25f0')
        function y(w, q) {
          ;(q == null || q > w.length) && (q = w.length)
          for (var V = 0, N = new Array(q); V < q; V++) N[V] = w[V]
          return N
        }
        function v(w, q) {
          if (!!w) {
            if (typeof w == 'string') return y(w, q)
            var V = Object.prototype.toString.call(w).slice(8, -1)
            if ((V === 'Object' && w.constructor && (V = w.constructor.name), V === 'Map' || V === 'Set')) return Array.from(w)
            if (V === 'Arguments' || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(V)) return y(w, q)
          }
        }
        function C() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
        }
        function g(w, q) {
          return m(w) || $(w, q) || v(w, q) || C()
        }
        function b(w) {
          if (Array.isArray(w)) return y(w)
        }
        function h(w) {
          if (typeof Symbol != 'undefined' && Symbol.iterator in Object(w)) return Array.from(w)
        }
        function S() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
        }
        function E(w) {
          return b(w) || h(w) || v(w) || S()
        }
        var T = r('a352'),
          O = r.n(T)
        function p(w) {
          w.parentElement !== null && w.parentElement.removeChild(w)
        }
        function x(w, q, V) {
          var N = V === 0 ? w.children[0] : w.children[V - 1].nextSibling
          w.insertBefore(q, N)
        }
        var D = r('dbf1')
        r('13d5'), r('4fad'), r('ac1f'), r('5319')
        function B(w) {
          var q = Object.create(null)
          return function (N) {
            var P = q[N]
            return P || (q[N] = w(N))
          }
        }
        var A = /-(\w)/g,
          I = B(function (w) {
            return w.replace(A, function (q, V) {
              return V.toUpperCase()
            })
          })
        r('5db7'), r('73d9')
        var L = ['Start', 'Add', 'Remove', 'Update', 'End'],
          F = ['Choose', 'Unchoose', 'Sort', 'Filter', 'Clone'],
          j = ['Move'],
          R = [j, L, F]
            .flatMap(function (w) {
              return w
            })
            .map(function (w) {
              return 'on'.concat(w)
            }),
          H = { manage: j, manageAndEmit: L, emit: F }
        function te(w) {
          return R.indexOf(w) !== -1
        }
        r('caad'), r('2ca0')
        var Q = [
          'a',
          'abbr',
          'address',
          'area',
          'article',
          'aside',
          'audio',
          'b',
          'base',
          'bdi',
          'bdo',
          'blockquote',
          'body',
          'br',
          'button',
          'canvas',
          'caption',
          'cite',
          'code',
          'col',
          'colgroup',
          'data',
          'datalist',
          'dd',
          'del',
          'details',
          'dfn',
          'dialog',
          'div',
          'dl',
          'dt',
          'em',
          'embed',
          'fieldset',
          'figcaption',
          'figure',
          'footer',
          'form',
          'h1',
          'h2',
          'h3',
          'h4',
          'h5',
          'h6',
          'head',
          'header',
          'hgroup',
          'hr',
          'html',
          'i',
          'iframe',
          'img',
          'input',
          'ins',
          'kbd',
          'label',
          'legend',
          'li',
          'link',
          'main',
          'map',
          'mark',
          'math',
          'menu',
          'menuitem',
          'meta',
          'meter',
          'nav',
          'noscript',
          'object',
          'ol',
          'optgroup',
          'option',
          'output',
          'p',
          'param',
          'picture',
          'pre',
          'progress',
          'q',
          'rb',
          'rp',
          'rt',
          'rtc',
          'ruby',
          's',
          'samp',
          'script',
          'section',
          'select',
          'slot',
          'small',
          'source',
          'span',
          'strong',
          'style',
          'sub',
          'summary',
          'sup',
          'svg',
          'table',
          'tbody',
          'td',
          'template',
          'textarea',
          'tfoot',
          'th',
          'thead',
          'time',
          'title',
          'tr',
          'track',
          'u',
          'ul',
          'var',
          'video',
          'wbr',
        ]
        function z(w) {
          return Q.includes(w)
        }
        function re(w) {
          return ['transition-group', 'TransitionGroup'].includes(w)
        }
        function _(w) {
          return (
            ['id', 'class', 'role', 'style'].includes(w) || w.startsWith('data-') || w.startsWith('aria-') || w.startsWith('on')
          )
        }
        function ee(w) {
          return w.reduce(function (q, V) {
            var N = g(V, 2),
              P = N[0],
              U = N[1]
            return (q[P] = U), q
          }, {})
        }
        function X(w) {
          var q = w.$attrs,
            V = w.componentData,
            N = V === void 0 ? {} : V,
            P = ee(
              Object.entries(q).filter(function (U) {
                var G = g(U, 2),
                  J = G[0]
                return G[1], _(J)
              })
            )
          return f(f({}, P), N)
        }
        function Z(w) {
          var q = w.$attrs,
            V = w.callBackBuilder,
            N = ee(ie(q))
          Object.entries(V).forEach(function (U) {
            var G = g(U, 2),
              J = G[0],
              ne = G[1]
            H[J].forEach(function (K) {
              N['on'.concat(K)] = ne(K)
            })
          })
          var P = '[data-draggable]'.concat(N.draggable || '')
          return f(f({}, N), {}, { draggable: P })
        }
        function ie(w) {
          return Object.entries(w)
            .filter(function (q) {
              var V = g(q, 2),
                N = V[0]
              return V[1], !_(N)
            })
            .map(function (q) {
              var V = g(q, 2),
                N = V[0],
                P = V[1]
              return [I(N), P]
            })
            .filter(function (q) {
              var V = g(q, 2),
                N = V[0]
              return V[1], !te(N)
            })
        }
        r('c740')
        function ae(w, q) {
          if (!(w instanceof q)) throw new TypeError('Cannot call a class as a function')
        }
        function se(w, q) {
          for (var V = 0; V < q.length; V++) {
            var N = q[V]
            ;(N.enumerable = N.enumerable || !1),
              (N.configurable = !0),
              'value' in N && (N.writable = !0),
              Object.defineProperty(w, N.key, N)
          }
        }
        function de(w, q, V) {
          return q && se(w.prototype, q), V && se(w, V), w
        }
        var fe = function (q) {
            var V = q.el
            return V
          },
          oe = function (q, V) {
            return (q.__draggable_context = V)
          },
          le = function (q) {
            return q.__draggable_context
          },
          $e = (function () {
            function w(q) {
              var V = q.nodes,
                N = V.header,
                P = V.default,
                U = V.footer,
                G = q.root,
                J = q.realList
              ae(this, w),
                (this.defaultNodes = P),
                (this.children = [].concat(E(N), E(P), E(U))),
                (this.externalComponent = G.externalComponent),
                (this.rootTransition = G.transition),
                (this.tag = G.tag),
                (this.realList = J)
            }
            return (
              de(w, [
                {
                  key: 'render',
                  value: function (V, N) {
                    var P = this.tag,
                      U = this.children,
                      G = this._isRootComponent,
                      J = G
                        ? {
                            default: function () {
                              return U
                            },
                          }
                        : U
                    return V(P, N, J)
                  },
                },
                {
                  key: 'updated',
                  value: function () {
                    var V = this.defaultNodes,
                      N = this.realList
                    V.forEach(function (P, U) {
                      oe(fe(P), { element: N[U], index: U })
                    })
                  },
                },
                {
                  key: 'getUnderlyingVm',
                  value: function (V) {
                    return le(V)
                  },
                },
                {
                  key: 'getVmIndexFromDomIndex',
                  value: function (V, N) {
                    var P = this.defaultNodes,
                      U = P.length,
                      G = N.children,
                      J = G.item(V)
                    if (J === null) return U
                    var ne = le(J)
                    if (ne) return ne.index
                    if (U === 0) return 0
                    var K = fe(P[0]),
                      k = E(G).findIndex(function (M) {
                        return M === K
                      })
                    return V < k ? 0 : U
                  },
                },
                {
                  key: '_isRootComponent',
                  get: function () {
                    return this.externalComponent || this.rootTransition
                  },
                },
              ]),
              w
            )
          })(),
          pe = r('8bbf')
        function me(w, q) {
          var V = w[q]
          return V ? V() : []
        }
        function qe(w) {
          var q = w.$slots,
            V = w.realList,
            N = w.getKey,
            P = V || [],
            U = ['header', 'footer'].map(function (M) {
              return me(q, M)
            }),
            G = g(U, 2),
            J = G[0],
            ne = G[1],
            K = q.item
          if (!K) throw new Error('draggable element must have an item slot')
          var k = P.flatMap(function (M, W) {
            return K({ element: M, index: W }).map(function (Y) {
              return (Y.key = N(M)), (Y.props = f(f({}, Y.props || {}), {}, { 'data-draggable': !0 })), Y
            })
          })
          if (k.length !== P.length) throw new Error('Item slot must have only one child')
          return { header: J, footer: ne, default: k }
        }
        function Te(w) {
          var q = re(w),
            V = !z(w) && !q
          return { transition: q, externalComponent: V, tag: V ? Object(pe.resolveComponent)(w) : q ? pe.TransitionGroup : w }
        }
        function ce(w) {
          var q = w.$slots,
            V = w.tag,
            N = w.realList,
            P = w.getKey,
            U = qe({ $slots: q, realList: N, getKey: P }),
            G = Te(V)
          return new $e({ nodes: U, root: G, realList: N })
        }
        function ge(w, q) {
          var V = this
          Object(pe.nextTick)(function () {
            return V.$emit(w.toLowerCase(), q)
          })
        }
        function ve(w) {
          var q = this
          return function (V, N) {
            if (q.realList !== null) return q['onDrag'.concat(w)](V, N)
          }
        }
        function he(w) {
          var q = this,
            V = ve.call(this, w)
          return function (N, P) {
            V.call(q, N, P), ge.call(q, w, N)
          }
        }
        var ye = null,
          be = {
            list: { type: Array, required: !1, default: null },
            modelValue: { type: Array, required: !1, default: null },
            itemKey: { type: [String, Function], required: !0 },
            clone: {
              type: Function,
              default: function (q) {
                return q
              },
            },
            tag: { type: String, default: 'div' },
            move: { type: Function, default: null },
            componentData: { type: Object, required: !1, default: null },
          },
          Ee = ['update:modelValue', 'change'].concat(
            E(
              [].concat(E(H.manageAndEmit), E(H.emit)).map(function (w) {
                return w.toLowerCase()
              })
            )
          ),
          Ce = Object(pe.defineComponent)({
            name: 'draggable',
            inheritAttrs: !1,
            props: be,
            emits: Ee,
            data: function () {
              return { error: !1 }
            },
            render: function () {
              try {
                this.error = !1
                var q = this.$slots,
                  V = this.$attrs,
                  N = this.tag,
                  P = this.componentData,
                  U = this.realList,
                  G = this.getKey,
                  J = ce({ $slots: q, tag: N, realList: U, getKey: G })
                this.componentStructure = J
                var ne = X({ $attrs: V, componentData: P })
                return J.render(pe.h, ne)
              } catch (K) {
                return (this.error = !0), Object(pe.h)('pre', { style: { color: 'red' } }, K.stack)
              }
            },
            created: function () {
              this.list !== null &&
                this.modelValue !== null &&
                D.a.error('modelValue and list props are mutually exclusive! Please set one or another.')
            },
            mounted: function () {
              var q = this
              if (!this.error) {
                var V = this.$attrs,
                  N = this.$el,
                  P = this.componentStructure
                P.updated()
                var U = Z({
                    $attrs: V,
                    callBackBuilder: {
                      manageAndEmit: function (ne) {
                        return he.call(q, ne)
                      },
                      emit: function (ne) {
                        return ge.bind(q, ne)
                      },
                      manage: function (ne) {
                        return ve.call(q, ne)
                      },
                    },
                  }),
                  G = N.nodeType === 1 ? N : N.parentElement
                ;(this._sortable = new O.a(G, U)), (this.targetDomElement = G), (G.__draggable_component__ = this)
              }
            },
            updated: function () {
              this.componentStructure.updated()
            },
            beforeUnmount: function () {
              this._sortable !== void 0 && this._sortable.destroy()
            },
            computed: {
              realList: function () {
                var q = this.list
                return q || this.modelValue
              },
              getKey: function () {
                var q = this.itemKey
                return typeof q == 'function'
                  ? q
                  : function (V) {
                      return V[q]
                    }
              },
            },
            watch: {
              $attrs: {
                handler: function (q) {
                  var V = this._sortable
                  !V ||
                    ie(q).forEach(function (N) {
                      var P = g(N, 2),
                        U = P[0],
                        G = P[1]
                      V.option(U, G)
                    })
                },
                deep: !0,
              },
            },
            methods: {
              getUnderlyingVm: function (q) {
                return this.componentStructure.getUnderlyingVm(q) || null
              },
              getUnderlyingPotencialDraggableComponent: function (q) {
                return q.__draggable_component__
              },
              emitChanges: function (q) {
                var V = this
                Object(pe.nextTick)(function () {
                  return V.$emit('change', q)
                })
              },
              alterList: function (q) {
                if (this.list) {
                  q(this.list)
                  return
                }
                var V = E(this.modelValue)
                q(V), this.$emit('update:modelValue', V)
              },
              spliceList: function () {
                var q = arguments,
                  V = function (P) {
                    return P.splice.apply(P, E(q))
                  }
                this.alterList(V)
              },
              updatePosition: function (q, V) {
                var N = function (U) {
                  return U.splice(V, 0, U.splice(q, 1)[0])
                }
                this.alterList(N)
              },
              getRelatedContextFromMoveEvent: function (q) {
                var V = q.to,
                  N = q.related,
                  P = this.getUnderlyingPotencialDraggableComponent(V)
                if (!P) return { component: P }
                var U = P.realList,
                  G = { list: U, component: P }
                if (V !== N && U) {
                  var J = P.getUnderlyingVm(N) || {}
                  return f(f({}, J), G)
                }
                return G
              },
              getVmIndexFromDomIndex: function (q) {
                return this.componentStructure.getVmIndexFromDomIndex(q, this.targetDomElement)
              },
              onDragStart: function (q) {
                ;(this.context = this.getUnderlyingVm(q.item)),
                  (q.item._underlying_vm_ = this.clone(this.context.element)),
                  (ye = q.item)
              },
              onDragAdd: function (q) {
                var V = q.item._underlying_vm_
                if (V !== void 0) {
                  p(q.item)
                  var N = this.getVmIndexFromDomIndex(q.newIndex)
                  this.spliceList(N, 0, V)
                  var P = { element: V, newIndex: N }
                  this.emitChanges({ added: P })
                }
              },
              onDragRemove: function (q) {
                if ((x(this.$el, q.item, q.oldIndex), q.pullMode === 'clone')) {
                  p(q.clone)
                  return
                }
                var V = this.context,
                  N = V.index,
                  P = V.element
                this.spliceList(N, 1)
                var U = { element: P, oldIndex: N }
                this.emitChanges({ removed: U })
              },
              onDragUpdate: function (q) {
                p(q.item), x(q.from, q.item, q.oldIndex)
                var V = this.context.index,
                  N = this.getVmIndexFromDomIndex(q.newIndex)
                this.updatePosition(V, N)
                var P = { element: this.context.element, oldIndex: V, newIndex: N }
                this.emitChanges({ moved: P })
              },
              computeFutureIndex: function (q, V) {
                if (!q.element) return 0
                var N = E(V.to.children).filter(function (J) {
                    return J.style.display !== 'none'
                  }),
                  P = N.indexOf(V.related),
                  U = q.component.getVmIndexFromDomIndex(P),
                  G = N.indexOf(ye) !== -1
                return G || !V.willInsertAfter ? U : U + 1
              },
              onDragMove: function (q, V) {
                var N = this.move,
                  P = this.realList
                if (!N || !P) return !0
                var U = this.getRelatedContextFromMoveEvent(q),
                  G = this.computeFutureIndex(U, q),
                  J = f(f({}, this.context), {}, { futureIndex: G }),
                  ne = f(f({}, q), {}, { relatedContext: U, draggedContext: J })
                return N(ne, V)
              },
              onDragEnd: function () {
                ye = null
              },
            },
          }),
          Se = Ce
        s.default = Se
      },
      fb6a: function (a, s, r) {
        var n = r('23e7'),
          l = r('861d'),
          u = r('e8b5'),
          c = r('23cb'),
          d = r('50c4'),
          f = r('fc6a'),
          m = r('8418'),
          $ = r('b622'),
          y = r('1dde'),
          v = r('ae40'),
          C = y('slice'),
          g = v('slice', { ACCESSORS: !0, 0: 0, 1: 2 }),
          b = $('species'),
          h = [].slice,
          S = Math.max
        n(
          { target: 'Array', proto: !0, forced: !C || !g },
          {
            slice: function (T, O) {
              var p = f(this),
                x = d(p.length),
                D = c(T, x),
                B = c(O === void 0 ? x : O, x),
                A,
                I,
                L
              if (
                u(p) &&
                ((A = p.constructor),
                typeof A == 'function' && (A === Array || u(A.prototype))
                  ? (A = void 0)
                  : l(A) && ((A = A[b]), A === null && (A = void 0)),
                A === Array || A === void 0)
              )
                return h.call(p, D, B)
              for (I = new (A === void 0 ? Array : A)(S(B - D, 0)), L = 0; D < B; D++, L++) D in p && m(I, L, p[D])
              return (I.length = L), I
            },
          }
        )
      },
      fc6a: function (a, s, r) {
        var n = r('44ad'),
          l = r('1d80')
        a.exports = function (u) {
          return n(l(u))
        }
      },
      fdbc: function (a, s) {
        a.exports = {
          CSSRuleList: 0,
          CSSStyleDeclaration: 0,
          CSSValueList: 0,
          ClientRectList: 0,
          DOMRectList: 0,
          DOMStringList: 0,
          DOMTokenList: 1,
          DataTransferItemList: 0,
          FileList: 0,
          HTMLAllCollection: 0,
          HTMLCollection: 0,
          HTMLFormElement: 0,
          HTMLSelectElement: 0,
          MediaList: 0,
          MimeTypeArray: 0,
          NamedNodeMap: 0,
          NodeList: 1,
          PaintRequestList: 0,
          Plugin: 0,
          PluginArray: 0,
          SVGLengthList: 0,
          SVGNumberList: 0,
          SVGPathSegList: 0,
          SVGPointList: 0,
          SVGStringList: 0,
          SVGTransformList: 0,
          SourceBufferList: 0,
          StyleSheetList: 0,
          TextTrackCueList: 0,
          TextTrackList: 0,
          TouchList: 0,
        }
      },
      fdbf: function (a, s, r) {
        var n = r('4930')
        a.exports = n && !Symbol.sham && typeof Symbol.iterator == 'symbol'
      },
    }).default
  })
})(vuedraggable_umd)
var Draggable = getDefaultExportFromCjs(vuedraggable_umd.exports),
  freeGlobal = typeof global == 'object' && global && global.Object === Object && global,
  freeGlobal$1 = freeGlobal,
  freeSelf = typeof self == 'object' && self && self.Object === Object && self,
  root = freeGlobal$1 || freeSelf || Function('return this')(),
  root$1 = root,
  Symbol$1 = root$1.Symbol,
  Symbol$2 = Symbol$1,
  objectProto$c = Object.prototype,
  hasOwnProperty$9 = objectProto$c.hasOwnProperty,
  nativeObjectToString$1 = objectProto$c.toString,
  symToStringTag$1 = Symbol$2 ? Symbol$2.toStringTag : void 0
function getRawTag(e) {
  var t = hasOwnProperty$9.call(e, symToStringTag$1),
    o = e[symToStringTag$1]
  try {
    e[symToStringTag$1] = void 0
    var i = !0
  } catch {}
  var a = nativeObjectToString$1.call(e)
  return i && (t ? (e[symToStringTag$1] = o) : delete e[symToStringTag$1]), a
}
var objectProto$b = Object.prototype,
  nativeObjectToString = objectProto$b.toString
function objectToString(e) {
  return nativeObjectToString.call(e)
}
var nullTag = '[object Null]',
  undefinedTag = '[object Undefined]',
  symToStringTag = Symbol$2 ? Symbol$2.toStringTag : void 0
function baseGetTag(e) {
  return e == null
    ? e === void 0
      ? undefinedTag
      : nullTag
    : symToStringTag && symToStringTag in Object(e)
      ? getRawTag(e)
      : objectToString(e)
}
function isObjectLike(e) {
  return e != null && typeof e == 'object'
}
var isArray = Array.isArray,
  isArray$1 = isArray
function isObject(e) {
  var t = typeof e
  return e != null && (t == 'object' || t == 'function')
}
var asyncTag = '[object AsyncFunction]',
  funcTag$2 = '[object Function]',
  genTag$1 = '[object GeneratorFunction]',
  proxyTag = '[object Proxy]'
function isFunction(e) {
  if (!isObject(e)) return !1
  var t = baseGetTag(e)
  return t == funcTag$2 || t == genTag$1 || t == asyncTag || t == proxyTag
}
var coreJsData = root$1['__core-js_shared__'],
  coreJsData$1 = coreJsData,
  maskSrcKey = (function () {
    var e = /[^.]+$/.exec((coreJsData$1 && coreJsData$1.keys && coreJsData$1.keys.IE_PROTO) || '')
    return e ? 'Symbol(src)_1.' + e : ''
  })()
function isMasked(e) {
  return !!maskSrcKey && maskSrcKey in e
}
var funcProto$1 = Function.prototype,
  funcToString$1 = funcProto$1.toString
function toSource(e) {
  if (e != null) {
    try {
      return funcToString$1.call(e)
    } catch {}
    try {
      return e + ''
    } catch {}
  }
  return ''
}
var reRegExpChar = /[\\^$.*+?()[\]{}|]/g,
  reIsHostCtor = /^\[object .+?Constructor\]$/,
  funcProto = Function.prototype,
  objectProto$a = Object.prototype,
  funcToString = funcProto.toString,
  hasOwnProperty$8 = objectProto$a.hasOwnProperty,
  reIsNative = RegExp(
    '^' +
      funcToString
        .call(hasOwnProperty$8)
        .replace(reRegExpChar, '\\$&')
        .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') +
      '$'
  )
function baseIsNative(e) {
  if (!isObject(e) || isMasked(e)) return !1
  var t = isFunction(e) ? reIsNative : reIsHostCtor
  return t.test(toSource(e))
}
function getValue(e, t) {
  return e == null ? void 0 : e[t]
}
function getNative(e, t) {
  var o = getValue(e, t)
  return baseIsNative(o) ? o : void 0
}
var WeakMap = getNative(root$1, 'WeakMap'),
  WeakMap$1 = WeakMap,
  objectCreate = Object.create,
  baseCreate = (function () {
    function e() {}
    return function (t) {
      if (!isObject(t)) return {}
      if (objectCreate) return objectCreate(t)
      e.prototype = t
      var o = new e()
      return (e.prototype = void 0), o
    }
  })(),
  baseCreate$1 = baseCreate
function copyArray(e, t) {
  var o = -1,
    i = e.length
  for (t || (t = Array(i)); ++o < i; ) t[o] = e[o]
  return t
}
var defineProperty = (function () {
    try {
      var e = getNative(Object, 'defineProperty')
      return e({}, '', {}), e
    } catch {}
  })(),
  defineProperty$1 = defineProperty
function arrayEach(e, t) {
  for (var o = -1, i = e == null ? 0 : e.length; ++o < i && t(e[o], o, e) !== !1; );
  return e
}
var MAX_SAFE_INTEGER$1 = 9007199254740991,
  reIsUint = /^(?:0|[1-9]\d*)$/
function isIndex(e, t) {
  var o = typeof e
  return (
    (t = t == null ? MAX_SAFE_INTEGER$1 : t),
    !!t && (o == 'number' || (o != 'symbol' && reIsUint.test(e))) && e > -1 && e % 1 == 0 && e < t
  )
}
function baseAssignValue(e, t, o) {
  t == '__proto__' && defineProperty$1
    ? defineProperty$1(e, t, { configurable: !0, enumerable: !0, value: o, writable: !0 })
    : (e[t] = o)
}
function eq(e, t) {
  return e === t || (e !== e && t !== t)
}
var objectProto$9 = Object.prototype,
  hasOwnProperty$7 = objectProto$9.hasOwnProperty
function assignValue(e, t, o) {
  var i = e[t]
  ;(!(hasOwnProperty$7.call(e, t) && eq(i, o)) || (o === void 0 && !(t in e))) && baseAssignValue(e, t, o)
}
function copyObject(e, t, o, i) {
  var a = !o
  o || (o = {})
  for (var s = -1, r = t.length; ++s < r; ) {
    var n = t[s],
      l = i ? i(o[n], e[n], n, o, e) : void 0
    l === void 0 && (l = e[n]), a ? baseAssignValue(o, n, l) : assignValue(o, n, l)
  }
  return o
}
var MAX_SAFE_INTEGER = 9007199254740991
function isLength(e) {
  return typeof e == 'number' && e > -1 && e % 1 == 0 && e <= MAX_SAFE_INTEGER
}
function isArrayLike(e) {
  return e != null && isLength(e.length) && !isFunction(e)
}
var objectProto$8 = Object.prototype
function isPrototype(e) {
  var t = e && e.constructor,
    o = (typeof t == 'function' && t.prototype) || objectProto$8
  return e === o
}
function baseTimes(e, t) {
  for (var o = -1, i = Array(e); ++o < e; ) i[o] = t(o)
  return i
}
var argsTag$2 = '[object Arguments]'
function baseIsArguments(e) {
  return isObjectLike(e) && baseGetTag(e) == argsTag$2
}
var objectProto$7 = Object.prototype,
  hasOwnProperty$6 = objectProto$7.hasOwnProperty,
  propertyIsEnumerable$1 = objectProto$7.propertyIsEnumerable,
  isArguments = baseIsArguments(
    (function () {
      return arguments
    })()
  )
    ? baseIsArguments
    : function (e) {
        return isObjectLike(e) && hasOwnProperty$6.call(e, 'callee') && !propertyIsEnumerable$1.call(e, 'callee')
      },
  isArguments$1 = isArguments
function stubFalse() {
  return !1
}
var freeExports$2 = typeof exports == 'object' && exports && !exports.nodeType && exports,
  freeModule$2 = freeExports$2 && typeof module == 'object' && module && !module.nodeType && module,
  moduleExports$2 = freeModule$2 && freeModule$2.exports === freeExports$2,
  Buffer$1 = moduleExports$2 ? root$1.Buffer : void 0,
  nativeIsBuffer = Buffer$1 ? Buffer$1.isBuffer : void 0,
  isBuffer = nativeIsBuffer || stubFalse,
  isBuffer$1 = isBuffer,
  argsTag$1 = '[object Arguments]',
  arrayTag$1 = '[object Array]',
  boolTag$2 = '[object Boolean]',
  dateTag$2 = '[object Date]',
  errorTag$1 = '[object Error]',
  funcTag$1 = '[object Function]',
  mapTag$4 = '[object Map]',
  numberTag$2 = '[object Number]',
  objectTag$2 = '[object Object]',
  regexpTag$2 = '[object RegExp]',
  setTag$4 = '[object Set]',
  stringTag$2 = '[object String]',
  weakMapTag$2 = '[object WeakMap]',
  arrayBufferTag$2 = '[object ArrayBuffer]',
  dataViewTag$3 = '[object DataView]',
  float32Tag$2 = '[object Float32Array]',
  float64Tag$2 = '[object Float64Array]',
  int8Tag$2 = '[object Int8Array]',
  int16Tag$2 = '[object Int16Array]',
  int32Tag$2 = '[object Int32Array]',
  uint8Tag$2 = '[object Uint8Array]',
  uint8ClampedTag$2 = '[object Uint8ClampedArray]',
  uint16Tag$2 = '[object Uint16Array]',
  uint32Tag$2 = '[object Uint32Array]',
  typedArrayTags = {}
typedArrayTags[float32Tag$2] =
  typedArrayTags[float64Tag$2] =
  typedArrayTags[int8Tag$2] =
  typedArrayTags[int16Tag$2] =
  typedArrayTags[int32Tag$2] =
  typedArrayTags[uint8Tag$2] =
  typedArrayTags[uint8ClampedTag$2] =
  typedArrayTags[uint16Tag$2] =
  typedArrayTags[uint32Tag$2] =
    !0
typedArrayTags[argsTag$1] =
  typedArrayTags[arrayTag$1] =
  typedArrayTags[arrayBufferTag$2] =
  typedArrayTags[boolTag$2] =
  typedArrayTags[dataViewTag$3] =
  typedArrayTags[dateTag$2] =
  typedArrayTags[errorTag$1] =
  typedArrayTags[funcTag$1] =
  typedArrayTags[mapTag$4] =
  typedArrayTags[numberTag$2] =
  typedArrayTags[objectTag$2] =
  typedArrayTags[regexpTag$2] =
  typedArrayTags[setTag$4] =
  typedArrayTags[stringTag$2] =
  typedArrayTags[weakMapTag$2] =
    !1
function baseIsTypedArray(e) {
  return isObjectLike(e) && isLength(e.length) && !!typedArrayTags[baseGetTag(e)]
}
function baseUnary(e) {
  return function (t) {
    return e(t)
  }
}
var freeExports$1 = typeof exports == 'object' && exports && !exports.nodeType && exports,
  freeModule$1 = freeExports$1 && typeof module == 'object' && module && !module.nodeType && module,
  moduleExports$1 = freeModule$1 && freeModule$1.exports === freeExports$1,
  freeProcess = moduleExports$1 && freeGlobal$1.process,
  nodeUtil = (function () {
    try {
      var e = freeModule$1 && freeModule$1.require && freeModule$1.require('util').types
      return e || (freeProcess && freeProcess.binding && freeProcess.binding('util'))
    } catch {}
  })(),
  nodeUtil$1 = nodeUtil,
  nodeIsTypedArray = nodeUtil$1 && nodeUtil$1.isTypedArray,
  isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray,
  isTypedArray$1 = isTypedArray,
  objectProto$6 = Object.prototype,
  hasOwnProperty$5 = objectProto$6.hasOwnProperty
function arrayLikeKeys(e, t) {
  var o = isArray$1(e),
    i = !o && isArguments$1(e),
    a = !o && !i && isBuffer$1(e),
    s = !o && !i && !a && isTypedArray$1(e),
    r = o || i || a || s,
    n = r ? baseTimes(e.length, String) : [],
    l = n.length
  for (var u in e)
    (t || hasOwnProperty$5.call(e, u)) &&
      !(
        r &&
        (u == 'length' ||
          (a && (u == 'offset' || u == 'parent')) ||
          (s && (u == 'buffer' || u == 'byteLength' || u == 'byteOffset')) ||
          isIndex(u, l))
      ) &&
      n.push(u)
  return n
}
function overArg(e, t) {
  return function (o) {
    return e(t(o))
  }
}
var nativeKeys = overArg(Object.keys, Object),
  nativeKeys$1 = nativeKeys,
  objectProto$5 = Object.prototype,
  hasOwnProperty$4 = objectProto$5.hasOwnProperty
function baseKeys(e) {
  if (!isPrototype(e)) return nativeKeys$1(e)
  var t = []
  for (var o in Object(e)) hasOwnProperty$4.call(e, o) && o != 'constructor' && t.push(o)
  return t
}
function keys(e) {
  return isArrayLike(e) ? arrayLikeKeys(e) : baseKeys(e)
}
function nativeKeysIn(e) {
  var t = []
  if (e != null) for (var o in Object(e)) t.push(o)
  return t
}
var objectProto$4 = Object.prototype,
  hasOwnProperty$3 = objectProto$4.hasOwnProperty
function baseKeysIn(e) {
  if (!isObject(e)) return nativeKeysIn(e)
  var t = isPrototype(e),
    o = []
  for (var i in e) (i == 'constructor' && (t || !hasOwnProperty$3.call(e, i))) || o.push(i)
  return o
}
function keysIn(e) {
  return isArrayLike(e) ? arrayLikeKeys(e, !0) : baseKeysIn(e)
}
var nativeCreate = getNative(Object, 'create'),
  nativeCreate$1 = nativeCreate
function hashClear() {
  ;(this.__data__ = nativeCreate$1 ? nativeCreate$1(null) : {}), (this.size = 0)
}
function hashDelete(e) {
  var t = this.has(e) && delete this.__data__[e]
  return (this.size -= t ? 1 : 0), t
}
var HASH_UNDEFINED$1 = '__lodash_hash_undefined__',
  objectProto$3 = Object.prototype,
  hasOwnProperty$2 = objectProto$3.hasOwnProperty
function hashGet(e) {
  var t = this.__data__
  if (nativeCreate$1) {
    var o = t[e]
    return o === HASH_UNDEFINED$1 ? void 0 : o
  }
  return hasOwnProperty$2.call(t, e) ? t[e] : void 0
}
var objectProto$2 = Object.prototype,
  hasOwnProperty$1 = objectProto$2.hasOwnProperty
function hashHas(e) {
  var t = this.__data__
  return nativeCreate$1 ? t[e] !== void 0 : hasOwnProperty$1.call(t, e)
}
var HASH_UNDEFINED = '__lodash_hash_undefined__'
function hashSet(e, t) {
  var o = this.__data__
  return (this.size += this.has(e) ? 0 : 1), (o[e] = nativeCreate$1 && t === void 0 ? HASH_UNDEFINED : t), this
}
function Hash(e) {
  var t = -1,
    o = e == null ? 0 : e.length
  for (this.clear(); ++t < o; ) {
    var i = e[t]
    this.set(i[0], i[1])
  }
}
Hash.prototype.clear = hashClear
Hash.prototype.delete = hashDelete
Hash.prototype.get = hashGet
Hash.prototype.has = hashHas
Hash.prototype.set = hashSet
function listCacheClear() {
  ;(this.__data__ = []), (this.size = 0)
}
function assocIndexOf(e, t) {
  for (var o = e.length; o--; ) if (eq(e[o][0], t)) return o
  return -1
}
var arrayProto = Array.prototype,
  splice = arrayProto.splice
function listCacheDelete(e) {
  var t = this.__data__,
    o = assocIndexOf(t, e)
  if (o < 0) return !1
  var i = t.length - 1
  return o == i ? t.pop() : splice.call(t, o, 1), --this.size, !0
}
function listCacheGet(e) {
  var t = this.__data__,
    o = assocIndexOf(t, e)
  return o < 0 ? void 0 : t[o][1]
}
function listCacheHas(e) {
  return assocIndexOf(this.__data__, e) > -1
}
function listCacheSet(e, t) {
  var o = this.__data__,
    i = assocIndexOf(o, e)
  return i < 0 ? (++this.size, o.push([e, t])) : (o[i][1] = t), this
}
function ListCache(e) {
  var t = -1,
    o = e == null ? 0 : e.length
  for (this.clear(); ++t < o; ) {
    var i = e[t]
    this.set(i[0], i[1])
  }
}
ListCache.prototype.clear = listCacheClear
ListCache.prototype.delete = listCacheDelete
ListCache.prototype.get = listCacheGet
ListCache.prototype.has = listCacheHas
ListCache.prototype.set = listCacheSet
var Map = getNative(root$1, 'Map'),
  Map$1 = Map
function mapCacheClear() {
  ;(this.size = 0), (this.__data__ = { hash: new Hash(), map: new (Map$1 || ListCache)(), string: new Hash() })
}
function isKeyable(e) {
  var t = typeof e
  return t == 'string' || t == 'number' || t == 'symbol' || t == 'boolean' ? e !== '__proto__' : e === null
}
function getMapData(e, t) {
  var o = e.__data__
  return isKeyable(t) ? o[typeof t == 'string' ? 'string' : 'hash'] : o.map
}
function mapCacheDelete(e) {
  var t = getMapData(this, e).delete(e)
  return (this.size -= t ? 1 : 0), t
}
function mapCacheGet(e) {
  return getMapData(this, e).get(e)
}
function mapCacheHas(e) {
  return getMapData(this, e).has(e)
}
function mapCacheSet(e, t) {
  var o = getMapData(this, e),
    i = o.size
  return o.set(e, t), (this.size += o.size == i ? 0 : 1), this
}
function MapCache(e) {
  var t = -1,
    o = e == null ? 0 : e.length
  for (this.clear(); ++t < o; ) {
    var i = e[t]
    this.set(i[0], i[1])
  }
}
MapCache.prototype.clear = mapCacheClear
MapCache.prototype.delete = mapCacheDelete
MapCache.prototype.get = mapCacheGet
MapCache.prototype.has = mapCacheHas
MapCache.prototype.set = mapCacheSet
function arrayPush(e, t) {
  for (var o = -1, i = t.length, a = e.length; ++o < i; ) e[a + o] = t[o]
  return e
}
var getPrototype = overArg(Object.getPrototypeOf, Object),
  getPrototype$1 = getPrototype
function stackClear() {
  ;(this.__data__ = new ListCache()), (this.size = 0)
}
function stackDelete(e) {
  var t = this.__data__,
    o = t.delete(e)
  return (this.size = t.size), o
}
function stackGet(e) {
  return this.__data__.get(e)
}
function stackHas(e) {
  return this.__data__.has(e)
}
var LARGE_ARRAY_SIZE = 200
function stackSet(e, t) {
  var o = this.__data__
  if (o instanceof ListCache) {
    var i = o.__data__
    if (!Map$1 || i.length < LARGE_ARRAY_SIZE - 1) return i.push([e, t]), (this.size = ++o.size), this
    o = this.__data__ = new MapCache(i)
  }
  return o.set(e, t), (this.size = o.size), this
}
function Stack(e) {
  var t = (this.__data__ = new ListCache(e))
  this.size = t.size
}
Stack.prototype.clear = stackClear
Stack.prototype.delete = stackDelete
Stack.prototype.get = stackGet
Stack.prototype.has = stackHas
Stack.prototype.set = stackSet
function baseAssign(e, t) {
  return e && copyObject(t, keys(t), e)
}
function baseAssignIn(e, t) {
  return e && copyObject(t, keysIn(t), e)
}
var freeExports = typeof exports == 'object' && exports && !exports.nodeType && exports,
  freeModule = freeExports && typeof module == 'object' && module && !module.nodeType && module,
  moduleExports = freeModule && freeModule.exports === freeExports,
  Buffer = moduleExports ? root$1.Buffer : void 0,
  allocUnsafe = Buffer ? Buffer.allocUnsafe : void 0
function cloneBuffer(e, t) {
  if (t) return e.slice()
  var o = e.length,
    i = allocUnsafe ? allocUnsafe(o) : new e.constructor(o)
  return e.copy(i), i
}
function arrayFilter(e, t) {
  for (var o = -1, i = e == null ? 0 : e.length, a = 0, s = []; ++o < i; ) {
    var r = e[o]
    t(r, o, e) && (s[a++] = r)
  }
  return s
}
function stubArray() {
  return []
}
var objectProto$1 = Object.prototype,
  propertyIsEnumerable = objectProto$1.propertyIsEnumerable,
  nativeGetSymbols$1 = Object.getOwnPropertySymbols,
  getSymbols = nativeGetSymbols$1
    ? function (e) {
        return e == null
          ? []
          : ((e = Object(e)),
            arrayFilter(nativeGetSymbols$1(e), function (t) {
              return propertyIsEnumerable.call(e, t)
            }))
      }
    : stubArray,
  getSymbols$1 = getSymbols
function copySymbols(e, t) {
  return copyObject(e, getSymbols$1(e), t)
}
var nativeGetSymbols = Object.getOwnPropertySymbols,
  getSymbolsIn = nativeGetSymbols
    ? function (e) {
        for (var t = []; e; ) arrayPush(t, getSymbols$1(e)), (e = getPrototype$1(e))
        return t
      }
    : stubArray,
  getSymbolsIn$1 = getSymbolsIn
function copySymbolsIn(e, t) {
  return copyObject(e, getSymbolsIn$1(e), t)
}
function baseGetAllKeys(e, t, o) {
  var i = t(e)
  return isArray$1(e) ? i : arrayPush(i, o(e))
}
function getAllKeys(e) {
  return baseGetAllKeys(e, keys, getSymbols$1)
}
function getAllKeysIn(e) {
  return baseGetAllKeys(e, keysIn, getSymbolsIn$1)
}
var DataView = getNative(root$1, 'DataView'),
  DataView$1 = DataView,
  Promise$1 = getNative(root$1, 'Promise'),
  Promise$2 = Promise$1,
  Set = getNative(root$1, 'Set'),
  Set$1 = Set,
  mapTag$3 = '[object Map]',
  objectTag$1 = '[object Object]',
  promiseTag = '[object Promise]',
  setTag$3 = '[object Set]',
  weakMapTag$1 = '[object WeakMap]',
  dataViewTag$2 = '[object DataView]',
  dataViewCtorString = toSource(DataView$1),
  mapCtorString = toSource(Map$1),
  promiseCtorString = toSource(Promise$2),
  setCtorString = toSource(Set$1),
  weakMapCtorString = toSource(WeakMap$1),
  getTag = baseGetTag
;((DataView$1 && getTag(new DataView$1(new ArrayBuffer(1))) != dataViewTag$2) ||
  (Map$1 && getTag(new Map$1()) != mapTag$3) ||
  (Promise$2 && getTag(Promise$2.resolve()) != promiseTag) ||
  (Set$1 && getTag(new Set$1()) != setTag$3) ||
  (WeakMap$1 && getTag(new WeakMap$1()) != weakMapTag$1)) &&
  (getTag = function (e) {
    var t = baseGetTag(e),
      o = t == objectTag$1 ? e.constructor : void 0,
      i = o ? toSource(o) : ''
    if (i)
      switch (i) {
        case dataViewCtorString:
          return dataViewTag$2
        case mapCtorString:
          return mapTag$3
        case promiseCtorString:
          return promiseTag
        case setCtorString:
          return setTag$3
        case weakMapCtorString:
          return weakMapTag$1
      }
    return t
  })
var getTag$1 = getTag,
  objectProto = Object.prototype,
  hasOwnProperty = objectProto.hasOwnProperty
function initCloneArray(e) {
  var t = e.length,
    o = new e.constructor(t)
  return t && typeof e[0] == 'string' && hasOwnProperty.call(e, 'index') && ((o.index = e.index), (o.input = e.input)), o
}
var Uint8Array$1 = root$1.Uint8Array,
  Uint8Array$2 = Uint8Array$1
function cloneArrayBuffer(e) {
  var t = new e.constructor(e.byteLength)
  return new Uint8Array$2(t).set(new Uint8Array$2(e)), t
}
function cloneDataView(e, t) {
  var o = t ? cloneArrayBuffer(e.buffer) : e.buffer
  return new e.constructor(o, e.byteOffset, e.byteLength)
}
var reFlags = /\w*$/
function cloneRegExp(e) {
  var t = new e.constructor(e.source, reFlags.exec(e))
  return (t.lastIndex = e.lastIndex), t
}
var symbolProto = Symbol$2 ? Symbol$2.prototype : void 0,
  symbolValueOf = symbolProto ? symbolProto.valueOf : void 0
function cloneSymbol(e) {
  return symbolValueOf ? Object(symbolValueOf.call(e)) : {}
}
function cloneTypedArray(e, t) {
  var o = t ? cloneArrayBuffer(e.buffer) : e.buffer
  return new e.constructor(o, e.byteOffset, e.length)
}
var boolTag$1 = '[object Boolean]',
  dateTag$1 = '[object Date]',
  mapTag$2 = '[object Map]',
  numberTag$1 = '[object Number]',
  regexpTag$1 = '[object RegExp]',
  setTag$2 = '[object Set]',
  stringTag$1 = '[object String]',
  symbolTag$1 = '[object Symbol]',
  arrayBufferTag$1 = '[object ArrayBuffer]',
  dataViewTag$1 = '[object DataView]',
  float32Tag$1 = '[object Float32Array]',
  float64Tag$1 = '[object Float64Array]',
  int8Tag$1 = '[object Int8Array]',
  int16Tag$1 = '[object Int16Array]',
  int32Tag$1 = '[object Int32Array]',
  uint8Tag$1 = '[object Uint8Array]',
  uint8ClampedTag$1 = '[object Uint8ClampedArray]',
  uint16Tag$1 = '[object Uint16Array]',
  uint32Tag$1 = '[object Uint32Array]'
function initCloneByTag(e, t, o) {
  var i = e.constructor
  switch (t) {
    case arrayBufferTag$1:
      return cloneArrayBuffer(e)
    case boolTag$1:
    case dateTag$1:
      return new i(+e)
    case dataViewTag$1:
      return cloneDataView(e, o)
    case float32Tag$1:
    case float64Tag$1:
    case int8Tag$1:
    case int16Tag$1:
    case int32Tag$1:
    case uint8Tag$1:
    case uint8ClampedTag$1:
    case uint16Tag$1:
    case uint32Tag$1:
      return cloneTypedArray(e, o)
    case mapTag$2:
      return new i()
    case numberTag$1:
    case stringTag$1:
      return new i(e)
    case regexpTag$1:
      return cloneRegExp(e)
    case setTag$2:
      return new i()
    case symbolTag$1:
      return cloneSymbol(e)
  }
}
function initCloneObject(e) {
  return typeof e.constructor == 'function' && !isPrototype(e) ? baseCreate$1(getPrototype$1(e)) : {}
}
var mapTag$1 = '[object Map]'
function baseIsMap(e) {
  return isObjectLike(e) && getTag$1(e) == mapTag$1
}
var nodeIsMap = nodeUtil$1 && nodeUtil$1.isMap,
  isMap = nodeIsMap ? baseUnary(nodeIsMap) : baseIsMap,
  isMap$1 = isMap,
  setTag$1 = '[object Set]'
function baseIsSet(e) {
  return isObjectLike(e) && getTag$1(e) == setTag$1
}
var nodeIsSet = nodeUtil$1 && nodeUtil$1.isSet,
  isSet = nodeIsSet ? baseUnary(nodeIsSet) : baseIsSet,
  isSet$1 = isSet,
  CLONE_DEEP_FLAG$1 = 1,
  CLONE_FLAT_FLAG = 2,
  CLONE_SYMBOLS_FLAG$1 = 4,
  argsTag = '[object Arguments]',
  arrayTag = '[object Array]',
  boolTag = '[object Boolean]',
  dateTag = '[object Date]',
  errorTag = '[object Error]',
  funcTag = '[object Function]',
  genTag = '[object GeneratorFunction]',
  mapTag = '[object Map]',
  numberTag = '[object Number]',
  objectTag = '[object Object]',
  regexpTag = '[object RegExp]',
  setTag = '[object Set]',
  stringTag = '[object String]',
  symbolTag = '[object Symbol]',
  weakMapTag = '[object WeakMap]',
  arrayBufferTag = '[object ArrayBuffer]',
  dataViewTag = '[object DataView]',
  float32Tag = '[object Float32Array]',
  float64Tag = '[object Float64Array]',
  int8Tag = '[object Int8Array]',
  int16Tag = '[object Int16Array]',
  int32Tag = '[object Int32Array]',
  uint8Tag = '[object Uint8Array]',
  uint8ClampedTag = '[object Uint8ClampedArray]',
  uint16Tag = '[object Uint16Array]',
  uint32Tag = '[object Uint32Array]',
  cloneableTags = {}
cloneableTags[argsTag] =
  cloneableTags[arrayTag] =
  cloneableTags[arrayBufferTag] =
  cloneableTags[dataViewTag] =
  cloneableTags[boolTag] =
  cloneableTags[dateTag] =
  cloneableTags[float32Tag] =
  cloneableTags[float64Tag] =
  cloneableTags[int8Tag] =
  cloneableTags[int16Tag] =
  cloneableTags[int32Tag] =
  cloneableTags[mapTag] =
  cloneableTags[numberTag] =
  cloneableTags[objectTag] =
  cloneableTags[regexpTag] =
  cloneableTags[setTag] =
  cloneableTags[stringTag] =
  cloneableTags[symbolTag] =
  cloneableTags[uint8Tag] =
  cloneableTags[uint8ClampedTag] =
  cloneableTags[uint16Tag] =
  cloneableTags[uint32Tag] =
    !0
cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = !1
function baseClone(e, t, o, i, a, s) {
  var r,
    n = t & CLONE_DEEP_FLAG$1,
    l = t & CLONE_FLAT_FLAG,
    u = t & CLONE_SYMBOLS_FLAG$1
  if ((o && (r = a ? o(e, i, a, s) : o(e)), r !== void 0)) return r
  if (!isObject(e)) return e
  var c = isArray$1(e)
  if (c) {
    if (((r = initCloneArray(e)), !n)) return copyArray(e, r)
  } else {
    var d = getTag$1(e),
      f = d == funcTag || d == genTag
    if (isBuffer$1(e)) return cloneBuffer(e, n)
    if (d == objectTag || d == argsTag || (f && !a)) {
      if (((r = l || f ? {} : initCloneObject(e)), !n))
        return l ? copySymbolsIn(e, baseAssignIn(r, e)) : copySymbols(e, baseAssign(r, e))
    } else {
      if (!cloneableTags[d]) return a ? e : {}
      r = initCloneByTag(e, d, n)
    }
  }
  s || (s = new Stack())
  var m = s.get(e)
  if (m) return m
  s.set(e, r),
    isSet$1(e)
      ? e.forEach(function (v) {
          r.add(baseClone(v, t, o, v, e, s))
        })
      : isMap$1(e) &&
        e.forEach(function (v, C) {
          r.set(C, baseClone(v, t, o, C, e, s))
        })
  var $ = u ? (l ? getAllKeysIn : getAllKeys) : l ? keysIn : keys,
    y = c ? void 0 : $(e)
  return (
    arrayEach(y || e, function (v, C) {
      y && ((C = v), (v = e[C])), assignValue(r, C, baseClone(v, t, o, C, e, s))
    }),
    r
  )
}
var CLONE_DEEP_FLAG = 1,
  CLONE_SYMBOLS_FLAG = 4
function cloneDeep(e) {
  return baseClone(e, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG)
}
const _hoisted_1$a = { class: 'widget-title' },
  _hoisted_2$6 = { key: 0, class: 'widget-item' }
function cloneWidget(e) {
  const t = Math.random().toString(36).substring(2, 9)
  return (
    (e = cloneDeep({ ...e, key: t, model: `${e.type}_${t}` })),
    e.type === 'grid' &&
      e.columns.forEach((o) => {
        o.list = o.list.map(cloneWidget)
      }),
    e
  )
}
const _sfc_main$d = require$$0.defineComponent({
  __name: 'ComponentGroup',
  props: { fields: {}, title: {}, list: {} },
  setup(e) {
    return (t, o) => (
      require$$0.openBlock(),
      require$$0.createElementBlock(
        require$$0.Fragment,
        null,
        [
          require$$0.createElementVNode('div', _hoisted_1$a, require$$0.toDisplayString(t.title), 1),
          require$$0.createVNode(
            require$$0.unref(Draggable),
            {
              tag: 'ul',
              'item-key': 'type',
              group: { name: 'form-design', pull: 'clone', put: !1 },
              clone: cloneWidget,
              sort: !1,
              list: t.list,
            },
            {
              item: require$$0.withCtx(({ element: i }) => [
                t.fields.includes(i.type)
                  ? (require$$0.openBlock(),
                    require$$0.createElementBlock('li', _hoisted_2$6, [
                      require$$0.createElementVNode('i', { class: require$$0.normalizeClass('custom:' + i.type) }, null, 2),
                      require$$0.createElementVNode('span', null, require$$0.toDisplayString(i.label), 1),
                    ]))
                  : require$$0.createCommentVNode('', !0),
              ]),
              _: 1,
            },
            8,
            ['list']
          ),
        ],
        64
      )
    )
  },
})
function isExternal(e) {
  return /^(https?:|mailto:|tel:)/.test(e)
}
function copy(e) {
  const t = document.createElement('textarea')
  ;(t.value = e), document.body.appendChild(t), t.select(), document.execCommand('copy'), document.body.removeChild(t)
}
var _export_sfc = (e, t) => {
  const o = e.__vccOpts || e
  for (const [i, a] of t) o[i] = a
  return o
}
const _sfc_main$c = require$$0.defineComponent({
  name: 'SvgIcon',
  props: { iconClass: { type: String, required: !0 }, className: { type: String, default: '' } },
  setup(e) {
    const t = require$$0.computed(() => isExternal(e.iconClass)),
      o = require$$0.computed(() => `${e.iconClass}`),
      i = require$$0.computed(() => (e.className ? `svg-icon ${e.className}` : 'svg-icon')),
      a = require$$0.computed(() => ({
        mask: `url(${e.iconClass}) no-repeat 50% 50%`,
        '-webkit-mask': `url(${e.iconClass}) no-repeat 50% 50%`,
      }))
    function s() {
      return e.iconClass
    }
    return { isExternal: t, iconName: o, svgClass: i, styleExternalIcon: a, getSvgUrl: s }
  },
})
function _sfc_render$b(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('Rank'),
    n = require$$0.resolveComponent('el-icon')
  return e.isExternal
    ? (require$$0.openBlock(),
      require$$0.createBlock(
        n,
        { key: 0, style: {}, class: require$$0.normalizeClass(['svg-external-icon svg-icon', e.svgClass]) },
        { default: require$$0.withCtx(() => [require$$0.createVNode(r)]), _: 1 },
        8,
        ['class']
      ))
    : (require$$0.openBlock(),
      require$$0.createBlock(
        n,
        { key: 1, class: require$$0.normalizeClass(['svg-icon', e.svgClass]) },
        {
          default: require$$0.withCtx(() => [
            (require$$0.openBlock(), require$$0.createBlock(require$$0.resolveDynamicComponent(e.iconName))),
          ]),
          _: 1,
        },
        8,
        ['class']
      ))
}
var SvgIcon = _export_sfc(_sfc_main$c, [['render', _sfc_render$b]])
const _sfc_main$b = require$$0.defineComponent({
    name: 'CustomHeader',
    components: { SvgIcon },
    emits: ['uploadJson', 'clearable', 'preview', 'generateJson', 'generateCode'],
  }),
  _hoisted_1$9 = { class: 'btn-bar-dispose' }
function _sfc_render$a(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('SvgIcon'),
    n = require$$0.resolveComponent('el-button'),
    l = require$$0.resolveComponent('el-header')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      l,
      { class: 'btn-bar' },
      {
        default: require$$0.withCtx(() => [
          require$$0.renderSlot(e.$slots, 'default'),
          require$$0.createElementVNode('div', _hoisted_1$9, [
            e.$attrs.uploadJson
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  n,
                  { key: 0, link: '', onClick: t[0] || (t[0] = (u) => e.$emit('uploadJson')) },
                  {
                    icon: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'upload' })]),
                    default: require$$0.withCtx(() => [require$$0.createTextVNode(' \u5BFC\u5165JSON ')]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.$attrs.clearable
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  n,
                  { key: 1, link: '', onClick: t[1] || (t[1] = (u) => e.$emit('clearable')) },
                  {
                    icon: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'Delete' })]),
                    default: require$$0.withCtx(() => [require$$0.createTextVNode(' \u6E05\u7A7A ')]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.$attrs.preview
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  n,
                  { key: 2, link: '', onClick: t[2] || (t[2] = (u) => e.$emit('preview')) },
                  {
                    icon: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'View' })]),
                    default: require$$0.withCtx(() => [require$$0.createTextVNode(' \u9884\u89C8 ')]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.$attrs.generateJson
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  n,
                  { key: 3, link: '', onClick: t[3] || (t[3] = (u) => e.$emit('generateJson')) },
                  {
                    icon: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'Document' })]),
                    default: require$$0.withCtx(() => [require$$0.createTextVNode(' \u751F\u6210JSON ')]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.$attrs.generateCode
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  n,
                  { key: 4, link: '', onClick: t[4] || (t[4] = (u) => e.$emit('generateCode')) },
                  {
                    icon: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'DocumentChecked' })]),
                    default: require$$0.withCtx(() => [require$$0.createTextVNode(' \u751F\u6210\u4EE3\u7801 ')]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
          ]),
        ]),
        _: 3,
      }
    )
  )
}
var ElCustomHeader = _export_sfc(_sfc_main$b, [['render', _sfc_render$a]])
let getRandomValues
const rnds8 = new Uint8Array(16)
function rng() {
  if (
    !getRandomValues &&
    ((getRandomValues = typeof crypto != 'undefined' && crypto.getRandomValues && crypto.getRandomValues.bind(crypto)),
    !getRandomValues)
  )
    throw new Error('crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported')
  return getRandomValues(rnds8)
}
const byteToHex = []
for (let e = 0; e < 256; ++e) byteToHex.push((e + 256).toString(16).slice(1))
function unsafeStringify(e, t = 0) {
  return (
    byteToHex[e[t + 0]] +
    byteToHex[e[t + 1]] +
    byteToHex[e[t + 2]] +
    byteToHex[e[t + 3]] +
    '-' +
    byteToHex[e[t + 4]] +
    byteToHex[e[t + 5]] +
    '-' +
    byteToHex[e[t + 6]] +
    byteToHex[e[t + 7]] +
    '-' +
    byteToHex[e[t + 8]] +
    byteToHex[e[t + 9]] +
    '-' +
    byteToHex[e[t + 10]] +
    byteToHex[e[t + 11]] +
    byteToHex[e[t + 12]] +
    byteToHex[e[t + 13]] +
    byteToHex[e[t + 14]] +
    byteToHex[e[t + 15]]
  ).toLowerCase()
}
const randomUUID = typeof crypto != 'undefined' && crypto.randomUUID && crypto.randomUUID.bind(crypto)
var native = { randomUUID }
function v4(e, t, o) {
  if (native.randomUUID && !t && !e) return native.randomUUID()
  e = e || {}
  const i = e.random || (e.rng || rng)()
  if (((i[6] = (i[6] & 15) | 64), (i[8] = (i[8] & 63) | 128), t)) {
    o = o || 0
    for (let a = 0; a < 16; ++a) t[o + a] = i[a]
    return t
  }
  return unsafeStringify(i)
}
const _sfc_main$a = require$$0.defineComponent({
    name: 'RichTextEditor',
    props: { value: { type: String, default: '' }, disable: { type: Boolean, default: !1 } },
    emits: ['update:value'],
    setup(e, t) {
      const o = require$$0.ref(),
        i = require$$0.computed({ set: (s) => t.emit('update:value', s), get: () => e.value })
      let a
      return (
        require$$0.onMounted(() => {
          ;(a = new WangEditor(o.value)),
            Object.assign(a.config, { zIndex: 9, onchange: (s) => (i.value = s) }),
            a.create(),
            require$$0.watchEffect(() => (a && e.disable ? a.disable() : a == null ? void 0 : a.enable()))
        }),
        require$$0.onBeforeUnmount(() => {
          a && a.destroy(), (a = null)
        }),
        { editor: o }
      )
    },
  }),
  _hoisted_1$8 = { ref: 'editor' }
function _sfc_render$9(e, t, o, i, a, s) {
  return require$$0.openBlock(), require$$0.createElementBlock('div', _hoisted_1$8, null, 512)
}
var RichTextEditor = _export_sfc(_sfc_main$a, [['render', _sfc_render$9]])
const _sfc_main$9 = require$$0.defineComponent({
    name: 'WidgetFormItem',
    components: { SvgIcon, RichTextEditor },
    props: { config: { type: Object, required: !0 }, element: { type: Object, required: !0 }, selectWidget: { type: Object } },
    emits: ['copy', 'delete'],
    setup(e) {
      const t = require$$0.inject('Modules'),
        o = require$$0.ref()
      if (typeof e.element.modulePath == 'string') {
        const i = `../v_modules/${e.element.modulePath}`
        t[i] &&
          t[i]().then((a) => {
            o.value = require$$0.markRaw(a.default)
          })
      }
      return { component: o }
    },
  }),
  _hoisted_1$7 = { class: 'widget-item-container' },
  _hoisted_2$5 = { key: 0, class: 'widget-view-action' },
  _hoisted_3$2 = { key: 1, class: 'widget-view-drag' }
function _sfc_render$8(e, t, o, i, a, s) {
  var l, u
  const r = require$$0.resolveComponent('el-form-item'),
    n = require$$0.resolveComponent('SvgIcon')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock('div', _hoisted_1$7, [
      require$$0.createVNode(
        r,
        { label: e.element.label, prop: e.element.model },
        {
          default: require$$0.withCtx(() => [
            (require$$0.openBlock(),
            require$$0.createBlock(require$$0.resolveDynamicComponent(e.component), { module: e.element }, null, 8, ['module'])),
          ]),
          _: 1,
        },
        8,
        ['label', 'prop']
      ),
      ((l = e.selectWidget) == null ? void 0 : l.key) === e.element.key
        ? (require$$0.openBlock(),
          require$$0.createElementBlock('div', _hoisted_2$5, [
            require$$0.createVNode(n, {
              iconClass: 'copy',
              onClick: t[0] || (t[0] = require$$0.withModifiers((c) => e.$emit('copy'), ['stop'])),
            }),
            require$$0.createVNode(n, {
              iconClass: 'delete',
              onClick: t[1] || (t[1] = require$$0.withModifiers((c) => e.$emit('delete'), ['stop'])),
            }),
          ]))
        : require$$0.createCommentVNode('', !0),
      ((u = e.selectWidget) == null ? void 0 : u.key) === e.element.key
        ? (require$$0.openBlock(),
          require$$0.createElementBlock('div', _hoisted_3$2, [
            require$$0.createVNode(n, { iconClass: 'Rank', className: 'drag-widget' }),
          ]))
        : require$$0.createCommentVNode('', !0),
    ])
  )
}
var ElWidgetFormItem = _export_sfc(_sfc_main$9, [['render', _sfc_render$8]])
const handleListInsert = (e, t, o) => {
    const i = []
    return (
      t.forEach((a) => {
        a.key === e
          ? (i.push(a), i.push(o))
          : (a.columns && (a.columns = a.columns.map((s) => ({ ...s, list: handleListInsert(e, s.list, o) }))), i.push(a))
      }),
      i
    )
  },
  handleListDelete = (e, t) => {
    const o = []
    return (
      t.forEach((i) => {
        i.key !== e && (i.columns && (i.columns = i.columns.map((a) => ({ ...a, list: handleListDelete(e, a.list) }))), o.push(i))
      }),
      o
    )
  },
  _sfc_main$8 = require$$0.defineComponent({
    name: 'ElWidgetForm',
    components: { SvgIcon, Draggable, ElWidgetFormItem },
    props: { widgetForm: { type: Object, required: !0 }, widgetFormSelect: { type: Object } },
    emits: ['update:widgetForm', 'update:widgetFormSelect'],
    setup(e, t) {
      return {
        handleItemClick: (c) => {
          t.emit('update:widgetFormSelect', c)
        },
        handleCopyClick: (c, d) => {
          var y
          const f = v4().replaceAll('-', ''),
            m = JSON.parse(JSON.stringify(e.widgetForm.list))
          let $ = { ...d[c], key: f, model: `${d[c].type}_${f}`, rules: (y = d[c].rules) != null ? y : [] }
          ;(d[c].type === 'radio' || d[c].type === 'checkbox' || d[c].type === 'select') &&
            ($ = { ...$, options: { ...$.options, options: $.options.options.map((v) => ({ ...v })) } }),
            t.emit('update:widgetForm', { ...e.widgetForm, list: handleListInsert(d[c].key, m, $) }),
            t.emit('update:widgetFormSelect', $)
        },
        handleDeleteClick: (c, d) => {
          const f = JSON.parse(JSON.stringify(e.widgetForm.list))
          d.length - 1 === c
            ? c === 0
              ? require$$0.nextTick(() => t.emit('update:widgetFormSelect', null))
              : t.emit('update:widgetFormSelect', d[c - 1])
            : t.emit('update:widgetFormSelect', d[c + 1]),
            t.emit('update:widgetForm', { ...e.widgetForm, list: handleListDelete(d[c].key, f) })
        },
        handleMoveAdd: (c) => {
          console.log('\u6D41\u7A0B\u5F15\u64CE\u6D41\u7A0B\u5F15\u64CE\u6D41\u7A0B\u5F15\u64CE', c),
            c.item._underlying_vm_.type == 'position' &&
              ((c.item._underlying_vm_.options.top = c.originalEvent.offsetY + 'px'),
              (c.item._underlying_vm_.options.left = c.originalEvent.offsetX + 'px'))
          const { newIndex: d } = c,
            f = v4().replaceAll('-', ''),
            m = JSON.parse(JSON.stringify(e.widgetForm.list))
          ;(m[d] = { ...m[d], key: f, model: `${m[d].type}_${f}`, rules: [] }),
            (m[d].type === 'radio' || m[d].type === 'checkbox' || m[d].type === 'select') &&
              (m[d] = { ...m[d], options: { ...m[d].options, options: m[d].options.options.map(($) => ({ ...$ })) } }),
            m[d].type === 'grid' && (m[d] = { ...m[d], columns: m[d].columns.map(($) => ({ ...$ })) }),
            t.emit('update:widgetForm', { ...e.widgetForm, list: m }),
            t.emit('update:widgetFormSelect', m[d])
        },
        handleColMoveAdd: (c, d, f) => {
          console.log('listlistlistlistlistlistlist', c)
          const { newIndex: m, oldIndex: $, item: y } = c,
            v = JSON.parse(JSON.stringify(e.widgetForm.list))
          if (y.className.includes('data-grid'))
            return y.tagName === 'DIV' && v.splice($, 0, d.columns[f].list[m]), d.columns[f].list.splice(m, 1), !1
          const C = v4().replaceAll('-', '')
          ;(d.columns[f].list[m] = { ...d.columns[f].list[m], key: C, model: `${d.columns[f].list[m].type}_${C}`, rules: [] }),
            (d.columns[f].list[m].type === 'radio' ||
              d.columns[f].list[m].type === 'checkbox' ||
              d.columns[f].list[m].type === 'select') &&
              (d.columns[f].list[m] = {
                ...d.columns[f].list[m],
                options: {
                  ...d.columns[f].list[m].options,
                  options: d.columns[f].list[m].options.options.map((g) => ({ ...g })),
                },
              }),
            t.emit('update:widgetFormSelect', d.columns[f].list[m])
        },
        positionMoveAdd: (c, d, f) => {
          console.log('position...add', c, d, f)
        },
        positionMoveStart: (c) => {
          console.log('position..start', c)
        },
        positionMoveEnd: (c) => {
          console.log('position..end', c),
            c.item._underlying_vm_.type == 'position' &&
              ((c.item._underlying_vm_.options.top = c.originalEvent.offsetY + 'px'),
              (c.item._underlying_vm_.options.left = c.originalEvent.offsetX + 'px'))
        },
      }
    },
  }),
  _hoisted_1$6 = { class: 'widget-form-container' },
  _hoisted_2$4 = { key: 0, class: 'form-empty' },
  _hoisted_3$1 = { key: 0, class: 'widget-view-action widget-col-action' },
  _hoisted_4$1 = { key: 1, class: 'widget-view-drag widget-col-drag' },
  _hoisted_5 = { key: 0, class: 'widget-view-action widget-col-action' },
  _hoisted_6 = { key: 1, class: 'widget-view-drag widget-col-drag' }
function _sfc_render$7(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('ElWidgetFormItem'),
    n = require$$0.resolveComponent('Draggable'),
    l = require$$0.resolveComponent('SvgIcon'),
    u = require$$0.resolveComponent('el-col'),
    c = require$$0.resolveComponent('el-row'),
    d = require$$0.resolveComponent('el-form')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock('div', _hoisted_1$6, [
      e.widgetForm.list
        ? require$$0.createCommentVNode('', !0)
        : (require$$0.openBlock(),
          require$$0.createElementBlock('div', _hoisted_2$4, '\u4ECE\u5DE6\u4FA7\u62D6\u62FD\u6765\u6DFB\u52A0\u5B57\u6BB5')),
      require$$0.createVNode(
        d,
        {
          'label-suffix': ':',
          size: e.widgetForm.config.size,
          'label-position': e.widgetForm.config.labelPosition,
          'label-width': `${e.widgetForm.config.labelWidth}px`,
          'hide-required-asterisk': e.widgetForm.config.hideRequiredAsterisk,
        },
        {
          default: require$$0.withCtx(() => [
            require$$0.createVNode(
              n,
              {
                class: 'widget-form-list',
                'item-key': 'key',
                ghostClass: 'ghost',
                handle: '.drag-widget',
                animation: 200,
                group: { name: 'form-design' },
                list: e.widgetForm.list,
                onAdd: e.handleMoveAdd,
                onEnd: e.positionMoveEnd,
                onStart: e.positionMoveStart,
              },
              {
                item: require$$0.withCtx(({ element: f, index: m }) => {
                  var $, y
                  return [
                    f.type === 'position'
                      ? (require$$0.openBlock(),
                        require$$0.createBlock(
                          require$$0.TransitionGroup,
                          {
                            key: 0,
                            name: 'fade',
                            tag: 'div',
                            style: require$$0.normalizeStyle([
                              { display: 'inline-block', position: 'absolute' },
                              {
                                width: f.options.width,
                                'min-height': f.options.height,
                                top: f.options.top,
                                left: f.options.left,
                              },
                            ]),
                            gutter: ($ = f.options.gutter) != null ? $ : 0,
                            justify: f.options.justify,
                            align: f.options.align,
                            class: require$$0.normalizeClass([
                              'widget-col widget-view',
                              { active: ((y = e.widgetFormSelect) == null ? void 0 : y.key) === f.key },
                            ]),
                            onClick: (v) => e.handleItemClick(f),
                          },
                          {
                            default: require$$0.withCtx(() => {
                              var v, C
                              return [
                                (require$$0.openBlock(!0),
                                require$$0.createElementBlock(
                                  require$$0.Fragment,
                                  null,
                                  require$$0.renderList(
                                    f.columns,
                                    (g, b) => (
                                      require$$0.openBlock(),
                                      require$$0.createBlock(
                                        n,
                                        {
                                          key: b,
                                          class: 'widget-col-list',
                                          'item-key': 'key',
                                          ghostClass: 'ghost',
                                          handle: '.drag-widget',
                                          animation: 200,
                                          group: { name: 'form-design' },
                                          'no-transition-on-drag': !0,
                                          list: g.list,
                                          onAdd: (h) => e.positionMoveAdd(h, f, b),
                                        },
                                        {
                                          item: require$$0.withCtx(({ element: h, index: S }) => [
                                            require$$0.createVNode(
                                              require$$0.TransitionGroup,
                                              { name: 'fade', tag: 'div' },
                                              {
                                                default: require$$0.withCtx(() => [
                                                  h.key
                                                    ? (require$$0.openBlock(),
                                                      require$$0.createBlock(
                                                        r,
                                                        {
                                                          key: h.key,
                                                          element: h,
                                                          config: e.widgetForm.config,
                                                          selectWidget: e.widgetFormSelect,
                                                          onClick: require$$0.withModifiers(
                                                            (E) => e.handleItemClick(h),
                                                            ['stop']
                                                          ),
                                                          onCopy: (E) => e.handleCopyClick(S, g.list),
                                                          onDelete: (E) => e.handleDeleteClick(S, g.list),
                                                        },
                                                        null,
                                                        8,
                                                        ['element', 'config', 'selectWidget', 'onClick', 'onCopy', 'onDelete']
                                                      ))
                                                    : require$$0.createCommentVNode('', !0),
                                                ]),
                                                _: 2,
                                              },
                                              1024
                                            ),
                                          ]),
                                          _: 2,
                                        },
                                        1032,
                                        ['list', 'onAdd']
                                      )
                                    )
                                  ),
                                  128
                                )),
                                ((v = e.widgetFormSelect) == null ? void 0 : v.key) === f.key
                                  ? (require$$0.openBlock(),
                                    require$$0.createElementBlock('div', _hoisted_3$1, [
                                      require$$0.createVNode(
                                        l,
                                        {
                                          iconClass: 'delete',
                                          onClick: require$$0.withModifiers(
                                            (g) => e.handleDeleteClick(m, e.widgetForm.list),
                                            ['stop']
                                          ),
                                        },
                                        null,
                                        8,
                                        ['onClick']
                                      ),
                                    ]))
                                  : require$$0.createCommentVNode('', !0),
                                ((C = e.widgetFormSelect) == null ? void 0 : C.key) === f.key
                                  ? (require$$0.openBlock(),
                                    require$$0.createElementBlock('div', _hoisted_4$1, [
                                      require$$0.createVNode(l, { iconClass: 'Rank', className: 'drag-widget' }),
                                    ]))
                                  : require$$0.createCommentVNode('', !0),
                              ]
                            }),
                            _: 2,
                          },
                          1032,
                          ['style', 'gutter', 'justify', 'align', 'class', 'onClick']
                        ))
                      : (require$$0.openBlock(),
                        require$$0.createBlock(
                          require$$0.TransitionGroup,
                          { key: 1, name: 'fade', tag: 'div' },
                          {
                            default: require$$0.withCtx(() => {
                              var v, C
                              return [
                                f.type === 'grid'
                                  ? (require$$0.openBlock(),
                                    require$$0.createElementBlock(
                                      require$$0.Fragment,
                                      { key: 0 },
                                      [
                                        f.key
                                          ? (require$$0.openBlock(),
                                            require$$0.createBlock(
                                              c,
                                              {
                                                class: require$$0.normalizeClass([
                                                  'widget-col widget-view',
                                                  { active: ((v = e.widgetFormSelect) == null ? void 0 : v.key) === f.key },
                                                ]),
                                                type: 'flex',
                                                key: f.key,
                                                gutter: (C = f.options.gutter) != null ? C : 0,
                                                justify: f.options.justify,
                                                align: f.options.align,
                                                onClick: (g) => e.handleItemClick(f),
                                              },
                                              {
                                                default: require$$0.withCtx(() => {
                                                  var g, b
                                                  return [
                                                    (require$$0.openBlock(!0),
                                                    require$$0.createElementBlock(
                                                      require$$0.Fragment,
                                                      null,
                                                      require$$0.renderList(f.columns, (h, S) => {
                                                        var E
                                                        return (
                                                          require$$0.openBlock(),
                                                          require$$0.createBlock(
                                                            u,
                                                            { key: S, span: (E = h.span) != null ? E : 0 },
                                                            {
                                                              default: require$$0.withCtx(() => [
                                                                require$$0.createVNode(
                                                                  n,
                                                                  {
                                                                    class: 'widget-col-list',
                                                                    'item-key': 'key',
                                                                    ghostClass: 'ghost',
                                                                    handle: '.drag-widget',
                                                                    animation: 200,
                                                                    group: { name: 'form-design' },
                                                                    'no-transition-on-drag': !0,
                                                                    list: h.list,
                                                                    onAdd: (T) => e.handleColMoveAdd(T, f, S),
                                                                  },
                                                                  {
                                                                    item: require$$0.withCtx(({ element: T, index: O }) => [
                                                                      require$$0.createVNode(
                                                                        require$$0.TransitionGroup,
                                                                        { name: 'fade', tag: 'div' },
                                                                        {
                                                                          default: require$$0.withCtx(() => [
                                                                            T.key
                                                                              ? (require$$0.openBlock(),
                                                                                require$$0.createBlock(
                                                                                  r,
                                                                                  {
                                                                                    key: T.key,
                                                                                    element: T,
                                                                                    config: e.widgetForm.config,
                                                                                    selectWidget: e.widgetFormSelect,
                                                                                    onClick: require$$0.withModifiers(
                                                                                      (p) => e.handleItemClick(T),
                                                                                      ['stop']
                                                                                    ),
                                                                                    onCopy: (p) => e.handleCopyClick(O, h.list),
                                                                                    onDelete: (p) =>
                                                                                      e.handleDeleteClick(O, h.list),
                                                                                  },
                                                                                  null,
                                                                                  8,
                                                                                  [
                                                                                    'element',
                                                                                    'config',
                                                                                    'selectWidget',
                                                                                    'onClick',
                                                                                    'onCopy',
                                                                                    'onDelete',
                                                                                  ]
                                                                                ))
                                                                              : require$$0.createCommentVNode('', !0),
                                                                          ]),
                                                                          _: 2,
                                                                        },
                                                                        1024
                                                                      ),
                                                                    ]),
                                                                    _: 2,
                                                                  },
                                                                  1032,
                                                                  ['list', 'onAdd']
                                                                ),
                                                              ]),
                                                              _: 2,
                                                            },
                                                            1032,
                                                            ['span']
                                                          )
                                                        )
                                                      }),
                                                      128
                                                    )),
                                                    ((g = e.widgetFormSelect) == null ? void 0 : g.key) === f.key
                                                      ? (require$$0.openBlock(),
                                                        require$$0.createElementBlock('div', _hoisted_5, [
                                                          require$$0.createVNode(
                                                            l,
                                                            {
                                                              iconClass: 'delete',
                                                              onClick: require$$0.withModifiers(
                                                                (h) => e.handleDeleteClick(m, e.widgetForm.list),
                                                                ['stop']
                                                              ),
                                                            },
                                                            null,
                                                            8,
                                                            ['onClick']
                                                          ),
                                                        ]))
                                                      : require$$0.createCommentVNode('', !0),
                                                    ((b = e.widgetFormSelect) == null ? void 0 : b.key) === f.key
                                                      ? (require$$0.openBlock(),
                                                        require$$0.createElementBlock('div', _hoisted_6, [
                                                          require$$0.createVNode(l, {
                                                            iconClass: 'Rank',
                                                            className: 'drag-widget',
                                                          }),
                                                        ]))
                                                      : require$$0.createCommentVNode('', !0),
                                                  ]
                                                }),
                                                _: 2,
                                              },
                                              1032,
                                              ['class', 'gutter', 'justify', 'align', 'onClick']
                                            ))
                                          : require$$0.createCommentVNode('', !0),
                                      ],
                                      64
                                    ))
                                  : (require$$0.openBlock(),
                                    require$$0.createElementBlock(
                                      require$$0.Fragment,
                                      { key: 1 },
                                      [
                                        f.key
                                          ? (require$$0.openBlock(),
                                            require$$0.createBlock(
                                              r,
                                              {
                                                key: f.key,
                                                element: f,
                                                config: e.widgetForm.config,
                                                selectWidget: e.widgetFormSelect,
                                                onClick: (g) => e.handleItemClick(f),
                                                onCopy: (g) => e.handleCopyClick(m, e.widgetForm.list),
                                                onDelete: (g) => e.handleDeleteClick(m, e.widgetForm.list),
                                              },
                                              null,
                                              8,
                                              ['element', 'config', 'selectWidget', 'onClick', 'onCopy', 'onDelete']
                                            ))
                                          : require$$0.createCommentVNode('', !0),
                                      ],
                                      64
                                    )),
                              ]
                            }),
                            _: 2,
                          },
                          1024
                        )),
                  ]
                }),
                _: 1,
              },
              8,
              ['list', 'onAdd', 'onEnd', 'onStart']
            ),
          ]),
          _: 1,
        },
        8,
        ['size', 'label-position', 'label-width', 'hide-required-asterisk']
      ),
    ])
  )
}
var ElWidgetForm = _export_sfc(_sfc_main$8, [['render', _sfc_render$7]])
const _sfc_main$7 = require$$0.defineComponent({
    name: 'ElGenerateFormItem',
    components: { SvgIcon, RichTextEditor },
    props: {
      config: { type: Object, required: !0 },
      element: { type: Object, required: !0 },
      model: { type: Object, required: !0 },
      disabled: { type: Boolean, required: !0 },
    },
    setup(e) {
      const t = require$$0.computed({
        get: () => e.model[e.element.model],
        set: (a) => {
          e.model[e.element.model] = a
        },
      })
      return {
        data: t,
        handleFilterOption: (a, s) => s.label.toLowerCase().includes(a),
        handleUploadSuccess: (a, s, r) => {
          t.value = r
        },
      }
    },
  }),
  _hoisted_1$5 = { key: 12 }
function _sfc_render$6(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('el-input'),
    n = require$$0.resolveComponent('el-input-number'),
    l = require$$0.resolveComponent('el-radio'),
    u = require$$0.resolveComponent('el-radio-group'),
    c = require$$0.resolveComponent('el-checkbox'),
    d = require$$0.resolveComponent('el-checkbox-group'),
    f = require$$0.resolveComponent('el-time-picker'),
    m = require$$0.resolveComponent('el-date-picker'),
    $ = require$$0.resolveComponent('el-rate'),
    y = require$$0.resolveComponent('el-option'),
    v = require$$0.resolveComponent('el-select'),
    C = require$$0.resolveComponent('el-switch'),
    g = require$$0.resolveComponent('el-slider'),
    b = require$$0.resolveComponent('SvgIcon'),
    h = require$$0.resolveComponent('el-button'),
    S = require$$0.resolveComponent('el-upload'),
    E = require$$0.resolveComponent('RichTextEditor'),
    T = require$$0.resolveComponent('el-cascader'),
    O = require$$0.resolveComponent('el-form-item')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock(
      require$$0.Fragment,
      null,
      [
        require$$0.createTextVNode(' element ' + require$$0.toDisplayString(e.element) + ' ', 1),
        e.element
          ? (require$$0.openBlock(),
            require$$0.createBlock(
              O,
              { key: e.element.key, label: e.element.label, prop: e.element.model },
              {
                default: require$$0.withCtx(() => [
                  e.element.type === 'input'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        r,
                        {
                          key: 0,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[0] || (t[0] = (p) => (e.data = p)),
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                          placeholder: e.element.options.placeholder,
                          maxlength: parseInt(e.element.options.maxlength),
                          clearable: e.element.options.clearable,
                          readonly: e.element.options.readonly,
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        require$$0.createSlots({ _: 2 }, [
                          e.element.options.prefix
                            ? {
                                name: 'prefix',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.prefix), 1),
                                ]),
                                key: '0',
                              }
                            : void 0,
                          e.element.options.suffix
                            ? {
                                name: 'suffix',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.suffix), 1),
                                ]),
                                key: '1',
                              }
                            : void 0,
                          e.element.options.prepend
                            ? {
                                name: 'prepend',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.prepend), 1),
                                ]),
                                key: '2',
                              }
                            : void 0,
                          e.element.options.append
                            ? {
                                name: 'append',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.append), 1),
                                ]),
                                key: '3',
                              }
                            : void 0,
                        ]),
                        1032,
                        ['modelValue', 'style', 'placeholder', 'maxlength', 'clearable', 'readonly', 'disabled']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'password'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        r,
                        {
                          key: 1,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[1] || (t[1] = (p) => (e.data = p)),
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                          placeholder: e.element.options.placeholder,
                          maxlength: parseInt(e.element.options.maxlength),
                          clearable: e.element.options.clearable,
                          disabled: e.disabled || e.element.options.disabled,
                          readonly: e.element.options.readonly,
                          'show-password': e.element.options.showPassword,
                        },
                        require$$0.createSlots({ _: 2 }, [
                          e.element.options.prefix
                            ? {
                                name: 'prefix',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.prefix), 1),
                                ]),
                                key: '0',
                              }
                            : void 0,
                          e.element.options.suffix
                            ? {
                                name: 'suffix',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.suffix), 1),
                                ]),
                                key: '1',
                              }
                            : void 0,
                          e.element.options.prepend
                            ? {
                                name: 'prepend',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.prepend), 1),
                                ]),
                                key: '2',
                              }
                            : void 0,
                          e.element.options.append
                            ? {
                                name: 'append',
                                fn: require$$0.withCtx(() => [
                                  require$$0.createTextVNode(require$$0.toDisplayString(e.element.options.append), 1),
                                ]),
                                key: '3',
                              }
                            : void 0,
                        ]),
                        1032,
                        ['modelValue', 'style', 'placeholder', 'maxlength', 'clearable', 'disabled', 'readonly', 'show-password']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'textarea'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        r,
                        {
                          key: 2,
                          type: 'textarea',
                          resize: 'none',
                          modelValue: e.data,
                          'onUpdate:modelValue': t[2] || (t[2] = (p) => (e.data = p)),
                          rows: e.element.options.rows,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                          placeholder: e.element.options.placeholder,
                          maxlength: parseInt(e.element.options.maxlength),
                          'show-word-limit': e.element.options.showWordLimit,
                          autosize: e.element.options.autosize,
                          clearable: e.element.options.clearable,
                          readonly: e.element.options.readonly,
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        null,
                        8,
                        [
                          'modelValue',
                          'rows',
                          'style',
                          'placeholder',
                          'maxlength',
                          'show-word-limit',
                          'autosize',
                          'clearable',
                          'readonly',
                          'disabled',
                        ]
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'number'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        n,
                        {
                          key: 3,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[3] || (t[3] = (p) => (e.data = p)),
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                          max: e.element.options.max,
                          min: e.element.options.min,
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        null,
                        8,
                        ['modelValue', 'style', 'max', 'min', 'disabled']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'radio'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        u,
                        {
                          key: 4,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[4] || (t[4] = (p) => (e.data = p)),
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        {
                          default: require$$0.withCtx(() => [
                            (require$$0.openBlock(!0),
                            require$$0.createElementBlock(
                              require$$0.Fragment,
                              null,
                              require$$0.renderList(
                                e.element.options.remote ? e.element.options.remoteOptions : e.element.options.options,
                                (p) => (
                                  require$$0.openBlock(),
                                  require$$0.createBlock(
                                    l,
                                    {
                                      key: p.value,
                                      label: p.value,
                                      style: require$$0.normalizeStyle({
                                        display: e.element.options.inline ? 'inline-block' : 'block',
                                      }),
                                    },
                                    {
                                      default: require$$0.withCtx(() => [
                                        require$$0.createTextVNode(
                                          require$$0.toDisplayString(e.element.options.showLabel ? p.label : p.value),
                                          1
                                        ),
                                      ]),
                                      _: 2,
                                    },
                                    1032,
                                    ['label', 'style']
                                  )
                                )
                              ),
                              128
                            )),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue', 'style', 'disabled']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'checkbox' && e.data
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        d,
                        {
                          key: 5,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[5] || (t[5] = (p) => (e.data = p)),
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        {
                          default: require$$0.withCtx(() => [
                            (require$$0.openBlock(!0),
                            require$$0.createElementBlock(
                              require$$0.Fragment,
                              null,
                              require$$0.renderList(
                                e.element.options.remote ? e.element.options.remoteOptions : e.element.options.options,
                                (p) => (
                                  require$$0.openBlock(),
                                  require$$0.createBlock(
                                    c,
                                    {
                                      key: p.value,
                                      value: p.value,
                                      style: require$$0.normalizeStyle({
                                        display: e.element.options.inline ? 'inline-block' : 'block',
                                      }),
                                    },
                                    {
                                      default: require$$0.withCtx(() => [
                                        require$$0.createTextVNode(
                                          require$$0.toDisplayString(e.element.options.showLabel ? p.label : p.value),
                                          1
                                        ),
                                      ]),
                                      _: 2,
                                    },
                                    1032,
                                    ['value', 'style']
                                  )
                                )
                              ),
                              128
                            )),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue', 'style', 'disabled']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'time'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        f,
                        {
                          key: 6,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[6] || (t[6] = (p) => (e.data = p)),
                          placeholder: e.element.options.placeholder,
                          readonly: e.element.options.readonly,
                          editable: e.element.options.editable,
                          clearable: e.element.options.clearable,
                          format: e.element.options.format,
                          disabled: e.disabled || e.element.options.disabled,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                        },
                        null,
                        8,
                        ['modelValue', 'placeholder', 'readonly', 'editable', 'clearable', 'format', 'disabled', 'style']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'date'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        m,
                        {
                          key: 7,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[7] || (t[7] = (p) => (e.data = p)),
                          placeholder: e.element.options.placeholder,
                          readonly: e.element.options.readonly,
                          editable: e.element.options.editable,
                          clearable: e.element.options.clearable,
                          format: e.element.options.format,
                          disabled: e.disabled || e.element.options.disabled,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                        },
                        null,
                        8,
                        ['modelValue', 'placeholder', 'readonly', 'editable', 'clearable', 'format', 'disabled', 'style']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'rate'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        $,
                        {
                          key: 8,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[8] || (t[8] = (p) => (e.data = p)),
                          max: e.element.options.max,
                          allowHalf: e.element.options.allowHalf,
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        null,
                        8,
                        ['modelValue', 'max', 'allowHalf', 'disabled']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'select'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        v,
                        {
                          key: 9,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[9] || (t[9] = (p) => (e.data = p)),
                          multiple: e.element.options.multiple,
                          placeholder: e.element.options.placeholder,
                          clearable: e.element.options.clearable,
                          filterable: e.element.options.filterable,
                          disabled: e.disabled || e.element.options.disabled,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                        },
                        {
                          default: require$$0.withCtx(() => [
                            (require$$0.openBlock(!0),
                            require$$0.createElementBlock(
                              require$$0.Fragment,
                              null,
                              require$$0.renderList(
                                e.element.options.remote ? e.element.options.remoteOptions : e.element.options.options,
                                (p) => (
                                  require$$0.openBlock(),
                                  require$$0.createBlock(
                                    y,
                                    { key: p.value, value: p.value, label: e.element.options.showLabel ? p.label : p.value },
                                    null,
                                    8,
                                    ['value', 'label']
                                  )
                                )
                              ),
                              128
                            )),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue', 'multiple', 'placeholder', 'clearable', 'filterable', 'disabled', 'style']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'switch'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        C,
                        {
                          key: 10,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[10] || (t[10] = (p) => (e.data = p)),
                          'active-text': e.element.options.activeText,
                          'inactive-text': e.element.options.inactiveText,
                          disabled: e.disabled || e.element.options.disabled,
                        },
                        null,
                        8,
                        ['modelValue', 'active-text', 'inactive-text', 'disabled']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'slider'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        g,
                        {
                          key: 11,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[11] || (t[11] = (p) => (e.data = p)),
                          min: e.element.options.min,
                          max: e.element.options.max,
                          step: e.element.options.step,
                          range: e.element.options.range,
                          disabled: e.disabled || e.element.options.disabled,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                        },
                        null,
                        8,
                        ['modelValue', 'min', 'max', 'step', 'range', 'disabled', 'style']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type == 'text'
                    ? (require$$0.openBlock(),
                      require$$0.createElementBlock(
                        'span',
                        _hoisted_1$5,
                        require$$0.toDisplayString(e.element.options.defaultValue),
                        1
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'img-upload'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        S,
                        {
                          key: 13,
                          name: e.element.options.file,
                          action: e.element.options.action,
                          accept: e.element.options.accept,
                          'file-list': e.element.options.defaultValue,
                          listType: e.element.options.listType,
                          multiple: e.element.options.multiple,
                          limit: e.element.options.limit,
                          disabled: e.disabled || e.element.options.disabled,
                          'on-success': e.handleUploadSuccess,
                        },
                        {
                          default: require$$0.withCtx(() => [
                            e.element.options.listType === 'picture-card'
                              ? (require$$0.openBlock(), require$$0.createBlock(b, { key: 0, iconClass: 'insert' }))
                              : (require$$0.openBlock(),
                                require$$0.createBlock(
                                  h,
                                  { key: 1 },
                                  {
                                    default: require$$0.withCtx(() => [
                                      require$$0.createVNode(b, { iconClass: 'img-upload', style: { 'margin-right': '10px' } }),
                                      require$$0.createTextVNode('\u70B9\u51FB\u4E0A\u4F20 '),
                                    ]),
                                    _: 1,
                                  }
                                )),
                          ]),
                          _: 1,
                        },
                        8,
                        ['name', 'action', 'accept', 'file-list', 'listType', 'multiple', 'limit', 'disabled', 'on-success']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'richtext-editor'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        E,
                        {
                          key: 14,
                          value: e.data,
                          'onUpdate:value': t[12] || (t[12] = (p) => (e.data = p)),
                          disable: e.disabled || e.element.options.disabled,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                        },
                        null,
                        8,
                        ['value', 'disable', 'style']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.element.type === 'cascader'
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        T,
                        {
                          key: 15,
                          modelValue: e.data,
                          'onUpdate:modelValue': t[13] || (t[13] = (p) => (e.data = p)),
                          options: e.element.options.remoteOptions,
                          placeholder: e.element.options.placeholder,
                          filterable: e.element.options.filterable,
                          clearable: e.element.options.clearable,
                          disabled: e.disabled || e.element.options.disabled,
                          style: require$$0.normalizeStyle({ width: e.element.options.width }),
                        },
                        null,
                        8,
                        ['modelValue', 'options', 'placeholder', 'filterable', 'clearable', 'disabled', 'style']
                      ))
                    : require$$0.createCommentVNode('', !0),
                ]),
                _: 1,
              },
              8,
              ['label', 'prop']
            ))
          : require$$0.createCommentVNode('', !0),
      ],
      64
    )
  )
}
var GenerateFormItem = _export_sfc(_sfc_main$7, [['render', _sfc_render$6]])
const rules = {
    trigger: 'blur',
    enum: '',
    len: void 0,
    max: void 0,
    message: '',
    min: void 0,
    pattern: '',
    required: !1,
    type: 'any',
  },
  widgetForm = {
    list: [],
    config: {
      size: 'default',
      hideRequiredAsterisk: !1,
      styleSize: { width: '', height: '', margin: 'auto' },
      event: {},
      labelWidth: 100,
      labelPosition: 'right',
    },
  },
  basicComponents = [
    {
      label: '\u5355\u884C\u6587\u672C',
      type: 'input',
      modulePath: 'v_input.vue',
      options: {
        width: '100%',
        defaultValue: '',
        placeholder: '',
        maxlength: null,
        prefix: '',
        suffix: '',
        prepend: '',
        append: '',
        disabled: !1,
        clearable: !1,
        readonly: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u5BC6\u7801\u6846',
      type: 'password',
      modulePath: 'v_input.vue',
      options: {
        width: '100%',
        defaultValue: '',
        placeholder: '',
        maxlength: null,
        prefix: '',
        suffix: '',
        prepend: '',
        append: '',
        showPassword: !0,
        disabled: !1,
        clearable: !1,
        readonly: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u591A\u884C\u6587\u672C',
      type: 'textarea',
      modulePath: 'v_input.vue',
      options: {
        width: '100%',
        defaultValue: '',
        placeholder: '',
        maxlength: null,
        rows: 3,
        autosize: !1,
        showWordLimit: !1,
        disabled: !1,
        clearable: !1,
        readonly: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u8BA1\u6570\u5668',
      type: 'number',
      modulePath: 'v_inputNumber.vue',
      options: {
        width: '100%',
        defaultValue: 0,
        placeholder: '',
        min: 0,
        max: 100,
        step: 1,
        controls: !0,
        disabled: !1,
        readonly: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u5355\u9009\u6846\u7EC4',
      type: 'radio',
      modulePath: 'v_radioGroup.vue',
      options: {
        defaultValue: '',
        width: '',
        inline: !0,
        remote: !1,
        showLabel: !1,
        remoteFunc: 'https://raw.githubusercontent.com/fuchengwei/vue-form-create/master/mock/mock.json',
        options: [
          { value: 'Option', label: 'Option 1' },
          { value: 'Option 2', label: 'Option 2' },
          { value: 'Option 3', label: 'Option 3' },
        ],
        remoteOptions: [],
        props: { value: 'value', label: 'label' },
        disabled: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u591A\u9009\u6846\u7EC4',
      type: 'checkbox',
      modulePath: 'v_checkboxGroup.vue',
      options: {
        defaultValue: [],
        width: '',
        inline: !0,
        remote: !1,
        showLabel: !1,
        remoteFunc: 'https://raw.githubusercontent.com/fuchengwei/vue-form-create/master/mock/mock.json',
        options: [
          { label: 'label 1', value: 'value 1' },
          { label: 'label 2', value: 'value 2' },
          { label: 'label 3', value: 'value 3' },
        ],
        remoteOptions: [],
        props: { value: 'value', label: 'label' },
        disabled: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u65F6\u95F4\u9009\u62E9\u5668',
      type: 'time',
      modulePath: 'v_timePicker.vue',
      options: {
        defaultValue: '',
        width: '',
        placeholder: '\u8BF7\u9009\u62E9\u65F6\u95F4',
        format: 'HH:mm:ss',
        valueFormat: 'HH:mm:ss',
        readonly: !1,
        editable: !0,
        clearable: !0,
        disabled: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u65E5\u671F\u9009\u62E9\u5668',
      type: 'date',
      modulePath: 'v_datePicker.vue',
      options: {
        defaultValue: '',
        width: '',
        type: 'date',
        placeholder: '\u8BF7\u9009\u62E9\u65F6\u95F4',
        format: 'YYYY-MM-DD',
        valueFormat: 'YYYY-MM-DD',
        readonly: !1,
        editable: !0,
        clearable: !0,
        disabled: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u65E5\u671F\u65F6\u95F4',
      type: 'datetime',
      modulePath: 'v_datePicker.vue',
      options: {
        defaultValue: '',
        width: '',
        type: 'datetime',
        placeholder: '\u8BF7\u9009\u62E9\u65F6\u95F4',
        format: 'YYYY-MM-DD HH:mm:ss',
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        readonly: !1,
        editable: !0,
        clearable: !0,
        disabled: !1,
        rules,
        event: {},
      },
    },
    {
      label: '\u8BC4\u5206',
      type: 'rate',
      modulePath: 'v_rate.vue',
      options: { defaultValue: 0, max: 5, allowHalf: !1, disabled: !1, rules, event: {} },
    },
    {
      label: '\u4E0B\u62C9\u9009\u62E9\u6846',
      type: 'select',
      modulePath: 'v_select.vue',
      options: {
        defaultValue: '',
        width: '200px',
        multiple: !1,
        placeholder: '',
        remote: !1,
        showLabel: !1,
        filterable: !1,
        clearable: !1,
        disabled: !1,
        props: { label: 'label', value: 'value' },
        options: [
          { label: 'Option 1', value: 'Option 1' },
          { label: 'Option 2', value: 'Option 2' },
          { label: 'Option 3', value: 'Option 3' },
        ],
        remoteOptions: [],
        remoteFunc: 'https://raw.githubusercontent.com/fuchengwei/vue-form-create/master/mock/mock.json',
        rules,
        event: {},
      },
    },
    {
      label: '\u5F00\u5173',
      type: 'switch',
      modulePath: 'v_switch.vue',
      options: { defaultValue: !1, disabled: !1, activeText: '', inactiveText: '', rules, event: {} },
    },
    {
      label: '\u6ED1\u5757',
      type: 'slider',
      modulePath: 'v_slider.vue',
      options: { defaultValue: 0, width: '', min: 0, max: 100, step: 1, disabled: !1, range: !1, rules, event: {} },
    },
    { label: '\u6587\u5B57', type: 'text', modulePath: 'v_text.vue', options: { defaultValue: 'This is a text' } },
    {
      label: '\u8F93\u5165\u8868\u683C',
      type: 'v_combogrid',
      modulePath: 'v_combogrid.vue',
      options: {
        defaultValue: '',
        showLabel: !1,
        inputlabel: '',
        remote: !1,
        options: [{ label: 'label 1', value: 'value 1' }],
        props: { value: 'value', label: 'label' },
        disabled: !1,
        rules,
        event: {},
      },
    },
  ],
  advanceComponents = [
    {
      label: '\u4E0A\u4F20',
      type: 'img-upload',
      modulePath: 'v_upload.vue',
      options: {
        defaultValue: [],
        name: 'file',
        action: 'http://example.com/upload',
        method: 'post',
        listType: 'text',
        accept: 'image/*',
        limit: 3,
        multiple: !1,
        disabled: !1,
        rules,
      },
    },
    { label: '\u6587\u5B57', type: 'text', modulePath: 'v_text.vue', options: { defaultValue: 'This is a text' } },
    {
      label: '\u7EA7\u8054\u9009\u62E9\u5668',
      type: 'cascader',
      modulePath: 'v_cascader.vue',
      options: {
        defaultValue: [],
        width: '200px',
        placeholder: '',
        disabled: !1,
        clearable: !1,
        filterable: !1,
        remote: !0,
        remoteOptions: [],
        props: { label: 'label', value: 'value', children: 'children' },
        remoteFunc: 'https://raw.githubusercontent.com/fuchengwei/vue-form-create/master/mock/mock.json',
        rules,
      },
    },
  ],
  layoutComponents = [
    {
      label: '\u6805\u683C\u5E03\u5C40',
      type: 'grid',
      columns: [
        { span: 12, list: [] },
        { span: 12, list: [] },
      ],
      options: { gutter: 0, justify: 'start', align: 'top' },
    },
    {
      label: '\u5B9A\u4F4D',
      type: 'position',
      columns: [{ list: [] }],
      options: { gutter: 0, width: '400px', height: '30px', top: '500px', left: '500px', justify: 'start', align: 'top' },
    },
  ]
var element = Object.freeze(
  Object.defineProperty(
    { __proto__: null, widgetForm, basicComponents, advanceComponents, layoutComponents },
    Symbol.toStringTag,
    { value: 'Module' }
  )
)
const _sfc_main$6 = require$$0.defineComponent({
    name: 'generateForm',
    components: { GenerateFormItem, ElWidgetFormItem },
    props: { data: { type: Object, default: widgetForm }, value: { type: Object }, disabled: { type: Boolean, default: !1 } },
    setup(props) {
      var e
      const state = require$$0.reactive({
          generateForm: null,
          model: {},
          rules: {},
          widgetForm: (e = props.data && props.data) != null ? e : widgetForm,
        }),
        generateModel = (list) => {
          for (let index = 0; index < list.length; index++) {
            const model = list[index].model
            if (!model) return
            list[index].type === 'grid'
              ? list[index].columns.forEach((t) => generateModel(t.list))
              : (props.value && Object.keys(props.value).includes(model)
                  ? (state.model[model] = props.value[model])
                  : (state.model[model] = list[index].options.defaultValue),
                list[index].options.rules &&
                  ((state.rules[model] = []),
                  state.rules[model].push(JSON.parse(JSON.stringify(list[index].options.rules))),
                  state.rules[model][0].enum && (state.rules[model][0].enum = eval(state.rules[model].enum)),
                  state.rules[model][0].pattern &&
                    ((state.rules[model][0].pattern = eval(state.rules[model].pattern)),
                    (state.rules[model][0].type = 'string'))))
          }
        },
        generateOptions = (t) => {
          t.forEach((o) => {
            o.type === 'grid'
              ? o.columns.forEach((i) => generateOptions(i.list))
              : o.options.remote &&
                o.options.remoteFunc &&
                fetch(o.options.remoteFunc)
                  .then((i) => i.json())
                  .then((i) => {
                    i instanceof Array &&
                      (o.options.remoteOptions = i.map((a) => ({
                        label: a[o.options.props.label],
                        value: a[o.options.props.value],
                        children: a[o.options.props.children],
                      })))
                  })
          })
        },
        locationAttribute = (t) => ({ width: t.width, minHeight: t.height, top: t.top, left: t.left }),
        reset = () => {
          require$$0.nextTick(() => {
            state.generateForm.resetFields()
          })
        }
      require$$0.watch(
        () => props.data,
        (t) => {
          var o
          ;(state.widgetForm = (o = t && t) != null ? o : widgetForm),
            generateModel(state.widgetForm.list),
            generateOptions(state.widgetForm.list),
            reset()
        },
        { deep: !0, immediate: !0 }
      ),
        require$$0.onMounted(() => {
          initialize(), reset()
        })
      const initialize = () => {
          var t
          ;(t = state.widgetForm.config) != null && t.event && eval(state.widgetForm.config.event.onMounted)
        },
        getData = () =>
          new Promise((t, o) => {
            state.generateForm
              .validate()
              .then((i, a) => {
                console.log('ffffffffff', i, state.model),
                  i ? t(state.model) : elementPlus.ElMessage.error('\u9A8C\u8BC1\u5931\u8D25')
              })
              .catch((i) => {
                console.log(i)
              })
          })
      return { ...require$$0.toRefs(state), getData, reset, locationAttribute }
    },
  }),
  _hoisted_1$4 = { calss: 'previewCase' }
function _sfc_render$5(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('ElWidgetFormItem'),
    n = require$$0.resolveComponent('el-col'),
    l = require$$0.resolveComponent('el-row'),
    u = require$$0.resolveComponent('el-form')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock('div', _hoisted_1$4, [
      require$$0.createVNode(
        u,
        {
          ref: 'generateForm',
          'label-suffix': ':',
          modelValue: e.model,
          'onUpdate:modelValue': t[0] || (t[0] = (c) => (e.model = c)),
          rules: e.rules,
          size: e.widgetForm.config.size,
          'label-position': e.widgetForm.config.labelPosition,
          'label-width': `${e.widgetForm.config.labelWidth}px`,
          style: { height: '600px' },
          'hide-required-asterisk': e.widgetForm.config.hideRequiredAsterisk,
        },
        {
          default: require$$0.withCtx(() => [
            (require$$0.openBlock(!0),
            require$$0.createElementBlock(
              require$$0.Fragment,
              null,
              require$$0.renderList(e.widgetForm.list, (c, d) => {
                var f
                return (
                  require$$0.openBlock(),
                  require$$0.createElementBlock(
                    require$$0.Fragment,
                    null,
                    [
                      c.type === 'grid'
                        ? (require$$0.openBlock(),
                          require$$0.createElementBlock(
                            require$$0.Fragment,
                            { key: 0 },
                            [
                              c.key
                                ? (require$$0.openBlock(),
                                  require$$0.createBlock(
                                    l,
                                    {
                                      type: 'flex',
                                      key: c.key,
                                      gutter: (f = c.options.gutter) != null ? f : 0,
                                      justify: c.options.justify,
                                      align: c.options.align,
                                    },
                                    {
                                      default: require$$0.withCtx(() => [
                                        (require$$0.openBlock(!0),
                                        require$$0.createElementBlock(
                                          require$$0.Fragment,
                                          null,
                                          require$$0.renderList(c.columns, (m, $) => {
                                            var y
                                            return (
                                              require$$0.openBlock(),
                                              require$$0.createBlock(
                                                n,
                                                { key: $, span: (y = m.span) != null ? y : 0 },
                                                {
                                                  default: require$$0.withCtx(() => [
                                                    (require$$0.openBlock(!0),
                                                    require$$0.createElementBlock(
                                                      require$$0.Fragment,
                                                      null,
                                                      require$$0.renderList(
                                                        m.list,
                                                        (v) => (
                                                          require$$0.openBlock(),
                                                          require$$0.createBlock(
                                                            r,
                                                            { element: v, config: e.widgetForm.config, key: v.key },
                                                            null,
                                                            8,
                                                            ['element', 'config']
                                                          )
                                                        )
                                                      ),
                                                      128
                                                    )),
                                                  ]),
                                                  _: 2,
                                                },
                                                1032,
                                                ['span']
                                              )
                                            )
                                          }),
                                          128
                                        )),
                                      ]),
                                      _: 2,
                                    },
                                    1032,
                                    ['gutter', 'justify', 'align']
                                  ))
                                : require$$0.createCommentVNode('', !0),
                            ],
                            64
                          ))
                        : require$$0.createCommentVNode('', !0),
                      c.type === 'position'
                        ? (require$$0.openBlock(),
                          require$$0.createElementBlock(
                            'div',
                            {
                              key: 1,
                              class: 'locationAttribute',
                              style: require$$0.normalizeStyle(e.locationAttribute(c.options)),
                            },
                            [
                              (require$$0.openBlock(!0),
                              require$$0.createElementBlock(
                                require$$0.Fragment,
                                null,
                                require$$0.renderList(
                                  c.columns,
                                  (m, $) => (
                                    require$$0.openBlock(),
                                    require$$0.createElementBlock(
                                      require$$0.Fragment,
                                      { key: $ },
                                      [
                                        (require$$0.openBlock(!0),
                                        require$$0.createElementBlock(
                                          require$$0.Fragment,
                                          null,
                                          require$$0.renderList(
                                            m.list,
                                            (y) => (
                                              require$$0.openBlock(),
                                              require$$0.createBlock(
                                                r,
                                                { element: y, config: e.widgetForm.config, key: y.key },
                                                null,
                                                8,
                                                ['element', 'config']
                                              )
                                            )
                                          ),
                                          128
                                        )),
                                      ],
                                      64
                                    )
                                  )
                                ),
                                128
                              )),
                            ],
                            4
                          ))
                        : require$$0.createCommentVNode('', !0),
                      c.type !== 'grid' && c.type !== 'position'
                        ? (require$$0.openBlock(),
                          require$$0.createBlock(r, { key: 2, element: c, config: e.widgetForm.config }, null, 8, [
                            'element',
                            'config',
                          ]))
                        : require$$0.createCommentVNode('', !0),
                    ],
                    64
                  )
                )
              }),
              256
            )),
          ]),
          _: 1,
        },
        8,
        ['modelValue', 'rules', 'size', 'label-position', 'label-width', 'hide-required-asterisk']
      ),
    ])
  )
}
var generateForm = _export_sfc(_sfc_main$6, [['render', _sfc_render$5]]),
  isMergeableObject = function e(t) {
    return isNonNullObject(t) && !isSpecial(t)
  }
function isNonNullObject(e) {
  return !!e && typeof e == 'object'
}
function isSpecial(e) {
  var t = Object.prototype.toString.call(e)
  return t === '[object RegExp]' || t === '[object Date]' || isReactElement(e)
}
var canUseSymbol = typeof Symbol == 'function' && Symbol.for,
  REACT_ELEMENT_TYPE = canUseSymbol ? Symbol.for('react.element') : 60103
function isReactElement(e) {
  return e.$$typeof === REACT_ELEMENT_TYPE
}
function emptyTarget(e) {
  return Array.isArray(e) ? [] : {}
}
function cloneUnlessOtherwiseSpecified(e, t) {
  return t.clone !== !1 && t.isMergeableObject(e) ? deepmerge(emptyTarget(e), e, t) : e
}
function defaultArrayMerge(e, t, o) {
  return e.concat(t).map(function (i) {
    return cloneUnlessOtherwiseSpecified(i, o)
  })
}
function getMergeFunction(e, t) {
  if (!t.customMerge) return deepmerge
  var o = t.customMerge(e)
  return typeof o == 'function' ? o : deepmerge
}
function getEnumerableOwnPropertySymbols(e) {
  return Object.getOwnPropertySymbols
    ? Object.getOwnPropertySymbols(e).filter(function (t) {
        return Object.propertyIsEnumerable.call(e, t)
      })
    : []
}
function getKeys(e) {
  return Object.keys(e).concat(getEnumerableOwnPropertySymbols(e))
}
function propertyIsOnObject(e, t) {
  try {
    return t in e
  } catch {
    return !1
  }
}
function propertyIsUnsafe(e, t) {
  return propertyIsOnObject(e, t) && !(Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t))
}
function mergeObject(e, t, o) {
  var i = {}
  return (
    o.isMergeableObject(e) &&
      getKeys(e).forEach(function (a) {
        i[a] = cloneUnlessOtherwiseSpecified(e[a], o)
      }),
    getKeys(t).forEach(function (a) {
      propertyIsUnsafe(e, a) ||
        (propertyIsOnObject(e, a) && o.isMergeableObject(t[a])
          ? (i[a] = getMergeFunction(a, o)(e[a], t[a], o))
          : (i[a] = cloneUnlessOtherwiseSpecified(t[a], o)))
    }),
    i
  )
}
function deepmerge(e, t, o) {
  ;(o = o || {}),
    (o.arrayMerge = o.arrayMerge || defaultArrayMerge),
    (o.isMergeableObject = o.isMergeableObject || isMergeableObject),
    (o.cloneUnlessOtherwiseSpecified = cloneUnlessOtherwiseSpecified)
  var i = Array.isArray(t),
    a = Array.isArray(e),
    s = i === a
  return s ? (i ? o.arrayMerge(e, t, o) : mergeObject(e, t, o)) : cloneUnlessOtherwiseSpecified(t, o)
}
deepmerge.all = function e(t, o) {
  if (!Array.isArray(t)) throw new Error('first argument should be an array')
  return t.reduce(function (i, a) {
    return deepmerge(i, a, o)
  }, {})
}
var deepmerge_1 = deepmerge,
  cjs = deepmerge_1
const _sfc_main$5 = require$$0.defineComponent({
  name: 'eventList',
  props: { module: { type: Object, default: null } },
  components: { CodeEditor: _sfc_main$e },
  setup(e, t) {
    const { proxy: o } = require$$0.getCurrentInstance(),
      i = o,
      a = {},
      s = require$$0.reactive({ eventName: '' }),
      r = (c) => {
        s.eventName = c.type
      },
      n = require$$0.computed(() => {
        let c = []
        return (
          i.module.options.eventList &&
            Object.keys(i.module.options.event).forEach((d) => {
              c.push({ type: d, function: i.module.options.event[d] })
            }),
          c
        )
      }),
      l = (c) => {
        console.log('addEventaddEvent', c),
          i.module.options.eventList && (i.module.options.event[c] || (i.module.options.event[c] = ''))
      }
    return (
      (function () {
        i.module.options && (i.module.options = cjs(i.module.options, a))
      })(),
      { haveBeenUsed: n, clickLine: r, addEvent: l, ...require$$0.toRefs(s) }
    )
  },
})
function _sfc_render$4(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('el-option'),
    n = require$$0.resolveComponent('el-select'),
    l = require$$0.resolveComponent('el-form-item'),
    u = require$$0.resolveComponent('el-input'),
    c = require$$0.resolveComponent('el-collapse-item'),
    d = require$$0.resolveComponent('el-collapse')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock(
      require$$0.Fragment,
      null,
      [
        require$$0.createVNode(
          l,
          { label: '\u4E8B\u4EF6' },
          {
            default: require$$0.withCtx(() => [
              require$$0.createVNode(
                n,
                {
                  modelValue: e.eventName,
                  'onUpdate:modelValue': t[0] || (t[0] = (f) => (e.eventName = f)),
                  onChange: e.addEvent,
                },
                {
                  default: require$$0.withCtx(() => [
                    (require$$0.openBlock(!0),
                    require$$0.createElementBlock(
                      require$$0.Fragment,
                      null,
                      require$$0.renderList(
                        e.module.options.eventList,
                        (f) => (
                          require$$0.openBlock(),
                          require$$0.createBlock(
                            r,
                            { value: f.type },
                            {
                              default: require$$0.withCtx(() => [
                                require$$0.createTextVNode(require$$0.toDisplayString(f.type), 1),
                              ]),
                              _: 2,
                            },
                            1032,
                            ['value']
                          )
                        )
                      ),
                      256
                    )),
                  ]),
                  _: 1,
                },
                8,
                ['modelValue', 'onChange']
              ),
            ]),
            _: 1,
          }
        ),
        require$$0.createVNode(
          d,
          { modelValue: e.eventName, 'onUpdate:modelValue': t[1] || (t[1] = (f) => (e.eventName = f)) },
          {
            default: require$$0.withCtx(() => [
              (require$$0.openBlock(!0),
              require$$0.createElementBlock(
                require$$0.Fragment,
                null,
                require$$0.renderList(
                  e.haveBeenUsed,
                  (f) => (
                    require$$0.openBlock(),
                    require$$0.createBlock(
                      c,
                      { title: `${f.type}\u4E8B\u4EF6`, name: f.type },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            u,
                            {
                              modelValue: e.module.options.event[f.type],
                              'onUpdate:modelValue': (m) => (e.module.options.event[f.type] = m),
                              style: { width: '100%' },
                              rows: 4,
                              type: 'textarea',
                              placeholder: '\u8BF7\u8F93\u5165\u811A\u672C',
                            },
                            null,
                            8,
                            ['modelValue', 'onUpdate:modelValue']
                          ),
                        ]),
                        _: 2,
                      },
                      1032,
                      ['title', 'name']
                    )
                  )
                ),
                256
              )),
            ]),
            _: 1,
          },
          8,
          ['modelValue']
        ),
      ],
      64
    )
  )
}
var eventList = _export_sfc(_sfc_main$5, [['render', _sfc_render$4]])
const _sfc_main$4 = require$$0.defineComponent({
    name: 'widgetOptionsConfig',
    props: { module: { type: Object, default: null } },
    components: { Draggable, SvgIcon },
    setup(e, t) {
      const { proxy: o } = require$$0.getCurrentInstance(),
        i = o,
        a = {},
        s = require$$0.reactive({})
      return (
        (function () {
          i.module.options && (i.module.options = cjs(i.module.options, a))
        })(),
        {
          handleOptionsRemove: (u) => {
            i.module.type === 'grid' ? i.module.columns.splice(u, 1) : i.module.options.options.splice(u, 1)
          },
          handleInsertOption: () => {
            const u = i.module.options.options.length + 1
            i.module.options.options.push({ label: `label ${u}`, value: `value ${u}` })
          },
          ...require$$0.toRefs(s),
        }
      )
    },
  }),
  _hoisted_1$3 = require$$0.createElementVNode('div', null, '\u8868\u683C\u5217\u8BBE\u7F6E', -1),
  _hoisted_2$3 = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  _hoisted_3 = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } },
  _hoisted_4 = { style: { display: 'flex', 'align-items': 'center', 'margin-bottom': '5px' } }
function _sfc_render$3(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('SvgIcon'),
    n = require$$0.resolveComponent('el-input'),
    l = require$$0.resolveComponent('el-button'),
    u = require$$0.resolveComponent('Draggable'),
    c = require$$0.resolveComponent('el-radio-button'),
    d = require$$0.resolveComponent('el-radio-group'),
    f = require$$0.resolveComponent('el-space'),
    m = require$$0.resolveComponent('el-radio'),
    $ = require$$0.resolveComponent('el-checkbox'),
    y = require$$0.resolveComponent('el-checkbox-group'),
    v = require$$0.resolveComponent('el-form-item')
  return (
    require$$0.openBlock(),
    require$$0.createBlock(
      v,
      { label: '\u9009\u9879' },
      {
        default: require$$0.withCtx(() => [
          e.module.type === 'v_combogrid'
            ? (require$$0.openBlock(),
              require$$0.createElementBlock(
                require$$0.Fragment,
                { key: 0 },
                [
                  _hoisted_1$3,
                  require$$0.createVNode(
                    u,
                    {
                      tag: 'ul',
                      'item-key': 'index',
                      ghostClass: 'ghost',
                      handle: '.drag-item',
                      group: { name: 'options' },
                      list: e.module.options.options,
                    },
                    {
                      item: require$$0.withCtx(({ element: C, index: g }) => [
                        require$$0.createElementVNode('div', _hoisted_2$3, [
                          require$$0.createVNode(r, {
                            style: { margin: '0 5px', cursor: 'move' },
                            iconClass: 'RemoveFilled',
                            className: 'drag-item',
                          }),
                          require$$0.createVNode(
                            n,
                            { modelValue: C.value, 'onUpdate:modelValue': (b) => (C.value = b) },
                            null,
                            8,
                            ['modelValue', 'onUpdate:modelValue']
                          ),
                          require$$0.createVNode(
                            n,
                            { modelValue: C.label, 'onUpdate:modelValue': (b) => (C.label = b) },
                            null,
                            8,
                            ['modelValue', 'onUpdate:modelValue']
                          ),
                          require$$0.createVNode(
                            n,
                            {
                              modelValue: C.width,
                              'onUpdate:modelValue': (b) => (C.width = b),
                              modelModifiers: { number: !0 },
                              placeholder: '\u5217\u5BBD',
                            },
                            null,
                            8,
                            ['modelValue', 'onUpdate:modelValue']
                          ),
                          require$$0.createVNode(
                            l,
                            { type: 'primary', circle: '', onClick: (b) => e.handleOptionsRemove(g) },
                            { default: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'delete' })]), _: 2 },
                            1032,
                            ['onClick']
                          ),
                        ]),
                      ]),
                      _: 1,
                    },
                    8,
                    ['list']
                  ),
                ],
                64
              ))
            : require$$0.createCommentVNode('', !0),
          require$$0.createVNode(
            d,
            { modelValue: e.module.options.remote, 'onUpdate:modelValue': t[0] || (t[0] = (C) => (e.module.options.remote = C)) },
            {
              default: require$$0.withCtx(() => [
                require$$0.createVNode(
                  c,
                  { value: !1 },
                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u9759\u6001\u6570\u636E')]), _: 1 }
                ),
                require$$0.createVNode(
                  c,
                  { value: !0 },
                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u8FDC\u7AEF\u6570\u636E')]), _: 1 }
                ),
              ]),
              _: 1,
            },
            8,
            ['modelValue']
          ),
          e.module.options.remote
            ? (require$$0.openBlock(),
              require$$0.createBlock(
                f,
                { key: 1, alignment: 'start', direction: 'vertical', style: { 'margin-top': '6px' } },
                {
                  default: require$$0.withCtx(() => [
                    require$$0.createVNode(
                      n,
                      {
                        modelValue: e.module.options.remoteFunc,
                        'onUpdate:modelValue': t[1] || (t[1] = (C) => (e.module.options.remoteFunc = C)),
                      },
                      { prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u8FDC\u7AEF\u65B9\u6CD5 ')]), _: 1 },
                      8,
                      ['modelValue']
                    ),
                    require$$0.createVNode(
                      n,
                      {
                        modelValue: e.module.options.props.label,
                        'onUpdate:modelValue': t[2] || (t[2] = (C) => (e.module.options.props.label = C)),
                      },
                      { prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u6807\u7B7E ')]), _: 1 },
                      8,
                      ['modelValue']
                    ),
                    require$$0.createVNode(
                      n,
                      {
                        modelValue: e.module.options.props.value,
                        'onUpdate:modelValue': t[3] || (t[3] = (C) => (e.module.options.props.value = C)),
                      },
                      { prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u503C ')]), _: 1 },
                      8,
                      ['modelValue']
                    ),
                  ]),
                  _: 1,
                }
              ))
            : (require$$0.openBlock(),
              require$$0.createElementBlock(
                require$$0.Fragment,
                { key: 2 },
                [
                  e.module.type === 'radio' || (e.module.type === 'select' && !e.module.options.multiple)
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        d,
                        {
                          key: 0,
                          modelValue: e.module.options.defaultValue,
                          'onUpdate:modelValue': t[4] || (t[4] = (C) => (e.module.options.defaultValue = C)),
                          style: { 'margin-top': '8px' },
                        },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createVNode(
                              u,
                              {
                                tag: 'ul',
                                'item-key': 'index',
                                ghostClass: 'ghost',
                                handle: '.drag-item',
                                group: { name: 'options' },
                                list: e.module.options.options,
                              },
                              {
                                item: require$$0.withCtx(({ element: C, index: g }) => [
                                  require$$0.createElementVNode('div', _hoisted_3, [
                                    require$$0.createVNode(
                                      m,
                                      { value: C.value, style: { 'margin-right': '0px', 'margin-bottom': '0' } },
                                      {
                                        default: require$$0.withCtx(() => [
                                          require$$0.createVNode(
                                            n,
                                            {
                                              style: require$$0.normalizeStyle({
                                                width: e.module.options.showLabel ? '90px' : '180px',
                                              }),
                                              modelValue: C.value,
                                              'onUpdate:modelValue': (b) => (C.value = b),
                                            },
                                            null,
                                            8,
                                            ['style', 'modelValue', 'onUpdate:modelValue']
                                          ),
                                          e.module.options.showLabel
                                            ? (require$$0.openBlock(),
                                              require$$0.createBlock(
                                                n,
                                                {
                                                  key: 0,
                                                  style: { width: '90px' },
                                                  modelValue: C.label,
                                                  'onUpdate:modelValue': (b) => (C.label = b),
                                                },
                                                null,
                                                8,
                                                ['modelValue', 'onUpdate:modelValue']
                                              ))
                                            : require$$0.createCommentVNode('', !0),
                                        ]),
                                        _: 2,
                                      },
                                      1032,
                                      ['value']
                                    ),
                                    require$$0.createVNode(r, {
                                      style: { margin: '0 5px', cursor: 'move' },
                                      iconClass: 'item',
                                      className: 'drag-item',
                                    }),
                                    require$$0.createVNode(
                                      l,
                                      { type: 'primary', circle: '', onClick: (b) => e.handleOptionsRemove(g) },
                                      {
                                        default: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'delete' })]),
                                        _: 2,
                                      },
                                      1032,
                                      ['onClick']
                                    ),
                                  ]),
                                ]),
                                _: 1,
                              },
                              8,
                              ['list']
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  e.module.type === 'checkbox' || (e.module.type === 'select' && e.module.options.multiple)
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        y,
                        {
                          key: 1,
                          modelValue: e.module.options.defaultValue,
                          'onUpdate:modelValue': t[5] || (t[5] = (C) => (e.module.options.defaultValue = C)),
                          style: { 'margin-top': '8px' },
                        },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createVNode(
                              u,
                              {
                                tag: 'ul',
                                'item-key': 'index',
                                ghostClass: 'ghost',
                                handle: '.drag-item',
                                group: { name: 'options' },
                                list: e.module.options.options,
                              },
                              {
                                item: require$$0.withCtx(({ element: C, index: g }) => [
                                  require$$0.createElementVNode('li', _hoisted_4, [
                                    require$$0.createVNode(
                                      $,
                                      { label: C.value, style: { 'margin-right': '0px', 'margin-bottom': '0' } },
                                      {
                                        default: require$$0.withCtx(() => [
                                          require$$0.createVNode(
                                            n,
                                            {
                                              style: require$$0.normalizeStyle({
                                                width: e.module.options.showLabel ? '90px' : '180px',
                                              }),
                                              modelValue: C.value,
                                              'onUpdate:modelValue': (b) => (C.value = b),
                                            },
                                            null,
                                            8,
                                            ['style', 'modelValue', 'onUpdate:modelValue']
                                          ),
                                          e.module.options.showLabel
                                            ? (require$$0.openBlock(),
                                              require$$0.createBlock(
                                                n,
                                                {
                                                  key: 0,
                                                  modelValue: C.label,
                                                  'onUpdate:modelValue': (b) => (C.label = b),
                                                  style: { width: '90px' },
                                                },
                                                null,
                                                8,
                                                ['modelValue', 'onUpdate:modelValue']
                                              ))
                                            : require$$0.createCommentVNode('', !0),
                                        ]),
                                        _: 2,
                                      },
                                      1032,
                                      ['label']
                                    ),
                                    require$$0.createVNode(r, {
                                      style: { margin: '0 5px', cursor: 'move' },
                                      iconClass: 'item',
                                      className: 'drag-item',
                                    }),
                                    require$$0.createVNode(
                                      l,
                                      { type: 'primary', circle: '', onClick: (b) => e.handleOptionsRemove(g) },
                                      {
                                        default: require$$0.withCtx(() => [require$$0.createVNode(r, { iconClass: 'delete' })]),
                                        _: 2,
                                      },
                                      1032,
                                      ['onClick']
                                    ),
                                  ]),
                                ]),
                                _: 1,
                              },
                              8,
                              ['list']
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue']
                      ))
                    : require$$0.createCommentVNode('', !0),
                  require$$0.createVNode(
                    l,
                    { type: 'primary', onClick: e.handleInsertOption },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u6DFB\u52A0\u9009\u9879')]), _: 1 },
                    8,
                    ['onClick']
                  ),
                ],
                64
              )),
        ]),
        _: 1,
      }
    )
  )
}
var widgetOptionsConfig = _export_sfc(_sfc_main$4, [['render', _sfc_render$3]])
const _sfc_main$3 = require$$0.defineComponent({
    name: 'ElWidgetConfig',
    components: { Draggable, SvgIcon, eventList, widgetOptionsConfig },
    props: { select: { type: Object } },
    emits: ['update:select'],
    setup(e, t) {
      const o = require$$0.ref(e.select),
        i = require$$0.inject('ModulesConfig'),
        a = require$$0.ref()
      return (
        require$$0.watch(
          () => e.select,
          (d) => {
            var f
            if (((o.value = d), e.select && typeof e.select.modulePath == 'string')) {
              const $ = `../widgetConfig/${(((f = e.select.modulePath) == null ? void 0 : f.split('.')) || [])[0]}_config.vue`
              i[$] &&
                i[$]().then((y) => {
                  a.value = require$$0.markRaw(y.default)
                })
            }
          }
        ),
        require$$0.watch(o, (d) => t.emit('update:select', d), { deep: !0 }),
        {
          data: o,
          hasKey: (d) => Object.keys(o.value.options).includes(d),
          handleInsertColumn: () => {
            o.value.columns.push({ span: 0, list: [] })
          },
          handleInsertOption: () => {
            const d = o.value.options.options.length + 1
            o.value.options.options.push({ label: `label ${d}`, value: `value ${d}` })
          },
          handleOptionsRemove: (d) => {
            o.value.type === 'grid' ? o.value.columns.splice(d, 1) : o.value.options.options.splice(d, 1)
          },
          handleSliderModeChange: (d) => {
            d ? (o.value.options.defaultValue = [10, 90]) : (o.value.options.defaultValue = 0)
          },
          handleSelectModeChange: (d) => {
            o.value.type !== 'img-upload' &&
              (d
                ? o.value.options.defaultValue
                  ? o.value.options.defaultValue instanceof Array ||
                    (o.value.options.defaultValue = [o.value.options.defaultValue])
                  : (o.value.options.defaultValue = [])
                : o.value.options.defaultValue.length
                  ? (o.value.options.defaultValue = o.value.options.defaultValue[0])
                  : (o.value.options.defaultValue = null))
          },
          component: a,
        }
      )
    },
  }),
  _hoisted_1$2 = { style: { 'margin-bottom': '5px' } },
  _hoisted_2$2 = require$$0.createElementVNode('h4', null, '\u9A8C\u8BC1\u89C4\u5219', -1)
function _sfc_render$2(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('widgetOptionsConfig'),
    n = require$$0.resolveComponent('el-input'),
    l = require$$0.resolveComponent('el-form-item'),
    u = require$$0.resolveComponent('el-rate'),
    c = require$$0.resolveComponent('el-switch'),
    d = require$$0.resolveComponent('el-input-number'),
    f = require$$0.resolveComponent('el-radio-button'),
    m = require$$0.resolveComponent('el-radio-group'),
    $ = require$$0.resolveComponent('eventList'),
    y = require$$0.resolveComponent('el-time-picker'),
    v = require$$0.resolveComponent('el-date-picker'),
    C = require$$0.resolveComponent('el-space'),
    g = require$$0.resolveComponent('SvgIcon'),
    b = require$$0.resolveComponent('el-button'),
    h = require$$0.resolveComponent('Draggable'),
    S = require$$0.resolveComponent('el-option'),
    E = require$$0.resolveComponent('el-select'),
    T = require$$0.resolveComponent('el-checkbox'),
    O = require$$0.resolveComponent('el-form')
  return e.data
    ? (require$$0.openBlock(),
      require$$0.createBlock(
        O,
        { 'label-position': 'top', key: e.data.key },
        {
          default: require$$0.withCtx(() => [
            e.hasKey('options')
              ? (require$$0.openBlock(), require$$0.createBlock(r, { key: 0, module: e.select }, null, 8, ['module']))
              : require$$0.createCommentVNode('', !0),
            e.data.type !== 'grid' && e.data.type !== 'position'
              ? (require$$0.openBlock(),
                require$$0.createBlock(require$$0.resolveDynamicComponent(e.component), { key: 1, module: e.select }, null, 8, [
                  'module',
                ]))
              : require$$0.createCommentVNode('', !0),
            e.data.type !== 'grid' && e.data.type !== 'position'
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 2, label: '\u5B57\u6BB5\u6807\u8BC6' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        { modelValue: e.data.model, 'onUpdate:modelValue': t[0] || (t[0] = (p) => (e.data.model = p)) },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type !== 'grid' && e.data.type !== 'position'
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 3, label: '\u6807\u9898' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        { modelValue: e.data.label, 'onUpdate:modelValue': t[1] || (t[1] = (p) => (e.data.label = p)) },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('width')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 4, label: '\u5BBD\u5EA6' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.width,
                          'onUpdate:modelValue': t[2] || (t[2] = (p) => (e.data.options.width = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('placeholder')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 5, label: '\u5360\u4F4D\u5185\u5BB9' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.placeholder,
                          'onUpdate:modelValue': t[3] || (t[3] = (p) => (e.data.options.placeholder = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('defaultValue') &&
            (e.data.type === 'input' ||
              e.data.type === 'password' ||
              e.data.type === 'textarea' ||
              e.data.type === 'text' ||
              e.data.type === 'rate' ||
              e.data.type === 'switch' ||
              e.data.type === 'slider')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 6, label: '\u9ED8\u8BA4\u5185\u5BB9' },
                  {
                    default: require$$0.withCtx(() => [
                      e.data.type === 'input' || e.data.type === 'password' || e.data.type === 'text'
                        ? (require$$0.openBlock(),
                          require$$0.createBlock(
                            n,
                            {
                              key: 0,
                              modelValue: e.data.options.defaultValue,
                              'onUpdate:modelValue': t[4] || (t[4] = (p) => (e.data.options.defaultValue = p)),
                            },
                            null,
                            8,
                            ['modelValue']
                          ))
                        : require$$0.createCommentVNode('', !0),
                      e.data.type === 'textarea'
                        ? (require$$0.openBlock(),
                          require$$0.createBlock(
                            n,
                            {
                              key: 1,
                              type: 'textarea',
                              modelValue: e.data.options.defaultValue,
                              'onUpdate:modelValue': t[5] || (t[5] = (p) => (e.data.options.defaultValue = p)),
                            },
                            null,
                            8,
                            ['modelValue']
                          ))
                        : require$$0.createCommentVNode('', !0),
                      e.data.type === 'rate'
                        ? (require$$0.openBlock(),
                          require$$0.createBlock(
                            u,
                            {
                              key: 2,
                              modelValue: e.data.options.defaultValue,
                              'onUpdate:modelValue': t[6] || (t[6] = (p) => (e.data.options.defaultValue = p)),
                              max: e.data.options.max,
                              allowHalf: e.data.options.allowHalf,
                            },
                            null,
                            8,
                            ['modelValue', 'max', 'allowHalf']
                          ))
                        : require$$0.createCommentVNode('', !0),
                      e.data.type === 'switch'
                        ? (require$$0.openBlock(),
                          require$$0.createBlock(
                            c,
                            {
                              key: 3,
                              modelValue: e.data.options.defaultValue,
                              'onUpdate:modelValue': t[7] || (t[7] = (p) => (e.data.options.defaultValue = p)),
                            },
                            null,
                            8,
                            ['modelValue']
                          ))
                        : require$$0.createCommentVNode('', !0),
                      e.data.type === 'slider'
                        ? (require$$0.openBlock(),
                          require$$0.createElementBlock(
                            require$$0.Fragment,
                            { key: 4 },
                            [
                              e.data.options.range
                                ? require$$0.createCommentVNode('', !0)
                                : (require$$0.openBlock(),
                                  require$$0.createBlock(
                                    d,
                                    {
                                      key: 0,
                                      modelValue: e.data.options.defaultValue,
                                      'onUpdate:modelValue': t[8] || (t[8] = (p) => (e.data.options.defaultValue = p)),
                                      modelModifiers: { number: !0 },
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  )),
                              e.data.options.range
                                ? (require$$0.openBlock(),
                                  require$$0.createElementBlock(
                                    require$$0.Fragment,
                                    { key: 1 },
                                    [
                                      require$$0.createVNode(
                                        d,
                                        {
                                          modelValue: e.data.options.defaultValue[0],
                                          'onUpdate:modelValue': t[9] || (t[9] = (p) => (e.data.options.defaultValue[0] = p)),
                                          modelModifiers: { number: !0 },
                                          max: e.data.options.max,
                                        },
                                        null,
                                        8,
                                        ['modelValue', 'max']
                                      ),
                                      require$$0.createVNode(
                                        d,
                                        {
                                          modelValue: e.data.options.defaultValue[1],
                                          'onUpdate:modelValue': t[10] || (t[10] = (p) => (e.data.options.defaultValue[1] = p)),
                                          modelModifiers: { number: !0 },
                                          max: e.data.options.max,
                                        },
                                        null,
                                        8,
                                        ['modelValue', 'max']
                                      ),
                                    ],
                                    64
                                  ))
                                : require$$0.createCommentVNode('', !0),
                            ],
                            64
                          ))
                        : require$$0.createCommentVNode('', !0),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('maxlength')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 7, label: '\u6700\u5927\u957F\u5EA6' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.maxlength,
                          'onUpdate:modelValue': t[11] || (t[11] = (p) => (e.data.options.maxlength = p)),
                          modelModifiers: { number: !0 },
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('max')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 8, label: '\u6700\u5927\u503C' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        d,
                        {
                          modelValue: e.data.options.max,
                          'onUpdate:modelValue': t[12] || (t[12] = (p) => (e.data.options.max = p)),
                          modelModifiers: { number: !0 },
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('min')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 9, label: '\u6700\u5C0F\u503C' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        d,
                        {
                          modelValue: e.data.options.min,
                          'onUpdate:modelValue': t[13] || (t[13] = (p) => (e.data.options.min = p)),
                          modelModifiers: { number: !0 },
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('step')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 10, label: '\u6B65\u957F' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        d,
                        {
                          modelValue: e.data.options.step,
                          'onUpdate:modelValue': t[14] || (t[14] = (p) => (e.data.options.step = p)),
                          modelModifiers: { number: !0 },
                          min: 0,
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('prefix')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 11, label: '\u524D\u7F00' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.prefix,
                          'onUpdate:modelValue': t[15] || (t[15] = (p) => (e.data.options.prefix = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('suffix')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 12, label: '\u540E\u7F00' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.suffix,
                          'onUpdate:modelValue': t[16] || (t[16] = (p) => (e.data.options.suffix = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('prepend')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 13, label: '\u524D\u7F6E\u6807\u7B7E' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.prepend,
                          'onUpdate:modelValue': t[17] || (t[17] = (p) => (e.data.options.prepend = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('append')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 14, label: '\u540E\u7F6E\u6807\u7B7E' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.append,
                          'onUpdate:modelValue': t[18] || (t[18] = (p) => (e.data.options.append = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('activeText')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 15, label: '\u9009\u4E2D\u65F6\u7684\u5185\u5BB9' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.activeText,
                          'onUpdate:modelValue': t[19] || (t[19] = (p) => (e.data.options.activeText = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('inactiveText')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 16, label: '\u975E\u9009\u4E2D\u65F6\u7684\u5185\u5BB9' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.inactiveText,
                          'onUpdate:modelValue': t[20] || (t[20] = (p) => (e.data.options.inactiveText = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('editable')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 17, label: '\u6587\u672C\u6846\u53EF\u8F93\u5165' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.editable,
                          'onUpdate:modelValue': t[21] || (t[21] = (p) => (e.data.options.editable = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('range')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 18, label: '\u8303\u56F4\u9009\u62E9' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.range,
                          'onUpdate:modelValue': t[22] || (t[22] = (p) => (e.data.options.range = p)),
                          onChange: e.handleSliderModeChange,
                        },
                        null,
                        8,
                        ['modelValue', 'onChange']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('showPassword')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 19, label: '\u662F\u5426\u663E\u793A\u5207\u6362\u6309\u94AE' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.showPassword,
                          'onUpdate:modelValue': t[23] || (t[23] = (p) => (e.data.options.showPassword = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('showWordLimit')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 20, label: '\u662F\u5426\u663E\u793A\u5B57\u6570' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.showWordLimit,
                          'onUpdate:modelValue': t[24] || (t[24] = (p) => (e.data.options.showWordLimit = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('autosize')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 21, label: '\u662F\u5426\u81EA\u9002\u5E94\u5185\u5BB9\u9AD8\u5EA6' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.autosize,
                          'onUpdate:modelValue': t[25] || (t[25] = (p) => (e.data.options.autosize = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('rows') && !e.data.options.autosize
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 22, label: '\u884C\u6570' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        d,
                        {
                          modelValue: e.data.options.rows,
                          'onUpdate:modelValue': t[26] || (t[26] = (p) => (e.data.options.rows = p)),
                          min: 0,
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('allowHalf')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 23, label: '\u662F\u5426\u5141\u8BB8\u534A\u9009' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.allowHalf,
                          'onUpdate:modelValue': t[27] || (t[27] = (p) => (e.data.options.allowHalf = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('inline')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 24, label: '\u5E03\u5C40\u65B9\u5F0F' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        m,
                        {
                          modelValue: e.data.options.inline,
                          'onUpdate:modelValue': t[28] || (t[28] = (p) => (e.data.options.inline = p)),
                        },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createVNode(
                              f,
                              { value: !0 },
                              { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u884C\u5185')]), _: 1 }
                            ),
                            require$$0.createVNode(
                              f,
                              { value: !1 },
                              { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5757\u7EA7')]), _: 1 }
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('multiple')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 25, label: '\u662F\u5426\u591A\u9009' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.multiple,
                          'onUpdate:modelValue': t[29] || (t[29] = (p) => (e.data.options.multiple = p)),
                          onChange: e.handleSelectModeChange,
                        },
                        null,
                        8,
                        ['modelValue', 'onChange']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('filterable')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 26, label: '\u662F\u5426\u53EF\u641C\u7D22' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.filterable,
                          'onUpdate:modelValue': t[30] || (t[30] = (p) => (e.data.options.filterable = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('showLabel')
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 27, label: '\u662F\u5426\u663E\u793A\u6807\u7B7E' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        c,
                        {
                          modelValue: e.data.options.showLabel,
                          'onUpdate:modelValue': t[31] || (t[31] = (p) => (e.data.options.showLabel = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.hasKey('event')
              ? (require$$0.openBlock(), require$$0.createBlock($, { key: 28, module: e.select }, null, 8, ['module']))
              : require$$0.createCommentVNode('', !0),
            e.data.type === 'time'
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 29, label: '\u9ED8\u8BA4\u503C' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        y,
                        {
                          style: { width: '100%' },
                          modelValue: e.data.options.defaultValue,
                          'onUpdate:modelValue': t[32] || (t[32] = (p) => (e.data.options.defaultValue = p)),
                          format: e.data.options.format,
                          placeholder: e.data.options.placeholder,
                        },
                        null,
                        8,
                        ['modelValue', 'format', 'placeholder']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type === 'date'
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 30, label: '\u9ED8\u8BA4\u503C' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        v,
                        {
                          style: { width: '100%' },
                          modelValue: e.data.options.defaultValue,
                          'onUpdate:modelValue': t[33] || (t[33] = (p) => (e.data.options.defaultValue = p)),
                          format: e.data.options.format,
                          placeholder: e.data.options.placeholder,
                        },
                        null,
                        8,
                        ['modelValue', 'format', 'placeholder']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type === 'time' || e.data.type === 'date'
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 31, label: '\u683C\u5F0F' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        {
                          modelValue: e.data.options.format,
                          'onUpdate:modelValue': t[34] || (t[34] = (p) => (e.data.options.format = p)),
                        },
                        null,
                        8,
                        ['modelValue']
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type === 'img-upload'
              ? (require$$0.openBlock(),
                require$$0.createElementBlock(
                  require$$0.Fragment,
                  { key: 32 },
                  [
                    require$$0.createVNode(
                      l,
                      { label: '\u6A21\u5F0F' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            m,
                            {
                              modelValue: e.data.options.listType,
                              'onUpdate:modelValue': t[35] || (t[35] = (p) => (e.data.options.listType = p)),
                            },
                            {
                              default: require$$0.withCtx(() => [
                                require$$0.createVNode(
                                  f,
                                  { value: 'text' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('text')]), _: 1 }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'picture' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('picture')]), _: 1 }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'picture-card' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('picture-card')]), _: 1 }
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u6587\u4EF6\u53C2\u6570\u540D' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            n,
                            {
                              modelValue: e.data.options.name,
                              'onUpdate:modelValue': t[36] || (t[36] = (p) => (e.data.options.name = p)),
                            },
                            null,
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u4E0A\u4F20\u5730\u5740' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            n,
                            {
                              modelValue: e.data.options.action,
                              'onUpdate:modelValue': t[37] || (t[37] = (p) => (e.data.options.action = p)),
                            },
                            null,
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      {
                        label: '\u63A5\u53D7\u4E0A\u4F20\u7684\u6587\u4EF6\u7C7B\u578B(\u591A\u4E2A\u4F7F\u7528 , \u9694\u5F00)',
                      },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            n,
                            {
                              modelValue: e.data.options.accept,
                              'onUpdate:modelValue': t[38] || (t[38] = (p) => (e.data.options.accept = p)),
                            },
                            null,
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u6700\u5927\u4E0A\u4F20\u6570\u91CF' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            d,
                            {
                              modelValue: e.data.options.limit,
                              'onUpdate:modelValue': t[39] || (t[39] = (p) => (e.data.options.limit = p)),
                              modelModifiers: { number: !0 },
                              min: 1,
                            },
                            null,
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u4E0A\u4F20\u8BF7\u6C42\u65B9\u6CD5' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            m,
                            {
                              modelValue: e.data.options.method,
                              'onUpdate:modelValue': t[40] || (t[40] = (p) => (e.data.options.method = p)),
                            },
                            {
                              default: require$$0.withCtx(() => [
                                require$$0.createVNode(
                                  f,
                                  { value: 'post' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('POST')]), _: 1 }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'put' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('PUT')]), _: 1 }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'get' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('GET')]), _: 1 }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'delete' },
                                  { default: require$$0.withCtx(() => [require$$0.createTextVNode('DELETE')]), _: 1 }
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                  ],
                  64
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type === 'cascader'
              ? (require$$0.openBlock(),
                require$$0.createBlock(
                  l,
                  { key: 33, label: '\u8FDC\u7AEF\u6570\u636E' },
                  {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        C,
                        { direction: 'vertical', alignment: 'start' },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createVNode(
                              n,
                              {
                                modelValue: e.data.options.remoteFunc,
                                'onUpdate:modelValue': t[41] || (t[41] = (p) => (e.data.options.remoteFunc = p)),
                              },
                              {
                                prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u8FDC\u7AEF\u65B9\u6CD5 ')]),
                                _: 1,
                              },
                              8,
                              ['modelValue']
                            ),
                            require$$0.createVNode(
                              n,
                              {
                                modelValue: e.data.options.props.label,
                                'onUpdate:modelValue': t[42] || (t[42] = (p) => (e.data.options.props.label = p)),
                              },
                              { prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u6807\u7B7E ')]), _: 1 },
                              8,
                              ['modelValue']
                            ),
                            require$$0.createVNode(
                              n,
                              {
                                modelValue: e.data.options.props.value,
                                'onUpdate:modelValue': t[43] || (t[43] = (p) => (e.data.options.props.value = p)),
                              },
                              { prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u503C ')]), _: 1 },
                              8,
                              ['modelValue']
                            ),
                            require$$0.createVNode(
                              n,
                              {
                                modelValue: e.data.options.props.children,
                                'onUpdate:modelValue': t[44] || (t[44] = (p) => (e.data.options.props.children = p)),
                              },
                              { prepend: require$$0.withCtx(() => [require$$0.createTextVNode(' \u5B50\u9009\u9879 ')]), _: 1 },
                              8,
                              ['modelValue']
                            ),
                          ]),
                          _: 1,
                        }
                      ),
                    ]),
                    _: 1,
                  }
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type === 'grid'
              ? (require$$0.openBlock(),
                require$$0.createElementBlock(
                  require$$0.Fragment,
                  { key: 34 },
                  [
                    require$$0.createVNode(
                      l,
                      { label: '\u6805\u683C\u95F4\u9694' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            d,
                            {
                              modelValue: e.data.options.gutter,
                              'onUpdate:modelValue': t[45] || (t[45] = (p) => (e.data.options.gutter = p)),
                              modelModifiers: { number: !0 },
                              min: 0,
                            },
                            null,
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u5217\u914D\u7F6E\u9879' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            h,
                            {
                              tag: 'ul',
                              'item-key': 'index',
                              ghostClass: 'ghost',
                              handle: '.drag-item',
                              group: { name: 'options' },
                              list: e.data.columns,
                            },
                            {
                              item: require$$0.withCtx(({ element: p, index: x }) => [
                                require$$0.createElementVNode('li', _hoisted_1$2, [
                                  require$$0.createVNode(g, { iconClass: 'item', className: 'drag-item' }),
                                  require$$0.createVNode(
                                    d,
                                    {
                                      placeholder: '\u6805\u683C\u503C',
                                      modelValue: p.span,
                                      'onUpdate:modelValue': (D) => (p.span = D),
                                      modelModifiers: { number: !0 },
                                      min: 0,
                                      max: 24,
                                    },
                                    null,
                                    8,
                                    ['modelValue', 'onUpdate:modelValue']
                                  ),
                                  require$$0.createVNode(
                                    b,
                                    {
                                      type: 'primary',
                                      circle: '',
                                      style: { 'margin-left': '5px' },
                                      onClick: (D) => e.handleOptionsRemove(x),
                                    },
                                    {
                                      default: require$$0.withCtx(() => [require$$0.createVNode(g, { iconClass: 'delete' })]),
                                      _: 2,
                                    },
                                    1032,
                                    ['onClick']
                                  ),
                                ]),
                              ]),
                              _: 1,
                            },
                            8,
                            ['list']
                          ),
                          require$$0.createElementVNode('div', null, [
                            require$$0.createVNode(
                              b,
                              { link: '', onClick: e.handleInsertColumn },
                              { default: require$$0.withCtx(() => [require$$0.createTextVNode(' \u6DFB\u52A0\u5217 ')]), _: 1 },
                              8,
                              ['onClick']
                            ),
                          ]),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u5782\u76F4\u5BF9\u9F50\u65B9\u5F0F' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            m,
                            {
                              modelValue: e.data.options.align,
                              'onUpdate:modelValue': t[46] || (t[46] = (p) => (e.data.options.align = p)),
                            },
                            {
                              default: require$$0.withCtx(() => [
                                require$$0.createVNode(
                                  f,
                                  { value: 'top' },
                                  {
                                    default: require$$0.withCtx(() => [require$$0.createTextVNode('\u9876\u90E8\u5BF9\u9F50')]),
                                    _: 1,
                                  }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'middle' },
                                  {
                                    default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5C45\u4E2D\u5BF9\u9F50')]),
                                    _: 1,
                                  }
                                ),
                                require$$0.createVNode(
                                  f,
                                  { value: 'bottom' },
                                  {
                                    default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5E95\u90E8\u5BF9\u9F50')]),
                                    _: 1,
                                  }
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                    require$$0.createVNode(
                      l,
                      { label: '\u6C34\u5E73\u6392\u5217\u65B9\u5F0F' },
                      {
                        default: require$$0.withCtx(() => [
                          require$$0.createVNode(
                            E,
                            {
                              modelValue: e.data.options.justify,
                              'onUpdate:modelValue': t[47] || (t[47] = (p) => (e.data.options.justify = p)),
                            },
                            {
                              default: require$$0.withCtx(() => [
                                require$$0.createVNode(S, { value: 'start', label: '\u5DE6\u5BF9\u9F50' }),
                                require$$0.createVNode(S, { value: 'end', label: '\u53F3\u5BF9\u9F50' }),
                                require$$0.createVNode(S, { value: 'center', label: '\u5C45\u4E2D' }),
                                require$$0.createVNode(S, {
                                  value: 'space-around',
                                  label: '\u4E24\u4FA7\u95F4\u9694\u76F8\u7B49',
                                }),
                                require$$0.createVNode(S, { value: 'space-between', label: '\u4E24\u7AEF\u5BF9\u9F50' }),
                              ]),
                              _: 1,
                            },
                            8,
                            ['modelValue']
                          ),
                        ]),
                        _: 1,
                      }
                    ),
                  ],
                  64
                ))
              : require$$0.createCommentVNode('', !0),
            e.data.type !== 'grid' && e.data.type !== 'position'
              ? (require$$0.openBlock(),
                require$$0.createElementBlock(
                  require$$0.Fragment,
                  { key: 35 },
                  [
                    e.hasKey('rules') || e.hasKey('readonly') || e.hasKey('disabled') || e.hasKey('allowClear')
                      ? (require$$0.openBlock(),
                        require$$0.createBlock(
                          l,
                          { key: 0, label: '\u64CD\u4F5C\u5C5E\u6027' },
                          {
                            default: require$$0.withCtx(() => [
                              e.hasKey('rules')
                                ? (require$$0.openBlock(),
                                  require$$0.createBlock(
                                    T,
                                    {
                                      key: 0,
                                      modelValue: e.data.options.rules.required,
                                      'onUpdate:modelValue': t[48] || (t[48] = (p) => (e.data.options.rules.required = p)),
                                    },
                                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5FC5\u586B')]), _: 1 },
                                    8,
                                    ['modelValue']
                                  ))
                                : require$$0.createCommentVNode('', !0),
                              e.hasKey('readonly')
                                ? (require$$0.openBlock(),
                                  require$$0.createBlock(
                                    T,
                                    {
                                      key: 1,
                                      modelValue: e.data.options.readonly,
                                      'onUpdate:modelValue': t[49] || (t[49] = (p) => (e.data.options.readonly = p)),
                                    },
                                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u53EA\u8BFB')]), _: 1 },
                                    8,
                                    ['modelValue']
                                  ))
                                : require$$0.createCommentVNode('', !0),
                              e.hasKey('disabled')
                                ? (require$$0.openBlock(),
                                  require$$0.createBlock(
                                    T,
                                    {
                                      key: 2,
                                      modelValue: e.data.options.disabled,
                                      'onUpdate:modelValue': t[50] || (t[50] = (p) => (e.data.options.disabled = p)),
                                    },
                                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u7981\u7528')]), _: 1 },
                                    8,
                                    ['modelValue']
                                  ))
                                : require$$0.createCommentVNode('', !0),
                              e.hasKey('clearable')
                                ? (require$$0.openBlock(),
                                  require$$0.createBlock(
                                    T,
                                    {
                                      key: 3,
                                      modelValue: e.data.options.clearable,
                                      'onUpdate:modelValue': t[51] || (t[51] = (p) => (e.data.options.clearable = p)),
                                    },
                                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u6E05\u9664')]), _: 1 },
                                    8,
                                    ['modelValue']
                                  ))
                                : require$$0.createCommentVNode('', !0),
                            ]),
                            _: 1,
                          }
                        ))
                      : require$$0.createCommentVNode('', !0),
                    e.hasKey('rules')
                      ? (require$$0.openBlock(),
                        require$$0.createElementBlock(
                          require$$0.Fragment,
                          { key: 1 },
                          [
                            _hoisted_2$2,
                            require$$0.createVNode(
                              l,
                              { label: '\u679A\u4E3E\u7C7B\u578B' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    n,
                                    {
                                      modelValue: e.data.options.rules.enum,
                                      'onUpdate:modelValue': t[52] || (t[52] = (p) => (e.data.options.rules.enum = p)),
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                            require$$0.createVNode(
                              l,
                              { label: '\u5B57\u6BB5\u957F\u5EA6' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    n,
                                    {
                                      modelValue: e.data.options.rules.len,
                                      'onUpdate:modelValue': t[53] || (t[53] = (p) => (e.data.options.rules.len = p)),
                                      modelModifiers: { number: !0 },
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                            require$$0.createVNode(
                              l,
                              { label: '\u6700\u5927\u957F\u5EA6' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    n,
                                    {
                                      modelValue: e.data.options.rules.max,
                                      'onUpdate:modelValue': t[54] || (t[54] = (p) => (e.data.options.rules.max = p)),
                                      modelModifiers: { number: !0 },
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                            require$$0.createVNode(
                              l,
                              { label: '\u6700\u5C0F\u957F\u5EA6' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    n,
                                    {
                                      modelValue: e.data.options.rules.min,
                                      'onUpdate:modelValue': t[55] || (t[55] = (p) => (e.data.options.rules.min = p)),
                                      modelModifiers: { number: !0 },
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                            require$$0.createVNode(
                              l,
                              { label: '\u6821\u9A8C\u6587\u6848' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    n,
                                    {
                                      modelValue: e.data.options.rules.message,
                                      'onUpdate:modelValue': t[56] || (t[56] = (p) => (e.data.options.rules.message = p)),
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                            require$$0.createVNode(
                              l,
                              { label: '\u6B63\u5219\u8868\u8FBE\u5F0F' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    n,
                                    {
                                      modelValue: e.data.options.rules.pattern,
                                      'onUpdate:modelValue': t[57] || (t[57] = (p) => (e.data.options.rules.pattern = p)),
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                            require$$0.createVNode(
                              l,
                              { label: '\u6821\u9A8C\u7C7B\u578B' },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    E,
                                    {
                                      modelValue: e.data.options.rules.type,
                                      'onUpdate:modelValue': t[58] || (t[58] = (p) => (e.data.options.rules.type = p)),
                                    },
                                    {
                                      default: require$$0.withCtx(() => [
                                        require$$0.createVNode(
                                          S,
                                          { value: 'string' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5B57\u7B26\u4E32')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'number' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u6570\u5B57')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'boolean' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5E03\u5C14\u503C')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'method' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u65B9\u6CD5')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'regexp' },
                                          {
                                            default: require$$0.withCtx(() => [
                                              require$$0.createTextVNode('\u6B63\u5219\u8868\u8FBE\u5F0F'),
                                            ]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'integer' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u6574\u6570')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'float' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u6D6E\u70B9\u6570')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'array' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u6570\u7EC4')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'object' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5BF9\u8C61')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'enum' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u679A\u4E3E')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'date' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('\u65E5\u671F')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'url' },
                                          {
                                            default: require$$0.withCtx(() => [require$$0.createTextVNode('URL\u5730\u5740')]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'hex' },
                                          {
                                            default: require$$0.withCtx(() => [
                                              require$$0.createTextVNode('\u5341\u516D\u8FDB\u5236'),
                                            ]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'email' },
                                          {
                                            default: require$$0.withCtx(() => [
                                              require$$0.createTextVNode('\u90AE\u7BB1\u5730\u5740'),
                                            ]),
                                            _: 1,
                                          }
                                        ),
                                        require$$0.createVNode(
                                          S,
                                          { value: 'any' },
                                          {
                                            default: require$$0.withCtx(() => [
                                              require$$0.createTextVNode('\u4EFB\u610F\u7C7B\u578B'),
                                            ]),
                                            _: 1,
                                          }
                                        ),
                                      ]),
                                      _: 1,
                                    },
                                    8,
                                    ['modelValue']
                                  ),
                                ]),
                                _: 1,
                              }
                            ),
                          ],
                          64
                        ))
                      : require$$0.createCommentVNode('', !0),
                  ],
                  64
                ))
              : require$$0.createCommentVNode('', !0),
          ]),
          _: 1,
        }
      ))
    : require$$0.createCommentVNode('', !0)
}
var ElWidgetConfig = _export_sfc(_sfc_main$3, [['render', _sfc_render$2]])
const _sfc_main$2 = require$$0.defineComponent({
    name: 'ElFormConfig',
    props: { config: { type: Object, required: !0 } },
    emits: ['update:config'],
    setup(e, t) {
      const o = require$$0.ref(e.config),
        i = require$$0.ref(!1),
        a = require$$0.ref(''),
        s = require$$0.reactive([{ type: 'onMounted', function: '' }]),
        r = require$$0.reactive([
          { value: 'A4', label: 'A4', className: '' },
          { value: 'A5', label: 'A5', className: '' },
          { value: '\u81EA\u5B9A\u4E49\u7EB8\u5F20\u5927\u5C0F', label: 'custom', className: '' },
        ]),
        n = require$$0.reactive([
          { value: 50, label: '\u5BBD\u5EA6', minVal: 50, maxVal: 850 },
          { value: 50, label: '\u9AD8\u5EA6', minVal: 50, maxVal: 850 },
        ]),
        l = require$$0.reactive([
          { value: 1, label: '\u7EB5\u5411', className: 'active' },
          { value: 2, label: '\u6A2A\u5411', className: '' },
        ])
      let u = require$$0.reactive({ pageWidth: 0, pageHeight: 0, pageOrientation: 1, pageName: 'A4', pageNumberSite: '' })
      const c = (y) => {
          ;(a.value = y.type), (i.value = !0)
        },
        d = require$$0.computed(() => {
          let y = []
          return (
            s.forEach((v) => {
              o.value.event[v.type] && y.push({ type: v.type, function: o.value.event[v.type] })
            }),
            y
          )
        })
      let f = () => {
          ;(u.pageName = 'custom'), $()
        },
        m = (y, v) => {
          for (let C of v == 'paperName' ? r : l) C.className = ''
          ;(y.className = 'active'),
            v == 'paperName' ? y.label != 'custom' && (u.pageName = y.value) : (u.pageOrientation = y.value),
            $()
        },
        $ = () => {
          let { pageName: y, pageOrientation: v } = u
          switch (y) {
            case 'A4':
              ;(o.value.styleSize.width = v == 1 ? 210 + 'mm' : 297 + 'mm'),
                (o.value.styleSize.height = v == 1 ? 297 + 'mm' : 210 + 'mm')
              break
            case 'A5':
              ;(o.value.styleSize.width = v == 1 ? 148 + 'mm' : 210 + 'mm'),
                (o.value.styleSize.height = v == 1 ? 210 + 'mm' : 148 + 'mm')
              break
            case 'custom':
              ;(o.value.styleSize.width = v == 1 ? n[0].value + 'mm' : n[1].value + 'mm'),
                (o.value.styleSize.height = v == 1 ? n[1].value + 'mm' : n[0].value + 'mm')
              break
            default:
              ;(u.pageName = 'A4'),
                (u.pageOrientation = 1),
                (o.value.styleSize.width = 210 + 'mm'),
                (o.value.styleSize.height = 297 + 'mm')
          }
        }
      return (
        require$$0.watch(o, () => t.emit('update:config', o)),
        {
          data: o,
          paperName: r,
          customPaper: n,
          paperOrientation: l,
          changePaper: m,
          clickCustomPaper: f,
          scriptVisible: i,
          eveName: a,
          eventList: s,
          haveBeenUsed: d,
          clickLine: c,
        }
      )
    },
  }),
  _hoisted_1$1 = { class: 'form-config-container' },
  _hoisted_2$1 = { key: 0 }
function _sfc_render$1(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('el-radio-button'),
    n = require$$0.resolveComponent('el-radio-group'),
    l = require$$0.resolveComponent('el-form-item'),
    u = require$$0.resolveComponent('el-input-number'),
    c = require$$0.resolveComponent('el-switch'),
    d = require$$0.resolveComponent('el-button'),
    f = require$$0.resolveComponent('el-dropdown-item'),
    m = require$$0.resolveComponent('el-dropdown'),
    $ = require$$0.resolveComponent('el-button-group'),
    y = require$$0.resolveComponent('el-option'),
    v = require$$0.resolveComponent('el-select'),
    C = require$$0.resolveComponent('el-table-column'),
    g = require$$0.resolveComponent('el-table'),
    b = require$$0.resolveComponent('el-form'),
    h = require$$0.resolveComponent('el-input'),
    S = require$$0.resolveComponent('el-dialog')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock('div', _hoisted_1$1, [
      require$$0.createVNode(
        b,
        { 'label-position': 'top' },
        {
          default: require$$0.withCtx(() => [
            require$$0.createVNode(
              l,
              { label: '\u6807\u7B7E\u5BF9\u9F50\u65B9\u5F0F' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    n,
                    {
                      modelValue: e.data.labelPosition,
                      'onUpdate:modelValue': t[0] || (t[0] = (E) => (e.data.labelPosition = E)),
                    },
                    {
                      default: require$$0.withCtx(() => [
                        require$$0.createVNode(
                          r,
                          { value: 'left' },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5DE6\u5BF9\u9F50')]), _: 1 }
                        ),
                        require$$0.createVNode(
                          r,
                          { value: 'right' },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u53F3\u5BF9\u9F50')]), _: 1 }
                        ),
                        require$$0.createVNode(
                          r,
                          { value: 'top' },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u9876\u90E8\u5BF9\u9F50')]), _: 1 }
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    ['modelValue']
                  ),
                ]),
                _: 1,
              }
            ),
            require$$0.createVNode(
              l,
              { label: '\u6807\u7B7E\u5BBD\u5EA6' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    u,
                    {
                      modelValue: e.data.labelWidth,
                      'onUpdate:modelValue': t[1] || (t[1] = (E) => (e.data.labelWidth = E)),
                      modelModifiers: { number: !0 },
                      min: 0,
                    },
                    null,
                    8,
                    ['modelValue']
                  ),
                ]),
                _: 1,
              }
            ),
            require$$0.createVNode(
              l,
              { label: '\u7EC4\u4EF6\u5C3A\u5BF8' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    n,
                    { modelValue: e.data.size, 'onUpdate:modelValue': t[2] || (t[2] = (E) => (e.data.size = E)) },
                    {
                      default: require$$0.withCtx(() => [
                        require$$0.createVNode(
                          r,
                          { value: 'large' },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5927')]), _: 1 }
                        ),
                        require$$0.createVNode(
                          r,
                          { value: 'default' },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u9ED8\u8BA4')]), _: 1 }
                        ),
                        require$$0.createVNode(
                          r,
                          { label: 'small' },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5C0F')]), _: 1 }
                        ),
                      ]),
                      _: 1,
                    },
                    8,
                    ['modelValue']
                  ),
                ]),
                _: 1,
              }
            ),
            require$$0.createVNode(
              l,
              { label: '\u9690\u85CF\u5FC5\u9009\u6807\u8BB0' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    c,
                    {
                      modelValue: e.data.hideRequiredAsterisk,
                      'onUpdate:modelValue': t[3] || (t[3] = (E) => (e.data.hideRequiredAsterisk = E)),
                    },
                    null,
                    8,
                    ['modelValue']
                  ),
                ]),
                _: 1,
              }
            ),
            require$$0.createVNode(
              l,
              { label: '\u7EB8\u5F20\u89C4\u683C\u9009\u62E9' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    $,
                    { class: 'printDesign_setPaper' },
                    {
                      default: require$$0.withCtx(() => [
                        (require$$0.openBlock(!0),
                        require$$0.createElementBlock(
                          require$$0.Fragment,
                          null,
                          require$$0.renderList(
                            e.paperName,
                            (E) => (
                              require$$0.openBlock(),
                              require$$0.createBlock(
                                d,
                                {
                                  key: E.value,
                                  label: E.label,
                                  class: require$$0.normalizeClass(E.className),
                                  type: E.className ? 'primary' : '',
                                  onClick: (T) => e.changePaper(E, 'paperName'),
                                },
                                {
                                  default: require$$0.withCtx(() => [
                                    E.label != 'custom'
                                      ? (require$$0.openBlock(),
                                        require$$0.createElementBlock(
                                          'span',
                                          _hoisted_2$1,
                                          require$$0.toDisplayString(E.value),
                                          1
                                        ))
                                      : (require$$0.openBlock(),
                                        require$$0.createBlock(
                                          m,
                                          { key: 1, type: 'primary', trigger: 'click' },
                                          {
                                            dropdown: require$$0.withCtx(() => [
                                              (require$$0.openBlock(!0),
                                              require$$0.createElementBlock(
                                                require$$0.Fragment,
                                                null,
                                                require$$0.renderList(
                                                  e.customPaper,
                                                  (T) => (
                                                    require$$0.openBlock(),
                                                    require$$0.createBlock(
                                                      l,
                                                      { key: T.label, label: T.label, style: { padding: '0', margin: '10px' } },
                                                      {
                                                        default: require$$0.withCtx(() => [
                                                          require$$0.createVNode(
                                                            u,
                                                            {
                                                              modelValue: T.value,
                                                              'onUpdate:modelValue': (O) => (T.value = O),
                                                              min: T.minVal,
                                                              max: T.maxVal,
                                                              style: { padding: '0' },
                                                              'controls-position': 'right',
                                                            },
                                                            null,
                                                            8,
                                                            ['modelValue', 'onUpdate:modelValue', 'min', 'max']
                                                          ),
                                                        ]),
                                                        _: 2,
                                                      },
                                                      1032,
                                                      ['label']
                                                    )
                                                  )
                                                ),
                                                128
                                              )),
                                              require$$0.createVNode(
                                                f,
                                                { style: { padding: '10px', background: 'transparent' } },
                                                {
                                                  default: require$$0.withCtx(() => [
                                                    require$$0.createVNode(
                                                      d,
                                                      { type: 'primary', style: { width: '100%' }, onClick: e.clickCustomPaper },
                                                      {
                                                        default: require$$0.withCtx(() => [
                                                          require$$0.createTextVNode('\u786E\u5B9A'),
                                                        ]),
                                                        _: 1,
                                                      },
                                                      8,
                                                      ['onClick']
                                                    ),
                                                  ]),
                                                  _: 1,
                                                }
                                              ),
                                            ]),
                                            default: require$$0.withCtx(() => [
                                              require$$0.createTextVNode(' \u81EA\u5B9A\u4E49\u7EB8\u5F20\u5927\u5C0F '),
                                            ]),
                                            _: 2,
                                          },
                                          1024
                                        )),
                                  ]),
                                  _: 2,
                                },
                                1032,
                                ['label', 'class', 'type', 'onClick']
                              )
                            )
                          ),
                          128
                        )),
                      ]),
                      _: 1,
                    }
                  ),
                ]),
                _: 1,
              }
            ),
            require$$0.createVNode(
              l,
              { label: '\u7EB8\u5F20\u65B9\u5411\u9009\u62E9' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    $,
                    { class: 'printDesign_setPaper' },
                    {
                      default: require$$0.withCtx(() => [
                        (require$$0.openBlock(!0),
                        require$$0.createElementBlock(
                          require$$0.Fragment,
                          null,
                          require$$0.renderList(
                            e.paperOrientation,
                            (E) => (
                              require$$0.openBlock(),
                              require$$0.createBlock(
                                d,
                                {
                                  type: E.className ? 'primary' : '',
                                  key: E.label,
                                  onClick: (T) => e.changePaper(E, 'paperOrientation'),
                                },
                                {
                                  default: require$$0.withCtx(() => [
                                    require$$0.createTextVNode(require$$0.toDisplayString(E.label), 1),
                                  ]),
                                  _: 2,
                                },
                                1032,
                                ['type', 'onClick']
                              )
                            )
                          ),
                          128
                        )),
                      ]),
                      _: 1,
                    }
                  ),
                ]),
                _: 1,
              }
            ),
            require$$0.createVNode(
              l,
              { label: '\u4E8B\u4EF6' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    v,
                    {
                      modelValue: e.eveName,
                      'onUpdate:modelValue': t[4] || (t[4] = (E) => (e.eveName = E)),
                      onChange: t[5] || (t[5] = (E) => (e.scriptVisible = !0)),
                    },
                    {
                      default: require$$0.withCtx(() => [
                        (require$$0.openBlock(!0),
                        require$$0.createElementBlock(
                          require$$0.Fragment,
                          null,
                          require$$0.renderList(
                            e.eventList,
                            (E) => (
                              require$$0.openBlock(),
                              require$$0.createBlock(
                                y,
                                { value: E.type },
                                {
                                  default: require$$0.withCtx(() => [
                                    require$$0.createTextVNode(require$$0.toDisplayString(E.type), 1),
                                  ]),
                                  _: 2,
                                },
                                1032,
                                ['value']
                              )
                            )
                          ),
                          256
                        )),
                      ]),
                      _: 1,
                    },
                    8,
                    ['modelValue']
                  ),
                  require$$0.createVNode(
                    g,
                    { data: e.haveBeenUsed, style: { width: '100%' }, onRowClick: e.clickLine },
                    {
                      default: require$$0.withCtx(() => [
                        require$$0.createVNode(C, {
                          prop: 'type',
                          label: '\u4E8B\u4EF6\u540D',
                          'min-width': '80',
                          'show-overflow-tooltip': '',
                        }),
                        require$$0.createVNode(C, {
                          prop: 'function',
                          label: '\u811A\u672C',
                          'min-width': '120',
                          'show-overflow-tooltip': '',
                        }),
                      ]),
                      _: 1,
                    },
                    8,
                    ['data', 'onRowClick']
                  ),
                ]),
                _: 1,
              }
            ),
          ]),
          _: 1,
        }
      ),
      require$$0.createVNode(
        S,
        {
          modelValue: e.scriptVisible,
          'onUpdate:modelValue': t[8] || (t[8] = (E) => (e.scriptVisible = E)),
          title: '\u811A\u672C',
          width: 800,
        },
        {
          footer: require$$0.withCtx(() => [
            require$$0.createVNode(
              d,
              { type: 'primary', onClick: t[7] || (t[7] = (E) => (e.scriptVisible = !1)) },
              { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u786E\u5B9A')]), _: 1 }
            ),
          ]),
          default: require$$0.withCtx(() => [
            require$$0.createElementVNode('div', null, [
              e.eveName
                ? (require$$0.openBlock(),
                  require$$0.createBlock(
                    h,
                    {
                      key: 0,
                      modelValue: e.data.event[e.eveName],
                      'onUpdate:modelValue': t[6] || (t[6] = (E) => (e.data.event[e.eveName] = E)),
                      style: { width: '100%' },
                      rows: 4,
                      type: 'textarea',
                      placeholder: '\u8BF7\u8F93\u5165\u811A\u672C',
                    },
                    null,
                    8,
                    ['modelValue']
                  ))
                : require$$0.createCommentVNode('', !0),
            ]),
          ]),
          _: 1,
        },
        8,
        ['modelValue']
      ),
    ])
  )
}
var ElFormConfig = _export_sfc(_sfc_main$2, [['render', _sfc_render$1]]),
  CodeType = ((e) => ((e.Vue = 'vue'), (e.Html = 'html'), e))(CodeType || {})
function generateCode(e, t, o) {
  if (t === 'vue')
    return `<template>
  <el-generate-form ref="generateFormRef" :data="widgetForm">
  </el-generate-form>
  <el-button type="primary" @click="handleSubmit">\u63D0\u4EA4</el-button>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue'

export default defineComponent({
  setup() {
    const state = reactive({
      generateFormRef: null,
      widgetForm: ${JSON.stringify(e)}
    })

    const handleSubmit = () => {
      state.generateFormRef.getData().then(data => {
        console.log(data)
        // data success
        // data \u8868\u5355\u6570\u636E
      }).catch(error => {
        // data failed
      })
    }

    return {
      ...toRefs(state),
      handleSubmit
    }
  }
})
<\/script>
    `
  if (t === 'html')
    return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="https://unpkg.com/element-plus/lib/theme-chalk/index.css" />
  </head>
  <body>
    <div id="app">
      <el-generate-form ref="generateFormRef" :data="widgetForm">
      </el-generate-form>
      <el-button type="primary" @click="handleSubmit">\u63D0\u4EA4</el-button>
    </div>
    <script src="https://unpkg.com/vue@next/dist/vue.global.prod.js"><\/script>
    <script src="https://unpkg.com/vue-form-create/dist/formCreate.umd.min.js"><\/script>
    <script src="https://unpkg.com/ace-builds/src-noconflict/ace.js"><\/script>
    <script src="https://unpkg.com/element-plus/lib/index.full.js"><\/script>
    <script>
      const { createApp, reactive, toRefs } = Vue

      createApp({
        setup() {
          const state = reactive({
            generateFormRef: null,
            widgetForm: ${JSON.stringify(e)}
          })
      
          const handleSubmit = () => {
            state.generateFormRef.getData().then(data => {
              console.log(data)
              // data success
              // data \u8868\u5355\u6570\u636E
            }).catch(error => {
              // data failed
            })
          }
      
          return {
            ...toRefs(state),
            handleSubmit
          }
        }
      })
      .use(ElementPlus)
      .use(formCreate)
      .mount('#app')
    <\/script>
  </body>
</html>
    `
}
const _sfc_main$1 = require$$0.defineComponent({
    name: 'designForm',
    components: {
      ElCustomHeader,
      ComponentGroup: _sfc_main$d,
      CodeEditor: _sfc_main$e,
      ElWidgetForm,
      generateForm,
      ElWidgetConfig,
      ElFormConfig,
    },
    props: {
      preview: { type: Boolean, default: !0 },
      generateCode: { type: Boolean, default: !0 },
      generateJson: { type: Boolean, default: !0 },
      uploadJson: { type: Boolean, default: !0 },
      clearable: { type: Boolean, default: !0 },
      basicFields: {
        type: Array,
        default: () => [
          'input',
          'password',
          'textarea',
          'number',
          'radio',
          'checkbox',
          'time',
          'date',
          'datetime',
          'rate',
          'select',
          'switch',
          'slider',
          'text',
          'v_combogrid',
        ],
      },
      advanceFields: { type: Array, default: () => ['img-upload', 'richtext-editor', 'cascader'] },
      layoutFields: { type: Array, default: () => ['grid', 'position'] },
    },
    setup() {
      const { proxy: e } = require$$0.getCurrentInstance(),
        t = e
      require$$0.onMounted(() => {
        console.log(t.$http)
      })
      const o = require$$0.reactive({
          element,
          codeType: CodeType,
          widgetForm: JSON.parse(JSON.stringify(widgetForm)),
          widgetFormSelect: void 0,
          generateFormRef: null,
          configTab: 'widget',
          previewVisible: !1,
          uploadJsonVisible: !1,
          dataJsonVisible: !1,
          dataCodeVisible: !1,
          generateJsonVisible: !1,
          generateCodeVisible: !1,
          generateJsonTemplate: JSON.stringify(widgetForm, null, 2),
          dataJsonTemplate: '',
          dataCodeTemplate: '',
          codeLanguage: CodeType.Vue,
          jsonEg: JSON.stringify(widgetForm, null, 2),
        }),
        i = () => {
          try {
            ;(o.widgetForm.list = []),
              lodash.defaultsDeep(o.widgetForm, JSON.parse(o.jsonEg)),
              o.widgetForm.list && (o.widgetFormSelect = o.widgetForm.list[0]),
              (o.uploadJsonVisible = !1),
              elementPlus.ElMessage.success('\u4E0A\u4F20\u6210\u529F')
          } catch {
            elementPlus.ElMessage.error('\u4E0A\u4F20\u5931\u8D25')
          }
        },
        a = (v) => {
          copy(v), elementPlus.ElMessage.success('Copy\u6210\u529F')
        },
        s = () => {
          o.generateFormRef.getData().then((v) => {
            console.log(v, 222222), (o.dataJsonTemplate = JSON.stringify(v, null, 2)), (o.dataJsonVisible = !0)
          })
        },
        r = () => (o.generateJsonTemplate = JSON.stringify(o.widgetForm, null, 2)) && (o.generateJsonVisible = !0),
        n = () => {
          ;(o.codeLanguage = CodeType.Vue), (o.dataCodeVisible = !0)
        }
      require$$0.watchEffect(() => {
        o.dataCodeVisible && (o.dataCodeTemplate = generateCode(o.widgetForm, CodeType.Vue))
      })
      const l = () => {
          ;(o.widgetForm.list = []),
            lodash.defaultsDeep(o.widgetForm, JSON.parse(JSON.stringify(widgetForm))),
            (o.widgetFormSelect = void 0)
        },
        u = () => o.generateFormRef.reset(),
        c = () => o.widgetForm,
        d = (v) => {
          ;(o.widgetForm.list = []), lodash.defaultsDeep(o.widgetForm, v), v.list.length && (o.widgetFormSelect = v.list[0])
        },
        f = (v) => generateCode(o.widgetForm, v),
        m = () => l(),
        $ = {
          '../v_modules/v_cascader.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_cascader.js')
            }),
          '../v_modules/v_checkboxGroup.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_checkboxGroup.js')
            }),
          '../v_modules/v_combogrid.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_combogrid.js')
            }),
          '../v_modules/v_datePicker.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_datePicker.js')
            }),
          '../v_modules/v_input.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_input.js')
            }),
          '../v_modules/v_inputNumber.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_inputNumber.js')
            }),
          '../v_modules/v_radioGroup.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_radioGroup.js')
            }),
          '../v_modules/v_rate.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_rate.js')
            }),
          '../v_modules/v_select.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_select.js')
            }),
          '../v_modules/v_slider.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_slider.js')
            }),
          '../v_modules/v_switch.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_switch.js')
            }),
          '../v_modules/v_text.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_text.js')
            }),
          '../v_modules/v_timePicker.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_timePicker.js')
            }),
          '../v_modules/v_upload.vue': () =>
            Promise.resolve().then(function () {
              return require('./v_upload.js')
            }),
        }
      require$$0.provide('Modules', $)
      const y = {
        '../widgetConfig/v_combogrid_config.vue': () =>
          Promise.resolve().then(function () {
            return require('./v_combogrid_config.js')
          }),
        '../widgetConfig/v_input_config.vue': () =>
          Promise.resolve().then(function () {
            return require('./v_input_config.js')
          }),
      }
      return (
        require$$0.provide('ModulesConfig', y),
        {
          ...require$$0.toRefs(o),
          handleUploadJson: i,
          handleCopyClick: a,
          handleGetData: s,
          handleGenerateJson: r,
          handleGenerateCode: n,
          handleClearable: l,
          handleReset: u,
          getJson: c,
          setJson: d,
          getTemplate: f,
          clear: m,
        }
      )
    },
  }),
  _hoisted_1 = { class: 'v-hit-designer' },
  _hoisted_2 = { class: 'v-sider' }
function _sfc_render(e, t, o, i, a, s) {
  const r = require$$0.resolveComponent('ComponentGroup'),
    n = require$$0.resolveComponent('el-aside'),
    l = require$$0.resolveComponent('ElCustomHeader'),
    u = require$$0.resolveComponent('ElWidgetForm'),
    c = require$$0.resolveComponent('el-main'),
    d = require$$0.resolveComponent('el-header'),
    f = require$$0.resolveComponent('ElWidgetConfig'),
    m = require$$0.resolveComponent('ElFormConfig'),
    $ = require$$0.resolveComponent('el-container'),
    y = require$$0.resolveComponent('el-alert'),
    v = require$$0.resolveComponent('CodeEditor'),
    C = require$$0.resolveComponent('el-button'),
    g = require$$0.resolveComponent('el-dialog'),
    b = require$$0.resolveComponent('generateForm')
  return (
    require$$0.openBlock(),
    require$$0.createElementBlock('div', _hoisted_1, [
      require$$0.createVNode(
        $,
        { class: 'fc-container' },
        {
          default: require$$0.withCtx(() => [
            require$$0.createVNode(
              c,
              { class: 'fc-main' },
              {
                default: require$$0.withCtx(() => [
                  require$$0.createVNode($, null, {
                    default: require$$0.withCtx(() => [
                      require$$0.createVNode(
                        n,
                        { width: '250px' },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createElementVNode('div', _hoisted_2, [
                              require$$0.createVNode(
                                r,
                                { title: '\u57FA\u7840\u5B57\u6BB5', fields: e.basicFields, list: e.element.basicComponents },
                                null,
                                8,
                                ['fields', 'list']
                              ),
                              require$$0.createVNode(
                                r,
                                { title: '\u9AD8\u7EA7\u5B57\u6BB5', fields: e.advanceFields, list: e.element.advanceComponents },
                                null,
                                8,
                                ['fields', 'list']
                              ),
                              require$$0.createVNode(
                                r,
                                { title: '\u5E03\u5C40\u5B57\u6BB5', fields: e.layoutFields, list: e.element.layoutComponents },
                                null,
                                8,
                                ['fields', 'list']
                              ),
                            ]),
                          ]),
                          _: 1,
                        }
                      ),
                      require$$0.createVNode(
                        c,
                        { class: 'center-container' },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createVNode(
                              l,
                              require$$0.mergeProps(e.$props, {
                                onPreview: t[0] || (t[0] = () => (e.previewVisible = !0)),
                                onUploadJson: t[1] || (t[1] = () => (e.uploadJsonVisible = !0)),
                                onGenerateJson: e.handleGenerateJson,
                                onGenerateCode: e.handleGenerateCode,
                                onClearable: e.handleClearable,
                              }),
                              { default: require$$0.withCtx(() => [require$$0.renderSlot(e.$slots, 'header')]), _: 3 },
                              16,
                              ['onGenerateJson', 'onGenerateCode', 'onClearable']
                            ),
                            require$$0.createVNode(
                              c,
                              {
                                class: require$$0.normalizeClass({ 'widget-empty': e.widgetForm.list }),
                                style: require$$0.normalizeStyle(e.widgetForm.config.styleSize),
                              },
                              {
                                default: require$$0.withCtx(() => [
                                  require$$0.createVNode(
                                    u,
                                    {
                                      ref: 'widgetFormRef',
                                      widgetForm: e.widgetForm,
                                      'onUpdate:widgetForm': t[2] || (t[2] = (h) => (e.widgetForm = h)),
                                      widgetFormSelect: e.widgetFormSelect,
                                      'onUpdate:widgetFormSelect': t[3] || (t[3] = (h) => (e.widgetFormSelect = h)),
                                    },
                                    null,
                                    8,
                                    ['widgetForm', 'widgetFormSelect']
                                  ),
                                ]),
                                _: 1,
                              },
                              8,
                              ['class', 'style']
                            ),
                          ]),
                          _: 3,
                        }
                      ),
                      require$$0.createVNode(
                        n,
                        { class: 'widget-config-container', width: '300px' },
                        {
                          default: require$$0.withCtx(() => [
                            require$$0.createVNode($, null, {
                              default: require$$0.withCtx(() => [
                                require$$0.createVNode(d, null, {
                                  default: require$$0.withCtx(() => [
                                    require$$0.createElementVNode(
                                      'div',
                                      {
                                        class: require$$0.normalizeClass(['config-tab', { active: e.configTab === 'widget' }]),
                                        onClick: t[4] || (t[4] = (h) => (e.configTab = 'widget')),
                                      },
                                      ' \u5B57\u6BB5\u5C5E\u6027 ',
                                      2
                                    ),
                                    require$$0.createElementVNode(
                                      'div',
                                      {
                                        class: require$$0.normalizeClass(['config-tab', { active: e.configTab === 'form' }]),
                                        onClick: t[5] || (t[5] = (h) => (e.configTab = 'form')),
                                      },
                                      ' \u8868\u5355\u5C5E\u6027 ',
                                      2
                                    ),
                                  ]),
                                  _: 1,
                                }),
                                require$$0.createVNode(
                                  c,
                                  { class: 'config-content' },
                                  {
                                    default: require$$0.withCtx(() => [
                                      require$$0.withDirectives(
                                        require$$0.createVNode(
                                          f,
                                          {
                                            select: e.widgetFormSelect,
                                            'onUpdate:select': t[6] || (t[6] = (h) => (e.widgetFormSelect = h)),
                                          },
                                          null,
                                          8,
                                          ['select']
                                        ),
                                        [[require$$0.vShow, e.configTab === 'widget']]
                                      ),
                                      require$$0.withDirectives(
                                        require$$0.createVNode(
                                          m,
                                          {
                                            config: e.widgetForm.config,
                                            'onUpdate:config': t[7] || (t[7] = (h) => (e.widgetForm.config = h)),
                                          },
                                          null,
                                          8,
                                          ['config']
                                        ),
                                        [[require$$0.vShow, e.configTab === 'form']]
                                      ),
                                    ]),
                                    _: 1,
                                  }
                                ),
                              ]),
                              _: 1,
                            }),
                          ]),
                          _: 1,
                        }
                      ),
                    ]),
                    _: 3,
                  }),
                ]),
                _: 3,
              }
            ),
            require$$0.createVNode(
              g,
              {
                modelValue: e.uploadJsonVisible,
                'onUpdate:modelValue': t[10] || (t[10] = (h) => (e.uploadJsonVisible = h)),
                title: '\u5BFC\u5165JSON',
                width: 800,
              },
              {
                footer: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    C,
                    { onClick: t[9] || (t[9] = () => (e.uploadJsonVisible = !1)) },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u53D6\u6D88')]), _: 1 }
                  ),
                  require$$0.createVNode(
                    C,
                    { type: 'primary', onClick: e.handleUploadJson },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u5BFC\u5165')]), _: 1 },
                    8,
                    ['onClick']
                  ),
                ]),
                default: require$$0.withCtx(() => [
                  require$$0.createVNode(y, {
                    type: 'info',
                    title:
                      'JSON\u683C\u5F0F\u5982\u4E0B\uFF0C\u76F4\u63A5\u590D\u5236\u751F\u6210\u7684json\u8986\u76D6\u6B64\u5904\u4EE3\u7801\u70B9\u51FB\u786E\u5B9A\u5373\u53EF',
                    style: { 'margin-bottom': '10px' },
                  }),
                  require$$0.createVNode(
                    v,
                    { value: e.jsonEg, 'onUpdate:value': t[8] || (t[8] = (h) => (e.jsonEg = h)), language: 'json' },
                    null,
                    8,
                    ['value']
                  ),
                ]),
                _: 1,
              },
              8,
              ['modelValue']
            ),
            require$$0.createVNode(
              g,
              {
                modelValue: e.previewVisible,
                'onUpdate:modelValue': t[14] || (t[14] = (h) => (e.previewVisible = h)),
                title: '\u9884\u89C8',
                width: 800,
              },
              {
                footer: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    C,
                    { onClick: e.handleReset },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u91CD\u7F6E')]), _: 1 },
                    8,
                    ['onClick']
                  ),
                  require$$0.createVNode(
                    C,
                    { type: 'primary', onClick: e.handleGetData },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u83B7\u53D6\u6570\u636E')]), _: 1 },
                    8,
                    ['onClick']
                  ),
                ]),
                default: require$$0.withCtx(() => [
                  e.previewVisible
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(b, { key: 0, ref: 'generateFormRef', data: e.widgetForm }, null, 8, ['data']))
                    : require$$0.createCommentVNode('', !0),
                  require$$0.createVNode(
                    g,
                    {
                      modelValue: e.dataJsonVisible,
                      'onUpdate:modelValue': t[13] || (t[13] = (h) => (e.dataJsonVisible = h)),
                      title: '\u83B7\u53D6\u6570\u636E',
                      width: 800,
                    },
                    {
                      footer: require$$0.withCtx(() => [
                        require$$0.createVNode(
                          C,
                          { onClick: t[11] || (t[11] = () => (e.dataJsonVisible = !1)) },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u53D6\u6D88')]), _: 1 }
                        ),
                        require$$0.createVNode(
                          C,
                          { type: 'primary', onClick: t[12] || (t[12] = (h) => e.handleCopyClick(e.dataJsonTemplate)) },
                          { default: require$$0.withCtx(() => [require$$0.createTextVNode('Copy')]), _: 1 }
                        ),
                      ]),
                      default: require$$0.withCtx(() => [
                        e.dataJsonVisible
                          ? (require$$0.openBlock(),
                            require$$0.createBlock(
                              v,
                              { key: 0, modelValue: e.dataJsonTemplate, language: 'json', readonly: '' },
                              null,
                              8,
                              ['modelValue']
                            ))
                          : require$$0.createCommentVNode('', !0),
                      ]),
                      _: 1,
                    },
                    8,
                    ['modelValue']
                  ),
                ]),
                _: 1,
              },
              8,
              ['modelValue']
            ),
            require$$0.createVNode(
              g,
              {
                modelValue: e.generateJsonVisible,
                'onUpdate:modelValue': t[17] || (t[17] = (h) => (e.generateJsonVisible = h)),
                title: '\u751F\u6210JSON',
                width: 800,
              },
              {
                footer: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    C,
                    { onClick: t[15] || (t[15] = () => (e.generateJsonVisible = !1)) },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u53D6\u6D88')]), _: 1 }
                  ),
                  require$$0.createVNode(
                    C,
                    { type: 'primary', onClick: t[16] || (t[16] = (h) => e.handleCopyClick(e.generateJsonTemplate)) },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('Copy')]), _: 1 }
                  ),
                ]),
                default: require$$0.withCtx(() => [
                  e.generateJsonVisible
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        v,
                        { key: 0, modelValue: e.generateJsonTemplate, language: 'json', readonly: '' },
                        null,
                        8,
                        ['modelValue']
                      ))
                    : require$$0.createCommentVNode('', !0),
                ]),
                _: 1,
              },
              8,
              ['modelValue']
            ),
            require$$0.createVNode(
              g,
              {
                modelValue: e.dataCodeVisible,
                'onUpdate:modelValue': t[20] || (t[20] = (h) => (e.dataCodeVisible = h)),
                title: '\u751F\u4EA7\u4EE3\u7801',
                width: 800,
                height: '80vh',
              },
              {
                footer: require$$0.withCtx(() => [
                  require$$0.createVNode(
                    C,
                    { onClick: t[18] || (t[18] = () => (e.dataCodeVisible = !1)) },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('\u53D6\u6D88')]), _: 1 }
                  ),
                  require$$0.createVNode(
                    C,
                    { type: 'primary', onClick: t[19] || (t[19] = (h) => e.handleCopyClick(e.dataCodeTemplate)) },
                    { default: require$$0.withCtx(() => [require$$0.createTextVNode('Copy')]), _: 1 }
                  ),
                ]),
                default: require$$0.withCtx(() => [
                  e.dataCodeVisible
                    ? (require$$0.openBlock(),
                      require$$0.createBlock(
                        v,
                        { key: 0, modelValue: e.dataCodeTemplate, language: 'json', readonly: '' },
                        null,
                        8,
                        ['modelValue']
                      ))
                    : require$$0.createCommentVNode('', !0),
                ]),
                _: 1,
              },
              8,
              ['modelValue']
            ),
          ]),
          _: 3,
        }
      ),
    ])
  )
}
var DesignForm = _export_sfc(_sfc_main$1, [['render', _sfc_render]])
const _sfc_main = {
  __name: 'displayForm',
  props: { formId: { type: Object, default: () => ({ id: '' }) } },
  emits: ['back'],
  setup(e, { emit: t }) {
    const o = require$$0.ref(),
      { proxy: i } = require$$0.getCurrentInstance(),
      a = e,
      s = require$$0.reactive({ formConfig: { config: {}, list: [] } }),
      r = () => {
        const u = { formsId: a.formId, pageSize: 1e4, pageNum: 1 },
          c = APP_GLOBAL.API.FORM_URL.dynamicMetadataGetDynamicComponentsMetadataPage
        i.$http
          .requestJSON('post', c, u)
          .then((d) => {
            d.code == 'KZ0000' && ((s.data = d.data.records), console.log('records', s.data), n(s.data))
          })
          .finally(() => {
            s.viewRemoveLoading = !1
          })
      }
    require$$0.onMounted(() => {
      r()
    })
    const n = (u) => {
        const c = { config: {}, list: [] }
        u.forEach((d) => {
          d.type == 'form_config' ? (c.config = JSON.parse(d.extension)) : c.list.push({ ...JSON.parse(d.extension) })
        }),
          (s.formConfig = c),
          console.log('lisdesignFormRefdesignFormReftlistlist', c)
      },
      l = () => {
        o.value.getData().then((u) => {
          console.log('checkFromcheckFrom', u)
        })
      }
    return (u, c) => {
      const d = require$$0.resolveComponent('el-button')
      return (
        require$$0.openBlock(),
        require$$0.createElementBlock(
          require$$0.Fragment,
          null,
          [
            require$$0.createVNode(generateForm, { ref_key: 'generateFormRef', ref: o, data: s.formConfig }, null, 8, ['data']),
            require$$0.createVNode(
              d,
              { type: 'primary', onClick: l },
              { default: require$$0.withCtx(() => [require$$0.createTextVNode('checkFrom')]), _: 1 }
            ),
          ],
          64
        )
      )
    }
  },
}
var index = []
exports.DesignForm = DesignForm
exports.Draggable = Draggable
exports.SvgIcon = SvgIcon
exports._export_sfc = _export_sfc
exports._sfc_main = _sfc_main
exports.cjs = cjs
exports.generateForm = generateForm
exports.index = index
