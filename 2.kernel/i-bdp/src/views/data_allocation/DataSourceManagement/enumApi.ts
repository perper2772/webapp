/**
 * Created on 2023/4/24.
 * 枚举类
 */

// =================【 枚举方法 line】======================

/**
 * 通过value返回枚举对应的key、name
 * @param nameCodeEnum 枚举对象名
 * @param valueEnum value值
 * @param getName 是否返回name 默认不返回
 */

export function getEnumKey(nameCodeEnum: any, valueEnum: string | number, getName: boolean) {
  if (nameCodeEnum && valueEnum !== undefined) {
    let enumKey = ""
    for (let key in nameCodeEnum) {
      if (!getName) {
        for (let k in nameCodeEnum[key]) {
          if (nameCodeEnum[key][k] == valueEnum) {
            enumKey = key
            return enumKey
          }
        }
      } else {
        if (nameCodeEnum[key].value == valueEnum) {
          return nameCodeEnum[key].label
        }
      }
    }
  }
}

export function getEnumName(nameCodeEnum: any, valueEnum: string | number, getKey: boolean = false) {
  if (nameCodeEnum && valueEnum !== undefined) {
    let enumKey = ""
    for (let key in nameCodeEnum) {
      if (getKey) {
        for (let k in nameCodeEnum[key]) {
          if (nameCodeEnum[key][k] == valueEnum) {
            enumKey = key
            return enumKey
          }
        }
      } else {
        if (nameCodeEnum[key].value == valueEnum) {
          return nameCodeEnum[key].label
        }
      }
    }
  }
}

/**
 * 枚举回显展示转化
 * @param nameCodeEnum 枚举对象名
 * @param dataValue value值
 *
 * let data = "0,1,2,3" 后台返回
 * getMultipleEnumName(ScopeType,data) //  "门诊,住院,急诊,体验"   列表展示
 */

export function getMultipleEnumName(nameCodeEnum: any, dataValue: string) {
  if (nameCodeEnum && dataValue) {
    return dataValue
      .split(',')
      .map((item) => {
        return getEnumKey(nameCodeEnum, item, true)
      })
      .join()
  }
}

// =================【 枚举通用对象 line】======================

export const EffectiveState = {
  SUCCESS: { label: '已生效', value: 1 },
  ERROR: { label: '未生效', value: 0 },
}

export const BooleanEnum = {
  TRUE: { label: '是', value: 1 },
  FALSE: { label: '否', value: 0 },
}

export const AdministrativeOfficeEnum = {
  TRUE: { label: '当前科室', value: 1 },
  FALSE: { label: '全部科室', value: 2 },
}

export const settleOrAccountsTimeEnum = {
  TRUE: { label: '收费日期', value: 'settle' },
  FALSE: { label: '结账日期', value: 'accounts' },
}

export const PermissionStatus = {
  DISABLED: { label: '停用', value: 0 },
  NORMAL: { label: '正常', value: 1 },
}

export const FrequencyType = {
  HOUR: { label: '小时', value: 1 },
  DAY: { label: '天', value: 2 },
  WEEK: { label: '周', value: 3 },
}

export const WeekDate = {
  MONDAY: { label: '周一', value: 1 },
  TUESDAY: { label: '周二', value: 2 },
  WEDNESDAY: { label: '周三', value: 3 },
  THURSDAY: { label: '周四', value: 4 },
  FRIDAY: { label: '周五', value: 5 },
  SATURDAY: { label: '周六', value: 6 },
  SUNDAY: { label: '周日', value: 7 },
}

export const skinTestType = {
  INTRADERMAL: { label: '皮内实验', value: '1' },
  FIND_FAULT: { label: '挑刺试验', value: '2' },
  PHOTOPATCH: { label: '斑贴试验', value: '3' },
}

export const resultType = {
  NEGATIVE: { label: '阴性', value: '2' },
  POSITIVE: { label: '阳性', value: '3' },
  NOT_DONE: { label: '未做', value: '1' },
}

export const printingMethodType = {
  AUTOMATIC: { label: '自动打印', value: 0 },
  PROMPT: { label: '提示打印', value: 1 },
  NOTPRINT: { label: '不打印', value: 2 },
}

