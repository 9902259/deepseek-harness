/** Explicit account composition for tests using the in-process Remote transport. */
import { ClientRoster, webApp, type AssemblyPlan } from '@deepseek-ai/dsh-client-test-runtime/src/assembly/index.ts'
import { inject, registerAccountUi } from '../src/client/register-account-ui.ts'

const account = '@deepseek-ai/dsh-client-ui-settings-account'
const notifications = '@deepseek-ai/dsh-client-ui-account-notifications'

/**
 * Add account UI rows to the regular Web roster and use the test transport's typed account namespace.
 * @param includeNotifications - whether to activate the account notification consumer.
 * @returns a Web assembly with explicit account support.
 */
export function accountAssembly(includeNotifications = false): AssemblyPlan {
  return {
    roster: ClientRoster.of([
      ...webApp.rows,
      { name: account, inject: [], immediately: false },
      ...(includeNotifications ? [{ name: notifications, inject: [account], immediately: false }] : []),
    ]),
    provide: { [account]: { inject, apply: registerAccountUi } },
  }
}
