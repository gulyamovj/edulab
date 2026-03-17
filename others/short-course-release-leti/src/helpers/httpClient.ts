import { API_SCHEME, API_URL } from '@constants/api'
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import merge from 'lodash.merge'
import { getToken, removeToken } from './storageToken'
import { getLanguage } from './storageLanguage'
import { prop, type } from 'ramda'
import { definitions, paths } from '@schema'
import { stringify } from 'qs'
import { LOCALE } from '@constants/locales'

export const NODE_IS_DEV_MODE = import.meta.env.DEV
export const NODE_IS_PROD_MODE = import.meta.env.PROD
export const NODE_MODE = import.meta.env.MODE

export const apiBase = `/${
  NODE_IS_DEV_MODE ? import.meta.env.VITE_LOCAL_API_PROJECT : import.meta.env.VITE_PUBLIC_API_PROJECT
}` as '/edulab/api/v1/core'

export const API_WS_SCHEME = NODE_IS_DEV_MODE ? 'ws' : ('wss' as const)
export const API_WS_HOST = NODE_IS_DEV_MODE
  ? import.meta.env.VITE_LOCAL_API_DOMAIN
  : import.meta.env.VITE_PUBLIC_API_DOMAIN

export const baseUrl = NODE_IS_DEV_MODE
  ? `${import.meta.env.VITE_LOCAL_API_SCHEME as 'http'}://${
      import.meta.env.VITE_LOCAL_API_DOMAIN as 'localhost:8100'
    }/${import.meta.env.VITE_LOCAL_API_PROJECT as 'edulab/api/v1/core'}`
  : (`${import.meta.env.VITE_PUBLIC_API_SCHEME as 'https'}://${
      import.meta.env.VITE_PUBLIC_API_DOMAIN as 'leti.slash.uz'
    }/${import.meta.env.VITE_PUBLIC_API_PROJECT as 'edulab_corp/api/v1/core'}` as const)

export type FileType = definitions['MediaDTO'] & Partial<File>

export type Data<T> = {
  /**
   * `loading` - when it is an initial fetch.\
   * Update to `loading` only if it is a first fetch
   *
   * `fetching` - regardless of whether it is an initial fetch.\
   * Update to `fetching` anytime there is a fetch.
   *
   * `idle` - when it is not fetching.\
   * Update to `idle` when it stopped fetching.
   */
  status: 'loading' | 'fetching' | 'idle'
  /**
   * `true` when it is an initial fetch.\
   * Update this only if it is a first fetch.
   */
  isLoading?: boolean
  /**
   * `true` regardless of whether it is an initial fetch.\
   * Update this anytime there is a fetch.
   */
  isFetching?: boolean
  /**
   * `true` when it is not fetching.\
   * Update this when it stopped fetching.
   */
  isIdle?: boolean
  data: T
  error?: unknown
}

export const defaultRequestValue: <T = null>(defaultData?: T | null) => Data<T | null> = (defaultData = null) => ({
  data: defaultData,
  status: 'idle',
  error: null,
  isFetching: false,
  isIdle: true,
  isLoading: false,
})

export type apiPath<A extends keyof paths> = paths[A]

export type method<T, path extends keyof paths> = T extends keyof apiPath<path> ? apiPath<path>[T] : never

export type ExtractRouteOptionalParam<T extends string, U = string | number> = T extends `${infer Param}?`
  ? { [k in Param]?: U }
  : T extends `${infer Param}*`
  ? { [k in Param]?: U }
  : T extends `${infer Param}+`
  ? { [k in Param]: U }
  : { [k in T]: U }

export type PathParams<
  T extends string,
  U = string | number,
> = T extends `${infer _Start}{${infer ParamWithOptionalRegExp}}/${infer Rest}`
  ? ParamWithOptionalRegExp extends `${infer Param}(${infer _RegExp})${infer Modifier extends '?' | '+' | '*' | ''}`
    ? ExtractRouteOptionalParam<`${Param}${Modifier}`, U> & PathParams<Rest, U>
    : ExtractRouteOptionalParam<ParamWithOptionalRegExp, U> & PathParams<Rest, U>
  : T extends `${infer _Start}{${infer ParamWithOptionalRegExp}}`
  ? ParamWithOptionalRegExp extends `${infer Param}(${infer _RegExp})${infer Modifier extends '?' | '+' | '*' | ''}`
    ? ExtractRouteOptionalParam<`${Param}${Modifier}`, U>
    : ExtractRouteOptionalParam<ParamWithOptionalRegExp, U>
  : {}

type BodyLifeCycleMethods<T> = {
  onBefore?: (abortController: AbortController) => void
  onFulfilled?: (data: T) => void
  onRejected?: (error: unknown) => void
  onFinally?: () => void
}

export function getHost() {
  // if (process.env.API_HOST) {
  //   return `${API_SCHEME}://${
  //     process.env.API_HOST as typeof API_HOST
  //   }/` as const
  // }

  return `${API_SCHEME}://${API_URL}/` as const
}

