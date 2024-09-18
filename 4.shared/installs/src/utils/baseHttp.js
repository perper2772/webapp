import { http } from '@e-hci/shared--utils'
import { autoResponse } from './autoRequest'

const isEnvProduction = process.env.NODE_ENV === 'production'

const BASEAPI = isEnvProduction ? APP_GLOBAL.CONFIG.BASE_URL : '/api'

console.log(`output-BASEAPI>`, BASEAPI)

const baseHttp = new http({ baseURL: BASEAPI, autoResponse: autoResponse })

export default baseHttp
