import { useScope } from "@nocodex"
import { useEffect } from "react"
import type { BaseComponentProps } from "@nocodex"

type Props = {
  children?: string
  scopeKey: string
} & BaseComponentProps;

export function Title({ id, children, classes, scopeKey }: Props) {
  const [scope, setScope] = useScope()

  useEffect(() => {
    setScope(scopeKey, children ?? "")
  }, [setScope, scopeKey, children])

  return (
    <div className="part" id={`part-${id}`}>
      <h1 className={`part-content ${classes || ""}`} id={`id-${id}`}>
        {scope[scopeKey]}
      </h1>
    </div>
  )
}
