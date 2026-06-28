import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Filter, 
  Calendar, 
  Download, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpDown,
  Search
} from 'lucide-react'

const Movements: React.FC = () => {
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const movements = [
    { id: 1, concept: 'Pago a Proveedor S.A.', amount: -1230.00, date: '2024-01-15', time: '14:30', type: 'debit', category: 'Proveedores' },
    { id: 2, concept: 'Venta Online #1234', amount: 2450.00, date: '2024-01-15', time: '12:15', type: 'credit', category: 'Ventas' },
    { id: 3, concept: 'Transferencia Internacional', amount: -3450.00, date: '2024-01-14', time: '09:45', type: 'debit', category: 'Transferencias' },
    { id: 4, concept: 'Pago de Nómina', amount: 5000.00, date: '2024-01-14', time: '08:00', type: 'credit', category: 'Nómina' },
    { id: 5, concept: 'Pago de Servicios', amount: -450.00, date: '2024-01-13', time: '16:20', type: 'debit', category: 'Servicios' },
    { id: 6, concept: 'Intereses Generados', amount: 120.50, date: '2024-01-13', time: '00:00', type: 'credit', category: 'Intereses' },
    { id: 7, concept: 'Compra de Equipos', amount: -2300.00, date: '2024-01-12', time: '11:30', type: 'debit', category: 'Compras' },
    { id: 8, concept: 'Reembolso de Gastos', amount: 350.00, date: '2024-01-12', time: '09:00', type: 'credit', category: 'Reembolsos' },
  ]

  const filteredMovements = movements.filter(movement => {
    const matchesSearch = movement.concept.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          movement.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || movement.type === filterType
    return matchesSearch && matchesType
  })

  const totalCredits = movements.filter(m => m.type === 'credit').reduce((acc, m) => acc + m.amount, 0)
  const totalDebits = movements.filter(m => m.type === 'debit').reduce((acc, m) => acc + Math.abs(m.amount), 0)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm text-slate-400">Total Movimientos</p>
          <p className="text-2xl font-bold text-white">{movements.length}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-sm text-slate-400">Total Ingresos</p>
          <p className="text-2xl font-bold text-success-500">${totalCredits.toLocaleString()}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-slate-400">Total Egresos</p>
          <p className="text-2xl font-bold text-danger-500">${totalDebits.toLocaleString()}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-slate-400">Balance</p>
          <p className="text-2xl font-bold text-primary-400">${(totalCredits - totalDebits).toLocaleString()}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div 
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-48 bg-slate-800/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
              placeholder="Buscar movimientos..."
            />
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
          >
            <option value="all">Todos</option>
            <option value="credit">Ingresos</option>
            <option value="debit">Egresos</option>
          </select>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-300 hover:text-white transition-colors flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Este Mes
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-300 hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowUpDown className="w-4 h-4" />
            Ordenar
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-3 py-2 bg-primary-500/20 border border-primary-500/30 rounded-lg text-sm text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar
          </motion.button>
        </div>
      </motion.div>

      {/* Movements List */}
      <motion.div 
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50 border-b border-slate-700/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Concepto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Categoría</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Hora</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Monto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredMovements.map((movement, index) => (
                <motion.tr
                  key={movement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ backgroundColor: 'rgba(51, 65, 85, 0.3)' }}
                  className="transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${movement.type === 'credit' ? 'bg-success-500/20' : 'bg-danger-500/20'}`}>
                        {movement.type === 'credit' ? (
                          <TrendingUp className="w-4 h-4 text-success-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-danger-500" />
                        )}
                      </div>
                      <span className="text-sm font-medium text-white">{movement.concept}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-300">{movement.category}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-300">{movement.date}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-300">{movement.time}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className={`text-sm font-medium ${movement.type === 'credit' ? 'text-success-500' : 'text-danger-500'}`}>
                      {movement.type === 'credit' ? '+' : '-'}${Math.abs(movement.amount).toLocaleString()}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredMovements.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400">No se encontraron movimientos</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default Movements