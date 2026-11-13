/** Browser entry for the optional account Remote and settings. */
import type { Context } from '@deepseek-ai/cordis'
import accountRemote from '@deepseek-ai/dsh-deepseek-account/remote'
import { inject as accountUiServices, registerAccountUi } from './register-account-ui.ts'

export type {
  AccountSectionInjected, AccountSectionProps, AccountMenuProps, AccountSnapshot, AccountKey,
  AccountUi, AccountUiState, AccountNotificationsOwnerProps,
} from './register-account-ui.ts'

/** The account namespace is mounted by this entry. */
export const inject = accountUiServices.filter(service => service !== 'remote.account')

/**
 * Mount the account Remote before registering its consumers.
 * @param ctx - client plugin context.
 * @returns the Remote disposer owned by this plugin.
 */
export async function apply(ctx: Context): Promise<() => Promise<void>> {
  const disposeRemote = await ctx.remote.$mount(accountRemote)
  const ui = ctx.inject(['remote.account'], registerAccountUi)
  try { await ui }
  catch (error) { await ui.dispose(); await disposeRemote(); throw error }
  return async () => { await ui.dispose(); await disposeRemote() }
}
