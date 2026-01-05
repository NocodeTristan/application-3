import type { PropsWithChildren } from "react"
import type { BaseComponentProps } from "@nocodex"

export function HorizontalList({ children, id, classes}: PropsWithChildren<BaseComponentProps>) {
  return (
    <div className="part horizontal-list" id={`part-${id}`}>
      <div className={`part-content ${classes || ""}`} id={`id-${id}`}>
        {children}
      </div>
    </div>
  )
}
