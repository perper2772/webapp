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
  BASE_URL: 'http://192.168.110.91:9203/api/hit-basis/',
  FILE_URL: 'http://127.0.0.1:8020/vframe',
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: './image/logo/kzdz.png',
  APP_NAME: 'CI平台系统',
  APP_NAME_EN: 'CI Platform',
  APP_NAME_ICON: './image/logo/from_title.png',
  AVATAR: './image/avatar/Avatar_02.gif',
  //   PAY_URL: 'http://192.168.110.75/dev/kzkj/hos/pay',
  //   FILE_URL: 'http://localhost:8080/dev/kzkj/hos',
  //   WEB_SOCKET_URL: 'http://192.168.10.103:8083/pro/kzkj/hos',
  //   Blood_Sugar_URL: 'http://192.168.10.92:8080',
  //   Nosocomial_Infections_URL: 'http://192.168.10.88:8080',
  //   Holographic_View_URL: 'http://192.168.10.82:60000',
  //   // APP_LOGO: '../image/logo/logo_chengan_01.png',
  //   APP_LOGIN_LOGO: '../image/logo/logo_chengan_02.png',
  PRODUCTORG: 'permanent', // 产品编码
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: './image/login.png' }]

APP_GLOBAL.APP_LOGIN_ICON = {
  userIcon: './image/icon/user.png',
  pwdIcon: './image/icon/pwd.png',
  roleIcon: './image/icon/role.png',
}

APP_GLOBAL.ICONS = []

// 登录页面配置
APP_GLOBAL.LOGIN = ''

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  'ci-web': 'http://localhost:3066',
  'demo--i-test': 'http://localhost:3081',
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  'ci-web': 'http://192.168.110.90/dev/webapp/ci-web',
  'basis--i-context': 'http://localhost:4004',
  'demo--i-test': 'http://localhost:4005',
}
//注册全局方法
APP_GLOBAL.FUNC = {}