export const transactionType = {
  NOT_DONE: { label: '充值', value: '1' },
  NEGATIVE: { label: '退款', value: '2' },
}

export const MedicalType = {
  WESTERN_MEDICINE: { label: '西医', value: 0 },
  TCM: { label: '中医', value: 1 },
}

export const freqOrderAdviceCategoryType = {
  LONG_TERM: { label: '长期', value: 1 },
  TEMPORARY: { label: '临时', value: 2 },
}

export const ScopeType = {
  OUTPATIENT_SERVICE: { label: '门诊', value: 0 },
  IN_HOSPITAL: { label: '住院', value: 1 },
  EMERGENCY: { label: '急诊', value: 2 },
  EXPERIENCE: { label: '体验', value: 3 },
}

export const MedicineType = {
  WESTERN_MEDICINE: { label: '西药', value: 'FH0038.01' },
  CHINESE_MEDICINE: { label: '中成药', value: 'FH0038.02' },
  HERBAL_MEDICINE: { label: '草药', value: 'FH0038.03' },
}

export const UsageType = {
  TAKE_ORALLY: { label: '口服', value: 'FH0039.01' },
  STATIC_INFUSION: { label: '静脉输液', value: 'FH0039.02' },
  INJECTION: { label: '注射', value: 'FH0039.03' },
  PASTE_PRESCRIPTION: { label: '膏方用法', value: 'FH0039.04' },
  ATOMIZATION: { label: '雾化', value: 'FH0039.05' },
  EXTERNAL_USE: { label: '外用', value: 'FH0039.06' },
  OTHER: { label: '其他', value: 'FH0039.07' },
}

export const AllergyType = {
  MEDICINE: { label: '药品', value: '1' },
  FOOD: { label: '食物', value: '2' },
  ENVIRONMENT: { label: '环境', value: '3' },
  OTHER: { label: '其他', value: '4' },
}

export const DispenseMedicineState = {
  DISPENSE: { label: '配药', value: '1' },
  PENDING: { label: '待发药', value: '2' },
  ISSUED: { label: '已发药', value: '3' },
  PENDING_ALL: { label: '待发药和已发药', value: '4' },
}

export const PrescriptionState = {
  APPROVED: { label: '审核通过', value: '3' },
  AUDIT_REJECTION: { label: '审核不通过', value: '4' },
  YSF: { label: '已收费', value: '5' },
  YFY: { label: '已发药', value: '6' },
  TYZ: { label: '退药中', value: '9' },
}

export const PrescriptionIPState = {
  DSF: { label: '待收费', value: '0' },
  DFY: { label: '待发药', value: '1' },
  YFY: { label: '已发药', value: '2' },
}

export const OrderState = {
  NOT_SUBMIT: { label: '未提交', value: 1 },
  SUBMIT: { label: '已提交', value: 2 },
  PROOFREAD: { label: '已校对', value: 3 },
  EXECUTED: { label: '已执行', value: 4 },
  STOPPED: { label: '已停止', value: 5 },
  REVOKED: { label: '已撤销', value: 6 },
  VOID: { label: '已作废', value: 7 },
}

export const OrderClasses = {
  DRUG: { label: '西药', value: 'YZFL00010001' },
  CHINESE_PATENT_DRUG: { label: '中成药', value: 'YZFL00010002' },
  CHINESE_DRUG: { label: '中草药', value: 'YZFL00010003' },
  CONSUMABLE: { label: '耗材', value: 'YZFL00020011' },
  LABORATORY: { label: '检验', value: 'YZFL00030005' },
  TREATMENT: { label: '治疗', value: 'YZFL00050006' },
  ENTRUST: { label: '嘱托', value: 'YZFL00060009' },
  SURGICAL: { label: '手术', value: 'YZFL00070007' },
  NURSE: { label: '护理', value: 'YZFL00100008' },
  OTHER: { label: '其他', value: 'YZFL00110010' },
  TRANSFUSION: { label: '输血', value: 'YZFL00080011' },
  REGISTER: { label: '挂号', value: 'YZFL00110012' },
  DIAGNOSIS_EXAMINATION: { label: '诊查', value: 'YZFL00110013' },
  BED: { label: '床位', value: 'YZFL00110014' },
  ORDER_PACKAGE: { label: '医嘱套', value: 'YZFL00110015' },
}

