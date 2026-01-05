import type { PropsWithChildren } from "react"
import type { BaseComponentProps } from "@nocodex"

export function VerticalList({ children, id, classes }: PropsWithChildren<BaseComponentProps>) {
  return (
    <div className="part vertical-list" id={`part-${id}`}>
      <div className={`part-content ${classes || ""}`} id={`id-${id}`}>
        {children}
      </div>
    </div>
  )
}
