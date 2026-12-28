import { describe, expect, it } from 'vitest'
import {
  calculateB2BShiftPricing,
  calculateB2CRegressivePricing,
  calculateSplitBreakdown,
  canAssignWorkerToCnpj
} from './businessRules'

describe('calculateB2BShiftPricing', () => {
  it('aplica 22% no Plano Básico e 14% no Loja Ativa', () => {
    expect(calculateB2BShiftPricing(25, 4, 2, 'basico')).toEqual({
      workerTotal: 200,
      feeRate: 0.22,
      feeAmount: 44,
      storeTotal: 244
    })
    expect(calculateB2BShiftPricing(25, 4, 2, 'ativo')).toEqual({
      workerTotal: 200,
      feeRate: 0.14,
      feeAmount: 28,
      storeTotal: 228
    })
  })
})

describe('calculateB2CRegressivePricing', () => {
  it('aplica a taxa de 15% na primeira contratação', () => {
    expect(calculateB2CRegressivePricing(200, 1)).toEqual({
      rate: 0.15,
      platformFee: 30,
      totalFamily: 230
    })
  })

  it('aplica a taxa de 11% na segunda contratação', () => {
    expect(calculateB2CRegressivePricing(200, 2)).toEqual({
      rate: 0.11,
      platformFee: 22,
      totalFamily: 222
    })
  })

  it('aplica a taxa de 8% na terceira contratação e nas seguintes', () => {
    expect(calculateB2CRegressivePricing(200, 3)).toEqual({
      rate: 0.08,
      platformFee: 16,
      totalFamily: 216
    })
  })
})

describe('calculateSplitBreakdown', () => {
  it('calcula repasse, taxa, gateway, microsseguro e lucro líquido', () => {
    expect(calculateSplitBreakdown(100, 'basico')).toEqual({
      platformFee: 22,
      totalPaidByStore: 122,
      gatewayAndInsuranceCost: 5.55,
      netProfit: 16.45
    })
  })
})

describe('canAssignWorkerToCnpj', () => {
  it.each([0, 1])('permite alocação no Comércio com %i turno(s) na semana', (count) => {
    expect(canAssignWorkerToCnpj(count, 'Comércio')).toBe(true)
  })

  it.each([2, 3, 10])('bloqueia alocação no Comércio com %i turnos na semana', (count) => {
    expect(canAssignWorkerToCnpj(count, 'Comércio')).toBe(false)
  })

  it('não aplica a trava Anti-Vínculo a categorias residenciais', () => {
    expect(canAssignWorkerToCnpj(5, 'Casa')).toBe(true)
    expect(canAssignWorkerToCnpj(5, 'Cuidados')).toBe(true)
  })
})
