import { describe, expect, it } from 'vitest'
import { calcDurationHours, formatBRL } from './formatters'

describe('calcDurationHours', () => {
  it('calcula a duração em horas inteiras', () => {
    expect(calcDurationHours('14:00', '18:00')).toBe(4)
  })

  it('calcula durações fracionadas', () => {
    expect(calcDurationHours('08:15', '10:45')).toBe(2.5)
    expect(calcDurationHours('09:00', '09:30')).toBe(0.5)
  })

  it('retorna zero para horários inválidos ou duração não positiva', () => {
    expect(calcDurationHours('inválido', '18:00')).toBe(0)
    expect(calcDurationHours('25:00', '26:00')).toBe(0)
    expect(calcDurationHours('18:00', '14:00')).toBe(0)
  })
})

describe('formatBRL', () => {
  it('formata valores conforme a localidade pt-BR', () => {
    const formatted = formatBRL(1234.56)
    expect(formatted).toContain('R$')
    expect(formatted).toContain('1.234,56')
  })
})
