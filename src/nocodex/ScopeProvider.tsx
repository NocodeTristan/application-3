import { useSyncExternalStore } from "react"
import ScopeContext from "../nocodex/ScopeContext"
import { getSnapshot, setScope, subscribe } from "./scope"
import type { PropsWithChildren } from "react"

function ScopeProvider({ children }: PropsWithChildren) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)
  return (
    <ScopeContext value={[snapshot, setScope]}>
      {children}
    </ScopeContext>
  )
}

export default ScopeProvider
