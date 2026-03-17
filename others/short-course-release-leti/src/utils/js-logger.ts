import { GlobalLogger } from 'js-logger'
let Logger: GlobalLogger | undefined =
  import.meta.env.MODE === 'development' ? await import('js-logger').then((logger) => logger.default) : undefined

Logger?.useDefaults()

export default Logger
