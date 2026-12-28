import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { BUSINESS_RULES, getStoreFeeRate } from '../config/businessRules'
import {
  CURRENT_STORE,
  INITIAL_ONBOARDING,
  INITIAL_SHIFTS,
  INITIAL_SPLITS,
  INITIAL_WORKERS
} from '../mocks/initialData'
import { clearState, loadState, saveState } from '../services/storageService'
import type {
  ActiveTab,
  AppState,
  ComplianceWarning,
  NewShiftForm,
  OnboardingChecklistField,
  OnboardingCandidate,
  ProfileRole,
  Shift,
  SplitTransaction,
  StorePlan,
  ToastMessage,
  WorkerProfile
} from '../types/domain'
import { calcDurationHours, formatBRL } from '../utils/formatters'

const DEFAULT_FORM: NewShiftForm = {
  roleType: 'Reposição',
  date: 'Hoje',
  startTime: '14:00',
  endTime: '18:00',
  vacancies: 1,
  hourlyRate: 25,
  notes: ''
}

const getInitialState = (): AppState => {
  const saved = loadState()
  return {
    role: saved?.role ?? 'empresa',
    activeTab: saved?.activeTab ?? 'principal',
    storePlan: saved?.storePlan ?? 'basico',
    shifts: saved?.shifts ?? INITIAL_SHIFTS,
    workers: saved?.workers ?? INITIAL_WORKERS,
    onboardingList: saved?.onboardingList ?? INITIAL_ONBOARDING,
    splits: saved?.splits ?? INITIAL_SPLITS,
    workerBalance: saved?.workerBalance ?? 312
  }
}

