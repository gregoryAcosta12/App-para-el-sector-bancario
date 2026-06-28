import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Wallet, 
  Send, 
  CreditCard, 
  LineChart, 
  List,
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  EyeOff,
  Calendar,
  MoreVertical,
  Users,
  HandCoins
} from 'lucide-react'
import Dashboard from './components/Dashboard'
import Transfers from './components/Transfers'
import Cards from './components/Cards'
import Movements from './components/Movements'
import Charts from './components/Charts'
import Notifications from './components/Notifications'
import QuickActions from './components/QuickActions'
import Loans from './components/Loans'
import Team from './components/Team'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showBalance, setShowBalance] = useState(true)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transfers', label: 'Transferencias', icon: Send },
    { id: 'cards', label: 'Tarjetas', icon: CreditCard },
    { id: 'loans', label: 'Préstamos', icon: HandCoins },
    { id: 'movements', label: 'Movimientos', icon: List },
    { id: 'charts', label: 'Gráficas', icon: LineChart },
    { id: 'team', label: 'Equipo', icon: Users },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                    Corporate Banking
                  </h1>
                  <p className="text-xs text-slate-400">Portal Empresarial</p>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <motion.button
                      key={tab.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
                        ${activeTab === tab.id 
                          ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30 shadow-lg shadow-primary-500/10' 
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                        }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </motion.button>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="bg-slate-800/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 w-48"
                />
              </div>

              <Notifications />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50 transition-colors"
              >
                <User className="w-5 h-5 text-slate-300" />
              </motion.button>

              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-500/10 border border-primary-500/20">
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-primary-400">Online</span>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex gap-1 mt-3 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1 whitespace-nowrap
                    ${activeTab === tab.id 
                      ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    }`}
                >
                  <Icon className="w-3 h-3" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && (
              <>
                <Dashboard showBalance={showBalance} setShowBalance={setShowBalance} />
                <div className="mt-6">
                  <QuickActions />
                </div>
              </>
            )}
            {activeTab === 'transfers' && <Transfers />}
            {activeTab === 'cards' && <Cards />}
            {activeTab === 'loans' && <Loans />}
            {activeTab === 'movements' && <Movements />}
            {activeTab === 'charts' && <Charts />}
            {activeTab === 'team' && <Team />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App