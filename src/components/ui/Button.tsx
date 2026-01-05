import type { PropsWithChildren } from "react"
import { Button as MuiButton } from "@mui/material"
import type { ButtonProps as MuiButtonProps } from "@mui/material"
import type { BaseComponentProps } from "@nocodex"

type Props = {
  scopeKey: string
} & BaseComponentProps & MuiButtonProps

export function Button({ children, id, classes, ...rest }: PropsWithChildren<Props>) {
  return (
    <div className="part" id={`part-${id}`}>
      <MuiButton
        className={`part-content ${classes || ""}`}
        id={`id-${id}`}
        variant="contained"
        {...rest}>
        {children}
      </MuiButton>
    </div>
  )
}