export const SettleAccountsState = {
  CHARGED: { label: '已收费', value: 0 },
  HAVE_BEEN_CANCELLED: { label: '已作废', value: 1 },
  HAVE_STRUCK_OFF: { label: '已冲账', value: 2 },
  REFUNDED: { label: '已退费', value: 3 },
  LOCKED: { label: '退费中', value: 4 },
}

export const VoucherStatus = {
  NO_UPLOAD: { label: '未上传', value: '0' },
  ALREADY_UPLOAD: { label: '已上传', value: '1' },
  LOSE_UPLOAD: { label: '上传失败', value: '2' },
  NO_SUBMIT: { label: '未提交', value: '3' },
  ALREADY_SUBMIT: { label: '已提交', value: '4' },
  PASS: { label: '审核通过', value: '5' },
  NO_PASS: { label: '审核不通过', value: '6' },
}

export const TreatmentType = {
  IP: { label: '住院', value: 'IP' },
  OP: { label: '门诊', value: 'OP' },
  EP: { label: '急诊', value: 'EP' },
  HP: { label: '体检', value: 'HP' },
}

export const VisitTreatmentType = {
  IP: { label: '住院', value: 'IP' },
  OP: { label: '门诊', value: 'OP' },
}

export const inHospitalStatus = {
  RYDAC: { label: '入院待安床', value: '1' },
  ZY: { label: '在院', value: '2' },
  LC: { label: '离床', value: '3' },
  ZKDAC: { label: '转科待安床', value: '4' },
  PCY: { label: '预出院', value: '5' },
  YCY: { label: '已出院', value: '6' },
  CYJS: { label: '出院结算', value: '7' },
  QXCYJS: { label: '取消出院结算', value: '8' },
  CXRY: { label: '撤销入院', value: '9' },
  CXCYDJ: { label: '撤销出院登记', value: '10' },
}

export const chrgitmLv = {
  JL: { label: '甲类', value: '01' },
  YL: { label: '乙类', value: '02' },
  ZF: { label: '自费', value: '03' },
}

export const medChrgitmType = {
  CWF: { label: '床位费', value: '01' },
  ZCF: { label: '诊察费', value: '02' },
  JCF: { label: '检查费', value: '03' },
  HYF: { label: '化验费', value: '04' },
  ZLF: { label: '治疗费', value: '05' },
  SSF: { label: '手术费', value: '06' },
  HLF: { label: '护理费', value: '07' },
  WSCLF: { label: '卫生材料费', value: '08' },
  XYF: { label: '西药费', value: '09' },
  ZYYPF: { label: '中药饮片费', value: '10' },
  ZCYF: { label: '中成药费', value: '11' },
  YBZLF: { label: '一般诊疗费', value: '12' },
  GHF: { label: '挂号费', value: '13' },
  QTF: { label: '其他费', value: '14' },
}

export const InHospitalType = {
  ALL: { label: '全部', value: 1 },
  HOSPITAL: { label: '在院', value: 2 },
  SETTLED: { label: '待结算', value: 3 },
}

export const ChargeItemStatus = {
  DSF: { label: '待收费', value: 0 },
  YSF: { label: '已收费', value: 1 },
  YTF: { label: '已退费', value: 2 },
  TTMF: { label: '团体免费', value: 3 },
}

export const ApptStatusType = {
  YY: { label: '预约', value: 0 },
  CX: { label: '撤销', value: 1 },
  ZF: { label: '作废', value: 2 },
  DJ: { label: '登记', value: 3 },
  YSF: { label: '已收费', value: 4 },
  JCZ: { label: '检查中', value: 5 },
  SB: { label: '收表', value: 6 },
  FJ: { label: '分检', value: 7 },
  ZJ: { label: '总检', value: 8 },
  DSF: { label: '待收费', value: 9 },
}

export const arrearGradeType = {
  YJ: { label: '预警', value: 0 },
  KZ: { label: '控制', value: 1 },
}

export const limitType = {
  QFED: { label: '欠费额度', value: 0 },
  YJED: { label: '押金额度', value: 2 },
}

export const MessageStatus = {
  UNREAD: { label: '未读', value: 0 },
  READ: { label: '已读', value: 1 },
}

