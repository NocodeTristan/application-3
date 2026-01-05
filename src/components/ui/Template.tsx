import type { PropsWithChildren } from "react"

type Props = {
  id: string
}

export function Template({ children, id }: PropsWithChildren<Props>) {
  return (
    <div className="part-container template" id={`template-${id}`}>
      {children}
    </div>
  )
}
