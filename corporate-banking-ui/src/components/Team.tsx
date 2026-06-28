import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  User, 
  Mail, 
  Phone, 
  Calendar,
  Shield,
  Star,
  MoreVertical,
  Plus,
  Search,
  Filter
} from 'lucide-react'

interface TeamMember {
  id: number
  name: string
  email: string
  phone: string
  role: string
  department: string
  status: 'active' | 'inactive' | 'pending'
  avatar: string
  joinDate: string
}

const Team: React.FC = () => {
  const [members] = useState<TeamMember[]>([
    {
      id: 1,
      name: 'Ana Martínez',
      email: 'ana.m@empresa.com',
      phone: '+34 612 345 678',
      role: 'Administradora',
      department: 'Finanzas',
      status: 'active',
      avatar: 'AM',
      joinDate: '2023-01-15'
    },
    {
      id: 2,
      name: 'Carlos Gómez',
      email: 'carlos.g@empresa.com',
      phone: '+34 623 456 789',
      role: 'Contador',
      department: 'Contabilidad',
      status: 'active',
      avatar: 'CG',
      joinDate: '2023-03-20'
    },
    {
      id: 3,
      name: 'Laura Pérez',
      email: 'laura.p@empresa.com',
      phone: '+34 634 567 890',
      role: 'Analista Financiero',
      department: 'Finanzas',
      status: 'active',
      avatar: 'LP',
      joinDate: '2023-06-01'
    },
    {
      id: 4,
      name: 'Miguel Sánchez',
      email: 'miguel.s@empresa.com',
      phone: '+34 645 678 901',
      role: 'Asistente',
      department: 'Administración',
      status: 'pending',
      avatar: 'MS',
      joinDate: '2024-01-10'
    },
    {
      id: 5,
      name: 'Elena Ruiz',
      email: 'elena.r@empresa.com',
      phone: '+34 656 789 012',
      role: 'Directora Financiera',
      department: 'Dirección',
      status: 'active',
      avatar: 'ER',
      joinDate: '2022-11-01'
    },
  ])

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'text-success-500 bg-success-500/20',
      inactive: 'text-danger-500 bg-danger-500/20',
      pending: 'text-warning-500 bg-warning-500/20'
    }
    return colors[status as keyof typeof colors] || colors.pending
  }

  const totalActive = members.filter(m => m.status === 'active').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Equipo de Trabajo</h2>
          <p className="text-sm text-slate-400">Gestiona los miembros de tu equipo corporativo</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar miembro..."
              className="w-48 bg-slate-800/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg text-sm font-medium text-white flex items-center gap-2 shadow-lg shadow-primary-500/30"
          >
            <Plus className="w-4 h-4" />
            Invitar Miembro
          </motion.button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm text-slate-400">Total Miembros</p>
          <p className="text-2xl font-bold text-white">{members.length}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-sm text-slate-400">Miembros Activos</p>
          <p className="text-2xl font-bold text-success-500">{totalActive}</p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-slate-400">Departamentos</p>
          <p className="text-2xl font-bold text-primary-400">
            {new Set(members.map(m => m.department)).size}
          </p>
        </motion.div>
        <motion.div 
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-slate-400">Pendientes</p>
          <p className="text-2xl font-bold text-warning-500">
            {members.filter(m => m.status === 'pending').length}
          </p>
        </motion.div>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-primary-500/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20">
                  {member.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                  <p className="text-sm text-primary-400">{member.role}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-1 rounded-lg hover:bg-slate-700/50 transition-colors"
              >
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </motion.button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">{member.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">{member.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">Ingresó: {member.joinDate}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)} flex items-center gap-1`}>
                    {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                  </span>
                  <span className="text-xs text-slate-400">{member.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  {member.role.includes('Directora') && (
                    <Star className="w-4 h-4 text-warning-500" />
                  )}
                  <Shield className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Team