## DOCTYPE 声明

一个 DOCTYPE 必须包含以下部分，并严格按照顺序出现：

> 1. 一个 ASCII 字符串 "<!DOCTYPE" ，大小写不敏感
> 2. 一个或多个空白字符
> 3. 一个 ASCII 字符串"html"，大小写不敏感
> 4. 一个可选的历史遗留的 DOCTYPE 字符串 [DOCTYPE legacy string](https://www.w3.org/TR/2014/REC-html5-20141028/syntax.html#doctype-legacy-string)，或者一个可选的已过时但被允许的 DOCTYPE 字符串 [obsolete permitted DOCTYPE string](https://www.w3.org/TR/2014/REC-html5-20141028/syntax.html#obsolete-permitted-doctype-string) 字符串
> 5. 一个或多个空白字符
> 6. 一个编码为 U+003E 的字符 “>”

## 团队约定

HTML 文件必须加上 DOCTYPE 声明，并统一使用 HTML5 的文档声明：

```html
<!doctype html>
```

## 更多关于 DOCTYPE 声明

[DOCTYPE](https://developer.mozilla.org/zh-CN/docs/Glossary/Doctype)

## 页面语言 LANG

Lang 属性的取值应该遵循互联网工程任务组--IETF（The Internet Engineering Task Force）制定的关于语言标签的文档 [BCP 47 - Tags for Identifying Languages](https://www.rfc-editor.org/info/bcp47) 中的规范。

## 团队约定

推荐使用属性值 **cmn-Hans-CN**（简体, 中国大陆），但是考虑浏览器和操作系统的兼容性，目前仍然使用 **zh-CN** 属性值

```html
<html lang="zh-CN"></html>
```

更多地区语言参考：

| lang                      | description                            |
| ------------------------- | -------------------------------------- |
| zh-SG 中文 (简体, 新加坡) | 对应 cmn-Hans-SG 普通话 (简体, 新加坡) |
| zh-HK 中文 (繁体, 香港)   | 对应 cmn-Hant-HK 普通话 (繁体, 香港)   |
| zh-MO 中文 (繁体, 澳门)   | 对应 cmn-Hant-MO 普通话 (繁体, 澳门)   |
| zh-TW 中文 (繁体, 台湾)   | 对应 cmn-Hant-TW 普通话 (繁体, 台湾)   |

### 已废弃不推荐使用的 Languages Tags

以下写法已于 2009 年废弃，请勿使用（cmn、wuu、yue、gan 等已由 2005 年的 extlang 升级到 2009 年的 language）：

zh-cmn, zh-cmn-Hans, zh-cmn-Hant, zh-wuu, zh-yue, zh-gan

以下写法已于 2009 年废弃，不推荐使用：

zh-Hans, zh-Hans-CN, zh-Hans-SG, zh-Hans-HK, zh-Hans-MO, zh-Hans-TW, zh-Hant, zh-Hant-CN, zh-Hant-SG, zh-Hant-HK, zh-Hant-MO, zh-Hant-TW

更多已废弃 Languages Tags 参考 [IANA Language Subtag Registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) 里面的 “Type: redundant“”
