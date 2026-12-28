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
  if ([startHour, startMinute, endHour, endMinute].some(Number.isNaN)) return 0
  if (
    startHour < 0 || startHour > 23 ||
    endHour < 0 || endHour > 23 ||
    startMinute < 0 || startMinute > 59 ||
    endMinute < 0 || endMinute > 59
  ) return 0

  const duration = (endHour * 60 + endMinute - (startHour * 60 + startMinute)) / 60
  return duration > 0 ? Number(duration.toFixed(1)) : 0
}