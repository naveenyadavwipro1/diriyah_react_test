function Button({ type = 'button', children, ...buttonProps }) {
  return (
    <button type={type} {...buttonProps}>
      {children}
    </button>
  )
}

export { Button }
export default Button
