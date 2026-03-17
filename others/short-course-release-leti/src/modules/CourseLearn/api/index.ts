import { getInstance } from '@helpers/httpClient'

export const courseLearnApi = getInstance('/learning/')

export const articulateProgressApi = getInstance('/articulate/progress/subscribe')