export const NotifyType = {
  ALL: { label: '全部', value: '' },
  NOTICE_COMMON: { label: '普通', value: 0 },
  NOTICE_ORDER: { label: '医嘱', value: 1 },
  NOTICE_CONSULT: { label: '会诊', value: 2 },
  NOTICE_CRITICAL: { label: '危急值', value: 3 },
}

/**
 * @param label 选项名称
 * @param value 选项值
 * @param sceneType 读卡场景  [1,2,3]  1 建卡 2 基本信息 3 结算
 */

export const ReadCardInfoType = {
  ALL_CARD: { label: '一卡通', value: 1, sceneType: [1, 2] },
  MEDICARE_CARD: { label: '医保卡', value: 2, sceneType: [1, 2, 3] },
  FACE_RECOGNITION: { label: '人脸识别', value: 3, sceneType: [2, 3] },
  ELECTRONIC_CERTIFICATES: { label: '电子凭证', value: 4, sceneType: [1, 2, 3] },
  IDENTITY_CARD: { label: '身份证', value: 5, sceneType: [1, 2, 3] },
  MEDICAL_CARD: { label: '就诊卡', value: 6, sceneType: [2] },
}
export const insutypeAry = {
  ZGJBYLBX: { label: '职工基本医疗保险', value: '310' },
  GWYYLBZ: { label: '公务员医疗补助', value: '320' },
  DEYLFYBZ: { label: '大额医疗费用补助', value: '330' },
  LXRYYLBX: { label: '离休人员医疗保障', value: '340' },
  CXJMJBYLBX: { label: '城乡居民基本医疗保险', value: '390' },
  CXJMDBYLBX: { label: '城乡居民大病医疗保险', value: '392' },
  SYBX: { label: '生育保险', value: '510' },
}
export const psnTypeAry = {
  ZZ: { label: '在职', value: '11' },
  TX: { label: '退休', value: '21' },
  LX: { label: '离休', value: '31' },
  LHJ: { label: '老红军', value: '32' },
  YZLJCFJR: { label: '一至六级残废军人', value: '33' },
  YLZGRY: { label: '医疗照顾人员', value: '34' },
  XLQET: { label: '学龄前儿童', value: '41' },
  ZXXS: { label: '中小学生', value: '42' },
  DXS: { label: '大学生', value: '43' },
  CNJMFCY: { label: '成年居民（非从业）', value: '50' },
  LNJM: { label: '老年居民', value: '60' },
  QTRY: { label: '其他人员', value: '91' },
}
export const gendAry = {
  WZDXB: { label: '未知的性别', value: '0' },
  N: { label: '男', value: '1' },
  V: { label: '女', value: '2' },
  WSMXB: { label: '未说明性别', value: '9' },
}
export const psnInsuStasAry = {
  WCB: { label: '未参保', value: '0' },
  ZCCB: { label: '正常参保', value: '1' },
  ZTCB: { label: '暂停参保', value: '2' },
  ZZCB: { label: '终止参保', value: '4' },
}

// 请求方式数据字典
export const reqMethodOptions = {
  POST: { label: 'POST', value: 'POST' },
  GET: { label: 'GET', value: 'GET' },
}
// 返回格式数据字典
export const resTypeOptions = {
  JSON: { label: 'JSON', value: 'JSON' },
}
// 是否数据字典
export const whetherOptions = {
  Y: { label: '是', value: '1' },
  N: { label: '否', value: '0' },
}
// 状态数据字典
export const statusOptions = {
  YXF: { label: '已注销', value: '2' },
  YFB: { label: '已发布', value: '1' },
  DFB: { label: '待发布', value: '0' },
}
// 配置方式数据字典
export const configTypeOptions = {
  JBMS: { label: '脚本模式', value: '2' },
  BYDMS: { label: '表引导模式', value: '1' },
  BBMS: { label: '报表模式', value: '3' },

}
// 操作符数据字典
export const whereTypeOptions = {
  IN: { label: 'IN', value: 'IN' },
  SFBWK: { label: '是否不为空', value: 'IS NOT NULL' },
  SFWK: { label: '是否为空', value: 'IS NULL' },
  XYDY: { label: '小于等于', value: '<=' },
  XY: { label: '小于', value: '<' },
  DYDY: { label: '大于等于', value: '>=' },
  DY: { label: '大于', value: '>' },
  BETWEEN: { label: '介于之间', value: 'between' },
  YMHCX: { label: '右模糊查询', value: 'LIKE_RIGHT' },
  ZMHCX: { label: '左模糊查询', value: 'LIKE_LEFT' },
  QMHCX: { label: '全模糊查询', value: 'LIKE' },
  BDY: { label: '不等于', value: '!=' },
  DEY: { label: '等于', value: '=' },
}
// 参数类型数据字典
export const paramTypeOptions = {
  JH: { label: '集合', value: 'array' },
  SJ: { label: '时间', value: 'date' },
  FDX: { label: '浮点型', value: 'float' },
  ZX: { label: '整型', value: 'int' },
  ZFC: { label: '字符串', value: 'varchar' },
}

