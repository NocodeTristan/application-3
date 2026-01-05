export { default as ScopeProvider } from "./ScopeProvider.tsx"
export * from "./scope.ts"
export * from "./BaseComponent.ts"

import { useContext } from "react"
import ScopeContext from "./ScopeContext"
import { setScope } from "./scope.ts"

export async function callBackend(
  scope: Record<string, string | number>,
  returnScopeKeys: string[],
  actionId: string
) {
  return fetch("http://localhost:8080/debug-f1c033bc/action", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      {
        scope,
        returnScopeKeys,
        actionIds: [actionId],
        environment: "DEV",
        trigger: "571b94bf-5da8-472b-99c8-c8c5a1d2fe8c",
        triggerType: "ON_CLICK",
        templateVersion: {
          templateDto: {
            id: "6f1ca091-7e88-4d29-a316-0b973778801e",
          },
        },
        applicationId: "64a1d687-1b38-492f-b914-7256306a3203",
        companyId: "061567e7-35d9-4219-9c9f-be2439000a33",
        skipFrontend: true,
      },
    ]),
  })
    .then((res) => res.json())
    .then((res) => {
      setScope(res[0].scope)
    })
}

export function useScope() {
  return useContext(ScopeContext)
}
