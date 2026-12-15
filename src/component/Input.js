import { forwardRef } from 'react'

const Input = forwardRef(function Input({ className = '', ...props }, ref) {
  return <input ref={ref} className={className} {...props} />
})

Input.displayName = 'Input'

export { Input }
export default Input
