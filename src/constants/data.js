export const brand = {
  name: 'KetyBanck',
  slogan: 'Controle total do seu dinheiro.',
  tagline: 'O banco digital que simplifica sua vida financeira.',
};

export const user = {
  name: 'Maria Silva',
  firstName: 'Maria',
  email: 'maria.silva@email.com',
  phone: '(11) 98765-4321',
  cpf: '***.456.789-**',
  balance: 12847.32,
  accountNumber: '00012345-6',
  agency: '0001',
};

export const quickActions = [
  { id: 'pix', label: 'Pix', icon: 'flash', color: '#820AD1' },
  { id: 'transfer', label: 'Transferir', icon: 'swap-horizontal', color: '#820AD1' },
  { id: 'pay', label: 'Pagar', icon: 'barcode-outline', color: '#820AD1' },
  { id: 'extract', label: 'Extrato', icon: 'document-text-outline', color: '#820AD1' },
];

export const services = [
  {
    id: 'conta',
    name: 'Conta Digital',
    description: 'Conta sem tarifas, 100% gratuita e sem burocracia.',
    icon: 'wallet-outline',
  },
  {
    id: 'pix',
    name: 'Pix',
    description: 'Transferências instantâneas 24h por dia, todos os dias.',
    icon: 'flash-outline',
  },
  {
    id: 'cartao',
    name: 'Cartão Virtual',
    description: 'Cartão de crédito roxinho sem anuidade e com cashback.',
    icon: 'card-outline',
  },
  {
    id: 'investimentos',
    name: 'Investimentos',
    description: 'Aplique seu dinheiro com segurança e rentabilidade.',
    icon: 'trending-up-outline',
  },
  {
    id: 'emprestimos',
    name: 'Empréstimos',
    description: 'Crédito pessoal com taxas justas e aprovação rápida.',
    icon: 'cash-outline',
  },
  {
    id: 'cashback',
    name: 'Cashback',
    description: 'Ganhe dinheiro de volta em compras com seu cartão.',
    icon: 'gift-outline',
  },
];

export const company = {
  history:
    'Fundada em 2020, a KetyBanck nasceu com a missão de democratizar o acesso a serviços financeiros de qualidade. Inspirada nas melhores fintechs do mundo, nossa plataforma combina tecnologia de ponta com atendimento humanizado.',
  mission: 'Simplificar a vida financeira de milhões de brasileiros com tecnologia acessível e transparente.',
  vision: 'Ser a fintech mais amada e confiável do Brasil até 2030.',
  values: ['Transparência', 'Inovação', 'Segurança', 'Acessibilidade', 'Empatia'],
  differentials: [
    { title: 'Zero tarifas', description: 'Conta e cartão sem mensalidade ou taxas escondidas.' },
    { title: 'Atendimento 24h', description: 'Suporte humano e chat inteligente a qualquer hora.' },
    { title: 'Segurança total', description: 'Criptografia de ponta e autenticação biométrica.' },
    { title: 'Cashback real', description: 'Dinheiro de volta em todas as suas compras.' },
  ],
};

export const settings = [
  { id: 'notifications', label: 'Notificações', icon: 'notifications-outline', type: 'toggle', value: true },
  { id: 'biometric', label: 'Biometria', icon: 'finger-print-outline', type: 'toggle', value: true },
  { id: 'darkmode', label: 'Modo escuro', icon: 'moon-outline', type: 'toggle', value: false },
  { id: 'security', label: 'Segurança', icon: 'shield-checkmark-outline', type: 'navigate' },
  { id: 'help', label: 'Ajuda', icon: 'help-circle-outline', type: 'navigate' },
  { id: 'terms', label: 'Termos de uso', icon: 'document-outline', type: 'navigate' },
  { id: 'logout', label: 'Sair da conta', icon: 'log-out-outline', type: 'action', danger: true },
];

export const recentTransactions = [
  { id: '1', title: 'Pix recebido', subtitle: 'João Santos', amount: 250.0, type: 'credit' },
  { id: '2', title: 'Supermercado', subtitle: 'Compra no cartão', amount: -89.9, type: 'debit' },
  { id: '3', title: 'Transferência', subtitle: 'Ana Costa', amount: -150.0, type: 'debit' },
];
