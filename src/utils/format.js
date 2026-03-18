export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

export function getBadgeTone(status) {
  const normalized = String(status || '')
    .toLowerCase()
    .replaceAll('_', ' ')

  if (
    ['activa', 'active', 'pagado', 'paid', 'activo', 'available', 'disponible', 'confirmed', 'attended'].includes(
      normalized,
    )
  ) {
    return 'success'
  }

  if (
    ['pendiente', 'pending', 'ultimos cupos', 'popular', 'full'].includes(normalized)
  ) {
    return 'warning'
  }

  if (
    ['vencida', 'vencido', 'expired', 'failed', 'cancelled', 'no show', 'completa', 'blocked', 'inactive'].includes(
      normalized,
    )
  ) {
    return 'danger'
  }

  if (['premium', 'refunded', 'member', 'staff', 'admin', 'scheduled'].includes(normalized)) {
    return 'info'
  }

  return 'neutral'
}

export function formatDate(value) {
  if (!value) return '-'

  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))
}

export function formatStatusLabel(value) {
  return String(value || '')
    .toLowerCase()
    .replaceAll('_', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}
