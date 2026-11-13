/** Public account-provider settings backed by the shared DeepSeek route parser. */
import { AccountConfig, type AccountRouteConfig } from '@deepseek-ai/dsh-llm-deepseek'

/** Account route settings validated by the shared route parser. */
export type Config = AccountRouteConfig

export const Config = AccountConfig
export { plainAccountOptions, resolveAccountOptions } from '@deepseek-ai/dsh-llm-deepseek'
export type { AccountOptions, ResolvedAccountOptions } from '@deepseek-ai/dsh-llm-deepseek'
