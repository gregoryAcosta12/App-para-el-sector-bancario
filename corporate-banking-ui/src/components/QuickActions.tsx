import React from 'react'
import { motion } from 'framer-motion'
import { 
  Send, 
  CreditCard, 
  FileText, 
  Users, 
  Settings,
  BarChart,
  Shield,
  HelpCircle
} from 'lucide-react'

const QuickActions: React.FC = () => {
  const actions = [
    { icon: Send, label: 'Transferir', color: 'from-primary-500 to-primary-600' },
    { icon: CreditCard, label: 'Tarjetas', color: 'from-accent-500 to-accent-600' },
    { icon: FileText, label: 'Facturas', color: 'from-warning-500 to-warning-600' },
    { icon: Users, label: 'Equipo', color: 'from-success-500 to-success-600' },
    { icon: BarChart, label: 'Reportes', color: 'from-indigo-500 to-indigo-600' },
    { icon: Shield, label: 'Seguridad', color: 'from-purple-500 to-purple-600' },
    { icon: Settings, label: 'Configuración', color: 'from-slate-500 to-slate-600' },
    { icon: HelpCircle, label: 'Ayuda', color: 'from-cyan-500 to-cyan-600' },
  ]

  return (
    <motion.div 
      className="grid grid-cols-4 gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {actions.map((action, index) => {
        const Icon = action.icon
        return (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-primary-500/30 transition-all duration-300 group"
          >
            <div className={`p-3 rounded-xl bg-gradient-to-r ${action.color} shadow-lg opacity-80 group-hover:opacity-100 transition-opacity`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
              {action.label}
            </span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}

export default QuickActions