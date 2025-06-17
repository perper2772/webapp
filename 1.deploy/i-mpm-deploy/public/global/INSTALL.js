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
  BASE_URL: ' http://192.168.124.13:8181/api',
  FILE_URL: 'http://127.0.0.1:8020/vframe',
  ORG_CODE: 'X00000000000000',
  ORG_NAME: '四川大学华西医院',
  APP_LOGO: './image/logo/kzdz.png',
  APP_NAME: 'OA协同办公管理系统',
  APP_NAME_EN: 'OA Cooperative office management',
  APP_NAME_ICON: './image/logo/from_title.png',
  AVATAR: './image/avatar/Avatar_02.gif',
  //   PAY_URL: 'http://192.168.110.75/dev/kzkj/hos/pay',
  //   FILE_URL: 'http://localhost:8080/dev/kzkj/hos',
  //   WEB_SOCKET_URL: 'http://192.168.10.103:8083/pro/kzkj/hos',
  //   Blood_Sugar_URL: 'http://192.168.10.92:8080',
  //   Nosocomial_Infections_URL: 'http://192.168.10.88:8080',
  //   Holographic_View_URL: 'http://192.168.10.82:60000',
  //   // APP_LOGO: '../image/logo/logo_chengan_01.png',
  APP_LOGIN_LOGO: './image/logo/oa_xitong.png',
}

//登录页轮播图,后期做配置
APP_GLOBAL.CAROUSEL = [{ fit: 'fill', url: './image/carousel/login_bg_01.png' }]

APP_GLOBAL.APP_LOGIN_ICON = {
  userIcon: './image/icon/user.png',
  pwdIcon: './image/icon/pwd.png',
  roleIcon: './image/icon/role.png',
}

