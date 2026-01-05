import { TextField as MuiTextField } from "@mui/material"
import type { TextFieldProps as MuiTextFieldProps } from "@mui/material"
import { useScope } from "@nocodex"
import type { BaseComponentProps } from "@nocodex"

type Props = {
  label?: string
  scopeKey: string
} & BaseComponentProps & MuiTextFieldProps

export function Input({ id, label, scopeKey, classes, ...rest }: Props) {
  const [scope, setScope] = useScope()

  return (
    <div className="part" id={`part-${id}`}>
      <div className={`part-content ${classes || ""}`} id={`id-${id}`}>
        <MuiTextField
          label={label}
          variant="outlined"
          value={scope[scopeKey]}
          onChange={(event) => {
            setScope(scopeKey, event.target.value)
          }}
          {...rest}
        />
      </div>
    </div>
  )
}
