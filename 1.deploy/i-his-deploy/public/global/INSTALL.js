function nameSpace(name, alias) {
  var arr = name.split('.')
  var parent = 'window'
  for (var i = 0; i < arr.length; i++) {
    var next = parent + '.' + arr[i]
    if (typeof eval(next) == 'undefined') {
      eval(next + '= {}')
      parent = next
    }
  }
  eval(alias + ' = ' + name)
}
//var vframe = window.NameSpace || {};
nameSpace('APP_GLOBAL')

//基础配置
APP_GLOBAL.CONFIG = {
  NEED_TOKEN: 'N',
  BASE_URL: 'http://192.168.110.123:30001/api',
  FILE_URL: 'http://127.0.0.1:8020/vframe',
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: './image/logo/kzdz.png',
  APP_NAME: '医院信息管理系统',
  APP_NAME_EN: 'Hospital Information System',
  APP_NAME_ICON: './image/logo/from_title.png',
  WEB_SOCKET_URL: 'http://192.168.110.91:9000/api/message/ws',
  AVATAR: './image/avatar/Avatar_02.gif',
  //   Holographic_View_URL: 'http://192.168.10.82:60000',
  //   APP_LOGIN_LOGO: '../image/logo/logo_chengan_02.png',
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: './image/carousel/login_bg_01.png' }]

APP_GLOBAL.APP_LOGIN_ICON = {
  userIcon: './image/icon/user.png',
  pwdIcon: './image/icon/pwd.png',
  roleIcon: './image/icon/role.png',
}


//菜单图标配置
fetch('../../src/styles/iconfont/menu/iconfont.json')
  .then(response => response.json())
  .then(iconJson => {
    APP_GLOBAL.ICONS = iconJson.glyphs.map((item) => ({
      type: iconJson.font_family,
      value: iconJson.css_prefix_text + item.font_class
    }))
  })

// 登录页面配置
APP_GLOBAL.LOGIN = ''

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  'i-hos-base': 'http://10.8.0.134:3098/',
  'i-emr': 'http://10.8.0.134:3099/',
  'i-hos-dts': 'http://10.8.0.134:3068/',
  'i-hos-nurse': 'http://10.8.0.134:3069/',
  'i-hos-pharmacy': 'http://10.8.0.134:3070/',
  'i-hos-bill': 'http://10.8.0.134:3071/',
  'i-hos-pay': 'http://10.8.0.134:3072/',
  'i-hos-material': 'http://10.8.0.134:3074/',
  'i-hos-report': 'http://10.8.0.134:3075/',
  'i-hos-path': 'http://10.8.0.134:3076/',
  'i-hos-peis': 'http://10.8.0.134:3077/',
  'i-openform': 'http://10.8.0.134:3100/'
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  'basis--i-context': 'http://localhost:4004/',
  'demo--i-test': 'http://localhost:4005/',
  'i-emr': 'http://192.168.110.90/dev/webapp/i-emr/',
  'i-hos-base': 'http://192.168.110.90/dev/webapp/i-hos-base/',
  'i-hos-dts': 'http://192.168.110.90/dev/webapp/i-hos-dts/',
  'i-hos-nurse': 'http://192.168.110.90/dev/webapp/i-hos-nurse/',
  'i-hos-pharmacy': 'http://192.168.110.90/dev/webapp/i-hos-pharmacy/',
  'i-hos-bill': 'http://192.168.110.90/dev/webapp/i-hos-bill/',
  'i-hos-pay': 'http://192.168.110.90/dev/webapp/i-hos-pay/',
  'i-hos-material': 'http://192.168.110.90/dev/webapp/i-hos-material/',
  'i-hos-report': 'http://192.168.110.90/dev/webapp/i-hos-report/',
  'i-hos-path': 'http://192.168.110.90/dev/webapp/i-hos-path/',
  'i-hos-peis': 'http://192.168.110.90/dev/webapp/i-hos-peis/',
  'i-workflow': 'http://192.168.110.90/dev/webapp/i-his-workflow/',
  'i-openform': 'http://192.168.110.90/dev/webapp/i-openform/'
}
//注册全局方法
APP_GLOBAL.FUNC = {}

// 打印机名称
APP_GLOBAL.PRINT_NAME = {
  P_HS: 'HS-C180', // 小票打印机
  P_DL: 'DL-730K', // 三联纸打印机
  P_DZ: 'DZ-730K', // 贴纸打印机（如：滴住单，瓶签） [小型的：纸张尺寸一般为：50mm*25mm]
  P_DZ_N: 'DZ-730K-N', // 贴纸打印机（如：滴住单，瓶签）[大型的：纸张尺寸一般为：65mm*40mm]
  P_DM: 'DM-730K', // 腕带类型打印机（如：住院成人腕带）
  P_DA4: 'DA4-730K', // A4打印机
  P_DA5: 'DA5-730K', // A5打印机
}
