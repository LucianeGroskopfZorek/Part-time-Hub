import type { ShiftCategory, StorePlan } from '../types/domain'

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

export function getStoreFeeRate(plan: StorePlan): number {
  return BUSINESS_RULES.b2bPlans[plan].commissionRate
}

export function calculateB2BShiftPricing(
  hourlyRate: number,
  durationHours: number,
  vacancies: number,
  plan: StorePlan
) {
  const workerTotal = hourlyRate * durationHours * vacancies
  const feeRate = getStoreFeeRate(plan)
  const feeAmount = Number((workerTotal * feeRate).toFixed(2))

  return {
    workerTotal,
    feeRate,
    feeAmount,
    storeTotal: workerTotal + feeAmount
  }
}

export function calculateB2CRegressivePricing(serviceValue: number, hiringNumber: 1 | 2 | 3) {
  const rate =
    hiringNumber === 1
      ? BUSINESS_RULES.b2cCommissionRates.firstHire
      : hiringNumber === 2
        ? BUSINESS_RULES.b2cCommissionRates.secondHire
        : BUSINESS_RULES.b2cCommissionRates.thirdAndLater
  const platformFee = serviceValue * rate

  return {
    rate,
    platformFee,
    totalFamily: serviceValue + platformFee
  }
}

export function calculateSplitBreakdown(workerPayout: number, plan: StorePlan) {
  const platformFee = Number((workerPayout * getStoreFeeRate(plan)).toFixed(2))
  const totalPaidByStore = Number((workerPayout + platformFee).toFixed(2))
  const gatewayAndInsuranceCost = Number(
    (
      totalPaidByStore * BUSINESS_RULES.payment.estimatedGatewayRate +
      BUSINESS_RULES.payment.microInsurancePerShift
    ).toFixed(2)
  )

  return {
    platformFee,
    totalPaidByStore,
    gatewayAndInsuranceCost,
    netProfit: Number((platformFee - gatewayAndInsuranceCost).toFixed(2))
  }
}

export function canAssignWorkerToCnpj(
  weeklyShiftsCount: number,
  category: ShiftCategory
): boolean {
  return (
    category !== 'Comércio' ||
    weeklyShiftsCount < BUSINESS_RULES.antiEmployment.maxShiftsPerWeekPerCnpj
  )
}