export function usePartTimeStore() {
  const [initialState] = useState(getInitialState)
  const [role, setRole] = useState<ProfileRole>(initialState.role)
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialState.activeTab)
  const [storePlan, setStorePlan] = useState<StorePlan>(initialState.storePlan)
  const [shifts, setShifts] = useState<Shift[]>(initialState.shifts)
  const [workers, setWorkers] = useState<WorkerProfile[]>(initialState.workers)
  const [onboardingList, setOnboardingList] = useState<OnboardingCandidate[]>(initialState.onboardingList)
  const [splits, setSplits] = useState<SplitTransaction[]>(initialState.splits)
  const [workerBalance, setWorkerBalance] = useState(initialState.workerBalance)
  const [feedFilter, setFeedFilter] = useState<'Todos' | Shift['category']>('Todos')
  const [isNewShiftOpen, setIsNewShiftOpen] = useState(false)
  const [isComplianceModalOpen, setIsComplianceModalOpen] = useState(false)
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const [allocatingShiftId, setAllocatingShiftId] = useState<string | null>(null)
  const [complianceWarning, setComplianceWarning] = useState<ComplianceWarning | null>(null)
  const [newShiftForm, setNewShiftForm] = useState<NewShiftForm>(DEFAULT_FORM)
  const [b2cServiceValue, setB2cServiceValue] = useState(180)
  const [b2cHiringNumber, setB2cHiringNumber] = useState<1 | 2 | 3>(1)

  const currentWorker = workers[0] ?? INITIAL_WORKERS[0]
  const feeRate = getStoreFeeRate(storePlan)
  const storeShifts = useMemo(
    () => shifts.filter((shift) => shift.cnpj === CURRENT_STORE.cnpj),
    [shifts]
  )
  const activeStoreShiftsCount = storeShifts.filter((shift) => shift.status !== 'Concluído').length
  const totalStoreHours = storeShifts.reduce(
    (total, shift) => total + shift.durationHours * shift.vacancies,
    0
  )
  const totalStoreSpend = storeShifts.reduce((total, shift) => {
    const base = shift.hourlyRate * shift.durationHours * shift.vacancies
    return total + base * (1 + feeRate)
  }, 0)

  const modalDuration = calcDurationHours(newShiftForm.startTime, newShiftForm.endTime)
  const modalWorkerTotal = modalDuration * newShiftForm.hourlyRate * newShiftForm.vacancies
  const modalPlatformFee = modalWorkerTotal * feeRate
  const modalStoreTotal = modalWorkerTotal + modalPlatformFee
  const totalGMV = splits.reduce((total, tx) => total + tx.totalPaidByStore, 0) + 14850
  const totalTakeRateRevenue = splits.reduce((total, tx) => total + tx.platformFee, 0) + 2710
  const activeSubscriptionsRevenue = BUSINESS_RULES.b2bPlans.ativo.monthlyFee * 18
  const grossPlatformRevenue = totalTakeRateRevenue + activeSubscriptionsRevenue
  const contributionMargin =
    splits.reduce((total, tx) => total + tx.netProfit, 0) +
    1940 +
    activeSubscriptionsRevenue * 0.92
  const filledRate = Math.round(
    (shifts.filter((shift) => shift.status !== 'Aberto').length / Math.max(shifts.length, 1)) * 100
  )

  useEffect(() => {
    saveState({ role, activeTab, storePlan, shifts, workers, onboardingList, splits, workerBalance })
  }, [role, activeTab, storePlan, shifts, workers, onboardingList, splits, workerBalance])

  const showToast = (message: string, type: ToastMessage['type'] = 'success') => {
    setToast({ message, type })
    window.setTimeout(() => setToast(null), 4200)
  }

  const resetDemo = () => {
    clearState()
    setRole('empresa')
    setActiveTab('principal')
    setStorePlan('basico')
    setShifts(INITIAL_SHIFTS)
    setWorkers(INITIAL_WORKERS)
    setOnboardingList(INITIAL_ONBOARDING)
    setSplits(INITIAL_SPLITS)
    setWorkerBalance(312)
    setComplianceWarning(null)
    setAllocatingShiftId(null)
    setFeedFilter('Todos')
    showToast('Dados da demonstração restaurados para o estado inicial.', 'info')
  }

  const handlePublishShift = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const duration = calcDurationHours(newShiftForm.startTime, newShiftForm.endTime)
    if (duration <= 0) {
      showToast('O horário final precisa ser maior que o horário inicial.', 'warning')
      return
    }

    const created: Shift = {
      id: `s-${Date.now()}`,
      title: `${newShiftForm.roleType} — Cobertura Sob Demanda`,
      roleType: newShiftForm.roleType,
      category: 'Comércio',
      companyName: CURRENT_STORE.name,
      cnpj: CURRENT_STORE.cnpj,
      neighborhood: 'Centro',
      distanceKm: 1.4,
      date: newShiftForm.date,
      startTime: newShiftForm.startTime,
      endTime: newShiftForm.endTime,
      durationHours: duration,
      vacancies: Number(newShiftForm.vacancies),
      hourlyRate: Number(newShiftForm.hourlyRate),
      notes:
        newShiftForm.notes.trim() ||
        'Turno publicado via painel PART-TIME com seguro de acidentes incluso.',
      status: 'Aberto',
      planAtCreation: storePlan,
      urgent: newShiftForm.date === 'Hoje'
    }

    setShifts((previous) => [created, ...previous])
    setIsNewShiftOpen(false)
    setNewShiftForm(DEFAULT_FORM)
    showToast('Turno publicado! Já disponível no feed dos prestadores triados.')
  }

  const confirmAssignWorker = (shiftId: string, worker: WorkerProfile) => {
    const shift = shifts.find((item) => item.id === shiftId)
    if (!shift) return
    setShifts((previous) =>
      previous.map((item) =>
        item.id === shiftId
          ? { ...item, status: 'Confirmado', assignedWorkerId: worker.id, assignedWorkerName: worker.name }
          : item
      )
    )
    setWorkers((previous) =>
      previous.map((item) =>
        item.id === worker.id
          ? {
              ...item,
              weeklyShiftsByCnpj: {
                ...item.weeklyShiftsByCnpj,
                [shift.cnpj]: (item.weeklyShiftsByCnpj[shift.cnpj] ?? 0) + 1
              }
            }
          : item
      )
    )
    setComplianceWarning(null)
    setAllocatingShiftId(null)
    showToast(`Rodízio aplicado! ${worker.name} confirmado(a) no turno.`)
  }

  const handleTryAssignWorker = (shiftId: string, workerId: string) => {
    const worker = workers.find((item) => item.id === workerId)
    const shift = shifts.find((item) => item.id === shiftId)
    if (!worker || !shift) return
    const weeklyCount = worker.weeklyShiftsByCnpj[shift.cnpj] ?? 0
    if (weeklyCount >= BUSINESS_RULES.antiEmployment.maxShiftsPerWeekPerCnpj) {
      const suggested =
        workers.find(
          (item) =>
            item.id !== worker.id &&
            (item.weeklyShiftsByCnpj[shift.cnpj] ?? 0) <
              BUSINESS_RULES.antiEmployment.maxShiftsPerWeekPerCnpj
        ) ?? null
      setComplianceWarning({ shiftId, blockedWorker: worker, suggestedWorker: suggested, currentCount: weeklyCount })
      return
    }
    confirmAssignWorker(shiftId, worker)
  }

  const handleRateShift = (shiftId: string, stars: number) => {
    setShifts((previous) => previous.map((shift) => (shift.id === shiftId ? { ...shift, rating: stars } : shift)))
    showToast(`Avaliação de ${stars} estrelas registrada para o prestador!`)
  }

  const handleAcceptShift = (shiftId: string) => {
    const shift = shifts.find((item) => item.id === shiftId)
    if (!shift) return
    const weeklyCount = currentWorker.weeklyShiftsByCnpj[shift.cnpj] ?? 0
    if (
      weeklyCount >= BUSINESS_RULES.antiEmployment.maxShiftsPerWeekPerCnpj &&
      shift.category === 'Comércio'
    ) {
      showToast(
        `Aviso Anti-Vínculo: Você já atingiu 2 turnos esta semana em ${shift.companyName}. Escolha outro estabelecimento parceiro para manter autonomia MEI!`,
        'warning'
      )
      return
    }
    setShifts((previous) =>
      previous.map((item) =>
        item.id === shiftId
          ? { ...item, status: 'Confirmado', assignedWorkerId: currentWorker.id, assignedWorkerName: currentWorker.name }
          : item
      )
    )
    if (shift.category === 'Comércio') {
      setWorkers((previous) =>
        previous.map((worker) =>
          worker.id === currentWorker.id
            ? {
                ...worker,
                weeklyShiftsByCnpj: {
                  ...worker.weeklyShiftsByCnpj,
                  [shift.cnpj]: (worker.weeklyShiftsByCnpj[shift.cnpj] ?? 0) + 1
                }
              }
            : worker
        )
      )
    }
    showToast('Turno aceito! Seguro de acidentes ativado para a execução.')
  }

  const handleCheckIn = (shiftId: string) => {
    const timeStr = new Date().toTimeString().slice(0, 5)
    setShifts((previous) =>
      previous.map((shift) =>
        shift.id === shiftId ? { ...shift, status: 'Em andamento', checkInTime: timeStr } : shift
      )
    )
    showToast(`Check-in registrado às ${timeStr} (início da prestação de serviço).`)
  }

  const handleCheckOut = (shiftId: string) => {
    const shift = shifts.find((item) => item.id === shiftId)
    if (!shift) return
    const timeStr = new Date().toTimeString().slice(0, 5)
    const workerPayout = shift.hourlyRate * shift.durationHours
    const rateUsed = getStoreFeeRate(shift.planAtCreation)
    const platformFee = Number((workerPayout * rateUsed).toFixed(2))
    const totalPaidByStore = Number((workerPayout + platformFee).toFixed(2))
    const gatewayCost = Number(
      (totalPaidByStore * BUSINESS_RULES.payment.estimatedGatewayRate + BUSINESS_RULES.payment.microInsurancePerShift).toFixed(2)
    )
    const netProfit = Number((platformFee - gatewayCost).toFixed(2))
    setShifts((previous) =>
      previous.map((item) =>
        item.id === shiftId ? { ...item, status: 'Concluído', checkOutTime: timeStr } : item
      )
    )
    setWorkerBalance((previous) => previous + workerPayout)
    const newSplit: SplitTransaction = {
      id: `tx-${Math.floor(1050 + Math.random() * 900)}`,
      date: `Hoje, ${timeStr}`,
      storeName: shift.companyName,
      workerName: shift.assignedWorkerName ?? currentWorker.name,
      shiftTitle: `${shift.roleType} (${shift.durationHours}h)`,
      totalPaidByStore,
      workerPayout,
      platformFee,
      gatewayAndInsuranceCost: gatewayCost,
      netProfit
    }
    setSplits((previous) => [newSplit, ...previous])
    showToast(`Serviço concluído! ${formatBRL(workerPayout)} liberados via Split no seu saldo PIX.`)
  }

  const toggleResidentialAvailability = () => {
    setWorkers((previous) =>
      previous.map((worker, index) =>
        index === 0 ? { ...worker, availableForResidential: !worker.availableForResidential } : worker
      )
    )
    showToast(
      !currentWorker.availableForResidential
        ? 'Você agora recebe oportunidades de Serviços Residenciais!'
        : 'Modo Serviços Residenciais pausado.',
      'info'
    )
  }

  const toggleOnboardingItem = (id: string, field: OnboardingChecklistField) => {
    setOnboardingList((previous) =>
      previous.map((candidate) =>
        candidate.id === id ? { ...candidate, [field]: !candidate[field] } : candidate
      )
    )
  }

  const approveCandidate = (id: string) => {
    const candidate = onboardingList.find((item) => item.id === id)
    if (!candidate) return
    if (!candidate.docOk || !candidate.pixOk || !candidate.noExclusivityAccepted) {
      showToast(
        'Para aprovar, Documento, Chave PIX e Termo sem Exclusividade precisam estar validados.',
        'warning'
      )
      return
    }
    setOnboardingList((previous) =>
      previous.map((item) => (item.id === id ? { ...item, approved: true } : item))
    )
    showToast(`${candidate.name} aprovado(a) na base ativa PART-TIME!`)
  }

  return {
    role, setRole, activeTab, setActiveTab, storePlan, setStorePlan, shifts, workers,
    onboardingList, splits, workerBalance, currentWorker, feedFilter, setFeedFilter,
    isNewShiftOpen, setIsNewShiftOpen, isComplianceModalOpen, setIsComplianceModalOpen,
    toast, setToast, allocatingShiftId, setAllocatingShiftId, complianceWarning,
    setComplianceWarning, newShiftForm, setNewShiftForm, b2cServiceValue,
    setB2cServiceValue, b2cHiringNumber, setB2cHiringNumber, feeRate,
    storeShifts, activeStoreShiftsCount, totalStoreHours, totalStoreSpend, modalDuration,
    modalWorkerTotal, modalPlatformFee, modalStoreTotal, totalGMV, grossPlatformRevenue,
    contributionMargin, filledRate, showToast, resetDemo, handlePublishShift,
    handleTryAssignWorker, confirmAssignWorker, handleRateShift, handleAcceptShift,
    handleCheckIn, handleCheckOut, toggleResidentialAvailability, toggleOnboardingItem,
    approveCandidate
  }
}
