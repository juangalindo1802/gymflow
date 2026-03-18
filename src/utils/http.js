export function getErrorMessage(error, fallback = 'Ocurrio un error inesperado.') {
  return (
    error?.response?.data?.message ||
    error?.message ||
    fallback
  )
}
