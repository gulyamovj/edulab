import { API_PROJECT, API_V1 } from '@constants/api'
import { paths } from './schema'
import { AxiosRequestConfig, AxiosResponse } from 'axios'

export type IRequestParams<T> = T & AxiosRequestConfig

export type apiPath<A extends keyof paths> = paths[A]

export type method<T, path extends keyof paths> = T extends keyof apiPath<path>
  ? apiPath<path>[T]
  : never

export const apiBase = `${API_PROJECT}${API_V1}` as const

export type RESTApi<
  Endpoint extends keyof paths extends `${typeof apiBase}${infer Remaining}`
    ? Remaining
    : never,
  MethodKey extends keyof paths[`${typeof apiBase}${Endpoint}`],
  Return = method<MethodKey, `${typeof apiBase}${Endpoint}`> extends Record<
    'responses',
    infer U
  >
    ? U extends Record<'200', infer A>
      ? U['200'][keyof A]
      : never
    : never,
  Params = MethodKey extends 'get' | 'delete'
    ? method<MethodKey, `${typeof apiBase}${Endpoint}`> extends Record<
        'parameters',
        infer U
      >
      ? method<MethodKey, `${typeof apiBase}${Endpoint}`>['parameters'][keyof U]
      : Partial<Record<string, unknown>> | void
    : MethodKey extends 'post' | 'put'
    ? method<MethodKey, `${typeof apiBase}${Endpoint}`> extends Record<
        'parameters',
        infer U
      >
      ? U extends Record<'body', infer A>
        ? U['body'][keyof A]
        : U extends Record<'path' | 'query', infer A>
        ? A
        : never
      : never
    : never,
> = (data: Params) => Promise<AxiosResponse<Return>>
