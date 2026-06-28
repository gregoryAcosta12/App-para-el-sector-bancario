import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Plus, Eye, EyeOff, Calendar, MoreVertical, Lock, Unlock } from 'lucide-react'

const Cards: React.FC = () => {
  const [showCardNumbers, setShowCardNumbers] = useState(false)

  const cards = [
    {
      id: 1,
      type: 'Corporate Platinum',
      number: '**** **** **** 4532',
      holder: 'John Doe',
      expiry: '12/26',
      balance: '$45,230.00',
      color: 'bg-gradient-to-br from-primary-500 to-primary-700',
      status: 'active'
    },
    {
      id: 2,
      type: 'Business Gold',
      number: '**** **** **** 7891',
      holder: 'John Doe',
      expiry: '08/25',
      balance: '$12,450.00',
      color: 'bg-gradient-to-br from-accent-500 to-accent-700',
      status: 'active'
    },
    {
      id: 3,
      type: 'Corporate Blue',
      number: '**** **** **** 3456',
      holder: 'John Doe',
      expiry: '03/27',
      balance: '$0.00',
      color: 'bg-gradient-to-br from-slate-500 to-slate-700',
      status: 'blocked'
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-white">Mis Tarjetas</h2>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-300 hover:text-white transition-colors flex items-center gap-2"
            onClick={() => setShowCardNumbers(!showCardNumbers)}
          >
            {showCardNumbers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showCardNumbers ? 'Ocultar Números' : 'Mostrar Números'}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/30"
          >
            <Plus className="w-4 h-4" />
            Nueva Tarjeta
          </motion.button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className={`${card.color} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12" />
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-white/60 text-xs font-medium uppercase tracking-wider">
                    {card.type}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-white text-xl font-bold">
                      {showCardNumbers ? card.number : card.number.replace(/\d/g, '•')}
                    </p>
                    {card.status === 'active' ? (
                      <Unlock className="w-4 h-4 text-green-300" />
                    ) : (
                      <Lock className="w-4 h-4 text-red-300" />
                    )}
                  </div>
                </div>
                <CreditCard className="w-8 h-8 text-white/50" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-xs">Titular</p>
                  <p className="text-white font-medium">{card.holder}</p>
                </div>
                <div>
                  <p className="text-white/60 text-xs">Vencimiento</p>
                  <p className="text-white font-medium">{card.expiry}</p>
                </div>
                <div>
                  <p className="text-white/60 text-xs">Saldo</p>
                  <p className="text-white font-bold">{card.balance}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <MoreVertical className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Card Summary */}
      <motion.div 
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-slate-400">Total Tarjetas</p>
            <p className="text-2xl font-bold text-white">{cards.length}</p>
          </div>
          <div>
            <p className="text-sm text-slate-400">Tarjetas Activas</p>
            <p className="text-2xl font-bold text-success-500">
              {cards.filter(c => c.status === 'active').length}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-400">Saldo Total</p>
            <p className="text-2xl font-bold text-white">
              ${cards.reduce((acc, card) => acc + parseFloat(card.balance.replace(/[$,]/g, '')), 0).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-400">Próximo Vencimiento</p>
            <p className="text-2xl font-bold text-white">12/26</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Cards