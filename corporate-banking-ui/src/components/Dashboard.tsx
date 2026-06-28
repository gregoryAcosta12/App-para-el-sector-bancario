import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  EyeOff, 
  ArrowUpRight, 
  ArrowDownRight,
  Wallet,
  CreditCard,
  Building,
  Calendar,
  MoreVertical,
  Users,
  DollarSign,
  PieChart,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Download,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, BarChart, Bar, PieChart as RePieChart, Pie, Cell } from 'recharts'

interface DashboardProps {
  showBalance: boolean
  setShowBalance: (show: boolean) => void
}

const Dashboard: React.FC<DashboardProps> = ({ showBalance, setShowBalance }) => {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedCard, setSelectedCard] = useState(0)

  // Datos de ejemplo
  const balanceData = [
    { name: 'Lun', value: 45000 },
    { name: 'Mar', value: 52000 },
    { name: 'Mié', value: 48000 },
    { name: 'Jue', value: 61000 },
    { name: 'Vie', value: 58000 },
    { name: 'Sáb', value: 63000 },
    { name: 'Dom', value: 75000 },
  ]

  const weeklyData = [
    { name: 'Lun', ingresos: 3200, egresos: 2100 },
    { name: 'Mar', ingresos: 2800, egresos: 1800 },
    { name: 'Mié', ingresos: 4100, egresos: 2500 },
    { name: 'Jue', ingresos: 3500, egresos: 2200 },
    { name: 'Vie', ingresos: 4800, egresos: 2800 },
    { name: 'Sáb', ingresos: 2200, egresos: 1500 },
    { name: 'Dom', ingresos: 1800, egresos: 1200 },
  ]

  const expenseCategories = [
    { name: 'Proveedores', value: 35, color: '#6366f1' },
    { name: 'Nómina', value: 25, color: '#10b981' },
    { name: 'Servicios', value: 20, color: '#f59e0b' },
    { name: 'Compras', value: 15, color: '#ef4444' },
    { name: 'Otros', value: 5, color: '#8b5cf6' },
  ]

  const recentTransactions = [
    { id: 1, concept: 'Pago a Proveedor S.A.', amount: '-$1,230.00', date: 'Hoy, 14:30', type: 'debit', category: 'Proveedores', status: 'completed' },
    { id: 2, concept: 'Venta Online #1234', amount: '+$2,450.00', date: 'Hoy, 12:15', type: 'credit', category: 'Ventas', status: 'completed' },
    { id: 3, concept: 'Transferencia Internacional', amount: '-$3,450.00', date: 'Ayer, 09:45', type: 'debit', category: 'Transferencias', status: 'pending' },
    { id: 4, concept: 'Pago de Nómina', amount: '+$5,000.00', date: 'Ayer, 08:00', type: 'credit', category: 'Nómina', status: 'completed' },
    { id: 5, concept: 'Pago de Servicios', amount: '-$450.00', date: 'Anteayer, 16:20', type: 'debit', category: 'Servicios', status: 'completed' },
    { id: 6, concept: 'Intereses Generados', amount: '+$120.50', date: 'Anteayer, 00:00', type: 'credit', category: 'Intereses', status: 'completed' },
  ]

  const upcomingPayments = [
    { id: 1, concept: 'Préstamo Corporativo', amount: '$1,586.43', date: '2024-02-15', status: 'pending' },
    { id: 2, concept: 'Tarjeta Corporate', amount: '$2,340.00', date: '2024-02-20', status: 'pending' },
    { id: 3, concept: 'Servicios Profesionales', amount: '$850.00', date: '2024-02-25', status: 'pending' },
  ]

  const cards = [
    { type: 'Corporate Platinum', number: '**** 4532', balance: '$45,230.00', color: 'from-primary-500 to-primary-700' },
    { type: 'Business Gold', number: '**** 7891', balance: '$12,450.00', color: 'from-accent-500 to-accent-700' },
    { type: 'Corporate Blue', number: '**** 3456', balance: '$0.00', color: 'from-slate-500 to-slate-700' },
  ]

  const stats = [
    { 
      title: 'Balance Total', 
      value: '$75,430.00', 
      change: '+12.5%', 
      trend: 'up',
      icon: Wallet,
      color: 'primary',
      description: 'vs mes anterior'
    },
    { 
      title: 'Ingresos del Mes', 
      value: '$12,890.00', 
      change: '+8.2%', 
      trend: 'up',
      icon: TrendingUp,
      color: 'success',
      description: 'vs mes anterior'
    },
    { 
      title: 'Gastos del Mes', 
      value: '$3,240.00', 
      change: '-2.1%', 
      trend: 'down',
      icon: TrendingDown,
      color: 'danger',
      description: 'vs mes anterior'
    },
    { 
      title: 'Tarjetas Activas', 
      value: '4', 
      change: '+1', 
      trend: 'up',
      icon: CreditCard,
      color: 'accent',
      description: 'nueva este mes'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      completed: 'text-success-500 bg-success-500/20',
      pending: 'text-warning-500 bg-warning-500/20',
      failed: 'text-danger-500 bg-danger-500/20'
    }
    return colors[status as keyof typeof colors] || colors.pending
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      completed: CheckCircle,
      pending: Clock,
      failed: AlertCircle
    }
    return icons[status as keyof typeof icons] || Clock
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            primary: 'bg-primary-500/20 text-primary-400 border-primary-500/20',
            success: 'bg-success-500/20 text-success-400 border-success-500/20',
            danger: 'bg-danger-500/20 text-danger-400 border-danger-500/20',
            accent: 'bg-accent-500/20 text-accent-400 border-accent-500/20',
          }
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-primary-500/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">{stat.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold text-white">
                      {stat.title === 'Balance Total' && !showBalance ? '••••••' : stat.value}
                    </p>
                    {stat.title === 'Balance Total' && (
                      <button
                        onClick={() => setShowBalance(!showBalance)}
                        className="p-1 hover:bg-slate-700/50 rounded-lg transition-colors"
                      >
                        {showBalance ? <EyeOff className="w-4 h-4 text-slate-400" /> : <Eye className="w-4 h-4 text-slate-400" />}
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-success-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-danger-500" />
                    )}
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-success-500' : 'text-danger-500'}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-slate-500">{stat.description}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div 
          className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Evolución del Balance</h3>
              <p className="text-sm text-slate-400">Últimos 7 días</p>
            </div>
            <div className="flex items-center gap-2">
              {['7D', '30D', '90D'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range.toLowerCase())}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    timeRange === range.toLowerCase()
                      ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                      : 'text-slate-400 hover:bg-slate-700/50'
                  }`}
                >
                  {range}
                </button>
              ))}
              <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={balanceData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#6366f1" 
                  fillOpacity={1} 
                  fill="url(#colorValue)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Expense Distribution */}
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Distribución de Gastos</h3>
              <p className="text-sm text-slate-400">Por categoría</p>
            </div>
            <PieChart className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9'
                  }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {expenseCategories.map((category) => (
              <div key={category.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                <span className="text-xs text-slate-300">{category.name}</span>
                <span className="text-xs text-slate-400 ml-auto">{category.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Cards and Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cards */}
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Tus Tarjetas</h3>
            <button className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
              Ver todas
            </button>
          </div>
          <div className="space-y-3">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className={`bg-gradient-to-r ${card.color} rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  selectedCard === index ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-800' : ''
                }`}
                onClick={() => setSelectedCard(index)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-xs">{card.type}</p>
                    <p className="text-white font-mono text-sm mt-1">{card.number}</p>
                    <p className="text-white font-bold mt-2">{card.balance}</p>
                  </div>
                  <CreditCard className="w-8 h-8 text-white/50" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div 
          className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Movimientos Recientes</h3>
              <p className="text-sm text-slate-400">Últimas transacciones</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                <Download className="w-4 h-4 text-slate-400" />
              </button>
              <button className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
                Ver todos
              </button>
            </div>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
            {recentTransactions.map((transaction, index) => {
              const StatusIcon = getStatusIcon(transaction.status)
              return (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/30 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg flex-shrink-0 ${transaction.type === 'credit' ? 'bg-success-500/20' : 'bg-danger-500/20'}`}>
                      {transaction.type === 'credit' ? (
                        <TrendingUp className={`w-4 h-4 ${transaction.type === 'credit' ? 'text-success-500' : 'text-danger-500'}`} />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-danger-500" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{transaction.concept}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-slate-400">{transaction.date}</p>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(transaction.status)} flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" />
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-sm font-medium flex-shrink-0 ${transaction.type === 'credit' ? 'text-success-500' : 'text-danger-500'}`}>
                    {transaction.amount}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Upcoming Payments and Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Payments */}
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Próximos Pagos</h3>
              <p className="text-sm text-slate-400">Pagos programados</p>
            </div>
            <Calendar className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-3">
            {upcomingPayments.map((payment) => (
              <motion.div
                key={payment.id}
                whileHover={{ scale: 1.02 }}
                className="p-3 rounded-lg bg-slate-900/30 border border-slate-700/30"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-white">{payment.concept}</span>
                  <span className="text-sm font-medium text-primary-400">{payment.amount}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-400">Vence: {payment.date}</span>
                  <span className="text-xs text-warning-500">Pendiente</span>
                </div>
              </motion.div>
            ))}
            <button className="w-full mt-2 text-center text-sm text-primary-400 hover:text-primary-300 transition-colors">
              Ver todos los pagos
            </button>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Resumen Financiero</h3>
              <p className="text-sm text-slate-400">Indicadores clave</p>
            </div>
            <Activity className="w-5 h-5 text-slate-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900/30 rounded-lg border border-slate-700/30">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Liquidez</span>
                <span className="text-sm font-medium text-success-500">Alta</span>
              </div>
              <p className="text-2xl font-bold text-white mt-2">$45,230.00</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-success-500" />
                <span className="text-xs text-success-500">+15.3%</span>
              </div>
            </div>
            <div className="p-4 bg-slate-900/30 rounded-lg border border-slate-700/30">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Rentabilidad</span>
                <span className="text-sm font-medium text-primary-400">8.2%</span>
              </div>
              <p className="text-2xl font-bold text-white mt-2">$12,890.00</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-success-500" />
                <span className="text-xs text-success-500">+2.1%</span>
              </div>
            </div>
            <div className="p-4 bg-slate-900/30 rounded-lg border border-slate-700/30">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Deuda Total</span>
                <span className="text-sm font-medium text-warning-500">$32,500</span>
              </div>
              <p className="text-2xl font-bold text-white mt-2">-43.2%</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingDown className="w-3 h-3 text-success-500" />
                <span className="text-xs text-success-500">-5.4%</span>
              </div>
            </div>
            <div className="p-4 bg-slate-900/30 rounded-lg border border-slate-700/30">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Clientes Activos</span>
                <span className="text-sm font-medium text-accent-500">156</span>
              </div>
              <p className="text-2xl font-bold text-white mt-2">+12</p>
              <div className="flex items-center gap-1 mt-1">
                <Users className="w-3 h-3 text-accent-500" />
                <span className="text-xs text-accent-500">+8.3%</span>
              </div>
            </div>
          </div>
          <div className="mt-4 p-4 bg-gradient-to-r from-primary-500/20 to-primary-600/20 rounded-lg border border-primary-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Recomendación</p>
                <p className="text-sm font-medium text-white">Considera invertir en bonos corporativos</p>
              </div>
              <ArrowRight className="w-5 h-5 text-primary-400" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard