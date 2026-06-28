import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, User, Building, Calendar, DollarSign, RefreshCw, CheckCircle, Clock } from 'lucide-react'

const Transfers: React.FC = () => {
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')
  const [account, setAccount] = useState('')
  const [description, setDescription] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const recentTransfers = [
    { id: 1, recipient: 'Proveedor S.A.', amount: '$1,230.00', date: 'Hoy, 14:30', status: 'completed' },
    { id: 2, recipient: 'Servicios Generales', amount: '$450.00', date: 'Ayer, 11:20', status: 'pending' },
    { id: 3, recipient: 'Inversiones Rápidas', amount: '$2,000.00', date: 'Ayer, 09:15', status: 'completed' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setIsSuccess(true)
      setTimeout(() => setIsSuccess(false), 3000)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form */}
        <motion.div 
          className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-xl font-bold text-white mb-6">Nueva Transferencia</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Destinatario
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                    placeholder="Nombre o empresa"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Cuenta
                </label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                    placeholder="Número de cuenta"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Monto
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Fecha
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="date"
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Descripción
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 resize-none"
                placeholder="Motivo de la transferencia"
                rows={3}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isProcessing}
              className={`w-full py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2
                ${isProcessing 
                  ? 'bg-primary-500/50 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:shadow-lg hover:shadow-primary-500/30'
                }`}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Procesando...
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Transferencia Exitosa
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Realizar Transferencia
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Recent Transfers */}
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white mb-6">Transferencias Recientes</h3>
          <div className="space-y-4">
            {recentTransfers.map((transfer) => (
              <motion.div
                key={transfer.id}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-lg bg-slate-900/30 border border-slate-700/30"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white">{transfer.recipient}</span>
                  <span className="text-sm font-medium text-primary-400">{transfer.amount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">{transfer.date}</span>
                  <div className="flex items-center gap-1">
                    {transfer.status === 'completed' ? (
                      <>
                        <CheckCircle className="w-3 h-3 text-success-500" />
                        <span className="text-xs text-success-500">Completada</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 text-warning-500" />
                        <span className="text-xs text-warning-500">Pendiente</span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Transfers