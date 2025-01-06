import { baseHttp } from '@e-hit/shared--utils'
import { autoResponse } from './autoRequest'

const isEnvProduction = process.env.NODE_ENV === 'production'

const BASEAPI = isEnvProduction ? APP_GLOBAL.CONFIG.BASE_URL : '/api'

const Http = new baseHttp({ baseURL: BASEAPI, autoResponse: autoResponse })

export default Http
