import { useScope } from "@nocodex"
import { useEffect } from "react"
import type { BaseComponentProps } from "@nocodex"

type Props = {
  src: string
  scopeKey: string
} & BaseComponentProps;

export function Image({ id, src, classes, scopeKey }: Props) {
  const [scope, setScope] = useScope()

  useEffect(() => {
    setScope(scopeKey, src)
  }, [setScope, scopeKey, src])

  return (
    <div className="part" id={`part-${id}`}>
      <img
          className={`part-content ${classes || ""}`}
        id={`id-${id}`}
        src={scope[scopeKey]}
        alt=""
      />
    </div>
  )
}
