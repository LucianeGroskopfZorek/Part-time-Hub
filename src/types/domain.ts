export type ProfileRole = 'empresa' | 'prestador' | 'admin'
export type ActiveTab = 'principal' | 'casa_cuidados' | 'compliance'
export type ShiftStatus = 'Aberto' | 'Confirmado' | 'Em andamento' | 'Concluído'
export type ShiftCategory = 'Comércio' | 'Casa' | 'Cuidados'
export type StorePlan = 'basico' | 'ativo'

export interface Shift {
  id: string
  title: string
  roleType: string
  category: ShiftCategory
  companyName: string
  cnpj: string
  neighborhood: string
  distanceKm: number
  date: string
  startTime: string
  endTime: string
  durationHours: number
  vacancies: number
  hourlyRate: number
  notes: string
  status: ShiftStatus
  assignedWorkerId?: string
  assignedWorkerName?: string
  checkInTime?: string
  checkOutTime?: string
  rating?: number
  planAtCreation: StorePlan
  urgent?: boolean
}

export interface WorkerProfile {
  id: string
  name: string
  avatarInitials: string
  roleHighlight: string
  meiActive: boolean
  meiNumber: string
  pixKey: string
  docsVerified: boolean
  photoVerified: boolean
  rating: number
  completedShifts: number
  weeklyShiftsByCnpj: Record<string, number>
  availableForResidential: boolean
}

export interface OnboardingCandidate {
  id: string
  name: string
  city: string
  specialty: string
  docOk: boolean
  pixOk: boolean
  noExclusivityAccepted: boolean
  meiOk: boolean
  approved: boolean
}

export interface SplitTransaction {
  id: string
  date: string
  storeName: string
  workerName: string
  shiftTitle: string
  totalPaidByStore: number
  workerPayout: number
  platformFee: number
  gatewayAndInsuranceCost: number
  netProfit: number
}

export interface StoreProfile {
  name: string
  cnpj: string
  neighborhood: string
}

export interface NewShiftForm {
  roleType: string
  date: string
  startTime: string
  endTime: string
  vacancies: number
  hourlyRate: number
  notes: string
}

export interface ToastMessage {
  type: 'success' | 'warning' | 'info'
  message: string
}

export interface ComplianceWarning {
  shiftId: string
  blockedWorker: WorkerProfile
  suggestedWorker: WorkerProfile | null
  currentCount: number
}

export interface AppState {
  role: ProfileRole
  activeTab: ActiveTab
  storePlan: StorePlan
  shifts: Shift[]
  workers: WorkerProfile[]
  onboardingList: OnboardingCandidate[]
  splits: SplitTransaction[]
  workerBalance: number
}

export type OnboardingChecklistField = 'docOk' | 'pixOk' | 'noExclusivityAccepted' | 'meiOk'