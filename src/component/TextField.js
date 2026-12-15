import { useId } from 'react'
import Input from './Input.js'

function TextField({ id, label, ...inputProps }) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div>
      {label != null && <label htmlFor={inputId}>{label}</label>}
      <Input id={inputId} {...inputProps} />
    </div>
  )
}

export { TextField }
export default TextField