// 数据服务类型
export const serviceType = {
  XSQ: { label: '需申请', value: '1' },
  KF: { label: '开放', value: '0' },
}

// 数据服务审核状态
export const serviceAuditStatus = {
  CG: { label: '草稿', value: '0' },
  DSH: { label: '待审核', value: '1' },
  YSH: { label: '已审核', value: '2' },
}
// 数据服务审核意见
export const serviceAuditOpinion = {
  TG: { label: '通过', value: '1' },
  BTG: { label: '不通过', value: '0' },
}
// 仓库分类
export const WarehouseTypes = {
  SJH: { label: '数据湖', value: '1' },
  SC: { label: '数仓', value: '2' },
  WDCK: { label: '维度仓库', value: '3' },
}
// 数据源类型
export const DataSourceTypes = {
  DORIS: { label: 'Doris', value: 'Doris' },
  // QTSJK: { label: '其他数据库', value: 'other' },
  SQL2012: { label: 'SQLServer2012+数据库', value: 'Sqlserver2012' },
  SQL2008: { label: 'SQLServer2008及以下数据库', value: 'Sqlserver2008' },
  PSQL: { label: 'PostgreSql数据库', value: 'Postgresql' },
  ORACLE12: { label: 'Oracle12c+数据库', value: 'Oracle12c' },
  ORACEL11: { label: 'Oracle11g及以下数据库', value: 'Oracle11g' },
  MDB: { label: 'MariaDB数据库', value: 'Mariadb' },
  MYSQL: { label: 'MySql数据库', value: 'Mysql' },
}
// 数据源状态
export const DataSourceStatus = {
  QY: { label: '启用', value: 1 },
  JY: { label: '禁用', value: 0 },
}
// 脱敏类型
export const cipherTypeOptions: any = {
  JMSF: { label: '加密算法', value: '2' },
  ZZTH: { label: '正则替换', value: '1' },
}
// 正则替换
export const regexCryptoOptions: any = {
  KHH: { label: '公司开户银行联号', value: '8' },
  YHKH: { label: '银行卡号', value: '7' },
  DZYX: { label: '电子邮箱', value: '6' },
  DZ: { label: '地址', value: '5' },
  SJHM: { label: '手机号码', value: '4' },
  GDDH: { label: '固定电话', value: '3' },
  SFZH: { label: '身份证号', value: '2' },
  ZWXM: { label: '中文姓名', value: '1' },
}
// 加密算法
export const algorithmCryptoOptions: any = {
  DES: { label: 'DES加密', value: '6' },
  AES: { label: 'AES加密', value: '5' },
  SHA256: { label: 'SHA_256加密', value: '4' },
  SHA1: { label: 'SHA_1加密', value: '3' },
  MD5: { label: 'MD5加密', value: '2' },
  BASE64: { label: 'BASE64加密', value: '1' },
}
// 服务集成--服务类型
export const serviceTypeOptions: any = {
  WEBSERVICE: { label: 'webservice接口', value: 2 },
  HTTP: { label: 'http接口', value: 1 },
}

// 字典对照状态
export const dictStatusOptions: any = {
  YDZ: { label: '已对照', value: 1 },
  WDZ: { label: '未对照', value: 0 },
}

// 是否分页
export const pageOptions = {
  Y: { label: '是', value: true },
  N: { label: '否', value: false },
}
