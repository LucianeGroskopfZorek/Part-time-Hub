import type {
  OnboardingCandidate,
  Shift,
  SplitTransaction,
  StoreProfile,
  WorkerProfile
} from '../types/domain'

export const CURRENT_STORE: StoreProfile = {
  name: 'Supermercado Central',
  cnpj: '12.345.678/0001-90',
  neighborhood: 'Centro • 1,2 km'
}

export const INITIAL_WORKERS: WorkerProfile[] = [
  {
    id: 'w1',
    name: 'Carlos Eduardo Lima',
    avatarInitials: 'CE',
    roleHighlight: 'Repositor & Apoio Logístico',
    meiActive: true,
    meiNumber: '45.891.220/0001-12',
    pixKey: 'carlos.lima.mei@email.com',
    docsVerified: true,
    photoVerified: true,
    rating: 4.9,
    completedShifts: 42,
    weeklyShiftsByCnpj: { '12.345.678/0001-90': 2, '98.765.432/0001-10': 1 },
    availableForResidential: true
  },
  {
    id: 'w2',
    name: 'Mariana Silva Santos',
    avatarInitials: 'MS',
    roleHighlight: 'Operadora de Caixa & Atendimento',
    meiActive: true,
    meiNumber: '39.114.890/0001-04',
    pixKey: '(11) 98765-4321',
    docsVerified: true,
    photoVerified: true,
    rating: 4.95,
    completedShifts: 31,
    weeklyShiftsByCnpj: { '12.345.678/0001-90': 0 },
    availableForResidential: false
  },
  {
    id: 'w3',
    name: 'João Pedro Oliveira',
    avatarInitials: 'JP',
    roleHighlight: 'Carga/Descarga & Limpeza Comercial',
    meiActive: true,
    meiNumber: '51.203.441/0001-88',
    pixKey: '51203441000188',
    docsVerified: true,
    photoVerified: true,
    rating: 4.8,
    completedShifts: 19,
    weeklyShiftsByCnpj: { '12.345.678/0001-90': 1 },
    availableForResidential: true
  }
]

