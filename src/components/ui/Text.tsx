import type { PropsWithChildren } from "react"
import { useScope } from "@nocodex"
import { useEffect } from "react"
import React from "react"
import type { BaseComponentProps } from "@nocodex"

type Props = {
  scopeKey: string
} & BaseComponentProps;

export function Text({ children, id, scopeKey, classes }: PropsWithChildren<Props>) {
  const [scope, setScope] = useScope()

  useEffect(() => {
    let text = ""

    if (typeof children === "string") {
      text = children
    }

    // children is an element with a string inside
    if (
      React.isValidElement(children) &&
      typeof children?.props == "object" &&
      children.props &&
      "children" in children.props &&
      typeof children.props.children == "string"
    ) {
      text = children.props.children
    }

    setScope(scopeKey, text)
  }, [setScope, scopeKey, children])

  return (
    <div className="part" id={`part-${id}`}>
      <div className={`part-content text-part ${classes || ""}`} id={`id-${id}`}>
        <p>{scope[scopeKey]}</p>
      </div>
    </div>
  )
}
