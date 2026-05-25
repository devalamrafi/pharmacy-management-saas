import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card'
import { AlertCircle, Package, Clock } from 'lucide-react'

interface AlertsPanelProps {
  lowStock: number
  expiredMedicines: number
  pendingPurchases: number
}

export default function AlertsPanel({
  lowStock,
  expiredMedicines,
  pendingPurchases,
}: AlertsPanelProps) {
  const alerts = [
    { label: 'Low Stock', value: lowStock, icon: Package, color: 'bg-yellow-50' },
    { label: 'Expired', value: expiredMedicines, icon: AlertCircle, color: 'bg-red-50' },
    { label: 'Pending Orders', value: pendingPurchases, icon: Clock, color: 'bg-blue-50' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon
          return (
            <div key={alert.label} className={`p-4 rounded-lg ${alert.color}`}>
              <div className="flex items-start gap-3">
                <Icon className="h-5 w-5 mt-0.5 text-slate-700" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-700">{alert.label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{alert.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