export function getInstance<D extends keyof paths, T extends string = ''>(url?: T, config?: AxiosRequestConfig) {
  const defaultConfig = {
    baseURL: getHost(),
    headers: {
      'Content-Type': 'application/json',
      // 'Access-Control-Allow-Headers': '*',
    },
  }
  const instance = axios.create({
    ...defaultConfig,
    withCredentials: import.meta.env.VITE_PUBLIC_API_DOMAIN === import.meta.env.VITE_DOMAIN,
    ...(config && config),
  })

  instance.interceptors.request.use((config) => {
    const token = getToken()
    if (import.meta.env.VITE_PUBLIC_API_DOMAIN !== import.meta.env.VITE_DOMAIN && token) {
      config.headers.setAuthorization(`Bearer ${token}`)
    }
    config.headers.set('Accept-Language', getLanguage() || LOCALE.en)

    return config
  })

  instance.interceptors.response.use(
    (payload) => payload,
    ({ response }) => {
      const status = prop('status', response)

      if (status === 302 || status === 401) {
        removeToken()
      }

      if (status === 403) {
        // removeToken()
      }

      return Promise.reject(response)
    },
  )
  async function fetchApi<
    Endpoint extends string & (D extends `${typeof apiBase}${T}${infer P}` ? P : never),
    //@ts-ignore
    Method extends keyof paths[`${typeof apiBase}${T}${Endpoint}`],
    Return = method<
      Method,
      `${typeof apiBase}${T}${Endpoint}` extends keyof paths ? `${typeof apiBase}${T}${Endpoint}` : never
    > extends Record<'responses', infer U>
      ? U extends Record<'200', infer A>
        ? U['200'][keyof A]
        : never
      : never,
    Body = Method extends 'post' | 'put'
      ? method<
          Method,
          `${typeof apiBase}${T}${Endpoint}` extends keyof paths ? `${typeof apiBase}${T}${Endpoint}` : never
        > extends Record<'parameters', infer U>
        ? U extends Record<'body', infer A>
          ? U['body'][keyof A]
          : U extends Record<'path' | 'query', infer A>
          ? A
          : never
        : never
      : never,
    SearchParams = Method extends 'get' | 'delete'
      ? method<
          Method,
          `${typeof apiBase}${T}${Endpoint}` extends keyof paths ? `${typeof apiBase}${T}${Endpoint}` : never
        > extends Record<'parameters', infer U>
        ? //@ts-ignore
          method<
            Method,
            `${typeof apiBase}${T}${Endpoint}` extends keyof paths ? `${typeof apiBase}${T}${Endpoint}` : never
          >['parameters'][keyof U]
        : Partial<Record<string, unknown>> | void
      : never,
  >(
    endpoint: Endpoint,
    method: Method,
    initConfig?: (
      | ({ baseURL?: string; data: Body; queryParams?: SearchParams } & BodyLifeCycleMethods<Return>)
      | ({
          baseURL?: string
          queryParams?: SearchParams
          pathParams?: PathParams<Endpoint>
        } & BodyLifeCycleMethods<Return>)
    ) &
      Omit<AxiosRequestConfig, 'data'>,
  ): Promise<AxiosResponse<Return>> {
    const controller = new AbortController()
    const timeoutValue = initConfig?.timeout ?? config?.timeout ?? 15000
    const timeoutSignal = AbortSignal.timeout(timeoutValue)

    const mergedConfig = merge(initConfig ? initConfig : {}, config ? config : {}, {
      method,
      signal: anyAbortSignal([controller.signal, timeoutSignal]),
    })

    let uri = `${initConfig?.baseURL || config?.baseURL || baseUrl}${url || ''}${endpoint}${
      initConfig && 'queryParams' in initConfig ? '?' + stringify(initConfig.queryParams) : ''
    }`
    if (initConfig && 'pathParams' in initConfig && typeof initConfig.pathParams !== undefined) {
      uri = replacePathParams(uri, initConfig.pathParams!!)
    }

    initConfig?.onBefore && initConfig?.onBefore(controller)
    return await instance(uri, mergedConfig)

    // Maybe not needed?🤔
    // try {
    //   const response = await instance(uri, mergedConfig)
    //   if (response.status >= 200 && response.status < 400) {
    //     if (initConfig && initConfig.onFulfilled) {
    //       initConfig.onFulfilled(response.data)
    //     }
    //     return response.data
    //   } else {
    //     const err = await response.data
    //     console.log('err', err)
    //     initConfig?.onRejected?.call(null, err)
    //     return err
    //   }
    // } catch (error) {
    //   console.log('error', error)
    //   initConfig?.onRejected?.call(null, error)
    //   throw new Error()
    // } finally {
    //   initConfig?.onFinally?.call(null)
    // }
  }

  fetchApi.url = url
  fetchApi.pathParam = ''

  return fetchApi
}

export function getNotAuthInstance(
  config?: AxiosRequestConfig | ((defaultConfig: AxiosRequestConfig) => AxiosRequestConfig),
) {
  const defaultConfig = {
    baseURL: getHost(),
    timeout: 15000,
    headers: {
      'Access-Control-Allow-Headers': '*',
      'Accept-Language': getLanguage() || LOCALE.en,
    },
  }
  const instance = axios.create({
    ...defaultConfig,
    ...(typeof config === 'function' ? config(defaultConfig) : type(config) === 'Object' ? config : {}),
  })

  instance.interceptors.request.use((config) => {
    config.headers.set('Accept-Language', getLanguage() || LOCALE.en)
    return config
  })

  return instance
}

function anyAbortSignal(signals: AbortSignal[]) {
  const controller = new AbortController()
  const abort = () => controller.abort()
  for (const signal of signals) {
    if (signal.aborted) {
      controller.abort(signal.reason)
      return controller.signal
    }
    signal.addEventListener('abort', abort, { once: true })
  }
  return controller.signal
}

function replacePathParams(uri: string, params: Record<string, string | number>) {
  return uri.replaceAll(/\{[a-z.\_*]{1,}\}/gi, (matched: string) => {
    const parsed = matched.replaceAll(/[\{\}]/g, '')
    if (Object.hasOwn(params, parsed)) {
      return String(params[parsed])
    }
    return matched
  })
}
