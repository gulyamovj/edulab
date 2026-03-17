export type NonUndefined<T> = {
  [K in keyof T]-?: Exclude<T[K], undefined>
}
