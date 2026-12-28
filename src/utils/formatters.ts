const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

export function formatBRL(value: number): string {
  return brlFormatter.format(value)
}

export function calcDurationHours(start: string, end: string): number {
  const [startHour, startMinute] = start.split(':').map(Number)
  const [endHour, endMinute] = end.split(':').map(Number)
  if ([startHour, startMinute, endHour, endMinute].some(Number.isNaN)) return 4

  const duration = (endHour * 60 + endMinute - (startHour * 60 + startMinute)) / 60
  return duration > 0 ? Number(duration.toFixed(1)) : 0
}