import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  Check, 
  X, 
  Clock, 
  AlertCircle,
  CheckCircle,
  Info,
  AlertTriangle,
  Mail,
  User,
  CreditCard,
  DollarSign,
  Calendar
} from 'lucide-react'

interface Notification {
  id: number
  type: 'success' | 'warning' | 'error' | 'info'
  title: string
  message: string
  time: string
  read: boolean
  icon: any
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'success',
      title: 'Transferencia exitosa',
      message: 'Has transferido $1,230.00 a Proveedor S.A.',
      time: 'Hace 5 minutos',
      read: false,
      icon: CheckCircle
    },
    {
      id: 2,
      type: 'warning',
      title: 'Límite de gasto cercano',
      message: 'Has utilizado el 85% de tu límite mensual',
      time: 'Hace 30 minutos',
      read: false,
      icon: AlertTriangle
    },
    {
      id: 3,
      type: 'info',
      title: 'Nueva oferta disponible',
      message: 'Tasa preferencial para préstamos corporativos',
      time: 'Hace 2 horas',
      read: false,
      icon: Info
    },
    {
      id: 4,
      type: 'success',
      title: 'Pago recibido',
      message: 'Has recibido $2,450.00 de Venta Online #1234',
      time: 'Hace 4 horas',
      read: true,
      icon: CheckCircle
    },
    {
      id: 5,
      type: 'error',
      title: 'Intento de acceso fallido',
      message: 'Se detectó un intento de acceso desde un dispositivo no reconocido',
      time: 'Hace 6 horas',
      read: true,
      icon: AlertCircle
    },
  ])

  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getTypeStyles = (type: string) => {
    const styles = {
      success: 'bg-success-500/20 text-success-500 border-success-500/20',
      warning: 'bg-warning-500/20 text-warning-500 border-warning-500/20',
      error: 'bg-danger-500/20 text-danger-500 border-danger-500/20',
      info: 'bg-primary-500/20 text-primary-500 border-primary-500/20',
    }
    return styles[type as keyof typeof styles] || styles.info
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/50 transition-colors"
      >
        <Bell className="w-5 h-5 text-slate-300" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-96 bg-slate-800 border border-slate-700/50 rounded-xl shadow-2xl shadow-black/50 z-50 max-h-[500px] overflow-hidden"
            >
              <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Notificaciones</h3>
                  <p className="text-sm text-slate-400">{unreadCount} no leídas</p>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Marcar todas como leídas
                  </button>
                )}
              </div>

              <div className="overflow-y-auto max-h-[400px]">
                {notifications.map((notification) => {
                  const Icon = notification.icon
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 border-b border-slate-700/30 hover:bg-slate-700/30 transition-colors ${
                        !notification.read ? 'bg-primary-500/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${getTypeStyles(notification.type)} flex-shrink-0`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <p className="text-sm font-medium text-white truncate">
                              {notification.title}
                            </p>
                            <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                              {!notification.read && (
                                <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                              )}
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="text-slate-500 hover:text-slate-300 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-slate-400 mt-1">{notification.message}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Clock className="w-3 h-3 text-slate-500" />
                            <span className="text-xs text-slate-500">{notification.time}</span>
                          </div>
                        </div>
                      </div>
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="mt-2 text-xs text-primary-400 hover:text-primary-300 transition-colors"
                        >
                          Marcar como leída
                        </button>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {notifications.length === 0 && (
                <div className="py-8 text-center text-slate-400">
                  <Bell className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No hay notificaciones</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Notifications