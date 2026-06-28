import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calculator, 
  TrendingUp, 
  Calendar, 
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Eye
} from 'lucide-react'

interface Loan {
  id: number
  type: string
  amount: number
  interestRate: number
  term: number
  remaining: number
  status: 'active' | 'pending' | 'completed'
  nextPayment: string
}

const Loans: React.FC = () => {
  const [loans] = useState<Loan[]>([
    {
      id: 1,
      type: 'Préstamo Corporativo',
      amount: 50000,
      interestRate: 8.5,
      term: 36,
      remaining: 32500,
      status: 'active',
      nextPayment: '2024-02-15'
    },
    {
      id: 2,
      type: 'Línea de Crédito',
      amount: 25000,
      interestRate: 12.0,
      term: 24,
      remaining: 15000,
      status: 'active',
      nextPayment: '2024-02-01'
    },
    {
      id: 3,
      type: 'Préstamo de Equipos',
      amount: 15000,
      interestRate: 7.5,
      term: 12,
      remaining: 0,
      status: 'completed',
      nextPayment: '2023-12-31'
    }
  ])

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'text-success-500 bg-success-500/20',
      pending: 'text-warning-500 bg-warning-500/20',
      completed: 'text-primary-500 bg-primary-500/20'
    }
    return colors[status as keyof typeof colors] || colors.pending
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      active: CheckCircle,
      pending: Clock,
      completed: CheckCircle
    }
    return icons[status as keyof typeof icons] || Clock
  }

  const totalLoans = loans.reduce((acc, loan) => acc + loan.amount, 0)
  const totalRemaining = loans.reduce((acc, loan) => acc + loan.remaining, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Préstamos y Financiamiento</h2>
          <p className="text-sm text-slate-400">Gestiona tus préstamos y líneas de crédito</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/30"
        >
          <Plus className="w-4 h-4" />
          Solicitar Préstamo
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm text-slate-400">Total Préstamos</p>
          <p className="text-2xl font-bold text-white">${totalLoans.toLocaleString()}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-sm text-slate-400">Saldo Pendiente</p>
          <p className="text-2xl font-bold text-warning-500">${totalRemaining.toLocaleString()}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-slate-400">Préstamos Activos</p>
          <p className="text-2xl font-bold text-success-500">{loans.filter(l => l.status === 'active').length}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-slate-400">Tasa Promedio</p>
          <p className="text-2xl font-bold text-primary-400">
            {(loans.reduce((acc, loan) => acc + loan.interestRate, 0) / loans.length).toFixed(1)}%
          </p>
        </motion.div>
      </div>

      {/* Loans List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loans.map((loan, index) => {
          const StatusIcon = getStatusIcon(loan.status)
          return (
            <motion.div
              key={loan.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-primary-500/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{loan.type}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(loan.status)} flex items-center gap-1`}>
                      <StatusIcon className="w-3 h-3" />
                      {loan.status.charAt(0).toUpperCase() + loan.status.slice(1)}
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors"
                >
                  <Eye className="w-4 h-4 text-slate-300" />
                </motion.button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400">Monto Total</p>
                  <p className="text-lg font-bold text-white">${loan.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Tasa de Interés</p>
                  <p className="text-lg font-bold text-primary-400">{loan.interestRate}%</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Plazo</p>
                  <p className="text-lg font-bold text-white">{loan.term} meses</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Saldo Restante</p>
                  <p className="text-lg font-bold text-warning-500">${loan.remaining.toLocaleString()}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-400">Próximo pago:</span>
                    <span className="text-sm font-medium text-white">{loan.nextPayment}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-primary-500/20 text-primary-400 border border-primary-500/30 rounded-lg text-sm font-medium hover:bg-primary-500/30 transition-colors"
                  >
                    Realizar Pago
                  </motion.button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-400">Progreso</span>
                  <span className="text-xs font-medium text-white">
                    {((loan.amount - loan.remaining) / loan.amount * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((loan.amount - loan.remaining) / loan.amount * 100)}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Loan Calculator Quick */}
      <motion.div 
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="w-6 h-6 text-primary-400" />
          <h3 className="text-lg font-semibold text-white">Calculadora de Préstamos</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Monto
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="number"
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                placeholder="50,000"
                defaultValue={50000}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Plazo (meses)
            </label>
            <input
              type="number"
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
              placeholder="36"
              defaultValue={36}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Tasa de Interés (%)
            </label>
            <input
              type="number"
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
              placeholder="8.5"
              defaultValue={8.5}
              step="0.1"
            />
          </div>
        </div>
        <div className="mt-4 p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-300">Pago Mensual Estimado:</span>
            <span className="text-2xl font-bold text-primary-400">$1,586.43</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Loans