export const INITIAL_SHIFTS: Shift[] = [
  {
    id: 's1', title: 'Reposição de Gôndolas (Hortifruti)', roleType: 'Reposição', category: 'Comércio',
    companyName: 'Supermercado Central', cnpj: '12.345.678/0001-90', neighborhood: 'Centro', distanceKm: 1.4,
    date: 'Hoje', startTime: '14:00', endTime: '18:00', durationHours: 4, vacancies: 1, hourlyRate: 24,
    notes: 'Organização de bancas e reposição de estoque seco. Calçado fechado obrigatório.', status: 'Aberto',
    planAtCreation: 'basico', urgent: true
  },
  {
    id: 's2', title: 'Apoio de Caixa — Horário de Pico', roleType: 'Apoio de Caixa', category: 'Comércio',
    companyName: 'Supermercado Central', cnpj: '12.345.678/0001-90', neighborhood: 'Centro', distanceKm: 1.4,
    date: 'Amanhã', startTime: '08:00', endTime: '13:00', durationHours: 5, vacancies: 1, hourlyRate: 25,
    notes: 'Empacotamento e apoio em frente de caixa.', status: 'Confirmado', assignedWorkerId: 'w1',
    assignedWorkerName: 'Carlos Eduardo Lima', planAtCreation: 'basico'
  },
  {
    id: 's3', title: 'Carga e Descarga de Caminhão', roleType: 'Carga e Descarga', category: 'Comércio',
    companyName: 'Distribuidora Vale', cnpj: '98.765.432/0001-10', neighborhood: 'Vila Industrial', distanceKm: 3.1,
    date: 'Hoje', startTime: '15:00', endTime: '19:00', durationHours: 4, vacancies: 2, hourlyRate: 28,
    notes: 'Recebimento de bebidas e paletização.', status: 'Aberto', planAtCreation: 'ativo', urgent: true
  },
  {
    id: 's4', title: 'Limpeza Comercial Pós-Fechamento', roleType: 'Limpeza Comercial', category: 'Comércio',
    companyName: 'Padaria Pão Quente', cnpj: '33.221.110/0001-55', neighborhood: 'Jardim América', distanceKm: 2.2,
    date: 'Amanhã', startTime: '19:00', endTime: '22:00', durationHours: 3, vacancies: 1, hourlyRate: 26,
    notes: 'Higienização de salão, balcões e área externa.', status: 'Aberto', planAtCreation: 'basico'
  },
  {
    id: 's5', title: 'Reposição de Bebidas & Frios', roleType: 'Reposição', category: 'Comércio',
    companyName: 'Supermercado Central', cnpj: '12.345.678/0001-90', neighborhood: 'Centro', distanceKm: 1.4,
    date: 'Ontem', startTime: '09:00', endTime: '13:00', durationHours: 4, vacancies: 1, hourlyRate: 24,
    notes: 'Turno concluído com pontualidade.', status: 'Concluído', assignedWorkerId: 'w1',
    assignedWorkerName: 'Carlos Eduardo Lima', checkInTime: '08:56', checkOutTime: '13:02', rating: 5,
    planAtCreation: 'basico'
  },
  {
    id: 's6', title: 'Reparos Gerais: Troca de Tomadas e Prateleira', roleType: 'Marido de Aluguel', category: 'Casa',
    companyName: 'Residência Família Rocha', cnpj: 'CPF Verificado', neighborhood: 'Bela Vista', distanceKm: 2.8,
    date: 'Sábado', startTime: '09:00', endTime: '12:00', durationHours: 3, vacancies: 1, hourlyRate: 45,
    notes: 'Ferramentas básicas no local, mas desejável levar furadeira.', status: 'Aberto', planAtCreation: 'basico'
  },
  {
    id: 's7', title: 'Acompanhamento Sênior (Período Tarde)', roleType: 'Cuidador(a)', category: 'Cuidados',
    companyName: 'Família Mendes (Clube Segura)', cnpj: 'CPF Verificado', neighborhood: 'Alto da Boa Vista',
    distanceKm: 4, date: 'Domingo', startTime: '13:00', endTime: '18:00', durationHours: 5, vacancies: 1,
    hourlyRate: 38, notes: 'Exige selo Clube Família Segura e referências validadas.', status: 'Aberto',
    planAtCreation: 'basico'
  }
]

export const INITIAL_ONBOARDING: OnboardingCandidate[] = [
  { id: 'c1', name: 'Fernanda Costa Alves', city: 'Campinas - SP', specialty: 'Apoio de Caixa & Reposição', docOk: true, pixOk: true, noExclusivityAccepted: true, meiOk: true, approved: false },
  { id: 'c2', name: 'Roberto Nascimento', city: 'Campinas - SP', specialty: 'Carga e Descarga / Jardinagem', docOk: true, pixOk: true, noExclusivityAccepted: true, meiOk: false, approved: false },
  { id: 'c3', name: 'Luciana Ferreira', city: 'Valinhos - SP', specialty: 'Babá & Cuidadora (Clube Segura)', docOk: true, pixOk: false, noExclusivityAccepted: true, meiOk: true, approved: false }
]

export const INITIAL_SPLITS: SplitTransaction[] = [
  { id: 'tx-1042', date: 'Ontem, 13:02', storeName: 'Supermercado Central', workerName: 'Carlos Eduardo Lima', shiftTitle: 'Reposição de Bebidas & Frios (4h)', totalPaidByStore: 117.12, workerPayout: 96, platformFee: 21.12, gatewayAndInsuranceCost: 5.43, netProfit: 15.69 },
  { id: 'tx-1041', date: 'Há 2 dias', storeName: 'Padaria Pão Quente', workerName: 'Mariana Silva Santos', shiftTitle: 'Apoio de Caixa (5h)', totalPaidByStore: 152.5, workerPayout: 125, platformFee: 27.5, gatewayAndInsuranceCost: 6.31, netProfit: 21.19 },
  { id: 'tx-1040', date: 'Há 3 dias', storeName: 'Distribuidora Vale', workerName: 'João Pedro Oliveira', shiftTitle: 'Carga e Descarga (6h)', totalPaidByStore: 191.52, workerPayout: 168, platformFee: 23.52, gatewayAndInsuranceCost: 7.29, netProfit: 16.23 }
]
