import { createContext } from "react"
import type { setScope } from "./scope"

type ScopeContextType = [
  Record<string, string>,
  setScope
]

export default createContext<ScopeContextType>([{}, () => {}])