APP_GLOBAL.ICONS = [
  { type: 'el', label: 'Menu', value: 'Menu' },
  { type: 'element', label: 'Link', value: 'Link' },
  { type: 'el', label: 'Star', value: 'Star' },
  { type: 'el', label: 'Setting', value: 'Setting' },
  { type: 'el', label: 'Position', value: 'Position' },
  { type: 'el', label: 'User', value: 'User' },
  { type: 'el', label: 'Warning', value: 'Warning' },
  { type: 'el', label: 'More', value: 'More' },
  { type: 'el', label: 'Edit', value: 'Edit' },
  { type: 'el', label: 'Delete', value: 'Delete' },
  { type: 'el', label: 'Operation', value: 'Operation' },
  { type: 'el', label: 'InfoFilled', value: 'InfoFilled' },
  { type: 'el', label: 'WarningFilled', value: 'WarningFilled' },
  { type: 'el', label: 'HomeFilled', value: 'HomeFilled' },
  { type: 'el', label: 'Tools', value: 'Tools' },
  { type: 'el', label: 'UploadFilled', value: 'UploadFilled' },
  { type: 'el', label: 'Histogram', value: 'Histogram' },
  { type: 'el', label: 'Share', value: 'Share' },
  { type: 'el', label: 'Grid', value: 'Grid' },
  { type: 'el', label: 'Promotion', value: 'Promotion' },
  { type: 'el', label: 'FolderOpened', value: 'FolderOpened' },
  { type: 'el', label: 'Tickets', value: 'Tickets' },
  { type: 'el', label: 'FirstAidKit', value: 'FirstAidKit' },
  { type: 'el', label: 'Platform', value: 'Platform' },
  { type: 'el', label: 'BellFilled', value: 'BellFilled' },
  { type: 'el', label: 'Printer', value: 'Printer' },
  { type: 'el', label: 'Phone', value: 'Phone' },
  { type: 'image', value: 'avatar', value: './image/avatar/Avatar.jpg' }, //图片
  { type: 'iconfont', label: 'daizhipaixuqiu1', value: 'icon-daizhipaixuqiu1' },
  { type: 'iconfont', label: 'daiyanshouxuqiu', value: 'icon-daiyanshouxuqiu' },
  { type: 'iconfont', label: 'daihuodongxuqiu', value: 'icon-daihuodongxuqiu' },
  { type: 'iconfont', label: 'daiquerenKPI', value: 'icon-daiquerenKPI' },
  { type: 'iconfont', label: 'benyuedaifenpeiKPIrenyuanshu', value: 'icon-benyuedaifenpeiKPIrenyuanshu' },
  { type: 'iconfont', label: 'daichulixuqiu', value: 'icon-daichulixuqiu' },
  { type: 'iconfont', label: 'daizhipaixuqiu', value: 'icon-daizhipaixuqiu' },
  { type: 'iconfont', label: 'daishenheKPIbaogao', value: 'icon-daishenheKPIbaogao' },
  { type: 'iconfont', label: 'shangyueyitijiaoKPIbaogao', value: 'icon-shangyueyitijiaoKPIbaogao' },
  { type: 'iconfont', label: 'a-A-gerenKPIzhibiao', value: 'icon-a-A-gerenKPIzhibiao' },
  { type: 'iconfont', label: 'a-A-tousuhuotongbaodengji', value: 'icon-a-A-tousuhuotongbaodengji' },
  { type: 'iconfont', label: 'A-xiangmuguanli', value: 'icon-A-xiangmuguanli' },
  { type: 'iconfont', label: 'a-A-biaoyangjiajiangdengji', value: 'icon-a-A-biaoyangjiajiangdengji' },
  { type: 'iconfont', label: 'a-A-KPIzhibiaoguanli', value: 'icon-a-A-KPIzhibiaoguanli' },
  { type: 'iconfont', label: 'a-A-KPIjichuzhibiaoguanli', value: 'icon-a-A-KPIjichuzhibiaoguanli' },
  { type: 'iconfont', label: 'a-A-jihuawaigongzuodengji', value: 'icon-a-A-jihuawaigongzuodengji' },
  { type: 'iconfont', label: 'A-wenjianguanli', value: 'icon-A-wenjianguanli' },
  { type: 'iconfont', label: 'A-xitongpeizhi', value: 'icon-A-xitongpeizhi' },
  { type: 'iconfont', label: 'A-xuqiuliebiao', value: 'icon-A-xuqiuliebiao' },
  { type: 'iconfont', label: 'zuzhijiagou', value: 'icon-zuzhijiagou' },
  { type: 'iconfont', label: 'a-A-gerenKPI', value: 'icon-a-A-gerenKPI' },
  { type: 'iconfont', label: 'a-A-yuangongKPIfenpeiguanli', value: 'icon-a-A-yuangongKPIfenpeiguanli' },
  { type: 'iconfont', label: 'A-chanpinxianguanli', value: 'icon-A-chanpinxianguanli' },
  { type: 'iconfont', label: 'a-A-KPIguanli', value: 'icon-a-A-KPIguanli' },
  { type: 'iconfont', label: 'A-shouyeguanli', value: 'icon-A-shouyeguanli' },
  { type: 'iconfont', label: 'a-A-KPImobanguanli', value: 'icon-a-A-KPImobanguanli' },
  { type: 'iconfont', label: 'a-A-yuangongguanli', value: 'icon-a-A-yuangongguanli' },
  { type: 'iconfont', label: 'a-A-daibanshixiangguanli', value: 'icon-a-A-daibanshixiangguanli' },
]

// 登录页面配置
APP_GLOBAL.LOGIN = ''

//应用地址--开发
APP_GLOBAL.ENV = {}
APP_GLOBAL.ENV.DEV = {
  'basis--i-context': 'http://localhost:3080',
  'demo--i-test': 'http://localhost:3081',
  'ideal-mpm-web': 'http://192.168.124.28:3099',
  'ideal-nhp': 'http://192.168.124.12:3087',
  // 'i-hos-base': 'http://localhost:3098',
  // 'i-emr': 'http://localhost:3099',
  // 'i-hos-dts': 'http://localhost:3068', // 医生工作站
  // 'i-hos-nurse': 'http://localhost:3069', // 护士工作站
  // 'i-hos-pharmacy': 'http://localhost:3070', // 药房药库
  // 'i-hos-bill': 'http://localhost:3071', // 账单计费
  // 'i-hos-pay': 'http://localhost:3072', // 支付
  // 'i-hos-material': 'http://localhost:3074', // 材料
  // 'i-hos-report': 'http://localhost:3075', // 报表
  // 'i-hos-path': 'http://localhost:3076', // 临床路径
  // 'i-hos-peis': 'http://localhost:3077', // 体检
}
//应用地址--发布
APP_GLOBAL.ENV.PRO = {
  'basis--i-context': 'http://localhost:4004',
  'demo--i-test': 'http://localhost:4005',
  'i-his': 'http://192.168.110.75/base/hos/',
  'i-emr': 'http://192.168.110.75/cadev/',
  'i-hos-base': 'http://192.168.110.75/dev/webapp/i-hos-base',
  'i-hos-dts': 'http://192.168.110.75/dev/webapp/i-hos-dts',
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
