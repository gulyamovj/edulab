import QueryString from 'qs'

export const getQuery = (_location?: Location) =>
  QueryString.parse(_location ? _location.search : location.search, {
    ignoreQueryPrefix: true,
  }) as unknown as Record<string, string>
