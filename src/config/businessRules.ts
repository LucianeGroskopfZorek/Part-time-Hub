export const BUSINESS_RULES = {
  b2bPlans: {
    basico: {
      commissionRate: 0.22,
      monthlyFee: 0
    },
    ativo: {
      commissionRate: 0.14,
      monthlyFee: 149
    }
  },
  antiEmployment: {
    maxShiftsPerWeekPerCnpj: 2
  },
  b2cCommissionRates: {
    firstHire: 0.15,
    secondHire: 0.11,
    thirdAndLater: 0.08
  },
  payment: {
    estimatedGatewayRate: 0.025,
    microInsurancePerShift: 2.5
  }
} as const

import type { StorePlan } from '../types/domain'

export function getStoreFeeRate(plan: StorePlan): number {
  return BUSINESS_RULES.b2bPlans[plan].commissionRate
}